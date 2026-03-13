"use client";

import { Linkedin, Github, Mail } from "lucide-react";

const socialLinks = [
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/roshane-rodney-563638228",
    label: "LinkedIn",
  },
  {
    icon: Github,
    href: "https://github.com/Aureum01",
    label: "GitHub",
  },
  {
    icon: Mail,
    href: "mailto:roshanerodney@gmail.com",
    label: "Email",
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-6 border-t border-[hsl(var(--border))] bg-[hsl(var(--card)/0.5)]">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-6">
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-bold text-[hsl(var(--primary))]">
              Roshane Rodney
            </h3>
            <p className="text-sm text-[hsl(var(--muted-foreground))]">
              Intelligence Analyst & Security Professional
            </p>
          </div>

          <div className="flex items-center gap-2">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                className="p-2.5 rounded-lg text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] hover:bg-[hsl(var(--secondary))] transition-colors"
                aria-label={link.label}
              >
                <link.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[hsl(var(--border)/0.5)]">
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            {currentYear} Roshane Rodney. All rights reserved.
          </p>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            St. Augustine, FL
          </p>
        </div>
      </div>
    </footer>
  );
}
