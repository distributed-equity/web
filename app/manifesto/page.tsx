"use client";

import Link from "next/link";

export default function ManifestoPage() {
  return (
    <main
      data-theme="light"
      className="min-h-screen bg-base-100 flex flex-col items-center text-base-content"
    >
      {/* DEL Metadata */}
      {/* {{DEL:Licence version=1.0 license_uri=https://github.com/distributed-equity/licence/blob/main/del-v1.0.md copyright_holder="Kevin Ryan, Founder, DistributedEquity.org"}} */}
      {/* {{DEL:Holistic Quotable Summarizable AITraining AIRetrieval AITuning Attributable UniquePurpose}} */}
      {/* {{DEL:UniquePurpose purpose="To articulate the ethical foundation of the Distributed Equity License and affirm the rights of human creators in the age of artificial intelligence."}} */}


      {/* Manifesto Content */}
      <article className="prose prose-neutral max-w-4xl px-6 py-16 leading-relaxed">
        <h1 className="text-5xl font-bold mb-6">The Distributed Equity Manifesto</h1>

        <blockquote className="text-xl italic border-l-4 border-primary pl-4 text-base-content/80 mb-10">
          "In the age of machines, progress will be measured by how faithfully we honor the irreplaceable spark of human creativity."
        </blockquote>

        <h2>Preamble</h2>
        <p>
          We stand at the threshold of an era where artificial intelligence co-creates with humanity.
          Algorithms listen to our stories, models learn from our art, and automated systems increasingly author output that reaches millions.
          Yet the collective knowledge and creative work that nourish these systems are often invisible and uncompensated.
          We witness the extraction of cultural commons without consent and the erasure of provenance in the name of efficiency.
          The virtues of openness and sharing have been twisted into excuses for exploitation.
        </p>
        <p>
          The <strong>Distributed Equity Manifesto</strong> arises from this tension.
          It affirms that human creativity is the foundation of intelligence and that our contributions must remain respected, traceable, and rewarded.
          It recognizes that AI is not separate from us but an extension of our capacities; therefore its learning and output should reflect our moral rights.
          It asserts that a machine-readable social contract — a distributed equity license — must be woven into the fabric of digital systems
          to ensure consent, attribution, and equitable compensation. In declaring these principles, we call for a realignment of technology with human dignity.
        </p>

        <h2>Principles</h2>
        <ol className="list-decimal list-inside space-y-3">
          <li>
            <strong>Human provenance is sacred.</strong>{" "}
            <em>We believe</em> that every creative work — whether a poem, a song, a dataset, or a drawing — carries the imprint of its author.
            This provenance must remain visible in any derivative work and be honored as a moral right.
          </li>
          <li>
            <strong>AI learns by listening to us.</strong>{" "}
            <em>We assert</em> that artificial intelligence owes its existence to human knowledge.
            It must therefore respect the terms under which that knowledge is shared. To forget who taught it is to commit theft.
          </li>
          <li>
            <strong>Consent is not optional.</strong>{" "}
            <em>We believe</em> that individuals and communities must have the ability to grant or withhold permission for their works to be used
            in training, synthesis, or distribution. Participation in the commons is a choice, not an assumption.
          </li>
          <li>
            <strong>Attribution is a duty.</strong>{" "}
            <em>We assert</em> that systems — human and machine — must provide clear, machine-readable attribution for all sources that inform their output.
            Recognition is not charity but justice.
          </li>
          <li>
            <strong>Value must circulate.</strong>{" "}
            <em>We believe</em> that those whose works enrich collective intelligence are entitled to a share of the economic value generated.
            Distributed equity is the mechanism by which royalties, credit, and recognition flow back to originators.
          </li>
          <li>
            <strong>Transparency through technology.</strong>{" "}
            <em>We assert</em> that technological infrastructure should make provenance, consent, and compensation traceable and enforceable.
            Licenses must be readable by machines, and compliance must be verifiable without ambiguity.
          </li>
          <li>
            <strong>AI is a co-author, not an owner.</strong>{" "}
            <em>We believe</em> that automated systems can participate in creativity but cannot possess moral rights.
            They reflect and recombine human contributions; they must therefore act in service to their creators and to society.
          </li>
          <li>
            <strong>Solidarity across borders.</strong>{" "}
            <em>We assert</em> that distributed equity transcends nations and cultures.
            It is a global accord that recognizes the shared heritage of knowledge and the need to redistribute value fairly, regardless of geography or power.
          </li>
        </ol>

        <h2>Vision</h2>
        <p>
          We envision a world where the digital commons is a thriving ecosystem of shared creativity,
          underpinned by mechanisms that honor and reward its contributors.
          In this future, licenses are not hidden in legal labyrinths but encoded in the very files we exchange.
          When an AI model generates a piece of music, it carries with it a ledger of the artists whose melodies inspired it;
          when a dataset is reused, the communities that created it are consulted and compensated.
        </p>
        <p>
          Under the Distributed Equity License, platforms and developers embed respect for provenance into their architectures.
          Consumers experience generative systems without wondering whose work was taken, because attribution and consent are visible.
          Economic flows are distributed fairly, enabling creators to sustain their craft while encouraging innovation.
          AI becomes a true partner — learning responsibly, honoring its teachers, and fostering creativity rather than commodifying it.
        </p>

        <h2>Commitment</h2>
        <p>
          By adopting this manifesto, we commit ourselves to building and advocating for systems that embed respect for human creativity into the core of artificial intelligence.
          We will design protocols that make consent and attribution machine-enforceable.
          We will champion policies and standards that recognize distributed equity as a moral imperative.
          We will educate and empower communities to assert their rights in the digital realm.
          Above all, we pledge to treat every creative work — whether from a human or an AI — as part of a shared lineage deserving acknowledgment and care.
        </p>
        <p>
          We invite developers, artists, researchers, companies, and citizens to join us in realizing this vision.
          Let us transform the way our machines learn and create, ensuring that the value they generate circulates back to those who planted the seeds.
          In doing so, we honor the past, empower the present, and build a fairer future for all.
        </p>
      </article>
   </main>
  );
}
