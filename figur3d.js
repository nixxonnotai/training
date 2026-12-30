'use strict';
// Drehbares Männchen: dieselben Umrisse und Striche wie in puppe.js, aber rundum als Körper gebaut.
// Bewegungen und Geräte stehen in bewegung3d.js. Maße wie dort: x nach vorn, y nach unten (Boden 520), z zur rechten Körperseite. Zeichnet mit WebGL, ohne Bibliothek.
const Figur3=(()=>{
const R=Math.PI/180,TAU=Math.PI*2,hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
// Farbe, dazu wie dunkel die abgewandte Seite wird
const F={haut:['#e2e2e2',.84],hose:['#6b6b6b',.78],stahl:['#c9ccd0',.72],dunkel:['#8d9197',.75],polster:['#454a50',.74],polsterL:['#6d737a',.8],platte:['#8b929a',.7],platteU:['#555b62',.72],scheibe:['#555b62',.74],scheibeI:['#474c53',.78],pin:['#ff8a57',.85],seil:['#e8e8e8',.9]};
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],
 kreuz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},mi=(a,b,t)=>a+(b-a)*t;
const kette=(l,t)=>{const n=l.length,k=Math.min(n-2,Math.floor(t)),f=t-k,g=i=>l[Math.max(0,Math.min(n-1,i))],[a,b,c,d]=[g(k-1),g(k),g(k+1),g(k+2)];return b.map((_,i)=>.5*(2*b[i]+(c[i]-a[i])*f+(2*a[i]-5*b[i]+4*c[i]-d[i])*f*f+(3*b[i]-a[i]-3*c[i]+d[i])*f*f*f))};

/* ---------- Formen: Schnitte [Länge, vorn, hinten, außen, innen], hinten und innen als negative Werte ---------- */
const BEIN=[[-6,12,-34,14,-14],[25,26,-37,24,-20],[60,35,-35,27,-23],[95,32,-31,28,-23],[120,26,-26,24,-20],[138,23,-21,22,-20],[152,24,-19,21,-17],[166,22,-21,22,-18],[185,20,-28,26,-21],[205,19,-33,25,-20],[230,17,-29,18,-14.5],[255,13,-18,13,-11],[275,12,-12,11,-11],[292,11,-11,11,-10]],
 ARM=[[-19,6,-6,8,-8],[-14,16,-17,16,-12],[-4,25,-26,23,-16],[16,29,-30,29,-20],[42,23,-24,25,-19],[66,22,-21,21,-18],[88,17,-17,17,-15],[100,15,-16,17,-15],[116,19,-17,20,-17],[136,17,-14,17,-14],[160,12,-11,12,-10],[190,9,-9,8.5,-8]],
 RUMPF=[[20,35,-39,43,-43],[37,35,-37,43,-43],[52,34,-33,44,-44],[72,33,-34,50,-50],[96,34,-39,57,-57],[112,40,-45,61,-61],[127,45,-47,64,-64],[141,44,-46,64,-64],[153,37,-42,60,-60],[162,28,-36,44,-44],[170,19,-30,26,-26],[178,13,-24,18,-18]],
 HALS=[[150,14,-24,19,-19],[172,13,-26,18.5,-18.5],[184,13,-22.5,17.5,-17.5],[196,14,-20,18,-18],[212,14,-20,18,-18]],
 KOPF=[[181,24,14,4,-4],[183.5,29,6,8.5,-8.5],[188,32.5,-1,13,-13],[194,34,-9,18,-18],[202,35,-17,22,-22],[212,35.5,-23.5,26,-26],[224,36.5,-26.5,28.6,-28.6],[236,36,-25.5,28.4,-28.4],[246,31.5,-21,24,-24],[254,23,-14,17,-17],[259,14,-6,9.5,-9.5],[261,8,0,4,-4]],
 // Fuß läuft von der Ferse nach vorn: [vorn/hinten, Sohle, Rist, außen, innen]
 FUSS=[[-20,27,16,6,-6],[-15,31.5,3,11,-10.5],[-5,33,-8,13.5,-12],[8,32.5,-9,14,-12.5],[20,31,1,14.5,-12.5],[34,29.5,9.5,16.5,-13.5],[50,30.5,15,18.5,-15.5],[62,32.5,18.5,17.5,-15.5],[70,32.5,22,13,-13],[74,30,25.5,6.5,-8]],
 // Hosenbein rund um den Oberschenkel, Becken entlang des Rumpfs
 HOSE=[[-22,22,-28,20,-20],[-6,34,-42,34,-26],[14,39,-46,39,-27],[40,41,-45.5,39,-26.5],[69,41.5,-42,37,-27]],
 BECKEN=[[-44,20,-28,30,-30],[-30,31,-42,45,-45],[-10,37,-45,51,-51],[12,38,-44,49,-49],[38,37,-40,45,-45]];
