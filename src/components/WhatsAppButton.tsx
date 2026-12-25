import { getCompany } from "@/lib/cms";
import { WhatsappIcon } from "./icons";

export async function WhatsAppButton() {
  const company = await getCompany();
  const text = encodeURIComponent("Hello DMQS, I would like a quote for inspection services.");
  return (
    <a
      href={`https://wa.me/${company.whatsapp}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#0F7B44] py-2.5 pl-3 pr-[18px] text-[15px] font-semibold text-white shadow-[0_6px_16px_rgba(0,0,0,0.25)] transition-transform hover:scale-105"
    >
      <WhatsappIcon />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
