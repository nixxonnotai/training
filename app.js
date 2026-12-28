'use strict';
const VERSION='1.1',KEY='training-v1';
const $=s=>document.querySelector(s),main=$('#main'),sheet=$('#sheet');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const num=v=>{v=String(v??'').trim().replace(',','.');const n=Number(v);return v===''||!isFinite(n)||n<0?null:n};
const de=n=>n==null?'':String(n).replace('.',',');
const day=t=>new Date(t).toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'short'});
const HINTERN=['Hip Thrust Maschine','Hip Thrust Multipresse','Glute Kickback'];
const SCHULTER=['Face Pulls am Kabel','Hintere Schulter einarmig am Kabel','Kurzhantelrudern auf der Schrägbank'];
const RUDERN=['Rudern eng, brustgestützte Maschine','Kabelrudern eng, sitzend','Kurzhantelrudern einarmig'];
const SEIT=['Seitheben Maschine','Seitheben Kabel','Seitheben Kabel einarmig, hinterm Rücken','Schulterdrücken Maschine'];
const BIZEPS=['Hammer Curls','Bizeps-Curls Schrägbank'];
const GROUPS=[HINTERN,SCHULTER,RUDERN,SEIT,BIZEPS];
function seed(){
 const ex={};const add=(r,...n)=>n.forEach(x=>ex[x]=r);
 add('8–12','Beinbeuger sitzend',...HINTERN.slice(0,2),...BIZEPS,'Latziehen breit',...RUDERN);
 add('6–10','Hackenschmidt','Schrägbankdrücken Multipresse');
 add('10–15','Glute Kickback','Adduktion','Wadenheben','Beinstrecker',...SCHULTER,...SEIT.slice(0,3),'Flys Brust','Trizeps über Kopf');
 add('12–15',...SCHULTER);add('8–12','Schulterdrücken Maschine');
 const p=(id,name,l)=>({id,name,items:l.map(e=>({ex:e,w:e==='Hackenschmidt'?2:1,a:2}))});
 return{v:1,ex,planTs:0,sessions:[],lastExport:0,plans:[
 p('bein','Beintag',['Beinbeuger sitzend','Hackenschmidt',SCHULTER[0],HINTERN[0],'Adduktion','Wadenheben','Beinstrecker','Hammer Curls']),
 p('ober','Oberkörpertag',['Latziehen breit','Schrägbankdrücken Multipresse',SEIT[0],SCHULTER[0],RUDERN[0],'Flys Brust','Trizeps über Kopf','Bizeps-Curls Schrägbank'])]};
}
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!Array.isArray(S.sessions))S=seed();
S.deleted??={};S.lastSync??=0;S.sync??=null;
const wide=matchMedia('(min-width:900px)');
let syncing=false;
let tab='training',open=null,chartEx=null,offline=false;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('Speichern klappt nicht. Exportiere jetzt deine Daten und gib Speicher frei.')}}
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),3200)}
const active=()=>S.sessions.find(s=>!s.end);
const done=()=>S.sessions.filter(s=>s.end).sort((a,b)=>b.start-a.start);
const cur=()=>S.sessions.find(s=>s.id===open);
function last(ex,before){for(const s of done()){if(s.start>=before)continue;const i=s.items.find(i=>i.ex===ex&&i.sets.some(x=>x.done));if(i)return{s,i}}}
const blank=k=>({k,kg:null,reps:null,done:false});
const mk=(ex,w=1,a=2)=>({ex,sets:[...Array(w).fill('w'),...Array(a).fill('a')].map(blank)});
const setTxt=x=>(x.kg?de(x.kg)+' kg × ':'')+x.reps;
function hint(ex,l){ // beide Arbeitssätze am oberen Ende: Gewicht hoch
 const top=+(S.ex[ex]||'').split('–')[1],a=l.i.sets.filter(x=>x.done&&x.k==='a');
 return top&&a.length>1&&a.every(x=>x.reps>=top)}
function ghost(s,i,n){const l=last(s.items[i].ex,s.start);if(!l)return null;const k=s.items[i].sets[n].k;
 const idx=s.items[i].sets.slice(0,n).filter(x=>x.k===k).length;return l.i.sets.filter(x=>x.done&&x.k===k)[idx]||null}

