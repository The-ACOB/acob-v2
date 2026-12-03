export type TeamMember = {
  id: string;
  name: string;
  title: string;
  bio: string | null;
  imageUrl: string | null;
  displayOrder: number;
  linkedinUrl: string | null;
  websiteUrl: string | null;
  active: boolean;
};

export const FALLBACK_CORE_TEAM: TeamMember[] = [
  {
    id: "core-01",
    name: "Muhammad Hasan Zarif",
    title: "Founder & Managing Director",
    bio: "Guiding ACOB's nationwide vision to cultivate deep conceptual curiosity, first-principles deduction, and academic excellence across Bangladesh.",
    imageUrl: null,
    displayOrder: 1,
    linkedinUrl: "https://www.linkedin.com/company/appliedcognitiobd",
    websiteUrl: null,
    active: true,
  },
  {
    id: "core-02",
    name: "Mugdho Sarker",
    title: "Co-Founder & Executive Director, Strategy & Operations",
    bio: "Directing strategic expansion, institutional partnerships, and nationwide Olympiad operations across all divisions.",
    imageUrl: null,
    displayOrder: 2,
    linkedinUrl: null,
    websiteUrl: null,
    active: true,
  },
  {
    id: "core-03",
    name: "Khan Jariff Al Naseeb",
    title: "Founding Executive & Chief Technology Officer",
    bio: "Leading ACOB's digital examination architecture, technology infrastructure, and distinction verification systems.",
    imageUrl: null,
    displayOrder: 3,
    linkedinUrl: null,
    websiteUrl: null,
    active: true,
  },
];

export const FALLBACK_EXECUTIVE_TEAM: TeamMember[] = [
  {
    id: "exec-01",
    name: "Tawhid Ur Rahman",
    title: "Head of Academics & Olympiad",
    bio: "Overseeing syllabus formulation, question quality assurance, evaluation standards, and Olympiad examination design.",
    imageUrl: null,
    displayOrder: 4,
    linkedinUrl: null,
    websiteUrl: null,
    active: true,
  },
  {
    id: "exec-02",
    name: "Arbi Hossain",
    title: "Academic Executive",
    bio: "Curating challenging multi-disciplinary problem sets, sample papers, and academic evaluation rubrics.",
    imageUrl: null,
    displayOrder: 5,
    linkedinUrl: null,
    websiteUrl: null,
    active: true,
  },
  {
    id: "exec-03",
    name: "Shafayat Hossain",
    title: "Head of Communications & Outreach",
    bio: "Leading institutional engagements with schools, colleges, academic mentors, and regional student networks.",
    imageUrl: null,
    displayOrder: 6,
    linkedinUrl: null,
    websiteUrl: null,
    active: true,
  },
  {
    id: "exec-04",
    name: "Junayed Alam",
    title: "Social Media Manager",
    bio: "Managing digital communication channels, participant community updates, broadcast releases, and student engagement.",
    imageUrl: null,
    displayOrder: 7,
    linkedinUrl: null,
    websiteUrl: null,
    active: true,
  },
];
