import { Metadata } from "next";
import { AboutContent } from "@/features/about/components/AboutContent";
import { PageHeader } from "@/components/ui/PageHeader";
import { MainLayout } from "@/components/layout/MainLayout";

export const metadata: Metadata = {
  title: "Quem Somos | Localiza Fakestore",
  description:
    "Conheça nossa história e tradição na fabricação de sorvetes artesanais de alta qualidade.",
  keywords: "quem somos, história, sorvetes artesanais, tradição, qualidade",
};

export default function AboutPage() {
  return (
    <MainLayout>
      <main role="main" aria-labelledby="about-title">
        <PageHeader
          title="Quem Somos"
          subtitle="Nossa história e tradição em sorvetes artesanais"
          id="about-title"
        />
        <AboutContent />
      </main>
    </MainLayout>
  );
}
