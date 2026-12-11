import Link from "next/link";

const contactChannels = [
  {
    title: "อีเมล (Email)",
    value: "69319010006@bncc.ac.th",
    href: "mailto:69319010006@bncc.ac.th",
    description: "ติดต่อเรื่องการเรียน งานกลุ่ม หรือสอบถามโปรเจกต์",
  },
  {
    title: "GitHub",
    value: "github.com/Makkhawat-06",
    href: "https://github.com/Makkhawat-06",
    description: "แหล่งรวมซอร์สโค้ดและโปรเจกต์การพัฒนาเว็บ",
  },
  {
    title: "ข้อมูลนักศึกษา",
    value: "มรรควัฒน์ นันหน (ปวส. 1/1)",
    href: "/about",
    description: "สาขาวิชาเทคโนโลยีสารสนเทศ",
  },
];

export default function ContactPage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
          Contact
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
          ช่องทางติดต่อ
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          สามารถติดต่อ <strong className="text-slate-900 dark:text-white">มรรควัฒน์ นันหน</strong>{" "}
          (ปวส. 1/1 สาขาวิชาเทคโนโลยีสารสนเทศ) ได้ตามช่องทางด้านล่างนี้
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {contactChannels.map((channel) => (
            <div
              key={channel.title}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/60"
            >
              <div>
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {channel.title}
                </h2>
                <p className="mt-2 break-all font-mono text-sm font-medium text-sky-600 dark:text-sky-400">
                  {channel.value}
                </p>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                  {channel.description}
                </p>
              </div>
              <a
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="mt-4 inline-block text-xs font-semibold text-sky-700 hover:underline dark:text-sky-300"
              >
                เปิดลิงก์ →
              </a>
            </div>
          ))}
        </div>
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