/* ---------- Striche und Muskeln. s = von der Seite gesehen, v = von vorn, h = von hinten; Zahlen aus puppe.js ---------- */
const MAL={
 bein:{f:BEIN,q:2,
  s:[[[60,19],[95,18],[124,15]],[[78,-3],[108,-4],[130,1],[139,9]],[[143,20],[150,10],[162,8]],[[92,-20],[116,-17],[134,-15]],[[172,-3],[196,-6],[214,-14]],[[232,-15],[246,-10],[266,-8]],[[186,12],[210,10],[232,9]],[[160,-14],[170,-18],[180,-20]]],
  i:[[[66,-6],[96,-8],[124,-4]],[[92,-22],[116,-18],[134,-14]],[[176,2],[200,0],[226,2]],[[172,-10],[196,-14],[220,-16]],[[143,16],[150,8],[160,6]]],
  v:[[[98,-6],[116,-14],[131,-10]],[[82,0],[100,4],[118,3]],[[138,-10],[148,-12],[157,-7]],[[160,-3],[165,2],[164,8]],[[176,-6],[200,-5],[222,-3]],[[274,-6],[279,-9],[284,-6]]],
  h:[[[96,2],[116,4],[136,2]],[[146,-10],[151,0],[146,10]],[[166,1],[190,1],[212,0]],[[206,14],[222,8],[236,2]],[[206,-13],[220,-8],[234,-2]],[[244,0],[262,1],[280,0]]],
  // Muskel als Rand in [Länge, Winkel], 0 = vorn, 90 = außen, 180 = hinten, 270 = innen
  m:{bb:[[50,130],[80,119],[118,113],[150,118],[152,150],[138,180],[152,212],[126,238],[88,242],[50,232]],wa:[[163,122],[182,104],[206,98],[232,108],[256,150],[256,210],[232,250],[206,262],[182,255],[163,238]],
   ad:[[44,-56],[72,-50],[100,-56],[124,-78],[118,-108],[90,-122],[60,-126],[44,-122]],sc:[[165,20],[186,28],[214,30],[246,25],[262,0],[246,-10],[210,-8],[180,-6]],qu:[[52,100],[72,99],[92,99],[112,95],[128,82],[138,58],[142,20],[141,-18],[133,-42],[116,-50],[96,-44],[74,-34],[52,-28]]}},
 arm:{f:ARM,q:2,
  s:[[[10,24],[30,16],[46,3]],[[48,2],[38,-6],[28,-16]],[[52,4],[70,3],[86,6]],[[60,-12],[76,-9],[90,-8]],[[96,10],[102,3],[104,-4]],[[112,10],[132,6],[150,4]],[[114,-6],[130,-6],[146,-3]],[[4,4],[14,2],[22,4]]],
  i:[[[46,10],[66,4],[86,4]],[[98,8],[104,0],[102,-8]],[[114,6],[132,4],[152,2]]],
  v:[[[62,-7],[76,-8],[88,-5]],[[98,-6],[104,0],[102,6]],[[114,-8],[130,-7],[146,-4]]],
  h:[[[50,8],[66,4],[82,6]],[[58,-7],[72,-5],[86,-4]],[[94,-6],[99,0],[94,6]],[[116,4],[134,3],[152,2]]],
  m:{ss:[[-16,70],[-6,42],[22,42],[46,64],[61,90],[46,118],[22,136],[-6,136],[-16,110]],vs:[[-14,-30],[4,-38],[24,-26],[44,8],[57,42],[46,66],[24,48],[4,44],[-14,46]],hs:[[-14,132],[4,130],[24,130],[46,116],[60,112],[48,165],[26,206],[4,216],[-14,205]],
   bi:[[36,-46],[52,-66],[72,-68],[92,-48],[99,0],[92,44],[72,60],[52,48],[40,18]],tr:[[36,136],[52,114],[74,108],[92,124],[99,160],[99,200],[88,230],[66,245],[46,236],[34,190]],ua:[[101,58],[116,86],[138,82],[160,52],[162,0],[150,-42],[118,-62],[102,-32]]}},
 rumpf:{f:RUMPF,q:2.35,sp:1,
  v:[[[9,158],[26,159],[46,155]],[[5,88],[15,85],[27,89]],[[5,71],[15,68],[26,72]],[[6,54],[15,52],[23,55]],[[34,93],[31,78],[32,62],[27,46]],[[53,90],[45,86],[40,78]],[[48,73],[42,69],[38,61]],[[41,50],[36,44],[29,40]],[[7,147],[17,151],[29,150]],[[42,120],[49,127],[53,136]]],
  dick:[[[2,109],[11,103],[26,102],[42,106],[52,112],[58,121]]],
  mitte:[[[0,148],[0,130],[0,110]],[[0,96],[0,82],[0,66]],[[-3,50],[0,47],[3,50]]],
  h:[[[14,164],[24,159],[34,152]],[[48,146],[34,136],[18,134]],[[50,128],[36,118],[20,120]],[[56,112],[44,100],[36,84]],[[46,82],[32,68],[16,58]],[[8,120],[10,104],[7,90]],[[7,80],[9,64],[7,48]],[[36,54],[30,48],[27,41]],[[22,150],[28,142],[27,132]]],
  hm:[[[0,168],[0,120],[0,40]]],
  s:[[[-34,96],[-26,86],[-24,74]],[[-14,42],[-4,36],[4,38]],[[12,108],[4,100],[2,88]],[[2,88],[-5,80],[-7,71]],[[0,71],[-8,63],[-10,54]]],
  // Rumpf: Ränder in [zur Seite, hoch] von vorn (v) oder hinten (h), beide Hälften
  mv:{br:[[2,146],[24,153],[46,153],[57,142],[59,126],[50,111],[28,102],[12,103],[2,110]],bh:[[2,98],[28,95],[31,74],[26,44],[2,42]],la:[[60.5,116],[56,94],[49,71],[41,78],[46,100]],sb:[[56,95],[49,71],[43,45],[30,42],[33,64],[34,88]]},
  mh:{or:[[1,176],[14,170],[34,157],[52,146],[50,126],[30,118],[14,108],[1,96]],la:[[62,118],[56.5,95],[48,71],[34,56],[14,51],[4,72],[14,98],[34,111],[50,125]],ur:[[2,57],[14,51],[20,36],[2,33]]}},
 hals:{f:HALS,q:2,sp:1,s:[[[9,172],[2,184],[-6,194]]],v:[[[14,184],[9,172],[4,162]]]},
 kopf:{f:KOPF,q:2.15,sp:1,dick:[[[6,218],[13,217],[21.5,221]]],mitte:[[[-7,193],[0,192],[7,193]]],s:[[[21,187],[12,193],[6,203]]],v:[[[3.5,213],[5,205],[1,201.5]]],hm:[[[-12,204],[0,200],[12,204]]]},
 fuss:{f:FUSS,q:2.3,quer:1,oben:[[[73,-5],[66,-5.5],[60,-6]],[[74,1],[66,.5],[60,0]],[[73,6.5],[65,6],[59,5]],[[70,11.5],[63,10.5],[57,9]]],s:[[[-3,5],[3,12],[9,14]],[[16,12],[28,16],[40,22]]]},
 hose:{f:HOSE,q:2.1,saum:[69.6],s:[[[64,33],[54,27],[46,15]],[[60,-33],[49,-29],[40,-19]],[[14,26],[27,20],[34,9]],[[64,4],[54,0],[46,-8]]],v:[[[66,16],[54,14],[42,18]],[[64,-14],[52,-12],[40,-16]],[[8,14],[20,10],[30,14]]],h:[[[64,12],[52,9],[42,13]],[[62,-12],[50,-8],[40,-10]]],
  m:{po:[[-22,118],[6,106],[36,118],[52,145],[55,185],[46,215],[14,226],[-22,220]],bb:[[56,150],[70,135],[70,228],[56,212]],qu:[[34,60],[70,75],[70,-28],[34,-15]],ad:[[2,-52],[34,-46],[70,-46],[70,-122],[34,-128],[2,-122]],ab:[[-16,60],[10,52],[30,84],[12,112],[-16,118]]}},
 becken:{f:BECKEN,q:2.3,sp:1,saum:[37,24],s:[[[-10,4],[-4,-6],[2,-12]]],v:[[[41,2],[34,-4],[28,-12]]],mitte:[[[0,22],[2,2],[0,-30]]],hm:[[[0,22],[0,0],[0,-40]]],h:[[[10,-24],[22,-20],[34,-22]]],mh:{po:[[4,14],[24,19],[42,10],[49,-12],[44,-32],[26,-40],[8,-30],[2,-6]]}},
 band:{f:[[163,13.5,-13,13.5,-12.5],[183,12,-11.5,12,-11]],q:2,saum:[164,182.4],s:[[[168,8],[172,0],[178,-8]]],v:[[[168,-7],[173,0],[178,6]]],h:[[[168,-7],[173,0],[178,6]]]}};

