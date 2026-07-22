const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

    const sectionTop=section.offsetTop-120;

    if(scrollY>=sectionTop){

    current=section.getAttribute("id");

    }

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

const navbar=document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

if(scrollY>80){

navbar.style.background="rgba(15,23,42,.85)";

}

else{

navbar.style.background="rgba(255,255,255,.05)";

}

});