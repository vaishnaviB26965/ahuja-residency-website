import { resolveStayDates } from "../property-stay-dates.ts";

export type EnquiryKind =
  | "hotel"
  | "apartment"
  | "contact"
  | "managed-housing"
  | "partner"
  | "restaurant"
  | "banquet"
  | "banquets-landing";

type Base = {
  fullName: string;
  email: string;
  phone: string;
};

export type Enquiry = Base & (
  | { kind: "hotel"; checkIn: string; checkOut: string; adults: number; children: number; message: string }
  | { kind: "apartment"; checkIn: string; duration: string; message: string }
  | { kind: "contact"; service: string; query: string }
  | { kind: "managed-housing" | "partner"; version?: "legacy"; service: string; message: string }
  | { kind: "managed-housing"; version: "company-housing-v1"; company: string; city: string; area: string;
      start: string; duration: string; residents: number; units: number; message: string }
  | { kind: "restaurant"; bookingDate: string; query: string }
  | { kind: "banquet"; location: string; attendees: number; eventDate: string; eventType: string; details: string }
  | { kind: "banquets-landing"; location: string; eventDate: string; eventType: string; details: string }
);

export type EnquiryValidation =
  | { ok: true; value: Enquiry }
  | { ok: false; fields: string[] };

const kinds: readonly EnquiryKind[] = [
  "hotel", "apartment", "contact", "managed-housing", "partner",
  "restaurant", "banquet", "banquets-landing",
];

const contactServices = new Set([
  "hotels", "service-apartments", "banquets", "meeting-rooms", "others",
]);
const serviceOptions = new Set(["hotel", "suites", "apartment"]);

/** Prepares only local data. Nothing here accepts, stores, or sends an enquiry. */
export function validateEnquiry(input: unknown): EnquiryValidation {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, fields: ["form"] };
  }

  const raw = input as Record<string, unknown>;
  const fields: string[] = [];
  if (raw.website !== undefined && raw.website !== "") fields.push("form");

  const kind = raw.kind;
  if (!isEnquiryKind(kind)) fields.push("kind");

  const fullName = singleLine(raw, "fullName", 100, fields);
  const email = singleLine(raw, "email", 254, fields).toLowerCase();
  const expandedHousing = raw.kind === "managed-housing" && raw.version === "company-housing-v1";
  const phone = expandedHousing && (raw.phone === undefined || raw.phone === "") ? "" : singleLine(raw, "phone", 20, fields);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fields.push("email");
  if (phone && (!/^[0-9+() .-]+$/.test(phone) || phone.replace(/\D/g, "").length < 7)) {
    fields.push("phone");
  }

  const base = { fullName, email, phone };
  if (!isEnquiryKind(kind)) return invalid(fields);

  switch (kind) {
    case "hotel": {
      const checkIn = date(raw, "checkIn", fields);
      const checkOut = date(raw, "checkOut", fields);
      if (checkIn && checkOut && !resolveStayDates(checkIn, checkOut)) fields.push("checkOut");
      const adults = integer(raw, "adults", 1, 100, fields);
      const children = integer(raw, "children", 0, 100, fields);
      const message = text(raw, "message", 2000, fields);
      return finish(fields, { ...base, kind, checkIn, checkOut, adults, children, message });
    }
    case "apartment": {
      const checkIn = date(raw, "checkIn", fields);
      const duration = singleLine(raw, "duration", 30, fields);
      if (duration && !/^(?:[1-9]|1[0-2])-month$|^12-plus-months$/.test(duration)) fields.push("duration");
      const message = text(raw, "message", 2000, fields);
      return finish(fields, { ...base, kind, checkIn, duration, message });
    }
    case "contact": {
      const service = singleLine(raw, "service", 40, fields);
      if (service && !contactServices.has(service)) fields.push("service");
      const query = optionalText(raw, "query", 2000, fields);
      return finish(fields, { ...base, kind, service, query });
    }
    case "managed-housing":
    case "partner": {
      if (expandedHousing) {
        const company = singleLine(raw, "company", 150, fields);
        const city = singleLine(raw, "city", 30, fields);
        if (!["gurugram", "delhi", "noida", "manesar", "pune", "mumbai", "ahmedabad", "chennai", "other"].includes(city)) fields.push("city");
        const duration = singleLine(raw, "duration", 30, fields);
        if (!["six-to-twelve-months", "one-to-two-years", "two-plus-years", "undecided"].includes(duration)) fields.push("duration");
        const area = optionalText(raw, "area", 150, fields);
        const start = date(raw, "start", fields);
        const residents = integer(raw, "residents", 1, 1000, fields);
        const units = integer(raw, "units", 1, 1000, fields);
        const message = optionalText(raw, "message", 2000, fields);
        return finish(fields, { ...base, kind: "managed-housing", version: "company-housing-v1", company, city, duration, area, start, residents, units, message });
      }
      if (raw.version !== undefined && raw.version !== "legacy") fields.push("version");
      const service = singleLine(raw, "service", 40, fields);
      if (service && !serviceOptions.has(service)) fields.push("service");
      const message = optionalText(raw, "message", 2000, fields);
      return finish(fields, { ...base, kind, service, message });
    }
    case "restaurant": {
      const bookingDate = date(raw, "bookingDate", fields);
      const query = optionalText(raw, "query", 2000, fields);
      return finish(fields, { ...base, kind, bookingDate, query });
    }
    case "banquet": {
      const location = singleLine(raw, "location", 120, fields);
      const attendees = integer(raw, "attendees", 1, 1000, fields);
      const eventDate = date(raw, "eventDate", fields);
      const eventType = singleLine(raw, "eventType", 120, fields);
      const details = optionalText(raw, "details", 2000, fields);
      return finish(fields, { ...base, kind, location, attendees, eventDate, eventType, details });
    }
    case "banquets-landing": {
      const location = singleLine(raw, "location", 120, fields);
      const eventDate = date(raw, "eventDate", fields);
      const eventType = singleLine(raw, "eventType", 120, fields);
      const details = optionalText(raw, "details", 2000, fields);
      return finish(fields, { ...base, kind, location, eventDate, eventType, details });
    }
  }
}

