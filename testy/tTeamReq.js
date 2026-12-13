module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const click=async(t)=>p.evaluate((t)=>{const b=[...document.querySelectorAll('button')].find(x=>x.textContent.includes(t)&&!x.disabled);if(b){b.click();return true}return false},t);
 global.apiHook=async(u)=>{ if(u.pathname.includes('auth.php')&&u.search.includes('me')) return {ok:true,user:{id:'u1',username:'Tester',email:'t@example.com',role:process.env.ROLE,xp:10,streak:1,completedLessons:[],masteredWordIds:[],practicingWordIds:[],mistakeExerciseIds:[],mistakeWords:[],tourDone:true,teamAgreement:{v:9,at:'2026-11-19'}}}; if(u.pathname.includes('quiz.php')&&u.search.includes('teacher_requests')) return {ok:true,requests:[{id:1,name:'jana',role:'Uživatel',school:'ZŠ X',subjects:'de',note:'',status:'pending',createdAt:'2026-11-19 22:00:00'}]}; return null;};
 await p.reload({waitUntil:'networkidle0'}); await sleep(1500); await click('Teď ne');
 await p.evaluate(()=>{const b=[...document.querySelectorAll('nav button')].find(x=>/Tým|Admin/.test(x.textContent)); b&&b.click();}); await sleep(1000);
 await p.evaluate(()=>{const d=document.querySelector('details'); if(d) d.open=true;}); await sleep(800);
 const t=await p.evaluate(()=>document.body.innerText); const R={section:t.includes('Žádosti o učitelský účet'), row:t.includes('ZŠ X')}; console.log(process.env.ROLE,'section', R.section, 'row', R.row);
 global.apiHook=null;
 // žádosti o učitelský účet vidí jen Admin a Editor (07-aplikace.tsx)
 const staff=['Admin','Editor'].includes(process.env.ROLE);
 if(R.section!==staff||R.row!==staff) throw new Error('TEAMREQ FAIL '+JSON.stringify({role:process.env.ROLE,staff,...R}));};
