// Fills an empty database with the content of the current deltametrology.in site, so the
// new site works straight away. Runs on startup; does nothing once services exist.
import fs from "fs";
import path from "path";
import type { Payload } from "payload";

import { company, hero } from "@/content/site";
import { clients } from "./clients";
import { equipment } from "./equipment";
import { galleryGroups, products } from "./pages";
import { services } from "./services";

const ctx = { skipRevalidate: true };

// Which industry each client belongs to (by position in seed/clients.ts)
type Industry = "aerospace" | "automotive" | "defence" | "medical" | "appliances" | "metals" | "other";
const clientIndustry: Record<string, Industry> = {
  "Tata Advanced Systems, Hyderabad": "aerospace",
  "TBAL, Hyderabad": "aerospace",
  "Kun Aerospace, Chennai": "aerospace",
  "Godrej Aerospace, Mumbai": "aerospace",
  "Dassault Aviation, France": "aerospace",
  "Tata Motors Ltd, Pune": "automotive",
  "Bosch Ltd, Pune": "automotive",
  "Varroc Engineering, Aurangabad": "automotive",
  "Dellorto India, Pune": "automotive",
  "Hema Industry, Istanbul, Turkey": "automotive",
  "Aktaş Holding, Bursa, Turkey": "automotive",
  "Mahindra Defence, Pune": "defence",
  "Philips Healthcare, Pune": "medical",
  "Otter Controls Ltd, Pune": "appliances",
  "General Industrial Controls, Pune": "appliances",
  "Astra Metals Ltd, Goa": "metals",
};

export async function seedIfEmpty(payload: Payload) {
  let totalDocs = 0;
  try {
    ({ totalDocs } = await payload.count({ collection: "services" }));
  } catch {
    return; // tables not created yet (migrations still to run)
  }
  if (totalDocs > 0) return;

  payload.logger.info("Seeding the CMS with the current website content…");
  const mediaCache = new Map<string, number>();

  /** Upload a file from /public into Media once; returns its id, or undefined if the file isn't there. */
  async function media(urlOrPath: string | undefined, alt: string) {
    if (!urlOrPath) return undefined;
    const file = path.basename(urlOrPath);
    if (mediaCache.has(file)) return mediaCache.get(file);
    const candidates = [path.join(process.cwd(), "public", "images", file), path.join(process.cwd(), "public", "docs", file)];
    const filePath = candidates.find((p) => fs.existsSync(p));
    if (!filePath) {
      payload.logger.warn(`Seed: ${file} not found in public/, skipped. Run npm run images:download first.`);
      return undefined;
    }
    try {
      const doc = await payload.create({ collection: "media", data: { alt }, filePath, context: ctx });
      mediaCache.set(file, doc.id as number);
      return doc.id as number;
    } catch (e) {
      payload.logger.warn(`Seed: could not upload ${file} (${(e as Error).message}), skipped.`);
      return undefined;
    }
  }

  // Equipment
  const equipmentIds = new Map<string, number>();
  for (const [i, e] of equipment.entries()) {
    const doc = await payload.create({
      collection: "equipment",
      context: ctx,
      data: {
        name: e.name,
        make: e.make,
        type: e.type,
        anchor: e.id,
        order: i,
        image: await media(e.image, `${e.make} ${e.name}`),
        summary: e.summary,
        specs: e.specs,
        software: e.software,
      },
    });
    equipmentIds.set(e.id, doc.id as number);
  }

  // Services
  for (const [i, s] of services.entries()) {
    await payload.create({
      collection: "services",
      context: ctx,
      data: {
        title: s.title,
        shortTitle: s.shortTitle,
        slug: s.slug,
        order: i,
        tagline: s.tagline,
        image: await media(s.image, s.imageAlt),
        overview: s.overview.map((text) => ({ text })),
        included: s.included,
        download: s.download ? { label: s.download.label, file: await media(s.download.href, s.download.label) } : undefined,
        equipment: (s.equipmentIds ?? []).map((id) => equipmentIds.get(id)).filter((v) => v !== undefined),
        equipmentNote: s.equipmentNote,
        methods: s.subServices?.map((m) => ({ anchor: m.id, title: m.title, text: m.text, machine: equipmentIds.get(m.equipmentId) })),
        showCapabilities: s.slug === "dimensional-inspection",
        faqs: s.faqs,
        metaDescription: s.metaDescription,
      },
    });
  }

  for (const [i, c] of clients.entries()) {
    await payload.create({
      collection: "clients",
      context: ctx,
      data: { name: c.name, logo: await media(c.logo, `${c.name} logo`), industry: clientIndustry[c.name] ?? "other", order: i },
    });
  }

  for (const [i, p] of products.entries()) {
    await payload.create({ collection: "products", context: ctx, data: { name: p.name, note: p.note, image: await media(p.image, p.name), order: i } });
  }

  let order = 0;
  for (const g of galleryGroups) {
    const group = g.title.startsWith("Training") ? "training" : "lab";
    for (const ph of g.photos) {
      const image = await media(ph.src, ph.alt);
      if (image) await payload.create({ collection: "gallery-photos", context: ctx, data: { image, caption: ph.alt, group, order: order++ } });
    }
  }

  await payload.updateGlobal({
    slug: "site-settings",
    context: ctx,
    data: {
      phones: company.phones,
      whatsapp: company.whatsapp,
      emails: company.emails.map((email) => ({ email })),
      hours: company.hours,
      address: { label: company.address.label, street: company.address.street, locality: company.address.locality, postalCode: company.address.postalCode },
      gst: company.gst,
      mapEmbed: company.mapEmbed,
      mapLink: company.mapLink,
      social: { facebook: "", instagram: "", linkedin: "" },
      heroEyebrow: hero.eyebrow,
      heroTitle: hero.title,
      heroText: hero.text,
    },
  });

  payload.logger.info("Seeding complete.");
}
