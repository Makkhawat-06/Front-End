# เว็บไซต์ Portfolio ส่วนตัว (Next.js + Tailwind CSS v4 + Docker + Git)

โปรเจกต์ใบงานที่ 1 และ 2 พัฒนาด้วย **Next.js**, **TypeScript**, **Tailwind CSS v4**, **CSS Modules**, และรันผ่าน **Docker Compose**

## ข้อมูลผู้จัดทำ

- **ชื่อ-นามสกุล:** มรรควัฒน์ นันหน
- **ชั้นปี:** ปวส. 1/1
- **สาขาวิชา:** เทคโนโลยีสารสนเทศ
- **อีเมล:** 69319010006@bncc.ac.th
- **GitHub:** [Makkhawat-06](https://github.com/Makkhawat-06)

## โครงสร้างหน้าเว็บและ API

- `/` — หน้าแรกแบบ Responsive (Hero Section, จุดเด่น 4 การ์ด และ Interactive Counter)
- `/about` — หน้าข้อมูลส่วนตัวและความสนใจ ตกแต่งด้วย Tailwind CSS และ Semantic HTML5
- `/services` — หน้าบริการและความสนใจด้านเทคโนโลยี (เชื่อมกับ Dropdown และ Mobile Sidebar)
- `/students` — หน้าจัดการและสรุปผลคะแนนนักศึกษาด้วย `StudentBoard`, `GradeSummary`, `Toolbar`, `PassScoreProvider`, `useLocalStorage`, และ `studentsReducer`
- `/progress` — หน้าความก้าวหน้าการเรียนรู้ด้วย TypeScript Strict Mode (รองรับสถานะ `review` และ `finishedAt?: string`)
- `/contact` — หน้าช่องทางติดต่อ (`<address>`) ตกแต่งด้วย Tailwind CSS
- `/api/hello` — API Endpoint ส่งข้อมูล JSON เกี่ยวกับนักศึกษา

## จุดเด่นด้าน Responsive & Accessibility

- ตั้งค่าสีประจำเว็บใน `app/globals.css` ด้วย `@theme` (`--color-brand: #0d9488`, `--color-brand-dark: #0f766e`)
- ใช้ฟอนต์ `Noto_Sans_Thai` และ `<html lang="th">`
- Sticky Footer ด้วย CSS Modules (`app/components/Footer.module.css`)
- Navbar มี Dropdown เมนูบน Desktop (`md:flex`) และ Sidebar เลื่อนเปิด-ปิดบนมือถือ (`md:hidden`) พร้อม `aria-label`, `aria-expanded`, `aria-controls`, และ `inert`

## วิธีรันโปรเจกต์ด้วย Docker Compose

```bash
docker compose up -d --build
```

หลังจากรันแล้ว สามารถเข้าชมได้ที่:

- เว็บไซต์หลัก: `http://localhost:3000`
- หน้าบริการ: `http://localhost:3000/services`
- API Endpoint: `http://localhost:3000/api/hello`

คำสั่งหยุดการทำงาน:

```bash
docker compose down
```

### Desktop & Mobile Navigation
| หน้าแรก + Dropdown (Desktop) | หน้าแรก (Desktop Full Page) |
| --- | --- |
| ![Desktop Home Dropdown](screenshots/01-desktop-home-dropdown.png) | ![Desktop Home Full](screenshots/02-desktop-home-full.png) |

| หน้าแรก (Mobile 375px) | Mobile Sidebar เปิดเมนูย่อย |
| --- | --- |
| ![Mobile Home](screenshots/03-mobile-home.png) | ![Mobile Sidebar Open](screenshots/04-mobile-sidebar-open.png) |

### หน้า About, Contact และ Services
| เกี่ยวกับฉัน (`/about` Desktop) | เกี่ยวกับฉัน (`/about` Mobile) |
| --- | --- |
| ![Desktop About](screenshots/05-desktop-about.png) | ![Mobile About](screenshots/06-mobile-about.png) |

| ช่องทางติดต่อ (`/contact` Desktop) | ช่องทางติดต่อ (`/contact` Mobile) |
| --- | --- |
| ![Desktop Contact](screenshots/07-desktop-contact.png) | ![Mobile Contact](screenshots/08-mobile-contact.png) |

| บริการและความสนใจ (`/services` Desktop) | API Endpoint (`/api/hello`) |
| --- | --- |
| ![Desktop Services](screenshots/09-desktop-services.png) | ![API Hello](screenshots/10-api-hello.png) |

### ระบบคะแนนนักศึกษา (ใบงานที่ 3 และ 5: ES6+ & React Components)
| `/students` กรองคะแนน >= 80 (Desktop) | `/students` แสดงผลบนมือถือ (Mobile 375px) |
| --- | --- |
| ![Students Filtered Desktop](screenshots/11-students-filtered.png) | ![Students Mobile](screenshots/12-students-mobile.png) |

| `/students` พร้อม GradeSummary & Toolbar | หลังกดล้างรายชื่อ (`{ type: "clear" }`) |
| --- | --- |
| ![Students Assignment 5](screenshots/15-students-assignment5.png) | ![Students Cleared](screenshots/16-students-cleared.png) |

### ความก้าวหน้าการเรียนรู้ (ใบงานที่ 4: TypeScript)
| `/progress` แสดงผลบน Desktop | `/progress` แสดงผลบนมือถือ (Mobile 375px) |
| --- | --- |
| ![Progress Desktop](screenshots/13-progress-desktop.png) | ![Progress Mobile](screenshots/14-progress-mobile.png) |

```bash
node playground/05-my-practice.mjs
npx tsc --noEmit
npx tsx playground/07-my-types.ts
npx tsx playground/09-my-reducer.ts
```

## ตรวจสอบคุณภาพโค้ดและประวัติ Git

```bash
npm run lint
npm run build
git log --oneline
```
