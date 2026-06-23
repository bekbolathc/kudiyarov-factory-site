import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Блог о Мебели — Советы по выбору диванов и кроватей | Kudiyarov Factory",
  description:
    "Полезные статьи о выборе мягкой мебели: как выбрать диван, какой матрас лучше, советы по уходу за мебелью. Блог производителя Kudiyarov Factory, Алматы.",
  alternates: { canonical: "https://kudiyarov.kz/blog" },
};

const posts = [
  {
    slug: "kak-vybrat-divan",
    title: "Как выбрать диван на заказ: 7 вопросов, которые нужно задать производителю",
    excerpt: "Перед заказом дивана важно учесть размер комнаты, проёмы дверей, состав семьи и ваши привычки. Рассказываем, на что обратить внимание.",
    category: "Диваны",
    readTime: "5 мин",
    date: "Март 2025",
  },
  {
    slug: "uglovoy-ili-pryamoy",
    title: "Угловой или прямой диван: что лучше для вашей гостиной?",
    excerpt: "Угловые диваны вмещают больше людей и зонируют пространство, прямые — универсальны. Разбираем плюсы и минусы каждого варианта.",
    category: "Диваны",
    readTime: "4 мин",
    date: "Февраль 2025",
  },
  {
    slug: "kak-vybrat-matras",
    title: "Как выбрать ортопедический матрас: жёсткость, наполнитель, размер",
    excerpt: "Правильный матрас влияет на качество сна и здоровье спины. Объясняем разницу между пружинными и беспружинными моделями.",
    category: "Матрасы",
    readTime: "6 мин",
    date: "Январь 2025",
  },
  {
    slug: "kroват-s-podyomnym-mekhanizmom",
    title: "Кровать с подъёмным механизмом: стоит ли брать и что важно знать",
    excerpt: "Механизм газлифт даёт до 100 литров дополнительного хранения. Рассказываем о видах механизмов, нагрузках и сроке службы.",
    category: "Кровати",
    readTime: "5 мин",
    date: "Апрель 2025",
  },
  {
    slug: "tkani-dlya-divana",
    title: "Ткани для дивана: велюр, рогожка, экокожа — что лучше для семьи с детьми?",
    excerpt: "Разбираем свойства популярных тканей: стойкость к загрязнениям, долговечность, ощущение. Поможем выбрать правильно.",
    category: "Материалы",
    readTime: "4 мин",
    date: "Май 2025",
  },
  {
    slug: "uhod-za-myagkoy-mebelyu",
    title: "Уход за мягкой мебелью: как сохранить диван новым на долгие годы",
    excerpt: "Простые правила ухода увеличат срок службы мебели в 2 раза. Чем чистить, как защитить от пятен и что делать нельзя.",
    category: "Советы",
    readTime: "3 мин",
    date: "Июнь 2025",
  },
];

const categoryColors: Record<string, string> = {
  "Диваны": "#d43b32",
  "Кровати": "#4a9fd4",
  "Матрасы": "#4caf7d",
  "Материалы": "#9b7de8",
  "Советы": "#e87d7d",
};

export default function BlogPage() {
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
            <span style={{ color: "#d43b32" }}>Блог</span>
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
            Блог о мебели
          </h1>
          <p style={{ fontSize: "1.1rem", color: "#6b6b6b", lineHeight: 1.7, maxWidth: "500px" }}>
            Полезные советы по выбору, уходу и оформлению интерьера от производителя мебели в Алматы.
          </p>
        </div>
      </section>

      {/* Posts */}
      <section style={{ padding: "2rem 1.5rem 6rem", background: "#ffffff" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "1.5rem" }}>
            {posts.map((post) => (
              <article
                key={post.slug}
                style={{
                  background: "#f0f0f0",
                  borderRadius: "16px",
                  border: "1px solid #e0e0e0",
                  padding: "1.75rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div
                    style={{
                      display: "inline-flex",
                      fontSize: "11px",
                      fontWeight: 700,
                      color: categoryColors[post.category] ?? "#d43b32",
                      background: `${categoryColors[post.category] ?? "#d43b32"}15`,
                      border: `1px solid ${categoryColors[post.category] ?? "#d43b32"}30`,
                      borderRadius: "100px",
                      padding: "3px 10px",
                    }}
                  >
                    {post.category}
                  </div>
                  <span style={{ fontSize: "12px", color: "#b0b0b0" }}>{post.readTime} чтения</span>
                </div>

                <h2 style={{ fontSize: "16px", fontWeight: 700, color: "#1a1a1a", lineHeight: 1.5 }}>{post.title}</h2>
                <p style={{ fontSize: "13px", color: "#6b6b6b", lineHeight: 1.7, flex: 1 }}>{post.excerpt}</p>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto" }}>
                  <span style={{ fontSize: "12px", color: "#b0b0b0" }}>{post.date}</span>
                  <span style={{ fontSize: "13px", color: "#d43b32", fontWeight: 600 }}>Читать &rarr;</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 1.5rem", background: "#f5f5f5", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 800, color: "#1a1a1a", marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            Остались вопросы?
          </h2>
          <p style={{ fontSize: "15px", color: "#6b6b6b", lineHeight: 1.7, marginBottom: "2rem" }}>
            Наши мастера бесплатно проконсультируют по выбору мебели в WhatsApp.
          </p>
          <a
            href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20проконсультироваться%20по%20выбору%20мебели."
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
