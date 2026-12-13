// Dětská hra Najdi v domečku: dlaždice, pokyn a nahrávky, chyba → bliká správné místo, místnost i věc v ní, hvězdičky, uložení (ROLE=Dítě)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('KIDHOUSE FAIL '+m+' '+JSON.stringify(R))};
 const posts=[];global.apiHook=async(u,r)=>{if(r.method()==='POST'&&u.pathname.includes('progress.php')){try{posts.push(JSON.parse(r.postData()))}catch(e){}}return null;};
 await p.evaluateOnNewDocument(()=>{window.__played=[];HTMLMediaElement.prototype.play=function(){window.__played.push(this.src);setTimeout(()=>this.onended&&this.onended(),10);return Promise.resolve();};});
 await p.reload({waitUntil:'networkidle0'});await sleep(1200);
 const q=(f,...a)=>p.evaluate(f,...a);
 const tap=(sel)=>q(s=>document.querySelector(s).dispatchEvent(new MouseEvent('click',{bubbles:true})),sel);
 if(!await q(()=>!!document.querySelector('[data-kid-game="domecek"]'))) fail('dlaždice');
 await q(()=>document.querySelector('[data-kid-game="domecek"]').click());await sleep(300);
 if(!await q(()=>window.__played.some(x=>/deti\/cs\/domecek\.m4a$/.test(x)))) fail('pokyn');
 if(await q(()=>document.querySelectorAll('[data-kid-thing]').length)!==10||await q(()=>document.querySelectorAll('[data-kid-room]').length)!==4) fail('dům');
 const rooms=['bedroom','bathroom','living room','kitchen'];let roomViaRect=false,roomViaThing=false,seen=new Set();
 for(let k=0;k<10;k++){
  const t=await q(()=>document.querySelector('[data-kid-house-task]').dataset.kidHouseTask);seen.add(t);
  const slug=t.toLowerCase().replace(/[^a-z0-9]+/g,'-');
  if(!await q(s=>window.__played.some(x=>x.endsWith('/deti/en/'+s+'.m4a')),slug)) fail('nahrávka '+t);
  const isRoom=rooms.includes(t);
  if(k===0){
   // vedle: jiná místnost, nebo věc z jiné místnosti
   const RM={bed:'bedroom',lamp:'bedroom',window:'bedroom',bath:'bathroom',toilet:'bathroom',sofa:'living room',TV:'living room',table:'kitchen',fridge:'kitchen',door:'kitchen'};
   const wrong=Object.keys(RM).find(x=>RM[x]!==RM[t]);
   const wrongSel=isRoom?`[data-kid-room="${rooms.find(r=>r!==t)}"]`:`[data-kid-thing="${wrong}"]`;
   await tap(wrongSel);await sleep(120);
   const blink=isRoom?`[data-kid-room="${t}"]`:`[data-kid-thing="${t}"]`;
   if(!await q(s=>document.querySelector(s).classList.contains('hint'),blink)) fail('nebliká '+t);
   if(!/Skoro/.test(await q(()=>document.querySelector('[data-kid-house-game]').innerText))) fail('hláška skoro');
   await tap(wrongSel);await sleep(80); // druhá chyba ve stejném kole se nepočítá
  }
  if(isRoom&&!roomViaRect){roomViaRect=true;await tap(`[data-kid-room="${t}"]`);}
  else if(isRoom){roomViaThing=true;const th=await q(r=>({'bedroom':'bed','bathroom':'bath','living room':'sofa','kitchen':'fridge'})[r],t);await tap(`[data-kid-thing="${th}"]`);}
  else{ // skutečné klepnutí doprostřed věci (u stolu mezi nohy) – musí se počítat
   const c=await q(s=>{const e=document.querySelector(s);e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};},`[data-kid-thing="${t}"]`);
   await p.mouse.click(c.x,c.y);}
  await sleep(80);
  if(!await q(s=>document.querySelector(s).classList.contains('yes'),isRoom?`[data-kid-room="${t}"]`:`[data-kid-thing="${t}"]`)) fail('nepřijato '+t);
  await sleep(1150);
 }
 R.distinct=seen.size;if(seen.size!==10) fail('opakuje se');
 R.rooms=[...seen].filter(x=>rooms.includes(x)).length;if(R.rooms!==3) fail('3 místnosti');
 await q(()=>document.querySelector('[data-kid-next]').click());await sleep(400);
 R.stars=await q(()=>document.querySelector('[data-kid-reward]')?.dataset.stars);if(R.stars!=='2') fail('hvězdy');
 await q(()=>document.querySelector('[data-kid-home-btn]').click());await sleep(2500);
 const tp=posts.length&&posts[posts.length-1].user.kids.topics;
 R.saved=tp&&tp.domecek&&tp.domecek.lessons;if(R.saved!==1) fail('uložení');
 console.log('KIDHOUSE',JSON.stringify(R));global.apiHook=null;
};
