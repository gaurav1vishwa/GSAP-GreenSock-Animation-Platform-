gsap.to(".box", {
    x:200,
    delay:1,
    duration:1,
    rotate:360,
   backgroundColor:"blue",
   borderRadius:"50%",
   scale:0.7
})
gsap.from(".box2", {
    x:200,
    delay:1,
    duration:3,
    repeat:-1,
    yoyo:true,
})
gsap.from("h1", {
    y:20,
    duration:2,
    delay:2,
    opacity:0,
    stagger:-0.3,
    repeat:1,
})
gsap.to("#box1" , {
    x:400,
    rotate:360,
    duration:1.5,
    delay:1,
    repeat:-1,
    yoyo:true,
})
gsap.to("#box2" , {
    x:400,
    duration:3.5,
    delay:1,
    repeat:-1,
    yoyo:true,
})
gsap.to("#box3" , {
    x:400,
    rotate:360,
    duration:2.5,
    delay:1,
    repeat:-1,
    yoyo:true,
    borderRadius:"50%"
})

const time =gsap.timeline();
time.from("h1",{
    y:-30,
    duration:1,
    delay:0.5,
    opacity:0

})
time.from("li",{
    y:-30,
    duration:1,
    delay:0.5,
    opacity:0,
    stagger:0.3

    
})