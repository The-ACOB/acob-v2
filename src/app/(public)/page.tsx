import type { Metadata } from "next";
import { OrganizationJsonLd } from "@/components/sections/OrganizationJsonLd";
import { HeroSection } from "@/components/home/HeroSection";
import { WhyBuiltSection } from "@/components/home/WhyBuiltSection";
import { WhatWeCoverCarousel } from "@/components/home/WhatWeCoverCarousel";
import { WhyChoseMarquee } from "@/components/home/WhyChoseMarquee";
import { EventsSplitSection } from "@/components/home/EventsSplitSection";
import { PodcastStackedCarousel } from "@/components/home/PodcastStackedCarousel";
import { FaqAiSection } from "@/components/home/FaqAiSection";
import { HomeCtaSection } from "@/components/home/HomeCtaSection";
import { db } from "@/lib/db/client";
import { partitionOlympiads, type OlympiadRecord } from "@/lib/olympiads/fallback";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "Applied Cognitio Olympiad Bangladesh | World's Greatest Olympiad",
  description:
    "Curiosity over memorisation. ACOB creates national academic Olympiads and learning experiences that reward reasoning, deduction, and understanding.",
};

export default async function HomePage() {
  let pastOlympiads: OlympiadRecord[] = [];

  let publishedPodcasts: Array<{
    id: string;
    title: string;
    description: string | null;
    externalUrl: string | null;
    coverImageUrl: string | null;
    publishedAt: Date | null;
  }> = [];

  try {
    const [allPublishedOlympiads, podcastResults] = await Promise.all([
      db.olympiad.findMany({
        where: { status: "published" },
        orderBy: [{ startAt: "asc" }, { createdAt: "desc" }],
        select: {
          id: true,
          title: true,
          slug: true,
          description: true,
          subject: true,
          durationMinutes: true,
          startAt: true,
          endAt: true,
          resultsPublishedAt: true,
          registrationStartAt: true,
          registrationEndAt: true,
          registrationEnabled: true,
          registrationType: true,
          registrationFee: true,
          eligibilityAcademicLevel: true,
          eligibilityGradeLevel: true,
          posterUrl: true,
          status: true,
        },
      }),
      db.content.findMany({
        where: { kind: "podcast", status: "published" },
        orderBy: { publishedAt: "desc" },
        take: 6,
        select: {
          id: true,
          title: true,
          description: true,
          externalUrl: true,
          coverImageUrl: true,
          publishedAt: true,
        },
      }),
    ]);

    const partitioned = partitionOlympiads(allPublishedOlympiads);
    pastOlympiads = partitioned.past;
    publishedPodcasts = podcastResults;
  } catch {
    // Offline/unconfigured DB falls back seamlessly to static showcase data
  }

  return (
    <>
      <OrganizationJsonLd />

      {/* 1. Hero: Applied Cognitio Olympiad Bangladesh + Notice Bar */}
      <HeroSection />

      {/* 2. Why ACOB Was Built */}
      <WhyBuiltSection />

      {/* 3. What We Cover */}
      <WhatWeCoverCarousel />

      {/* 4. Why Choose ACOB */}
      <WhyChoseMarquee />

      {/* 5. Olympiad Events (Past Olympiads only) */}
      <EventsSplitSection pastOlympiads={pastOlympiads} />

      {/* 6. Recent Podcast */}
      <PodcastStackedCarousel episodes={publishedPodcasts} />

      {/* 7. FAQ */}
      <FaqAiSection />

      {/* 8. CTA */}
      <HomeCtaSection />
    </>
  );
}
