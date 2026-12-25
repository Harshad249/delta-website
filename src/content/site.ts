// All site copy and company details live here, so they can later move into the CMS
// without touching the components.

/**
 * Images are temporarily loaded from the current deltametrology.in site.
 * Run `npm run images:download` to copy them into /public/images, then set
 * NEXT_PUBLIC_IMAGE_BASE=/images/ in .env.local so the site no longer depends on the old one.
 */
export const IMAGE_BASE = process.env.NEXT_PUBLIC_IMAGE_BASE ?? "https://deltametrology.in/images/";
export const img = (file: string) => `${IMAGE_BASE}${file}`;

export const company = {
  name: "Delta Metrological & Quality Solutions",
  shortName: "DMQS",
  tagline: "An “Inspection Services Company”",
  founded: 2016,
  certification: "ISO 9001:2015",
  phones: [
    { display: "+91 77758 37477", tel: "+917775837477" },
    { display: "+91 88303 54359", tel: "+918830354359" },
  ],
  primaryPhone: { display: "+91 88303 54359", tel: "+918830354359" },
  whatsapp: "918830354359",
  email: "info@deltametrology.in",
  emails: ["info@deltametrology.in", "delta.qualitysolution@gmail.com"],
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3778.0075364186478!2d73.82455082695314!3d18.753200400000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b7b138062ecd%3A0xdbb478a2639e97e8!2sDelta%20metrology!5e0!3m2!1sen!2sin!4v1667564158365!5m2!1sen!2sin",
  mapLink: "https://maps.google.com/?q=Delta+metrology+Bhosari+Pune",
  hours: "Monday to Saturday: 9:00 am – 7:00 pm (Sunday closed)",
  address: {
    label: "Office & Laboratory",
    street:
      "Plot No. 12/18, Mahalaxmi Complex, near Vishweshwar Square, Sector No. 7, PCNTDA, Bhosari MIDC",
    locality: "Bhosari, Pune",
    region: "Maharashtra",
    postalCode: "411026",
    country: "IN",
  },
  gst: "27AJDPJ9749D1Z0",
  url: "https://www.deltametrology.in",
  copyrightYear: 2026,
  logo: img("delta-logo.png"),
  // TODO: replace with the real profile URLs
  social: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
  },
};

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" }, // dropdown items come from the CMS
  { label: "Products", href: "/products" },
  { label: "Photos", href: "/gallery" },
  { label: "Career", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

export type Slide = { image?: string; imageLabel: string; alt: string };

export const heroSlides: Slide[] = [
  { imageLabel: "Slide 1 photo", alt: "Engineers discussing an inspection on the shop floor", image: img("delta-slider-2.png") },
  { imageLabel: "Slide 2 photo", alt: "Precision measurement in the DMQS lab", image: img("delta-slider-4.png") },
  { imageLabel: "Slide 3 photo", alt: "Dimensional inspection of a machined part", image: img("delta-slider-5.png") },
  { imageLabel: "Slide 4 photo", alt: "Quality inspection for industrial clients", image: img("delta-slider-6.png") },
];

export const hero = {
  eyebrow: "We Provide The Best",
  title: "Industrial Service Worldwide",
  text: "We have served industries like aerospace, automobile, domestic appliances and medical.",
};

export const about = {
  paragraphs: [
    "Delta Metrological and Quality Solutions is an ISO 9001:2015 certified company, established in 2016 to provide dimensional measurement and quality management services under one roof. We also verify purchased products at the supplier’s facility to confirm they meet every customer requirement, and carry out First Article Inspection (FAI) in line with AS9102.",
    "DMQS is equipped with high-precision measuring equipment such as a Coordinate Measuring Machine (CMM), vision measuring system, contour tester, surface roughness tester and laser tracker.",
  ],
  image: img("delta-about.png") as string | undefined,
  imageAlt: "Measuring a machined part with a vernier caliper",
};

export const footerServices: NavItem[] = [
  { label: "Vision Measurement Inspection", href: "/services/dimensional-inspection#vision" },
  { label: "CMM Inspection Service", href: "/services/dimensional-inspection#cmm" },
  { label: "3D Blue Light Scanning Service", href: "/services/dimensional-inspection#3d-scanning" },
  { label: "Laser Tracker Inspection", href: "/services/dimensional-inspection#laser-tracker" },
  { label: "Portable CMM Services", href: "/services/dimensional-inspection#portable-cmm" },
];