function render(){
 $('#nav').innerHTML=[['training','Training'],['fortschritt','Fortschritt'],['plan','Plan'],['daten','Daten']].map(([k,n])=>`<button data-a="tab" data-v="${k}" ${tab===k?'aria-current="page"':''}>${n}</button>`).join('');
 main.innerHTML=tab==='training'?(cur()?vSession(cur()):vHome()):tab==='fortschritt'?vProg():tab==='plan'?vPlan():vData();
}
const phone=/iPhone|iPad/.test(navigator.userAgent),standalone=navigator.standalone||matchMedia('(display-mode:standalone)').matches;
const top_=t=>`<div class="head"><h1>${t}</h1><button data-a="sync" ${syncing?'disabled':''}>${syncing?'Gleicht ab …':'Abgleichen'}</button></div>`;
const pend=()=>{const t=Math.max(S.lastExport,S.lastSync);return done().filter(s=>(s.mod||s.end)>t).length};
const cnt=(n,a,b)=>n+' '+(n===1?a:b);
function vHome(){
 const a=active(),d=done(),lastPlan=d.find(s=>S.plans.some(p=>p.id===s.plan))?.plan;
 const next=S.plans.find(p=>p.id!==lastPlan)||S.plans[0];
 return `${top_('Training')}
 ${phone&&!standalone?`<div class="note"><b>Erst installieren, dann eintragen.</b><p>Tippe in Safari auf Teilen und dann auf „Zum Home-Bildschirm“. Öffne die App danach einmal mit Internet vom Home-Bildschirm. Was du hier im Browser einträgst, taucht dort nicht auf.</p></div>`:''}
 ${a?`<div class="gap"><button class="main" data-a="open" data-v="${esc(a.id)}">${esc(a.name)} fortsetzen</button></div>`:
 `<h2>Was steht an?</h2><div class="stack">${[...S.plans].sort((x,y)=>(y===next)-(x===next)).map(p=>`<button data-a="start" data-v="${esc(p.id)}" class="${p===next?'first':''}"><span><b>${esc(p.name)} starten</b><small>${p.items.length} Übungen${p===next&&lastPlan?', als Nächstes dran':''}</small></span></button>`).join('')}
 <button data-a="start" data-v=""><span><b>Freies Training starten</b><small>Leer anfangen, Übungen selbst wählen</small></span></button></div>`}
 ${week()}<h2>Bisher</h2>${d.length?`<div class="stack">${d.map(s=>`<button data-a="open" data-v="${esc(s.id)}"><span><b>${esc(s.name)}</b><small>${day(s.start)}, ${cnt(s.items.length,'Übung','Übungen')}, ${cnt(s.items.reduce((n,i)=>n+i.sets.filter(x=>x.k==='a').length,0),'Arbeitssatz','Arbeitssätze')}</small></span></button>`).join('')}</div>`:'<p class="soft">Dein erstes fertiges Training steht dann hier.</p>'}`;
}
function week(){const m=new Date();m.setHours(0,0,0,0);m.setDate(m.getDate()-(m.getDay()+6)%7);
 const w=[0,1,2,3].map(k=>{const a=new Date(m);a.setDate(a.getDate()-7*k);const b=new Date(a);b.setDate(b.getDate()+7);const l=done().filter(s=>s.start>=a&&s.start<b);
  return{n:l.length,a:l.flatMap(s=>s.items.flatMap(i=>i.sets)).filter(x=>x.k==='a').length,t:k?'ab '+day(+a):'Diese Woche'}});
 if(!w.some(x=>x.n))return'';
 return `<h2>Letzte Wochen</h2><table><thead><tr><th>Woche</th><th>Trainings</th><th>Arbeitssätze</th></tr></thead><tbody>${w.map(x=>`<tr><td>${x.t}</td><td>${x.n}</td><td>${x.a}</td></tr>`).join('')}</tbody></table>`}
