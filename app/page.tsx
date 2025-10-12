export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900 flex flex-col items-center justify-center p-8">
      <section className="text-center max-w-2xl">
        <h1 className="text-4xl font-bold text-cyan-700 mb-4">
          Distributed Equity License
        </h1>
        <p className="text-lg text-neutral-700 mb-6">
          A new social contract for human creativity in the age of AI.
        </p>
        <button className="bg-cyan-700 text-white px-4 py-2 rounded-md hover:bg-cyan-800 transition">
          Read the Manifesto
        </button>
      </section>

      <section className="mt-16 prose prose-neutral">
        <h2>Human Authorship</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
        <h2>Ethical AI</h2>
        <p>Praesent commodo cursus magna, vel scelerisque nisl consectetur et.</p>
        <h2>Shared Prosperity</h2>
        <p>Donec id elit non mi porta gravida at eget metus.</p>
      </section>

      <footer className="mt-16 text-sm text-neutral-500">
        © 2025 DistributedEquity.org
      </footer>
    </main>
  );
}
