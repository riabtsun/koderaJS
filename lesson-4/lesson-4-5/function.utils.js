// ============================================
// HIGHER-ORDER UTILITIES
// ============================================

/**
 * Повертає функцію, яку можна викликати лише один раз.
 */
const once = (fn) => {
  let called = false;
  let result;

  return function (...args) {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
};

/**
 * Повертає debounced-функцію: викликається через delay після
 * останнього виклику.
 */
const debounce = (fn, delay = 300) => {
  let timer;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

/**
 * Повертає функцію, яка не може викликатись частіше за раз на period мс.
 */
const throttle = (fn, period = 300) => {
  let lastCall = 0;

  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= period) {
      lastCall = now;
      return fn(...args);
    }
  };
};

/**
 * Запам'ятовує результати викликів — аргумент → результат.
 */
const memoize = (fn) => {
  const cache = new Map();

  return function (arg) {
    if (cache.has(arg)) {
      return cache.get(arg);
    }
    const result = fn(arg);
    cache.set(arg, result);
    return result;
  };
};
