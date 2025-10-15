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
            <strong>“Licensed Work”</strong> – Any creative work to which DEL
            tags and this License have been applied.
          </li>
          <li>
            <strong>“Licensor”</strong> – The person or entity who owns or
            controls copyright or similar rights and grants the rights under this
            License.
          </li>
          <li>
            <strong>“You”</strong> – The individual or entity exercising rights
            under this License.
          </li>
          <li>
            <strong>“Metadata”</strong> – Information within DEL tags specifying
            license flags, author details, hashes, wallet addresses, etc.
          </li>
        </ul>

        <h2>3. Governing Law and Jurisdiction</h2>
        <p>
          This License shall be governed by and construed in accordance with the
          laws of <strong>Ireland</strong>, recognizing that the Berne Convention
          provides for cross-border enforcement of copyright. Disputes shall be
          subject to the exclusive jurisdiction of the courts of Dublin, Ireland,
          unless otherwise designated in metadata.
        </p>

        <h2>4. Scope of License and Metadata</h2>
        <p>
          The Licensor grants You a{" "}
          <strong>non-exclusive, worldwide, non-sublicensable license</strong> to
          exercise the rights specified by the applicable DEL flags. Rights not
          expressly granted are reserved. Metadata blocks must specify at least
          <code>license_flags</code>, <code>author</code>, and{" "}
          <code>license_uri</code>, with optional fields such as{" "}
          <code>wallet</code>, <code>content_hash</code>, or{" "}
          <code>registry_id</code>.
        </p>

        <h2>5. License Tags and Permissions</h2>
        <p>
          Each DEL flag corresponds to a specific permission or restriction.
          Examples include:
        </p>
        <ul>
          <li>
            <code>AITraining</code> – permits use of content for AI training.
          </li>
          <li>
            <code>AIRetrieval</code> – allows use in retrieval-augmented
            generation or embeddings.
          </li>
          <li>
            <code>AITuning</code> – allows fine-tuning or adaptation of models.
          </li>
          <li>
            <code>Quotable</code> – permits excerpts up to 250 words or 10 % by
            default.
          </li>
          <li>
            <code>Holistic</code> – requires reuse of the entire work in full.
          </li>
          <li>
            <code>UniquePurpose</code> – limits reuse for the same declared
            purpose.
          </li>
        </ul>

        <h2>6. Inline Tag Specification</h2>
        <pre className="whitespace-pre-wrap text-sm bg-base-200 p-3 rounded-md">
{`{{DEL:flag1 flag2}}
metadata (YAML or JSON)
{{/DEL:flag1}}`}
        </pre>
        <p>
          Systems should treat malformed or unrecognized tags as “all rights
          reserved.” Inner tags override outer tags.
        </p>

        <h2>7. Attribution and Payment Provisions</h2>
        <p>
          Attribution must include the author’s name, title, and a link to the
          license. If any flag (e.g., <code>micropay</code>) includes payment
          terms, payments must be sent to the declared wallet address within 30 days.
        </p>

        <h2>8. Warranties and Disclaimers</h2>
        <p>
          The Licensed Work is provided “as is.” The Licensor disclaims all
          warranties, express or implied, including merchantability and fitness
          for purpose. The Licensor is not liable for damages arising from use of
          the Licensed Work.
        </p>

        <h2>9. Termination and Remedies</h2>
        <p>
          Rights terminate automatically if You breach the License. Cured
          violations within 30 days may reinstate rights; otherwise the Licensor
          may pursue damages or injunctive relief.
        </p>

        <h2>10. Miscellaneous</h2>
        <ul>
          <li>Unenforceable provisions are severed; the rest remain valid.</li>
          <li>No waiver is effective unless in writing by the Licensor.</li>
          <li>
            Use of the work does not imply endorsement by the Licensor or third
            parties.
          </li>
          <li>
            The Licensor may publish new versions of this License; You may opt in
            by using the newer version.
          </li>
        </ul>

        <h2>11. Signature Block</h2>
        <pre className="whitespace-pre-wrap text-sm bg-base-200 p-3 rounded-md">
{`Signed on behalf of DistributedEquity.org (Block #0000000001):
Kevin Ryan
Founder, DistributedEquity.org
Date: 6 August 2025 (UTC+02:00, Europe/Paris)`}
        </pre>

        <div className="mt-12 border-t border-base-200 pt-6 text-center">
          <p className="text-sm text-base-content/60">
            Read the full document:&nbsp;
            <a
              href="https://github.com/distributed-equity/licence/blob/main/del-v1.0.md"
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
