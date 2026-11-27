
let score = 0;
let correctAnswer;
let answered = false;

function generateQuestion() {
    let num1 = Math.floor(Math.random() * 10) + 1;
    let num2 = Math.floor(Math.random() * 10) + 1;

    let operations = ["+", "-", "÷"];
    let operation = operations[
        Math.floor(Math.random() * operations.length)
    ];

    if (operation === "+") {
        correctAnswer = num1 + num2;
    }

    else if (operation === "-") {
        correctAnswer = num1 - num2;
    }

    else {
        // Generate whole-number division questions
        num1 = num1 * num2;
        correctAnswer = num1 / num2;
    }

    document.getElementById("question").textContent =
        num1 + " " + operation + " " + num2 + " = ?";

    document.getElementById("answer").value = "";
    document.getElementById("message").textContent = "";

    answered = false;
}

function checkAnswer() {
    let userAnswer = document.getElementById("answer").value;
    let message = document.getElementById("message");

    if (userAnswer === "") {
        message.textContent = "Please enter your answer!";
        message.style.color = "orange";
        return;
    }

    if (answered) {
        message.textContent = "Click Next Question to continue!";
        return;
    }

    if (Number(userAnswer) === correctAnswer) {
        score++;
        document.getElementById("score").textContent = score;

        message.textContent = "Correct Answer!";
        message.style.color = "green";

        answered = true;

        showReward();
    }

    else {
        message.textContent = "Wrong answer! Try again.";
        message.style.color = "red";
    }
}

function showReward() {
    let popup = document.getElementById("rewardPopup");

    // PUT YOUR IMAGE SOURCE HERE
    document.getElementById("rewardImage").src = "";

    popup.style.display = "flex";
}

function closeReward() {
    document.getElementById("rewardPopup").style.display = "none";
}

function nextQuestion() {
    if (!answered) {
        document.getElementById("message").textContent =
            "Answer the current question first!";
        document.getElementById("message").style.color = "orange";
        return;
    }

    generateQuestion();
}

// Start the game
generateQuestion();
