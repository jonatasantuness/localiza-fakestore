declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || "";

// Função para carregar Google Analytics
export const loadGoogleAnalytics = () => {
  if (!GA_MEASUREMENT_ID || typeof window === "undefined") return;

  // Carrega o script do GA
  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  script.async = true;
  document.head.appendChild(script);

  // Inicializa o GA
  window.dataLayer = window.dataLayer || [];
  function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  }

  gtag("js", new Date());
  gtag("config", GA_MEASUREMENT_ID);

  // Disponibiliza globalmente
  window.gtag = gtag;
};
