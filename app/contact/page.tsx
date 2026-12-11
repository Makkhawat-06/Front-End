import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ติดต่อฉัน | Makkhawat.dev",
  description:
    "ช่องทางติดต่อ มรรควัฒน์ นันหน อีเมลสถาบันและบัญชี GitHub สำหรับติดต่อเรื่องการเรียนและโปรเจกต์",
};

const contactChannels = [
  {
    title: "อีเมลสถาบัน (Email)",
    value: "69319010006@bncc.ac.th",
    href: "mailto:69319010006@bncc.ac.th",
    actionText: "ส่งอีเมล →",
    description: "ติดต่อสอบถามเรื่องงาน โปรเจกต์ หรือการเรียน",
  },
  {
    title: "GitHub Repository",
    value: "github.com/Makkhawat-06",
    href: "https://github.com/Makkhawat-06",
    actionText: "เปิดโปรไฟล์ GitHub →",
    description: "ดูซอร์สโค้ดและประวัติการพัฒนาโปรเจกต์ต่าง ๆ",
  },
  {
    title: "API ข้อมูลนักศึกษา",
    value: "/api/hello",
    href: "/api/hello",
    actionText: "ดูผลลัพธ์ JSON →",
    description: "เรียกดูข้อมูลนักศึกษาในรูปแบบ JSON Endpoint",
  },
];

export default function ContactPage() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl space-y-8 px-4 py-12"
    >
      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold tracking-wider text-brand uppercase">
          Contact
        </p>
        <h1
          id="contact-heading"
          className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl"
        >
          ช่องทางติดต่อ
        </h1>
        <p className="mt-3 text-slate-600">
          สามารถติดต่อ{" "}
          <strong className="font-semibold text-slate-900">มรรควัฒน์ นันหน</strong>{" "}
          (ปวส. 1/1 สาขาวิชาเทคโนโลยีสารสนเทศ) ได้ตามช่องทางด้านล่างนี้
        </p>

        <address className="mt-6 grid gap-6 not-italic sm:grid-cols-2 lg:grid-cols-3">
          {contactChannels.map((channel) => (
            <article
              key={channel.title}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5"
            >
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  {channel.title}
                </h2>
                <p className="mt-2 break-all font-mono text-sm font-medium text-brand">
                  {channel.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {channel.description}
                </p>
              </div>
              <a
                href={channel.href}
                target={
                  channel.href.startsWith("http") || channel.href === "/api/hello"
                    ? "_blank"
                    : undefined
                }
                rel={
                  channel.href.startsWith("http") || channel.href === "/api/hello"
                    ? "noopener noreferrer"
                    : undefined
                }
                className="mt-4 inline-block text-sm font-semibold text-brand hover:text-brand-dark hover:underline"
              >
                {channel.actionText}
              </a>
            </article>
          ))}
        </address>
      </article>

      <div>
        <Link
          href="/"
          className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
        >
          ← กลับหน้าแรก
        </Link>
      </div>
    </section>
  );
}