const filled=s=>{const a=s.items.flatMap(i=>i.sets);return[a.filter(x=>x.done||x.reps).length,a.length]};
const progress=s=>{const[n,m]=filled(s);return`${n} von ${m} Sätzen`};
function vSession(s){
 return `${s.end?`<div class="head"><h1>${esc(s.name)}</h1><button class="bare" data-a="back">Zurück</button></div>`:`<div class="bar"><div><h1>${esc(s.name)}</h1><span id="prog">${progress(s)}</span></div><button class="bare" data-a="back">Zurück</button><button class="main" data-a="finish" aria-label="Training beenden">Beenden</button></div>`}<p class="soft">${day(s.start)}</p>
 <div class="exs">${s.items.map((it,i)=>{const l=last(it.ex,s.start);return `<section class="exc"><div class="head"><h3>${esc(it.ex)}</h3><button data-a="menu" data-i="${i}" aria-label="${esc(it.ex)} ändern">Ändern</button></div>
 <p class="last">${S.ex[it.ex]?`Ziel ${esc(S.ex[it.ex])} Wdh. `:''}${l?`Letztes Mal: ${esc(l.i.sets.filter(x=>x.done&&x.k==='a').map(setTxt).join(', ')||'nur Aufwärmen')}`:'Noch keine Werte.'}${l&&hint(it.ex,l)?' <span class="up">Oberes Ziel geschafft, Gewicht leicht hoch.</span>':''}</p>
 <div class="stack">${it.sets.map((x,n)=>{const g=ghost(s,i,n),d=`data-i="${i}" data-n="${n}"`;return `<div class="set ${x.k}"><button class="kind" data-a="set" ${d} aria-label="Satz ${n+1} ändern">${x.k==='w'?'Warm':'Arbeit'}</button>
 <label class="f"><input ${d} data-f="kg" inputmode="decimal" autocomplete="off" aria-label="Kilo, Satz ${n+1}" value="${de(x.kg)}" placeholder="${g?de(g.kg):''}"><span>kg</span></label>
 <label class="f"><input ${d} data-f="reps" inputmode="numeric" autocomplete="off" aria-label="Wiederholungen, Satz ${n+1}" value="${de(x.reps)}" placeholder="${g?de(g.reps):''}"><span>Wdh.</span></label>
 <button class="pin" data-a="done" ${d} aria-pressed="${x.done}" aria-label="Satz ${n+1} erledigt">✓</button></div>`}).join('')}</div>
 <div class="adds"><button data-a="add" data-i="${i}" data-v="w">+ Aufwärmsatz</button><button data-a="add" data-i="${i}" data-v="a">+ Arbeitssatz</button></div></section>`}).join('')}</div>
 <div class="gap"><button class="wide" data-a="pick" data-v="new">Übung hinzufügen</button>
 ${s.end?'<button class="main" data-a="back">Fertig</button><button class="wide bad" data-a="askdel">Training löschen</button>':'<button class="main" data-a="finish">Training beenden</button><button class="wide bare bad" data-a="askdel">Training verwerfen</button>'}</div>`;
}
function series(ex){
 const rows=done().flatMap(s=>s.items.filter(i=>i.ex===ex).map(i=>({t:s.start,a:i.sets.filter(x=>x.k==='a')}))).filter(r=>r.a.length).reverse();
 const kg=rows.some(r=>r.a.some(x=>x.kg));
 return{u:kg?'kg':'Wdh.',pts:rows.map(r=>({t:r.t,y:Math.max(...r.a.map(x=>kg?x.kg||0:x.reps)),l:r.a.map(setTxt).join(', ')}))}}
