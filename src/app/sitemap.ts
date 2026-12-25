import type { MetadataRoute } from "next";
import { company } from "@/content/site";
import { getServices } from "@/lib/cms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = company.url;
  const pages = ["", "/about", "/services", "/equipment", "/industries", "/products", "/gallery", "/careers", "/contact", "/enquiry"];
  const services = await getServices();
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: `${base}/services/${s.slug}`, lastModified: s.updatedAt, changeFrequency: "monthly" as const, priority: 0.9 })),
  ];
}
