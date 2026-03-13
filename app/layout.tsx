import "./globals.css";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Roshane Rodney | Intelligence Analyst & Security Professional",
  description:
    "Portfolio of Roshane Rodney - Intelligence Analyst with expertise in OSINT, geopolitical risk assessment, and security operations.",
  keywords: [
    "Intelligence Analyst",
    "OSINT",
    "Security Professional",
    "Geopolitical Risk",
    "Crisis Management",
  ],
  authors: [{ name: "Roshane Rodney" }],
  openGraph: {
    title: "Roshane Rodney | Intelligence Analyst",
    description:
      "Intelligence Analyst with expertise in OSINT, geopolitical risk assessment, and security operations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
