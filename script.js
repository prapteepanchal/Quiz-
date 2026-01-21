//1> data: this is our "database" of questions
const question=[
	{
		question: "which language runs in a web brawser?",
		answer:[
			{text: "Java", correct: false},
			{text: "C", correct: false},
			{text: "JavaScript", correct: true}
		]
	},
	{
		question: "What does CSS stand for?",
		answer: [
			{text: "Computing Style Sheet", correct:false},
			{text: "Cascading Style Sheet", correct:true},
			{text: "Creative Style Sheet", correct:false}
		]
	},
	{
		question:"Which HTML tag is used to link a JavaScript file?",
		answer:[
			{text: "<js>", correct: false},
			{text: "<script>", correct: true},
			{text: "<javascript>", correct: false}
		]
	}
];
//2. SELECTION: grabbing element from the HTML (The DOM)
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-button");
const nextButton = document.getElementById("next-btn");

//3. STATE: Variables that track the progress of the game 
let currentQuestionIndex=0;
let score=0;

//4. START: the function that initilizes the quiz 
function startQuiz(){
	currentQuestionIndex=0;
	score=0;
	nextButton.innerText="Next Question"; 
	showQuestion();
}

//5. DISPLAY: this renders the question and answer buttons 
funtion showQuestion() {
	resetState();
	let currentQuestion=question[currentQuestionIndex];
	questionElement.innerText=currentQuestion.question;

	currentQuestion.answer.forEach(answer=> {
		const button=document.createElement("Button");
		button.innerText=answer.text;
		button.classList.add("btn");
	if (answer.correct) {
		button.dataset.correct=answer.correct;
	}
	button.addEventListener("click",selectAnswer);
	answerButtons.appendChild(button);
	});
}
 //6. RESET: clean the ui before showing  new question
function resetState() {
	nextButton.style.display="none";
	while(answerButton.firstChild) {
		answerButtons.removeChild(answerButton.firstChild);
	}
}
//7. LOGIC: what happens when a user clicks an answer 
function selectAnswer(e) {
	const selectedBtn=e.target;
	const isCorrect=selectedBtn.dataset.correct==="true";

	if(isCorrect) {
		selectedBtn.style.backgroundColor="#9aeabc";
		
		score++;
	} else{
		selectedBtn.style.backgroundColor="#ff9393";
	}
	Array.from(answerButtons.children).forEach(button => {
		button.disabled=true;
		if(button.dataset.correct==="true"){
			button.style.backgroundColor="#9aeabc";
	}
});
	nextButton.style.display="block";
}
//8. NAVIGATION: moving forward or finishing the quiz
nextButton.addEventListener("click",() => {
	currentQuestionIndex++;
	if(currentQuestionIndex < question.length){
		showQuestion();
	}else{
		questionElement.innerText='Quiz Finished! Your Score:
${score}/${questions.length}`;
		resetState();
		nextButton.innerText="Play Again";
		nextButton.style.display="block";
		nextButton.onClick=()=>{location.reload();};
	}
});
StartQuiz();

				
