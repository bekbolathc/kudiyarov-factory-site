import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        background: "#0a0a14",
        borderTop: "1px solid #2a2a4a",
        padding: "4rem 1.5rem 2rem",
        marginTop: "auto",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "3rem",
            marginBottom: "3rem",
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1rem" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "2px solid #c9a84c",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                  fontWeight: 800,
                  color: "#c9a84c",
                }}
              >
                KF
              </div>
              <span style={{ fontSize: "15px", fontWeight: 700, color: "#f0eeea" }}>KUDIYAROV FACTORY</span>
            </div>
            <p style={{ fontSize: "14px", color: "#8a92a8", lineHeight: 1.7, maxWidth: "240px" }}>
              Производим диваны, кровати и матрасы под заказ в Алматы. Собственный цех.
            </p>
            <div style={{ display: "flex", gap: "12px", marginTop: "1.25rem" }}>
              <a
                href="https://www.instagram.com/kudiyarov.mebel"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "8px",
                  border: "1px solid #2a2a4a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#8a92a8",
                  textDecoration: "none",
                  fontSize: "16px",
                  transition: "all 0.2s",
                }}
                aria-label="Instagram"
              >
                IG
              </a>
              <a
                href="https://wa.me/77470930000"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "8px",
                  border: "1px solid #2a2a4a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#8a92a8",
                  textDecoration: "none",
                  fontSize: "16px",
                  transition: "all 0.2s",
                }}
                aria-label="WhatsApp"
              >
                WA
              </a>
            </div>
          </div>

          {/* Каталог */}
          <div>
            <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#c9a84c", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Каталог
            </h3>
            {[
              { href: "/divany", label: "Диваны" },
              { href: "/krovati", label: "Кровати" },
              { href: "/matrasy", label: "Матрасы" },
              { href: "/portfolio", label: "Портфолио" },
              { href: "/tseh", label: "Наш цех" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                style={{
                  display: "block",
                  fontSize: "14px",
                  color: "#8a92a8",
                  textDecoration: "none",
                  marginBottom: "0.5rem",
                  transition: "color 0.2s",
                }}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Компания */}
          <div>
            <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#c9a84c", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Компания
            </h3>
            {[
              { href: "/otzyvy", label: "Отзывы клиентов" },
              { href: "/almaty", label: "Алматы" },
              { href: "/astana", label: "Астана" },
              { href: "/blog", label: "Блог" },
              { href: "/kontakty", label: "Контакты" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                style={{
                  display: "block",
                  fontSize: "14px",
                  color: "#8a92a8",
                  textDecoration: "none",
                  marginBottom: "0.5rem",
                  transition: "color 0.2s",
                }}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Контакты */}
          <div>
            <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#c9a84c", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Контакты
            </h3>
            <p style={{ fontSize: "14px", color: "#8a92a8", marginBottom: "0.5rem" }}>
              просп. Абая, 165/2, блок 12
            </p>
            <p style={{ fontSize: "14px", color: "#8a92a8", marginBottom: "0.5rem" }}>ЖК O'NER, 1 этаж, Алматы</p>
            <p style={{ fontSize: "14px", color: "#8a92a8", marginBottom: "0.5rem" }}>Пн–Вс: 10:00–20:00</p>
            <a
              href="https://wa.me/77470930000"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                marginTop: "0.75rem",
                background: "#c9a84c",
                color: "#0a0a14",
                padding: "10px 18px",
                borderRadius: "8px",
                fontSize: "13px",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid #2a2a4a",
            paddingTop: "1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <span style={{ fontSize: "13px", color: "#8a92a8" }}>⭐ 4.8/5</span>
            <span style={{ fontSize: "13px", color: "#4a4a6a" }}>·</span>
            <span style={{ fontSize: "13px", color: "#8a92a8" }}>109 оценок на 2GIS</span>
          </div>
          <p style={{ fontSize: "12px", color: "#4a4a6a" }}>
            © {year} Kudiyarov Factory. Производство мебели на заказ, Алматы, Казахстан.
          </p>
        </div>
      </div>
    </footer>
  );
}
