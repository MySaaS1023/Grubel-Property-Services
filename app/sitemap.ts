import type { MetadataRoute } from "next";
const baseUrl = "https://grubelps.com";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/about", "/book-cleaning", "/contact", "/privacy", "/terms"].map(route => ({ url: baseUrl + route, changeFrequency: "monthly", priority: route === "" ? 1 : 0.7 }));
}
