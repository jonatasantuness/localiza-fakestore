"use client";

import { ReactNode } from "react";
import { Alert, AlertTitle, Button, Box } from "@mui/material";
import { RefreshRounded } from "@mui/icons-material";
import { ErrorBoundary } from "../ErrorBoundary";

interface FormErrorBoundaryProps {
  children: ReactNode;
  onReset?: () => void;
}

export function FormErrorBoundary({
  children,
  onReset,
}: FormErrorBoundaryProps) {
  const handleReset = () => {
    onReset?.();
    window.location.reload();
  };

  return (
    <ErrorBoundary
      fallback={
        <Alert
          severity="error"
          sx={{
            mt: 2,
            "& .MuiAlert-message": { width: "100%" },
          }}
        >
          <AlertTitle>Erro no formulário</AlertTitle>
          <Box sx={{ mt: 1 }}>
            Ocorreu um erro inesperado ao processar o formulário. Tente
            recarregar a página ou entre em contato conosco.
          </Box>
          <Box sx={{ mt: 2 }}>
            <Button
              size="small"
              startIcon={<RefreshRounded />}
              onClick={handleReset}
              variant="outlined"
              color="error"
            >
              Recarregar
            </Button>
          </Box>
        </Alert>
      }
    >
      {children}
    </ErrorBoundary>
  );
}
