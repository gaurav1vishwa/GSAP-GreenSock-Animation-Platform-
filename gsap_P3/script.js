

const  h1= document.querySelector(".box h1");

const splittedtext=h1.textContent.split("");
console.log(splittedtext);
var cluttter ="";
splittedtext.forEach(function(elem) {
    cluttter = cluttter+`<span>${elem}</span>`
});
h1.innerHTML=cluttter;

gsap.from("h1 span", {
    y:100,
    duration:0.3,
    stagger:-0.2,
    delay:0.5,
    opacity:0,
}) 