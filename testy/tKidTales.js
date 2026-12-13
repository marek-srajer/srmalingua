// Pohádky pro malé: zvuk se pustí (soubor existuje), špatný obrázek = „Skoro!“, správný = překlad, konec = +1 hvězdička a uložení.
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('TALES FAIL '+m+' '+JSON.stringify(R))};
 const saves=[];
 global.apiHook=async(u,r)=>{if(u.pathname.includes('progress.php')&&r.method()==='POST'){try{saves.push(JSON.parse(r.postData()).user)}catch(e){}return {ok:true};}return null;};
 const q=(f,...a)=>p.evaluate(f,...a);
 await p.evaluateOnNewDocument(()=>{window.__played=[];const P=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){window.__played.push(this.src);setTimeout(()=>this.onended&&this.onended(),10);return Promise.resolve();};});
 await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 if(!await q(()=>!!document.querySelector('[data-kid-tales]'))) fail('karta pohádek');
 R.titles=await q(()=>[...document.querySelectorAll('[data-kid-tale-open]')].map(b=>b.dataset.kidTaleOpen).join());
 if(R.titles!=='cat,ball,snowman') fail('seznam');
 const stars0=await q(()=>+document.querySelector('[data-kid-stars]').textContent.trim());
 await q(()=>document.querySelector('[data-kid-tale-open="cat"]').click()); await sleep(400);
 R.audio=await q(()=>window.__played[0]);
 if(!/audio\/deti\/cs\/pohadka\.m4a$/.test(R.audio||'')) fail('pokyn');
 await sleep(100); R.audio=await q(()=>window.__played[1]);
 if(!/audio\/pohadky\/cat-1\.m4a$/.test(R.audio||'')) fail('zvuk');
 const st=await q(async s=>(await fetch(s)).status,R.audio); if(st!==200) fail('soubor zvuku '+st);
 // 1. věta: kočka; špatně (pes) → Skoro, pak správně
 await q(()=>document.querySelector('[data-kid-tale-pic="dog"]').click()); await sleep(150);
 if(!/Skoro/.test(await q(()=>document.querySelector('[data-kid-tale]').innerText))) fail('špatně');
 if(!await q(()=>window.__played.some(x=>/pohadka-skoro\.m4a$/.test(x)))) fail('zvuk skoro');
 await q(()=>document.querySelector('[data-kid-tale-pic="cat"]').click()); await sleep(150);
 if(!/To je malá kočka/.test(await q(()=>document.querySelector('[data-kid-tale]').innerText))) fail('překlad');
 const answers=['cat','hungry','fish','swim','bird','tree','milk','happy'];
 for(let i=0;i<8;i++){
  if(i>0){await q(a=>document.querySelector(`[data-kid-tale-pic="${a}"]`).click(),answers[i]);await sleep(120);}
  await q(()=>document.querySelector('[data-kid-tale-next]').click()); await sleep(200);
 }
 if(await q(()=>!!document.querySelector('[data-kid-tale]'))) fail('konec');
 const stars1=await q(()=>+document.querySelector('[data-kid-stars]').textContent.trim());
 if(stars1!==stars0+1) fail('hvězdička '+stars0+'→'+stars1);
 await sleep(1500);
 const last=saves[saves.length-1]; if(!last||last.kids.stars!==stars1) fail('uložení');
 R.played=await q(()=>window.__played.length); if(R.played<8) fail('zvuky vět');
 // druhá pohádka hned potom: český pokyn znovu nezazní (nejvýš jednou za hodinu), věta ano
 await q(()=>document.querySelector('[data-kid-tale-open="ball"]').click()); await sleep(300);
 R.prompts=await q(()=>window.__played.filter(x=>/deti\/cs\/pohadka\.m4a$/.test(x)).length);
 if(R.prompts!==1) fail('pokyn podruhé');
 if(!await q(()=>window.__played.some(x=>/pohadky\/ball-1\.m4a$/.test(x)))) fail('věta druhé pohádky');
 console.log('TALES',JSON.stringify(R));
};
