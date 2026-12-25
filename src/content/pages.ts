export const aboutPage = {
  intro: [
    "Delta Metrological and Quality Solutions (DMQS) is an ISO 9001:2015 certified company, established in 2016 to provide dimensional measurement and quality management services under one roof.",
    "We verify purchased products at the supplier’s facility to confirm they meet every customer requirement, and carry out First Article Inspection (FAI) in line with AS9102. Our team of qualified engineers brings experience in inspection and quality control from the aerospace and automotive industries.",
    "In our laboratory, power, lighting and environmental conditions are controlled so every inspection is performed correctly. We also provide technical and management staff in third-party roles, and design and manufacture inspection gauges.",
  ],
  vision: "Being a part of our customers’ success, with our core experience in diversified engineering fields.",
  values: ["Customer satisfaction", "Quality", "Leadership", "Integrity", "Transparency to customers"],
  qualityPolicyIntro: "We at DMQS are committed to providing excellent inspection services to our customers by:",
  qualityPolicy: [
    "Providing reliable and accurate inspection results and services",
    "Continual improvement by adopting the latest methodology",
    "Following standard laboratory practices as per ISO/IEC 17025 guidelines",
    "Being transparent with customers and colleagues",
    "Following the statutory and regulatory requirements of the country",
    "Providing on-time services",
  ],
  sisterConcern:
    "Our sister concern, M. A. Calibration Solutions (formed in 2017), is a NABL-accredited calibration laboratory as per ISO/IEC 17025.",
};

export type Industry = {
  id: string;
  name: string;
  text: string;
  capability?: string;
};

// Clients for each industry come from the CMS (Clients → Industry).
export const industries: Industry[] = [
  {
    id: "aerospace",
    name: "Aerospace",
    text: "Inspection of aerospace parts and large tooling, AS9102 First Article Inspection, and laser tracker measurement of jigs and assembly tooling.",
    capability: "Aerospace tooling: tolerances down to 0.020 mm, sizes from 500 to 6000 mm",
  },
  {
    id: "automotive",
    name: "Automotive",
    text: "Dimensional inspection of machined, forged and plastic parts, plus pre-shipment, in-process and receiving inspection at suppliers.",
    capability: "Machined parts: tolerances down to 0.008 mm · Forged parts: down to 0.05 mm",
  },
  {
    id: "defence",
    name: "Defence",
    text: "Precision dimensional inspection for defence manufacturing.",
  },
  {
    id: "medical",
    name: "Medical",
    text: "Inspection of medical equipment components, from small precision parts to large assemblies.",
    capability: "Medical equipment: tolerances down to 0.050 mm, sizes from 10 to 1200 mm",
  },
  {
    id: "appliances",
    name: "Domestic appliances & controls",
    text: "Inspection of plastic and machined components for appliance and control manufacturers.",
    capability: "Plastic parts: tolerances down to 0.020 mm, sizes from 10 to 500 mm",
  },
  {
    id: "metals",
    name: "Metals & forgings",
    text: "Dimensional inspection of forged and machined metal parts.",
    capability: "Forged parts: tolerances down to 0.05 mm, sizes from 100 to 700 mm",
  },
];

export const careers = {
  intro:
    "We’re always looking for quality engineers, metrology specialists and technical staff with experience in inspection and quality control, especially in aerospace and automotive.",
};
