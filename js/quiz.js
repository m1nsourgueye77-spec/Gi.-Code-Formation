const ANSWERS={q1:"HTML",q2:"Excel",q3:"style",q4:"instruction",q5:"PowerPoint"};
document.addEventListener("DOMContentLoaded",()=>{
 const form=document.getElementById("quizForm"); if(!form)return;
 form.addEventListener("submit",e=>{
  e.preventDefault(); let score=0;
  Object.entries(ANSWERS).forEach(([q,a])=>{const v=document.querySelector(`input[name="${q}"]:checked`);if(v?.value===a)score++;});
  const pct=Math.round(score/5*100);
  document.getElementById("quizResult").innerHTML=`<div class="quiz-result"><strong>Résultat : ${score}/5 — ${pct}/100</strong><p>${pct>=70?"Quiz validé. Bravo !":"Continuez à pratiquer puis recommencez."}</p></div>`;
  try{const s=JSON.parse(localStorage.getItem("gicode_student")||"null");if(s){s.quiz=(s.quiz||0)+1;s.progress=Math.max(s.progress||0,Math.min(100,pct));localStorage.setItem("gicode_student",JSON.stringify(s));}}catch{}
 });
});