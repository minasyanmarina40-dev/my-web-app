const questions = [
  {
    question: "Ո՞ր լեզուն է պատասխանատու վեբ էջի կառուցվածքի համար:",
    answers: [
      { text: "CSS", correct: false },
      { text: "HTML", correct: true },
      { text: "JavaScript", correct: false },
      { text: "Python", correct: false }
    ]
  },
  {
    question: "Ի՞նչ է անում CSS-ը կայքում:",
    answers: [
      { text: "Ձևավորում է էջի տեսքը, գույները և դասավորությունը", correct: true },
      { text: "Պահպանում է տվյալների բազան", correct: false },
      { text: "Միացնում է սերվերը", correct: false },
      { text: "Ստուգում է ինտերնետի արագությունը", correct: false }
    ]
  },
  {
    question: "Ո՞ր հատկությունն է օգտագործվում տարրերը ճկուն դասավորելու համար:",
    answers: [
      { text: "border-radius", correct: false },
      { text: "font-size", correct: false },
      { text: "display: flex", correct: true },
      { text: "background-color", correct: false }
    ]
  },
  {
    question: "Ո՞ր թեգով է միացվում JavaScript ֆայլը HTML-ին:",
    answers: [
      { text: "<link>", correct: false },
      { text: "<style>", correct: false },
      { text: "<js>", correct: false },
      { text: "<script>", correct: true }
    ]
  },
  {
    question: "Ո՞ր HTML թեգն է օգտագործվում ամենամեծ վերնագրի համար:",
    answers: [
      { text: "<h6>", correct: false },
      { text: "<head>", correct: false },
      { text: "<h1>", correct: true },
      { text: "<title>", correct: false }
    ]
  },
  {
    question: "Ո՞ր HTML ատրիբուտն է նկարի համար սահմանում այլընտրանքային տեքստ:",
    answers: [
      { text: "title", correct: false },
      { text: "src", correct: false },
      { text: "alt", correct: true },
      { text: "href", correct: false }
    ]
  },
  {
    question: "Ո՞ր թեգն է օգտագործվում հղում (link) ստեղծելու համար:",
    answers: [
      { text: "<link>", correct: false },
      { text: "<a>", correct: true },
      { text: "<href>", correct: false },
      { text: "<url>", correct: false }
    ]
  },
  {
    question: "Ո՞ր թեգն է ստեղծում համարակալված ցուցակ (1, 2, 3...):",
    answers: [
      { text: "<ul>", correct: false },
      { text: "<li>", correct: false },
      { text: "<ol>", correct: true },
      { text: "<dl>", correct: false }
    ]
  },
  {
    question: "Ի՞նչ է անում <br> թեգը HTML-ում:",
    answers: [
      { text: "Ստեղծում է հորիզոնական գիծ", correct: false },
      { text: "Տողը տանում է հաջորդ տող", correct: true },
      { text: "Տեքստը դարձնում է թավ (bold)", correct: false },
      { text: "Ավելացնում է բացատ", correct: false }
    ]
  },
  {
    question: "Ո՞ր թեգն է օգտագործվում HTML-ում նկար տեղադրելու համար:",
    answers: [
      { text: "<image>", correct: false },
      { text: "<pic>", correct: false },
      { text: "<img>", correct: true },
      { text: "<src>", correct: false }
    ]
  },
  {
    question: "Ո՞ր թեգի մեջ են գրվում էջի վերնագիրը (<title>) և CSS-ի հղումը:",
    answers: [
      { text: "<body>", correct: false },
      { text: "<header>", correct: false },
      { text: "<head>", correct: true },
      { text: "<meta>", correct: false }
    ]
  },
  {
    question: "Ինչպե՞ս են բացում հղումը բրաուզերի նոր ներդիրում (new tab):",
    answers: [
      { text: 'target="_blank"', correct: true },
      { text: 'target="_new"', correct: false },
      { text: 'open="new"', correct: false },
      { text: 'window="tab"', correct: false }
    ]
  },
  {
    question: "Ո՞ր HTML տարրն է համարվում բլոկային (block-level):",
    answers: [
      { text: "<span>", correct: false },
      { text: "<a>", correct: false },
      { text: "<div>", correct: true },
      { text: "<img>", correct: false }
    ]
  },
  {
    question: "Ո՞ր թեգն է օգտագործվում աղյուսակում նոր տող ստեղծելու համար:",
    answers: [
      { text: "<td>", correct: false },
      { text: "<th>", correct: false },
      { text: "<tr>", correct: true },
      { text: "<table>", correct: false }
    ]
  },
  {
    question: "Ինչպե՞ս է CSS-ում նշվում տարրի id-ն:",
    answers: [
      { text: ".idName", correct: false },
      { text: "#idName", correct: true },
      { text: "*idName", correct: false },
      { text: "idName", correct: false }
    ]
  },
  {
    question: "Ինչպե՞ս է CSS-ում նշվում տարրի class-ը:",
    answers: [
      { text: "#className", correct: false },
      { text: ".className", correct: true },
      { text: "@className", correct: false },
      { text: "$className", correct: false }
    ]
  },
  {
    question: "Ո՞ր CSS հատկությունն է փոխում տեքստի գույնը:",
    answers: [
      { text: "font-color", correct: false },
      { text: "text-color", correct: false },
      { text: "color", correct: true },
      { text: "background-color", correct: false }
    ]
  },
  {
    question: "Ո՞ր CSS հատկությունն է տարրի ներսից ավելացնում բացատ (տարածություն):",
    answers: [
      { text: "margin", correct: false },
      { text: "padding", correct: true },
      { text: "border", correct: false },
      { text: "gap", correct: false }
    ]
  },
  {
    question: "Ո՞ր CSS հատկությունն է տարրի դրսից ավելացնում բացատ:",
    answers: [
      { text: "padding", correct: false },
      { text: "spacing", correct: false },
      { text: "margin", correct: true },
      { text: "outline", correct: false }
    ]
  },
  {
    question: "Ի՞նչ է անում border-radius: 50%; կանոնը քառակուսի տարրի վրա:",
    answers: [
      { text: "Դարձնում է կլոր (շրջան)", correct: true },
      { text: "Թաքցնում է տարրը", correct: false },
      { text: "Փոքրացնում է չափը կիսով չափ", correct: false },
      { text: "Ավելացնում է ստվեր", correct: false }
    ]
  },
  {
    question: "Ո՞ր CSS հատկությունն է վերահսկում տարրերի դասավորության խորությունը (որը մյուսի վրա լինի):",
    answers: [
      { text: "order", correct: false },
      { text: "z-index", correct: true },
      { text: "position", correct: false },
      { text: "display", correct: false }
    ]
  },
  {
    question: "Ո՞ր հատկությունն է Flexbox-ում կենտրոնացնում տարրերը հորիզոնական (հիմնական) առանցքով:",
    answers: [
      { text: "align-items: center", correct: false },
      { text: "justify-content: center", correct: true },
      { text: "text-align: center", correct: false },
      { text: "flex-center: true", correct: false }
    ]
  },
  {
    question: "Ո՞ր CSS հատկությունն է փոխում տեքստի տառաչափը:",
    answers: [
      { text: "text-size", correct: false },
      { text: "font-weight", correct: false },
      { text: "font-size", correct: true },
      { text: "text-style", correct: false }
    ]
  },
  {
    question: "Ո՞ր CSS արժեքն է տարրն ամբողջությամբ թաքցնում էջից (տեղ չի զբաղեցնում):",
    answers: [
      { text: "opacity: 0", correct: false },
      { text: "visibility: hidden", correct: false },
      { text: "display: none", correct: true },
      { text: "hide: true", correct: false }
    ]
  },
  {
    question: "Ինչպե՞ս է JavaScript-ում ստացվում HTML տարրը ըստ իր id-ի:",
    answers: [
      { text: "document.getElementById()", correct: true },
      { text: "document.getElementByClass()", correct: false },
      { text: "document.selectId()", correct: false },
      { text: "window.getId()", correct: false }
    ]
  },
  {
    question: "Ի՞նչ կտպի console.log(2 + '2') արտահայտությունը JavaScript-ում:",
    answers: [
      { text: "4", correct: false },
      { text: '"22"', correct: true },
      { text: "NaN", correct: false },
      { text: "Սխալ (Error)", correct: false }
    ]
  },
  {
    question: "Ո՞ր մեթոդն է հեռացնում զանգվածի (array) վերջին տարրը:",
    answers: [
      { text: "push()", correct: false },
      { text: "shift()", correct: false },
      { text: "pop()", correct: true },
      { text: "slice()", correct: false }
    ]
  },
  {
    question: "Ո՞ր օպերատորն է JavaScript-ում նշանակում տրամաբանական «ԵՎ» (AND):",
    answers: [
      { text: "||", correct: false },
      { text: "&&", correct: true },
      { text: "!", correct: false },
      { text: "&", correct: false }
    ]
  },
  {
    question: "Ո՞ր օպերատորն է JavaScript-ում նշանակում տրամաբանական «ԿԱՄ» (OR):",
    answers: [
      { text: "&&", correct: false },
      { text: "||", correct: true },
      { text: "==", correct: false },
      { text: "or", correct: false }
    ]
  },
  {
    question: "Ի՞նչ է վերադարձնում զանգվածի .length հատկությունը:",
    answers: [
      { text: "Վերջին տարրը", correct: false },
      { text: "Առաջին տարրի ինդեքսը", correct: false },
      { text: "Զանգվածում տարրերի քանակը", correct: true },
      { text: "Զանգվածի գումարը", correct: false }
    ]
  },
  {
    question: "Ինչպե՞ս են գրում մեկ տողանոց մեկնաբանություն (comment) JavaScript-ում:",
    answers: [
      { text: "<!-- մեկնաբանություն -->", correct: false },
      { text: "// մեկնաբանություն", correct: true },
      { text: "# մեկնաբանություն", correct: false },
      { text: "** մեկնաբանություն **", correct: false }
    ]
  },
  {
    question: "Ո՞ր մեթոդն է տվյալները պահպանում բրաուզերում նույնիսկ էջը թարմացնելուց հետո:",
    answers: [
      { text: "console.log()", correct: false },
      { text: "localStorage.setItem()", correct: true },
      { text: "document.save()", correct: false },
      { text: "window.keep()", correct: false }
    ]
  },
  {
    question: "Ի՞նչ թիվ կստացվի Math.floor(4.9) արտահայտությունից:",
    answers: [
      { text: "5", correct: false },
      { text: "4", correct: true },
      { text: "4.9", correct: false },
      { text: "4.5", correct: false }
    ]
  },
  {
    question: "Ինչպե՞ս են JavaScript-ում ստեղծում նոր HTML տարր:",
    answers: [
      { text: "document.newElement()", correct: false },
      { text: "document.addElement()", correct: false },
      { text: "document.createElement()", correct: true },
      { text: "document.makeElement()", correct: false }
    ]
  }
];

