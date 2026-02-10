
const load =document.getElementById("loader")


function handlesubmit(){
   

    load.style.display="block";
   

    setTimeout(() => {
    var res= "ok";


    if (res=="ok"){
        document.getElementById("p").innerHTML="your work is successful";
    }
    else{
         document.getElementById("p").innerHTML="error";
    }
            load.style.display = "none"
 
        }, 6000)
 
}

