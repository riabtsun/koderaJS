const books = [
  "Фаршрутка",
  "Еволюція або смерть!",
  "Я бачу вас цікавить пітьма",
  "Портрет Доріана Грея",
  "1984",
  "Колгосп тварин",
];

for (let i = 0; i < books.length; i++) {
  console.log(books[i]);
}

for (let book of books) {
  console.log(book);
}

books.forEach((book) => console.log(book));

for (const [index, book] of books.entries()) {
  console.log(index + 1, book);
}

console.log(books.at(-1));

const randomPair = (arr) => {
  const random = () => Math.floor(Math.random() * arr.length);

  let firstEl = arr[random()];
  let secondEl = arr[random()];

  while (firstEl === secondEl) {
    secondEl = arr[random()];
  }
  return [firstEl, secondEl];
};

const colors = ["red", "green", "blue", "yellow", "purple"];
const [a, b] = randomPair(colors);
console.log(a, b);
