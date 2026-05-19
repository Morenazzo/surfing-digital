import type { Metadata } from "next";
import { DM_Sans, Open_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Surfing Digital — AI Studio para empresas medianas",
  description:
    "Implementamos copilotos multi-agente con gobernanza nativa y propósito organizacional. Tres SKUs fijos. Sin trajes a la medida.",
  keywords: [
    "AI Studio",
    "orquestación de IA",
    "governance",
    "multi-agente",
    "GIGAI",
    "Surfing Digital",
    "Edwin Moreno",
    "mid-market AI",
  ],
  authors: [{ name: "Edwin Moreno Marún" }],
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Surfing Digital — AI Studio para empresas medianas",
    description:
      "Implementamos copilotos multi-agente con gobernanza nativa. Tres SKUs fijos. Sin trajes a la medida.",
    url: "https://surfing.digital",
    siteName: "Surfing Digital",
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Surfing Digital — AI Studio para empresas medianas",
    description:
      "Implementamos copilotos multi-agente con gobernanza nativa. Tres SKUs fijos.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${dmSans.variable} ${openSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
