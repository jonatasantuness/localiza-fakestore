import { styled } from "@mui/material/styles";
import { Box, IconButton } from "@mui/material";

export const PaginationContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: theme.spacing(1),
  maxWidth: "400px",
  margin: "0 auto",
  marginTop: theme.spacing(4),
}));

export const PageButton = styled("button")<{ active?: boolean }>(
  ({ theme, active }) => ({
    width: "32px",
    height: "32px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: active ? theme.palette.primary.light : "transparent",
    color: active ? theme.palette.common.white : theme.palette.text.secondary,
    fontSize: theme.typography.caption.fontSize,
    fontWeight: 500,
    cursor: "pointer",
    transition: theme.transitions.create(["background-color", "color"], {
      duration: theme.transitions.duration.short,
    }),

    "&:hover": {
      backgroundColor: active
        ? theme.palette.primary.light
        : theme.palette.primary.light,
      color: theme.palette.common.white,
    },

    "&:focus-visible": {
      outline: `2px solid ${theme.palette.primary.main}`,
      outlineOffset: "2px",
    },
  }),
);

export const NavButton = styled(IconButton)(({ theme }) => ({
  width: "32px",
  height: "32px",
  color: theme.palette.text.secondary,

  "&:hover": {
    backgroundColor: theme.palette.primary.light,
    color: theme.palette.common.white,
  },

  "&:disabled": {
    color: theme.palette.text.disabled,
  },
}));
