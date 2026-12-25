import { img } from "@/content/site";

export type Client = { name: string; logo?: string };

export const clients: Client[] = [
  { name: "Tata Advanced Systems, Hyderabad", logo: img("client-delta-9.png") },
  { name: "Dellorto India, Pune", logo: img("client-delta-10.png") },
  { name: "General Industrial Controls, Pune", logo: img("client-delta-11.png") },
  { name: "Mahindra Defence, Pune", logo: img("client-delta-12.png") },
  { name: "Hema Industry, Istanbul, Turkey", logo: img("client-delta-13.png") },
  { name: "Varroc Engineering, Aurangabad", logo: img("client-delta-14.png") },
  { name: "Kun Aerospace, Chennai", logo: img("client-delta-15.png") },
  { name: "Astra Metals Ltd, Goa", logo: img("client-delta-16.png") },
  { name: "TBAL, Hyderabad", logo: img("client-delta-1.png") },
  { name: "Tata Motors Ltd, Pune", logo: img("client-delta-2.png") },
  { name: "Philips Healthcare, Pune", logo: img("client-delta-3.png") },
  { name: "Godrej Aerospace, Mumbai", logo: img("client-delta-4.png") },
  { name: "Dassault Aviation, France", logo: img("client-delta-5.png") },
  { name: "Aktaş Holding, Bursa, Turkey", logo: img("client-delta-6.png") },
  { name: "Otter Controls Ltd, Pune", logo: img("client-delta-7.png") },
  { name: "Bosch Ltd, Pune", logo: img("client-delta-8.png") },
];

