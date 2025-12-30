const questions = [
    {
        question: "Which of these is a divide and conquer algorithm?",
        answers: [
            { text: "Insertion Sort", correct: false },
            { text: "Bubble Sort", correct: false },
            { text: "Merge Sort", correct: true },
            { text: "Selection Sort", correct: false }
        ]
    },
    {
        question: "Which of the following is a database?",
        answers: [
            { text: "MongoDB", correct: true },
            { text: "React", correct: false },
            { text: "Node.js", correct: false },
            { text: "Bootstrap", correct: false }
        ]
    },
    {
        question: "Which data structure follows LIFO?",
        answers: [
            { text: "Queue", correct: false },
            { text: "Stack", correct: true },
            { text: "Array", correct: false },
            { text: "Linked List", correct: false }
        ]
    },
    {
        question: "Which data structure is used in BFS (Breadth First Search)?",
        answers: [
            { text: "Stack", correct: false },
            { text: "Priority Queue", correct: false },
            { text: "Deque", correct: false },
            { text: "Queue", correct: true }
        ]
    },
    {
        question: "Which company developed the Windows operating system?",
        answers: [
            { text: "Apple", correct: false },
            { text: "Google", correct: false },
            { text: "Microsoft", correct: true },
            { text: "IBM", correct: false }
        ]
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        answers: [
            { text: "var", correct: true },
            { text: "int", correct: false },
            { text: "string", correct: false },
            { text: "define", correct: false }
        ]
    },
    {
        question: "Which sorting algorithm is stable?",
        answers: [
            { text: "Selection Sort", correct: false },
            { text: "Quick Sort", correct: false },
            { text: "Merge Sort", correct: true },
            { text: "Heap Sort", correct: false }
        ]
    },
    {
        question: "Best case time complexity of Bubble Sort is:",
        answers: [
            { text: "O(n²)", correct: false },
            { text: "O(n log n)", correct: false },
            { text: "O(log n)", correct: false },
            { text: "O(n)", correct: true }
        ]
    },
    {
        question: "Which data structure is used to implement recursion?",
        answers: [
            { text: "Queue", correct: false },
            { text: "Stack", correct: true },
            { text: "Graph", correct: false },
            { text: "Tree", correct: false }
        ]
    },
    {
        question: "In a max heap, the value of the root node is:",
        answers: [
            { text: "Minimum", correct: false },
            { text: "Maximum", correct: true },
            { text: "Average", correct: false },
            { text: "Zero", correct: false }
        ]
    }
];


const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("ans-btn");
const nextbutton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextbutton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerHTML =
        `${currentQuestionIndex + 1}. ${currentQuestion.question}`;

    currentQuestion.answers.forEach(answer => {
        const btn = document.createElement("button");
        btn.innerHTML = answer.text;
        btn.classList.add("btn");

        if (answer.correct) {
            btn.dataset.correct = "true";
        }

        btn.addEventListener("click", selectAnswer);
        answerButtons.appendChild(btn);
    });
}

function resetState() {
    nextbutton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextbutton.style.display = "block";
}

function showScore() {
    resetState();
    questionElement.innerHTML =
        `You scored ${score} out of ${questions.length}!`;
    nextbutton.innerHTML = "Restart";
    nextbutton.style.display = "block";
}

function handleNextBtn() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextbutton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextBtn();
    } else {
        startQuiz();
    }
});

startQuiz();