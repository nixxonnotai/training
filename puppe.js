'use strict';
// Gliederpuppe: Umrisse und Muskeln liegen in Glied-Koordinaten (Länge, vorn/hinten) und biegen sich weich am Gelenk.
const Puppe=(()=>{
const R=Math.PI/180,F={haut:'#e2e2e2',schatten:'#a9a9a9',tief:'#8b8b8b',licht:'#f6f6f6',linie:'#161616',hose:'#6b6b6b',hoseS:'#4a4a4a',fern:'#a3a3a3',fernS:'#757575',stahl:'#c9ccd0',stahlS:'#8d9197',polster:'#454a50',polsterL:'#6d737a'};
let c;
const glatt=(p,zu=true)=>{const n=p.length,b=new Path2D(),g=i=>zu?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];b.moveTo(...p[0]);for(let i=0;i<(zu?n:n-1);i++){const[a,q,r,s]=[g(i-1),g(i),g(i+1),g(i+2)];if(q[0]===r[0]&&q[1]===r[1])continue;b.bezierCurveTo(q[0]+(r[0]-a[0])/6,q[1]+(r[1]-a[1])/6,r[0]-(s[0]-q[0])/6,r[1]-(s[1]-q[1])/6,...r)}if(zu)b.closePath();return b};
const form=(p,fuell,strich=F.linie,w=2.6)=>{const b=glatt(p);if(fuell){c.fillStyle=fuell;c.fill(b)}if(strich){c.strokeStyle=strich;c.lineWidth=w;c.lineJoin='round';c.stroke(b)}return b};
const zug=(p,w=2,f=F.linie)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.stroke(glatt(p,false))};
const eck=(p,f,s=F.linie,w=2.6,r=0)=>{const b=new Path2D();p.forEach((q,i)=>{const n=p[(i+1)%p.length],m=[(q[0]+n[0])/2,(q[1]+n[1])/2];if(!r)i?b.lineTo(...q):b.moveTo(...q);else{if(!i)b.moveTo(...m);const o=p[(i+1)%p.length],k=p[(i+2)%p.length];b.arcTo(...o,(o[0]+k[0])/2,(o[1]+k[1])/2,r)}});b.closePath();c.fillStyle=f;c.fill(b);if(s){c.strokeStyle=s;c.lineWidth=w;c.lineJoin='round';c.stroke(b)}};
const kreis=(x,y,r,f,s=F.linie,w=2.6)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}};
// Glied mit einem Gelenk bei k; a = Richtung oben, th = Beugung (beides in Grad, 0 = nach rechts, 90 = nach unten)
function glied(o,a,th,k,b=26){const w=x=>{const t=Math.max(0,Math.min(1,(x-k+b)/(2*b)));return(a+th*t)*R},N=60,L=k+200,mitte=[];let x=o[0],y=o[1];const ds=L/240;for(let i=0;i<=240;i++){mitte.push([x,y]);const q=w((i+.5)*ds);x+=Math.cos(q)*ds;y+=Math.sin(q)*ds}
 const f=(u,v)=>{const q=w(u);let m;if(u<=0)m=[o[0]+Math.cos(a*R)*u,o[1]+Math.sin(a*R)*u];else{const i=Math.min(239,Math.floor(u/ds)),z=u/ds-i;m=[mitte[i][0]+(mitte[i+1][0]-mitte[i][0])*z,mitte[i][1]+(mitte[i+1][1]-mitte[i][1])*z]}return[m[0]+Math.sin(q)*v,m[1]-Math.cos(q)*v]};
 f.p=l=>l.map(q=>f(...q));f.w=w;return f}
const umriss=(g,p)=>g.p([...p.map(q=>[q[0],q[1]]),...p.slice().reverse().map(q=>[q[0],-q[2]])]);
const mix=(a,b,t)=>{const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),p=h(a),q=h(b);return`rgb(${p.map((x,i)=>Math.round(x+(q[i]-x)*t)).join()})`};

