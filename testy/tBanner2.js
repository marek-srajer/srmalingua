module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const base=require('./run3.js.user.json'); let back=0, me=0; const R={};
 global.apiHook=async(u,r)=>{ if(u.pathname.includes('auth.php')&&u.search.includes('action=me')){me++; return {ok:true,user:{...base,tourDone:true,tourV:2},imp:global.IMP};} if(u.search.includes('test_back')){back++; return {ok:true};} return null; };
 for (const imp of [false,true]) {
  global.IMP=imp; me=0;
  await p.setViewport({width:390,height:844}); await p.reload({waitUntil:'networkidle0'}); await sleep(2200);
  const has=await p.evaluate(()=>[...document.querySelectorAll('button')].some(b=>b.textContent.includes('Zpět na Admina')));
  console.log('IMP',imp,'banner',has,'me requests',me); R[imp]={has};
  if(has){ await p.evaluate(()=>[...document.querySelectorAll('button')].find(b=>b.textContent.includes('Zpět na Admina')).click()); await sleep(1500); console.log('test_back called',back); R[imp].back=back; }
 }
 // lišta „Zpět na Admina“ jen po přepnutí na testovací účet (imp), tlačítko volá test_back
 if(R.false.has!==false||R.true.has!==true||R.true.back!==1) throw new Error('BANNER2 FAIL '+JSON.stringify(R));
};
