//DOM Element
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan =  document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton= document.getElementById("restart-btn");
const progressBar= document.getElementById("progress");

const quizQuestions = [

    {
        question:"What is the capital of france",
        answers:[
             { text:"London", correct: false},
            { text:"Berlin", correct: false},
            { text:"Paris", correct: true},
            { text:"Madrid", correct: false},
        ],
    },
    
    {
        question:"Where was Jesus borne",
        answers:[
             { text:"Bethlehem", correct: true},
            { text:"Jerusalem", correct: false},
            { text:"Isriel", correct: false},
            { text:"Egypt", correct: false},
        ],
    },
    
    {
        question:"Who is the son of God",
        answers:[
             { text:"Moses", correct: false},
            { text:"Joseph", correct: false},
            { text:"Samson", correct: false},
            { text:"Jesus", correct: true},
        ],
    },
    
    {
        question:"what is formular to calculate distance",
        answers:[
             { text:"F*d", correct: false},
            { text:"Fhs", correct: false},
            { text:"L*W", correct: true},
            { text:"a^2 + b^2 + c", correct: false},
        ],
    },
    
    {
        question:"What is the square-root of 25",
        answers:[
             { text:"2", correct: false},
            { text:"5", correct: true},
            { text:"7", correct: false},
            { text:"9", correct: false},
        ],
    },
    
    {
        question:"Who is the president of Cameroon",
        answers:[
             { text:"Paul Biya", correct: true},
            { text:"Mark Tamfu", correct: false},
            { text:"Mbong", correct: false},
            { text:"Bro-Code", correct: false},
        ],
    },
    {
        question:"Who is the first president of Cameroon",
        answers:[
             { text:"Paul Biya", correct: false},
            { text:"Amadou ahidjou", correct: true},
            { text:"Enerstine Lea", correct: false},
            { text:"Afanyu Emmanuel", correct: false},
        ],
    },
    {
        question:"1 + 2 * 3 - 4",
        answers:[
             { text:"5", correct: false},
            { text:"-3", correct: false},
            { text:"6", correct: false},
            { text:"4", correct: true},
        ],
    },
    {
        question:"How does the start of cameroon national anthem looks like",
        answers:[
             { text:"Kasongo ye ye", correct: false},
            { text:"Oh Cameroon thou ", correct: true},
            { text:"cameroon a peaseful land", correct: false},
            { text:"land of promise", correct: false},
        ],
    },
    {
        question:"What was the first capital of Cameroon",
        answers:[
             { text:"Bamenda", correct: false},
            { text:"Yaounde", correct: false},
            { text:"Douala", correct: false},
            { text:"Buea", correct: true},
        ],
    },
    
     {
        question:"what is the real name of spider-man",
        answers:[
             { text:"John Doe", correct: false},
            { text:"Captain Jack", correct: false},
            { text:"Peter Parker", correct: true},
            { text:"Deh boi", correct: false},
        ],
    },
     {
        question:"What is the SI unit of meters",
        answers:[
             { text:"m/s", correct: true},
            { text:"W", correct: false},
            { text:"J", correct: false},
            { text:"F", correct: false},
        ],
    },
    
     {
        question:"what is the defination of energy",
        answers:[
             { text:"The ability to work", correct: true},
            { text:"a pus or a pull", correct: false},
            { text:"aork done per unit time", correct: false},
            { text:"a distance moved in the direction of the force", correct: true},
        ],
    },
    
];

//Quiz state vars
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

//ADD event listeners
startButton.addEventListener("click", startQuiz)
restartButton.addEventListener("click", restartQuiz)

function startQuiz(){
    
    //restaret vars
   currentQuestionIndex =0;
   score = 0;
   scoreSpan.textContent =0;

   startScreen.classList.remove("active");
   quizScreen.classList.add("active");
   showQuestion()  
}
function  showQuestion() {
answersDisabled = false

const currentQuestion = quizQuestions[currentQuestionIndex]
currentQuestionSpan.textContent = currentQuestionIndex + 1;

const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
progressBar.style.width = progressPercent + "%"

questionText.textContent = currentQuestion.question
// Todo: explain this in a second
answersContainer .innerHTML = "";
currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button")
    button.textContent = answer.text ;
    button.classList.add("answer-btn")

    button.dataset.correct = answer.correct

    button.addEventListener("click", selectAnswer)
    answersContainer.appendChild(button)
});

}

function selectAnswer(event){
   // optimization check
   if(answersDisabled) return 
    answersDisabled =  true
    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true"

    Array.from(answersContainer.children).forEach((button) =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct")
        }
        else if(button === selectedButton){
            button.classList.add("incorrect")
        }
    });
    if(isCorrect){
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() => {
        currentQuestionIndex++;
        //check if there are more questions or quiz is over
        if(currentQuestionIndex < quizQuestions.length)
        {
            showQuestion()
        }
        else{
            showResults()
        }
    }, 1000)

}
function showResults(){
    quizScreen.classList.remove("active")
    resultScreen.classList.add("active")

    finalScoreSpan.textContent = score ;
    const percentage = ((score/quizQuestions.length)*100)

    if(percentage === 100)
    {
        resultMessage.textContent = "Perfect You're a genius!";
    }
   else if(percentage >= 80)
    {
        resultMessage.textContent = "Great job! You know your stuff";
    }
   else if(percentage >= 60)
    {
        resultMessage.textContent = "Good effort! Keep Learning!";
    }
   else if(percentage >= 40)
    {
        resultMessage.textContent = "Not bad! Try again to improve!";
    }
    else
    {
        resultMessage.textContent = "Keep studying! You'll get better"
    }

}

function restartQuiz(){
    resultScreen.classList.remove("active")

    startQuiz()
}