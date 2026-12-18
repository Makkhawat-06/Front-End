import { students as initialStudents, type Student } from "../data/students";
import { studentsReducer } from "../lib/studentsReducer";

// ============================================================
// ใบงานที่ 5: ทดสอบ studentsReducer (playground/09-my-reducer.ts)
// ผู้จัดทำ: มรรควัฒน์ นันหน (ปวส. 1/1 สาขาวิชาเทคโนโลยีสารสนเทศ)
// ============================================================

// ฟังก์ชันช่วยแสดงสถานะสั้น ๆ สำหรับตรวจสอบผลแต่ละ Action
function logState(label: string, list: readonly Student[]) {
  console.log(`\n=== ${label} (จำนวน ${list.length} คน) ===`);
  console.log(list.map((s) => `${s.id} ${s.name}: ${s.score}`).slice(0, 4));
}

// เริ่มต้นจากสำเนารายชื่อนักศึกษา 3 คนแรก เพื่อให้อ่านผลใน Terminal ได้ชัดเจน
let state: Student[] = initialStudents.slice(0, 3);
const originalRef = state;
logState("0. สถานะเริ่มต้น", state);

// Action 1: "add" — เพิ่มนักศึกษาใหม่เข้าไปในอาเรย์โดยไม่แก้ไข state เดิม (Immutable)
state = studentsReducer(state, {
  type: "add",
  payload: {
    id: "69319010099",
    name: "ธนวัฒน์ ทดสอบ",
    major: "เทคโนโลยีสารสนเทศ",
    score: 78,
  },
});
logState('1. หลัง Action { type: "add" }', state);
console.log("Immutable check (state !== originalRef):", state !== originalRef);

// Action 2: "updateScore" — ปรับคะแนนของนักศึกษาตามรหัสแบบสร้างออบเจกต์ใหม่
state = studentsReducer(state, {
  type: "updateScore",
  payload: { id: "69319010099", score: 86 },
});
logState('2. หลัง Action { type: "updateScore" } (แก้ไขคะแนนเป็น 86)', state);

// Action 3: "remove" — ลบนักศึกษาตามรหัสด้วย filter()
state = studentsReducer(state, {
  type: "remove",
  payload: { id: "69319010002" },
});
logState('3. หลัง Action { type: "remove" } (ลบ 69319010002)', state);

// Action 4: "clear" — ล้างรายชื่อทั้งหมดให้เป็นอาเรย์ว่าง []
state = studentsReducer(state, { type: "clear" });
logState('4. หลัง Action { type: "clear" }', state);

// Action 5: "reset" — คืนค่ารายชื่อเริ่มต้นกลับมาอีกครั้ง
state = studentsReducer(state, {
  type: "reset",
  payload: initialStudents.slice(0, 3),
});
logState('5. หลัง Action { type: "reset" }', state);
