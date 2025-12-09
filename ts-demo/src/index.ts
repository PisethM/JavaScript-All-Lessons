let num1 = 10;
console.log(num1);
let message: string = "ah seth";
console.log(message);
let anyValue: any = 50;
console.log(anyValue);
let unknownValue: unknown = "BRO CHHAY";
if (typeof unknownValue === "string") {
  console.log(unknownValue.toLowerCase());
}
let arrayValue: readonly string[] = ["a", "b"];
console.log(arrayValue);
let tuplesValue: readonly [number, string] = [324, "sdfs"];
console.log(tuplesValue);

function add(num1: number, num2: number): number {
  return num1 + num2;
}
console.log(add(2, 3));
type User = {
  name: string;
  age: number;
  isAdmin: boolean;
};
const user: User = {
  name: "seth",
  age: 23,
  isAdmin: true,
};
console.log(user);