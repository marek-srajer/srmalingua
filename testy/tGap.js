// Vrácení slova ze středu věty nechá prázdné místo; další vybrané slovo se vloží právě tam
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const base=require('./run3.js.user.json');
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('stats.php')&&r.method()==='POST') return {ok:true};
  if(u.pathname.includes('auth.php')&&u.search.includes('me')) return {ok:true,user:{...base,tourDone:true,tourV:4,seenIntros:[],calmMode:false}};
  return null;};
 const click=re=>p.evaluate(s=>{const re=new RegExp(s);const b=[...document.querySelectorAll('button')].find(x=>re.test(x.textContent.trim()));if(b){b.click();return true}return false},re);
 await p.setViewport({width:1280,height:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(2000);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button[title]')].find(x=>!x.disabled && /^1\. /.test(x.title)); b&&b.click();}); await sleep(1500);
 await click('Rozumím, začít'); await sleep(800);
 const corr=await p.evaluate(()=>{const l=LESSONS_DATA.find(l=>l.id==='l1');const m=document.body.innerText.match(/Věta (\d+)\/(\d+)/);return l.exercises[Number(m[1])-1].correctGerman;});
 const bank=w=>p.evaluate(w=>{const b=[...document.querySelectorAll('.min-h-\\[104px\\] button')].find(x=>x.textContent.trim()===w);b&&b.click();return !!b},w);
 const answer=()=>p.evaluate(()=>[...document.querySelectorAll('.min-h-\\[56px\\] > *')].map(x=>x.hasAttribute('data-gap')?'_':x.textContent.replace(/^\d+\./,'').replace(/\d+\. místo$/,'').trim()));
 for(const w of corr){await bank(w);await sleep(100);}
 const R={};
 // vrátit první slovo → na jeho místě zůstane díra
 await p.evaluate(()=>document.querySelector('.min-h-\\[56px\\] button').click()); await sleep(200);
 R.withGap=await answer();
 R.gapLabel=await p.evaluate(()=>document.querySelector('[data-gap]')?.textContent.trim());
 await bank(corr[0]); await sleep(200);
 R.filled=await answer();
 // vrácení posledního slova díru nedělá
 await p.evaluate(()=>[...document.querySelectorAll('.min-h-\\[56px\\] button')].pop().click()); await sleep(200);
 R.noGap=await p.evaluate(()=>!document.querySelector('[data-gap]'));
 await bank(corr[corr.length-1]); await sleep(200);
 await click('^Zkontrolovat$'); await sleep(600);
 R.correct=await p.evaluate(()=>/Výborně!/.test(document.body.innerText));
 R.ok=[R.withGap[0]==='_'&&R.withGap.length===corr.length, R.gapLabel==='1. ?', JSON.stringify(R.filled)===JSON.stringify(corr), R.noGap, R.correct];
 console.log('GAP',JSON.stringify(R));
 if(R.ok.includes(false)) throw new Error('GAP FAIL '+JSON.stringify(R.ok));
};
