"use client";

import { useEffect } from "react";
import { Box, Button, Container, Typography } from "@mui/material";
import { RefreshRounded, HomeRounded } from "@mui/icons-material";
import Link from "next/link";
import { logError } from "../lib/errorLogger";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log do erro de página
    logError(error, {
      errorBoundary: false,
      timestamp: new Date().toISOString(),
      userAgent: window.navigator.userAgent,
      url: window.location.href,
    });
  }, [error]);

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          textAlign: "center",
          gap: 3,
        }}
      >
        <Typography
          variant="h1"
          sx={{ fontSize: "6rem", fontWeight: "bold", color: "primary.main" }}
        >
          500
        </Typography>

        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Erro interno do servidor
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Algo deu errado em nossos servidores. Nossa equipe foi notificada e
            está trabalhando para resolver.
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <Button
            variant="contained"
            startIcon={<RefreshRounded />}
            onClick={reset}
            size="large"
          >
            Tentar Novamente
          </Button>

          <Button
            variant="outlined"
            startIcon={<HomeRounded />}
            component={Link}
            href="/"
            size="large"
          >
            Voltar ao Início
          </Button>
        </Box>

        {process.env.NODE_ENV === "development" && (
          <Box
            sx={{
              mt: 4,
              p: 2,
              bgcolor: "grey.100",
              borderRadius: 1,
              width: "100%",
              textAlign: "left",
            }}
          >
            <Typography
              variant="caption"
              component="pre"
              sx={{ fontSize: "0.75rem" }}
            >
              {error.message}
              {error.digest && `\nDigest: ${error.digest}`}
              {"\n"}
              {error.stack}
            </Typography>
          </Box>
        )}
      </Box>
    </Container>
  );
}
