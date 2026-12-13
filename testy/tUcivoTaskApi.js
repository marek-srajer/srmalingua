// classes.php: úkol „ucivo-<téma>“ jde zadat třídě en (ne dětské), taskDone = test tématu nebo lekce 1–3 – SQLite stub na 127.0.0.1:8765
const http=require('http'),cp=require('child_process'),path=require('path');
const DB=path.join(__dirname,'qt','test.db');
const call=(method,action,body,uid,qs='')=>new Promise(res=>{
 const data=body?JSON.stringify(body):null;
 const h=Object.assign({},data?{'Content-Type':'application/json','X-SRMA-Request':'1'}:{},{'X-Test-User':String(uid)});
 const r=http.request({host:'127.0.0.1',port:8765,path:'/api/classes.php?action='+action+qs,method,headers:h},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>{let j=null;try{j=JSON.parse(b)}catch(e){}res({code:x.statusCode,body:j,raw:b})})});
 r.on('error',e=>res({code:0,body:null,raw:e.message}));if(data)r.write(data);r.end();});
const sql=q=>{for(let i=0;;i++){try{return cp.execFileSync('sqlite3',['-cmd','.timeout 5000',DB,q],{encoding:'utf8'});}catch(e){if(i>4)throw e;}}};
module.exports=async()=>{
 const R={};
 await new Promise(r=>http.get({host:'127.0.0.1',port:8765,path:'/api/classes.php?action=overview',headers:{'X-Test-User':'160'}},x=>{x.resume();x.on('end',r)}).on('error',r));
 sql("DELETE FROM school_members WHERE user_id IN (160,161); DELETE FROM school_classes WHERE teacher_id=160; DELETE FROM users WHERE id IN (160,161);"
  +"INSERT INTO users (id,username,role,data,email,password_hash,created_at) VALUES (160,'UcitelU','Učitel','{}','uu@test.cz','x','2026-01-01'),(161,'ZakU','Uživatel','{}','zu@test.cz','x','2026-01-01');");
 await call('POST','create',{name:'7.B',course:'en'},160);
 await call('POST','create',{name:'Malí',course:'en-deti'},160);
 const id=c=>sql("SELECT id FROM school_classes WHERE teacher_id=160 AND course='"+c+"'").trim();
 const en=id('en'),kid=id('en-deti');
 let r=await call('POST','join',{code:sql("SELECT code FROM school_classes WHERE id="+en).trim()},161);
 r=await call('POST','assign',{classId:+en,lessonId:'ucivo-past-simple',title:'Minulý čas prostý',due:''},160);
 R.assignEn=r.code===200&&sql("SELECT task_lesson FROM school_classes WHERE id="+en).trim()==='ucivo-past-simple';
 r=await call('POST','assign',{classId:+kid,lessonId:'ucivo-past-simple',title:'x'},160);
 R.kid400=r.code===400&&(r.body||{}).error==='Dětské třídě se zadává téma.';
 const done=async(data)=>{sql("UPDATE users SET data='"+JSON.stringify(data)+"' WHERE id=161");const s=await call('GET','students',null,160,'&id='+en);return s.body.students[0].taskDone;};
 R.notYet=await done({ucivo:{en:{'past-simple':{l:[1,2],t:0}}}})===false;
 R.otherCourse=await done({ucivo:{de:{'past-simple':{l:[1,2,3],t:1}}}})===false;
 R.byTest=await done({ucivo:{en:{'past-simple':{l:[],t:1}}}})===true;
 R.byLessons=await done({ucivo:{en:{'past-simple':{l:[3,1,2],t:0}}}})===true;
 R.badData=await done({ucivo:'x'})===false;
 console.log('UCIVOTASKAPI',JSON.stringify(R),r.raw.slice(0,200));
 if(Object.values(R).some(v=>!v)) throw new Error('UCIVOTASKAPI selhal');
};
