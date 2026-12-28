// Create an array of five hobbies
const hobbies = ["reading", "writing", "eating", "sleeping", "traveling"];
console.log(hobbies[0]);
console.log(hobbies.length);

// Adding a new hobby
hobbies.push("drawing");
console.log("after a new hobby:", hobbies);

// Remove the last hobby
hobbies.pop();
console.log("after removing the last hobby:", hobbies);

// Change an existing hobby with index
hobbies[1]="dancing";
console.log("after changing a hobby:", hobbies);

// Print numbers 1 to 10
for (let i= 1; i <=10; i++) {
    console.log(i);
}

//Use a loop to print the times table of a number you choose (7)
const number= 7;
for (let i=1; i<=12; i++) {
    console.log(number + "x" + i +"=" +(number*i));
}

// Use a loop to print every hobby in your array.
for (const hobby of hobbies) {
    console.log("I love " +  hobby);
}

// Create a countdown using a while loop
let countdown = 5;
while (countdown > 0) {
    console.log (countdown);
    countdown--;
}
console.log("Go!");

// Loop through an array of numbers and add them together to find the total.
const numbers = [10, 20, 30, 40, 50];
let total=0;
for (const number of numbers) {
    total = total + number;
}
console.log("The total is: ", total);
