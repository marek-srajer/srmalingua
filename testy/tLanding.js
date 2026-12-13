module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const pe=[]; p.on('pageerror',e=>pe.push(e.message));
 const emo=/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
 const out={};
 for(const [w,h] of [[1280,900],[390,844]]) for(const dark of [false,true]){
  await p.setViewport({width:w,height:h}); await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
  // tmavý režim se pamatuje i po načtení stránky → přepnout jen když je jinak, než chceme
  if(dark!==await p.evaluate(()=>document.documentElement.classList.contains('dark')||!!document.querySelector('.dark'))) { await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>/(tmavý|světlý) režim/i.test(b.getAttribute('aria-label')||b.title||''))?.click()); await sleep(300); }
  const r=await p.evaluate((emoSrc)=>{const emo=new RegExp(emoSrc,'u'); const h1=document.querySelector('h1'); const main=document.querySelector('[data-landing-main]');
   // emoji jen jako ozdoba s aria-hidden (🎒 u karty Učivo ze školy, 2. 12. 2026) nevadí; v textu být nemají
   const clean=main&&main.cloneNode(true); clean&&clean.querySelectorAll('[aria-hidden="true"]').forEach(e=>e.remove());
   return {h1:h1&&h1.textContent, overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth+1, emoji: clean? emo.test(clean.textContent):'nomain', dark:document.documentElement.classList.contains('dark')||!!document.querySelector('.dark')};},emo.source);
  out[`${w}${dark?'d':''}`]=r;
  if(!/^Skládej věty\./.test(r.h1||'')||r.overflow||r.emoji!==false||r.dark!==dark) throw new Error('LAND FAIL '+w+(dark?'d':'')+' '+JSON.stringify(r));
 }
 // CTA: Začít zdarma -> registrace
 await p.setViewport({width:1280,height:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(1200);
 await p.evaluate(()=>[...document.querySelectorAll('a,button')].find(b=>b.textContent.trim()==='Začít zdarma')?.click()); await sleep(600);
 out.register=await p.evaluate(()=>/Vytvořit nový účet/.test(document.getElementById('auth-form-card')?.innerText||''));
 // demo
 for(const w of ['Ich','trinke','Kaffee']){await p.evaluate((w)=>{const b=[...document.querySelectorAll('[data-demo] button')].find(x=>x.textContent.trim()===w); b&&b.click();},w); await sleep(100);}
 await p.evaluate(()=>[...document.querySelectorAll('[data-demo] button')].find(b=>b.textContent.trim()==='Zkontrolovat')?.click()); await sleep(400);
 out.demo=await p.evaluate(()=>/Správně/.test(document.querySelector('[data-demo]')?.innerText||''));
 out.socialNoEmoji=await p.evaluate(()=>{const n=document.querySelector('nav[aria-label="SrmaLingua na sociálních sítích"]'); return n? !/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(n.innerText):'nonav';});
 out.pe=pe;
 console.log('LAND',JSON.stringify(out));
 if(!out.register||!out.demo||out.socialNoEmoji!==true||pe.length) throw new Error('LAND FAIL '+JSON.stringify(out));
};
