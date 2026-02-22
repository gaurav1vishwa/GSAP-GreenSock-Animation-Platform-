var initialPath =`M 10 100 Q 800 100 1590 100`;
var finialPath =`M 10 100 Q 800 100 1590 100`;

var string=document.querySelector(".string");

string.addEventListener("mousemove",function(ele){
  initialPath =`M 10 100 Q ${ele.x} ${ele.y} 1190 100`;
    gsap.to("svg path", {
        attr:{ d:initialPath },
        duration:0.3,
        ease:"power3.out",
    })
})

string.addEventListener("mouseleave",function(ele){
    gsap.to("svg path", {
        attr:{ d:finialPath },
        duration:1.5,
        ease:"elastic.out(1,0.3)",
    })
})