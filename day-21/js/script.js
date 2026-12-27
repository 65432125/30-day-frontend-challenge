console.log("Day 21: Operators and Conditions");
//Practice Arithmetic Operators
console.log(2+4);
console.log(14-6);
console.log(4*6);
console.log(10/4);
console.log(7%4);
console.log(2**4);

//+= Operator
let totalscore =5;
totalscore +=2;
console.log(totalscore);

//++ Operator
let count=2;
count ++;
console.log(count);

//The Comparison Operators
console.log(33>90);
console.log(69<30);

console.log(33>=90);
console.log(69>=30);

console.log(33<=90);
console.log(69<=30);

console.log(33===90);
console.log(69==="30");

console.log(53!==34);
console.log(99!==99);

//A Vote Checker
const age=Number(prompt("Enter your Age"));
if (age >=18) {
    console.log("You can Vote.");
} else{
    console.log("You are too young to Vote.");
}

//A Grade Program
const score=Number(prompt("Enter your Score"));

if (score >=70) {console.log("Grade A");}
else if (score >=60) {console.log("Grade B");}
else if (score >=50) {console.log("Grade C");}
else if (score >=45) {console.log("Grade D");}
else {console.log("Grade F");}

//Logical Operators
const username="Esther";
const password="11111";

if (username === "Esther" && password === "11111") {console.log("Login Successful!");}
else {console.log("Incorrect username or password. Try again");}

const day="Saturday";
if (day === "Saturday" || "Sunday") {console.log("It's Weekend.");}
else {console.log("It's a Weekday");}

let isLoggedIn =true;
console.log(!isLoggedIn);
