// Žák může být v jedné třídě na každý jazyk: druhý jazyk se přidá, stejný jazyk nahradí, odchod jen z jedné – SQLite stub na 127.0.0.1:8765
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
 await call('GET','overview',null,170);
 sql("DELETE FROM school_members WHERE user_id IN (170,171); DELETE FROM school_classes WHERE teacher_id=170; DELETE FROM users WHERE id IN (170,171);"
  +"INSERT INTO users (id,username,role,data,email,password_hash,created_at) VALUES (170,'UcitelDva','Učitel','{}','ud@test.cz','x','2026-01-01'),(171,'ZakDva','Uživatel','{}','zd@test.cz','x','2026-01-01');");
 for(const [name,course] of [['8.A němčina','de'],['8.A angličtina','en'],['8.B angličtina','en']]) await call('POST','create',{name,course},170);
 const cls=JSON.parse(sql("SELECT json_group_array(json_object('id',id,'code',code)) FROM (SELECT id,code FROM school_classes WHERE teacher_id=170 ORDER BY id)"));
 const [de,en,en2]=cls; R.created=cls.length===3;
 const mine=()=>sql("SELECT group_concat(class_id) FROM (SELECT class_id FROM school_members WHERE user_id=171 ORDER BY class_id)").trim();
 let r=await call('POST','join',{code:de.code},171); R.joinDe=r.code===200;
 r=await call('POST','join',{code:en.code},171); R.joinEn=r.code===200&&mine()===de.id+','+en.id;
 r=await call('GET','overview',null,171,'&course=de'); R.viewDe=r.body.member&&r.body.member.id===de.id&&r.body.others.length===1&&r.body.others[0].course==='en';
 r=await call('GET','overview',null,171,'&course=en'); R.viewEn=r.body.member&&r.body.member.id===en.id&&r.body.others[0].course==='de';
 r=await call('GET','overview',null,171,'&course=es'); R.viewEs=r.body.member===null&&r.body.others.length===2;
 r=await call('GET','overview',null,171); R.viewOld=r.body.member&&r.body.member.id===de.id&&r.body.others.length===0;
 r=await call('POST','join',{code:en2.code},171); R.sameLangReplaces=r.code===200&&mine()===de.id+','+en2.id;
 r=await call('POST','join',{code:en2.code},171); R.joinTwice=r.code===200&&mine()===de.id+','+en2.id;
 r=await call('GET','students',null,170,'&id='+de.id); R.teacherSeesDe=r.code===200&&r.body.students.length===1;
 r=await call('GET','students',null,170,'&id='+en.id); R.teacherEnEmpty=r.code===200&&r.body.students.length===0;
 r=await call('POST','leave',{classId:de.id},171); R.leaveOne=r.code===200&&mine()===String(en2.id);
 r=await call('POST','join',{code:de.code},171);
 r=await call('POST','leave',{},171); R.leaveAllOld=r.code===200&&mine()==='';
 console.log('CLASSTWO',JSON.stringify(R));
 if(Object.values(R).some(v=>!v)) throw new Error('CLASSTWO FAIL');
};
