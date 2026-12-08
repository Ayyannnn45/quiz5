let questions = [
    {
        question: "What is the capital of Pakistan?",

        option: ["Karachi", "Lahore", "Islamabad",
            "Peshawar"],

        answer: 2
    },

    {
        question: "What does HTML stand for?",

        option: ["Hyper Text Markup Language",
            "High Text Machine Language", "Home Tool Markup Language", "Hyper Tool Main Language"],

        answer: 0
    },

    {
        question: "Which language is used to style a webpage?",

        option: ["HTML", "CSS", "GitHub", "Word"],

        answer: 1
    },

    {
        question: "What is 5 + 7?",

        option: ["10", "11", "12", "13"],

        answer: 2
    },

    {
        question: "How many days are in a week?",

        option: ["5", "6", "7", "8"],

        answer: 2
    },
];

let current = 0;
let score = 0;
let width = 0;
let line = document.querySelector(".progressline");
let nextbtn = document.getElementById("next-btn");

nextbtn.addEventListener("click", function () {
    width = width + 20;
    line.style.width = width + "%";
});

let buttons = document.getElementsByClassName("option");


function ShowQuestion() {

    let q = questions[current];

    document.getElementById("progress").innerText = "Questions " + (current + 1) + " / " + questions.length;
    document.getElementById("question").innerText = q.question;

    for (let i = 0; i < buttons.length; i++) {

        buttons[i].innerText = q.option[i];
        buttons[i].style.backgroundColor = "White";
        buttons[i].disabled = false;
    }

    document.getElementById("next-btn").style.display = "none";
}

function checkAnswer(choice) {

    let correct = questions[current].answer;

    if (choice === correct) {

        buttons[choice].style.backgroundColor = "lightgreen"
        score = score + 1;
        new Audio("universfield-yeah-boy-114748.mp3").play();

    }
    
    else {
        buttons[choice].style.backgroundColor = "salmon"
        buttons[correct].style.backgroundColor = "lightgreen"
        new Audio("original-fah.mp3").play();
    }


    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
    }

    document.getElementById("next-btn").style.display = "block";
}

function nextQuestion() {
    current = current + 1;
    
    if (current < questions.length) {
        ShowQuestion();
    }
    
    else {
        document.getElementById("quiz").style.display = "none"
        document.getElementById("result").style.display = "block"
        if (score >= 3) {
            document.getElementById("score-text").innerText = "Your score: " + score + " / " + questions.length
        }        
        else {
        document.getElementById("score-text").innerText = "Your score: " + score + " /" + questions.length + " 🤣"
        }        
    }
}


function restart() {

    current = 0;
    score = 0;
    width = 0;
    line.style.width = width + "%";
    document.getElementById("result").style.display = "none";
    document.getElementById("quiz").style.display = "block"

    ShowQuestion();
}


ShowQuestion();
