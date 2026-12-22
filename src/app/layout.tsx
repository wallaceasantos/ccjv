import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Providers } from "@/components/providers";
import AnalyticsLoader from "@/components/analytics-loader";
import Vlibras from "@/components/vlibras";
import Layout from "@/components/layout/Layout";
import { config } from "@/lib/config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  style: ["normal", "italic"],
});

const siteUrl = config.siteUrl || "https://ccjv.com.br";

const ogImage = {
  url: "/images/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Comunidade Cristã Jesus é a Vitória",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Comunidade Cristã Jesus é a Vitória",
    template: "%s | Comunidade Cristã Jesus é a Vitória",
  },
  description:
    "Igreja evangélica em Manaus - Um lugar de fé, esperança e amor. Venha conhecer nossa comunidade cristã na Praça 14 de Janeiro.",
  authors: [{ name: "Comunidade Cristã Jesus é a Vitória" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Comunidade Cristã Jesus é a Vitória",
    title: "Comunidade Cristã Jesus é a Vitória",
    description:
      "Igreja evangélica em Manaus - Um lugar de fé, esperança e amor.",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    site: "@jesusvitoria_oficial",
    images: [ogImage],
  },
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  appleWebApp: {
    capable: true,
    title: "JV Connect",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1A26",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a href="#main-content" className="skip-link">
          Pular para o conteúdo principal
        </a>

        <Providers>
          <Layout>{children}</Layout>
        </Providers>

        <Vlibras />
        <AnalyticsLoader />
      </body>
    </html>
  );
}
