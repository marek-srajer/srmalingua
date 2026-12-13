module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const posted=[]; const prev=global.apiHook; const R={};
 global.apiHook=async(u,r)=>{ const path=u.pathname+u.search;
   if(path.includes('classes.php')){ if(r.method()==='POST'){posted.push(path+' '+r.postData()); return {ok:true};}
     if(u.search.includes('overview')) return {ok:true, owned:[{id:5,name:'7.A',course:'de',code:'ABC123',students:2,task:null,quiz:{code:'482913',title:'Zvířata',open:true}}], member:{id:9,name:'8.B',course:'de',students:20,task:null,quiz:{code:'111222',title:'Barvy'},teacher:'Učitelka'}};
     if(u.search.includes('students')) return {ok:true, class:{id:5,name:'7.A',course:'de',students:2,task:null,quiz:{code:'482913',title:'Zvířata'}}, students:[{id:1,name:'Pepa',xp:10,streak:1,last:'2026-11-19',lessons:3,taskDone:false,quizDone:true},{id:2,name:'Jana',xp:5,streak:0,last:'',lessons:1,taskDone:false,quizDone:false}]}; }
   if(path.includes('quiz.php?action=mine')) return {ok:true, quizzes:[], games:[{id:1,quizId:1,code:'482913',mode:'self',status:'open',title:'Zvířata',course:'de',createdAt:'',closesAt:'2026-12-01 00:00:00',players:1},{id:2,quizId:1,code:'999000',mode:'self',status:'open',title:'Jídlo',course:'de',createdAt:'',closesAt:'2026-12-01 00:00:00',players:0}]};
   if(path.includes('quiz.php?action=join')) return {ok:true, info:{title:'Barvy',count:5,level:'A1',teacher:'Učitelka',mode:'self'}};
   return prev?prev(u,r):undefined; };
 await p.reload({waitUntil:'networkidle0'});
 const click=async(t)=>p.evaluate((t)=>{const b=[...document.querySelectorAll('button')].filter(x=>x.innerText.includes(t)&&x.offsetParent).pop(); if(b){b.click();return true}return false},t);
 // Cesta card for student
 await sleep(800); const cesta=await p.evaluate(()=>document.body.innerText);
 R.cestaQuiz=/Kvíz – 8\.B/i.test(cesta) && /Barvy/.test(cesta); console.log('C cestaQuiz', R.cestaQuiz);
 await click('Hrát kvíz'); await sleep(800); const m=await p.evaluate(()=>document.body.innerText); R.modal=/Barvy/.test(m) && /(Hrát|Začít|přezdív)/i.test(m); console.log('C modal', R.modal);
 await p.keyboard.press('Escape'); await sleep(300);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Zavřít/.test(x.getAttribute('aria-label')||'')&&x.offsetParent); b&&b.click();}); await sleep(300);
 await click('Komunita'); await sleep(500); await click('Třída'); await sleep(700);
 let t=await p.evaluate(()=>document.body.innerText); R.memberQuiz=/Kvíz: Barvy/.test(t); console.log('C memberQuiz', R.memberQuiz);
 // teacher detail
 const opened=await click('Žáci a úkol'); await sleep(900);
 t=await p.evaluate(()=>document.body.innerText); R.teacher=[/Kvíz pro třídu/.test(t), /Kvíz\n/.test(t)||/\tKvíz/.test(t), opened]; console.log('C teacherQuizBox', JSON.stringify(R.teacher));
 const sel=await p.evaluate(()=>{const s=document.querySelector('select[aria-label="Kvíz pro třídu"]'); if(!s) return null; const v=s.value; s.value='999000'; s.dispatchEvent(new Event('change',{bubbles:true})); return [v,[...s.options].map(o=>o.textContent).join('|')];}); await sleep(200);
 console.log('C select', JSON.stringify(sel));
 await p.evaluate(()=>{const s=document.querySelector('select[aria-label="Kvíz pro třídu"]'); const setter=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set; setter.call(s,'999000'); s.dispatchEvent(new Event('change',{bubbles:true}));}); await sleep(200);
 await click('Uložit kvíz'); await sleep(700);
 console.log('C posted', posted.filter(x=>x.includes('assign_quiz')).join(' || '));
 const ok=[R.cestaQuiz,R.modal,R.memberQuiz,...R.teacher,!!sel&&sel[0]==='482913'&&sel[1]==='— bez kvízu —|Zvířata (482913)|Jídlo (999000)',posted.includes('/api/classes.php?action=assign_quiz {"classId":5,"code":"999000"}')];
 if(ok.includes(false)) throw new Error('CLASSQUIZ FAIL '+JSON.stringify(ok)+' '+JSON.stringify(posted));
};
