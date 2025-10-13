/**
 * DistributedEquity.org — Header/Footer Component
 * Built with Next.js 15 + Tailwind CSS v4 + shadcn/ui
 * © 2025 DistributedEquity.org
 * Licensed under the Distributed Equity License (DEL) v1.0
 * https://github.com/distributed-equity/licence/blob/main/del-v1.0.md
 */

import Link from "next/link";
import { Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-gray-950 text-gray-400">
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col items-start justify-between gap-4 text-sm md:flex-row md:items-center">
          <p className="tracking-tight">
            © 2025 DistributedEquity.org — Licensed under DEL v1.0
          </p>
          <Link
            href="https://github.com/distributed-equity"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-blue-400"
            aria-label="Distributed Equity on GitHub"
          >
            <Github className="h-5 w-5" aria-hidden />
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
