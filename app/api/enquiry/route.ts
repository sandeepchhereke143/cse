import { acceptEnquiry, type DeliveryResult } from "@/lib/enquiry";
import type { EnquiryInput } from "@/content/forms";

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || "unknown";
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > 20000) {
    return Response.json({ ok: false, message: "The enquiry is too long." }, { status: 413, headers: { "cache-control": "no-store" } });
  }

  let body: Partial<EnquiryInput>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: "The enquiry could not be read." }, { status: 400, headers: { "cache-control": "no-store" } });
  }

  const result: DeliveryResult = await acceptEnquiry(
    {
      enquiryType: String(body.enquiryType || ""),
      name: String(body.name || ""),
      mobile: String(body.mobile || ""),
      email: String(body.email || ""),
      eventType: String(body.eventType || ""),
      preferredDate: String(body.preferredDate || ""),
      guestCount: String(body.guestCount || ""),
      venue: String(body.venue || ""),
      serviceLocation: String(body.serviceLocation || ""),
      message: String(body.message || ""),
      company: String(body.company || ""),
      startedAt: Number(body.startedAt || 0),
    },
    clientIp(request),
  );

  if (!result.ok) {
    return Response.json(
      { ok: false, message: result.message, fields: result.fields },
      { status: result.status, headers: { "cache-control": "no-store" } },
    );
  }

  return Response.json(
    { ok: true, id: result.id },
    { status: 200, headers: { "cache-control": "no-store" } },
  );
}
