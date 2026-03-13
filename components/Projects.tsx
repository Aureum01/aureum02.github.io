"use client";

import { Folder, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "AI Geopolitical Report Generator",
    year: "2025",
    description:
      "Built a local AI workflow using Mistral and DuckDuckGo search to generate automated, country-level intelligence briefs. Produces structured forecasts and real-time publicly researched-based risk assessments.",
    tags: ["AI/ML", "Automation", "Intelligence", "Python"],
    featured: true,
  },
  {
    title: "Reddit Sentiment and Trend Analysis Tool",
    year: "2025",
    description:
      "Built a local AI analytics tool that gathers and analyzes Reddit data for sentiment, topic, and trend analysis. Supports geopolitical forecasting and early warning indicators.",
    tags: ["NLP", "Data Analytics", "OSINT", "Python"],
    featured: true,
  },
  {
    title: "CIA Factbook Data Integration Tools",
    year: "2025",
    description:
      "Created an open-source API and Excel VBA workflow that delivers structured access to CIA World Factbook data for use in forecasting models and country risk analysis.",
    tags: ["API Development", "Excel VBA", "Open Source", "Data Integration"],
  },
  {
    title: "State Department Travel Advisory API",
    year: "2025",
    description:
      "Engineered a machine-readable API for real-time U.S. State Department travel advisories to support risk assessment and forecasting.",
    tags: ["API Development", "Risk Assessment", "Real-time Data"],
  },
  {
    title: "Inventory System",
    year: "2023",
    description:
      "Built a simple inventory system to help track stock, reduce waste, and keep prep consistent during dishwashing shifts. Demonstrated initiative in solving real-world workplace problems.",
    tags: ["Software Development", "Process Automation", "Database"],
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-[hsl(var(--card)/0.3)]">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <span className="text-sm font-medium text-[hsl(var(--primary))] uppercase tracking-wider">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[hsl(var(--foreground))] mt-2">
            Featured Projects
          </h2>
          <p className="text-[hsl(var(--muted-foreground))] mt-4 max-w-xl">
            Intelligence tools and automation workflows built to solve real-world
            problems in geopolitical analysis and risk assessment.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`group p-6 rounded-xl border transition-all duration-300 flex flex-col h-full hover:border-[hsl(var(--primary)/0.5)] ${
                project.featured
                  ? "bg-[hsl(var(--primary)/0.05)] border-[hsl(var(--primary)/0.3)]"
                  : "bg-[hsl(var(--card))] border-[hsl(var(--border))]"
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      project.featured
                        ? "bg-[hsl(var(--primary)/0.2)]"
                        : "bg-[hsl(var(--secondary))]"
                    }`}
                  >
                    <Folder
                      size={20}
                      className={
                        project.featured
                          ? "text-[hsl(var(--primary))]"
                          : "text-[hsl(var(--muted-foreground))]"
                      }
                    />
                  </div>
                  {project.featured && (
                    <span className="px-2 py-0.5 text-xs font-medium bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] rounded-full">
                      Featured
                    </span>
                  )}
                </div>
                <span className="px-2.5 py-1 text-xs font-medium bg-[hsl(var(--secondary))] text-[hsl(var(--muted-foreground))] rounded-full">
                  {project.year}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-3 group-hover:text-[hsl(var(--primary))] transition-colors">
                {project.title}
              </h3>

              <p className="text-sm text-[hsl(var(--muted-foreground))] mb-4 flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs font-medium bg-[hsl(var(--secondary))] text-[hsl(var(--muted-foreground))] rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* GitHub link */}
        <div className="flex justify-center">
          <a
            href="https://github.com/Aureum01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-base font-medium bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))] rounded-lg border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] transition-colors"
          >
            View More on GitHub
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
