'use strict';
{
const $=s=>document.querySelector(s),sheet=$('#sheet');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const de=(n,d=1)=>n==null?'':n.toLocaleString('de-DE',{maximumFractionDigits:d});
const I=(n,c='ic')=>`<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true">${{
 sync:'<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',weg:'<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>',up:'<path d="m6 15 6-6 6 6"/>',home:'<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-5a3 3 0 0 0-6 0v5H5a1 1 0 0 1-1-1z"/>',train:'<path d="M7 6v12M17 6v12M3.5 9v6M20.5 9v6M7 12h10"/>',
 food:'<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 1-4 5-4 10h4"/>',data:'<path d="M6 20v-8M12 20V5M18 20v-5"/>',
 right:'<path d="M5 12h14m-6-6 6 6-6 6"/>',left:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',swap:'<path d="M4 9h15m-4-4 4 4-4 4M20 16H5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',tick:'<path d="m5 13 4 4L19 7"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>',book:'<path d="M12 6c-2-1.500-5-2-8-2v14c3 0 6 .5 8 2 2-1.500 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>',minus:'<path d="M5 12h14"/>',down:'<path d="m6 9 6 6 6-6"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>',
 kg:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 10a5 5 0 0 1 8 0zM12 10l1-2"/>',step:'<path d="M3 16v-5l3 1 3-6 4 6 6 2a2 2 0 0 1 2 2v2H5a2 2 0 0 1-2-2z"/>',
 dots:'<path stroke-width="3" d="M12 5h.01M12 12h.01M12 19h.01"/>',flame:'<path d="M12 3c1 4 5 5 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-5 1-10z"/>',again:'<path d="M5 12a7 7 0 1 0 3-5.700M9 3 7 7l4 1"/>',
 m0:'<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1a2.500 2.500 0 0 1 0 5h-1M8 3v3M12 3v3"/>',m1:'<path d="M3 11h18a9 9 0 0 1-5 8H8a9 9 0 0 1-5-8zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/>',
 m2:'<path d="M4 10a8 5 0 0 1 16 0zM4 14h16M5 18h14"/>',m3:'<path d="M12 8c-5-3-8 1-7 6 1 4 4 7 7 5 3 2 6-1 7-5 1-5-2-9-7-6zM12 8c0-3 1-4 3-5"/>'}[n]}</svg>`;
const pic=(n,c='pic')=>EX[n]?`<svg class="${c}" data-b="${EX[n].b}" role="img" aria-label="${esc(n)}"></svg>`:`<span class="${c}" style="display:grid;place-items:center">${I('train')}</span>`;

/* ---------- Übungen ---------- */
const EX=Object.fromEntries(KATALOG.map(k=>[k.n,k]));
const BNR=[...new Set(KATALOG.map(k=>k.b))],klein=k=>{const i=BNR.indexOf(k.b);return`<i class="pic mini" style="background-position:${-(i%16)*52}px ${-Math.floor(i/16)*52}px"></i>`};
// Zeichnungen liegen in Paketen zu 22 Stück und laden erst, wenn eine davon gebraucht wird
const geladen={};
function zeichne(){document.querySelectorAll('svg[data-b]:empty').forEach(s=>{const b=BILD[s.dataset.b];if(b){s.setAttribute('viewBox',b[0]);s.innerHTML=`<path fill="currentColor" fill-rule="evenodd" d="${b[1]}"/>`;return}
 const i=Math.floor(BNR.indexOf(s.dataset.b)/22);geladen[i]??=new Promise((ok,no)=>{const e=document.createElement('script');e.src=`bilder${i}.js`;e.onload=ok;e.onerror=()=>{delete geladen[i];e.remove();no()};document.head.append(e)}).then(zeichne,()=>{})})}
const zeichnen=new MutationObserver(zeichne);zeichnen.observe(document.body,{childList:true,subtree:true});
const mus=k=>k&&(MUSKEL[k.h[0]]||MUSKEL[k.l[0]]);
// Ausdauer und Halteübungen haben kein Ziel in Wiederholungen
const OHNE=/^(lauf|rudern|stepper|cross|fahrrad|ski|seile|plank|seitst|hohl|kletter)$/,zielwdh=n=>S.ex[n]||(EX[n]&&!Object.hasOwn(S.ex,n)&&!OHNE.test(EX[n].m)?ZIEL:'');
const blank=k=>({k,kg:null,reps:null,done:false});
const mk=(ex,w=1,a=2)=>({ex,sets:[...Array(w).fill('w'),...Array(a).fill('a')].map(blank)});
const cnt=(n,a,b)=>n+' '+(n===1?a:b);
const rirT=n=>n>4?'5+':String(n);
const setTxt=x=>(x.kg?de(x.kg,2)+' kg × ':'')+x.reps+(x.rir!=null?` (RIR ${rirT(x.rir)})`:'');
/* Letztes Training mit dieser Übung vor dem Zeitpunkt t */
function last(ex,t){for(const s of done()){if(s.start>=t)continue;const i=s.items.find(i=>i.ex===ex&&i.sets.some(x=>x.reps));if(i)return{s,sets:i.sets.filter(x=>x.reps)}}}
function ghost(s,i,n){const l=last(s.items[i].ex,s.start);if(!l)return null;const k=s.items[i].sets[n].k,a=l.sets.filter(x=>x.k===k);return a[s.items[i].sets.slice(0,n).filter(x=>x.k===k).length]||a.at(-1)||null}

/* ---------- Lebensmittel je 100 g: kcal, Protein, Kohlenhydrate, Fett (gerundete Richtwerte) ---------- */
const FOOD=[['Magerquark',67,12,4,.2,250],['Skyr natur',63,11,4,.2,250],['Haferflocken',370,13,59,7,60],['Banane',90,1.1,20,.3,120],['Heidelbeeren',45,.7,8,.5,100],['Whey-Protein',390,78,7,6,30],['Ei',137,12,1,9.5,60],['Vollkornbrot',215,7.5,39,1.5,50],['Hähnchenbrust, roh',105,23.5,0,1.2,180],['Rinderhack 5 %, roh',125,21,0,4.5,180],['Lachs, roh',200,20,0,13,150],['Thunfisch im eigenen Saft',110,25,0,1,130],['Reis, roh',350,7.5,78,.7,75],['Nudeln, roh',355,12.5,71,1.8,90],['Kartoffeln',73,2,15.5,.1,300],['Brokkoli',34,3,3,.4,200],['Paprika',33,1,6,.4,150],['Olivenöl',884,0,0,100,10],['Hüttenkäse',95,12,3,4,200],['Mandeln',610,24,6,53,25],['Apfel',54,.3,12,.2,150]].map(f=>({n:f[0],u:'g',v:f.slice(1,5).map(x=>x/100),d:f[5]}));
const total=l=>l.reduce((s,i)=>s.map((x,k)=>x+i.v[k]*i.m),[0,0,0,0]);
const MEALS=['Frühstück','Mittagessen','Abendessen','Snack'];
const COL=['','var(--p)','var(--c)','var(--f)'],MAC=['','Protein','Kohlenhydrate','Fett'];

/* Offenes Training: gespeichert (sid) oder noch leerer Zettel aus dem Plan (zettel) */
let sid=null,zettel=null;
const cur=()=>zettel||S.sessions.find(s=>s.id===sid);
function touch(){const s=cur(),t=Date.now();if(!s)return;if(zettel){if(!s.items.length)return;s.start=s.end=t;S.sessions.push(s);sid=s.id;zettel=null;navigator.storage?.persist?.().catch(()=>{})}else if(heutig(s))s.end=t;s.mod=Math.max(t,(s.mod||0)+1);save()}
const heuteVon=id=>S.sessions.filter(s=>s.plan===id&&heutig(s)).sort((a,b)=>b.start-a.start)[0];
const ausPlan=p=>({id:uid(),plan:p?p.id:'',name:p?p.name:'Freies Training',start:Date.now(),end:Date.now(),items:p?p.items.map(i=>mk(i.ex,i.w,i.a)):[]});
const asPlan=s=>s.items.filter(i=>i.sets.length).map(i=>({ex:i.ex,w:i.sets.filter(x=>x.k==='w').length,a:i.sets.filter(x=>x.k==='a').length}));
const planTouch=()=>{S.planTs=Date.now();save()};
let tage=30,neu=null,ansicht=0,offen=null,rz=null,inRezept=false,filter='',tab='home',planEdit=null,uebung=null,ei=0,tag=heute(),meal=0,art=0,q='',pick=null,swapAt=null,undoTo=null,tt;
const tageVon=k=>J.tage[k]||[[],[],[],[]];
const schreib=()=>J.tage[tag]??=[[],[],[],[]];
const tEl=$('#toast');
function toast(m,undo){(sheet.open?sheet:$('#app')).append(tEl);tEl.innerHTML=`<span>${esc(m)}</span>${undo?'<button data-a="undo">Rückgängig</button>':''}`;tEl.hidden=false;clearTimeout(tt);tt=setTimeout(()=>tEl.hidden=true,undo?6000:3500)}
tEl.addEventListener('click',()=>tEl.hidden=true);
const merk=()=>undoTo=JSON.stringify({S,J,sid,zettel});
hinweis=m=>toast(m);

/* ---------- Ansichten ---------- */
const info=l=>{const s=l.flatMap(i=>i.sets),a=s.filter(x=>x.k==='a').length;return{n:l.length,s:s.length,ok:s.filter(x=>x.reps).length,a,min:Math.max(5,Math.round((a*3+(s.length-a)*1.5)/5)*5)}};
const wann=t=>new Date(t).toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'short'});
const syncKnopf=()=>`<button class="round" data-a="sync" aria-label="Mit dem anderen Gerät abgleichen" ${syncing?'disabled':''}>${I('sync','ic'+(syncing?' dreht':''))}</button>`;
function render(){
 for(const v of['home','train','food','data'])$('#'+v).hidden=v!==tab;
 $('#nav').innerHTML=[['home','Start'],['train','Training'],['food','Ernährung'],['data','Daten']].map(([k,n])=>`<button data-a="tab" data-v="${k}" ${tab===k?'aria-current="page"':''}>${I(k)}${n}</button>`).join('');
 ({home:vHome,train:planEdit!==null?vPlan:cur()?vTrain:vPlans,food:vFood,data:vData})[tab]();
}
function karten(){const l=done().find(s=>S.plans.some(p=>p.id===s.plan))?.plan,i=S.plans.findIndex(p=>p.id===l),r=S.plans.slice(i+1).concat(S.plans.slice(0,i+1)),off=S.plans.filter(p=>{const h=heuteVon(p.id);if(!h)return 0;const x=info(h.items);return x.ok&&x.ok<x.s&&Date.now()-h.end<4*36e5});
 return[...new Set([...off,...r])].map(p=>{const h=heuteVon(p.id),x=info(h?h.items:p.items.map(i=>mk(i.ex,i.w,i.a)));return`<button class="card slide" data-a="plan" data-v="${esc(p.id)}"><span><b>${esc(p.name)}</b><span class="meta"><span>${I('clock')}ca. ${x.min} Min</span><span>${I('list')}${cnt(x.n,'Übung','Übungen')}</span>${x.ok?`<span style="color:var(--${x.ok<x.s?'train':'ok'})">${I('tick')}Heute ${x.ok} von ${x.s} Sätzen</span>`:''}</span></span><span class="round">${I('right')}</span></button>`}).join('')}
