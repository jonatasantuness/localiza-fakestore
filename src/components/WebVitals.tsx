"use client";

import { useReportWebVitals } from "next/web-vitals";

export function WebVitals() {
  useReportWebVitals((metric) => {
    // Log para desenvolvimento
    if (process.env.NODE_ENV === "development") {
      console.log("Web Vitals:", metric);
    }

    // Enviar para analytics em produção
    if (process.env.NODE_ENV === "production") {
      // Google Analytics 4
      if (typeof window !== "undefined" && window.gtag) {
        window.gtag("event", metric.name, {
          event_category: "Web Vitals",
          value: Math.round(
            metric.name === "CLS" ? metric.value * 1000 : metric.value,
          ),
          event_label: metric.id,
          non_interaction: true,
        });
      }

      // Console para debug em produção
      console.log(`${metric.name}: ${metric.value}`);
    }
  });

  return null;
}
