/* =========================
   INTRO
========================= */

const sky = document.querySelector(".sky");
const introText = document.querySelector(".intro p");
const openBtn = document.getElementById("openBtn");
const sikeMessage = document.getElementById("sikeMessage");

const revealPage = document.getElementById("revealPage");
const revealHeading = document.getElementById("revealHeading");
const stickerRain = document.getElementById("stickerRain");
const letterBtn = document.getElementById("letterBtn");
const letterPaper = document.getElementById("letterPaper");

const quizStartBtn = document.getElementById("quizStartBtn");
const quizPage = document.getElementById("quizPage");
const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const quizStickerArea = document.getElementById("quizStickerArea");

let attempts = 0;

// Initial visibility
sikeMessage.style.display = "none";
revealPage.style.display = "none";
letterBtn.style.display = "none";
letterPaper.style.display = "none";
quizPage.style.display = "none";


/* =========================
   OPEN ME BUTTON
========================= */

openBtn.addEventListener("click", () => {
    attempts++;

    if (attempts <= 3) {
        const maxX = window.innerWidth - openBtn.offsetWidth - 20;
        const maxY = window.innerHeight - openBtn.offsetHeight - 20;

        openBtn.style.position = "fixed";
        openBtn.style.left = Math.max(10, Math.random() * maxX) + "px";
        openBtn.style.top = Math.max(10, Math.random() * maxY) + "px";
    } else {
        openBtn.style.display = "none";
        introText.style.display = "none";
        sikeMessage.style.display = "block";

        setTimeout(() => {
            sky.style.display = "none";
            revealPage.style.display = "flex";

            startStickerRain();

            setTimeout(() => {
                letterBtn.style.display = "block";
            }, 12000);

        }, 2500);
    }
});


/* =========================
   FALLING STICKERS
========================= */

function startStickerRain() {
    let number = 1;

    const rainInterval = setInterval(() => {
        if (number > 10) {
            clearInterval(rainInterval);
            return;
        }

        const sticker = document.createElement("img");

        sticker.src = `stickers/s${number}.png`;
        sticker.className = "falling-sticker";
        sticker.alt = "Falling sticker";

        stickerRain.appendChild(sticker);

        number++;
    }, 1000);
}


/* =========================
   LETTER
========================= */

letterBtn.addEventListener("click", () => {
    letterBtn.style.display = "none";
    revealHeading.style.display = "none";
    stickerRain.style.display = "none";

    letterPaper.style.display = "block";
});


/* =========================
   QUIZ QUESTIONS
========================= */

const questions = [
    {
        question: "What makes Doha happy?",
        answers: ["Food 🍟", "Shopping 🛍️", "Compliments 💗", "Money 💸"],
        correct: 0
    },
    {
        question: "What cartoon would Doha choose to watch?",
        answers: ["SpongeBob", "Tom & Jerry", "Doraemon", "Gumball"],
        correct: 2
    },
    {
        question: "When does Doha usually start studying for an exam?",
        answers: [
            "A week before",
            "Three days before",
            "The night before",
            "She doesn't. She just hopes for the best 💀"
        ],
        special: true
    },
    {
        question: "What's the one thing Doha hates the most?",
        answers: [
            "Playing with her feelings",
            "Being lied to",
            "Chewing gum loudly",
            "Being ignored"
        ],
        correct: 0
    },
    {
        question: "What's Doha's worst habit?",
        answers: [
            "Overthinking everything",
            "Scrolling for hours",
            "Procrastinating",
            "Staying up late"
        ],
        correct: 0
    },
    {
        question: "How does Doha usually text?",
        answers: [
            "Long paragraphs",
            "Short replies",
            "Voice messages",
            "Random messages"
        ],
        correct: 3
    },
    {
        question: "Where does Doha usually sit in class?",
        answers: [
            "Front row",
            "Middle",
            "At the very back",
            "Near the window"
        ],
        correct: 2
    },
    {
        question: "What's Doha's favourite hairstyle?",
        answers: [
            "Sleek straight hair",
            "Loose waves",
            "High ponytail",
            "Messy bun"
        ],
        correct: 1
    },
    {
        question: "What's the perfect nail length Doha prefers?",
        answers: [
            "Short",
            "Medium",
            "Long",
            "Extra-long"
        ],
        correct: 1
    },
    {
        question: "What's Doha's favourite colour?",
        answers: [
            "Dark blue",
            "Baby pink",
            "Lavender",
            "Sage green"
        ],
        correct: 0
    }
];


