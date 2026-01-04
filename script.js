// Quiz questions
let questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: "Paris"
  },
  {
    question: "Which language is used for web apps?",
    options: ["Python", "JavaScript", "C++", "Java"],
    answer: "JavaScript"
  },
  {
    question: "What does HTML stand for?",
    options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Making Language", "High Text Markup Language"],
    answer: "Hyper Text Markup Language"
  }
];

let currentQuestion = 0;
let score = 0;

function showQuestion() {
  let q = questions[currentQuestion];
  document.getElementById("question").textContent = q.question;

  let optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach(option => {
    let btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = function() {
      checkAnswer(option);
    };
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(selected) {
  let correct = questions[currentQuestion].answer;
  if (selected === correct) {
    score++;
    document.getElementById("result").textContent = "Correct!";
  } else {
    alert("Oops! Wrong answer ❌");
    document.getElementById("result").textContent = "Wrong!";
  }
}

function nextQuestion() {
  currentQuestion++;
  document.getElementById("result").textContent = "";

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    document.getElementById("question").textContent = "Quiz Finished!";
    document.getElementById("options").innerHTML = "";
    document.getElementById("result").textContent = "Your score: " + score + "/" + questions.length;
  }
}

// Start quiz
showQuestion();
