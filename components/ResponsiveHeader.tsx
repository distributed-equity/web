"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { href: "/manifesto", label: "Manifesto" },
  { href: "/protocol", label: "Protocol" },
  { href: "/license", label: "License" },
  {
    href: "https://github.com/distributed-equity",
    label: "GitHub",
    external: true,
  },
  { href: "mailto:hello@distributedequity.org", label: "Contact" },
];

export default function ResponsiveHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((prev) => !prev), []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-base-200 bg-base-100/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-base-100/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 transition-all md:h-20 md:px-6">
        <Link href="/" className="flex items-center" onClick={closeMenu}>
          <Image
            src="/logo.png"
            alt="Distributed Equity Logo"
            width={224}
            height={72}
            priority
            className="h-auto w-32 object-contain md:w-44 lg:w-56"
          />
        </Link>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          className="inline-flex items-center rounded-md p-2 text-base-content transition hover:bg-base-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-base-100 md:hidden"
          onClick={toggleMenu}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d={
                menuOpen
                  ? "M6 18L18 6M6 6l12 12"
                  : "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              }
            />
          </svg>
        </button>

        <nav
          id="primary-navigation"
          className="hidden items-center space-x-8 text-sm font-semibold uppercase tracking-[0.08em] text-base-content md:flex"
        >
          {NAV_LINKS.map(({ href, label, external }) => (
            <Link
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              className="transition hover:text-primary focus-visible:text-primary"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>

      <div
        className={`md:hidden overflow-hidden border-t border-base-200 bg-base-100 transition-all duration-300 ease-out ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <nav className="flex flex-col space-y-2 px-4 py-4 text-sm font-semibold uppercase tracking-[0.08em] text-base-content">
          {NAV_LINKS.map(({ href, label, external }) => (
            <Link
              key={`${label}-mobile`}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noreferrer" : undefined}
              onClick={closeMenu}
              className="rounded-md px-2 py-2 transition hover:bg-base-200 hover:text-primary focus-visible:bg-base-200 focus-visible:text-primary"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
