import emailjs from "@emailjs/browser";

type EmailData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

// Configurações do EmailJS (substitua pelos seus valores)
const EMAILJS_CONFIG = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "your_service_id",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "your_template_id",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "your_public_key",
};

export interface EmailResponse {
  success: boolean;
  message: string;
}

export const emailService = {
  async sendContactEmail(data: EmailData): Promise<EmailResponse> {
    try {
      // Sanitização adicional dos dados
      const sanitizedData = {
        to_email: "jotuness@gmail.com",
        from_name: data.name.slice(0, 100),
        from_email: data.email.slice(0, 255),
        phone: data.phone.slice(0, 15),
        message: data.message.slice(0, 1000),
        timestamp: new Date().toLocaleString("pt-BR"),
      };

      const response = await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        sanitizedData,
        EMAILJS_CONFIG.publicKey,
      );

      if (response.status === 200) {
        return {
          success: true,
          message: "E-mail enviado com sucesso!",
        };
      }

      throw new Error("Falha no envio do e-mail");
    } catch (error) {
      console.error("Erro ao enviar e-mail:", error);

      return {
        success: false,
        message: "Erro ao enviar e-mail. Tente novamente mais tarde.",
      };
    }
  },

  // Inicialização do EmailJS
  init(): void {
    if (typeof window !== "undefined") {
      emailjs.init(EMAILJS_CONFIG.publicKey);
    }
  },
};
