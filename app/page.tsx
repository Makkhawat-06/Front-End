import Link from "next/link";
import Counter from "./components/Counter";

const features = [
  {
    icon: "🎨",
    title: "ออกแบบ Responsive",
    detail:
      "จัดวางหน้าเว็บแบบ Mobile-First ด้วย Tailwind CSS ให้แสดงผลลงตัวทั้งบนมือถือ 375px และเดสก์ท็อป 1280px",
  },
  {
    icon: "⚡",
    title: "พัฒนาด้วย Next.js",
    detail:
      "ใช้ App Router, Semantic HTML5 และ Metadata SEO เพื่อความเร็วและความถูกต้องตามมาตรฐานเว็บ",
  },
  {
    icon: "🐳",
    title: "รันผ่าน Docker Compose",
    detail:
      "จัดการสภาพแวดล้อมด้วย Dockerfile และ Docker Compose ให้รันโปรเจกต์ได้เหมือนกันทุกเครื่อง",
  },
  {
    icon: "🔀",
    title: "จัดการเวอร์ชันด้วย Git",
    detail:
      "แยก Feature Branch สำหรับแต่ละงาน ตรวจสอบโค้ดและ Merge กลับสู่ main อย่างเป็นระบบ",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section: 1 คอลัมน์บนมือถือ -> 2 คอลัมน์ตั้งแต่ md */}
      <section className="bg-linear-to-b from-teal-50 to-slate-50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="text-center md:text-left">
            <p className="mb-3 font-semibold text-brand">สวัสดีครับ 👋 ผมชื่อ</p>
            <h1 className="mb-4 text-4xl leading-tight font-bold text-slate-900 md:text-5xl">
              มรรควัฒน์ นันหน
              <br />
              <span className="text-brand">IT &amp; Web Developer</span>
            </h1>
            <p className="mb-8 text-lg text-slate-600">
              นักศึกษา ปวส. 1/1 สาขาวิชาเทคโนโลยีสารสนเทศ ที่มุ่งมั่นพัฒนาเว็บแอปพลิเคชัน
              แบบ Responsive, REST API และระบบ Container ด้วย Docker
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Link
                href="/services"
                className="rounded-lg bg-brand px-6 py-3 text-center font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                ดูบริการของฉัน
              </Link>
              <Link
                href="/contact"
                className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-center font-semibold text-slate-800 transition-colors hover:bg-slate-100"
              >
                ติดต่อฉัน
              </Link>
            </div>
          </div>

          {/* ภาพจำลองหน้าจอเว็บไซต์ สร้างจาก div + Tailwind ล้วน */}
          <div
            aria-hidden="true"
            className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
          >
            <div className="mb-4 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
            </div>
            <div className="mb-3 h-6 w-2/3 rounded bg-teal-200" />
            <div className="mb-2 h-3 rounded bg-slate-200" />
            <div className="mb-6 h-3 w-5/6 rounded bg-slate-200" />
            <div className="grid grid-cols-3 gap-3">
              <div className="h-16 rounded-lg bg-teal-100" />
              <div className="h-16 rounded-lg bg-emerald-100" />
              <div className="h-16 rounded-lg bg-amber-100" />
            </div>
          </div>
        </div>
      </section>

      {/* Features: 1 คอลัมน์บนมือถือ -> 2 ตั้งแต่ sm -> 4 ตั้งแต่ lg */}
      <section
        aria-labelledby="features-title"
        className="mx-auto max-w-6xl px-4 py-16"
      >
        <h2
          id="features-title"
          className="mb-10 text-center text-3xl font-bold text-slate-900"
        >
          จุดเด่นและสิ่งที่กำลังเรียนรู้
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-3 text-3xl" aria-hidden="true">
                {item.icon}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Counter */}
      <section
        aria-labelledby="counter-title"
        className="mx-auto max-w-6xl px-4 pb-16"
      >
        <Counter />
      </section>
    </>
  );
}
