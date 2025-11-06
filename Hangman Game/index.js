
const categories = document.getElementById("categories")
const buttons = document.getElementsByTagName("button")


function displayCategories() {
    categories.innerHTML = null

    // creates container to display categories
    const categoriesContainer = document.createElement("div")
    categoriesContainer.style.margin = "5px"
    
    // - creating categories buttons -

    const countriesButton = document.createElement("button")
    countriesButton.textContent = "Countries"
    countriesButton.style.margin = "5px"
    //countriesButton.onclick = selectCategory(countries)


    const objectsButton = document.createElement("button")
    objectsButton.textContent = "Objects"
    objectsButton.style.margin = "5px"
    //objectsButton.onclick = selectCategory(objects)


    const foodsButton = document.createElement("button")
    foodsButton.textContent = "Foods"
    foodsButton.style.margin = "5px"
    //foodsButton.onclick = selectCategory(foods)


    const sportsButton = document.createElement("button")
    sportsButton.textContent = "Sports"
    sportsButton.style.margin = "5px"
    //sportsButton.onclick = selectCategory(sports)
    


    const clothingButton = document.createElement("button")
    clothingButton.textContent = "Clothing"
    clothingButton.style.margin = "5px"

    const professionsButton = document.createElement("button")
    professionsButton.textContent = "Professions"
    professionsButton.style.margin = "5px"

    const songsButton = document.createElement("button")
    songsButton.textContent = "Songs"
    songsButton.style.margin = "5px"

    const brandsButton = document.createElement("button")
    brandsButton.textContent = "Brands"
    brandsButton.style.margin = "5px"

    const animalsButton = document.createElement("button")
    animalsButton.textContent = "Animals"
    animalsButton.style.margin = "5px"

    const personalitiesButton = document.createElement("button")
    personalitiesButton.textContent = "Personalities"
    personalitiesButton.style.margin = "5px"

    // 
    categoriesContainer.appendChild(countriesButton)
    categoriesContainer.appendChild(objectsButton)
    categoriesContainer.appendChild(foodsButton)
    categoriesContainer.appendChild(sportsButton)
    categoriesContainer.appendChild(clothingButton)
    categoriesContainer.appendChild(professionsButton)
    categoriesContainer.appendChild(songsButton)
    categoriesContainer.appendChild(brandsButton)
    categoriesContainer.appendChild(animalsButton)
    categoriesContainer.appendChild(personalitiesButton)


    //
    categories.appendChild(categoriesContainer)


}
/*
// À FAZER
function fetchCategory() {
    fetch("./categories.json")
    .then(response => {
        if(!response.ok) throw new Error('Error in loading JSON');
        return response.json(); // converts to js object
    })
    .then(data => {
        console.log(data)
    })
    .catch(error => console.error(error))
}
    */

// À FAZER 
/*
function selectCategory(category) {
    data = fetchCategory()
    //
    return data.items.category
}
    */

// makes player select category
function startGame() {
    displayCategories()

}

function stopGame() {}


// --- game logic ---
// Answers if the guess the
function letterGuess(word, guess) {
    let lettersGuessed = []

    // returns true if the letter guessed is inside the word
    letterInWord = word.includes(guess)

    // verifies if the guess is correct and if the letter wasn't already guessed
    if (letterInWord && !lettersGuessed.includes("guess")) {
        lettersGuessed.push(guess)
        return "Good job"
    } else if(lettersGuessed.includes("guess")) {
        return "You've already guessed this letter. Try another one."
    } else { 
        return "Nope. Try again!"
    }
}
