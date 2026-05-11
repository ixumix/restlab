import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RestLab — сайт для ресторана за 15 минут",
  description:
    "Конструктор сайтов для ресторанов, кафе, баров, кофеен, пиццерий и пекарен.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