const hoch=(x,q)=>Math.sign(x)*Math.pow(Math.abs(x),2/q);
function schnitt(t,u){const f=t.f;let i=0;while(i<f.length-2&&u>f[i+1][0])i++;const x=Math.max(0,Math.min(1,(u-f[i][0])/(f[i+1][0]-f[i][0])));return kette(f,i+x)}
// Punkt der Oberfläche: u Länge, w Winkel -> [vorn/hinten, außen/innen]
const nase=(u,z)=>u>199&&u<219?(u>205.5?Math.min(1,(219-u)/13.5):(u-199)/6.5)*8*Math.exp(-((z/4.6)**2)):0;
function rand(t,u,w){const s=schnitt(t,u),a=(s[1]+s[2])/2,b=(s[1]-s[2])/2,c=(s[3]+s[4])/2,d=(s[3]-s[4])/2,z=c+hoch(Math.sin(w),t.q)*d;return[a+hoch(Math.cos(w),t.q)*b+(t===MAL.kopf&&Math.cos(w)>0?nase(u,z):0),z]}
// Winkel zu einem Punkt, den man von einer Seite aus sieht
function winkel(t,u,v,von){const s=schnitt(t,u),q=t.q/2,k=von==='s'||von==='i'?(v-(s[1]+s[2])/2)/((s[1]-s[2])/2):(v-(s[3]+s[4])/2)/((s[3]-s[4])/2),h=Math.sign(k)*Math.pow(Math.min(.995,Math.abs(k)),q);
 return von==='s'?Math.acos(h):von==='i'?-Math.acos(h):von==='h'?Math.PI-Math.asin(h):Math.asin(h)}

/* ---------- Alle Striche liegen in einem Bild: rot = Tusche, grün = Hauptmuskel, blau = stark beteiligt ---------- */
const GR=2048,PLATZ={bein:[8,8,700,960],rumpf:[724,8,1000,620],arm:[8,984,620,780],kopf:[644,984,560,400],fuss:[1220,984,560,420],hose:[724,644,620,320],becken:[1360,644,660,320],hals:[1740,8,290,200],band:[1740,220,290,120]};
function tusche(haupt,mit){const k=document.createElement('canvas');k.width=k.height=GR;const c=k.getContext('2d');c.fillStyle='#000';c.fillRect(0,0,GR,GR);c.globalCompositeOperation='lighter';
 for(const n in PLATZ){const t=MAL[n],[X,Y,W,H]=PLATZ[n],u0=t.f[0][0],u1=t.f[t.f.length-1][0],px=w=>X+(w/TAU+.5)*W,py=u=>Y+(u-u0)/(u1-u0)*H;c.save();c.beginPath();c.rect(X-6,Y-6,W+12,H+12);c.clip();
  const rund=(l,z)=>{const g=[];for(let i=0;i<l.length-1;i++)for(let j=0;j<z;j++)g.push(kette(l,i+j/z));g.push(l[l.length-1]);return g};
  for(const[liste,farbe]of[[mit,'#00f'],[haupt,'#0f0']])for(const m of liste){c.fillStyle=farbe;const f=l=>{for(const d of[-TAU,0,TAU]){c.beginPath();l.forEach((p,i)=>c[i?'lineTo':'moveTo'](px(p[1]+d),py(p[0])));c.fill()}},zu=l=>rund([...l,l[0]],12);
   if(t.m?.[m])f(zu(t.m[m]).map(p=>[p[0],p[1]*R]));for(const[k,von]of[['mv','v'],['mh','h']])if(t[k]?.[m])for(const s of[1,-1]){let v=null;f(zu(t[k][m]).map(p=>{let w=winkel(t,p[1],s*p[0],von);if(v!==null)w+=TAU*Math.round((v-w)/TAU);v=w;return[p[1],w]}))}}
  const st=(l,von,dick)=>{const z=rund(l,40),N=z.length;c.fillStyle='#f00';z.forEach((p,i)=>{const u=t.sp&&!'si'.includes(von)?p[1]:t.sp?p[1]:p[0],v=t.sp?p[0]:p[1],w=winkel(t,u,v,von),e=.02,a=rand(t,u,w-e),b=rand(t,u,w+e),me=Math.max(6,Math.hypot(a[0]-b[0],a[1]-b[1])/(2*e)),r=dick/2*Math.pow(Math.sin(Math.PI*(.06+.9*i/(N-1))),.7);
    for(const d of[-TAU,0,TAU]){const x=px(w+d);if(x<X-40||x>X+W+40)continue;c.beginPath();c.ellipse(x,py(u),r/me/TAU*W,r/(u1-u0)*H,0,0,7);c.fill()}})};
  const sp=l=>[l,l.map(q=>[-q[0],q[1]])];
  if(!t.quer){for(const von of'sivh')for(const l of t[von]||[]){if(t.sp){if(von==='s'){st(l,'s',2.8);st(l,'i',2.8)}else sp(l).forEach(x=>st(x,von,2.9))}else st(l,von,2.9)}
   for(const l of t.dick||[])sp(l).forEach(x=>st(x,'v',n==='kopf'?4.4:4));for(const l of t.mitte||[])st(l,'v',2.9);for(const l of t.hm||[])st(l,'h',3)}
  // Fuß: Länge läuft nach vorn, Winkel 180 = Rist
  else{for(const l of t.oben)st(l,'h',2.3);for(const l of t.s){st(l,'s',2.4);st(l,'i',2.4)}}
  for(const u of t.saum||[]){c.fillStyle='#f00';const b=n==='hose'?2.4:u>60?3.4:n==='becken'&&u<30?2.2:3.2;c.fillRect(X-6,py(u)-b/2/(u1-u0)*H,W+12,b/(u1-u0)*H)}
  c.restore()}
 return k}

