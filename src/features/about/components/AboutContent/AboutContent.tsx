"use client";

import Image from "next/image";
import { Typography, Box } from "@mui/material";

const aboutSections = [
  {
    id: "historia",
    image: "/images/banners/ice-cream-factory.webp",
    imageAlt: "Fábrica de sorvetes artesanais com equipamentos modernos",
    title: "Nossa História",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    imagePosition: "left" as const,
  },
  {
    id: "qualidade",
    image: "/images/banners/ice-cream-factory-2.webp",
    imageAlt: "Processo de fabricação de sorvetes com ingredientes naturais",
    title: "Compromisso com a Qualidade",
    text: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt.",
    imagePosition: "right" as const,
  },
];

export function AboutContent() {
  return (
    <Box
      component="section"
      aria-label="Conteúdo sobre a empresa"
      data-testid="about-content"
      sx={{
        maxWidth: "1220px",
        margin: "0 auto",
        px: { xs: 2, sm: 3 },
      }}
    >
      {aboutSections.map((section, index) => (
        <Box
          key={section.id}
          sx={{ mb: { xs: 6, md: 8 } }}
          data-testid={`about-section-${section.id}`}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: { xs: 4, md: 6 },
              flexDirection: {
                xs: "column",
                md: section.imagePosition === "left" ? "row" : "row-reverse",
              },
              textAlign: { xs: "center", md: "left" },
            }}
          >
            <Box
              sx={{ flex: "1 1 50%", maxWidth: { xs: "100%", md: "600px" } }}
            >
              <Image
                src={section.image}
                alt={section.imageAlt}
                width={600}
                height={400}
                priority={index === 0}
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "8px",
                }}
                data-testid={`about-image-${section.id}`}
              />
            </Box>
            <Box sx={{ flex: "1 1 50%" }}>
              <Typography
                variant="h3"
                component="h2"
                gutterBottom
                sx={{ fontWeight: 600, mb: 2 }}
                data-testid={`about-title-${section.id}`}
              >
                {section.title}
              </Typography>
              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ lineHeight: 1.7 }}
                data-testid={`about-text-${section.id}`}
              >
                {section.text}
              </Typography>
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
