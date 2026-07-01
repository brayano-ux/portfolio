"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes, faCode } from "@fortawesome/free-solid-svg-icons";
import { navLinks, profile } from "@/data/portfolio";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-[var(--bg-deep)]/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#accueil"
          className="group flex items-center gap-2 text-lg font-bold tracking-tight"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--accent-cyan)] to-[var(--accent-violet)] text-[var(--bg-deep)] transition-transform group-hover:scale-105">
            <FontAwesomeIcon icon={faCode} />
          </span>
          <span className="hidden sm:inline">
            {profile.name.split(" ")[0]}
            <span className="text-[var(--accent-cyan)]">.</span>dev
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--accent-cyan)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-violet)] px-5 py-2 text-sm font-semibold text-[var(--bg-deep)] transition-opacity hover:opacity-90 md:inline-block"
        >
          Me contacter
        </a>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          <FontAwesomeIcon icon={open ? faTimes : faBars} />
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/5 bg-[var(--bg-surface)] px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block py-2 text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="block rounded-full bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-violet)] py-3 text-center font-semibold text-[var(--bg-deep)]"
                onClick={() => setOpen(false)}
              >
                Me contacter
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
