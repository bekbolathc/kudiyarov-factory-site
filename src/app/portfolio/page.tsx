import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Портфолио — Работы Kudiyarov Factory, Алматы",
  description:
    "Портфолио выполненных работ Kudiyarov Factory: диваны, кровати и матрасы на заказ в Алматы. Смотрите реализованные проекты и вдохновляйтесь для своего заказа.",
  alternates: { canonical: "https://kudiyarov.kz/portfolio" },
};

const projects = [
  { category: "Диваны", title: "Угловой диван в велюре", desc: "Угловой диван серого велюра, 300×200 см. Алматы, микрорайон Алмагуль", price: "от 350 000 KZT" },
  { category: "Кровати", title: "Кровать с мягким изголовьем", desc: "Двуспальная кровать 160×200, изголовье в экокоже бежевого цвета", price: "от 280 000 KZT" },
  { category: "Диваны", title: "Прямой диван в рогожке", desc: "Прямой диван с раскладным механизмом, рогожка темно-синяя", price: "от 250 000 KZT" },
  { category: "Матрасы", title: "Ортопедический матрас 200×200", desc: "Беспружинный матрас с кокосовой койрой и слоем memory foam", price: "от 100 000 KZT" },
  { category: "Кровати", title: "Кровать с подъёмным механизмом", desc: "180×200, механизм газлифт, обивка велюр зелёный", price: "от 300 000 KZT" },
  { category: "Диваны", title: "Модульный диван-трансформер", desc: "5-секционный модульный диван, возможность перекомпоновки", price: "от 500 000 KZT" },
];

const categories = ["Все", "Диваны", "Кровати", "Матрасы"];

export default function PortfolioPage() {
  return (
    <>
      <Nav />
      <WhatsAppButton />

      {/* Hero */}
      <section style={{ padding: "6rem 1.5rem 4rem", background: "#ffffff" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <nav style={{ fontSize: "13px", color: "#b0b0b0", marginBottom: "2rem" }}>
            <Link href="/" style={{ color: "#6b6b6b", textDecoration: "none" }}>Главная</Link>
            {" / "}
            <span style={{ color: "#d43b32" }}>Портфолио</span>
          </nav>

          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#1a1a1a",
              marginBottom: "1.25rem",
              lineHeight: 1.1,
            }}
          >
            Портфолио работ
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#6b6b6b", lineHeight: 1.7, maxWidth: "540px", marginBottom: "2rem" }}>
            Выполненные заказы Kudiyarov Factory. Каждый проект — уникальный диван, кровать или матрас, созданный по меркам клиента.
          </p>

          {/* Category tabs */}
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <div
                key={cat}
                style={{
                  padding: "8px 16px",
                  borderRadius: "100px",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  background: cat === "Все" ? "#d43b32" : "rgba(212,59,50,0.06)",
                  color: cat === "Все" ? "#fafafa" : "#6b6b6b",
                  border: cat === "Все" ? "none" : "1px solid #e0e0e0",
                }}
              >
                {cat}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects grid */}
      <section style={{ padding: "2rem 1.5rem 6rem", background: "#ffffff" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.5rem" }}>
            {projects.map((p) => (
              <div
                key={p.title}
                style={{
                  background: "#f0f0f0",
                  borderRadius: "16px",
                  border: "1px solid #e0e0e0",
                  overflow: "hidden",
                }}
              >
                {/* Image placeholder */}
                <div
                  style={{
                    height: "220px",
                    background: "linear-gradient(135deg, #f5f5f5, #f0f0f0)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "4rem",
                    borderBottom: "1px solid #e0e0e0",
                  }}
                >
                  {p.category === "Диваны" ? "🛋️" : p.category === "Кровати" ? "🛏️" : "💤"}
                </div>
                <div style={{ padding: "1.5rem" }}>
                  <div
                    style={{
                      display: "inline-flex",
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "#d43b32",
                      background: "rgba(212,59,50,0.06)",
                      border: "1px solid rgba(212,59,50,0.15)",
                      borderRadius: "100px",
                      padding: "3px 10px",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {p.category}
                  </div>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#1a1a1a", marginBottom: "0.5rem" }}>{p.title}</h3>
                  <p style={{ fontSize: "13px", color: "#6b6b6b", lineHeight: 1.6, marginBottom: "1rem" }}>{p.desc}</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "13px", fontWeight: 700, color: "#d43b32" }}>{p.price}</span>
                    <a
                      href="https://wa.me/77470930000"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: "12px", color: "#d43b32", textDecoration: "none", fontWeight: 600 }}
                    >
                      Хочу такое &rarr;
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Instagram CTA */}
          <div
            style={{
              marginTop: "3rem",
              background: "#f0f0f0",
              borderRadius: "16px",
              border: "1px solid rgba(212,59,50,0.15)",
              padding: "2rem",
              textAlign: "center",
            }}
          >
            <p style={{ fontSize: "16px", color: "#1a1a1a", marginBottom: "0.5rem", fontWeight: 700 }}>
              Смотрите больше работ в Instagram
            </p>
            <p style={{ fontSize: "14px", color: "#6b6b6b", marginBottom: "1.5rem" }}>
              28 800+ подписчиков, 306 публикаций с готовыми работами
            </p>
            <a
              href="https://www.instagram.com/kudiyarov.mebel"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                border: "1px solid #d43b32",
                color: "#d43b32",
                padding: "12px 24px",
                borderRadius: "8px",
                fontWeight: 600,
                fontSize: "14px",
                textDecoration: "none",
              }}
            >
              @kudiyarov.mebel в Instagram
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 1.5rem", background: "#f5f5f5", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 800, color: "#1a1a1a", marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            Закажите свой проект
          </h2>
          <p style={{ fontSize: "15px", color: "#6b6b6b", lineHeight: 1.7, marginBottom: "2rem" }}>
            Понравилась работа? Опишите свой проект в WhatsApp — реализуем по вашим меркам.
          </p>
          <a
            href="https://wa.me/77470930000?text=Здравствуйте!%20Видел%20ваше%20портфолио.%20Хочу%20заказать%20мебель."
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "#d43b32",
              color: "#ffffff",
              padding: "16px 36px",
              borderRadius: "10px",
              fontWeight: 700,
              fontSize: "16px",
              textDecoration: "none",
            }}
          >
            Написать в WhatsApp
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
