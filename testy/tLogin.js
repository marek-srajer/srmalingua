module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const reqs=[]; global.apiHook=async(u,r)=>{ if(u.pathname.includes('auth.php')&&r.method()==='POST'){reqs.push([u.search,r.postData(),r.headers()['x-srma-request']]); return {status:401,body:{ok:false,error:'Neplatné přihlašovací údaje.'}};} return null;};
 await p.setViewport({width:1280,height:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 const card=await p.evaluate(()=>{const c=document.getElementById('auth-form-card'); return c? {txt:c.innerText.slice(0,400), inputs:[...c.querySelectorAll('input')].map(i=>[i.type,i.placeholder,i.name,i.autocomplete]), forms:c.querySelectorAll('form').length, btns:[...c.querySelectorAll('button')].map(b=>[b.type,b.textContent.trim()])}:null;});
 console.log('CARD',JSON.stringify(card));
 // vyplnit login
 const ins=await p.$$('#auth-form-card input');
 if(ins.length>=2){ await ins[0].type('tester@example.com'); await ins[1].type('nejakeheslo1'); }
 await p.evaluate(()=>{const b=[...document.querySelectorAll('#auth-form-card button')].find(b=>b.type==='submit'); b&&b.click();}); await sleep(1200);
 const afterLogin=await p.evaluate(()=>document.getElementById('auth-form-card')?.innerText||'');
 console.log('AFTER',JSON.stringify(afterLogin.slice(0,300)));
 if(!afterLogin.includes('Neplatné přihlašovací údaje.')) throw new Error('LOGIN FAIL hláška po 401 '+JSON.stringify(afterLogin.slice(0,300)));
 // obnova hesla
 await p.evaluate(()=>{const b=[...document.querySelectorAll('#auth-form-card button, #auth-form-card a')].find(b=>/zapomněl|obnov/i.test(b.textContent)); b&&b.click();}); await sleep(600);
 console.log('RESET',JSON.stringify(await p.evaluate(()=>document.getElementById('auth-form-card')?.innerText.slice(0,300))));
 const e=await p.$('#auth-form-card input[type=email]'); if(e){await p.evaluate(()=>{const i=document.querySelector('#auth-form-card input[type=email]');const set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;set.call(i,'');i.dispatchEvent(new Event('input',{bubbles:true}));}); await e.type('x@example.com'); await p.evaluate(()=>{const b=[...document.querySelectorAll('#auth-form-card button')].find(b=>b.type==='submit'); b&&b.click();}); await sleep(1000);}
 console.log('RESET2',JSON.stringify(await p.evaluate(()=>[document.getElementById('auth-form-card')?.innerText.slice(0,300),[...document.querySelectorAll('#auth-form-card input')].map(i=>i.type+'='+i.value)])));console.log('REQS',JSON.stringify(reqs));
 const after=await p.evaluate(()=>document.getElementById('auth-form-card')?.innerText||'');
 const lg=reqs.find(x=>x[0]==='?action=login'), rs=reqs.find(x=>x[0]==='?action=reset_request');
 const ok=[!!card, !!card&&card.forms===1, !!card&&JSON.stringify(card.inputs.map(i=>[i[0],i[3]]))==='[["text","username"],["password","current-password"]]',
  !!lg&&JSON.parse(lg[1]).identifier==='tester@example.com'&&JSON.parse(lg[1]).password==='nejakeheslo1'&&lg[2]==='1',
  /Obnovení hesla/.test(after), !!rs&&JSON.parse(rs[1]).email==='x@example.com'&&rs[2]==='1'];
 if(ok.includes(false)) throw new Error('LOGIN FAIL '+JSON.stringify(ok));
};
