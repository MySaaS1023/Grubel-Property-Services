import { AdminShell } from "@/components/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { cleaningService, cleaningStatuses, cleaningTransitions, type CleaningStatus } from "@/lib/cleaning";
import { createServiceSupabaseClient } from "@/lib/supabase/server";
import { updateCleaningStatus } from "./actions";

export const dynamic = "force-dynamic";

export default async function CleaningAdminPage({ searchParams }: { searchParams: Promise<{ result?: string }> }) {
  await requireAdmin();
  const { result } = await searchParams;
  const supabase = createServiceSupabaseClient();
  const query = supabase ? await supabase.from("service_requests").select("id,customer_name,customer_email,customer_phone,property_address,property_type,preferred_date,project_description,status").eq("service_type", cleaningService).order("preferred_date", { ascending: true }).order("created_at", { ascending: false }) : null;
  const rows = query?.data ?? [];
  const failed = !query || !!query.error;
  return <AdminShell title="Vacation rental cleanings" description="Review turnover requests, agree on pricing and availability with the host, then update the cleaning status.">
    {result && <p role="status" className={`mb-5 rounded-lg p-4 ${result === "saved" ? "bg-green-100" : "bg-amber-100"}`}>{result === "saved" ? "Status updated." : result === "email" ? "Status saved, but the customer email could not be sent. Please contact the host directly." : "Status could not be updated. Please refresh and try again."}</p>}
    {failed ? <p role="alert" className="rounded-lg bg-amber-100 p-4">Booking records could not be loaded. Check the database connection.</p> : <>
      <div className="mb-6 grid gap-3 sm:grid-cols-3">{["New Request", "Scheduled", "Completed"].map(status => <div key={status} className="rounded-lg border bg-white p-5"><p className="text-sm font-semibold">{status}</p><p className="mt-2 text-3xl font-bold">{rows.filter(row => row.status === status).length}</p></div>)}</div>
      {!rows.length ? <p className="rounded-lg border bg-white p-8">No turnover requests yet.</p> : <div className="grid gap-4">{rows.map(row => {
        const status = row.status as CleaningStatus;
        const options = cleaningStatuses.includes(status) ? cleaningTransitions[status] : [];
        return <article key={row.id} className="rounded-xl border bg-white p-5 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl font-bold">{row.property_address}</h2><p className="mt-1 text-sm">{row.property_type} · {row.preferred_date || "Date not provided"}</p></div><span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-900">{row.status}</span></div><div className="mt-4 grid gap-4 md:grid-cols-2"><div><h3 className="font-semibold">Host</h3><p>{row.customer_name}</p><a className="block break-all text-blue-800 underline" href={`mailto:${row.customer_email}`}>{row.customer_email}</a><a className="block text-blue-800 underline" href={`tel:${row.customer_phone}`}>{row.customer_phone}</a></div><div><h3 className="font-semibold">Turnover details</h3><p className="whitespace-pre-wrap break-words text-sm">{row.project_description}</p></div></div>{options.length > 0 && <form action={updateCleaningStatus} className="mt-5 flex flex-wrap items-end gap-3 border-t pt-4"><input type="hidden" name="id" value={row.id}/><label className="grid gap-1 text-sm font-semibold">Update status<select name="status" required defaultValue="" className="rounded-md border p-2"><option value="" disabled>Select next status</option>{options.map(option => <option key={option}>{option}</option>)}</select></label><button className="rounded-md bg-navy px-4 py-2 text-sm font-bold text-white" type="submit">Save status</button>{status === "New Request" && <p className="w-full text-xs text-charcoal/70">Only mark Scheduled after agreeing on the price, date, and availability with the host.</p>}</form>}</article>;
      })}</div>}
    </>}
  </AdminShell>;
}
