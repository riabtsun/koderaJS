function customInterval(callback, delay) {
  let active = true;

  function tick() {
    if (!active) return;
    callback();
    setTimeout(tick, delay);
  }

  setTimeout(tick, delay);

  return function stop() {
    active = false;
  };
}

const stop = customInterval(() => console.log("tick"), 1000);

setTimeout(stop, 5000); // зупинити через 5 секунд

function greet(name) {
  console.log(`Привіт, ${name}!`);
}

function once(fn) {
  let isCalled = false;

  return function (...args) {
    if (isCalled) return;

    isCalled = true;
    return fn(...args);
  };
}

const greetOnce = once(greet);

greetOnce("Vlad"); // Привіт, Vlad!
greetOnce("Boris"); // нічого
greetOnce("Anna"); // нічого