// Spitz auslaufender Strich, wie mit der Feder gezogen
function strich(p,w=3,f=F.linie){const q=[];for(let i=0;i<p.length-1;i++){const[a,b,c1,d]=[p[Math.max(0,i-1)],p[i],p[i+1],p[Math.min(p.length-1,i+2)]];for(let k=0;k<10;k++){const t=k/10,h=(m)=>.5*(2*b[m]+(c1[m]-a[m])*t+(2*a[m]-5*b[m]+4*c1[m]-d[m])*t*t+(3*b[m]-a[m]-3*c1[m]+d[m])*t*t*t);q.push([h(0),h(1)])}}q.push(p.at(-1));
 const l=[],r=[];q.forEach((x,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],n=Math.hypot(b[0]-a[0],b[1]-a[1])||1,k=w/2*Math.pow(Math.sin(Math.PI*(.06+.9*i/(q.length-1))),.7);l.push([x[0]-(b[1]-a[1])/n*k,x[1]+(b[0]-a[0])/n*k]);r.unshift([x[0]+(b[1]-a[1])/n*k,x[1]-(b[0]-a[0])/n*k])});
 c.fillStyle=f;c.beginPath();[...l,...r].forEach((x,i)=>i?c.lineTo(...x):c.moveTo(...x));c.fill()}
let M={};const mf=(...k)=>{let b=null;for(const x of k)if(M[x]&&(!b||M[x][1]>b[1]||M[x][0]>b[0]&&M[x][1]===b[1]))b=M[x];return b&&(b[1]?mix('#ee9a94','#ee2a20',b[0]):mix('#f0d9c6','#f2a164',b[0]))},fleck=(g,k,l)=>{const q=mf(...k);if(q)form(g.p?g.p(l):g(l),q,null)};
const KON=4.2,striche=(p,l,w=2.8)=>l.forEach(x=>strich(p(x),w));
const BEIN=[[-6,12,36],[25,26,37],[60,35,35],[95,32,31],[120,26,26],[138,23,21],[152,25,19],[166,22,20],[185,20,28],[205,20,34],[230,17,30],[255,13,18],[275,12,12],[286,13,12]];
function fuss(g,beuge,fern){const o=g(284,0),q=g.w(284)+beuge*R,f=(u,v)=>[o[0]+Math.cos(q)*u+Math.sin(q)*v,o[1]+Math.sin(q)*u-Math.cos(q)*v],p=l=>l.map(x=>f(...x));
 form(p([[-12,12],[2,18],[10,34],[16,52],[19,66],[25,73],[32,70],[33,60],[31,44],[28,24],[32,4],[31,-13],[22,-20],[8,-15],[-12,-12]]),fern?F.fern:F.haut,F.linie,KON);if(fern)return;
 form(p([[-24,11],[-8,13],[4,15],[8,0],[2,-13],[-24,-11]]),F.haut,null);
 striche(p,[[[4,3],[9,-1],[7,-7]],[[20,60],[24,58],[26,62]],[[4,14],[12,26]],[[27,8],[25,24],[28,38]]],2.4)}
function bein(o,a,th,st,fern){const g=glied(o,a,th,150);fuss(g,st.fuss,fern);form(umriss(g,BEIN),fern?F.fern:F.haut,F.linie,KON);
 if(fern)return g;form(g.p([[270,10],[290,10],[290,-10],[270,-10]]),F.haut,null);
 if(M.qu){form(g.p([[56,31],[70,31],[90,29],[116,23],[137,17],[140,8],[130,-2],[98,-6],[70,-4],[56,-3]]),mf('qu'),null);strich(g.p([[60,19],[95,18],[124,15]]),3);strich(g.p([[78,-3],[108,-4],[130,1],[139,9]]),3)}
 if(M.bb){form(g.p([[56,-8],[96,-9],[132,-7],[156,-10],[152,-17],[136,-20],[116,-24],[92,-29],[70,-31],[56,-31]]),mf('bb'),null);strich(g.p([[72,-24],[100,-20],[130,-15]]),3)}
 fleck(g,['sc'],[[166,15],[186,17],[214,17],[246,11],[246,3],[214,4],[186,3],[168,4]]);fleck(g,['wa'],[[163,-14],[182,-24],[204,-30],[230,-25],[252,-15],[238,-6],[206,-5],[178,-4]]);if(!M.qu)striche(g.p,[[[70,22],[98,18],[122,16]],[[96,-3],[122,0],[136,8]]]);
 striche(g.p,[[[143,20],[150,10],[162,8]],[[166,17],[160,20],[156,24]],[[92,-20],[116,-17],[134,-15]],[[172,-3],[196,-6],[214,-14]],[[232,-15],[246,-10],[266,-8]],[[186,12],[210,10],[232,9]],[[160,-14],[170,-18],[180,-20]]]);
 return g}
