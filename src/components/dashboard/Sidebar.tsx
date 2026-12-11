"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { resolveNavSections } from "@/lib/dashboard/nav-config";
import { cn } from "@/lib/utils";

export function Sidebar({
  roleKeys,
  permissions,
  roleLabel,
}: {
  roleKeys: string[];
  permissions: string[];
  roleLabel: string;
}) {
  const sections = useMemo(
    () => resolveNavSections(roleKeys, permissions),
    [roleKeys, permissions],
  );
  const pathname = usePathname();
  const router = useRouter();

  // Warm dashboard routes during browser idle time so sidebar clicks react immediately.
  useEffect(() => {
    const toPrefetch = sections
      .flatMap((section) => section.items.map((item) => item.href))
      .filter((href) => href !== pathname);
    if (toPrefetch.length === 0) return;

    let cancelled = false;
    const runPrefetch = () => {
      if (cancelled) return;
      for (const href of toPrefetch) {
        router.prefetch(href);
      }
    };

    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(runPrefetch, { timeout: 1500 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
      };
    }

    const timer = setTimeout(runPrefetch, 250);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [sections, pathname, router]);

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-background lg:flex">
      <div className="flex h-16 items-center border-b border-border px-6">
        <Logo href="/" className="h-6" src="/assets/logo.png" />
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-6">
        {sections.map((section, index) => (
          <div key={`${section.label}-${index}`} className="mb-6">
            <p className="mb-2 px-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              {section.label}
            </p>

            <ul className="flex flex-col gap-0.5">
              {section.items.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/dashboard" &&
                    pathname.startsWith(item.href + "/"));

                const Icon = item.icon;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      prefetch
                      className={cn(
                        "flex items-center gap-3 rounded-md px-2.5 py-2 text-[13px] transition-colors",
                        active
                          ? "border border-border/70 bg-elevated font-medium text-primary shadow-xs"
                          : "text-secondary hover:bg-elevated/60 hover:text-primary",
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-[15px] w-[15px] shrink-0",
                          active ? "text-accent" : "text-muted",
                        )}
                        strokeWidth={1.75}
                      />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-border px-6 py-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          {roleLabel}
        </p>
      </div>
    </aside>
  );
}
