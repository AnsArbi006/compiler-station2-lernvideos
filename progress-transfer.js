'use strict';
(() => {
 const VIDEO='compiler-station2-completed-v1', QUIZ='compiler-station2-quiz-v1';
 const validVideos=new Set([6,8,9].flatMap((n,l)=>Array.from({length:n},(_,i)=>`${l+1}-${i+1}`)));
 const validQuestions=new Set(Array.from({length:45},(_,i)=>'q'+String(i+1).padStart(2,'0')));
 const statuses=new Set(['correct','wrong','revealed','self-correct','review']);
 const message=text=>document.querySelectorAll('[data-progress-status]').forEach(n=>n.textContent=text);
 function cleanQuiz(value){
  if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Ungültiger Übungsstand.');
  const result={};for(const [id,row] of Object.entries(value)){
   if(!validQuestions.has(id))continue;
   if(!row||typeof row!=='object'||(row.status!==undefined&&!statuses.has(row.status)))throw Error('Ungültige Aufgabenantwort.');
   if(!(typeof row.answer==='string'&&row.answer.length<=30000||Array.isArray(row.answer)&&row.answer.length<=20&&row.answer.every(n=>Number.isInteger(n)&&n>=0&&n<20)))throw Error('Ungültiges Antwortformat.');
   result[id]={answer:row.answer,updatedAt:Number.isFinite(row.updatedAt)&&row.updatedAt>=0?Math.min(row.updatedAt,Date.now()):0};
   if(row.status)result[id].status=row.status;
  }return result;
 }
 document.querySelectorAll('[data-progress-export]').forEach(button=>button.onclick=()=>{
  try{const data={format:'compiler-station2-progress',version:1,exportedAt:new Date().toISOString(),videos:JSON.parse(localStorage.getItem(VIDEO)||'[]'),quiz:JSON.parse(localStorage.getItem(QUIZ)||'{}')};
   const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='compiler-lernstand.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);message('Lernstand exportiert. Übertrage die JSON-Datei auf dein anderes Gerät und importiere sie dort.');
  }catch{message('Der Lernstand konnte nicht exportiert werden. Bitte prüfe, ob Browser-Speicher erlaubt ist.');}
 });
 document.querySelectorAll('[data-progress-import]').forEach(input=>input.onchange=async()=>{
  const file=input.files[0];if(!file)return;
  try{
   if(file.size>2000000)throw Error('Die Datei ist zu groß. Bitte nutze eine exportierte Lernstand-Datei.');
   const data=JSON.parse(await file.text());
   if(data.format!=='compiler-station2-progress'||data.version!==1||!Array.isArray(data.videos))throw Error('Das ist keine unterstützte Lernstand-Datei.');
   const incoming=cleanQuiz(data.quiz);const oldV=localStorage.getItem(VIDEO),oldQ=localStorage.getItem(QUIZ);
   const existingVideos=JSON.parse(oldV||'[]');if(!Array.isArray(existingVideos))throw Error('Der vorhandene Video-Stand ist beschädigt.');
   const videos=[...new Set([...existingVideos,...data.videos].filter(v=>validVideos.has(v)))];
   const quiz=cleanQuiz(JSON.parse(oldQ||'{}'));
   for(const[id,row]of Object.entries(incoming)){if(!quiz[id]||row.updatedAt>=(quiz[id].updatedAt||0))quiz[id]=row;}
   try{localStorage.setItem(VIDEO,JSON.stringify(videos));localStorage.setItem(QUIZ,JSON.stringify(quiz));}
   catch(error){try{oldV===null?localStorage.removeItem(VIDEO):localStorage.setItem(VIDEO,oldV);oldQ===null?localStorage.removeItem(QUIZ):localStorage.setItem(QUIZ,oldQ);}catch{}throw Error('Der Browser konnte den Lernstand nicht speichern.');}
   window.dispatchEvent(new Event('progress-imported'));message('Lernstand importiert. Video-Häkchen wurden ergänzt; bei Übungsantworten wurde jeweils der neuere Stand übernommen.');
  }catch(error){message('Import nicht möglich: '+(error instanceof SyntaxError?'Die Datei enthält kein gültiges JSON.':error.message));}
  input.value='';
 });
})();
