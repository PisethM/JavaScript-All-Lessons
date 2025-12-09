const information = {
  firstName: "Piesth",
  lastName: "Mao",
  age: 19,
  greet: function () {
    return (fullName = this.firstName + " " + this.lastName);
  },
};
information["age"] = 18;
delete information.age;
console.log(information);
// console.log(information.greet());
// const info = {};
// info.name = "abc";
// info.gender = "male";
// console.log(info);
// const home = new Object();
// home.color = "red";
// home.number = 2;
// console.log(home.constructor());
// console.log(home.hasOwnProperty("color"));
// console.log(Object.prototype.isPrototypeOf(home));
// console.log(home.propertyIsEnumerable("color"));
// console.log(home.toLocaleString());
// console.log(home.toString);
// console.log(home.valueOf());
// console.log(home["number"]);
// const mergeObject = { ...information, ...info };
// console.log(mergeObject);
// for (let mg in mergeObject) {
//   console.log(mergeObject[mg]);
// }
const arr = [];
arr.push("banana");
console.log(arr);
const array2 = [1, "abc", { nam: "piesth" }, [1, 2]];
console.log(array2);
const matrix = [
  [1, 2, 4],
  [1, 2, 5],
];
console.log(matrix);
const array3 = new Array(1, 2, 3);
console.log(array3);
for (let i = 0; i <= array3.length; i++) {
  console.log(array3[i]);
}
array3.forEach((array3) => {
  console.log(array3);
});
for (const arrs of array3) {
  console.log(arrs);
}
