"use client";

import { Column, Row, Heading, Text, Card, Grid, Badge, Button, Icon } from "@once-ui-system/core";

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
    <section
      id="projects"
      style={{
        padding: "var(--spacing-3xl) var(--spacing-l)",
        background: "var(--surface-background)",
      }}
    >
      <Column maxWidth="l" gap="xl" style={{ margin: "0 auto" }}>
        <Column gap="m">
          <Text variant="label-default-s" onBackground="brand-strong">
            PORTFOLIO
          </Text>
          <Heading as="h2" variant="display-strong-l">
            Featured Projects
          </Heading>
          <Text
            variant="body-default-l"
            onBackground="neutral-weak"
            style={{ maxWidth: "600px" }}
          >
            Intelligence tools and automation workflows built to solve real-world
            problems in geopolitical analysis and risk assessment.
          </Text>
        </Column>

        <Grid columns="repeat(auto-fit, minmax(350px, 1fr))" gap="l">
          {projects.map((project) => (
            <Card
              key={project.title}
              padding="l"
              radius="l"
              border={project.featured ? "brand-medium" : "neutral-alpha-medium"}
              background={project.featured ? "brand-alpha-weak" : "surface-alpha-medium"}
              style={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
              }}
            >
              <Column gap="m" style={{ flex: 1 }}>
                <Row horizontal="space-between" vertical="start" gap="m">
                  <Row gap="s" vertical="center">
                    <div
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "var(--radius-m)",
                        background: project.featured
                          ? "var(--brand-alpha-medium)"
                          : "var(--neutral-alpha-medium)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon
                        name="folder"
                        size="s"
                        onBackground={project.featured ? "brand-strong" : "neutral-strong"}
                      />
                    </div>
                    {project.featured && (
                      <Badge variant="brand" size="s">
                        Featured
                      </Badge>
                    )}
                  </Row>
                  <Badge variant="neutral" size="s">
                    {project.year}
                  </Badge>
                </Row>

                <Heading as="h3" variant="heading-strong-m">
                  {project.title}
                </Heading>

                <Text variant="body-default-m" onBackground="neutral-weak">
                  {project.description}
                </Text>

                <Row gap="s" wrap style={{ marginTop: "auto", paddingTop: "var(--spacing-m)" }}>
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="neutral" size="s">
                      {tag}
                    </Badge>
                  ))}
                </Row>
              </Column>
            </Card>
          ))}
        </Grid>

        <Row horizontal="center" style={{ paddingTop: "var(--spacing-l)" }}>
          <Button
            href="https://github.com/Aureum01"
            variant="secondary"
            size="m"
            suffixIcon="arrowUpRight"
          >
            View More on GitHub
          </Button>
        </Row>
      </Column>
    </section>
  );
}
