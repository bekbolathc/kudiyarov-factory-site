import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kudiyarov Factory — Диваны и Кровати на Заказ в Алматы",
  description:
    "Производим диваны, кровати и матрасы под заказ в Алматы. Собственный цех. Гарантия 3 года. Срок 14–21 день. Бесплатная доставка по Алматы.",
};

const products = [
  {
    title: "Диваны",
    subtitle: "Угловые · Прямые · Модульные",
    desc: "Изготавливаем диваны любых конфигураций под ваш размер и интерьер.",
    price: "от 250 000 KZT",
    href: "/divany",
    emoji: "🛋️",
  },
  {
    title: "Кровати",
    subtitle: "Двуспальные · С механизмом",
    desc: "Кровати с подъёмным механизмом, мягкими изголовьями и каркасами из массива.",
    price: "от 200 000 KZT",
    href: "/krovati",
    emoji: "🛏️",
  },
  {
    title: "Матрасы",
    subtitle: "Ортопедические · Пружинные",
    desc: "Ортопедические матрасы из собственного производства для здорового сна.",
    price: "от 80 000 KZT",
    href: "/matrasy",
    emoji: "💤",
  },
];

const steps = [
  { num: "01", title: "Заявка", desc: "Напишите в WhatsApp — ответим за 5 минут. Уточним размеры, стиль и ткань." },
  { num: "02", title: "Дизайн", desc: "Предложим варианты с 3D-визуализацией. Подберём цвет и материал под ваш интерьер." },
  { num: "03", title: "Производство", desc: "Изготавливаем в собственном цехе в Алматы. Срок — 14 до 21 дня." },
  { num: "04", title: "Доставка", desc: "Привезём и соберём бесплатно по Алматы. Доставка в Астану и другие города." },
];

const reviews = [
  { name: "Алия М.", date: "2025", text: "Заказала диван — уже 5 лет стоит как новый. Качество отличное, Арман всегда на связи!", rating: 5 },
  { name: "Нурлан К.", date: "2024", text: "Сделали кровать с подъёмным механизмом точно в срок. Цена соответствует качеству.", rating: 5 },
  { name: "Гульнара С.", date: "2025", text: "Угловой диван под заказ — сделали именно так как хотела. Очень довольна результатом!", rating: 5 },
  { name: "Ержан Б.", date: "2024", text: "Матрас ортопедический — сплю хорошо уже год. Рекомендую всем!", rating: 5 },
  { name: "Сауле Т.", date: "2025", text: "Производство в Алматы, всё своё. Видела сама на экскурсии в цех. Доверяю полностью.", rating: 5 },
];

const faqs = [
  {
    q: "Сколько стоит диван на заказ в Алматы?",
    a: "Стоимость дивана начинается от 250 000 KZT в зависимости от размера, конфигурации и материала. Точную цену рассчитаем бесплатно по вашим параметрам.",
  },
  {
    q: "Какой срок изготовления мебели?",
    a: "Стандартный срок изготовления — 14 до 21 рабочих дней с момента подтверждения заказа и выбора ткани.",
  },
  {
    q: "Доставляете ли в Астану?",
    a: "Да, осуществляем доставку по всему Казахстану: Алматы (бесплатно), Астана, Шымкент, Костанай. Стоимость доставки рассчитывается индивидуально.",
  },
  {
    q: "Есть ли гарантия на мебель?",
    a: "Да, на всю мебель собственного производства предоставляем гарантию 3 года. При возникновении проблем — бесплатный ремонт.",
  },
  {
    q: "Можно ли посмотреть мебель вживую?",
    a: "Да, приглашаем в наш шоурум: ЖК O'NER, просп. Абая 165/2, блок 12, 1 этаж, Алматы. Режим работы: ежедневно с 10:00 до 20:00.",
  },
];

