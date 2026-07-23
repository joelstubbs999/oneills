"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { navLinks, site } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-white">
      <Container>
        <div className="flex h-16 items-center justify-between sm:h-20">
          <Link
            href="#top"
            className="flex items-center gap-2"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/images/brand/oneill-logo-white-bg.png"
              alt="O'Neill Construction Services LTD"
              width={343}
              height={199}
              priority
              className="h-14 w-auto sm:h-16"
            />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:text-brick"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button href={site.phoneHref} variant="primary" size="md">
              Call {site.phone}
            </Button>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <Button href={site.phoneHref} variant="primary" size="md" className="px-4 py-2.5 text-sm">
              Call now
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label="Toggle navigation menu"
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 border border-charcoal/20"
            >
              <span
                className={`h-px w-5 bg-charcoal transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-5 bg-charcoal transition-opacity ${open ? "opacity-0" : "opacity-100"}`}
              />
              <span
                className={`h-px w-5 bg-charcoal transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>
      </Container>

      {open ? (
        <div className="border-t border-charcoal/10 bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-charcoal/10 py-3 font-display text-lg font-semibold uppercase tracking-[0.08em] text-charcoal last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </Container>
        </div>
      ) : null}
    </header>
  );
}
