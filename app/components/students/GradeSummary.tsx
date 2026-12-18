import { GRADE_ORDER, getGrade, type Student } from "@/data/students";
import { countBy } from "@/lib/utils";

interface GradeSummaryProps {
  students: Student[];
}

export default function GradeSummary({ students }: GradeSummaryProps) {
  const gradeCounts = countBy(students, (s) => getGrade(s.score));
  const activeGrades = GRADE_ORDER.filter(
    (grade) => (gradeCounts[grade] ?? 0) > 0
  );

  return (
    <section
      aria-labelledby="grade-summary-heading"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="grade-summary-heading"
          className="text-xl font-bold text-slate-900"
        >
          จำนวนนักศึกษาแต่ละเกรด (GradeSummary)
        </h2>
        <span className="max-w-full break-all rounded-xl bg-teal-50 px-3 py-1 font-mono text-xs font-medium text-brand">
          {JSON.stringify(gradeCounts)}
        </span>
      </div>

      {activeGrades.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">
          ไม่มีข้อมูลนักศึกษาสำหรับสรุปจำนวนเกรด
        </p>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {activeGrades.map((grade) => (
            <li
              key={grade}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
            >
              <span className="font-semibold text-slate-800">
                เกรด {grade}
              </span>
              <span className="rounded-full bg-brand px-2.5 py-0.5 text-xs font-semibold text-white">
                {gradeCounts[grade]} คน
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
