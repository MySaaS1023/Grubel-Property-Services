import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin/", "/admin-login", "/customer-portal", "/subcontractor-portal", "/api/", "/payment", "/schedule-consultation"] }, sitemap: "https://grubelps.com/sitemap.xml" };
}
