import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    name: "มรรควัฒน์ นันหน",
    year: "ปวส. 1/1",
    major: "เทคโนโลยีสารสนเทศ",
    email: "69319010006@bncc.ac.th",
    github: "Makkhawat-06",
    skills: [
      "HTML5 & CSS3",
      "JavaScript / TypeScript",
      "React & Next.js",
      "Node.js & REST API",
      "Docker & Docker Compose",
      "Git & GitHub",
    ],
    message: "สวัสดีจาก Next.js API ของ มรรควัฒน์ นันหน",
  });
}
