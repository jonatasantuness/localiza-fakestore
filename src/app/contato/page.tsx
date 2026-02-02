"use client";

import { Container, Box } from "@mui/material";
import { MainLayout } from "@/components/layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/features/contact/components/ContactForm";

export default function ContactPage() {
  return (
    <MainLayout>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <PageHeader
          title="Contato"
          subtitle="Envie sua mensagem e entraremos em contato"
        />

        <Box sx={{ mt: 4 }}>
          <ContactForm />
        </Box>
      </Container>
    </MainLayout>
  );
}
