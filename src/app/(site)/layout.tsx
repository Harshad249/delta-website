import type { Metadata } from "next";
import "@fontsource-variable/montserrat";
import "./globals.css";
import { TopBar } from "@/components/TopBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Analytics } from "@/components/Analytics";
import { company } from "@/content/site";
import { getCompany, getServices } from "@/lib/cms";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: "CMM Inspection, Calibration & Quality Services in Pune | Delta Metrology (DMQS)",
    template: "%s | Delta Metrology",
  },
  description:
    "ISO 9001:2015 certified inspection lab in Bhosari MIDC, Pune. CMM, vision, 3D scanning, portable CMM and laser tracker inspection, third-party inspection, AS9102 FAI, calibration and gauge manufacturing.",
  // Google Search Console ownership check (set GOOGLE_SITE_VERIFICATION in .env.local)
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: company.name,
  },
};

// LocalBusiness structured data for Google local search
const buildJsonLd = (company: Awaited<ReturnType<typeof getCompany>>) => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: company.name,
  alternateName: ["DMQS", "Delta Metrology"],
  url: company.url,
  email: company.email,
  telephone: company.phones.map((p) => p.tel),
  foundingDate: String(company.founded),
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    addressLocality: "Pune",
    addressRegion: company.address.region,
    postalCode: company.address.postalCode,
    addressCountry: company.address.country,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  areaServed: "IN",
});

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [info, services] = await Promise.all([getCompany(), getServices()]);
  const jsonLd = buildJsonLd(info);
  return (
    <html lang="en-IN" className="antialiased">
      <body className="flex min-h-screen flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <TopBar />
        <Header servicePages={services.map((s) => ({ label: s.shortTitle, href: `/services/${s.slug}` }))} />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