function raster(t,on){const h=heute(),l=[...Array(30)].map((_,i)=>on(shift(h,i-29))),n=l.filter(Boolean).length;return`<div class="card"><h3>${t}</h3><p class="soft small">Letzte 30 Tage</p><div class="days" aria-hidden="true">${l.map(x=>`<i class="${x?'on':''}"></i>`).join('')}</div><p class="small">${n} von 30 Tagen</p></div>`}
const phone=/iPhone|iPad/.test(navigator.userAgent),standalone=navigator.standalone||matchMedia('(display-mode:standalone)').matches;
function vHome(){
 const h=new Date().getHours();$('#hello').textContent=h<5?'Gute Nacht':h<11?'Guten Morgen':h<18?'Guten Tag':'Guten Abend';$('#homeSync').innerHTML=syncKnopf();
 const g=J.gew[heute()],e=total(tageVon(heute()).flat()),z=J.ziel,r=z?z.v[0]-Math.round(e[0]):0,st=J.schritte[heute()],tr=new Set(done().map(s=>iso(s.start)));
 const seit=Math.round((new Date(heute()+'T12:00')-new Date(J.update.am+'T12:00'))/864e5);
 $('#homeBody').innerHTML=`${phone&&!standalone?'<div class="card remind"><h3>Erst installieren, dann eintragen</h3><p class="soft small">Tippe in Safari auf Teilen und dann auf „Zum Home-Bildschirm“. Was du hier im Browser einträgst, taucht dort nicht auf.</p></div>':''}${seit>=J.update.tage?`<div class="card remind"><h3>Zeit für ein Update mit Claude</h3><p class="soft small">Das letzte ist ${seit} Tage her. Kopier deine Daten und schick sie in den Chat, dann passen wir deine Ziele an.</p><div class="duo"><button class="wide" data-a="spaeter">Morgen</button><button class="wide lead" data-a="kopie">Daten kopieren</button></div></div>`:''}<div class="row chips"><button class="chip" data-a="weigh" style="${g?'border-color:var(--p)':''}">${I('kg')}${g?de(g)+' kg':'Gewicht eintragen'}</button><button class="chip" data-a="steps">${I('step')}${st?de(st,0)+' Schritte':'Schritte eintragen'}</button>${z?`<button class="chip" data-a="tab" data-v="food">${I('flame')}${de(Math.abs(r),0)} kcal ${r<0?'zu viel':'übrig'}</button><button class="chip" data-a="tab" data-v="food">${I('food')}${de(e[1],0)} von ${de(z.v[1],0)} g Protein</button>`:`<button class="chip" data-a="ziele">${I('flame')}Ziele einfügen</button>`}</div>
 <h2>Als Nächstes dran</h2><div class="row slides">${karten()}</div>
 <h2>Gewohnheiten</h2><div class="duo">${raster('Wiegen',k=>J.gew[k])}${raster('Training',k=>tr.has(k))}</div>`;
}
let alleT=false;
function wochen(){const m=montag(heute()),d=done(),w=[0,1,2,3].map(k=>{const a=shift(m,-7*k),b=shift(a,7),l=d.filter(s=>iso(s.start)>=a&&iso(s.start)<b);return[k?'ab '+wann(a+'T12:00'):'Diese Woche',l.length,l.flatMap(s=>s.items.flatMap(i=>i.sets)).filter(x=>x.k==='a'&&x.reps).length]});
 return`<table class="tab3"><thead><tr><th>Woche</th><th>Trainings</th><th>Arbeitssätze</th></tr></thead><tbody>${w.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td></tr>`).join('')}</tbody></table>`}
function vPlans(){const d=done(),l=alleT?d:d.slice(0,5);$('#train').innerHTML=`<div class="head"><h1>Training</h1>${syncKnopf()}</div><h2>Deine Pläne</h2><div class="gitter">${karten()}</div>
 <div class="duo eng"><button class="wide" data-a="plan" data-v="">${I('plus')}Freies Training</button><button class="wide" data-a="pedit" data-v="0">${I('pen')}Pläne ändern</button></div>
 <div class="zweier"><div><h2>Zuletzt</h2>${d.length?`<div class="card" style="padding:4px 18px">${l.map((s,i)=>`<button class="head zeile" data-a="open" data-v="${esc(s.id)}" style="${i?'border-top:1px solid #333':''}"><span style="flex:1"><b style="font-weight:600">${esc(s.name)}</b><br><span class="soft small">${wann(s.start)}, ${cnt(s.items.filter(i=>i.sets.some(x=>x.reps)).length,'Übung','Übungen')}</span></span><span class="soft small">${cnt(s.items.flatMap(i=>i.sets).filter(x=>x.k==='a'&&x.reps).length,'Arbeitssatz','Arbeitssätze')}</span>${I('next')}</button>`).join('')}</div>${d.length>5?`<button class="wide" data-a="alleT">${alleT?'Weniger zeigen':`Alle ${d.length} Trainings zeigen`}</button>`:''}`:'<p class="soft" style="margin-left:16px">Dein erstes Training steht dann hier.</p>'}</div>
 ${d.length?`<div><h2>Letzte Wochen</h2><div class="card" style="padding:8px 18px">${wochen()}</div></div>`:''}</div>`}
/* ---------- Pläne ändern ---------- */
function vPlan(){planEdit=Math.min(planEdit,S.plans.length-1);const p=S.plans[planEdit],st=(i,f,v,n)=>`<div class="stepper"><button class="round" data-a="pstep" data-i="${i}" data-f="${f}" data-v="-1" aria-label="${n} weniger">${I('minus')}</button><b>${v}</b><button class="round" data-a="pstep" data-i="${i}" data-f="${f}" data-v="1" aria-label="${n} mehr">${I('plus')}</button><span>${n}</span></div>`;
 $('#train').innerHTML=`<div class="head"><button class="round" data-a="plans" aria-label="Zurück">${I('left')}</button><h1>Pläne ändern</h1></div>
 <div class="row" style="margin-top:12px">${S.plans.map((q,i)=>`<button class="chip" data-a="pedit" data-v="${i}" aria-pressed="${i===planEdit}">${esc(q.name)}</button>`).join('')}<button class="chip" data-a="pnew">${I('plus')}Neuer Plan</button></div>
 <label class="l">Name<input class="inp" id="pname" maxlength="40" autocomplete="off" value="${esc(p.name)}"></label><p class="soft small" style="margin:8px 0 12px">Änderungen gelten ab dem nächsten Training.</p>
 <div class="gitter">${p.items.map((it,i)=>`<div class="card planex"><div class="head"><h3 style="flex:1">${esc(it.ex)}</h3></div><div class="drei3">${st(i,'w',it.w,'Aufwärmen')}${st(i,'a',it.a,'Arbeit')}<label class="stepper zielf"><input data-goal="${esc(it.ex)}" maxlength="9" autocomplete="off" placeholder="5–9" value="${esc(zielwdh(it.ex))}"><span>Ziel Wdh.</span></label></div>
 <div class="werk"><button class="round" data-a="pmove" data-i="${i}" data-v="-1" aria-label="Nach oben" ${i?'':'disabled'}>${I('up')}</button><button class="round" data-a="pmove" data-i="${i}" data-v="1" aria-label="Nach unten" ${i<p.items.length-1?'':'disabled'}>${I('down')}</button><button class="round" data-a="pswap" data-v="${i}" aria-label="Tauschen">${I('swap')}</button><button class="round" data-a="prm" data-v="${i}" aria-label="Entfernen">${I('weg')}</button></div></div>`).join('')}</div>
 <button class="wide" data-a="pswap" data-v="-1">${I('plus')}Übung hinzufügen</button>${S.plans.length>1?`<button class="wide rot" data-a="pdel">${I('weg')}Plan löschen</button>`:''}`}
function vTrain(){const p=cur(),x=info(p.items),l=done().find(s=>s.plan===p.plan&&s.start<p.start),pl=S.plans.find(q=>q.id===p.plan),h=!!zettel||heutig(p),anders=pl&&h&&JSON.stringify(asPlan(p))!==JSON.stringify(pl.items.map(i=>({ex:i.ex,w:i.w,a:i.a})));
 $('#train').innerHTML=`<div class="head"><button class="round" data-a="plans" aria-label="Zurück">${I('left')}</button><h1 style="text-align:center;padding-right:56px">${esc(p.name)}</h1></div>
 <div class="row" style="margin-top:12px;margin-bottom:18px">${h?`<span class="chip">${I('clock')}ca. ${x.min} Minuten</span>`:`<span class="chip">${I('cal')}${wann(p.start)}</span>`}<span class="chip">${I('tick')}${x.ok} von ${x.s} Sätzen</span>${h&&l?`<span class="chip">${I('cal')}Zuletzt ${wann(l.start)}</span>`:''}</div>
 <div class="gitter eng2">${p.items.map((i,n)=>{const e=EX[i.ex],w=last(i.ex,p.start)?.sets.filter(s=>s.k==='a').at(-1),ok=i.sets.filter(s=>s.reps).length,a=i.sets.filter(s=>s.k==='a').length,full=ok&&ok===i.sets.length;
 return`<div class="sw exw"><button class="del" data-a="exdel" data-v="${n}" aria-label="${esc(i.ex)} löschen">Löschen</button><div class="card ex fore"><button data-a="ex" data-v="${n}">${pic(i.ex)}<span class="txt"><span>${e?mus(e):'Eigene Übung'}</span><h3>${esc(i.ex)}</h3><span class="${full?'full':ok?'halb':''}">${full?'Alle Sätze eingetragen':ok?`${ok} von ${i.sets.length} Sätzen`:`${a} ${a===1?'Satz':'Sätze'}${w?.kg?` × ${de(w.kg,2)} kg`:''}`}</span></span></button><button class="round" data-a="swap" data-v="${n}" aria-label="${esc(i.ex)} tauschen">${I('swap')}</button></div></div>`}).join('')}</div>
 <button class="wide" data-a="swap" data-v="-1">${I('plus')}Übung hinzufügen</button>${anders?`<button class="wide" data-a="merkplan">${esc(pl.name)} künftig immer so</button>`:''}${zettel?'':`<button class="wide rot" data-a="tdel">${I('weg')}Dieses Training löschen</button>`}`}
function vEx(){const p=cur();if(!p?.items[ei]){sheet.close();return}const i=p.items[ei],e=EX[i.ex],bl=(v,n,ic,aus)=>`<button class="round" data-a="${v}" aria-label="${n}" ${aus?'disabled':''}>${I(ic)}</button>`;
 const leg=e?[['h','var(--m1)','Hauptmuskel'],['s','var(--m2)','Stark beteiligt'],['l','var(--m3)','Leicht beteiligt']].filter(([k])=>e[k].length).map(([k,c,n])=>`<span><i style="background:${c}"></i>${n}: ${e[k].map(x=>MUSKEL[x]).join(', ')}</span>`).join(''):'';
 show(i.ex,`${e?`<div id="media"></div><div class="punkte" role="group" aria-label="Ansicht">${['Bild','Bewegung'].map((n,k)=>`<button data-a="blick" data-v="${k}" aria-label="${n}"><i></i></button>`).join('')}</div><div class="leg">${leg}</div>`:''}<p class="soft" id="last"></p><div id="sets"></div>
 <div class="nav2"><button class="round" data-a="goex" data-v="-1" aria-label="Vorige Übung" ${ei?'':'disabled'}>${I('left')}</button><span class="soft">Übung ${ei+1} von ${p.items.length}</span><button class="round" data-a="goex" data-v="1" aria-label="Nächste Übung" ${ei<p.items.length-1?'':'disabled'}>${I('next')}</button></div>
 <div class="nav2 werk2"><span class="soft">Reihenfolge ändern oder entfernen</span>${bl('exup','Übung nach oben schieben','up',!ei)}${bl('exdown','Übung nach unten schieben','down',ei>=p.items.length-1)}${bl('exweg','Übung entfernen','weg')}</div>`);if(e)media();vSets()}
/* Die 3D-Figur lädt erst, wenn sie gebraucht wird. Klappt das nicht, bleibt der Rest der App benutzbar. */
let fig=null,laedt=null,figFehler=false;
const skript=f=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=f;e.onload=ok;e.onerror=()=>{e.remove();no()};document.head.append(e)});
function holFigur(){laedt??=(async()=>{for(const f of['three.min.js','koerper.js','figur.js'])if(!geladen[f]){await skript(f);geladen[f]=1}await new Promise(ok=>setTimeout(ok,60));try{const w=Figur.fertig;if(w)await w}catch(e){}fig=Figur;figFehler=false})().catch(()=>{laedt=null;figFehler=true});return laedt}
// Übungen mit dem Männchen (bewegung.js) kommen ohne 3D aus, alle anderen zeigen weiter die 3D-Figur
const inDrei=()=>{const e=EX[cur()?.items[ei]?.ex];return ansicht&&e&&!BEW.da(e)};
function media(){const e=EX[cur()?.items[ei]?.ex],b=$('#media');if(!b||!e)return;fig?.stop();BEW.stop();BEW3.stop();
 sheet.querySelectorAll('.punkte button').forEach((x,k)=>x.setAttribute('aria-pressed',k===ansicht));b.className=inDrei()?'dreh':'';
 if(!ansicht){b.innerHTML=pic(e.n,'big');return}
 if(BEW.da(e)){b.innerHTML='<span class="hint">Mit dem Finger drehen</span>';
  // Drehbare Fassung, wenn es sie gibt und das Gerät 3D kann, sonst flach
  if(BEW3.da(e)&&BEW3.start(b,e,BEW.da(e).k,()=>$('.hint')?.remove(),BEW.da(e).zyk)){b.className='dreh';return}
  b.innerHTML='';BEW.start(b,e);return}
 if(!fig){b.innerHTML='<p class="soft">Die Figur lädt …</p>';holFigur().then(()=>{if(!ansicht||!sheet.open||!$('#media'))return;if(fig)media();else $('#media').innerHTML='<p class="soft" style="text-align:center">Die Figur ist noch nicht auf dem Gerät.<br>Öffne die App einmal mit Internet.</p>'});return}
 try{fig.lade(e.m,e.g,e);b.innerHTML='<span class="hint">Mit dem Finger drehen</span>';fig.start(b)}
 catch(x){b.innerHTML='<p class="soft">Die Figur lässt sich auf diesem Gerät nicht anzeigen.</p>'}}
// Vor dem Training gilt der Vorschlag vom letzten Mal, nach dem letzten Arbeitssatz der fürs nächste Mal
function ratText(p,i,w){if(!zettel&&!heutig(p))return'';const h=i.sets.filter(x=>x.k==='a'),fertig=h.length&&h.every(x=>x.reps),t=fertig?rat(zielwdh(i.ex),i):w?rat(zielwdh(i.ex),w):'';return t&&(fertig?'Nächstes Mal ':'Vorschlag für heute: ')+t}
/* Reps in Reserve: erscheint unter dem Satz, sobald Wiederholungen drinstehen */
let rirAuf=null;
// In früheren Trainings steht bei Sätzen ohne Angabe nur ein Knopf zum Nachtragen
const rirZeile=(s,n)=>!s.reps?'':s.rir==null&&rirAuf!==n&&!zettel&&!heutig(cur())?`<button class="rirfest" data-a="rirauf" data-v="${n}"><u style="margin-left:0">Reps in Reserve nachtragen</u></button>`:s.rir!=null&&rirAuf!==n?`<button class="rirfest" data-a="rirauf" data-v="${n}">Noch <b>${rirT(s.rir)}</b> sauber drin <u>Ändern</u></button>`:`<span>Reps in Reserve</span>${[0,1,2,3,4,5].map(k=>`<button data-a="rir" data-n="${n}" data-v="${k}" aria-pressed="${s.rir===k}" aria-label="${rirT(k)} Reps in Reserve">${rirT(k)}</button>`).join('')}`;
function vSets(){const p=cur(),i=p.items[ei],z=zielwdh(i.ex),w=last(i.ex,p.start),a=w?.sets.filter(x=>x.k==='a')||[],rt=ratText(p,i,w);
 $('#last').innerHTML=`${z?`Ziel ${esc(z)} Wiederholungen. `:''}${w?`Letztes Mal ${a.map(x=>esc(setTxt(x)).replace(/ /g,'&nbsp;')).join(', ')||'nur aufgewärmt'}.`:'Noch keine Werte.'}${rt?` <b style="color:var(--ok)">${rt}</b>`:''}`;
 $('#sets').innerHTML=i.sets.map((s,n)=>{const g=ghost(p,ei,n),no=i.sets.slice(0,n+1).filter(x=>x.k===s.k).length,nm=s.k==='w'?'Aufwärmsatz '+no:'Satz '+no;return`<div class="sw"><button class="del" data-a="delset" data-v="${n}" aria-label="${nm} löschen">Löschen</button><div class="fore set ${s.k}"><span>${s.k==='w'?'Warm':'Satz '+no}</span><label class="fld"><input id="kg${n}" data-n="${n}" data-f="kg" inputmode="decimal" autocomplete="off" aria-label="${nm}, Kilo" value="${de(s.kg,2)}" placeholder="${g?de(g.kg,2):''}"><span>kg</span></label><label class="fld"><input id="reps${n}" data-n="${n}" data-f="reps" inputmode="numeric" autocomplete="off" aria-label="${nm}, Wiederholungen" value="${de(s.reps)}" placeholder="${g?g.reps:''}"><span>Wdh.</span></label><button class="tick" data-a="done" data-v="${n}" aria-pressed="${s.done}" aria-label="${nm} fertig">${I('tick')}</button></div></div>${s.k==='a'?`<div class="rir" id="rir${n}">${rirZeile(s,n)}</div>`:''}`}).join('')+
 `<div class="duo zwei"><button class="wide" data-a="addset" data-v="w">${I('plus')}Aufwärmsatz</button><button class="wide" data-a="addset" data-v="a">${I('plus')}Arbeitssatz</button></div>`}
/* Übung wählen: beim Tauschen ist der Hauptmuskel schon als Filter gesetzt */
const liste=()=>planEdit!==null?S.plans[planEdit].items:cur().items;
function vPick(){const old=swapAt<0?null:liste()[swapAt].ex;show(old?old+' tauschen':'Übung hinzufügen',`<input class="inp" id="uq" type="search" placeholder="Unter ${KATALOG.length} Übungen suchen" aria-label="Übung suchen" autocomplete="off" value="${esc(q)}"><div class="row filt" role="group" aria-label="Muskel">${['',...Object.keys(MUSKEL)].map(k=>`<button class="chip" data-a="filt" data-v="${k}" aria-pressed="${filter===k}">${k?MUSKEL[k]:'Alle'}</button>`).join('')}</div><div class="list" id="ulist"></div>`);ulist();sheet.querySelector('.filt [aria-pressed=true]').scrollIntoView({inline:'center',block:'nearest'})}
function ulist(){const old=swapAt<0?null:liste()[swapAt].ex,eig=Object.keys(S.ex).filter(n=>!EX[n]&&n!==old&&n.toLowerCase().includes(q.trim().toLowerCase())).sort((a,b)=>a.localeCompare(b,'de')),o=EX[old],w=q.trim().toLowerCase(),l=KATALOG.filter(k=>k.n!==old&&w.split(/\s+/).every(x=>(k.n+' '+[...k.h,...k.s].map(m=>MUSKEL[m]).join(' ')).toLowerCase().includes(x)));
 const b=k=>`<button class="${filter&&k.h.includes(filter)?'passt':filter?'neben':''}" data-a="take" data-v="${esc(k.n)}">${klein(k)}<span>${esc(k.n)}<small>${mus(k)}</small></span></button>`,teil=(t,x)=>x.length?`<h2>${t}</h2>${x.map(b).join('')}`:'';
 // ähnlichste zuerst: gleiche Haupt- und Nebenmuskeln
 const nah=k=>o?k.h.filter(m=>o.h.includes(m)).length*3-k.h.filter(m=>!o.h.includes(m)).length*2+k.s.filter(m=>o.s.includes(m)).length:0;
 // und gemischt: erst je eine Übung pro Bewegungsart, dann die Varianten davon
 const bunt=x=>{if(!o)return x;const z={[o.m+o.g]:1};return x.map((k,i)=>{const s=k.m?k.m+k.g:'x'+k.b;z[s]??=0;return[z[s]++,i,k]}).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(e=>e[2])};
 $('#ulist').innerHTML=(filter?teil(`Trainiert vor allem ${MUSKEL[filter]}`,bunt(l.filter(k=>k.h.includes(filter)).sort((a,b)=>nah(b)-nah(a))))+teil(`${MUSKEL[filter]} arbeitet mit`,l.filter(k=>[...k.s,...k.l].includes(filter))):l.map(b).join(''))+(eig.length&&(w||!filter)?`<h2>Eigene Übungen</h2>${eig.map(n=>`<button data-a="take" data-v="${esc(n)}"><span class="pic" style="display:grid;place-items:center">${I('train')}</span><span>${esc(n)}</span></button>`).join('')}`:'')||'<p class="soft" style="padding:18px 4px">Nichts gefunden.</p>';
 if(w&&!EX[q.trim()]&&!eig.includes(q.trim()))$('#ulist').insertAdjacentHTML('beforeend',`<button class="wide" style="justify-content:center;border:0" data-a="take" data-v="${esc(q.trim())}">„${esc(q.trim())}“ als eigene Übung nehmen</button>`)}

/* Tagesleiste: 12 Wochen zurück, eine voraus, wochenweise wischen */
const montag=k=>shift(k,-((new Date(k+'T12:00').getDay()+6)%7));
const WOCHEN=[...Array(14)].map((_,i)=>shift(montag(heute()),(i-12)*7));
$('#weeks').innerHTML=WOCHEN.map(m=>`<div class="week">${['Mo','Di','Mi','Do','Fr','Sa','So'].map((w,i)=>{const k=shift(m,i);return`<button class="day" data-a="day" data-v="${k}" aria-label="${new Date(k+'T12:00').toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'})}">${w}<b>${+k.slice(8)}</b></button>`}).join('')}</div>`).join('');
const weeks=$('#weeks'),zeig=k=>{const i=WOCHEN.indexOf(montag(k));if(i>=0)weeks.scrollLeft=i*weeks.clientWidth};
const titel=()=>{const i=Math.round(weeks.scrollLeft/(weeks.clientWidth||1)),w=WOCHEN[i],k=w===montag(tag)?tag:w;$('#month').textContent=k===tag?new Date(k+'T12:00').toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'}):'Woche ab '+new Date(k+'T12:00').toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'});$('#toToday').style.visibility=tag===heute()&&w===montag(heute())?'hidden':'visible'};
weeks.addEventListener('scroll',titel,{passive:true});
function bogen(r){const a=2/3*100,l=Math.min(1,Math.max(0,r))*a;return`<svg viewBox="0 0 160 160" aria-hidden="true"><g fill="none" stroke-width="13" stroke-linecap="round" transform="rotate(150 80 80)"><circle cx="80" cy="80" r="70" pathLength="100" stroke="#4d4d4d" stroke-dasharray="${a} 100"/>${l>0?`<circle cx="80" cy="80" r="70" pathLength="100" stroke="var(--p)" stroke-dasharray="${l} 100"/>`:''}</g></svg>`}
function ring(l,k){const t=total(l),e=[0,t[1]*4,t[2]*4,t[3]*9],s=e[1]+e[2]+e[3];let o=0;return`<span class="ring"><svg viewBox="0 0 54 54" aria-hidden="true"><g fill="none" stroke-width="5" transform="rotate(-90 27 27)"><circle cx="27" cy="27" r="24" stroke="#4d4d4d"/>${s?[1,2,3].map(j=>{const f=e[j]/s*100,c=`<circle cx="27" cy="27" r="24" pathLength="100" stroke="${COL[j]}" stroke-dasharray="${Math.max(0,f-2)} 100" stroke-dashoffset="${-o}"/>`;o+=f;return c}).join(''):''}</g></svg>${I('m'+k)}</span>`}
const menge=i=>i.u==='g'?`${de(i.m)} g`:`${de(i.m)} ${i.m===1?'Portion':'Portionen'}`;
function vFood(){const T=tageVon(tag),t=total(T.flat()),Z=J.ziel,r=Z?Z.v[0]-Math.round(t[0]):0;
 document.querySelectorAll('.day').forEach(b=>{const k=b.dataset.v;b.classList.toggle('now',k===heute());b.classList.toggle('has',tageVon(k).some(m=>m.length));k===tag?b.setAttribute('aria-current','date'):b.removeAttribute('aria-current')});titel();
 $('#foodBody').innerHTML=`<div class="sub"><h2>Übersicht</h2>${phase(Z)?`<span class="badge ziel">${esc(phase(Z))}</span>`:''}</div><div class="card sum"><button class="mehr" data-a="ziele" aria-label="Deine Ziele ansehen oder ändern">${I('dots')}</button><div><b>${de(t[0],0)}</b><span class="soft small">Gegessen</span></div><div class="gauge">${bogen(Z?t[0]/Z.v[0]:0)}<div><b>${Z?de(Math.abs(r),0):'–'}</b><span class="small${r<0?' viel':''}">${r<0?'Zu viel':'Übrig'}</span></div></div><div><b>${Z?de(Z.v[0],0):'–'}</b><span class="soft small">Ziel</span></div>
 <div class="bars">${[1,2,3].map(k=>`<div>${de(t[k],0)}${Z?' / '+de(Z.v[k],0):''} g<div class="bar"><i style="width:${Z?Math.min(100,t[k]/(Z.v[k]||1)*100):0}%;background:${COL[k]}"></i></div><span class="soft" style="font-size:13px">${MAC[k]}</span></div>`).join('')}</div>${Z?'':'<button class="wide lead" data-a="ziele">Ziele aus dem Chat einfügen</button>'}</div>
 <div class="zweier"><div><h2>Mahlzeiten</h2>${luecken().length?`<button class="wide" data-a="copyall" style="margin:0 0 12px">${I('again')}${T.some(m=>m.length)?'Leere Mahlzeiten vom Vortag füllen':'Alles vom Vortag übernehmen'}</button>`:''}<div class="card">${MEALS.map((n,k)=>{const l=T[k],kc=total(l)[0];return`<div class="meal"><div class="line">${ring(l,k)}${l.length?`<button class="auf" data-a="klapp" data-v="${k}" aria-expanded="${offen===k}"><span><h3>${n}</h3><span class="soft small">${de(kc,0)} kcal, ${l.length} ${l.length===1?'Eintrag':'Einträge'}</span></span>${I('down')}</button>`:`<span><h3>${n}</h3></span>`}${l.length?'':`<button class="round" data-a="copy" data-v="${k}" aria-label="${n} vom Vortag übernehmen">${I('again')}</button>`}<button class="round" data-a="add" data-v="${k}" aria-label="Zu ${n} hinzufügen">${I('plus')}</button></div>
 ${offen===k&&l.length?`${l.map((i,j)=>`<div class="sw"><button class="del" data-a="delitem" data-m="${k}" data-v="${j}" aria-label="${esc(i.n)} löschen">Löschen</button><button class="item fore" data-a="edit" data-m="${k}" data-v="${j}"><span>${esc(i.n)}<br><span class="soft small">${menge(i)}</span></span><b>${de(i.v[0]*i.m,0)} kcal</b></button></div>`).join('')}${l.length>1?`<button class="link" data-a="recipe" data-v="${k}">Als Rezept speichern</button>`:''}`:''}</div>`}).join('')}</div></div>
 <div><h2>Rezepte</h2><div class="duo"><button class="card tile" data-a="rezepte">${I('book')}<b>Alle Rezepte</b></button><button class="card tile" data-a="rneu">${I('plus')}<b>Neues Rezept</b></button></div></div></div>`}
const luecken=()=>[0,1,2,3].filter(k=>!tageVon(tag)[k].length&&tageVon(shift(tag,-1))[k].length);
function vAdd(){show(inRezept?'Zutat hinzufügen':MEALS[meal],`${inRezept?'<button class="link" style="margin:0" data-a="rzurueck">Zurück zum Rezept</button>':`<div class="seg">${['Lebensmittel','Rezepte'].map((n,i)=>`<button data-a="art" data-v="${i}" aria-pressed="${art===i}">${n}</button>`).join('')}</div>`}<input class="inp" id="q" type="search" placeholder="Suchen" aria-label="Suchen" autocomplete="off" value="${esc(q)}">${inRezept?'':`<button class="wide" data-a="schnell">${I('plus')}Schnelles Gericht, nur Nährwerte</button>`}<div class="list" id="hits"></div>`);hits()}
/* ---------- Rezepte ---------- */
const KAT=['Frühstück','Mittagessen','Hauptgericht','Beilage','Salat und Salatdressing','Suppe','Vorspeise','Brot und Backwaren','Soße und Gewürz','Dessert','Snack','Getränk','Sonstiges'];
const leer=(o={})=>({n:'',port:1,g:null,w:[null,null,null,null],zut:[],tx:'',kat:'',bild:'',art:0,idx:null,meal:null,...o});
// Nährwerte je Portion: von Hand eingetragen oder aus den Zutaten; fehlt kcal, rechnen wir mit 4/4/9
const rwerte=()=>{if(rz.art){const[k,p,c,f]=rz.w;return[k??(p||0)*4+(c||0)*4+(f||0)*9,p||0,c||0,f||0]}return total(rz.zut).map(x=>x/rz.port)};
function kranzbild(v){const e=[0,v[1]*4,v[2]*4,v[3]*9],s=e[1]+e[2]+e[3];let o=1;return`<div class="nw"><svg viewBox="0 0 160 160" aria-hidden="true"><g fill="none" stroke-width="15" transform="rotate(-90 80 80)">${s?[2,3,1].map(j=>{const l=e[j]/s*100,c=`<circle cx="80" cy="80" r="68" pathLength="100" stroke="${COL[j]}" stroke-dasharray="${Math.max(0,l-2)} 100" stroke-dashoffset="${-o}"/>`;o+=l;return c}).join(''):'<circle cx="80" cy="80" r="68" stroke="#4d4d4d"/>'}</g></svg><p><b>${de(v[0],0)}</b>kcal</p>${[1,2,3].map(k=>`<span class="n${k}"><b>${de(v[k],0)} g</b><i style="background:${COL[k]}"></i>${MAC[k]}</span>`).join('')}</div>`}
function vRez(){const d=rz.art,fe=(id,n,v,u,ph='')=>`<label class="l">${n}<span class="fld"><input id="${id}" inputmode="decimal" autocomplete="off" value="${de(v)}" placeholder="${ph}"><span>${u}</span></span></label>`,st=(k,n,v)=>`<div class="stepper"><button class="round" data-a="rstep" data-k="${k}" data-v="-1" aria-label="${n} weniger">${I('minus')}</button><b>${v}</b><button class="round" data-a="rstep" data-k="${k}" data-v="1" aria-label="${n} mehr">${I('plus')}</button><span>${n}</span></div>`;
 show(rz.idx==null?'Neues Rezept':'Rezept bearbeiten',`<div class="seg">${['Mit Zutaten','Nur Nährwerte'].map((n,i)=>`<button data-a="rart" data-v="${i}" aria-pressed="${d===i}">${n}</button>`).join('')}</div>
 <label class="foto">${rz.bild?`<img src="${rz.bild}" alt="Foto vom Gericht">`:`${I('camera')}<span>Tippe, um ein Foto hinzuzufügen</span>`}<input id="rfoto" type="file" accept="image/*"></label>
 ${d?`<label class="l">Zeile aus dem Chat, füllt alles aus<input class="inp" id="rzeile" autocomplete="off" placeholder="Gericht: Chili, 650 kcal, 48 g Protein …"></label>`:''}
 <label class="l">Name<input class="inp" id="rn" maxlength="60" autocomplete="off" placeholder="Zum Beispiel Mamas Spaghetti" value="${esc(rz.n)}"></label>
 ${d?`<div class="duo eng">${fe('rw0','Kalorien je Portion',rz.w[0],'kcal')}${fe('rw1','Protein',rz.w[1],'g')}${fe('rw2','Kohlenhydrate',rz.w[2],'g')}${fe('rw3','Fett',rz.w[3],'g')}</div><p class="soft small" style="margin-top:8px">Kalorien reichen. Lässt du sie leer, rechne ich sie aus den drei anderen Werten aus.</p>`:
 `<div class="duo" style="margin-top:14px">${st('port','Portionen',rz.port)}${st('g','Gewicht gesamt',rz.g==null?'–':de(rz.g,0)+' g')}</div>`}
 <h2>Nährwerte je Portion</h2><div id="rnw">${kranzbild(rwerte())}</div>
 ${d?'':`<h2>Zutaten</h2><div class="list">${rz.zut.map((i,k)=>`<div class="sw"><button class="del" data-a="rzutweg" data-v="${k}" aria-label="${esc(i.n)} löschen">Löschen</button><button class="fore" data-a="rzut" data-v="${k}"><span>${esc(i.n)}<small>${menge(i)}</small></span>${de(i.v[0]*i.m,0)} kcal</button></div>`).join('')}</div><button class="wide" data-a="rzutneu">${I('plus')}Zutat hinzufügen</button>
 <label class="l">Zubereitung<textarea class="inp" id="rtx" rows="3" placeholder="Wenn du magst">${esc(rz.tx)}</textarea></label>`}
 <h2>Kategorie</h2><div class="kat">${KAT.map(k=>`<button class="chip" data-a="rkat" data-v="${k}" aria-pressed="${rz.kat===k}">${k}</button>`).join('')}</div>
 <div class="fuss"><button class="wide" data-a="close">Verwerfen</button><button class="wide lead" data-a="rsave">${rz.idx!=null?'Speichern':rz.meal!=null?'Speichern und eintragen':'Erstellen'}</button></div>`)}
const neuRez=()=>{const y=sheet.scrollTop;vRez();sheet.scrollTop=y};
function vRezepte(){show('Alle Rezepte',J.rez.length?`<div class="list">${J.rez.map((f,i)=>`<button data-a="rzeig" data-v="${i}">${f.bild?`<img class="pic foto2" src="${f.bild}" alt="">`:`<span class="pic" style="display:grid;place-items:center;flex:none">${I('book')}</span>`}<span>${esc(f.n)}<small>${de(f.v[0],0)} kcal, ${de(f.v[1],0)} g Protein${f.kat?`, ${esc(f.kat)}`:''}</small></span>${I('next')}</button>`).join('')}</div><button class="wide" data-a="rneu">${I('plus')}Neues Rezept</button>`:`<p class="soft">Noch keine Rezepte.</p><button class="wide" data-a="rneu">${I('plus')}Neues Rezept</button>`)}
function vRezept(i){const f=J.rez[i];show(f.n,`${f.bild?`<img class="gross" src="${f.bild}" alt="Foto vom Gericht">`:''}${kranzbild(f.v)}${f.z?`<h2>Zutaten${f.port>1?` für ${f.port} Portionen`:''}</h2><p>${esc(f.z)}</p>`:''}${f.tx?`<h2>Zubereitung</h2><p style="white-space:pre-line">${esc(f.tx)}</p>`:''}
 <h2>Eine Portion eintragen bei</h2><div class="duo eng">${MEALS.map((n,k)=>`<button class="wide" data-a="reintr" data-v="${i}" data-m="${k}">${n}</button>`).join('')}</div><div class="fuss"><button class="wide" data-a="rweg" data-v="${i}">Löschen</button><button class="wide" data-a="redit" data-v="${i}">Bearbeiten</button></div>`)}
const zahlen=t=>{const z=w=>{const m=t.match(new RegExp('(\\d+(?:[.,]\\d+)*)\\s*(?:g\\s*)?'+w,'i'));return m?+m[1].replace(/\.(?=\d{3})/g,'').replace(',','.'):null};return[z('kcal'),z('(?:Protein|Eiweiß)'),z('(?:Kohlenhydrate|Carbs|KH)'),z('Fett')]};
const quelle=()=>art&&!inRezept?J.rez:[...J.eigen,...FOOD];
function hits(){const l=quelle().map((f,i)=>[f,i]).filter(([f])=>f.n.toLowerCase().includes(q.trim().toLowerCase()));
 $('#hits').innerHTML=l.map(([f,i])=>`<button data-a="food" data-v="${i}"><span>${esc(f.n)}<small>${f.u==='g'?`${de(f.v[0]*100,0)} kcal, ${de(f.v[1]*100)} g Protein je 100 g`:`${de(f.v[0],0)} kcal, ${de(f.v[1],0)} g Protein je Portion`}</small></span>${I('plus')}</button>`).join('')+(l.length?'':`<p class="soft" style="padding:18px 4px">Nichts gefunden.${art?' Rezepte legst du an, indem du eine Mahlzeit als Rezept speicherst.':''}</p>`)+(art?'':`<button class="wide" style="justify-content:center;border:0" data-a="own">Eigenes Lebensmittel anlegen</button>`)}
function vMenge(){const f=pick.f;show(f.n,`${f.z?`<p class="soft">${esc(f.z)}</p>`:''}<label class="l">Menge<span class="fld"><input id="menge" inputmode="decimal" autocomplete="off" value="${de(pick.m)}"><span>${f.u==='g'?'g':'Port.'}</span></span></label><div class="four" id="four"></div><button class="wide lead" data-a="put">${pick.j==null?'Hinzufügen':'Speichern'}</button>${pick.j==null||inRezept?'':'<button class="wide" data-a="rm">Entfernen</button>'}`);vier()}
function vier(){const m=pick.m||0;$('#four').innerHTML=['kcal','Protein','Kohlenh.','Fett'].map((n,k)=>`<span><b>${de(pick.f.v[k]*m,0)}${k?' g':''}</b>${n}</span>`).join('')}
const kurz=k=>new Date(k+'T12:00').toLocaleDateString('de-DE',{day:'numeric',month:'short'});
const reihe=o=>{const ab=shift(heute(),1-tage);return Object.keys(o).filter(k=>k>=ab&&k<=heute()).sort().map(k=>({k,y:o[k]}))};
/* Schwerster Arbeitssatz je Trainingstag, ohne Gewicht die meisten Wiederholungen */
function uReihe(ex){const r=done().reverse().map(s=>({k:iso(s.start),a:s.items.filter(i=>i.ex===ex).flatMap(i=>i.sets).filter(x=>x.k==='a'&&x.reps)})).filter(x=>x.a.length),kg=r.some(x=>x.a.some(y=>y.kg)),m={};
 for(const x of r){const y=Math.max(...x.a.map(z=>kg?z.kg||0:z.reps)),t=x.a.map(setTxt).join(', '),o=m[x.k];m[x.k]=o?{k:x.k,y:Math.max(o.y,y),l:o.l+', '+t}:{k:x.k,y,l:t}}
 return{u:kg?'kg':'Wdh.',p:Object.values(m)}}
function verlauf(id,name,p,u,o={}){const z=p.at(-1),df=p.length>1?Math.round((z.y-p[0].y)*100)/100:null;
 return`<div class="card kurve"><div class="line"><h3>${esc(name)}</h3>${z?`<b>${de(z.y,2)} ${u}</b>`:''}</div>${o.zu||''}<p class="soft small" id="${id}T">${df==null?'Ab zwei Einträgen siehst du hier eine Kurve.':`${df>0?'+':df<0?'−':'±'}${de(Math.abs(df),2)} ${u} seit ${kurz(p[0].k)}`}</p>${p.length>1?`<svg id="${id}" tabindex="0" role="img" aria-label="Verlauf ${esc(name)}, alle Werte stehen in der Liste darunter"></svg>`:''}
 ${p.length?`<details><summary>Alle Werte</summary><table>${[...p].reverse().map(q=>`<tr><td>${kurz(q.k)}</td><td>${q.l?esc(q.l):`${de(q.y)} ${u}`}</td></tr>`).join('')}</table></details>`:''}</div>`}
function male(id,p,u){const s=$('#'+id);if(!s)return;const W=s.clientWidth,H=170,L=38,R=12,T=12,B=26;if(!W)return;s.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const ys=p.map(q=>q.y),span=Math.max(...ys)-Math.min(...ys),st=[1,2,5,10,20,50].find(x=>span/x<=3)||100,lo=Math.floor(Math.min(...ys)/st)*st,hi=Math.max(lo+st,Math.ceil(Math.max(...ys)/st)*st);
 const t=k=>+new Date(k+'T12:00'),t0=t(p[0].k),t1=t(p.at(-1).k),X=q=>L+(t(q.k)-t0)/(t1-t0)*(W-L-R),Y=v=>T+(hi-v)/(hi-lo)*(H-T-B),e=p.at(-1);let g='';
 for(let v=lo;v<=hi;v+=st)g+=`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#383838"/><text x="${L-8}" y="${Y(v)+4}" text-anchor="end">${v}</text>`;
 s.innerHTML=`${g}<polyline fill="none" stroke="var(--p)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="${p.map(q=>X(q)+','+Y(q.y)).join(' ')}"/><line class="x" y1="${T}" y2="${H-B}" stroke="#8a8a8a" visibility="hidden"/><circle class="pt" cx="${X(e)}" cy="${Y(e.y)}" r="5" fill="var(--p)" stroke="#1f1f1f" stroke-width="2"/><text x="${L}" y="${H-6}">${kurz(p[0].k)}</text><text x="${W-R}" y="${H-6}" text-anchor="end">${kurz(e.k)}</text>`;
 const info=$('#'+id+'T'),alt=info.textContent;let n=p.length-1;
 const zeige=i=>{n=i;const q=p[i],l=s.querySelector('.x'),c=s.querySelector('.pt');l.setAttribute('x1',X(q));l.setAttribute('x2',X(q));l.setAttribute('visibility','visible');c.setAttribute('cx',X(q));c.setAttribute('cy',Y(q.y));info.textContent=`${kurz(q.k)}: ${q.l||de(q.y)+' '+u}`},weg=()=>{n=p.length-1;s.querySelector('.x').setAttribute('visibility','hidden');const c=s.querySelector('.pt');c.setAttribute('cx',X(e));c.setAttribute('cy',Y(e.y));info.textContent=alt};
 s.onpointermove=s.onpointerdown=ev=>{const x=ev.clientX-s.getBoundingClientRect().left;zeige(p.reduce((b,q,i)=>Math.abs(X(q)-x)<Math.abs(X(p[b])-x)?i:b,0))};s.onpointerleave=ev=>{if(ev.pointerType==='mouse')weg()};s.onblur=weg;
 s.onkeydown=ev=>{const d={ArrowLeft:-1,ArrowRight:1}[ev.key];if(d){ev.preventDefault();zeige(Math.min(p.length-1,Math.max(0,n+d)))}}}