// Hose als ein Stück über Hüfte und Oberschenkel
function hose(t,g,fern){ const e=x=>[x,x],u=t(-44,-34),v=g(40,-50),k=Math.max(0,Math.min(1,(Math.hypot(u[0]-v[0],u[1]-v[1])-15)/40)),n=g(26-18*k,-46),q=g(8,-46),o=t(-46-5*k,8-16*k),po=[0,1].map(i=>(q[i]+o[i])/2*(1-k)+u[i]*k),
  P=[...e(t(-40,35)),t(-2,30),...e(t(38,37)),g(26,38),g(48,41),...e(g(69,41)),g(72,16),g(71,-16),...e(g(65,-42)),g(44,-45),n,po,o,t(-44-k,20)];
 form(P,fern?F.hoseS:F.hose,F.linie,KON);if(fern)return;
 if(mf('po'))form([t(-40,16),t(-20,14),t(-4,0),g(22,-6),g(46,-14),g(50,-39),g(34,-41),n,po,o],mf('po'),null);
 strich([t(-42,24),t(-2,19),t(37,25)],2.4);striche(g.p,[[[64,33],[54,27],[46,15]],[[60,-33],[49,-29],[40,-19]],[[14,26],[27,20],[34,9]],[[64,4],[54,0],[46,-8]]],2.6);strich([t(-38,4),t(-26,-5),t(-12,-7)],2.6)}
const ARM=[[-18,10,12],[-4,26,26],[16,29,30],[42,23,24],[66,23,21],[88,17,17],[100,15,16],[116,20,16],[136,17,14],[160,12,11],[186,9,9]];
function kette(o,e,h,k1,k2,b){const l1=Math.max(6,Math.hypot(e[0]-o[0],e[1]-o[1])),l2=Math.max(6,Math.hypot(h[0]-e[0],h[1]-e[1])),a=Math.atan2(e[1]-o[1],e[0]-o[0]),d=Math.atan2(h[1]-e[1],h[0]-e[0]);let th=d-a;th=Math.atan2(Math.sin(th),Math.cos(th));
 const g=glied(o,a/R,th/R,l1,b*Math.min(1,l1/k1,l2/k2)),m=u=>u<=0?u:u<k1?u*l1/k1:u<k1+k2?l1+(u-k1)*l2/k2:l1+l2+u-k1-k2,G=(u,v)=>g(m(u),v);G.p=l=>l.map(q=>G(...q));G.w=u=>g.w(m(u));return G}
const knick=(o,ziel)=>{const l1=100,l2=88,dx=ziel[0]-o[0],dy=ziel[1]-o[1],d=Math.max(20,Math.min(l1+l2-1,Math.hypot(dx,dy))),z=Math.atan2(dy,dx),al=Math.acos((l1*l1+d*d-l2*l2)/(2*l1*d));return[o[0]+Math.cos(z+al)*l1,o[1]+Math.sin(z+al)*l1]};
function arm(o,ziel,fern){return armP(o,knick(o,ziel),ziel,fern)}
function armP(o,el,hand,fern){const g=kette(o,el,hand,100,88,20),b=umriss(g,ARM);
 if(fern)form(b,F.fern,F.linie,KON);else{form(b,F.haut,null);
 if(mf('ss'))fleck(g,['ss'],[[-12,8],[4,23],[22,27],[42,19],[58,3],[42,-12],[24,-27],[4,-26],[-12,-12]]);
 fleck(g,['vs'],[[-10,8],[4,22],[22,26],[42,19],[56,4],[34,6],[10,4]]);fleck(g,['hs'],[[-12,-10],[4,-26],[24,-28],[42,-14],[56,2],[34,-2],[10,-4]]);
 fleck(g,['bi'],[[40,17],[52,21],[70,20],[90,14],[96,6],[74,3],[52,5]]);fleck(g,['tr'],[[48,-5],[66,-1],[86,-5],[97,-12],[86,-16],[66,-20],[48,-21],[38,-20]]);fleck(g,['ua'],[[102,11],[116,17],[136,14],[158,8],[158,-3],[130,-7],[108,-5]]);
 const n=ARM.length;c.lineWidth=KON;c.strokeStyle=F.linie;c.lineCap='round';c.stroke(glatt([g(34,26),...b.slice(3,n),...b.slice(n,2*n-2),g(4,-29)],false));strich(g.p([[42,23],[30,27],[14,28],[-1,23],[-12,11]]),4.6);strich(g.p([[14,-30],[2,-28],[-9,-22],[-18,-10]]),4.6);
 const kurz=Math.hypot(el[0]-o[0],el[1]-o[1])<76||Math.hypot(hand[0]-el[0],hand[1]-el[1])<60;striche(g.p,kurz?[[[112,10],[132,6],[150,4]]]:[[[10,24],[30,16],[46,3]],[[48,2],[38,-6],[28,-16]],[[52,4],[70,3],[86,6]],[[60,-12],[76,-9],[90,-8]],[[96,10],[102,3],[104,-4]],[[112,10],[132,6],[150,4]],[[114,-6],[130,-6],[146,-3]],[[4,4],[14,2],[22,4]]])}
 faust(g,fern);return g}
