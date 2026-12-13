// content.php: Korektor nesmí uložit kurz jako první (neúplný seznam by přepsal úrovně) ani změnit seznam úrovní (PHP server 127.0.0.1:8765, SQLite stub)
const http=require('http'),cp=require('child_process'),path=require('path');
const DB=path.join(__dirname,'qt','test.db');
const sql=q=>{for(let i=0;;i++){try{return cp.execFileSync('sqlite3',['-cmd','.timeout 5000',DB,q],{encoding:'utf8'});}catch(e){if(i>4)throw e;}}};
const post=(user,body)=>new Promise(res=>{const data=JSON.stringify(body);
 const r=http.request({host:'127.0.0.1',port:8765,path:'/api/content.php',method:'POST',headers:{'Content-Type':'application/json','X-SRMA-Request':'1','X-Test-User':String(user)}},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>{let j=null;try{j=JSON.parse(b)}catch(e){}res({code:x.statusCode,body:j,raw:b})})});
 r.on('error',e=>res({code:0,raw:e.message}));r.write(data);r.end();});
module.exports=async()=>{
 const R={};const chk=(n,c)=>{R[n]=!!c;};
 const lesson=id=>({id,sectionId:'a1',title:'T',exercises:[]});
 sql("CREATE TABLE IF NOT EXISTS app_content (name TEXT PRIMARY KEY, value TEXT); DELETE FROM app_content WHERE name='lessons_en'; DELETE FROM users WHERE id=30; INSERT INTO users (id,username,role,data) VALUES (30,'Korektor1','Korektor','{\"teamAgreement\":{\"v\":1}}');");
 let r=await post(30,{name:'lessons_en',value:[lesson('en1')]});
 chk('firstSaveBlocked',r.code===403&&/první uložení/.test(r.body&&r.body.error||''));
 chk('nothingSaved',sql("SELECT COUNT(*) FROM app_content WHERE name='lessons_en'").trim()==='0');
 sql("INSERT INTO app_content (name,value) VALUES ('lessons_en','"+JSON.stringify([lesson('en1'),lesson('en2')])+"');");
 r=await post(30,{name:'lessons_en',value:[lesson('en1')]});
 chk('removeBlocked',r.code===403&&/Zakládat a mazat/.test(r.body&&r.body.error||''));
 sql("DELETE FROM app_content WHERE name='lessons_en'; DELETE FROM users WHERE id=30;");
 console.log('CONTENTKOR',JSON.stringify(R));
 const bad=Object.keys(R).filter(x=>!R[x]); if(bad.length) throw new Error('CONTENTKOR FAIL '+bad.join(',')+' '+JSON.stringify(r));
};
