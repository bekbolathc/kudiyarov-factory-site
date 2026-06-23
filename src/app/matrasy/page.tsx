import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Матрасы в Алматы — Ортопедические от Производителя",
  description:
    "Ортопедические и пружинные матрасы от производителя в Алматы. Собственный цех Kudiyarov Factory. Любые размеры. Гарантия 3 года. От 80 000 KZT.",
  keywords: ["матрасы алматы", "ортопедический матрас алматы", "матрас от производителя алматы", "купить матрас алматы"],
  alternates: { canonical: "https://kudiyarov.kz/matrasy" },
  openGraph: {
    title: "Матрасы от Производителя в Алматы | Kudiyarov Factory",
    description: "Ортопедические матрасы из собственного производства. Гарантия 3 года.",
    url: "https://kudiyarov.kz/matrasy",
  },
};

const types = [
  {
    title: "Ортопедические беспружинные",
    desc: "Многослойные матрасы из пены с памятью формы и кокосовой койры. Идеальная поддержка позвоночника без пружин.",
    price: "от 80 000 KZT",
    features: ["Memory foam верхний слой", "Кокосовая койра", "Анатомическая поддержка", "Без пружин — тишина"],
  },
  {
    title: "Независимые пружины",
    desc: "Каждая пружина работает независимо. Минимум движений передаётся партнёру, максимальная ортопедия.",
    price: "от 120 000 KZT",
    features: ["256–512 пружин/м²", "Независимые блоки", "Не передаёт вибрацию", "Долгий срок службы"],
  },
  {
    title: "Детские матрасы",
    desc: "Матрасы для детских кроватей с учётом особенностей растущего позвоночника. Гипоаллергенные материалы.",
    price: "от 60 000 KZT",
    features: ["Гипоаллергенные материалы", "Жёсткий упругий слой", "Кокосовая койра", "Съёмный чехол"],
  },
];

export default function MatrasyPage() {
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
          background: "#0f0f1a",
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
            background: "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ maxWidth: "1280px", margin: "0 auto", width: "100%" }}>
          <nav style={{ fontSize: "13px", color: "#4a4a6a", marginBottom: "2rem" }}>
            <Link href="/" style={{ color: "#8a92a8", textDecoration: "none" }}>Главная</Link>
            {" / "}
            <span style={{ color: "#c9a84c" }}>Матрасы</span>
          </nav>

          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 4rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#f0eeea",
              marginBottom: "1.25rem",
              lineHeight: 1.1,
            }}
          >
            Матрасы от производителя в{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #c9a84c, #e8c56a)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Алматы
            </span>
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#8a92a8", lineHeight: 1.7, maxWidth: "560px", marginBottom: "2rem" }}>
            Производим ортопедические матрасы в собственном цехе. Без посредников — цена производителя, качество — завод.
          </p>
          <a
            href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20купить%20матрас."
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#c9a84c",
              color: "#0a0a14",
              padding: "14px 28px",
              borderRadius: "10px",
              fontSize: "15px",
              fontWeight: 700,
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            Узнать цену в WhatsApp
          </a>
        </div>
      </section>

      {/* Types */}
      <section style={{ padding: "5rem 1.5rem", background: "#1a1a2e" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <p style={{ fontSize: "13px", fontWeight: 700, color: "#c9a84c", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Каталог</p>
          <h2 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)", fontWeight: 800, color: "#f0eeea", marginBottom: "3rem", letterSpacing: "-0.02em" }}>
            Виды матрасов
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {types.map((t) => (
              <div
                key={t.title}
                style={{
                  background: "#16213e",
                  borderRadius: "16px",
                  border: "1px solid #2a2a4a",
                  padding: "2rem",
                }}
              >
                <h3 style={{ fontSize: "1.25rem", fontWeight: 800, color: "#f0eeea", marginBottom: "0.75rem" }}>{t.title}</h3>
                <p style={{ fontSize: "14px", color: "#8a92a8", lineHeight: 1.6, marginBottom: "1.25rem" }}>{t.desc}</p>
                <ul style={{ listStyle: "none", marginBottom: "1.5rem" }}>
                  {t.features.map((f) => (
                    <li key={f} style={{ fontSize: "13px", color: "#8a92a8", padding: "4px 0", display: "flex", gap: "8px", alignItems: "center" }}>
                      <span style={{ color: "#c9a84c" }}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <span style={{ fontSize: "1rem", fontWeight: 700, color: "#c9a84c" }}>{t.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 1.5rem", background: "#0f0f1a", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 800, color: "#f0eeea", marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            Подберём матрас под вашу кровать
          </h2>
          <p style={{ fontSize: "15px", color: "#8a92a8", lineHeight: 1.7, marginBottom: "2rem" }}>
            Укажите размеры в WhatsApp — рассчитаем стоимость и предложим оптимальную жёсткость.
          </p>
          <a
            href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20купить%20матрас.%20Можете%20помочь%20с%20выбором?"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "#c9a84c",
              color: "#0a0a14",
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
