const main=document.querySelector(".main");

const cursor = document.querySelector(".cursor")
const image = document.querySelector(".image");

main.addEventListener("mousemove", function (ele) {
gsap.to(cursor, {
    x:ele.x,
    y:ele.y,
    transition:2,
    
})   
})

image.addEventListener("mousemove", function (ele) {
    cursor.textContent="view more"
gsap.to(cursor, {
    x:ele.x,
    y:ele.y,
    scale:4,
    
    
})   
})
image.addEventListener("mouseleave", function (ele) {
    cursor.textContent="";
gsap.to(cursor, {
    x:ele.x,
    y:ele.y,
    scale:1,
    
})   
})
