export type PodcastItem = {
  id: string;
  title: string;
  description: string | null;
  body?: string | null;
  externalUrl: string | null;
  coverImageUrl?: string | null;
  publishedAt?: Date | null;
  isComingSoon?: boolean;
};

export const FALLBACK_PODCASTS: PodcastItem[] = [
  {
    id: "ep-01",
    title: "Inside Excellence #01 | How Naseeb Became Olympiad Enthusiast",
    description:
      "How a genuine curiosity for solving unfamiliar problems grew into an ongoing journey through academic Olympiads.",
    body: null,
    externalUrl: "https://youtu.be/fcmobvnqsMk?si=XmU3Jps9bANTDbhc",
    coverImageUrl: null,
    publishedAt: null,
  },
  {
    id: "ep-02",
    title:
      "Inside Excellence #02 | 20+ Olympiads, Academic Excellence & The Discipline Behind It",
    description:
      "A conversation on competing in 20+ Olympiads, building steady academic discipline, and what separates genuine understanding from cramming.",
    body: null,
    externalUrl: "https://youtu.be/Zvmg0gg3uG0?si=C-HFPc0VE0HSWDOC",
    coverImageUrl: null,
    publishedAt: null,
  },
];

export const COMING_SOON_EPISODE: PodcastItem = {
  id: "ep-03-coming-soon",
  title: "Episode #03 | Still Loading...",
  description:
    "Our third episode is currently in production. Stay tuned for the next Inside Excellence conversation.",
  body: null,
  externalUrl: null,
  coverImageUrl: null,
  publishedAt: null,
  isComingSoon: true,
};