export default function HomePage() {
  return (
    <>
      <Nav />
      <WhatsAppButton />

      {/* HERO */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          padding: "0 1.5rem",
          paddingTop: "72px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: "20%",
            right: "-10%",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(181,114,74,0.05) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          aria-hidden
          style={{
            position: "absolute",
            bottom: "10%",
            left: "-5%",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(74,144,217,0.05) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: "1280px", margin: "0 auto", width: "100%" }}>
          <div style={{ maxWidth: "780px" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(181,114,74,0.07)",
                border: "1px solid rgba(181,114,74,0.25)",
                borderRadius: "100px",
                padding: "6px 16px",
                marginBottom: "2rem",
              }}
            >
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#b5724a", display: "inline-block" }} />
              <span style={{ fontSize: "13px", fontWeight: 600, color: "#b5724a", letterSpacing: "0.05em" }}>
                Собственное производство · Алматы
              </span>
            </div>

            <h1
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                fontWeight: 500,
                lineHeight: 1.1,
                letterSpacing: "-0.01em",
                marginBottom: "1.5rem",
                color: "#1c1917",
                fontFamily: "'Cormorant Garamond', Georgia, serif",
              }}
            >
              Диваны и кровати{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #b5724a, #c9865f)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                под заказ
              </span>{" "}
              в Алматы
            </h1>

            <p
              style={{
                fontSize: "clamp(1rem, 2vw, 1.2rem)",
                color: "#7a7068",
                lineHeight: 1.7,
                marginBottom: "2.5rem",
                maxWidth: "580px",
              }}
            >
              Производим мягкую мебель по вашим размерам, цвету и дизайну. Собственный цех, гарантия 3 года, срок 14–21 день.
            </p>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "3.5rem" }}>
              <a
                href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20узнать%20о%20вашей%20мебели."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "#b5724a",
                  color: "#faf8f5",
                  padding: "16px 32px",
                  borderRadius: "10px",
                  fontSize: "16px",
                  fontWeight: 700,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                Получить прайс в WhatsApp
              </a>
              <Link
                href="/portfolio"
                style={{
                  background: "transparent",
                  color: "#1c1917",
                  padding: "16px 32px",
                  borderRadius: "10px",
                  fontSize: "16px",
                  fontWeight: 600,
                  textDecoration: "none",
                  border: "1px solid #d4cec5",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                Смотреть портфолио
              </Link>
            </div>

            <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
              {[
                { value: "5 000+", label: "Довольных клиентов" },
                { value: "6 лет", label: "На рынке" },
                { value: "1000 м²", label: "Площадь цеха" },
                { value: "30", label: "Мастеров в команде" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#b5724a" }}>{value}</div>
                  <div style={{ fontSize: "12px", color: "#7a7068", marginTop: "2px" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section style={{ padding: "6rem 1.5rem", background: "#faf8f5" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ marginBottom: "3.5rem" }}>
            <p style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
              Каталог
            </p>
            <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "#1c1917" }}>
              Наши продукты
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
            {products.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                style={{
                  background: "#e8e2d9",
                  borderRadius: "16px",
                  border: "1px solid #d4cec5",
                  padding: "2rem",
                  textDecoration: "none",
                  display: "block",
                }}
              >
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{p.emoji}</div>
                <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "#1c1917", marginBottom: "0.25rem" }}>{p.title}</h3>
                <p style={{ fontSize: "13px", color: "#b5724a", fontWeight: 600, marginBottom: "0.75rem" }}>{p.subtitle}</p>
                <p style={{ fontSize: "14px", color: "#7a7068", lineHeight: 1.6, marginBottom: "1.5rem" }}>{p.desc}</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "#b5724a" }}>{p.price}</span>
                  <span style={{ fontSize: "13px", color: "#7a7068" }}>Смотреть &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section style={{ padding: "6rem 1.5rem", background: "#f0ebe3" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ marginBottom: "3.5rem" }}>
            <p style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Процесс</p>
            <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "#1c1917" }}>
              Как мы работаем
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2rem" }}>
            {steps.map((s) => (
              <div key={s.num}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    background: "rgba(181,114,74,0.07)",
                    border: "1px solid rgba(181,114,74,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "13px",
                    fontWeight: 800,
                    color: "#b5724a",
                    marginBottom: "1.25rem",
                  }}
                >
                  {s.num}
                </div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#1c1917", marginBottom: "0.5rem" }}>{s.title}</h3>
                <p style={{ fontSize: "14px", color: "#7a7068", lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section style={{ padding: "6rem 1.5rem", background: "#faf8f5" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "4rem",
              alignItems: "center",
            }}
          >
            <div>
              <p style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Наши преимущества</p>
              <h2 style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "#1c1917", marginBottom: "1.5rem" }}>
                Почему выбирают Kudiyarov Factory
              </h2>
              <p style={{ fontSize: "15px", color: "#7a7068", lineHeight: 1.7, marginBottom: "2rem" }}>
                Мы не магазин-посредник. Мы сами производим мебель в собственном цехе — это означает контроль качества на каждом этапе и честную цену без наценки перекупщика.
              </p>
              <a
                href="https://wa.me/77470930000"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#b5724a",
                  color: "#faf8f5",
                  padding: "14px 28px",
                  borderRadius: "10px",
                  fontWeight: 700,
                  fontSize: "15px",
                  textDecoration: "none",
                }}
              >
                Обсудить заказ
              </a>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              {[
                { icon: "🏭", title: "Собственный цех 1000 м²", desc: "30 мастеров, полный цикл производства под одной крышей" },
                { icon: "⭐", title: "Рейтинг 5.0 на 2GIS", desc: "126 отзывов от реальных покупателей" },
                { icon: "🛡️", title: "Гарантия 3 года", desc: "На всю продукцию собственного производства" },
                { icon: "🌲", title: "Без ДСП и МДФ", desc: "Только натуральное дерево и берёзовая фанера — без OSB и ДСП" },
                { icon: "📐", title: "Любые размеры", desc: "Изготовим по вашим точным замерам и эскизам" },
                { icon: "🎨", title: "Ткани комфорт и премиум", desc: "Китай, Турция, Европа — более 100 цветов и фактур" },
              ].map((f) => (
                <div
                  key={f.title}
                  style={{
                    background: "#e8e2d9",
                    borderRadius: "12px",
                    border: "1px solid #d4cec5",
                    padding: "1.25rem",
                  }}
                >
                  <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{f.icon}</div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#1c1917", marginBottom: "0.25rem" }}>{f.title}</div>
                  <div style={{ fontSize: "12px", color: "#7a7068", lineHeight: 1.5 }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section style={{ padding: "6rem 1.5rem", background: "#f0ebe3" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <p style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Отзывы</p>
              <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 3rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "#1c1917" }}>
                Что говорят клиенты
              </h2>
            </div>
            <a
              href="https://2gis.kz/almaty/firm/70000001081095857/tab/reviews"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: "14px", color: "#b5724a", textDecoration: "none", fontWeight: 600 }}
            >
              Все отзывы на 2GIS &rarr;
            </a>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.25rem" }}>
            {reviews.map((r) => (
              <div
                key={r.name}
                style={{
                  background: "#e8e2d9",
                  borderRadius: "14px",
                  border: "1px solid #d4cec5",
                  padding: "1.5rem",
                }}
              >
                <div style={{ color: "#b5724a", fontSize: "1rem", marginBottom: "0.75rem", letterSpacing: "2px" }}>
                  {"★".repeat(r.rating)}
                </div>
                <p style={{ fontSize: "14px", color: "#1c1917", lineHeight: 1.7, marginBottom: "1rem" }}>
                  &ldquo;{r.text}&rdquo;
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "13px", fontWeight: 600, color: "#7a7068" }}>{r.name}</span>
                  <span style={{ fontSize: "12px", color: "#a09890" }}>{r.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: "2.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "1rem",
              padding: "1.5rem",
              background: "#e8e2d9",
              borderRadius: "14px",
              border: "1px solid rgba(181,114,74,0.12)",
              flexWrap: "wrap",
            }}
          >
            <div style={{ fontSize: "2.5rem", fontWeight: 800, color: "#b5724a" }}>5.0</div>
            <div>
              <div style={{ color: "#b5724a", fontSize: "1.2rem", letterSpacing: "3px" }}>&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <div style={{ fontSize: "13px", color: "#7a7068" }}>126 отзывов на 2GIS</div>
            </div>
            <a
              href="https://2gis.kz/almaty/firm/70000001081095857/tab/reviews"
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginLeft: "auto", fontSize: "13px", color: "#b5724a", textDecoration: "none", fontWeight: 600 }}
            >
              Читать все &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "6rem 1.5rem", background: "#faf8f5" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ marginBottom: "3rem", textAlign: "center" }}>
            <p style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>FAQ</p>
            <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "#1c1917" }}>
              Частые вопросы
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {faqs.map((f) => (
              <div
                key={f.q}
                style={{
                  background: "#e8e2d9",
                  borderRadius: "12px",
                  border: "1px solid #d4cec5",
                  padding: "1.5rem",
                }}
              >
                <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#1c1917", marginBottom: "0.75rem" }}>{f.q}</h3>
                <p style={{ fontSize: "14px", color: "#7a7068", lineHeight: 1.7 }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "6rem 1.5rem",
          background: "linear-gradient(135deg, #e8e2d9 0%, #faf8f5 100%)",
          borderTop: "1px solid #d4cec5",
          borderBottom: "1px solid #d4cec5",
        }}
      >
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: "13px", fontWeight: 700, color: "#b5724a", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem" }}>
            Готовы к заказу?
          </p>
          <h2
            style={{
              fontSize: "clamp(1.75rem, 4vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#1c1917",
              marginBottom: "1.25rem",
            }}
          >
            Получите прайс за 5 минут
          </h2>
          <p style={{ fontSize: "16px", color: "#7a7068", lineHeight: 1.7, marginBottom: "2.5rem" }}>
            Напишите нам в WhatsApp — бесплатно рассчитаем стоимость вашей мебели, подберём материал и срок изготовления.
          </p>
          <a
            href="https://wa.me/77470930000?text=Здравствуйте!%20Хочу%20заказать%20мебель.%20Можете%20рассчитать%20стоимость?"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              background: "#b5724a",
              color: "#faf8f5",
              padding: "18px 40px",
              borderRadius: "12px",
              fontSize: "17px",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Написать в WhatsApp
          </a>
          <p style={{ fontSize: "13px", color: "#a09890", marginTop: "1rem" }}>
            Или приходите в шоурум: ЖК O&apos;NER, просп. Абая 165/2, Алматы · Пн–Вс 10:00–18:30
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "2rem", marginTop: "2rem", flexWrap: "wrap" }}>
            <a
              href="https://www.instagram.com/kudiyarovfactory/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#7a7068", textDecoration: "none", fontWeight: 500 }}
            >
              <span style={{ fontSize: "18px" }}>📸</span>
              <span>195 000 подписчиков в Instagram</span>
            </a>
            <a
              href="https://2gis.kz/almaty/firm/70000001081095857"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#7a7068", textDecoration: "none", fontWeight: 500 }}
            >
              <span style={{ fontSize: "18px" }}>⭐</span>
              <span>5.0 · 126 отзывов на 2GIS</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
