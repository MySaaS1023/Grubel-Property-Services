import Link from "next/link";

export const included = [
  ["Bedrooms & linens", "Change host-provided bed linens, make beds, dust furniture and vacuum floors."],
  ["Kitchen", "Wipe counters, clean sinks and surfaces, empty the trash and tidy appliances."],
  ["Bathrooms", "Clean toilets, showers, sinks and mirrors; replace host-provided towels."],
  ["Living spaces", "Dust, vacuum and mop floors, reset furnishings and tidy shared spaces."],
  ["Supply check", "Restock host-provided essentials and flag any items that are running low."],
  ["Guest-ready check", "Share completion photos and report visible damage or missing items."],
] as const;

export const addOns = [
  ["Laundry", "Wash and dry linens or towels when requested and the setup allows."],
  ["Deep cleaning", "Additional attention for properties that need more than a standard turnover."],
  ["Urgent turnovers", "Ask about short-notice openings; availability is confirmed individually."],
] as const;

export function CleaningButton({ href = "/book-cleaning", children = "Request a cleaning", secondary = false }: { href?: string; children?: React.ReactNode; secondary?: boolean }) {
  return <Link href={href} className={secondary ? "gps-button gps-button-secondary" : "gps-button"}>{children}<span aria-hidden="true">↗</span></Link>;
}

export function CleaningChecklist() {
  return <div className="gps-checklist">{included.map(([name, detail]) => <article key={name}><span aria-hidden="true" className="gps-check">✓</span><div><h3>{name}</h3><p>{detail}</p></div></article>)}</div>;
}

export function CleaningCallout() {
  return <section className="gps-cta"><div className="site-container gps-cta-inner"><div><h2>Let's get your rental guest-ready.</h2><p>Tell us about your property and your next turnover. We'll confirm availability and provide a quote.</p></div><CleaningButton>Request a cleaning</CleaningButton></div></section>;
}
