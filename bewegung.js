'use strict';
// Bewegungen mit dem Männchen. Schlüssel wie in uebungen.js (Bewegung oder Bewegung:Gerät), e läuft von 0 (Start) bis 1 (Ende).
// b = Bildausschnitt [links, Breite], unten ist immer Höhe 540. k = Anspannung des Hauptmuskels.
const BEW=(()=>{
const P=Puppe,{F,R,stange,ort,polster,seil,scheibe,hantel,turm,rolle,boden,kreis,eck,rund}=P;
const mi=(a,b,e)=>a+(b-a)*e,mp=(a,b,e)=>[mi(a[0],b[0],e),mi(a[1],b[1],e)];
const richt=(a,b,l)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[b[0]+(b[0]-a[0])/d*l,b[1]+(b[1]-a[1])/d*l]};
// Seitenansicht: H Hüfte, L Neigung, A Knöchel oder b=[Winkel,Beugung], q Fußwinkel (90 = flach), hand Handgelenk, el Ellbogen
function seite(o){const{H}=o,L=o.L||0,dx=o.dx??10,dy=o.dy??-6,h2=[H[0]+dx,H[1]+dy],w=o.b||P.beinZu(H,o.A),A2=o.A2||(o.A&&[o.A[0]+dx,o.A[1]+dy]),w2=o.b2||(o.b?o.b:P.beinZu(h2,A2)),q=o.q??90,q2=o.q2??q,r=ort(H,L),sh=r(-6,140),s2=[sh[0]+8,sh[1]-5];
 const h=o.hand,hh=o.hand2===undefined?h&&[h[0]+8,h[1]-6]:o.hand2;
 if(hh){const E=o.el2||(o.el?[o.el[0]+8,o.el[1]-5]:P.knick(s2,hh));o.griff2?.(richt(E,hh,14),E);P.armP(s2,E,hh,true)}
 P.hose(ort(h2,L),P.bein(h2,...w2,{fuss:o.f2??q2-w2[0]-w2[1]},true),true);
 o.mitte?.(r);const T=P.rumpf(H,L),G=P.bein(H,...w,{fuss:o.f??q-w[0]-w[1]});P.hose(T,G);o.vor?.(r,G);
 if(h){const E=o.el||P.knick(sh,h),g=richt(E,h,14);o.griff?.(g,E);P.armP(sh,E,h);o.nach?.(g,E)}return{r,G,sh}}
const ferse=(T,p)=>{const q=(90+p)*R;return[T[0]-Math.cos(q)*33-Math.sin(q)*52,T[1]-Math.sin(q)*33+Math.cos(q)*52]};
// Kabelturm: Säule mit Schlitten und Rolle in der Höhe y; seite 1 = Rolle links, -1 = Rolle rechts
const kturm=(x,y,hub,s=1)=>{turm(x,0,hub,110);const X=s>0?x+22:x+172;rund(s>0?x+18:x+140,y-15,36,30,7,F.stahlS,3.4);kreis(X,y,13,'#555b62',F.linie,3.6);kreis(X,y,4,F.stahl,F.linie,1.6);return[X-s*9,y]};
const steh=x=>[x,205],fuss=x=>[x,489];
const sitzVorn=(k=[62,-34],f=[66,-150])=>({knie:k,fuss:f});
const B={};
B.legext={b:[-16,644],m(e){const th=98-90*e,H=[292,328],a=-7,L=16,fu=-6-10*e;
 boden(300,300);turm(0,0,62*e);const K=P.glied(H,a,th,150),knie=K(150,0),o=ort(H,L),h2=[H[0]+12,H[1]-8];
 stange(150,508,452,508,16);stange(236,505,236,378,15);stange(390,505,390,372,15);stange(200,392,150,392,14);stange(202,388,172,250,13);stange(390,410,knie[0]+2,knie[1]+6,15);
 const sh=o(-6,140),gr=[284,362];P.hose(ort(h2,L),P.bein(h2,a,th,{fuss:fu},true),true);
 P.eck([o(-46,-2),o(-46,166),o(-74,166),o(-74,-2)],F.polster,F.linie,4,10);P.zug([o(-54,12),o(-54,152)],2.6,F.polsterL);
 P.eck([[222,374],[416,343],[420,368],[226,399]],F.polster,F.linie,4,10);P.zug([[238,380],[404,353]],2.6,F.polsterL);
 const ro=K(262,31),he=K(262,2);kreis(knie[0],knie[1]+4,31,F.stahl,F.linie,4);stange(...knie,...he,14);stange(...he,...ro,11);
 P.hose(P.rumpf(H,L),P.bein(H,a,th,{fuss:fu}));rolle(ro);stange(gr[0]+30,gr[1]+34,gr[0]+30,gr[1]+16,9);stange(gr[0]-16,gr[1]+16,gr[0]+34,gr[1]+16,10);P.arm(sh,gr)}};
B.legcurl={b:[-16,680],m(e){const th=8+88*e,H=[292,328],a=-7,L=16,fu=-12;
 boden(300,300);turm(0,0,62*e);const K=P.glied(H,a,th,150),knie=K(150,0),o=ort(H,L),h2=[H[0]+12,H[1]-8];
 stange(150,508,452,508,16);stange(236,505,236,378,15);stange(390,505,390,372,15);stange(200,392,150,392,14);stange(202,388,172,250,13);stange(390,410,knie[0]+2,knie[1]+6,15);
 const sh=o(-6,140),gr=[284,362];P.hose(ort(h2,L),P.bein(h2,a,th,{fuss:fu},true),true);
 P.eck([o(-46,-2),o(-46,166),o(-74,166),o(-74,-2)],F.polster,F.linie,4,10);P.zug([o(-54,12),o(-54,152)],2.6,F.polsterL);
 P.eck([[222,374],[416,343],[420,368],[226,399]],F.polster,F.linie,4,10);P.zug([[238,380],[404,353]],2.6,F.polsterL);
 const ro=K(258,-34),he=K(258,-2);kreis(knie[0],knie[1]+4,31,F.stahl,F.linie,4);stange(...knie,...he,14);stange(...he,...ro,11);
 P.hose(P.rumpf(H,L),P.bein(H,a,th,{fuss:fu}));rolle(ro);
 const pd=[knie[0]-22,knie[1]-34];stange(pd[0],pd[1],pd[0]+40,pd[1]-34,10);rolle(pd);stange(gr[0]+30,gr[1]+34,gr[0]+30,gr[1]+16,9);stange(gr[0]-16,gr[1]+16,gr[0]+34,gr[1]+16,10);P.arm(sh,gr)}};
B.legcurlli={b:[-6,790],m(e){const th=6+104*e,H=[330,330],a=174,L=-96,fu=12-4*e;
 boden(390,370);turm(600,0,66*e);const K=P.glied(H,a,th,150),knie=K(150,0),o=ort(H,L),h2=[H[0]+8,H[1]-10];
 stange(150,508,630,508,16);stange(250,505,250,390,16);stange(500,505,500,404,16);stange(250,440,knie[0],knie[1]+10,15);
 P.hose(ort(h2,L),P.bein(h2,a,th,{fuss:fu},true),true);P.arm([o(-6,140)[0]+10,o(-6,140)[1]-8],[578,410],true);
 P.eck([[196,374],[330,366],[332,392],[198,400]],F.polster,F.linie,4,10);P.eck([[322,367],[556,396],[553,422],[320,393]],F.polster,F.linie,4,10);P.zug([[336,378],[542,404]],2.6,F.polsterL);P.zug([[212,381],[318,375]],2.6,F.polsterL);
 const ro=K(264,-32),he=K(262,2);kreis(knie[0],knie[1],30,F.stahl,F.linie,4);stange(...knie,...he,14);stange(...he,...ro,11);stange(520,418,560,452,12);
 P.hose(P.rumpf(H,L),P.bein(H,a,th,{fuss:fu}));rolle(ro);stange(546,438,574,462,10);P.arm(o(-6,140),[548,428])}};
B.hack={b:[-10,680],k:e=>1-.75*e,m(e){const L=38,s=Math.sin(L*R),k=Math.cos(L*R),A=[492,428],d=132+140*e,H=[A[0]-38*k-s*d,A[1]+38*s-k*d],o=ort(H,L),fest=ort([A[0]-38*k-s*272,A[1]+38*s-k*272],L),pl=ort(A,L);
 boden(330,320);stange(70,508,600,508,17);const oben=fest(-100,215),unten=fest(-100,-262);stange(oben[0]+4,oben[1]+10,oben[0]+4,505,16);stange(...oben,...unten,17);stange(oben[0]+4,390,unten[0]-60,505,13);stange(...pl(74,-44),560,505,15);
 eck([pl(-46,-39),pl(98,-39),pl(98,-55),pl(-46,-55)],F.stahl,F.linie,4,5);stange(...o(-86,170),...o(-86,-30),15);for(const y of[150,0])kreis(...o(-100,y),13,F.stahlS,F.linie,3.4);
 seite({H,L,A,q:90-L,dy:-8,hand:o(40,146),hand2:null,mitte(){eck([o(-46,-34),o(-46,176),o(-74,176),o(-74,-34)],F.polster,F.linie,4,10);P.zug([o(-54,-18),o(-54,160)],2.6,F.polsterL);scheibe(...o(-92,74),52)},
 vor(){stange(...o(-60,184),...o(50,184),10);eck([o(-22,164),o(34,164),o(34,184),o(-22,184)],F.polster,F.linie,4,8);stange(...o(50,190),...o(50,140),10)}})}};
B.face={b:[60,850],m(e){const H=steh(300),o=ort(H,3),sh=o(-6,140);boden(420,300);const p=kturm(640,sh[1]-26,70*e);
 const E=mp([sh[0]+92,sh[1]+6],[sh[0]-30,sh[1]-6],e),h=mp([sh[0]+172,sh[1]-4],o(26,196),e),g=richt(E,h,16);
 seite({H,L:3,A:fuss(290),A2:fuss(326),hand:h,el:E,hand2:mp([sh[0]+180,sh[1]-8],o(54,200),e),el2:mp([sh[0]+98,sh[1]+2],[sh[0]+30,sh[1]-4],e),nach(){}});seil(p,[mi(g[0]+40,g[0]+70,e),mi(g[1]-2,g[1]+4,e)],[g[0]+2,g[1]-2]);seil([mi(g[0]+40,g[0]+70,e),mi(g[1]-2,g[1]+4,e)],[g[0]+4,g[1]+12])}};
B.revfly={b:[-80,820],m(e){const h=[360,205];boden(360,170);const p=kturm(-60,330,60*e,-1);const E=mp([98,112],[158,140],e),H=mp([132,80],[244,138],e),g=richt(E,H,14);
 seil(p,[360+g[0],205-g[1]]);P.frontal(h,{hinten:1,arm:[E,H],arm2:[[82,42],[84,-42]]})}};
B.rowincl={b:[20,700],m(e){const H=[270,300],L=-52,o=ort(H,L),sh=o(-6,140);boden(320,260);
 const h=mp([sh[0]+2,sh[1]+183],[sh[0]-62,sh[1]+92],e);
 seite({H,L,A:[104,482],q:98,hand:h,mitte(){stange(...o(62,60),350,505,15);stange(230,508,470,508,16);stange(...o(66,-6),262,505,13);eck([o(40,-30),o(40,158),o(66,158),o(66,-30)],F.polster,F.linie,4,10);P.zug([o(58,-14),o(58,142)],2.6,F.polsterL)},griff2:g=>hantel(...g,0),griff:g=>hantel(...g,0)})}};
const heben=e=>{const L=mi(52,88,e),K=[214,356],n=ort([0,0],L)(-46,122),H=[K[0]-n[0],K[1]-n[1]];return{L,H,o:ort(H,L),A:[494,456]}};
B['thrust:ma']={b:[30,660],m(e){const{L,H,o,A}=heben(e);boden(340,290);stange(120,508,590,508,16);stange(180,505,196,390,16);const D=[150,440],pd=o(56,2),ko=[pd[0]-20,pd[1]-52];
 scheibe(...mp([392,250],[392,250],0).map((x,i)=>i?pd[1]-20:pd[0]+118),44);eck([[424,489],[566,489],[566,504],[424,504]],F.stahl,F.linie,4,5);
 seite({H,L,A,q:90,hand:o(50,34),hand2:null,mitte(){polster(198,368,104,34,14)},vor(){stange(D[0],D[1],...ko,14);stange(...ko,pd[0]+118,pd[1]-20,14);stange(...ko,...pd,12);kreis(...D,13,F.stahlS,F.linie,3.4);polster(...pd,74,32,L-90)}})}};
B['thrust:mp']={b:[30,660],m(e){const{L,H,o,A}=heben(e),pd=o(54,2);boden(340,290);stange(320,508,320,20,16);stange(250,508,400,508,16);stange(200,505,200,390,16);
 seite({H,L,A,q:90,hand:o(52,40),hand2:null,mitte(){polster(196,368,120,34,0);scheibe(pd[0],pd[1],52)},vor(){kreis(...pd,17,F.polster,F.linie,4);kreis(...pd,7,F.stahl,F.linie,2)}})}};
B['kickback:kabel']={b:[40,760],m(e){const H=[300,212],L=-28,o=ort(H,L),b=[mi(84,132,e),mi(16,8,e)],K=P.glied(H,...b,150),an=K(270,0);boden(400,280);const p=kturm(560,470,60*e);
 seite({H,L,b,f:0,b2:P.beinZu([312,206],[322,484]),q2:90,hand:[520,150],hand2:[540,140],mitte(){seil(p,an)},vor(){stange(548,130,600,130,11);eck([K(256,16),K(280,16),K(280,-16),K(256,-16)],F.hoseS,F.linie,3,4)}})}};
B.addukt={b:[-60,790],m(e){const h=[330,320],k=[mi(118,40,e),-30],f=[mi(132,46,e),-146];boden(330,230);turm(236,-60,60*e,40);polster(330,235,96,190,0);polster(330,372,200,34,0);stange(330,508,330,392,20);stange(230,508,430,508,16);
 for(const s of[1,-1])stange(330+s*20,430,330+s*(k[0]-26),320+62,13);
 P.frontal(h,{knie:k,fuss:f,arm:[[92,48],[86,-22]],vorArm(){for(const s of[1,-1]){stange(s*88,52,s*88,14,9)}}});for(const s of[1,-1])polster(330+s*(k[0]-32),320+34,22,58,s*-6)}};
B.calfsit={b:[40,680],m(e){const ph=mi(-14,26,e),T=[474,470],A=ferse(T,ph),H=[262,316];boden(350,260);const w=P.beinZu(H,A),K=P.glied(H,...w,150),kn=K(138,0);
 stange(170,508,560,508,16);stange(250,505,250,372,16);polster(258,368,120,28,0);eck([[448,471],[520,471],[520,505],[448,505]],F.stahl,F.linie,4,5);const pv=[540,320],pd=[kn[0]-8,kn[1]-38];stange(536,505,536,320,15);
 seite({H,L:-4,A,q:90+ph,hand:[pd[0]+4,pd[1]-30],hand2:null,vor(){stange(...pd,...pv,14);scheibe(mi(pd[0],pv[0],.62),mi(pd[1],pv[1],.62)-6,38);polster(...pd,74,28,0);stange(pd[0]+18,pd[1],pd[0]+18,pd[1]-34,10);kreis(...pv,12,F.stahlS,F.linie,3.4)}})}};
B['calf:ma']={b:[-90,890],m(e){const ph=mi(-16,28,e),T=[352,462],A=ferse(T,ph),H=[A[0]+4,A[1]-284];boden(330,250);turm(480,0,60*e,150);stange(250,508,520,508,16);eck([[326,463],[420,463],[420,505],[326,505]],F.stahl,F.linie,4,5);const o=ort(H,0),pd=o(-8,170);
 seite({H,A,q:90+ph,hand:[pd[0]+62,pd[1]+6],mitte(){stange(...pd,518,pd[1]-10,15)},vor(){polster(pd[0]-2,pd[1]-2,76,22,0);stange(pd[0]+40,pd[1]-4,pd[0]+84,pd[1]-4,11)}})}};
const curl=(e,H,L,w0,w1)=>{const sh=ort(H,L)(-6,140);return(a0,a1)=>{const a=mi(a0,a1,e)*R,b=mi(w0,w1,e)*R,E=[sh[0]+Math.cos(a)*100,sh[1]+Math.sin(a)*100];return[E,[E[0]+Math.cos(b)*88,E[1]+Math.sin(b)*88]]}};
B.curl={b:[-60,790],m(e){const H=steh(320),[E,h]=curl(e,H,0,78,-58)(88,80);boden(330,150);const d=mi(78,-58,e);seite({H,A:fuss(312),A2:fuss(334),hand:h,el:E,nach:g=>P.scheibe2(...g)})}};
B['curl:hammer']={b:[-60,790],m(e){const H=steh(320),d=mi(78,-58,e),[E,h]=curl(e,H,0,78,-58)(88,80);boden(330,150);seite({H,A:fuss(312),A2:fuss(334),hand:h,el:E,griff:g=>hantel(...g,d+90),griff2:g=>hantel(...g,d+90)})}};
B.curlincl={b:[20,660],m(e){const H=[290,372],L=42,o=ort(H,L),d=mi(86,-52,e),[E,h]=curl(e,H,L,86,-52)(92,86);boden(310,250);stange(170,508,420,508,16);stange(...o(-70,60),240,505,14);stange(300,505,300,420,15);
 seite({H,L,A:[424,487],hand:h,el:E,mitte(){eck([o(-46,0),o(-46,176),o(-72,176),o(-72,0)],F.polster,F.linie,4,10);P.zug([o(-54,14),o(-54,162)],2.6,F.polsterL);polster(306,420,124,28,-6)},nach:g=>P.scheibe2(...g)})}};
B.lat={b:[-80,840],breite:150,m(e){const w=this.breite,h=[340,330],E=mp([w*.72,224],[w*.72,60],e),H=mp([w,303],[w-6,140],e),y=330-H[1]-14;boden(340,200);turm(246,-20,70*e,100);seil([340,-90],[340,y-14]);kreis(340,-92,15,'#555b62',F.linie,3.6);
 stange(340-w-46,y+8,340-w+20,y,10);stange(340+w+46,y+8,340+w-20,y,10);stange(340-w+16,y,340+w-16,y,10);stange(260,508,420,508,16);stange(340,505,340,392,20);
 P.frontal(h,{hinten:1,knie:[50,-26],fuss:[60,-146],arm:[E,H],sitz(){polster(0,56,140,30,0)}})}};
B['incl:mp']={b:[-20,680],m(e){const H=[290,388],L=48,o=ort(H,L),sh=o(-6,140),w=mi(82,-84,e)*R,l=e<.5?mi(66,56,e*2):mi(56,97,e*2-1),g=mp([200,254],[200,112],e);boden(310,270);stange(200,505,200,10,16);stange(120,508,430,508,16);stange(...o(-70,70),240,505,14);stange(310,505,310,436,15);
 seite({H,L,A:[446,487],hand:[g[0]-1,g[1]+14],hand2:null,el:[sh[0]+Math.cos(w)*l,sh[1]+Math.sin(w)*l],mitte(){eck([o(-46,0),o(-46,186),o(-72,186),o(-72,0)],F.polster,F.linie,4,10);P.zug([o(-54,14),o(-54,172)],2.6,F.polsterL);polster(312,436,124,28,-6);scheibe(g[0],g[1],50)},nach(){kreis(...g,8,F.stahl,F.linie,3)}})}};
B.latmach={b:[-60,790],m(e){const h=[330,322],a=mi(76,-6,e)*R,E=[61+Math.cos(a)*98,136-Math.sin(a)*98],H=[E[0]-10,E[1]+34];boden(330,220);turm(236,-60,60*e,40);polster(330,200,104,230,0);polster(330,376,170,34,0);stange(330,508,330,394,20);stange(230,508,430,508,16);
 for(const s of[1,-1]){const n=[Math.sin(a)*28,Math.cos(a)*28],q=[330+s*(61+n[0]),322-136-n[1]],z=[330+s*(E[0]+n[0]),322-E[1]-n[1]];stange(330+s*40,322-150,...q,12);stange(...q,...z,12)}
 P.frontal(h,{...sitzVorn(),arm:[E,H]});for(const s of[1,-1]){const n=[Math.sin(a)*26,Math.cos(a)*26],m=[61+Math.cos(a)*74,136-Math.sin(a)*74];polster(330+s*(m[0]+n[0]),322-m[1]-n[1],56,20,s*a/R)}}};
B.latraise={b:[-100,860],hinter:0,m(e){const h=[350,205],a=mi(80,-2,e)*R,E=[61+Math.cos(a)*99,136-Math.sin(a)*99],b=a+6*R,H=[E[0]+Math.cos(b)*87,E[1]-Math.sin(b)*87],g=richt(E,H,14);boden(350,170);const p=kturm(-80,470,60*e,-1),q=[350+g[0],205-g[1]];
 if(this.hinter)seil(p,q);P.frontal(h,{arm:[E,H],arm2:[[82,42],[84,-42]]});if(!this.hinter)seil(p,q);kreis(...q,8,F.stahl,F.linie,3)}};
B['latraise:hinten']={...B.latraise,hinter:1};
B['ohp:ma']={b:[-20,690],m(e){const H=[290,368],L=10,o=ort(H,L),sh=o(-6,140),h=mp([sh[0]+44,sh[1]-20],[sh[0]+16,sh[1]-184],e);boden(300,280);turm(0,0,66*e,60);stange(150,508,440,508,16);stange(290,505,290,424,16);stange(206,420,206,150,14);
 seite({H,L,A:[404,487],hand:h,mitte(){polster(...o(-60,90),190,28,90+L);polster(300,424,130,30,-3)},griff(g){stange(150,130,206,150,14);stange(206,150,g[0],g[1],12);kreis(206,150,12,F.stahlS,F.linie,3.4)},nach:g=>kreis(...g,8,F.stahl,F.linie,3)})}};
B.rowmach={b:[60,760],m(e){const H=[250,352],L=-6,o=ort(H,L),sh=o(-6,140),h=mp([sh[0]+176,sh[1]+22],[sh[0]+22,sh[1]+82],e);boden(400,300);turm(610,0,66*e);stange(180,508,640,508,16);stange(256,505,256,408,16);const pv=[510,470],c=o(58,112);stange(c[0]+14,c[1],470,c[1]+30,14);stange(470,505,470,c[1]+20,16);
 seite({H,L,A:[388,487],hand:h,mitte(){polster(260,408,124,30,0);polster(...c,110,28,84)},griff(g){stange(...pv,g[0]+34,g[1]+4,13);stange(g[0]+34,g[1]+4,...g,10);kreis(...pv,12,F.stahlS,F.linie,3.4)},nach:g=>stange(g[0],g[1]-20,g[0],g[1]+20,9)})}};
B.rowsit={b:[60,800],m(e){const H=[230,376],L=mi(-14,4,e),o=ort(H,L),sh=o(-6,140),h=mp([sh[0]+172,sh[1]+52],[sh[0]+30,sh[1]+100],e);boden(420,320);const p=kturm(650,300,70*e);stange(150,508,680,508,16);stange(230,505,230,432,16);stange(520,505,520,450,16);eck([[536,360],[552,360],[560,470],[544,470]],F.stahl,F.linie,4,4);
 seite({H,L,A:[496,418],q:4,hand:h,mitte(){polster(330,428,300,30,2)},griff(g){seil(p,[g[0]+18,g[1]]);stange(g[0]+20,g[1]-3,g[0]-2,g[1]-3,9)},nach:g=>stange(g[0],g[1]-18,g[0],g[1]+18,9)})}};
B.row1={b:[60,700],m(e){const H=[240,252],L=-78,o=ort(H,L),sh=o(-6,140),h=mp([sh[0]-2,sh[1]+184],[sh[0]-58,sh[1]+106],e);boden(340,270);
 stange(290,505,290,412,15);stange(520,505,520,412,15);stange(230,508,570,508,15);
 seite({H,L,A:[204,488],b2:[62,116],f2:12,hand:h,hand2:[sh[0]+38,372],el2:[sh[0]+30,sh[1]+92],mitte(){polster(404,404,330,30,0)},griff:g=>hantel(...g,0)})}};
B.pec={b:[-80,840],m(e){const h=[340,322],E=mp([158,128],[104,98],e),H=mp([238,146],[34,100],e),g=[H[0]-(e>.5?6*e:-6),H[1]];boden(340,220);turm(246,-60,60*e,40);polster(340,200,104,230,0);polster(340,376,170,34,0);stange(340,508,340,394,20);stange(240,508,440,508,16);
 const G=richt(E,H,14);for(const s of[1,-1]){stange(340+s*30,60,340+s*(G[0]),60+18*e,13);stange(340+s*G[0],60+18*e,340+s*G[0],322-G[1]+24,11)}
 P.frontal(h,{...sitzVorn(),arm:[E,H]})}};
B.overhead={b:[-40,740],m(e){const H=[320,352],o=ort(H,2),sh=o(-6,140),E=[sh[0]+mi(28,14,e),sh[1]-mi(96,99,e)],a=mi(142,-88,e<0?0:e),w=mi(138,-86+360,e)*R,h=[E[0]+Math.cos(w)*88,E[1]+Math.sin(w)*88],d=w/R;boden(340,230);stange(220,508,430,508,16);stange(320,505,320,410,16);
 seite({H,L:2,A:[440,487],hand:h,el:E,mitte(){polster(324,408,140,30,0)},griff:g=>hantel(...richt(E,g,16),d)})}};
const um=(neu,alt)=>{B[neu]=B[alt];delete B[alt]};um('revfly:1','revfly');um('overhead:kh1','overhead');um('latraise:kabel','latraise');um('lat:breit','lat');B.lat={...B['lat:breit'],breite:112};delete B.curl;
for(const x of Object.values(B))x.k??=e=>.2+.8*e;
/* Zeichnen und Abspielen */
let raf=0,cv=null;
const da=e=>B[e.m+(e.g?':'+e.g:'')];
function bild(c,w,h,e,t){const x=da(e),v=x.k(t),z=Math.min(w/x.b[1],h/(x.b[1]*.8));c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);c.setTransform(z,0,0,z,w/2-z*(x.b[0]+x.b[1]/2),h-z*544);P.ctx=c;P.M=Object.fromEntries([...e.s.map(m=>[m,[v,0]]),...e.h.map(m=>[m,[v,1]])]);x.m(t)}
const phase=s=>{s%=4.2;const t=s<1.2?s/1.2:s<1.7?1:s<3.8?1-(s-1.7)/2.1:0;return t*t*(3-2*t)};
function stop(){cancelAnimationFrame(raf);cv?.remove();cv=null}
function start(box,e){stop();const k=cv=document.createElement('canvas'),c=k.getContext('2d'),d=Math.min(devicePixelRatio||1,3),ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches,t0=performance.now();k.setAttribute('role','img');k.setAttribute('aria-label','Bewegung: '+e.n);box.prepend(k);
 const f=j=>{const w=Math.round(k.clientWidth*d),h=Math.round(k.clientHeight*d);if(w&&(k.width!==w||k.height!==h)){k.width=w;k.height=h}if(w)bild(c,w,h,e,ruhig?1:phase((j-t0)/1000));if(!ruhig||!w)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
return{alle:B,da,bild,start,stop}})();
