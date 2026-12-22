"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { cleaningService, cleaningStatusAllowed } from "@/lib/cleaning";
import { createServiceSupabaseClient } from "@/lib/supabase/server";
import { queueOperationalEmail } from "@/lib/email";

export async function updateCleaningStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const next = String(formData.get("status") ?? "");
  const supabase = createServiceSupabaseClient();
  if (!supabase || !/^[0-9a-f-]{36}$/i.test(id)) redirect("/admin/cleaning?result=error");
  const { data: row, error } = await supabase.from("service_requests").select("id,status,customer_email,customer_name,property_address,preferred_date").eq("id", id).eq("service_type", cleaningService).maybeSingle();
  if (error || !row || !cleaningStatusAllowed(row.status, next)) redirect("/admin/cleaning?result=error");
  const { data: updated, error: updateError } = await supabase.from("service_requests").update({ status: next, updated_at: new Date().toISOString() }).eq("id", id).eq("service_type", cleaningService).eq("status", row.status).select("id").maybeSingle();
  if (updateError || !updated) redirect("/admin/cleaning?result=error");
  let delivered = true;
  try {
    if (next !== "In Progress") {
      const detail = next === "Scheduled" ? "Your turnover is confirmed for the requested date. Please refer to the previously agreed quote and access instructions." : next === "Completed" ? "Your cleaning has been marked complete. Please contact us for completion photos or any questions." : "Your cleaning request has been cancelled. Please contact us if you need to reschedule.";
      const result = await queueOperationalEmail({ type: "customer_status_update", to: row.customer_email, subject: `Vacation rental cleaning: ${next}`, text: `Hi ${row.customer_name},\n\n${detail}\n\nProperty: ${row.property_address}\nCleaning date: ${row.preferred_date}\n\nGrubel Property Services\ninfo@grubelps.com`, data: { requestId: id } });
      delivered = result.sent;
    }
  } catch { delivered = false; }
  revalidatePath("/admin/cleaning");
  redirect(`/admin/cleaning?result=${delivered ? "saved" : "email"}`);
}
