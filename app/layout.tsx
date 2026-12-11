import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "./components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "มรรควัฒน์ นันหน | เว็บไซต์ Next.js ส่วนตัวบน Docker",
  description:
    "เว็บไซต์แนะนำตัวของ มรรควัฒน์ นันหน ปวส. 1/1 สาขาวิชาเทคโนโลยีสารสนเทศ พัฒนาด้วย Next.js และรันบน Docker Compose",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Navbar />
        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-10">
          {children}
        </main>
        <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          © 2026 มรรควัฒน์ นันหน — ปวส. 1/1 สาขาวิชาเทคโนโลยีสารสนเทศ
        </footer>
      </body>
    </html>
  );
}
