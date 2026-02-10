document.querySelectorAll(".link-btn").forEach(btn =>{
    btn.addEventListener("click",()=>{
        console.log('user clicked on:$(btn.textContent) ');
        
    })
})