import { styled, Box, Card, CardContent } from "@mui/material";

export const GridContainer = styled(Box)<{ component?: React.ElementType }>(
  ({ theme }) => ({
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: theme.spacing(3),
    padding: theme.spacing(4, 0),
    [theme.breakpoints.down("sm")]: {
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: theme.spacing(2),
    },
  }),
);

export const CategoryCard = styled(Card)(({ theme }) => ({
  borderRadius: theme.spacing(2),
  cursor: "pointer",
  transition: "all 0.3s ease-in-out",
  height: 180,
  display: "flex",
  flexDirection: "column",
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: theme.shadows[8],
  },
  "&:focus-visible": {
    outline: `2px solid ${theme.palette.primary.main}`,
    outlineOffset: 2,
  },
}));

export const StyledCardContent = styled(CardContent)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  height: "100%",
  padding: theme.spacing(3),
  "&:last-child": {
    paddingBottom: theme.spacing(3),
  },
}));

export const IconWrapper = styled(Box)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  "& .MuiSvgIcon-root": {
    fontSize: 48,
    color: theme.palette.primary.main,
  },
}));
