module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const click=async(t)=>p.evaluate((t)=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes(t)&&!x.disabled);if(b){b.click();return true}return false},t);
 global.saves=[]; global.apiHook=async(u,r)=>{ if(u.pathname.includes('progress.php')&&r.method()==='POST'){ try{const b=JSON.parse(r.postData()); global.saves.push(JSON.stringify(b).match(/"tour(Done|V)":[^,}]*/g));}catch(e){} } return null; };
 await p.setViewport({width:390,height:844}); await p.reload({waitUntil:'networkidle0'}); await sleep(2600);
 const t=await p.evaluate(()=>document.body.innerText);
 console.log('offerNew',t.includes('Chceš krátký návod?'),'offerUpd',t.includes('Velká aktualizace!'));
 if(!(await click('Ukázat novinky'))) await click('Ukázat návod'); await sleep(600);
 const res=[]; const texts=[];
 for(let i=0;i<20;i++){ const info=await p.evaluate(()=>{const d=document.querySelector('[aria-label="Návod po aplikaci"]'); if(!d) return null; return {title:d.querySelector('.text-lg').textContent.slice(0,24), text:d.innerText, n:d.querySelector('span').textContent.trim(), spot:!!d.querySelector('.pointer-events-none')};});
  if(!info) break; texts.push(info.text); res.push(`${info.n} ${info.title}${info.spot?'✓':'·'}`);
  await click(i===0?'Ukázat':'Další')||await click('Jdeme na to'); await sleep(700);}
 console.log(res.join('\n'));
 await sleep(1500); console.log('saved', JSON.stringify((global.saves||[]).slice(-1)));
 const closed=await p.evaluate(()=>!document.querySelector('[aria-label="Návod po aplikaci"]')); console.log('closed', closed);
 // spouštět s TOURDONE= (nový uživatel → celý návod)
 const all=texts.join('\n'); const saved=JSON.stringify((global.saves||[]).slice(-1));
 const bad=[!t.includes('Chceš krátký návod?')&&'offer', !/Denní úkoly/.test(all)&&'ukoly', !/Předhradí/.test(all)&&'predhradi', !/Dětský profil/.test(all)&&'deti', (process.env.ROLE==='Učitel')!==/Pro učitele/.test(all)&&'ucitel', res.length<(process.env.ROLE==='Učitel'?18:17)&&'pocet', /Budovy s bonusy/.test(all)&&'pevnost4', /stavitel|5 minut|samy vyrábějí|zrychluje/.test(all)&&'stary text', !/tourV\W+5/.test(saved)&&'tourV', !closed&&'closed'].filter(Boolean);
 if(bad.length) throw new Error('TOUR2 FAIL '+bad.join(','));
};
