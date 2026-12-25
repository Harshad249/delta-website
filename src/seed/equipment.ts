import { img } from "@/content/site";

// Specifications as published on the current deltametrology.in service pages.
export type Equipment = {
  id: string;
  name: string;
  make: string;
  type: string;
  image?: string;
  summary: string;
  specs: { label: string; value: string }[];
  software?: string;
  serviceAnchor: string; // where this machine is described on the Dimensional Inspection page
};

export const equipment: Equipment[] = [
  {
    id: "cmm",
    name: "CROMA Coordinate Measuring Machine",
    make: "Hexagon",
    type: "CMM",
    image: img("delta-service-cmm.png"),
    summary:
      "Pushes the throughput and accuracy limits of dimensional metrology, from simple prismatic parts to complex contoured surfaces.",
    specs: [
      { label: "Measuring stroke", value: "X 800 mm × Y 1000 mm × Z 600 mm" },
      { label: "Max. part weight", value: "500 kg" },
      { label: "Measuring uncertainty", value: "(2.4 + L/300) µm" },
      { label: "3D comparison", value: "CAD import in IGES and STEP formats" },
    ],
    software: "PC-DMIS (Brown & Sharpe)",
    serviceAnchor: "cmm",
  },
  {
    id: "vision",
    name: "VISION-S Vision Measuring System",
    make: "BIGZERO",
    type: "Vision measuring system",
    image: img("delta-service-vision.png"),
    summary: "Fast, accurate non-contact measurement for both routine and complex parts, with automatic edge detection and full GD&T.",
    specs: [
      { label: "Measuring stroke", value: "X 300 mm × Y 200 mm × Z 200 mm" },
      { label: "Max. part weight", value: "10 kg" },
      { label: "Measuring uncertainty", value: "(3.0 + L/150) µm, linear" },
      { label: "Camera", value: '1/3" high-resolution colour CCD' },
      { label: "Magnification", value: "30× to 180×" },
      { label: "Reporting", value: "CAD import/export, PDF reports" },
    ],
    software: "VMS 3.1",
    serviceAnchor: "vision",
  },
  {
    id: "3d-scanner",
    name: "ATOS Core 200 3D Blue Light Scanner",
    make: "GOM",
    type: "3D scanner",
    image: img("delta-service-3d.png"),
    summary:
      "Full-field 3D scanning with automatic monitoring of calibration, transformation, movement and projection on every measurement.",
    specs: [
      { label: "Measuring area", value: "200 mm × 150 mm" },
      { label: "Working distance", value: "250 mm" },
      { label: "Point spacing", value: "0.13 mm" },
      { label: "Resolution", value: "Up to 2 million points per scan (fast mode 0.5 million)" },
      { label: "Acceptance test", value: "On site with dumbbells, per VDI 2634 part 3" },
      { label: "Output", value: "Polygon meshes, STL export" },
    ],
    software: "GOM Inspect",
    serviceAnchor: "3d-scanning",
  },
  {
    id: "laser-tracker",
    name: "AT402 Absolute Laser Tracker",
    make: "Leica",
    type: "Laser tracker",
    image: img("delta-service-laser.png"),
    summary:
      "A highly portable absolute tracker for large parts and tooling, working in demanding environments with a very large work envelope.",
    specs: [
      { label: "Rotation", value: "Horizontal ±360° (infinite), vertical ±145°" },
      { label: "Measurement volume", value: "Up to 320 m diameter (typical reflector)" },
      { label: "Accuracy", value: "Up to 0.010 mm" },
      { label: "Repeatability", value: "0.010 mm" },
      { label: "Features", value: "Xtreme ADM instant beam acquisition, automated compensation, B-probe mounting" },
    ],
    software: "PolyWorks",
    serviceAnchor: "laser-tracker",
  },
  {
    id: "portable-arm",
    name: "EDGE Portable CMM Arm",
    make: "FERO",
    type: "Portable CMM",
    image: img("delta-service-portable.png"),
    summary: "Fast, accurate measurement of routine and complex parts at your site.",
    specs: [
      { label: "Measuring stroke", value: "1.0 m" },
      { label: "Point repeatability", value: "0.014 mm (0.0006 in)" },
      { label: "Volumetric accuracy", value: "±0.025 mm (0.0010 in)" },
      { label: "Operating temperature", value: "0–50 °C" },
      { label: "Reporting", value: "CAD import/export, PDF reports" },
    ],
    serviceAnchor: "portable-cmm",
  },
];

