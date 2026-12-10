// Shan Sharp, 12/6/2026, Web 114

// I started the score at 0 and keep the top score
//separate so it doesn't disappear when the game restarts
let currentScore = 0; 
let topScore = 0; 
let currentRound = 1; 
let roundAnswered = false;  
let roundHistory = [];  

//I used an array for the questions so I can add more
//rounds without having to create a separate functions for each one

const gameQuestions = [
    {
        prompt: "What does 10 % 3 evaluate to in JavaScript?",
        choices: ["0", "1", "2", "3"],
        correctAnswer: "1",
        points: 100
    },
    {
        prompt: "Which operator checks both value and type in JavaScript?",
        choices: ["==", "=", "===", "!="],
        correctAnswer: "===",
        points: 100
    },
    {
        prompt: "Which keyword declares a variable that can be reassigned?",
        choices: ["const", "let", "static", "fixed"],
        correctAnswer: "let",
        points: 100
    },
    {
        prompt:"What does true && false evaluate to?",
        choices: ["true", "false", "null", "undefined"],
        correctAnswer: "false",
        points: 100
    }
];

// Iused querySelector to connect the JavaScript to
//the IDs I created in my html

const currentScoreValue = document.querySelector("#currentScoreValue");
const topScoreValue = document.querySelector("#topScoreValue");
const currentRoundValue = document.querySelector("#currentRoundValue");
const playerPrompt = document.querySelector("#playerPrompt");
const roundLabel = document.querySelector("#roundLabel");
const gamePrompt = document.querySelector("#gamePrompt");

// I put the four buttons into an array because
//I wanted to update all of them using a loop
const choiceButtons = [
    document.querySelector("#choiceOne"),
    document.querySelector("#choiceTwo"),
    document.querySelector("#choiceThree"),
    document.querySelector("#choiceFour")
];

// These are the buttons and summary elements for moving forward, restarting the game, or ending the game
const nextRoundButton = document.querySelector("#nextRound");
const restartGameButton = document.querySelector("#restartGame");
const endGameButton = document.querySelector("#endGame");
const scoreSummary = document.querySelector("#scoreSummary");
const scoreList = document.querySelector("#scoreList");
const finalScores = document.querySelector("#finalScores");

// Hide the score summary box when the page starts
scoreSummary.style.display = "none";

function renderRound() {
    const questionIndex = currentRound - 1;
    const activeQuestion = gameQuestions[questionIndex];

    // I reset this to false at the beginning of each round so 
    //the player can only answer once per question
    roundAnswered = false; 

    // This will update the round number, heading and question text 
    currentRoundValue.textContent = currentRound;
    roundLabel.textContent = "Round" + currentRound + "!";
    gamePrompt.textContent = activeQuestion.prompt;

    //This resets the feedback message
    playerPrompt.style.backgroundColor = "";
    playerPrompt.textContent = "Pick an answer to start!";

    //this loops through buttons and puts each rounds choices on them
    for (let i = 0; i < choiceButtons.length; i++) {
        choiceButtons[i].textContent = activeQuestion.choices[i];
        choiceButtons[i].style.backgroundColor = "";
    }
}

// this function runs when the player clicks on one of the four answer buttons
function handleChoiceClick(event) {
    
    if (roundAnswered) {
        return;
    }
    // I used currentRound -1 because the index of the array starts at 0,
    //but I want the game round to start at 1 like a regular video game
    const questionIndex = currentRound - 1;
    const activeQuestion = gameQuestions[questionIndex];
    //I used currentTarget to find out which answer button the
    //player actually clicked
    const selectedChoice = event.currentTarget.textContent; 

    roundAnswered = true;

    
    if (selectedChoice === activeQuestion.correctAnswer) {
        currentScore += activeQuestion.points; 
        roundHistory.push("Round " + currentRound + activeQuestion.points + "pts (hit!) ");
        playerPrompt.textContent = "Direct hit! +" + activeQuestion.points + "points.";
        playerPrompt.style.backgroundColor = "green";
        event.currentTarget.style.backgroundColor = "green";

        //I only want the top score to update when it is higher than 
        //the previous high score
        if (currentScore > topScore) {
            topScore = currentScore;
            topScoreValue.textContent = topScore;
        }
    } else {
        roundHistory.push("Round " + currentRound + ": 0 pts (Missed!)");
        playerPrompt.textContent = "Missed target! Correct answer: " + activeQuestion.correctAnswer;
        playerPrompt.style.backgroundColor = "red";
        event.currentTarget.style.backgroundColor = "red";
    }

    // After this I want the score visilbe on the screen to be updated 
    currentScoreValue.textContent = currentScore;
}

// This will move to next question or end game if on final question

function handleNextRound() {
    if (currentRound < gameQuestions.length) {
        currentRound += 1;
        renderRound();
    } else {
        handleEndGame();
    }
}

// This will build the end of game summary like old school arcade games have that pop up at the end

function handleEndGame() {
    for (let i = 0; i < roundHistory.length; i++)
        // I used createElement to add each rounds results to final score
    //summary
     {
        const item = document.createElement("li");
        item.textContent = roundHistory[i];
        scoreList.appendChild(item);
    }

    //shows the summary total and becomes visible
    finalScores.textContent = "Final Score: " + currentScore + " | Top Score: " + topScore;
    scoreSummary.style.display = "block";
    playerPrompt.textContent = "Game over! High scores:";
}

// I want the game to reset and score reset while keeping topScore stored
function handleRestartGame() {
    currentScore = 0;
    currentRound = 1;
    roundAnswered = false;
    roundHistory = [];

    currentScoreValue.textContent = currentScore;

    //I want the summary pop-up hidden when not being displayed at end of a game

    scoreSummary.style.display = "none";

    finalScores.textContent = "";

    renderRound();
}

//click listeners for each of the buttons
for (let i = 0; i < choiceButtons.length; i++) {
    choiceButtons[i].addEventListener("click", handleChoiceClick);
}

nextRoundButton.addEventListener("click", handleNextRound);
endGameButton.addEventListener("click", handleEndGame);
restartGameButton.addEventListener("click", handleRestartGame);

renderRound();

//I started by planning how I wanted the trivia game to work. Like the questions
//scoring, rounds, and ending summary to look like the high score list
//at the end of an arcade game. 
//I used variables to keep track of the score and each round, an array
//of question objects to organize the questions and functions to handle
//the answers, move between each round, restart the game, 
//and display the final score. I used querySelector, textContent, addEventListener
// and loops to connect the js to my html and update the game
//as the player goes through each round. 