const letters = ["Ա", "Բ", "Գ", "Դ"];

const questionCountEl = document.getElementById("question-count");
const timerEl = document.getElementById("timer");
const questionTitleEl = document.getElementById("question-title");
const optionsListEl = document.getElementById("options-list");
const nextBtn = document.getElementById("next-btn");
const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");
const scoreEl = document.getElementById("score");
const totalEl = document.getElementById("total");
const restartBtn = document.getElementById("restart-btn");

const TIME_LIMIT = 15;
let timerInterval = null;
let timeLeft = TIME_LIMIT;
let currentIndex = 0;
let score = 0;

function startQuiz() {
  currentIndex = 0;
  score = 0;
  quizSection.classList.remove("hide");
  resultSection.classList.add("hide");
  showQuestion();
}

function startTimer() {
  clearInterval(timerInterval);
  timeLeft = TIME_LIMIT;
  timerEl.innerText = `${timeLeft} վ`;
  timerEl.classList.remove("danger");

  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.innerText = `${timeLeft} վ`;

    if (timeLeft <= 5) {
      timerEl.classList.add("danger");
    }

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timeUp();
    }
  }, 1000);
}

function timeUp() {
  Array.from(optionsListEl.children).forEach(btn => {
    if (btn.dataset.correct === "true") {
      btn.classList.add("correct");
    }
    btn.disabled = true;
  });
  nextBtn.classList.remove("hide");
}

