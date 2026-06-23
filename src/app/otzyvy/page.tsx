import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Отзывы клиентов — Kudiyarov Factory, Алматы",
  description:
    "Реальные отзывы покупателей о мебели Kudiyarov Factory в Алматы. Рейтинг 4.8/5 на 2GIS, 109 оценок. Производство диванов, кроватей и матрасов под заказ.",
  keywords: ["отзывы kudiyarov factory", "отзывы диваны алматы", "отзывы мебель алматы на заказ"],
  alternates: { canonical: "https://kudiyarov.kz/otzyvy" },
};

const reviews = [
  { name: "Алия М.", date: "Ноябрь 2025", stars: 5, text: "Заказала угловой диван — сделали именно по моим размерам. Ткань выбирала долго, помогли с выбором прямо в шоуруме. Стоит уже год — выглядит как новый!", product: "Угловой диван" },
  { name: "Нурлан К.", date: "Март 2025", stars: 5, text: "Кровать с подъёмным механизмом — всё идеально. Механизм работает плавно, ткань качественная. Изготовили за 18 дней, привезли точно в срок.", product: "Кровать с подъёмным механизмом" },
  { name: "Гульнара С.", date: "Август 2025", stars: 5, text: "Диван доставили и собрали прямо в гостиной. Никакого мусора не оставили. Арман всегда отвечал быстро в WhatsApp. Очень довольна!", product: "Прямой диван" },
  { name: "Ержан Б.", date: "Январь 2025", stars: 5, text: "Матрас ортопедический — покупал для родителей. Сплю уже год, говорят спина не болит. Цена справедливая, качество соответствует.", product: "Ортопедический матрас" },
  { name: "Сауле Т.", date: "Октябрь 2025", stars: 5, text: "Была на экскурсии в цех — впечатлила организация производства. Всё делают сами, без посредников. Купила диван модульный — в восторге!", product: "Модульный диван" },
  { name: "Асхат Р.", date: "Декабрь 2024", stars: 5, text: "Отличный сервис. Доставили в нужное время, сборщики профессиональные. Рекомендую всем, кто хочет качественную мебель в Алматы.", product: "Угловой диван" },
  { name: "Жанна О.", date: "Февраль 2025", stars: 5, text: "Делала заказ повторно — второй раз убедилась в качестве. Первый диван стоит уже 5 лет без нареканий. Теперь взяла кровать.", product: "Кровать" },
  { name: "Руслан М.", date: "Апрель 2025", stars: 5, text: "Понравилось, что можно выбрать любую ткань и размер. Консультировали терпеливо, предложили несколько вариантов. Результат превзошёл ожидания.", product: "Диван на заказ" },
];

export default function OtzyvyPage() {
  return (
    <>
      <Nav />
      <WhatsAppButton />

      {/* Hero */}
      <section
        style={{
          padding: "6rem 1.5rem 4rem",
          background: "#faf8f5",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <nav style={{ fontSize: "13px", color: "#a09890", marginBottom: "2rem" }}>
            <Link href="/" style={{ color: "#7a7068", textDecoration: "none" }}>Главная</Link>
            {" / "}
            <span style={{ color: "#b5724a" }}>Отзывы</span>
          </nav>

          <h1
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#1c1917",
              marginBottom: "1.25rem",
              lineHeight: 1.1,
            }}
          >
            Отзывы клиентов
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#7a7068", lineHeight: 1.7, maxWidth: "500px", marginBottom: "2rem" }}>
            Реальные отзывы покупателей мебели Kudiyarov Factory в Алматы.
          </p>

          {/* Rating summary */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "1.5rem",
              background: "#e8e2d9",
              border: "1px solid rgba(181,114,74,0.12)",
              borderRadius: "14px",
              padding: "1.25rem 2rem",
              flexWrap: "wrap",
            }}
          >
            <div>
              <div style={{ fontSize: "3rem", fontWeight: 800, color: "#b5724a", lineHeight: 1 }}>4.8</div>
              <div style={{ fontSize: "11px", color: "#7a7068", marginTop: "4px" }}>из 5 звёзд</div>
            </div>
            <div>
              <div style={{ color: "#b5724a", fontSize: "1.4rem", letterSpacing: "4px" }}>&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <div style={{ fontSize: "13px", color: "#7a7068", marginTop: "4px" }}>109 оценок на 2GIS</div>
            </div>
            <a
              href="https://2gis.kz/almaty/firm/70000001081095857/tab/reviews"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: "13px", color: "#b5724a", textDecoration: "none", fontWeight: 600 }}
            >
              Все отзывы на 2GIS &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Reviews grid */}
      <section style={{ padding: "4rem 1.5rem 6rem", background: "#faf8f5" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.25rem" }}>
            {reviews.map((r) => (
              <div
                key={r.name + r.date}
                style={{
                  background: "#e8e2d9",
                  borderRadius: "14px",
                  border: "1px solid #d4cec5",
                  padding: "1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                }}
              >
                <div style={{ color: "#b5724a", fontSize: "0.9rem", letterSpacing: "2px" }}>
                  {"★".repeat(r.stars)}
                </div>
                <p style={{ fontSize: "14px", color: "#1c1917", lineHeight: 1.7, flex: 1 }}>
                  &ldquo;{r.text}&rdquo;
                </p>
                <div
                  style={{
                    display: "inline-flex",
                    fontSize: "11px",
                    color: "#b5724a",
                    background: "rgba(181,114,74,0.05)",
                    border: "1px solid rgba(181,114,74,0.12)",
                    borderRadius: "100px",
                    padding: "3px 10px",
                    width: "fit-content",
                  }}
                >
                  {r.product}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "13px", fontWeight: 700, color: "#7a7068" }}>{r.name}</span>
                  <span style={{ fontSize: "12px", color: "#a09890" }}>{r.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <a
              href="https://2gis.kz/almaty/firm/70000001081095857/tab/reviews"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                border: "1px solid #b5724a",
                color: "#b5724a",
                padding: "12px 28px",
                borderRadius: "10px",
                fontWeight: 600,
                fontSize: "14px",
                textDecoration: "none",
              }}
            >
              Читать все отзывы на 2GIS
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 1.5rem", background: "#f0ebe3", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 800, color: "#1c1917", marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            Станьте нашим следующим довольным клиентом
          </h2>
          <p style={{ fontSize: "15px", color: "#7a7068", lineHeight: 1.7, marginBottom: "2rem" }}>
            Напишите в WhatsApp — поможем подобрать мебель и рассчитаем стоимость бесплатно.
          </p>
          <a
            href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20заказать%20мебель."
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
