import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { baseMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap"
});

export const metadata: Metadata = {
  ...baseMetadata,
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505"
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}#organization`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    areaServed: "Argentina",
    address: {
      "@type": "PostalAddress",
      addressCountry: "AR"
    },
    email: siteConfig.email,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: `+${siteConfig.whatsapp}`,
        areaServed: "AR",
        availableLanguage: ["es"]
      }
    ],
    sameAs: [siteConfig.social.instagram]
  };

  const websiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    inLanguage: "es-AR",
    publisher: {
      "@id": `${siteConfig.url}#organization`
    }
  };

  const servicesLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${siteConfig.url}#services`,
    name: "Servicios Reac Studio",
    url: siteConfig.url,
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Desarrollo web", description: "Landings, sitios, tiendas online y sistemas personalizados orientados a conversion." } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Marketing digital", description: "Campanas, estrategia y contenido comercial para atraer mejores oportunidades." } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Automatizaciones e IA", description: "Flujos, asistentes y sistemas para responder mas rapido y ordenar procesos." } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "CRM y medicion", description: "Dashboards, seguimiento comercial y metricas para tomar mejores decisiones." } }
    ]
  };

  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Saltar al contenido
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationLd)
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteLd)
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(servicesLd)
          }}
        />
      </body>
    </html>
  );
}
