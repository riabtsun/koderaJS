const output = document.querySelector("#output");

function show(label, value) {
  const text = `${label}: ${JSON.stringify(value)}`;
  console.log(text);
  output.textContent += text + "\n";
}

// === Стрічки ===
show("capitalize('hello')", capitalize("hello"));
show("toKebabCase('Hello World')", toKebabCase("Hello World"));
show(
  "truncate('Lorem ipsum dolor sit amet', 12)",
  truncate("Lorem ipsum dolor sit amet", 12),
);
show("isValidEmail('test@example.com')", isValidEmail("test@example.com"));
show("isValidEmail('not-an-email')", isValidEmail("not-an-email"));

// === Числа ===
show("clamp(15, 0, 10)", clamp(15, 0, 10));
show("randomInt(1, 100)", randomInt(1, 100));
show("round(3.14159, 2)", round(3.14159, 2));
show("formatMoney(1234.5)", formatMoney(1234.5));
show("formatMoney(99.9, 'USD')", formatMoney(99.9, "USD"));

// === Масиви ===
show("unique([1, 2, 2, 3, 3, 3])", unique([1, 2, 2, 3, 3, 3]));
show("chunk([1, 2, 3, 4, 5], 2)", chunk([1, 2, 3, 4, 5], 2));
show(
  "sample(['apple', 'banana', 'cherry'])",
  sample(["apple", "banana", "cherry"]),
);
show("shuffle([1, 2, 3, 4, 5])", shuffle([1, 2, 3, 4, 5]));

// === Фабрики ===
const counter = createCounter(10, 5);
show("counter.next()", counter.next());
show("counter.next()", counter.next());
show("counter.value()", counter.value());

const logInfo = createLogger("INFO");
const logError = createLogger("ERROR");
logInfo("Це інформаційне повідомлення");
logError("Це помилка");

// === HOF ===
const greet = once((name) => `Привіт, ${name}!`);
show("greet('Vlad') (1-й раз)", greet("Vlad"));
show("greet('Boris') (2-й раз — повертає кеш)", greet("Boris"));

const slowSquare = (n) => {
  console.log("Рахую...");
  return n * n;
};
const fastSquare = memoize(slowSquare);
show("fastSquare(5) (рахуватиме)", fastSquare(5));
show("fastSquare(5) (з кешу)", fastSquare(5));
