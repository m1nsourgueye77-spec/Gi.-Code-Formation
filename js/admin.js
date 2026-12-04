document.addEventListener("DOMContentLoaded",()=>{
 const students=JSON.parse(localStorage.getItem("gicode_student")||"null");
 const certs=JSON.parse(localStorage.getItem("gicode_certificates")||"[]");
 const quizCount=students?.quiz||0;
 const set=(id,val)=>{const el=document.getElementById(id);if(el)el.textContent=val};
 set("adminStudents",students?1:0);set("adminRegistrations",students?1:0);set("adminQuizzes",quizCount);set("adminCertificates",students?.certificates||0);
 const st=document.getElementById("studentsTable");
 if(st)st.innerHTML=students?`<tr><td>${students.name}</td><td>${students.email}</td><td>${students.createdAt}</td></tr>`:`<tr><td colspan="3">Aucun élève local.</td></tr>`;
 const ct=document.getElementById("certificatesTable");
 if(ct)ct.innerHTML=certs.length?certs.map(c=>`<tr><td>${c.name}</td><td>${c.formation}</td><td>${c.id}</td><td>${c.date}</td></tr>`).join(""):`<tr><td colspan="4">Les certificats générés en PDF ne sont pas encore stockés dans une base serveur.</td></tr>`;
});