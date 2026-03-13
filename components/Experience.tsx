"use client";

import { Column, Row, Heading, Text, Card, Badge } from "@once-ui-system/core";

const experiences = [
  {
    title: "Security Officer",
    company: "Allied Universal - World Golf Village Hilton Resort",
    location: "St. Augustine, FL",
    period: "November 2025 - Present",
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
    description: [
      "Produced structured reports and analytical assessments on global political, security, and environmental events affecting corporate assets across NOAM, EMEA, APAC, and LATAM",
      "Monitored and evaluated geopolitical, diplomatic, and crisis developments using OSINT platforms to inform crisis management",
      "Collaborated with cross-regional analysts to refine risk assessments and forecast frameworks supporting enterprise resilience",
      "Developed automated reporting workflows and prompt engineering to streamline intelligence reports and cut reporting time",
    ],
    tags: ["OSINT", "Risk Assessment", "Geopolitical Analysis", "AI Automation"],
    featured: true,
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
    <section
      id="experience"
      style={{
        padding: "var(--spacing-3xl) var(--spacing-l)",
        background: "var(--surface-background)",
      }}
    >
      <Column maxWidth="l" gap="xl" style={{ margin: "0 auto" }}>
        <Column gap="m">
          <Text variant="label-default-s" onBackground="brand-strong">
            CAREER PATH
          </Text>
          <Heading as="h2" variant="display-strong-l">
            Professional Experience
          </Heading>
          <Text
            variant="body-default-l"
            onBackground="neutral-weak"
            style={{ maxWidth: "600px" }}
          >
            From security operations to intelligence analysis, my career has been
            built on protecting assets and providing actionable insights.
          </Text>
        </Column>

        <Column gap="l">
          {experiences.map((exp, index) => (
            <Card
              key={index}
              padding="l"
              radius="l"
              border={exp.featured ? "brand-medium" : "neutral-alpha-medium"}
              background={exp.featured ? "brand-alpha-weak" : "surface-alpha-medium"}
            >
              <Column gap="m">
                <Row
                  horizontal="space-between"
                  vertical="start"
                  gap="m"
                  wrap
                >
                  <Column gap="xs">
                    <Row gap="s" vertical="center">
                      <Heading as="h3" variant="heading-strong-l">
                        {exp.title}
                      </Heading>
                      {exp.featured && (
                        <Badge variant="brand" size="s">
                          Featured
                        </Badge>
                      )}
                    </Row>
                    <Text variant="body-strong-m" onBackground="neutral-medium">
                      {exp.company}
                    </Text>
                    <Text variant="body-default-s" onBackground="neutral-weak">
                      {exp.location}
                    </Text>
                  </Column>
                  <Badge variant="neutral">{exp.period}</Badge>
                </Row>

                <Column as="ul" gap="xs" style={{ paddingLeft: "var(--spacing-m)" }}>
                  {exp.description.map((item, i) => (
                    <Text
                      as="li"
                      key={i}
                      variant="body-default-m"
                      onBackground="neutral-weak"
                    >
                      {item}
                    </Text>
                  ))}
                </Column>

                <Row gap="s" wrap style={{ paddingTop: "var(--spacing-xs)" }}>
                  {exp.tags.map((tag) => (
                    <Badge key={tag} variant="neutral" size="s">
                      {tag}
                    </Badge>
                  ))}
                </Row>
              </Column>
            </Card>
          ))}
        </Column>
      </Column>
    </section>
  );
}
