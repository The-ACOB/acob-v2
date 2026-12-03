export type OlympiadRecord = {
  id: string;
  title: string;
  slug?: string;
  description: string | null;
  shortDescription?: string | null;
  subject: string | null;
  durationMinutes: number;
  startAt: Date | null;
  endAt: Date | null;
  resultsPublishedAt?: Date | null;
  registrationStartAt?: Date | null;
  registrationEndAt?: Date | null;
  registrationEnabled?: boolean;
  registrationType?: string;
  registrationFee?: number | string | { toString(): string } | null;
  eligibilityMode?: string;
  eligibilityAcademicLevel?: string | null;
  eligibilityGradeLevel?: string | null;
  eligibilityInstitution?: string | null;
  posterUrl: string | null;
  status: string;
};

export const FALLBACK_UPCOMING: OlympiadRecord[] = [
  {
    id: "national-cognitio-2026",
    title: "National Cognitio Reasoning Olympiad 2026",
    shortDescription:
      "Flagship national round testing logical problem solving across Mathematics, Physics, and Chemistry.",
    description:
      "The flagship nationwide competition evaluating problem solving across Mathematics, Physics, and Chemistry. Designed for students across Bangladesh who enjoy thinking from first principles.",
    subject: "Multi-Disciplinary",
    durationMinutes: 90,
    registrationStartAt: new Date("2026-11-15T10:00:00+06:00"),
    registrationEndAt: new Date("2026-12-04T23:59:00+06:00"),
    startAt: new Date("2026-12-05T10:00:00+06:00"),
    endAt: new Date("2026-12-05T11:30:00+06:00"),
    registrationEnabled: true,
    registrationType: "free",
    eligibilityMode: "open",
    posterUrl: null,
    status: "published",
  },
  {
    id: "algorithmic-derivation-2026",
    title: "Bangladesh ICT & Algorithmic Cup",
    shortDescription:
      "A national computing competition focused on algorithmic thinking and structured problem solving.",
    description:
      "A national computing competition testing algorithmic thinking, digital logic, and structured problem solving for school and college students across Bangladesh.",
    subject: "ICT",
    durationMinutes: 75,
    registrationStartAt: new Date("2026-11-20T10:00:00+06:00"),
    registrationEndAt: new Date("2026-12-19T23:59:00+06:00"),
    startAt: new Date("2026-12-20T15:00:00+06:00"),
    endAt: new Date("2026-12-20T16:15:00+06:00"),
    registrationEnabled: true,
    registrationType: "free",
    eligibilityMode: "open",
    posterUrl: null,
    status: "published",
  },
];

export const FALLBACK_PAST: OlympiadRecord[] = [
  {
    id: "b17ea84f-2690-445c-8fd3-19fc97ebb55c",
    title: "Math মেধা - 2026 | Senior",
    shortDescription:
      "Free 40-minute MCQ Mathematics Olympiad for Class 9–10 students (30 questions, no negative marking).",
    description:
      "A mathematics-based MCQ Olympiad for students of Class 9–10, designed to assess mathematical knowledge, logical reasoning, analytical thinking, and problem-solving skills. The Senior segment consists of 30 MCQ questions, with 1 mark per question, for a total of 30 marks. There is no negative marking. Registration is completely free. All participants receive a participation certificate and appreciation letter, while top performers receive prizes, certificates, and recognition opportunities.",
    subject: "Mathematics",
    durationMinutes: 40,
    registrationStartAt: new Date("2026-09-25T17:44:00+06:00"),
    registrationEndAt: new Date("2026-09-27T04:00:00+06:00"),
    startAt: new Date("2026-09-27T04:00:00+06:00"),
    endAt: new Date("2026-09-27T16:00:00+06:00"),
    registrationEnabled: false,
    registrationType: "free",
    eligibilityMode: "restricted",
    eligibilityAcademicLevel: "Secondary",
    eligibilityGradeLevel: "9,10",
    eligibilityInstitution: null,
    posterUrl: "/images/olympiads/math-medha-senior-2026.jpg",
    status: "published",
  },
  {
    id: "a5ec79ec-fc10-469f-8929-62507f473ebc",
    title: "Math মেধা - 2026 | Junior",
    shortDescription:
      "Free 40-minute MCQ Mathematics Olympiad for Class 6–8 students (30 questions, no negative marking).",
    description:
      "A mathematics-based MCQ Olympiad designed for students of Class 6–8, focusing on mathematical knowledge, logical reasoning, and problem-solving skills. The Junior segment consists of 30 MCQ questions, worth 1 mark each, with no negative marking. Registration is completely free, and every participant receives a participation certificate and appreciation letter.",
    subject: "Mathematics",
    durationMinutes: 40,
    registrationStartAt: new Date("2026-09-25T05:11:00+06:00"),
    registrationEndAt: new Date("2026-09-26T16:00:00+06:00"),
    startAt: new Date("2026-09-26T16:00:00+06:00"),
    endAt: new Date("2026-09-27T04:00:00+06:00"),
    registrationEnabled: false,
    registrationType: "free",
    eligibilityMode: "restricted",
    eligibilityAcademicLevel: "Junior Secondary",
    eligibilityGradeLevel: "6,7,8",
    eligibilityInstitution: null,
    posterUrl: "/images/olympiads/math-medha-junior-2026.jpg",
    status: "published",
  },
];

export const FALLBACK_OLYMPIADS: OlympiadRecord[] = [
  ...FALLBACK_UPCOMING,
  ...FALLBACK_PAST,
];

export function resolveOlympiadPosterUrl(
  title: string,
  posterUrl: string | null | undefined,
): string | null {
  if (posterUrl) return posterUrl;
  const lower = title.toLowerCase();
  if (lower.includes("math") && lower.includes("senior")) {
    return "/images/olympiads/math-medha-senior-2026.jpg";
  }
  if (lower.includes("math") && lower.includes("junior")) {
    return "/images/olympiads/math-medha-junior-2026.jpg";
  }
  return null;
}

export function isPastOlympiad(
  item: Pick<OlympiadRecord, "endAt" | "resultsPublishedAt">,
  now = new Date(),
): boolean {
  return Boolean(
    (item.endAt && new Date(item.endAt) <= now) || item.resultsPublishedAt,
  );
}

export function partitionOlympiads<
  T extends Pick<OlympiadRecord, "endAt" | "resultsPublishedAt">,
>(rows: T[], now = new Date()): { upcoming: T[]; past: T[] } {
  const upcoming: T[] = [];
  const past: T[] = [];

  for (const item of rows) {
    if (isPastOlympiad(item, now)) {
      past.push(item);
    } else {
      upcoming.push(item);
    }
  }

  past.sort((a, b) => {
    const aTime = a.endAt ? new Date(a.endAt).getTime() : 0;
    const bTime = b.endAt ? new Date(b.endAt).getTime() : 0;
    return bTime - aTime;
  });

  return { upcoming, past };
}