/* =========================
   FUNNY REPLIES
========================= */

const correctMessages = [
    "Akyeeeeeehh raak fiihaa😝",
    "naaariiiiii ki ydiiir😭",
    "ouhiibouuk🎀",
    "niii ndouuuub😭",
    "piiiiiiiiiii habaa 9liila💗"
];

const wrongMessages = [
    "ayyeeeeh💀",
    "7aaaasbiyaa laaah😔",
    "naaaaariiiii 3Laaa chouhaa",
    "awwiiiiiliiiii😳",
    "wthhhhh"
];

const specialMessage =
    "Plot twist: Doha doesn't study. She just shows up and hopes for the best. 💀";


/* =========================
   QUIZ VARIABLES
========================= */

let currentQuestion = 0;
let quizScore = 0;
let waitingInterval;


/* =========================
   STICKERS
========================= */

function randomSticker(type) {
    quizStickerArea.innerHTML = "";

    const number = Math.floor(Math.random() * 3) + 1;

    const sticker = document.createElement("img");
    sticker.src = `stickers2/${type}${number}.png`;
    sticker.className = "quiz-sticker";
    sticker.alt = "Quiz sticker";

    quizStickerArea.appendChild(sticker);

    return sticker;
}

function startWaitingSticker() {
    clearInterval(waitingInterval);

    randomSticker("waiting").classList.add("walking-sticker");
}

function showAnswerSticker(isCorrect) {
    clearInterval(waitingInterval);

    const type = isCorrect ? "correct" : "wrong";

    randomSticker(type).classList.add("answer-sticker");
}


/* =========================
   SHOW QUESTION
========================= */

