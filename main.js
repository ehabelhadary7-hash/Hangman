// letters
const letters = "abcdefghijklmnopqrstuvwxyz";

// Get Array From Letters
let lettersArray = Array.from(letters);
// console.log(lettersArray);

// Select Letters Container
let lettersContainer = document.querySelector(".letters");

//  Generate Letters
lettersArray.forEach(letter => {

    // Create Span
    let span = document.createElement("span");

    // Create Letter Text Node
    let theLetter = document.createTextNode(letter);

    // Append The Letter To Span
    span.appendChild(theLetter);

    // Add Class On Span
    span.className = `letter-box`;

    // Append Span To The Letters Container
    lettersContainer.appendChild(span);

})

// Object Of Words + Categories
const words = {
    Social: ["Facebook", "Twitter", "YouTube", "Media", "TV", "Phone", "Telegram", "Instagram"],
    movies: ["Harb Aytalia", "Eamarat Yaequbayan", "Dukaan Shihatih", "Bayt Alwirbi", "Almadaah", "Alsayaad", "tito", "Alqaysar"],
    people: ["Mohamed Salah", "Ahmed Zewail", "Adel Imam", "Tamer Hosny", "Magdy Yaqoub", "Youssef AlSharif"],
    countries: ["Egypt", "Syria", "Palastine", "Yemen", "Bahrain", "Qatar"]
}

// Get Random Property

let allKeys = Object.keys(words);
// console.log(allKeys);

let randomPropNumber = Math.floor(Math.random() * allKeys.length);
// console.log(randomPropNumber);
let randomPropName = allKeys[randomPropNumber];
// console.log(randomPropName);
let randomPropValue = words[randomPropName];
// console.log(randomPropValue);
let randomValueNumber = Math.floor(Math.random() * randomPropValue.length);
// console.log(randomValueNumber);
let randomValueValue = randomPropValue[randomValueNumber];

// Set Gategory Info
document.querySelector(".game-info .category span").innerHTML = randomPropName;

// Select Letters Guess Element
let lettersGuessContainer = document.querySelector(".letters-guess");

// Convert Chosen Word To Array
let lettersAndSpace = Array.from(randomValueValue);

// Create Span Depend On Word
lettersAndSpace.forEach(letter => {
    // Create Empty Span
    let emptySpan = document.createElement("span");

    // If Letter Is Space
    if (letter === " ") {
        // Add Class To The Span 
        emptySpan.className = 'with-space';
    }
    // Append Span To The Letters Guess Container
    lettersGuessContainer.appendChild(emptySpan);
})

// Reveal Letters Function
function revealRandomLetters(word, count) {
    let revealedPositions = [];

    while (revealedPositions.length < count) {
        let randomPositions = Math.floor(Math.random() * word.length);

        if (!revealedPositions.includes(randomPositions) && word[randomPositions] !== "") {
            revealedPositions.push(randomPositions);
        }
    }
    return revealedPositions;
}

let numberToReveal = Math.floor(Math.random() * 2) + 2;
let revealed = revealRandomLetters(randomValueValue.toLowerCase(), numberToReveal);

revealed.forEach(pos => {
    let letter = randomValueValue[pos];
    let spanToFill = lettersGuessContainer.children[pos];
    spanToFill.innerHTML = letter.toUpperCase();
    spanToFill.classList.add("revealed");
});

// Select Guess Spans
let guessSpans = document.querySelectorAll(".letters-guess span");

// Set Wrong Attempts
let WrongAttempts = 0;

// Select The Draw Element
let theDraw = document.querySelector(".hangman-draw");


// Handele Clicking On Letters
document.addEventListener("click", (e) => {
    // Set The Chose Status
    let theStatus = false;

    if (e.target.className === 'letter-box') {

        e.target.classList.add("clicked");

        // Get Clicked Letter
        let theClickedLetter = e.target.innerHTML.toLowerCase();
        // console.log(theClickedLetter);
        let theChosenWord = Array.from(randomValueValue.toLowerCase());

        theChosenWord.forEach((wordLetter, wordIndex) => {
            // If The clicked Letter Equal To One Of The Chosen Word Letter
            if (theClickedLetter == wordLetter) {
            // Loop On All Guess Spans
            guessSpans.forEach((span, spanIndex) => {
                // Set Status To Correct
                theStatus = true;
                if (wordIndex === spanIndex) {
                    span.innerHTML = theClickedLetter;
                }
            });
            }
        });
        // If Letter Is Worng
        if (theStatus !== true) {
            // Increase The Worng Attempts
            WrongAttempts++;
            // Add Class Worng On The Element
            theDraw.classList.add(`wrong-${WrongAttempts}`);

            // Play Fail Sound
            document.getElementById("fail").play();

            if (WrongAttempts === 8) {

                endGame();

                // lettersContainer.classList.add("finished");

            }
        }else {
            
            // Play Success Sound
            document.getElementById("success").play();
            
            // Check If Player Completed The Word
            let success = true;
            guessSpans.forEach(span =>{
                if (span.innerHTML === "" && !span.classList.contains("with-space")) {
                    success = false;
                }
            });
            if (success) {
                winGame();
                lettersContainer.classList.add("finished");
            }
        }

    }

});

// End Game Function
function endGame() {

    // Create Popup Div
    let div = document.createElement("div");
    // Add Class On Div
    div.className = 'popup';

    // Create Text
    let divText = document.createTextNode(`Game Over, The Word Is ${randomValueValue}`);

    // Append Text To Div
    div.appendChild(divText);

    // Create Replay Button
    let btn = document.createElement("button");
    btn.textContent = "Play Again";
    btn.className = "replay-btn";
    btn.onclick = () => location.reload();
    div.appendChild(btn);

    // Append To The Body
    document.body.appendChild(div);

}

function winGame() {

    // Create Popup Div
    let div = document.createElement("div");

    // Create Text
    let divText = document.createTextNode(`Congrats, You Won The Word Is ${randomValueValue}`);

    // Append Text To Div
    div.appendChild(divText);

    // Add Class On Div
    div.className = 'popup win';

    // Create Replay Button
    let btn = document.createElement("button");
    btn.textContent = "Play Again";
    btn.className = "replay-btn";
    btn.onclick = () => location.reload();
    div.appendChild(btn);

    // Append To The Body
    document.body.appendChild(div);
}
