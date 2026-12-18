import { milestones, type Milestone, type Status } from "../data/milestones";
import { students, getGrade, type Student } from "../data/students";
import { countBy } from "../lib/utils";

// ============================================================
// ใบงานที่ 4: ฝึกปฏิบัติ TypeScript (playground/07-my-types.ts)
// ผู้จัดทำ: มรรควัฒน์ นันหน (ปวส. 1/1 สาขาวิชาเทคโนโลยีสารสนเทศ)
// ============================================================

// 1. Interface และ Optional Property (?)
// กำหนดโครงสร้างข้อมูลที่ชัดเจน พร้อม Property แบบไม่บังคับ (finishedAt?: string)
interface CourseNote {
  code: string;
  topic: string;
  hours: number;
  finishedAt?: string;
}

const tsNote: CourseNote = {
  code: "TS-04",
  topic: "TypeScript Strict Mode",
  hours: 3,
  finishedAt: "18 ธ.ค. 2569",
};

console.log("=== 1. Interface & Optional Property ===");
console.log(tsNote);

// 2. Union Type และ Record<Status, string>
// บังคับให้ครอบคลุมทุกสถานะ ("done" | "doing" | "todo" | "review") หากขาดจะแจ้ง Type Error ทันที
const statusLabelMap: Record<Status, string> = {
  done: "เรียนจบแล้ว",
  review: "กำลังทบทวน",
  doing: "กำลังเรียน",
  todo: "ยังไม่เริ่ม",
};

console.log("\n=== 2. Union Type & Record<Status, string> ===");
console.log(
  milestones.map((m) => `${m.unit}: ${m.title} [${statusLabelMap[m.status]}]`)
);

// 3. Generics (<T, K>)
// ฟังก์ชันที่รับชนิดข้อมูลยืดหยุ่นแต่ยังคง Type Safety โดยไม่ต้องใช้ any
function wrapResponse<T>(data: T, source: string): { source: string; total?: number; data: T } {
  return {
    source,
    total: Array.isArray(data) ? data.length : undefined,
    data,
  };
}

const gradeSummary = countBy(students, (s) => getGrade(s.score));
const wrappedSummary = wrapResponse(gradeSummary, "countBy(students, getGrade)");

console.log("\n=== 3. Generics ===");
console.log(wrappedSummary);

// 4. Utility Types (Pick, Omit, Partial, Readonly)
// สร้าง Type ใหม่จาก Type เดิมเพื่อลดความซ้ำซ้อน
type StudentPreview = Pick<Student, "id" | "name" | "score">;
type MilestoneDraft = Partial<Omit<Milestone, "id">> & { readonly id: string };

const topPreview: StudentPreview = {
  id: students[1].id,
  name: students[1].name,
  score: students[1].score,
};

const draftUnit: MilestoneDraft = {
  id: "draft-01",
  title: "เตรียมสอบปลายภาค",
  status: "review",
};

console.log("\n=== 4. Utility Types (Pick, Omit, Partial, Readonly) ===");
console.log("StudentPreview:", topPreview);
console.log("MilestoneDraft:", draftUnit);

// 5. Type Narrowing (typeof, "in", และ Type Predicate `is`)
// ตรวจสอบชนิดข้อมูลก่อนใช้งานเพื่อให้ TypeScript แคบชนิด (Narrow) ลงได้อย่างปลอดภัย
function formatScoreOrMessage(input: number | string): string {
  if (typeof input === "number") {
    return `คะแนน ${input.toFixed(1)} (เกรด ${getGrade(input)})`;
  }
  return `ข้อความ: ${input.toUpperCase()}`;
}

function hasFinishedDate(
  item: Milestone
): item is Milestone & { finishedAt: string } {
  return typeof item.finishedAt === "string" && item.finishedAt.length > 0;
}

const finishedMilestones = milestones.filter(hasFinishedDate);

console.log("\n=== 5. Type Narrowing ===");
console.log(formatScoreOrMessage(85));
console.log(formatScoreOrMessage("typescript strict"));
console.log(
  "หน่วยที่มีวันที่เรียนจบ (finishedAt):",
  finishedMilestones.map((m) => `${m.unit} (${m.finishedAt})`)
);
