interface ErrorContext {
  componentStack?: string;
  errorBoundary?: boolean;
  timestamp: string;
  userAgent: string;
  url: string;
  userId?: string;
  sessionId?: string;
  buildVersion?: string;
}

interface ErrorPayload {
  message: string;
  stack?: string;
  name: string;
  context: ErrorContext;
  severity: "low" | "medium" | "high" | "critical";
  category: "javascript" | "network" | "validation" | "unknown";
}

export function logError(error: Error, context: Partial<ErrorContext> = {}) {
  const payload: ErrorPayload = {
    message: error.message,
    stack: error.stack,
    name: error.name,
    context: {
      timestamp: new Date().toISOString(),
      userAgent:
        typeof window !== "undefined" ? window.navigator.userAgent : "SSR",
      url: typeof window !== "undefined" ? window.location.href : "unknown",
      buildVersion: process.env.NEXT_PUBLIC_BUILD_VERSION || "development",
      ...context,
    },
    severity: determineSeverity(error),
    category: categorizeError(error),
  };

  // Por enquanto apenas console.log, mas estruturado para integração futura
  console.error("🚨 Error Logged:", {
    ...payload,
    // Adiciona informações úteis para debug
    timestamp_readable: new Date(payload.context.timestamp).toLocaleString(
      "pt-BR",
    ),
    browser: getBrowserInfo(),
    viewport: getViewportInfo(),
  });

  // TODO: Integrar com serviço de monitoramento
  // await sendToMonitoringService(payload)
}

function determineSeverity(error: Error): ErrorPayload["severity"] {
  const message = error.message.toLowerCase();

  if (message.includes("network") || message.includes("fetch")) return "high";
  if (message.includes("chunk") || message.includes("loading")) return "medium";
  if (message.includes("validation") || message.includes("form")) return "low";

  return "medium";
}

function categorizeError(error: Error): ErrorPayload["category"] {
  const message = error.message.toLowerCase();
  const stack = error.stack?.toLowerCase() || "";

  if (
    message.includes("network") ||
    message.includes("fetch") ||
    message.includes("cors")
  ) {
    return "network";
  }

  if (
    message.includes("validation") ||
    message.includes("required") ||
    message.includes("invalid")
  ) {
    return "validation";
  }

  if (stack.includes("react") || stack.includes("component")) {
    return "javascript";
  }

  return "unknown";
}

function getBrowserInfo() {
  if (typeof window === "undefined") return "SSR";

  const ua = window.navigator.userAgent;
  if (ua.includes("Chrome")) return "Chrome";
  if (ua.includes("Firefox")) return "Firefox";
  if (ua.includes("Safari")) return "Safari";
  if (ua.includes("Edge")) return "Edge";

  return "Unknown";
}

function getViewportInfo() {
  if (typeof window === "undefined") return "SSR";

  return {
    width: window.innerWidth,
    height: window.innerHeight,
    devicePixelRatio: window.devicePixelRatio,
  };
}
