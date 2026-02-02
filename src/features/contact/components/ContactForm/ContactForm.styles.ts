import { styled, Box, TextField, Button, type Theme } from "@mui/material";

interface FormContainerProps {
  component?: React.ElementType;
  onSubmit?: React.FormEventHandler<HTMLFormElement>;
  noValidate?: boolean;
  "data-testid"?: string;
}

export const FormContainer = styled(Box)<FormContainerProps>(
  ({ theme }: { theme: Theme }) => ({
    width: "100%",
    padding: theme.spacing(4),
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.spacing(2),
    boxShadow: theme.shadows[2],
  }),
);

export const StyledTextField = styled(TextField)(
  ({ theme }: { theme: Theme }) => ({
    marginBottom: theme.spacing(3),
    "& .MuiOutlinedInput-root": {
      "&:hover .MuiOutlinedInput-notchedOutline": {
        borderColor: theme.palette.primary.main,
      },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderColor: theme.palette.primary.main,
      },
    },
    "& .MuiFormLabel-root.Mui-focused": {
      color: theme.palette.primary.main,
    },
  }),
);

export const SubmitButton = styled(Button)(({ theme }: { theme: Theme }) => ({
  padding: theme.spacing(1.5, 4),
  fontSize: "1rem",
  fontWeight: 600,
  borderRadius: theme.spacing(1),
  textTransform: "none",
  boxShadow: theme.shadows[2],
  "&:hover": {
    boxShadow: theme.shadows[4],
    transform: "translateY(-1px)",
  },
  "&:disabled": {
    backgroundColor: theme.palette.grey[300],
    color: theme.palette.grey[500],
  },
}));

export const CharacterCount = styled(Box)(({ theme }: { theme: Theme }) => ({
  fontSize: "0.75rem",
  color: theme.palette.text.secondary,
  textAlign: "right",
  marginTop: theme.spacing(-2.5),
  marginBottom: theme.spacing(2),
}));
