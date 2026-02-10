const inputvalue = document.getElementById("input");
const outputvalue = document.getElementById("output");
const inputUnits = document.getElementById("Inputunits")
const outputunit = document.getElementById("Outputunits")




function handleChange () {
     let input = parseFloat(inputvalue.value);
    if (isNaN(input)) {
        outputvalue.value = "Invalid input";
        return;

    }
}

function calculatelength(){
    if (inputUnits.value == "inch" && inputUnits.value !== outputunit.value) {
        let result;
        switch(outputunit.value) {
            case 'feet': 
            result = inputvalue.value/12
            console.log(result);
             outputvalue.value = result;
             break;


             case 'meter':
                result = inputvalue.value*0.0254;
                console.log(result);
                outputvalue.value = result;
                break;

               case 'centimeter':
                result = inputvalue.value*2.54;
                console.log(result); 
                outputvalue.value = result;
              break;
                 
              default:
                result = input;
             
        }}

        else if(inputUnits.value == "centimeter"){
            let result;
            switch(outputunit.value){
            case 'feet': 
            result = inputvalue.value/30.48;
            console.log(result);
             outputvalue.value = result;
            break;

             case 'meter':
                result = inputvalue.value/100;
                console.log(result);
                outputvalue.value = result;
               break;

                case 'inch':
                    result = inputvalue.value/2.54;
                 console.log(result);
                outputvalue.value = result;
                              break;
                          }
               
        }

          else if(inputUnits.value == "feet"){
            let result;
            switch(outputunit.value){
            case 'centimeter': 
            result = inputvalue.value*30.48;
            console.log(result);
             outputvalue.value = result;
            break;

             case 'meter':
                result = inputvalue.value*0.3048;
                console.log(result);
                outputvalue.value = result;
               break;

                case 'inch':
                    result = inputvalue.value*12;
                 console.log(result);
                outputvalue.value = result;
                              break;
                          }       
        }

         else if(inputUnits.value == "meter"){
            let result;
            switch(outputunit.value){
            case 'centimeter': 
            result = inputvalue.value*100;
            console.log(result);
             outputvalue.value = result;
            break;

             case 'feet':
                result = inputvalue.value* 3.28084;
                console.log(result);
                outputvalue.value = result;
               break;

                case 'inch':
                    result = inputvalue.value* 39.3701;
                 console.log(result);
                outputvalue.value = result;
                              break;
                          }       
        }
        else {
        outputvalue.value = "Select input unit";
        return;
    }

    outputvalue.value = result;

        

        

        return
    
    
    }


const btn = document.querySelector("#resutl")
btn.addEventListener("click", () => {
    calculatelength()
})
