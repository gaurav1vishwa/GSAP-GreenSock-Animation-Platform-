gsap.from(".page1 .box1",{
   
    scale:0.5,
    duration:2,
    delay:1,
    rotation:360,
})
gsap.from(".page2 .box1",{
   
    scale:0.5,
    duration:2,
    delay:1,
    rotation:360,
    scrollTrigger:{
    trigger:".page2 .box1",
    scroller:"body",
    markers:true,
    start:"top 60%",
    end:"top 10%",
    scrub:2,
    pin:true,
    },
})