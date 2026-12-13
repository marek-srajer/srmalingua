module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const R={};
 const emo=/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
 await p.setViewport({width:1280,height:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 if(process.env.LOGGEDOUT){
  R.footers=await p.evaluate(()=>[document.querySelectorAll('footer').length,[...document.querySelectorAll('button')].filter(b=>/obchodní podmínky/i.test(b.textContent)).length,[...document.querySelectorAll('button')].filter(b=>/obchodní podmínky/i.test(b.textContent)&&!b.closest('footer')).length]);
  R.bugLinksBottom=await p.evaluate(()=>[...document.querySelectorAll('footer button')].filter(b=>/Nahlásit chybu/.test(b.textContent)).length);
  R.legalInFooter=await p.evaluate(()=>/Marek Šrajer/.test(document.querySelector('footer')?.innerText||'') && /obchodní podmínky/i.test(document.querySelector('footer')?.innerText||''));
  R.dupFreeLine=await p.evaluate(()=>[...document.querySelectorAll('p')].filter(x=>/bez reklam a bez sledovacích/.test(x.textContent)).length);
  R.cardEmoji=await p.evaluate((s)=>new RegExp(s,'u').test(document.getElementById('auth-form-card').innerText),emo.source);
  R.upperLabels=await p.evaluate(()=>[...document.querySelectorAll('#auth-form-card label')].filter(l=>getComputedStyle(l).textTransform==='uppercase').length);
  R.quizEmoji=await p.evaluate((s)=>{const l=document.querySelector('label[for="quiz-code"]');return l?new RegExp(s,'u').test(l.closest('div').innerText)||getComputedStyle(l).textTransform==='uppercase':'nolabel';},emo.source);
 } else {
  const t=await p.evaluate(()=>document.body.innerText);
  R.noInfinite=!/nekonečných/.test(t); R.tests=[/Umím slovíčka – přeskočit první lekce/.test(t),/Umím věty – odemknout kapitoly/.test(t),!/Mám základy/.test(t),!/Test úrovně/.test(t)];
  await p.setViewport({width:390,height:844}); await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
  const m=await p.evaluate(()=>document.body.innerText); R.mobileTests=[/Umím slovíčka/.test(m),/Umím věty/.test(m)];
 }
 console.log('POLISH',JSON.stringify(R));
 const ok=process.env.LOGGEDOUT
  ? [R.footers.join()==='1,1,0',R.bugLinksBottom===1,R.legalInFooter,R.dupFreeLine===1,R.cardEmoji===false,R.upperLabels===0,R.quizEmoji===false]
  : [R.noInfinite,...R.tests,...R.mobileTests];
 if(ok.includes(false)) throw new Error('POLISH FAIL '+JSON.stringify(R));
};
