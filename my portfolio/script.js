const text = 
"IT Undergraduate | Aspiring IT Intern | UI/UX Designer | Web Developer";


let index = 0;


function typing(){

if(index < text.length){

document.querySelector(".typing").innerHTML += text.charAt(index);

index++;

setTimeout(typing,50);

}

}


typing();





// Scroll animation

const sections = document.querySelectorAll("section");


window.addEventListener("scroll",()=>{


sections.forEach(section=>{


const top = section.getBoundingClientRect().top;


if(top < window.innerHeight - 100){

section.classList.add("show");

}


});


});