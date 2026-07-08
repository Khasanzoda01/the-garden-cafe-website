import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Garden Cafe — Лаунж-ресторан в Парке Ахмади Дониш",
  description:
    "The Garden Cafe: премиальная атмосфера, изысканные вкусы и волшебное освещение в Парке Ахмади Дониш, Душанбе. Бронируйте столик по номеру 946-07-07-07. Работаем с 12:00 до 02:00.",
  keywords: [
    "The Garden Cafe",
    "Garden Cafe Dushanbe",
    "ресторан Душанбе",
    "лаунж Душанбе",
    "Парк Ахмади Дониш",
    "бронирование столика",
    "корпоративы Душанбе",
    "банкеты Душанбе",
  ],
  openGraph: {
    title: "The Garden Cafe — Лаунж-ресторан в саду",
    description:
      "Приходи за атмосферой, оставайся за вкусом. Роскошный лаунж-ресторан в Парке Ахмади Дониш. Бронь: 946-07-07-07.",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gc-emerald-950 text-white">
        {children}
      </body>
    </html>
  );
}
