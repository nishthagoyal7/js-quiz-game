# JavaScript Quiz Game

A small quiz game that runs in the browser console. It asks 6 questions one by one, tells you if each answer is right or wrong, and shows your final score at the end.

## How to run
1. Open any browser (Chrome is fine).
2. Press `F12` (or right click -> Inspect) and go to the **Console** tab.
3. Copy everything from `quiz.js` and paste it in the console.
4. Press Enter and answer the pop-up questions.

## What I used
- **Array** (`quizQuestions`) to store the questions and answers
- **Function** (`runQuiz`) to keep the quiz code in one place
- **for loop** to ask every question
- **prompt()** to take the answer and **alert()** to show feedback
- **trim()** and **toLowerCase()** so that spaces and capital letters don't matter
- **if / else** to check the answer and update the score

## Example
```
Question 3: What is the capital of India?
> "  New Delhi "   ->  Correct! Well done.
```
Final message: `Quiz finished! Your score is 5 out of 6`

## Possible improvements
- more questions
- multiple choice options
- a timer for each question
- save high score using local storage
