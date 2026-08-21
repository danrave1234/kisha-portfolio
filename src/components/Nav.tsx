"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { profile } from "@/content/profile";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#gallery", label: "On the job" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Stop the page scrolling behind the open mobile menu.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/*
        sticky-bar promotes this to its own layer, which keeps iOS Safari from
        dropping it during momentum scrolling. That also makes the header a
        containing block for fixed children, so the mobile menu below is a
        sibling rather than a child — otherwise it would anchor to the header
        instead of the viewport.
      */}
      <header
        className={`sticky-bar fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solid && !open ? "border-b border-line bg-ivory" : "border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12"
        >
          <a
            href="#top"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5"
          >
            <Image
              src="/logo.png"
              alt=""
              width={64}
              height={64}
              priority
              className="h-7 w-7 sm:h-8 sm:w-8"
            />
            <span className="font-display text-base font-normal tracking-tight text-ink sm:text-lg">
              {profile.shortName}
            </span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="draw-link text-sm text-slate transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="-mr-2 flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span
              className={`h-px w-6 bg-ink transition-transform duration-300 ${
                open ? "translate-y-[3px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-6 bg-ink transition-transform duration-300 ${
                open ? "-translate-y-[3px] -rotate-45" : ""
              }`}
            />
          </button>
        </nav>
      </header>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 z-40 overflow-y-auto bg-ivory px-5 pt-24 pb-10 md:hidden"
      >
        <ul className="flex flex-col gap-1">
          {links.map((link, i) => (
            <li key={link.href} className="border-b border-line">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-5 font-display text-2xl font-light text-ink"
              >
                <span className="eyebrow mr-4 align-middle">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={`mailto:${profile.contact.email}`}
          onClick={() => setOpen(false)}
          className="mt-10 inline-block text-sm text-muted"
        >
          {profile.contact.email}
        </a>
      </div>
    </>
  );
}
