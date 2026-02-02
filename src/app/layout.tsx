import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { MuiProvider } from "@/providers/MuiProvider";
import { ReactQueryProvider } from "@/providers/ReactQueryProvider";
import { ReduxProvider } from "@/providers/ReduxProvider";
import { WebVitals } from "@/components/WebVitals";
import { PerformanceMonitor } from "@/components/PerformanceMonitor";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Localiza Fakestore",
  description: "E-commerce de sorvetes - Teste Frontend Localiza",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <ReduxProvider>
          <ReactQueryProvider>
            <MuiProvider>
              {children}
              <WebVitals />
              <PerformanceMonitor />
              <GoogleAnalytics />
            </MuiProvider>
          </ReactQueryProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
