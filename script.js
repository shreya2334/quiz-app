const questions = [
    {
        question: "What is the capital of France?",
        answers: [
            {text: "Rome", correct: false},
            {text: "Paris", correct: true},
            {text: "London", correct: false},
            {text: "Italy", correct: false},
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            {text: "Earth", correct: false},
            {text: "Saturn", correct: false},
            {text: "Mars", correct: true},
            {text: "Neptune", correct: false},
        ]
    },
    {
        question: "How many continents are there?",
        answers: [
            {text: "5", correct: false},
            {text: "8", correct: false},
            {text: "9", correct: false},
            {text: "7", correct: true},
        ]
    },
    {
        question: "Who wrote Romeo and Juliet?",
        answers: [
            {text: "William Shakespeare", correct: true},
            {text: "Pablo Neruda", correct: false},
            {text: "Rabindranath Tagore", correct: false},
            {text: "Lord Byron", correct: false},
        ]
    },
    {
        question: "Which language is used for styling web pages?",
        answers: [
            {text: "HTML", correct: false},
            {text: "CSS", correct: true},
            {text: "JavaScript", correct: false},
            {text: "SQL", correct: false},
        ]
    },
    {
        question: "Which animal is known as the King of the Jungle?",
        answers: [
            {text: "Tiger", correct: false},
            {text: "Fox", correct: false},
            {text: "Elephant", correct: false},
            {text: "Lion", correct: true},
        ]
    },
    {
        question: "What has one eye but cant see?",
        answers: [
            {text: "Needle", correct: true},
            {text: "Cyclop", correct: false},
            {text: "Storm", correct: false},
            {text: "Camera", correct: false},
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButton.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButton.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function getMessage(score, total){
    if(score === total){
        return "Outstanding Performance - Flawless execution!";
    }else if(score >= total * 0.7){
        return "Strong Performance - Nearly perfect!";
    }else if(score >= total * 0.4){
        return "A decent Attempt - Room for growth.";
    }else{
        return "A learning opportunity - Try Again.";
    }
}

function showScore(){
    resetState();
    const message = getMessage(score, questions.length);
    questionElement.innerHTML = `
    <h2>Score: ${score}/${questions.length}</h2>
    <p> ${message}</p>`;
    nextButton.innerHTML = "Play Again!";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
});

startQuiz();