"use client";

import { Search, Code, Users, Award } from "lucide-react";

const skillCategories = [
  {
    title: "Intelligence & Analysis",
    icon: Search,
    skills: [
      "Open Source Intelligence (OSINT)",
      "Geopolitical Risk Assessment",
      "Crisis Management",
      "Situational Reporting",
      "International Risk Assessment",
      "Research Intelligence",
    ],
  },
  {
    title: "Technical Skills",
    icon: Code,
    skills: [
      "Python",
      "SQL",
      "HTML/CSS/JavaScript",
      "Excel Automation",
      "AI Prompt Engineering",
      "Data Analytics",
    ],
  },
  {
    title: "Professional Skills",
    icon: Users,
    skills: [
      "Telecommunication",
      "Documentation",
      "Report Writing",
      "Cross-functional Collaboration",
      "Training & Supervision",
      "Process Improvement",
    ],
  },
];

const certifications = [
  {
    name: "911 Public Safety Telecommunicator Certification",
    status: "Expired 2021 - 2023",
  },
  {
    name: "HKS101A_4: U.S. Public Policy",
    status: "Social, Economic, and Foreign Policies",
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <span className="text-sm font-medium text-[hsl(var(--primary))] uppercase tracking-wider">
            Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[hsl(var(--foreground))] mt-2">
            Skills & Expertise
          </h2>
          <p className="text-[hsl(var(--muted-foreground))] mt-4 max-w-xl">
            A unique blend of intelligence analysis, technical proficiency, and
            security expertise developed through hands-on experience.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="group p-6 bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-xl hover:border-[hsl(var(--primary)/0.5)] transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-lg bg-[hsl(var(--primary)/0.15)] flex items-center justify-center">
                  <category.icon
                    size={24}
                    className="text-[hsl(var(--primary))]"
                  />
                </div>
                <h3 className="text-lg font-semibold text-[hsl(var(--foreground))]">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-medium bg-[hsl(var(--secondary))] text-[hsl(var(--muted-foreground))] rounded-full border border-[hsl(var(--border))]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Award size={24} className="text-[hsl(var(--primary))]" />
            <h3 className="text-xl font-semibold text-[hsl(var(--foreground))]">
              Certifications
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="p-4 bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-lg"
              >
                <p className="font-medium text-[hsl(var(--foreground))]">
                  {cert.name}
                </p>
                <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">
                  {cert.status}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
