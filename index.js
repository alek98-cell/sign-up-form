let firstNameInput = document.querySelector("#first_name");
let lastNameInput = document.querySelector("#last_name");
let telInput = document.querySelector("#phone_number");
let pwInput = document.querySelector("#password");
let confirmPwInput = document.querySelector("#confirm_password");

let alphabet = "qwertzuiopüasdfghjklöäyxcvbnmßQWERTZUIOPÜASDFGHJKLÖÄYXCVBNM";
let alphabetArr = alphabet.split("");
let numbers = "1234567890"
let numbersArr = numbers.split("");

confirmPwInput.addEventListener("input", (event) => {

    if (confirmPwInput.value != confirmPwInput.value) {
        confirmPwInput.setCustomValidity("Passwords are not matching!");
    }
});
