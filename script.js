// typing animation

const text = [
"Frontend Developer",
"Website Creator",
"AI Assisted Developer"
];

let i=0;
let j=0;
let currentText="";
let isDeleting=false;

function type(){

currentText=text[i];

if(isDeleting){
document.querySelector(".typing").textContent=
currentText.substring(0,j--);
}
else{
document.querySelector(".typing").textContent=
currentText.substring(0,j++);
}

if(!isDeleting && j===currentText.length){
isDeleting=true;
setTimeout(type,1000);
return;
}

if(isDeleting && j===0){
isDeleting=false;
i++;
if(i===text.length)i=0;
}

setTimeout(type,100);
}

type();


// mobile menu

document.querySelector(".menu-toggle").onclick=function(){

document.querySelector(".nav-links").classList.toggle("active");

};


