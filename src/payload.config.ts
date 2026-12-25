import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

import { Applications, Attachments, Enquiries } from "./collections/inbox";
import { Clients, Equipment, GalleryPhotos, Media, Products, Services } from "./collections/content";
import { SiteSettings } from "./collections/SiteSettings";
import { Users } from "./collections/Users";
import { migrations } from "./migrations";
import { seedIfEmpty } from "./seed/seed";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || "",
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: " – DMQS Admin" },
    avatar: "default",
  },
  collections: [Enquiries, Applications, Services, Equipment, Clients, Products, GalleryPhotos, Media, Attachments, Users],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "dev-only-secret-change-me",
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  // Local SQLite file for now. To move to a hosted database later, switch this to @payloadcms/db-postgres.
  db: sqliteAdapter({
    client: { url: process.env.DATABASE_URI || "file:./dmqs.db" },
    // Schema changes go through migrations (npm run payload migrate:create), applied by `npm run dev` / `npm run build`.
    push: false,
    prodMigrations: migrations,
  }),
  sharp,
  telemetry: false,
  onInit: async (payload) => {
    await seedIfEmpty(payload);
  },
});
