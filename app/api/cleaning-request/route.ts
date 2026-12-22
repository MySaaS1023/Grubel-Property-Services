import { NextResponse } from "next/server";
import { cleaningService, validateCleaningRequest } from "@/lib/cleaning";
import { createServiceSupabaseClient } from "@/lib/supabase/server";
import { queueOperationalEmail } from "@/lib/email";

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ error: "Send a valid cleaning request." }, { status: 415 });
  }
  let payload: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 12_000) return NextResponse.json({ error: "Request too large." }, { status: 413 });
    payload = JSON.parse(raw);
  } catch { return NextResponse.json({ error: "Invalid cleaning request." }, { status: 400 }); }
  const validation = validateCleaningRequest(payload);
  if (!validation.success) return NextResponse.json({ error: validation.error }, { status: 400 });
  const d = validation.data;
  const supabase = createServiceSupabaseClient();
  if (!supabase) return NextResponse.json({ error: "Online booking is temporarily unavailable. Please contact us directly." }, { status: 503 });
  const description = [
    `Bedrooms: ${d.bedrooms} | Bathrooms: ${d.bathrooms}`,
    `Guest checkout: ${d.checkout || "Not specified"}`,
    `Same-day check-in: ${d.checkin || "Not specified"}`,
    `Add-ons: ${d.addOns.join(", ") || "None"}`,
    `Instructions: ${d.notes || "None"}`,
  ].join("\n");
  try {
    const result = await supabase.from("service_requests").insert({
      customer_name: d.fullName, customer_email: d.email, customer_phone: d.phone,
      service_type: cleaningService, property_address: d.address, property_type: d.propertyType,
      preferred_date: d.date, project_description: description, status: "New Request",
    }).select("id").single();
    if (result.error || !result.data) {
      console.error("[cleaning-request] database insert failed", result.error?.code);
      return NextResponse.json({ error: "We couldn't save your request. Please try again or contact us." }, { status: 503 });
    }
    const id = result.data.id as string;
    const detail = `Property: ${d.address}\nRequested turnover: ${d.date}\n${description}`;
    const messages = await Promise.allSettled([
      queueOperationalEmail({ type: "new_service_request", subject: "New vacation rental cleaning request", text: `Host: ${d.fullName}\nEmail: ${d.email}\nPhone: ${d.phone}\n${detail}\nRequest ID: ${id}`, data: { requestId: id } }),
      queueOperationalEmail({ type: "new_service_request", to: d.email, subject: "We received your cleaning request | Grubel", text: `Hi ${d.fullName},\n\nThank you for requesting vacation rental cleaning with Grubel Property Services.\n\n${detail}\n\nWe will confirm your quote and availability before booking. This is not a confirmed reservation.\n\nGrubel Property Services\ninfo@grubelps.com | (480) 420-7398`, data: { requestId: id } }),
    ]);
    const customerEmail = messages[1];
    if (messages[0].status === "rejected" || !messages[0].value.sent) console.error("[cleaning-request] admin notification not sent", id);
    return NextResponse.json({ success: true, emailSent: customerEmail.status === "fulfilled" && customerEmail.value.sent }, { status: 201 });
  } catch {
    console.error("[cleaning-request] unable to save request");
    return NextResponse.json({ error: "Booking is temporarily unavailable. Please contact us directly." }, { status: 503 });
  }
}