function vProg(){
 const names=[...new Set(done().flatMap(s=>s.items.map(i=>i.ex)))].sort((a,b)=>a.localeCompare(b,'de'));
 if(!names.length)return top_('Fortschritt')+'<p class="soft">Nach deinem ersten fertigen Training siehst du hier für jede Übung eine Kurve.</p>';
 if(!names.includes(chartEx))chartEx=names[0];
 const{u,pts}=series(chartEx);
 const pick=wide.matches?`<div><h2>Alle Übungen</h2><table class="all"><thead><tr><th>Übung</th><th>Zuletzt</th><th>Bestes</th><th>Seit Start</th><th>Mal</th></tr></thead><tbody>${names.map(n=>{const s=series(n),p=s.pts;if(!p.length)return'';const z=p.at(-1).y,df=Math.round((z-p[0].y)*100)/100;
  return `<tr class="${n===chartEx?'sel':''}"><td><button class="bare" data-a="ex" data-v="${esc(n)}">${esc(n)}</button></td><td>${de(z)} ${s.u}</td><td>${de(Math.max(...p.map(q=>q.y)))} ${s.u}</td><td>${p.length<2?'':(df>0?'+':df<0?'−':'')+de(Math.abs(df))+' '+s.u}</td><td>${p.length}</td></tr>`}).join('')}</tbody></table></div>`
 :`<div class="gap"><label>Übung<select class="txt" id="exsel">${names.map(n=>`<option ${n===chartEx?'selected':''}>${esc(n)}</option>`).join('')}</select></label></div>`;
 return `${top_('Fortschritt')}<div class="two">${pick}<div>${pts.length?`<h2>${wide.matches?esc(chartEx)+': ':''}${u==='kg'?'Schwerster Arbeitssatz':'Meiste Wiederholungen'}</h2>${chart(pts,u)}<p id="tip" class="small soft">${wide.matches?'Fahr über':'Tippe auf'} einen Punkt für alle Arbeitssätze.</p>
 <table><thead><tr><th>Datum</th><th>Arbeitssätze</th></tr></thead><tbody>${[...pts].reverse().map(p=>`<tr><td>${day(p.t)}</td><td>${esc(p.l)}</td></tr>`).join('')}</tbody></table>`:'<p class="soft">Hier gibt es bisher nur Aufwärmsätze.</p>'}</div></div>`;
}
function vPlan(){
 const step=(p,i,f,v,l)=>`<span class="step" role="group" aria-label="${l}"><button data-a="pstep" data-p="${p}" data-i="${i}" data-f="${f}" data-v="-1" aria-label="Weniger ${l}">−</button><b>${v}</b><button data-a="pstep" data-p="${p}" data-i="${i}" data-f="${f}" data-v="1" aria-label="Mehr ${l}">+</button></span>`;
 return `${top_('Plan')}<p class="soft">Änderungen gelten ab dem nächsten Training.</p><div class="plans">${S.plans.map((p,k)=>`<section><h2 class="vh">${esc(p.name)}</h2><input class="txt pname" data-pn="${k}" maxlength="40" aria-label="Name des Plans" value="${esc(p.name)}">
 <div class="stack">${p.items.map((it,i)=>{const d=`data-p="${k}" data-i="${i}"`;return `<div class="pi"><div class="head"><h3>${esc(it.ex)}</h3><button data-a="pmenu" ${d} aria-label="${esc(it.ex)} ändern">Ändern</button></div>
 <div class="pc"><label>Warm ${step(k,i,'w',it.w,'Aufwärmsätze')}</label><label>Arbeit ${step(k,i,'a',it.a,'Arbeitssätze')}</label><label>Ziel Wdh. <input class="goal" data-goal="${esc(it.ex)}" maxlength="9" placeholder="8–12" value="${esc(S.ex[it.ex]||'')}"></label></div></div>`}).join('')}</div>
 <div class="adds"><button data-a="padd" data-p="${k}">Übung hinzufügen</button><button class="bad" data-a="paskdel" data-p="${k}">Plan löschen</button></div></section>`).join('')}</div>
 <div class="gap"><button class="wide" data-a="pnew">Neuen Plan anlegen</button></div>`;
}
function chart(p,u){
 const W=wide.matches?560:360,H=wide.matches?250:220,L=44,R=24,T=28,B=36;let lo=Math.min(...p.map(q=>q.y)),hi=Math.max(...p.map(q=>q.y));
 const raw=Math.max((hi-lo)/3,u==='kg'?2.5:1),step=[1,2.5,5,10,20,25,50,100,200].find(s=>s>=raw)||500;
 lo=Math.max(0,Math.floor(lo/step)*step-step);hi=Math.ceil(hi/step)*step+step;
 const t0=p[0].t,t1=p.at(-1).t,X=q=>p.length<2||t1===t0?W/2:L+12+(q.t-t0)/(t1-t0)*(W-L-R-12),Y=v=>T+(hi-v)/(hi-lo)*(H-T-B);
 let g='';for(let v=lo;v<=hi+.01;v+=step)g+=`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--deep)"/><text x="${L-8}" y="${Y(v)+4}" text-anchor="end">${de(v)}</text>`;
 const e=p.at(-1);
 return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Verlauf ${esc(chartEx)}, Werte in der Tabelle darunter">${g}
 <polyline fill="none" stroke="var(--line)" stroke-width="2.5" stroke-linejoin="round" points="${p.map(q=>X(q)+','+Y(q.y)).join(' ')}"/>
 ${p.map(q=>`<g data-tip="${esc(day(q.t)+': '+q.l)}"><circle cx="${X(q)}" cy="${Y(q.y)}" r="20" fill="transparent"/><circle cx="${X(q)}" cy="${Y(q.y)}" r="5.5" fill="var(--line)" stroke="var(--plate)" stroke-width="2"/></g>`).join('')}
 <text x="${X(e)}" y="${Y(e.y)-13}" text-anchor="${p.length>1?'end':'middle'}" style="fill:var(--ink);font-size:16px;font-weight:650">${de(e.y)} ${u}</text>
 ${p.length>1&&t1>t0?`<text x="${X(p[0])}" y="${H-12}">${day(t0)}</text><text x="${X(e)}" y="${H-12}" text-anchor="end">${day(t1)}</text>`:`<text x="${W/2}" y="${H-12}" text-anchor="middle">${day(t1)}</text>`}</svg>`;
}
function vData(){
 const n=pend();
 return `<h1>Daten</h1><div class="note"><b>${offline?'Bereit für offline':'Noch nicht offline bereit'}</b><p>${offline?'Die App startet ab jetzt auch ohne Internet.':'Öffne die App einmal mit Internet und warte, bis hier „Bereit für offline“ steht.'}</p></div>
 <h2>Abgleich zwischen iPhone und Mac</h2>${S.sync?`<p>Verbunden mit ${esc(S.sync.owner)}/${esc(S.sync.repo)}. ${S.lastSync?'Zuletzt abgeglichen: '+new Date(S.lastSync).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short'})+'.':'Noch nie abgeglichen.'}</p><div class="gap"><button class="main" data-a="sync">Abgleichen</button><button class="wide" data-a="setup">Verbindung ändern</button></div>`:'<p>Einmal einrichten, danach reicht der Knopf „Abgleichen“ oben auf der Seite.</p><div class="gap"><button class="main" data-a="setup">Abgleich einrichten</button></div>'}
 <h2>Sichern und auswerten</h2><p>${n?`${n} ${n===1?'Training ist':'Trainings sind'} noch nicht gesichert.`:done().length?'Alles ist gesichert.':'Noch nichts zu sichern.'} Löschst du die App, ist alles weg, was du nicht abgeglichen oder exportiert hast.</p>
 <div class="gap"><button class="wide" data-a="export">Daten exportieren</button><button class="wide" data-a="copy">Daten als Text kopieren</button></div>
 <p class="small soft">Schick die Datei oder den Text an Claude.</p>
 <h2>Daten holen</h2><p>Öffnet einen Export vom anderen Gerät. Vorhandene Trainings bleiben, bei doppelten gilt die neuere Fassung.</p><div class="gap"><button class="wide" data-a="import">Export-Datei öffnen</button></div>
 <p class="small soft">Version ${VERSION}</p>`;
}
function show(h){sheet.innerHTML=h+'<button class="wide" data-a="close">Abbrechen</button>';if(!sheet.open)sheet.showModal();sheet.scrollTop=0}
let pickFor=null;
function picker(v){pickFor=v;const old=v==='new'?null:typeof v==='object'?(v.i==null?null:S.plans[v.p].items[v.i].ex):cur().items[v].ex,g=GROUPS.filter(x=>x.includes(old)).flat().filter(x=>x!==old);
 const rest=Object.keys(S.ex).filter(x=>x!==old&&!g.includes(x)).sort((a,b)=>a.localeCompare(b,'de'));
 const b=x=>`<button data-a="choose" data-v="${esc(x)}">${esc(x)}</button>`;
 show(`<h2>${old?esc(old)+' tauschen':'Übung hinzufügen'}</h2>${g.length?`<h3>Passt als Ersatz</h3><div class="stack">${g.map(b).join('')}</div><h3>Alle Übungen</h3>`:''}<div class="stack">${rest.map(b).join('')}</div>
 <label>Neue Übung<input class="txt" id="newex" maxlength="60" autocomplete="off"></label><div class="gap" style="margin-bottom:10px"><button class="main" data-a="create">Neue Übung nehmen</button></div>`)}
function choose(name){if(typeof pickFor==='object'){const it=S.plans[pickFor.p].items;if(pickFor.i==null)it.push({ex:name,w:1,a:2});else it[pickFor.i].ex=name;planTouch();sheet.close();render();return}
 const s=cur();if(pickFor==='new')s.items.push(mk(name));else{const it=s.items[pickFor];
 if(it.sets.some(x=>x.done)){it.sets=it.sets.filter(x=>x.done);s.items.splice(pickFor+1,0,mk(name));toast('Erledigte Sätze bleiben, die neue Übung steht darunter.')}
 else s.items[pickFor]={ex:name,sets:it.sets.map(x=>blank(x.k))}}
 touch();sheet.close();render()}
function touch(){const s=cur();if(s){s.mod=Date.now()}save()}
function planTouch(){S.planTs=Date.now();save()}
const core=d=>JSON.stringify([d.ex,d.plans,d.planTs||0,d.deleted||{},[...d.sessions].sort((a,b)=>a.id<b.id?-1:1).map(s=>[s.id,s.mod||0])]);
function payload(){return JSON.stringify({app:'training',v:1,exportiert:new Date().toISOString(),legende:'sets.k: w=Aufwärmsatz, a=Arbeitssatz; kg; reps',ex:S.ex,plans:S.plans,planTs:S.planTs,deleted:S.deleted,sessions:done().map(s=>({datum:new Date(s.start).toLocaleDateString('sv'),...s}))})}
const exported=()=>{S.lastExport=Date.now();save();render()};
async function doExport(){
 const name='training-'+new Date().toLocaleDateString('sv');
 if(phone&&navigator.canShare)for(const[t,e]of[['application/json','.json'],['text/plain','.txt']]){
  const f=new File([payload()],name+e,{type:t});if(!navigator.canShare({files:[f]}))continue;
  try{await navigator.share({files:[f]});exported();toast('Daten exportiert');return}catch(err){if(err.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([payload()],{type:'application/json'}));a.download=name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);exported();toast('Daten exportiert');
}
function clean(s){ // nur bekannte Felder aus fremder Datei übernehmen
 const n=v=>typeof v==='number'&&isFinite(v)&&v>=0?v:null;
 if(!s||typeof s.id!=='string'||!n(s.start)||!n(s.end)||!Array.isArray(s.items))throw 0;
 return{id:s.id,plan:String(s.plan||''),name:String(s.name||'Training'),start:s.start,end:s.end,mod:n(s.mod)||s.end,items:s.items.map(i=>({ex:String(i.ex),sets:i.sets.map(x=>({k:x.k==='w'?'w':'a',kg:n(x.kg),reps:n(x.reps),done:true})).filter(x=>x.reps)}))}}
function merge(d){ // erst alles prüfen, dann übernehmen; liefert Zahl der geänderten Trainings
 if(d?.app!=='training')throw Error('format');const inc=d.sessions.map(clean);let c=0;
 const plans=(d.plans||[]).map(p=>({id:String(p.id),name:String(p.name),items:p.items.map(i=>({ex:String(i.ex),w:Math.min(+i.w||0,20),a:Math.min(+i.a||0,20)}))}));
 for(const[k,t]of Object.entries(d.deleted||{}))S.deleted[k]=Math.max(+t||0,S.deleted[k]||0);
 for(const s of inc){const i=S.sessions.findIndex(x=>x.id===s.id);if(i<0){if(!S.deleted[s.id]){S.sessions.push(s);c++}}else if(s.mod>(S.sessions[i].mod||0)&&S.sessions[i].end){S.sessions[i]=s;c++}}
 const n=S.sessions.length;S.sessions=S.sessions.filter(s=>!S.deleted[s.id]);c+=n-S.sessions.length;
 const newer=plans.length&&(+d.planTs||0)>S.planTs;
 for(const[k,v]of Object.entries(d.ex||{}))if(newer||!Object.hasOwn(S.ex,k))S.ex[k]=String(v);
 if(newer){S.plans=plans;S.planTs=+d.planTs;c++}
 save();return c}
$('#file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 try{const c=merge(JSON.parse(await f.text()));render();toast(c?'Daten übernommen':'Nichts Neues in der Datei')}
 catch(err){toast('Das ist kein Export aus dieser App. Wähle die Datei „training-…“.')}};
const b64=s=>{let o='';for(const x of new TextEncoder().encode(s))o+=String.fromCharCode(x);return btoa(o)};
async function gh(method,body,raw){
 const y=S.sync,res=await fetch(`https://api.github.com/repos/${encodeURIComponent(y.owner)}/${encodeURIComponent(y.repo)}/contents/training.json`,{method,cache:'no-store',body:body&&JSON.stringify(body),
  headers:{Authorization:'Bearer '+y.key,Accept:raw?'application/vnd.github.raw+json':'application/vnd.github+json'}});
 return res}
