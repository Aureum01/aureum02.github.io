"use client";

import { Column, Row, Heading, Text, Card, Button, Icon } from "@once-ui-system/core";

const contactLinks = [
  {
    icon: "mail",
    label: "Email",
    value: "roshanerodney@gmail.com",
    href: "mailto:roshanerodney@gmail.com",
  },
  {
    icon: "phone",
    label: "Phone",
    value: "(754) 204-8012",
    href: "tel:+17542048012",
  },
  {
    icon: "linkedin",
    label: "LinkedIn",
    value: "roshane-rodney",
    href: "https://www.linkedin.com/in/roshane-rodney-563638228",
  },
  {
    icon: "github",
    label: "GitHub",
    value: "Aureum01",
    href: "https://github.com/Aureum01",
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "var(--spacing-3xl) var(--spacing-l)",
        background: "var(--background-page)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background gradient effect */}
      <div
        style={{
          position: "absolute",
          bottom: "-30%",
          left: "-10%",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, var(--accent-alpha-medium) 0%, transparent 70%)",
          filter: "blur(100px)",
          pointerEvents: "none",
        }}
      />

      <Column
        maxWidth="l"
        gap="xl"
        style={{ margin: "0 auto", position: "relative", zIndex: 1 }}
      >
        <Column gap="m" horizontal="center" style={{ textAlign: "center" }}>
          <Text variant="label-default-s" onBackground="brand-strong">
            GET IN TOUCH
          </Text>
          <Heading as="h2" variant="display-strong-l">
            Let's Connect
          </Heading>
          <Text
            variant="body-default-l"
            onBackground="neutral-weak"
            style={{ maxWidth: "600px" }}
          >
            I'm always open to discussing new opportunities, collaborations, or
            just having a conversation about intelligence analysis and security.
          </Text>
        </Column>

        <Card
          padding="xl"
          radius="xl"
          border="neutral-alpha-medium"
          background="surface-alpha-medium"
          style={{ maxWidth: "700px", margin: "0 auto", width: "100%" }}
        >
          <Column gap="l">
            <Row
              gap="l"
              wrap
              horizontal="center"
              style={{ justifyContent: "space-around" }}
            >
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  style={{
                    textDecoration: "none",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "var(--spacing-s)",
                    padding: "var(--spacing-m)",
                    borderRadius: "var(--radius-m)",
                    transition: "background 0.2s ease",
                    minWidth: "120px",
                  }}
                >
                  <div
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "var(--radius-full)",
                      background: "var(--brand-alpha-medium)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon
                      name={link.icon as any}
                      size="m"
                      onBackground="brand-strong"
                    />
                  </div>
                  <Column gap="2xs" horizontal="center">
                    <Text variant="label-default-s" onBackground="neutral-weak">
                      {link.label}
                    </Text>
                    <Text variant="body-strong-s" onBackground="neutral-strong">
                      {link.value}
                    </Text>
                  </Column>
                </a>
              ))}
            </Row>

            <Row horizontal="center" style={{ paddingTop: "var(--spacing-m)" }}>
              <Button
                href="mailto:roshanerodney@gmail.com"
                variant="primary"
                size="l"
                prefixIcon="mail"
              >
                Send Me an Email
              </Button>
            </Row>
          </Column>
        </Card>
      </Column>
    </section>
  );
}
