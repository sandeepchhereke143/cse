import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import nodemailer from "nodemailer";
import { eventTypes, enquiryTypes, needsEventDetails, type EnquiryInput, type EnquiryType, type FieldErrors } from "@/content/forms";
import { rooms } from "@/content/rooms";
import { isIndexable } from "@/content/site";
import { spaces } from "@/content/venues";
import { databaseUrl, ensureEnquiryTable, getPool } from "@/lib/db";

const recent = new Map<string, number>();
const rate = new Map<string, number[]>();

const venueIds = new Set([
  ...spaces.map((space) => space.slug),
  ...rooms.map((room) => room.slug),
  "not-sure",
  "at-resort",
  "off-site",
]);

function clean(value: string, max: number) {
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

function digits(value: string) {
  return value.replace(/\D/g, "");
}

function validMobile(value: string) {
  let d = digits(value);
  if (d.startsWith("91") && d.length === 12) d = d.slice(2);
  if (d.startsWith("0") && d.length === 11) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : "";
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export function validateEnquiry(input: EnquiryInput): { errors: FieldErrors; value?: EnquiryInput & { enquiryType: EnquiryType; mobile: string } } {
  const errors: FieldErrors = {};
  const enquiryType = enquiryTypes.find((type) => type === input.enquiryType);
  if (!enquiryType) errors.enquiryType = "Choose what this enquiry is about.";

  const name = clean(input.name || "", 80);
  if (name.length < 2) errors.name = "Enter your name.";

  const mobile = validMobile(input.mobile || "");
  if (!mobile) errors.mobile = "Enter a 10-digit Indian mobile number.";

  const email = clean(input.email || "", 120);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email or leave it blank.";

  const eventType = clean(input.eventType || "", 40);
  const preferredDate = clean(input.preferredDate || "", 10);
  const guestCount = clean(input.guestCount || "", 6);
  const venue = clean(input.venue || "", 80);
  const serviceLocation = clean(input.serviceLocation || "", 40);
  const message = clean(input.message || "", 1000);

  if (enquiryType && needsEventDetails(enquiryType)) {
    if (!eventTypes.includes(eventType as (typeof eventTypes)[number])) {
      errors.eventType = "Choose an event type.";
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate) || preferredDate < todayIso()) {
      errors.preferredDate = "Choose today or a future date.";
    }
    const guests = Number(guestCount);
    if (!Number.isInteger(guests) || guests < 1 || guests > 20000) {
      errors.guestCount = "Enter an approximate guest count.";
    }
  } else if (enquiryType === "accommodation") {
    if (preferredDate && (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate) || preferredDate < todayIso())) {
      errors.preferredDate = "Choose today or a future date, or leave it blank.";
    }
    if (guestCount) {
      const guests = Number(guestCount);
      if (!Number.isInteger(guests) || guests < 1 || guests > 50) {
        errors.guestCount = "Enter the number of guests, or leave it blank.";
      }
    }
  }

  if (venue && !venueIds.has(venue)) errors.venue = "Choose a venue from the list.";
  if (serviceLocation && !["at-resort", "off-site", "not-sure"].includes(serviceLocation)) {
    errors.serviceLocation = "Choose where catering should be served.";
  }

  if (Object.keys(errors).length || !enquiryType) return { errors };

  return {
    errors,
    value: {
      enquiryType,
      name,
      mobile,
      email,
      eventType,
      preferredDate,
      guestCount,
      venue,
      serviceLocation,
      message,
      company: "",
      startedAt: input.startedAt,
    },
  };
}

function remember(key: string, now: number, windowMs: number) {
  const previous = recent.get(key);
  recent.set(key, now);
  for (const [stored, at] of recent) {
    if (now - at > windowMs) recent.delete(stored);
  }
  return previous !== undefined && now - previous < windowMs;
}

function limited(ip: string, now: number) {
  const windowMs = 15 * 60 * 1000;
  const hits = (rate.get(ip) || []).filter((at) => now - at < windowMs);
  hits.push(now);
  rate.set(ip, hits);
  return hits.length > 5;
}

export type DeliveryResult =
  | { ok: true; id: string; channel: string }
  | { ok: false; status: number; message: string; fields?: FieldErrors };

function enquiryText(value: EnquiryInput, id: string) {
  return [
    `Enquiry ${id}`,
    `Type: ${value.enquiryType}`,
    `Name: ${value.name}`,
    `Mobile: ${value.mobile}`,
    `Email: ${value.email || "-"}`,
    `Event type: ${value.eventType || "-"}`,
    `Preferred date: ${value.preferredDate || "-"}`,
    `Guest count: ${value.guestCount || "-"}`,
    `Venue: ${value.venue || "-"}`,
    `Service location: ${value.serviceLocation || "-"}`,
    `Message: ${value.message || "-"}`,
  ].join("\n");
}

