import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Kudiyarov Factory — Диваны и Кровати на Заказ в Алматы",
    template: "%s | Kudiyarov Factory",
  },
  description:
    "Производим диваны, кровати и матрасы под заказ в Алматы. Собственное производство. Гарантия 3 года. Срок изготовления 14–21 день. Рейтинг 4.8/5 на 2GIS.",
  keywords: [
    "диваны алматы",
    "кровати на заказ алматы",
    "матрасы алматы",
    "диван на заказ алматы",
    "мягкая мебель алматы",
    "производство диванов алматы",
    "мебель на заказ алматы",
    "kudiyarov factory",
  ],
  authors: [{ name: "Kudiyarov Factory" }],
  creator: "Kudiyarov Factory",
  publisher: "Kudiyarov Factory",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "ru_KZ",
    url: "https://kudiyarov.kz",
    siteName: "Kudiyarov Factory",
    title: "Kudiyarov Factory — Диваны и Кровати на Заказ в Алматы",
    description:
      "Собственное производство мягкой мебели. Диваны, кровати, матрасы по вашим размерам. Гарантия 3 года.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kudiyarov Factory — Диваны на заказ Алматы",
    description: "Производим диваны и кровати под заказ. Гарантия 3 года.",
  },
  alternates: {
    canonical: "https://kudiyarov.kz",
  },
  icons: {
    icon: "/favicon.ico",
  },
  verification: {
    google: "YOUR_GOOGLE_VERIFICATION_CODE",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Outfit:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FurnitureStore",
              name: "Kudiyarov Factory",
              url: "https://kudiyarov.kz",
              telephone: "+77470930000",
              priceRange: "$$",
              address: {
                "@type": "PostalAddress",
                streetAddress: "просп. Абая, 165/2, блок 12",
                addressLocality: "Алматы",
                addressCountry: "KZ",
                postalCode: "050046",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 43.238949,
                longitude: 76.889709,
              },
              openingHours: "Mo-Su 10:00-20:00",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                reviewCount: "109",
              },
              description:
                "Собственное производство диванов, кроватей и матрасов под заказ в Алматы. Гарантия 3 года.",
              sameAs: [
                "https://www.instagram.com/kudiyarov.mebel",
                "https://2gis.kz/almaty/firm/70000001081095857",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen" style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
