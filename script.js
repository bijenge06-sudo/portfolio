const typing = document.getElementById("typing");

const words = [
"Web Developer",
"UI Designer",
"Freelancer",
"JavaScript Developer"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function type(){

const current = words[wordIndex];

if(!deleting){

typing.textContent=current.substring(0,letterIndex++);

if(letterIndex>current.length){
deleting=true;

setTimeout(type,1200);
return;
}

}else{

typing.textContent=current.substring(0,letterIndex--);

if(letterIndex<0){
deleting=false;
wordIndex=(wordIndex+1)%words.length;
}

}

setTimeout(type,deleting?50:120);

}

type();

const menu=document.getElementById("menu");

const nav=document.getElementById("nav");

menu.onclick=()=>{

nav.classList.toggle("show");

}

const topBtn=document.getElementById("topBtn");

window.onscroll=()=>{

if(document.documentElement.scrollTop>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

}

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

}

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.animate([

{

opacity:0,

transform:"translateY(50px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:800,

fill:"forwards"

});

}

});

});

document.querySelectorAll("section").forEach(section=>{

observer.observe(section);

});

document.querySelector("form").addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your message has been sent.");

this.reset();

});