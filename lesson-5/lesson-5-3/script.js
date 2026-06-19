const inputEl = document.querySelector("#search");
const list = document.querySelector("#list");

const items = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "C++",
  "Rust",
  "Go",
  "Ruby",
];

const render = (arr) => {
  list.innerHTML = "";
  arr.forEach((element) => {
    const listEl = document.createElement("li");
    listEl.textContent = element;
    list.appendChild(listEl);
  });
};

render(items);

inputEl.addEventListener("keyup", () => {
  const term = inputEl.value.toLocaleLowerCase();
  const filtered = items.filter((item) =>
    item.toLocaleLowerCase().includes(term),
  );
  render(filtered);
});
