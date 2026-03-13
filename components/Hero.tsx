"use client";

import { MapPin, Briefcase, GraduationCap, ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-12 relative overflow-hidden"
    >
      {/* Background gradient */}
      <div
        className="absolute top-[-30%] right-[-10%] w-[600px] h-[600px] rounded-full opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />
      <div
        className="absolute bottom-[-20%] left-[-10%] w-[400px] h-[400px] rounded-full opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, hsl(var(--accent)) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Badges */}
        <div className="flex flex-wrap gap-3 mb-8">
          <span className="px-3 py-1.5 text-xs font-medium bg-[hsl(var(--primary)/0.15)] text-[hsl(var(--primary))] rounded-full border border-[hsl(var(--primary)/0.3)]">
            Intelligence Analyst
          </span>
          <span className="px-3 py-1.5 text-xs font-medium bg-[hsl(var(--secondary))] text-[hsl(var(--muted-foreground))] rounded-full border border-[hsl(var(--border))]">
            Security Professional
          </span>
          <span className="px-3 py-1.5 text-xs font-medium bg-[hsl(var(--accent)/0.15)] text-[hsl(var(--accent))] rounded-full border border-[hsl(var(--accent)/0.3)]">
            OSINT Specialist
          </span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[hsl(var(--foreground))] mb-6 text-balance">
          Roshane Rodney
        </h1>

        {/* Description */}
        <p className="text-lg sm:text-xl text-[hsl(var(--muted-foreground))] max-w-2xl mb-10 leading-relaxed text-balance">
          Analyst with expertise in monitoring and assessing global risks for
          Fortune 500 clients. I transform complex geopolitical data into
          actionable intelligence that drives strategic decision-making.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 mb-12">
          <a
            href="#contact"
            className="px-6 py-3 text-base font-medium bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] rounded-lg hover:opacity-90 transition-all duration-200 hover:shadow-lg hover:shadow-[hsl(var(--primary)/0.25)]"
          >
            Get in Touch
          </a>
          <a
            href="#projects"
            className="px-6 py-3 text-base font-medium bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))] rounded-lg border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] transition-colors duration-200"
          >
            View Projects
          </a>
        </div>

        {/* Info row */}
        <div className="flex flex-wrap gap-6 text-sm text-[hsl(var(--muted-foreground))]">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-[hsl(var(--primary))]" />
            <span>St. Augustine, FL</span>
          </div>
          <div className="flex items-center gap-2">
            <Briefcase size={16} className="text-[hsl(var(--primary))]" />
            <span>Allied Universal</span>
          </div>
          <div className="flex items-center gap-2">
            <GraduationCap size={16} className="text-[hsl(var(--primary))]" />
            <span>Flagler College, BA Criminology</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#experience"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[hsl(var(--muted-foreground))] animate-bounce"
        aria-label="Scroll to experience"
      >
        <ChevronDown size={24} />
      </a>
    </section>
  );
}