const kurven=()=>{male('kGew',reihe(J.gew),'kg');male('kBauch',reihe(J.bauch),'cm');male('kSchritt',reihe(J.schritte),'Schritte');if(uebung){const r=uReihe(uebung);male('kUeb',r.p,r.u)}};
// Das besprochene Ziel einheitlich benennen, auch wenn im Chat oder in älteren Daten ein anderes Wort steht
const ART=[['Rekomposition',/\brekomp/i],['Abnehmen',/\b(abnehm|defizit|diät|cut)/i],['Zunehmen',/\b(zunehm|aufbau|muskelaufbau|überschuss|bulk)/i]];
const art3=t=>ART.find(a=>a[1].test(t||''))?.[0],phase=z=>z?art3(z.phase)||z.phase||'':'';
const zielText=z=>`<div class="four">${['kcal','Protein','Kohlenh.','Fett'].map((n,k)=>`<span><b>${de(z.v[k],0)}${k?' g':''}</b>${n}</span>`).join('')}</div>`;
let bereit='';
function vData(){const Z=J.ziel,n=offenZahl(),namen=[...new Set(done().flatMap(s=>s.items.filter(i=>i.sets.some(x=>x.k==='a'&&x.reps)).map(i=>i.ex)))].sort((a,b)=>a.localeCompare(b,'de'));if(!namen.includes(uebung))uebung=namen[0]||null;
 const R=uebung&&uReihe(uebung);
 $('#data').innerHTML=`<div class="head"><h1>Daten</h1>${syncKnopf()}</div>
 <h2>Fortschritt</h2>${uebung?`<div class="zweier"><div>${verlauf('kUeb',uebung,R.p,R.u,{zu:`<select class="inp" id="usel" aria-label="Übung">${namen.map(x=>`<option ${x===uebung?'selected':''}>${esc(x)}</option>`).join('')}</select>`})}</div>
 <div class="card nurbreit" style="padding:8px 18px"><table class="tab4"><thead><tr><th>Übung</th><th>Zuletzt</th><th>Bestes</th><th>Seit Start</th><th>Mal</th></tr></thead><tbody>${namen.map(x=>{const{u,p}=uReihe(x),z=p.at(-1).y,df=Math.round((z-p[0].y)*100)/100;return`<tr class="${x===uebung?'sel':''}"><td><button data-a="ueb" data-v="${esc(x)}">${esc(x)}</button></td><td>${de(z,2)} ${u}</td><td>${de(Math.max(...p.map(q=>q.y)),2)} ${u}</td><td>${p.length<2?'':(df>0?'+':df<0?'−':'')+de(Math.abs(df),2)+' '+u}</td><td>${p.length}</td></tr>`}).join('')}</tbody></table></div></div>`:'<p class="soft" style="margin-left:16px">Nach deinem ersten Training siehst du hier für jede Übung eine Kurve.</p>'}
 <div class="sub"><h2>Körper</h2><div class="seg klein">${[30,90].map(n=>`<button data-a="span" data-v="${n}" aria-pressed="${tage===n}">${n} Tage</button>`).join('')}</div></div>
 <div class="zweier">${verlauf('kGew','Gewicht',reihe(J.gew),'kg')}${verlauf('kBauch','Bauchumfang',reihe(J.bauch),'cm')}${Object.keys(J.schritte).length?verlauf('kSchritt','Schritte',reihe(J.schritte),''):''}</div>
 <button class="wide" data-a="weigh">${I('plus')}Messwerte eintragen</button>
 <div class="zweier"><div><h2>Update mit Claude</h2><div class="card kurve"><div class="line"><h3>Deine Ziele</h3>${phase(Z)?`<span class="badge">${esc(phase(Z))}</span>`:''}</div>${Z?zielText(Z):'<p class="soft small" style="margin:8px 0">Noch keine Ziele eingetragen.</p>'}<p class="soft small">${Z?.seit?`Ziele vom ${kurz(Z.seit).replace(/\.$/,'')}. `:''}Daten kopieren, im Chat besprechen, neue Ziele hier einfügen. Nächstes Update: ${kurz(shift(J.update.am,J.update.tage))}</p>
 <button class="wide" data-a="kopie">Daten für Claude kopieren</button><button class="wide lead" data-a="ziele">Neue Ziele einfügen</button></div></div>
 <div><h2>Abgleich und Sicherung</h2><div class="card kurve"><h3>iPhone und Mac</h3><p class="soft small" style="margin-top:6px">${S.sync?`Verbunden mit ${esc(S.sync.owner)}/${esc(S.sync.repo)}. ${S.lastSync?'Zuletzt abgeglichen: '+new Date(S.lastSync).toLocaleString('de-DE',{dateStyle:'medium',timeStyle:'short'})+'.':'Noch nie abgeglichen.'}`:'Einmal einrichten, danach reicht der runde Knopf oben rechts.'} ${n?`${n} ${n===1?'Änderung ist':'Änderungen sind'} noch nicht gesichert.`:'Alles ist gesichert.'}</p>
 ${S.sync?'<button class="wide lead" data-a="sync">Abgleichen</button><button class="wide" data-a="setup">Verbindung ändern</button>':'<button class="wide lead" data-a="setup">Abgleich einrichten</button>'}
 <div class="duo eng"><button class="wide" data-a="export">Als Datei sichern</button><button class="wide" data-a="import">Datei öffnen</button></div><p class="soft small" style="margin-top:12px" id="bereit">${bereit}</p></div></div></div>
 <p class="soft small" style="margin:18px 4px">Version ${VERSION}. Übungszeichnungen: <a href="https://github.com/AlexMollard/Open-Exercise-Art" target="_blank" rel="noopener">Open Exercise Art</a> von Alex Mollard, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>, Farbe geändert, bei 15 Zeichnungen Geräte ergänzt. Bewegte Figur: Körpermodell von <a href="http://www.makehumancommunity.org" target="_blank" rel="noopener">MakeHuman</a> (CC0), Muskeln und Geräte selbst ergänzt. 3D-Technik: three.js (MIT). Schrift: Montserrat (OFL).</p>`;kurven()}
