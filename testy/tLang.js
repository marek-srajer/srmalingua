module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
await p.setViewport({width:390,height:844});
await p.evaluate(()=>localStorage.setItem('srma_course','en'));await p.reload({waitUntil:'networkidle0'});await sleep(1500);
const info=await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].filter(x=>x.textContent.includes('Němčina'));return b.map(x=>{const r=x.getBoundingClientRect();return {txt:x.textContent.trim(),disabled:x.disabled,visible:!!x.offsetParent,top:Math.round(r.top+scrollY),docH:document.documentElement.scrollHeight}})});
console.log('BTN',JSON.stringify(info));
const b=await p.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(x=>x.textContent.includes('Němčina')&&x.offsetParent);x.scrollIntoView({block:'center'});const r=x.getBoundingClientRect();const el=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return [Math.round(r.top),el&&el.closest('button')===x, el&&el.tagName+' '+(el.className||'').slice(0,60)]});
console.log('HIT',JSON.stringify(b));
const nav=await p.evaluate(()=>{const n=document.querySelector('nav.fixed');return n&&n.getBoundingClientRect().top});console.log('navTop',nav);
// přepínač jazyka na mobilu je vidět, není zakázaný a nic ho nepřekrývá (ani spodní lišta)
if(!info.some(x=>x.visible&&!x.disabled)||b[1]!==true||!(b[0]<nav)) throw new Error('LANG FAIL '+JSON.stringify({info,b,nav}));
};
