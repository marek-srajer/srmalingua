// Admin karta „Učitelé“: server (kvízový PHP server s testovací databází) i zobrazení v Profilu
const http=require('http');
const get=(user)=>new Promise(res=>{const r=http.get({host:'127.0.0.1',port:8765,path:'/api/quiz.php?action=teacher_stats',headers:user?{'X-Test-User':String(user)}:{}},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>{let j=null;try{j=JSON.parse(b)}catch(e){}res({code:x.statusCode,body:j})})});r.on('error',e=>res({code:0,err:e.message}));});
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));const R={};
 // server: Admin (id 1) vidí přehled, učitel (3) a nepřihlášený ne
 const a=await get(1), t=await get(3), n=await get(0);
 const eva=a.body&&a.body.teachers&&a.body.teachers.find(x=>x.name==='Eva');
 R.api={admin:a.code,teacher:t.code,anon:n.code,eva};
 // zobrazení
 global.apiHook=async(u)=>u.pathname.endsWith('quiz.php')&&u.search.includes('teacher_stats')?{ok:true,teachers:[
  {id:3,name:'Eva',role:'Učitel',school:'ZŠ Komenského',approvedAt:'2026-11-20 11:04:24',quizzes:2,live:3,self:4,players:17,classes:1,students:24,lastActive:'2026-11-22 09:00:00'},
  {id:1,name:'Admin',role:'Admin',school:'',approvedAt:'',quizzes:5,live:7,self:6,players:19,classes:0,students:0,lastActive:'2026-11-20 13:51:08'}]}:null;
 await p.setViewport({width:1280,height:900}); await p.reload({waitUntil:'networkidle0'}); await sleep(1500);
 await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/^\s*Profil/.test(x.textContent));b&&b.click();}); await sleep(1500);
 R.card=await p.evaluate(()=>document.querySelector('[data-admin-teachers]')?.innerText.replace(/\s+/g,' ')||'');
 R.ok=[a.code===200,t.code===403,n.code===401,!!eva&&eva.quizzes===2&&eva.school==='ZŠ Komenského',
  /Eva ZŠ Komenského 2 3 \/ 4 17 1 \/ 24 20\. 11\. 2026 22\. 11\. 2026/.test(R.card),/Admin \(Admin\)/.test(R.card)];
 console.log('TEACHERS',JSON.stringify(R));
 if(R.ok.includes(false)) throw new Error('TEACHERS FAIL '+JSON.stringify(R.ok));
};
