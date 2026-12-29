//Greet
function greet(name="friend"){
    return `hello, ${name}!`;
}
console.log(greet("Esther"));
console.log(greet("Chinenye"));
console.log(greet());

//Add A and B
const add = (a, b) => a + b;
let sum = add(24, 15);
console.log(sum);

//Discount Calculator
function calculateDiscount(price, percent){
    return price-(price*percent)/100;
}

let discountedPrice = calculateDiscount(2000, 20);
console.log(discountedPrice);

//Boolean statement for Adult checker
function isAdult(age) {
    return age >=18;
}
let age = 26;
if (isAdult(age)) {
    console.log("True.");
} else{
    console.log("False.");
}

//Testing variable created inside a function
function myFunction() {
    let message = "Hello Esther!";
    console.log(message);
}

myFunction();
console.log(message);