const WHY={401:'GitHub lehnt den Schlüssel ab. Er ist falsch oder abgelaufen, leg unter Daten einen neuen an.',403:'Der Schlüssel darf hier nicht schreiben. Gib ihm bei „Contents“ das Recht „Read and write“.',404:'GitHub findet den Speicher nicht. Prüf Name, Speicher und ob der Schlüssel dafür gilt.',409:'Das andere Gerät war gerade schneller. Tippe noch mal auf Abgleichen.'};
async function sync(){
 if(syncing)return;if(!S.sync){tab='daten';open=null;render();setup();return}
 syncing=true;const paint=()=>{if(!cur()&&!sheet.open)render()};paint();let msg;
 try{for(let n=0;;n++){
  const res=await gh('GET');let sha,remote=null,c=0;
  if(res.ok){sha=(await res.json()).sha;const w=await gh('GET',null,true);if(!w.ok)throw w.status;remote=await w.json();c=merge(remote)}
  else if(res.status!==404)throw res.status;
  const at=Date.now(),body=payload();
  if(!remote||core(JSON.parse(body))!==core(remote)){const w=await gh('PUT',{message:'Training abgeglichen',content:b64(body),sha});
   if((w.status===409||w.status===422)&&n<2)continue;if(!w.ok)throw w.status}
  S.lastSync=at;save();msg=c?'Abgeglichen, Neues übernommen':'Abgeglichen';break}
 }catch(e){msg=typeof e==='number'?WHY[e]||`GitHub meldet Fehler ${e}. Versuch es später noch mal.`:e instanceof TypeError?'Kein Internet. Deine Sätze bleiben gespeichert, gleich später ab.':'Die Datei auf GitHub ist nicht lesbar. Es wurde nichts überschrieben.'}
 syncing=false;paint();toast(msg)}