function setup(){const y=S.sync||{};show('Abgleich einrichten',`<p class="soft small">Trag auf iPhone und Mac dasselbe ein. Der Schlüssel bleibt auf diesem Gerät und steht in keiner Sicherung.</p><label class="l">Name des Speichers<input class="inp" id="yr" autocomplete="off" autocapitalize="off" autocorrect="off" value="${esc(y.repo||'training-daten')}"></label><label class="l">GitHub-Name<input class="inp" id="yo" autocomplete="off" autocapitalize="off" autocorrect="off" value="${esc(y.owner)}"></label><label class="l">Schlüssel<input class="inp" id="yk" type="password" autocomplete="off" value="${esc(y.key)}"></label><button class="wide lead" data-a="ysave">Speichern und abgleichen</button>${S.sync?'<button class="wide rot" data-a="yoff">Verbindung trennen</button>':''}`)}
async function doExport(){const name='training-'+heute(),fertigE=()=>{S.lastExport=Date.now();save();render();toast('Daten gesichert')};
 if(phone&&navigator.canShare)for(const[t,e]of[['application/json','.json'],['text/plain','.txt']]){const f=new File([exportText()],name+e,{type:t});if(!navigator.canShare({files:[f]}))continue;
  try{await navigator.share({files:[f]});fertigE();return}catch(err){if(err.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([exportText()],{type:'application/json'}));a.download=name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);fertigE()}
$('#file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 try{const c=importText(await f.text());undoTo=null;render();toast(c?'Daten übernommen':'Nichts Neues in der Datei')}catch(err){toast('Das ist keine Sicherung aus dieser App. Wähle die Datei „training-…“.')}};
/* Ziele als lesbare Zeile, z. B. "Ziele: 2100 kcal, 180 g Protein, 220 g Kohlenhydrate, 55 g Fett, Phase Abnehmen" */
function lies(t){const v=zahlen(t),ph=t.match(/Phase:?\s*([\p{L} -]{2,24})/u);
 const tg=t.match(/in (\d{1,2}) Tagen/);
 return v.some(x=>x==null)||v[0]<1000||v[0]>6000||v.slice(1).some(x=>x>900)?null:{v,phase:art3(ph?.[1])||ph?.[1].trim()||art3(t)||phase(J.ziel),tage:tg?Math.min(30,Math.max(3,+tg[1])):J.update.tage}}
function pruef(){const t=$('#ztext').value,o=$('#zneu');neu=lies(t);o.innerHTML=neu?`<p style="margin-top:14px">Erkannt${neu.phase?`: <b>${esc(neu.phase)}</b>`:''}, nächstes Update in ${neu.tage} Tagen</p>${zielText(neu)}<button class="wide lead" data-a="zielok">Übernehmen</button>`:t.trim()?'<p class="soft" style="margin-top:14px">Darin finde ich keine vollständigen Ziele. Kopier die ganze Zeile aus dem Chat.</p>':''}
function show(t,h){const neu=!sheet.open;$('#app').append(tEl);fig?.stop();BEW3.stop();sheet.innerHTML=`<div class="head"><h3>${esc(t)}</h3><button class="round" data-a="close" aria-label="Schließen">${I('x')}</button></div>${h}`;if(neu)sheet.showModal();sheet.scrollTop=0}

/* ---------- Aktionen ---------- */
const male2=()=>{if(cur()===undefined&&sid)sid=null;if(!sheet.open&&!/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName))render()};
const A={
 tab(v){tab=v;if(v==='train'){zettel=null;sid=null;planEdit=null}if(v==='food')tag=heute();render();$('#'+v).scrollTop=0;if(v==='food'){zeig(tag);titel()}orbLauf()},
 plan(v){const h=heuteVon(v);planEdit=null;if(h){sid=h.id;zettel=null}else{sid=null;zettel=ausPlan(S.plans.find(p=>p.id===v))}tab='train';render();$('#train').scrollTop=0;orbLauf()},
 open(v){sid=v;zettel=null;render();$('#train').scrollTop=0},alleT(){alleT=!alleT;render()},
 plans(){zettel=null;sid=null;planEdit=null;render();$('#train').scrollTop=0},
 ex(v){rirAuf=null;ei=+v;vEx()},goex(v){rirAuf=null;ei+=+v;vEx()},
 exup(){A.exmove(-1)},exdown(){A.exmove(1)},exmove(d){const l=cur().items;[l[ei],l[ei+d]]=[l[ei+d],l[ei]];ei+=d;if(!zettel)touch();vEx();toast(`Jetzt an Stelle ${ei+1}`)},
 exweg(){merk();cur().items.splice(ei,1);if(!zettel)touch();sheet.close();render();toast('Übung entfernt',1)},
 exdel(v){merk();cur().items.splice(v,1);if(!zettel)touch();render();toast('Übung gelöscht',1)},
 tdel(){merk();S.deleted[sid]=Date.now();S.sessions=S.sessions.filter(s=>s.id!==sid);sid=null;save();render();toast('Training gelöscht',1)},
 merkplan(){merk();const s=cur(),p=S.plans.find(p=>p.id===s.plan);p.items=asPlan(s);planTouch();render();toast('Plan geändert',1)},
 pedit(v){planEdit=+v;render();$('#train').scrollTop=0},
 pnew(){S.plans.push({id:uid(),name:'Neuer Plan',items:[]});planTouch();planEdit=S.plans.length-1;render();$('#pname').select()},
 pdel(){merk();S.plans.splice(planEdit,1);planEdit=0;planTouch();render();toast('Plan gelöscht, deine Trainings bleiben',1)},
 pstep(v,d){const it=S.plans[planEdit].items[d.i];it[d.f]=Math.max(0,Math.min(10,it[d.f]+ +v));planTouch();render();$(`#train [data-a=pstep][data-i="${d.i}"][data-f="${d.f}"][data-v="${v}"]`).focus({preventScroll:true})},
 pmove(v,d){const l=S.plans[planEdit].items,i=+d.i,k=i+ +v;[l[i],l[k]]=[l[k],l[i]];planTouch();render()},
 prm(v){merk();S.plans[planEdit].items.splice(v,1);planTouch();render();toast('Übung entfernt',1)},
 pswap(v){A.swap(v)},
 blick(v){ansicht=+v;media()},
 done(v){const c=cur(),s=c.items[ei].sets[v];if(s.done)s.done=false;else{const g=ghost(c,ei,+v);s.kg??=g?.kg??null;s.reps||=g?.reps??null;if(!s.reps){toast('Trag erst die Wiederholungen ein.');$('#reps'+v).focus();return}s.done=true}touch();vSets()},
 rir(v,d){const s=cur().items[ei].sets[d.n];rirAuf=null;if(s.rir===+v)delete s.rir;else s.rir=+v;touch();vSets()},rirauf(v){rirAuf=+v;vSets()},
 addset(v){const l=cur().items[ei].sets,s=blank(v);if(v==='w'){const n=l.findIndex(x=>x.k==='a');l.splice(n<0?l.length:n,0,s)}else l.push(s);if(!zettel)touch();vSets()},
 delset(v){rirAuf=null;merk();cur().items[ei].sets.splice(v,1);if(!zettel)touch();vSets();toast('Satz gelöscht',1)},
 delitem(v,d){merk();schreib()[d.m].splice(v,1);saveJ();vFood();toast('Entfernt',1)},
 klapp(v){offen=offen===+v?null:+v;vFood()},
 swap(v){swapAt=+v;q='';const k=swapAt<0?null:EX[liste()[swapAt].ex];filter=k?.h[0]||k?.l[0]||'';vPick()},
 filt(v){filter=v;sheet.querySelectorAll('.filt button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));ulist()},
 take(v){merk();const l=liste();if(!EX[v]&&!Object.hasOwn(S.ex,v))S.ex[v]='';
  if(planEdit!==null){if(swapAt<0)l.push({ex:v,w:1,a:2});else l[swapAt].ex=v;planTouch()}
  else{const o=l[swapAt];if(swapAt<0)l.push(mk(v));else if(o.sets.some(x=>x.reps)){o.sets=o.sets.filter(x=>x.reps);l.splice(swapAt+1,0,mk(v))}else l[swapAt]=mk(v,o.sets.filter(s=>s.k==='w').length,o.sets.filter(s=>s.k==='a').length);if(zettel)save();else touch()}
  sheet.close();render();toast(swapAt<0?'Übung hinzugefügt':'Übung getauscht',1)},
 async sync(){if(syncing)return;if(!S.sync){setup();return}undoTo=null;const p=sync();male2();const m=await p;undoTo=null;male2();toast(m)},
 setup,ysave(){const v=i=>$(i).value.trim(),y={owner:v('#yo'),repo:v('#yr'),key:v('#yk')};if(!y.owner||!y.repo||!y.key){toast('Füll alle drei Felder aus.');return}S.sync=y;save();sheet.close();A.sync()},
 yoff(){S.sync=null;save();sheet.close();render()},export:doExport,import(){$('#file').click()},
 ueb(v){uebung=v;const y=$('#data').scrollTop;vData();$('#data').scrollTop=y},
 day(v){tag=v;offen=null;vFood()},today(){tag=heute();zeig(tag);vFood()},
 copy(v){const g=tageVon(shift(tag,-1))[v];if(!g.length){toast('Am Vortag steht hier nichts.');return}merk();schreib()[v]=g.map(i=>({...i}));saveJ();vFood();toast('Vom Vortag übernommen',1)},
 copyall(){const l=luecken(),g=tageVon(shift(tag,-1));merk();const d=schreib();l.forEach(k=>d[k]=g[k].map(i=>({...i})));saveJ();vFood();toast('Vom Vortag übernommen',1)},
 add(v){inRezept=false;meal=+v;q='';art=0;vAdd()},art(v){art=+v;q='';vAdd()},
 food(v){const f=quelle()[v];pick={f,m:f.d,j:null};vMenge()},
 edit(v,d){inRezept=false;meal=+d.m;const i=tageVon(tag)[meal][v];pick={f:i,m:i.m,j:+v};vMenge()},
 put(){if(!pick.m){$('#menge').focus();return}if(inRezept){const x={n:pick.f.n,u:pick.f.u,v:pick.f.v,m:pick.m};if(pick.j==null)rz.zut.push(x);else rz.zut[pick.j]=x;inRezept=false;vRez();return}merk();const l=schreib()[meal],x={n:pick.f.n,u:pick.f.u,v:pick.f.v,m:pick.m};if(pick.j==null)l.push(x);else l[pick.j]=x;saveJ();sheet.close();vFood();toast(pick.j==null?`${x.n} eingetragen`:'Gespeichert',1)},
 rm(){merk();schreib()[meal].splice(pick.j,1);saveJ();sheet.close();vFood();toast('Entfernt',1)},
 recipe(v){meal=+v;show('Als Rezept speichern',`<label class="l">Name<input class="inp" id="rname" maxlength="50" autocomplete="off"></label><button class="wide lead" data-a="saverec">Rezept speichern</button>`);$('#rname').focus()},
 saverec(){const n=$('#rname').value.trim();if(!n){$('#rname').focus();return}const l=tageVon(tag)[meal];J.rez.unshift({id:uid(),n,u:'Portion',v:total(l),d:1,z:l.map(i=>`${menge(i)} ${i.n}`).join(', '),zut:l.map(i=>({...i})),port:1,art:0});saveJ();sheet.close();toast('Rezept gespeichert. Du findest es unten bei „Rezepte“.')},
 rezepte(){vRezepte()},rzeig(v){vRezept(+v)},rneu(){inRezept=false;rz=leer();vRez()},schnell(){rz=leer({art:1,meal});vRez()},
 rart(v){rz.art=+v;vRez()},rkat(v){rz.kat=rz.kat===v?'':v;neuRez()},
 rstep(v,d){if(d.k==='port')rz.port=Math.max(1,Math.min(30,rz.port+ +v));else{const s=rz.g??Math.round(rz.zut.reduce((x,i)=>x+(i.u==='g'?i.m:0),0)/10)*10;rz.g=Math.max(0,s+v*(rz.g==null&&s?0:10))||null}neuRez()},
 rzutneu(){inRezept=true;q='';vAdd()},rzurueck(){inRezept=false;vRez()},rzut(v){inRezept=true;const i=rz.zut[v];pick={f:i,m:i.m,j:+v};vMenge()},rzutweg(v){rz.zut.splice(v,1);neuRez()},
 rsave(){const v=rwerte();if(!rz.n.trim()){toast('Gib dem Rezept noch einen Namen.');$('#rn').focus();return}if(!v[0]){toast(rz.art?'Trag mindestens die Kalorien ein.':'Füge mindestens eine Zutat hinzu.');return}
  merk();const f={id:rz.idx==null?uid():J.rez[rz.idx].id,n:rz.n.trim(),u:'Portion',v,d:1,z:rz.art?'':rz.zut.map(i=>`${menge(i)} ${i.n}`).join(', '),port:rz.port,g:rz.g,zut:rz.art?[]:rz.zut,w:rz.w,art:rz.art,tx:rz.tx.trim(),kat:rz.kat,bild:rz.bild};
  if(rz.idx==null)J.rez.unshift(f);else J.rez[rz.idx]=f;if(rz.meal!=null)schreib()[rz.meal].push({n:f.n,u:f.u,v,m:1});saveJ();sheet.close();render();toast(rz.meal!=null?'Gespeichert und eingetragen':'Rezept gespeichert',1)},
 redit(v){const f=J.rez[v];rz=leer({...f,zut:(f.zut||[]).map(i=>({...i})),w:f.w?[...f.w]:f.v.map(x=>Math.round(x)),art:f.art??(f.zut?.length?0:1),idx:+v,port:f.port||1,meal:null});inRezept=false;vRez()},
 rweg(v){merk();J.rez.splice(v,1);saveJ();sheet.close();render();toast('Rezept gelöscht',1)},
 reintr(v,d){merk();const f=J.rez[v];schreib()[d.m].push({n:f.n,u:f.u,v:f.v,m:1});saveJ();sheet.close();render();toast(`Bei ${MEALS[d.m]} eingetragen`,1)},
 spaeter(){J.update.am=shift(heute(),1-J.update.tage);saveJ();vHome();toast('Ich erinnere dich morgen wieder.')},
 own(){show('Eigenes Lebensmittel',`<label class="l">Name<input class="inp" id="oname" maxlength="50" autocomplete="off" value="${esc(q)}"></label>${['Kalorien','Protein','Kohlenhydrate','Fett'].map((n,k)=>`<label class="l">${n} je 100 g<input class="inp" id="o${k}" inputmode="decimal" autocomplete="off"></label>`).join('')}<button class="wide lead" data-a="saveown">Speichern</button>`)},
 saveown(){const n=$('#oname').value.trim(),v=[0,1,2,3].map(k=>num($('#o'+k).value));if(!n){$('#oname').focus();return}if(v[0]==null){$('#o0').focus();return}const f={id:uid(),n,u:'g',v:v.map(x=>(x||0)/100),d:100};J.eigen.unshift(f);saveJ();pick={f,m:100,j:null};vMenge()},
 weigh(){show('Heute gemessen',`<label class="l">Körpergewicht<span class="fld"><input id="kgh" inputmode="decimal" autocomplete="off" value="${de(J.gew[heute()])}"><span>kg</span></span></label><label class="l">Bauchumfang, auf Höhe des Nabels<span class="fld"><input id="cmh" inputmode="decimal" autocomplete="off" value="${de(J.bauch[heute()])}"><span>cm</span></span></label><button class="wide lead" data-a="savekg">Speichern</button>`)},
 savekg(){const n=num($('#kgh').value),c=num($('#cmh').value);if(!n&&!c){$('#kgh').focus();return}if(n)J.gew[heute()]=n;if(c)J.bauch[heute()]=c;saveJ();sheet.close();render()},
 span(v){tage=+v;const y=$('#data').scrollTop;vData();$('#data').scrollTop=y},
 ziele(){const Z=J.ziel;show('Deine Ziele',`${Z?`${phase(Z)?`<span class="badge">${esc(phase(Z))}</span>`:''}${zielText(Z)}<h2>Neue Ziele einfügen</h2>`:''}<p class="soft">Kopier die Zeile mit deinen Zielen aus dem Chat und füg sie hier ein.</p><label class="l">Zeile aus dem Chat<textarea class="inp" id="ztext" rows="4"></textarea></label><div id="zneu" aria-live="polite"></div>`)},
 zielok(){if(!neu)return;merk();J.ziel={v:neu.v,phase:neu.phase,seit:heute()};J.update={am:heute(),tage:neu.tage};saveJ();sheet.close();render();toast('Neue Ziele übernommen',1)},
async kopie(){const ab=shift(heute(),-14),f=(o,u)=>Object.keys(o).filter(k=>k>ab).sort().map(k=>`${k}: ${de(o[k])} ${u}`).join('\n')||'keine Einträge',e=[...Array(14)].map((_,i)=>shift(heute(),i-13)).map(k=>[k,total(tageVon(k).flat())]).filter(x=>x[1][0]).map(([k,t])=>`${k}: ${Math.round(t[0])} kcal, ${Math.round(t[1])} g Protein, ${Math.round(t[2])} g Kohlenhydrate, ${Math.round(t[3])} g Fett`).join('\n')||'keine Einträge',
   t=done().filter(s=>iso(s.start)>ab).reverse().map(s=>`${iso(s.start)} ${s.name}\n`+sauber(s).items.map(i=>`- ${i.ex}: ${i.sets.map(x=>(x.k==='w'?'warm ':'')+setTxt(x)).join(', ')}`).join('\n')).join('\n')||'keine Einträge',z=J.ziel;
  try{await navigator.clipboard.writeText(`Daten aus meiner Trainings-App, letzte 14 Tage (${heute()})\n\nZiele: ${z?`${z.v[0]} kcal, ${z.v[1]} g Protein, ${z.v[2]} g Kohlenhydrate, ${z.v[3]} g Fett, Phase ${phase(z)}`:'keine'}\n\nGewicht\n${f(J.gew,'kg')}\n\nBauchumfang\n${f(J.bauch,'cm')}\n\nSchritte\n${f(J.schritte,'')}\n\nErnährung\n${e}\n\nTraining\n${t}`);J.update.am=heute();saveJ();render();toast('Kopiert. Füg es jetzt im Chat mit Claude ein.')}catch(x){toast('Kopieren klappt hier nicht.')}},
 steps(){show('Schritte heute',`<label class="l">Schritte<input class="inp" id="sth" inputmode="numeric" autocomplete="off" value="${J.schritte[heute()]??''}"></label><p class="soft small" style="margin-top:8px">Die Zahl steht in der Health-App. Ob sie von allein hierher kommen kann, klären wir später.</p><button class="wide lead" data-a="savest">Speichern</button>`)},
 savest(){const n=num($('#sth').value.replace(/\./g,''));if(!n){$('#sth').focus();return}J.schritte[heute()]=Math.round(n);saveJ();sheet.close();render()},
 talk(){welle=1;show('Mit Claude reden',`<p>Das Gespräch läuft im Claude-Chat. Kopier vorher deine Daten, dann kann Claude sie auswerten.</p><button class="wide" data-a="kopie">Daten kopieren</button><a class="wide lead" href="https://claude.ai" target="_blank" rel="noopener">Claude öffnen</a>`)},
 undo(){if(undoTo){const u=JSON.parse(undoTo);undoTo=null;const m=J.mods,sy=S.sync;S=u.S;S.sync=sy;J=u.J;J.mods=m;sid=u.sid;zettel=u.zettel;save();saveJ();render();tEl.hidden=true;if(sheet.open&&$('#sets'))vSets()}},
 close(){sheet.close()}
};
document.addEventListener('click',e=>{if(zog){zog=false;return}if(e.target===sheet){sheet.close();return}const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b.dataset.v,b.dataset)});
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;
 if(d.f){const s=cur().items[ei].sets[d.n];s[d.f]=num(t.value);if(s.done&&!s.reps){s.done=false;sheet.querySelector(`.tick[data-v="${d.n}"]`).setAttribute('aria-pressed','false')}undoTo=null;tEl.hidden=true;if(zettel&&s[d.f]==null)return;touch();const r=$('#rir'+d.n);if(r&&d.f==='reps'&&!s.reps!==!r.innerHTML)r.innerHTML=rirZeile(s,+d.n)}
 if(t.id==='ztext')pruef();if(t.id==='uq'){q=t.value;ulist()}if(t.id==='rn')rz.n=t.value;if(t.id==='rtx')rz.tx=t.value;if(/^rw\d$/.test(t.id)){rz.w[t.id[2]]=num(t.value);$('#rnw').innerHTML=kranzbild(rwerte())}
 if(t.id==='rzeile'){const v=zahlen(t.value),n=t.value.match(/^\s*(?:Gericht:?\s*)?([^,:\d]{2,60}),/i);if(v.some(x=>x!=null)){rz.w=v;if(n)rz.n=n[1].trim();[0,1,2,3].forEach(k=>$('#rw'+k).value=de(v[k]));$('#rn').value=rz.n;$('#rnw').innerHTML=kranzbild(rwerte())}}
 if(t.id==='q'){q=t.value;hits()}if(t.id==='menge'){pick.m=num(t.value);vier()}});
