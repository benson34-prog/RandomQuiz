const questionBtn = document.getElementById("questions-btn");
const questionContainer = document.getElementById("question-container");
const alertiEl = document.getElementById("alerti");

const ansContainer = document.getElementById("ans-container");
const countRight=document.getElementById("count-right")
const countLeft=document.getElementById("count-left")
const count1=document.getElementById("count1")
const count2=document.getElementById("count2")

const questions = [
  {
    category: "History",
    question: "Whose death traumatised many Kenyans?",
    choices: ["Raila", "Jomo", "Mutuse"],
    answer: "Raila",
    wrong:["Jomo","Mutuse"],
    errorOption:"Wrong!!Think Of it as an event that has happenned resently in Kemya.",
    description:`<h2>Very nice of you</h2><p>This sounds crazy,but yes,there you are.The death of Raila Amolo Odinga 
    brought about many concerns in Kenya.And based on the reactions that came from the Netizens and citizens in Kenya this
    implied properly that his death traumatised many.His death not only traumatised Kenyans but also 
    the sarrounding countries</p>`
  },
  {
    category: "History",
    question: "Which African country was not colonised?",
    choices: ["Gambia", "Somalia", "Ethiopia"],
    answer: "Ethiopia",
    wrong:["Gambia","Somalia"],
    errorOption:"Wrong!Think of it as a Country in East Africa.",
    description:`<h2>No description Found</h2`
  },
  {
    category: "History",
    question: "When did Kenya acquire independence?",
    choices: ["1924", "1985", "1964"],
    answer: "1964",
    wrong:["1965","1924"],
    errorOption:"Wrong!Think of it as the time people of Kenya gained their Self-Independence.",
    description:`<h2>You are right</h2><p>1964 is the time the democratic republic of Kenya
    Gained their self independence after a long critism and colonism of the whites.This is the 
    time when the people of Kenya started beating their chest that Kenya is my Country<p>`
  },
  {
    category: "History",
    question: "Who colonised the people of Kenya?",
    choices: ["British", "Europeans", "Japan"],
    answer: "British",
    wrong:["Europeans","Japan"],
    errorOption:"Wrong!Think of it as the People who traumatised Kenyans.",
    description:`<h2>You got it Right</h2><p>During the colonial period,the people of Kenya were under
    British rule.The Britains used indirect rule in Kenya to administer the country.Local chiefs and 
    Headmen acted upon the instructions of the British rule.It is Good to know that some places and Regions
    in Kenya <b>Direct rule</b> was used</p>`
    
  },{
      category: "History",
    question: "What is the chemical name of patassium?",
    choices: ["Na","Zn","K"],
    answer: "K",
    wrong:["Na","Zn"],
    erroOption:"Think of it as a group 1 Element.",
    description:`<h2>Very Good</h2>The chemcal Name for Potassium is <b>K</b>.Potassium is one of the group
    1 elements.Based on chemistry?Potassium has got several characteristics and thus I recommend for you to go 
    and look for of those characteristics.For example the hissing dound when emersed in water</p>`
  },
  {
      category: "History",
    question: "Why do you think people were allowed to enter the airport during the arrival of the body of Raila Odinga",
    choices: ["To honor him","It was a protest","It is a constitution requirement"],
    answer: "To honor him",
    wrong:["It was a protest","It is a constitution requirement"],
    errorOption:"Think of it as Something that has never happenned in Kenya and even in the world.",
    description:`<h2>Yes there you are</h2><p>During the arrival of Raila Odinga cadaver,it seems that many activities in
    Kenya were paralised just for the purpose of welcominhg it.People flew to Kasarani, others to parliament and yes
    Others to the Jomo Kenyatta International Airport where they did something that was never had been 
    experienced not only in Kenya but also in the Entire world.So yes you got it right,the reason this was allowed 
    is to just honer him</p>`
  },
  {
      category: "History",
    question: "Which of  these days is The most antisipated by the Kenyans?",
    choices: ["Monday","Friday","All days"],
    answer: "Friday",
    wrong:["Monday","All days"],
    errorOption:"Wrong!Think of it as a recreational day.Sort of.",
    description:`<h2>Yes its Friday🤣</h2><p>Kenyans have been observed to be really very keen when it comes 
    to days.Kenyans have each day for specific purpose ,weekdays being considered as working days to them but
    also the most boring days.Altjough those weekdays are boring ,friday is considered not to be.This is because
    Kenyans are entering the weekend.SIKU ZA SHEREHE,as they say.</p>`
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
  const error=randomQuestion.errorOption
  const description=randomQuestion.description;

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

function workCount(button){let text=count1.textContent;
  let parts=text.split(" ")
  let numbers=Number(parts[1]);
if(numbers<500){numbers +=1;}
count1.textContent=`Right: ${numbers}`}


function workCount1(butto){let text=count2.textContent;
  let parts=text.split(" ")
  let numbers=Number(parts[1]);
if(numbers<500){numbers +=1;}
count2.textContent=`Wrong: ${numbers}`}



  // ✅ Attach listeners *after* inserting the HTML
  const radios = document.querySelectorAll('input[name="an"]');
  radios.forEach(radio => {
    radio.addEventListener('change', () => {alertiEl.style.display="block"
      
      if (radio.value ===randomAnswer) {
        
        alertiEl.textContent=randomCongrat;
      
        alertiEl.classList.remove("wrong")
        alertiEl.classList.add("correct")
         questionContainer.innerHTML=description;
         questionContainer.classList.add("right")
         workCount(countRight)
      } else{
        alertiEl.textContent = error;
       alertiEl.classList.remove("correct");
       alertiEl.classList.add("wrong");
       questionContainer.textContent="please request another question and answer it correctly🤪"
       questionContainer.classList.add("errat")
       workCount1(countLeft)
      }
      
    });
    alertiEl.textContent=""
    alertiEl.classList.remove("correct","wrong")
    alertiEl.classList.add("none")
        questionContainer.classList.remove("errat")
         questionContainer.classList.remove("right")
  });
});
