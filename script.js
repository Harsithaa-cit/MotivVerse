const quotes = [

    "Believe in yourself and all that you are.",

    "Success comes from consistency.",

    "Dream big and dare to fail.",

    "Your future is created by what you do today.",

    "Stay positive. Work hard. Make it happen.",

    "Push yourself because no one else will do it for you.",

    "Every day is a second chance."

];

const button = document.getElementById("generate-btn");

const quoteDisplay = document.getElementById("quote-display");

button.addEventListener("click", function(){

    const randomIndex =
    Math.floor(Math.random() * quotes.length);

    quoteDisplay.innerText = quotes[randomIndex];

});
const themeToggle =
document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function(){

    document.body.classList.toggle("light-mode");

});
