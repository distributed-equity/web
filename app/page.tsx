"use client";

export default function LandingPage() {
  return (
    <main
      data-theme="light"
      className="min-h-screen bg-base-100 flex flex-col items-center justify-between text-base-content"
    >
      {/* Header */}
      <header className="w-full py-6 border-b border-base-200 text-center">
        <h1 className="text-3xl font-bold tracking-tight">
          Distributed<span className="text-primary">Equity</span>.org
        </h1>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center flex-1 p-8 space-y-6">
        <h2 className="text-5xl font-extrabold max-w-2xl leading-tight">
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
          <h3 className="text-2xl font-semibold">What We&apos;re Building</h3>
          <p className="text-base text-base-content/70 leading-relaxed">
            The Distributed Equity License (DEL) is a modular, machine-readable
            framework for creative rights in the era of AI. It bridges
            traditional copyright and the digital commons — combining legal
            enforceability with open collaboration.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-6 border-t border-base-200 text-center text-sm text-base-content/70">
        <p>
          © {new Date().getFullYear()} DistributedEquity.org — All rights
          reserved.
        </p>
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
