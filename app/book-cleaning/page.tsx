import type { Metadata } from "next";
import { CleaningRequestForm } from "@/components/CleaningRequestForm";
export const metadata: Metadata = { title: "Book a Vacation Rental Cleaning", description: "Request a cleaning for your short-term rental. Share your property and guest turnover date." };
export default function BookCleaningPage() {
  return <><section className="gps-page-hero"><div className="site-container"><p className="gps-eyebrow">BOOK A CLEANING</p><h1>Plan your next turnover.</h1><p>Tell us a little about your rental and when you need it cleaned. We'll be in touch to confirm availability and pricing.</p></div></section><section className="gps-booking"><div className="site-container gps-booking-grid"><CleaningRequestForm/><aside className="gps-booking-note"><h2>What happens next?</h2><ol><li>We review the property and requested date.</li><li>We confirm the cleaning scope and quote.</li><li>Once you accept and we confirm availability, your turnover is scheduled.</li></ol><p className="mt-5">Questions? <a className="underline" href="tel:4804207398">(480) 420-7398</a></p></aside></div></section></>;
}
