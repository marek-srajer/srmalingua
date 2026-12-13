// Dětská hra Protiklady: seznam témat na serveru = v aplikaci, pravidla kola, hraní v dětském režimu (ROLE=Dítě)
const fs=require('fs');const path=require('path');
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};const chk=(n,c)=>{R[n]=!!c;};
 const root=path.join(__dirname,'..');
 const tsx=[...fs.readFileSync(path.join(root,'app/19b-deti-obsah.tsx'),'utf8').matchAll(/\{ id: '([^']+)', title:/g)].map(m=>m[1]).concat('protiklady').join();
 const phpSrc=fs.readFileSync(path.join(root,'public/api/classes.php'),'utf8').split('const SRMA_KIDS_TOPICS')[1].split(';')[0];
 chk('phpTopicsMatch',[...phpSrc.matchAll(/'([^']+)'/g)].map(m=>m[1]).join()===tsx&&tsx.split(',').length===23);
 const posts=[];global.apiHook=async(u,r)=>{if(r.method()==='POST'&&u.pathname.includes('progress.php')){try{posts.push(JSON.parse(r.postData()))}catch(e){}}return null;};
 await p.reload({waitUntil:'networkidle0'});await sleep(1200);
 // pravidla kola (200 náhodných kol)
 const rules=await p.evaluate(()=>{const bad=[];for(let s=1;s<=200;s++){const ts=buildKidOpposites(s%3,seededRandom(s));
  if(ts.length!==6)bad.push('len');
  ts.forEach(t=>{const pair=KID_OPPOSITES.find(o=>o.a===t.cue||o.b===t.cue);const opp=pair.a===t.cue?pair.b:pair.a;
   if(t.words.length!==4||t.words[t.answer]!==opp)bad.push('answer');
   if(t.words.includes(t.cue))bad.push('cue');
   t.words.forEach((w,i)=>{if(i===t.answer)return;const o=KID_OPPOSITES.find(x=>x.a===w||x.b===w);if(o===pair||(pair.group&&o.group===pair.group))bad.push('trap '+t.cue.word+'/'+w.word)});
   if(!KID_PICS[t.cue.pic]||t.words.some(w=>!KID_PICS[w.pic]))bad.push('pic');});}
  return [...new Set(bad)];});
 chk('rules',rules.length===0); if(rules.length)console.log('RULES',rules);
 // hraní
 chk('topics22',await p.evaluate(()=>document.querySelectorAll('[data-kid-topic]').length===22));
 const vp=p.viewport();await p.setViewport({width:400,height:500});await sleep(200);
 await p.evaluate(()=>{const t=document.querySelector('[data-kid-game="protiklady"]');t.scrollIntoView();t.click()});await sleep(300);
 chk('startsAtTop',await p.evaluate(()=>window.scrollY===0));
 await p.setViewport(vp);
 let kinds=[],fb='';
 for(let i=0;i<6;i++){
  kinds.push(await p.evaluate(()=>document.querySelector('[data-kid-task]').dataset.kind));
  await p.evaluate(()=>document.querySelector('[data-kid-task] [data-correct]').click());await sleep(120);
  fb=await p.evaluate(()=>document.querySelector('[data-kid-feedback]').innerText);
  if(!/Super! \w+ ↔ \w+/.test(fb))break;
  await p.evaluate(()=>document.querySelector('[data-kid-next]').click());await sleep(120);
 }
 chk('allOpp',kinds.length===6&&kinds.every(k=>k==='opp'));
 chk('feedback',/↔/.test(fb));
 chk('reward',await p.evaluate(()=>document.querySelector('[data-kid-reward]')?.dataset.stars==='3'));
 await sleep(2500);
 const last=posts.pop();const t=last&&last.user&&last.user.kids&&last.user.kids.topics.protiklady;
 chk('saved',t&&t.lessons===1&&t.stars===3);
 global.apiHook=null;
 console.log('KIDOPP',JSON.stringify(R));
 const bad=Object.keys(R).filter(x=>!R[x]); if(bad.length) throw new Error('KIDOPP FAIL '+bad.join(','));
};