function faust(g,fern){const e=g(188,0),q=g.w(188);
 const f=(u,v)=>[e[0]+Math.cos(q)*u+Math.sin(q)*v,e[1]+Math.sin(q)*u-Math.cos(q)*v],p=l=>l.map(x=>f(...x)),h=fern?F.fern:F.haut;
 form(p([[-12,9],[0,12],[10,18],[24,19],[27,10],[27,-10],[23,-17],[8,-15],[-12,-9]]),h,F.linie,KON);if(fern)return;
 for(let i=3;i>=0;i--){const v=-12.5+i*8.4;form(p([[14,v-4],[14,v+4],[26,v+4.4],[33,v+2.5],[33,v-2.5],[26,v-4.4]]),h,F.linie,2.4)}
 form(p([[0,11],[10,19],[20,22],[27,18],[25,11],[14,9]]),h,F.linie,2.6);
 form(g.p([[164,13],[182,12],[182,-12],[164,-13]].flatMap(x=>[x,x])),F.hose,F.linie,3);strich(g.p([[168,8],[172,0],[178,-8]]),2)}
function rumpf(h,lehn){const s=Math.sin(lehn*R),k=Math.cos(lehn*R),f=(x,y)=>[h[0]+x*k-y*s,h[1]-x*s-y*k],p=l=>l.map(q=>f(...q));
 form(p([[-40,-10],[-41,20],[-33,48],[-36,84],[-47,122],[-45,148],[-32,166],[-23,180],[-20,196],[-25,212],[-26,232],[-18,250],[0,261],[20,258],[33,244],[38,226],[37,219],[42,209],[41,206],[36,205],[36,198],[33,189],[27,184],[17,188],[11,192],[13,178],[23,166],[36,155],[44,141],[45,127],[41,113],[35,101],[33,82],[34,58],[36,30],[36,-10]]),F.haut,F.linie,KON);
 const fl=(k,l)=>fleck(p,k,l);fl(['or'],[[-43,146],[-32,163],[-21,174],[-8,160],[-12,136],[-34,128],[-45,128]]);fl(['la'],[[-44,122],[-34,84],[-32,54],[-20,46],[-4,66],[8,92],[8,114],[-12,132],[-34,132]]);fl(['ur'],[[-31,60],[-34,40],[-38,14],[-20,16],[-14,44],[-14,64]]);fl(['br'],[[30,157],[42,141],[43,127],[39,110],[28,97],[10,101],[4,130],[12,151]]);fl(['sb'],[[14,98],[12,60],[14,36],[-10,36],[-8,66],[2,94]]);fl(['bh'],[[31,98],[32,60],[34,38],[18,40],[15,70],[16,96]]);
 striche(p,[[[11,192],[4,198],[-3,207]],[[12,176],[3,184],[-6,192]],[[22,164],[12,160],[2,162]],
  [[42,114],[32,106],[20,107],[11,114]],[[34,92],[26,90],[20,93]],[[34,72],[26,69],[18,72]],[[34,51],[26,48],[19,51]],[[17,98],[13,82],[15,66],[13,50]],
  [[4,104],[-2,96],[-4,88]],[[2,88],[-5,80],[-7,71]],[[0,71],[-8,63],[-10,54]],[[-34,96],[-26,86],[-24,74]],[[-38,116],[-28,112],[-22,104]],[[-14,42],[-4,36],[4,38]]]);
 strich(p([[24,220],[30,218],[36,220]]),4.4);strich(p([[31,196],[34,197],[37,199]]),2.2);strich(p([[17,188],[10,195],[6,203]]),2.6);
 return f}
