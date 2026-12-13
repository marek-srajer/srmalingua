module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const click=async(t)=>p.evaluate((t)=>{const b=[...document.querySelectorAll('button,a')].filter(x=>x.textContent.includes(t)&&x.offsetParent)[0];if(b){b.click();return true}return false},t);
const R={};
await p.setViewport({width:390,height:844});R.guestBtn=await click('Pokračovat jako host');await sleep(600);
// kdo ještě nevybral jazyk, dostane nejdřív okno „Co se chceš učit?“
R.picker=await p.evaluate(()=>{const b=document.querySelector('[data-course-pick="de"]');if(b){b.click();return true}return false});await sleep(1200);
const t=await p.evaluate(()=>document.body.innerText);console.log('guest home',t.slice(0,600).replace(/\n/g,' / '));
R.home=/Začít 1\. lekci/i.test(t);
R.start=await click('Začít 1. lekci');await sleep(900);
const l=await p.evaluate(()=>document.body.innerText);console.log('lesson',l.slice(0,120).replace(/\n/g,' / '));
R.lesson=/Rozumím, začít|Věta 1\//i.test(l);
console.log('GUEST2',JSON.stringify(R));
if(Object.values(R).includes(false)) throw new Error('GUEST2 FAIL '+JSON.stringify(R));
};
