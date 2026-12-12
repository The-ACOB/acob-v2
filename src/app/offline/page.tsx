import type { Metadata } from "next";
import { OfflineExperience } from "@/components/offline/OfflineExperience";

export const metadata: Metadata = {
  title: "You are offline",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return <OfflineExperience />;
}
