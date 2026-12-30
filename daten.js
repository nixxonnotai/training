'use strict';
// Speichern, Zusammenführen und Abgleich. S = Training (Format wie Version 1.x), J = Tagebuch (Ernährung, Messwerte, Ziele).
const VERSION='2.5',KEY='training-v1',KEYJ='training-tagebuch-1';
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const num=v=>{v=String(v??'').trim().replace(',','.');const n=Number(v);return v===''||!isFinite(n)||n<0?null:n};
const iso=d=>new Date(d).toLocaleDateString('sv');
const heute=()=>iso(new Date());
const shift=(k,n)=>{const d=new Date(k+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
let hinweis=()=>{};

function seed(){
 const H=['Hip Thrust Maschine','Hip Thrust Multipresse','Glute Kickback'],SCH=['Face Pulls am Kabel','Hintere Schulter einarmig am Kabel','Kurzhantelrudern auf der Schrägbank'],R=['Rudern eng, brustgestützte Maschine','Kabelrudern eng, sitzend','Kurzhantelrudern einarmig'],SE=['Seitheben Maschine','Seitheben Kabel','Seitheben Kabel einarmig, hinterm Rücken','Schulterdrücken Maschine'],BI=['Hammer Curls','Bizeps-Curls Schrägbank'];
 const ex={},add=(r,...n)=>n.forEach(x=>ex[x]=r);
 add('5–9','Beinbeuger sitzend',...H.slice(0,2),...BI,'Latziehen breit',...R,SE[3]);add('5–9','Hackenschmidt','Schrägbankdrücken Multipresse');
 add('5–9','Glute Kickback','Adduktion','Wadenheben','Beinstrecker',...SE.slice(0,3),'Flys Brust','Trizeps über Kopf');add('5–9',...SCH);
 const p=(id,name,l)=>({id,name,items:l.map(e=>({ex:e,w:e==='Hackenschmidt'?2:1,a:2}))});
 return{v:1,ex,planTs:0,sessions:[],lastExport:0,plans:[
 p('bein','Beintag',['Beinbeuger sitzend','Hackenschmidt',SCH[0],H[0],'Adduktion','Wadenheben','Beinstrecker','Hammer Curls']),
 p('ober','Oberkörpertag',['Latziehen breit','Schrägbankdrücken Multipresse',SE[0],SCH[0],R[0],'Flys Brust','Trizeps über Kopf','Bizeps-Curls Schrägbank'])]};
}
const lade=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
// Vor dem ersten Start von 2.0 bleibt der alte Stand unverändert als Sicherung liegen
try{const alt=localStorage.getItem(KEY);if(alt&&!localStorage.getItem(KEY+'-sicherung-1.1'))localStorage.setItem(KEY+'-sicherung-1.1',alt)}catch(e){}
let S=lade(KEY);if(!S||!Array.isArray(S.sessions))S=seed();
// 2.1: Die alten Vorgaben für Wiederholungen werden zu 5–9, selbst eingetragene Ziele bleiben
const ZIEL='5–9',neuesZiel=v=>['6–10','8–12','10–15','12–15'].includes(v)?ZIEL:v;
if(!S.ziel59){for(const k in S.ex)S.ex[k]=neuesZiel(S.ex[k]);S.ziel59=true}
S.deleted??={};S.lastSync??=0;S.lastExport??=0;S.sync??=null;S.planTs??=0;
const voll=s=>s.items.some(i=>i.sets.some(x=>x.reps));
const heutig=s=>iso(s.start)===heute()||Date.now()-s.end<4*36e5;
function aufraeumen(){ // offene Trainings aus 1.x abschließen, leere von früher entfernen
 for(const s of S.sessions)if(!s.end){s.mod??=s.start;s.end=Math.max(s.mod,s.start)}
 S.sessions=S.sessions.filter(s=>voll(s)||heutig(s)||(S.deleted[s.id]=Date.now(),false))}
aufraeumen();
let J=lade(KEYJ);if(!J||typeof J.tage!=='object')J={};
const FELD={t:'tage',g:'gew',b:'bauch',s:'schritte'},LISTE={r:'rez',e:'eigen'};
for(const f of Object.values(FELD))J[f]??={};for(const f of Object.values(LISTE))J[f]??=[];
J.ziel??=null;J.update??={am:heute(),tage:10};J.mods??={};

const VOLL='Speichern klappt nicht, der Speicher ist voll. Exportiere jetzt deine Daten und lösche ein paar Rezeptfotos.';
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){hinweis(VOLL);return false}}
// Tagebuch: jeder Tag, Messwert und jedes Rezept hat einen eigenen Zeitstempel, beim Abgleich gewinnt der neuere
function eintraege(d){const r={};for(const[p,f]of Object.entries(FELD))for(const k in d[f]||{})r[p+':'+k]=d[f][k];for(const[p,f]of Object.entries(LISTE))for(const x of d[f]||[])r[p+':'+x.id]=x;if(d.ziel)r.z=d.ziel;if(d.update)r.u=d.update;return r}
const bildVon=d=>{const r=eintraege(d);for(const k in r)r[k]=JSON.stringify(r[k]);return r};
let stand=bildVon(J);
const schreibJ=()=>{try{localStorage.setItem(KEYJ,JSON.stringify(J));return true}catch(e){hinweis(VOLL);return false}};
function saveJ(){const n=bildVon(J),t=Date.now();for(const k of new Set([...Object.keys(n),...Object.keys(stand)]))if(n[k]!==stand[k])J.mods[k]=t;stand=n;return schreibJ()}

