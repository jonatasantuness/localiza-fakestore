import { styled } from "@mui/material/styles";

export const LayoutContainer = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
  backgroundColor: theme.palette.background.default,
}));

export const MainContent = styled("main")(({ theme }) => ({
  flex: 1,
  padding: theme.spacing(2, 0),
}));
