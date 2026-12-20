let firstNameInput = document.querySelector("#first_name");
let lastNameInput = document.querySelector("#last_name");
let telInput = document.querySelector("#phone_number");
let pwInput = document.querySelector("#password");
let confirmPwInput = document.querySelector("#confirm_password");

let alphabet = "qwertzuiopüasdfghjklöäyxcvbnmßQWERTZUIOPÜASDFGHJKLÖÄYXCVBNM";
let alphabetArr = alphabet.split("");
let numbers = "1234567890"
let numbersArr = numbers.split("");

pwInput.addEventListener("keydown", (event) => {
    if (pwInput.checkValidity() == false) {
        pwInput.reportValidity("Wrong character");
    }
});

confirmPwInput.addEventListener("keydown", (event) => {
    if (confirmPwInput.checkValidity() == false) {
        confirmPwInput.reportValidity("password must contain an uppercase letters, numbers and symbols");
    }
});


function telVal() {
    
};




