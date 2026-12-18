"use client";

import { useState } from "react";
import Link from "next/link";
import { milestones, type Status } from "@/data/milestones";
import { countBy } from "@/lib/utils";

interface StatusStyleConfig {
  label: string;
  badgeClass: string;
  borderClass: string;
}

const statusStyle: Record<Status, StatusStyleConfig> = {
  done: {
    label: "เรียนจบแล้ว",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    borderClass: "border-l-emerald-500",
  },
  review: {
    label: "ทบทวน",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    borderClass: "border-l-amber-500",
  },
  doing: {
    label: "กำลังเรียน",
    badgeClass: "bg-teal-50 text-brand border-teal-200",
    borderClass: "border-l-brand",
  },
  todo: {
    label: "ยังไม่เริ่ม",
    badgeClass: "bg-slate-100 text-slate-600 border-slate-200",
    borderClass: "border-l-slate-400",
  },
};

const statusOrder: readonly Status[] = ["done", "review", "doing", "todo"];

export default function ProgressBoard() {
  const [selectedStatus, setSelectedStatus] = useState<Status | "all">("all");

  const statusCounts = countBy(milestones, (m) => m.status);
  const visibleMilestones =
    selectedStatus === "all"
      ? milestones
      : milestones.filter((m) => m.status === selectedStatus);

  return (
    <section
      aria-labelledby="progress-heading"
      className="mx-auto max-w-6xl space-y-8 px-4 py-12"
    >
      {/* ส่วนหัวหน้าความก้าวหน้า */}
      <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold tracking-wider text-brand uppercase">
          Learning Progress (TypeScript Strict)
        </p>
        <h1
          id="progress-heading"
          className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl"
        >
          ความก้าวหน้าการเรียนรู้
        </h1>
        <p className="mt-2 text-slate-600">
          สรุปผลงานจริงของ{" "}
          <strong className="font-semibold text-slate-900">
            มรรควัฒน์ นันหน
          </strong>{" "}
          ตั้งแต่หน่วยที่ 1–4 พร้อมกำหนด Type{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm text-brand">
            Status
          </code>{" "}
          (รวมสถานะ{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm text-amber-700">
            review
          </code>
          ) และ Property{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm text-brand">
            finishedAt?: string
          </code>
        </p>

        {/* สรุปจำนวนแต่ละสถานะด้วย countBy */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <button
            type="button"
            onClick={() => setSelectedStatus("all")}
            className={`cursor-pointer rounded-xl border p-4 text-left transition ${
              selectedStatus === "all"
                ? "border-brand bg-teal-50/70 ring-2 ring-brand/20"
                : "border-slate-200 bg-slate-50 hover:bg-slate-100"
            }`}
          >
            <p className="text-xs font-medium text-slate-500">ทั้งหมด</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {milestones.length} หน่วย
            </p>
          </button>

          {statusOrder.map((status) => {
            const cfg = statusStyle[status];
            const isActive = selectedStatus === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                className={`cursor-pointer rounded-xl border p-4 text-left transition ${
                  isActive
                    ? "border-brand bg-teal-50/70 ring-2 ring-brand/20"
                    : "border-slate-200 bg-white hover:bg-slate-50"
                }`}
              >
                <p className="text-xs font-medium text-slate-500">
                  {cfg.label} ({status})
                </p>
                <p className="mt-1 text-2xl font-bold text-slate-900">
                  {statusCounts[status] ?? 0} หน่วย
                </p>
              </button>
            );
          })}
        </div>
      </header>

      {/* รายการการ์ด Milestone */}
      <section aria-labelledby="milestones-list-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="milestones-list-heading"
            className="text-xl font-bold text-slate-900"
          >
            รายการหน่วยการเรียนรู้ ({visibleMilestones.length} รายการ)
          </h2>
          {selectedStatus !== "all" && (
            <button
              type="button"
              onClick={() => setSelectedStatus("all")}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              แสดงทั้งหมด
            </button>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {visibleMilestones.map((milestone) => {
            const style = statusStyle[milestone.status];
            const isApiLink = milestone.href === "/api/hello";

            return (
              <article
                key={milestone.id}
                className={`flex flex-col justify-between rounded-2xl border border-slate-200 border-l-4 ${style.borderClass} bg-white p-6 shadow-sm`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold tracking-wide text-brand uppercase">
                      {milestone.unit}
                    </span>
                    <span
                      className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${style.badgeClass}`}
                    >
                      {style.label} ({milestone.status})
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold text-slate-900">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {milestone.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {milestone.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs">
                  {milestone.finishedAt && (
                    <span className="font-medium text-emerald-700">
                      วันที่เรียนจบ: {milestone.finishedAt}
                    </span>
                  )}

                  {milestone.href &&
                    (isApiLink ? (
                      <a
                        href={milestone.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto font-semibold text-brand hover:text-brand-dark hover:underline"
                      >
                        {milestone.linkLabel ?? milestone.href} →
                      </a>
                    ) : (
                      <Link
                        href={milestone.href}
                        className="ml-auto font-semibold text-brand hover:text-brand-dark hover:underline"
                      >
                        {milestone.linkLabel ?? milestone.href} →
                      </Link>
                    ))}
                </div>
              </article>
            );
          })}
        </div>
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
