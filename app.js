// Quiz questions
var questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyper Transfer Main Language"],
        correct: 0
    },
    {
        question: "Which language is used for web apps?",
        options: ["Python", "JavaScript", "C++", "Java"],
        correct: 1
    },
    {
        question: "CSS stands for?",
        options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
        correct: 1
    },
    {
        question: "Which tag is used to display an image in HTML?",
        options: ["<img>", "<image>", "<src>", "<pic>"],
        correct: 0
    },
    {
        question: "Inside which HTML element do we put JavaScript?",
        options: ["<script>", "<js>", "<scripting>", "<javascript>"],
        correct: 0
    }
];

var user = {};
var currentQuestion = 0;
var score = 0;
var selectedOption = null;

var questionElement = document.getElementById("question");
var optionsElement = document.getElementById("options");

function startQuiz() {
    var name = document.getElementById("userName").value.trim();
    var father = document.getElementById("fatherName").value.trim();
    var whatsapp = document.getElementById("whatsapp").value.trim();
    var course = document.getElementById("course").value;

    if (name === "" || father === "" || whatsapp === "" || course === "") {
        alert("Please fill all fields before starting the quiz!");
        return;
    }

    user = { name: name, father: father };
    document.getElementById("user-form").style.display = "none";
    document.getElementById("quiz-container").style.display = "block";

    showQuestion();
}

function showQuestion() {
    var q = questions[currentQuestion];
    questionElement.innerHTML = (currentQuestion + 1) + ". " + q.question;
    optionsElement.innerHTML = "";

    for (var i = 0; i < q.options.length; i++) {
        var div = document.createElement("div");
        div.className = "option";
        div.appendChild(document.createTextNode(q.options[i]));
        div.setAttribute("onclick", "selectOption(this," + i + ")");
        optionsElement.appendChild(div);
    }

    selectedOption = null;
}

function selectOption(element, index) {
    var options = document.getElementsByClassName("option");
    for (var i = 0; i < options.length; i++) {
        options[i].classList.remove("selected");
    }
    element.classList.add("selected");
    selectedOption = index;
}

function nextQuestion() {
    if (selectedOption === null) {
        alert("Please select an option!");
        return;
    }

    if (selectedOption === questions[currentQuestion].correct) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// changed: calculate percentage and show message according to percentage
function showResult() {
    var total = questions.length || 1;
    var percent = Math.round((score / total) * 100);

    var message = "";
    if (percent === 100) {
        message = "🎯Perfect score — well done!";
    } else if (percent >= 80) {
        message = "🎯Great job!";
    } else if (percent >= 70) {
        message = "Good work!❣️";
    } else if (percent >= 60) {
        message = "Nice effort!👍";
    } else if (percent >= 50) {
        message = "Keep it up!";
    } else {
        message = "Be prepared for the next time.";
    }

    document.getElementById("quiz-container").style.display = "none";
    document.getElementById("result-container").style.display = "block";
    document.getElementById("final-result").innerHTML =
        message +"  "+ user.name + "</b>!<br>" +
        "Your Score: <b>" + score + "</b> / " + total + "<br>" +
        "Percentage: <b>" + percent + "%</b><br>";
}
