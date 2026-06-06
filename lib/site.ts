/** Configuracion central del sitio: editar aca contacto y URLs de deploy. */
export const siteConfig = {
  name: "Reac Studio",
  tagline: "Marketing, web, automatizacion e IA",
  description:
    "Marketing, tecnologia y automatizacion para negocios que quieren crecer, vender mejor y medir sus resultados.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://reacstudio.com",
  locale: "es_AR",
  location: "Argentina / remoto",
  email: "contacto@reacstudio.com",
  /** Formato internacional sin + ni espacios: reemplazar por el WhatsApp real. */
  whatsapp: "5490000000000",
  social: {
    github: "https://github.com/reacstudio",
    linkedin: "https://www.linkedin.com/company/reacstudio/",
    instagram: "https://www.instagram.com/reacstudio/"
  }
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function whatsappCta(preset: "general" | "service" = "general", serviceTitle?: string) {
  if (preset === "service" && serviceTitle) {
    return whatsappLink(`Hola, estuve viendo ${serviceTitle} en Reac Studio y quiero solicitar una propuesta.`);
  }

  return whatsappLink("Hola, estuve viendo la web de Reac Studio y quiero agendar un diagnostico.");
}

export const defaultWhatsAppHref = whatsappCta("general");
