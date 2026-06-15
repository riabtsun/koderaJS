const formatList = (items, { separator = ", ", uppercase = false } = {}) => {
  return items
    .map((item) => (uppercase ? item.toUpperCase() : item))
    .join(separator);
};

console.log(formatList(["apple", "banana", "cherry"]));
console.log(formatList(["apple", "banana", "cherry"], { separator: " | " }));
console.log(formatList(["apple", "banana"], { uppercase: true }));
console.log(
  formatList(["apple", "banana"], { separator: " і ", uppercase: true }),
);

const makeUser = (...args) => {
  const result = {};
  for (let i = 0; i < args.length - 1; i++) {
    result[args[i]] = args[i + 1];
  }
  return result;
};

console.log(makeUser("name", "Boris", "city", "Lviv", "active", true));
console.log(makeUser("name", "Vlad", "age", 30));