/* ---------- Netz: ein großer Puffer, bewegte Teile werden jedes Bild neu gerechnet ---------- */
const FE=13;
function netz(){const N0={gruppe:0},T=[];let nV=0,nI=0;const idx=[];let D=null;
 // Gitter mit n Zeilen und m Spalten; f(i,j) gibt den Punkt
 function gitter(n,m,farbe,uv,f,opt={}){const t={...opt,o:nV,n,m,f,farbe,uv,i0:idx.length,gr:N0.gruppe};T.push(t);const P=f(),q3=[0,(m-1)>>2,(m-1)>>1,(m-1)*3>>2];let wahl=0;
  // Wo ist außen? Neun Schnitte stimmen ab, weil ein stark gebeugtes Gelenk innen überlappt
  for(let h=1;h<10;h++){const k=Math.min(n-2,Math.max(1,Math.round(h/10*(n-1)))),ma=[0,0,0];for(let j=0;j<m-1;j++){const x=P(k,j);for(let i=0;i<3;i++)ma[i]+=x[i]/(m-1)}for(const j of q3){const du=sub(P(k+1,j),P(k-1,j)),dj=sub(P(k,j+1),P(k,j?j-1:m-2)),nn=kreuz(du,dj),r=sub(P(k,j),ma);wahl+=Math.sign(nn[0]*r[0]+nn[1]*r[1]+nn[2]*r[2])}}t.v=wahl<0?-1:1;
  // y wird beim Schreiben gespiegelt, das dreht den Umlauf
  for(let i=0;i<n-1;i++)for(let j=0;j<m-1;j++){const q=nV+i*m+j,x=[q,q+1,q+m,q+1,q+m+1,q+m];if(t.v<0)x.reverse();idx.push(...x)}nV+=n*m;t.i1=idx.length;return t}
 function rechne(t){const{n,m,o,v}=t,P=t.f(),p=new Float32Array(n*m*3);for(let i=0;i<n;i++)for(let j=0;j<m;j++)p.set(P(i,j),(i*m+j)*3);
  const g=(i,j)=>(i*m+j)*3;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=g(Math.min(n-1,i+1),j),b=g(Math.max(0,i-1),j),c=g(i,j<m-1?j+1:1),d=g(i,j?j-1:m-2);
   let x=(p[a+1]-p[b+1])*(p[c+2]-p[d+2])-(p[a+2]-p[b+2])*(p[c+1]-p[d+1]),y=(p[a+2]-p[b+2])*(p[c]-p[d])-(p[a]-p[b])*(p[c+2]-p[d+2]),z=(p[a]-p[b])*(p[c+1]-p[d+1])-(p[a+1]-p[b+1])*(p[c]-p[d]),l=Math.hypot(x,y,z);
   // Pole: nach außen entlang der Achse
   if(l<1e-4){const e=i?g(i-1,j):g(i+1,j),mm=[0,0,0];for(let s=0;s<m-1;s++){const h=i?g(i-1,s):g(i+1,s);for(let r=0;r<3;r++)mm[r]+=p[h+r]/(m-1)}const q=g(i,j);x=(p[q]-mm[0])*v;y=(p[q+1]-mm[1])*v;z=(p[q+2]-mm[2])*v;l=Math.hypot(x,y,z)||1}
   if(P.n){const e=P.n(i,j);x=e[0]*v;y=e[1]*v;z=e[2]*v;l=1}
   const w=(o+i*m+j)*FE,q=g(i,j);D[w]=p[q];D[w+1]=520-p[q+1];D[w+2]=p[q+2];D[w+3]=x/l*v;D[w+4]=-y/l*v;D[w+5]=z/l*v}}
 function fest(){D=new Float32Array(nV*FE);for(const t of T){const c=hex(t.farbe[0]);for(let i=0;i<t.n;i++)for(let j=0;j<t.m;j++){const w=(t.o+i*t.m+j)*FE,[a,b]=t.uv?t.uv(i,j):[.998,.998];D[w+6]=a;D[w+7]=b;D.set(c,w+8);D[w+11]=t.farbe[1];D[w+12]=t.rand??1}rechne(t)}const g=[0,1,2].map(k=>T.filter(t=>t.gr===k).flatMap(t=>idx.slice(t.i0,t.i1)));return{D,idx:new Uint32Array(g.flat()),T,gruppen:[[0,g[0].length],[g[0].length,g[1].length],[g[0].length+g[1].length,g[2].length]]}}
 return Object.assign(N0,{gitter,rechne,fest,T})}

