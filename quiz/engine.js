'use strict';
(() => {
 const normalize = value => String(value).normalize('NFKC').trim().replace(/−/g,'-').replace(/\s+/g,' ');
 function check(q,answer){
  if(q.kind==='single')return Array.isArray(answer)&&answer.length===1&&answer[0]===q.answer;
  if(q.kind==='multi')return Array.isArray(answer)&&new Set(answer).size===answer.length&&answer.length===q.answer.length&&answer.every(i=>q.answer.includes(i));
  const text=normalize(answer);
  if(!text)return false;
  if(q.kind==='number'){const n=text.replace(',','.');return /^[+-]?\d+(?:\.\d+)?$/.test(n)&&Number(n)===Number(q.answer);}
  if(q.kind==='short'){const clean=v=>normalize(v).replace(/^["']|["']$/g,'').replace(/[,;]+/g,' ').replace(/\s+/g,' ').toUpperCase();return clean(text)===clean(q.answer);}
  return false;
 }
 function sanitize(raw,questions){
  if(!raw||typeof raw!=='object'||Array.isArray(raw))return {};
  const result={};for(const q of questions){const row=raw[q.id];if(!row||typeof row!=='object')continue;
   const choice=q.kind==='single'||q.kind==='multi';
   let answer=choice?(Array.isArray(row.answer)?[...new Set(row.answer.filter(n=>Number.isInteger(n)&&n>=0&&n<q.options.length))]:[]):typeof row.answer==='string'?row.answer.slice(0,30000):'';
   const record={answer,updatedAt:Number.isFinite(row.updatedAt)?row.updatedAt:0};
   if(q.kind==='practice'){if(['revealed','self-correct','review'].includes(row.status))record.status=row.status;}
   else if(['correct','wrong'].includes(row.status)&&answer.length)record.status=check(q,answer)?'correct':'wrong';
   result[q.id]=record;
  }return result;
 }
 const needsReview = row => ['wrong','review','revealed'].includes(row?.status);
 const summary = (qs,state) => ({total:qs.length,correct:qs.filter(q=>state[q.id]?.status==='correct').length,self:qs.filter(q=>state[q.id]?.status==='self-correct').length,review:qs.filter(q=>needsReview(state[q.id])).length,answered:qs.filter(q=>!!state[q.id]?.status).length});
 window.QuizEngine={normalize,check,sanitize,needsReview,summary};
})();
