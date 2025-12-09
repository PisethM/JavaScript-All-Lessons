let firstName = "Piseth Mao";
firstName = "Piseth";
lastName = `${firstName} Mao`;
console.log(firstName);
console.log(lastName);

let number1 = -3;
let number2 = 5;
let number3 = 3.67;
console.log(typeof number1);
console.log(number2);
console.log(number3);

let testBigInt = 1_000_000_000_000_000;
console.log(typeof testBigInt);

let isNumber = true;
let hasAge = false;
console.log(typeof isNumber);
console.log(hasAge);

let x = undefined;
console.log(x);

let y = null;
console.log(y);

let sym1 = Symbol("id");
let sym2 = Symbol("id");
console.log(sym1 === sym2);

let testMethod = "This is string";
console.log(testMethod.replace("string", "STRING"));
console.log(testMethod.split(" "));
console.log(testMethod.length);
console.log(testMethod.charCodeAt(100));
console.log(testMethod.substring(6, 2));
console.log(testMethod.toLowerCase());
console.log(testMethod.indexOf("is", 3));
console.log(testMethod.at(-1));
console.log(testMethod.match("is"));
console.log(testMethod.charAt(100));
console.log(testMethod.slice(-5, -2));
console.log(testMethod.toUpperCase());
let text = "abc" + "def".concat("ghi");
console.log(text);
console.log(text.repeat(3));
console.log(text.codePointAt(1));
console.log(text.endsWith("ghj"));
console.log(text.includes("abc"));
console.log(text.lastIndexOf("i"));

console.log(Math.floor(-4.7));
console.log(Math.random());
console.log(Math.round(-4.6));
console.log(Math.max(2, 5));
console.log(Math.min(2, 5));
console.log(Math.abs(5 - 8));
console.log(Math.E);
console.log(Math.exp(2));
console.log(Math.pow(4, 2));
console.log(Math.ceil(-5.2));
console.log(Math.log(2));

let head = document.getElementById("heading");
console.log(head);
let head1 = document.getElementsByClassName("heading1");
console.log(head1);
let head2 = document.getElementsByTagName("h1");
console.log(head2);
