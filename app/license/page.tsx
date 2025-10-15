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
          This license text is itself licensed under the Distributed Equity
          License v1.0.  
          <br />
          <strong>Author:</strong> Kevin Ryan, Founder,{" "}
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
          holders (“Licensors”) to declare how their works may be used by
          others, particularly by automated systems. It is designed to be
          enforceable internationally under the Berne Convention for the
          Protection of Literary and Artistic Works, granting authors exclusive
          rights to authorize reproduction, adaptation, broadcasting, and other
          uses of their works. The license combines human-readable instructions
          with machine-readable tags so that both people and artificial
          intelligence (“AI”) systems can understand and comply with the
          permissions and restrictions.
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
            <code>{'{{"{{DEL:flag1 flag2}}"}}'}</code> …{" "}
            <code>{'{{"{{/DEL:flag1}}"}}'}</code>, with metadata between them,
            defining rights and restrictions.
          </li>
          <li>
            <strong>“Licensed Work”</strong> – Any creative work to which DEL
            tags and this License have been applied.
          </li>
          <li>
            <strong>“Licensor”</strong> – The author or rights holder granting
            the license.
          </li>
          <li>
            <strong>“You”</strong> – The individual or entity exercising rights
            under this License.
          </li>
          <li>
            <strong>“Metadata”</strong> – The information within DEL tags
            specifying license flags, author, wallet, hashes, etc.
          </li>
        </ul>

        <h2>3. Governing Law and Jurisdiction</h2>
        <p>
          This License is governed by Irish law under the Berne Convention and
          subject to the exclusive jurisdiction of the courts of Dublin,
          Ireland, unless otherwise specified in metadata.
        </p>

        <h2>4. Scope of License and Metadata</h2>
        <p>
          The Licensor grants You a <strong>non-exclusive, worldwide,
          non-sublicensable license</strong> to use the work under the specified
          DEL flags. Rights not explicitly granted are reserved. Metadata blocks
          must include key details such as <code>license_flags</code>,
          <code>author</code>, and <code>license_uri</code>.
        </p>

        <h2>5. License Tags and Permissions</h2>
        <p>
          Each DEL flag corresponds to a specific permission or restriction.
          Examples include:
        </p>
        <ul>
          <li>
            <code>trainable</code> – permits AI/ML model training.
          </li>
          <li>
            <code>notrain</code> – forbids AI training.
          </li>
          <li>
            <code>quotable</code> – allows short excerpts (≤ 250 words or 10%).
          </li>
          <li>
            <code>micropay</code> – requires micropayment to a wallet address.
          </li>
          <li>
            <code>noai</code> – prohibits any AI use.
          </li>
          <li>
            <code>publicdomain</code> – dedicates content to the public domain.
          </li>
        </ul>

        <h2>6. Inline Tag Specification</h2>
        <pre className="whitespace-pre-wrap text-sm bg-base-200 p-3 rounded-md">
{`{{DEL:flag1 flag2}}
metadata (YAML or JSON)
{{/DEL:flag1}}`}
        </pre>
        <p>
          Systems must treat malformed or unrecognized tags as “all rights
          reserved.” Inner tags override outer tags.
        </p>

        <h2>7. Attribution and Payment Provisions</h2>
        <p>
          Attribution must include the author’s name, title, and license link.
          When the <code>micropay</code> flag applies, payments must be sent to
          the provided wallet address at the declared rate.
        </p>

        <h2>8. Warranties and Disclaimers</h2>
        <p>
          The Licensed Work is provided “as is,” without warranties. The
          Licensor is not liable for damages arising from Your use of the work.
        </p>

        <h2>9. Termination and Remedies</h2>
        <p>
          Rights terminate automatically upon breach. You may reinstate them
          within 30 days by curing the violation. Failure to do so allows the
          Licensor to pursue legal remedies.
        </p>

        <h2>10. Miscellaneous</h2>
        <p>
          This License constitutes the entire agreement concerning the Licensed
          Work. The Licensor may publish updated versions. If new versions are
          released, they supersede prior versions only if You opt in.
        </p>

        <h2>11. Signature Block</h2>
        <pre className="whitespace-pre-wrap text-sm bg-base-200 p-3 rounded-md">
{`Signed on behalf of DistributedEquity.org (Block #0000000001):
Kevin Ryan
Founder, DistributedEquity.org
Date: 6 August 2025 (UTC+02:00, Europe/Paris)`}
        </pre>

        <div className="mt-12 border-t border-base-200 pt-6 text-center">
          <p className="text-sm text-base-content/60">
            Read the full text on GitHub:&nbsp;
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
