import type { Metadata } from "next";
import { addOns, CleaningCallout, CleaningChecklist } from "@/components/CleaningContent";
export const metadata: Metadata = { title: "Prescott Vacation Rental Cleaning Services" };
export default function ServicesPage() {
  return <><section className="gps-page-hero"><div className="site-container"><p className="gps-eyebrow">CLEANING SERVICES</p><h1>Prepared for the next guest.</h1><p>We specialize in short-term rental turnovers in Prescott, Prescott Valley, Chino Valley and Dewey-Humboldt. Every request is quoted based on property size, condition, timing and the services needed.</p></div></section>
  <section className="gps-section"><div className="site-container"><div className="gps-section-intro"><h2>Standard turnover cleaning</h2><p>The essentials that make a property feel refreshed between stays.</p></div><CleaningChecklist /></div></section>
  <section className="gps-section gps-section-tint"><div className="site-container"><div className="gps-section-intro"><h2>Additional services</h2><p>Request these add-ons when you book. We'll confirm availability and any additional cost.</p></div><div className="gps-steps">{addOns.map(([name, detail]) => <article key={name}><h3>{name}</h3><p>{detail}</p></article>)}</div></div></section>
  <CleaningCallout /></>;
}
