"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { addOnOptions, propertyTypes } from "@/lib/cleaning";

export function CleaningRequestForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setError("");
    const form = new FormData(event.currentTarget);
    const values = Object.fromEntries(form.entries());
    setPending(true);
    try {
      const response = await fetch("/api/cleaning-request", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, addOns: form.getAll("addOns") }),
      });
      const body = await response.json();
      if (!response.ok || !body.success) throw new Error(body.error || "Your request could not be saved. Please try again.");
      setEmailSent(Boolean(body.emailSent));
      setSubmitted(true);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Your request could not be saved. Please try again.");
    } finally { setPending(false); }
  }

  if (submitted) return <div className="gps-form" role="status"><h2 className="text-3xl font-semibold">Your request is received!</h2><p className="mt-4 leading-7">We will review your property details, confirm availability and send you a quote. Your cleaning date is not confirmed until you hear from us.</p><p className="mt-3 text-sm">{emailSent ? "A receipt has been sent to your email." : "We saved your request, but the email receipt may not have been delivered. Please contact us if you need assistance."}</p><button className="gps-button mt-6" onClick={() => setSubmitted(false)}>Request another cleaning</button></div>;

  return <form className="gps-form" onSubmit={submit}>
    <fieldset><legend>Contact details</legend><div className="gps-form-grid">
      <label className="gps-field">Full name<input name="fullName" autoComplete="name" required maxLength={100}/></label>
      <label className="gps-field">Email<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
      <label className="gps-field">Phone<input name="phone" type="tel" autoComplete="tel" required maxLength={35}/></label>
    </div></fieldset>
    <fieldset><legend>Rental property</legend><div className="gps-form-grid">
      <label className="gps-field gps-field-wide">Property address<input name="address" placeholder="Street, unit, city, state, ZIP" required maxLength={300}/></label>
      <label className="gps-field gps-field-wide">Property type<select name="propertyType" required defaultValue=""><option value="" disabled>Select property type</option>{propertyTypes.map(type => <option key={type}>{type}</option>)}</select></label>
      <label className="gps-field">Bedrooms<input name="bedrooms" type="number" min={0} max={20} step={1} required placeholder="0 for studio"/></label>
      <label className="gps-field">Bathrooms<input name="bathrooms" type="number" min={1} max={20} step={0.5} required placeholder="e.g. 1.5"/></label>
    </div></fieldset>
    <fieldset><legend>Turnover schedule</legend><div className="gps-form-grid">
      <label className="gps-field gps-field-wide">Requested cleaning date<input name="date" type="date" required min={new Intl.DateTimeFormat("en-CA", { timeZone: "America/Phoenix", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date())}/></label>
      <label className="gps-field">Guest checkout (optional)<input name="checkout" type="time"/></label>
      <label className="gps-field">Next guest check-in, same day (optional)<input name="checkin" type="time"/></label>
    </div><aside className="mt-3">Indicate later check-in dates or time-sensitive requirements in the notes below.</aside></fieldset>
    <fieldset><legend>Additional services</legend><div className="flex flex-wrap gap-5 text-sm">{addOnOptions.map(item => <label className="flex items-center gap-2" key={item}><input name="addOns" value={item} type="checkbox" className="h-4 w-4 accent-green-800"/>{item}</label>)}</div>
    <label className="gps-field mt-5">Special instructions (optional)<textarea name="notes" rows={4} maxLength={2000} placeholder="Laundry setup, supplies, recurring turnover needs, or other instructions. Please do not include door codes or passwords."/></label></fieldset>
    {error && <p role="alert" className="gps-status gps-status-error">{error}</p>}
    <p className="mb-4 text-sm leading-6 text-charcoal/70">Submitting a request does not reserve a time or charge you. We will confirm availability, scope and price before booking.</p>
    <button className="gps-button" disabled={pending} type="submit">{pending ? "Sending request…" : "Request cleaning"}<span aria-hidden="true">↗</span></button>
  </form>;
}
