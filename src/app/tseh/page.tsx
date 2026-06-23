import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Наш Цех — Производство Мебели Kudiyarov Factory, Алматы",
  description:
    "Собственный цех по производству мягкой мебели в Алматы. Современное оборудование, контроль качества на каждом этапе. Узнайте как создаётся ваша мебель.",
  alternates: { canonical: "https://kudiyarov.kz/tseh" },
};

const stages = [
  {
    num: "01",
    title: "Проектирование",
    desc: "Мастер-конструктор строит точные чертежи по вашим размерам. Мы учитываем проёмы, высоту потолков и форму комнаты.",
  },
  {
    num: "02",
    title: "Раскрой материалов",
    desc: "Фанеру и ДСП режем на профессиональных станках с числовым управлением. Точность — до миллиметра.",
  },
  {
    num: "03",
    title: "Сборка каркаса",
    desc: "Опытные столяры собирают каркас из фанеры и деревянного бруса. Усиленные соединения гарантируют долговечность.",
  },
  {
    num: "04",
    title: "Настил пружин",
    desc: "Устанавливаем синтепоновые, пружинные и пенные слои. Ортопедическая поддержка — обязательный стандарт.",
  },
  {
    num: "05",
    title: "Обивка тканью",
    desc: "Обивщики вручную натягивают выбранную вами ткань. Технология двойного шва на углах — для прочности.",
  },
  {
    num: "06",
    title: "Контроль качества",
    desc: "Каждое готовое изделие проверяет технолог. Проверяем: ровность швов, жёсткость каркаса, работу механизмов.",
  },
];

const equipment = [
  { icon: "⚙️", name: "Форматно-раскроечный станок", desc: "Точный раскрой фанеры и ДСП" },
  { icon: "🔧", name: "Профессиональный степлер", desc: "Для крепления тканей и синтепона" },
  { icon: "🪡", name: "Промышленная швейная машина", desc: "Для сшивки тканевых обивок" },
  { icon: "📏", name: "Лазерная рулетка", desc: "Точные замеры при проектировании" },
];

export default function TsehPage() {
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
            <span style={{ color: "#b5724a" }}>Наш цех</span>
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
            <span style={{ fontSize: "13px", fontWeight: 600, color: "#b5724a" }}>Собственное производство · Алматы</span>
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
            Наш{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #b5724a, #c9865f)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              цех
            </span>
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#7a7068", lineHeight: 1.7, maxWidth: "580px", marginBottom: "2rem" }}>
            Мы производим мебель сами, в собственном цехе в Алматы. Это означает полный контроль качества на каждом этапе — от раскроя до упаковки.
          </p>
          <a
            href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20записаться%20на%20экскурсию%20в%20цех."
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
            Записаться на экскурсию в цех
          </a>
        </div>
      </section>

      {/* Production stages */}
      <section style={{ padding: "5rem 1.5rem", background: "#f0ebe3" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <p style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Производство</p>
          <h2 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)", fontWeight: 800, color: "#1c1917", marginBottom: "3rem", letterSpacing: "-0.02em" }}>
            Этапы изготовления
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {stages.map((s) => (
              <div
                key={s.num}
                style={{
                  background: "#e8e2d9",
                  borderRadius: "14px",
                  border: "1px solid #d4cec5",
                  padding: "1.75rem",
                }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    background: "rgba(181,114,74,0.07)",
                    border: "1px solid rgba(181,114,74,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    fontWeight: 800,
                    color: "#b5724a",
                    marginBottom: "1rem",
                  }}
                >
                  {s.num}
                </div>
                <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#1c1917", marginBottom: "0.5rem" }}>{s.title}</h3>
                <p style={{ fontSize: "13px", color: "#7a7068", lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment */}
      <section style={{ padding: "5rem 1.5rem", background: "#faf8f5" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <p style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Оборудование</p>
          <h2 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)", fontWeight: 800, color: "#1c1917", marginBottom: "2.5rem", letterSpacing: "-0.02em" }}>
            Современное оборудование
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.25rem" }}>
            {equipment.map((eq) => (
              <div
                key={eq.name}
                style={{
                  background: "#e8e2d9",
                  borderRadius: "12px",
                  border: "1px solid #d4cec5",
                  padding: "1.5rem",
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{eq.icon}</div>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "#1c1917", marginBottom: "0.4rem" }}>{eq.name}</div>
                <div style={{ fontSize: "12px", color: "#7a7068" }}>{eq.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 1.5rem", background: "#f0ebe3", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 800, color: "#1c1917", marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            Хотите посетить наш цех?
          </h2>
          <p style={{ fontSize: "15px", color: "#7a7068", lineHeight: 1.7, marginBottom: "2rem" }}>
            Мы открыты для клиентов — можно приехать и посмотреть производство вживую. Запишитесь в WhatsApp.
          </p>
          <a
            href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20записаться%20на%20экскурсию%20в%20цех."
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
            Записаться в WhatsApp
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}
