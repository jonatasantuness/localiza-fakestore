import { styled, Box } from "@mui/material";

export const ContentSection = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(8),

  [theme.breakpoints.down("md")]: {
    marginBottom: theme.spacing(6),
  },
}));

interface ImageTextRowProps {
  imagePosition: "left" | "right";
}

export const ImageTextRow = styled(Box)<ImageTextRowProps>(
  ({ theme, imagePosition }) => ({
    display: "flex",
    alignItems: "center",
    gap: theme.spacing(6),
    flexDirection: imagePosition === "left" ? "row" : "row-reverse",

    [theme.breakpoints.down("md")]: {
      flexDirection: "column",
      gap: theme.spacing(4),
      textAlign: "center",
    },
  }),
);

export const ImageContainer = styled(Box)(({ theme }) => ({
  flex: "1 1 50%",
  maxWidth: "600px",

  [theme.breakpoints.down("md")]: {
    maxWidth: "100%",
  },
}));

export const TextContent = styled(Box)(({ theme }) => ({
  flex: "1 1 50%",

  "& h2": {
    color: theme.palette.text.primary,
    fontWeight: 600,
    marginBottom: theme.spacing(2),
  },

  [theme.breakpoints.down("md")]: {
    "& h2": {
      fontSize: "1.75rem",
    },
  },
}));
