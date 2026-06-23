import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Кровати на Заказ в Алматы — Двуспальные с Подъёмным Механизмом",
  description:
    "Производим кровати на заказ в Алматы: двуспальные, с подъёмным механизмом, мягким изголовьем. Собственный цех. Гарантия 3 года. От 200 000 KZT.",
  keywords: ["кровати алматы", "кровать на заказ алматы", "двуспальная кровать алматы", "кровать с подъёмным механизмом алматы"],
  alternates: { canonical: "https://kudiyarov.kz/krovati" },
  openGraph: {
    title: "Кровати на Заказ в Алматы | Kudiyarov Factory",
    description: "Двуспальные кровати с подъёмным механизмом. Собственный цех, гарантия 3 года.",
    url: "https://kudiyarov.kz/krovati",
  },
};

const types = [
  {
    title: "С подъёмным механизмом",
    desc: "Практичный выбор: встроенный ящик для хранения постельных принадлежностей. Газлифтный механизм открывается одним движением.",
    price: "от 250 000 KZT",
    features: ["Газлифтный механизм", "Вместительный ящик", "Усиленный каркас", "Любой размер"],
  },
  {
    title: "Двуспальные (каркасные)",
    desc: "Классические кровати с деревянным каркасом из массива. Идеально сочетаются с ортопедическими матрасами нашего производства.",
    price: "от 200 000 KZT",
    features: ["Каркас из массива", "Усиленные ламели", "Без механизма", "Лаконичный дизайн"],
  },
  {
    title: "С мягким изголовьем",
    desc: "Кровати с мягким изголовьем, обитым в ткань на выбор. Создадут уютную и стильную атмосферу в спальне.",
    price: "от 280 000 KZT",
    features: ["Обивка тканью на выбор", "Высокое/низкое изголовье", "Кнопочное или бесшовное", "Любая конфигурация"],
  },
];

export default function KrovatiPage() {
  return (
    <>
      <Nav />
      <WhatsAppButton />

      {/* Hero */}
      <section
        style={{
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          padding: "6rem 1.5rem 4rem",
          background: "#faf8f5",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(181,114,74,0.05) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ maxWidth: "1280px", margin: "0 auto", width: "100%" }}>
          <nav style={{ fontSize: "13px", color: "#a09890", marginBottom: "2rem" }}>
            <Link href="/" style={{ color: "#7a7068", textDecoration: "none" }}>Главная</Link>
            {" / "}
            <span style={{ color: "#b5724a" }}>Кровати</span>
          </nav>

          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 4rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#1c1917",
              marginBottom: "1.25rem",
              lineHeight: 1.1,
            }}
          >
            Кровати на заказ в{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #b5724a, #c9865f)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Алматы
            </span>
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#7a7068", lineHeight: 1.7, maxWidth: "560px", marginBottom: "2rem" }}>
            Производим двуспальные кровати с подъёмным механизмом и мягким изголовьем. Любые размеры, ткань на ваш выбор.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
            <a
              href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20заказать%20кровать."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "#b5724a",
                color: "#faf8f5",
                padding: "14px 28px",
                borderRadius: "10px",
                fontSize: "15px",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Заказать кровать
            </a>
            <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
              {[["от 200 000 KZT", "Стоимость"], ["14–21 день", "Срок"], ["3 года", "Гарантия"]].map(([val, lbl]) => (
                <div key={lbl}>
                  <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "#b5724a" }}>{val}</div>
                  <div style={{ fontSize: "12px", color: "#7a7068" }}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Types */}
      <section style={{ padding: "5rem 1.5rem", background: "#f0ebe3" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <p style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Каталог</p>
          <h2 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)", fontWeight: 800, color: "#1c1917", marginBottom: "3rem", letterSpacing: "-0.02em" }}>
            Виды кроватей
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
            {types.map((t) => (
              <div
                key={t.title}
                style={{
                  background: "#e8e2d9",
                  borderRadius: "16px",
                  border: "1px solid #d4cec5",
                  padding: "2rem",
                }}
              >
                <h3 style={{ fontSize: "1.25rem", fontWeight: 800, color: "#1c1917", marginBottom: "0.75rem" }}>{t.title}</h3>
                <p style={{ fontSize: "14px", color: "#7a7068", lineHeight: 1.6, marginBottom: "1.25rem" }}>{t.desc}</p>
                <ul style={{ listStyle: "none", marginBottom: "1.5rem" }}>
                  {t.features.map((f) => (
                    <li key={f} style={{ fontSize: "13px", color: "#7a7068", padding: "4px 0", display: "flex", gap: "8px", alignItems: "center" }}>
                      <span style={{ color: "#b5724a" }}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "1rem", fontWeight: 700, color: "#b5724a" }}>{t.price}</span>
                  <a
                    href="https://wa.me/77470930000"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: "13px", color: "#b5724a", textDecoration: "none", fontWeight: 600 }}
                  >
                    Заказать &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section style={{ padding: "5rem 1.5rem", background: "#faf8f5" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Наши стандарты</p>
          <h2 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)", fontWeight: 800, color: "#1c1917", marginBottom: "3rem", letterSpacing: "-0.02em" }}>
            Качество, проверенное временем
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem" }}>
            {[
              { icon: "🪵", title: "Массив + фанера", desc: "Используем только качественную фанеру и деревянный брус" },
              { icon: "⚙️", title: "Немецкий механизм", desc: "Газлифтные подъёмники рассчитаны на 10 000+ подъёмов" },
              { icon: "🧵", title: "Ткань на выбор", desc: "Велюр, рогожка, экокожа — более 80 вариантов" },
              { icon: "🛡️", title: "Гарантия 3 года", desc: "Бесплатный ремонт при любой заводской проблеме" },
            ].map((f) => (
              <div
                key={f.title}
                style={{
                  background: "#e8e2d9",
                  borderRadius: "12px",
                  border: "1px solid #d4cec5",
                  padding: "1.5rem",
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{f.icon}</div>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "#1c1917", marginBottom: "0.4rem" }}>{f.title}</div>
                <div style={{ fontSize: "13px", color: "#7a7068", lineHeight: 1.5 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 1.5rem", background: "#f0ebe3", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 800, color: "#1c1917", marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            Рассчитаем стоимость за 5 минут
          </h2>
          <p style={{ fontSize: "15px", color: "#7a7068", lineHeight: 1.7, marginBottom: "2rem" }}>
            Напишите в WhatsApp — уточним размеры, ткань и механизм. Стоимость рассчитаем сразу.
          </p>
          <a
            href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20заказать%20кровать.%20Можете%20рассчитать%20стоимость?"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "#b5724a",
              color: "#faf8f5",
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
