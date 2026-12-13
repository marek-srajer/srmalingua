// Pozvi kamaráda: karta na hlavní stránce sdílí odkaz; bonus ze serveru po uložení přidá ochranu série a ukáže oznámení
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('INVITE FAIL '+m+' '+JSON.stringify(R))};
 const base=require('./run3.js.user.json');let bonus=1;const saves=[];
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('auth.php')&&u.search.includes('me')) return {ok:true,user:{...base,tourDone:true,tourV:4,streakFreezes:0}};
  if(u.pathname.includes('social.php')&&u.search.includes('invite_get')) return {ok:true,code:'abc12345',uses:0};
  if(u.pathname.includes('progress.php')&&r.method()==='POST'){try{saves.push(JSON.parse(r.postData()).user)}catch(e){} const b=bonus;bonus=0;return b?{ok:true,freezeBonus:b}:{ok:true};}
  return null;};
 await p.setViewport({width:1280,height:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 const q=(f,...a)=>p.evaluate(f,...a);
 await q(()=>{navigator.share=undefined;window.__copied='';Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:t=>{window.__copied=t;return Promise.resolve()}}})});
 R.card=await q(()=>!!document.querySelector('[data-invite-card]'));
 if(!R.card) fail('karta');
 await q(()=>document.querySelector('[data-invite-card] button').click()); await sleep(400);
 R.copied=await q(()=>window.__copied);
 if(R.copied!=='https://www.srma.cz/?pozvanka=abc12345') fail('odkaz');
 // uložení postupu vrátí bonus → oznámení a ochrana série +1
 // jakékoli uložení postupu (tady zkušební) dostane od serveru bonus
 await q(()=>scheduleProgressSave(hydrateUserAccount({id:'probe',username:'Probe'}),0)); await sleep(2500);
 R.notice=await q(()=>document.querySelector('[data-freeze-notice]')?.innerText||'');
 if(!/ochranu série navíc/.test(R.notice)) fail('oznámení');
 R.freezes=saves.filter(x=>x.username!=='Probe').map(x=>x.streakFreezes);
 if(!R.freezes.includes(1)) fail('ochrana série se neuložila');
 console.log('INVITE',JSON.stringify(R));
};
