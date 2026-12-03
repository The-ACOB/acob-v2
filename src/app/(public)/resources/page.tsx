import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Download,
  FileText,
  Play,
  GraduationCap,
} from "lucide-react";

import { db } from "@/lib/db/client";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  alternates: { canonical: "/resources" },
  title: "Resources",
  description:
    "Official syllabi, sample diagnostic papers, and educational resources from Applied Cognitio Olympiad Bangladesh.",
};

const RESOURCE_KINDS = ["resource", "study_guide", "video_tutorial"] as const;

export type ResourceRecord = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  kind: string;
  coverImageUrl: string | null;
  fileUrl: string | null;
  externalUrl: string | null;
  publishedAt: Date | null;
  isPaid: boolean;
  price: number | null;
};

function getKindLabel(kind: string) {
  switch (kind) {
    case "study_guide":
      return "Study Guide";
    case "video_tutorial":
      return "Video Tutorial";
    default:
      return "Official Resource";
  }
}

function getKindBadgeStyle(kind: string) {
  switch (kind) {
    case "study_guide":
      return "bg-emerald-500/10 text-emerald-800 border-emerald-300/50";
    case "video_tutorial":
      return "bg-amber-500/10 text-amber-800 border-amber-300/50";
    default:
      return "bg-slate-100 text-slate-800 border-slate-200";
  }
}

function getKindIcon(kind: string) {
  switch (kind) {
    case "study_guide":
      return BookOpen;
    case "video_tutorial":
      return Play;
    default:
      return FileText;
  }
}

