/** @type {HTMLInputElement} */
let number1 = document.querySelector("#number1");
/** @type {HTMLInputElement} */
let number2 = document.querySelector("#number2");
// console.log(number1);
// console.log(number2);
function calculate() {
  Number(number1.value);
  Number(number2.value);
//   if (number1.value === "") {
//     const msgError = "Please fill the form 1";
//     document.querySelector(
//       "#label1"
//     ).innerHTML = `<label class="text-red-500">${msgError}</label>`;
//   } else if (number2.value === "") {
//     const msgError2 = "Please fill the form 2";
//     document.querySelector(
//       "#label2"
//     ).innerHTML = `<label class="text-red-500">${msgError2}</label>`;
//   }
//   if (number1.value < number2.value) {
//     // alert(`${number1.value} is smaller than ${number2.value}`);
//     console.log(`${number1.value} is smaller than ${number2.value}`);
//   } else if (number1.value > number2.value) {
//     // alert(`${number1.value} is greater than ${number2.value}`);
//     console.log(`${number1.value} is greater than ${number2.value}`);
//   } else {
//     console.log(`${number1.value} is equal ${number2.value}`);
//   }
//   let a = false;
//   console.log(!a);
//   number1.value < number2.value
//     ? console.log(`${number1.value} is smaller than ${number2.value}`)
//     : console.log(`${number1.value} is greater than ${number2.value}`);
}
