import { HeroSlider } from "@/components/home/HeroSlider";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ServicesCarousel } from "@/components/home/ServicesCarousel";
import { AboutSection } from "@/components/home/AboutSection";
import { ClientsMarquee } from "@/components/home/ClientsMarquee";
import { CtaBand } from "@/components/home/CtaBand";
import { hero } from "@/content/site";
import { getCompany, getServices, getSettings, mediaAlt, mediaUrl } from "@/lib/cms";

export default async function HomePage() {
  const [settings, company, services] = await Promise.all([getSettings(), getCompany(), getServices()]);
  const cards = services.map((s) => ({
    title: s.shortTitle,
    href: `/services/${s.slug}`,
    image: mediaUrl(s.image),
    alt: mediaAlt(s.image, s.shortTitle),
  }));
  return (
    <>
      <HeroSlider
        eyebrow={settings.heroEyebrow || hero.eyebrow}
        title={settings.heroTitle || hero.title}
        text={settings.heroText || hero.text}
        phone={company.primaryPhone}
      />
      <TrustStrip />
      <ServicesCarousel cards={cards} />
      <AboutSection />
      <ClientsMarquee />
      <CtaBand />
    </>
  );
}
