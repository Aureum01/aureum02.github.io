"use client";

import { Column, Row, Heading, Text, Card, Grid, Badge, Icon } from "@once-ui-system/core";

const skillCategories = [
  {
    title: "Intelligence & Analysis",
    icon: "search",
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
    icon: "code",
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
    icon: "users",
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
    <section
      id="skills"
      style={{
        padding: "var(--spacing-3xl) var(--spacing-l)",
        background: "var(--background-page)",
      }}
    >
      <Column maxWidth="l" gap="xl" style={{ margin: "0 auto" }}>
        <Column gap="m">
          <Text variant="label-default-s" onBackground="brand-strong">
            CAPABILITIES
          </Text>
          <Heading as="h2" variant="display-strong-l">
            Skills & Expertise
          </Heading>
          <Text
            variant="body-default-l"
            onBackground="neutral-weak"
            style={{ maxWidth: "600px" }}
          >
            A unique blend of intelligence analysis, technical proficiency, and
            security expertise developed through hands-on experience.
          </Text>
        </Column>

        <Grid columns="repeat(auto-fit, minmax(300px, 1fr))" gap="l">
          {skillCategories.map((category) => (
            <Card
              key={category.title}
              padding="l"
              radius="l"
              border="neutral-alpha-medium"
              background="surface-alpha-medium"
            >
              <Column gap="m">
                <Row gap="m" vertical="center">
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "var(--radius-m)",
                      background: "var(--brand-alpha-medium)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon
                      name={category.icon as any}
                      size="m"
                      onBackground="brand-strong"
                    />
                  </div>
                  <Heading as="h3" variant="heading-strong-m">
                    {category.title}
                  </Heading>
                </Row>
                <Row gap="s" wrap>
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="neutral" size="s">
                      {skill}
                    </Badge>
                  ))}
                </Row>
              </Column>
            </Card>
          ))}
        </Grid>

        <Column gap="m" style={{ paddingTop: "var(--spacing-l)" }}>
          <Heading as="h3" variant="heading-strong-l">
            Certifications
          </Heading>
          <Row gap="m" wrap>
            {certifications.map((cert) => (
              <Card
                key={cert.name}
                padding="m"
                radius="m"
                border="neutral-alpha-medium"
                background="surface-alpha-weak"
              >
                <Column gap="xs">
                  <Text variant="body-strong-m">{cert.name}</Text>
                  <Text variant="body-default-s" onBackground="neutral-weak">
                    {cert.status}
                  </Text>
                </Column>
              </Card>
            ))}
          </Row>
        </Column>
      </Column>
    </section>
  );
}
