let homeScore = 10;
let guestScore = 6;

// Store the DOM elements
const homeDisplay = document.getElementById("homeValue");
const guestDisplay = document.getElementById("guestValue");

// Set the initial scores on the screen
homeDisplay.textContent = homeScore;
guestDisplay.textContent = guestScore;

// Single function to handle all Home score additions
const addHome = (points) => {
    homeScore += points;
    homeDisplay.textContent = homeScore;
};

// Single function to handle all Guest score additions
const addGuest = (points) => {
    guestScore += points;
    guestDisplay.textContent = guestScore;
};
const reset = () =>{
    homeScore = 0
    guestScore = 0
    homeDisplay.textContent = homeScore;
    guestDisplay.textContent = guestScore;
}
