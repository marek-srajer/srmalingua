// Dětský chybovníček: chyba v lekci → dlaždice Zopakuj si → 2× správně → slovo zmizí (ROLE=Dítě)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};const chk=(n,c)=>{R[n]=!!c;};
 const posts=[];global.apiHook=async(u,r)=>{if(r.method()==='POST'&&u.pathname.includes('progress.php')){try{posts.push(JSON.parse(r.postData()))}catch(e){}}return null;};
 await p.reload({waitUntil:'networkidle0'});await sleep(1200);
 const q=(f,...a)=>p.evaluate(f,...a);
 chk('noTileAtStart',await q(()=>!document.querySelector('[data-kid-review]')));
 // lekce: v první úloze chyba
 await q(()=>document.querySelector('[data-kid-play]').click());await sleep(300);
 let missed='';
 for(let i=0;i<6;i++){
  const kind=await q(()=>document.querySelector('[data-kid-task]').dataset.kind);
  if(i===0){missed=await q(()=>{const t=document.querySelector('[data-kid-task] [data-correct]');return t.getAttribute('aria-label')||t.textContent.trim()});
   await q(()=>[...document.querySelectorAll('[data-kid-task] [data-opt]')].find(b=>!b.hasAttribute('data-correct')).click());await sleep(150);}
  if(kind==='match'){const n=await q(()=>document.querySelectorAll('[data-kid-task] [data-pic-pair]').length);for(let k=0;k<n;k++){await q(k=>document.querySelector(`[data-kid-task] [data-pic-pair="${k}"]`).click(),k);await sleep(50);await q(k=>document.querySelector(`[data-kid-task] [data-word-pair="${k}"]`).click(),k);await sleep(50);}}
  else await q(()=>document.querySelector('[data-kid-task] [data-correct]').click());
  await sleep(120);await q(()=>document.querySelector('[data-kid-next]').click());await sleep(120);
 }
 await q(()=>document.querySelector('[data-kid-home-btn]').click());await sleep(2500);
 let last=posts[posts.length-1];const rv=last&&last.user.kids.review||{};
 chk('savedReview',JSON.stringify(rv)===JSON.stringify({['zviratka|'+missed]:2}));
 chk('tile',await q(()=>{const t=document.querySelector('[data-kid-review]');return !!t&&/1 slovo, ve kterém ses/.test(t.innerText)}));
 // opakování bez chyby: 3 úlohy ze stejného slova → po druhé správné je pryč
 await q(()=>document.querySelector('[data-kid-review]').click());await sleep(300);
 let n=0,allSame=true;
 while(await q(()=>!!document.querySelector('[data-kid-task]'))&&n<10){
  const w=await q(()=>{const t=document.querySelector('[data-kid-task] [data-correct]');return t.getAttribute('aria-label')||t.textContent.trim()});if(w!==missed)allSame=false;
  await q(()=>document.querySelector('[data-kid-task] [data-correct]').click());await sleep(120);await q(()=>document.querySelector('[data-kid-next]').click());await sleep(150);n++;}
 chk('reviewTasks',n===3&&allSame);
 chk('reward',await q(()=>!!document.querySelector('[data-kid-reward]')));
 await q(()=>document.querySelector('[data-kid-home-btn]').click());await sleep(2500);
 last=posts[posts.length-1];
 chk('cleared',last&&Object.keys(last.user.kids.review||{}).length===0&&!last.user.kids.topics.opakovani&&last.user.kids.topics.zviratka.lessons===1);
 chk('tileGone',await q(()=>!document.querySelector('[data-kid-review]')));
 global.apiHook=null;
 console.log('KIDREVIEW',JSON.stringify(R));
 const bad=Object.keys(R).filter(x=>!R[x]); if(bad.length) throw new Error('KIDREVIEW FAIL '+bad.join(','));
};