function showQuestion() {
    const q = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} / 10`;

    questionText.textContent = q.question;

    answerOptions.innerHTML = "";

    startWaitingSticker();

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answerOptions.appendChild(button);
    });
}


/* =========================
   CHECK ANSWER
========================= */

function checkAnswer(selectedIndex) {
    const q = questions[currentQuestion];

    const buttons = answerOptions.querySelectorAll(".answer-btn");

    buttons.forEach(button => {
        button.disabled = true;
    });

    let message;
    let isCorrect = false;

    if (q.special) {
        message = specialMessage;
    } else if (selectedIndex === q.correct) {
        isCorrect = true;
        quizScore++;

        message = correctMessages[
            Math.floor(Math.random() * correctMessages.length)
        ];
    } else {
        message = wrongMessages[
            Math.floor(Math.random() * wrongMessages.length)
        ];
    }

    showAnswerSticker(isCorrect);

    const reply = document.createElement("p");
    reply.className = "quiz-reply";
    reply.textContent = message;

    answerOptions.appendChild(reply);

    const nextButton = document.createElement("button");
    nextButton.className = "answer-btn";
    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "SEE MY RESULT 💗"
            : "NEXT QUESTION ➜";

    nextButton.addEventListener("click", () => {
        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    });

    answerOptions.appendChild(nextButton);
}


/* =========================
   FINAL RESULT
========================= */

function showResult() {
    clearInterval(waitingInterval);

    questionNumber.textContent = "QUIZ COMPLETED! 💗";
    questionText.textContent = `You got ${quizScore} / 9 correct!`;

    answerOptions.innerHTML = "";
    quizStickerArea.innerHTML = "";

    const finalText = document.createElement("p");
    finalText.className = "quiz-reply";
    finalText.textContent =
        "Thank you for playing! Now... do you REALLY know me? 👀";

    answerOptions.appendChild(finalText);

    const nextPartBtn = document.createElement("button");
    nextPartBtn.className = "answer-btn";
    nextPartBtn.textContent = "MOVE TO NEXT PART ♡";

    nextPartBtn.addEventListener("click", () => {
        document.getElementById("bookIntro").style.display = "flex";
        quizPage.style.display = "none";
    });

    answerOptions.appendChild(nextPartBtn);
}


/* =========================
   START QUIZ
========================= */

quizStartBtn.addEventListener("click", () => {
    letterPaper.style.display = "none";
    quizStartBtn.style.display = "none";

    currentQuestion = 0;
    quizScore = 0;

    quizPage.style.display = "flex";

    showQuestion();
});
/* OPEN THE BOOK */

const openBookBtn = document.getElementById("openBookBtn");
const bookCover = document.querySelector(".book-cover");

openBookBtn.addEventListener("click", () => {
    document.getElementById("bookStage").classList.add("opened");
    bookCover.classList.add("opened");

    openBookBtn.disabled = true;
    openBookBtn.textContent = "OPENING... ☁️";
});
const flipPageBtn = document.getElementById("flipPageBtn");
const bookStage = document.getElementById("bookStage");

const leftPage = document.querySelector(".left-page");
const rightPage = document.querySelector(".right-page");

const pages = [
    {
        left: [
            "Little Things About Me ♡",
            "Well, hello there! I'm the main character of a story that sometimes makes absolutely no sense. I overthink the smallest things, laugh at the most random stuff, and somehow manage to turn a normal day into a whole episode. I'm 50% sweet, 50% chaos, and -∞% of IQ. Good luck figuring me out! 🎀"
        ],
        right: [
            "My Personality ☁️",
          "I'm a mix of calm moments and random chaos. I laugh at the most random things, overthink everything, and somehow always have something to say. And of course, there's Khadija… my partner in crime and the witness to all my questionable decisions. 😭🎀"
        ]
    },
    {
        left: [
            "My Favourite Things ♡",
            "I have a soft spot for pretty little things, cloudy skies, late-night talks, good music, and anything that feels like a movie. Add good food, shopping, my favourite people, and zero responsibilities… that's my kind of happiness. Oh, and random obsessions? Don't ask. 😭"
        ],
        right: [
            "Things That Make Me Happy ",
            "Little things, big laughs, unexpected messages, sunset skies, and spending time with people I love. A good conversation, a random adventure, and moments I wish I could pause forever. Honestly, it's the little things that make life special. ♡"
        ]
    },
    {
        left: [
            "My Dreams & Goals ✨",
            "I dream big, and I plan to go even further. I want to grow as a kickboxer, push my limits, and see how far I can go. 🥊 I dream of travelling to Russia, exploring the world, and building a future I'm proud of. I'm not here to stay in one place. The sky isn't even my limit. ☁️"
        ],
        right: [
            "A Little Message to You 💌",
            "Well, if you've made it this far, congratulations! You survived my little world. 😭 I hope you found a few reasons to smile, laughed at least once, and got to know me a little better. Remember, you're always welcome in my little corner of the universe. ♡ Now close the book… before I start charging rent. 😭🎀"
        ]
    }
];

let currentSpread = 0;

function showSpread(index) {
    leftPage.innerHTML = `
        <h2>${pages[index].left[0]}</h2>
        <p>${pages[index].left[1]}</p>
    `;

    rightPage.innerHTML = `
        <h2>${pages[index].right[0]}</h2>
        <p>${pages[index].right[1]}</p>
    `;
}
showSpread(0);

openBookBtn.addEventListener("click", () => {
    setTimeout(() => {
        openBookBtn.style.display = "none";
        flipPageBtn.style.display = "inline-block";
    }, 1400);
});

flipPageBtn.addEventListener("click", () => {
    currentSpread++;

    if (currentSpread >= pages.length) {
        document.querySelector(".book-intro > h1").style.display = "none";
        
        bookStage.style.display = "none";
        flipPageBtn.style.display = "none";
        openBookBtn.style.display = "none";

        document.getElementById("qrCard").hidden = false;

        return;
    }

    showSpread(currentSpread);
});