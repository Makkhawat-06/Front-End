"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Interactive Counter
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            ทดสอบ State ฝั่ง Client ด้วยปุ่มเพิ่ม-ลด และรีเซ็ตค่า
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span
            aria-live="polite"
            className="min-w-16 rounded-xl bg-slate-100 px-4 py-2 text-center font-mono text-2xl font-bold text-slate-900 dark:bg-slate-800 dark:text-white"
          >
            {count}
          </span>

          <button
            type="button"
            onClick={() => setCount((c) => c + 1)}
            className="cursor-pointer rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 active:scale-95"
          >
            +1 เพิ่มค่า
          </button>

          <button
            type="button"
            onClick={() => setCount((c) => Math.max(0, c - 1))}
            className="cursor-pointer rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            -1
          </button>

          <button
            type="button"
            onClick={() => setCount(0)}
            className="cursor-pointer rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            รีเซ็ต
          </button>
        </div>
      </div>
    </section>
  );
}
