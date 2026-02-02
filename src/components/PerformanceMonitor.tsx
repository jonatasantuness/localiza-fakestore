"use client";

import { useEffect, useState } from "react";

interface PerformanceMetrics {
  FCP?: number;
  LCP?: number;
  INP?: number;
  CLS?: number;
  TTFB?: number;
}

export function PerformanceMonitor() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({});

  useEffect(() => {
    if (typeof window === "undefined") return;

    import("web-vitals").then(({ onCLS, onFCP, onLCP, onTTFB, onINP }) => {
      onFCP((metric) => setMetrics((prev) => ({ ...prev, FCP: metric.value })));
      onLCP((metric) => setMetrics((prev) => ({ ...prev, LCP: metric.value })));
      onINP((metric) => setMetrics((prev) => ({ ...prev, INP: metric.value })));
      onCLS((metric) => setMetrics((prev) => ({ ...prev, CLS: metric.value })));
      onTTFB((metric) =>
        setMetrics((prev) => ({ ...prev, TTFB: metric.value })),
      );
    });
  }, []);

  // So mostra em desenvolvimento
  if (process.env.NODE_ENV !== "development") {
    return null;
  }

  return (
    <div
      style={{
        position: "fixed",
        bottom: "10px",
        right: "10px",
        background: "rgba(0,0,0,0.8)",
        color: "white",
        padding: "8px",
        borderRadius: "4px",
        fontSize: "12px",
        zIndex: 9999,
        fontFamily: "monospace",
      }}
    >
      <div>Web Vitals:</div>
      {Object.entries(metrics).map(([key, value]) => (
        <div key={key}>
          {key}: {value?.toFixed(2)}
        </div>
      ))}
    </div>
  );
}
