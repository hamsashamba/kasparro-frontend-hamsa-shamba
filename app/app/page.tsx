import Link from "next/link";

export default function AppHomePage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-xl font-semibold tracking-wide text-white">
          Kasparro App
        </h1>

        <p className="mt-1 text-sm text-white/60">
          Select a section to explore your brand’s AI audit.
        </p>
      </div>

      {/* Navigation Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Link
          href="/app/dashboard"
          className="
            group rounded-2xl border border-white/10
            bg-white/5 backdrop-blur-xl
            p-5 shadow-lg
            transition-all duration-300
            hover:-translate-y-1 hover:shadow-2xl
          "
        >
          <h2 className="font-medium text-white group-hover:text-[#cbb7ff]">
            Dashboard
          </h2>
          <p className="mt-1 text-sm text-white/60">
            High-level brand snapshot
          </p>
        </Link>

        <Link
          href="/app/audit"
          className="
            group rounded-2xl border border-white/10
            bg-white/5 backdrop-blur-xl
            p-5 shadow-lg
            transition-all duration-300
            hover:-translate-y-1 hover:shadow-2xl
          "
        >
          <h2 className="font-medium text-white group-hover:text-[#cbb7ff]">
            Audit
          </h2>
          <p className="mt-1 text-sm text-white/60">
            Detailed AI audit modules
          </p>
        </Link>

        <Link
          href="/app/architecture"
          className="
            group rounded-2xl border border-white/10
            bg-white/5 backdrop-blur-xl
            p-5 shadow-lg
            transition-all duration-300
            hover:-translate-y-1 hover:shadow-2xl
          "
        >
          <h2 className="font-medium text-white group-hover:text-[#cbb7ff]">
            Architecture
          </h2>
          <p className="mt-1 text-sm text-white/60">
            How the system works
          </p>
        </Link>
      </div>
    </div>
  );
}
