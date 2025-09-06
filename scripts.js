// Questions object with easy, medium, hard levels for HTML, CSS, JS
const questions = {
  html: {
    easy: [
      {
        question: "🌐 What does HTML stand for?",
        options: [
          "HyperText Markup Language",
          "Home Tool Markup Language",
          "Hyperlinks and Text Markup Language"
        ],
        answer: "HyperText Markup Language"
      },
      {
        question: "🌐 What is the correct HTML element for inserting a line break?",
        options: ["<break>", "<br>", "<lb>"],
        answer: "<br>"
      },
      {
        question: "🌐 Which tag is used to make text bold?",
        options: ["<strong>", "<b>", "Both of the above"],
        answer: "Both of the above"
      },
      {
        question: "🌐 HTML files have what file extension?",
        options: [".ht", ".html", ".htaccess"],
        answer: ".html"
      },
      {
        question: "🌐 Which attribute specifies an image file in an <img> tag?",
        options: ["src", "href", "alt"],
        answer: "src"
      }
    ],
    medium: [
      {
        question: "🌐 Which tag is used to define a table row?",
        options: ["<tr>", "<td>", "<th>"],
        answer: "<tr>"
      },
      {
        question: "🌐 What is the correct way to create an email link?",
        options: [
          "<a href='mailto:someone@example.com'>Email</a>",
          "<mail href='someone@example.com'>Email</mail>",
          "<a href='email@example.com'>Email</a>"
        ],
        answer: "<a href='mailto:someone@example.com'>Email</a>"
      },
      {
        question: "🌐 Which tag is used to define a list item?",
        options: ["<ul>", "<li>", "<ol>"],
        answer: "<li>"
      },
      {
        question: "🌐 The <head> tag contains:",
        options: ["Page content", "Metadata", "Styles"],
        answer: "Metadata"
      },
      {
        question: "🌐 What is the correct HTML for adding a background color?",
        options: [
          "<body style='background-color:yellow;'>",
          "<background>yellow</background>",
          "<body bg='yellow'>"
        ],
        answer: "<body style='background-color:yellow;'>"
      }
    ],
    hard: [
      {
        question: "🌐 What does the 'download' attribute in <a> tag do?",
        options: [
          "Opens the file in new tab",
          "Forces file download",
          "Encrypts the file"
        ],
        answer: "Forces file download"
      },
      {
        question: "🌐 Which HTML element defines navigation links?",
        options: ["<nav>", "<section>", "<link>"],
        answer: "<nav>"
      },
      {
        question: "🌐 What does the <meta charset='UTF-8'> do?",
        options: [
          "Sets content type",
          "Defines character encoding",
          "Links external styles"
        ],
        answer: "Defines character encoding"
      },
      {
        question: "🌐 Which tag is used to embed video content?",
        options: ["<media>", "<video>", "<vid>"],
        answer: "<video>"
      },
      {
        question: "🌐 What's the semantic HTML tag for main content?",
        options: ["<body>", "<section>", "<main>"],
        answer: "<main>"
      }
    ]
  },

  css: {
    easy: [
      {
        question: "🎨 What does CSS stand for?",
        options: [
          "Cascading Style Sheets",
          "Creative Style System",
          "Computer Style Syntax"
        ],
        answer: "Cascading Style Sheets"
      },
      {
        question: "🎨 Which property changes the text color?",
        options: ["color", "text-color", "font-color"],
        answer: "color"
      },
      {
        question: "🎨 What property controls text size?",
        options: ["font-size", "text-size", "font-style"],
        answer: "font-size"
      },
      {
        question: "🎨 Which property is used for background color?",
        options: ["bgcolor", "background", "background-color"],
        answer: "background-color"
      },
      {
        question: "🎨 How do you select an element with class 'box'?",
        options: [".box", "#box", "box"],
        answer: ".box"
      }
    ],
    medium: [
      {
        question: "🎨 How do you make an element use Flexbox?",
        options: [
          "position: flex;",
          "layout: flex;",
          "display: flex;"
        ],
        answer: "display: flex;"
      },
      {
        question: "🎨 What is the default position value of an HTML element?",
        options: ["static", "relative", "absolute"],
        answer: "static"
      },
      {
        question: "🎨 What property is used to change the font?",
        options: ["font-family", "font-type", "font-style"],
        answer: "font-family"
      },
      {
        question: "🎨 How do you center text horizontally?",
        options: ["text-align: center;", "align: center;", "center-text: true;"],
        answer: "text-align: center;"
      },
      {
        question: "🎨 Which property adds space inside an element?",
        options: ["margin", "border", "padding"],
        answer: "padding"
      }
    ],
    hard: [
      {
        question: "🎨 What CSS function is used to apply a gradient?",
        options: ["gradient()", "color-gradient()", "linear-gradient()"],
        answer: "linear-gradient()"
      },
      {
        question: "🎨 What pseudo-class targets the first child?",
        options: [":first", ":first-child", ":child(1)"],
        answer: ":first-child"
      },
      {
        question: "🎨 Which unit is relative to the root element?",
        options: ["em", "rem", "%"],
        answer: "rem"
      },
      {
        question: "🎨 What is the z-index used for?",
        options: ["To apply zoom", "To control stack order", "To add blur"],
        answer: "To control stack order"
      },
      {
        question: "🎨 What does `calc()` do in CSS?",
        options: [
          "Performs math operations",
          "Adds padding",
          "Selects elements"
        ],
        answer: "Performs math operations"
      }
    ]
  },

  javascript: {
    easy: [
      {
        question: "⚙️ What is JavaScript mainly used for?",
        options: ["Styling websites", "Making websites interactive", "Storing data"],
        answer: "Making websites interactive"
      },
      {
        question: "⚙️ How do you write 'Hello' in an alert box?",
        options: [
          "alert('Hello');",
          "msg('Hello');",
          "message('Hello');"
        ],
        answer: "alert('Hello');"
      },
      {
        question: "⚙️ What symbol is used for comments in JavaScript?",
        options: ["//", "#", "/* */"],
        answer: "//"
      },
      {
        question: "⚙️ What keyword declares a variable?",
        options: ["var", "let", "Both of the above"],
        answer: "Both of the above"
      },
      {
        question: "⚙️ What will `typeof 'hello'` return?",
        options: ["string", "text", "character"],
        answer: "string"
      }
    ],
    medium: [
      {
        question: "⚙️ How do you define a function in JavaScript?",
        options: [
          "function = myFunc() {}",
          "function myFunc() {}",
          "def myFunc() {}"
        ],
        answer: "function myFunc() {}"
      },
      {
        question: "⚙️ Which of these is NOT a JavaScript data type?",
        options: ["Boolean", "Float", "Undefined"],
        answer: "Float"
      },
      {
        question: "⚙️ What does `===` mean in JavaScript?",
        options: [
          "Assignment operator",
          "Comparison without type coercion",
          "Comparison with type coercion"
        ],
        answer: "Comparison without type coercion"
      },
      {
        question: "⚙️ Which method converts a string to a number?",
        options: ["parseInt()", "parse()", "stringToNumber()"],
        answer: "parseInt()"
      },
      {
        question: "⚙️ How do you access the first element in an array?",
        options: ["arr[0]", "arr.first()", "arr.get(0)"],
        answer: "arr[0]"
      }
    ],
    hard: [
      {
        question: "⚙️ What is a closure in JavaScript?",
        options: [
          "A function bundled with its lexical scope",
          "A method to close an object",
          "An event listener"
        ],
        answer: "A function bundled with its lexical scope"
      },
      {
        question: "⚙️ What is the output of `typeof NaN`?",
        options: ["number", "NaN", "undefined"],
        answer: "number"
      },
      {
        question: "⚙️ Which method is used to debounce a function?",
        options: [
          "setTimeout()",
          "clearTimeout()",
          "Implement manually with setTimeout and clearTimeout"
        ],
        answer: "Implement manually with setTimeout and clearTimeout"
      },
      {
        question: "⚙️ What is the event loop in JavaScript?",
        options: [
          "A queue to handle asynchronous callbacks",
          "A looping statement",
          "A debugger tool"
        ],
        answer: "A queue to handle asynchronous callbacks"
      },
      {
        question: "⚙️ Which of the following is NOT a JavaScript framework?",
        options: ["React", "Angular", "Django"],
        answer: "Django"
      }
    ]
  }
};

