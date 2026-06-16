// ============================================
// УТИЛІТИ МАСИВІВ
// ============================================

/**
 * Унікальні елементи масиву.
 * unique([1, 2, 2, 3, 3, 3]) → [1, 2, 3]
 */
const unique = (arr = []) => {
  return [...new Set(arr)];
};

/**
 * Розділяє масив на групи по n елементів.
 * chunk([1, 2, 3, 4, 5], 2) → [[1, 2], [3, 4], [5]]
 */
const chunk = (arr = [], size = 1) => {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
};

/**
 * Випадковий елемент з масиву.
 */
const sample = (arr = []) => {
  if (arr.length === 0) return undefined;
  return arr[Math.floor(Math.random() * arr.length)];
};

/**
 * Перемішує масив (не мутує оригінал).
 */
const shuffle = (arr = []) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
