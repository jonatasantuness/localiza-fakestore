import { Box, CircularProgress, Typography, Backdrop } from "@mui/material";
import { styled } from "@mui/material/styles";

interface LoadingOverlayProps {
  open: boolean;
  message?: string;
}

const StyledBackdrop = styled(Backdrop)(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: "rgba(255, 255, 255, 0.8)",
  backdropFilter: "blur(4px)",
}));

export function LoadingOverlay({
  open,
  message = "Carregando...",
}: LoadingOverlayProps) {
  return (
    <StyledBackdrop
      open={open}
      data-testid="loading-overlay"
      aria-label={message}
      role="dialog"
      aria-modal="true"
    >
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        gap={2}
        data-testid="loading-content"
      >
        <CircularProgress
          size={48}
          thickness={4}
          sx={{ color: "primary.main" }}
          data-testid="loading-spinner"
          aria-hidden="true"
        />
        <Typography
          variant="body1"
          color="text.primary"
          sx={{ fontWeight: 500 }}
          data-testid="loading-message"
        >
          {message}
        </Typography>
      </Box>
    </StyledBackdrop>
  );
}
