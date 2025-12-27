import Link from "next/link";

type PublicLayoutProps = {
  children: React.ReactNode;
};

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#0f0f1a] text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-white/5 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Left: Brand */}
          <Link
            href="/"
            className="text-sm font-semibold tracking-wide"
          >
            Kasparro
          </Link>

          {/* Right: Navigation */}
          <nav className="flex items-center gap-6 text-sm">
            <Link
              href="/platform"
              className="text-white/70 hover:text-white transition"
            >
              Platform
            </Link>

            <Link
              href="/about"
              className="text-white/70 hover:text-white transition"
            >
              About
            </Link>

            <button
              type="button"
              className="
                rounded-xl border border-white/20
                px-4 py-1.5 text-sm
                text-white/80
                transition
                hover:bg-white/10 hover:text-white
              "
            >
              Login
            </button>
          </nav>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-6 py-12">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-6 text-center text-sm text-white/40">
          © {new Date().getFullYear()} Kasparro. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
