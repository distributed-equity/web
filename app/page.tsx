"use client";

import Image from "next/image";
import Link from "next/link";

export default function LandingPage() {
  return (
    <main
      data-theme="light"
      className="min-h-screen bg-base-100 flex flex-col items-center justify-between text-base-content"
    >
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 w-full bg-base-100 border-b border-base-200 shadow-sm flex items-end justify-between px-10 h-32">
        {/* Left: Logo */}
        <div className="flex items-center h-full">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="Distributed Equity Logo"
              width={280}
              height={80}
              className="object-contain max-w-[70vw] md:max-w-none"
              priority
            />
          </Link>
        </div>

        {/* Right: Navigation */}
        <nav className="flex items-end space-x-10 pb-3">
          <Link
            href="/manifesto"
            className="uppercase tracking-wide text-base lg:text-lg font-semibold hover:text-primary transition-colors"
          >
            Manifesto
          </Link>
          <Link
            href="/protocol"
            className="uppercase tracking-wide text-base lg:text-lg font-semibold hover:text-primary transition-colors"
          >
            Protocol
          </Link>
          <Link
            href="/license"
            className="uppercase tracking-wide text-base lg:text-lg font-semibold hover:text-primary transition-colors"
          >
            License
          </Link>
          <Link
            href="https://github.com/distributed-equity"
            target="_blank"
            className="uppercase tracking-wide text-base lg:text-lg font-semibold hover:text-primary transition-colors"
          >
            GitHub
          </Link>
          <Link
            href="mailto:hello@distributedequity.org"
            className="uppercase tracking-wide text-base lg:text-lg font-semibold hover:text-primary transition-colors"
          >
            Contact
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center flex-1 p-8 space-y-6">
        <h2 className="text-6xl font-extrabold max-w-2xl leading-tight">
          Empowering Human Creativity <br />
          <span className="text-primary">in the Age of AI</span>
        </h2>

        <p className="text-lg max-w-xl text-base-content/70">
          Distributed Equity is building a new foundation for fair, transparent,
          and human-centric AI licensing. Our mission is to ensure creators are
          recognized, respected, and rewarded in an automated world.
        </p>

        <div className="mt-4 flex flex-wrap justify-center gap-4">
          <a
            href="https://github.com/distributed-equity"
            className="btn btn-primary"
          >
            View on GitHub
          </a>
          <a
            href="mailto:hello@distributedequity.org"
            className="btn btn-outline"
          >
            Contact Us
          </a>
        </div>
      </section>

      {/* Info Section */}
      <section className="w-full bg-base-200 py-12 text-center px-6">
        <div className="max-w-3xl mx-auto space-y-4">
          <h3 className="text-3xl font-semibold">What We&apos;re Building</h3>
          <p className="text-base text-base-content/70 leading-relaxed">
            The Distributed Equity License (DEL) is a modular, machine-readable
            framework for creative rights in the era of AI. It bridges
            traditional copyright and the digital commons — combining legal
            enforceability with open collaboration.
          </p>
        </div>
      </section>

      {/* Unique Features Section */}
      <section className="w-full bg-base-100 py-16 px-6 text-center border-t border-base-200">
        <div className="max-w-5xl mx-auto space-y-10">
          <h3 className="text-3xl font-semibold">What Makes DEL Unique</h3>

          <div className="grid md:grid-cols-2 gap-10 text-left">
            <div className="space-y-3">
              <h4 className="font-semibold text-lg text-primary">
                Human + Machine Readability
              </h4>
              <p className="text-base-content/70">
                DEL is the first license designed for both humans and AI systems.
                Inline tags like <code>{'{DEL:AITraining Summarizable}'}</code> let
                algorithms instantly understand permissions and restrictions.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-lg text-primary">Legally Grounded</h4>
              <p className="text-base-content/70">
                DEL extends international copyright law (Berne Convention) into
                the AI era, making authorship, consent, and attribution enforceable
                in automated systems.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-lg text-primary">Built-In Micropayments</h4>
              <p className="text-base-content/70">
                Through the <code>micropay</code> flag and wallet metadata, creators can
                receive automatic micropayments when their work is used by AI
                systems.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-lg text-primary">Granular Control</h4>
              <p className="text-base-content/70">
                Each flag defines specific rights — from <code>AITraining</code> to{" "}
                <code>UniquePurpose</code> — allowing precise control over how content is
                used, quoted, or trained on.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-lg text-primary">Moral Rights by Design</h4>
              <p className="text-base-content/70">
                Attribution, authorship, and integrity are not optional. DEL ensures
                creators are always acknowledged wherever their work appears.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-lg text-primary">
                Open, Decentralized & Extensible
              </h4>
              <p className="text-base-content/70">
                Each version of DEL is recorded as a numbered block — a living,
                evolving protocol for equitable AI and digital provenance.
              </p>
            </div>

            <div className="space-y-3 md:col-span-2">
              <h4 className="font-semibold text-lg text-primary">Purpose-Driven Philosophy</h4>
              <p className="text-base-content/70">
                DEL operationalizes ethics — turning principles like attribution,
                consent, and compensation into machine-enforceable, legally grounded code.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-6 border-t border-base-200 text-center text-sm text-base-content/70">
        <p>© {new Date().getFullYear()} DistributedEquity.org</p>
        <p className="mt-1">
          <a
            href="https://github.com/distributed-equity/licence/blob/main/del-v1.0.md"
            className="link link-primary"
          >
            Distributed Equity License (DEL) v1.0
          </a>
        </p>
      </footer>
    </main>
  );
}
