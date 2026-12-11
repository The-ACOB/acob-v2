"use client";

import { usePathname } from "next/navigation";

export function AmbientBackground() {
  const pathname = usePathname();
  if (pathname?.startsWith("/dashboard")) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-30 overflow-hidden select-none transform-gpu bg-[#f3f4f1]"
    >
      {/* 1. Warm slate-sky ambient wash in upper right */}
      <div
        className="absolute -top-48 -right-40 w-[860px] h-[860px] sm:w-[1100px] sm:h-[1100px] rounded-full will-change-transform animate-ambient-drift"
        style={{
          background:
            "radial-gradient(closest-side, rgba(15, 23, 42, 0.065), rgba(100, 116, 139, 0.025) 58%, transparent 100%)",
        }}
      />

      {/* 2. Soft warm sand/amber atmospheric wash on left */}
      <div
        className="absolute top-[32%] -left-48 w-[760px] h-[760px] sm:w-[980px] sm:h-[980px] rounded-full will-change-transform animate-ambient-drift-reverse"
        style={{
          background:
            "radial-gradient(closest-side, rgba(217, 119, 6, 0.065), rgba(180, 83, 9, 0.02) 55%, transparent 100%)",
        }}
      />

      {/* 3. Subtle cool stone wash near lower right */}
      <div
        className="absolute top-[68%] -right-24 w-[740px] h-[740px] rounded-full will-change-transform animate-ambient-pulse"
        style={{
          background:
            "radial-gradient(closest-side, rgba(51, 65, 85, 0.06), rgba(15, 23, 42, 0.02) 55%, transparent 100%)",
        }}
      />

      {/* 4. Crisp architectural dot & graph-line matrix */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern
            id="ambient-dot-grid"
            width={24}
            height={24}
            patternUnits="userSpaceOnUse"
          >
            <circle cx={12} cy={12} r={1.15} fill="rgba(15, 23, 42, 0.14)" />
          </pattern>
          <pattern
            id="ambient-major-grid"
            width={144}
            height={144}
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 144 0 L 0 0 0 144"
              fill="none"
              stroke="rgba(15, 23, 42, 0.055)"
              strokeWidth={1}
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ambient-dot-grid)" />
        <rect width="100%" height="100%" fill="url(#ambient-major-grid)" />
      </svg>

      {/* 5. Subtle geometric drafting lines & arcs */}
      <svg
        className="absolute inset-0 h-full w-full opacity-70"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <circle
          cx="1290"
          cy="150"
          r="330"
          stroke="rgba(15, 23, 42, 0.075)"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <circle
          cx="1290"
          cy="150"
          r="210"
          stroke="rgba(15, 23, 42, 0.05)"
          strokeWidth="1"
        />
        <circle
          cx="120"
          cy="760"
          r="290"
          stroke="rgba(15, 23, 42, 0.07)"
          strokeWidth="1"
          strokeDasharray="5 7"
        />
        <line
          x1="0"
          y1="820"
          x2="1440"
          y2="160"
          stroke="rgba(15, 23, 42, 0.035)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