document.addEventListener('change',e=>{const d=e.target.dataset;if(e.target.id==='pname'){S.plans[planEdit].name=e.target.value.trim()||'Plan';planTouch();render()}if(d.goal!=null){S.ex[d.goal]=e.target.value.trim().replace(/\s*[-–]\s*/,'–');planTouch()}if(e.target.id==='usel')A.ueb(e.target.value);
 if(e.target.id!=='rfoto'||!e.target.files[0])return;const im=new Image(),u=URL.createObjectURL(e.target.files[0]);im.onload=()=>{if(JSON.stringify(J).length>25e5){toast('Der Platz für Fotos ist voll. Lösche erst ein altes Foto.');return}const k=Math.min(1,560/im.width),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);rz.bild=c.toDataURL('image/jpeg',.65);URL.revokeObjectURL(u);neuRez()};im.onerror=()=>toast('Dieses Bild lässt sich nicht öffnen.');im.src=u});
sheet.addEventListener('close',()=>{fig?.stop();BEW.stop();BEW3.stop();$('#app').append(tEl);if(tab==='train')render()});

/* ---------- Wischen: nach links löscht, bei der Figur dreht es ---------- */
let zug=null,zog=false;const WEG=92;
document.addEventListener('pointerdown',e=>{zog=false;const pk=e.target.closest('.punkte'),m=e.target.closest('#media')||pk,s=e.target.closest('.sw .fore');
 document.querySelectorAll('.fore.auf2').forEach(x=>{if(x!==s&&!e.target.closest('.del')){x.classList.remove('auf2');x.style.transform=''}});
 if(m&&!pk&&BEW3.an())return;
 if(m){zug={art:inDrei()&&!pk?'dreh':'blatt',x:e.clientX,y:e.clientY};if(inDrei()&&!pk)m.setPointerCapture(e.pointerId)}
 else if(s)zug={art:'sw',el:s,x:e.clientX,y:e.clientY,ab:s.classList.contains('auf2')?-WEG:0,los:false}});
