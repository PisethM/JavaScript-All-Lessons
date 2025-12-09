let a = 50;
// let a = -1;
// let a = 0;
// let a = "";
// let a = true;
// let a = false;
// let a = null;
// let a = undefined;
// let a = NaN;
// a &&= "number";
// a ||= "number";
a ??= "number";
console.log(a);

let info = {
  name: "Piseth",
};
console.log(info.name);

let user = null;
console.log(user?.name);

let result = (1 + 3, 2 + 5);
console.log(1 + 4, 2 + 5);
console.log(result);