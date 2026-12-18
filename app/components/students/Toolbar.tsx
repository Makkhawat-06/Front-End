import type { FilterMode } from "@/data/students";

interface ToolbarProps {
  query: string;
  onQueryChange: (value: string) => void;
  filterMode: FilterMode;
  onFilterModeChange: (mode: FilterMode) => void;
  passScore: number;
  onPassScoreChange: (score: number) => void;
  totalCount: number;
  onClear: () => void;
  onReset: () => void;
}

export default function Toolbar({
  query,
  onQueryChange,
  filterMode,
  onFilterModeChange,
  passScore,
  onPassScoreChange,
  totalCount,
  onClear,
  onReset,
}: ToolbarProps) {
  return (
    <div className="mt-6 space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <label
            htmlFor="student-search"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            ค้นหานักศึกษา (ชื่อ, รหัส หรือสาขาวิชา)
          </label>
          <input
            id="student-search"
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="พิมพ์ชื่อ, รหัส 69319... หรือสาขาวิชา"
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="score-filter"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            ตัวกรองเกณฑ์คะแนน
          </label>
          <select
            id="score-filter"
            value={filterMode}
            onChange={(e) => onFilterModeChange(e.target.value as FilterMode)}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none"
          >
            <option value="all">แสดง: ทั้งหมด</option>
            <option value="high">เฉพาะผู้ที่ได้ 80 คะแนนขึ้นไป</option>
            <option value="fail">
              เฉพาะผู้ไม่ผ่าน (&lt; {passScore} คะแนน)
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="pass-score-input"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            เกณฑ์คะแนนผ่าน (บันทึกใน localStorage)
          </label>
          <input
            id="pass-score-input"
            type="number"
            min={0}
            max={100}
            value={passScore}
            onChange={(e) => onPassScoreChange(Number(e.target.value))}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <p className="text-xs text-slate-500">
          รายการในระบบขณะนี้:{" "}
          <strong className="font-semibold text-slate-800">
            {totalCount} คน
          </strong>{" "}
          (เกณฑ์ผ่านปัจจุบัน:{" "}
          <strong className="font-semibold text-brand">
            {passScore} คะแนน
          </strong>
          )
        </p>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onReset}
            className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
          >
            คืนค่าข้อมูลเริ่มต้น
          </button>
          <button
            type="button"
            onClick={onClear}
            disabled={totalCount === 0}
            className="cursor-pointer rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            ล้างรายชื่อ
          </button>
        </div>
      </div>
    </div>
  );
}
