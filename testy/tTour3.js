module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const R={}; const pe=[]; p.on('pageerror',e=>pe.push(e.message));
 await p.setViewport({width:1280,height:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(2000);
 R.offer=await p.evaluate(()=>document.body.innerText.match(/Novinka v SrmaLingua|novink[^\n]{0,60}/i)?.[0]||'');
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Ukázat|Spustit|Ano|Projít/.test(x.textContent)&&x.closest('[role=dialog],.fixed'));b&&b.click();}); await sleep(700);
 const titles=[]; for(let i=0;i<6;i++){ const t=await p.evaluate(()=>{const d=[...document.querySelectorAll('[role=dialog]')].pop(); return d?d.innerText.replace(/\s+/g,' ').slice(0,400):'';}); titles.push(t); const more=await p.evaluate(()=>{const d=[...document.querySelectorAll('[role=dialog]')].pop(); const b=d&&[...d.querySelectorAll('button')].find(x=>/^(Další|Ukázat|Jdeme na to!)$/.test(x.textContent.trim())); if(b){b.click();return true}return false;}); await sleep(500); if(!more) break; }
 R.titles=titles; R.pe=pe;
 const cl=await p.evaluate(()=>{const b=[...document.querySelectorAll('aside button')].find(x=>/Novinky/.test(x.textContent));return b?b.innerText.replace(/\s+/g,' '):'';}); R.novinky=cl;
 console.log('TOUR3',JSON.stringify(R));
 // spouštět s TOURV=4 (stávající uživatel → jen novinky z verze 5)
 const all=titles.join('\n');
 const bad=[!/učivo ze školy/.test(all)&&'uvod', !/Učivo ze školy/.test(all)&&'ucivo', /Spoj dvojice|Denní úkoly|Předhradí/.test(all)&&'stary krok', !/To je vše!/.test(titles.filter(Boolean).pop()||'')&&'konec', pe.length&&'pe'].filter(Boolean);
 if(bad.length) throw new Error('TOUR3 FAIL '+bad.join(','));
};
