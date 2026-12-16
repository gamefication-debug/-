/* ЗВУК НАТИСКАННЯ */

document.addEventListener("click", function(event) {

    if (event.target.closest("a, button")) {

        const sound = document.getElementById("clickSound");

        if (sound) {
            sound.currentTime = 0;
            sound.play().catch(() => {});
        }

    }

});


/* МІНІТЕСТ */

const questions = [

{
    q: "Що таке гейміфікація?",
    a: [
        "Використання ігрових елементів",
        "Створення тільки відеоігор",
        "Звичайна робота"
    ],
    correct: 0
},

{
    q: "Для чого потрібні бали?",
    a: [
        "Для прикраси",
        "Для відстеження прогресу",
        "Для ускладнення роботи"
    ],
    correct: 1
},

{
    q: "Де використовують гейміфікацію?",
    a: [
        "Тільки вдома",
        "Тільки у спорті",
        "У навчанні та роботі"
    ],
    correct: 2
},

{
    q: "Що може бути нагородою?",
    a: [
        "Значок",
        "Помилка",
        "Невиконане завдання"
    ],
    correct: 0
},

{
    q: "Яка головна мета гейміфікації?",
    a: [
        "Зробити все складнішим",
        "Підвищити мотивацію",
        "Забрати всі завдання"
    ],
    correct: 1
}

];

let current = 0;
let score = 0;

const question = document.getElementById("question");

if (question) {

const answers = document.getElementById("answers");
const result = document.getElementById("result");
const next = document.getElementById("next");

function showQuestion() {

    const q = questions[current];

    question.textContent = q.q;
    answers.innerHTML = "";
    result.textContent = "";
    next.disabled = true;

    q.a.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer";

        button.onclick = function() {

            if (next.disabled === false) return;

            if (index === q.correct) {
                score++;
                result.textContent = "Правильно! +1 бал";
            } else {
                result.textContent =
                "Неправильно. Правильна відповідь: " +
                q.a[q.correct];
            }

            Array.from(answers.children).forEach(b => {
                b.disabled = true;
            });

            next.disabled = false;

        };

        answers.appendChild(button);

    });

}

next.onclick = function() {

    current++;

    if (current < questions.length) {
        showQuestion();
    } else {

        question.textContent =
        "Твій результат: " + score + " із 5";

        answers.innerHTML = "";

        result.textContent =
        score >= 4
        ? "Чудово! Ти добре знаєш тему!"
        : "Переглянь матеріали та спробуй ще раз!";

        next.textContent = "Пройти ще раз";

        next.disabled = false;

        next.onclick = () => location.reload();

    }

};

showQuestion();

}