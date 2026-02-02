import { styled } from "@mui/material/styles";
import { Card, Box, Button } from "@mui/material";

export const StyledCard = styled(Card)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  border: `1px solid ${theme.palette.grey[300]}`,
  borderRadius: theme.shape.borderRadius,
  transition: theme.transitions.create(["transform", "box-shadow"], {
    duration: theme.transitions.duration.short,
  }),
  backgroundColor: theme.palette.common.white,
  width: "100%",
  maxWidth: "100%",
  cursor: "pointer",

  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: theme.shadows[4],
  },

  "&:focus-visible": {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: "2px",
  },
}));

export const ImageContainer = styled(Box)(({ theme }) => ({
  position: "relative",
  width: "100%",
  height: "180px",
  backgroundColor: theme.palette.grey[50],
  borderRadius: `${theme.shape.borderRadius}px ${theme.shape.borderRadius}px 0 0`,
  overflow: "hidden",
  flexShrink: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

export const InfoRow = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: theme.spacing(2),
}));

export const ViewMoreButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(1),
  borderColor: theme.palette.primary.main,
  color: theme.palette.text.primary,
  fontWeight: 600,
  textTransform: "none",
  borderRadius: theme.shape.borderRadius,

  "&:hover": {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
    borderColor: theme.palette.primary.main,
  },

  "&:focus-visible": {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: "2px",
  },
}));