/* ---------- Bauteile ---------- */
function werk(N){
 // Körperteil: karte() liefert für Länge, vorn, außen den Ort im Raum
 const teil=(name,farbe,zeilen,spalten,karte,opt={})=>{const t=MAL[name],[X,Y,W,H]=PLATZ[name],u0=t.f[0][0],u1=t.f[t.f.length-1][0],r=[];
  // Zeilen gleichmäßig, dazu je ein Pol als Deckel
  for(let i=0;i<zeilen;i++)r.push(mi(u0,u1,i/(zeilen-1)));const n=zeilen+4,gr=[];for(let i=0;i<zeilen;i++)for(let j=0;j<spalten;j++)gr.push(rand(t,r[i],(j/(spalten-1)-.5)*TAU));
  const mitte=i=>{const s=schnitt(t,r[i]);return[(s[1]+s[2])/2,(s[3]+s[4])/2]},M0=mitte(0),M1=mitte(zeilen-1),de=opt.deckel??2;
  return N.gitter(n,spalten,farbe,(i,j)=>{const k=Math.max(0,Math.min(zeilen-1,i-2));return[(X+j/(spalten-1)*W)/GR,(Y+k/(zeilen-1)*H)/GR]},()=>{const k=karte();return(i,j)=>{
   if(i<2||i>zeilen+1){const a=i<2,m=a?M0:M1,q=gr[(a?0:zeilen-1)*spalten+j],h=a?(i?.8:0):(i===zeilen+2?.8:0),u=a?u0-(i?de*.7:de):u1+(i===zeilen+2?de*.7:de);return k(u,m[0]+(q[0]-m[0])*h,m[1]+(q[1]-m[1])*h)}
   const q=gr[(i-2)*spalten+j];return k(r[i-2],q[0],q[1])}},opt)};
 // Balken mit runden Kanten von p nach q; breite entlang z (oder a), dicke quer dazu
 const balken=(p,q,breite,dicke,farbe,o={})=>{const r=Math.min(o.r??4,breite/2-.01,dicke/2-.01),ring=[];for(let e=0;e<4;e++)for(let s=0;s<=5;s++){const w=(e+s/5)*Math.PI/2;ring.push([Math.cos(w),Math.sin(w),[1,-1,-1,1][e],[1,1,-1,-1][e]])}ring.push(ring[0]);
  const st=[];for(let i=0;i<=5;i++){const w=i/5*Math.PI/2;st.push([-1,Math.cos(w),Math.sin(w)])}const en=[[0,null],...st.map(s=>[0,s]),...st.slice().reverse().map(s=>[1,s]),[1,null]];
  return N.gitter(en.length,ring.length,farbe,null,()=>{const A=typeof p==='function'?p():p,B=typeof q==='function'?q():q,d=norm(sub(B,A)),a=o.a?(typeof o.a==='function'?o.a():o.a):Math.abs(d[2])>.9?[1,0,0]:[0,0,1],b=norm(kreuz(d,a)),a2=kreuz(b,d);const f=(i,j)=>{const[e,s]=en[i],g=ring[j],E=e?B:A,v=e?1:-1;
   if(!s)return add(E,d,0);const k=s[2],l=v*(-r+r*s[1]),x=g[2]*(breite/2-r)+g[0]*r*k,y=g[3]*(dicke/2-r)+g[1]*r*k;return add(add(add(E,d,l),a2,x),b,y)};f.n=(i,j)=>{const[e,s]=en[i],v=e?1:-1,g=ring[j];return s?add(add(d.map(q=>q*v*s[1]),a2,g[0]*s[2]),b,g[1]*s[2]):d.map(q=>q*v)};return f},o)};
 const rohr=(p,q,r,farbe,o={})=>balken(p,q,r*2,r*2,farbe,{...o,r:o.kante??r*.999});
 // Walze entlang p-q, flache Enden mit kleiner Rundung
 const walze=(p,q,r,farbe,o={})=>{const k=o.kante??3,pr=[[0,0,0],[0,r-k,0]];for(let i=1;i<=4;i++){const w=i/4*Math.PI/2;pr.push([0,r-k+Math.sin(w)*k,k-Math.cos(w)*k])}const al=[...pr,...pr.slice().reverse().map(x=>[1,x[1],-x[2]])];
  return N.gitter(al.length,29,farbe,null,()=>{const A=typeof p==='function'?p():p,B=typeof q==='function'?q():q,d=norm(sub(B,A)),h=Math.abs(d[2])>.9?[1,0,0]:[0,0,1],a=norm(kreuz(d,h)),b=kreuz(d,a);return(i,j)=>{const[e,x,l]=al[i],w=j/28*TAU;return add(add(add(e?B:A,d,l),a,Math.cos(w)*x),b,Math.sin(w)*x)}},o)};
 // Schlauch durch mehrere Punkte (Finger, Seile)
 const schlauch=(pkt,r,farbe,o={})=>{const n=o.n??12;return N.gitter(n+7,13,farbe,null,()=>{const l=pkt(),c=[],K=l.length-1;for(let i=0;i<=n;i++){const t=i/n*K,x=kette(l,Math.min(t,K-1e-6));c.push(x)}
   const ax=o.achse?o.achse():[0,0,1];return(i,j)=>{const e=i<3?0:i>n+3?n:Math.min(n,i-3),h=i<3?[0,.6,.9][i]:i>n+3?[.9,.6,0][Math.min(2,i-n-4)]:1,g=i<3?[-1,-.8,-.43][i]*r:i>n+3?[.43,.8,1][Math.min(2,i-n-4)]*r:0,d=norm(sub(c[Math.min(n,e+1)],c[Math.max(0,e-1)])),a=norm(kreuz(d,ax)),b=kreuz(d,a),w=j/12*TAU;return add(add(add(c[e],d,g),a,Math.cos(w)*r*h),b,Math.sin(w)*r*h)}},o)};
 return{teil,balken,rohr,walze,schlauch,gruppe(x){N.gruppe=x}}}

/* ---------- Haltung: alles für die rechte Seite, links wird an z gespiegelt ---------- */
// Bein: H Hüfte, a Richtung, th Kniebeugung, psi = Bein nach außen gedreht, sp = wie weit die Knie auseinandergehen
function beinKarte(H,b,s=1){const k=150,B=26,ds=1.25,m=[],{a,th,psi=0,sp=.04}=b,cp=Math.cos(psi*R),si=Math.sin(psi*R);let x=0,y=H[1];const w=u=>(a+th*Math.max(0,Math.min(1,(u-k+B)/(2*B))))*R;for(let i=0;i<=300;i++){m.push([x,y]);const q=w((i+.5)*ds);x+=Math.cos(q)*ds;y+=Math.sin(q)*ds}
 const f=(u,v,z)=>{const q=w(u);let X,Y;if(u<=0){X=Math.cos(a*R)*u;Y=H[1]+Math.sin(a*R)*u}else{const i=Math.min(299,Math.floor(u/ds)),t=u/ds-i;X=mi(m[i][0],m[i+1][0],t);Y=mi(m[i][1],m[i+1][1],t)}X+=Math.sin(q)*v;z+=Math.max(0,Math.min(u,150))*sp;return[H[0]+X*cp-z*si,Y-Math.cos(q)*v,s*(26+X*si+z*cp)]};f.w=w;return f}
// Bein mit festem Knöchel im Raum: A = [x,y,z], kn = Knie zeigt so viele Grad nach außen, q = Neigung der Sohle (90 = flach), fy = Fuß nach außen gedreht
function beinFest(H,b,s=1){const l1=150,l2=136,B=26,n=300,ds=1.25,h=[H[0],H[1],26],v=sub(b.A,h),d=Math.max(70,Math.min(l1+l2-1,Math.hypot(...v))),r=norm(v),kn=(b.kn??8)*R,ho=b.ho||0,po=[Math.cos(kn)*Math.cos(ho*R),-Math.sin(ho*R),Math.sin(kn)*Math.cos(ho*R)],q=norm(add(po,r,-(po[0]*r[0]+po[1]*r[1]+po[2]*r[2]))),c=(l1*l1+d*d-l2*l2)/(2*l1*d),K=add(add(h,r,l1*c),q,l1*Math.sqrt(Math.max(0,1-c*c))),d1=norm(sub(K,h)),d2=norm(sub(add(h,r,d),K)),vo=norm(add(q,d1,-(q[0]*d1[0]+q[1]*d1[1]+q[2]*d1[2]))),o=kreuz(d1,vo).map(x=>-x),be=Math.acos(Math.max(-1,Math.min(1,d1[0]*d2[0]+d1[1]*d2[1]+d1[2]*d2[2])));
 const w=u=>be*Math.max(0,Math.min(1,(u-l1+B)/(2*B))),dir=a=>add(d1.map(x=>x*Math.cos(a)),vo,-Math.sin(a)),fr=a=>add(vo.map(x=>x*Math.cos(a)),d1,Math.sin(a)),m=[];let p=h;for(let i=0;i<=n;i++){m.push(p);p=add(p,dir(w((i+.5)*ds)),ds)}
 const g=(u,x,z)=>{const a=w(u);let c;if(u<=0)c=add(h,d1,u);else{const i=Math.min(n-1,Math.floor(u/ds)),t=u/ds-i;c=[0,1,2].map(k=>mi(m[i][k],m[i+1][k],t))}const q=add(add(c,fr(a),x),o,z);return[q[0],q[1],q[2]*s]};g.fuss=[m[Math.round(284/ds)]];return g}
