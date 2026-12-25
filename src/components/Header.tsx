"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNav, type NavItem } from "@/content/site";
import { Logo } from "./Logo";
import { CaretDown, ChatIcon, CloseIcon, MenuIcon } from "./icons";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header({ servicePages }: { servicePages: NavItem[] }) {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close menus on route change (adjusting state during render, as React recommends)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setServicesOpen(false);
    setMobileOpen(false);
  }

  // Close the dropdown on outside click or Escape
  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setServicesOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const nav = mainNav.map((n) => (n.href === "/services" ? { ...n, children: [{ label: "All services", href: "/services" }, ...servicePages] } : n));

  const linkBase =
    "relative px-3 py-2.5 text-[15px] font-medium transition-colors after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-accent after:transition-transform";
  const inactive = "text-ink hover:text-accent after:scale-x-0 hover:after:scale-x-100";
  const active = "text-accent after:scale-x-100";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-6 py-3 xl:py-4">
        <Logo />

        {/* Desktop nav */}
        <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
          {nav.map((item) =>
            item.children ? (
              <div key={item.href} ref={dropdownRef} className="relative">
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  onClick={() => setServicesOpen((o) => !o)}
                  className={`${linkBase} flex items-center gap-1.5 ${isActive(pathname, item.href) ? active : inactive}`}
                >
                  {item.label}
                  <CaretDown />
                </button>
                {servicesOpen && (
                  <ul className="absolute left-0 top-full mt-1 w-[330px] overflow-hidden rounded-b-lg border-t-[3px] border-accent bg-white py-1.5 shadow-[0_16px_32px_rgba(15,36,71,0.18)]">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block px-[18px] py-[11px] text-[15px] text-ink transition-colors hover:bg-accent-50 hover:text-accent">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className={`${linkBase} ${isActive(pathname, item.href) ? active : inactive}`}
              >
                {item.label}
              </Link>
            ),
          )}
          <Link
            href="/enquiry"
            className="ml-3 flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-[15px] font-semibold text-white shadow-[0_6px_16px_rgba(123,30,58,0.3)] transition-colors hover:bg-accent-dark"
          >
            <ChatIcon />
            Enquiry Now
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded text-brand xl:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <CloseIcon size={26} /> : <MenuIcon size={26} />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-line bg-white xl:hidden">
          <ul className="mx-auto max-w-[1400px] px-6 py-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block px-3 py-3 ${isActive(pathname, item.href) ? "font-semibold text-accent" : "text-ink"}`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="mb-2 ml-4 border-l-2 border-accent-50">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block px-3 py-2.5 text-[15px] text-[#444]">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="pt-2">
              <Link href="/enquiry" className="flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 font-semibold text-white">
                <ChatIcon />
                Enquiry Now
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
