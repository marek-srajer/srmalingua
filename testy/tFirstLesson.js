// Po registraci rovnou první lekce (8 vět), návod se nabídne až po ní a po zavření oslavy
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('FIRSTLESSON FAIL '+m+' '+JSON.stringify(R))};
 const base=require('./run3.js.user.json');
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('auth.php')&&u.search.includes('me')) return {ok:true,user:{...base,tourDone:false,tourV:0,completedLessons:[],xp:0,courses:{de:{xp:0,completedLessons:[],masteredWordIds:[]}},seenIntros:[]}};
  if(r.method()==='POST') return {ok:true};
  return null;};
 // příznak, který po registraci nastaví handleAuthenticate
 await p.evaluateOnNewDocument(()=>{try{sessionStorage.setItem('srma_first_lesson','1');localStorage.setItem('srma_course','de')}catch(e){}});
 await p.setViewport({width:1280,height:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(2500);
 const q=(f,...a)=>p.evaluate(f,...a);
 const txt=()=>q(()=>document.body.innerText);
 const click=re=>q(s=>{const re=new RegExp(s);const b=[...document.querySelectorAll('button')].find(x=>re.test(x.textContent.trim()));if(b){b.click();return true}return false},re);
 await q(()=>{window.speechSynthesis.speak=()=>{}});
 if(/Chceš krátký návod/.test(await txt())) fail('návod přes lekci');
 await click('Rozumím, začít'); await sleep(600);
 R.head=(await txt()).match(/Věta \d+\/\d+/)?.[0];
 if(R.head!=='Věta 1/8') fail('lekce s 8 větami');
 for(let k=0;k<8;k++){
  const words=await q(()=>{const l=LESSONS_DATA.find(l=>l.id==='l1');const m=document.body.innerText.match(/Věta (\d+)\/(\d+)/);return m?l.exercises[Number(m[1])-1].correctGerman:null;});
  if(!words) break;
  for(const w of words){await q(w=>{const b=[...document.querySelectorAll('.min-h-\\[104px\\] button')].find(x=>x.textContent.trim()===w);b&&b.click();},w);await sleep(60);}
  await click('^Zkontrolovat$'); await sleep(400);
  await click('^Pokračovat$'); await sleep(500);
 }
 await sleep(1800);
 R.afterLesson=(await txt()).slice(0,200).replace(/\s+/g,' ');
 R.tourDuringCelebration=/Chceš krátký návod/.test(await txt());
 if(R.tourDuringCelebration) fail('návod přes oslavu');
 await q(()=>document.querySelector('button[aria-label="Zavřít"]')?.click()); await sleep(2000);
 R.tourAfter=/Chceš krátký návod/.test(await txt());
 if(!R.tourAfter) fail('návod se po lekci nenabídl');
 R.flag=await q(()=>sessionStorage.getItem('srma_first_lesson'));
 if(R.flag) fail('příznak zůstal');
 console.log('FIRSTLESSON',JSON.stringify(R));
};
