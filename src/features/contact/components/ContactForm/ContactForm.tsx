import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, CircularProgress, Box } from "@mui/material";
import { Send } from "@mui/icons-material";
import { contactFormSchema } from "../../types/schema";
import { FormErrorBoundary } from "../../../../components/error/FormErrorBoundary";

type FormData = {
  name: string;
  email: string;
  ddd: string;
  phoneNumber: string;
  message: string;
};
type EmailData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

import { emailService } from "../../services/emailService";
import { rateLimiter } from "../../utils/rateLimiter";
import {
  FormContainer,
  StyledTextField,
  SubmitButton,
  CharacterCount,
} from "./ContactForm.styles";

// Sanitização adicional contra XSS
const sanitizeInput = (input: string): string => {
  return input
    .replace(/[<>"'&]/g, "") // Remove caracteres perigosos
    .replace(/javascript:/gi, "") // Remove javascript:
    .replace(/on\w+=/gi, "") // Remove event handlers
    .trim();
};

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const {
    control,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(contactFormSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      ddd: "",
      phoneNumber: "",
      message: "",
    },
  });

  const messageValue = watch("message") || "";
  const messageLength = messageValue.length;

  useEffect(() => {
    emailService.init();
  }, []);

  const onSubmit = async (data: FormData) => {
    const phone = data.ddd + data.phoneNumber.replace(/\D/g, "");

    if (!rateLimiter.canSubmit()) {
      const remainingTime = Math.ceil(
        rateLimiter.getRemainingTime() / (1000 * 60),
      );
      setSubmitStatus({
        type: "error",
        message: `Limite de envios atingido. Tente novamente em ${remainingTime} minutos.`,
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const sanitizedData: EmailData = {
        name: sanitizeInput(data.name),
        email: sanitizeInput(data.email),
        phone: sanitizeInput(phone),
        message: data.message ? sanitizeInput(data.message) : "",
      };

      const response = await emailService.sendContactEmail(sanitizedData);

      if (response.success) {
        rateLimiter.recordSubmission();

        setSubmitStatus({
          type: "success",
          message:
            "Mensagem enviada com sucesso! Entraremos em contato em breve.",
        });

        reset();
      } else {
        setSubmitStatus({
          type: "error",
          message: response.message,
        });
      }
    } catch {
      setSubmitStatus({
        type: "error",
        message: "Erro inesperado. Tente novamente mais tarde.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const canSubmit = rateLimiter.canSubmit() && isValid && !isSubmitting;

  return (
    <FormErrorBoundary onReset={() => reset()}>
      <FormContainer
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        data-testid="contact-form"
      >
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <StyledTextField
              {...field}
              fullWidth
              required
              label="Nome completo"
              error={!!errors.name}
              helperText={errors.name?.message}
              slotProps={{
                htmlInput: {
                  maxLength: 100,
                  "aria-describedby": "name-helper",
                },
              }}
              data-testid="name-input"
            />
          )}
        />

        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <StyledTextField
              {...field}
              fullWidth
              required
              type="email"
              label="E-mail"
              error={!!errors.email}
              helperText={errors.email?.message}
              slotProps={{
                htmlInput: {
                  maxLength: 255,
                  "aria-describedby": "email-helper",
                },
              }}
              data-testid="email-input"
            />
          )}
        />

        <Box sx={{ display: "flex", gap: 2 }}>
          <Controller
            name="ddd"
            control={control}
            render={({ field: { onChange, value, ...field } }) => (
              <StyledTextField
                {...field}
                sx={{ width: "120px" }}
                required
                label="DDD"
                value={value}
                onChange={(e) => {
                  const numbersOnly = e.target.value
                    .replace(/\D/g, "")
                    .slice(0, 2);
                  onChange(numbersOnly);
                }}
                error={!!errors.ddd}
                helperText={errors.ddd?.message}
                placeholder="11"
                slotProps={{
                  htmlInput: {
                    maxLength: 2,
                    "aria-describedby": "phone-helper",
                  },
                }}
                data-testid="ddd-input"
              />
            )}
          />
          <Controller
            name="phoneNumber"
            control={control}
            render={({ field: { onChange, value, ...field } }) => (
              <StyledTextField
                {...field}
                sx={{ flex: 1 }}
                required
                label="Telefone"
                value={value}
                onChange={(e) => {
                  const numbersOnly = e.target.value
                    .replace(/\D/g, "")
                    .slice(0, 9);
                  onChange(numbersOnly);
                }}
                error={!!errors.phoneNumber}
                helperText={
                  errors.phoneNumber?.message || "Ex: 12345678 ou 912345678"
                }
                placeholder="912345678"
                slotProps={{
                  htmlInput: {
                    maxLength: 9,
                    "aria-describedby": "phone-helper",
                    autoComplete: "tel",
                  },
                }}
                data-testid="phone-input"
              />
            )}
          />
        </Box>

        <Controller
          name="message"
          control={control}
          render={({ field }) => (
            <>
              <StyledTextField
                {...field}
                fullWidth
                multiline
                rows={4}
                label="Mensagem (opcional)"
                error={!!errors.message}
                helperText={errors.message?.message}
                slotProps={{
                  htmlInput: {
                    maxLength: 300,
                    "aria-describedby": "message-helper message-count",
                  },
                }}
                data-testid="message-input"
              />
              <CharacterCount
                id="message-count"
                data-testid="message-counter"
                aria-live="polite"
              >
                {messageLength}/300 caracteres
              </CharacterCount>
            </>
          )}
        />

        {submitStatus.type && (
          <Alert
            severity={submitStatus.type}
            sx={{ mb: 3 }}
            data-testid="submit-status"
          >
            {submitStatus.message}
          </Alert>
        )}

        <Box sx={{ textAlign: "center" }}>
          {!rateLimiter.canSubmit() ? (
            <Alert
              severity="warning"
              sx={{ maxWidth: "500px", margin: "0 auto" }}
              data-testid="rate-limit-alert"
              role="alert"
              aria-live="polite"
            >
              Limite de envios atingido. Tente novamente mais tarde.
            </Alert>
          ) : (
            <SubmitButton
              type="submit"
              variant="contained"
              color="success"
              size="large"
              disabled={!canSubmit}
              startIcon={
                isSubmitting ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  <Send />
                )
              }
              data-testid="submit-button"
            >
              {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
            </SubmitButton>
          )}
        </Box>
      </FormContainer>
    </FormErrorBoundary>
  );
}
