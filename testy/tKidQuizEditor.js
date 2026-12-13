// Kvízy pro malé: sestavení kvízu z tématu, kontrola obrázků a editor (ROLE=Učitel)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const ok=(c,m)=>{if(!c)throw new Error('FAIL '+m);console.log('ok',m)};
 const click=async(t)=>p.evaluate((t)=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes(t)&&!x.disabled);if(b){b.click();return true}return false},t);
 // buildCount + choiceOk: všech 22 témat
 const r=await p.evaluate(()=>{const out=[];for(const t of KIDS_COURSES.en.topics){const qs=buildKidQuiz(t);out.push({id:t.id,n:qs.length,exp:t.words.length,
  bad:qs.filter(q=>q.o.length!==3||q.o[q.c]!==t.words.find(w=>w.word===q.p).pic||!kidPicChoiceOk(q.p,q.o)).length})}
  return {out,orange:kidPicChoiceOk('orange',['orange','orange-fruit']),dog:kidPicChoiceOk('dog',['dog','cat']),dup:kidPicChoiceOk('dog',['dog','dog']),none:kidPicChoiceOk('dog',['cat','cow'])}});
 ok(r.out.length===22&&r.out.every(x=>x.n===x.exp&&x.bad===0),'buildCount '+JSON.stringify(r.out));
 ok(r.out.find(x=>x.id==='cisla').n===10&&r.out.find(x=>x.id==='zviratka').n===8,'počty 10 a 8');
 ok(!r.orange&&r.dog&&!r.dup&&!r.none,'choiceOk '+JSON.stringify(r));
 // UI
 let posts=[];
 global.apiHook=async(u,r)=>{ if(!u.pathname.includes('quiz.php'))return null; const a=u.searchParams.get('action');
  if(r.method()==='POST'&&a==='save')posts.push(JSON.parse(r.postData()));
  if(a==='mine')return {body:{ok:true,games:[],quizzes:posts.length?[{id:5,title:posts[0].title,course:'en-deti',level:'A1',questions:posts[0].questions,updatedAt:'2026-11-25 08:00:00'}]:[]}};
  return {ok:true}; };
 await p.reload({waitUntil:'networkidle0'}); await sleep(1200);
 await click('Učitelský profil'); await sleep(800);
 ok(await click('Kvíz pro malé'),'tlačítko Kvíz pro malé'); await sleep(400);
 ok(await click('Zvířátka'),'téma Zvířátka'); await sleep(500);
 const e=await p.evaluate(()=>{const cards=[...document.querySelectorAll('[data-kq]')];const q0=cards[0];
  const sel=q0.querySelector('[aria-label^="Špatná odpověď"]');const o=[...sel.options].map(x=>x.value);const word=KIDS_COURSES.en.topics.flatMap(t=>t.words).find(w=>w.pic===q0.querySelector('select').value).word;
  return {n:cards.length,opts:o,same:o.filter(v=>KIDS_COURSES.en.topics.flatMap(t=>t.words).some(w=>w.pic===v&&w.word===word)).length}});
 ok(e.n===8,'editor má 8 otázek '+e.n);
 ok(e.opts.length>1&&e.same===0,'ve výběru špatných není obrázek se stejným slovem');
 // strop 40 otázek
 for(let i=0;i<40;i++)await click('Přidat otázku');
 await sleep(300);
 const cap=await p.evaluate(()=>({n:document.querySelectorAll('[data-kq]').length,dis:[...document.querySelectorAll('button')].find(b=>b.textContent.includes('Přidat otázku')).disabled}));
 ok(cap.n===40&&cap.dis,'strop 40 otázek '+JSON.stringify(cap));
 await click('Zpět'); await sleep(300);
 ok(await click('Kvíz pro malé'),'znovu Kvíz pro malé'); await sleep(300);
 ok(await click('Zvířátka'),'znovu Zvířátka'); await sleep(500);
 // změna slova u otázky 1 na obrázek z jiného tématu (barva orange)
 await p.select('[aria-label="Slovo otázky 1"]','orange'); await sleep(300);
 // přidání 3. špatného obrázku u otázky 2
 ok(await p.evaluate(()=>{const b=document.querySelector('[data-kq="1"]').querySelector('[aria-label="Přidat obrázek"]');if(!b||b.disabled)return false;b.click();return true}),'＋ obrázek'); await sleep(200);
 ok(await click('Přidat otázku'),'Přidat otázku'); await sleep(300);
 ok(await click('Uložit kvíz'),'Uložit'); await sleep(800);
 ok(posts.length===1,'save odeslán');
 const s=posts[0];
 ok(s.course==='en-deti'&&s.level==='A1'&&s.title==='Zvířátka'&&s.questions.length===9&&s.questions.every(q=>q.k==='pic'&&q.o.length>=3&&q.t===30),'save tvar '+JSON.stringify(s).slice(0,160));
 const q0=s.questions[0];
 ok(q0.p==='orange'&&q0.o[q0.c]==='orange','změna slova: p a správný obrázek '+JSON.stringify(q0));
 ok(await p.evaluate((qs)=>qs.every(q=>kidPicChoiceOk(q.p,q.o)&&kidWordOfPic(q.o[q.c])===q.p),s.questions),'všechny otázky projdou kidPicChoiceOk');
 ok(s.questions[1].o.length===4,'3 špatné obrázky = 4 možnosti');
 ok(new Set(s.questions.map(q=>q.p)).size===9,'nová otázka má nové slovo');
 ok((await p.evaluate(()=>document.body.innerText)).includes('🧸 Pro malé'),'seznam: Pro malé');
 // Upravit otevře dětský editor
 ok(await click('Upravit'),'Upravit'); await sleep(500);
 ok(await p.evaluate(()=>document.querySelectorAll('[data-kq]').length)===9,'úprava otevře dětský editor');
 global.apiHook=null;};
