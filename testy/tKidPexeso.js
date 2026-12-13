// Dětské pexeso: 12 kartiček (6 dvojic obrázek + slovo), špatná dvojice se otočí zpět, hotovo → hvězdičky a postup (ROLE=Dítě)
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};const chk=(n,c)=>{R[n]=!!c;};
 const posts=[];global.apiHook=async(u,r)=>{if(r.method()==='POST'&&u.pathname.includes('progress.php')){try{posts.push(JSON.parse(r.postData()))}catch(e){}}return null;};
 await p.reload({waitUntil:'networkidle0'});await sleep(1200);
 const q=(f,...a)=>p.evaluate(f,...a);
 await q(()=>window.speechSynthesis&&(window.speechSynthesis.speak=()=>{}));
 await q(()=>{window.__said=[];window.speakGerman=(w)=>{window.__said.push(w)};HTMLMediaElement.prototype.play=function(){const m=/deti\/en\/([a-z-]+)\.m4a$/.exec(this.src);if(m)window.__said.push(m[1]);return Promise.resolve();};});
 chk('uniqueWords',await q(()=>{for(let s=1;s<=100;s++){const c=buildKidPexeso(KIDS_COURSES.en,{course:'en',topics:{barvy:{lessons:1,stars:1},ovoce:{lessons:1,stars:1}},stickers:[],stars:0},seededRandom(s));const w=new Set(c.map(x=>x.word.word));if(c.length!==12||w.size!==6)return false;}return true}));
 chk('tile',await q(()=>!!document.querySelector('[data-kid-game="pexeso"]')&&document.querySelectorAll('[data-kid-topic]').length===22));
 await q(()=>document.querySelector('[data-kid-game="pexeso"]').click());await sleep(300);
 const cards=await q(()=>[...document.querySelectorAll('[data-pex]')].map(b=>b.dataset.pexWord));
 const counts={};cards.forEach(w=>counts[w]=(counts[w]||0)+1);
 chk('twelve',cards.length===12&&Object.keys(counts).length===6&&Object.values(counts).every(n=>n===2));
 chk('hidden',await q(()=>[...document.querySelectorAll('[data-pex]')].every(b=>!b.classList.contains('up'))));
 // špatná dvojice
 const a=0,b=cards.findIndex(w=>w!==cards[0]);
 await q(i=>document.querySelector(`[data-pex="${i}"]`).click(),a);await q(i=>document.querySelector(`[data-pex="${i}"]`).click(),b);await sleep(100);
 chk('speakEach',await q((x,y)=>window.__said.join('|')===x+'|'+y,cards[a],cards[b]));
 chk('twoUp',await q(()=>document.querySelectorAll('.kid-card.up').length===2));
 await sleep(1300);
 chk('flipBack',await q(()=>document.querySelectorAll('.kid-card.up').length===0));
 // všechny dvojice
 for(const w of Object.keys(counts)){const idx=cards.map((x,i)=>x===w?i:-1).filter(i=>i>=0);for(const i of idx){await q(i=>document.querySelector(`[data-pex="${i}"]`).click(),i);await sleep(60);}await sleep(100);}
 chk('allFound',await q(()=>document.querySelectorAll('.kid-card.ok').length===12&&/Super!/.test(document.querySelector('[data-kid-feedback]').innerText)));
 await q(()=>document.querySelector('[data-kid-next]').click());await sleep(400);
 chk('reward',await q(()=>document.querySelector('[data-kid-reward]')?.dataset.stars==='3'));
 await q(()=>document.querySelector('[data-kid-home-btn]').click());await sleep(2500);
 const last=posts[posts.length-1];const t=last&&last.user.kids.topics.pexeso;
 chk('saved',t&&t.lessons===1&&t.stars===3);
 global.apiHook=null;
 console.log('KIDPEX',JSON.stringify(R));
 const bad=Object.keys(R).filter(x=>!R[x]); if(bad.length) throw new Error('KIDPEX FAIL '+bad.join(','));
};
