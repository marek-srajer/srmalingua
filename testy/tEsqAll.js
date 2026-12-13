const S=require('./esq.json');
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 await p.setViewport({width:1280,height:900});
 // příběhy jsou dál na Cestě; testovací uživatel nemá ve španělštině nic hotového → odemknout vše (unlockedAll se vede po jazycích)
 const base=require('./run3.js.user.json');
 global.apiHook=async(u)=>u.pathname.includes('auth.php')&&u.search.includes('action=me')?{ok:true,user:{...base,courses:{es:{xp:0,unlockedAll:true}},tourDone:true,tourV:Number(process.env.TOURV||0)}}:null;
 const res=[]; let bad=0;
 for(const st of S){
  await p.reload({waitUntil:'networkidle0'}); await sleep(2000);
  await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.startsWith('Teď ne')); if(b) b.click();}); await sleep(200);
  const o=await p.evaluate((t)=>{const b=[...document.querySelectorAll('button[title]')].find(x=>x.title.startsWith(t+' –')); if(!b) return 'nobtn'; if(b.disabled) return 'dis'; b.click(); return 'ok';},st.title);
  if(o!=='ok'){res.push(st.title+': '+o);bad++;continue;}
  await sleep(1200);
  await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes('Rozumím, začít')); if(b) b.click();}); await sleep(600);
  let ok=0, fails=[];
  for(let k=0;k<10;k++){
   const bank=await p.evaluate(()=>[...document.querySelectorAll('button')].map(b=>b.textContent.trim()));
   const cz=await p.evaluate(()=>document.body.innerText);
   let row=st.rows.find(r=>cz.includes('„'+r[0]+'“')) || st.rows.find(r=>r[1].every(t=>bank.includes(t)) && !cz.includes('„'+r[0]));
   if(!row){fails.push('row?'+k);break;}
   for(const w of row[1]){ await p.evaluate((w)=>{const b=[...document.querySelectorAll('button')].reverse().find(x=>x.textContent.trim()===w); b&&b.click();},w); await sleep(120);}
   await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Zkontrolovat')?.click()); await sleep(700);
   const good=await p.evaluate(()=>/Muy bien|Naprosto správná/.test(document.body.innerText));
   if(good) ok++; else fails.push(row[0]);
   await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>/^(POKRAČOVAT|Pokračovat|Další)/.test(b.textContent.trim()))?.click()); await sleep(700);
  }
  res.push(`${st.title}: ${ok}/10 ${fails.join(' | ')}`); if(ok!==10) bad++;
 }
 console.log(res.join('\n'));
 // každý příběh Don Quijota projde 10/10 se správnými větami z esq.json
 if(bad||res.length!==S.length) throw new Error('ESQ FAIL '+JSON.stringify(res));
};