function formatDate(date: Date | null) {
  if (!date) return null;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export default async function ResourcesPage({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string }>;
}) {
  const resolvedParams = searchParams ? await searchParams : {};
  const activeCategory = resolvedParams.category || "all";

  let resources: ResourceRecord[] = [];

  try {
    const dbResources = await db.content.findMany({
      where: {
        kind: {
          in: [...RESOURCE_KINDS],
        },
        status: {
          in: ["published", "draft"],
        },
      },
      orderBy: [
        { publishedAt: "desc" },
        { createdAt: "desc" },
      ],
      select: {
        id: true,
        slug: true,
        title: true,
        description: true,
        kind: true,
        coverImageUrl: true,
        fileUrl: true,
        externalUrl: true,
        publishedAt: true,
        isPaid: true,
        price: true,
      },
    });

    if (dbResources && dbResources.length > 0) {
      resources = dbResources.map((r) => ({
        id: r.id,
        slug: r.slug,
        title: r.title,
        description: r.description,
        kind: r.kind,
        coverImageUrl: r.coverImageUrl,
        fileUrl: r.fileUrl,
        externalUrl: r.externalUrl,
        publishedAt: r.publishedAt,
        isPaid: Boolean(r.isPaid),
        price: r.price !== null ? Number(r.price) : null,
      }));
    }
  } catch {
    resources = [];
  }

  // Filter based on active category
  const filteredResources =
    activeCategory === "all"
      ? resources
      : resources.filter((item) => item.kind === activeCategory);

  const featured = filteredResources[0] ?? null;
  const remainingResources =
    filteredResources.length > 1
      ? filteredResources.slice(1)
      : filteredResources;

  return (
    <main className="min-h-screen bg-background">
      {/* =========================================================
          1. CINEMATIC HERO SECTION (NEW PHOTO + IDENTICAL 3-LAYER GREEN TINT)
      ========================================================= */}
      <section className="relative w-full overflow-hidden bg-slate-950 text-white min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex items-center justify-center">
        {/* Fresh high-resolution library & study desk background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/resources-hero-v2.jpg"
            alt="Academic study materials and educational resources"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-105"
          />
        </div>

        {/* Brand Theme Green Tint & Vignette Overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-1 bg-gradient-to-r from-[#0c241e]/94 via-[#163c34]/85 to-[#0b1d19]/90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-1 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/60"
        />

        <Container className="relative z-10 py-20 sm:py-28 text-center max-w-4xl mx-auto">
          <Reveal>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
              Study material built for understanding, not repetition.
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-slate-200/90 leading-relaxed font-normal">
              Official syllabi, diagnostic sample papers, and first-principles
              reasoning guides designed to help students think through unfamiliar
              concepts fearlessly.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* =========================================================
          2. CATEGORY FILTER TABS STRIP
      ========================================================= */}
      <section className="relative border-b border-border/80 bg-white py-6">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                Library Archive
              </span>
              <span className="text-slate-300">&middot;</span>
              <span className="text-xs text-slate-500 font-medium">
                {resources.length} {resources.length === 1 ? "Publication" : "Publications"}
              </span>
            </div>

            {/* Filter Pills */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 p-1 self-start sm:self-auto overflow-x-auto max-w-full">
              {[
                { key: "all", label: "All Materials", href: "/resources" },
                {
                  key: "study_guide",
                  label: "Study Guides & Papers",
                  href: "/resources?category=study_guide",
                },
                {
                  key: "resource",
                  label: "Official Syllabi",
                  href: "/resources?category=resource",
                },
                {
                  key: "video_tutorial",
                  label: "Video Walkthroughs",
                  href: "/resources?category=video_tutorial",
                },
              ].map((tab) => {
                const isSelected = activeCategory === tab.key;
                return (
                  <Link
                    key={tab.key}
                    href={tab.href}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                      isSelected
                        ? "bg-slate-900 text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================
          3. FEATURED PUBLICATION SPOTLIGHT
      ========================================================= */}
      {featured && activeCategory === "all" && (
        <section className="relative py-16 sm:py-20 bg-slate-50/70 border-b border-border/80">
          <Container>
            <Reveal className="mb-8">
              <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                Featured Publication
              </span>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Latest Learning Material
              </h2>
            </Reveal>

            <article className="group relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_12px_40px_-15px_rgba(22,60,52,0.1)] transition-all duration-300 hover:border-accent hover:shadow-[0_20px_50px_-15px_rgba(22,60,52,0.16)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Visual Cover Preview (5 cols) */}
                <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto min-h-[280px] lg:min-h-[400px] bg-slate-950 overflow-hidden">
                  {featured.coverImageUrl ? (
                    <Image
                      src={featured.coverImageUrl}
                      alt={featured.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#163c34] to-[#0c241e]">
                      <BookOpen className="h-16 w-16 text-emerald-400/50" />
                    </div>
                  )}

                  <div className="absolute top-4 left-4 z-10">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold border backdrop-blur-md ${getKindBadgeStyle(
                        featured.kind,
                      )}`}
                    >
                      {getKindLabel(featured.kind)}
                    </span>
                  </div>
                </div>

                {/* Content Body (7 cols) */}
                <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-mono mb-4">
                      {featured.publishedAt && (
                        <span>Published {formatDate(featured.publishedAt)}</span>
                      )}
                      <span>&middot;</span>
                      <span className="text-emerald-700 font-semibold">
                        {featured.isPaid
                          ? `Paid · ৳${featured.price?.toLocaleString("en-BD")}`
                          : "Free Access"}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 group-hover:text-accent transition-colors leading-snug">
                      {featured.title}
                    </h3>

                    {featured.description && (
                      <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
                        {featured.description}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/resources/${featured.slug}`}
                      className="inline-flex items-center gap-2 rounded-2xl bg-accent px-6 py-3.5 text-sm font-bold text-white hover:bg-accent-strong transition-all shadow-md hover:shadow-lg"
                    >
                      <span>Explore Publication</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>

                    {featured.fileUrl && !featured.isPaid && (
                      <a
                        href={featured.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 hover:border-accent hover:text-accent transition-all shadow-xs"
                      >
                        <Download className="h-4 w-4" />
                        <span>Download PDF</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </Container>
        </section>
      )}

      {/* =========================================================
          4. ALL RESOURCES ARCHIVE GRID
      ========================================================= */}
      <section className="relative py-20 sm:py-28 bg-white">
        <Container>
          <Reveal className="mb-12 sm:mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
              Browse Publications
            </h2>
            <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
              Official learning materials directly published by Applied Cognitio
              Olympiad Bangladesh.
            </p>
          </Reveal>

          {remainingResources.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50/60 p-12 text-center max-w-xl mx-auto">
              <GraduationCap className="mx-auto h-12 w-12 text-slate-400" />
              <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
                No publications found yet
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                New learning resources, sample problem sets, and syllabi will
                appear here directly from ACOB records.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {remainingResources.map((resource, idx) => {
                const Icon = getKindIcon(resource.kind);

                return (
                  <Reveal key={resource.id} delay={idx * 0.06}>
                    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_8px_30px_-10px_rgba(0,0,0,0.06)] transition-all duration-300 hover:border-accent hover:-translate-y-1 hover:shadow-[0_20px_45px_-12px_rgba(22,60,52,0.14)]">
                      <div>
                        {/* Cover Image */}
                        <Link
                          href={`/resources/${resource.slug}`}
                          className="relative aspect-[16/10] w-full block overflow-hidden bg-slate-950"
                        >
                          {resource.coverImageUrl ? (
                            <Image
                              src={resource.coverImageUrl}
                              alt={resource.title}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#163c34] to-[#0c241e]">
                              <Icon className="h-10 w-10 text-emerald-400/50" />
                            </div>
                          )}

                          {/* Kind Badge */}
                          <div className="absolute top-3.5 left-3.5 z-10">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-semibold border backdrop-blur-md ${getKindBadgeStyle(
                                resource.kind,
                              )}`}
                            >
                              <Icon className="h-3.5 w-3.5" />
                              <span>{getKindLabel(resource.kind)}</span>
                            </span>
                          </div>
                        </Link>

                        {/* Content */}
                        <div className="p-7 sm:p-8">
                          <div className="flex items-center justify-between gap-2 mb-3 text-xs font-mono text-slate-500">
                            <span>{formatDate(resource.publishedAt) || "Published"}</span>
                            <span className="font-semibold text-accent">
                              {resource.isPaid
                                ? `৳${resource.price?.toLocaleString("en-BD")}`
                                : "Free"}
                            </span>
                          </div>

                          <Link href={`/resources/${resource.slug}`}>
                            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-accent transition-colors leading-snug">
                              {resource.title}
                            </h3>
                          </Link>

                          {resource.description && (
                            <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-3">
                              {resource.description}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="p-7 sm:p-8 pt-0 border-t border-slate-100 flex items-center justify-between">
                        <Link
                          href={`/resources/${resource.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent hover:text-accent-strong transition-colors"
                        >
                          <span>Explore Material</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>

                        {resource.fileUrl && !resource.isPaid && (
                          <a
                            href={resource.fileUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Download ${resource.title}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:border-accent hover:bg-accent hover:text-white transition-all shadow-2xs"
                          >
                            <Download className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}
