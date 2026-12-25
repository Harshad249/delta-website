import config from "@payload-config";
import { getPayload } from "payload";

type Upload = { field: "drawing" | "cv"; kind: "drawing" | "cv"; file: File; buffer: Buffer };

/**
 * Saves a form submission (and its uploaded file) to the admin inbox.
 * Returns false instead of throwing, so a database problem never loses the email.
 */
export async function saveSubmission(collection: "enquiries" | "applications", data: Record<string, string>, upload?: Upload): Promise<boolean> {
  try {
    const payload = await getPayload({ config });
    let fileId: number | undefined;
    if (upload) {
      const att = await payload.create({
        collection: "attachments",
        data: { kind: upload.kind },
        file: { data: upload.buffer, mimetype: upload.file.type || "application/octet-stream", name: upload.file.name, size: upload.file.size },
      });
      fileId = att.id as number;
    }
    const clean = Object.fromEntries(Object.entries(data).filter(([, v]) => v !== ""));
    await payload.create({
      collection,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data: { ...clean, ...(fileId ? { [upload!.field]: fileId } : {}) } as any,
    });
    return true;
  } catch (e) {
    console.error(`Could not save ${collection} submission`, e);
    return false;
  }
}