document.addEventListener('pointermove',e=>{if(!zug)return;const dx=e.clientX-zug.x,dy=e.clientY-zug.y;
 if(zug.art==='dreh'){fig?.dreh(dx,dy);zug.x=e.clientX;zug.y=e.clientY;$('.hint')?.remove();return}
 if(zug.art==='sw'){if(!zug.los){if(Math.abs(dx)<9)return;if(Math.abs(dy)>Math.abs(dx)){zug=null;return}zug.los=true;zug.el.setPointerCapture?.(e.pointerId);document.activeElement?.blur?.();zug.el.style.transition='none'}
  zug.pos=Math.min(0,zug.ab+dx);zug.el.style.transform=`translateX(${zug.pos}px)`}});
document.addEventListener('pointerup',e=>{const z=zug;zug=null;if(!z)return;
 if(z.art==='blatt'){const dx=e.clientX-z.x;if(Math.abs(dx)>30){zog=true;setTimeout(()=>zog=false,60);ansicht=dx<0?1:0;media()}return}
 if(z.art!=='sw'||!z.los)return;zog=true;setTimeout(()=>zog=false,60);z.el.style.transition='';const del=z.el.parentElement.querySelector('.del');
 if(z.pos<-z.el.offsetWidth*.6){A[del.dataset.a](del.dataset.v,del.dataset);return}
 const o=z.pos<-WEG/2;z.el.classList.toggle('auf2',o);z.el.style.transform=o?`translateX(-${WEG}px)`:''});
