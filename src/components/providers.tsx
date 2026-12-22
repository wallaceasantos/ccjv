"use client";

import { Toaster } from "sonner";
import AnalyticsTracker from "@/components/analytics-tracker";
import RevealInit from "@/components/reveal-init";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AnalyticsTracker />
      <RevealInit />
      {children}
      <Toaster
        position="bottom-right"
        theme="light"
        closeButton
        toastOptions={{
          style: {
            background: "var(--ink)",
            color: "var(--ivory)",
            border: "1px solid rgba(245, 240, 231, 0.12)",
            borderRadius: "18px",
            fontFamily: "var(--font-inter)",
          },
        }}
      />
    </>
  );
}
