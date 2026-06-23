import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Мебель на Заказ в Алматы — Диваны, Кровати, Матрасы от Производителя",
  description:
    "Kudiyarov Factory — производитель мягкой мебели в Алматы. Диваны, кровати и матрасы под заказ. Шоурум: ЖК O'NER, просп. Абая 165/2. Рейтинг 4.8/5 на 2GIS.",
  keywords: [
    "мебель на заказ алматы",
    "мягкая мебель алматы",
    "диваны алматы",
    "кровати алматы",
    "матрасы алматы",
    "производитель мебели алматы",
    "мебельный цех алматы",
    "шоурум мебели алматы",
  ],
  alternates: { canonical: "https://kudiyarov.kz/almaty" },
  openGraph: {
    title: "Мебель на Заказ в Алматы | Kudiyarov Factory",
    description: "Производитель мягкой мебели в Алматы. Диваны, кровати, матрасы. Рейтинг 4.8/5 на 2GIS.",
    url: "https://kudiyarov.kz/almaty",
  },
};

export default function AlmatyPage() {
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
            <span style={{ color: "#b5724a" }}>Алматы</span>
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
            Производство мебели в{" "}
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
          <p style={{ fontSize: "1.1rem", color: "#7a7068", lineHeight: 1.7, maxWidth: "600px", marginBottom: "2rem" }}>
            Kudiyarov Factory — производитель мягкой мебели в Алматы. Собственный цех, шоурум, бесплатная доставка по городу. Рейтинг 4.8/5 на 2GIS.
          </p>
          <a
            href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20узнать%20о%20вашей%20мебели."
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
            Написать в WhatsApp
          </a>
        </div>
      </section>

      {/* About in Almaty */}
      <section style={{ padding: "5rem 1.5rem", background: "#f0ebe3" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "4rem", alignItems: "start" }}>
            <div>
              <p style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>О нас</p>
              <h2 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)", fontWeight: 800, color: "#1c1917", marginBottom: "1.25rem", letterSpacing: "-0.02em" }}>
                Местный производитель в Алматы
              </h2>
              <p style={{ fontSize: "15px", color: "#7a7068", lineHeight: 1.8, marginBottom: "1rem" }}>
                Мы производим мягкую мебель в собственном цехе в Алматы с 2014 года. За это время выполнили тысячи заказов для алматинских семей — от небольших квартир до дизайнерских интерьеров.
              </p>
              <p style={{ fontSize: "15px", color: "#7a7068", lineHeight: 1.8, marginBottom: "2rem" }}>
                Наш шоурум расположен в ЖК O'NER на проспекте Абая — приезжайте посмотреть образцы тканей и готовые изделия вживую.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {[
                  { icon: "📍", label: "Адрес шоурума", val: "просп. Абая 165/2, блок 12, 1 этаж (ЖК O'NER)" },
                  { icon: "🕐", label: "Режим работы", val: "Ежедневно с 10:00 до 20:00" },
                  { icon: "📱", label: "WhatsApp", val: "+7 747 093 00 00" },
                  { icon: "⭐", label: "Рейтинг на 2GIS", val: "4.8 / 5 (109 оценок)" },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <span style={{ fontSize: "1.1rem", flexShrink: 0, marginTop: "2px" }}>{item.icon}</span>
                    <div>
                      <div style={{ fontSize: "12px", color: "#b5724a", fontWeight: 700, marginBottom: "2px" }}>{item.label}</div>
                      <div style={{ fontSize: "14px", color: "#1c1917" }}>{item.val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1rem" }}>
              <p style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Наши продукты</p>
              {[
                { title: "Диваны на заказ", desc: "Угловые, прямые, модульные — по вашим размерам", price: "от 250 000 KZT", href: "/divany" },
                { title: "Кровати на заказ", desc: "С подъёмным механизмом, мягкими изголовьями", price: "от 200 000 KZT", href: "/krovati" },
                { title: "Матрасы", desc: "Ортопедические из собственного производства", price: "от 80 000 KZT", href: "/matrasy" },
              ].map((p) => (
                <Link
                  key={p.href}
                  href={p.href}
                  style={{
                    background: "#e8e2d9",
                    borderRadius: "12px",
                    border: "1px solid #d4cec5",
                    padding: "1.25rem",
                    textDecoration: "none",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "1rem",
                  }}
                >
                  <div>
                    <div style={{ fontSize: "14px", fontWeight: 700, color: "#1c1917", marginBottom: "4px" }}>{p.title}</div>
                    <div style={{ fontSize: "12px", color: "#7a7068" }}>{p.desc}</div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a" }}>{p.price}</div>
                    <div style={{ fontSize: "12px", color: "#7a7068" }}>Подробнее &rarr;</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Delivery info */}
      <section style={{ padding: "5rem 1.5rem", background: "#faf8f5" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <p style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Доставка</p>
          <h2 style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)", fontWeight: 800, color: "#1c1917", marginBottom: "2rem", letterSpacing: "-0.02em" }}>
            Доставка по Алматы
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.25rem" }}>
            {[
              { title: "Бесплатная доставка", desc: "По всем районам Алматы — доставка и подъём включены в стоимость", highlight: true },
              { title: "Сборка на месте", desc: "Профессиональные сборщики соберут мебель в вашей квартире" },
              { title: "Согласование даты", desc: "Выбираете удобное время доставки при оформлении заказа" },
              { title: "Вывоз упаковки", desc: "Заберём картонную упаковку — не придётся самостоятельно выносить" },
            ].map((d) => (
              <div
                key={d.title}
                style={{
                  background: "#e8e2d9",
                  borderRadius: "12px",
                  border: d.highlight ? "1px solid rgba(181,114,74,0.3)" : "1px solid #d4cec5",
                  padding: "1.5rem",
                }}
              >
                <div style={{ fontSize: "14px", fontWeight: 700, color: d.highlight ? "#b5724a" : "#1c1917", marginBottom: "0.5rem" }}>{d.title}</div>
                <div style={{ fontSize: "13px", color: "#7a7068", lineHeight: 1.6 }}>{d.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 1.5rem", background: "#f0ebe3", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 800, color: "#1c1917", marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            Закажите мебель в Алматы
          </h2>
          <p style={{ fontSize: "15px", color: "#7a7068", lineHeight: 1.7, marginBottom: "2rem" }}>
            Напишите в WhatsApp — рассчитаем стоимость и запишем в шоурум на просмотр образцов.
          </p>
          <a
            href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20заказать%20мебель%20в%20Алматы."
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