document.addEventListener('pointercancel',()=>{if(zug?.art==='sw'&&zug.los){zug.el.style.transition='';zug.el.style.transform=''}zug=null});
document.addEventListener('focusin',e=>{if(e.target.classList?.contains('del')&&e.target.matches(':focus-visible')){const f=e.target.parentElement.querySelector('.fore');f.classList.add('auf2');f.style.transform=`translateX(-${WEG}px)`}});

/* ---------- Kreis aus Lichtpunkten ---------- */
const cv=$('#orb'),cx=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)');
let welle=0,raf=0,W=0,H=0;
const rnd=(()=>{let s=7;return()=>(s=s*16807%2147483647)/2147483647})();
const kugel=[...Array(620)].map(()=>{const z=rnd()*2-1,a=rnd()*6.283,r=Math.cbrt(rnd())*.88;return{x:Math.sqrt(1-z*z)*Math.cos(a)*r,y:z*r,z:Math.sqrt(1-z*z)*Math.sin(a)*r,s:.6+rnd()*1.1}});
const kranz=[...Array(1050)].map(()=>({a:rnd()*6.283,r:(rnd()+rnd()+rnd()+rnd()-2)*.085,s:.7+rnd()*1.4,v:.85+rnd()*.3,p:rnd()*6.283,f:rnd()}));
const sterne=[...Array(34)].map(()=>({x:rnd(),y:rnd(),s:.7+rnd()*1.3,p:rnd()*6.283}));
// Farbverlauf von tiefem Orange zu hellem Pfirsich, nur einzelne Punkte sind weiß
const TON=['#ff6a2b','#ff7c3f','#ff9156','#ffa873','#ffc39c'];kugel.forEach(k=>k.f=rnd());
const ton=(o,f)=>f>.93?'#fff':TON[Math.max(0,Math.min(4,Math.round(2-1.6*o+(f-.46)*1.4)))];
function mal(ms){const t=ms/1000,R=Math.min(W*.36,H*.42),mx=W/2,my=H/2,ca=Math.cos(t*.14),sa=Math.sin(t*.14),atem=1+.022*Math.sin(t*.55)+welle*.1*Math.sin(welle*8);
 cx.clearRect(0,0,W,H);
 const g=cx.createRadialGradient(mx,my,0,mx,my,R*1.25);g.addColorStop(0,'rgba(255,122,60,.24)');g.addColorStop(.6,'rgba(255,122,60,.09)');g.addColorStop(1,'rgba(255,122,60,0)');cx.fillStyle=g;cx.fillRect(0,0,W,H);
 cx.fillStyle='#ffc39c';
 for(const s of sterne){cx.globalAlpha=.16+.12*Math.sin(t*.5+s.p);cx.fillRect(s.x*W,(s.y*H+t*1.500)%H,s.s,s.s)}
 for(const k of kugel){const x=k.x*ca+k.z*sa,z=k.z*ca-k.x*sa,f=1+z*.16;cx.fillStyle=ton(-k.y,k.f);cx.globalAlpha=.2+.33*(z+1);cx.fillRect(mx+x*R*f*atem,my+k.y*R*f*atem,k.s*f,k.s*f)}
 for(const p of kranz){const a=p.a+t*.06*p.v,w=1+.022*Math.sin(a*2+t*.4)+.012*Math.sin(a*3-t*.5),r=R*(w+p.r)*atem;
  cx.fillStyle=ton(Math.sin(a-t*.12),p.f);cx.globalAlpha=.5+.4*Math.sin(t*.9+p.p)**2;cx.fillRect(mx+Math.cos(a)*r,my+Math.sin(a)*r,p.s,p.s)}
 cx.globalAlpha=1;welle=Math.max(0,welle-.01)}
