// Read-only data access for the public site. Everything is cached and tagged, and the
// CMS hooks expire the tag whenever content is edited in /admin.
import config from "@payload-config";
import { cacheLife, cacheTag } from "next/cache";
import { getPayload } from "payload";

import { CONTENT_TAG } from "@/collections/hooks";
import { company as defaults } from "@/content/site";

const payload = () => getPayload({ config });

function tag() {
  cacheTag(CONTENT_TAG);
  cacheLife("max");
}

export async function getSettings() {
  "use cache";
  tag();
  return (await payload()).findGlobal({ slug: "site-settings", depth: 0 });
}

/** Company contact details in the shape the components use, with CMS values over the built-in defaults. */
export async function getCompany() {
  const s = await getSettings();
  const phones = s.phones?.length ? s.phones.map((p) => ({ display: p.display, tel: p.tel })) : defaults.phones;
  const emails = s.emails?.length ? s.emails.map((e) => e.email) : defaults.emails;
  return {
    ...defaults,
    phones,
    primaryPhone: phones[0],
    whatsapp: s.whatsapp || defaults.whatsapp,
    emails,
    email: emails[0],
    hours: s.hours || defaults.hours,
    address: {
      ...defaults.address,
      label: s.address?.label || defaults.address.label,
      street: s.address?.street || defaults.address.street,
      locality: s.address?.locality || defaults.address.locality,
      postalCode: s.address?.postalCode || defaults.address.postalCode,
    },
    gst: s.gst || defaults.gst,
    mapEmbed: s.mapEmbed || defaults.mapEmbed,
    mapLink: s.mapLink || defaults.mapLink,
    social: {
      facebook: s.social?.facebook || defaults.social.facebook,
      instagram: s.social?.instagram || defaults.social.instagram,
      linkedin: s.social?.linkedin || defaults.social.linkedin,
    },
  };
}
export type Company = Awaited<ReturnType<typeof getCompany>>;

export async function getServices() {
  "use cache";
  tag();
  const res = await (await payload()).find({ collection: "services", sort: "order", depth: 2, limit: 100 });
  return res.docs;
}

export async function getService(slug: string) {
  const all = await getServices();
  return all.find((s) => s.slug === slug);
}

export async function getEquipment() {
  "use cache";
  tag();
  return (await (await payload()).find({ collection: "equipment", sort: "order", depth: 1, limit: 100 })).docs;
}

export async function getClients() {
  "use cache";
  tag();
  return (await (await payload()).find({ collection: "clients", sort: "order", depth: 1, limit: 200 })).docs;
}

export async function getProducts() {
  "use cache";
  tag();
  return (await (await payload()).find({ collection: "products", sort: "order", depth: 1, limit: 200 })).docs;
}

export async function getGallery() {
  "use cache";
  tag();
  return (await (await payload()).find({ collection: "gallery-photos", sort: "order", depth: 1, limit: 500 })).docs;
}

export { mediaAlt, mediaUrl } from "./media";
