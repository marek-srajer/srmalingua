module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const base=require('./run3.js.user.json');
 global.apiHook=async(u,r)=>{ if(u.pathname.includes('auth.php')&&u.search.includes('me')) return {ok:true,user:{...base,tourDone:true,tourV:2,fortress:{v:1,lv:{hrad:2,farma:1,lom:1,pila:1,skola:0,pekarna:2,akademie:0,trziste:0,kovarna:0,pristav:0},c:10,d:10,t:Date.now(),bs:[],fd:'2026-11-20',fm:0,fx:[],ak:0,news:[]}}}; return null; };
 await p.setViewport({width:1280,height:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(2200);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button[title]')].find(x=>!x.disabled && /^1\. /.test(x.title)); b&&b.click();}); await sleep(1500);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes('Rozumím, začít')); if(b) b.click();}); await sleep(800);
 // pekárna úrovně 2 přidá 2 srdíčka (fortHearts): 5 + 2
 const h=await p.evaluate(()=>[...document.querySelectorAll('button[title*="ivot"]')].map(b=>b.textContent.trim())[0]||'');
 console.log('HEARTS',h);
 if(h!=='7/7') throw new Error('HEARTS FAIL '+JSON.stringify(h));
};
