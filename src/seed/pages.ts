import { img } from "@/content/site";

export const products = [
  { name: "Milling Fixture", note: "Positional accuracy of 40 microns", image: img("product-miling.PNG") },
  { name: "Relation Gauge", note: "Positional accuracy of 10 microns", image: img("relation-gauge.PNG") },
  { name: "Holding Fixture", note: "Positional accuracy of 40 microns", image: img("holding-fixture.PNG") },
  { name: "CSK Fixture", image: img("csk-fixture.PNG") },
  { name: "Welding Fixture", image: img("welding-fixture.PNG") },
  { name: "Thread Gauges", image: img("thread-gauge.jpg") },
  { name: "Plain Plug Gauges", image: img("Plain-gauges.jpg") },
];

export const galleryGroups = [
  {
    title: "Our lab and work",
    photos: Array.from({ length: 8 }, (_, i) => ({ src: img(`photo-${i + 1}.jpeg`), alt: `DMQS lab and inspection work, photo ${i + 1}` })),
  },
  {
    title: "Training & consulting",
    text: "GD&T training programmes, in-house training on CMM and Contracer machines, and a token of appreciation from JSPM College of Engineering, Pune.",
    photos: [
      { src: img("house-1.PNG"), alt: "In-house training session" },
      { src: img("house-2.PNG"), alt: "In-house training on measuring equipment" },
      { src: img("traning-2.PNG"), alt: "Training and consulting programme" },
    ],
  },
];

