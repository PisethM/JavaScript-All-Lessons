const person = {
  id: 1001,
  username: "Piseth Mao",
  gender: "Male",
  age: 19,
};
const { username, ...details } = person;
console.log(username);
console.log(details.age);
console.log("Rest Operator");
let arr = ["apple", "banana", "grape", "lemon"];
let [apple, ...mixedFruits] = arr;
console.log(apple);
console.log(mixedFruits);
/**
 * @param {{title: string, description: string, price: number, color: string, rating: number[]}} details
 */
function productDetail({ title, description, ...rest }) {
  console.log(title);
  console.log(description);
  console.log(rest.price);
  console.log(rest.color);
  console.log(rest.rating.map((r) => r.toFixed(2)).join(", "));
}
let category = {
  address: "Phnom Penh",
  phoneNumber: "095256602",
  gmail: "pisethmao2002@gmail.com",
  classname: "Data Analytics",
};
productDetail({
  id: 1002,
  title: "JavaScript",
  description: "JS is dynamically programming language.",
  price: 30.0,
  color: "yellow",
  rating: [5, 4.5, 4],
});
product = {
  ...productDetail,
  ...category,
  //   category: {
  //     ...category,
  //   },
};
console.log(product);
const testPromise = new Promise((resolve) => {
  setTimeout(() => {
    console.log("A");
    resolve();
  }, 2000);
  setTimeout(() => {
    console.log("B");
    resolve();
  }, 1000);
  setTimeout(() => {
    console.log("C");
    resolve();
  }, 4000);
  setTimeout(() => {
    console.log("D");
    resolve();
  }, 5000);
});
// const testPromises = new Promise((resolve) => {
//   setInterval(() => {
//     console.log("A");
//     resolve();
//   }, 2000);
//   setInterval(() => {
//     console.log("B");
//     resolve();
//   }, 1000);
//   setInterval(() => {
//     console.log("C");
//     resolve();
//   }, 4000);
//   setInterval(() => {
//     console.log("D");
//     resolve();
//   }, 5000);
// });
