"use client";

import Image from "next/image";
import Link from "next/link";

const CURRENT_YEAR = new Date().getFullYear();

export default function ResponsiveFooter() {
  return (
    <footer className="w-full border-t border-base-300 bg-base-200 text-base-content/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 text-sm md:flex-row md:items-center md:justify-between md:px-6">
        <div className="flex flex-col items-center gap-3 text-center md:flex-row md:text-left">
          <Image
            src="/logo.png"
            alt="Distributed Equity Logo"
            width={160}
            height={52}
            className="h-auto w-28 object-contain opacity-90 md:w-32"
          />
          <p className="text-xs md:text-sm">© {CURRENT_YEAR} DistributedEquity.org</p>
        </div>

        <div className="flex flex-col items-center gap-4 text-center md:flex-row md:items-center md:gap-6 md:text-left">
          <Link
            href="https://github.com/distributed-equity/licence/blob/main/del-v1.0.md"
            target="_blank"
            rel="noreferrer"
            className="link-hover text-sm text-primary"
          >
            Distributed Equity License (DEL) v1.0
          </Link>
          <Link
            href="mailto:hello@distributedequity.org"
            className="transition hover:text-primary"
          >
            hello@distributedequity.org
          </Link>
          <Link
            href="https://github.com/distributed-equity"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-primary"
          >
            GitHub
          </Link>
        </div>
      </div>
    </footer>
  );
}
