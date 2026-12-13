// Dětské hry Vybarvi, Co zmizelo? (Chyť balónek je vypnutý – nesmí mít dlaždici): dlaždice, průchod hrou s chybou, hvězdičky, uložení postupu, nahrávky (ROLE=Dítě)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('KIDGAMES FAIL '+m+' '+JSON.stringify(R))};
 const posts=[];global.apiHook=async(u,r)=>{if(r.method()==='POST'&&u.pathname.includes('progress.php')){try{posts.push(JSON.parse(r.postData()))}catch(e){}}return null;};
 await p.evaluateOnNewDocument(()=>{window.__played=[];HTMLMediaElement.prototype.play=function(){window.__played.push(this.src);setTimeout(()=>this.onended&&this.onended(),10);return Promise.resolve();};});
 await p.reload({waitUntil:'networkidle0'});await sleep(1200);
 const q=(f,...a)=>p.evaluate(f,...a);
 const reward=async()=>{await q(()=>document.querySelector('[data-kid-next]').click());await sleep(400);const s=await q(()=>document.querySelector('[data-kid-reward]')?.dataset.stars);await q(()=>document.querySelector('[data-kid-home-btn]').click());await sleep(400);return s;};
 if(await q(()=>!!document.querySelector('[data-kid-game="balonky"]'))) fail('balónky mají být vypnuté');
 for(const g of ['vybarvi','zmizelo']) if(!await q(g=>!!document.querySelector(`[data-kid-game="${g}"]`),g)) fail('dlaždice '+g);
 // --- Vybarvi: bez pastelky → rada; špatná barva → chyba; pak všech 6 správně
 await q(()=>document.querySelector('[data-kid-game="vybarvi"]').click());await sleep(300);
 if(!await q(()=>window.__played.some(x=>/deti\/cs\/vybarvi\.m4a$/.test(x)))) fail('pokyn vybarvi');
 for(let k=0;k<6;k++){
  const t=await q(()=>document.querySelector('[data-kid-color-task]').dataset.kidColorTask);
  const [shape,color]=t.split('-');
  if(!await q(s=>window.__played.some(x=>x.endsWith('colour-the-'+s+'.m4a')),t)) fail('věta '+t);
  if(k===0){
   await q(s=>document.querySelector(`[data-kid-shape="${s}"]`).click(),shape);await sleep(80);
   if(!/Nejdřív si vyber pastelku/.test(await q(()=>document.querySelector('[data-kid-color-game]').innerText))) fail('rada pastelka');
   const other=color==='red'?'blue':'red';
   await q(c=>document.querySelector(`[data-kid-crayon="${c}"]`).click(),other);await sleep(50);
   await q(s=>document.querySelector(`[data-kid-shape="${s}"]`).click(),shape);await sleep(80);
   if(await q(s=>document.querySelector(`[data-kid-shape="${s}"]`).dataset.filled,shape)) fail('špatná barva vybarvila');
  }
  await q(c=>document.querySelector(`[data-kid-crayon="${c}"]`).click(),color);await sleep(50);
  await q(s=>document.querySelector(`[data-kid-shape="${s}"]`).click(),shape);await sleep(80);
  if(await q(s=>document.querySelector(`[data-kid-shape="${s}"]`).dataset.filled,shape)!==color) fail('nevybarveno '+t);
  await sleep(1000);
 }
 R.color=await reward(); if(R.color!=='2') fail('hvězdy vybarvi');
 // --- Co zmizelo: 5 kol, zakryj → hádání; v prvním jednou vedle
 await q(()=>document.querySelector('[data-kid-game="zmizelo"]').click());await sleep(300);
 for(let k=0;k<5;k++){
  if(await q(()=>document.querySelectorAll('[data-kid-shown]').length)!==4) fail('4 obrázky');
  await q(()=>document.querySelector('[data-kid-cover]').click());await sleep(1100);
  if(!await q(()=>!!document.querySelector('[data-kid-gone]'))) fail('nic nezmizelo');
  if(k===0){await q(()=>document.querySelector('[data-kid-option]:not([data-correct])').click());await sleep(80);}
  await q(()=>document.querySelector('[data-kid-option][data-correct]').click());await sleep(150);
  if(k<4){await q(()=>document.querySelector('[data-kid-next]').click());await sleep(200);}
  else{await q(()=>document.querySelector('[data-kid-next]').click());await sleep(200);}
 }
 R.missing=await reward(); if(R.missing!=='2') fail('hvězdy zmizelo');
 await sleep(2500);
 const t=posts.length&&posts[posts.length-1].user.kids.topics;
 R.saved=t&&['vybarvi','zmizelo'].map(g=>t[g]&&t[g].lessons).join();
 if(R.saved!=='1,1') fail('uložení');
 console.log('KIDGAMES',JSON.stringify(R));global.apiHook=null;
};
