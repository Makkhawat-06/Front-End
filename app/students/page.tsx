import type { Metadata } from "next";
import { PassScoreProvider } from "@/app/components/students/PassScoreProvider";
import StudentBoard from "@/app/components/students/StudentBoard";

export const metadata: Metadata = {
  title: "ระบบคะแนนนักศึกษา | Makkhawat.dev",
  description:
    "จัดการและสรุปผลคะแนนนักศึกษาด้วย StudentBoard, GradeSummary, studentsReducer และ useLocalStorage",
};

export default function StudentsPage() {
  return (
    <PassScoreProvider>
      <StudentBoard />
    </PassScoreProvider>
  );
}
