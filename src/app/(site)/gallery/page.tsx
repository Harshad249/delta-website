import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Gallery } from "@/components/Gallery";
import { SectionHeading } from "@/components/SectionHeading";
import { getGallery, mediaUrl } from "@/lib/cms";

const groups = [
  { key: "lab", title: "Our lab and work" },
  {
    key: "training",
    title: "Training & consulting",
    text: "GD&T training programmes, in-house training on CMM and Contracer machines, and a token of appreciation from JSPM College of Engineering, Pune.",
  },
] as const;

export const metadata: Metadata = {
  title: "Photos",
  description: "Photos of the DMQS inspection lab, our work, and our GD&T and CMM training programmes.",
};

export default async function GalleryPage() {
  const photos = await getGallery();
  const galleryGroups = groups
    .map((g) => ({
      ...g,
      photos: photos
        .filter((p) => p.group === g.key)
        .map((p) => ({ src: mediaUrl(p.image), alt: p.caption }))
        .filter((p): p is { src: string; alt: string } => Boolean(p.src)),
    }))
    .filter((g) => g.photos.length > 0);
  return (
    <>
      <PageHero eyebrow="Gallery" title="Our photos" intro="Inside our lab, on the job, and at our training programmes." crumbs={[{ label: "Photos" }]} />
      <div className="mx-auto max-w-[1280px] space-y-20 px-6 py-16 lg:py-20">
        {galleryGroups.map((g) => (
          <section key={g.title}>
            <SectionHeading eyebrow="Gallery" title={g.title} />
            {"text" in g && <p className="mt-3 max-w-[720px] font-body text-muted">{g.text}</p>}
            <div className="mt-8"><Gallery photos={g.photos} /></div>
          </section>
        ))}
      </div>
    </>
  );
}
