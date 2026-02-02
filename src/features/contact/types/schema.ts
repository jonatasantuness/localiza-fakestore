import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Nome deve ter pelo menos 2 caracteres")
    .max(100, "Nome deve ter no máximo 100 caracteres")
    .refine(
      (val) => /^[a-zA-ZÀ-ÿ\s]+$/.test(val),
      "Nome deve conter apenas letras e espaços",
    )
    .transform((val) => val.trim()),

  email: z
    .string()
    .email("E-mail inválido")
    .max(255, "E-mail deve ter no máximo 255 caracteres")
    .toLowerCase()
    .transform((val) => val.trim()),

  ddd: z
    .string()
    .min(2, "DDD deve ter 2 dígitos")
    .max(2, "DDD deve ter 2 dígitos")
    .refine((val) => /^\d{2}$/.test(val), "DDD deve conter apenas números"),

  phoneNumber: z
    .string()
    .min(8, "Telefone deve ter pelo menos 8 dígitos")
    .max(9, "Telefone deve ter no máximo 9 dígitos")
    .refine(
      (val) => /^\d{8,9}$/.test(val.replace(/\D/g, "")),
      "Telefone deve conter apenas números",
    ),

  phone: z.string().optional(),

  message: z
    .string()
    .max(300, "Mensagem deve ter no máximo 300 caracteres")
    .optional()
    .transform((val) => (val ? val.trim() : "")),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
