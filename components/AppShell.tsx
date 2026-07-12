"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useApp } from "@/lib/state";
import { challengeStats } from "@/lib/challenge";
import SetupWizard from "./SetupWizard";

/**
 * App chrome: applies theme, gates on the first-launch setup wizard,
 * and renders the header + bottom tab bar around every page.
 */

const TABS = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/grid", label: "Grid", icon: "📋" },
  { href: "/workout", label: "Gym", icon: "💪" },
  { href: "/food", label: "Food", icon: "🍳" },
  { href: "/progress", label: "Progress", icon: "📈" },
];

function ThemeApplier() {
  const { data } = useApp();
  const theme = data.settings.theme;

  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const dark =
        theme === "dark" ||
        (theme === "system" &&
          window.matchMedia("(prefers-color-scheme: dark)").matches);
      root.classList.toggle("dark", dark);
    };
    apply();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme]);

  return null;
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { data, ready } = useApp();
  const pathname = usePathname();

  if (!ready) {
    // Storage hasn't been read yet — avoid flashing default state.
    return <div className="min-h-dvh bg-paper" />;
  }

  if (!data.settings.setupComplete) {
    return (
      <>
        <ThemeApplier />
        <SetupWizard />
      </>
    );
  }

  const stats = challengeStats(data);

  return (
    <>
      <ThemeApplier />
      <div className="min-h-dvh flex flex-col max-w-lg mx-auto">
        <header className="sticky top-0 z-20 bg-paper/90 backdrop-blur border-b border-line px-4 py-3 flex items-center justify-between">
          <Link href="/" className="font-black tracking-tight text-lg">
            HARD<span className="text-accent">30</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold bg-accent text-white rounded-full px-3 py-1">
              {stats.challengeOver
                ? "Done! 🎉"
                : stats.currentDay < 1
                  ? "Starts soon"
                  : `Day ${stats.currentDay} of 30`}
            </span>
            <Link href="/settings" aria-label="Settings" className="text-xl">
              ⚙️
            </Link>
          </div>
        </header>

        <main className="flex-1 px-4 py-4 pb-24">{children}</main>

        <nav className="fixed bottom-0 inset-x-0 z-20 bg-card border-t border-line">
          <div className="max-w-lg mx-auto flex">
            {TABS.map((t) => {
              const active =
                t.href === "/" ? pathname === "/" : pathname.startsWith(t.href);
              return (
                <Link
                  key={t.href}
                  href={t.href}
                  className={`flex-1 flex flex-col items-center gap-0.5 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-[11px] font-semibold
                    ${active ? "text-accent" : "text-muted"}`}
                >
                  <span className="text-xl leading-none">{t.icon}</span>
                  {t.label}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </>
  );
}
