import config from "@payload-config";
import ExcelJS from "exceljs";
import { getPayload } from "payload";

// Downloads enquiries or job applications as an Excel file. Admins only.
// GET /api/export/enquiries   or   /api/export/applications   (optional ?status=new)

const COLUMNS = {
  enquiries: [
    { header: "Date (IST)", key: "createdAt", width: 18 },
    { header: "Status", key: "status", width: 12 },
    { header: "Name", key: "name", width: 22 },
    { header: "Company", key: "company", width: 24 },
    { header: "Email", key: "email", width: 28 },
    { header: "Phone", key: "phone", width: 18 },
    { header: "Service", key: "service", width: 24 },
    { header: "Requirement", key: "message", width: 60 },
    { header: "Drawing", key: "file", width: 28 },
    { header: "Internal notes", key: "notes", width: 40 },
  ],
  applications: [
    { header: "Date (IST)", key: "createdAt", width: 18 },
    { header: "Status", key: "status", width: 12 },
    { header: "Position", key: "position", width: 24 },
    { header: "Name", key: "name", width: 22 },
    { header: "Email", key: "email", width: 28 },
    { header: "Phone", key: "phone", width: 18 },
    { header: "Qualification", key: "qualification", width: 22 },
    { header: "Experience", key: "experience", width: 14 },
    { header: "Notice period", key: "noticePeriod", width: 14 },
    { header: "Current CTC", key: "currentCtc", width: 14 },
    { header: "Expected CTC", key: "expectedCtc", width: 14 },
    { header: "CV", key: "file", width: 28 },
    { header: "Internal notes", key: "notes", width: 40 },
  ],
} as const;

type Slug = keyof typeof COLUMNS;

// Excel has no time zones, so write times as Indian Standard Time (UTC+5:30).
const IST_OFFSET_MS = 330 * 60 * 1000;
const toIST = (iso: unknown) => new Date(new Date(String(iso)).getTime() + IST_OFFSET_MS);

export async function GET(request: Request, { params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  if (!(collection in COLUMNS)) return new Response("Not found", { status: 404 });
  const slug = collection as Slug;

  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: request.headers });
  if (!user) return new Response("Please log in to the admin panel first.", { status: 401 });

  const status = new URL(request.url).searchParams.get("status");
  const { docs } = await payload.find({
    collection: slug,
    where: status ? { status: { equals: status } } : undefined,
    sort: "-createdAt",
    limit: 10000,
    depth: 1,
    user,
    overrideAccess: false,
  });

  const origin = new URL(request.url).origin;
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet(slug === "enquiries" ? "Enquiries" : "Applications");
  ws.columns = COLUMNS[slug].map((c) => ({ ...c }));
  ws.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
  ws.getRow(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1B3A6B" } };
  ws.views = [{ state: "frozen", ySplit: 1 }];

  for (const d of docs as unknown as Record<string, unknown>[]) {
    const upload = (slug === "enquiries" ? d.drawing : d.cv) as { filename?: string; url?: string } | undefined;
    const row = ws.addRow({
      ...d,
      createdAt: toIST(d.createdAt),
      file: upload?.filename ?? "",
    });
    row.getCell("createdAt").numFmt = "dd-mmm-yyyy hh:mm";
    if (upload?.url) row.getCell("file").value = { text: upload.filename ?? "file", hyperlink: origin + upload.url };
    row.alignment = { vertical: "top", wrapText: true };
  }
  ws.autoFilter = { from: "A1", to: { row: 1, column: COLUMNS[slug].length } };

  const buffer = await wb.xlsx.writeBuffer();
  const date = new Date().toISOString().slice(0, 10);
  return new Response(buffer as ArrayBuffer, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="dmqs-${slug}${status ? `-${status}` : ""}-${date}.xlsx"`,
      "Cache-Control": "no-store",
    },
  });
}
