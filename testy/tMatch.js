module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const R={}; const pe=[]; p.on('pageerror',e=>pe.push(e.message));
 let saved=null; global.apiHook=async(u,r)=>{ if(u.pathname.includes('progress.php')&&r.method()==='POST'){ try{saved=JSON.parse(r.postData());}catch(e){} return {status:200,body:{ok:true}};} return null;};
 const vw=+(process.env.VW||1280); await p.setViewport({width:vw,height:vw<500?844:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('aside button, nav button')].find(x=>/^Trezor/.test(x.textContent.trim())&&x.offsetParent!==null); b&&b.click();}); await sleep(900);
 R.card=await p.evaluate(()=>!!document.querySelector('[data-match-card]'));
 await p.evaluate(()=>{const c=document.querySelector('[data-match-card]'); const b=[...c.querySelectorAll('button')].find(x=>/Celá úroveň/.test(x.textContent)); b&&b.click();}); await sleep(150);
 await p.evaluate(()=>{const c=document.querySelector('[data-match-card]'); const b=[...c.querySelectorAll('button')].find(x=>x.textContent.trim()==='6'); b&&b.click();}); await sleep(150);
 await p.evaluate(()=>{const c=document.querySelector('[data-match-card]'); const b=[...c.querySelectorAll('button')].find(x=>x.textContent.trim()==='Hrát'); b&&b.click();}); await sleep(600);
 const ids=await p.evaluate(()=>({L:[...document.querySelectorAll('[data-match-side="l"]')].map(b=>[+b.dataset.matchId,b.textContent.trim()]),Rr:[...document.querySelectorAll('[data-match-side="r"]')].map(b=>[+b.dataset.matchId,b.textContent.trim()])}));
 R.counts=[ids.L.length,ids.Rr.length];
 R.noParen=ids.L.every(([,t])=>!/[()]/.test(t)); R.uniqueCz=new Set(ids.L.map(([,t])=>t.toLowerCase())).size===ids.L.length;
 R.shuffled=ids.L.map(x=>x[0]).join()!==ids.Rr.map(x=>x[0]).join();
 const click=(side,id)=>p.evaluate((s,i)=>document.querySelector(`[data-match-side="${s}"][data-match-id="${i}"]`)?.click(),side,id);
 // jedna chyba: první české s druhým překladem
 const a=ids.L[0][0], b=ids.L[1][0];
 await click('l',a); await sleep(80); await click('r',b); await sleep(900);
 R.errAfterWrong=await p.evaluate(()=>document.querySelector('[data-match-errors]')?.textContent.trim());
 for(const [id] of ids.L){ await click('l',id); await sleep(60); await click('r',id); await sleep(120);} await sleep(500);
 R.finishText=await p.evaluate(()=>document.querySelector('[data-match-result]')?.innerText.replace(/\s+/g,' ')||'');
 R.overflow=await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+1);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('[data-match-result] button')].find(x=>/Zpět do Trezoru/.test(x.textContent)); b&&b.click();}); await sleep(2500);
 R.closed=await p.evaluate(()=>!document.querySelector('[data-match-result]'));
 if(saved){ const c=saved.courses&&saved.courses[saved._course||'']; }
 R.savedKeys=saved?Object.keys(saved).slice(0,12):null; const S=saved&&(saved.user||saved.data||saved); R.saved=!!S && {xpTop:S.xp, best:S.matchBest, rev:[a,b].map(id=>(S.wordReviews||{})[String(id)]), mistakes:(S.mistakeWords||[]).length, courseBest:Object.fromEntries(Object.entries(S.courses||{}).map(([k,v])=>[k,v.matchBest]))};
 // host se neukládá na server – místo uložení musí vidět výzvu k registraci
 const saveOk=process.env.ROLE==='Host'
  ? [!R.saved,/Po registraci se ti spletená slovíčka uloží/.test(R.finishText)]
  : [!!R.saved&&R.saved.rev.every(x=>x&&x[0]===0),!!R.saved&&R.saved.mistakes>=2,!!R.saved&&!!R.saved.best&&R.saved.best['6']>0];
 R.ok=[R.card,R.counts.join()==='6,6',R.noParen,R.uniqueCz,R.shuffled,R.errAfterWrong==='Chyby: 1',/XP \+4/.test(R.finishText),!R.overflow,R.closed,...saveOk,pe.length===0];
 R.pe=pe;
 console.log('MATCH',JSON.stringify(R));
 if(R.ok.includes(false)) throw new Error('MATCH FAIL '+JSON.stringify(R.ok));
};
