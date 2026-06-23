"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const links = [
  { href: "/divany", label: "Диваны" },
  { href: "/krovati", label: "Кровати" },
  { href: "/matrasy", label: "Матрасы" },
  { href: "/portfolio", label: "Портфолио" },
  { href: "/tseh", label: "Цех" },
  { href: "/otzyvy", label: "Отзывы" },
  { href: "/kontakty", label: "Контакты" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s ease",
        background: scrolled
          ? "rgba(15,15,26,0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #2a2a4a" : "none",
      }}
    >
      <nav
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 1.5rem",
          height: "72px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
          <div
            style={{
              width: "38px",
              height: "38px",
              borderRadius: "50%",
              border: "2px solid #c9a84c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "14px",
              fontWeight: 800,
              color: "#c9a84c",
              letterSpacing: "-0.5px",
            }}
          >
            KF
          </div>
          <span
            style={{
              fontSize: "16px",
              fontWeight: 700,
              color: "#f0eeea",
              letterSpacing: "0.02em",
            }}
          >
            KUDIYAROV
          </span>
        </Link>

        {/* Desktop links */}
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}
          className="hidden md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                fontSize: "14px",
                fontWeight: 500,
                color: "#8a92a8",
                textDecoration: "none",
                transition: "color 0.2s",
                letterSpacing: "0.02em",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#c9a84c")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#8a92a8")}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20узнать%20о%20вашей%20мебели."
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#c9a84c",
              color: "#0a0a14",
              padding: "10px 22px",
              borderRadius: "8px",
              fontSize: "14px",
              fontWeight: 700,
              textDecoration: "none",
              letterSpacing: "0.02em",
              transition: "all 0.2s",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#e8c56a";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#c9a84c";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Получить прайс
          </a>
        </div>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "8px",
            display: "flex",
            flexDirection: "column",
            gap: "5px",
          }}
          aria-label="Меню"
        >
          <span style={{ display: "block", width: "22px", height: "2px", background: "#f0eeea", transition: "all 0.3s", transform: open ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
          <span style={{ display: "block", width: "22px", height: "2px", background: "#f0eeea", opacity: open ? 0 : 1, transition: "all 0.3s" }} />
          <span style={{ display: "block", width: "22px", height: "2px", background: "#f0eeea", transition: "all 0.3s", transform: open ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            background: "rgba(15,15,26,0.98)",
            borderTop: "1px solid #2a2a4a",
            padding: "1rem 1.5rem 1.5rem",
          }}
          className="md:hidden"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                display: "block",
                padding: "0.75rem 0",
                fontSize: "16px",
                fontWeight: 500,
                color: "#f0eeea",
                textDecoration: "none",
                borderBottom: "1px solid #2a2a4a",
              }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20узнать%20о%20вашей%20мебели."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            style={{
              display: "block",
              marginTop: "1rem",
              background: "#c9a84c",
              color: "#0a0a14",
              padding: "14px 24px",
              borderRadius: "8px",
              fontSize: "15px",
              fontWeight: 700,
              textDecoration: "none",
              textAlign: "center",
            }}
          >
            Написать в WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
