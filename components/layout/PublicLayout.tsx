"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type PublicLayoutProps = {
  children: React.ReactNode;
};

const navItems = [
  { label: "Platform", href: "/platform" },
  { label: "About", href: "/about" },
];

export default function PublicLayout({ children }: PublicLayoutProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col bg-[#0f0f1a] text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-white/5 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Brand */}
          <Link
            href="/"
            className="text-sm font-semibold tracking-wide"
          >
            Kasparro
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-2 text-sm">
            {navItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    rounded-xl px-3 py-1.5 transition-all
                    ${
                      isActive
                        ? "bg-[#7c4dff]/20 text-[#cbb7ff]"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                    }
                  `}
                >
                  {item.label}
                </Link>
              );
            })}

            <button
              type="button"
              className="
                ml-2 rounded-xl border border-white/20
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
