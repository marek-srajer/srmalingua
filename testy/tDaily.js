module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const posts=[];const R={};
p.on('request',r=>{if(r.url().includes('daily.php')&&r.method()==='POST')posts.push(r.postData())});
const click=async(txt,exact)=>p.evaluate((t,e)=>{const bs=[...document.querySelectorAll('button')].filter(x=>(e?x.textContent.trim()===t:x.textContent.includes(t))&&!x.disabled&&x.offsetParent);const b=bs[bs.length-1];if(b){b.click();return true}return false},txt,exact);
const xp0=await p.evaluate(()=>document.querySelector('header')?.innerText.match(/(\d+) XP/)?.[1]);
R.card=(await p.evaluate(()=>document.body.innerText)).includes('Věta dne');console.log('card',R.card);
await click('Složit větu dne');await sleep(700);
const words=await p.evaluate(()=>{const t=document.body.innerText;const all=LESSONS_DATA.flatMap(l=>l.exercises);const ex=all.filter(e=>t.includes(e.czechPrompt)).sort((a,b)=>b.czechPrompt.length-a.czechPrompt.length)[0];return ex?ex.correctGerman:null});
R.practice=(await p.evaluate(()=>document.body.innerText)).includes('Procvičování');
console.log('words',JSON.stringify(words),R.practice);
for(const w of words||[]){await click(w,true);await sleep(40)}
await click('Zkontrolovat');await sleep(300);
if(!(await click('Pokračovat'))) if(!(await click('Další'))) await click('Dokončit');await sleep(1500);
const xp1=await p.evaluate(()=>document.querySelector('header')?.innerText.match(/(\d+) XP/)?.[1]);
console.log('xp',xp0,'->',xp1,'posts',JSON.stringify(posts));
// listening
await click('Poslechový trénink');await sleep(700);
const t=await p.evaluate(()=>document.body.innerText);R.listening=/Poslechový trénink/i.test(t);console.log('listening',R.listening,t.slice(0,300).replace(/\n/g,' / '));
// Věta dne: +15 XP a jedno odeslání na daily.php
const ok=[R.card,!!words,R.practice,Number(xp1)-Number(xp0)===15,posts.length===1&&JSON.parse(posts[0]).course==='de',R.listening];
if(ok.includes(false))throw new Error('DAILY FAIL '+JSON.stringify(ok)+' '+JSON.stringify({xp0,xp1,posts}));
};
