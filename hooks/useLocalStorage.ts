"use client";

import { useCallback, useEffect, useState } from "react";

type SetValueAction<T> = T | ((prev: T) => T);

/**
 * Custom Hook สำหรับซิงค์ State กับ localStorage อย่างปลอดภัยต่อ SSR
 * อ่านค่าจาก localStorage ใน useEffect เพื่อหลีกเลี่ยง Hydration Mismatch
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (action: SetValueAction<T>) => void] {
  const [storedValue, setStoredValue] = useState<T>(initialValue);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        const parsed = JSON.parse(raw) as T;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setStoredValue(parsed);
      }
    } catch {
      // หากอ่านหรือแปลง JSON ไม่ได้ ให้ใช้ค่าเริ่มต้นต่อไป
    }
  }, [key]);

  const setValue = useCallback(
    (action: SetValueAction<T>) => {
      setStoredValue((prev) => {
        const nextValue =
          typeof action === "function"
            ? (action as (prevState: T) => T)(prev)
            : action;

        try {
          window.localStorage.setItem(key, JSON.stringify(nextValue));
        } catch {
          // ข้ามการบันทึกหากเบราว์เซอร์ปิดกั้น Storage
        }

        return nextValue;
      });
    },
    [key]
  );

  return [storedValue, setValue];
}
