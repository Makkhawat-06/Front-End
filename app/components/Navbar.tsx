"use client";

import { useState } from "react";
import Link from "next/link";

const services = [
  { href: "/services#web", label: "พัฒนาเว็บไซต์ Responsive" },
  { href: "/services#api", label: "พัฒนา Backend & REST API" },
  { href: "/services#docker", label: "จัดการ Docker & Container" },
  { href: "/services#ui", label: "ออกแบบ UI/UX & Semantic" },
];

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const closeMenus = () => {
    setSidebarOpen(false);
    setDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900 text-white shadow">
      <nav
        aria-label="เมนูหลัก"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4"
      >
        <Link
          href="/"
          onClick={closeMenus}
          className="text-lg font-bold tracking-tight"
        >
          Makkhawat<span className="text-teal-400">.dev</span>
        </Link>

        {/* เมนูจอใหญ่: ซ่อนบนมือถือ (hidden) และแสดงตั้งแต่ md ขึ้นไป (md:flex) */}
        <ul className="hidden items-center gap-6 text-sm font-medium md:flex">
          <li>
            <Link
              href="/"
              onClick={closeMenus}
              className="transition-colors hover:text-teal-300"
            >
              หน้าแรก
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              onClick={closeMenus}
              className="transition-colors hover:text-teal-300"
            >
              เกี่ยวกับฉัน
            </Link>
          </li>
          <li>
            <Link
              href="/students"
              onClick={closeMenus}
              className="transition-colors hover:text-teal-300"
            >
              คะแนนนักศึกษา
            </Link>
          </li>
          <li>
            <Link
              href="/progress"
              onClick={closeMenus}
              className="transition-colors hover:text-teal-300"
            >
              ความก้าวหน้า
            </Link>
          </li>
          <li className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-expanded={dropdownOpen}
              aria-controls="services-menu"
              className="flex cursor-pointer items-center gap-1 transition-colors hover:text-teal-300"
            >
              บริการ
              <span
                aria-hidden="true"
                className={`inline-block transition-transform ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              >
                ▾
              </span>
            </button>
            {dropdownOpen && (
              <ul
                id="services-menu"
                className="absolute right-0 mt-3 w-60 rounded-lg border border-slate-200 bg-white py-2 text-slate-800 shadow-lg"
              >
                {services.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenus}
                      className="block px-4 py-2 text-sm transition-colors hover:bg-slate-100 hover:text-brand"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
          <li>
            <a
              href="/api/hello"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-slate-700 px-2.5 py-1 font-mono text-xs text-teal-300 transition-colors hover:border-teal-400 hover:bg-slate-800"
            >
              /api/hello
            </a>
          </li>
          <li>
            <Link
              href="/contact"
              onClick={closeMenus}
              className="rounded-lg bg-brand px-4 py-2 font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              ติดต่อฉัน
            </Link>
          </li>
        </ul>

        {/* ปุ่มแฮมเบอร์เกอร์: แสดงเฉพาะจอเล็ก (md:hidden) */}
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="เปิดเมนู"
          aria-expanded={sidebarOpen}
          aria-controls="mobile-sidebar"
          className="cursor-pointer rounded p-2 text-2xl leading-none hover:bg-slate-800 md:hidden"
        >
          ☰
        </button>
      </nav>

      {/* ฉากหลังสีดำโปร่งแสง: คลิกเพื่อปิด Sidebar */}
      {sidebarOpen && (
        <div
          onClick={closeMenus}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      {/* Sidebar มือถือ: เลื่อนเข้ามาจากซ้ายเมื่อ sidebarOpen เป็น true */}
      <nav
        id="mobile-sidebar"
        aria-label="เมนูสำหรับมือถือ"
        inert={!sidebarOpen}
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 p-6 transition-transform duration-300 md:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <span className="text-lg font-bold">
            Makkhawat<span className="text-teal-400">.dev</span>
          </span>
          <button
            type="button"
            onClick={closeMenus}
            aria-label="ปิดเมนู"
            className="cursor-pointer rounded p-1 text-2xl leading-none hover:bg-slate-800"
          >
            ✕
          </button>
        </div>

        <ul className="space-y-2 text-sm font-medium">
          <li>
            <Link
              href="/"
              onClick={closeMenus}
              className="block rounded px-3 py-2 hover:bg-slate-800"
            >
              หน้าแรก
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              onClick={closeMenus}
              className="block rounded px-3 py-2 hover:bg-slate-800"
            >
              เกี่ยวกับฉัน
            </Link>
          </li>
          <li>
            <Link
              href="/students"
              onClick={closeMenus}
              className="block rounded px-3 py-2 hover:bg-slate-800"
            >
              คะแนนนักศึกษา
            </Link>
          </li>
          <li>
            <Link
              href="/progress"
              onClick={closeMenus}
              className="block rounded px-3 py-2 hover:bg-slate-800"
            >
              ความก้าวหน้า
            </Link>
          </li>
          <li>
            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-expanded={dropdownOpen}
              aria-controls="mobile-services-menu"
              className="flex w-full cursor-pointer items-center justify-between rounded px-3 py-2 hover:bg-slate-800"
            >
              บริการ
              <span
                aria-hidden="true"
                className={`inline-block transition-transform ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              >
                ▾
              </span>
            </button>
            {dropdownOpen && (
              <ul
                id="mobile-services-menu"
                className="mt-1 ml-4 space-y-1 border-l border-slate-700 pl-3"
              >
                {services.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenus}
                      className="block rounded px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
          <li>
            <Link
              href="/contact"
              onClick={closeMenus}
              className="block rounded px-3 py-2 hover:bg-slate-800"
            >
              ติดต่อฉัน
            </Link>
          </li>
          <li>
            <a
              href="/api/hello"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenus}
              className="block rounded px-3 py-2 font-mono text-teal-300 hover:bg-slate-800"
            >
              /api/hello
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
