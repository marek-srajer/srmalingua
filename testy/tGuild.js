module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const click=async(t)=>p.evaluate((t)=>{const b=[...document.querySelectorAll('button')].filter(x=>x.textContent.includes(t)&&!x.disabled&&x.offsetParent);const e=b[0];if(e){e.click();return true}return false},t);
const txt=()=>p.evaluate(()=>document.body.innerText);
const fail=(R)=>{throw new Error('GUILD FAIL '+JSON.stringify(R));};
await p.evaluate(()=>{window.confirm=()=>true});
await click('Komunita'); await sleep(600); const tab=await click('🛡️ Cech'); console.log('tab', tab); await sleep(800);
let t=await txt();
if(!process.env.GUILD){
 const R={tab,intro:t.includes('Co jsou cechy?'),list:t.includes('Lernbären'),plno:t.includes('Plno'),cancel:t.includes('Zrušit žádost'),board:t.includes('Tabulka cechů')};
 // uživatel má 10 XP, cech stojí 100 XP → tlačítko zakázané a hláška
 R.createDisabled=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes('Založit za'));return b&&b.disabled}); R.need=t.includes('potřebuješ 100');
 await click('Tento týden'); await sleep(400);
 console.log('GUILD',JSON.stringify(R));
 if(Object.values(R).includes(false)||R.createDisabled!==true) fail(R);
}else{
 const leader=process.env.GUILD==='leader';
 const R={tab,detail:t.includes('Die Wölfe'),stats:t.includes('10')&&t.includes('150 XP'),expand:/Přidat místo · 100 XP/i.test(t),req:t.includes('Žádosti o vstup'),log:t.includes('rozšířil(a) cech')};
 if(leader){await click('Přijmout'); await sleep(400); await click('Povýšit'); await sleep(400); await click('Přidat místo'); await sleep(300); R.modal=(await txt()).includes('Koupit další místo'); await click('Potvrdit'); await sleep(400);}
 else {R.noKick=!t.includes('Vyloučit'); R.noExpand=!/Přidat místo/i.test(t);}
 await click('Odejít z cechu'); await sleep(300); await click('Potvrdit'); await sleep(400);
 const posts=global.guildPosts||[]; R.posts=posts;
 console.log('GUILD',JSON.stringify(R));
 const ok=leader?[R.tab,R.detail,R.stats,R.expand,R.req,R.log,R.modal,posts.some(x=>x.startsWith('?action=respond')),posts.some(x=>x.startsWith('?action=set_role')),posts.some(x=>x.startsWith('?action=expand')),posts.some(x=>x.startsWith('?action=leave'))]
  :[R.tab,R.detail,R.stats,!R.expand,!R.req,R.log,R.noKick,R.noExpand,posts.some(x=>x.startsWith('?action=leave'))];
 if(ok.includes(false)) fail(R);
}
};
