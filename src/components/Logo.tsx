import Image from "next/image";
import Link from "next/link";
import { company } from "@/content/site";

export function Logo() {
  return (
    <Link href="/" className="block shrink-0" aria-label={`${company.name}, home`}>
      <Image
        src={company.logo}
        alt={`${company.name} — ${company.tagline}`}
        width={3307}
        height={493}
        priority
        sizes="(min-width: 640px) 360px, 260px"
        className="h-auto w-[230px] sm:w-[330px] xl:w-[360px]"
      />
    </Link>
  );
}
