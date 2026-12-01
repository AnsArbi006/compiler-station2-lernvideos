'use strict';
(() => {
 const questions=window.QUIZ_QUESTIONS, modules=window.QUIZ_MODULES, engine=window.QuizEngine;
 const KEY='compiler-station2-quiz-v1', $=id=>document.getElementById(id);
 const byId=Object.fromEntries(questions.map(q=>[q.id,q]));
 const stages=[['understand','Verstehen'],['apply','Anwenden'],['write','Selbst schreiben']];
 const lectureInfo={1:['09.11.2026','L-Int & die Grundlagen','Sprachen, Syntax, AST und Auswertung'],2:['16.11.2026','Lexer & RD-Parser','Tokens, Regeln und Parser-Konflikte'],3:['23.11.2026','L-Expr & ANTLR','Vorrang, Grammatiken und AST-Visitor']};
 const params=new URLSearchParams(location.search);
 let lecture=[1,2,3].includes(Number(params.get('lecture')))?Number(params.get('lecture')):1;
 let module=null, stage='understand', round=[], index=0, state={}, storageOK=true, showSummary=false;
 const n=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
 const button=(text,action,cls='secondary')=>{const b=n('button',text,cls);b.type='button';b.onclick=action;return b;};
 function read(){try{state=engine.sanitize(JSON.parse(localStorage.getItem(KEY)||'{}'),questions);}catch{state={};storageOK=false;}}
 function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{storageOK=false;}if(!storageOK)$('save-note').textContent='Der Browser kann deinen Stand gerade nicht speichern. Du kannst in diesem Tab trotzdem üben.';}
 function query(){const p=new URLSearchParams({lecture:String(lecture)});if(module){p.set('topic',module.id);p.set('stage',stage);if(round[index])p.set('q',round[index].id);}history.replaceState(null,'',location.pathname+'?'+p);}
 function focusTop(){const target=module?$('lesson-title'):$('topics-heading');target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'start'});}
 function sourceLink(path){return 'https://github.com/Compiler-CampusMinden/CB-Vorlesung-Bachelor-W26/blob/23e614e553adf9fdf4feb33326de7953aae756b4/'+path;}
 function link(text,href){const a=n('a',text);a.href=href;if(href.startsWith('http')){a.target='_blank';a.rel='noopener';}return a;}
 function overview(){document.body.classList.remove('in-lesson');module=null;$('overview').hidden=false;$('lesson').hidden=true;query();renderOverview();}
 function eligible(q){const mode=$('overview-mode').value;return mode==='all'||mode==='open'&&!state[q.id]?.status||mode==='review'&&engine.needsReview(state[q.id]);}
 function renderOverview(){
  document.body.dataset.lecture=lecture;
  $('lecture-cards').replaceChildren();
  for(const id of [1,2,3]){
   const data=lectureInfo[id],qs=questions.filter(q=>q.lecture===id),s=engine.summary(qs,state);
   const b=button('',()=>{lecture=id;overview();},'lecture-card');
   b.setAttribute('aria-pressed',String(lecture===id));b.setAttribute('aria-label',`Vorlesung ${id}: ${data[1]}`);
   b.append(n('span',String(id),'lecture-number'),n('small',`Vorlesung ${id} · ${data[0]}`),n('strong',data[1]),n('span',`${s.answered} von ${qs.length} bearbeitet`,'lecture-status'));
   $('lecture-cards').append(b);
  }
  $('topics-heading').textContent=`Dein Lernpfad · Vorlesung ${lecture}`;
  $('module-grid').replaceChildren();
  const lectureQs=questions.filter(q=>q.lecture===lecture),total=engine.summary(questions,state),part=engine.summary(lectureQs,state);
  $('learning-stats').replaceChildren();
  for(const [label,stats] of [[`Vorlesung ${lecture}`,part],['Station 2 insgesamt',total]]){
   const box=n('div',undefined,'metric'),row=n('div',undefined,'metric-row'),pct=Math.round(stats.answered/stats.total*100),bar=n('progress');
   row.append(n('span',label),n('strong',`${pct} %`));bar.max=100;bar.value=pct;bar.setAttribute('aria-label',`${label}: ${stats.answered} von ${stats.total} Aufgaben bearbeitet`);
   box.append(row,bar,n('small',`${stats.answered} von ${stats.total} bearbeitet`));$('learning-stats').append(box);
  }
  const counts=n('div',undefined,'result-counts');counts.append(n('span',`${total.correct} automatisch richtig`),n('span',`${total.self} selbst als gelöst bewertet`),n('span',`${total.review} zum Wiederholen`));$('learning-stats').append(counts);
  const next=lectureQs.find(q=>!state[q.id]?.status)||lectureQs.find(q=>engine.needsReview(state[q.id]))||lectureQs[0];
  const nextModule=modules.find(m=>m.id===next.module);
  $('continue-title').textContent=nextModule.title;
  $('continue-description').textContent=`${stages.find(s=>s[0]===next.stage)[1]} · ${next.title}`;
  $('continue').textContent=part.answered?'Weiterlernen':'Los geht’s';
  $('continue').onclick=()=>{$('overview-mode').value='all';start(nextModule,next.stage,next.id);};
  $('lecture-video').href=`index.html#video=${lecture}-1`;
  let count=0;
  for(const [moduleIndex,m] of modules.filter(m=>m.lecture===lecture).entries()){
   const all=questions.filter(q=>q.module===m.id),qs=all.filter(eligible);if(!qs.length)continue;count++;
   const card=n('article',undefined,'module-card'),s=engine.summary(all,state),header=n('div',undefined,'module-header'),kicker=n('div',undefined,'module-kicker');
   kicker.append(n('span',`Abschnitt ${moduleIndex+1}`),n('span',`${s.answered}/${all.length} bearbeitet`));
   header.append(kicker,n('h3',m.title),n('p',m.subtitle));card.append(header);
   const choices=n('div',undefined,'stage-choices');
   for(const [stageIndex,[id,title]] of stages.entries()){
    const stageQs=qs.filter(q=>q.stage===id);if(!stageQs.length)continue;
    const progress=engine.summary(stageQs,state),done=progress.answered===stageQs.length,status=progress.review?'review':done?'done':progress.answered?'started':'open';
    const b=button('',()=>start(m,id),'stage-choice '+status);b.setAttribute('aria-label',`${m.title}: ${title}, ${progress.answered} von ${stageQs.length} bearbeitet`);
    const symbol=n('span',status==='done'?'✓':['?','↗','</>'][stageIndex],'path-node');symbol.setAttribute('aria-hidden','true');
    b.append(symbol,n('strong',title),n('small',progress.review?`${progress.review} zum Wiederholen`:done?'Bearbeitet':`${stageQs.length} ${stageQs.length===1?'Aufgabe':'Aufgaben'}`));choices.append(b);
   }
   card.append(choices);$('module-grid').append(card);
  }
  if(!count)$('module-grid').append(n('p','Keine Aufgaben in dieser Auswahl. Wähle „Alle Aufgaben“, um alle Themen zu sehen.','empty'));
 }

 function start(m,s,requested){document.body.classList.add('in-lesson');module=m;lecture=m.lecture;stage=s;round=questions.filter(q=>q.module===m.id&&q.stage===s&&eligible(q));index=Math.max(0,round.findIndex(q=>q.id===requested));showSummary=false;$('overview').hidden=true;$('lesson').hidden=false;renderLesson();focusTop();}
 function renderLesson(){
  $('lesson-kicker').textContent=`Vorlesung ${lecture} · ${lectureInfo[lecture][0]}`;$('lesson-title').textContent=module.title;$('lesson-goal').textContent=module.goal;
  $('stage-tabs').replaceChildren();for(const [id,title] of stages){const exists=questions.some(q=>q.module===module.id&&q.stage===id&&eligible(q));const b=button(title,()=>start(module,id));b.disabled=!exists;if(stage===id)b.setAttribute('aria-current','step');$('stage-tabs').append(b);}
  const knowledge=$('knowledge-content');knowledge.replaceChildren(n('p',module.intro),n('pre',module.example));const dl=n('dl');for(const [term,meaning]of module.terms)dl.append(n('dt',term),n('dd',meaning));knowledge.append(dl);
  $('study-links').replaceChildren(n('p',module.task),link('Passendes Video ansehen',`index.html#video=${module.video}`),link('Kurskapitel mit Lernzielen',sourceLink(module.source)));
  renderQuestion();
 }
 function renderList(){const s=engine.summary(round,state);$('round-position').textContent=round.length?`Aufgabe ${index+1} von ${round.length}`:'Keine Aufgaben';$('round-status').textContent=`${s.answered} von ${s.total} bearbeitet`;$('round-progress').value=s.total?s.answered/s.total*100:0;
  $('question-list').replaceChildren();const statuses={correct:'Richtig',wrong:'Wiederholen',revealed:'Lösung angesehen','self-correct':'Selbst als gelöst bewertet',review:'Wiederholen'};round.forEach((q,i)=>{const b=button(`${i+1}. ${q.title}`,()=>{index=i;showSummary=false;renderQuestion();focusQuestion();},'question-link');b.setAttribute('aria-current',String(i===index&&!showSummary));b.append(n('span',statuses[state[q.id]?.status]||'Noch offen'));$('question-list').append(b);});
 }
 function focusQuestion(){const heading=$('question').querySelector('h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});heading.scrollIntoView({block:'start'});}}
 function response(q){if(q.kind==='single'||q.kind==='multi')return [...document.querySelectorAll('#answer-area input:checked')].map(e=>Number(e.value));return $('answer')?.value||'';}
 function rememberDraft(q){state[q.id]={answer:response(q),updatedAt:Date.now()};save();}
 function formatAnswer(q,a){if(q.kind==='single'||q.kind==='multi')return Array.isArray(a)&&a.length?a.map(i=>q.options[i]).join('\n'):'Keine Auswahl';return String(a||'');}
 function renderQuestion(){query();renderList();$('question-card').hidden=showSummary;$('round-summary').hidden=!showSummary;if(showSummary){renderSummary();return;}
  const q=round[index];if(!q){$('question').replaceChildren(n('h2','In dieser Stufe ist nichts offen.'));$('answer-form').hidden=true;$('feedback').replaceChildren();$('previous').disabled=true;$('next').textContent='Zur Themenübersicht';return;}
  $('answer-form').hidden=false;$('question').replaceChildren();$('answer-area').replaceChildren();$('feedback').replaceChildren();$('notice').textContent='';const row=state[q.id]||{},answered=!!row.status;
  const type={single:'Eine Antwort',multi:'Mehrere Antworten',number:'Zahl eingeben',short:'Kurze Antwort',practice:'Eigener Entwurf · Selbstkontrolle'}[q.kind];$('question').append(n('span',`${q.level?q.level+' · ':''}${type}`,'question-type'),n('h2',q.title),n('p',q.prompt,'question-prompt'));
  if(q.visual){const strip=n('div',undefined,'visual-strip');q.visual.forEach(text=>strip.append(n('span',text)));$('question').append(strip);}if(q.code)$('question').append(n('pre',q.code));
  if(q.kind==='single'||q.kind==='multi'){const field=n('fieldset');field.append(n('legend',q.kind==='single'?'Wähle die passende Aussage.':'Wähle alle passenden Aussagen.'));q.options.forEach((option,i)=>{const label=n('label',undefined,'option'),input=n('input');input.type=q.kind==='single'?'radio':'checkbox';input.name='answer';input.value=i;input.checked=Array.isArray(row.answer)&&row.answer.includes(i);input.disabled=answered;input.addEventListener('change',()=>rememberDraft(q));const body=n('span',option,'option-body');if(answered){const expected=q.kind==='single'?i===q.answer:q.answer.includes(i);if(expected){label.classList.add('correct');body.append(n('span',input.checked?'✓ Richtig ausgewählt':'✓ Richtige Antwort – nicht ausgewählt','option-result'));}else if(input.checked){label.classList.add('incorrect');body.append(n('span','✕ Deine Auswahl ist hier nicht richtig','option-result'));}}const badge=n('span',String(i+1),'option-number');badge.setAttribute('aria-hidden','true');label.append(input,badge,body);field.append(label);});$('answer-area').append(field);
  }else{const label=n('label',q.kind==='practice'?'Dein Entwurf':'Deine Antwort','answer-label');label.htmlFor='answer';const input=n(q.kind==='practice'?'textarea':'input');input.id='answer';if(q.kind!=='practice')input.type='text';input.value=typeof row.answer==='string'?row.answer:'';input.disabled=answered;input.maxLength=30000;input.addEventListener('input',()=>rememberDraft(q));$('answer-area').append(label,input);if(q.kind==='practice')$('answer-area').append(n('p','Formuliere deinen Ansatz in Code oder Stichpunkten. Die Musterlösung hilft anschließend beim Vergleichen; dein Entwurf wird nicht automatisch ausgeführt.','input-help'));}
  if(q.hint){const d=n('details',undefined,'hint');d.append(n('summary','Ein kleiner Hinweis'),n('p',q.hint));$('answer-area').append(d);}
  $('check').hidden=answered||q.kind==='practice';$('reveal').hidden=answered||q.kind!=='practice';$('previous').disabled=index===0;$('next').textContent=index===round.length-1?'Runde abschließen':answered?'Nächste Aufgabe':'Überspringen';
  $('next').classList.toggle('primary',answered);if(answered)renderFeedback(q,row);
 }
 function renderFeedback(q,row){const practice=q.kind==='practice',correct=row.status==='correct',box=n('div',undefined,'feedback-box'+(practice?' self':correct?'':' wrong'));const heading=n('h3',practice?'Vergleiche deinen Lösungsweg':correct?'✓ Richtig gelöst':'✕ Noch nicht richtig');heading.id='feedback-title';heading.tabIndex=-1;box.append(heading);
  if(practice){box.append(n('p','Hier zählt der Lösungsweg. Gleichwertige Entwürfe können ebenfalls richtig sein.'),n('span','Musterlösung','feedback-label'),n('pre',q.answer));}
  else{if(!correct){box.append(n('span','Deine Antwort','feedback-label'),n('p',formatAnswer(q,row.answer),'answer-value'));}const solution=(q.kind==='single'||q.kind==='multi')?formatAnswer(q,q.kind==='single'?[q.answer]:q.answer):q.answer;box.append(n('span','Richtige Lösung','feedback-label'),n('p',solution,'answer-value'));}
  const explain=n('div',undefined,'explanation');explain.append(n('strong',practice?'Worauf du achten solltest':'Warum das so ist'),n('p',q.explain));box.append(explain);
  const actions=n('div',undefined,'feedback-actions');if(practice){for(const [title,status]of[['Mein Entwurf passt','self-correct'],['Das möchte ich wiederholen','review']]){const b=button(title,()=>{state[q.id]={...row,status,updatedAt:Date.now()};save();renderQuestion();});b.setAttribute('aria-pressed',String(row.status===status));actions.append(b);}box.append(n('p','Diese Einschätzung stammt von dir und wird getrennt von automatisch richtigen Antworten gezählt.','input-help'));}
  actions.append(button('Nochmal versuchen',()=>{state[q.id]={answer:practice?row.answer:'',updatedAt:Date.now()};save();renderQuestion();focusQuestion();}));box.append(actions);const links=n('div',undefined,'feedback-links');links.append(link('Erklärung im Video',`index.html#video=${q.video}`),link('Zur Kursquelle',sourceLink(q.source)));box.append(links);$('feedback').replaceChildren(box);
 }
 function submit(){const q=round[index];if(!q||q.kind==='practice'||state[q.id]?.status)return;const answer=response(q);if(!answer.length||typeof answer==='string'&&!answer.trim()){$('notice').textContent='Wähle zuerst eine Antwort oder trage sie ein.';return;}state[q.id]={answer,status:engine.check(q,answer)?'correct':'wrong',updatedAt:Date.now()};save();renderQuestion();const h=$('feedback-title');h.focus({preventScroll:true});h.scrollIntoView({block:'center'});}
 function renderSummary(){const s=engine.summary(round,state),box=$('round-summary');box.replaceChildren(n('p','Runde beendet','eyebrow'),n('h2',s.answered===s.total?'Runde geschafft!':'Ein Schritt weiter.'));const nums=n('div',undefined,'summary-numbers');const values=stage==='write'?[[s.self,'selbst als gelöst bewertet'],[s.review,'noch üben'],[s.total-s.answered,'noch offen']]:[[s.correct,'richtig'],[s.review,'noch üben'],[s.total-s.answered,'noch offen']];for(const[value,label]of values){const d=n('div');d.append(n('strong',String(value)),n('span',label));nums.append(d);}box.append(nums,n('p',s.review?'Wiederhole die unsicheren Aufgaben und erkläre dir den Lösungsweg einmal in eigenen Worten.':s.total-s.answered?'Du hast Aufgaben übersprungen. Du kannst sie jederzeit wieder öffnen.':'Du hast diese Runde bearbeitet. Probiere als Nächstes ein Beispiel ohne die Lösung daneben.'));const actions=n('div',undefined,'feedback-actions');if(s.review)actions.append(button('Unsichere Aufgaben wiederholen',()=>{round=round.filter(q=>engine.needsReview(state[q.id]));for(const q of round){const old=state[q.id];state[q.id]={answer:q.kind==='practice'?old.answer:'',updatedAt:Date.now()};}save();index=0;showSummary=false;renderQuestion();focusQuestion();},'primary'));const nextStage=stages[stages.findIndex(s=>s[0]===stage)+1];if(nextStage&&questions.some(q=>q.module===module.id&&q.stage===nextStage[0]))actions.append(button(nextStage[1]+' üben',()=>{ $('overview-mode').value='all'; start(module,nextStage[0]);}));actions.append(button('Zur Themenübersicht',()=>{overview();focusTop();}));box.append(actions);}
 $('answer-form').onsubmit=e=>{e.preventDefault();submit();};$('reveal').onclick=()=>{const q=round[index];state[q.id]={answer:response(q),status:'revealed',updatedAt:Date.now()};save();renderQuestion();$('feedback-title').focus({preventScroll:true});$('feedback-title').scrollIntoView({block:'start'});};
 $('previous').onclick=()=>{if(index>0){index--;showSummary=false;renderQuestion();focusQuestion();}};
 $('next').onclick=()=>{if(!round.length){overview();return;}if(index<round.length-1){index++;renderQuestion();focusQuestion();}else{showSummary=true;renderQuestion();$('round-summary').scrollIntoView({block:'start'});}};
 $('back').onclick=()=>{overview();focusTop();};$('overview-mode').onchange=renderOverview;
 function refresh(){read();module?renderQuestion():renderOverview();}
 window.addEventListener('storage',e=>{if(e.key===KEY)refresh();});window.addEventListener('progress-imported',refresh);
 read();renderOverview();const requested=modules.find(m=>m.id===params.get('topic')&&m.lecture===lecture),requestedStage=params.get('stage');if(requested&&stages.some(s=>s[0]===requestedStage))start(requested,requestedStage,params.get('q'));else query();if(!storageOK)$('save-note').textContent='Speichern ist in diesem Browser gerade nicht möglich.';
})();
