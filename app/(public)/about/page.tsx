export default function AboutPage() {
  return (
    <div className="max-w-3xl space-y-16">
      {/* Mission */}
      <section>
        <h1 className="text-2xl font-semibold">
          Our Mission
        </h1>
        <p className="mt-4 text-gray-600">
          Kasparro exists to help brands understand how they are represented
          inside AI-generated answers. As search shifts from links to language,
          brands need new systems to measure visibility, trust, and accuracy in
          AI-driven discovery.
        </p>
      </section>

      {/* Product Philosophy */}
      <section>
        <h2 className="text-xl font-semibold">
          Product Philosophy
        </h2>
        <p className="mt-4 text-gray-600">
          We believe AI-first search requires AI-native tools. Kasparro is built
          around clear system boundaries, modular analysis, and transparent
          outputs. Every audit module is designed to answer a single, well-defined
          question about how AI systems interpret a brand.
        </p>
        <p className="mt-3 text-gray-600">
          We prioritize clarity over complexity and actionable insights over
          vanity metrics. The platform is designed to explain its reasoning, not
          obscure it.
        </p>
      </section>

      {/* Vision */}
      <section>
        <h2 className="text-xl font-semibold">
          Vision for AI-First Search
        </h2>
        <p className="mt-4 text-gray-600">
          AI-generated answers are becoming the primary interface between users
          and information. In this future, brands will compete not just on
          rankings, but on understanding, credibility, and contextual relevance.
        </p>
        <p className="mt-3 text-gray-600">
          Kasparro’s vision is to become the system of record for AI search
          performance — enabling brands to audit, monitor, and improve how they
          are understood by AI systems over time.
        </p>
      </section>
    </div>
  );
}
