const openbtn = document.querySelector(".open-btn");
const popup = document.getElementById("popup");
const closebtn = document.getElementById("close");

openbtn.addEventListener("click",()=>{
    popup.style.display ="flex";
})

closebtn.addEventListener("click",()=>{
    popup.style.display ="none";
})
window.addEventListener("click",(e)=> {
if (e.target=== popup)
    popup.style.display= "none";
});