import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "บริการและความสนใจ | Makkhawat.dev",
  description:
    "ทักษะและบริการด้านการพัฒนาเว็บแอปพลิเคชัน REST API, Docker และ UI/UX ของ มรรควัฒน์ นันหน",
};

const services = [
  {
    id: "web",
    icon: "🌐",
    title: "พัฒนาเว็บไซต์ Responsive",
    detail:
      "สร้างเว็บแอปพลิเคชันด้วย React, Next.js และ Tailwind CSS ที่แสดงผลเหมาะสมทั้งมือถือและเดสก์ท็อป",
  },
  {
    id: "api",
    icon: "⚡",
    title: "พัฒนา Backend & REST API",
    detail:
      "ออกแบบและสร้าง API Endpoint ด้วย Next.js Route Handlers และ Node.js พร้อมส่งข้อมูล JSON",
  },
  {
    id: "docker",
    icon: "🐳",
    title: "จัดการ Container ด้วย Docker",
    detail:
      "ตั้งค่า Dockerfile และ Docker Compose เพื่อจำลองสภาพแวดล้อมให้เหมือนกันทุกเครื่อง",
  },
  {
    id: "ui",
    icon: "🎨",
    title: "ออกแบบ UI/UX & Accessibility",
    detail:
      "จัดวางโครงสร้างด้วย Semantic HTML5 ให้ใช้งานง่าย อ่านสบาย และรองรับ Screen Reader",
  },
];

export default function ServicesPage() {
  return (
    <section
      aria-labelledby="services-heading"
      className="mx-auto max-w-6xl px-4 py-12"
    >
      <div className="mb-10 max-w-2xl">
        <p className="mb-2 text-sm font-semibold tracking-wide text-brand uppercase">
          Services &amp; Interests
        </p>
        <h1
          id="services-heading"
          className="text-3xl font-bold text-slate-900 md:text-4xl"
        >
          บริการและความสนใจด้านเทคโนโลยี
        </h1>
        <p className="mt-3 text-slate-600">
          ทักษะและงานด้านการพัฒนาซอฟต์แวร์ที่กำลังศึกษาและลงมือปฏิบัติในระดับ ปวส. 1/1
          สาขาวิชาเทคโนโลยีสารสนเทศ
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((item) => (
          <article
            key={item.id}
            id={item.id}
            className="scroll-mt-20 rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-3 text-3xl" aria-hidden="true">
              {item.icon}
            </div>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              {item.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              {item.detail}
            </p>
          </article>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/contact"
          className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          ติดต่อสอบถามเพิ่มเติม
        </Link>
        <Link
          href="/"
          className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
        >
          ← กลับหน้าแรก
        </Link>
      </div>
    </section>
  );
}
