"use client";

import { useState } from "react";
import { Button, Box, Typography, Alert } from "@mui/material";
import { BugReportRounded } from "@mui/icons-material";

export function ErrorTester() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error("Erro de teste para demonstrar Error Boundary");
  }

  const triggerError = () => {
    setShouldThrow(true);
  };

  const triggerAsyncError = async () => {
    // Simula erro assíncrono
    setTimeout(() => {
      throw new Error("Erro assíncrono de teste");
    }, 1000);
  };

  if (process.env.NODE_ENV !== "development") {
    return null;
  }

  return (
    <Box
      sx={{
        p: 2,
        border: "1px dashed",
        borderColor: "warning.main",
        borderRadius: 1,
      }}
    >
      <Typography variant="h6" gutterBottom>
        🧪 Testador de Error Boundary (Dev Only)
      </Typography>

      <Alert severity="info" sx={{ mb: 2 }}>
        Use os botões abaixo para testar o Error Boundary em desenvolvimento
      </Alert>

      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
        <Button
          variant="outlined"
          color="error"
          startIcon={<BugReportRounded />}
          onClick={triggerError}
        >
          Erro Síncrono
        </Button>

        <Button
          variant="outlined"
          color="warning"
          startIcon={<BugReportRounded />}
          onClick={triggerAsyncError}
        >
          Erro Assíncrono
        </Button>
      </Box>
    </Box>
  );
}
