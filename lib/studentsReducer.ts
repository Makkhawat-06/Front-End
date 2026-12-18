import type { Student } from "../data/students";

export type StudentsAction =
  | { type: "add"; payload: Student }
  | { type: "remove"; payload: { id: string } }
  | { type: "updateScore"; payload: { id: string; score: number } }
  | { type: "clear" }
  | { type: "reset"; payload: readonly Student[] };

/**
 * Reducer จัดการรายชื่อนักศึกษาแบบ Immutable (คืนอาเรย์ใหม่เสมอ ไม่แก้ไข state เดิม)
 */
export function studentsReducer(
  state: Student[],
  action: StudentsAction
): Student[] {
  switch (action.type) {
    case "add": {
      const exists = state.some((student) => student.id === action.payload.id);
      if (exists) {
        return state.map((student) =>
          student.id === action.payload.id ? action.payload : student
        );
      }
      return [...state, action.payload];
    }

    case "remove":
      return state.filter((student) => student.id !== action.payload.id);

    case "updateScore": {
      const clampedScore = Math.max(0, Math.min(100, action.payload.score));
      return state.map((student) =>
        student.id === action.payload.id
          ? { ...student, score: clampedScore }
          : student
      );
    }

    case "clear":
      return [];

    case "reset":
      return [...action.payload];
  }
}
