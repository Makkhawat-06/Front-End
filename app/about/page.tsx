import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "เกี่ยวกับฉัน | Makkhawat.dev",
  description:
    "ข้อมูลส่วนตัว ประวัติการศึกษา และความสนใจด้านเทคโนโลยีของ มรรควัฒน์ นันหน ปวส. 1/1 สาขาวิชาเทคโนโลยีสารสนเทศ",
};

const profileDetails = [
  { label: "ชื่อ-นามสกุล", value: "มรรควัฒน์ นันหน" },
  { label: "ระดับชั้น / ห้อง", value: "ปวส. 1/1" },
  { label: "สาขาวิชา", value: "เทคโนโลยีสารสนเทศ" },
  { label: "อีเมลสถาบัน", value: "69319010006@bncc.ac.th" },
  { label: "GitHub", value: "Makkhawat-06" },
];

const interests = [
  {
    title: "Front-End & Responsive Web",
    description:
      "พัฒนาหน้าเว็บด้วย Next.js, TypeScript และ Tailwind CSS ให้รองรับทั้งหน้าจอมือถือและเดสก์ท็อป",
  },
  {
    title: "Back-End & REST API",
    description:
      "ออกแบบ Route Handlers และ API Endpoint สำหรับส่งข้อมูล JSON อย่างเป็นมาตรฐาน",
  },
  {
    title: "Docker & Git Workflow",
    description:
      "ใช้งาน Docker Compose ร่วมกับการแตก Branch, Merge และแก้ Conflict บน GitHub",
  },
];

export default function AboutPage() {
  return (
    <section
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl space-y-8 px-4 py-12"
    >
      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold tracking-wider text-brand uppercase">
          About Me
        </p>
        <h1
          id="about-heading"
          className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl"
        >
          เกี่ยวกับฉัน
        </h1>
        <p className="mt-4 leading-relaxed text-slate-600">
          สวัสดีครับ ผมชื่อ{" "}
          <strong className="font-semibold text-slate-900">มรรควัฒน์ นันหน</strong>{" "}
          นักศึกษาระดับ{" "}
          <strong className="font-semibold text-slate-900">ปวส. 1/1</strong>{" "}
          สาขาวิชา{" "}
          <strong className="font-semibold text-slate-900">เทคโนโลยีสารสนเทศ</strong>{" "}
          กำลังฝึกฝนการออกแบบเว็บด้วย Semantic HTML5, Tailwind CSS, Next.js และ Docker
        </p>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profileDetails.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <dt className="text-xs font-medium text-slate-500">
                {item.label}
              </dt>
              <dd className="mt-1 break-all font-semibold text-slate-900">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </article>

      <section aria-labelledby="interests-heading" className="space-y-4">
        <h2
          id="interests-heading"
          className="text-2xl font-bold text-slate-900"
        >
          ความสนใจด้านเทคโนโลยี
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {interests.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/services"
          className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          ดูบริการและความสนใจ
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
