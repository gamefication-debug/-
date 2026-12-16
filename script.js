
const questions = [
    {
        question: "У чому полягає головна відмінність гейміфікації від звичайної гри?",
        answers: [
            "Гейміфікація використовує ігрові елементи для досягнення неігрових цілей",
            "Гейміфікація завжди передбачає створення комп'ютерної гри",
            "Гейміфікація не має правил",
            "Гейміфікація використовується лише для розваг"
        ],
        correct: 0
    },
    {
        question: "Який елемент гейміфікації найкраще допомагає відстежувати прогрес учня?",
        answers: [
            "Музичний супровід",
            "Шкала досвіду та рівні",
            "Випадкові повідомлення",
            "Зміна кольору сторінки"
        ],
        correct: 1
    },
    {
        question: "Що означає внутрішня мотивація?",
        answers: [
            "Виконання завдання лише заради грошей",
            "Страх отримати покарання",
            "Бажання діяти через власний інтерес і задоволення",
            "Виконання наказів керівника"
        ],
        correct: 2
    },
    {
        question: "Яка основна функція системи досягнень?",
        answers: [
            "Показувати та заохочувати успіхи користувача",
            "Обмежувати доступ до навчання",
            "Замінювати всі навчальні матеріали",
            "Зменшувати кількість завдань"
        ],
        correct: 0
    },
    {
        question: "Що може статися, якщо в гейміфікації надмірно використовувати рейтинги?",
        answers: [
            "Усі учасники автоматично стануть успішними",
            "Може виникнути надмірна конкуренція та зниження мотивації",
            "Навчання стане безкоштовним",
            "Зникне потреба у зворотному зв'язку"
        ],
        correct: 1
    },
    {
        question: "Що таке зворотний зв'язок у гейміфікованому навчанні?",
        answers: [
            "Повторення одного й того самого завдання",
            "Випадкова нагорода",
            "Інформація про результати та помилки користувача",
            "Заборона повторного проходження"
        ],
        correct: 2
    },
    {
        question: "Який приклад найкраще демонструє гейміфікацію на робочому місці?",
        answers: [
            "Система балів за виконання професійних завдань",
            "Звичайний робочий графік",
            "Заборона перерв",
            "Відсутність оцінювання результатів"
        ],
        correct: 0
    },
    {
        question: "Що таке механіка гри?",
        answers: [
            "Зовнішній вигляд сайту",
            "Правила та способи взаємодії в ігровій системі",
            "Тільки музика у грі",
            "Назва навчального предмета"
        ],
        correct: 1
    },
    {
        question: "Яка мета використання рівнів складності?",
        answers: [
            "Зробити завдання однаково простими",
            "Приховати результати",
            "Поступово розвивати навички та знання",
            "Зменшити зацікавленість"
        ],
        correct: 2
    },
    {
        question: "Що найкраще характеризує ефективну гейміфікацію?",
        answers: [
            "Ігрові елементи відповідають цілям навчання або роботи",
            "Велика кількість випадкових нагород",
            "Постійне змагання між усіма учасниками",
            "Повна відсутність правил"
        ],
        correct: 0
    },
    {
        question: "Що таке бейдж у гейміфікації?",
        answers: [
            "Навчальний підручник",
            "Віртуальна відзнака за певне досягнення",
            "Система оцінювання вчителя",
            "Тип комп'ютерної програми"
        ],
        correct: 1
    },
    {
        question: "Чому важливо правильно визначати винагороди?",
        answers: [
            "Щоб учасники взагалі не виконували завдань",
            "Щоб зробити всі завдання обов'язковими",
            "Щоб винагороди підтримували мотивацію та бажану поведінку",
            "Щоб замінити навчальну мету"
        ],
        correct: 2
    },
    {
        question: "Який ризик виникає, якщо учасники зосереджуються лише на балах?",
        answers: [
            "Вони можуть забути про справжню мету навчання",
            "Вони автоматично краще засвоять матеріал",
            "Зникне потреба в знаннях",
            "Завдання перестануть існувати"
        ],
        correct: 0
    },
    {
        question: "Як гейміфікація може покращити командну роботу?",
        answers: [
            "Заборонити обмін інформацією",
            "Додавати спільні цілі та командні завдання",
            "Оцінювати тільки одного працівника",
            "Скасувати розподіл обов'язків"
        ],
        correct: 1
    },
    {
        question: "Який показник найкраще допоможе оцінити ефективність гейміфікації?",
        answers: [
            "Кількість кольорів на сайті",
            "Кількість встановлених шрифтів",
            "Покращення результатів навчання або продуктивності",
            "Кількість картинок у програмі"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const counterElement = document.getElementById("counter");
const answersElement = document.getElementById("answers");
const resultElement = document.getElementById("result");
const nextButton = document.getElementById("next");

function showQuestion() {
    const question = questions[currentQuestion];

    questionElement.textContent = question.question;
    counterElement.textContent =
        `Запитання ${currentQuestion + 1} із ${questions.length}`;

    answersElement.innerHTML = "";
    resultElement.textContent = "";

    nextButton.disabled = true;
    nextButton.textContent = "Наступне питання →";

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer";

        button.addEventListener("click", () => checkAnswer(index));

        answersElement.appendChild(button);
    });
}


function checkAnswer(selectedIndex) {
    const question = questions[currentQuestion];
    const buttons = answersElement.querySelectorAll(".answer");

    buttons.forEach(button => button.disabled = true);

    buttons[selectedIndex].style.backgroundColor =
        selectedIndex === question.correct ? "green" : "red";

    buttons[selectedIndex].style.color = "white";

    if (selectedIndex === question.correct) {
        score++;
        resultElement.textContent = "Правильно!";
    } else {
        buttons[question.correct].style.backgroundColor = "green";
        buttons[question.correct].style.color = "white";
        resultElement.textContent = "Неправильно!";
    }

    nextButton.disabled = false;
}



nextButton.addEventListener("click", function() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    questionElement.textContent = "Тест завершено!";
    counterElement.textContent = "Твій результат:";
    answersElement.innerHTML = "";

    let message = "";

    if (score >= 13) {
        message = "Відмінно! Ти чудово розумієш гейміфікацію!";
    } else if (score >= 10) {
        message = "Дуже добре! Ти добре засвоїв тему!";
    } else if (score >= 7) {
        message = "Непогано! Але є що повторити.";
    } else {
        message = "Варто ще раз переглянути матеріал сайту.";
    }

    resultElement.textContent =
        `Правильних відповідей: ${score} із ${questions.length}. ${message}`;

    nextButton.textContent = "Пройти тест ще раз";
    nextButton.disabled = false;

    nextButton.onclick = function() {
        currentQuestion = 0;
        score = 0;

        nextButton.onclick = null;
        showQuestion();
    };
}

showQuestion();
