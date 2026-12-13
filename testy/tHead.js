module.exports=async(p)=>{await p.setViewport({width:1280,height:900}); await new Promise(r=>setTimeout(r,2000));
 const r=await p.evaluate(()=>{const h=document.querySelector('header'); const a=document.querySelector('aside');
  return {header:h&&h.innerText.replace(/\s+/g,' ').slice(0,120), tagline:/nejdůležitějších slovíček • Skládání/.test(h?.innerText||''), sideBrand:/Bez psaní/.test(a?.innerText||''), prof:/Dark Mode|Tempo výuky|Trénink chyb/.test(document.body.innerText)};});
 console.log('HEAD',process.env.ROLE,JSON.stringify(r));
 // hlavička je jen logo + role + čísla; starý slogan, značka v postranním panelu ani nastavení z Profilu na Cestě nejsou
 if(!/^SrmaLingua/.test(r.header||'')||(process.env.ROLE==='Admin'&&!/ADMIN/.test(r.header))||r.tagline||r.sideBrand||r.prof) throw new Error('HEAD FAIL '+JSON.stringify(r));};
