let h1 = document.getElementById("heading");
h1.innerHTML = "This is heading 1";
let btn = document.getElementById("click");
btn.addEventListener("click", function () {
  alert("Get Started!!!");
});
let animation = document.getElementById("animated");
animation.animate(
  [
    { transform: "translateY(0px)", opacity: 0 },
    { transform: "translateY(100px)", opacity: 1 },
  ],
  {
    duration: 1000,
    iterations: 1,
    fill: "forwards",
  }
);
console.log(document.body);
console.log(document.documentElement);
let update = document.querySelector(".build");
update.textContent = "built";
let p = document.getElementsByClassName("para");
p[0].innerHTML = "lorem ipsum";
let anchor = document.getElementsByTagName("a");
anchor[0].innerHTML = "cambodia";
anchor[0].style.color = "red";
anchor[0].style.backgroundColor = "yellow";
anchor[0].style.fontSize = "24px";
anchor[0].style.fontFamily = "Serif";
anchor[0].style.fontWeight = "bold";
anchor[0].style.fontStyle = "Italic";
anchor[0].style.textDecoration = "underline";
