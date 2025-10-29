// tracks how many seconds elapsed since we started the clock
let secondsElapsed = 0
let interval = null
const time = document.getElementById("time")

// gives a padding to a zero if its smaller than a two digit number
function padStart(value) {
    return String(value).padStart(2, "0") // pads the string with an 0
}

function setTime() {
    const minutes = Math.floor(secondsElapsed / 60) // rounds down 
    const seconds = secondsElapsed % 60 // gives the remainder after the division by 60
    
    time.innerHTML = `${padStart(minutes)}:${padStart(seconds)}`
}

function timer() {
    secondsElapsed++;
    setTime()
}

function startClock() {
    // if the interval already started and the clock is stopped, resumes the clock
    if (interval) stopClock()

    //interval -> something that can run in any predefined period of time  
    interval = setInterval(timer, 1000)
    
}

function stopClock() {
    clearInterval(interval)
}

function resetClock() {
    stopClock()
    secondsElapsed = 0
    setTime()
}