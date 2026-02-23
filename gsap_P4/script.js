const box = document.querySelector(".box");
const arrow = document.querySelector(".box i");

window.addEventListener("wheel",function(elem){
   if(elem.deltaY>0){
gsap.to(".box",{
    transform:"translate(-200%)",
    duration:3,
    repeat:-1,
    ease:"none",
})
gsap.to(".box i",{
    rotate:180,
})

   }
   else{
gsap.to(".box",{
    transform:"translate(0%)",
    duration:3,
    repeat:-1,
    ease:"none",
})
gsap.to(".box i",{
    rotate:0,
})


   }
    
})