// Vorderansicht: h = Hüftmitte, heb = Winkel der Arme zur Seite, th = Beugung im Ellbogen. Rechte Hälfte gezeichnet, linke gespiegelt.
function vorne(h,heb,th){const a=(90-heb)*R,d=(90-heb+th)*R,E=[61+Math.cos(a)*100,136-Math.sin(a)*100];frontal(h,{arm:[E,[E[0]+Math.cos(d)*88,E[1]-Math.sin(d)*88]]})}
// o.arm / o.arm2 = [Ellbogen, Handgelenk] rechts/links (links gespiegelt gedacht), o.knie + o.fuss = sitzend, o.hinten = von hinten
function frontal(h,o){const f=(x,y)=>[x,-y],p=l=>l.map(q=>f(...q)),halb=(z,nur)=>{for(const s of nur||[1,-1]){c.save();c.scale(s,1);z(s);c.restore()}},sitz=o.knie,hi=o.hinten,sp=l=>[...l,...l.slice().reverse().filter(q=>q[0]).map(q=>[-q[0],q[1]])],e=q=>[q,q];
 c.save();c.translate(...h);if(o.dreh)c.rotate(o.dreh*R);
 let gb,g2;const beine=()=>halb(s=>{const K=sitz&&(s<0&&o.knie2||o.knie),g=sitz?kette([24,2],f(...K),f(...(s<0&&o.fuss2||o.fuss)),150,136,60):glied([26,0],85,4,150);if(s>0)gb=g;g2=g.p;
  form(g.p([[276,12],[290,15],[303,23],[313,30],[321,29],[325,18],[326,2],[322,-11],[310,-14],[292,-13],[276,-11]]),F.haut,F.linie,KON);
  form(g.p([[30,18],[52,24],[70,27],[86,29],[102,27],[125,23],[143,22],[156,20],[172,23],[192,27],[215,22],[245,14],[272,11],[286,13],[286,-12],[272,-11],[245,-12],[215,-17],[192,-22],[172,-19],[155,-17],[140,-20],[125,-19],[100,-23],[78,-24],[56,-21],[30,-14]]),F.haut,F.linie,KON);
  form(g.p([[268,9.5],[292,12],[292,-10.5],[268,-9]]),F.haut,null);fleck(g,['ad'],[[40,-14],[72,-22],[100,-21],[122,-16],[110,-4],[80,-3],[44,2]]);fleck(g,['qu'],[[50,20],[86,28],[120,22],[134,14],[130,-10],[112,-12],[84,-2],[52,0]]);if(hi)fleck(g,['wa'],[[168,18],[192,24],[216,18],[236,8],[216,-12],[192,-18],[170,-14]]);
  striche(g.p,[[[84,20],[106,18],[126,11]],[[98,-6],[116,-14],[131,-10]],[[82,0],[100,4],[118,3]],[[136,12],[146,13],[156,9]],[[138,-10],[148,-12],[157,-7]],[[160,-3],[165,2],[164,8]],[[176,-6],[200,-5],[222,-3]],[[184,16],[206,14],[228,8]],[[274,-6],[279,-9],[284,-6]],[[276,6],[282,9],[287,7]]]);
  striche(g.p,[[[325,-1],[317,-1],[311,1]],[[325,8],[318,8],[312,8]],[[324,16],[317,15],[312,14]],[[322,23],[316,21],[311,19]]],2.4)});
 const hose1=()=>{if(sitz){const L=(u,v)=>{const q=gb(u,v);return q},m=q=>[-q[0],q[1]],R1=[f(0,33),f(42,39),f(42,39),f(49,18),L(30,31),L(70,33),...e(L(104,33)),L(108,4),...e(L(104,-29)),L(60,-27),f(4,-24)];form([...R1,...R1.slice(1).reverse().map(m)],F.hose,F.linie,KON);strich(p([[-45,27],[0,21],[45,27]]),2.4);strich(p([[0,21],[2,0],[0,-22]]),2.6);halb(()=>{fleck(p,['ab','po'],[[43,30],[50,14],[60,2],[52,-14],[38,-10],[34,14]]);fleck({p:g2},['ad'],[[8,-8],[34,-26],[70,-27],[104,-26],[105,-6],[74,2],[36,6]]);striche(p,[[[46,8],[36,2],[28,-8]],[[6,-16],[14,-10],[24,-10]]]);striche(g2,[[[98,20],[84,16],[70,18]],[[98,-18],[84,-14],[72,-18]]])});return}
 form(p(sp([[0,33],...e([42,39]),[48,20],[54,0],[60,-32],...e([65,-69]),[36,-77],...e([7,-73]),[2,-46],[0,-41]])),F.hose,F.linie,KON);
 strich(p([[-45,27],[0,21],[45,27]]),2.4);strich(p([[0,21],[3,-10],[0,-41]]),2.6);if(hi)halb(()=>fleck(p,['po'],[[6,14],[24,18],[44,10],[52,-14],[46,-34],[26,-38],[8,-28],[4,-6]]));
 halb(()=>striche(p,[[[52,6],[42,1],[34,-8]],[[5,-32],[17,-25],[32,-25]],[[6,-46],[17,-45],[27,-53]],[[55,-62],[50,-51],[51,-40]],[[18,-68],[21,-61],[20,-55]]],2.6))};
 const rumpf1=()=>{
 form(p(sp([[0,176],[17,174],[38,163],[58,157],[64,138],[62,116],[57,96],[50,72],[44,52],...e([42,37]),[0,32]])),F.haut,F.linie,KON);
 form(p(sp([[0,200],...e([19,200]),[17,184],[19,173],[30,165],[0,160]])),F.haut,null);
 if(hi)ruecken();else{
 halb(()=>{fleck(p,['br'],[[3,146],[24,152],[48,152],[58,140],[58,124],[48,108],[28,103],[12,105],[3,111]]);fleck(p,['bh'],[[3,96],[28,94],[30,72],[26,46],[3,44]]);fleck(p,['la'],[[60,112],[55,92],[49,70],[42,76],[46,98]]);fleck(p,['sb'],[[57,96],[50,72],[44,50],[41,38],[28,40],[33,62],[33,90]])});
 halb(()=>{strich(p([[18,186],[17,180],[21,171],[35,163]]),4.6);
  striche(p,[[[14,182],[9,170],[4,162]],[[9,158],[26,159],[46,155]],[[5,88],[15,85],[27,89]],[[5,71],[15,68],[26,72]],[[6,54],[15,52],[23,55]],[[34,93],[31,78],[32,62],[27,46]],[[53,90],[45,86],[40,78]],[[48,73],[42,69],[38,61]],[[41,50],[36,44],[29,40]]])});
 striche(p,[[[0,148],[1.5,130],[0,110]],[[0,96],[1.5,82],[0,66]],[[-3,50],[0,47],[3,50]]]);
 }};
 const ruecken=()=>{halb(()=>{fleck(p,['or'],[[2,176],[14,170],[34,156],[52,146],[50,126],[30,118],[14,108],[3,96]]);fleck(p,['la'],[[60,120],[56,96],[48,72],[34,56],[14,52],[5,72],[14,100],[34,112],[50,126]]);fleck(p,['ur'],[[3,56],[14,50],[20,38],[3,36]]);strich(p([[18,186],[17,180],[21,171],[35,163]]),4.6);
  striche(p,[[[8,178],[14,164],[34,152]],[[48,146],[34,136],[18,134]],[[50,128],[36,118],[20,120]],[[56,112],[44,100],[36,84]],[[46,82],[32,68],[16,58]],[[8,120],[10,104],[7,90]],[[7,80],[9,64],[7,48]],[[36,54],[30,48],[27,41]],[[22,150],[28,142],[27,132]]])});strich(p([[0,170],[1.5,120],[0,40]]),3)};
 const arme=nur=>halb(s=>{const M0=M;if(s<0&&o.arm2&&!o.beide||o.nur&&s!==o.nur)M={};const w=s<0&&o.arm2||o.arm,E=f(...w[0]),hd=f(...w[1]),heb=Math.atan2(E[0]-61,E[1]+136)/R,b=Math.max(0,Math.min(1,heb/90)),hoch=Math.max(0,Math.min(1,(heb-90)/60)),m=(x,y)=>x+(y-x)*b;
 const g=kette([61-hoch*4,-136-hoch*8],E,hd,100,88,20),A=[[m(-6,8),m(19,25)],[m(8,20),m(27,29)],[m(22,30),29],[40,25],[54,21],[70,21],[88,17],[100,17],[116,21],[134,18],[160,12],[186,9]],I=[[m(26,32),m(-12,-19)],[46,-18],[60,-19],[74,-18],[88,-15],[100,-15],[116,-18],[134,-15],[160,-10],[186,-8]].reverse(),an=[f(40,162),f(m(59,54),m(158,161))],ac=f(m(56,61),m(118,111));
  form([an[0],...an,...g.p([...A,...I]),ac,f(40,130),f(40,130)],F.haut,null);fleck(g,['ss',...(hi||o.hs?['hs']:['vs'])],[[m(-2,14),m(12,20)],[m(10,22),m(22,24)],[m(24,30),26],[44,20],[56,6],[46,-6],[28,m(-4,-12)],[8,m(-4,-10)]]);fleck(g,[hi?'tr':'bi'],[[54,14],[72,15],[90,10],[90,-8],[74,-13],[54,-12]]);c.lineWidth=KON;c.strokeStyle=F.linie;c.lineCap='round';c.stroke(glatt([...an,...g.p([...A,...I]),ac],false));
  if(!hi){strich(p([[m(55,58),m(149,152)],[m(59,64),m(139,145)],[m(60,67),m(128,136)],[m(56,64),m(115,124)]]),3.6);
  strich(p([[3,109],[11,103],[26,m(101,103)],[m(42,45),m(103,107)],[m(51,57),m(108,114)],[m(57,64),m(117,124)]]),3.8);
  strich(p([[7,147],[17,151],[29,150]]),2.6);strich(p([[m(38,42),m(118,123)],[m(45,51),m(125,130)],[m(48,55),m(134,137)]]),2.6)}else strich(p([[m(53,55),m(150,154)],[m(57,61),m(138,146)],[m(56,64),m(122,132)]]),3.4);
  striche(g.p,[[[48,16],[56,5],[46,-6]],[[14,15],[26,15],[36,10]],[[60,-7],[74,-8],[87,-5]],[[62,10],[75,10],[86,8]],[[98,-6],[104,0],[102,6]],[[112,10],[130,8],[150,4]],[[114,-8],[130,-7],[146,-4]]]);faust(g);M=M0},nur);
 const kopf=()=>{if(hi){const K=[[-19,186],[-20,200],[-28,214],[-29,230],[-25,246],[-15,258],[0,262],[15,258],[25,246],[29,230],[28,214],[20,200],[19,186]];form(p(K),F.haut,null);c.lineWidth=KON;c.strokeStyle=F.linie;c.lineCap='round';c.stroke(glatt(p(K),false));strich(p([[-12,204],[0,200],[12,204]]),2.6);return}
 form(p(sp([[0,262],[15,258],[26,245],[29,227],[26,208],[19,193],[9,183],[0,181]])),F.haut,F.linie,KON);
 {halb(()=>{strich(p([[6,218],[13,217],[21,221]]),4.6);strich(p([[21,200],[17,196],[14,190]]),2.2)});
 strich(p([[3,214],[5,205],[0,202]]),2.6);strich(p([[-7,193],[0,192],[7,193]]),2.8)}};
 // Reihenfolge: sitzende Beine liegen von vorn gesehen vor dem Rumpf
 if(sitz&&hi){beine();hose1();o.sitz?.();if(o.davor)arme();rumpf1();if(!o.davor)arme();kopf()}else if(sitz){rumpf1();beine();hose1();o.vorArm?.();arme();kopf()}else{beine();hose1();if(o.neig){c.translate(0,-34);c.rotate(o.neig*R);c.translate(0,34)}rumpf1();o.vorArm?.();o.nach?.();arme();kopf()}
 c.restore()}
