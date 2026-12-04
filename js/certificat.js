document.addEventListener("DOMContentLoaded",()=>{
 const d=document.getElementById("certDate"); if(d)d.value=new Date().toISOString().slice(0,10);
 document.getElementById("certificateForm")?.addEventListener("submit",e=>{
  e.preventDefault();
  const name=document.getElementById("certName").value.trim(), formation=document.getElementById("certFormation").value.trim(), date=document.getElementById("certDate").value;
  const id="GIC-CERT-"+new Date().getFullYear()+"-"+Math.random().toString(36).slice(2,8).toUpperCase();
  const {jsPDF}=window.jspdf; const pdf=new jsPDF("landscape","mm","a4");
  pdf.setFillColor(7,26,43);pdf.rect(0,0,297,210,"F");
  pdf.setDrawColor(212,175,55);pdf.setLineWidth(2);pdf.rect(10,10,277,190);
  pdf.setTextColor(212,175,55);pdf.setFont("helvetica","bold");pdf.setFontSize(28);pdf.text("GI.CODE FORMATION",148.5,45,{align:"center"});
  pdf.setTextColor(255,255,255);pdf.setFontSize(12);pdf.text("CERTIFICAT DE FORMATION",148.5,65,{align:"center"});
  pdf.setFontSize(24);pdf.text(name,148.5,92,{align:"center"});
  pdf.setFontSize(14);pdf.setTextColor(210,220,228);pdf.text("a suivi avec succès le parcours :",148.5,108,{align:"center"});
  pdf.setTextColor(212,175,55);pdf.setFontSize(20);pdf.text(formation,148.5,125,{align:"center"});
  pdf.setTextColor(255,255,255);pdf.setFontSize(11);pdf.text(`Délivré le ${new Date(date).toLocaleDateString("fr-FR")} • N° ${id}`,148.5,151,{align:"center"});
  pdf.setFontSize(10);pdf.text("Compétences Digitales • Innovation • Impact",148.5,175,{align:"center"});
  pdf.save(`${id}.pdf`);
  document.getElementById("certMessage").textContent=`Certificat ${id} généré.`;
  try{const s=JSON.parse(localStorage.getItem("gicode_student")||"null");if(s){s.certificates=(s.certificates||0)+1;s.progress=100;localStorage.setItem("gicode_student",JSON.stringify(s));}}catch{}
 });
});