function setup(){const y=S.sync||{};show(`<h2>Abgleich einrichten</h2><p>Leg auf GitHub einen eigenen privaten Speicher (Repository) für deine Trainingsdaten an und einen Schlüssel, der nur dafür gilt. Die Schritte stehen in der Anleitung. Trag auf iPhone und Mac dasselbe ein.</p>
 <div class="gap" style="margin-bottom:10px"><label>Name des Speichers<input class="txt" id="yr" autocomplete="off" autocapitalize="off" autocorrect="off" value="${esc(y.repo||'training-daten')}"></label><label>GitHub-Name<input class="txt" id="yo" autocomplete="username" autocapitalize="off" autocorrect="off" value="${esc(y.owner)}"></label><label>Schlüssel<input class="txt" id="yk" type="password" autocomplete="off" value="${esc(y.key)}"></label>
 <p class="small soft">Der Schlüssel bleibt auf diesem Gerät und steht in keinem Export.</p><button class="main" data-a="ysave">Speichern und abgleichen</button>${S.sync?'<button class="wide bad" data-a="yoff">Verbindung trennen</button>':''}</div>`)}

const A={
 sync,setup,
 ysave(){const v=i=>$(i).value.trim(),y={owner:v('#yo'),repo:v('#yr'),key:v('#yk')};if(!y.owner||!y.repo||!y.key){toast('Füll alle drei Felder aus.');return}S.sync=y;save();sheet.close();sync()},
 yoff(){S.sync=null;save();sheet.close();render()},
 ex(d){chartEx=d.v;render()},
 pstep(d){const it=S.plans[d.p].items[d.i];it[d.f]=Math.max(0,Math.min(10,it[d.f]+ +d.v));planTouch();render();main.querySelector(`[data-a=pstep][data-p="${d.p}"][data-i="${d.i}"][data-f="${d.f}"][data-v="${d.v}"]`).focus()},
 padd(d){picker({p:+d.p,i:null})},ppick(d){picker({p:+d.p,i:+d.i})},
 pmenu(d){const l=S.plans[d.p].items,i=+d.i,b=(a,t,c='',v='')=>`<button class="${c}" data-a="${a}" data-p="${d.p}" data-i="${i}" data-v="${v}">${t}</button>`;show(`<h2>${esc(l[i].ex)}</h2><div class="stack">${b('ppick','Gegen andere Übung tauschen')}${i?b('pmove','Nach oben schieben','',-1):''}${i<l.length-1?b('pmove','Nach unten schieben','',1):''}${b('prm','Übung entfernen','bad')}</div>`)},
 pmove(d){const l=S.plans[d.p].items,i=+d.i,k=i+ +d.v;[l[i],l[k]]=[l[k],l[i]];planTouch();sheet.close();render()},
 prm(d){S.plans[d.p].items.splice(d.i,1);planTouch();sheet.close();render()},
 pnew(){S.plans.push({id:uid(),name:'Neuer Plan',items:[]});planTouch();render();const l=main.querySelectorAll('.pname');l[l.length-1].select()},
 paskdel(d){if(S.plans.length<2){toast('Ein Plan muss bleiben.');return}show(`<h2>${esc(S.plans[d.p].name)} löschen?</h2><p>Deine bisherigen Trainings bleiben.</p><div class="gap" style="margin-bottom:10px"><button class="wide bad" data-a="pdel" data-p="${d.p}">Plan löschen</button></div>`)},
 pdel(d){S.plans.splice(d.p,1);planTouch();sheet.close();render()},
 tab(d){tab=d.v;open=null;render();scrollTo(0,0)},
 open(d){open=d.v;render();scrollTo(0,0)},
 back(){open=null;render();scrollTo(0,0)},
 start(d){const p=S.plans.find(p=>p.id===d.v),s={id:uid(),plan:p?p.id:'',name:p?p.name:'Freies Training',start:Date.now(),end:null,items:p?p.items.map(i=>mk(i.ex,i.w,i.a)):[]};S.sessions.push(s);open=s.id;save();render();scrollTo(0,0);navigator.storage?.persist?.().catch(()=>{})},
 done(d){const s=cur(),x=s.items[d.i].sets[d.n];if(x.done)x.done=false;else{const g=ghost(s,+d.i,+d.n);if(x.kg==null&&g)x.kg=g.kg;if(!x.reps&&g)x.reps=g.reps;
  if(!x.reps){toast('Trag erst die Wiederholungen ein.');main.querySelector(`input[data-i="${d.i}"][data-n="${d.n}"][data-f="reps"]`).focus();return}x.done=true}touch();render()},
 add(d){const a=cur().items[d.i].sets;if(d.v==='w'){const n=a.findIndex(x=>x.k==='a');a.splice(n<0?a.length:n,0,blank('w'))}else a.push(blank('a'));touch();render()},
 set(d){const x=cur().items[d.i].sets[d.n],k=`data-i="${d.i}" data-n="${d.n}"`;show(`<h2>Satz ${+d.n+1}</h2><div class="stack"><button data-a="kind" ${k}>Zum ${x.k==='w'?'Arbeitssatz':'Aufwärmsatz'} machen</button><button class="bad" data-a="rmset" ${k}>Satz entfernen</button></div>`)},
 kind(d){const x=cur().items[d.i].sets[d.n];x.k=x.k==='w'?'a':'w';touch();sheet.close();render()},
 rmset(d){cur().items[d.i].sets.splice(d.n,1);touch();sheet.close();render()},
 menu(d){const i=+d.i,it=cur().items[i],n=cur().items.length,b=(v,t,c='')=>`<button class="${c}" data-a="${v}" data-i="${i}" data-v="${i}">${t}</button>`;show(`<h2>${esc(it.ex)}</h2><div class="stack">${b('pick','Gegen andere Übung tauschen')}${i?b('up','Nach oben schieben'):''}${i<n-1?b('down','Nach unten schieben'):''}${b('rm','Übung entfernen','bad')}</div>`)},
 up(d){const a=cur().items,i=+d.i;[a[i-1],a[i]]=[a[i],a[i-1]];touch();sheet.close();render()},
 down(d){const a=cur().items,i=+d.i;[a[i+1],a[i]]=[a[i],a[i+1]];touch();sheet.close();render()},
 rm(d){cur().items.splice(d.i,1);touch();sheet.close();render()},
 pick(d){picker(d.v==='new'?'new':+d.v)},
 choose(d){choose(d.v)},
 create(){const n=$('#newex').value.trim();if(!n){$('#newex').focus();return}if(!Object.hasOwn(S.ex,n))S.ex[n]='';choose(n)},
 finish(){const s=cur(),[ok,total]=filled(s);
  if(!ok){show(`<h2>Noch kein Satz eingetragen</h2><p>Ohne Sätze gibt es nichts zu speichern. Du kannst weitermachen oder das Training verwerfen.</p><div class="gap" style="margin-bottom:10px"><button class="wide bad" data-a="del">Training verwerfen</button></div>`);return}
  const p=S.plans.find(p=>p.id===s.plan),sig=l=>JSON.stringify(l.map(i=>[i.ex,i.w,i.a])),changed=p&&sig(p.items)!==sig(asPlan(s));
  show(`<h2>Training beenden</h2><p>${ok} von ${total} Sätzen eingetragen.${ok<total?' Leere Sätze fallen weg.':''}</p><div class="gap" style="margin-bottom:10px"><button class="main" data-a="end">Beenden und speichern</button>${changed?`<button class="wide" data-a="end" data-v="plan">Speichern und ${esc(p.name)} künftig so machen</button>`:''}</div>`)},
 end(d){const s=cur();if(d.v){const p=S.plans.find(p=>p.id===s.plan);p.items=asPlan(s);S.planTs=Date.now()}
  s.items.forEach(i=>i.sets=i.sets.filter(x=>x.done||x.reps).map(x=>({...x,done:true})));s.items=s.items.filter(i=>i.sets.length);s.end=s.mod=Date.now();open=null;save();sheet.close();render();scrollTo(0,0);toast('Training gespeichert')},
 askdel(){show(`<h2>${cur().end?'Training löschen':'Training verwerfen'}?</h2><p>Alle Sätze darin sind dann weg.</p><div class="gap" style="margin-bottom:10px"><button class="wide bad" data-a="del">${cur().end?'Training löschen':'Training verwerfen'}</button></div>`)},
 del(){if(cur().end)S.deleted[open]=Date.now();S.sessions=S.sessions.filter(s=>s.id!==open);open=null;save();sheet.close();render();scrollTo(0,0)},
 export:doExport,
 async copy(){try{await navigator.clipboard.writeText(payload());exported();toast('Daten kopiert')}catch(e){toast('Kopieren klappt hier nicht. Nimm „Daten exportieren“.')}},
 import(){$('#file').click()},close(){sheet.close()}
};
const asPlan=s=>s.items.filter(i=>i.sets.length).map(i=>({ex:i.ex,w:i.sets.filter(x=>x.k==='w').length,a:i.sets.filter(x=>x.k==='a').length}));
document.addEventListener('click',e=>{const t=e.target.closest('[data-tip]');if(t){$('#tip').textContent=t.dataset.tip;return}
 if(e.target===sheet){sheet.close();return}const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b.dataset)});
