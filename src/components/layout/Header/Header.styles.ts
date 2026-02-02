import { styled } from "@mui/material/styles";
import { AppBar, Box, Button, IconButton, Drawer } from "@mui/material";

export const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
  boxShadow: "0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04)",
  borderRadius: theme.spacing(2),
  margin: `${theme.spacing(1)} ${theme.spacing(2)} 0`,
  width: "auto",
  [theme.breakpoints.down("md")]: {
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    borderRadius: 0,
    margin: 0,
    width: "100%",
  },
}));

export const LogoBox = styled(Box, {
  shouldForwardProp: (prop) => prop !== "component",
})(({ theme }) => ({
  fontSize: "1.5rem",
  fontWeight: 700,
  color: theme.palette.primary.main,
  textDecoration: "none",
  cursor: "pointer",
}));

export const MenuBox = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(3),
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

export const MenuButton = styled(Button, {
  shouldForwardProp: (prop) => prop !== "component",
})(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontWeight: 400,
  textTransform: "none",
  "&:hover": {
    color: theme.palette.primary.main,
    backgroundColor: "transparent",
  },
}));

export const IconButtonStyled = styled(IconButton)(({ theme }) => ({
  color: theme.palette.text.secondary,
  "&:hover": {
    color: theme.palette.primary.main,
    backgroundColor: "transparent",
  },
}));

export const MobileIconButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.text.secondary,
  "&:hover": {
    color: theme.palette.primary.main,
    backgroundColor: "transparent",
  },
  [theme.breakpoints.up("md")]: {
    display: "none",
  },
}));

export const DesktopIconButton = styled(IconButtonStyled)(({ theme }) => ({
  [theme.breakpoints.down("md")]: {
    display: "none",
  },
}));

export const StyledDrawer = styled(Drawer)(({ theme }) => ({
  "& .MuiDrawer-paper": {
    boxSizing: "border-box",
    width: 280,
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
  },
}));

export const DrawerContent = styled(Box)(({ theme }) => ({
  textAlign: "center",
  padding: theme.spacing(4, 0),
}));

export const DrawerMenuItem = styled(Box)(({ theme }) => ({
  padding: theme.spacing(1.5, 3),
  margin: theme.spacing(0.5, 2),
  borderRadius: theme.spacing(1),
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
}));

export const DrawerMenuText = styled(Box, {
  shouldForwardProp: (prop) => prop !== "component",
})(({ theme }) => ({
  color: theme.palette.common.white,
  fontSize: theme.typography.body1.fontSize,
  fontWeight: 500,
  textDecoration: "none",
  display: "block",
}));

export const DrawerLoginItem = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(1),
  padding: theme.spacing(1.5, 3),
  margin: theme.spacing(2, 2, 0.5),
  borderTop: `1px solid ${theme.palette.common.white}`,
  paddingTop: theme.spacing(3),
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
}));

export const MobileToolbar = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  minHeight: "56px",
  [theme.breakpoints.up("md")]: {
    padding: theme.spacing(1, 3),
  },
}));
