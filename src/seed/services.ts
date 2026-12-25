import { img } from "@/content/site";

export type Faq = { q: string; a: string };

export type SubService = {
  id: string; // anchor
  title: string;
  equipmentId: string;
  text: string;
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  image?: string;
  imageAlt: string;
  overview: string[];
  included: { title: string; text?: string }[];
  /** Equipment ids from equipment.ts, or plain names for items without a spec sheet */
  equipmentIds?: string[];
  equipmentNote?: string;
  subServices?: SubService[];
  faqs: Faq[];
  download?: { label: string; href: string };
  metaDescription: string;
};

// Copy is based on the current deltametrology.in service pages. FAQ answers only use facts published there.
export const services: Service[] = [
  {
    slug: "third-party-inspection",
    title: "Third Party Inspection Service (TPI)",
    shortTitle: "Third Party Inspection",
    tagline: "Independent quality engineers at your shop floor or your vendor’s.",
    image: img("delta-service-third-party.jpg"),
    imageAlt: "Quality engineer inspecting parts on the shop floor",
    overview: [
      "Our third party inspection services are independent inspections carried out by DMQS quality engineers, at your doorstep or at your vendor’s end.",
      "Regular inspection is the most established way to reduce risk and deliver consistent quality on the shop floor. After all, the quality of your products depends on the precision of the processes that make them.",
    ],
    included: [
      {
        title: "Pre-shipment inspection (PSI / PDIR)",
        text: "We check newly manufactured goods against quality standards, specifications and purchase order requirements before they ship, then issue a detailed inspection report and a pass/fail inspection certificate for each batch.",
      },
      {
        title: "In-process inspection",
        text: "During production we sample semi-finished and packed products and check them against the drawing. Problems are caught early, before large quantities of non-compliant parts are made, and we recommend corrective actions with timely feedback.",
      },
      {
        title: "Receiving (inward) inspection",
        text: "Our quality engineers carry out inward inspection at your site or at your vendor’s, covering dimensional checks, material tests and other drawing requirements.",
      },
    ],
    equipmentNote: "For on-site dimensional checks of larger parts, our portable CMM arm and laser tracker can be brought to your facility.",
    equipmentIds: ["portable-arm", "laser-tracker"],
    faqs: [
      { q: "Where do your inspectors work?", a: "At your premises or at your vendor’s facility, whichever stage of inspection you need." },
      { q: "What do I receive after a pre-shipment inspection?", a: "A comprehensive inspection report and an inspection certificate that states whether the inspected batch conforms to the purchase order specifications." },
      { q: "Can you check incoming material from our suppliers?", a: "Yes. We provide quality engineers for receiving inspection at your end or at the supplier’s end, covering dimensional, material and other drawing requirements." },
    ],
    metaDescription:
      "Third party inspection in Pune: pre-shipment (PSI/PDIR), in-process and receiving inspection by DMQS quality engineers at your site or your vendor’s.",
  },
  {
    slug: "dimensional-inspection",
    title: "Dimensional Inspection Services",
    shortTitle: "Dimensional Inspection",
    tagline: "CMM, vision, 3D scanning, laser tracker and portable CMM inspection in our Pune lab or at your site.",
    image: img("delta-service-cmm.png"),
    imageAlt: "Hexagon CMM in the DMQS inspection lab",
    overview: [
      "From small machined parts to six-metre aerospace tooling, we measure to the drawing with the right machine for the job. Our controlled laboratory keeps power, lighting and environmental conditions stable for reliable results.",
      "We also carry out First Article Inspection (FAI) in line with AS9102, and 3D comparison against your CAD model.",
    ],
    included: [
      { title: "CMM inspection" },
      { title: "Vision measuring inspection" },
      { title: "3D blue light scanning" },
      { title: "Laser tracker inspection" },
      { title: "Portable CMM arm inspection" },
      { title: "First Article Inspection to AS9102" },
      { title: "3D comparison with CAD (IGES, STEP)" },
      { title: "Offline programming" },
    ],
    subServices: [
      {
        id: "cmm",
        title: "CMM Inspection",
        equipmentId: "cmm",
        text: "Our Hexagon CROMA CMM with PC-DMIS measures everything from simple prismatic parts to complex contoured surfaces with speed and accuracy. Using the PC-DMIS CAD environment we run 3D comparisons against imported IGES and STEP models.",
      },
      {
        id: "vision",
        title: "Vision Measuring Inspection",
        equipmentId: "vision",
        text: "Fast, accurate non-contact measurement for routine and complex parts. Automatic edge detection gives repeatable results, with complete GD&T functions and PDF reports.",
      },
      {
        id: "3d-scanning",
        title: "3D Blue Light Scanning",
        equipmentId: "3d-scanner",
        text: "Full-surface 3D scans with up to 2 million points per scan, compared against your CAD model. Scan data can be exported in STL format.",
      },
      {
        id: "laser-tracker",
        title: "Laser Tracker Inspection",
        equipmentId: "laser-tracker",
        text: "For large parts, jigs and aerospace tooling. The Leica AT402 is highly portable, works in demanding environments and keeps a very large work envelope.",
      },
      {
        id: "portable-cmm",
        title: "Portable CMM Arm Inspection",
        equipmentId: "portable-arm",
        text: "We bring the measurement to your part: fast, accurate inspection of routine and complex parts at your site.",
      },
    ],
    faqs: [
      { q: "Which CAD formats can you compare against?", a: "We import IGES and STEP files for 3D comparison in PC-DMIS, and export scan data in STL format." },
      { q: "Can you inspect parts at our site?", a: "Yes. Our portable CMM arm and Leica laser tracker are used for on-site inspection, including large parts and tooling." },
      { q: "Do you do First Article Inspection?", a: "Yes, we carry out First Article Inspection (FAI) in line with AS9102." },
      { q: "What tolerances and part sizes can you handle?", a: "It depends on the part. For example, machined parts down to 0.008 mm tolerance from 5 to 500 mm, and aerospace tooling down to 0.020 mm from 500 to 6000 mm. See the capability table on this page." },
    ],
    metaDescription:
      "CMM, vision measuring, 3D blue light scanning, laser tracker and portable CMM inspection in Bhosari MIDC, Pune. AS9102 FAI and 3D CAD comparison.",
  },
  {
    slug: "qms-consultation",
    title: "QMS Consultation & Audit Support",
    shortTitle: "QMS Consultation",
    tagline: "ISO 9001 quality systems built into the way your business already works.",
    image: img("iso-qms.png"),
    imageAlt: "ISO 9001 quality management consultation",
    overview: [
      "An ISO 9001 quality management system is an investment worth making for any organisation looking for a stronger return. If you don’t have the internal staff to run the certification process, the right consultant makes the difference between a QMS that only satisfies the requirements and one that adds real value.",
      "This matters most for small and medium-sized businesses that can’t yet add an experienced quality manager to the payroll.",
      "Our approach builds quality into your management system, so you don’t run two separate systems. We bring business process management, performance management and quality management together into one up-to-date source of knowledge and data, consistent with the requirements of all recognised QMS accreditations. Working with senior management, we make sure the QMS delivers tangible benefits.",
    ],
    included: [
      { title: "ISO 9001 QMS implementation", text: "Setting up a quality system that fits your processes." },
      { title: "Integrated management system", text: "Process, performance and quality management in one system." },
      { title: "Ongoing maintenance", text: "Keeping the QMS current after certification." },
      { title: "Audit support", text: "Support for certification and customer audits." },
    ],
    faqs: [
      { q: "Who is this service for?", a: "Organisations that want ISO 9001 certification but don’t have internal staff to manage it, especially small and medium-sized businesses." },
      { q: "Will we end up with a separate quality system?", a: "No. We build quality into your existing management system, so there is one system covering process, performance and quality management." },
    ],
    metaDescription: "ISO 9001 QMS consultation and audit support in Pune for small and medium-sized manufacturers, from DMQS.",
  },
  {
    slug: "calibration",
    title: "Calibration Services",
    shortTitle: "Calibration",
    tagline: "NABL-accredited calibration through our sister concern, M. A. Calibration Solutions.",
    image: img("calibration-room.jpeg"),
    imageAlt: "Calibration laboratory at M. A. Calibration Solutions",
    overview: [
      "Our sister concern M. A. Calibration Solutions was formed in 2017 and is a NABL-accredited calibration laboratory as per ISO/IEC 17025. Its aim is to meet the calibration needs of engineering industries and help them make better quality products.",
      "Alongside calibration, we offer quality repair services for both mechanical and digital instruments.",
    ],
    included: [
      { title: "Dimensional" },
      { title: "Pressure" },
      { title: "Torque" },
      { title: "Thermal" },
      { title: "Mass" },
      { title: "Electro-technical" },
      { title: "Repair of mechanical and digital instruments" },
    ],
    download: { label: "Download scope of accreditation (PDF)", href: "/docs/Scope-CC-2924.pdf" },
    faqs: [
      { q: "Is the calibration NABL accredited?", a: "Yes. M. A. Calibration Solutions is a NABL-accredited laboratory as per ISO/IEC 17025." },
      { q: "Which instruments can you calibrate?", a: "Dimensional, pressure, torque, thermal, mass and electro-technical measuring instruments and equipment. Download the scope of accreditation for the full list." },
      { q: "Do you repair instruments?", a: "Yes, we repair both mechanical and digital instruments." },
    ],
    metaDescription:
      "NABL-accredited (ISO/IEC 17025) calibration in Pune: dimensional, pressure, torque, thermal, mass and electro-technical instruments, plus repairs.",
  },
  {
    slug: "gauge-manufacturing",
    title: "Manufacturing of Inspection Gauges",
    shortTitle: "Gauge Manufacturing",
    tagline: "Gauges, jigs and fixtures designed and made in-house.",
    image: img("delta-service-gauge.jpg"),
    imageAlt: "Plug and ring gauges made by DMQS",
    overview: [
      "We design and manufacture inspection gauges, jigs, fixtures and assemblies to your requirements.",
      "Parts are made on our jig boring machine, CNC turning centre, CNC machining centre and conventional machines, then checked in our own inspection lab.",
    ],
    included: [
      { title: "Relation gauges", text: "Positional accuracy of 10 microns" },
      { title: "Thread gauges" },
      { title: "Plain plug gauges" },
      { title: "Milling and holding fixtures", text: "Positional accuracy of 40 microns" },
      { title: "CSK and welding fixtures" },
      { title: "Custom assemblies", text: "Designed and built to your requirements" },
    ],
    equipmentNote: "Our manufacturing facility: vertical machining centre, jig boring, milling, lathe, cylindrical grinding and surface grinding.",
    faqs: [
      { q: "Can you design the gauge or fixture for us?", a: "Yes. We design and manufacture jigs, fixtures, gauges and assemblies to your requirements." },
      { q: "What accuracy can you achieve?", a: "Our relation gauges are made to a positional accuracy of 10 microns, and milling and holding fixtures to 40 microns." },
    ],
    metaDescription: "Design and manufacture of inspection gauges, relation gauges, thread and plug gauges, jigs and fixtures in Pune.",
  },
  {
    slug: "manpower",
    title: "Manpower Services",
    shortTitle: "Manpower",
    tagline: "Qualified engineers and IT professionals, deployed quickly for your projects.",
    image: img("manpower-services-img.png"),
    imageAlt: "Engineers provided through DMQS manpower services",
    overview: [
      "We provide qualified professional engineers and technical staff to support the mechanical, aerospace, automotive and IT sectors, so you can focus on core operations while we supply the technical expertise.",
      "Our engineers support quality inspection, dimensional metrology, manufacturing, process engineering and technical documentation. We also provide technical and management staff in third-party roles.",
      "For IT, we provide professionals for software development, IT infrastructure management, system support and data management.",
    ],
    included: [
      { title: "Quality inspection engineers" },
      { title: "Dimensional metrology engineers" },
      { title: "Manufacturing and process engineering" },
      { title: "Technical documentation" },
      { title: "Software development and system support" },
      { title: "IT infrastructure and data management" },
    ],
    faqs: [
      { q: "Which sectors do you supply engineers for?", a: "Mechanical, aerospace, automotive and IT." },
      { q: "How quickly can you deploy people?", a: "We focus on quick deployment and flexible, project-based staffing. Tell us your requirement and we’ll confirm availability." },
    ],
    metaDescription: "Professional engineering and IT manpower services from DMQS Pune: quality inspection, metrology, process engineering and IT staff.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
