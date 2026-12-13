module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const click=async(t)=>p.evaluate((t)=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes(t)&&!x.disabled);if(b){b.click();return true}return false},t);
 const txt=()=>p.evaluate(()=>document.body.innerText);
 p.on('dialog',d=>d.accept());
 global.apiHook=async(u,r)=>{ if(!u.pathname.includes('quiz.php'))return null;
   const res=await fetch('http://127.0.0.1:8765/api/quiz.php'+u.search,{method:r.method(),headers:{'Content-Type':'application/json',...(r.headers()['x-srma-request']?{'X-SRMA-Request':r.headers()['x-srma-request']}:{})},body:r.method()==='POST'?r.postData():undefined});
   return {status:res.status,body:await res.json()}; };
 const code=require('fs').readFileSync('/tmp/selfcode','utf8').trim();
 const R={code};
 await p.setViewport({width:390,height:844});
 await p.goto('http://test.local/?kviz='+code,{waitUntil:'networkidle0'}); await sleep(1500);
 let t=await txt(); R.modal=[t.includes('Nejsi přihlášený'), t.toUpperCase().includes('TVOJE PŘEZDÍVKA')];
 await p.type('#quiz-nick','Lucka'); await click('Hrát jako host'); await sleep(1200);
 t=await txt(); R.question=[/1\/\d+/.test(t), t.includes('⏱')];
 for(let i=0;i<12;i++){ const done=await p.evaluate(()=>document.body.innerText.includes('Založit účet zdarma')); if(done)break;
  await p.evaluate(()=>{const g=[...document.querySelectorAll('.grid button')].find(b=>!b.disabled&&b.closest('.fixed'));g&&g.click();}); await sleep(500);
  await click('Další')||await click('Výsledky'); await sleep(500);}
 t=await txt(); R.results=[t.includes('místo'), t.includes('Založit účet zdarma')];
 await click('Založit účet zdarma'); await sleep(800);
 t=await txt(); R.register=[t.includes('Registrace')&&!t.includes('Založit účet zdarma'), await p.evaluate(()=>!!document.querySelector('input[autocomplete="username"],input[type="email"]'))];
 t=await txt(); R.codeCard=t.toUpperCase().includes('MÁŠ KÓD OD UČITELE');
 // dřív se okénko s kódem bez odkazu ?kviz= skrývalo; dnes je na úvodní stránce vždy (QuizCodeCard) – kontrolujeme jen šířku
 await p.goto('http://test.local/',{waitUntil:'networkidle0'}); await sleep(1000);
 R.overflow=await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth);
 console.log('QGUEST',JSON.stringify(R));
 global.apiHook=null;
 const ok=[!!code,...R.modal,...R.question,...R.results,...R.register,R.codeCard,!R.overflow];
 if(ok.includes(false)) throw new Error('QGUEST FAIL '+JSON.stringify(R));};