document.addEventListener('mouseover',e=>{const t=e.target.closest('[data-tip]');if(t)$('#tip').textContent=t.dataset.tip});
document.addEventListener('input',e=>{const d=e.target.dataset;if(!d.f)return;const x=cur().items[d.i].sets[d.n];x[d.f]=num(e.target.value);
 if(x.done&&!x.reps){x.done=false;main.querySelector(`.pin[data-i="${d.i}"][data-n="${d.n}"]`).setAttribute('aria-pressed','false')}touch();const p=$('#prog');if(p)p.textContent=progress(cur())});
document.addEventListener('change',e=>{const d=e.target.dataset;if(d.pn){S.plans[d.pn].name=e.target.value.trim()||'Plan';planTouch()}if(d.goal!=null){S.ex[d.goal]=e.target.value.trim().replace(/\s*[-–]\s*/,'–');planTouch();render()}
 if(e.target.id==='exsel'){chartEx=e.target.value;render()}});
document.addEventListener('focusin',e=>{if(e.target.dataset.f)setTimeout(()=>e.target.select?.(),0)});
if('serviceWorker'in navigator){navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.serviceWorker.ready.then(()=>{offline=true;if(tab==='daten')render()})}
wide.addEventListener('change',()=>render());
const a0=active();if(a0)open=a0.id;
render();
