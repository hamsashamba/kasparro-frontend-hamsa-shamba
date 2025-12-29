export default function ArchitecturePage() {
  return (
    <div className="max-w-4xl space-y-10">
      {/* Header */}
      <header
        className="
          rounded-2xl border border-white/10
          bg-white/5 backdrop-blur-xl
          p-6 md:p-8
          shadow-lg
        "
      >
        <h1 className="text-xl font-semibold tracking-wide text-white">
          System Architecture
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/70">
          This page explains how Kasparro transforms raw brand signals into
          structured AI-first SEO insights, and how those insights are surfaced
          through the frontend.
        </p>
      </header>

      {/* Architecture Flow */}
      <div className="relative space-y-8">
        <Section
          index="01"
          title="Input Assembler — Data Ingestion Layer"
          description="Responsible for collecting all raw, unstructured brand-related signals."
          points={[
            "Website content, blogs, and landing pages",
            "Brand mentions across the web",
            "Reviews, reputation signals, and public references",
            "Knowledge base and structured brand metadata",
          ]}
        />

        <Arrow />

        <Section
          index="02"
          title="Context Pack — Normalization & Context Layer"
          description="Transforms raw inputs into a structured, normalized representation of the brand."
          points={[
            "Acts as the single source of truth for analysis",
            "Removes duplication and conflicting signals",
            "Ensures all audit modules operate on consistent data",
          ]}
        />

        <Arrow />

        <Section
          index="03"
          title="Audit Modules — Independent Analysis Units"
          description="Seven independent modules analyze the Context Pack in parallel, each focused on a single dimension of brand intelligence."
          points={[
            "AI Visibility",
            "EEAT (Experience, Expertise, Authority, Trust)",
            "Brand Consistency",
            "Non-Branded Discovery",
            "Content Authority",
            "Reputation & Sentiment",
            "AI Risk & Hallucination",
          ]}
        />

        <Arrow />

        <Section
          index="04"
          title="Output Surfaces — User-Facing Results"
          description="Outputs from audit modules are aggregated and exposed through multiple frontend surfaces."
          points={[
            "Dashboard: high-level snapshot of brand health",
            "Audit View: detailed module-level scores, issues, and recommendations",
            "Architecture View: system-level transparency for users and internal teams",
          ]}
        />
      </div>
    </div>
  );
}

function Section({
  index,
  title,
  description,
  points,
}: {
  index: string;
  title: string;
  description: string;
  points: string[];
}) {
  return (
    <div
      className="
        relative
        rounded-2xl border border-white/10
        bg-gradient-to-br from-white/[0.08] to-white/[0.02]
        backdrop-blur-xl
        p-6
        shadow-lg
      "
    >
      {/* Step index */}
      <div className="mb-3 text-xs font-medium tracking-widest text-[#7c4dff]/80">
        {index}
      </div>

      <h2 className="text-sm font-medium tracking-wide text-white">
        {title}
      </h2>

      <p className="mt-2 text-sm leading-relaxed text-white/70">
        {description}
      </p>

      <ul className="mt-4 space-y-1 text-sm text-white/60">
        {points.map((point, index) => (
          <li key={index}>• {point}</li>
        ))}
      </ul>
    </div>
  );
}

function Arrow() {
  return (
    <div className="flex justify-center">
      <div
        className="
          flex items-center justify-center
          rounded-full border border-white/10
          bg-white/5 backdrop-blur-md
          w-8 h-8
          text-xs text-white/50
        "
      >
        ↓
      </div>
    </div>
  );
}
