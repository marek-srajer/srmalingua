// Žádost o učitelský účet pošle upozornění na info@mareksrajer.cz (qt server se SQLite stubem)
const http=require('http'),cp=require('child_process'),path=require('path');
const DB=path.join(__dirname,'qt','test.db');
const call=(action,body,hdr)=>new Promise(res=>{const data=JSON.stringify(body);
 const r=http.request({host:'127.0.0.1',port:8765,path:'/api/quiz.php?action='+action,method:'POST',headers:Object.assign({'Content-Type':'application/json','X-SRMA-Request':'1'},hdr)},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>{let j=null;try{j=JSON.parse(b)}catch(e){}res({code:x.statusCode,body:j})})});
 r.on('error',e=>res({code:0,body:null}));r.write(data);r.end();});
const sql=q=>{for(let i=0;;i++){try{return cp.execFileSync('sqlite3',['-cmd','.timeout 5000',DB,q],{encoding:'utf8'});}catch(e){if(i>4)throw e;}}};
module.exports=async()=>{
 await call('teacher_request_mine',{},{'X-Test-User':'1'}); // založí sloupce v testovací DB
 sql("DELETE FROM users WHERE id IN (140,141); INSERT INTO users (id,username,role,data,email,password_hash,created_at) VALUES (140,'ZadatelUcitel','Uživatel','{}','zadatel@test.cz','x','2026-01-01'),(141,'AdminTest','Admin','{}','admintest@test.cz','x','2026-01-01'); DELETE FROM mail_log WHERE rcpt IN ('info@mareksrajer.cz','zadatel@test.cz');");
 try{sql("DELETE FROM teacher_requests WHERE user_id=140;")}catch(e){}
 const r=await call('teacher_request',{school:'ZŠ Testovací',subjects:['en'],note:'ahoj'},{'X-Test-User':'140'});
 const n=sql("SELECT COUNT(*) FROM mail_log WHERE rcpt='info@mareksrajer.cz'").trim();
 const body=Buffer.from(sql("SELECT body FROM mail_log WHERE rcpt='info@mareksrajer.cz' ORDER BY rowid DESC LIMIT 1").replace(/\s/g,''),'base64').toString('utf8');
 const rid=sql("SELECT id FROM teacher_requests WHERE user_id=140 ORDER BY id DESC LIMIT 1").trim();
 const d=await call('teacher_decide',{id:Number(rid),approve:true},{'X-Test-User':'141'});
 const role=sql("SELECT role FROM users WHERE id=140").trim();
 const conf=Buffer.from(sql("SELECT body FROM mail_log WHERE rcpt='zadatel@test.cz' ORDER BY rowid DESC LIMIT 1").replace(/\s/g,''),'base64').toString('utf8');
 console.log('APPROVEMAIL',d.code,role,conf.slice(0,60).replace(/\n/g,' | '));
 const approveOk=d.code===200&&role==='Učitel'&&/byla schválena/.test(conf)&&/Učitelský profil/.test(conf);
 sql("DELETE FROM mail_log WHERE rcpt IN ('info@mareksrajer.cz','zadatel@test.cz'); DELETE FROM users WHERE id IN (140,141);");
 if(!approveOk) throw new Error('APPROVEMAIL FAIL');
 try{sql('DELETE FROM teacher_requests WHERE user_id=140;')}catch(e){}
 console.log('TEACHERMAIL',r.code,n,body.slice(0,80).replace(/\n/g,' | '));
 if(r.code!==200||n!=='1'||!/ZadatelUcitel/.test(body)||!/ZŠ Testovací/.test(body)) throw new Error('TEACHERMAIL FAIL');
};
