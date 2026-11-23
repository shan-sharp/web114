// Shan Sharp - November 22, 2026

// Select Elements and use document.querySelector() to connect js variables to html elements from step 1.
const quote = document.querySelector("#quote");
const title = document.querySelector("#title");
const buttons = document.querySelector("#buttons");

// This is the moods configuration object from step 2.
const moods = {
    happy: {
        name: "Happy",
        bg: "#FFD700",
        text: "#bd26b0",
        message: "Warm smiles and the suns kisses!"
    },
    calm: {
        name: "Calm",
        bg: "#A8DADC",
        text: "#1D3557",
        message: "Take a deep breath and relax.",
    },
    angry: {
        name: "Angry",
        bg: "#E63946",
        text: "#FFF8F0",
        message: "Take a step back and cool down."
    },
    sleepy: {
        name: "Sleepy",
        bg: "#2B2D42",
        text: "#EDF2F4",
        message: "Time to rest your eyes."
    }
}

// This functions changes the page information from step 3.
// It checks if the click element has class mood-btn, gets the selected mood from data-mood, finds mood settings and then updates the page.

function handleMoodButtonClick(moodClick) {
    if (moodClick.target.classList.contains("mood-btn")) {
        const mood = moodClick.target.getAttribute("data-mood");
        const moodSettings = moods[mood];

        document.body.style.backgroundColor = moodSettings.bg;
        document.body.style.color = moodSettings.text;
        quote.textContent = moodSettings.message;
        title.textContent = moodSettings.name;
        
        console.log("Mood selected: ", moodSettings.name);
        console.log("Mood settings: ", moodSettings);
        }
}

buttons.addEventListener("click", handleMoodButtonClick);