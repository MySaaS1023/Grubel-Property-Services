import type { Metadata } from "next";
import "./globals.css";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: {
    default: "Prescott Vacation Rental Cleaning | Grubel Property Services",
    template: "%s | Grubel Property Services",
  },
  description:
    "Vacation rental turnover cleaning for Airbnb and Vrbo hosts and property managers in Prescott, Prescott Valley, Chino Valley and Dewey-Humboldt, Arizona.",
  metadataBase: new URL("https://grubelps.com"),
  icons: {
    icon: "/favicon.ico?v=2",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-charcoal antialiased">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}

