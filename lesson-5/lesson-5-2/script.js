const list = document.querySelector("#list");
const input = document.querySelector("#newItem");
const addEndBtn = document.querySelector("#addEnd");
const addStartBtn = document.querySelector("#addStart");
const removeLastBtn = document.querySelector("#removeLast");

// const tasks = ["Купити хліб", "Зробити пробіжку"];
let tasks = ["Купити хліб", "Зробити пробіжку"];

const render = () => {
  list.innerHTML = "";
  tasks.forEach((task) => {
    const listEl = document.createElement("li");
    listEl.innerText = task;
    list.appendChild(listEl);
  });
};

// mutation version

// addEndBtn.addEventListener("click", () => {
//   tasks.push(input.value);
//   render();
// });

// addStartBtn.addEventListener("click", () => {
//   tasks.unshift(input.value);
//   render();
// });

// removeLastBtn.addEventListener("click", () => {
//   tasks.pop();
//   render();
// });

//not mutation version

addEndBtn.addEventListener("click", () => {
  tasks = [...tasks, input.value];
  render();
});

addStartBtn.addEventListener("click", () => {
  tasks = [input.value, ...tasks];
  render();
});

removeLastBtn.addEventListener("click", () => {
  tasks = tasks.slice(0, -1);
  render();
});

const moveItem = (arr, fromIndex, toIndex) => {
  const copy = [...arr];
  const [item] = copy.splice(fromIndex, 1);
  copy.splice(toIndex, 0, item);
  return copy;
};

console.log(moveItem([1, 2, 3, 4, 5], 1, 3));
