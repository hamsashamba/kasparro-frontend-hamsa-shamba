export default function PlatformPage() {
  return (
    <div className="max-w-4xl space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-semibold tracking-wide text-white">
          Platform Overview
        </h1>
        <p className="mt-1 text-sm text-white/60">
          How Kasparro works — from inputs to analysis to outputs
        </p>
      </div>

      {/* Intro */}
      <section
        className="
          rounded-2xl border border-white/10
          bg-white/5 backdrop-blur-xl
          p-6 md:p-8
          shadow-lg
        "
      >
        <p className="text-sm leading-relaxed text-white/70">
          This page explains how Kasparro works as a product — from the data it
          consumes, to the audit modules it runs, to the outputs brands receive.
        </p>
      </section>

      {/* Audit Pipeline Flow */}
      <section
        className="
          rounded-2xl border border-white/10
          bg-white/5 backdrop-blur-xl
          p-6 md:p-8
          shadow-lg
        "
      >
        <h2 className="text-lg font-semibold tracking-wide text-white">
          Audit Pipeline Flow
        </h2>

        <div className="mt-4 space-y-3 text-sm text-white/60">
          <div>
            <span className="font-medium text-white/80">1. Input:</span>{" "}
            Brand-related signals are collected from public and first-party
            sources.
          </div>
          <div>
            <span className="font-medium text-white/80">2. Analysis:</span>{" "}
            Signals are normalized into a structured context and evaluated across
            independent audit modules.
          </div>
          <div>
            <span className="font-medium text-white/80">3. Output:</span>{" "}
            Module outputs are surfaced through dashboards and detailed audit
            views.
          </div>
        </div>
      </section>

      {/* What Data Kasparro Consumes */}
      <section
        className="
          rounded-2xl border border-white/10
          bg-white/5 backdrop-blur-xl
          p-6 md:p-8
          shadow-lg
        "
      >
        <h2 className="text-lg font-semibold tracking-wide text-white">
          Data Inputs
        </h2>

        <p className="mt-3 text-sm text-white/70">
          Kasparro analyzes signals that influence how AI systems understand and
          reference brands.
        </p>

        <ul className="mt-4 space-y-2 text-sm text-white/60">
          <li>• Website content and landing pages</li>
          <li>• Blog posts and educational content</li>
          <li>• Brand mentions across public sources</li>
          <li>• Reviews, reputation signals, and sentiment indicators</li>
          <li>• Structured brand metadata and knowledge references</li>
        </ul>
      </section>

      {/* What Outputs Brands Receive */}
      <section
        className="
          rounded-2xl border border-white/10
          bg-white/5 backdrop-blur-xl
          p-6 md:p-8
          shadow-lg
        "
      >
        <h2 className="text-lg font-semibold tracking-wide text-white">
          Outputs
        </h2>

        <p className="mt-3 text-sm text-white/70">
          Kasparro transforms raw signals into structured, actionable outputs.
        </p>

        <ul className="mt-4 space-y-2 text-sm text-white/60">
          <li>• Module-level scores for each AI audit dimension</li>
          <li>• Identified issues impacting AI visibility and trust</li>
          <li>• Clear recommendations to improve AI-generated representation</li>
          <li>• High-level dashboards summarizing overall brand health</li>
        </ul>
      </section>

      {/* How Kasparro Differs */}
      <section
        className="
          rounded-2xl border border-white/10
          bg-white/5 backdrop-blur-xl
          p-6 md:p-8
          shadow-lg
        "
      >
        <h2 className="text-lg font-semibold tracking-wide text-white">
          How Kasparro Differs
        </h2>

        <p className="mt-3 text-sm text-white/70">
          Traditional SEO tools focus on rankings, keywords, and backlinks.
          Kasparro focuses on how AI systems reason about and reference brands.
        </p>

        <ul className="mt-4 space-y-2 text-sm text-white/60">
          <li>• Optimizes for AI-generated answers, not blue-link rankings</li>
          <li>• Evaluates trust, authority, and consistency</li>
          <li>• Surfaces risks from AI hallucinations and misinformation</li>
          <li>• Designed for AI-first discovery</li>
        </ul>
      </section>
    </div>
  );
}
