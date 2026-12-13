// Tajná mise ?mise=silnice (LOGGEDOUT=1 Q=?mise=silnice): úvod, 10 vět (jedna chyba), spoj dvojice, konec; nic se neposílá na API kromě běžného načtení
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('MISE FAIL '+m+' '+JSON.stringify(R))};
 const posts=[];global.apiHook=async(u,r)=>{if(r.method()==='POST')posts.push(u.pathname);return null;};
 const q=(f,...a)=>p.evaluate(f,...a);
 await q(()=>{window.speechSynthesis.speak=()=>{}});
 if(!await q(()=>!!document.querySelector('[data-mise]'))) fail('mise se neotevřela');
 if(await q(()=>/Přihlásit|Registrace/.test(document.body.innerText))) fail('přihlašovací stránka místo mise');
 await q(()=>document.querySelector('[data-mise-start]').click()); await sleep(200);
 const n=await q(()=>MISE_SENTENCES.length);
 for(let k=0;k<n;k++){
  const words=await q(k=>MISE_SENTENCES[k].w.map(t=>t[0]),k);
  if(k===0){ // nejdřív špatně: kartička navíc
   await q(()=>document.querySelector('[data-mise-tile="under"]').click()); await sleep(80);
   await q(()=>[...document.querySelectorAll('.mise-cta')].pop().click()); await sleep(150);
   if(!await q(()=>!!document.querySelector('.mise-bad'))) fail('chyba se neukázala');
   await q(()=>document.querySelector('[data-mise-answer] [data-mise-tile="under"]').click()); await sleep(80);
  }
  if(k===1){ // mezera: celou větu, vrátit první slovo, vložit znovu
   for(const w of words){await q(w=>[...document.querySelectorAll('.mise-bank [data-mise-tile]')].find(x=>x.dataset.miseTile===w).click(),w);await sleep(50);}
   await q(()=>document.querySelector('[data-mise-answer] [data-mise-tile]').click()); await sleep(100);
   if(!await q(()=>!!document.querySelector('[data-mise-answer] [data-gap]'))) fail('mezera v misi');
   await q(w=>[...document.querySelectorAll('.mise-bank [data-mise-tile]')].find(x=>x.dataset.miseTile===w).click(),words[0]); await sleep(100);
   await q(()=>[...document.querySelectorAll('.mise-cta')].pop().click()); await sleep(150);
   if(!await q(()=>!!document.querySelector('.mise-ok'))) fail('věta po mezeře');
   await q(()=>[...document.querySelectorAll('.mise-cta')].pop().click()); await sleep(150);
   continue;
  }
  for(const w of words){
   const ok=await q(w=>{const b=[...document.querySelectorAll('.mise-bank [data-mise-tile]')].find(x=>x.dataset.miseTile===w);if(!b)return false;b.click();return true;},w);
   if(!ok) fail('chybí kartička '+w+' ve větě '+k);
   await sleep(60);
  }
  await q(()=>[...document.querySelectorAll('.mise-cta')].pop().click()); await sleep(150);
  if(!await q(()=>!!document.querySelector('.mise-ok'))) fail('věta '+k+' nevyšla');
  await q(()=>[...document.querySelectorAll('.mise-cta')].pop().click()); await sleep(150);
 }
 // dvojice: nejdřív omyl, pak všechny správně
 const pairs=await q(()=>MISE_PAIRS);
 R.pairs=pairs.length;
 const L=async en=>{await q(en=>document.querySelector(`[data-mise-left="${en}"]`).click(),en);await sleep(60);};
 const Rt=async cz=>{await q(cz=>document.querySelector(`[data-mise-right="${cz}"]`).click(),cz);await sleep(60);};
 await L(pairs[0][0]); await Rt(pairs[1][1]); await sleep(60);
 if(!await q(()=>/To nesedí/.test(document.body.innerText))) fail('omyl ve dvojicích');
 for(const [en,cz] of pairs){await L(en);await Rt(cz);}
 await q(()=>[...document.querySelectorAll('.mise-cta')].pop().click()); await sleep(200);
 R.end=await q(()=>document.querySelector('[data-mise]').innerText.replace(/\s+/g,' ').slice(0,80));
 if(!await q(()=>!!document.querySelector('[data-mise-app]'))) fail('konec mise');
 R.posts=posts.filter(x=>!/stats|visit/.test(x));
 if(R.posts.length) fail('mise něco ukládá');
 console.log('MISE',JSON.stringify(R));
};
