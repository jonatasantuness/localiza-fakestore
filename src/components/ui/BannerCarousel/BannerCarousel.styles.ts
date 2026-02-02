import { styled, Box, IconButton } from "@mui/material";

export const CarouselContainer = styled(Box)<{ component?: React.ElementType }>(
  ({ theme }) => ({
    width: "100%",
    height: 400,
    position: "relative",
    borderRadius: theme.spacing(2),
    overflow: "hidden",
    "& .swiper": {
      width: "100%",
      height: "100%",
    },
    "& .swiper-slide": {
      position: "relative",
    },
    "& .swiper-button-next, & .swiper-button-prev": {
      display: "none",
    },
    "& .swiper-pagination": {
      bottom: 16,
    },
    "& .swiper-pagination-bullet": {
      backgroundColor: theme.palette.common.white,
      opacity: 0.7,
      "&.swiper-pagination-bullet-active": {
        opacity: 1,
        backgroundColor: theme.palette.primary.main,
      },
    },
  }),
);

export const ArrowButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  zIndex: 10,
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.common.white,
  width: 32,
  height: 32,
  padding: theme.spacing(0.5),
  boxShadow: theme.shadows[2],
  "&:hover": {
    backgroundColor: theme.palette.primary.dark,
    transform: "translateY(-50%) scale(1.1)",
  },
}));

export const PrevButton = styled(ArrowButton)({
  left: 16,
  "& .MuiSvgIcon-root": {
    transform: "rotate(180deg)",
  },
});

export const NextButton = styled(ArrowButton)({
  right: 16,
});

export { ChevronRight } from "@mui/icons-material";