// DOM Elements
const startBtn = document.getElementById('start-btn');
const categorySelect = document.getElementById('category-select');
const difficultySelect = document.getElementById('difficulty-select');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const resultScreen = document.getElementById('result-screen');
const scoreText = document.getElementById('score-text');

// Quiz state
let currentCategory = '';
let currentDifficulty = '';
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < currentQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function startQuiz() {
  currentCategory = categorySelect.value;
  currentDifficulty = difficultySelect.value;

  if (!currentCategory || !currentDifficulty) {
    alert('Please select both category and difficulty to start the quiz!');
    return;
  }

  currentQuestions = questions[currentCategory][currentDifficulty];
  currentQuestions = shuffleArray(currentQuestions);

  currentQuestionIndex = 0;
  score = 0;

  startScreen.classList.remove('active');
  quizScreen.classList.add('active');
  resultScreen.classList.remove('active');

  showQuestion();
}

function showQuestion() {
  resetState();

  const currentQ = currentQuestions[currentQuestionIndex];
  questionEl.textContent = currentQ.question;

  currentQ.options.forEach(option => {
    const button = document.createElement('button');
    button.textContent = option;
    button.classList.add('option-btn');
    button.type = "button";
    button.addEventListener('click', () => selectOption(button, currentQ.answer));
    optionsEl.appendChild(button);
  });
}

function resetState() {
  nextBtn.disabled = true;
  while (optionsEl.firstChild) {
    optionsEl.removeChild(optionsEl.firstChild);
  }
}

function selectOption(selectedBtn, correctAnswer) {
  const buttons = optionsEl.querySelectorAll('button');
  buttons.forEach(button => {
    button.disabled = true;
    if (button.textContent === correctAnswer) {
      button.classList.add('correct');
    }
  });

  if (selectedBtn.textContent === correctAnswer) {
    score++;
    selectedBtn.classList.add('correct');
  } else {
    selectedBtn.classList.add('wrong');
  }

  nextBtn.disabled = false;
}

function showResult() {
  quizScreen.classList.remove('active');
  resultScreen.classList.add('active');
  scoreText.textContent = `Your Score: ${score} / ${currentQuestions.length}`;
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
  // Restart button event listener
const restartBtn = document.getElementById('restart-btn');

restartBtn.addEventListener('click', () => {
  // Show start screen again
  startScreen.classList.add('active');
  quizScreen.classList.remove('active');
  resultScreen.classList.remove('active');

  // Reset quiz state
  currentQuestions = [];
  currentQuestionIndex = 0;
  score = 0;

  // Reset dropdown selections (optional)
  categorySelect.selectedIndex = 0;
  difficultySelect.selectedIndex = 0;
});

}
