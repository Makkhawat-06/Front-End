"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="counter-title" className="text-lg font-semibold text-slate-900">
            Interactive Counter
          </h2>
          <p className="text-sm text-slate-600">
            ทดสอบ State ฝั่ง Client ด้วยปุ่มเพิ่ม-ลด และรีเซ็ตค่า
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span
            aria-live="polite"
            className="min-w-16 rounded-xl bg-slate-100 px-4 py-2 text-center font-mono text-2xl font-bold text-slate-900"
          >
            {count}
          </span>

          <button
            type="button"
            onClick={() => setCount((c) => c + 1)}
            className="cursor-pointer rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark active:scale-95"
          >
            +1 เพิ่มค่า
          </button>

          <button
            type="button"
            onClick={() => setCount((c) => Math.max(0, c - 1))}
            className="cursor-pointer rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
          >
            -1
          </button>

          <button
            type="button"
            onClick={() => setCount(0)}
            className="cursor-pointer rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100"
          >
            รีเซ็ต
          </button>
        </div>
      </div>
    </div>
  );
}