// Winkel für Hüfte und Knie, damit der Knöchel genau auf dem Ziel steht
function beinZu(h,k){const l1=150,l2=136,dx=k[0]-h[0],dy=k[1]-h[1],d=Math.min(l1+l2-2,Math.hypot(dx,dy)),z=Math.atan2(dy,dx),al=Math.acos((l1*l1+d*d-l2*l2)/(2*l1*d)),be=Math.acos((l1*l1+l2*l2-d*d)/(2*l1*l2));return[(z-al)/R,180-be/R]}
const ort=(h,l)=>(x,y)=>[h[0]+x*Math.cos(l*R)-y*Math.sin(l*R),h[1]-x*Math.sin(l*R)-y*Math.cos(l*R)];
const rund=(x,y,w,h,r,f,l=4)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();if(l){c.strokeStyle=F.linie;c.lineWidth=l;c.stroke()}};
function stange(x,y,u,v,b=13){const l=Math.hypot(u-x,v-y),n=[-(v-y)/l*b/2,(u-x)/l*b/2];eck([[x+n[0],y+n[1]],[u+n[0],v+n[1]],[u-n[0],v-n[1]],[x-n[0],y-n[1]]],F.stahl,F.linie,3);c.strokeStyle=F.stahlS;c.lineWidth=b*.28;c.beginPath();c.moveTo(x-n[0]*.5,y-n[1]*.5);c.lineTo(u-n[0]*.5,v-n[1]*.5);c.stroke()}
// Technogym-Art: runde Säule mit Fenster, Platten zum Stecken
function turm(x,y,hub,u=0){const o=y-u;y=0;rund(x+34,o+58,126,458-o,26,F.stahl);rund(x+138,o+66,14,440-o,7,F.stahlS,0);rund(x+52,o+82,82,410-o,12,'#22252a',3);c.save();c.beginPath();c.roundRect(x+54,o+84,78,406-o,10);c.clip();
 for(const k of[72,114]){c.strokeStyle='#aab0b6';c.lineWidth=4;c.beginPath();c.moveTo(x+k,o+84);c.lineTo(x+k,y+492);c.stroke()}c.strokeStyle='#e8e8e8';c.lineWidth=3;c.beginPath();c.moveTo(x+93,o+84);c.lineTo(x+93,y+330-hub);c.stroke();
 for(let i=0;i<12;i++){const auf=i<5,k=y+322+i*14-(auf?hub:0);eck([[x+59,k],[x+127,k],[x+127,k+12.5],[x+59,k+12.5]],auf?'#8b929a':'#555b62',F.linie,2);if(i===4)kreis(x+93,k+6,4,'#ff8a57',F.linie,1.6)}c.restore();rund(x+26,y+502,142,18,9,F.stahl)}
