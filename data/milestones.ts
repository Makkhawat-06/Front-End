export type Status = "done" | "doing" | "todo" | "review";

export interface Milestone {
  id: string;
  unit: string;
  title: string;
  description: string;
  skills: readonly string[];
  status: Status;
  href?: string;
  linkLabel?: string;
  finishedAt?: string;
}

export const milestones: readonly Milestone[] = [
  {
    id: "unit-1",
    unit: "หน่วยที่ 1",
    title: "Next.js, Docker Compose และ REST API",
    description:
      "เริ่มต้นโปรเจกต์ Next.js ตั้งค่า Dockerfile และ docker-compose.yml สร้างหน้า /about, /contact และ API Endpoint /api/hello พร้อมฝึกแก้ Merge Conflict บน Git",
    skills: ["Next.js App Router", "Docker Compose", "REST API", "Git Branch & Merge"],
    status: "done",
    href: "/api/hello",
    linkLabel: "เปิดดู /api/hello",
    finishedAt: "11 ธ.ค. 2569",
  },
  {
    id: "unit-2",
    unit: "หน่วยที่ 2",
    title: "Tailwind CSS v4, @theme และ Semantic HTML5",
    description:
      "ตั้งค่าสีประจำเว็บไซต์ใน @theme, ใช้แท็ก Semantic HTML5 (header, nav, main, footer, address) พร้อม Navbar Dropdown บน Desktop และ Sidebar บนมือถือ",
    skills: ["Tailwind CSS v4", "@theme", "Semantic HTML5", "Responsive & Accessibility"],
    status: "done",
    href: "/",
    linkLabel: "เปิดดูหน้าแรก Portfolio",
    finishedAt: "18 ธ.ค. 2569",
  },
  {
    id: "unit-3",
    unit: "หน่วยที่ 3",
    title: "ES6+ กับระบบคะแนนนักศึกษา",
    description:
      "ประยุกต์ใช้ map(), filter(), reduce() และ Math.min ร่วมกับ Spread Operator ในหน้า /students เพื่อค้นหา กรองตามเกณฑ์คะแนน และสรุปผลเกรด",
    skills: ["ES6+ Array Methods", "Destructuring", "Spread Operator", "async/await"],
    status: "done",
    href: "/students",
    linkLabel: "เปิดดู /students",
    finishedAt: "18 ธ.ค. 2569",
  },
  {
    id: "unit-4",
    unit: "หน่วยที่ 4",
    title: "TypeScript Strict Mode และหน้าความก้าวหน้า",
    description:
      "กำหนด Type/Interface อย่างเข้มงวด เพิ่มสถานะ review และ Property finishedAt?: string รวมถึงพัฒนาฟังก์ชัน Generic countBy<T, K> ใช้ร่วมกับ /students และ /progress",
    skills: ["TypeScript strict", "Union Type & Record", "Generics", "Utility Types"],
    status: "review",
    href: "/progress",
    linkLabel: "กำลังดูหน้า /progress",
  },
  {
    id: "unit-5",
    unit: "หน่วยที่ 5",
    title: "เชื่อมต่อฐานข้อมูลและการจัดการข้อมูลจริง",
    description:
      "ต่อยอดระบบจากข้อมูลจำลองไปสู่การบันทึกและเรียกใช้ข้อมูลจากฐานข้อมูลจริง พร้อมการตรวจสอบความถูกต้องของข้อมูลฝั่งเซิร์ฟเวอร์",
    skills: ["Database Modeling", "API CRUD", "Validation"],
    status: "doing",
    href: "/services",
    linkLabel: "ดูหัวข้อที่กำลังศึกษา",
  },
  {
    id: "unit-6",
    unit: "โปรเจกต์ปลายภาค",
    title: "ปรับปรุงและสรุปผลงาน Portfolio ฉบับสมบูรณ์",
    description:
      "รวมทุกหน้าเว็บ ทดสอบ Responsive, Accessibility, Type Checking และจัดทำเอกสารประกอบโปรเจกต์บน GitHub",
    skills: ["Integration", "Testing", "Documentation"],
    status: "todo",
    href: "/contact",
    linkLabel: "ช่องทางติดต่อผู้จัดทำ",
  },
];
