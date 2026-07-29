const userName = document.querySelector("#userName");
const userAge = document.querySelector("#userAge");
const userEmail = document.querySelector("#userEmail");
const userCity = document.querySelector("#userCity");

const user = {
  name: "Vlad",
  age: 30,
  email: "vlad@example.com",
  address: {
    city: "Kyiv",
    zip: "01001",
  },
};

userName.textContent = user.name;
userAge.textContent = user.age;
userEmail.textContent = user.email;
userCity.textContent = user.address.city;

const user2 = { name: "Vlad", age: 30, email: "x@y.com", role: "admin" };

function pluck(obj, keys) {
  const result = {};
  keys.forEach((key) => {
    result[key] = obj[key];
  });
  return result;
}
pluck(user2, ["name", "email", "role"]); // { name: "Vlad", email: "x@y.com", role: "admin" }
console.log(pluck(user2, ["name", "email","role"])); // { name: "Vlad", email: "x@y.com", role: "admin" }
// { name: "Vlad", email: "x@y.com" }
