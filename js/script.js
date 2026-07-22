var typed = new Typed(".typing", {

    strings: [

        "AI Engineer",

        "Python Developer",

        "Django Developer",

        "Generative AI Enthusiast"

    ],

    typeSpeed:70,

    backSpeed:40,

    loop:true

});

// const glow=document.querySelector(".cursor-glow");

// document.addEventListener("mousemove",(e)=>{

// glow.style.left=e.clientX+"px";

// glow.style.top=e.clientY+"px";

// });

window.addEventListener("load",()=>{

    document.getElementById("preloader").style.opacity="0";

    setTimeout(()=>{

    document.getElementById("preloader").style.display="none";

    },700);

});


window.addEventListener("scroll",()=>{

    const scrollTop=document.documentElement.scrollTop;

    const height=document.documentElement.scrollHeight-document.documentElement.clientHeight;

    const progress=(scrollTop/height)*100;

    document.getElementById("progress-bar").style.width=progress+"%";

});

AOS.init({

    duration:1000,

    once:false,

    offset:100,

    easing:"ease-in-out"

});


console.log(

"%cDesigned & Developed by Aditya Raj",

"color:#06B6D4;font-size:22px;font-weight:bold;"

);