function showQuestion() {
  nextBtn.classList.add("hide");
  optionsListEl.innerHTML = "";

  const current = questions[currentIndex];
  questionCountEl.innerText = `Հարց ${currentIndex + 1} / ${questions.length}`;
  questionTitleEl.innerText = current.question;

  current.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.classList.add("option-btn");

    const letterSpan = document.createElement("span");
    letterSpan.classList.add("letter");
    letterSpan.innerText = letters[index];

    const textSpan = document.createElement("span");
    textSpan.classList.add("text");
    textSpan.innerText = answer.text;

    button.appendChild(letterSpan);
    button.appendChild(textSpan);

    if (answer.correct) {
      button.dataset.correct = "true";
    }
    button.addEventListener("click", selectAnswer);
    optionsListEl.appendChild(button);
  });

  startTimer();
}

function selectAnswer(e) {
  clearInterval(timerInterval);

  const selectedBtn = e.currentTarget;
  const isCorrect = selectedBtn.dataset.correct === "true";

  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("wrong");
  }

  Array.from(optionsListEl.children).forEach(btn => {
    if (btn.dataset.correct === "true") {
      btn.classList.add("correct");
    }
    btn.disabled = true;
  });

  nextBtn.classList.remove("hide");
}

nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  clearInterval(timerInterval);
  quizSection.classList.add("hide");
  resultSection.classList.remove("hide");
  scoreEl.innerText = score;
  totalEl.innerText = questions.length;
}

restartBtn.addEventListener("click", startQuiz);

startQuiz();