// ============================================
// ЧИСЛОВІ УТИЛІТИ
// ============================================

/**
 * Обмежує число діапазоном [min, max].
 * clamp(15, 0, 10) → 10
 * clamp(-5, 0, 10) → 0
 * clamp(7, 0, 10) → 7
 */
const clamp = (value, min, max) => {
  return Math.min(Math.max(value, min), max);
};

/**
 * Випадкове ціле число в діапазоні [min, max] (обидва включно).
 */
const randomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Округлення числа до n знаків після коми.
 * round(3.14159, 2) → 3.14
 */
const round = (value, decimals = 0) => {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
};

/**
 * Форматує число як гроші.
 * formatMoney(1234.5) → "1 234,50 ₴"
 * formatMoney(99.9, "USD") → "$99.90"
 */
const formatMoney = (value, currency = "UAH", locale = null) => {
  const finalLocale = locale ?? (currency === "UAH" ? "uk-UA" : "en-US");
  return new Intl.NumberFormat(finalLocale, {
    style: "currency",
    currency,
  }).format(value);
};
