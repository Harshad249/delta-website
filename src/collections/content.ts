import type { CollectionConfig, Field } from "payload";
import { anyone, loggedIn } from "./access";
import { contentHooks } from "./hooks";

const order: Field = {
  name: "order",
  type: "number",
  defaultValue: 0,
  admin: { position: "sidebar", description: "Lower numbers are shown first." },
};

const contentAccess = { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn };

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Image / file", plural: "Images & files" },
  admin: { group: "Site content", description: "Photos, logos and public documents used on the website." },
  access: contentAccess,
  hooks: contentHooks,
  upload: {
    staticDir: "media",
    mimeTypes: ["image/*", "application/pdf"],
  },
  fields: [{ name: "alt", label: "Description (for accessibility and SEO)", type: "text", required: true }],
};

export const Services: CollectionConfig = {
  slug: "services",
  admin: { group: "Site content", useAsTitle: "title", defaultColumns: ["title", "slug", "order"] },
  defaultSort: "order",
  access: contentAccess,
  hooks: contentHooks,
  fields: [
    { name: "title", type: "text", required: true },
    { name: "shortTitle", label: "Short title (menus and cards)", type: "text", required: true },
    { name: "slug", type: "text", required: true, unique: true, index: true, admin: { position: "sidebar", description: "Web address: /services/<slug>" } },
    order,
    { name: "tagline", type: "textarea", required: true },
    { name: "image", type: "upload", relationTo: "media" },
    {
      type: "tabs",
      tabs: [
        {
          label: "Overview",
          fields: [
            { name: "overview", type: "array", labels: { singular: "Paragraph", plural: "Paragraphs" }, fields: [{ name: "text", type: "textarea", required: true }] },
            {
              name: "included",
              label: "What’s included",
              type: "array",
              labels: { singular: "Item", plural: "Items" },
              fields: [
                { name: "title", type: "text", required: true },
                { name: "text", label: "Description (optional)", type: "textarea" },
              ],
            },
            {
              name: "download",
              type: "group",
              admin: { description: "Optional downloadable document, e.g. a scope of accreditation." },
              fields: [
                { name: "label", type: "text" },
                { name: "file", type: "upload", relationTo: "media" },
              ],
            },
          ],
        },
        {
          label: "Equipment",
          fields: [
            { name: "equipment", label: "Equipment used", type: "relationship", relationTo: "equipment", hasMany: true },
            { name: "equipmentNote", label: "Equipment note", type: "textarea" },
            {
              name: "methods",
              label: "Inspection methods (sections with a machine each)",
              type: "array",
              fields: [
                { name: "anchor", type: "text", required: true, admin: { description: "Short id for links, e.g. cmm" } },
                { name: "title", type: "text", required: true },
                { name: "text", type: "textarea", required: true },
                { name: "machine", type: "relationship", relationTo: "equipment" },
              ],
            },
            { name: "showCapabilities", label: "Show measurement capability table", type: "checkbox", defaultValue: false },
          ],
        },
        {
          label: "FAQs",
          fields: [
            {
              name: "faqs",
              label: "FAQs",
              type: "array",
              labels: { singular: "Question", plural: "Questions" },
              fields: [
                { name: "q", label: "Question", type: "text", required: true },
                { name: "a", label: "Answer", type: "textarea", required: true },
              ],
            },
          ],
        },
        { label: "SEO", fields: [{ name: "metaDescription", label: "Search result description", type: "textarea", maxLength: 300 }] },
      ],
    },
  ],
};

export const Equipment: CollectionConfig = {
  slug: "equipment",
  labels: { singular: "Machine", plural: "Equipment" },
  admin: { group: "Site content", useAsTitle: "name", defaultColumns: ["name", "make", "type", "order"] },
  defaultSort: "order",
  access: contentAccess,
  hooks: contentHooks,
  fields: [
    { name: "name", type: "text", required: true },
    { name: "make", type: "text", required: true },
    { name: "type", label: "Type (e.g. CMM, Laser tracker)", type: "text", required: true },
    { name: "anchor", type: "text", required: true, admin: { position: "sidebar", description: "Short id for links, e.g. cmm" } },
    order,
    { name: "image", type: "upload", relationTo: "media" },
    { name: "summary", type: "textarea" },
    {
      name: "specs",
      label: "Specifications",
      type: "array",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "value", type: "text", required: true },
      ],
    },
    { name: "software", type: "text" },
  ],
};

export const INDUSTRIES = [
  { label: "Aerospace", value: "aerospace" },
  { label: "Automotive", value: "automotive" },
  { label: "Defence", value: "defence" },
  { label: "Medical", value: "medical" },
  { label: "Domestic appliances & controls", value: "appliances" },
  { label: "Metals & forgings", value: "metals" },
  { label: "Other", value: "other" },
];

export const Clients: CollectionConfig = {
  slug: "clients",
  admin: { group: "Site content", useAsTitle: "name", defaultColumns: ["name", "industry", "order"] },
  defaultSort: "order",
  access: contentAccess,
  hooks: contentHooks,
  fields: [
    { name: "name", label: "Name and city", type: "text", required: true },
    { name: "logo", type: "upload", relationTo: "media" },
    { name: "industry", type: "select", options: INDUSTRIES, defaultValue: "other", required: true },
    order,
  ],
};

export const Products: CollectionConfig = {
  slug: "products",
  admin: { group: "Site content", useAsTitle: "name", defaultColumns: ["name", "note", "order"] },
  defaultSort: "order",
  access: contentAccess,
  hooks: contentHooks,
  fields: [
    { name: "name", type: "text", required: true },
    { name: "note", label: "Note (e.g. accuracy)", type: "text" },
    { name: "image", type: "upload", relationTo: "media" },
    order,
  ],
};

export const GalleryPhotos: CollectionConfig = {
  slug: "gallery-photos",
  labels: { singular: "Gallery photo", plural: "Gallery photos" },
  admin: { group: "Site content", useAsTitle: "caption", defaultColumns: ["caption", "group", "order"] },
  defaultSort: "order",
  access: contentAccess,
  hooks: contentHooks,
  fields: [
    { name: "image", type: "upload", relationTo: "media", required: true },
    { name: "caption", type: "text", required: true },
    {
      name: "group",
      type: "select",
      required: true,
      defaultValue: "lab",
      options: [
        { label: "Our lab and work", value: "lab" },
        { label: "Training & consulting", value: "training" },
      ],
    },
    order,
  ],
};
