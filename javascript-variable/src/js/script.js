var number = 100;
var number = 300;
number = 400;
function varTest() {
  var number2 = 200;
  console.log(number2);
  console.log(number);
}
console.log("Number is = ", number);
varTest();
let fullName = "Ah Seth";
fullName = "abc";
function letTesting() {
  let firstName = "Piseth";
  console.log(firstName);
  console.log(fullName);
}
console.log("Name is = ", fullName);
letTesting();
const PI = 3.14;
console.log(PI);
const objectTesting = {
  lastName: "Mao",
  gender: "Male",
};
objectTesting.lastName = "Piseth Mao";
console.table(objectTesting);
console.log(`Object is = ${typeof objectTesting}`);
// document.writeln("<h1 style='color: red;'>I love JavaScript</h1>");
/*
skjhflsjflsfj 
sfhksfhsfjhskf
*/
let hasKmengOn = true;
let ageName;
let Age;
console.log("Start of log");
console.group("Ah seth information");
console.log("Name: Ah seth");
console.log("Gender: Ktery or Gay");
console.warn("Ah seth ot ton krub ayu ther ktery ban te");
console.groupEnd();
console.log("End of Log");
// console.clear();
let ahSethAge = 19;
console.assert(ahSethAge < 19, "Vea kmeng nas", ahSethAge);
console.count("a");
console.count("a");
console.count("a");
console.count("a");
console.countReset("a");
console.count("a");
console.info("Info ah seth: ", objectTesting);
console.log("Info ah seth: ", objectTesting);
// function v1() {
//   v2();
// }
// function v2() {
//   v3();
// }
// function v3() {
//   console.trace("trace from v3");
// }
// v1();
try {
  console.log("sdkfjsjdklf");
} catch (e) {
  console.trace("a");
}
console.debug(objectTesting);
console.time("Loop");
console.timeLog("Loop", "Log");
for (let i = 0; i < 1_000_000; i++) {
  Math.sqrt();
}
console.timeEnd("Loop");

console.time("sfdsfdsf")
setTimeout(() => {
  console.timeStamp("sfdsfdsf");
  console.timeEnd("sfdsfdsf");
}, 1000);
