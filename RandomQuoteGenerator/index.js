const quotes = [
    "The only way to do great work is to love what you do.",
    "Life is what happens when you're busy making other plans." ,
    "The future belongs to those who believe in the beauty of their dreams." ,
    "It does not matter how slowly you go as long as you do not stop.",
    "In the end, it's not the years in your life that count. It's the life in your years.",
    "The purpose of our lives is to be happy.",
    "Get busy living or get busy dying.",
    "You only live once, but if you do it right, once is enough.",
    "Many of life's failures are people who did not realize how close they were to success when they gave up.",
    "If you want to live a happy life, tie it to a goal, not to people or things." 
]

// Set is a unique collection of elements
// here we create a new instance of the class Set
const usedIndexes = new Set()

const quoteElement = document.getElementById("quote")

function generateQuote() {
    // sets the usedIndexes to the beginning stage
    if (usedIndexes.size >= quotes.length) {
        usedIndexes.clear()
    }

    while (true) {
        // math.random generates a number between 0 and 1, then we mutiply t
        // by the length of our set of quotes, so we generate a number that is in this limit
        const randomIndex = Math.floor(Math.random() * quotes.length)

        // if we used a certain quote before, we pass it
        if (usedIndexes.has(randomIndex)) continue

        const randomQuote = quotes[randomIndex]

        quoteElement.innerHTML = randomQuote

        // adds the random index we just used to the set of used indexes
        // so we know the ones we already used
        usedIndexes.add(randomIndex)

        break
    }
}
