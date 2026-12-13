// Postavená budova se hned uloží do účtu (fortress v: 2, bez rozestavěných staveb)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 let saved=null; const prev=global.apiHook;
 global.apiHook=async(u,r)=>{ if(u.pathname.includes('progress.php')&&r.method()==='POST'){ try{ const b=JSON.parse(r.postData()); if(b.user&&b.user.fortress) saved=b.user.fortress; }catch(e){} } return prev?prev(u,r):undefined; };
 const click=async(txt)=>p.evaluate((t)=>{const bs=[...document.querySelectorAll('button')].filter(x=>x.textContent.includes(t)&&!x.disabled&&x.offsetParent);const b=bs[bs.length-1];if(b){b.click();return true}return false},txt);
 await click('Pevnost'); await sleep(1800); await click('Vylepšit'); await sleep(1800);
 console.log('SAVED', saved? JSON.stringify({v:saved.v,lv:saved.lv,c:Math.round(saved.c),d:Math.round(saved.d)}):null);
 if(!saved||saved.v!==2||saved.lv.hrad!==2||'bs' in saved||Math.round(saved.c)!==40||Math.round(saved.d)!==20) throw new Error('tFortSave selhalo');
};
