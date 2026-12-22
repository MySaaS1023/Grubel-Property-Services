import type { Metadata } from "next";
import { CleaningButton } from "@/components/CleaningContent";
export const metadata: Metadata = { title: "Contact" };
export default function ContactPage() {
  return <><section className="gps-page-hero"><div className="site-container"><p className="gps-eyebrow">CONTACT</p><h1>Let's talk about your rental.</h1><p>Serving Prescott, Prescott Valley, Chino Valley and Dewey-Humboldt, Arizona. Questions about recurring turnovers, property requirements or a specific cleaning date? Get in touch.</p></div></section><section className="gps-section"><div className="site-container gps-contact-grid"><article><h2>Call us</h2><a href="tel:4804207398">(480) 420-7398</a></article><article><h2>Email us</h2><a href="mailto:info@grubelps.com">info@grubelps.com</a></article><article><h2>Ready to schedule?</h2><p>Send us your property and turnover details.</p><CleaningButton /></article></div></section></>;
}
