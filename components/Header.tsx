import Link from "next/link";

export function Header() {
  return (
    <header className="gps-header">
      <div className="site-container gps-header-inner">
        <Link href="/" className="gps-brand" aria-label="Grubel Property Services home">
          <ImageMark />
          <span><strong>Grubel</strong><small>PROPERTY SERVICES</small></span>
        </Link>
        <nav className="gps-nav" aria-label="Main navigation">
          <Link href="/">Home</Link><Link href="/services">Cleaning services</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
        </nav>
        <Link href="/book-cleaning" className="gps-button gps-header-button">Book a cleaning <span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}

function ImageMark() {
  return <span className="gps-logo-mark" aria-hidden="true"><span>G</span><i /></span>;
}
