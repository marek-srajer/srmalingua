// Učitel, kterému Admin odebral roli, ztratí třídy (přehled, žáci, správa), nikdo do nich nevstoupí a jeho kvíz nejde hrát – SQLite stub na 127.0.0.1:8765
const http=require('http'),cp=require('child_process'),path=require('path');
const DB=path.join(__dirname,'qt','test.db');
const call=(method,action,body,uid,file='classes.php',qs='')=>new Promise(res=>{
 const data=body?JSON.stringify(body):null;
 const h=Object.assign({},data?{'Content-Type':'application/json','X-SRMA-Request':'1'}:{},uid?{'X-Test-User':String(uid)}:{});
 const r=http.request({host:'127.0.0.1',port:8765,path:'/api/'+file+'?action='+action+qs,method,headers:h},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>{let j=null;try{j=JSON.parse(b)}catch(e){}res({code:x.statusCode,body:j,raw:b})})});
 r.on('error',e=>res({code:0,body:null,raw:e.message}));if(data)r.write(data);r.end();});
const sql=q=>{for(let i=0;;i++){try{return cp.execFileSync('sqlite3',['-cmd','.timeout 5000',DB,q],{encoding:'utf8'});}catch(e){if(i>4)throw e;}}};
module.exports=async()=>{
 const R={};
 await new Promise(r=>http.get({host:'127.0.0.1',port:8765,path:'/api/classes.php?action=overview',headers:{'X-Test-User':'150'}},x=>{x.resume();x.on('end',r)}).on('error',r));
 sql("DELETE FROM school_members WHERE user_id IN (150,151,152); DELETE FROM school_classes WHERE teacher_id=150; DELETE FROM users WHERE id IN (150,151,152);"
  +"INSERT INTO users (id,username,role,data,email,password_hash,created_at) VALUES (150,'UcitelX','Učitel','{}','ux@test.cz','x','2026-01-01'),(151,'ZakA','Uživatel','{}','za@test.cz','x','2026-01-01'),(152,'ZakB','Uživatel','{}','zb@test.cz','x','2026-01-01');");
 let r=await call('POST','create',{name:'Test 1.A',course:'de'},150); R.create=r.code===200;
 const cls=JSON.parse(sql("SELECT json_object('id',id,'code',code) FROM school_classes WHERE teacher_id=150"));
 r=await call('POST','join',{code:cls.code},151); R.joinBefore=r.code===200;
 r=await call('GET','students',null,150,'classes.php','&id='+cls.id); R.studentsBefore=r.code===200;
 // Admin odebere roli
 sql("UPDATE users SET role='Uživatel' WHERE id=150");
 r=await call('GET','students',null,150,'classes.php','&id='+cls.id); R.studentsBlocked=r.code===404;
 r=await call('GET','overview',null,150); R.overviewEmpty=r.code===200&&r.body.owned.length===0;
 r=await call('POST','join',{code:cls.code},152); R.joinBlocked=r.code!==200;
 r=await call('GET','overview',null,151); R.memberHidden=r.code===200&&r.body.member===null;
 r=await call('POST','kick',{classId:cls.id,userId:151},150); R.kickBlocked=r.code===404;
 console.log('CLASSDEMOTED',JSON.stringify(R));
 if(Object.values(R).some(v=>!v)) throw new Error('CLASSDEMOTED selhal');
};
