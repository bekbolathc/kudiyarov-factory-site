import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Контакты — Kudiyarov Factory, Алматы",
  description:
    "Контакты Kudiyarov Factory в Алматы. Шоурум: ЖК O'NER, просп. Абая 165/2. WhatsApp: +7 747 093 00 00. Режим работы: ежедневно 10:00–20:00.",
  alternates: { canonical: "https://kudiyarov.kz/kontakty" },
  openGraph: {
    title: "Контакты | Kudiyarov Factory Алматы",
    description: "Шоурум: просп. Абая 165/2. Ежедневно 10:00–20:00. WhatsApp: +7 747 093 00 00.",
    url: "https://kudiyarov.kz/kontakty",
  },
};

export default function KontaktyPage() {
  return (
    <>
      <Nav />
      <WhatsAppButton />

      {/* Hero */}
      <section style={{ padding: "6rem 1.5rem 4rem", background: "#faf8f5" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <nav style={{ fontSize: "13px", color: "#a09890", marginBottom: "2rem" }}>
            <Link href="/" style={{ color: "#7a7068", textDecoration: "none" }}>Главная</Link>
            {" / "}
            <span style={{ color: "#b5724a" }}>Контакты</span>
          </nav>

          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#1c1917",
              marginBottom: "1rem",
              lineHeight: 1.1,
            }}
          >
            Контакты и адрес
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#7a7068", lineHeight: 1.7, maxWidth: "500px" }}>
            Приходите в шоурум или напишите в WhatsApp — ответим за 5 минут.
          </p>
        </div>
      </section>

      {/* Contacts */}
      <section style={{ padding: "3rem 1.5rem 6rem", background: "#faf8f5" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>

            {/* Contact info */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {[
                {
                  icon: "📍",
                  title: "Адрес шоурума",
                  lines: [
                    "ЖК O'NER, просп. Абая 165/2",
                    "блок 12, 1 этаж",
                    "Алматы, Казахстан",
                  ],
                },
                {
                  icon: "🕐",
                  title: "Режим работы",
                  lines: [
                    "Понедельник — Воскресенье",
                    "10:00 — 18:30",
                    "Без выходных",
                  ],
                },
                {
                  icon: "📱",
                  title: "WhatsApp",
                  lines: ["+7 747 093 00 00"],
                  link: "https://wa.me/77470930000",
                },
                {
                  icon: "📸",
                  title: "Instagram",
                  lines: ["@kudiyarovfactory · 195 000 подписчиков"],
                  link: "https://www.instagram.com/kudiyarovfactory/",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  style={{
                    background: "#e8e2d9",
                    borderRadius: "14px",
                    border: "1px solid #d4cec5",
                    padding: "1.5rem",
                    display: "flex",
                    gap: "1rem",
                    alignItems: "flex-start",
                  }}
                >
                  <span style={{ fontSize: "1.5rem", flexShrink: 0 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontSize: "12px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.5rem" }}>{item.title}</div>
                    {item.lines.map((line) => (
                      item.link ? (
                        <a
                          key={line}
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ display: "block", fontSize: "15px", color: "#1c1917", textDecoration: "none", marginBottom: "2px" }}
                        >
                          {line}
                        </a>
                      ) : (
                        <div key={line} style={{ fontSize: "15px", color: "#1c1917", marginBottom: "2px" }}>{line}</div>
                      )
                    ))}
                  </div>
                </div>
              ))}

              <a
                href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20узнать%20о%20вашей%20мебели."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  background: "#b5724a",
                  color: "#faf8f5",
                  padding: "16px 28px",
                  borderRadius: "12px",
                  fontWeight: 700,
                  fontSize: "16px",
                  textDecoration: "none",
                }}
              >
                Написать в WhatsApp
              </a>
            </div>

            {/* Map placeholder */}
            <div>
              <div
                style={{
                  background: "#e8e2d9",
                  borderRadius: "16px",
                  border: "1px solid #d4cec5",
                  overflow: "hidden",
                  height: "420px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "1rem",
                  textAlign: "center",
                  padding: "2rem",
                }}
              >
                <span style={{ fontSize: "3rem" }}>🗺️</span>
                <div style={{ fontSize: "16px", fontWeight: 700, color: "#1c1917" }}>ЖК O&apos;NER, просп. Абая 165/2</div>
                <div style={{ fontSize: "14px", color: "#7a7068" }}>блок 12, 1 этаж, Алматы</div>
                <a
                  href="https://2gis.kz/almaty/firm/70000001081095857"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    border: "1px solid #b5724a",
                    color: "#b5724a",
                    padding: "10px 20px",
                    borderRadius: "8px",
                    fontWeight: 600,
                    fontSize: "14px",
                    textDecoration: "none",
                    marginTop: "0.5rem",
                  }}
                >
                  Открыть на 2GIS &rarr;
                </a>
              </div>

              {/* 2GIS rating */}
              <div
                style={{
                  marginTop: "1rem",
                  background: "#e8e2d9",
                  borderRadius: "12px",
                  border: "1px solid rgba(181,114,74,0.12)",
                  padding: "1.25rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                }}
              >
                <div style={{ fontSize: "2rem", fontWeight: 800, color: "#b5724a" }}>5.0</div>
                <div>
                  <div style={{ color: "#b5724a", fontSize: "1rem", letterSpacing: "2px" }}>&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                  <div style={{ fontSize: "12px", color: "#7a7068" }}>126 отзывов на 2GIS</div>
                </div>
                <a
                  href="https://2gis.kz/almaty/firm/70000001081095857/tab/reviews"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ marginLeft: "auto", fontSize: "13px", color: "#b5724a", textDecoration: "none", fontWeight: 600 }}
                >
                  Читать отзывы &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
