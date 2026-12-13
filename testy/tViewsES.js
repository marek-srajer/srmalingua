module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const R=[];
 // na mobilu má spodní lišta krátké popisky (Trezor, Vzorce), na počítači boční panel dlouhé
 for (const [w,h] of [[390,844],[1280,800]]) {
 await p.setViewport({width:w,height:h});
 await p.evaluate(()=>localStorage.setItem('srma_course','es'));await p.reload({waitUntil:'networkidle0'});await sleep(1200);
 for (const [v,re] of [['Trezor','^Trezor'],['Vzorce','^(Větné vzorce|Vzorce)'],['Profil','^Profil'],['Cesta','^Cesta']]) {
  const ok=await p.evaluate((s)=>{const re=new RegExp(s);const b=[...document.querySelectorAll('button')].find(x=>re.test(x.textContent.trim())&&x.offsetParent);if(b){b.click();return true}return false},re);
  await sleep(700);
  const r=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth}));
  const snippet=await p.evaluate(()=>{const t=document.body.innerText;const m=t.match(/(Me gusta|el agua|Sloveso nese osobu|Kdo jsem)[^\n]{0,60}/);return m?m[0]:''});
  console.log(w,v,ok,'overflow',r.sw>r.cw,snippet);
  R.push({w,v,ok,overflow:r.sw>r.cw,snippet});
 }
 }
 // každé zobrazení jde otevřít, nic nepřetéká do šířky; Vzorce a Cesta ukazují španělský obsah
 const bad=R.filter(x=>!x.ok||x.overflow||(x.v==='Vzorce'&&!/Sloveso nese osobu/.test(x.snippet))||(x.v==='Cesta'&&!/Kdo jsem/.test(x.snippet)));
 if(bad.length) throw new Error('VIEWSES FAIL '+JSON.stringify(bad));
};
