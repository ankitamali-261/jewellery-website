const form=document.getElementById("contactForm");

form.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank You! We will contact you soon.");

form.reset();

});

window.addEventListener("scroll",()=>{

const nav=document.querySelector("nav");

if(window.scrollY>50){

nav.style.boxShadow="0 5px 15px rgba(255,215,0,.3)";

}else{

nav.style.boxShadow="none";

}

});