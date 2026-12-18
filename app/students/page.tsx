import type { Metadata } from "next";
import StudentsDashboard from "./StudentsDashboard";

export const metadata: Metadata = {
  title: "ระบบคะแนนนักศึกษา | Makkhawat.dev",
  description:
    "แปลง กรอง และสรุปผลคะแนนนักศึกษาด้วย ES6+ (map, filter, reduce, Math.min และ Spread)",
};

export default function StudentsPage() {
  return <StudentsDashboard />;
}
