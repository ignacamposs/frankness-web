import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Syne, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jakarta',
});

const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-syne',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'FRANKNESS WORLD — Streetwear & Design',
  description:
    'Colección oficial Frankness World. Abrigos, pantalones relaxed, serie ICONS y accesorios. 6 cuotas sin interés y 10% OFF transferencia.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${jakarta.variable} ${syne.variable} ${jetbrains.variable} scroll-smooth`}
    >
      <body className="font-[family-name:var(--font-jakarta)] antialiased bg-[#F4F3EF] text-[#111111] selection:bg-[#111111] selection:text-[#F4F3EF]">
        {children}
      </body>
    </html>
  );
}