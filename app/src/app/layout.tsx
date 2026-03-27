import type { Metadata } from "next";
import "./globals.css";
import TopAppBar from "@/components/TopAppBar";
import BottomNavBar from "@/components/BottomNavBar";

export const metadata: Metadata = {
  title: "Escrituras Sagradas",
  description: "Um aplicativo moderno para leitura da Bíblia",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,700;1,400&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background text-on-surface font-inter min-h-screen selection:bg-secondary/30" suppressHydrationWarning>
        <TopAppBar />
        <main className="pb-32 pt-16">
          {children}
        </main>
        <BottomNavBar />
      </body>
    </html>
  );
}
