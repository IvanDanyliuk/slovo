import type { Metadata } from "next";
import { Onest } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { ThemeToggle } from "@/components/theme-toggle";
import "./globals.css";

const onest = Onest({ subsets: ["latin", "cyrillic"], variable: "--font-onest" });

export const metadata: Metadata = {
  title: "Слівця",
  description: "Вивчайте англійські слова за картками та тестами",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={onest.variable} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <header className="mx-auto flex max-w-3xl items-center justify-between border-b border-line px-5 py-4">
            <span className="font-semibold">Слівця</span>
            <ThemeToggle />
          </header>
          <main className="mx-auto max-w-3xl px-5 py-12">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
