// Nová registrace: po zadání kódu se ukáže výběr jazyka a NEzakryje ho náhled uvítacího e-mailu (uvítací e-mail se ale pošle)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const sent=[];
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('send-mail')){sent.push(JSON.parse(r.postData()||'{}').type);return {ok:true};}
  if(u.search.includes('action=register'))return {ok:true,email:'novy@example.com'};
  if(u.search.includes('action=verify'))return {ok:true,user:{id:'u9',username:'Novacek',email:'novy@example.com',role:'Uživatel',xp:0,streak:0,completedLessons:[],masteredWordIds:[],practicingWordIds:[],mistakeExerciseIds:[],mistakeWords:[]}};
  return null;};
 await p.evaluate(()=>[...document.querySelectorAll('a,button')].find(b=>b.textContent.trim()==='Začít zdarma')?.click()); await sleep(600);
 const type=async(sel,v)=>{const el=await p.$(sel); if(!el) throw new Error('chybí pole '+sel); await el.click({clickCount:3}); await el.type(v);};
 const card='#auth-form-card ';
 if(await p.evaluate(()=>{const i=document.querySelector('#auth-form-card input[type="text"]'); if(i){i.setAttribute('data-t','name');return true}return false})) await type(card+'input[data-t="name"]','Novacek');
 await type(card+'input[type="email"]','novy@example.com');
 for(const el of await p.$$(card+'input[type="password"]')) await el.type('Test-heslo-12345');
 await p.evaluate(()=>document.querySelectorAll('#auth-form-card input[type="checkbox"]').forEach(c=>{if(!c.checked)c.click()}));
 await p.evaluate(()=>document.querySelector('#auth-form-card button[type="submit"]')?.click()); await sleep(1200);
 const code=await p.$('input[autocomplete="one-time-code"]');
 if(!code) throw new Error('nezobrazilo se pole na kód: '+(await p.evaluate(()=>document.getElementById('auth-form-card')?.innerText||'')).slice(0,300));
 await code.type('123456');
 await p.evaluate(()=>document.querySelector('input[autocomplete="one-time-code"]').closest('form').querySelector('button[type="submit"]').click()); await sleep(2000);
 const r=await p.evaluate(()=>({picker:/Co se chceš učit\?/.test(document.body.innerText),toast:/E-mail odeslán/i.test(document.body.innerText)}));
 await p.screenshot({path:'reg-welcome.png'});
 console.log('REGWELCOME',JSON.stringify({...r,sent}));
 if(!r.picker||r.toast||!sent.includes('welcome_general')) throw new Error('REGWELCOME selhal');
};