function fussKarte(H,b,s){if(b.A){const g=beinFest(H,b,1),o=g(284,0,0),y=(b.fy??(b.kn??8))*R,q=(b.q??90)*R,F=[Math.cos(y),0,Math.sin(y)],U=[F[0]*Math.cos(q),Math.sin(q),F[2]*Math.cos(q)],V=[F[0]*Math.sin(q),-Math.cos(q),F[2]*Math.sin(q)],Z=[-Math.sin(y),0,Math.cos(y)];return(v,u,z)=>{const v2=v-(v>40?(v-40)/34*Math.max(0,z+4)*.75:0),p=add(add(add(o,U,u),V,v2),Z,z);return[p[0],p[1],p[2]*s]}}
 const g=beinKarte(H,{...b},1),q=g.w(284)+b.fu*R,{psi=0,sp=.04}=b,cp=Math.cos(psi*R),si=Math.sin(psi*R),o=g(284,0,0);return(v,u,z)=>{const v2=v-(v>40?(v-40)/34*Math.max(0,z+4)*.75:0),X=Math.cos(q)*u+Math.sin(q)*v2,Y=Math.sin(q)*u-Math.cos(q)*v2;return[o[0]+X*cp-z*si,o[1]+Y,s*(o[2]+X*si+z*cp)]}}
// Knöchel steht fest: Winkel für Hüfte und Knie; q = Richtung der Fußsohle, 90 = flach
function beinZu(H,A,q=90,x={}){const dx=A[0]-H[0],dy=A[1]-H[1],l1=150,l2=136,cp=Math.cos((x.psi||0)*R),X=dx/cp,d=Math.min(l1+l2-1.5,Math.hypot(X,dy)),z=Math.atan2(dy,X),al=Math.acos((l1*l1+d*d-l2*l2)/(2*l1*d)),be=Math.acos((l1*l1+l2*l2-d*d)/(2*l1*l2)),a=(z-al)/R,th=180-be/R;return{a,th,fu:q-a-th,...x}}
// Arm {S,E,G,o,tw}: o = Außenseite, tw = Drehung des Unterarms
function armKarte(A,s=1){const{S,E,G,o,tw}=A,d1=norm(sub(E,S)),d2=norm(sub(G,E)),l1=100,b=20,n=160,ds=248/n,m=[],dir=u=>{const t=Math.max(0,Math.min(1,(u-l1+b)/(2*b))),w=t*A.beuge+(A.hk||0)*R*Math.max(0,Math.min(1,(u-180)/16)),f=kreuz(d1,o);return norm(add([0,0,0].map((_,i)=>d1[i]*Math.cos(w)),f,Math.sin(w)))};let p=S;for(let i=0;i<=n;i++){m.push(p);p=add(p,dir((i+.5)*ds),ds)}
 return(u,v,z)=>{const i=Math.max(0,Math.min(n-1,Math.floor(u/ds))),t=u/ds-i,c=[0,1,2].map(k=>mi(m[i][k],m[i+1][k],t)),d=dir(u),f=kreuz(d,o),h=Math.max(0,Math.min(1,(u-106)/72)),w=tw*h*h*(3-2*h),cw=Math.cos(w),sw=Math.sin(w),q=add(add(c,f,v*cw-z*sw),o,v*sw+z*cw);return[q[0],q[1],q[2]*s]}}
// Aus Schulter, Ellbogen und Richtung des Unterarms; griff = wohin der Daumen auf der Stange zeigt
function armAus(S,E,dir,pol,griff){const d1=norm(sub(E,S)),d2=norm(dir),E2=add(S,d1,100);let f=add(d2,d1,-(d2[0]*d1[0]+d2[1]*d1[1]+d2[2]*d1[2]));const l=Math.hypot(...f);if(l<.12||pol){f=pol.map(x=>-x);f=add(f,d1,-(f[0]*d1[0]+f[1]*d1[1]+f[2]*d1[2]))}
 const o=norm(kreuz(norm(f),d1)),f1=kreuz(d1,o),beuge=Math.atan2(d2[0]*f1[0]+d2[1]*f1[1]+d2[2]*f1[2],d2[0]*d1[0]+d2[1]*d1[1]+d2[2]*d1[2]),f2=kreuz(d2,o);let tw=0;if(griff){const p=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];tw=Math.atan2(p(griff,o),p(griff,f2))}
 return{S,E:E2,G:add(E2,d2,88),o,tw,beuge:Math.max(0,beuge)}}
// Hand greift den Punkt T; pol = wohin der Ellbogen zeigt
function armZu(S,T,pol,griff){const l1=100,l2=110,v=sub(T,S),d=Math.max(18,Math.min(l1+l2-.5,Math.hypot(...v))),n=norm(v),c=(l1*l1+d*d-l2*l2)/(2*l1*d),q=norm(add(pol,n,-(pol[0]*n[0]+pol[1]*n[1]+pol[2]*n[2]))),E=add(add(S,n,l1*c),q,l1*Math.sqrt(Math.max(0,1-c*c)));return armAus(S,E,sub(add(S,n,d),E),q,griff)}
// Rumpf: L = Neigung (negativ = nach vorn), kr = eingerollt, neig = zur Seite, dr = gedreht (nach rechts)
function rumpfKarte(H,L,x){if(!x||!(x.kr||x.neig||x.dr)){const s=Math.sin(L*R),k=Math.cos(L*R);return(y,x,z)=>[H[0]+x*k-y*s,H[1]-x*s-y*k,z]}
 const{kr=0,neig=0,dr=0}=x,t=(y,a,b)=>Math.max(0,Math.min(1,(y-a)/(b-a))),ax=y=>{const l=(L-kr*t(y,5,125))*R,n=neig*t(y,15,105)*R,u=[-Math.sin(l),-Math.cos(l),0],v=[Math.cos(l),-Math.sin(l),0];return{u:[u[0]*Math.cos(n),u[1]*Math.cos(n),Math.sin(n)],v,s:[-u[0]*Math.sin(n),-u[1]*Math.sin(n),Math.cos(n)]}},m=[];let p=[H[0],H[1],0];for(let i=0;i<=70;i++){m.push(p);p=add(p,ax(i*2+1).u,2)}
 return(y,x,z)=>{const i=Math.max(0,Math.min(70,y/2)),i0=Math.min(69,Math.floor(i)),a=ax(y),c=[0,1,2].map(k=>mi(m[i0][k],m[i0+1][k],i-i0)),d=dr*t(y,15,110)*R,X=x*Math.cos(d)-z*Math.sin(d),Z=z*Math.cos(d)+x*Math.sin(d);return add(add(add(c,a.u,y-i*2),a.v,X),a.s,Z)}}
