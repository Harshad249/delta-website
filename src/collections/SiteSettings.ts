import type { GlobalConfig } from "payload";
import { anyone, loggedIn } from "./access";
import { revalidateGlobal } from "./hooks";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Contact details & home page",
  admin: { group: "Site content" },
  access: { read: anyone, update: loggedIn },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Contact details",
          fields: [
            {
              name: "phones",
              type: "array",
              minRows: 1,
              admin: { description: "The first number is shown in the top bar and on call buttons." },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "display", label: "As shown (e.g. +91 88303 54359)", type: "text", required: true },
                    { name: "tel", label: "Dial format (e.g. +918830354359)", type: "text", required: true },
                  ],
                },
              ],
            },
            { name: "whatsapp", label: "WhatsApp number (digits only, with country code)", type: "text", required: true },
            {
              name: "emails",
              type: "array",
              minRows: 1,
              admin: { description: "The first address is the main one." },
              fields: [{ name: "email", type: "email", required: true }],
            },
            { name: "hours", label: "Working hours", type: "text", required: true },
            {
              name: "address",
              type: "group",
              fields: [
                { name: "label", type: "text", defaultValue: "Office & Laboratory" },
                { name: "street", type: "textarea", required: true },
                {
                  type: "row",
                  fields: [
                    { name: "locality", label: "Area, city", type: "text", required: true },
                    { name: "postalCode", label: "PIN code", type: "text", required: true },
                  ],
                },
              ],
            },
            { name: "gst", label: "GST number", type: "text" },
            { name: "mapEmbed", label: "Google Maps embed URL", type: "text" },
            { name: "mapLink", label: "Google Maps directions link", type: "text" },
            {
              name: "social",
              type: "group",
              fields: [
                { name: "facebook", type: "text" },
                { name: "instagram", type: "text" },
                { name: "linkedin", label: "LinkedIn", type: "text" },
              ],
            },
          ],
        },
        {
          label: "Home page",
          fields: [
            { name: "heroEyebrow", label: "Hero: small line above title", type: "text" },
            { name: "heroTitle", label: "Hero: title", type: "text" },
            { name: "heroText", label: "Hero: text", type: "textarea" },
          ],
        },
      ],
    },
  ],
};
