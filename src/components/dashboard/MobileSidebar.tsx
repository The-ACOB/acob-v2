"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { resolveNavSections } from "@/lib/dashboard/nav-config";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

export function MobileSidebar({
  roleKeys,
  permissions,
  roleLabel,
}: {
  roleKeys: string[];
  permissions: string[];
  roleLabel: string;
}) {
  const sections = resolveNavSections(roleKeys, permissions);
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const drawer = (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Dashboard navigation"
        >
          {/* Opaque-tinted backdrop scrim covering the page behind */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Solid deep forest-green drawer matching desktop Sidebar */}
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="dashboard-mobile-drawer fixed inset-y-0 left-0 flex w-[84vw] max-w-[320px] flex-col border-r border-[#35584d] bg-[#163c34] text-[#f2f0e9] shadow-2xl"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#35584d] px-6">
              <Logo href="/" className="h-6" src="/assets/logo.png" />

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation"
                className="flex h-9 w-9 items-center justify-center rounded-md text-[#e7ede7] hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-6">
              {sections.map((section, index) => (
                <div key={`${section.label}-${index}`} className="mb-6">
                  <p className="mb-2 px-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#a9bdb0]">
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
                            onClick={() => setOpen(false)}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm transition-colors",
                              active
                                ? "border border-white/15 bg-white/10 font-medium text-white"
                                : "border-0 text-[#e7ede7] hover:bg-white/[0.06] hover:text-white",
                            )}
                          >
                            <Icon
                              className={cn(
                                "h-4 w-4 shrink-0",
                                active ? "text-[#e47a5f]" : "text-[#a9bdb0]",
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

            <div className="shrink-0 border-t border-[#35584d] px-6 py-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#a9bdb0]">
                {roleLabel}
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open navigation"
        aria-expanded={open}
        className="flex h-9 w-9 items-center justify-center rounded-md text-primary hover:bg-elevated-2 transition-colors"
      >
        <Menu className="h-5 w-5" strokeWidth={1.75} />
      </button>

      {mounted ? createPortal(drawer, document.body) : null}
    </div>
  );
}
