// ============================================
// СТРОКОВІ УТИЛІТИ
// ============================================

/**
 * Робить першу літеру великою.
 * capitalize("hello") → "Hello"
 */
const capitalize = (text = "") => {
  if (!text) return "";
  return text[0].toUpperCase() + text.slice(1);
};

/**
 * Перетворює рядок в kebab-case.
 * toKebabCase("Hello World Example") → "hello-world-example"
 */
const toKebabCase = (text = "") => {
  return text.trim().toLowerCase().replace(/\s+/g, "-");
};

/**
 * Обрізає рядок до n символів і додає "..." в кінці, якщо обрізали.
 * truncate("Long text here", 8) → "Long tex..."
 */
const truncate = (text = "", maxLength = 50, ellipsis = "...") => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + ellipsis;
};

/**
 * Перевіряє, чи рядок — валідний email (базова перевірка).
 */
const isValidEmail = (email = "") => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

/**
 * Перевертає рядок
 */
const reverse = (text = "") => {
  return text.split("").reverse().join("");
};

/**
 * Перевіряє текст на паліндром
 */
const isPalindrome = (text = "") => {
  return (
    reverse(text).toLocaleLowerCase().replace(/\s+/g, "") ===
    text.toLocaleLowerCase().replace(/\s+/g, "")
  );
};
