"use client";

import { useListQuery } from "@payloadcms/ui";

/** "Download Excel" button above the Enquiries / Job applications list in the admin panel. */
export function ExportButton({ collection }: { collection: "enquiries" | "applications" }) {
  const { query } = useListQuery();
  // Follow the list's status filter when one is applied
  const where = query?.where as { status?: { equals?: string } } | undefined;
  const status = where?.status?.equals;
  const href = `/api/export/${collection}${status ? `?status=${encodeURIComponent(status)}` : ""}`;
  return (
    <div style={{ display: "flex", justifyContent: "flex-end", margin: "0 0 16px" }}>
      <a
        href={href}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "8px 16px",
          borderRadius: 4,
          background: "#1b3a6b",
          color: "#fff",
          fontWeight: 600,
          textDecoration: "none",
        }}
      >
        Download Excel{status ? ` (${status})` : ""}
      </a>
    </div>
  );
}

export const ExportEnquiries = () => <ExportButton collection="enquiries" />;
export const ExportApplications = () => <ExportButton collection="applications" />;
