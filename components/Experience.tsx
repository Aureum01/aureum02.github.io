"use client";

import { Calendar, Building2 } from "lucide-react";

const experiences = [
  {
    title: "Security Officer",
    company: "Allied Universal - World Golf Village Hilton Resort",
    location: "St. Augustine, FL",
    period: "November 2025 - Present",
    current: true,
    description: [
      "Monitor incoming and outgoing vehicles and verify access",
      "Maintain clear communication with hotel staff and site management",
      "Report incidents and ensure a safe, orderly environment",
    ],
    tags: ["Access Control", "Communication", "Incident Reporting"],
  },
  {
    title: "Intelligence Analyst",
    company: "Allied Universal (Client-Embedded, Contract)",
    location: "Jacksonville, FL",
    period: "March 2025 - November 2025",
    featured: true,
    description: [
      "Produced structured reports and analytical assessments on global political, security, and environmental events affecting corporate assets across NOAM, EMEA, APAC, and LATAM",
      "Monitored and evaluated geopolitical, diplomatic, and crisis developments using OSINT platforms to inform crisis management",
      "Collaborated with cross-regional analysts to refine risk assessments and forecast frameworks supporting enterprise resilience",
      "Developed automated reporting workflows and prompt engineering to streamline intelligence reports and cut reporting time",
    ],
    tags: ["OSINT", "Risk Assessment", "Geopolitical Analysis", "AI Automation"],
  },
  {
    title: "Security Officer",
    company: "Allied Universal - Saint Augustine University of Health Sciences",
    location: "St. Augustine, FL",
    period: "June 2024 - March 2025",
    description: [
      "Provided security at multiple facilities during daytime and overnight shifts",
      "Executed safety and security procedures, site-specific policies, and emergency response activities",
      "Trained and supervised new security officers while assisting students, staff, and visitors",
    ],
    tags: ["Security Operations", "Training", "Emergency Response"],
  },
  {
    title: "Dishwasher",
    company: "San Sebastian Winery",
    location: "Saint Augustine, FL",
    period: "October 2020 - June 2024",
    description: [
      "Maintained a clean kitchen environment ensuring all dishes were cleaned promptly",
      "Assisted kitchen staff in a high-intensity work environment",
      "Developed an inventory system application for better productivity and efficiency",
    ],
    tags: ["Operations", "Software Development", "Process Improvement"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-[hsl(var(--card)/0.3)]">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <span className="text-sm font-medium text-[hsl(var(--primary))] uppercase tracking-wider">
            Career Path
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[hsl(var(--foreground))] mt-2">
            Professional Experience
          </h2>
          <p className="text-[hsl(var(--muted-foreground))] mt-4 max-w-xl">
            From security operations to intelligence analysis, my career has been
            built on protecting assets and providing actionable insights.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-[hsl(var(--border))]" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-8 md:pl-20">
                {/* Timeline dot */}
                <div
                  className={`absolute left-0 md:left-8 -translate-x-1/2 w-3 h-3 rounded-full border-2 ${
                    exp.current || exp.featured
                      ? "bg-[hsl(var(--primary))] border-[hsl(var(--primary))]"
                      : "bg-[hsl(var(--background))] border-[hsl(var(--muted-foreground))]"
                  }`}
                />

                {/* Card */}
                <div
                  className={`group p-6 rounded-xl border transition-all duration-300 hover:border-[hsl(var(--primary)/0.5)] ${
                    exp.featured
                      ? "bg-[hsl(var(--primary)/0.05)] border-[hsl(var(--primary)/0.3)]"
                      : "bg-[hsl(var(--card))] border-[hsl(var(--border))]"
                  }`}
                >
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-semibold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors">
                          {exp.title}
                        </h3>
                        {exp.featured && (
                          <span className="px-2 py-0.5 text-xs font-medium bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] rounded-full">
                            Featured
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-[hsl(var(--muted-foreground))]">
                        <Building2 size={14} />
                        <span className="text-sm">{exp.company}</span>
                      </div>
                      <p className="text-sm text-[hsl(var(--muted-foreground))] mt-0.5">
                        {exp.location}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))] bg-[hsl(var(--secondary))] px-3 py-1 rounded-full">
                      <Calendar size={14} />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <ul className="space-y-2 mb-4">
                    {exp.description.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-[hsl(var(--muted-foreground))]"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[hsl(var(--primary))] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs font-medium bg-[hsl(var(--secondary))] text-[hsl(var(--muted-foreground))] rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
