// Chybovník ukazuje úroveň podle vět, ne natvrdo A1 (hlášení 28. 11.: věta B1/B2 měla „A1“)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('MISTAKELEVEL FAIL '+m+' '+JSON.stringify(R))};
 const base=require('./run3.js.user.json');let ids=[];
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('auth.php')&&u.search.includes('me')) return {ok:true,user:{...base,tourDone:true,tourV:4,completedLessons:['l1'],courses:{de:{xp:40,completedLessons:['l1'],masteredWordIds:[],mistakeExerciseIds:ids}},mistakeExerciseIds:ids,xp:40}};
  if(r.method()==='POST') return {ok:true};
  return null;};
 const q=(f,...a)=>p.evaluate(f,...a);
 await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('srma_course','de')}catch(e){}});
 await p.setViewport({width:1280,height:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(1200);
 ids=await q(()=>{const L=Object.values({...LESSONS_DATA});const g=id=>L.find(l=>l.id===id).exercises[0].id;return [g('b1x-1'),g('b2x-1')];});
 R.ids=ids;
 await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 await q(()=>{window.speechSynthesis.speak=()=>{}});
 const ok=await q(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Chybovník \(2\)/.test(x.textContent));b&&b.click();return !!b;});
 if(!ok) fail('tlačítko Chybovníku');
 await sleep(800);
 R.head=await q(()=>(document.body.innerText.match(/[A-C][12](–[A-C][12])? · CHYBOVNÍK/i)||[''])[0]);
 if(!/^B1–B2 · CHYBOVNÍK/i.test(R.head)) fail('úroveň');
 console.log('MISTAKELEVEL',JSON.stringify(R));
};
