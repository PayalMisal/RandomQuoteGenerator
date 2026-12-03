const quotes = [
    {
        text: "Believe in yourself and all that you are.",
        author: "Christian D. Larson"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {
        text: "Success is the sum of small efforts repeated daily.",
        author: "Robert Collier"
    },
    {
        text: "Never give up on your dreams.",
        author: "Unknown"
    },
    {
        text: "The future depends on what you do today.",
        author: "Mahatma Gandhi"
    },
    {
        text: "Keep learning, keep growing.",
        author: "Unknown"
    }
];

const quote = document.getElementById("quote");
const author = document.getElementById("author");
const button = document.getElementById("newQuote");

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);

    quote.textContent = quotes[randomIndex].text;
    author.textContent = "- " + quotes[randomIndex].author;
}

button.addEventListener("click", generateQuote);

generateQuote();