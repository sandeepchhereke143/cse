export const enquiryTypes = ["visit", "event", "accommodation", "catering"] as const;
export type EnquiryType = (typeof enquiryTypes)[number];

export const eventTypes = [
  "Wedding",
  "Corporate Event",
  "Social Event",
  "Birthday Party",
  "Other",
] as const;
export type EventType = (typeof eventTypes)[number];

export type EnquiryInput = {
  enquiryType: string;
  name: string;
  mobile: string;
  email: string;
  eventType: string;
  preferredDate: string;
  guestCount: string;
  venue: string;
  serviceLocation: string;
  message: string;
  company: string;
  startedAt: number;
};

export type FieldErrors = Partial<Record<keyof EnquiryInput, string>>;

export function needsEventDetails(type: EnquiryType) {
  return type === "visit" || type === "event" || type === "catering";
}
