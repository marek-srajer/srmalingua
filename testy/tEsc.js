module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const click=async(t)=>p.evaluate((t)=>{const b=[...document.querySelectorAll('button')].filter(x=>x.textContent.trim().includes(t)&&x.offsetParent)[0];if(b){b.click();return true}return false},t);
const modalOpen=()=>p.evaluate(()=>[...document.querySelectorAll('.fixed.inset-0')].filter(e=>e.offsetParent!==null||getComputedStyle(e).display!=='none').length);
const R={};
for (const t of ['Novinky','Nahlásit chybu','Průvodce skladbou']){await click(t);await sleep(400);const a=await modalOpen();await p.keyboard.press('Escape');await sleep(300);const b=await modalOpen();
 await p.evaluate(()=>{const x=document.querySelector('button[aria-label="Zavřít"]');x&&x.click()});await sleep(300);const c=await modalOpen();console.log(t,'open',a,'afterEsc',b,'afterX',c);R[t]=[a,b,c];}
// každé okno se otevře a Esc ho zavře
if(Object.values(R).some(([a,b,c])=>a<1||b!==0||c!==0)) throw new Error('ESC FAIL '+JSON.stringify(R));
};
