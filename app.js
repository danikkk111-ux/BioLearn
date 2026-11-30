const pages = ["beranda","materi","eksplorasi","video","kuis"];
function showPage(){
  const requested=location.hash.replace("#","")||"beranda";
  const page=pages.includes(requested)?requested:"beranda";
  document.querySelectorAll(".page").forEach(el=>el.classList.toggle("active",el.id===page));
  document.querySelectorAll("[data-nav]").forEach(el=>el.classList.toggle("active",el.dataset.nav===page));
  window.scrollTo({top:0,behavior:"smooth"});
}
window.addEventListener("hashchange",showPage); showPage();

const organelles=[
 ["Inti sel (nukleus)","Mengatur berbagai aktivitas sel dan menyimpan sebagian besar materi genetik (DNA)."],
 ["Mitokondria","Tempat utama respirasi seluler yang menghasilkan ATP sebagai sumber energi bagi aktivitas sel."],
 ["Ribosom","Tempat sintesis protein atau pembentukan protein."],
 ["Badan Golgi","Memodifikasi, mengemas, dan mendistribusikan protein serta lipid."],
 ["Retikulum endoplasma kasar","Memiliki ribosom pada permukaannya dan berperan dalam sintesis serta pemrosesan protein."],
 ["Retikulum endoplasma halus","Berperan dalam sintesis lipid dan detoksifikasi zat tertentu."],
 ["Kloroplas","Tempat berlangsungnya fotosintesis pada tumbuhan dan alga; mengandung klorofil."],
 ["Vakuola","Tempat penyimpanan air, zat terlarut, dan berbagai senyawa. Vakuola sentral tumbuhan membantu menjaga tekanan turgor."],
 ["Dinding sel","Memberikan bentuk, perlindungan, dan dukungan mekanis pada sel tumbuhan."],
 ["Membran sel","Pembatas sel yang bersifat selektif permeabel dan mengatur keluar masuknya zat."]
];
const grid=document.getElementById("organelGrid");
organelles.forEach((item,i)=>{
 const btn=document.createElement("button");btn.className="organel-btn";btn.textContent=item[0];btn.type="button";
 btn.addEventListener("click",()=>{
  document.querySelectorAll(".organel-btn").forEach(x=>x.classList.remove("selected"));btn.classList.add("selected");
  document.getElementById("organelDetail").innerHTML=`<b>${item[0]}</b><p>${item[1]}</p>`;
 });grid.appendChild(btn);
});
const questions=[
 {topic:"KONSEP SEL",q:"Apa yang dimaksud dengan sel?",o:["Unit terkecil penyusun dan pelaksana fungsi kehidupan","Organ terbesar dalam tubuh","Kumpulan organ yang bekerja sama","Cairan di dalam tubuh"],a:0,e:"Sel merupakan unit struktural dan fungsional terkecil makhluk hidup."},
 {topic:"ORGANEL SEL",q:"Organel yang menjadi tempat utama respirasi seluler adalah ...",o:["Ribosom","Mitokondria","Badan Golgi","Vakuola"],a:1,e:"Mitokondria berperan dalam respirasi seluler untuk menghasilkan ATP."},
 {topic:"SINTESIS PROTEIN",q:"Di manakah proses sintesis protein berlangsung?",o:["Lisosom","Kloroplas","Ribosom","Vakuola"],a:2,e:"Ribosom merupakan tempat sintesis protein."},
 {topic:"SEL TUMBUHAN",q:"Organel yang berperan dalam fotosintesis adalah ...",o:["Mitokondria","Kloroplas","Badan Golgi","Nukleus"],a:1,e:"Kloroplas mengandung klorofil yang berperan menangkap energi cahaya."},
 {topic:"MEMBRAN SEL",q:"Apa fungsi utama membran sel?",o:["Menyimpan seluruh DNA","Menghasilkan cahaya","Mengatur keluar masuknya zat","Membentuk dinding sel"],a:2,e:"Membran sel bersifat selektif permeabel sehingga mengatur pertukaran zat."}
];
let qIndex=0,score=0,answered=false;
const $=id=>document.getElementById(id);
function startQuiz(){qIndex=0;score=0;$("quizStart").hidden=true;$("quizResult").hidden=true;$("quizPlay").hidden=false;renderQuestion();}
function renderQuestion(){
 answered=false;const q=questions[qIndex];$("questionCount").textContent=`Soal ${qIndex+1} dari ${questions.length}`;$("currentScore").textContent=`Skor: ${score}`;$("progressBar").style.width=`${qIndex/questions.length*100}%`;$("questionTopic").textContent=q.topic;$("questionText").textContent=q.q;$("feedback").textContent="";$("nextQuestion").hidden=true;$("answerOptions").innerHTML="";
 q.o.forEach((option,i)=>{const b=document.createElement("button");b.className="answer";b.textContent=`${String.fromCharCode(65+i)}. ${option}`;b.addEventListener("click",()=>answerQuestion(i));$("answerOptions").appendChild(b);});
}
function answerQuestion(choice){
 if(answered)return;answered=true;const q=questions[qIndex];const buttons=[...$("answerOptions").children];
 buttons.forEach((b,i)=>{b.disabled=true;if(i===q.a)b.classList.add("correct");if(i===choice&&choice!==q.a)b.classList.add("wrong");});
 if(choice===q.a){score+=20;$("feedback").textContent=`✓ Benar! ${q.e}`;$("feedback").style.color="#21834d";}
 else{$("feedback").textContent=`Belum tepat. ${q.e}`;$("feedback").style.color="#a65c4c";}
 $("currentScore").textContent=`Skor: ${score}`;$("nextQuestion").textContent=qIndex===questions.length-1?"Lihat hasil":"Soal berikutnya →";$("nextQuestion").hidden=false;
}
function nextQuestion(){qIndex++;if(qIndex>=questions.length){$("quizPlay").hidden=true;$("quizResult").hidden=false;$("finalScore").textContent=`${score}/100`;$("finalMessage").textContent=score>=80?"Hebat! Pemahamanmu sangat baik.":score>=60?"Bagus! Terus tingkatkan pemahamanmu.":"Tetap semangat! Pelajari kembali materi dan coba lagi.";}else renderQuestion();}
$("startQuiz").addEventListener("click",startQuiz);$("retryQuiz").addEventListener("click",startQuiz);$("nextQuestion").addEventListener("click",nextQuestion);

// Install prompt: available in supported browsers after the app meets PWA requirements.
let deferredPrompt;
const installBtn=$("installBtn");
window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();deferredPrompt=event;installBtn.hidden=false;});
installBtn.addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;installBtn.hidden=true;});
window.addEventListener("appinstalled",()=>{installBtn.hidden=true;});

// Register offline cache service worker on secure origins (HTTPS or localhost).
if("serviceWorker" in navigator && (location.protocol==="https:"||location.hostname==="localhost")){
 window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(err=>console.log("Service worker:",err)));
}
