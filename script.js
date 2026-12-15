
// 1. Display a welcome message
console.log("Welcome to JavaScript!");

// 2. Variables
let name = "Madhusudhan";
let age = 20;

// 3. Display variables
console.log("Name: " + name);
console.log("Age: " + age);

// 4. Function
function greetUser() {
    return "Hello, " + name + "! Welcome.";
}

console.log(greetUser());

// 5. If-else condition
if (age >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}

// 6. For loop
for (let i = 1; i <= 5; i++) {
    console.log("Number: " + i);
}

// 7. Array
let subjects = ["Python", "Java", "C", "JavaScript"];

console.log("My subjects:");

subjects.forEach(function(subject) {
    console.log(subject);
});

// 8. DOM manipulation
document.getElementById("demo").innerHTML =
    "JavaScript is working successfully!";
