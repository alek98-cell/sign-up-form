let firstNameInput = document.querySelector("#first_name");
let lastNameInput = document.querySelector("#last_name");
let telInput = document.querySelector("#phone_number");
let pwInput = document.querySelector("#password");
let confirmPwInput = document.querySelector("#confirm_password");



function firstNameVal() {
    let arr = firstNameInput.value;
    window.prompt(arr);
};

function firstNameVal() {
    window.prompt();
};

function telVal() {
    
};

function pwVal() {
    if (pwInput is empty || confirmPwInput is empty) {
    } else {
        pwInput != confirmPwInput ? class wrong : class right;
    }
};



firstNameInput.addEventListener("keydown", ()=> firstNameVal());

lastNameInput.addEventListener("keydown", ()=> lastNameVal());

telInput.addEventListener("keydown", ()=> telVal());

pwInput.addEventListener("keydown", ()=> pwVal());

confirmPwInput.addEventListener("keydown", ()=> pwVal());