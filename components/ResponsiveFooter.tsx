"use client";

import Image from "next/image";

const CURRENT_YEAR = new Date().getFullYear();

export default function ResponsiveFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-base-300 bg-base-200 text-base-content/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-6 px-4 py-10 text-sm md:flex-row md:justify-between md:px-6">
        {/* Logo – scrolls to top */}
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="rounded-md border border-transparent p-1 transition-all duration-200 hover:border-primary focus-visible:border-primary"
        >
          <Image
            src="/logo-square-black-bg.png"
            alt="Distributed Equity Logo"
            width={30}
            height={30}
            className="h-auto w-16 object-contain opacity-90 md:w-20"
          />
        </button>

        {/* Text Section */}
        <div className="flex flex-col items-center text-center md:items-end md:text-right">
          <p className="text-xs md:text-sm mb-1">
            © {CURRENT_YEAR} DistributedEquity.org
          </p>
          <a
            href="https://github.com/distributed-equity/license/blob/main/del-v1.0.md"
            target="_blank"
            rel="noreferrer"
            className="link-hover text-sm text-primary"
          >
            Distributed Equity License (DEL) v1.0
          </a>
        </div>
      </div>
    </footer>
  );
}
