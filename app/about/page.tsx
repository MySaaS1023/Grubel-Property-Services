import type { Metadata } from "next";
import { CleaningCallout } from "@/components/CleaningContent";
export const metadata: Metadata = { title: "About Us" };
export default function AboutPage() {
  return <><section className="gps-page-hero"><div className="site-container"><p className="gps-eyebrow">ABOUT GRUBEL</p><h1>Focused on the spaces guests come back to.</h1><p>Grubel Property Services is focused on vacation rental cleaning, helping hosts and property managers in the Prescott area prepare their properties for arriving guests.</p></div></section><section className="gps-section"><div className="site-container gps-about"><img src="/hero/vacation-rental.webp" alt="Freshly prepared rental bedroom" /><div><h2>Simple service. Thoughtful details.</h2><p>We know that a turnover means more than cleaning a room. It means resetting the property, checking the essentials and making sure the next guest walks into a welcoming space.</p><p>Our goal is straightforward communication, clearly confirmed service details and a completion update you can rely on to plan your next arrival.</p></div></div></section><CleaningCallout /></>;
}
