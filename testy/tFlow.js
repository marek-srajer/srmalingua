module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const pe=[]; p.on('pageerror',e=>pe.push(e.message));
 const saves=[]; global.apiHook=async(u,r)=>{ if(u.pathname.includes('progress.php')&&r.method()==='POST'){try{saves.push(JSON.parse(r.postData()))}catch(e){}} return null; };
 await p.setViewport({width:1280,height:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(1800);
 const lid=await p.evaluate(()=>{const b=[...document.querySelectorAll('button[title]')].find(x=>!x.disabled && x.className.includes('emerald-500')); if(!b) return null; const t=b.title.split(' – ')[0]; const l=LESSONS_DATA.find(l=>l.title===t); b.click(); return l&&l.id;});
 await sleep(1200); await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes('Rozumím, začít')); b&&b.click();}); await sleep(600);
 let ok=0, wrong=0, heartsAfterWrong=null;
 for(let k=0;k<16;k++){
  const ex=await p.evaluate((lid)=>{const l=LESSONS_DATA.find(l=>l.id===lid); const m=document.body.innerText.match(/Věta (\d+)\/(\d+)/); if(!m) return null; const i=Number(m[1])-1; return {i,corr:l.exercises[i].correctGerman,dis:l.exercises[i].tiles.filter(t=>/-d-/.test(t.id)).map(t=>t.text)};},lid);
  if(!ex) break;
  const makeWrong = wrong===0 && ex.i===1 && ex.dis.length>0;
  const seq = makeWrong ? [...ex.corr.slice(0,-1), ex.dis[0]] : ex.corr;
  for(const w of seq){ await p.evaluate((w)=>{const b=[...document.querySelectorAll('button')].reverse().find(x=>x.textContent.trim()===w); b&&b.click();},w); await sleep(150);}
  await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Zkontrolovat')?.click()); await sleep(700);
  const good=await p.evaluate(()=>/Muy bien|Naprosto správn/.test(document.body.innerText));
  if(good) ok++; else { wrong++; heartsAfterWrong=await p.evaluate(()=>(document.body.innerText.match(/\b(\d)\/5\b/)||[])[0]); }
  if(!good){
   const btns=await p.evaluate(()=>[...document.querySelectorAll('button')].map(b=>b.textContent.trim()).filter(x=>x.length<40).slice(-12));
   if(k<3) console.log('AFTERWRONG',JSON.stringify(btns));
   await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>/^(Zkusit znovu|Opravit|Rozumím|POKRAČOVAT|Pokračovat)/i.test(b.textContent.trim()))?.click()); await sleep(500);
   await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Vymazat')?.click()); await sleep(300);
   continue;
  }
  await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>/^(POKRAČOVAT|Pokračovat|Další|Rozumím)/i.test(b.textContent.trim()))?.click()); await sleep(700);
 }
 await sleep(1200);
 const t=await p.evaluate(()=>document.body.innerText);
 const fin=t.slice(0,400).replace(/\n/g,' / ');
 await sleep(1500);
 const all=JSON.stringify(saves);
 const R={course:await p.evaluate(()=>ACTIVE_COURSE),lid,exLen:await p.evaluate((lid)=>{const l=LESSONS_DATA.find(l=>l.id===lid);return l?playableLesson(l).exercises.length:0;},lid),ok,wrong,heartsAfterWrong,saves:saves.length,lessonSaved:all.includes('"'+lid+'"'),pe};
 console.log('FLOW',JSON.stringify(R));
 console.log('END',fin.slice(0,300));
 // celá lekce projde, jedna chyba ubere srdíčko, dokončená lekce se uloží
 if(!lid||R.ok!==R.exLen||R.wrong!==1||R.heartsAfterWrong!=='4/5'||!R.lessonSaved||pe.length) throw new Error('FLOW FAIL '+JSON.stringify(R));
};
