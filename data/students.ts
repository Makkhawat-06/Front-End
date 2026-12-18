export interface Student {
  id: string;
  name: string;
  major: string;
  score: number;
}

export type FilterMode = "all" | "high" | "fail";

export interface FilterOptions {
  query?: string;
  filterMode?: FilterMode;
  passScore?: number;
}

export interface ScoreSummary {
  count: number;
  totalScore: number;
  averageScore: number;
  minScore: number;
  maxScore: number;
  passCount: number;
  failCount: number;
  gradeCounts: Record<string, number>;
}

export const students: readonly Student[] = [
  { id: "69319010001", name: "กิตติพงษ์ ใจดี", major: "เทคโนโลยีสารสนเทศ", score: 88 },
  { id: "69319010002", name: "ชลธิชา รักเรียน", major: "เทคโนโลยีสารสนเทศ", score: 92 },
  { id: "69319010003", name: "ณัฐวุฒิ สุขสันต์", major: "คอมพิวเตอร์ธุรกิจ", score: 76 },
  { id: "69319010004", name: "ธนพร มั่นคง", major: "เทคโนโลยีสารสนเทศ", score: 45 },
  { id: "69319010005", name: "ปิยะวัฒน์ เก่งกล้า", major: "เครือข่ายคอมพิวเตอร์", score: 67 },
  { id: "69319010006", name: "มรรควัฒน์ นันหน", major: "เทคโนโลยีสารสนเทศ", score: 85 },
  { id: "69319010007", name: "วรรณิษา สว่างศรี", major: "เทคโนโลยีสารสนเทศ", score: 54 },
  { id: "69319010008", name: "ศุภกฤต แสงทอง", major: "คอมพิวเตอร์ธุรกิจ", score: 38 },
  { id: "69319010009", name: "อภิสิทธิ์ พูลสุข", major: "เครือข่ายคอมพิวเตอร์", score: 72 },
  { id: "69319010010", name: "อรปรียา ศรีวิไล", major: "เทคโนโลยีสารสนเทศ", score: 61 },
  { id: "69319010011", name: "ธีรภัทร บุญมี", major: "เทคโนโลยีสารสนเทศ", score: 49 },
  { id: "69319010012", name: "นภัสสร วรโชติ", major: "คอมพิวเตอร์ธุรกิจ", score: 81 },
];

export const PASSING_SCORE = 50;
export const HIGH_SCORE = 80;
export const GRADE_ORDER: readonly string[] = [
  "4",
  "3.5",
  "3",
  "2.5",
  "2",
  "1.5",
  "1",
  "0",
];

/**
 * แปลงคะแนนเป็นระดับเกรดตามเกณฑ์ 8 ระดับ
 */
export function getGrade(score: number): string {
  if (score >= 80) return "4";
  if (score >= 75) return "3.5";
  if (score >= 70) return "3";
  if (score >= 65) return "2.5";
  if (score >= 60) return "2";
  if (score >= 55) return "1.5";
  if (score >= 50) return "1";
  return "0";
}

export const getGradeLabel = getGrade;

/**
 * กรองรายชื่อนักศึกษาด้วยคำค้นหาและตัวเลือกเกณฑ์คะแนน
 */
export function filterStudents(
  list: readonly Student[],
  {
    query = "",
    filterMode = "all",
    passScore = PASSING_SCORE,
  }: FilterOptions = {}
): Student[] {
  const normalizedQuery = query.trim().toLowerCase();

  return list.filter((student) => {
    const matchesQuery =
      normalizedQuery === "" ||
      student.name.toLowerCase().includes(normalizedQuery) ||
      student.id.toLowerCase().includes(normalizedQuery) ||
      student.major.toLowerCase().includes(normalizedQuery);

    if (!matchesQuery) return false;

    if (filterMode === "high") return student.score >= HIGH_SCORE;
    if (filterMode === "fail") return student.score < passScore;
    return true;
  });
}

/**
 * สรุปสถิติคะแนนด้วย reduce(), countBy() และ Math.min / Math.max ร่วมกับ Spread
 */
export function summarize(
  list: readonly Student[],
  passScore: number = PASSING_SCORE
): ScoreSummary {
  if (list.length === 0) {
    return {
      count: 0,
      totalScore: 0,
      averageScore: 0,
      minScore: 0,
      maxScore: 0,
      passCount: 0,
      failCount: 0,
      gradeCounts: {},
    };
  }

  const scores = list.map((student) => student.score);
  const totalScore = list.reduce((sum, student) => sum + student.score, 0);
  const passCount = list.reduce(
    (count, student) => (student.score >= passScore ? count + 1 : count),
    0
  );
  const gradeCounts = list.reduce<Record<string, number>>((acc, student) => {
    const grade = getGrade(student.score);
    acc[grade] = (acc[grade] ?? 0) + 1;
    return acc;
  }, {});

  return {
    count: list.length,
    totalScore,
    averageScore: Number((totalScore / list.length).toFixed(2)),
    minScore: Math.min(...scores),
    maxScore: Math.max(...scores),
    passCount,
    failCount: list.length - passCount,
    gradeCounts,
  };
}
