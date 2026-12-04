const AUTH_KEY="gicode_student";
function getStudent(){try{return JSON.parse(localStorage.getItem(AUTH_KEY)||"null")}catch{return null}}
function saveStudent(student){localStorage.setItem(AUTH_KEY,JSON.stringify(student))}
function ensureStudent(){
  let student=getStudent();
  if(!student){
    student={id:"GIC-"+Date.now().toString().slice(-6),name:"Apprenant Gi.Code",email:"demo@gicode.local",progress:0,quiz:0,certificates:0,createdAt:new Date().toLocaleDateString("fr-FR")};
    saveStudent(student);
  }
  return student;
}
document.addEventListener("DOMContentLoaded",()=>{
 const form=document.getElementById("loginForm");
 if(form){
  form.addEventListener("submit",e=>{
   e.preventDefault();
   const user=document.getElementById("loginUser").value.trim();
   if(!user)return;
   const student=ensureStudent();
   student.email=user; student.name=user.includes("@")?user.split("@")[0]:"Apprenant Gi.Code";
   saveStudent(student);
   document.getElementById("loginMessage").textContent="Connexion réussie. Redirection…";
   setTimeout(()=>location.href="eleve.html",500);
  });
 }
 const name=document.getElementById("studentName");
 if(name){
  const s=ensureStudent();
  name.textContent=`Bonjour ${s.name}`;
  document.getElementById("progressValue").textContent=`${s.progress||0}%`;
  document.getElementById("quizValue").textContent=s.quiz||0;
  document.getElementById("certValue").textContent=s.certificates||0;
  document.getElementById("progressBar").style.width=`${s.progress||0}%`;
  document.getElementById("progressText").textContent=`${s.progress||0}% du parcours complété.`;
 }
});