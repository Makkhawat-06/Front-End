import Link from "next/link";
import Counter from "./components/Counter";

const skills = [
  { name: "HTML5 & CSS3", level: "โครงสร้างและตกแต่งหน้าเว็บ Responsive ด้วย Tailwind CSS" },
  { name: "JavaScript / TypeScript", level: "พัฒนาเว็บแอปพลิเคชันแบบ Type-safe" },
  { name: "React & Next.js", level: "Frontend & Full-stack Framework" },
  { name: "Node.js & REST API", level: "พัฒนา Backend และ API Endpoint" },
  { name: "Docker & Docker Compose", level: "จำลองสภาพแวดล้อมและรัน Container" },
  { name: "Git & GitHub", level: "การจัดการเวอร์ชัน Branch, Merge และแก้ Conflict" },
  { name: "SQL & Database", level: "ออกแบบและจัดการฐานข้อมูล" },
];

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-gradient-to-br from-sky-600 to-indigo-700 p-8 text-white shadow-lg">
        <p className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-medium tracking-wide">
          ใบงานที่ 1 • Next.js + Docker Compose + Git
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          มรรควัฒน์ นันหน
        </h1>
        <p className="mt-2 text-base text-sky-100 sm:text-lg">
          นักศึกษาระดับ ปวส. 1/1 • สาขาวิชาเทคโนโลยีสารสนเทศ
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-sky-50/90">
          เว็บไซต์ส่วนตัวสำหรับแสดงข้อมูลประวัติ ทักษะด้านเทคโนโลยี และตัวอย่างการทำงานของ
          Next.js ร่วมกับ Docker Compose และระบบควบคุมเวอร์ชัน Git
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/about"
            className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-sky-700 transition-colors hover:bg-sky-50"
          >
            ดูข้อมูลส่วนตัว (/about)
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/20"
          >
            ช่องทางติดต่อ (/contact)
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          รายการทักษะ (Skills)
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white">
                {skill.name}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {skill.level}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Counter />
    </div>
  );
}
