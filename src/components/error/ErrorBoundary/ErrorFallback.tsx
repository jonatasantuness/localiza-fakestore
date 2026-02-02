"use client";

import { Box, Button, Container, Typography } from "@mui/material";
import { RefreshRounded, BugReportRounded } from "@mui/icons-material";

interface ErrorFallbackProps {
  error: Error | null;
  onReset: () => void;
}

export function ErrorFallback({ error, onReset }: ErrorFallbackProps) {
  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "400px",
          textAlign: "center",
          gap: 3,
        }}
      >
        <BugReportRounded
          sx={{
            fontSize: 64,
            color: "error.main",
            opacity: 0.7,
          }}
        />

        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Ops! Algo deu errado
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Encontramos um erro inesperado. Nossa equipe foi notificada e está
            trabalhando para resolver.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<RefreshRounded />}
          onClick={onReset}
          size="large"
        >
          Tentar Novamente
        </Button>

        {process.env.NODE_ENV === "development" && error && (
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
              {"\n"}
              {error.stack}
            </Typography>
          </Box>
        )}
      </Box>
    </Container>
  );
}
