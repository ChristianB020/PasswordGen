
console.log("hello")
function createRandomPassword() {
    
    const letters = "abcdefghijklmopqrstuvwxyz";
    const upperCaseLetters = "ABCDEFGHIJKLMOPQRSTUVWYZ";
    const numbers = "123456789";
    const symbols = "!@#$%^&*()-+=";

    let tempPassword = "";  // Initialize tempPassword
    let password = "";

    const upperChecked = document.getElementById("upperCaseCheck");
    const numbersChecked = document.getElementById("numberCheck");
    const symbolsChecked = document.getElementById("symbolsCheck");
    const passwordLength = parseInt(document.getElementById("lengthInput").value, 10);
    const result = document.getElementById("pass"); 

    tempPassword += letters;

    if (upperChecked.checked) {
        tempPassword += upperCaseLetters;
    }

    if (numbersChecked.checked) {
        tempPassword += numbers;
    }

    if (symbolsChecked.checked) {
        tempPassword += symbols;
    }

    for (let i = 0; i < passwordLength; i++) {
        let x = Math.floor(Math.random() * tempPassword.length);
        password += tempPassword.charAt(x);
    }

  
    result.textContent = password


}
