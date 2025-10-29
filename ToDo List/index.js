// we need to store the items persistently
// we nee to store and load them
// ideia: array of items -> we will be able to remove items
// and display them 

let items = []

const itemsDiv = document.getElementById("items")
const input = document.getElementById("itemInput")
const storageKey = "items"

// displays items on the screen on the screen after they're added
function renderItems() {
    itemsDiv.innerHTML = null

    // allows to access the index and the item at the same time
    for (const [idx, item] of Object.entries(items)){
        // creates div for the text and button
        const container = document.createElement("div")
        container.style.marginBottom = "10px"

        // creates text element
        const text = document.createElement("p")
        text.style.display = "inline"
        text.style.marginRight = "10px"
        text.textContent = item

        // creates button
        const button = document.createElement("button")
        button.textContent = "Delete"
        // wraps the call to the function
        button.onclick = () => removeItem(idx)

        // appends text and button inside the container
        container.appendChild(text)
        container.appendChild(button)
    
        // appends the container inside the div
        itemsDiv.appendChild(container)
    }
}

// load items by accessing them inside the localStorage and parses it back to it's
// original type (array)
function loadItems() {
    const oldItems = localStorage.getItem(storageKey)

    // converts items back to an array
    if (oldItems) items = JSON.parse(oldItems)
    renderItems()
}

// makes that the items persist on the screen even after refreshing it
function saveItems() {
    const stringItems = JSON.stringify(items)
    // overrides keys on the localstorage with the value of the new value
    localStorage.setItem(storageKey, stringItems)
}



// adds item from the input into the items array, displays it
function addItem() {
    const value = input.value
    if (!value) {
        alert("You can't add an empty item")
        return
    }
    items.push(value)
    renderItems()
    input.value = ""
    saveItems()
}

// removes items from the items array
function removeItem(idx) {
    // splice remove an item in an specific index -> 1 element
    items.splice(idx, 1)
    renderItems()
    saveItems()
}

// adds an event listener that listen to the DOM content loaded into the screen
document.addEventListener("DOMContentLoaded", loadItems)