import Link from "next/link";

const profileDetails = [
  { label: "ชื่อ-นามสกุล", value: "มรรควัฒน์ นันหน" },
  { label: "ระดับชั้น / ห้อง", value: "ปวส. 1/1" },
  { label: "สาขาวิชา", value: "เทคโนโลยีสารสนเทศ" },
  { label: "อีเมลสถาบัน", value: "69319010006@bncc.ac.th" },
  { label: "GitHub", value: "Makkhawat-06" },
];

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
          About Me
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
          เกี่ยวกับฉัน
        </h1>
        <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
          สวัสดีครับ ผมชื่อ <strong className="text-slate-900 dark:text-white">มรรควัฒน์ นันหน</strong>{" "}
          นักศึกษาระดับ <strong className="text-slate-900 dark:text-white">ปวส. 1/1</strong>{" "}
          สาขาวิชา <strong className="text-slate-900 dark:text-white">เทคโนโลยีสารสนเทศ</strong>{" "}
          กำลังเรียนรู้การพัฒนาเว็บแอปพลิเคชันสมัยใหม่ด้วย Next.js, การจัดการ Container ด้วย Docker
          และการทำงานร่วมกันผ่านระบบควบคุมเวอร์ชัน Git และ GitHub
        </p>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {profileDetails.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {item.label}
              </dt>
              <dd className="mt-1 font-semibold text-slate-900 dark:text-white">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
          ความสนใจด้านเทคโนโลยี
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
          <li>การพัฒนา Full-stack Web Application ด้วย Next.js และ TypeScript</li>
          <li>การออกแบบ REST API และจัดการข้อมูล JSON ฝั่ง Backend</li>
          <li>การทำ Containerization ด้วย Docker และ Docker Compose</li>
          <li>การใช้งาน Git Workflow (Branch, Merge, Conflict Resolution)</li>
        </ul>
      </section>

      <div>
        <Link
          href="/"
          className="inline-flex items-center rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          ← กลับหน้าแรก
        </Link>
      </div>
    </div>
  );
}
