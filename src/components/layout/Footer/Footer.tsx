import { YouTube, Facebook, Instagram } from "@mui/icons-material";
import { Container, Box } from "@mui/material";
import {
  FooterContainer,
  FooterGrid,
  LogoText,
  SocialContainer,
  SocialText,
  SocialIconButton,
  SocialIconsContainer,
  FooterDivider,
  CopyrightText,
  LegalLinksContainer,
  LegalLink,
} from "./Footer.styles";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <FooterContainer
      data-testid="footer"
      role="contentinfo"
      aria-label="Rodapé do site"
    >
      <Container maxWidth="lg">
        <FooterGrid>
          {/* Logo */}
          <LogoText data-testid="footer-logo">Localiza Store</LogoText>

          {/* Social Media */}
          <SocialContainer>
            <SocialText data-testid="social-text">
              Acompanhe nossas redes sociais:
            </SocialText>
            <SocialIconsContainer role="list" aria-label="Redes sociais">
              <SocialIconButton
                aria-label="Seguir no YouTube"
                data-testid="youtube-link"
                role="listitem"
              >
                <YouTube />
              </SocialIconButton>
              <SocialIconButton
                aria-label="Seguir no Facebook"
                data-testid="facebook-link"
                role="listitem"
              >
                <Facebook />
              </SocialIconButton>
              <SocialIconButton
                aria-label="Seguir no Instagram"
                data-testid="instagram-link"
                role="listitem"
              >
                <Instagram />
              </SocialIconButton>
            </SocialIconsContainer>
          </SocialContainer>
        </FooterGrid>

        <FooterDivider data-testid="footer-divider" />

        {/* Copyright and Legal Links */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1,
            textAlign: { xs: "center", sm: "left" },
            justifyContent: { xs: "center", sm: "flex-start" },
          }}
          data-testid="legal-container"
        >
          <CopyrightText data-testid="copyright">
            Desenvolvido por Jonatas Antunes © {currentYear}
          </CopyrightText>

          <LegalLinksContainer>
            <Box
              sx={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                backgroundColor: "text.primary",
                display: { xs: "none", sm: "block" },
              }}
              data-testid="separator-1"
            />
            <LegalLink
              href="/politica-privacidade"
              data-testid="privacy-policy-link"
              aria-label="Ler política de privacidade"
            >
              Política de Privacidade
            </LegalLink>
            <Box
              sx={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                backgroundColor: "text.primary",
              }}
              data-testid="separator-2"
            />
            <LegalLink
              href="/termos-uso"
              data-testid="terms-link"
              aria-label="Ler termos de uso"
            >
              Termos de Uso
            </LegalLink>
          </LegalLinksContainer>
        </Box>
      </Container>
    </FooterContainer>
  );
}
