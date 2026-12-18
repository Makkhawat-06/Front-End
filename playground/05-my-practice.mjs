import { students, getGradeLabel, summarize } from "../data/students.ts";

// ============================================================
// ใบงานที่ 3: ฝึกปฏิบัติคำสั่ง ES6+ (playground/05-my-practice.mjs)
// ผู้จัดทำ: มรรควัฒน์ นันหน (ปวส. 1/1 สาขาวิชาเทคโนโลยีสารสนเทศ)
// ============================================================

// 1. Template Literal & Default Parameters
// ใช้ Backtick (`...`) ร่วมกับ ${...} เพื่อแทรกตัวแปรและคำนวณในสตริงได้โดยตรง
const formatStudentLine = (name, score, role = "นักศึกษา") =>
  `[${role}] ${name} — คะแนน ${score}/100 (เกรด ${getGradeLabel(score)})`;

console.log("=== 1. Template Literal ===");
console.log(formatStudentLine("มรรควัฒน์ นันหน", 85));

// 2. Destructuring (Object & Array Destructuring)
// ดึงค่าจาก Object และ Array ออกมาเก็บในตัวแปรแบบกระชับ พร้อมตั้งค่าเริ่มต้นได้
const [firstStudent, secondStudent] = students;
const { name: topName, major: topMajor, score: topScore } = secondStudent;

console.log("\n=== 2. Destructuring ===");
console.log(`คนแรก: ${firstStudent.name} (${firstStudent.score} คะแนน)`);
console.log(`คนที่สอง: ${topName} | สาขา: ${topMajor} | คะแนน: ${topScore}`);

// 3. Array map() และ filter() ร่วมกับ Arrow Function
// filter() คัดกรองเฉพาะนักศึกษาที่ได้ >= 80 คะแนน แล้วใช้ map() แปลงเป็นข้อความสรุป
const honorRoll = students
  .filter(({ score }) => score >= 80)
  .map(({ id, name, score }) => `${id} : ${name} (${score} คะแนน)`);

console.log("\n=== 3. filter() & map() (นักศึกษาที่ได้ 80 คะแนนขึ้นไป) ===");
honorRoll.forEach((line) => console.log(" -", line));

// 4. Spread Operator (...) ร่วมกับ Math.min / Math.max และ reduce()
// กระจายอาเรย์คะแนนเข้าไปใน Math.min/Math.max และใช้ reduce() หาผลรวมกับนับเกรด
const allScores = students.map((s) => s.score);
const totalWithSpread = allScores.reduce((sum, score) => sum + score, 0);
const minScore = Math.min(...allScores);
const maxScore = Math.max(...allScores);
const { gradeCounts } = summarize(students);

console.log("\n=== 4. Spread + Math.min/Math.max & reduce() ===");
console.log(`จำนวนทั้งหมด: ${students.length} คน`);
console.log(`คะแนนรวม: ${totalWithSpread} | ต่ำสุด: ${minScore} | สูงสุด: ${maxScore}`);
console.log("จำนวนนักศึกษาแต่ละเกรด:", gradeCounts);

// 5. Promise และ async / await
// จำลองการดึงข้อมูลคะแนนแบบ Asynchronous และจัดการผลลัพธ์ด้วย async/await
const fetchStudentReport = (targetId) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const found = students.find((s) => s.id === targetId);
      if (found) resolve(found);
      else reject(new Error(`ไม่พบนักศึกษารหัส ${targetId}`));
    }, 100);
  });

async function runAsyncPractice() {
  console.log("\n=== 5. async / await (จำลองการดึงข้อมูลนักศึกษา) ===");
  try {
    const me = await fetchStudentReport("69319010006");
    // ใช้ Optional Chaining (?.) และ Nullish Coalescing (??) เพื่อความปลอดภัย
    const note = me?.note ?? "ผ่านเกณฑ์มาตรฐาน";
    console.log(`${formatStudentLine(me.name, me.score)} | หมายเหตุ: ${note}`);
  } catch (err) {
    console.error("เกิดข้อผิดพลาด:", err.message);
  }
}

await runAsyncPractice();
