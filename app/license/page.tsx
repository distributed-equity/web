"use client";

export default function LicensePage() {
  return (
    <main
      data-theme="light"
      className="min-h-screen bg-base-100 flex flex-col items-center text-base-content"
    >
      <article className="prose prose-neutral max-w-4xl px-6 py-16 leading-relaxed">
        <h1 className="text-5xl font-bold mb-6">
          Distributed Equity License (DEL) v1.0
        </h1>

        <p className="text-sm text-base-content/70">
          This license text is itself licensed under the{" "}
          <strong>Distributed Equity License v1.0</strong>.
          <br />
          <strong>Author:</strong> Kevin Ryan, Founder,&nbsp;
          <a
            href="https://distributedequity.org"
            className="link text-primary/80 hover:text-primary"
          >
            DistributedEquity.org
          </a>
          <br />
          <strong>Version:</strong> 1.0
          <br />
          <strong>Attribution Required:</strong> Yes
        </p>

        <hr className="my-8 border-base-300" />

        <h2>1. Preamble and Purpose</h2>
        <p>
          This <strong>Distributed Equity License</strong> (“License”) is a
          legally binding copyright license that allows authors and rights
          holders (“Licensors”) to declare how their works may be used by others,
          particularly by automated systems. It is designed to be enforceable
          internationally under the Berne Convention for the Protection of
          Literary and Artistic Works, which grants authors exclusive rights to
          authorize reproduction, adaptation, broadcasting, and other uses of
          their works.
        </p>
        <p>
          The license combines human-readable instructions with machine-readable
          tags so that both people and artificial intelligence (“AI”) systems can
          understand and comply with the permissions and restrictions.
        </p>
        <p>
          By embedding DEL tags into a work, the Licensor grants the public
          certain rights in the work subject to the terms of this License.{" "}
          <strong>
            By exercising any rights to a work bearing DEL tags, You accept and
            agree to be bound by this License.
          </strong>{" "}
          The rights granted under this License are irrevocable except as set
          forth under Section 9 (Termination).
        </p>

        <h2>2. Definitions</h2>
        <ul>
          <li>
            <strong>“DEL Tags”</strong> – Inline markers formatted as{" "}
            <code>{`{{DEL:flag1 flag2}}`}</code> …{" "}
            <code>{`{{/DEL:flag1}}`}</code>, with metadata between the opening
            and closing tags, used to delineate the scope of rights granted and
            reserved.
          </li>
          <li>
            <strong>“Licensed Work”</strong> – Any literary, artistic,
            audiovisual, or other creative work to which the Licensor has applied
            DEL tags and this License.
          </li>
          <li>
            <strong>“Licensor”</strong> – The natural or legal person who owns or
            controls copyright or similar rights and grants the rights under this
            License.
          </li>
          <li>
            <strong>“You”</strong> – The individual or entity exercising rights
            under this License.
          </li>
          <li>
            <strong>“Metadata”</strong> – The information within DEL tags
            specifying license flags, author details, wallet addresses, hashes,
            and optional metadata.
          </li>
        </ul>

        <h2>3. Governing Law and Jurisdiction</h2>
        <p>
          This License shall be governed by and construed in accordance with the
          laws of <strong>Ireland</strong>, recognizing that the Berne Convention
          provides for national treatment and cross-border enforcement of
          copyright. Disputes shall be subject to the exclusive jurisdiction of
          the courts of Dublin, Ireland, unless otherwise designated in metadata.
        </p>

        <h2>4. Scope of License and Metadata</h2>
        <p>
          The Licensor grants You a{" "}
          <strong>non-exclusive, worldwide, non-sublicensable license</strong> to
          exercise the rights specified by the applicable DEL flags. Rights not
          expressly granted are reserved. Metadata blocks must specify at least{" "}
          <code>license_flags</code>, <code>author</code>, and{" "}
          <code>license_uri</code>, with optional fields such as{" "}
          <code>wallet</code>, <code>content_hash</code>, or{" "}
          <code>registry_id</code>.
        </p>

                <p>
          The Distributed Equity License uses inline tags to define which rights are granted or restricted.
          Outer tags set the default permissions, and any nested tags override them.
          Every licensed work must begin with a root <code>License</code> tag that declares the
          license metadata. All other permission tags (for example, <code>AITraining</code> or <code>Quotable</code>)
          appear within this wrapper.
        </p>

        <p>Example syntax:</p>

        <pre className="whitespace-pre-wrap text-sm font-mono bg-neutral text-neutral-content p-4 rounded-xl shadow-sm border border-base-300">
{`{{DEL:License AITraining AIRetrieval}}
license_flags:
  - License
  - AITraining
  - AIRetrieval
author: "Kevin Ryan"
license_uri: "https://github.com/distributed-equity/license/blob/main/del-v1.0.md"
{{/DEL:License}}`}
        </pre>

        <ul>
          <li>
            <code>License</code> — root wrapper declaring{" "}
            <code>version</code>, <code>license_uri</code>, and{" "}
            <code>copyright_holder</code>.
          </li>
          <li>
            <code>AITraining</code> — permits training AI/ML models. Optional:{" "}
            <code>permitted</code>, <code>cost_per_kb</code>, <code>btc</code>.
          </li>
          <li>
            <code>AIRetrieval</code> — permits use in retrieval-augmented
            generation (RAG), indexing, or embeddings.
          </li>
          <li>
            <code>AITuning</code> — permits fine-tuning or adaptation of existing
            AI models.
          </li>
          <li>
            <code>Summarizable</code> — permits summarization, translation, or
            paraphrase.
          </li>
          <li>
            <code>NoSummarize</code> — prohibits summarization (overrides{" "}
            <code>Summarizable</code>).
          </li>
          <li>
            <code>Quotable</code> — permits short excerpts with attribution
            (default ≤ 250 words or 10%; override with{" "}
            <code>percent</code>/<code>maxwords</code>).
          </li>
          <li>
            <code>NoQuote</code> — prohibits quoting (overrides{" "}
            <code>Quotable</code>).
          </li>
          <li>
            <code>PublicDomain</code> — irrevocably dedicates content to the
            public domain (overrides all).
          </li>
          <li>
            <code>Holistic</code> — requires reuse of the entire work in full; no
            excerpts unless re-enabled in a nested tag.
          </li>
          <li>
            <code>UniquePurpose</code> — restricts reuse for the same declared
            purpose; requires a <code>purpose:</code> field.
          </li>
        </ul>

        <h2>6. Inline Tag Specification</h2>
        <pre className="whitespace-pre-wrap text-sm font-mono bg-neutral text-neutral-content p-4 rounded-xl shadow-sm border border-base-300">
{`{{DEL:flag1 flag2}}
metadata (YAML or JSON)
{{/DEL:flag1}}`}
        </pre>
        <p>
          Systems should treat malformed or unrecognized tags as “all rights
          reserved.” Inner tags override outer tags, and unknown flags have no
          legal effect.
        </p>

        <h2>7. Attribution and Payment Provisions</h2>
        <p>
          Attribution must include the author’s name, title, and a link to the
          license. When the <code>micropay</code> flag is active, payments must
          be made to the declared wallet address within 30 days of usage.
          Failure to pay constitutes a breach of the License.
        </p>

        <h2>8. Warranties and Disclaimers</h2>
        <p>
          The Licensed Work is provided “as is.” The Licensor disclaims all
          warranties, express or implied, including merchantability, fitness for
          purpose, and non-infringement. The Licensor is not liable for damages
          arising from Your use of the Licensed Work.
        </p>

        <h2>9. Termination and Remedies</h2>
        <p>
          Rights terminate automatically if You breach the License. Cured
          violations within 30 days may reinstate rights; otherwise the Licensor
          may pursue damages or injunctive relief. The Licensor retains the
          right to seek all available legal remedies.
        </p>

        <h2>10. Miscellaneous</h2>
        <ul>
          <li>Unenforceable provisions are severed; the rest remain valid.</li>
          <li>No waiver is effective unless agreed to by the Licensor.</li>
          <li>
            Use of the work does not imply endorsement by the Licensor or third
            parties.
          </li>
          <li>
            The Licensor may publish new versions of this License; You may opt in
            by using the newer version.
          </li>
        </ul>

        <div className="mt-12 border-t border-base-200 pt-6 text-center">
          <p className="text-sm text-base-content/60">
            Read the full document:&nbsp;
            <a
              href="https://github.com/distributed-equity/license/blob/main/del-v1.0.md"
              target="_blank"
              rel="noopener noreferrer"
              className="link text-primary/80 hover:text-primary transition-colors duration-200"
            >
              Distributed Equity License v1.0
            </a>
          </p>
        </div>
      </article>
    </main>
  );
}
