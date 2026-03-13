"use client";

import { Mail, Phone, Linkedin, Github, Send } from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "roshanerodney@gmail.com",
    href: "mailto:roshanerodney@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "(754) 204-8012",
    href: "tel:+17542048012",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "roshane-rodney",
    href: "https://www.linkedin.com/in/roshane-rodney-563638228",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Aureum01",
    href: "https://github.com/Aureum01",
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute bottom-[-30%] left-[-10%] w-[500px] h-[500px] rounded-full opacity-15 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--accent)) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="text-sm font-medium text-[hsl(var(--primary))] uppercase tracking-wider">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[hsl(var(--foreground))] mt-2">
            Let's Connect
          </h2>
          <p className="text-[hsl(var(--muted-foreground))] mt-4 max-w-lg mx-auto">
            I'm always open to discussing new opportunities, collaborations, or
            just having a conversation about intelligence analysis and security.
          </p>
        </div>

        {/* Contact card */}
        <div className="max-w-2xl mx-auto p-8 bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-2xl">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http") ? "noopener noreferrer" : undefined
                }
                className="group flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-[hsl(var(--secondary))] transition-colors"
              >
                <div className="w-14 h-14 rounded-full bg-[hsl(var(--primary)/0.15)] flex items-center justify-center group-hover:bg-[hsl(var(--primary)/0.25)] transition-colors">
                  <link.icon size={24} className="text-[hsl(var(--primary))]" />
                </div>
                <div className="text-center">
                  <p className="text-xs text-[hsl(var(--muted-foreground))] mb-0.5">
                    {link.label}
                  </p>
                  <p className="text-sm font-medium text-[hsl(var(--foreground))]">
                    {link.value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <div className="flex justify-center">
            <a
              href="mailto:roshanerodney@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] rounded-lg hover:opacity-90 transition-all duration-200 hover:shadow-lg hover:shadow-[hsl(var(--primary)/0.25)]"
            >
              <Send size={18} />
              Send Me an Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
