// Dialogy ze života v angličtině: 10 scén, každý řádek má nahrávku, scéna hraje nahrávky (partner čeká na dohrání),
// selhání nahrávky → hlas prohlížeče a dialog jde dál, zavření scény nahrávku zastaví
const fs=require('fs'),path=require('path');
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 const fail=m=>{throw new Error('DIALOGSEN FAIL '+m+' '+JSON.stringify(R))};
 const base=require('./run3.js.user.json');
 global.apiHook=async(u,r)=>{
  if(u.pathname.includes('auth.php')&&u.search.includes('me')) return {ok:true,user:{...base,tourDone:true,tourV:5,xp:40,courses:{en:{xp:40,completedLessons:['en1'],masteredWordIds:[]}}}};
  if(r.method()==='POST') return {ok:true};
  return null;};
 await p.evaluateOnNewDocument(()=>{try{localStorage.setItem('srma_course','en')}catch(e){}
  window.__played=[];window.__paused=0;window.__failAudio=false;window.__spoken=[];
  HTMLMediaElement.prototype.pause=function(){window.__paused++;};
  HTMLMediaElement.prototype.play=function(){const s=this.getAttribute('src')||this.src;window.__played.push(s.replace(/^.*?(audio\/)/,'$1'));
   if(window.__failAudio) return Promise.reject(new Error('x'));
   setTimeout(()=>this.onended&&this.onended(),300);return Promise.resolve();};});
 await p.setViewport({width:1280,height:900}); await p.goto('http://test.local/?zobrazit=trezor',{waitUntil:'networkidle0'}); await sleep(1500);
 const q=(f,...a)=>p.evaluate(f,...a);
 await q(()=>{window.speechSynthesis.speak=(u)=>{window.__spoken.push(u.text)}});
 const scenes=await q(()=>DIALOGS.en.map(s=>({id:s.id,n:s.lines.length})));
 R.scenes=scenes.length; if(R.scenes!==10) fail('10 scén');
 R.missing=[];for(const s of scenes)for(let i=0;i<s.n;i++){const f=path.join(__dirname,'audio/dialogy/en',s.id+'-'+i+'.m4a');if(!fs.existsSync(f)||fs.statSync(f).size<2000)R.missing.push(s.id+'-'+i);}
 if(R.missing.length) fail('nahrávky');
 const play=async(id,ys)=>{for(const words of ys){
   await sleep(1400);
   for(const w of words){const ok=await q(w=>{const b=[...document.querySelectorAll('[data-dialog-tile]')].find(x=>x.dataset.dialogTile===w);if(!b)return false;b.click();return true;},w);if(!ok)fail(id+' kartička '+w);await sleep(30);}
   await q(()=>[...document.querySelectorAll('[data-dialog] button')].find(b=>b.textContent.trim()==='Zkontrolovat').click()); await sleep(100);
   if(!await q(()=>/Výborně/.test(document.querySelector('[data-dialog]').innerText))) fail(id+' replika '+words.join(' '));
   await q(()=>[...document.querySelectorAll('[data-dialog] button')].find(b=>b.textContent.trim()==='Pokračovat').click()); await sleep(100);
 }};
 const ys=id=>q(id=>DIALOGS.en.find(s=>s.id===id).lines.filter(l=>l.who==='y').map(l=>dialogWords(l.text)),id);
 // 1) nahrávky: partner i správné repliky, partner nepřeskočí dřív, než dohraje
 await q(()=>document.querySelector('[data-dialog-open="hotel"]').click()); await sleep(100);
 R.waits=await q(()=>!document.querySelector('[data-dialog-tile]')); // nahrávka (300 ms) ještě hraje
 if(!R.waits) fail('partner nečeká na nahrávku');
 await play('hotel',await ys('hotel')); await sleep(600);
 R.played=await q(()=>window.__played.filter(s=>s.startsWith('audio/dialogy/')).join());
 const want=[0,1,2,3,4,5].map(i=>'audio/dialogy/en/hotel-'+i+'.m4a').join();
 if(R.played!==want) fail('pořadí nahrávek');
 if(!await q(()=>/V hotelu ✓/.test(document.querySelector('[data-dialogs]').innerText))) fail('dokončení');
 // 2) nahrávka selže → hlas prohlížeče a dialog pokračuje
 await q(()=>{window.__failAudio=true;window.__spoken=[];document.querySelector('[data-dialog-open="kavarna"]').click()}); await sleep(100);
 await play('kavarna',await ys('kavarna')); await sleep(1500);
 R.spoken=await q(()=>window.__spoken.length);
 if(!await q(()=>/V kavárně ✓/.test(document.querySelector('[data-dialogs]').innerText))||R.spoken<6) fail('záložní hlas');
 // 3) zavření během nahrávky
 await q(()=>{window.__failAudio=false;window.__played=[];document.querySelector('[data-dialog-open="letiste"]').click()}); await sleep(50);
 const pz=await q(()=>window.__paused);
 await q(()=>[...document.querySelectorAll('[data-dialog] button')].find(b=>b.textContent.trim()==='Zavřít').click()); await sleep(600);
 R.pausedOnClose=await q(n=>window.__paused>n,pz);
 if(!R.pausedOnClose) fail('zvuk po zavření');
 console.log('DIALOGSEN',JSON.stringify(R));global.apiHook=null;
};
