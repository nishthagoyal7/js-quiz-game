var quizQuestions = [
  { question: "Which language is used to make web pages interactive?", answer: "javascript" },
  { question: "What does HTML stand for? (Hyper Text ___ Language)", answer: "markup" },
  { question: "What is the capital of India?", answer: "new delhi" },
  { question: "How many days are there in a week?", answer: "7" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What is 9 x 6?", answer: "54" }
];

function runQuiz() {
  var score = 0; 

  for (var i = 0; i < quizQuestions.length; i++) {
    var currentQuestion = quizQuestions[i];

    var userAnswer = prompt("Question " + (i + 1) + ": " + currentQuestion.question);

    if (userAnswer === null) {
      userAnswer = "";
    }

    userAnswer = userAnswer.trim().toLowerCase();

    // check if the answer is right
    if (userAnswer === currentQuestion.answer) {
      score = score + 1;
      alert("Correct! Well done.");
    } else {
      alert("Wrong! The correct answer is: " + currentQuestion.answer);
    }
  }

  alert("Quiz finished! Your score is " + score + " out of " + quizQuestions.length);
  console.log("Final score: " + score + "/" + quizQuestions.length);
}

runQuiz();
