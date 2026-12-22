import { CleaningButton, CleaningCallout, CleaningChecklist } from "@/components/CleaningContent";

export default function Home() {
  return <>
    <section className="gps-hero">
      <div className="site-container gps-hero-grid">
        <div className="gps-hero-copy">
          <p className="gps-eyebrow">PRESCOTT AREA · VACATION RENTAL CLEANING</p>
          <h1>Fresh stays.<br />Happy arrivals.</h1>
          <p className="gps-lead">Vacation rental turnover cleaning for Airbnb and Vrbo hosts, short-term rental owners, and property managers in Prescott and surrounding communities.</p>
          <div className="gps-actions"><CleaningButton /><CleaningButton href="/services" secondary>Explore services</CleaningButton></div>
        </div>
        <div className="gps-hero-image"><img src="/hero/vacation-rental.webp" alt="A guest-ready vacation rental bedroom with crisp linens and folded towels" /><div className="gps-photo-note"><span aria-hidden="true">✓</span><div><strong>Guest-ready, every turnover.</strong><small>Cleaning, linens & finishing touches</small></div></div></div>
      </div>
    </section>
    <section className="gps-proof"><div className="site-container gps-proof-grid"><div><strong>Turnover cleaning</strong><span>Between guest stays</span></div><div><strong>Local service area</strong><span>Prescott, Prescott Valley, Chino Valley and Dewey-Humboldt</span></div><div><strong>Completion updates</strong><span>Photos and visible issue reporting</span></div></div></section>
    <section className="gps-section"><div className="site-container"><div className="gps-section-intro"><p className="gps-eyebrow">WHAT WE DO</p><h2>All the little things that make a great stay.</h2><p>From fresh sheets to spotless bathrooms, we help prepare your rental for the next arrival.</p></div><CleaningChecklist /></div></section>
    <section className="gps-section gps-section-tint"><div className="site-container"><div className="gps-section-intro"><p className="gps-eyebrow">HOW IT WORKS</p><h2>One less thing on your hosting list.</h2></div><div className="gps-steps"><article><span>01</span><h3>Request your turnover</h3><p>Share property details, the cleaning date and your guest arrival window.</p></article><article><span>02</span><h3>Confirm the cleaning</h3><p>We'll check availability, send a quote and confirm the scope with you.</p></article><article><span>03</span><h3>Welcome the next guest</h3><p>Receive a completion update and photos once the property has been prepared.</p></article></div></div></section>
    <CleaningCallout />
  </>;
}
