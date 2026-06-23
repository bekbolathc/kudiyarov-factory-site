import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Диваны на Заказ в Алматы — Угловые, Прямые, Модульные",
  description:
    "Производим диваны на заказ в Алматы: угловые, прямые, модульные. Собственный цех, любые размеры и ткани. Гарантия 3 года. Срок 14–21 день. От 250 000 KZT.",
  keywords: ["диваны алматы", "диван на заказ алматы", "угловой диван алматы", "мягкая мебель алматы", "диваны производитель алматы"],
  alternates: { canonical: "https://kudiyarov.kz/divany" },
  openGraph: {
    title: "Диваны на Заказ в Алматы | Kudiyarov Factory",
    description: "Угловые, прямые, модульные диваны по вашим размерам. Собственный цех, гарантия 3 года.",
    url: "https://kudiyarov.kz/divany",
  },
};

const types = [
  {
    title: "Угловые диваны",
    desc: "Оптимальное решение для просторных гостиных. Изготавливаем в П-образной и Г-образной конфигурациях любых размеров.",
    price: "от 350 000 KZT",
    features: ["П-образные и Г-образные", "С оттоманкой", "С подъёмным механизмом", "Любые размеры"],
  },
  {
    title: "Прямые диваны",
    desc: "Классика в современном исполнении. Подойдут для небольших комнат и кабинетов. Можно заказать с раскладным механизмом.",
    price: "от 250 000 KZT",
    features: ["Раскладные (еврокнижка)", "Без раскладного механизма", "С высокой спинкой", "С низкой спинкой"],
  },
  {
    title: "Модульные диваны",
    desc: "Гибкая система секций — собираете нужную конфигурацию под ваше пространство. Легко трансформируется.",
    price: "от 450 000 KZT",
    features: ["Произвольная компоновка", "Расширяемые секции", "Легко разбираются", "Идеально для больших семей"],
  },
];

const fabrics = [
  { name: "Велюр", desc: "Мягкая бархатистая поверхность, более 40 цветов" },
  { name: "Рогожка", desc: "Прочная фактурная ткань, устойчива к истиранию" },
  { name: "Экокожа", desc: "Практичная, легко очищается, долговечная" },
  { name: "Шенилл", desc: "Плотная мягкая ткань с характерным блеском" },
  { name: "Жаккард", desc: "Плетёные узоры, богатый вид" },
  { name: "Флок", desc: "Ворсовое покрытие, приятное на ощупь" },
];

export default function DivanPage() {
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
            <span style={{ color: "#b5724a" }}>Диваны</span>
          </nav>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(181,114,74,0.07)",
              border: "1px solid rgba(181,114,74,0.25)",
              borderRadius: "100px",
              padding: "6px 16px",
              marginBottom: "1.5rem",
            }}
          >
            <span style={{ fontSize: "13px", fontWeight: 600, color: "#b5724a" }}>Производство · Алматы</span>
          </div>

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
            Диваны на заказ в{" "}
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
            Изготавливаем угловые, прямые и модульные диваны по вашим размерам и эскизу. Собственный цех — никаких посредников.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a
              href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20заказать%20диван."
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
              Заказать диван
            </a>
            <div style={{ display: "flex", gap: "2rem", alignItems: "center", flexWrap: "wrap" }}>
              {[["от 250 000 KZT", "Стоимость"], ["14–21 день", "Срок"], ["3 года", "Гарантия"]].map(([val, lbl]) => (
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
            Виды диванов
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

      {/* Fabrics */}
      <section style={{ padding: "5rem 1.5rem", background: "#faf8f5" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <p style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Материалы</p>
          <h2 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)", fontWeight: 800, color: "#1c1917", marginBottom: "3rem", letterSpacing: "-0.02em" }}>
            Ткани и обивка
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "1rem" }}>
            {fabrics.map((fab) => (
              <div
                key={fab.name}
                style={{
                  background: "#e8e2d9",
                  borderRadius: "12px",
                  border: "1px solid #d4cec5",
                  padding: "1.25rem",
                }}
              >
                <div style={{ fontSize: "14px", fontWeight: 700, color: "#1c1917", marginBottom: "0.4rem" }}>{fab.name}</div>
                <div style={{ fontSize: "12px", color: "#7a7068", lineHeight: 1.5 }}>{fab.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 1.5rem", background: "#f0ebe3", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 800, color: "#1c1917", marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            Нашли подходящий вариант?
          </h2>
          <p style={{ fontSize: "15px", color: "#7a7068", lineHeight: 1.7, marginBottom: "2rem" }}>
            Напишите в WhatsApp — рассчитаем стоимость вашего дивана и согласуем детали за 5 минут.
          </p>
          <a
            href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20заказать%20диван.%20Можете%20рассчитать%20стоимость?"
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
