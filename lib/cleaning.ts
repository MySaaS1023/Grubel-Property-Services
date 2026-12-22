export const cleaningService = "Vacation Rental Turnover";
export const cleaningStatuses = ["New Request", "Scheduled", "In Progress", "Completed", "Cancelled"] as const;
export type CleaningStatus = (typeof cleaningStatuses)[number];
export const cleaningTransitions: Record<CleaningStatus, readonly CleaningStatus[]> = {
  "New Request": ["Scheduled", "Cancelled"],
  Scheduled: ["In Progress", "Cancelled"],
  "In Progress": ["Completed", "Cancelled"],
  Completed: [],
  Cancelled: [],
};
export const propertyTypes = ["House", "Condo", "Apartment", "Cabin", "Other"] as const;
export const addOnOptions = ["Laundry", "Deep cleaning", "Urgent turnover"] as const;

export function validateCleaningRequest(input: unknown, now = new Date()) {
  const fail = (error: string) => ({ success: false as const, error });
  if (!input || typeof input !== "object" || Array.isArray(input)) return fail("Invalid request.");
  const source = input as Record<string, unknown>;
  const get = (key: string) => typeof source[key] === "string" ? source[key].trim() : "";
  const fullName = get("fullName"), email = get("email").toLowerCase(), phone = get("phone"),
    address = get("address"), propertyType = get("propertyType"), bedrooms = get("bedrooms"),
    bathrooms = get("bathrooms"), date = get("date"), checkout = get("checkout"), checkin = get("checkin"), notes = get("notes");
  const addOns = source.addOns ?? [];
  if (!fullName || fullName.length > 100) return fail("Enter a name (up to 100 characters).");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return fail("Enter a valid email address.");
  if (phone.replace(/\D/g, "").length < 7 || phone.length > 35) return fail("Enter a valid phone number.");
  if (address.length < 8 || address.length > 300) return fail("Enter the complete property address, including city and ZIP code.");
  if (!propertyTypes.includes(propertyType as typeof propertyTypes[number])) return fail("Select the property type.");
  if (!/^(?:[0-9]|1[0-9]|20)$/.test(bedrooms)) return fail("Enter the number of bedrooms (0 for studio, up to 20).");
  if (!/^(?:[1-9]|1[0-9]|20)(?:\.5)?$/.test(bathrooms) || Number(bathrooms) > 20) return fail("Enter bathrooms (1–20, including half bathrooms).");
  const selected = new Date(date + "T00:00:00Z");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(selected.getTime()) || selected.toISOString().slice(0, 10) !== date) return fail("Select a valid cleaning date.");
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Phoenix", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  if (date < today) return fail("Choose today or a future date.");
  const validTime = (value: string) => !value || /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
  if (!validTime(checkout) || !validTime(checkin)) return fail("Enter a valid guest time.");
  if (checkout && checkin && checkout >= checkin) return fail("For a same-day turnover, checkout must be earlier than check-in.");
  if (!Array.isArray(addOns) || addOns.length > addOnOptions.length || addOns.some(v => typeof v !== "string" || !addOnOptions.includes(v as typeof addOnOptions[number]))) return fail("Select valid add-on services.");
  if (notes.length > 2000) return fail("Keep special instructions under 2,000 characters.");
  return { success: true as const, data: { fullName, email, phone, address, propertyType, bedrooms, bathrooms, date, checkout, checkin, addOns: [...new Set(addOns)] as string[], notes } };
}

export function cleaningStatusAllowed(from: string, to: string) {
  return cleaningStatuses.includes(from as CleaningStatus) && cleaningTransitions[from as CleaningStatus].includes(to as CleaningStatus);
}