/* Vorschlag fürs Gewicht aus Wiederholungen und Reps in Reserve der Arbeitssätze mit dem höchsten Gewicht */
function rat(ziel,l){const z=ziel.split('–').map(Number),a=l.sets.filter(x=>x.k==='a'&&x.reps),kg=Math.max(0,...a.map(x=>x.kg||0));if(!a.length||!z[0]||!z[1])return'';
 const o=a.filter(x=>(x.kg||0)===kg),r=o.filter(x=>x.rir!=null),frei=r.length?r.reduce((s,x)=>s+x.rir,0)/r.length:null,wdh=o.reduce((s,x)=>s+x.reps,0)/o.length,st=kg<20?1:2.5,neu=k=>k.toLocaleString('de-DE',{maximumFractionDigits:2})+'&nbsp;kg';
 const voll9=o.every(x=>x.reps>=z[1]),leicht=frei!=null&&frei>=3&&wdh>=z[0];
 if(!kg)return voll9||leicht?'etwas schwerer.':'';
 if(voll9||leicht){const n=frei!=null&&frei>=4.5&&r.length===o.length?2:1;return`${neu(st*n)} mehr, also ${neu(kg+st*n)}.`}
 if(wdh<z[0]&&!(frei>=2))return kg>st?`${neu(st)} weniger, also ${neu(kg-st)}.`:'';
 return`wieder ${neu(kg)}${frei>=2?', aber näher ans Limit':', gern eine Wiederholung mehr'}.`}

/* ---------- Prüfen und Zusammenführen ---------- */
const zahl=v=>typeof v==='number'&&isFinite(v)&&v>=0?v:null;
const rirVon=x=>x.k!=='w'&&Number.isInteger(x.rir)&&x.rir>=0&&x.rir<=5?{rir:x.rir}:{}; // 5 heißt 5 oder mehr
function clean(s){ // nur bekannte Felder aus fremder Datei übernehmen
 if(!s||typeof s.id!=='string'||!zahl(s.start)||!zahl(s.end)||!Array.isArray(s.items))throw 0;
 return{id:s.id,plan:String(s.plan||''),name:String(s.name||'Training'),start:s.start,end:s.end,mod:zahl(s.mod)||s.end,items:s.items.map(i=>({ex:String(i.ex),sets:i.sets.map(x=>({k:x.k==='w'?'w':'a',kg:zahl(x.kg),reps:zahl(x.reps),done:true,...rirVon(x)})).filter(x=>x.reps)}))}}
