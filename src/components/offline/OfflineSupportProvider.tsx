"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { WifiOff } from "lucide-react";
import { OfflineExperience } from "./OfflineExperience";

function subscribeConnectivity(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function getConnectivitySnapshot() {
  return navigator.onLine;
}

function getConnectivityServerSnapshot() {
  return true;
}

export function OfflineSupportProvider() {
  const isOnline = useSyncExternalStore(
    subscribeConnectivity,
    getConnectivitySnapshot,
    getConnectivityServerSnapshot,
  );
  const pathname = usePathname();
  const router = useRouter();
  const [dismissedOfflinePath, setDismissedOfflinePath] = useState<string | null>(
    null,
  );

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/", updateViaCache: "none" })
        .catch(() => {
          // Service worker registration is progressive enhancement
        });
    }
  }, []);

  if (isOnline) return null;
  if (pathname === "/offline") return null;

  const isExamAttempt = Boolean(pathname?.endsWith("/attempt"));
  if (isExamAttempt) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed inset-x-0 top-3 z-[120] mx-auto flex w-fit max-w-[calc(100vw-24px)] items-center gap-2 rounded-full border border-amber-300 bg-[#163c34] px-4 py-2 text-xs font-medium text-white shadow-lg"
      >
        <WifiOff className="h-3.5 w-3.5 shrink-0 text-[#b6e2d5]" />
        <span>You&apos;re offline. Reconnect before submitting your exam.</span>
      </div>
    );
  }

  if (dismissedOfflinePath === pathname) return null;

  return (
    <OfflineExperience
      isOverlay
      onRetrySuccess={() => {
        setDismissedOfflinePath(null);
        router.refresh();
      }}
      onDismiss={() => setDismissedOfflinePath(pathname ?? "/")}
    />
  );
}
