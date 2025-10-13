/**
 * DistributedEquity.org — Header/Footer Component
 * Built with Next.js 15 + Tailwind CSS v4 + shadcn/ui
 * © 2025 DistributedEquity.org
 * Licensed under the Distributed Equity License (DEL) v1.0
 * https://github.com/distributed-equity/licence/blob/main/del-v1.0.md
 */
"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navigationLinks = [
  { href: "/manifesto", label: "Manifesto" },
  { href: "/license", label: "License" },
  { href: "/protocol", label: "Protocol" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="relative bg-gray-950/90 backdrop-blur supports-[backdrop-filter]:bg-gray-950/80">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Link
              href="/"
              className="text-base font-semibold tracking-tight text-white transition-colors hover:text-blue-400"
              onClick={() => setOpen(false)}
            >
              DistributedEquity.org
            </Link>
            <nav className="hidden items-center gap-8 text-sm font-medium text-gray-300 md:flex">
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-blue-400"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md border border-white/10 p-2 text-gray-200 transition-colors hover:border-blue-500/60 hover:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950 md:hidden"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen((prev) => !prev)}
            >
              {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
          </div>
          <div
            id="mobile-navigation"
            className={`md:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"} grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out`}
          >
            <nav className="flex flex-col gap-2 pb-4 pt-2 text-sm font-medium text-gray-300">
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-md px-2 py-2 transition-colors hover:bg-white/5 hover:text-blue-400"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <div className="h-px w-full bg-gradient-to-r from-blue-500/30 via-transparent to-purple-500/30" />
      </div>
    </header>
  );
}

export default Header;