// Bis 2.0 kannte die App keine Reps in Reserve und hat sie beim Abgleich weggelassen. Bei gleichem Stand hier ergänzen.
function rirNach(hier,fern){let n=0;const voll=s=>s.items.filter(i=>i.sets.some(x=>x.reps)),fv=voll(fern);voll(hier).forEach((i,k)=>{const f=fv[k],a=i.sets.filter(x=>x.reps);if(f?.ex!==i.ex||f.sets.length!==a.length)return;a.forEach((x,j)=>{const y=f.sets[j];if(x.rir==null&&y.rir!=null&&x.k===y.k&&x.kg===y.kg&&x.reps===y.reps){x.rir=y.rir;n++}})});return n}
function merge(d){ // erst alles prüfen, dann übernehmen; liefert Zahl der Änderungen
 if(d?.app!=='training')throw Error('format');const inc=d.sessions.map(clean);let c=0;
 const plans=(d.plans||[]).map(p=>({id:String(p.id),name:String(p.name),items:p.items.map(i=>({ex:String(i.ex),w:Math.min(+i.w||0,20),a:Math.min(+i.a||0,20)}))}));
 for(const[k,t]of Object.entries(d.deleted||{}))S.deleted[k]=Math.max(+t||0,S.deleted[k]||0);
 for(const s of inc){const i=S.sessions.findIndex(x=>x.id===s.id);if(i<0){if(!S.deleted[s.id]){S.sessions.push(s);c++}}else if(s.mod>(S.sessions[i].mod||0)){S.sessions[i]=s;c++}else if(s.mod===S.sessions[i].mod&&rirNach(S.sessions[i],s))c++}
 const n=S.sessions.length;S.sessions=S.sessions.filter(s=>!S.deleted[s.id]);c+=n-S.sessions.length;
 const newer=plans.length&&(+d.planTs||0)>S.planTs;
 for(const[k,v]of Object.entries(d.ex||{}))if(newer||!Object.hasOwn(S.ex,k))S.ex[k]=d.ziel59?String(v):neuesZiel(String(v));
 if(newer){S.plans=plans;S.planTs=+d.planTs;c++}
 save();return c}
const vier4=v=>[0,1,2,3].map(k=>zahl(v?.[k])||0);
const posten=i=>({n:String(i.n),u:i.u==='g'?'g':'Portion',v:vier4(i.v),m:zahl(i.m)||0});
const PRUEF={
 t:v=>Array.isArray(v)?[0,1,2,3].map(k=>(v[k]||[]).map(posten)):null,g:zahl,b:zahl,s:zahl,
 e:f=>({id:String(f.id),n:String(f.n),u:'g',v:vier4(f.v),d:zahl(f.d)||100}),
 r:f=>({id:String(f.id),n:String(f.n),u:'Portion',v:vier4(f.v),d:1,z:String(f.z||''),port:zahl(f.port)||1,g:zahl(f.g),zut:(f.zut||[]).map(posten),w:[0,1,2,3].map(k=>zahl(f.w?.[k])),art:f.art?1:0,tx:String(f.tx||''),kat:String(f.kat||''),bild:/^data:image\/jpeg;base64,[\w+/=]+$/.test(f.bild)?f.bild:''}),
 z:z=>({v:vier4(z.v),phase:String(z.phase||''),seit:/^\d{4}-\d\d-\d\d$/.test(z.seit)?z.seit:null}),
 u:u=>/^\d{4}-\d\d-\d\d$/.test(u.am)?{am:u.am,tage:Math.min(30,Math.max(3,+u.tage||10))}:null};
const RKEY=/^(?:[tgbs]:\d{4}-\d\d-\d\d|[re]:\w{1,40}|z|u)$/;
function mergeJ(d){
 if(d?.app!=='training-tagebuch'||typeof d.mods!=='object')throw Error('format');const da=eintraege(d),neu=[];
 for(const[k,t]of Object.entries(d.mods)){if(!RKEY.test(k)||!(zahl(t)>(J.mods[k]||0)))continue;const w=k in da?PRUEF[k[0]](da[k]):undefined;if(w!==null)neu.push([k,t,w])}
 for(const[k,t,w]of neu){const p=k[0],id=k.slice(2);J.mods[k]=t;
  if(p==='z')J.ziel=w??null;else if(p==='u'){if(w)J.update=w}
  else if(FELD[p]){if(w===undefined)delete J[FELD[p]][id];else J[FELD[p]][id]=w}
  else{const l=J[LISTE[p]],i=l.findIndex(x=>x.id===id);if(w===undefined){if(i>=0)l.splice(i,1)}else if(i<0)l.push(w);else l[i]=w;l.sort((a,b)=>a.id<b.id?1:-1)}}
 stand=bildVon(J);schreibJ();return neu.length}
