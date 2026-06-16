function declarativeFn(a = 0, b = 0) {
  return a + b;
}

const expressionFn = function (a = 0, b = 0) {
  return a + b;
};

const arrowFn = (a = 0, b = 0) => a + b;

const restFnExample = (a, ...nums) => {
  return a + nums.reduce((a, b) => a + b, 0);
};

const counter = (initial = 0) => {
  let count = initial;
  return () => (count += 1);
};

const increment = counter();

const clearFnExample = (a, b) => a * b;

const sideEffectFn = (elemId) => {
  const elem = document.querySelector(`#${elemId}`);
  if (elem.textContent) {
    elem.style.color = "red";
  }
};
