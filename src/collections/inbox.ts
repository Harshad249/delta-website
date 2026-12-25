import type { CollectionConfig } from "payload";
import { loggedIn, nobody } from "./access";

const inboxAccess = { read: loggedIn, create: nobody, update: loggedIn, delete: loggedIn };

/** Private uploads from the forms (drawings, CVs). Only logged-in admins can open them. */
export const Attachments: CollectionConfig = {
  slug: "attachments",
  admin: { group: "Inbox", hidden: true },
  access: inboxAccess,
  upload: {
    staticDir: "uploads",
  },
  fields: [{ name: "kind", type: "select", options: ["drawing", "cv"], required: true }],
};

export const Enquiries: CollectionConfig = {
  slug: "enquiries",
  admin: {
    group: "Inbox",
    useAsTitle: "name",
    defaultColumns: ["name", "company", "service", "status", "createdAt"],
    listSearchableFields: ["name", "company", "email", "phone", "message"],
    description: "Every enquiry sent from the website. Update the status as you follow up.",
    components: { beforeListTable: ["/components/admin/ExportButton#ExportEnquiries"] },
  },
  defaultSort: "-createdAt",
  access: inboxAccess,
  fields: [
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      required: true,
      admin: { position: "sidebar" },
      options: [
        { label: "New", value: "new" },
        { label: "Contacted", value: "contacted" },
        { label: "Quoted", value: "quoted" },
        { label: "Won", value: "won" },
        { label: "Lost", value: "lost" },
      ],
    },
    { name: "notes", label: "Internal notes", type: "textarea", admin: { position: "sidebar" } },
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true },
        { name: "company", type: "text" },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "email", type: "email", required: true },
        { name: "phone", type: "text", required: true },
      ],
    },
    { name: "service", type: "text" },
    { name: "message", label: "Requirement", type: "textarea", required: true },
    { name: "drawing", type: "upload", relationTo: "attachments" },
    { name: "page", label: "Sent from page", type: "text", admin: { readOnly: true } },
  ],
};

export const Applications: CollectionConfig = {
  slug: "applications",
  labels: { singular: "Job application", plural: "Job applications" },
  admin: {
    group: "Inbox",
    useAsTitle: "name",
    defaultColumns: ["name", "position", "experience", "status", "createdAt"],
    listSearchableFields: ["name", "position", "email", "qualification"],
    components: { beforeListTable: ["/components/admin/ExportButton#ExportApplications"] },
  },
  defaultSort: "-createdAt",
  access: inboxAccess,
  fields: [
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      required: true,
      admin: { position: "sidebar" },
      options: [
        { label: "New", value: "new" },
        { label: "Shortlisted", value: "shortlisted" },
        { label: "Interviewed", value: "interviewed" },
        { label: "Hired", value: "hired" },
        { label: "Rejected", value: "rejected" },
      ],
    },
    { name: "notes", label: "Internal notes", type: "textarea", admin: { position: "sidebar" } },
    { name: "position", type: "text", required: true },
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true },
        { name: "email", type: "email", required: true },
        { name: "phone", type: "text", required: true },
      ],
    },
    { name: "qualification", type: "text", required: true },
    {
      type: "row",
      fields: [
        { name: "experience", label: "Total experience", type: "text" },
        { name: "noticePeriod", type: "text" },
      ],
    },
    {
      type: "row",
      fields: [
        { name: "currentCtc", label: "Current CTC", type: "text" },
        { name: "expectedCtc", label: "Expected CTC", type: "text" },
      ],
    },
    { name: "message", type: "textarea" },
    { name: "cv", label: "CV", type: "upload", relationTo: "attachments" },
  ],
};