const fertig=s=>s.end&&voll(s);
const done=()=>S.sessions.filter(fertig).sort((a,b)=>b.start-a.start);
const sauber=s=>({id:s.id,plan:s.plan,name:s.name,start:s.start,end:s.end,mod:s.mod||s.end,items:s.items.map(i=>({ex:i.ex,sets:i.sets.filter(x=>x.reps).map(x=>({k:x.k,kg:x.kg,reps:x.reps,done:true,...rirVon(x)}))})).filter(i=>i.sets.length)});
const paketS=()=>({app:'training',v:1,ziel59:true,exportiert:new Date().toISOString(),legende:'sets.k: w=Aufwärmsatz, a=Arbeitssatz; kg; reps; rir = saubere Wiederholungen, die noch gegangen wären, 5 = 5 oder mehr',ex:S.ex,plans:S.plans,planTs:S.planTs,deleted:S.deleted,sessions:done().map(s=>({datum:iso(s.start),...sauber(s)}))});
const paketJ=()=>({app:'training-tagebuch',v:1,exportiert:new Date().toISOString(),legende:'tage: Frühstück, Mittagessen, Abendessen, Snack; v = kcal, Protein, Kohlenhydrate, Fett je Gramm oder Portion; m = Menge',...Object.fromEntries([...Object.values(FELD),...Object.values(LISTE),'ziel','update','mods'].map(k=>[k,J[k]]))});
const exportText=()=>JSON.stringify({...paketS(),tagebuch:paketJ()});
function importText(t){const d=JSON.parse(t);let c=merge(d);if(d.tagebuch)c+=mergeJ(d.tagebuch);return c}

/* ---------- Abgleich über den privaten Speicher auf GitHub ---------- */
const kern=d=>JSON.stringify([d.ex,d.plans,d.planTs||0,d.deleted||{},[...d.sessions].sort((a,b)=>a.id<b.id?-1:1).map(s=>[s.id,s.mod||0])]);
const kernJ=d=>JSON.stringify(Object.entries(d.mods).sort((a,b)=>a[0]<b[0]?-1:1));
const b64=s=>{let o='';for(const x of new TextEncoder().encode(s))o+=String.fromCharCode(x);return btoa(o)};
const gh=(datei,method,body,raw)=>fetch(`https://api.github.com/repos/${encodeURIComponent(S.sync.owner)}/${encodeURIComponent(S.sync.repo)}/contents/${datei}`,{method,cache:'no-store',body:body&&JSON.stringify(body),
 headers:{Authorization:'Bearer '+S.sync.key,Accept:raw?'application/vnd.github.raw+json':'application/vnd.github+json'}});
async function gleich(datei,rein,raus,k,leer){let c=0;
 for(let n=0;;n++){const res=await gh(datei,'GET');let sha,fern=null;
  if(res.ok){sha=(await res.json()).sha;const w=await gh(datei,'GET',null,true);if(!w.ok)throw w.status;fern=await w.json();c+=rein(fern)}
  else if(res.status!==404)throw res.status;else if(leer)return c;
  const p=raus();if(!fern||k(p)!==k(fern)){const w=await gh(datei,'PUT',{message:'Training abgeglichen',content:b64(JSON.stringify(p)),sha});
   if((w.status===409||w.status===422)&&n<2)continue;if(!w.ok)throw w.status}
  return c}}
const WHY={401:'GitHub lehnt den Schlüssel ab. Er ist falsch oder abgelaufen, leg unter Daten einen neuen an.',403:'Der Schlüssel darf hier nicht schreiben. Er braucht das Recht „repo“.',404:'GitHub findet den Speicher nicht. Prüf Name, Speicher und ob der Schlüssel dafür gilt.',409:'Das andere Gerät war gerade schneller. Tippe noch mal auf Abgleichen.'};
let syncing=false;
async function sync(){ // liefert den Text für die Meldung
 syncing=true;const at=Date.now();
 try{const c=await gleich('training.json',merge,paketS,kern)+await gleich('tagebuch.json',mergeJ,paketJ,kernJ,!Object.keys(J.mods).length);
  S.lastSync=at;save();return c?'Abgeglichen, Neues übernommen':'Abgeglichen'}
 catch(e){return typeof e==='number'?WHY[e]||`GitHub meldet Fehler ${e}. Versuch es später noch mal.`:e instanceof TypeError?'Kein Internet. Deine Sätze bleiben gespeichert, gleich später ab.':'Die Datei auf GitHub ist nicht lesbar. Sie wurde nicht überschrieben.'}
 finally{syncing=false}}
const offenZahl=()=>{const t=Math.max(S.lastExport,S.lastSync);return done().filter(s=>(s.mod||s.end)>t).length+Object.values(J.mods).filter(x=>x>t).length};
save();
