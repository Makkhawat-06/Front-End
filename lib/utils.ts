/**
 * นับจำนวนสมาชิกในอาเรย์แยกตามคีย์ที่กำหนดด้วย Generic + reduce()
 */
export function countBy<T, K extends string>(
  items: readonly T[],
  getKey: (item: T) => K
): Record<string, number> {
  return items.reduce<Record<string, number>>((acc, item) => {
    const key = getKey(item);
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});
}
