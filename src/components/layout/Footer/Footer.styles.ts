import { styled } from "@mui/material/styles";
import { IconButton, Box } from "@mui/material";
import Link from "next/link";

export const FooterContainer = styled("footer")(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  padding: theme.spacing(3),
  marginTop: "auto",
}));

export const FooterGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "1fr auto",
  alignItems: "center",
  gap: theme.spacing(2),
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "1fr",
    gap: theme.spacing(3),
    textAlign: "center",
  },
}));

export const LogoText = styled("h2")(({ theme }) => ({
  fontWeight: 700,
  color: theme.palette.text.primary,
  margin: 0,
  fontSize: theme.typography.h6.fontSize,
}));

export const SocialContainer = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    gap: theme.spacing(2),
  },
}));

export const SocialText = styled("span")(({ theme }) => ({
  color: theme.palette.text.primary,
  fontSize: theme.typography.body2.fontSize,
}));

export const SocialIconButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.text.primary,
  "&:hover": {
    color: theme.palette.common.white,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
}));

export const SocialIconsContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1),
}));

export const FooterDivider = styled("hr")(({ theme }) => ({
  margin: theme.spacing(3, 0),
  border: "none",
  height: "1px",
  backgroundColor: theme.palette.text.primary,
}));

export const CopyrightText = styled("p")(({ theme }) => ({
  color: theme.palette.text.primary,
  fontSize: theme.typography.body2.fontSize,
  margin: 0,
}));

export const LegalLinksContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
}));

export const LegalLink = styled(Link)(({ theme }) => ({
  color: theme.palette.text.primary,
  fontSize: theme.typography.body2.fontSize,
  textDecoration: "none",
  "&:hover": {
    textDecoration: "underline",
  },
}));
