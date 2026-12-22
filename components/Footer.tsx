import Link from "next/link";

export function Footer() {
  return <footer className="gps-footer">
    <div className="site-container gps-footer-content">
      <div><Link href="/" className="gps-brand gps-footer-brand"><span><strong>Grubel</strong><small>PROPERTY SERVICES</small></span></Link><p>Vacation rental cleaning for hosts and property managers.</p><p>Serving Prescott, Prescott Valley, Chino Valley and Dewey-Humboldt, Arizona.</p></div>
      <div><h2>Explore</h2><Link href="/services">Cleaning services</Link><Link href="/book-cleaning">Book a cleaning</Link><Link href="/about">About us</Link></div>
      <div><h2>Get in touch</h2><a href="tel:4804207398">(480) 420-7398</a><a href="mailto:info@grubelps.com">info@grubelps.com</a><Link href="/contact">Contact us</Link></div>
    </div>
    <div className="site-container gps-footer-bottom"><span>© {new Date().getFullYear()} Grubel Property Services</span><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div>
  </footer>;
}