// Alle Körperteile einer Haltung; p.welt dreht oder verschiebt den ganzen Körper
function karten(p){if(p.k)return p.k;const w=p.welt,um=f=>w?(a,b,c)=>w(f(a,b,c)):f,b=s=>s<0&&p.bein2||p.bein;return p.k={ru:um(rumpfKarte(p.H,p.L,p)),bein:s=>um((b(s).A?beinFest:beinKarte)(p.H,b(s),s)),fuss:s=>um(fussKarte(p.H,b(s),s)),arm:s=>um(armKarte(s<0&&p.arm2||p.arm,s))}}
// Schulter im Raum; hebt sich, wenn der Arm nach oben geht (0 bis 1)
const schulter=(H,L,heb=0,vor=0)=>rumpfKarte(H,L)(136+heb*11,-6+vor,61-heb*5);

/* ---------- Männchen: z.p = {H,L,bein,arm} ---------- */
const GRIFF=[211,0,-4];
function mann(W,z){const{teil,schlauch}=W,ru=()=>karten(z.p).ru;
 teil('rumpf',F.haut,56,73,ru);teil('hals',F.haut,16,41,ru);teil('kopf',F.haut,84,97,ru,{deckel:.6});teil('becken',F.hose,28,57,ru,{deckel:4});
 for(const s of[1,-1]){const g=()=>karten(z.p).bein(s),A=()=>karten(z.p).arm(s);
  teil('bein',F.haut,110,49,g);teil('hose',F.hose,34,49,g,{deckel:.5});teil('fuss',F.haut,48,41,()=>karten(z.p).fuss(s),{deckel:2.5});
  teil('arm',F.haut,84,41,A);teil('band',F.hose,8,33,A,{deckel:.4});
  // Faust: Handteller, vier Finger, Daumen
  const quer=()=>{const a=A();return sub(a(190,1,0),a(190,0,0))},st=(l,r,o)=>schlauch(()=>{const f=A();return l.map(x=>f(...x))},r,F.haut,o);
  st([[186,0,0],[195,0,1],[202,0,0]],11,{n:8,achse:quer});for(const v of[-9.5,9.5])st([[188,v*.4,1],[196,v*.9,2],[202,v,2]],7.6,{n:8});
  for(let i=0;i<4;i++){const v=-13+i*8.7;st([[203,v,5],[215,v,5.5],[220,v,-3],[215,v,-11],[206,v,-12.5]],4.15,{rand:.75,n:16,achse:quer})}
  st([[190,10,-1],[199,17,-6],[208,15,-14],[212,8,-17.5]],4.7,{rand:.7,n:12})}}

