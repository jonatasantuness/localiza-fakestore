"use client";

import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#ff9f3e",
      light: "#ffe5c8",
      dark: "#e6892d",
    },
    secondary: {
      main: "#666666",
      light: "#999999",
      dark: "#333333",
    },
    background: {
      default: "#f2f2f2",
      paper: "#ffffff",
    },
    text: {
      primary: "#101010",
      secondary: "#666666",
    },
    grey: {
      100: "#f2f2f2",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    fontSize: 14,
    h1: {
      fontWeight: 600,
      color: "#101010",
    },
    h2: {
      fontWeight: 600,
      color: "#101010",
    },
    body1: {
      color: "#101010",
      fontSize: "1rem",
    },
    body2: {
      color: "#666666",
      fontSize: "0.875rem",
    },
    caption: {
      fontSize: "0.75rem",
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  components: {
    MuiContainer: {
      styleOverrides: {
        root: {
          maxWidth: "1200px",
          "&.MuiContainer-maxWidthLg": {
            maxWidth: "1200px",
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        outlined: {
          borderColor: "#ff9f3e",
          color: "#101010",
          "&:hover": {
            backgroundColor: "#ffe5c8",
            borderColor: "#ff9f3e",
          },
        },
      },
    },
  },
});
