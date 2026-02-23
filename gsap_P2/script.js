const time = gsap.timeline();
const menu = document.querySelector(".nave i");
const  cross = document.querySelector(".box i");

time.to(".box", {
    right:0,
    duration:0.5,
})

time.from (".box h2", {
    x:150,
    duration:0.3,
    opacity:0,
    stagger:0.2,
})

time.from (".box i", {
    duration:0.3,
    opacity:0,
})
time.pause();
menu.addEventListener("click", function(){
    time.play();
})

cross.addEventListener("click", function(){
    time.reverse();
})

