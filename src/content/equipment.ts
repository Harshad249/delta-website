import { img } from "./site";

export const otherInstruments = ["Contour tester (Contracer)", "Surface roughness tester"];

export const manufacturingMachines = [
  { name: "Vertical Machining Centre", image: img("vmc-delta.png") },
  { name: "Jig Boring", image: img("jig-boring-delta.png") },
  { name: "Milling Machine", image: img("milling-delta-1.jpg") },
  { name: "Lathe Machine", image: img("lathe-delta-1.jpg") },
  { name: "Cylindrical Grinding", image: img("cylindrical-delta-1.jpg") },
  { name: "Surface Grinding", image: img("surface-delta-1.jpg") },
];

/** Measurement capabilities published for the dimensional inspection services. */
export const capabilities = [
  { part: "Plastic parts", tolerance: "0.020 mm", size: "10 – 500 mm" },
  { part: "Forged parts", tolerance: "0.05 mm", size: "100 – 700 mm" },
  { part: "Machined parts", tolerance: "0.008 mm", size: "5 – 500 mm" },
  { part: "Aerospace tooling", tolerance: "0.020 mm", size: "500 – 6000 mm" },
  { part: "Medical equipment", tolerance: "0.050 mm", size: "10 – 1200 mm" },
];

export const offlineProgramming =
  "Offline programming experience: 700 sheet metal parts and 300 machined parts in PC-DMIS, and 500 plastic parts by 3D comparison.";
