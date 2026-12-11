# เว็บไซต์ Next.js ส่วนตัวบน Docker พร้อมประวัติการพัฒนาด้วย Git

โปรเจกต์ใบงานที่ 1 พัฒนาด้วย **Next.js**, **TypeScript**, **Tailwind CSS** และรันผ่าน **Docker Compose**

## ข้อมูลผู้จัดทำ

- **ชื่อ-นามสกุล:** มรรควัฒน์ นันหน
- **ชั้นปี:** ปวส. 1/1
- **สาขาวิชา:** เทคโนโลยีสารสนเทศ
- **อีเมล:** 69319010006@bncc.ac.th
- **GitHub:** [Makkhawat-06](https://github.com/Makkhawat-06)

## โครงสร้างหน้าเว็บและ API

- `/` — หน้าแรกแสดงชื่อ-นามสกุล รายการทักษะ และปุ่ม Counter
- `/about` — หน้าข้อมูลส่วนตัวของนักศึกษา
- `/contact` — หน้าข้อมูลช่องทางติดต่อ
- `/api/hello` — API Endpoint ส่งข้อมูล JSON เกี่ยวกับนักศึกษา

## วิธีรันโปรเจกต์ด้วย Docker Compose

```bash
docker compose up -d --build
```

หลังจากรันแล้ว สามารถเข้าชมได้ที่:

- เว็บไซต์หลัก: `http://localhost:3000`
- API Endpoint: `http://localhost:3000/api/hello`

คำสั่งหยุดการทำงาน:

```bash
docker compose down
```

## ตรวจสอบประวัติ Git

```bash
git log --oneline --graph
```
