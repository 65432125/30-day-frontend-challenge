const heading = document.querySelector("h1");
const paragraph = document.querySelector("p");
const button = document.querySelector("button");
const list = document.querySelector("ul");
const img = document.querySelector("img");

console.log(heading);
console.log(paragraph);
console.log(button);
console.log(list);
console.log(img);

//Changing Heading Text
heading.textContent = "Hello World!";

//changing style
heading.style.color ="teal";

//Adding a class
heading.classList.remove("highlight");

//changing image attribute
img.src ="https://res.cloudinary.com/su68pold/image/upload/v1798222565/50_Popular_Stitch_Braids_That_Still_Look_Luxe_on_Black_Women.jpg"

//creating a new element
const item = document.createElement("li");
item.textContent ="creating a new element";
list.append(item);

//Mood Changer
heading.textContent ="Happy!";
document.body.style.backgroundColor = "lightblue";
