const questions = [
  {
    question: "Which HTML tag is used to link an external CSS file?",
    options: ["<script>", "<link>", "<style>", "<css>"],
    answer: 1
  },
  {
    question: "Which CSS property controls the text size?",
    options: ["text-style", "font-weight", "font-size", "text-size"],
    answer: 2
  },
  {
    question: "How do you declare a constant variable in JavaScript?",
    options: ["var", "let", "const", "static"],
    answer: 2
  },
  {
    question: "Which method is used to select an element by its ID in JavaScript?",
    options: ["querySelectorAll()", "getElementById()", "getElementsByClass()", "selectId()"],
    answer: 1
  },
  {
    question: "What does DOM stand for?",
    options: [
      "Document Object Model",
      "Data Object Management",
      "Digital Ordinance Model",
      "Desktop Oriented Mode"
    ],
    answer: 0
  }
];

let currentIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsListEl = document.getElementById("options-list");
const nextBtn = document.getElementById("next-btn");
const progressText = document.getElementById("progress-text");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");
const scoreText = document.getElementById("score-text");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
  nextBtn.disabled = true;
  optionsListEl.innerHTML = "";

  const currentQuestion = questions[currentIndex];
  progressText.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  questionEl.textContent = currentQuestion.question;

  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option-btn");
    button.addEventListener("click", () => selectAnswer(index, button));
    optionsListEl.appendChild(button);
  });
}

function selectAnswer(selectedIndex, selectedBtn) {
  const correctIndex = questions[currentIndex].answer;
  const allButtons = optionsListEl.querySelectorAll(".option-btn");

  allButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === correctIndex) {
      btn.classList.add("correct");
    }
  });

  if (selectedIndex === correctIndex) {
    score++;
  } else {
    selectedBtn.classList.add("wrong");
  }

  nextBtn.disabled = false;
  nextBtn.textContent = currentIndex === questions.length - 1 ? "See Result" : "Next Question";
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  quizBox.classList.add("hidden");
  progressText.textContent = "Done";
  resultBox.classList.remove("hidden");
  scoreText.textContent = `You scored ${score} out of ${questions.length}!`;
}

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  resultBox.classList.add("hidden");
  quizBox.classList.remove("hidden");
  loadQuestion();
});

loadQuestion();