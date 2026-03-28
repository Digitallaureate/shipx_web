"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { PhoneCall, Mail, Linkedin, Instagram, Menu, X } from "lucide-react";
import { site } from "@/config/site";
import ServicesDropdown from "@/components/layout/ServicesDropdown";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navClass = (href: string) => {
    const isActive = pathname === href;
    return `transition-colors duration-200 ${
      isActive ? "text-[#1a89c7]" : "text-white hover:text-[#1a89c7]"
    }`;
  };

  const links = useMemo(() => {
    // Home
    const base = [{ href: "/", label: "Home" }];
    // Services handled separately (dropdown)
    const rest = site.nav.filter((l) => l.href !== "/");
    return { base, rest };
  }, []);

  return (
    <header className="w-full">
      {/* Top strip */}
      <div className="bg-[#EF7823]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-2 flex items-center justify-end gap-4 text-white">
          <a href="#" className="opacity-90 hover:opacity-100">
            <Linkedin size={16} />
          </a>
          <a href="#" className="opacity-90 hover:opacity-100">
            <Instagram size={16} />
          </a>
        </div>
      </div>

      {/* Main header row */}
      <div className="bg-white border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          {/* Logo + name */}
          <Link href="/" className="flex items-center gap-3 min-w-0">
            <div className="relative h-[56px] w-[110px] sm:h-[70px] sm:w-[140px] md:h-[90px] md:w-[180px] flex-shrink-0">
              <Image
                src="/assets/Shipx_logo.png"
                alt={site.name}
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Allow shrink on small screens */}
            <p className="text-[#2E3462] font-bold text-[18px] sm:text-[22px] md:text-[32px] truncate">
              {site.name}
            </p>
          </Link>

          {/* Desktop contact blocks */}
          <div className="hidden lg:flex items-center gap-10">
            <div className="flex items-start gap-3">
              <div className="mt-1 text-[#2b2f8e]">
                <PhoneCall size={28} />
              </div>
              <div>
                <div className="font-bold text-gray-900 text-[12px]">Call Us</div>
                <a
                  href={`tel:${site.phone}`}
                  className="text-[#2b2f8e] hover:underline text-[12px]"
                >
                  {site.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 text-[#2b2f8e]">
                <Mail size={28} />
              </div>
              <div>
                <div className="font-bold text-gray-900 text-[12px]">Send us mail</div>
                <a
                  href={`mailto:${site.email}`}
                  className="text-[#2b2f8e] hover:underline text-[12px]"
                >
                  {site.email}
                </a>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-md border border-gray-200"
            onClick={() => setOpen((s) => !s)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Nav bar row */}
        <div className="relative bg-[#1a1a1a]">
          {/* Diagonal white cut ONLY on large screens */}
          <div
            className="hidden lg:block absolute left-0 top-0 h-full w-[38%] bg-white z-10"
            style={{ clipPath: "polygon(0 0, 100% 0, 78% 100%, 0 100%)" }}
          />

          {/* thin bottom accent line */}
          <div className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#1a89c7]" />

          {/* Desktop nav */}
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 z-20">
            <nav className="hidden lg:flex items-center justify-end gap-10 py-5 text-white font-semibold">
              <Link href="/" className={navClass("/")}>
                Home
              </Link>

              <ServicesDropdown active={pathname.startsWith("/services")} />

              {site.nav
                .filter((l) => l.href !== "/")
                .map((l) => (
                  <Link key={l.href} href={l.href} className={navClass(l.href)}>
                    {l.label}
                  </Link>
                ))}
            </nav>

            {/* Mobile dropdown panel */}
            {open && (
              <div className="lg:hidden py-4">
                <div className="flex flex-col gap-3 text-white font-semibold">
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className={navClass("/")}
                  >
                    Home
                  </Link>

                  {/* If your ServicesDropdown is desktop-only, replace with normal link(s) here */}
                  <Link
                    href="/services"
                    onClick={() => setOpen(false)}
                    className={navClass("/services")}
                  >
                    Services
                  </Link>

                  {site.nav
                    .filter((l) => l.href !== "/")
                    .map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className={navClass(l.href)}
                      >
                        {l.label}
                      </Link>
                    ))}

                  {/* Mobile contact quick links */}
                  <div className="pt-3 mt-2 border-t border-white/10 text-sm font-normal text-white/90 space-y-2">
                    <a className="block hover:underline" href={`tel:${site.phone}`}>
                      Call: {site.phone}
                    </a>
                    <a className="block hover:underline" href={`mailto:${site.email}`}>
                      Email: {site.email}
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
