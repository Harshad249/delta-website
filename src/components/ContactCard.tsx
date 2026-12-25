import { getCompany } from "@/lib/cms";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "./icons";

/** Address, phones, emails and hours, for sidebars and the contact page. */
export async function ContactCard({ className = "" }: { className?: string }) {
  const company = await getCompany();
  const { address } = company;
  const row = "flex gap-3.5";
  const icon = "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent";
  return (
    <div className={`rounded-2xl border border-line bg-white p-7 shadow-[0_8px_24px_rgba(15,36,71,0.06)] ${className}`}>
      <h2 className="mb-5 text-lg font-bold text-brand-dark">Get in touch</h2>
      <ul className="flex flex-col gap-5 font-body text-[15px] text-ink">
        <li className={row}>
          <span className={icon}><PinIcon /></span>
          <span>
            <span className="block font-sans text-sm font-semibold text-brand-dark">{address.label}</span>
            {address.street}, {address.locality} {address.postalCode}
            <a href={company.mapLink} target="_blank" rel="noopener noreferrer" className="mt-1 block text-sm font-semibold text-accent hover:underline">
              Get directions
            </a>
          </span>
        </li>
        <li className={row}>
          <span className={icon}><PhoneIcon /></span>
          <span className="flex flex-col">
            <span className="font-sans text-sm font-semibold text-brand-dark">Call us</span>
            {company.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-accent">{p.display}</a>
            ))}
          </span>
        </li>
        <li className={row}>
          <span className={icon}><MailIcon /></span>
          <span className="flex min-w-0 flex-col">
            <span className="font-sans text-sm font-semibold text-brand-dark">Email us</span>
            {company.emails.map((e) => (
              <a key={e} href={`mailto:${e}`} className="break-all hover:text-accent">{e}</a>
            ))}
          </span>
        </li>
        <li className={row}>
          <span className={icon}><ClockIcon /></span>
          <span>
            <span className="block font-sans text-sm font-semibold text-brand-dark">Working hours</span>
            {company.hours}
          </span>
        </li>
      </ul>
    </div>
  );
}
