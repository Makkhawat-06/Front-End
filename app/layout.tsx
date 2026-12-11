import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "มรรควัฒน์ นันหน | เว็บไซต์ Portfolio ส่วนตัว",
  description:
    "เว็บไซต์แฟ้มสะสมผลงานของ มรรควัฒน์ นันหน นักศึกษา ปวส. 1/1 สาขาวิชาเทคโนโลยีสารสนเทศ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body
        className={`${notoSansThai.className} flex min-h-screen flex-col bg-slate-50 text-slate-800 antialiased`}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