async function saveEnquiry(value: EnquiryInput, id: string) {
  await ensureEnquiryTable();
  const guests = value.guestCount ? Number(value.guestCount) : null;
  await getPool().query(
    `INSERT INTO enquiries (
      id, enquiry_type, name, mobile, email, event_type, preferred_date, guest_count, venue, service_location, message
    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
    [
      id,
      value.enquiryType,
      value.name,
      value.mobile,
      value.email || "",
      value.eventType || "",
      value.preferredDate || null,
      Number.isInteger(guests) ? guests : null,
      value.venue || "",
      value.serviceLocation || "",
      value.message || "",
    ],
  );
}

async function notify(value: EnquiryInput, id: string): Promise<string | null> {
  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  const text = enquiryText(value, id);
  const to = process.env.ENQUIRY_TO_EMAIL || "info@bhandaris.co.in";
  const subject = `Bhandari enquiry ${value.enquiryType} ${id}`;

  if (webhook) {
    const response = await fetch(webhook, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(process.env.ENQUIRY_WEBHOOK_SECRET
          ? { authorization: `Bearer ${process.env.ENQUIRY_WEBHOOK_SECRET}` }
          : {}),
      },
      body: JSON.stringify({ id, ...value, company: undefined, startedAt: undefined }),
    });
    if (!response.ok) throw new Error("webhook rejected the enquiry");
    return "webhook";
  }

  if (process.env.RESEND_API_KEY && process.env.ENQUIRY_FROM_EMAIL) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM_EMAIL,
        to: [to],
        reply_to: value.email || undefined,
        subject,
        text,
      }),
    });
    if (!response.ok) throw new Error("email provider rejected the enquiry");
    return "resend";
  }

  if (process.env.SMTP_HOST && process.env.SMTP_FROM) {
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
    });
    await transport.sendMail({
      from: process.env.SMTP_FROM,
      to,
      replyTo: value.email || undefined,
      subject,
      text,
    });
    return "smtp";
  }

  return null;
}

async function deliver(value: EnquiryInput, id: string): Promise<string> {
  if (databaseUrl()) {
    await saveEnquiry(value, id);
    try {
      await notify(value, id);
    } catch {
      console.error("enquiry notification failed");
    }
    return "postgres";
  }

  const channel = await notify(value, id);
  if (channel) return channel;

  const allowFile = process.env.ENQUIRY_DELIVERY === "file" && (!isIndexable() || process.env.ENQUIRY_ALLOW_FILE_SINK === "true");
  if (allowFile) {
    const dir = path.join(process.cwd(), "data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "enquiries.jsonl"), `${JSON.stringify({ id, receivedAt: new Date().toISOString(), ...value, company: undefined })}\n`, "utf8");
    return "file";
  }

  throw new Error("delivery is not configured");
}

export async function acceptEnquiry(input: EnquiryInput, ip: string): Promise<DeliveryResult> {
  if (clean(input.company || "", 200)) {
    return { ok: false, status: 422, message: "The enquiry could not be accepted." };
  }
  const started = Number(input.startedAt);
  const now = Date.now();
  if (!Number.isFinite(started) || now - started < 1000 || now - started > 1000 * 60 * 60 * 12) {
    return { ok: false, status: 422, message: "Please wait a moment and send the enquiry again." };
  }
  if (limited(ip || "unknown", now)) {
    return { ok: false, status: 429, message: "Too many enquiries from this connection. Please call the booking team." };
  }

  const { errors, value } = validateEnquiry(input);
  if (!value || Object.keys(errors).length) {
    return { ok: false, status: 400, message: "Check the highlighted fields and try again.", fields: errors };
  }

  const duplicateKey = [value.mobile, value.enquiryType, value.preferredDate, value.venue, value.eventType].join("|");
  if (remember(duplicateKey, now, 15 * 60 * 1000)) {
    return { ok: false, status: 409, message: "We already have this enquiry. The booking team will contact you." };
  }

  const id = crypto.randomUUID();
  try {
    const channel = await deliver(value, id);
    return { ok: true, id, channel };
  } catch (error) {
    recent.delete(duplicateKey);
    console.error("enquiry delivery failed");
    const message = error instanceof Error && error.message === "delivery is not configured"
      ? "Enquiry delivery is not configured yet. Please call the booking team."
      : "We could not deliver the enquiry. Please call the booking team.";
    return { ok: false, status: 503, message };
  }
}

export function fieldErrorsFor(input: EnquiryInput) {
  return validateEnquiry(input).errors;
}
