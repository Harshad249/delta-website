import Link from "next/link";
import { getCompany } from "@/lib/cms";
import { PhoneIcon, WhatsappIcon } from "../icons";

type Props = { title?: string; text?: string; enquiryHref?: string };

export async function CtaBand({
  title = "Need parts inspected or a gauge made?",
  text = "Send us your drawing and requirements. Our team will reply with a quote.",
  enquiryHref = "/enquiry",
}: Props) {
  const company = await getCompany();
  return (
    <section className="bg-white px-6 py-20" aria-labelledby="cta-heading">
      <div className="relative mx-auto max-w-[1180px] overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-accent-dark px-8 py-12 text-white sm:px-14 sm:py-14">
        <div aria-hidden="true" className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[40px] border-white/5" />
        <div aria-hidden="true" className="absolute -bottom-28 right-40 h-56 w-56 rounded-full border-[30px] border-white/5" />
        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-[560px]">
            <h2 id="cta-heading" className="text-[26px] font-bold leading-tight sm:text-[34px]">{title}</h2>
            <p className="mt-3 font-body text-base text-white/85 sm:text-lg">
              {text}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3 lg:flex-nowrap">
            <Link href={enquiryHref} className="rounded-full bg-white px-7 py-3.5 font-semibold text-accent transition-colors hover:bg-accent-50">
              Send an Enquiry
            </Link>
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border-2 border-white/70 px-6 py-3 font-semibold transition-colors hover:bg-white/10"
            >
              <WhatsappIcon size={20} /> WhatsApp
            </a>
            <a href={`tel:${company.primaryPhone.tel}`} className="flex items-center gap-2 rounded-full border-2 border-white/70 px-6 py-3 font-semibold transition-colors hover:bg-white/10">
              <PhoneIcon /> Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
