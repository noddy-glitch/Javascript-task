function calculate(){
    const birthdate = document.getElementById("birthdate").value;
    const result = document.getElementById("result");
  
      

    if (!birthdate)  {
        result.textContent = " please select your birthdate";
        return;
    }
  

    const today = new Date();
  
    const birthDate = new Date(birthdate);
    console.log(birthDate);
    

    let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  // If birth month/day hasn’t come yet in current year → subtract 1
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  result.textContent = `🎉 You are ${age} years old.`;
}