let firstNameInput = document.querySelector("#first_name");
let lastNameInput = document.querySelector("#last_name");
let telInput = document.querySelector("#phone_number");
let pwInput = document.querySelector("#password");
let confirmPwInput = document.querySelector("#confirm_password");


firstNameInput.addEventListener("input", (event) => {
    let arr = firstNameInput.value;
    window.prompt(arr);
});

function firstNameVal() {
    let arr = firstNameInput.value;
    window.prompt(arr);
};

function lastNameVal() {
    let arr = lastNameInput.value;
    window.prompt(arr);
};

function telVal() {
    
};

function pwVal() {
    
};



