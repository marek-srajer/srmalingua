// Ovládací tlačítka v obraze na telefonu (LOGGEDOUT=1 Q=?mise=silnice): mise drží tlačítko dole, vysoké okno jde posunout na vršek
module.exports=async(p)=>{const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 const fail=m=>{throw new Error('VIEWFIT FAIL '+m)};
 const q=(f,...a)=>p.evaluate(f,...a);
 await p.setViewport({width:320,height:420}); await sleep(300);
 await q(()=>document.querySelector('[data-mise-start]').click()); await sleep(250);
 // nízký displej: obsah je vyšší než obraz, tlačítko přesto celé vidět
 const r=await q(()=>{const b=[...document.querySelectorAll('.mise-cta')].pop().getBoundingClientRect();return{top:b.top,bottom:b.bottom,vh:innerHeight,doc:document.documentElement.scrollHeight}});
 if(r.doc<=r.vh) fail('test nic neověřil, obsah se vešel '+JSON.stringify(r));
 if(r.top<0||r.bottom>r.vh+1) fail('tlačítko mise mimo obraz '+JSON.stringify(r));
 // okno vyšší než displej: po posunu nahoru je vidět jeho horní okraj
 const m=await q(()=>{const o=document.createElement('div');o.className='fixed inset-0 z-50 flex items-center justify-center p-4';
  o.innerHTML='<div style="height:900px;width:200px">okno</div>';document.body.appendChild(o);o.scrollTop=0;
  const t=o.firstChild.getBoundingClientRect().top;o.scrollTop=99999;const b=o.firstChild.getBoundingClientRect().bottom;
  o.firstChild.style.height='100px';o.scrollTop=0;const c=o.firstChild.getBoundingClientRect();o.remove();
  return{t,b,vh:innerHeight,mid:Math.round((c.top+c.bottom)/2)}});
 if(m.t<0) fail('vršek okna uříznutý '+JSON.stringify(m));
 if(m.b>m.vh) fail('spodek okna nejde dojet '+JSON.stringify(m));
 if(Math.abs(m.mid-m.vh/2)>2) fail('malé okno není uprostřed '+JSON.stringify(m));
 console.log('VIEWFIT OK',JSON.stringify(r),JSON.stringify(m));
};
