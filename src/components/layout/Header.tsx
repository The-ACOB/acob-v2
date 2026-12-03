"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ChevronDown, CalendarDays, Trophy } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { TextLink } from "@/components/ui/TextLink";
import { logoutAction } from "@/lib/auth/actions";
import { AccountMenu } from "./AccountMenu";
import { NAV_LINKS } from "./nav-links";
import { cn } from "@/lib/utils";

type HeaderUser = {
  email: string;
  fullName: string | null;
  avatarUrl?: string | null;
} | null;

export function Header({ user = null }: { user?: HeaderUser }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [olympiadsOpen, setOlympiadsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled || open
          ? "border-b border-border bg-background/95 backdrop-blur-md shadow-xs"
          : "border-b border-border/70 bg-background/85 backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.02)]",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between gap-6 px-6 sm:px-8 lg:px-10">
        <Logo priority className="h-11 shrink-0 sm:h-12" />

        {/* Primary Desktop Navigation Links with Fluid Hover Feel */}
        <nav
          aria-label="Primary"
          onMouseLeave={() => {
            setHoveredHref(null);
            setOlympiadsOpen(false);
          }}
          className="hidden items-center gap-1 xl:gap-1.5 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/olympiads"
                ? pathname.startsWith("/olympiads")
                : pathname === link.href;
            const isHovered = hoveredHref === link.href;
            const hasDropdown = link.href === "/olympiads";

            if (hasDropdown) {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => {
                    setHoveredHref(link.href);
                    setOlympiadsOpen(true);
                  }}
                  onMouseLeave={() => setOlympiadsOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "relative inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[13px] font-medium tracking-tight transition-colors duration-150 select-none",
                      isActive
                        ? "text-accent font-semibold"
                        : isHovered
                        ? "text-primary"
                        : "text-secondary hover:text-primary"
                    )}
                  >
                    {isHovered && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        transition={{ type: "spring", stiffness: 450, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-slate-900/[0.05] border border-slate-900/[0.04] shadow-2xs"
                      />
                    )}
                    {isActive && !isHovered && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-accent-soft border border-accent/15 shadow-2xs"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                    <ChevronDown
                      className={cn(
                        "relative z-10 h-3.5 w-3.5 transition-transform duration-200",
                        olympiadsOpen && "rotate-180"
                      )}
                    />
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-accent"
                      />
                    )}
                  </Link>

                  <AnimatePresence>
                    {olympiadsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 top-full pt-2 w-64 z-50"
                      >
                        <div className="rounded-2xl border border-slate-200/90 bg-white p-2 shadow-[0_16px_40px_-8px_rgba(15,23,42,0.14)] ring-1 ring-black/[0.03]">
                          <Link
                            href="/olympiads?tab=ongoing"
                            onClick={() => setOlympiadsOpen(false)}
                            className="flex items-start gap-3 rounded-xl px-3.5 py-2.5 hover:bg-accent-soft transition-colors group"
                          >
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent border border-accent/20 group-hover:bg-accent group-hover:text-white transition-colors">
                              <CalendarDays className="h-4 w-4" />
                            </span>
                            <div>
                              <span className="block text-sm font-semibold text-slate-900 group-hover:text-accent">
                                Ongoing Olympiads
                              </span>
                              <span className="block text-xs text-slate-500 mt-0.5">
                                Active &amp; upcoming rounds
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/olympiads?tab=previous"
                            onClick={() => setOlympiadsOpen(false)}
                            className="flex items-start gap-3 rounded-xl px-3.5 py-2.5 hover:bg-amber-50/60 transition-colors group mt-1"
                          >
                            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600 border border-amber-200/70 group-hover:bg-amber-100 transition-colors">
                              <Trophy className="h-4 w-4" />
                            </span>
                            <div>
                              <span className="block text-sm font-semibold text-slate-900 group-hover:text-accent">
                                Previous Olympiads
                              </span>
                              <span className="block text-xs text-slate-500 mt-0.5">
                                Past seasons &amp; archive
                              </span>
                            </div>
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                onMouseEnter={() => {
                  setHoveredHref(link.href);
                  setOlympiadsOpen(false);
                }}
                className={cn(
                  "relative px-3.5 py-1.5 rounded-full text-[13px] font-medium tracking-tight transition-colors duration-150 select-none",
                  isActive
                    ? "text-accent font-semibold"
                    : isHovered
                    ? "text-primary"
                    : "text-secondary hover:text-primary"
                )}
              >
                {/* Fluid gliding hover pill indicator */}
                {isHovered && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-slate-900/[0.05] border border-slate-900/[0.04] shadow-2xs"
                  />
                )}

                {/* Active page background if not hovered */}
                {isActive && !isHovered && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-accent-soft border border-accent/15 shadow-2xs"
                  />
                )}

                <span className="relative z-10">{link.label}</span>

                {/* Active bottom pip indicator */}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-accent"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls with Tactile Hover and Press Feel */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          {user ? (
            <AccountMenu user={user} />
          ) : (
            <div className="flex items-center gap-2.5">
              <motion.div
                whileHover={{ y: -1.5, scale: 1.02 }}
                whileTap={{ y: 0.5, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 450, damping: 22 }}
              >
                <Link
                  href="/login"
                  className="relative inline-flex items-center justify-center rounded-full border border-slate-300/90 bg-gradient-to-b from-white via-white to-slate-50/90 px-4.5 py-1.5 text-xs font-semibold tracking-tight text-primary shadow-[0_2px_5px_rgba(15,23,42,0.06),0_1px_2px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,1)] hover:border-slate-400 hover:text-accent hover:shadow-[0_4px_12px_rgba(15,23,42,0.09),0_2px_4px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,1)] transition-all duration-200 ease-out"
                >
                  Sign in
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ y: -1.5, scale: 1.03 }}
                whileTap={{ y: 0.5, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 450, damping: 22 }}
              >
                <Link
                  href="/register"
                  className="group relative inline-flex items-center justify-center rounded-full bg-gradient-to-b from-accent to-accent-strong border border-accent-strong/80 px-5 py-1.5 text-xs font-semibold tracking-tight text-white shadow-[0_3px_10px_rgba(22,60,52,0.3),0_1px_2px_rgba(22,60,52,0.18),inset_0_1px_0_rgba(255,255,255,0.28)] hover:shadow-[0_6px_18px_rgba(22,60,52,0.4),0_2px_4px_rgba(22,60,52,0.22),inset_0_1px_0_rgba(255,255,255,0.38)] hover:from-[#235e50] hover:to-[#12312a] transition-all duration-200 ease-out overflow-hidden"
                >
                  <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-600 ease-out" />
                  <span>Sign up</span>
                </Link>
              </motion.div>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
          className="relative flex h-9 w-9 flex-col items-center justify-center gap-[5px] lg:hidden"
        >
          <span
            className={cn(
              "h-px w-5 bg-primary transition-transform duration-300",
              open && "translate-y-[3px] rotate-45",
            )}
          />
          <span
            className={cn(
              "h-px w-5 bg-primary transition-transform duration-300",
              open && "-translate-y-[3px] -rotate-45",
            )}
          />
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <nav
              aria-label="Mobile"
              className="flex flex-col gap-1 px-6 py-6 sm:px-8"
            >
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03, duration: 0.25 }}
                >
                  <TextLink
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-2.5 font-display text-xl tracking-tight after:hidden text-primary hover:text-accent"
                  >
                    {link.label}
                  </TextLink>
                  {link.href === "/olympiads" && (
                    <div className="ml-3 mb-1.5 flex flex-col gap-1 border-l border-border pl-3">
                      <Link
                        href="/olympiads?tab=ongoing"
                        onClick={() => setOpen(false)}
                        className="py-1 text-sm text-secondary hover:text-accent transition-colors"
                      >
                        Ongoing Olympiads
                      </Link>
                      <Link
                        href="/olympiads?tab=previous"
                        onClick={() => setOpen(false)}
                        className="py-1 text-sm text-secondary hover:text-accent transition-colors"
                      >
                        Previous Olympiads
                      </Link>
                    </div>
                  )}
                </motion.div>
              ))}

              <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4">
                <TextLink
                  href="/verify"
                  onClick={() => setOpen(false)}
                  className="text-xs font-medium text-secondary hover:text-primary after:hidden"
                >
                  Verify a certificate
                </TextLink>

                {user ? (
                  <>
                    <TextLink
                      href="/dashboard"
                      onClick={() => setOpen(false)}
                      className="text-xs font-semibold text-accent after:hidden"
                    >
                      Dashboard
                    </TextLink>

                    <form action={logoutAction}>
                      <button
                        type="submit"
                        className="text-left text-xs font-medium text-secondary hover:text-primary transition-colors"
                      >
                        Sign out
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="flex items-center gap-3 pt-2">
                    <Link
                      href="/login"
                      onClick={() => setOpen(false)}
                      className="relative inline-flex items-center justify-center rounded-full border border-slate-300/90 bg-gradient-to-b from-white to-slate-50 px-4 py-2 text-xs font-semibold tracking-tight text-primary shadow-[0_2px_4px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,1)] hover:text-accent active:translate-y-0.5 transition-all duration-150"
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setOpen(false)}
                      className="relative inline-flex items-center justify-center rounded-full bg-gradient-to-b from-accent to-accent-strong border border-accent-strong/80 px-5 py-2 text-xs font-semibold tracking-tight text-white shadow-[0_3px_10px_rgba(22,60,52,0.3),inset_0_1px_0_rgba(255,255,255,0.25)] hover:from-[#235e50] active:translate-y-0.5 transition-all duration-150"
                    >
                      <span>Sign up</span>
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
