// Copies the photos, logos and documents from the current deltametrology.in into this project.
// Run: npm run images:download   (files that already exist are skipped)
// Then make sure .env.local has: NEXT_PUBLIC_IMAGE_BASE=/images/
import { access, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const SITE = "https://deltametrology.in/";
const images = [
  "delta-logo.png",
  "delta-slider-2.png", "delta-slider-4.png", "delta-slider-5.png", "delta-slider-6.png",
  "delta-service-third-party.jpg", "delta-service-cmm.png", "delta-service-vision.png",
  "delta-service-3d.png", "delta-service-portable.png", "delta-service-laser.png",
  "delta-service-qms.jpg", "delta-service-calibration.jpeg", "delta-service-gauge.jpg",
  "delta-about.png",
  ...Array.from({ length: 16 }, (_, i) => `client-delta-${i + 1}.png`),
  // Inner pages
  "calibration-room.jpeg", "Certificate-calibration-2.jpg", "iso-qms.png",
  "vmc-delta.png", "jig-boring-delta.png", "milling-delta-1.jpg", "lathe-delta-1.jpg",
  "cylindrical-delta-1.jpg", "surface-delta-1.jpg",
  ...Array.from({ length: 8 }, (_, i) => `photo-${i + 1}.jpeg`),
  "house-1.PNG", "house-2.PNG", "traning-2.PNG",
  "product-miling.PNG", "relation-gauge.PNG", "holding-fixture.PNG", "csk-fixture.PNG",
  "welding-fixture.PNG", "thread-gauge.jpg", "Plain-gauges.jpg",
];

// [url path on the old site, path in this project]
const files = [
  ...images.map((f) => [`images/${f}`, `public/images/${f}`]),
  ["manpower-services-img.png", "public/images/manpower-services-img.png"],
  ["Scope-CC-2924.pdf", "public/docs/Scope-CC-2924.pdf"],
];

const exists = (p) => access(p).then(() => true, () => false);

let saved = 0, skipped = 0, failed = 0;
for (const [from, to] of files) {
  const out = path.join(process.cwd(), to);
  if (await exists(out)) { skipped++; continue; }
  try {
    const res = await fetch(SITE + from);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await mkdir(path.dirname(out), { recursive: true });
    await writeFile(out, Buffer.from(await res.arrayBuffer()));
    saved++;
    console.log("saved", to);
  } catch (e) {
    failed++;
    console.error("failed", from, e.message);
  }
}
console.log(`\nSaved ${saved}, already had ${skipped}, failed ${failed} (of ${files.length}).`);
console.log("Make sure .env.local contains:  NEXT_PUBLIC_IMAGE_BASE=/images/");
