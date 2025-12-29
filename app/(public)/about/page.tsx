export default function AboutPage() {
  return (
    <div className="max-w-3xl space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-semibold tracking-wide text-white">
          About Kasparro
        </h1>
        <p className="mt-1 text-sm text-white/60">
          Our mission, philosophy, and long-term vision for AI-first discovery
        </p>
      </div>

      {/* Mission */}
      <section
        className="
          rounded-2xl border border-white/10
          bg-white/5 backdrop-blur-xl
          p-6 md:p-8
          shadow-lg
        "
      >
        <h2 className="text-lg font-semibold tracking-wide text-white">
          Our Mission
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-white/70">
          Kasparro exists to help brands understand how they are represented
          inside AI-generated answers. As search shifts from links to language,
          brands need new systems to measure visibility, trust, and accuracy in
          AI-driven discovery.
        </p>
      </section>

      {/* Product Philosophy */}
      <section
        className="
          rounded-2xl border border-white/10
          bg-white/5 backdrop-blur-xl
          p-6 md:p-8
          shadow-lg
        "
      >
        <h2 className="text-lg font-semibold tracking-wide text-white">
          Product Philosophy
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-white/70">
          We believe AI-first search requires AI-native tools. Kasparro is built
          around clear system boundaries, modular analysis, and transparent
          outputs. Every audit module is designed to answer a single, well-defined
          question about how AI systems interpret a brand.
        </p>

        <p className="mt-3 text-sm leading-relaxed text-white/70">
          We prioritize clarity over complexity and actionable insights over
          vanity metrics. The platform is designed to explain its reasoning, not
          obscure it.
        </p>
      </section>

      {/* Vision */}
      <section
        className="
          rounded-2xl border border-white/10
          bg-white/5 backdrop-blur-xl
          p-6 md:p-8
          shadow-lg
        "
      >
        <h2 className="text-lg font-semibold tracking-wide text-white">
          Vision for AI-First Search
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-white/70">
          AI-generated answers are becoming the primary interface between users
          and information. In this future, brands will compete not just on
          rankings, but on understanding, credibility, and contextual relevance.
        </p>

        <p className="mt-3 text-sm leading-relaxed text-white/70">
          Kasparro’s vision is to become the system of record for AI search
          performance — enabling brands to audit, monitor, and improve how they
          are understood by AI systems over time.
        </p>
      </section>
    </div>
  );
}
