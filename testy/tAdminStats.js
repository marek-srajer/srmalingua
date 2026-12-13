module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms)); const R={};
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Prague'}).format(new Date()); const old='2026-10-01';
 const ids=n=>Array.from({length:n},(_,i)=>i+1);
 const users=[
  {id:'u1',username:'Admin',email:'a@x.cz',role:'Admin',createdAt:'2026-11-01',xp:5,completedLessons:[],masteredWordIds:[],courses:{de:{xp:5,completedLessons:[],masteredWordIds:[],lastLessonDate:old}}},
  {id:'u2',username:'Stary',email:'s@x.cz',role:'Uživatel',createdAt:'2026-11-02',xp:200,completedLessons:['l1','l2','l3','l4','l5'],masteredWordIds:ids(24),lastLessonDate:today},
  {id:'u3',username:'Dvojjazycny',email:'d@x.cz',role:'Uživatel',createdAt:today,xp:85,completedLessons:['l1'],masteredWordIds:ids(150),courses:{de:{xp:40,completedLessons:['l1','l2'],masteredWordIds:ids(10),lastLessonDate:old},en:{xp:85,completedLessons:['l1','l2','l3'],masteredWordIds:ids(150),lastLessonDate:today}}},
  {id:'u4',username:'Spanel',email:'e@x.cz',role:'Uživatel',createdAt:'2026-11-03',xp:24,completedLessons:['l1'],masteredWordIds:ids(54),courses:{es:{xp:24,completedLessons:['l1'],masteredWordIds:ids(54),lastLessonDate:today}}}
,
  {id:'u6',username:'Pomocnik',email:'h@x.cz',role:'Helfer',createdAt:'2026-11-05',xp:900,completedLessons:[],masteredWordIds:[],courses:{de:{xp:900,completedLessons:['l1','l2','l3'],masteredWordIds:ids(500),lastLessonDate:today}}},
  {id:'u7',username:'Odemceny',email:'o@x.cz',role:'Uživatel',createdAt:'2026-11-05',xp:700,completedLessons:[],masteredWordIds:[],courses:{de:{xp:700,unlockedAll:true,completedLessons:['l1'],masteredWordIds:ids(300),lastLessonDate:today}}},
  {id:'k1',username:'Mimi',email:'',role:'Dítě',parentName:'Stary',createdAt:today,xp:0,completedLessons:[],masteredWordIds:[]},
  {id:'u5',username:'Nula',email:'n@x.cz',role:'Uživatel',createdAt:'2026-11-04',lastSeen:'2026-11-29',xp:0,completedLessons:[],masteredWordIds:[],courses:{en:{xp:0,completedLessons:[],masteredWordIds:[],lastLessonDate:today}}}
 ];
 global.apiHook=async(u,r)=>{ if(u.pathname.endsWith('users.php')&&!u.search.includes('action=')) return {status:200,body:{ok:true,users}}; return null;};
 await p.setViewport({width:1280,height:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 const click=t=>p.evaluate(t=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.trim()===t||x.getAttribute('aria-label')===t);if(b){b.click();return true}return false},t);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('aside button')].find(x=>/Editor lekcí, uživatelé|Administrace|Admin/.test(x.textContent));b&&b.click();}); await sleep(800);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Správa uživatelů/.test(x.textContent));b&&b.click();}); await sleep(600);
 const sec=()=>p.evaluate(()=>document.querySelector('[data-admin-users]')?.innerText||'');
 const row=(name)=>p.evaluate(n=>{const r=[...document.querySelectorAll('[data-admin-user]')].find(x=>x.getAttribute('data-admin-user')===n);return r?r.innerText.replace(/\s+/g,' '):'';},name);
 R.hasSection=!!(await sec());
 for(const [lang,label] of [['de','Němčina'],['en','Angličtina'],['es','Španělština'],['all','Vše']]){
  await p.evaluate(l=>{const b=[...document.querySelectorAll('[data-admin-users] button')].find(x=>x.textContent.trim()===l);b&&b.click();},label); await sleep(300);
  R[lang]={stary:await row('Stary'), dvoj:await row('Dvojjazycny'), stats:(await p.evaluate(()=>document.querySelector('[data-admin-stats]')?.innerText.replace(/\s+/g,' ')||''))};
 }
 // dětské profily: vlastní sekce na konci seznamu, rodič vidět, do statistiky se nepočítají
 R.kids=await p.evaluate(()=>{const h=document.querySelector('[data-admin-kids]');const rows=[...document.querySelectorAll('[data-admin-user]')].map(x=>x.getAttribute('data-admin-user'));return {head:h?h.textContent.trim():'',last:rows[rows.length-1],afterHead:!!(h&&h.nextElementSibling&&h.nextElementSibling.getAttribute('data-admin-user')==='Mimi')};});
 R.mimi=await row('Mimi');
 R.nula=await row('Nula');
 R.ok=[/Učí se tento jazyk 2 z 4/.test(R.de.stats),/Průměr slovíček 17 /.test(R.de.stats),/Nepočítají se 3 účty/.test(R.de.stats),
  R.kids.head==='👧 Dětské profily (1)',R.kids.last==='Mimi',R.kids.afterHead,/rodič: Stary/.test(R.mimi),/V aplikaci: 29\. 11\. 2026 · Naposledy se učil\(a\): –/.test(R.nula)];
 console.log('ADMINSTATS',JSON.stringify(R));
 if(R.ok.includes(false)) throw new Error('ADMINSTATS FAIL '+JSON.stringify(R.ok));
};
