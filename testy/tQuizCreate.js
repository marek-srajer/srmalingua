module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const click=async(t)=>p.evaluate((t)=>{const b=[...document.querySelectorAll('button')].reverse().find(x=>x.textContent.includes(t)&&!x.disabled);if(b){b.click();return true}return false},t);
 const txt=()=>p.evaluate(()=>document.body.innerText);
 const typeIn=async(sel,val)=>{await p.evaluate((s)=>{const e=document.querySelector(s);e.focus();},sel); await p.type(sel,val);};
 p.on('dialog',d=>d.accept());
 global.apiHook=async(u,r)=>{ if(!u.pathname.includes('quiz.php'))return null;
   const res=await fetch('http://127.0.0.1:8765/api/quiz.php'+u.search,{method:r.method(),headers:{'Content-Type':'application/json',...(r.headers()['x-srma-request']?{'X-SRMA-Request':r.headers()['x-srma-request']}:{}),'X-Test-User':'1'},body:r.method()==='POST'?r.postData():undefined});
   return {status:res.status,body:await res.json()}; };
 const api=async(a,body)=>{const res=await fetch('http://127.0.0.1:8765/api/quiz.php?action='+a,{method:body?'POST':'GET',headers:{'Content-Type':'application/json','X-SRMA-Request':'1'},body:body?JSON.stringify(body):undefined});return res.json();};
 const R={};
 await p.reload({waitUntil:'networkidle0'}); await sleep(1200);
 await click('Učitelský profil'); await sleep(800);
 R.newBtn=await click('Nový kvíz'); await sleep(500);
 R.editor=/Nový kvíz/.test(await txt());
 const name='Můj test '+Date.now()%100000;
 await typeIn('#quiz-title',name);
 // otázka 1: vlastní výběr ze 3
 await typeIn('[aria-label="Zadání otázky 1"]','Jak se řekne pes?');
 const opt=async(q,k,v)=>{await p.evaluate((q,k)=>{const card=document.querySelector(`[aria-label="Zadání otázky ${q}"]`).closest('div.space-y-2');const ins=card.querySelectorAll('label input:not([type=radio])');ins[k].focus();},q,k); await p.keyboard.type(v);};
 await opt(1,0,'die Katze'); await opt(1,1,'der Hund'); await opt(1,2,'das Haus');
 await p.evaluate(()=>document.querySelector('[aria-label="Zadání otázky 1"]').closest('div.space-y-2').querySelectorAll('input[type=radio]')[1].click());
 // otázka 2: pravda/nepravda
 await click('Přidat otázku pravda / nepravda'); await sleep(200);
 await typeIn('[aria-label="Zadání otázky 2"]','„Haus“ je rodu středního.');
 // chybová validace: prázdná otázka 3
 await click('Přidat vlastní otázku'); await sleep(200);
 await click('Uložit kvíz'); await sleep(800);
 R.validation=(await txt()).match(/Otázka 3[^\n]*/)?.[0]||'';
 await p.evaluate(()=>[...document.querySelectorAll('[aria-label="Smazat otázku 3"]')].forEach(b=>b.click())); await sleep(200);
 await click('Uložit kvíz'); await sleep(1200);
 let t=await txt(); R.saved=t.includes(name); R.qcount=/2 otázky|2 otázek/.test(t);
 // uložená data
 const mine=await fetch('http://127.0.0.1:8765/api/quiz.php?action=mine',{headers:{'X-Test-User':'1'}}).then(r=>r.json());
 const q=(mine.quizzes||[]).find(x=>x.title===name); R.stored=q&&JSON.stringify(q.questions.map(x=>[x.p,x.o,x.c]));
 // spustit kód na doma
 await p.evaluate((name)=>{const card=[...document.querySelectorAll('div')].filter(d=>d.innerText&&d.innerText.startsWith('🇩🇪 '+name)||d.innerText.includes(name)).pop(); },name);
 const okSelf=await p.evaluate((name)=>{const cards=[...document.querySelectorAll('div')].filter(d=>d.textContent.includes(name)&&d.querySelector('button')&&[...d.querySelectorAll('button')].some(b=>b.textContent.includes('Kód na doma')));const c=cards[cards.length-1];if(!c)return false;[...c.querySelectorAll('button')].find(b=>b.textContent.includes('Kód na doma')).click();return true;},name);
 await sleep(1500); t=await txt(); const code=(t.match(/\b(\d{6})\b/)||[])[1]; R.self=okSelf&&!!code;
 // žák hraje: 1 správně, 1 špatně
 const P=await api('enter',{code,nick:'Ema'});
 const s=await api('play&token='+P.token); R.leak='c' in (s.question||{});
 const a1=await api('answer',{token:P.token,q:0,choice:1}); const a2=await api('answer',{token:P.token,q:1,choice:1});
 await api('finish',{token:P.token}); await sleep(2500);
 R.answers=[a1.ok&&a1.correct,a2.correct];
 t=await txt(); R.board=t.includes('Ema');
 console.log('QC',JSON.stringify(R));
 const ok=[R.newBtn,R.editor,/^Otázka 3: /.test(R.validation),R.saved,R.qcount,R.stored==='[["Jak se řekne pes?",["die Katze","der Hund","das Haus"],1],["„Haus“ je rodu středního.",["Pravda","Nepravda"],0]]',R.self,R.leak===false,!!R.answers[0]&&!R.answers[1],R.board];
 if(ok.includes(false)) throw new Error('QC FAIL '+JSON.stringify(ok)+' '+JSON.stringify(R));
};
