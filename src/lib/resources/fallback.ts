export type ResourceItem = {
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
  subject?: string;
  gradeLevel?: string;
};

export const FALLBACK_RESOURCES: ResourceItem[] = [
  {
    id: "res-01",
    slug: "math-medha-2026-senior-sample-paper",
    title: "Math মেধা - 2026 | Senior Sample Paper & Deductive Solutions",
    description:
      "Complete 30-question diagnostic sample paper for Class 9–10 with detailed first-principles solution rubrics, conceptual derivations, and reasoning techniques.",
    kind: "study_guide",
    coverImageUrl: "/images/subjects/mathematics.jpg",
    fileUrl: null,
    externalUrl: null,
    publishedAt: new Date("2026-09-15T10:00:00+06:00"),
    isPaid: false,
    price: null,
    subject: "Mathematics",
    gradeLevel: "Class 9–10",
  },
  {
    id: "res-02",
    slug: "acob-national-syllabus-class-3-12",
    title: "Official ACOB National Olympiad Syllabus & Assessment Guide",
    description:
      "Comprehensive scope document covering Primary (Class 3–5), Junior (Class 6–8), and Senior (Class 9–12) question design criteria, format specifications, and topic boundaries.",
    kind: "resource",
    coverImageUrl: "/images/subjects/physics.jpg",
    fileUrl: null,
    externalUrl: null,
    publishedAt: new Date("2026-09-01T12:00:00+06:00"),
    isPaid: false,
    price: null,
    subject: "Multi-Disciplinary",
    gradeLevel: "Class 3–12",
  },
  {
    id: "res-03",
    slug: "math-medha-2026-junior-practice-set",
    title: "Math মেধা - 2026 | Junior Foundation Problem Set",
    description:
      "Curated mathematics problem set for Class 6–8 focusing on number theory, geometric visualization, pattern recognition, and deductive logic without rote formula dependency.",
    kind: "study_guide",
    coverImageUrl: "/images/subjects/mathematics.jpg",
    fileUrl: null,
    externalUrl: null,
    publishedAt: new Date("2026-09-18T14:30:00+06:00"),
    isPaid: false,
    price: null,
    subject: "Mathematics",
    gradeLevel: "Class 6–8",
  },
  {
    id: "res-04",
    slug: "first-principles-reasoning-handbook",
    title: "First-Principles Thinking & Problem-Solving Handbook",
    description:
      "An essential introductory guide to breaking unfamiliar problems down to their fundamental truths, formulating hypotheses, and deriving solutions fearlessly.",
    kind: "study_guide",
    coverImageUrl: "/images/subjects/biology.jpg",
    fileUrl: null,
    externalUrl: null,
    publishedAt: new Date("2026-08-20T09:00:00+06:00"),
    isPaid: false,
    price: null,
    subject: "Cognitive Reasoning",
    gradeLevel: "All Grades",
  },
  {
    id: "res-05",
    slug: "algorithmic-logic-and-derivation-fundamentals",
    title: "Algorithmic Logic & Structured Problem Solving in ICT",
    description:
      "Video walkthrough exploring boolean logic, binary search principles, graph representations, and algorithmic reasoning for school and college students.",
    kind: "video_tutorial",
    coverImageUrl: "/images/subjects/ict.jpg",
    fileUrl: null,
    externalUrl: "https://youtube.com",
    publishedAt: new Date("2026-10-05T16:00:00+06:00"),
    isPaid: false,
    price: null,
    subject: "ICT",
    gradeLevel: "Class 8–12",
  },
  {
    id: "res-06",
    slug: "chemical-reasoning-and-conceptual-deduction-primer",
    title: "Chemical Reasoning & Conceptual Deduction Primer",
    description:
      "Bridging textbook memorization with genuine chemical understanding: thermodynamics, molecular models, reaction kinetics, and first-principles reasoning.",
    kind: "study_guide",
    coverImageUrl: "/images/subjects/chemistry.jpg",
    fileUrl: null,
    externalUrl: null,
    publishedAt: new Date("2026-10-12T11:00:00+06:00"),
    isPaid: false,
    price: null,
    subject: "Chemistry",
    gradeLevel: "Class 9–12",
  },
];
