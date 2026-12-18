import type { Metadata } from "next";
import ProgressBoard from "./ProgressBoard";

export const metadata: Metadata = {
  title: "ความก้าวหน้าการเรียนรู้ | Makkhawat.dev",
  description:
    "ติดตามความก้าวหน้าการเรียนรู้และผลงานในแต่ละหน่วยด้วย TypeScript Strict Mode",
};

export default function ProgressPage() {
  return <ProgressBoard />;
}
