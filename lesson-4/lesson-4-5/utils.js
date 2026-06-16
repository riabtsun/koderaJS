// ============================================
// ФАБРИКИ
// ============================================

/**
 * Повертає функцію-лічильник.
 */
const createCounter = (initial = 0, step = 1) => {
  let count = initial;

  return {
    next: () => {
      count += step;
      return count;
    },
    reset: () => {
      count = initial;
      return count;
    },
    value: () => count,
  };
};

/**
 * Повертає функцію-лоhер з префіксом.
 */
const createLogger = (prefix = "LOG") => {
  return (...messages) => {
    console.log(`[${prefix}]`, ...messages);
  };
};

/**
 * приймає кілька функцій і повертає функцію, яка послідовно прикладає їх.
 */

const pipe =
  (...fns) =>
  (input) =>
    fns.reduce((acc, fn) => fn(acc), input);

const addOne = (n) => n + 1;
const double = (n) => n * 2;
const square = (n) => n * n;

const transform = pipe(addOne, double, square);
transform(3); 