function isEnquiryKind(value: unknown): value is EnquiryKind {
  return kinds.includes(value as EnquiryKind);
}

function finish(fields: string[], value: Enquiry): EnquiryValidation {
  return fields.length ? invalid(fields) : { ok: true, value };
}

function invalid(fields: string[]): EnquiryValidation {
  return { ok: false, fields: [...new Set(fields)] };
}

function singleLine(raw: Record<string, unknown>, key: string, max: number, errors: string[]) {
  const value = raw[key];
  if (typeof value !== "string" || !value.trim() || value.length > max || /[\r\n\u0000-\u001f]/.test(value)) {
    errors.push(key);
    return "";
  }
  return value.trim();
}

function text(raw: Record<string, unknown>, key: string, max: number, errors: string[]) {
  const value = raw[key];
  if (typeof value !== "string" || !value.trim() || value.length > max || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(value)) {
    errors.push(key);
    return "";
  }
  return value.trim();
}

function optionalText(raw: Record<string, unknown>, key: string, max: number, errors: string[]) {
  if (raw[key] === undefined || (typeof raw[key] === "string" && !raw[key].trim())) return "";
  return text(raw, key, max, errors);
}

function integer(raw: Record<string, unknown>, key: string, min: number, max: number, errors: string[]) {
  const value = raw[key];
  const number = typeof value === "number" || typeof value === "string" ? Number(value) : NaN;
  if (!Number.isInteger(number) || number < min || number > max ||
    (typeof value === "string" && !/^\d+$/.test(value))) {
    errors.push(key);
    return 0;
  }
  return number;
}

function date(raw: Record<string, unknown>, key: string, errors: string[]) {
  const value = singleLine(raw, key, 10, errors);
  if (value && (!/^\d{4}-\d{2}-\d{2}$/.test(value) ||
    !Number.isFinite(Date.parse(`${value}T00:00:00Z`)) ||
    new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) !== value)) {
    errors.push(key);
    return "";
  }
  return value;
}
