"use client";

import { useReducer, useState } from "react";
import Link from "next/link";
import {
  students as initialStudents,
  filterStudents,
  getGrade,
  summarize,
  type FilterMode,
} from "@/data/students";
import { studentsReducer } from "@/lib/studentsReducer";
import { usePassScore } from "./PassScoreProvider";
import Toolbar from "./Toolbar";
import GradeSummary from "./GradeSummary";

export default function StudentBoard() {
  const [studentList, dispatch] = useReducer(studentsReducer, [
    ...initialStudents,
  ]);
  const [query, setQuery] = useState("");
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const { passScore, setPassScore } = usePassScore();

  const filteredStudents = filterStudents(studentList, {
    query,
    filterMode,
    passScore,
  });
  const summary = summarize(filteredStudents, passScore);

  const handleClear = () => {
    if (confirm("ต้องการล้างรายชื่อนักศึกษาทั้งหมดใช่หรือไม่?")) {
      dispatch({ type: "clear" });
    }
  };

  const handleReset = () => {
    dispatch({ type: "reset", payload: initialStudents });
  };

  const summaryCards = [
    {
      label: "จำนวนนักศึกษา",
      value: `${summary.count} คน`,
      hint: `ผ่าน ${summary.passCount} / ไม่ผ่าน ${summary.failCount}`,
    },
    {
      label: "คะแนนรวม",
      value: `${summary.totalScore.toLocaleString("th-TH")}`,
      hint: "คำนวณด้วย reduce()",
    },
    {
      label: "คะแนนเฉลี่ย",
      value: `${summary.averageScore}`,
      hint: "จากรายชื่อที่แสดง",
    },
    {
      label: "คะแนนสูงสุด",
      value: `${summary.maxScore}`,
      hint: "คำนวณด้วย Math.max(...)",
    },
    {
      label: "คะแนนต่ำสุด",
      value: `${summary.minScore}`,
      hint: "คำนวณด้วย Math.min(...)",
    },
  ];

  return (
    <section
      aria-labelledby="students-heading"
      className="mx-auto max-w-6xl space-y-8 px-4 py-12"
    >
      {/* ส่วนหัวหน้า + Toolbar */}
      <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold tracking-wider text-brand uppercase">
          ES6+ &amp; React State Architecture
        </p>
        <h1
          id="students-heading"
          className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl"
        >
          ระบบคะแนนนักศึกษา
        </h1>
        <p className="mt-2 text-slate-600">
          จัดการข้อมูลด้วย{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm text-brand">
            studentsReducer
          </code>
          , คอมโพเนนต์{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm text-brand">
            GradeSummary
          </code>{" "}
          และจำเกณฑ์ผ่านใน{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm text-brand">
            useLocalStorage
          </code>
        </p>

        <Toolbar
          query={query}
          onQueryChange={setQuery}
          filterMode={filterMode}
          onFilterModeChange={setFilterMode}
          passScore={passScore}
          onPassScoreChange={setPassScore}
          totalCount={studentList.length}
          onClear={handleClear}
          onReset={handleReset}
        />
      </header>

      {/* การ์ดสรุปผลคะแนน */}
      <section aria-labelledby="summary-heading" className="space-y-4">
        <h2 id="summary-heading" className="text-xl font-bold text-slate-900">
          สรุปสถิติคะแนน
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {summaryCards.map((card) => (
            <article
              key={card.label}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-xs font-medium text-slate-500">{card.label}</p>
              <p className="mt-2 text-2xl font-bold text-brand">{card.value}</p>
              <p className="mt-1 text-xs text-slate-500">{card.hint}</p>
            </article>
          ))}
        </div>
      </section>

      {/* คอมโพเนนต์ GradeSummary */}
      <GradeSummary students={filteredStudents} />

      {/* รายชื่อนักศึกษาด้วย map() */}
      <section aria-labelledby="list-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="list-heading" className="text-xl font-bold text-slate-900">
            รายชื่อนักศึกษา ({filteredStudents.length} จาก {studentList.length}{" "}
            คน)
          </h2>
          {(query !== "" || filterMode !== "all") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFilterMode("all");
              }}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              ล้างตัวกรอง
            </button>
          )}
        </div>

        {filteredStudents.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
            {studentList.length === 0
              ? "รายชื่อนักศึกษาถูกล้างแล้ว กดปุ่ม \"คืนค่าข้อมูลเริ่มต้น\" เพื่อนำรายชื่อกลับมา"
              : "ไม่พบนักศึกษาที่ตรงกับคำค้นหาและตัวกรองที่เลือก"}
          </div>
        ) : (
          <>
            {/* มุมมองมือถือ (Cards) */}
            <div className="grid gap-4 md:hidden">
              {filteredStudents.map((student) => {
                const passed = student.score >= passScore;
                const grade = getGrade(student.score);
                return (
                  <article
                    key={student.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-xs text-slate-500">
                          {student.id}
                        </p>
                        <h3 className="font-semibold text-slate-900">
                          {student.name}
                        </h3>
                        <p className="text-xs text-slate-600">{student.major}</p>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          passed
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                        }`}
                      >
                        {passed ? "ผ่าน" : "ไม่ผ่าน"}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
                      <span className="text-slate-600">
                        คะแนน:{" "}
                        <strong className="text-slate-900">
                          {student.score}
                        </strong>
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-brand">
                          เกรด {grade}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            dispatch({
                              type: "remove",
                              payload: { id: student.id },
                            })
                          }
                          aria-label={`ลบ ${student.name}`}
                          className="cursor-pointer rounded border border-slate-200 px-2 py-0.5 text-xs text-rose-600 hover:bg-rose-50"
                        >
                          ลบ
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* มุมมอง Desktop (Table) */}
            <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                  <tr>
                    <th className="px-6 py-3.5">รหัสนักศึกษา</th>
                    <th className="px-6 py-3.5">ชื่อ-นามสกุล</th>
                    <th className="px-6 py-3.5">สาขาวิชา</th>
                    <th className="px-6 py-3.5 text-right">คะแนน</th>
                    <th className="px-6 py-3.5 text-center">เกรด</th>
                    <th className="px-6 py-3.5 text-center">สถานะ</th>
                    <th className="px-6 py-3.5 text-center">จัดการ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredStudents.map((student) => {
                    const passed = student.score >= passScore;
                    const grade = getGrade(student.score);
                    return (
                      <tr
                        key={student.id}
                        className="transition-colors hover:bg-slate-50"
                      >
                        <td className="px-6 py-3.5 font-mono text-xs text-slate-600">
                          {student.id}
                        </td>
                        <td className="px-6 py-3.5 font-medium text-slate-900">
                          {student.name}
                        </td>
                        <td className="px-6 py-3.5 text-slate-600">
                          {student.major}
                        </td>
                        <td className="px-6 py-3.5 text-right font-semibold text-slate-900">
                          {student.score}
                        </td>
                        <td className="px-6 py-3.5 text-center font-semibold text-brand">
                          {grade}
                        </td>
                        <td className="px-6 py-3.5 text-center">
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              passed
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-rose-50 text-rose-700"
                            }`}
                          >
                            {passed ? "ผ่าน" : "ไม่ผ่าน"}
                          </span>
                        </td>
                        <td className="px-6 py-3.5 text-center">
                          <button
                            type="button"
                            onClick={() =>
                              dispatch({
                                type: "remove",
                                payload: { id: student.id },
                              })
                            }
                            aria-label={`ลบ ${student.name}`}
                            className="cursor-pointer rounded border border-slate-200 px-2.5 py-1 text-xs font-medium text-rose-600 transition-colors hover:bg-rose-50"
                          >
                            ลบ
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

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
