// Chyták na místě slovesa: hláška o tvaru, ne „Chyba ve slovosledu“; přehozené sloveso dál hlásí slovosled
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('VERBFORM FAIL '+m+' '+JSON.stringify(R))};
 const base=require('./run3.js.user.json');
 global.apiHook=async(u,r)=>{ if(u.pathname.includes('auth.php')&&u.search.includes('me')) return {ok:true,user:{...base,tourDone:true,tourV:9}}; return null; };
 await p.reload({waitUntil:'networkidle0'}); await sleep(2000);
 const q=(f,...a)=>p.evaluate(f,...a);
 const click=re=>q(s=>{const re=new RegExp(s);const b=[...document.querySelectorAll('button')].find(x=>re.test(x.textContent.trim()));if(b){b.click();return true}return false},re);
 await q(()=>{const b=[...document.querySelectorAll('button[title]')].find(x=>!x.disabled && /^1\. /.test(x.title)); b&&b.click();}); await sleep(1500);
 await click('Rozumím, začít'); await sleep(800);
 // aktuální věta z banky: správné kartičky = correctGerman první úrovně, chyták = kartička navíc
 const ex=await q(()=>{const e=LESSONS_DATA[0].exercises[0];return {w:e.correctGerman,v:e.verbIndex??1,bank:[...document.querySelectorAll('.min-h-\\[104px\\] button')].map(b=>b.textContent.trim())};});
 R.ex=ex;
 const distr=ex.bank.find(t=>!ex.w.includes(t));
 if(!distr||!ex.w.every(t=>ex.bank.includes(t))) fail('banka nesedí s větou');
 const tap=async words=>{for(const w of words){await q(w=>{const b=[...document.querySelectorAll('.min-h-\\[104px\\] button')].find(x=>x.textContent.trim()===w);b&&b.click();},w);await sleep(60);}};
 const msg=()=>q(()=>document.body.innerText);
 // 1) správné pořadí, místo slovesa chyták
 await tap(ex.w.map((t,i)=>i===ex.v?distr:t)); await click('^Zkontrolovat$'); await sleep(400);
 R.form=(await msg()).match(/Na \d+\. místě[^\n]*/)?.[0];
 if((await msg()).includes('Chyba ve slovosledu')||!R.form) fail('chyták hlásí slovosled');
 if(!await click('^Opravit větu$')) fail('oprava');
 await sleep(300);
 // 2) sloveso na konci = opravdu chyba slovosledu
 await tap([...ex.w.filter((_,i)=>i!==ex.v),ex.w[ex.v]]); await click('^Zkontrolovat$'); await sleep(400);
 if(!(await msg()).includes('Chyba ve slovosledu')) fail('přehozené sloveso nehlásí slovosled');
 console.log('VERBFORM',JSON.stringify(R));
};
