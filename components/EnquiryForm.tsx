"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { enquiryTypes, eventTypes, needsEventDetails, type EnquiryType, type FieldErrors } from "@/content/forms";
import { rooms } from "@/content/rooms";
import { site } from "@/content/site";
import { spaces } from "@/content/venues";
import { trackEnquiry } from "@/components/Analytics";

type Status = "idle" | "sending" | "success" | "error";

const labels: Record<EnquiryType, string> = {
  visit: "Book a venue visit",
  event: "Plan an event",
  accommodation: "Ask about guest accommodation",
  catering: "Request a catering quote",
};

function initialType(value: string | null): EnquiryType {
  return enquiryTypes.find((type) => type === value) || "visit";
}

export function EnquiryForm() {
  const params = useSearchParams();
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(initialType(params.get("type")));
  const [eventType, setEventType] = useState(params.get("event") || "");
  const [venue, setVenue] = useState(params.get("venue") || "");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const startedAt = useRef(0);
  const sending = useRef(false);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const details = needsEventDetails(enquiryType);
  const dateLabel = enquiryType === "visit" ? "Preferred visit date" : enquiryType === "accommodation" ? "Preferred arrival date" : "Preferred event date";

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || status === "success") return;
    sending.current = true;
    let accepted = false;
    setStatus("sending");
    setMessage("");
    setErrors({});
    const form = new FormData(event.currentTarget);
    const payload = {
      enquiryType,
      name: String(form.get("name") || ""),
      mobile: String(form.get("mobile") || ""),
      email: String(form.get("email") || ""),
      eventType: details ? eventType : "",
      preferredDate: String(form.get("preferredDate") || ""),
      guestCount: String(form.get("guestCount") || ""),
      venue,
      serviceLocation: enquiryType === "catering" ? String(form.get("serviceLocation") || "") : "",
      message: String(form.get("message") || ""),
      company: String(form.get("company") || ""),
      startedAt: startedAt.current,
    };

    try {
      const response = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string; fields?: FieldErrors };
      if (response.ok && data.ok) {
        accepted = true;
        setStatus("success");
        trackEnquiry(enquiryType);
        return;
      }
      setStatus("error");
      setErrors(data.fields || {});
      setMessage(data.message || "We could not send the enquiry. Please call the booking team.");
    } catch {
      setStatus("error");
      setMessage("We could not send the enquiry. Please call the booking team.");
    } finally {
      if (!accepted) sending.current = false;
    }
  }

  if (status === "success") {
    return (
      <div className="border border-forest bg-paper p-6" role="status">
        <h2 className="font-serif text-4xl text-forest">Enquiry received</h2>
        <p className="mt-3 leading-7 text-muted">
          The booking team has the request. A preferred date is not a confirmed booking until they call you back.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="border border-line bg-paper p-5 sm:p-8">
      <h2 className="font-serif text-4xl text-forest">{labels[enquiryType]}</h2>
      <span className="mt-4 block h-px w-12 bg-gold" />
      <p className="mt-4 text-sm leading-6 text-muted">A star marks what we need. Email and a note are optional.</p>

      <fieldset className="mt-6">
        <legend className="text-xs font-medium uppercase tracking-[0.14em] text-forest">Enquiry type</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {enquiryTypes.map((type) => (
            <label key={type} className={`flex min-h-12 cursor-pointer items-center justify-center border px-3 text-center text-[0.72rem] font-semibold uppercase tracking-[0.08em] ${enquiryType === type ? "border-gold-deep bg-gold-deep text-paper" : "border-line bg-ivory text-forest hover:border-gold"}`}>
              <input className="sr-only" type="radio" name="enquiryType" value={type} checked={enquiryType === type} onChange={() => setEnquiryType(type)} />
              {labels[type]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label="Name" name="name" required error={errors.name} autoComplete="name" />
        <Field label="Mobile" name="mobile" required error={errors.mobile} autoComplete="tel" inputMode="tel" />
        <Field label="Email" name="email" error={errors.email} autoComplete="email" type="email" />
        {details ? (
          <label className="block text-sm">
            <span className="text-forest">Event type</span>
            <span className="text-gold-deep"> *</span>
            <select className="mt-1 min-h-12 w-full border border-line bg-ivory px-3 outline-none focus:border-gold" name="eventType" value={eventType} onChange={(event) => setEventType(event.target.value)} required>
              <option value="">Select</option>
              {eventTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            {errors.eventType ? <span className="mt-1 block text-gold-deep">{errors.eventType}</span> : null}
          </label>
        ) : null}
        <Field label={dateLabel} name="preferredDate" type="date" required={details} error={errors.preferredDate} />
        <Field label="Approximate guest count" name="guestCount" inputMode="numeric" required={details} error={errors.guestCount} />
        <label className="block text-sm sm:col-span-2">
          <span className="text-forest">{enquiryType === "accommodation" ? "Room of interest" : "Venue"}</span>
          <select className="mt-1 min-h-12 w-full border border-line bg-ivory px-3 outline-none focus:border-gold" name="venue" value={venue} onChange={(event) => setVenue(event.target.value)}>
            <option value="">Not sure yet</option>
            <optgroup label="Lawns and banquets">
              {spaces.map((space) => (
                <option key={space.slug} value={space.slug}>{space.name}</option>
              ))}
            </optgroup>
            <optgroup label="Rooms">
              {rooms.map((room) => (
                <option key={room.slug} value={room.slug}>{room.name}</option>
              ))}
            </optgroup>
          </select>
        </label>
        {enquiryType === "catering" ? (
          <label className="block text-sm sm:col-span-2">
            <span className="text-forest">Where should catering be served?</span>
            <select className="mt-1 min-h-12 w-full border border-line bg-ivory px-3 outline-none focus:border-gold" name="serviceLocation" defaultValue="at-resort">
              <option value="at-resort">At Bhandari’s Farm & Resort</option>
              <option value="off-site">Another location — coverage to be confirmed</option>
              <option value="not-sure">Not sure yet</option>
            </select>
          </label>
        ) : null}
        <label className="block text-sm sm:col-span-2">
          <span className="text-forest">Message</span>
          <textarea className="mt-1 min-h-28 w-full border border-line bg-ivory px-3 py-3 outline-none focus:border-gold" name="message" maxLength={1000} />
        </label>
      </div>

      {enquiryType === "visit" ? (
        <p className="mt-3 text-sm text-muted">The visit date is a request. The booking team will confirm a time.</p>
      ) : null}

      <label className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        Company website
        <input tabIndex={-1} autoComplete="off" name="company" />
      </label>

      {message ? <p className="mt-4 text-sm text-gold-deep" role="alert">{message}</p> : null}

      <button type="submit" className="mt-6 btn btn-primary disabled:opacity-60" disabled={status === "sending"} aria-busy={status === "sending"}>
        {status === "sending" ? "Sending…" : labels[enquiryType]}
      </button>
      <p className="mt-4 text-sm text-muted">
        Or call <a className="underline" href={`tel:${site.phones[0].tel}`}>{site.phones[0].display}</a>
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  required,
  type = "text",
  autoComplete,
  inputMode,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
  inputMode?: "tel" | "numeric" | "email";
}) {
  const id = `field-${name}`;
  return (
    <label className="block text-sm" htmlFor={id}>
      <span className="text-forest">{label}</span>
      {required ? <span className="text-gold-deep"> *</span> : null}
      <input id={id} className="mt-1 min-h-12 w-full border border-line bg-ivory px-3 outline-none focus:border-gold" name={name} type={type} required={required} autoComplete={autoComplete} inputMode={inputMode} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined} />
      {error ? <span id={`${id}-error`} className="mt-1 block text-gold-deep">{error}</span> : null}
    </label>
  );
}
