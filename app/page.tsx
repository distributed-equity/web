import Link from "next/link";
import { Button } from "@/components/Button";

const sections = [
  {
    title: "Human Authorship",
    body:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vitae elit libero, a pharetra augue.",
  },
  {
    title: "Ethical AI",
    body: "Praesent commodo cursus magna, vel scelerisque nisl consectetur et.",
  },
  {
    title: "Shared Prosperity",
    body: "Donec id elit non mi porta gravida at eget metus.",
  },
];

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-24">
        <div className="max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-500">
            DistributedEquity.org
          </p>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl">
            Distributed Equity License
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            A new social contract for human creativity in the age of AI.
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild className="bg-cyan-600 text-white hover:bg-cyan-700">
              <Link href="#manifesto">Read the Manifesto</Link>
            </Button>
          </div>
        </div>
      </div>

      <div
        id="manifesto"
        className="bg-white px-6 py-16 shadow-sm dark:bg-slate-900"
      >
        <div className="mx-auto max-w-5xl">
          <div className="prose prose-slate mx-auto text-left dark:prose-invert">
            <h2 className="text-center text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
              In the age of machines, progress will be measured by how faithfully we honor the value of human creativity.
            </h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {sections.map((section) => (
              <section
                key={section.title}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-8 shadow-sm transition hover:border-cyan-500/60 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/60"
              >
                <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                  {section.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </div>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
        © 2025 DistributedEquity.org
      </footer>
    </main>
  );
}
