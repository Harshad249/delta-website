import Link from "next/link";
import { company as defaults, footerServices, mainNav } from "@/content/site";
import { getCompany } from "@/lib/cms";
import { FacebookIcon, InstagramIcon, LinkedinIcon, MailIcon, PhoneIcon, PinIcon, StarIcon } from "./icons";

const footerPages = [
  ...mainNav.filter((n) => !["Photos", "Contact Us"].includes(n.label)),
  { label: "Equipment", href: "/equipment" },
  { label: "Industries", href: "/industries" },
  { label: "Contact Us", href: "/contact" },
];

export async function Footer() {
  const company = await getCompany();
  const year = defaults.copyrightYear;
  const { address } = company;
  return (
    <footer className="border-t-4 border-accent bg-brand-deep text-white/85">
      <div className="mx-auto grid max-w-[1280px] gap-9 px-6 pb-12 pt-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3.5 text-[15px] leading-relaxed">
          <FooterHeading>Contact</FooterHeading>
          <p className="flex gap-2.5">
            <PinIcon className="mt-1 shrink-0 text-[#e7b8c8]" />
            <span>
              {address.label}: {address.street}, {address.locality} {address.postalCode}
            </span>
          </p>
          <p className="flex items-center gap-2.5">
            <MailIcon className="shrink-0 text-[#e7b8c8]" />
            <a href={`mailto:${company.email}`} className="hover:text-white">{company.email}</a>
          </p>
          <p className="flex items-center gap-2.5">
            <PhoneIcon className="shrink-0 text-[#e7b8c8]" />
            <span>
              {company.phones.map((p, i) => (
                <span key={p.tel}>
                  {i > 0 && " | "}
                  <a href={`tel:${p.tel}`} className="hover:text-white">{p.display}</a>
                </span>
              ))}
            </span>
          </p>
          <p className="flex items-center gap-2.5">
            <StarIcon className="shrink-0 text-[#e7b8c8]" />
            <span>GST No. {company.gst}</span>
          </p>
        </div>

        <FooterLinks title="Our Services" items={footerServices} />
        <FooterLinks title="Our Pages" items={footerPages} />

        <div className="flex flex-col gap-4">
          <FooterHeading>Follow Us</FooterHeading>
          <p className="font-body text-sm leading-relaxed">Updates on our work, equipment and open roles.</p>
          <div className="flex gap-3">
            {[
              { label: "Facebook", href: company.social.facebook, Icon: FacebookIcon },
              { label: "Instagram", href: company.social.instagram, Icon: InstagramIcon },
              { label: "LinkedIn", href: company.social.linkedin, Icon: LinkedinIcon },
            ]
              .filter((s) => s.href && s.href !== "#")
              .map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/30 transition-colors hover:border-accent hover:bg-accent hover:text-white"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 bg-[#071226] px-6 py-5 text-center text-sm text-white/70">
        Copyright © {company.name} {year}. All rights reserved.
      </div>
    </footer>
  );
}

function FooterLinks({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-col gap-3 text-[15px]">
      <FooterHeading>{title}</FooterHeading>
      <ul className="flex flex-col gap-3">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="hover:text-white">› {i.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-1 text-lg font-semibold text-white">
      {children}
      <span aria-hidden="true" className="mt-2 block h-0.5 w-10 bg-accent-light" />
    </h2>
  );
}
