module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const click=async(t)=>p.evaluate((t)=>{const b=[...document.querySelectorAll('button')].filter(x=>x.textContent.trim().includes(t)&&!x.disabled&&x.offsetParent);if(b[0]){b[0].click();return true}return false},t);
const keys=['Level 2','Parta','Do levelu 3: 1800 XP','Lv 2','Lv 1','Level 2 •','Level 1 •','levelech 1–10'];
// bez cechu: seznam cechů s levely a vysvětlení; ve vlastním cechu (GUILD=leader, 1200 XP): název levelu a kolik chybí do dalšího
const expect={none:['Level 2','Lv 2','Lv 1','Level 2 •','Level 1 •','levelech 1–10'],leader:['Level 2','Parta','Do levelu 3: 1800 XP','Lv 2','Lv 1']};
const R={};
for(const g of ['none','leader']){
 process.env.GUILD=g==='none'?'':g; await p.reload({waitUntil:'networkidle0'}); await sleep(1200);
 await click('Komunita'); await sleep(600); await click('🛡️ Cech'); await sleep(900);
 const t=await p.evaluate(()=>document.body.innerText);
 R[g]=Object.fromEntries(keys.map(k=>[k,t.includes(k)]));
 console.log(g,JSON.stringify(R[g]));
}
process.env.GUILD='';
const miss=Object.entries(expect).flatMap(([g,ks])=>ks.filter(k=>!R[g][k]).map(k=>g+': '+k));
if(miss.length) throw new Error('LVL FAIL '+JSON.stringify(miss));
};
