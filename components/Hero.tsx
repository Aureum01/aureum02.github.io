"use client";

import { Column, Row, Heading, Text, Button, Badge, Icon } from "@once-ui-system/core";

export function Hero() {
  return (
    <section
      id="about"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "var(--spacing-xl) var(--spacing-l)",
        paddingTop: "120px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background gradient effect */}
      <div
        style={{
          position: "absolute",
          top: "-50%",
          right: "-20%",
          width: "800px",
          height: "800px",
          background:
            "radial-gradient(circle, var(--brand-alpha-medium) 0%, transparent 70%)",
          filter: "blur(100px)",
          pointerEvents: "none",
        }}
      />

      <Column
        maxWidth="l"
        gap="xl"
        style={{ margin: "0 auto", position: "relative", zIndex: 1 }}
      >
        <Column gap="l">
          <Row gap="s" wrap>
            <Badge variant="brand">Intelligence Analyst</Badge>
            <Badge variant="neutral">Security Professional</Badge>
            <Badge variant="accent">OSINT Specialist</Badge>
          </Row>

          <Heading as="h1" variant="display-strong-xl" wrap="balance">
            Roshane Rodney
          </Heading>

          <Text
            variant="heading-default-l"
            onBackground="neutral-weak"
            wrap="balance"
            style={{ maxWidth: "700px" }}
          >
            Analyst with expertise in monitoring and assessing global risks for
            Fortune 500 clients. I transform complex geopolitical data into
            actionable intelligence that drives strategic decision-making.
          </Text>
        </Column>

        <Row gap="m" wrap>
          <Button href="#contact" size="l" variant="primary">
            Get in Touch
          </Button>
          <Button href="#projects" size="l" variant="secondary">
            View Projects
          </Button>
        </Row>

        <Row gap="l" wrap style={{ paddingTop: "var(--spacing-l)" }}>
          <Row gap="s" vertical="center">
            <Icon name="mapPin" size="s" onBackground="neutral-weak" />
            <Text variant="body-default-m" onBackground="neutral-weak">
              St. Augustine, FL
            </Text>
          </Row>
          <Row gap="s" vertical="center">
            <Icon name="briefcase" size="s" onBackground="neutral-weak" />
            <Text variant="body-default-m" onBackground="neutral-weak">
              Allied Universal
            </Text>
          </Row>
          <Row gap="s" vertical="center">
            <Icon name="graduationCap" size="s" onBackground="neutral-weak" />
            <Text variant="body-default-m" onBackground="neutral-weak">
              Flagler College, BA Criminology
            </Text>
          </Row>
        </Row>
      </Column>
    </section>
  );
}
