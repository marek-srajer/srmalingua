// Výslovnost: anglické slovo nesmí přečíst český hlas (hlasy se v Chromu načítají se zpožděním)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const setup=async(voices,delay)=>{
  await p.evaluateOnNewDocument((voices,delay)=>{
   const listeners=[]; let list=voices; window.__spoken=[];
   // hlasy „zmizí“ a dorazí až za ms po kliknutí (jako Chrome na PC při prvním přehrání)
   window.__lateVoices=ms=>{list=[];setTimeout(()=>{list=voices;listeners.forEach(f=>f());},ms);};
   window.SpeechSynthesisUtterance=function(t){this.text=t;this.lang='';this.voice=null;};
   Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speaking:false,pending:false,paused:false,
    getVoices:()=>list, speak:u=>window.__spoken.push({text:u.text,lang:u.lang,voice:u.voice&&u.voice.name}), cancel(){},resume(){},
    addEventListener:(e,f)=>listeners.push(f), removeEventListener:(e,f)=>{const i=listeners.indexOf(f);if(i>=0)listeners.splice(i,1);}}});
  },voices,delay);
 };
 const cs={name:'Jakub',lang:'cs-CZ',localService:true}, en={name:'Daniel',lang:'en-GB',localService:true};
 const R={};
 // A) hlasy dorazí až 300 ms po kliknutí (Chrome na PC) – má číst anglický hlas, ne český
 await setup([cs,en],0); await p.goto('http://test.local/?kurz=en',{waitUntil:'networkidle0'}); await sleep(200);
 await p.evaluate(()=>{window.__spoken=[];window.__lateVoices(300);speakGerman('Hello');}); await sleep(1500);
 R.late=await p.evaluate(()=>window.__spoken);
 // B) v počítači je jen český hlas – nemá číst vůbec (raději ticho než česká výslovnost)
 await setup([cs],0); await p.goto('http://test.local/?kurz=en',{waitUntil:'networkidle0'}); await sleep(200);
 await p.evaluate(()=>{window.__spoken=[];speakGerman('Hello');}); await sleep(1500);
 R.onlyCs=await p.evaluate(()=>window.__spoken);
 R.hint=await p.evaluate(()=>/anglický hlas/.test(document.body.innerText));
 // C) hlasy jsou hned – normální stav
 await setup([cs,en],0); await p.goto('http://test.local/?kurz=en',{waitUntil:'networkidle0'}); await sleep(200);
 await p.evaluate(()=>{window.__spoken=[];speakGerman('Hello');}); await sleep(300);
 R.ready=await p.evaluate(()=>window.__spoken);
 // D) Chrome s hlasy Googlu: angličtina má číst Google UK (ne Samantha – ta v Chromu na Macu nehraje), samostatné „I“ jako „i“
 const sam={name:'Samantha',lang:'en-US',localService:true}, gUK={name:'Google UK English Female',lang:'en-GB',localService:false};
 await setup([cs,en,sam,gUK],0); await p.goto('http://test.local/?kurz=en',{waitUntil:'networkidle0'}); await sleep(200);
 await p.evaluate(()=>{window.__spoken=[];speakGerman('I');speakGerman('Hello');}); await sleep(300);
 R.mac=await p.evaluate(()=>window.__spoken);
 // E) hlasy se na počítači do 3 s nenačtou vůbec – nečíst naslepo výchozím (českým) hlasem
 await setup([cs,en],0); await p.goto('http://test.local/?kurz=en',{waitUntil:'networkidle0'}); await sleep(200);
 await p.evaluate(()=>{window.__spoken=[];window.__lateVoices(60000);speakGerman('Hello');}); await sleep(3600);
 R.never=await p.evaluate(()=>window.__spoken);
 // F) hlasy dorazí až za 2 s (pomalý Chrome s rozšířeními) – pořád má číst anglický hlas
 await setup([cs,en],0); await p.goto('http://test.local/?kurz=en',{waitUntil:'networkidle0'}); await sleep(200);
 await p.evaluate(()=>{window.__spoken=[];window.__lateVoices(2000);speakGerman('Hello');}); await sleep(2600);
 R.slow=await p.evaluate(()=>window.__spoken);
 // G) Mac bez hlasů Googlu (Opera): přednost má Flo (en-GB), ne Daniel – Daniel v Chromiu na Macu hraje česky
 const flo={name:'Flo (angličtina (Spojené království))',lang:'en-GB',localService:true};
 await setup([cs,en,flo],0); await p.goto('http://test.local/?kurz=en',{waitUntil:'networkidle0'}); await sleep(200);
 await p.evaluate(()=>{window.__spoken=[];speakGerman('Hello');}); await sleep(300);
 R.opera=await p.evaluate(()=>window.__spoken);
 R.ok=[R.late.length===1&&R.late[0].voice==='Daniel', R.onlyCs.length===0, R.hint, R.ready.length===1&&R.ready[0].voice==='Daniel'&&R.ready[0].lang==='en-GB', R.mac.length===2&&R.mac[0].voice==='Google UK English Female'&&R.mac[0].text==='i'&&R.mac[1].voice==='Google UK English Female'&&R.mac[1].text==='Hello', R.never.length===0, R.slow.length===1&&R.slow[0].voice==='Daniel', R.opera.length===1&&R.opera[0].voice==='Flo (angličtina (Spojené království))'];
 console.log('VOICE',JSON.stringify(R));
 if(R.ok.includes(false)) throw new Error('VOICE FAIL '+JSON.stringify(R.ok));
};
