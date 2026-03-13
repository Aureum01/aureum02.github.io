"use client";

import { Row, Text, Button, IconButton } from "@once-ui-system/core";
import { useState } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "var(--surface-background)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid var(--neutral-border-medium)",
      }}
    >
      <Row
        paddingX="l"
        paddingY="m"
        horizontal="space-between"
        vertical="center"
        maxWidth="l"
        style={{ margin: "0 auto" }}
      >
        <Text variant="heading-strong-m" onBackground="brand-strong">
          RR
        </Text>

        {/* Desktop Nav */}
        <Row gap="l" hide="s">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                textDecoration: "none",
                color: "var(--neutral-on-background-strong)",
                fontSize: "14px",
                fontWeight: 500,
                transition: "color 0.2s ease",
              }}
            >
              {link.label}
            </a>
          ))}
        </Row>

        <Row gap="m" vertical="center">
          <Button
            href="https://www.linkedin.com/in/roshane-rodney-563638228"
            size="s"
            variant="secondary"
            hide="s"
          >
            Connect
          </Button>
          <IconButton
            icon="menu"
            variant="ghost"
            size="m"
            show="s"
            onClick={() => setMobileOpen(!mobileOpen)}
          />
        </Row>
      </Row>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "var(--surface-background)",
            backdropFilter: "blur(16px)",
            borderBottom: "1px solid var(--neutral-border-medium)",
            padding: "var(--spacing-l)",
            display: "flex",
            flexDirection: "column",
            gap: "var(--spacing-m)",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              style={{
                textDecoration: "none",
                color: "var(--neutral-on-background-strong)",
                fontSize: "16px",
                fontWeight: 500,
                padding: "var(--spacing-s) 0",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
