import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"], display: "swap", weight: ["400", "500", "600", "700"], variable: "--font-inter" });\nconst montserrat = Montserrat({ subsets: ["latin", "cyrillic"], display: "swap", weight: ["600", "700"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  title: "Anime Catalog",
  description: "A starting point for an anime catalog.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={`${inter.variable} ${montserrat.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem themes={["light", "dark"]}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