function groesse(){const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;if(!W)return;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);if(still.matches)mal(4000)}
function orbLauf(){cancelAnimationFrame(raf);if(tab!=='home'||document.hidden)return;if(!W)groesse();if(still.matches){mal(4000);return}const f=t=>{mal(t);raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const ro=new ResizeObserver(()=>{groesse();if(tab==='food')zeig(tag);if(tab==='data')kurven()});ro.observe(cv);ro.observe($('#app'));
cv.addEventListener('click',()=>A.talk());
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&heute()!==startTag&&!sheet.open){if(tab==='train'&&cur())startTag=heute();else{location.reload();return}}orbLauf()});still.addEventListener('change',orbLauf);
let startTag=heute();
/* Nach dem Start: Zeichnungen und Figur im Hintergrund aufs Gerät holen, damit alles ohne Netz geht */
const GROSS=['three.min.js','koerper.js',...Array(11).fill().map((_,i)=>`bilder${i}.js`)];
async function vorrat(){if(!('serviceWorker'in navigator)||!window.caches)return;const sag=t=>{bereit=t;const e=$('#bereit');if(e)e.textContent=t};
 try{navigator.serviceWorker.register('sw.js').catch(()=>{});await navigator.serviceWorker.ready;const c=await caches.open('uebungen-1');let n=0;
  for(const f of GROSS){if(!await c.match(f)){sag(`Training geht ohne Netz. Bilder werden geladen: ${n} von ${GROSS.length}.`);try{await c.add(f)}catch(e){sag('Training geht ohne Netz. Die Bilder sind noch nicht vollständig, öffne die App später noch mal mit Internet.');return}}n++}
  sag('Die App geht komplett ohne Netz, auch mit allen Bildern.')}catch(e){}}
render();orbLauf();setTimeout(vorrat,1500);
}
