import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Мебель на Заказ в Астану — Доставка Диванов и Кроватей из Алматы",
  description:
    "Доставляем диваны, кровати и матрасы на заказ в Астану из Алматы. Kudiyarov Factory — производитель. Гарантия 3 года. Рассчитаем стоимость в WhatsApp.",
  keywords: ["мебель в астану", "диваны астана", "кровати астана", "диван на заказ астана", "доставка мебели астана из алматы"],
  alternates: { canonical: "https://kudiyarov.kz/astana" },
  openGraph: {
    title: "Мебель в Астану | Kudiyarov Factory",
    description: "Производим и доставляем диваны, кровати, матрасы в Астану из Алматы. Гарантия 3 года.",
    url: "https://kudiyarov.kz/astana",
  },
};

export default function AstanaPage() {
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
            <span style={{ color: "#b5724a" }}>Астана</span>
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
            Доставка мебели в{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #b5724a, #c9865f)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Астану
            </span>
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#7a7068", lineHeight: 1.7, maxWidth: "600px", marginBottom: "2rem" }}>
            Производим диваны, кровати и матрасы на заказ в Алматы и доставляем в Астану. Изготавливаем по вашим меркам — доставка рассчитывается индивидуально.
          </p>
          <a
            href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20заказать%20мебель%20с%20доставкой%20в%20Астану."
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
              display: "inline-flex",
              alignItems: "center",
            }}
          >
            Заказать с доставкой в Астану
          </a>
        </div>
      </section>

      {/* How it works */}
      <section style={{ padding: "5rem 1.5rem", background: "#f0ebe3" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <p style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Процесс</p>
          <h2 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)", fontWeight: 800, color: "#1c1917", marginBottom: "2.5rem", letterSpacing: "-0.02em" }}>
            Как заказать мебель в Астану
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem" }}>
            {[
              { num: "01", title: "Заявка", desc: "Напишите в WhatsApp — уточним модель, размеры и ткань" },
              { num: "02", title: "Производство", desc: "Изготавливаем в Алматы за 14–21 день" },
              { num: "03", title: "Упаковка", desc: "Бережно упаковываем для транспортировки на дальние расстояния" },
              { num: "04", title: "Доставка", desc: "Доставляем транспортной компанией или собственным транспортом в Астану" },
            ].map((s) => (
              <div key={s.num}>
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
                    fontSize: "13px",
                    fontWeight: 800,
                    color: "#b5724a",
                    marginBottom: "1rem",
                  }}
                >
                  {s.num}
                </div>
                <h3 style={{ fontSize: "14px", fontWeight: 700, color: "#1c1917", marginBottom: "0.4rem" }}>{s.title}</h3>
                <p style={{ fontSize: "13px", color: "#7a7068", lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section style={{ padding: "5rem 1.5rem", background: "#faf8f5" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <p style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Каталог</p>
          <h2 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)", fontWeight: 800, color: "#1c1917", marginBottom: "2.5rem", letterSpacing: "-0.02em" }}>
            Что доставляем в Астану
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem" }}>
            {[
              { title: "Диваны", href: "/divany", price: "от 250 000 KZT", emoji: "🛋️" },
              { title: "Кровати", href: "/krovati", price: "от 200 000 KZT", emoji: "🛏️" },
              { title: "Матрасы", href: "/matrasy", price: "от 80 000 KZT", emoji: "💤" },
            ].map((p) => (
              <Link
                key={p.href}
                href={p.href}
                style={{
                  background: "#e8e2d9",
                  borderRadius: "12px",
                  border: "1px solid #d4cec5",
                  padding: "1.5rem",
                  textDecoration: "none",
                  display: "flex",
                  gap: "1rem",
                  alignItems: "center",
                }}
              >
                <span style={{ fontSize: "2rem" }}>{p.emoji}</span>
                <div>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "#1c1917" }}>{p.title}</div>
                  <div style={{ fontSize: "13px", color: "#b5724a", fontWeight: 600 }}>{p.price}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 1.5rem", background: "#f0ebe3", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 800, color: "#1c1917", marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            Рассчитаем стоимость доставки в Астану
          </h2>
          <p style={{ fontSize: "15px", color: "#7a7068", lineHeight: 1.7, marginBottom: "2rem" }}>
            Стоимость доставки зависит от габаритов изделия. Напишите в WhatsApp — рассчитаем всё за 5 минут.
          </p>
          <a
            href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20заказать%20мебель%20с%20доставкой%20в%20Астану."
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