/* ---------- Zeichnen ---------- */
const VS=`attribute vec3 p,n;attribute vec2 t;attribute vec3 c;attribute vec2 k;uniform mat4 V,P;uniform float h;uniform vec2 g;varying vec3 N,C;varying vec2 T;varying float S;
void main(){vec4 q=V*vec4(p,1.);N=mat3(V)*n;C=c;T=t;S=k.x;gl_Position=P*q;if(h>0.){vec2 d=N.xy/max(length(N.xy),.001);gl_Position.xy+=d*h*k.y*2./g*gl_Position.w;vec4 z=P*(q-vec4(0.,0.,k.y<.99?.5:3.,0.));gl_Position.z=z.z/z.w*gl_Position.w;}}`,
FS=`precision highp float;uniform sampler2D m;uniform float h;uniform vec3 M,Q;uniform float o;varying vec3 N,C;varying vec2 T;varying float S;
void main(){if(h>0.){gl_FragColor=vec4(vec3(.086)*o,o);return;}vec4 x=texture2D(m,T);vec3 n=normalize(N);float l=dot(n,normalize(vec3(-.35,.75,.62))),s=mix(S,1.,smoothstep(-.02,.1,l));
vec3 f=mix(mix(C,Q,smoothstep(.35,.65,x.b)),M,smoothstep(.35,.65,x.g))*s;gl_FragColor=vec4(mix(f,vec3(.086),smoothstep(.12,.6,x.r))*o,o);}`;
const blickM=(auge,ziel)=>{const z=norm(sub(auge,ziel)),x=norm(kreuz([0,1,0],z)),y=kreuz(z,x),d=(a,b)=>-(a[0]*b[0]+a[1]*b[1]+a[2]*b[2]);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,d(x,auge),d(y,auge),d(z,auge),1])};
const misch=(a,b,t)=>{const p=hex(a),q=hex(b);return p.map((x,i)=>mi(x,q[i],t))};
const phase=s=>{s%=4.2;const t=s<1.2?s/1.2:s<1.7?1:s<3.8?1-(s-1.7)/2.1:0;return t*t*(3-2*t)};
// bau(W) legt Figur und Gerät an und gibt {setz(e), blick} zurück; e = Übung aus dem Katalog, k = Anspannung
function start(box,bau,e,k,opt={}){const cv=document.createElement('canvas');cv.setAttribute('role','img');cv.setAttribute('aria-label','Bewegung: '+e.n+', drehbar');
 const gl=cv.getContext('webgl',{antialias:true,alpha:true,preserveDrawingBuffer:!!opt.foto});if(!gl||!gl.getExtension('OES_element_index_uint'))return null;
 const N=netz(),z={},U=bau(werk(N),z),START=U.blick||[.42,.13];U.setz(0);const{D,idx,T,gruppen}=N.fest(),dyn=[],eck=[],turm=[0,1,2].map(()=>[[1e9,-1e9],[1e9,-1e9]]);
 // Einmal durchspielen: Was bewegt sich, wie weit reicht alles, wo steht der Turm
 {const alt=D.slice(),ri=[];for(let i=0;i<6;i++)for(let j=0;j<12;j++){const n=(-75+i*30)*R,w=j*30*R;ri.push([Math.cos(n)*Math.cos(w),Math.sin(n),Math.cos(n)*Math.sin(w),-1e9])}
  for(const s of[0,.25,.5,.75,1]){U.setz(s);for(const t of T)N.rechne(t);for(let i=0;i<D.length;i+=FE)for(const r of ri){const q=D[i]*r[0]+D[i+1]*r[1]+D[i+2]*r[2];if(q>r[3]){r[3]=q;r.e=[D[i],D[i+1],D[i+2]]}}
   for(const t of T)if(!t.dyn)for(let i=t.o*FE;i<(t.o+t.n*t.m)*FE;i+=FE)if(Math.abs(D[i]-alt[i])+Math.abs(D[i+1]-alt[i+1])+Math.abs(D[i+2]-alt[i+2])>.01){t.dyn=1;break}}
  for(const r of ri)eck.push(r.e);dyn.push(...T.filter(t=>t.dyn));for(const t of T)if(t.gr)for(let i=t.o*FE;i<(t.o+t.n*t.m)*FE;i+=FE)[0,2].forEach((k,n)=>{const q=turm[t.gr][n];q[0]=Math.min(q[0],D[i+k]);q[1]=Math.max(q[1],D[i+k])})}
 const tuerme=[1,2].filter(n=>gruppen[n][1]).map(n=>{const v=[0,1].map(i=>(turm[n][i][0]+turm[n][i][1])/2-U.mitte[i]);return{n,w:Math.atan2(v[0],v[1]),b:Math.atan(105/Math.hypot(...v))}});
 const mitte=[0,1,2].map(i=>(Math.min(...eck.map(q=>q[i]))+Math.max(...eck.map(q=>q[i])))/2);
 let u,A;const bild=tusche(e.h,e.s);
 function auf(){const s=(a,q)=>{const x=gl.createShader(a);gl.shaderSource(x,q);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error(gl.getShaderInfoLog(x));return x},pr=gl.createProgram();gl.attachShader(pr,s(gl.VERTEX_SHADER,VS));gl.attachShader(pr,s(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
  u=n=>gl.getUniformLocation(pr,n);A={};for(const n of['V','P','h','g','M','Q','o'])A[n]=u(n);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,D,gl.DYNAMIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW);
  let o=0;for(const[n,k]of[['p',3],['n',3],['t',2],['c',3],['k',2]]){const l=gl.getAttribLocation(pr,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,FE*4,o*4);o+=k}
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bild);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameteri(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.clearColor(0,0,0,0)}
 try{auf()}catch(x){return null}box.append(cv);cv.addEventListener('webglcontextlost',e=>e.preventDefault());cv.addEventListener('webglcontextrestored',auf);
 let[gier,nick]=START,letzt=-1,raf=0,zieht=null,ruck=0;
 function mal(e){const d=Math.min(devicePixelRatio||1,3),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(!w||!h)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  if(e!==letzt){U.setz(e);for(const t of dyn){N.rechne(t);gl.bufferSubData(gl.ARRAY_BUFFER,t.o*FE*4,D.subarray(t.o*FE,(t.o+t.n*t.m)*FE))}letzt=e}
  // Ausschnitt so legen, dass Figur und Gerät aus jeder Richtung ganz im Bild sind
  const as=w/h,dist=2000,z=mitte,c=Math.cos(nick),au=add(z,[Math.sin(gier)*c,Math.sin(nick),Math.cos(gier)*c],dist),na=dist-900,fe=dist+900,V=blickM(au,z),g=[9,-9,9,-9];
  for(const[x,y,q]of eck){const W=-(V[2]*x+V[6]*y+V[10]*q+V[14]),X=(V[0]*x+V[4]*y+V[8]*q+V[12])/W,Y=(V[1]*x+V[5]*y+V[9]*q+V[13])/W;g[0]=Math.min(g[0],X);g[1]=Math.max(g[1],X);g[2]=Math.min(g[2],Y);g[3]=Math.max(g[3],Y)}
  const tn=Math.max((g[1]-g[0])/2/as,(g[3]-g[2])/2)*1.05,mx=(g[0]+g[1])/2,my=(g[2]+g[3])/2;
  gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(A.V,false,V);gl.uniformMatrix4fv(A.P,false,new Float32Array([1/tn/as,0,0,0,0,1/tn,0,0,mx/tn/as,my/tn,(fe+na)/(na-fe),-1,0,0,2*fe*na/(na-fe),0]));
  const v=k(e),ma=h/(2*tn*dist);gl.uniform3fv(A.M,misch('#ee9a94','#ee2a20',v));gl.uniform3fv(A.Q,misch('#f0d9c6','#f2a164',v));gl.uniform2f(A.g,w,h);
  // Umriss wie mit dem Stift: etwas größere Hülle, von der nur die Rückseite zu sehen ist
  const teil=n=>{const[i,k]=gruppen[n];gl.cullFace(gl.FRONT);gl.uniform1f(A.h,3.3*ma);gl.drawElements(gl.TRIANGLES,k,gl.UNSIGNED_INT,i*4);gl.cullFace(gl.BACK);gl.uniform1f(A.h,0);gl.drawElements(gl.TRIANGLES,k,gl.UNSIGNED_INT,i*4)};
  gl.uniform1f(A.o,1);teil(0);
  // Steht ein Turm vor der Figur, wird er durchsichtig
  for(const t of tuerme){const ab=Math.abs(Math.atan2(Math.sin(gier-t.w),Math.cos(gier-t.w))),o=.14+.86*Math.max(0,Math.min(1,(ab-t.b)/.25));
   if(o<1){gl.colorMask(false,false,false,false);teil(t.n);gl.colorMask(true,true,true,true);gl.depthFunc(gl.LEQUAL);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
   gl.uniform1f(A.o,o);teil(t.n);gl.disable(gl.BLEND);gl.depthFunc(gl.LESS)}}
 const dreh=(x,y)=>{gier-=x*.0095;nick=Math.max(-.06,Math.min(1.25,nick+y*.007))};
 cv.style.touchAction='none';cv.style.cursor='grab';
 cv.addEventListener('pointerdown',e=>{if(zieht)return;zieht=[e.pointerId,e.clientX,e.clientY];ruck=0;try{cv.setPointerCapture(e.pointerId)}catch(x){}cv.style.cursor='grabbing';opt.beruehrt?.()});
 cv.addEventListener('pointermove',e=>{if(zieht?.[0]!==e.pointerId)return;const x=e.clientX-zieht[1];dreh(x,e.clientY-zieht[2]);ruck=x;zieht=[e.pointerId,e.clientX,e.clientY]});
 for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(zieht?.[0]===e.pointerId){zieht=null;cv.style.cursor='grab'}});
 const ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches,t0=performance.now();
 const lauf=j=>{if(!cv.isConnected)return;if(!zieht&&Math.abs(ruck)>.2){dreh(ruck,0);ruck*=.9}mal(opt.zyk?ruhig?0:(j-t0)/1500%1:ruhig?1:phase((j-t0)/1000));raf=requestAnimationFrame(lauf)};if(!opt.foto)raf=requestAnimationFrame(lauf);
 return{cv,dreh,mal,ansicht(g,n){gier=g;nick=n;ruck=0},zurueck(){[gier,nick]=START;ruck=0},stop(){cancelAnimationFrame(raf);gl.getExtension('WEBGL_lose_context')?.loseContext();cv.remove()},zahl:()=>D.length/FE,bild}}
return{start,F,add,sub,norm,mi,R,mann,rumpfKarte,karten,kreuz,beinKarte,beinZu,armKarte,armZu,armAus,schulter,GRIFF};
})();
