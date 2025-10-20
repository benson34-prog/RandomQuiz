const questionBtn = document.getElementById("questions-btn");
const questionContainer = document.getElementById("question-container");
const alertiEl = document.getElementById("alerti");

const ansContainer = document.getElementById("ans-container");

const questions = [
  {
    category: "History",
    question: "Whose death traumatised many Kenyans?",
    choices: ["Raila", "Jomo", "Mutuse"],
    answer: "Raila"
  },
  {
    category: "History",
    question: "Which African country was not colonised?",
    choices: ["Gambia", "Somalia", "Ethiopia"],
    answer: "Ethiopia"
  },
  {
    category: "History",
    question: "When did Kenya acquire independence?",
    choices: ["1924", "1985", "1964"],
    answer: "1964"
  },
  {
    category: "History",
    question: "Who colonised the people of Kenya?",
    choices: ["British", "Europeans", "Japan"],
    answer: "British",
    
  },{
      category: "History",
    question: "What is the chemical name of patassium?",
    choices: ["Na","Zn","K"],
    answer: "K"
  },
  {
      category: "History",
    question: "Why do you think people were allowed to enter the airport during the arrival of the body of Raila Odinga",
    choices: ["To honor him","It was a protest","It is a constitution requirement"],
    answer: "To honor him"
  },
  {
      category: "History",
    question: "Which of  these days is The most antisipated by the Kenyans?",
    choices: ["Monday","Friday","All days"],
    answer: "Friday"
  }
];
const congratulations=["🎉Congratulations!!You have gotten it right.","🎉Congratulations!You are genious","🎋INCREDIBLE"
  ,"🎋Congratulations we really appreciate.Benson says you are a genious person"
]

// Get random question
function getRandomQuestion(random) {
  let index = Math.floor(Math.random() * random.length);
  return random[index];
}
//Get random congratulations
function getRandomCongratulation(congrat){let indexx=Math.floor(Math.random()*congrat.length)
  return congrat[indexx];

}

questionBtn.addEventListener("click", () => {
 
  const randomQuestion = getRandomQuestion(questions);
  const quest = randomQuestion.question;
  const aniswa = randomQuestion.choices;
  const randomAnswer = randomQuestion.answer;
  const randomCongrat=getRandomQuestion(congratulations)

  // Add the HTML to page
  const ilHtml = `
    <ul>
      <li>${quest}</li>
      <ul>
        <li><input type="radio" name="an" value="${aniswa[0]}">${aniswa[0]}</li>
        <li><input type="radio" name="an" value="${aniswa[1]}">${aniswa[1]}</li>
        <li><input type="radio" name="an" value="${aniswa[2]}">${aniswa[2]}</li>
      </ul>
    </ul>
  `;

  questionContainer.innerHTML = ilHtml;

  // ✅ Attach listeners *after* inserting the HTML
  const radios = document.querySelectorAll('input[name="an"]');
  radios.forEach(radio => {
    radio.addEventListener('change', () => {alertiEl.style.display="block"
      
      if (radio.value === randomAnswer) {
        
        alertiEl.textContent=randomCongrat;
      
        alertiEl.classList.remove("wrong")
        alertiEl.classList.add("correct")
      } else {
        alertiEl.textContent = "❌ Try again!";
       alertiEl.classList.remove("correct");
       alertiEl.classList.add("wrong");
      }
    });
    alertiEl.textContent=""
    alertiEl.classList.remove("correct","wrong")
    alertiEl.classList.add("none")
  });
});
