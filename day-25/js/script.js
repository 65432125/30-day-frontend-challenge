console.log("My JavaScript file is connected!");

//Select Counter elements
const display = document.querySelector("#display");
const addButton = document.querySelector("#addButton");
const subtractButton = document.querySelector("#subtractButton");
const resetButton = document.querySelector("#resetButton");

//Select preview elements
const namePreview = document.querySelector("#namePreview");
const greeting = document.querySelector("#greeting");

//select form elements
const form = document.querySelector("#signupForm");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const message = document.querySelector("#message");

//Counter variable
let count=0;

//add function
function addOne(){
    count++;
    display.textContent =count;
}

//Subtract
function subtractOne(){
    count--;
    display.textContent =count;
}

//Reset
function reset(){
    count=0;
    display.textContent =count;
}

//Add event listeners
addButton.addEventListener("click", addOne);
subtractButton.addEventListener("click",subtractOne);
resetButton.addEventListener("click",reset);

//Live Name Preview
namePreview.addEventListener("input", function() {
    greeting.textContent = `Hello, ${namePreview.value}!`;
});

//Form Submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    if (name === "" || !email.includes("@")) {
        message.textContent = "Please enter your name and a valid email.";
        message.className = "error";
    } else {
        message.textContent = `Thanks, ${name}! You are signed up.`;
        message.className = "success";

        form.reset();
    }

});
