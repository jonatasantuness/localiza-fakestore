import { styled } from "@mui/material/styles";
import { Box, Paper, Typography } from "@mui/material";

export const HeroBanner = styled(Box)(({ theme }) => ({
  width: "100%",
  height: "400px",
  position: "relative",
  backgroundColor: theme.palette.grey[50],
  borderRadius: theme.shape.borderRadius,
  overflow: "hidden",
  marginBottom: theme.spacing(4),

  [theme.breakpoints.down("md")]: {
    height: "300px",
  },
}));

export const ContentContainer = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
  borderRadius: theme.spacing(2),
  padding: theme.spacing(4),

  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(3),
  },
}));

export const ProductTitle = styled(Typography)(({ theme }) => ({
  fontSize: theme.typography.h3.fontSize,
  fontWeight: 700,
  color: theme.palette.text.primary,
  marginBottom: theme.spacing(3),

  [theme.breakpoints.down("md")]: {
    fontSize: theme.typography.h4.fontSize,
  },

  [theme.breakpoints.down("sm")]: {
    fontSize: theme.typography.h5.fontSize,
  },
}));

export const SectionTitle = styled(Typography)(({ theme }) => ({
  fontSize: theme.typography.h5.fontSize,
  fontWeight: 600,
  color: theme.palette.text.primary,
  marginBottom: theme.spacing(2),
  marginTop: theme.spacing(4),

  "&:first-of-type": {
    marginTop: 0,
  },
}));

export const SpecsGrid = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: theme.spacing(2),
  marginBottom: theme.spacing(4),

  [theme.breakpoints.up("lg")]: {
    gridTemplateColumns: "repeat(5, 1fr)",
  },

  [theme.breakpoints.down("sm")]: {
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: theme.spacing(1.5),
  },
}));

export const SpecCard = styled(Box)(({ theme }) => ({
  border: `1px solid ${theme.palette.grey[300]}`,
  borderRadius: theme.spacing(2), // Mais arredondado
  padding: theme.spacing(2),
  textAlign: "center",
  backgroundColor: theme.palette.common.white,

  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1.5),
  },
}));

export const SpecTitle = styled(Typography)(({ theme }) => ({
  fontSize: theme.typography.caption.fontSize,
  fontWeight: 600,
  color: theme.palette.text.primary,
  marginBottom: theme.spacing(0.5),
}));

export const SpecValue = styled(Typography)(({ theme }) => ({
  fontSize: theme.typography.overline.fontSize,
  fontWeight: 400,
  color: theme.palette.text.secondary,
}));

export const StoryText = styled(Typography)(({ theme }) => ({
  fontSize: theme.typography.body1.fontSize,
  lineHeight: 1.6,
  color: theme.palette.text.secondary,

  [theme.breakpoints.down("sm")]: {
    fontSize: theme.typography.body2.fontSize,
  },
}));
