import { getCompany } from "@/lib/cms";
import { ClockIcon, MailIcon, PhoneIcon } from "./icons";

export async function TopBar() {
  const company = await getCompany();
  return (
    <div className="bg-brand-deep text-[13px] text-white/90 sm:text-sm">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-x-6 sm:justify-between gap-y-2 px-6 py-2.5">
        <p className="hidden items-center gap-2 sm:flex">
          <ClockIcon />
          <span>{company.hours}</span>
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={`tel:${company.primaryPhone.tel}`} className="flex items-center gap-2 transition-colors hover:text-white">
            <PhoneIcon />
            {company.primaryPhone.display}
          </a>
          <a href={`mailto:${company.email}`} className="flex items-center gap-2 transition-colors hover:text-white">
            <MailIcon />
            {company.email}
          </a>
        </div>
      </div>
    </div>
  );
}
