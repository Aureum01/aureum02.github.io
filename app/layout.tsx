import "@once-ui-system/core/css";
import type { Metadata } from "next";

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
    <html lang="en" data-theme="dark" data-neutral="slate" data-brand="cyan" data-accent="emerald">
      <body style={{ margin: 0, background: "var(--background-page)" }}>
        {children}
      </body>
    </html>
  );
}
