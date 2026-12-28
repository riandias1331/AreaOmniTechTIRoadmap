/**
 * Basic DOM manipulation examples
 */

// Change the text of an element with id="demo"
document.getElementById("demo").textContent = "Hello from JavaScript!";

// Change the background color of the body
document.body.style.backgroundColor = "#f0f8ff";

// Add a new paragraph to a div with id="container"
const para = document.createElement("p");
para.textContent = "This paragraph was added dynamically.";
document.getElementById("container").appendChild(para);

// Add a click event to a button with id="myButton"
document.getElementById("myButton").addEventListener("click", function() {
    alert("Button clicked!");
});