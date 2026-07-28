const products = [
  { id: 1, name: "Книга", price: 250, inStock: true },
  { id: 2, name: "Ручка", price: 30,  inStock: false },
  { id: 3, name: "Зошит", price: 80,  inStock: true },
];

const filteredProducts = products.filter(product => product.inStock);
const sortedProducts = [...products].sort((a, b) => a.price - b.price);
const totalPrice = products.reduce((sum, product) => sum + product.price, 0);
const onlyNames = products.map(product => product.name);

console.log("В наявності:", filteredProducts);
console.log("Відсортовані за ціною:", sortedProducts);
console.log("Загальна вартість:", totalPrice);
console.log("Назви:", onlyNames);

const book = products.find(product => product.name === "Книга");
const hasCheap = products.some((p) => p.price < 50);
const allNamed = products.every((p) => p.name.length > 0);


console.log("Знайдена книга:", book);
console.log("Чи є дешеві товари?", hasCheap);
console.log("Чи всі товари мають назви?", allNamed);