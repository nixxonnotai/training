'use strict';
// Drehbare Bewegungen: Haltung und Gerät im Raum. Schlüssel wie in bewegung.js; was hier fehlt, zeigt die App weiter flach.
// Maße wie dort: x nach vorn, y nach unten (Boden 520), z zur rechten Körperseite. e läuft von 0 (Start) bis 1 (Ende).
const BEW3=(()=>{
const{F,add,sub,norm,mi,R,mann,rumpfKarte,beinKarte,beinZu,armKarte,armZu,armAus,schulter,GRIFF}=Figur3;
const mp=(a,b,e)=>a.map((x,i)=>mi(x,b[i],e)),X=[1,0,0],Y=[0,1,0],hoch=[0,-1,0],innen=[0,0,-1],aussen=[0,0,1];
// Ort am Rumpf: vorn, hoch, zur Seite
const am=(H,L)=>{const k=rumpfKarte(H,L);return(x,y,z=0)=>k(y,x,z)};
const beide=f=>{for(const s of[1,-1])f(s)},sp=(p,s)=>[p[0],p[1],p[2]*s];

/* ---------- Geräteteile ---------- */
// Hinter dem Rumpf eine Lehne, y0 bis y1 am Rumpf entlang
const lehne=(W,o,y0,y1,b=100,x=-60)=>W.balken(()=>o()(x,y0),()=>o()(x,y1),b,27,F.polster,{r:11});
const sitz=(W,a,b,br=104)=>W.balken(a,b,br,25,F.polster,{r:10});
// Technogym-Art: Turm mit Steckgewichten. x,z = Mitte, quer = Platten sieht man von vorn statt von der Seite
function turm(W,z,x,{oben=52,hub=62,quer=0,zz=0}={}){const g=(a,y,b)=>quer?[x+b,y,zz+a]:[x+a,y,zz+b],ac=quer?X:[0,0,1],{balken,rohr,walze}=W,B=(p,q,b,d,f,o)=>balken(p,q,b,d,f,{a:ac,...o});W.gruppe(1);
 B(g(-54,oben+20,0),g(-54,506,0),96,20,F.stahl,{r:9});B(g(54,oben+20,0),g(54,506,0),96,22,F.stahl,{r:9});B(g(-69,oben+14,0),g(69,oben+14,0),106,28,F.stahl,{r:10});B(g(-71,511,0),g(72,511,0),114,18,F.stahl,{r:8});B(g(50,oben+68,0),g(50,470,0),99,8,F.dunkel,{r:3});
 for(const a of[-22,20])rohr(g(a,oben+24,0),g(a,504,0),2.6,F.dunkel,{rand:.6});rohr(()=>g(-1,oben+24,0),()=>g(-1,326-hub*z.e,0),2,F.seil,{rand:.6});
 for(let i=0;i<12;i++){const u=i<5,y=()=>328.2+i*14-(u?hub*z.e:0);B(()=>g(-36,y(),0),()=>g(34,y(),0),58,12.4,u?F.platte:F.platteU,{r:2.4,rand:.62});if(i===4)beide(s=>walze(()=>g(-1,y(),s*27),()=>g(-1,y(),s*36),4.2,F.pin,{kante:1.5,rand:.6}))}W.gruppe(0)}
// Hantelscheibe um die Achse z, m = Mitte
const scheibe=(W,m,r=50,d=16)=>{const f=(k,q)=>()=>{const p=m();return[p[0],p[1],p[2]+k*q]};W.walze(f(-1,d/2),f(1,d/2),r,F.scheibe,{kante:4});W.walze(f(-1,d/2+1.5),f(1,d/2+1.5),r*.72,F.scheibeI,{kante:1,rand:.6});W.walze(f(-1,d/2+6),f(1,d/2+6),r*.17,F.stahl,{kante:2,rand:.7})};
// Kurzhantel: a() liefert Mitte und Richtung
const hantel=(W,a,g=1)=>{const f=k=>()=>{const[m,d]=a();return add(m,d,k*g)};W.rohr(f(-24),f(24),5,F.stahl);beide(s=>{W.walze(f(s*17),f(s*33),20*g,F.scheibe,{kante:4});W.walze(f(s*32),f(s*41),14*g,F.scheibeI,{kante:3,rand:.8})})};
// Griffpunkt der Hand und Richtung der Stange darin
const hand=(z,s=1)=>armKarte(z.p.arm,s)(...GRIFF),stab=(z,s=1)=>{const f=armKarte(z.p.arm,s);return norm(sub(f(211,8,-4),f(211,-8,-4)))};
const griffrohr=(W,z,l=20,r=6)=>beide(s=>W.rohr(()=>add(hand(z,s),stab(z,s),-l),()=>add(hand(z,s),stab(z,s),l),r,F.polsterL));
const fuesse=(H,A,x={})=>beinZu(H,A,90,{psi:10,...x});
const B={};

/* ---------- Beintag ---------- */
// Beinstrecker und Beinbeuger sitzend: gleicher Sitz, die Rolle liegt vor oder hinter dem Schienbein
const beinsitz=curl=>(W,z)=>{const{balken:B,rohr,walze}=W,H=[292,328],a=-7,L=16,o=am(H,L),S=schulter(H,L),bein=e=>({a,th:curl?8+88*e:98-90*e,fu:curl?-12:-6-10*e});
 const setz=e=>{z.e=e;z.p={H,L,bein:bein(e),arm:armZu(S,[288,374,84],[-1,.1,.35],X)}};setz(0);mann(W,z);turm(W,z,96);
 B([150,508,0],[452,508,0],34,16,F.stahl,{r:5});B([444,508,-78],[444,508,78],20,17,F.stahl,{r:6,a:X});B([236,505,0],[236,384,0],26,16,F.stahl);B([392,505,0],[392,372,0],26,16,F.stahl);B([150,392,0],[206,392,0],24,15,F.stahl);B([203,396,0],[172,250,0],24,14,F.stahl);
 sitz(W,[222,386.5,0],[418,355.5,0],108);lehne(W,()=>o,-2,166,104);
 B([300,398,-84],[300,398,84],13,12,F.stahl,{a:X,r:5});beide(s=>{rohr([300,398,s*84],[300,374,s*84],5.5,F.stahl);rohr([262,378,s*84],[314,370,s*84],6.5,F.polsterL)});
 // Drehpunkt am Knie, nur auf einer Seite
 const K=beinKarte(H,bein(0))(150,0,0),kn=q=>[K[0],K[1]+4,q],zs=-86,pl=(u,v,q)=>{const x=beinKarte(H,z.p.bein)(u,v,0);return[x[0],x[1],q]},u=curl?258:262,v=curl?-36:32;
 B([392,404,0],[392,404,-70],18,16,F.stahl,{a:X,r:5});B([392,404,-70],[K[0],K[1]+6,-70],16,18,F.stahl,{r:5});walze(kn(-60),kn(-82),29,F.stahl,{kante:5});walze(kn(-80),kn(-96),20,F.dunkel,{kante:4});
 B(()=>kn(zs),()=>pl(u,v*.25,zs),13,16,F.stahl,{r:5});rohr(()=>pl(u,v*.25,zs),()=>pl(u,v,zs),7,F.stahl);rohr(()=>pl(u,v,zs),()=>pl(u,v,70),5,F.stahl);
 beide(s=>walze(()=>pl(u,v,s*32-26),()=>pl(u,v,s*32+26),18,F.polster,{kante:6}));walze(()=>pl(u,v,58),()=>pl(u,v,62),11,F.polsterL,{kante:1.5});
 if(curl){const p=q=>[K[0]-24,K[1]-42,q];rohr(p(-72),p(66),5,F.stahl);rohr(p(-72),[K[0],K[1],-72],7,F.stahl);beide(s=>walze(p(s*32-25),p(s*32+25),17,F.polster,{kante:6}))}
 return{setz,blick:[.42,.13],mitte:[300,0]}};
B.legext=beinsitz(0);B.legcurl=beinsitz(1);

B.hack=(W,z)=>{const{balken:B,rohr,walze}=W,L=38,s=Math.sin(L*R),k=Math.cos(L*R),A=[492,428],setz=e=>{z.e=e;const d=132+140*e,H=[A[0]-38*k-s*d,A[1]+38*s-k*d],o=am(H,L);z.o=o;z.p={H,L,bein:beinZu(H,A,90-L,{psi:9}),arm:armZu(schulter(H,L),o(66,150,46),[.75,.35,.75],norm(sub(o(0,1),o(0,0))))}};
 const o=(x,y,q)=>()=>z.o(x,y,q),fest=am([A[0]-38*k-s*272,A[1]+38*s-k*272],L),pl=am(A,L);setz(0);mann(W,z);
 // Schienen und Rahmen
 beide(q=>{const zz=q*72,a=fest(-100,215,zz),b=fest(-100,-262,zz);B(a,b,18,17,F.stahl,{r:5});B([a[0]+4,a[1]+8,zz],[a[0]+4,505,zz],18,16,F.stahl);B([70,508,zz],[600,508,zz],20,17,F.stahl,{r:5});B([a[0]+4,390,zz],[b[0]-60,505,zz],14,13,F.stahl);B(pl(74,-52,q*50),[560,505,q*50],16,15,F.stahl)});
 for(const x of[78,592])B([x,508,-72],[x,508,72],20,17,F.stahl,{a:X,r:5});{const a=fest(-100,212);B([a[0],a[1],-72],[a[0],a[1],72],16,16,F.stahl,{a:X})}
 B(pl(-50,-47),pl(100,-47),170,15,F.stahl,{r:5});
 // Schlitten mit Lehne, Schulterpolstern und Scheiben
 beide(q=>B(o(-84,176,q*36),o(-84,-34,q*36),14,14,F.stahl));for(const y of[150,-6]){B(o(-86,y,-70),o(-86,y,70),15,14,F.stahl,{a:X});beide(q=>walze(o(-100,y,q*60),o(-100,y,q*84),14,F.dunkel,{kante:3}))}
 lehne(W,()=>z.o,-34,176,104);beide(q=>{rohr(o(-88,74,q*30),o(-88,74,q*128),6,F.stahl);scheibe(W,o(-88,74,q*106),52,20);B(o(-60,186,q*42),o(48,186,q*42),14,10,F.stahl);B(o(-26,174,q*42),o(36,174,q*42),38,20,F.polster,{r:8});B(o(46,188,q*46),o(66,172,q*46),10,10,F.stahl);rohr(o(66,178,q*46),o(66,122,q*46),6,F.polsterL)});
 return{setz,blick:[.5,.16],mitte:[330,0]}};

const seilzug=(W,z,rolle,knoten)=>{W.rohr(()=>rolle,()=>knoten(),1.9,F.seil,{rand:.6})};
B.face=(W,z)=>{const{balken:B,rohr,walze}=W,H=[300,206],L=3,o=am(H,L),setz=e=>{z.e=e;const S=schulter(H,L,.25*e),T=mp([S[0]+203,S[1]-6,13],o(44,206,64),e);z.p={H,L,bein:beinZu(H,[302,489],90,{psi:12}),arm:armZu(S,T,mp([-.1,.75,.7],[-.45,.05,1],Math.min(1,e*2)),mp([0,-1,0],[-.35,-1,-.1],e))}};setz(0);mann(W,z);
 const y=o(-6,140)[1]-24,x=640;turm(W,z,x+58,{oben:-60,hub:70});W.gruppe(1);B([x-6,y,0],[x-26,y,0],34,34,F.dunkel,{r:6});W.gruppe(0);walze([x-30,y,-6],[x-30,y,6],14,F.scheibe,{kante:3});
 const kn=()=>{const h=hand(z);return[h[0]+mi(46,70,z.e),h[1]+mi(-1,2,z.e),0]};seilzug(W,z,[x-36,y-2,0],kn);walze(()=>add(kn(),X,-5),()=>add(kn(),X,5),6,F.stahl,{kante:2,rand:.7});
 beide(s=>{const g=k=>()=>add(hand(z,s),stab(z,s),k);rohr(kn,g(16),4,F.polsterL,{rand:.8});rohr(g(18),g(-20),4.6,F.polsterL,{rand:.8});walze(g(-19),g(-27),8,F.scheibeI,{kante:3})});
 return{setz,blick:[-.7,.16],mitte:[330,0]}};

B['thrust:ma']=(W,z)=>{const{balken:B,rohr,walze}=W,A=[494,456],setz=e=>{z.e=e;const L=mi(52,88,e),K=[214,356],n=am([0,0],L)(-46,122),H=[K[0]-n[0],K[1]-n[1]],o=am(H,L);z.o=o;const vorn=norm(sub(o(1,0),o(0,0)));z.p={H,L,bein:beinZu(H,A,90,{psi:7}),arm:armZu(schulter(H,L),o(64,26,72),[-.1,.35,1],vorn)}};
 const o=(x,y,q)=>()=>z.o(x,y,q),D=[150,440],zz=86;setz(0);mann(W,z);
 beide(s=>B([120,508,s*60],[590,508,s*60],20,16,F.stahl,{r:5}));for(const x of[130,400,582])B([x,508,-60],[x,508,60],20,16,F.stahl,{a:X,r:5});beide(s=>B([180,505,s*34],[196,384,s*34],18,16,F.stahl));
 B([148,362,0],[250,386,0],150,30,F.polster,{r:11});B([424,497,0],[566,497,0],190,15,F.stahl,{r:4});
 // Bügel mit Polster über der Hüfte, Scheiben vorn
 beide(s=>{const pd=o(62,2,s*zz),ko=()=>{const p=pd();return[p[0]-20,p[1]-52,p[2]]},vo=()=>{const p=pd();return[p[0]+118,p[1]-20,p[2]]};B([D[0],505,s*zz],[D[0],440,s*zz],16,16,F.stahl);B([D[0],508,s*60],[D[0],508,s*(zz+8)],18,15,F.stahl,{a:X});B(()=>[D[0],D[1],s*zz],ko,12,14,F.stahl);B(ko,vo,12,14,F.stahl);B(ko,pd,12,12,F.stahl);walze([D[0],D[1],s*(zz-12)],[D[0],D[1],s*(zz+12)],14,F.dunkel,{kante:3});
  rohr(()=>add(vo(),aussen,-s*6),()=>add(vo(),aussen,s*44),6,F.stahl);scheibe(W,()=>add(vo(),aussen,s*24),44,18)});
 {const pd=o(62,2,0);rohr(o(62,2,-zz),o(62,2,zz),7,F.stahl);walze(o(58,2,-62),o(58,2,62),19,F.polster,{kante:8})}griffrohr(W,z,18);beide(s=>rohr(()=>add(hand(z,s),stab(z,s),16),o(62,2,s*zz),5,F.stahl));
 return{setz,blick:[.55,.2],mitte:[330,0]}};

B.addukt=(W,z)=>{const{balken:B,rohr,walze}=W,H=[300,328],L=10,o=am(H,L),S=schulter(H,L),setz=e=>{z.e=e;z.p={H,L,bein:{a:-3,th:93,fu:0,psi:mi(47,7,e)},arm:armZu(S,[282,374,96],[-1,.1,.4],X)}};setz(0);mann(W,z);turm(W,z,96,{oben:30});
 B([150,508,0],[420,508,0],34,16,F.stahl,{r:5});B([410,508,-70],[410,508,70],20,17,F.stahl,{r:6,a:X});B([290,505,0],[290,392,0],30,26,F.stahl);B([150,392,0],[232,392,0],24,15,F.stahl);B([210,396,0],[196,250,0],24,14,F.stahl);
 sitz(W,[230,382,0],[352,374,0],104);lehne(W,()=>o,0,168,104);B([282,398,-96],[282,398,96],13,12,F.stahl,{a:X,r:5});beide(s=>{rohr([282,398,s*96],[282,376,s*96],5.5,F.stahl);rohr([256,374,s*96],[310,374,s*96],6.5,F.polsterL)});
 // Polster innen am Knie, Hebel unter dem Sitz
 walze([318,404,0],[318,424,0],22,F.dunkel,{kante:4});beide(s=>{const k=(u,v,w)=>()=>beinKarte(H,z.p.bein,s)(u,v,w),t=(u,y,w)=>()=>{const p=k(u,0,w)();return[p[0],y,p[2]]};
  B(k(92,-4,-40),k(152,-4,-40),52,16,F.polster,{r:7,a:Y});B([318,416,s*8],t(120,416,-46),14,14,F.stahl,{a:Y,r:4});B(t(120,421,-46),k(120,-6,-48),12,12,F.stahl,{a:X,r:4});
  // Fußstütze
  const f=(x,y,q)=>()=>{const p=k(284,0,2)(),r=z.p.bein.psi*R;return[p[0]+Math.cos(r)*x-Math.sin(r)*q,y,p[2]+s*(Math.sin(r)*x+Math.cos(r)*q)]};B(f(-24,502,0),f(78,502,0),44,9,F.stahl,{r:3,a:()=>{const r=z.p.bein.psi*R;return[-Math.sin(r),0,s*Math.cos(r)]}})});
 return{setz,blick:[1.05,.3],mitte:[320,0]}};

B.calfsit=(W,z)=>{const{balken:B,rohr,walze}=W,H=[262,316],L=-4,S=schulter(H,L),T=[474,470],setz=e=>{z.e=e;const ph=mi(-14,26,e),q=(90+ph)*R,A=[T[0]-Math.cos(q)*33-Math.sin(q)*52,T[1]-Math.sin(q)*33+Math.cos(q)*52],bein=beinZu(H,A,90+ph,{psi:3}),K=beinKarte(H,bein)(138,0,0),pd=z.pd=[K[0]-8,K[1]-42];z.p={H,L,bein,arm:armZu(S,[pd[0]+14,pd[1]-36,36],[-.5,.6,.8],innen)}};setz(0);mann(W,z);
 const pv=[546,320],p=(x,y,q)=>()=>[z.pd[0]+x,z.pd[1]+y,q],l=(t,y=0,q=0)=>()=>[mi(z.pd[0],pv[0],t),mi(z.pd[1]-14,pv[1],t)+y,q];
 B([170,508,0],[570,508,0],34,16,F.stahl,{r:5});for(const x of[182,560])B([x,508,-78],[x,508,78],20,17,F.stahl,{a:X,r:6});B([250,505,0],[250,380,0],30,18,F.stahl);sitz(W,[196,370,0],[322,370,0],116);
 B([448,489,0],[520,489,0],170,32,F.stahl,{r:5});B([546,505,0],[546,318,0],26,16,F.stahl);walze([546,320,-20],[546,320,20],14,F.dunkel,{kante:3});
 B(l(-.05),l(1),20,16,F.stahl,{r:5});B(p(-37,0,0),p(37,0,0),136,26,F.polster,{r:10});rohr(l(.62,0,-62),l(.62,0,62),6,F.stahl);beide(s=>scheibe(W,l(.62,0,s*38),42,18));
 rohr(p(14,-6,0),p(14,-36,0),7,F.stahl);rohr(p(14,-36,-58),p(14,-36,58),6,F.polsterL);
 return{setz,blick:[.6,.2],mitte:[330,0]}};

const curlArm=(S,a,w,ez,hz,g)=>{const E=[S[0]+Math.cos(a*R)*100,S[1]+Math.sin(a*R)*100,ez];return armAus(S,E,[Math.cos(w*R),Math.sin(w*R),hz],[-1,.2,0],g)};
B['curl:hammer']=(W,z)=>{const H=[320,205],setz=e=>{z.e=e;z.p={H,L:0,bein:beinZu(H,[322,489],90,{psi:12}),arm:curlArm(schulter(H,0),mi(88,82,e),mi(80,-56,e),76,mi(.12,.02,e))}};setz(0);mann(W,z);beide(s=>hantel(W,()=>[hand(z,s),stab(z,s)],.92));
 return{setz,blick:[.6,.12],mitte:[320,0]}};

/* ---------- Oberkörpertag ---------- */
B['lat:breit']=(W,z)=>{const{balken:B,rohr,walze}=W,H=[300,330],setz=e=>{z.e=e;const L=mi(5,14,e),S=schulter(H,L,1-e),y=mi(20,184,e),T=[mi(332,322,e),y,150];z.o=am(H,L);z.b=[T[0],y-7];z.p={H,L,bein:fuesse(H,[446,489]),arm:armZu(S,T,mp([-.05,.6,.8],[-.25,1,.15],e),norm([0,-.2,-1]))}};setz(0);mann(W,z);
 const x=640;turm(W,z,x,{oben:-140,hub:70});W.gruppe(1);B([x-40,-128,0],[318,-128,0],26,18,F.stahl,{r:6});W.gruppe(0);walze([330,-108,-7],[330,-108,7],16,F.scheibe,{kante:3});B([330,-124,0],[330,-106,0],22,10,F.stahl);
 const b=(q,y=0)=>()=>[z.b[0],z.b[1]+y,q];rohr(()=>[z.b[0],-94,0],b(0,-14),1.9,F.seil,{rand:.6});B(b(0,-18),b(0,0),10,10,F.stahl);rohr(b(-124),b(124),6,F.stahl);beide(s=>rohr(b(s*122),b(s*184,16),6.4,F.polsterL));
 B([250,508,0],[x-60,508,0],34,16,F.stahl,{r:5});B([262,508,-70],[262,508,70],20,17,F.stahl,{a:X,r:6});B([300,505,0],[300,392,0],30,18,F.stahl);sitz(W,[238,382,0],[352,382,0],104);
 B([470,505,0],[470,284,0],24,16,F.stahl);B([470,288,0],[404,282,0],18,14,F.stahl);rohr([404,282,-72],[404,282,72],6,F.stahl);beide(s=>walze([404,282,s*42-27],[404,282,s*42+27],17,F.polster,{kante:6}));
 return{setz,blick:[-.95,.16],mitte:[320,0]}};

const schraegbank=(W,z,o,H,oben)=>{const{balken:B}=W;lehne(W,()=>o,0,oben,96);sitz(W,[H[0]-48,H[1]+56,0],[H[0]+86,H[1]+40,0],92);B([120,508,0],[430,508,0],30,16,F.stahl,{r:5});for(const x of[130,420])B([x,508,-62],[x,508,62],20,17,F.stahl,{a:X,r:6});const p=o(-78,86);B(p,[p[0]+30,505,0],22,14,F.stahl);B([H[0]+20,505,0],[H[0]+20,H[1]+56,0],22,16,F.stahl)};
B['incl:mp']=(W,z)=>{const{balken:B,rohr,walze}=W,H=[290,388],L=48,o=am(H,L),sx=203,setz=e=>{z.e=e;const y=z.y=mi(250,106,e);z.p={H,L,bein:fuesse(H,[446,487],{psi:14}),arm:armZu(schulter(H,L,0,6*e),[sx,y,94],mp([.35,.7,.75],[.3,.4,1],e),innen)}};setz(0);mann(W,z);schraegbank(W,z,o,H,186);
 beide(s=>{const q=s*142;rohr([sx,505,q],[sx,30,q],7,F.stahl);B([sx-26,505,q],[sx-26,18,q],20,18,F.stahl);B([sx-30,24,q],[sx+14,24,q],22,16,F.stahl);B([90,510,q],[330,510,q],22,15,F.stahl,{r:5});walze(()=>[sx,z.y-13,q],()=>[sx,z.y+13,q],13,F.dunkel,{kante:3});scheibe(W,()=>[sx,z.y,s*176],50,18)});B([sx-26,24,-142],[sx-26,24,142],18,16,F.stahl,{a:X});
 rohr(()=>[sx,z.y,-200],()=>[sx,z.y,200],6,F.stahl);return{setz,blick:[.7,.16],mitte:[290,0]}};

// Sitzgeräte mit Turm im Rücken
const rueckensitz=(W,z,H,o,opt)=>{const{balken:B}=W;turm(W,z,86,opt);B([140,508,0],[430,508,0],34,16,F.stahl,{r:5});B([420,508,-70],[420,508,70],20,17,F.stahl,{r:6,a:X});B([H[0],505,0],[H[0],392,0],30,20,F.stahl);sitz(W,[H[0]-62,H[1]+54,0],[H[0]+58,H[1]+50,0],104);lehne(W,()=>o,0,172,96);B([140,300,0],o(-72,60),24,16,F.stahl)};
B.latmach=(W,z)=>{const{balken:B,rohr,walze}=W,H=[300,322],L=4,o=am(H,L),setz=e=>{z.e=e;const w=mi(74,-4,e)*R,S=schulter(H,L,.35*e),d=[.1,Math.sin(w),Math.cos(w)],E=add(S,norm(d),100);z.S=S;z.d=norm(d);z.n=[0,-Math.cos(w),Math.sin(w)];z.p={H,L,bein:fuesse(H,[446,489],{psi:16}),arm:armAus(S,E,[1,-.12,-.08])}};setz(0);mann(W,z);rueckensitz(W,z,H,o,{oben:20});
 // Hebel drehen hinter der Schulter, Polster liegen außen am Oberarm
 beide(s=>{const p=(u,n,x)=>()=>{const q=add(add(z.S,z.d,u),z.n,n);return sp([q[0]+x,q[1],q[2]],s)},dp=sp([o(-78,140)[0],z.S[1],61],s);walze(()=>add(dp,X,-12),()=>add(dp,X,10),16,F.dunkel,{kante:4});B([130,z.S[1],s*30],[dp[0]-6,z.S[1],s*58],16,16,F.stahl,{r:5});
  const hin=()=>{const q=add(add([dp[0],z.S[1],61],[0,z.d[1],z.d[2]],84),z.n,46);return sp(q,s)};B(()=>dp,hin,12,14,F.stahl,{a:X});B(hin,p(84,46,40),12,12,F.stahl);B(p(56,37,6),p(112,37,6),44,20,F.polster,{r:8,a:X});B(p(100,46,36),p(100,46,104),11,11,F.stahl);rohr(p(100,48,100),p(100,-14,100),6,F.polsterL)});
 return{setz,blick:[1.05,.14],mitte:[310,0]}};

B.rowmach=(W,z)=>{const{balken:B,rohr,walze}=W,H=[250,352],L=-6,o=am(H,L),S0=o(-6,140),setz=e=>{z.e=e;const S=schulter(H,L,0,mi(8,-4,e)),T=mp([S0[0]+200,S0[1]+24,44],[S0[0]+54,S0[1]+84,70],e);z.p={H,L,bein:fuesse(H,[392,487],{psi:13}),arm:armZu(S,T,[-1,.35,.3],[.1,-1,0])}};setz(0);mann(W,z);
 const c=o(62,112);turm(W,z,664,{hub:66});B([180,508,0],[600,508,0],34,16,F.stahl,{r:5});B([192,508,-74],[192,508,74],20,17,F.stahl,{a:X,r:6});B([256,505,0],[256,416,0],30,18,F.stahl);sitz(W,[196,406,0],[322,406,0],108);
 W.balken(o(60,66),o(66,164),64,28,F.polster,{r:11});B([c[0]+14,c[1],0],[474,c[1]+34,0],20,15,F.stahl);B([474,505,0],[474,c[1]+26,0],24,17,F.stahl);
 beide(s=>{const pv=[520,470,s*58];B([520,505,s*58],[520,462,s*58],16,16,F.stahl);const k=()=>{const h=hand(z,s);return[h[0]+40,h[1]+8,h[2]]};B(pv,k,13,14,F.stahl);B(k,()=>hand(z,s),10,11,F.stahl);walze([520,470,s*46],[520,470,s*70],13,F.dunkel,{kante:3})});B([520,508,-66],[520,508,66],20,16,F.stahl,{a:X,r:5});griffrohr(W,z,22);
 return{setz,blick:[-.55,.16],mitte:[330,0]}};

B.pec=(W,z)=>{const{balken:B,rohr,walze}=W,H=[300,322],L=4,o=am(H,L),setz=e=>{z.e=e;const f=mi(96,-13,e)*R,S=z.S=schulter(H,L,.15,mi(-4,8,e)),r=186,T=[S[0]+Math.cos(f)*r,S[1]+6,S[2]+Math.sin(f)*r];z.f=f;z.p={H,L,bein:fuesse(H,[446,489],{psi:16}),arm:armZu(S,T,[-Math.sin(f),.45,Math.cos(f)],hoch)}};setz(0);mann(W,z);rueckensitz(W,z,H,o,{oben:-10});
 const y=36;W.gruppe(1);B([120,y,0],[250,y,0],40,20,F.stahl,{r:6});W.gruppe(0);const q0=o(-6,140);B([244,y,-76],[244,y,76],20,20,F.stahl,{a:X,r:6});
 beide(s=>{const dp=[q0[0],y,s*61],h=()=>hand(z,s),u=(yy,k=1)=>()=>{const p=h();return[mi(dp[0],p[0],k),yy,mi(dp[2],p[2],k)]};B([244,y,s*61],dp,20,18,F.stahl,{r:6});walze([dp[0],y-14,dp[2]],[dp[0],y+14,dp[2]],16,F.dunkel,{kante:4});B(()=>dp,u(y,1.02),13,14,F.stahl,{a:Y,r:4});rohr(u(y-2),()=>add(h(),Y,-24),5.5,F.stahl);rohr(()=>add(h(),Y,-28),()=>add(h(),Y,26),7,F.polsterL)});
 return{setz,blick:[1.1,.18],mitte:[310,0]}};

B['overhead:kh1']=(W,z)=>{const{balken:B}=W,H=[320,352],L=2,setz=e=>{z.e=e;const S=schulter(H,L,1),E=[S[0]+mi(30,12,e),S[1]-95,mi(46,40,e)],w=mi(140,272,e)*R;z.w=w;z.p={H,L,bein:fuesse(H,[446,489]),arm:armAus(S,E,[Math.cos(w),Math.sin(w),mi(-.26,-.2,e)],[.8,-.6,.2])}};setz(0);mann(W,z);
 B([220,508,0],[430,508,0],34,16,F.stahl,{r:5});for(const x of[228,422])B([x,508,-66],[x,508,66],20,17,F.stahl,{a:X,r:6});B([320,505,0],[320,418,0],30,18,F.stahl);sitz(W,[250,408,0],[394,408,0],112);
 // Eine Hantel in beiden Händen
 hantel(W,()=>{const h=hand(z);return[[h[0]+Math.cos(z.w)*6,h[1]+Math.sin(z.w)*6,0],[Math.cos(z.w),Math.sin(z.w),0]]},1);
 return{setz,blick:[.6,.14],mitte:[330,0]}};

B.curlincl=(W,z)=>{const H=[290,372],L=42,o=am(H,L),S=schulter(H,L),setz=e=>{z.e=e;z.p={H,L,bein:fuesse(H,[424,487]),arm:curlArm(S,mi(92,87,e),mi(84,-52,e),76,mi(.14,.06,e),aussen)}};setz(0);mann(W,z);schraegbank(W,z,o,H,176);beide(s=>hantel(W,()=>[hand(z,s),stab(z,s)],.92));
 return{setz,blick:[.6,.14],mitte:[290,0]}};

const da=e=>B[e.m+(e.g?':'+e.g:'')];let lauf=null;
function stop(){lauf?.stop();lauf=null}
// Gibt false zurück, wenn das Gerät kein 3D kann; dann zeigt die App die flache Fassung
function start(box,e,k,beruehrt){stop();try{lauf=Figur3.start(box,da(e),e,k,{beruehrt})}catch(x){lauf=null}return!!lauf}
return{alle:B,da,start,stop,an:()=>!!lauf}})();
