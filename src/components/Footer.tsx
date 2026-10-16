import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        background: "#f0ebe3",
        borderTop: "1px solid #d4cec5",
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
                  border: "2px solid #b5724a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                  fontWeight: 800,
                  color: "#b5724a",
                }}
              >
                KF
              </div>
              <span style={{ fontSize: "15px", fontWeight: 700, color: "#1c1917" }}>KUDIYAROV FACTORY</span>
            </div>
            <p style={{ fontSize: "14px", color: "#7a7068", lineHeight: 1.7, maxWidth: "240px" }}>
              6 лет производим мебель в Алматы. Собственный цех 1000 м², 30 мастеров. Без ДСП и МДФ.
            </p>
            <div style={{ display: "flex", gap: "12px", marginTop: "1.25rem" }}>
              <a
                href="https://www.instagram.com/kudiyarovfactory/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "8px",
                  border: "1px solid #d4cec5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#7a7068",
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
                  border: "1px solid #d4cec5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#7a7068",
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
            <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>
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
                  color: "#7a7068",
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
            <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>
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
                  color: "#7a7068",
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
            <h3 style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem" }}>
              Контакты
            </h3>
            <p style={{ fontSize: "14px", color: "#7a7068", marginBottom: "0.5rem" }}>
              просп. Абая, 165/2, блок 12
            </p>
            <p style={{ fontSize: "14px", color: "#7a7068", marginBottom: "0.5rem" }}>ЖК O'NER, 1 этаж, Алматы</p>
            <p style={{ fontSize: "14px", color: "#7a7068", marginBottom: "0.5rem" }}>Пн–Вс: 10:00–18:30</p>
            <a
              href="https://wa.me/77470930000"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                marginTop: "0.75rem",
                background: "#b5724a",
                color: "#faf8f5",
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
            borderTop: "1px solid #d4cec5",
            paddingTop: "1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap", justifyContent: "center" }}>
            <span style={{ fontSize: "13px", color: "#7a7068" }}>⭐ 5.0/5</span>
            <span style={{ fontSize: "13px", color: "#a09890" }}>·</span>
            <span style={{ fontSize: "13px", color: "#7a7068" }}>126 отзывов на 2GIS</span>
            <span style={{ fontSize: "13px", color: "#a09890" }}>·</span>
            <span style={{ fontSize: "13px", color: "#7a7068" }}>195 000 подписчиков в Instagram</span>
            <span style={{ fontSize: "13px", color: "#a09890" }}>·</span>
            <span style={{ fontSize: "13px", color: "#7a7068" }}>6 лет на рынке · 5000+ клиентов</span>
          </div>
          <p style={{ fontSize: "12px", color: "#a09890" }}>
            © {year} Kudiyarov Factory. Производство мебели на заказ, Алматы, Казахстан.
          </p>
        </div>
      </div>
    </footer>
  );
}
