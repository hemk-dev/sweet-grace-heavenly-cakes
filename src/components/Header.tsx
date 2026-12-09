"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { WhatsAppIcon } from "./icons";

const links = [
  { href: "#cakes", label: "Cakes" },
  { href: "#menu", label: "Menu" },
  { href: "#story", label: "Our story" },
  { href: "#visit", label: "Visit" },
];

/** Dark over the hero stage, then a frosted cream bar once the page scrolls past it. */
export default function Header() {
  const [mode, setMode] = useState<"top" | "dark" | "light">("top");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const dark = document.querySelectorAll<HTMLElement>("[data-dark-section]");
      const probe = y + 40;
      let overDark = false;
      dark.forEach((s) => {
        const top = s.offsetTop;
        if (probe >= top && probe < top + s.offsetHeight) overDark = true;
      });
      setMode(y < 24 ? "top" : overDark ? "dark" : "light");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const light = mode === "light";

  return (
    <header
      data-mode={mode}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-300 ${
        light
          ? "bg-cream/88 text-ink shadow-[0_1px_0_var(--color-line)] backdrop-blur-md"
          : mode === "dark"
            ? "on-dark bg-night/70 text-white backdrop-blur-md"
            : "on-dark text-white"
      }`}
    >
      <div className="mx-auto flex h-[var(--header-h)] max-w-[90rem] items-center justify-between gap-4 px-4 sm:px-8">
        <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="Sweet Grace Heavenly Cakes, back to top">
          <Image src="/images/sg/logo-256.webp" alt="" width={44} height={44} priority className="size-11 rounded-full" />
          <span className="hidden font-display text-[1.15rem] leading-none italic sm:block">Sweet Grace</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 text-[0.92rem] font-semibold md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="slink whitespace-nowrap">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phone.tel}`}
            className={`btn btn-ghost hidden min-h-11 !px-4 text-[0.9rem] lg:inline-flex`}
          >
            {site.phone.display}
          </a>
          <a href={site.whatsapp} target="_blank" rel="noopener" className={`btn min-h-11 !px-4 text-[0.9rem] ${light ? "btn-primary" : "btn-light"}`}>
            <WhatsAppIcon className="size-[18px]" />
            Order
          </a>
        </div>
      </div>
    </header>
  );
}