const rolle=o=>{kreis(...o,18,F.polster,F.linie,4);kreis(...o,11,F.polsterL,null);kreis(...o,4.5,F.stahl,F.linie,1.8)};
const rel=(h,z)=>{c.save();c.translate(...h);z();c.restore()};
const hantel=(x,y,w,g=1)=>{c.save();c.translate(x,y);c.rotate(w*R);rund(-22*g,-4,44*g,8,3,F.stahl,2.6);for(const s of[1,-1]){rund(s*24*g-8*g,-20*g,16*g,40*g,5,'#555b62',3.6);rund(s*36*g-5*g,-14*g,10*g,28*g,4,'#474c53',3)}c.restore()};
const scheibe2=(x,y)=>{kreis(x,y,21,'#555b62',F.linie,4);kreis(x,y,14,'#474c53',F.linie,2);kreis(x,y,5,F.stahl,F.linie,2)};
const scheibe=(x,y,r=46)=>{kreis(x,y,r,'#555b62',F.linie,4.4);kreis(x,y,r*.74,'#474c53',F.linie,2);kreis(x,y,r*.17,F.stahl,F.linie,3)};
const seil=(...p)=>{for(const[w,f]of[[6,F.linie],[2.8,'#e8e8e8']]){c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}};
const polster=(x,y,l,b,w)=>{c.save();c.translate(x,y);c.rotate(w*R);rund(-l/2,-b/2,l,b,Math.min(10,b*.42),F.polster,4);c.strokeStyle=F.polsterL;c.lineWidth=2.6;c.beginPath();c.moveTo(-l/2+12,-b/2+7);c.lineTo(l/2-12,-b/2+7);c.stroke();c.restore()};
const boden=(x,w)=>{c.fillStyle='#ffffff12';c.beginPath();c.ellipse(x,520,w,13,0,0,7);c.fill()};
return{F,R,beinZu,ort,rund,stange,turm,rolle,boden,strich,hose,form,zug,eck,kreis,glied,bein,arm,armP,knick,rumpf,vorne,frontal,rel,hantel,scheibe,scheibe2,seil,polster,mix,set M(x){M=x},set ctx(x){c=x}};
})();
