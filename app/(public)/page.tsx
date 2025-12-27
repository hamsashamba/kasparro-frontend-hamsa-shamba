import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-8">
      {/* Hero */}
      <section
        className="
          mb-20 rounded-3xl border border-white/10
          bg-gradient-to-br from-white/[0.08] to-white/[0.02]
          backdrop-blur-xl
          px-6 py-12
          text-center
          shadow-xl
        "
      >
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Kasparro helps brands win in AI-powered search
        </h1>

        <p className="mt-4 max-w-2xl mx-auto text-sm leading-relaxed text-white/70">
          Kasparro is an AI-native SEO platform that audits how brands appear,
          perform, and are represented inside AI-generated answers.
        </p>

        <div className="mt-8">
          <Link
            href="/"
            className="
              inline-flex items-center justify-center
              rounded-xl bg-[#7c4dff]
              px-6 py-3
              text-sm font-medium text-white
              shadow-lg
              transition-all duration-300
              hover:-translate-y-0.5 hover:shadow-2xl
            "
          >
            Run AI-SEO Audit
          </Link>
        </div>
      </section>

      {/* Why AI-SEO */}
      <section
        className="
          max-w-4xl mx-auto
          rounded-2xl border border-white/10
          bg-white/5 backdrop-blur-xl
          p-6 md:p-8
          shadow-lg
        "
      >
        <h2 className="text-xl font-semibold tracking-wide text-white">
          Why AI-SEO is different from traditional SEO
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-white/70">
          Traditional SEO optimizes for links and rankings. AI-SEO optimizes for
          how AI systems understand, trust, and reference your brand when
          generating answers.
        </p>

        <ul className="mt-4 list-disc pl-5 space-y-2 text-sm text-white/60">
          <li>AI answers replace blue links</li>
          <li>Visibility depends on context, trust, and authority</li>
          <li>Brands must be understood, not just indexed</li>
        </ul>
      </section>

      {/* Core Modules */}
      <section
        className="
          max-w-5xl mx-auto
          rounded-2xl border border-white/10
          bg-white/5 backdrop-blur-xl
          p-6 md:p-8
          shadow-lg
        "
      >
        <h2 className="text-xl font-semibold tracking-wide text-white">
          Core AI Audit Modules
        </h2>

        <p className="mt-2 text-sm text-white/70">
          Kasparro evaluates brands across seven independent AI audit modules.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            "AI Visibility",
            "EEAT (Experience, Expertise, Authority, Trust)",
            "Brand Consistency",
            "Non-Branded Discovery",
            "Content Authority",
            "Reputation & Sentiment",
            "AI Risk & Hallucination",
          ].map((module) => (
            <div
              key={module}
              className="
                rounded-xl border border-white/10
                bg-white/5 backdrop-blur-md
                p-4
                text-sm text-white/70
              "
            >
              {module}
            </div>
          ))}
        </div>
      </section>

      {/* How Kasparro Works */}
      <section
        className="
          max-w-4xl mx-auto
          rounded-2xl border border-white/10
          bg-white/5 backdrop-blur-xl
          p-6 md:p-8
          shadow-lg
        "
      >
        <h2 className="text-xl font-semibold tracking-wide text-white">
          How Kasparro works
        </h2>

        <div className="mt-6 space-y-4 text-sm text-white/60">
          <div>1. Brand signals are collected from public sources</div>
          <div>2. Signals are normalized into a structured Context Pack</div>
          <div>3. Seven audit modules analyze the brand in parallel</div>
          <div>4. Insights are surfaced through dashboards and audit views</div>
        </div>
      </section>


    </div>
  );
}
