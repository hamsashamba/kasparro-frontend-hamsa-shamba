"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type AppLayoutProps = {
  children: React.ReactNode;
};

const navItems = [
  { label: "Dashboard", href: "/app/dashboard" },
  { label: "Audit", href: "/app/audit" },
  { label: "Architecture", href: "/app/architecture" },
];

export default function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col bg-[#0f0f1a] text-white">
      {/* Top Navigation */}
       <header className="border-b border-white/10 bg-white/5 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center gap-8 px-6 py-4">
          <Link
            href="/app"
            className="text-sm font-semibold tracking-wide"
          >
            Kasparro
          </Link>

          <nav className="ml-auto flex gap-2 text-sm">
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
              Logout
            </button>
          </nav>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1 bg-gradient-to-b from-white/[0.04] to-transparent">
        <div className="mx-auto max-w-6xl px-6 py-8">
          {children}
        </div>
      </main>
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-6 text-center text-sm text-white/40">
          © {new Date().getFullYear()} Kasparro. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
