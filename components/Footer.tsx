"use client";

import { Column, Row, Text, IconButton } from "@once-ui-system/core";

const socialLinks = [
  {
    icon: "linkedin",
    href: "https://www.linkedin.com/in/roshane-rodney-563638228",
    label: "LinkedIn",
  },
  {
    icon: "github",
    href: "https://github.com/Aureum01",
    label: "GitHub",
  },
  {
    icon: "mail",
    href: "mailto:roshanerodney@gmail.com",
    label: "Email",
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        padding: "var(--spacing-xl) var(--spacing-l)",
        borderTop: "1px solid var(--neutral-border-medium)",
        background: "var(--surface-background)",
      }}
    >
      <Column maxWidth="l" gap="l" style={{ margin: "0 auto" }}>
        <Row
          horizontal="space-between"
          vertical="center"
          gap="m"
          wrap
        >
          <Column gap="xs">
            <Text variant="heading-strong-m" onBackground="brand-strong">
              Roshane Rodney
            </Text>
            <Text variant="body-default-s" onBackground="neutral-weak">
              Intelligence Analyst & Security Professional
            </Text>
          </Column>

          <Row gap="s">
            {socialLinks.map((link) => (
              <IconButton
                key={link.label}
                icon={link.icon as any}
                href={link.href}
                variant="ghost"
                size="m"
                aria-label={link.label}
              />
            ))}
          </Row>
        </Row>

        <Row
          horizontal="space-between"
          vertical="center"
          gap="m"
          wrap
          style={{
            paddingTop: "var(--spacing-m)",
            borderTop: "1px solid var(--neutral-alpha-weak)",
          }}
        >
          <Text variant="body-default-s" onBackground="neutral-weak">
            {currentYear} Roshane Rodney. All rights reserved.
          </Text>
          <Text variant="body-default-s" onBackground="neutral-weak">
            St. Augustine, FL
          </Text>
        </Row>
      </Column>
    </footer>
  );
}
