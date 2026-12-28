const BILD={};
// Zeichnung | Name | Hauptmuskeln | stark beteiligt | leicht beteiligt | Bewegung[:Gerät]
const MUSKEL={br:'Brust',vs:'Vordere Schulter',ss:'Seitliche Schulter',hs:'Hintere Schulter',bi:'Bizeps',tr:'Trizeps',ua:'Unterarme',la:'Latissimus',or:'Oberer Rücken',ur:'Unterer Rücken',bh:'Bauch',sb:'Seitlicher Bauch',po:'Po',qu:'Beinstrecker',bb:'Beinbeuger',ad:'Adduktoren',ab:'Abduktoren',wa:'Waden',sc:'Schienbein'};
const KATALOG=`
seated-leg-curl|Beinbeuger sitzend|bb||wa|legcurl
hack-squat|Hackenschmidt|qu|po|ad|hack
face-pull|Face Pulls am Kabel|hs|or|ss bi|face
cable-rear-delt-fly|Hintere Schulter einarmig am Kabel|hs|or|ss|revfly:1
chest-supported-row|Kurzhantelrudern auf der Schrägbank|or|la hs|bi|rowincl
hip-thrust|Hip Thrust Maschine|po|bb|qu|thrust:ma
smith-machine-hip-thrust|Hip Thrust Multipresse|po|bb|qu|thrust:mp
cable-kickback|Glute Kickback|po|bb||kickback:kabel
hip-adduction|Adduktion|ad|||addukt
seated-calf-raise|Wadenheben|wa|||calfsit
leg-extension|Beinstrecker|qu|||legext
hammer-curl|Hammer Curls|bi|ua||curl:hammer
incline-dumbbell-curl|Bizeps-Curls Schrägbank|bi||ua|curlincl
wide-grip-lat-pulldown|Latziehen breit|la|or bi|hs|lat:breit
smith-machine-incline-bench-press|Schrägbankdrücken Multipresse|br|vs tr||incl:mp
machine-lateral-raise|Seitheben Maschine|ss||or|latmach
cable-lateral-raise|Seitheben Kabel|ss||or|latraise:kabel
machine-shoulder-press|Schulterdrücken Maschine|vs|ss tr||ohp:ma
machine-row|Rudern eng, brustgestützte Maschine|or la|bi|hs|rowmach
seated-cable-row|Kabelrudern eng, sitzend|la or|bi|hs ur|rowsit
dumbbell-row|Kurzhantelrudern einarmig|la|or bi|hs|row1
pec-deck|Flys Brust|br||vs|pec
dumbbell-overhead-triceps-extension|Trizeps über Kopf|tr|||overhead:kh1
bench-press|Bankdrücken|br|tr vs||bench:lh
dumbbell-bench-press|Bankdrücken Kurzhantel|br|tr vs||bench:kh
smith-machine-bench-press|Bankdrücken Multipresse|br|tr vs||bench:mp
machine-chest-press|Brustpresse Maschine|br|tr vs||chestmach
decline-chest-press|Brustpresse abwärts Maschine|br|tr|vs|chestmach:ab
incline-bench-press|Schrägbankdrücken Langhantel|br|vs tr||incl:lh
incline-dumbbell-press|Schrägbankdrücken Kurzhantel|br|vs tr||incl:kh
incline-hammer-grip-dumbbell-press|Schrägbankdrücken Hammergriff|br|vs tr||incl:hammer
decline-bench-press|Negativ-Bankdrücken Langhantel|br|tr|vs|decl:lh
decline-dumbbell-press|Negativ-Bankdrücken Kurzhantel|br|tr|vs|decl:kh
wide-grip-bench-press|Bankdrücken breit|br|vs|tr|bench:breit
one-arm-dumbbell-bench-press|Bankdrücken Kurzhantel einarmig|br|tr vs|bh sb|bench:kh1
dumbbell-fly|Flys Kurzhantel Flachbank|br||vs|fly
incline-dumbbell-fly|Flys Kurzhantel Schrägbank|br|vs||flyincl
decline-dumbbell-fly|Flys Kurzhantel Negativbank|br||vs|decl:fly
cable-fly|Flys am Kabelturm|br||vs|cablefly
incline-cable-fly|Flys am Kabel Schrägbank|br|vs||flyincl:kabel
flat-bench-cable-fly|Flys am Kabel Flachbank|br||vs|fly:kabel
push-up|Liegestütze|br|tr vs|bh|pushup
wide-push-up|Liegestütze breit|br|vs|tr bh|pushup:breit
diamond-push-up|Liegestütze eng|tr|br vs|bh|pushup:eng
incline-push-up|Liegestütze erhöht|br|tr vs|bh|pushup:hoch
decline-push-up|Liegestütze Füße erhöht|br|vs tr|bh|pushup:fuss
weighted-push-up|Liegestütze mit Gewicht|br|tr vs|bh|pushup:gew
chest-dip|Dips Brust|br|tr vs||dip:brust
dumbbell-pullover|Überzüge Kurzhantel|la|br|tr|pullover
bent-arm-pullover|Überzüge Langhantel|la|br|tr|pullover:lh
lat-pulldown|Latziehen|la|or bi|hs|lat
close-grip-lat-pulldown|Latziehen eng|la|bi or|hs|lat:eng
straight-arm-pulldown|Überzüge am Kabel stehend|la||tr hs|armpull
pull-up|Klimmzüge|la|or bi|ua hs|pullup
chin-up|Klimmzüge Untergriff|la bi|or|ua|pullup:unter
neutral-grip-pull-up|Klimmzüge Parallelgriff|la|bi or|ua|pullup:par
weighted-pull-up|Klimmzüge mit Gewicht|la|or bi|ua hs|pullup:gew
assisted-pull-up|Klimmzüge mit Unterstützung|la|or bi|hs|pullup:hilfe
barbell-row|Langhantelrudern vorgebeugt|la or|bi|hs ur|rowbent:lh
pendlay-row|Pendlay-Rudern|or la|bi|hs ur|rowbent:pend
dumbbell-bent-over-row|Kurzhantelrudern vorgebeugt|la or|bi|hs ur|rowbent:kh
smith-machine-row|Rudern Multipresse|la or|bi|hs ur|rowbent:mp
t-bar-row|T-Bar-Rudern|or la|bi|hs ur|rowbent:tb
meadows-row|Meadows-Rudern|la|or bi|hs|meadows
single-arm-cable-row|Kabelrudern einarmig|la|or bi|hs|row1k
inverted-row|Rudern am Körpergewicht|or la|bi|hs bh|invrow
barbell-rear-delt-row|Langhantelrudern hintere Schulter|hs|or|bi|rowbent:lhh
dumbbell-rear-delt-row|Kurzhantelrudern hintere Schulter|hs|or|bi|row1:h
smith-machine-rear-delt-row|Rudern hintere Schulter Multipresse|hs|or|bi|rowbent:mph
reverse-pec-deck|Butterfly Reverse|hs|or||revpec
reverse-fly|Reverse Flys Kurzhantel|hs|or||revbent
head-supported-rear-delt-raise|Reverse Flys, Kopf abgestützt|hs|or||revbent:kopf
bent-over-cable-lateral-raise|Reverse Flys am Kabel vorgebeugt|hs|or|ss|revbent:kabel
lying-rear-lateral-raise|Reverse Flys liegend|hs|or||bauchlage:flach
band-pull-apart|Band auseinanderziehen|hs|or||revfly:band
prone-y-raise|Y-Heben auf der Schrägbank|or|hs||bauchlage:y
prone-t-raise|T-Heben auf der Schrägbank|or hs|||bauchlage:t
overhead-press|Schulterdrücken Langhantel stehend|vs|ss tr|bh|ohpst:lh
seated-military-press|Schulterdrücken Langhantel sitzend|vs|ss tr||ohp:lh
dumbbell-shoulder-press|Schulterdrücken Kurzhantel sitzend|vs|ss tr||ohp:kh
standing-dumbbell-press|Schulterdrücken Kurzhantel stehend|vs|ss tr|bh|ohpst:kh
arnold-press|Arnold Press|vs ss|tr||ohp:arnold
smith-machine-overhead-press|Schulterdrücken Multipresse|vs|ss tr||ohp:mp
push-press|Push Press|vs|tr ss|qu po|ohpst:push
landmine-press|Landmine-Drücken|vs|br tr|bh|landpress
one-arm-dumbbell-shoulder-press|Schulterdrücken Kurzhantel einarmig|vs|ss tr|sb|ohpst:kh1
pike-push-up|Pike-Liegestütze|vs|tr ss||pike
lateral-raise|Seitheben Kurzhantel|ss||or|latraise:kh
front-raise|Frontheben Kurzhantel|vs||br|front:kh
cable-front-raise|Frontheben am Kabel|vs||br|front:kabel
plate-front-raise|Frontheben mit Scheibe|vs||br|front:pl
barbell-upright-row|Aufrechtes Rudern Langhantel|ss|or|bi vs|upright:lh
dumbbell-upright-row|Aufrechtes Rudern Kurzhantel|ss|or|bi vs|upright:kh
cable-upright-row|Aufrechtes Rudern am Kabel|ss|or|bi vs|upright:kabel
smith-machine-upright-row|Aufrechtes Rudern Multipresse|ss|or|bi vs|upright:mp
barbell-shrug|Schulterheben Langhantel|or||ua|shrug:lh
dumbbell-shrug|Schulterheben Kurzhantel|or||ua|shrug:kh
cable-shrug|Schulterheben am Kabel|or||ua|shrug:kabel
smith-machine-shrug|Schulterheben Multipresse|or||ua|shrug:mp
dumbbell-external-rotation|Außenrotation Kurzhantel|hs||or|aussen
cable-internal-rotation|Innenrotation am Kabel|vs||br|innen
bicep-curl|Bizeps-Curls Kurzhantel|bi||ua|curl:kh
alternating-dumbbell-curl|Bizeps-Curls Kurzhantel im Wechsel|bi||ua|curl:wechsel
seated-dumbbell-curl|Bizeps-Curls Kurzhantel sitzend|bi||ua|curlsitz
barbell-curl|Bizeps-Curls Langhantel|bi||ua|curl:lh
wide-grip-barbell-curl|Bizeps-Curls Langhantel breit|bi||ua|curl:breit
ez-bar-curl|Bizeps-Curls SZ-Stange|bi||ua|curl:sz
close-grip-ez-bar-curl|Bizeps-Curls SZ-Stange eng|bi||ua|curl:eng
cable-curl|Bizeps-Curls am Kabelturm|bi||ua|curl:kabel
one-arm-cable-curl|Bizeps-Curls am Kabel einarmig|bi||ua|curl:kabel1
rope-hammer-curl|Hammer Curls am Seil|bi|ua||curl:seil
high-cable-curl|Bizeps-Curls am hohen Kabel|bi|||curlhoch
lying-cable-curl|Bizeps-Curls am Kabel liegend|bi||ua|curllieg
preacher-curl|Preacher Curls SZ-Stange|bi||ua|preacher:sz
barbell-preacher-curl|Preacher Curls Langhantel|bi||ua|preacher:lh
one-arm-dumbbell-preacher-curl|Preacher Curls Kurzhantel einarmig|bi||ua|preacher:kh1
hammer-preacher-curl|Preacher Curls Hammergriff|bi|ua||preacher:hammer
cable-preacher-curl|Preacher Curls am Kabel|bi||ua|preacher:kabel
machine-bicep-curl|Bizepsmaschine|bi||ua|preacher:ma
concentration-curl|Konzentrationscurls|bi||ua|curlkonz
spider-curl|Spider Curls|bi||ua|spider
prone-incline-dumbbell-curl|Bizeps-Curls bäuchlings auf der Schrägbank|bi||ua|curlbauch
drag-curl|Drag Curls|bi||ua hs|drag
hammer-curl-across-body|Hammer Curls vor dem Körper|bi|ua||curlkreuz
zottman-curl|Zottman Curls|bi ua|||curl:zott
reverse-curl|Reverse Curls|ua|bi||curl:rev
wrist-curl|Handgelenk-Curls|ua|||handg
wrist-extension|Handgelenk-Strecken|ua|||handg:auf
triceps-pushdown|Trizepsdrücken am Kabel|tr|||pushdown
rope-triceps-pushdown|Trizepsdrücken am Seil|tr|||pushdown:seil
v-bar-triceps-pushdown|Trizepsdrücken V-Griff|tr|||pushdown:v
reverse-grip-triceps-pushdown|Trizepsdrücken Untergriff|tr||ua|pushdown:unter
overhead-cable-extension|Trizeps über Kopf am Kabel|tr|||overhead:kabel
one-arm-dumbbell-triceps-extension|Trizeps über Kopf Kurzhantel einarmig|tr|||overhead:einarm
seated-overhead-barbell-triceps-extension|Trizeps über Kopf Langhantel sitzend|tr|||overhead:lh
skull-crusher|French Press SZ-Stange|tr|||skull:lh
two-dumbbell-skullcrusher|French Press Kurzhantel|tr|||skull:kh
lying-cable-triceps-extension|French Press am Kabel|tr|||skull:kabel
incline-barbell-triceps-extension|French Press Schrägbank|tr|||skullincl
machine-triceps-extension|Trizepsmaschine|tr|||trima
triceps-kickback|Trizeps-Kickbacks|tr||hs|trikick
close-grip-bench-press|Enges Bankdrücken|tr|br vs||bench:eng
smith-machine-close-grip-bench-press|Enges Bankdrücken Multipresse|tr|br vs||bench:mpeng
jm-press|JM Press|tr|br|vs|skull:jm
dip|Dips|tr|br vs||dip
assisted-dip|Dips mit Unterstützung|tr|br vs||dip:hilfe
weighted-dip|Dips mit Gewicht|tr|br vs||dip:gew
bench-dip|Dips an der Bank|tr|vs|br|bankdip
back-squat|Kniebeugen|qu po|ad|ur bb|squat:lh
front-squat|Frontkniebeugen|qu|po|ad or|squat:front
smith-machine-squat|Kniebeugen Multipresse|qu|po|ad|squat:mp
goblet-squat|Goblet Squat|qu|po|ad bh|squat:goblet
dumbbell-squat|Kniebeugen Kurzhantel|qu|po|ad|squat:kh
belt-squat|Belt Squat|qu|po|ad|squat:gurt
bodyweight-squat|Kniebeugen ohne Gewicht|qu|po|ad|squat:frei
dumbbell-sumo-squat|Sumo-Kniebeugen Kurzhantel|ad po|qu||sumosq
narrow-stance-hack-squat|Hackenschmidt eng|qu|po||hack:eng
smith-machine-hack-squat|Hackenschmidt Multipresse|qu|po||squat:mphack
sissy-squat|Sissy Squat|qu|||sissy
leg-press|Beinpresse|qu|po|ad bb|legpress
narrow-stance-leg-press|Beinpresse eng|qu|po||legpress:eng
bulgarian-split-squat|Bulgarian Split Squats|qu po|ad|bb|bulgar:frei
smith-machine-bulgarian-split-squat|Bulgarian Split Squats Multipresse|qu po|ad|bb|bulgar:mp
split-squat|Split Squats|qu|po|ad|lunge:frei
smith-machine-split-squat|Split Squats Multipresse|qu|po|ad|lunge:mp
dumbbell-lunge|Ausfallschritte Kurzhantel|qu po|ad|bb|lunge:kh
barbell-lunge|Ausfallschritte Langhantel|qu po|ad|bb|lunge:lh
walking-lunge|Ausfallschritte gehend|qu po|ad|bb|lunge:gehend
reverse-lunge|Ausfallschritte rückwärts|po qu|ad|bb|lunge:rueck
lateral-lunge|Seitliche Ausfallschritte|ad qu|po||seitl
dumbbell-step-up|Step-ups Kurzhantel|qu po||bb|stepup
standing-leg-curl|Beinbeuger stehend|bb||wa|legcurlst
lying-leg-curl|Beinbeuger liegend|bb||wa|legcurlli
nordic-curl|Nordic Curls|bb||wa po|nordic
romanian-deadlift|Rumänisches Kreuzheben|bb po|ur|ad ua|rdl:lh
dumbbell-romanian-deadlift|Rumänisches Kreuzheben Kurzhantel|bb po|ur|ad ua|rdl:kh
smith-machine-romanian-deadlift|Rumänisches Kreuzheben Multipresse|bb po|ur|ad|rdl:mp
single-leg-romanian-deadlift|Rumänisches Kreuzheben einbeinig|bb po|ur|ab|rdl1
good-morning|Good Mornings|bb|po ur|ad|goodm:lh
smith-machine-good-morning|Good Mornings Multipresse|bb|po ur|ad|goodm:mp
deadlift|Kreuzheben|po ur|bb qu|or ua|dead:lh
sumo-deadlift|Sumo-Kreuzheben|po ad|qu ur|bb or|sumodead
trap-bar-deadlift|Kreuzheben Trap-Bar|qu po|ur|bb or|dead:trap
smith-machine-deadlift|Kreuzheben Multipresse|po ur|bb qu|or|dead:mp
dumbbell-deadlift|Kreuzheben Kurzhantel|po|bb ur|qu|dead:kh
rack-pull|Rack Pulls|ur|po or|bb ua|rackpull
back-extension|Rückenstrecker|ur|po bb||hyper
glute-focused-back-extension|Rückenstrecker, Fokus Po|po|bb|ur|hyper
reverse-hyperextension|Reverse Hyperextension|po|ur bb||revhyper
kettlebell-swing|Kettlebell Swings|po|bb ur|vs|swing
cable-pull-through|Pull-Through am Kabel|po|bb|ur|pullth
dumbbell-hip-thrust|Hip Thrust Kurzhantel|po|bb|qu|thrust:kh
barbell-glute-bridge|Glute Bridge Langhantel|po|bb||bridge:lh
glute-bridge|Glute Bridge|po|bb||bridge
machine-glute-kickback|Glute-Kickback-Maschine|po|bb||kickback:ma
hip-abduction|Abduktion Maschine|ab|po||abdukt
cable-standing-hip-abduction|Abduktion am Kabel|ab|po||cabl:ab
cable-standing-hip-adduction|Adduktion am Kabel|ad|||cabl:ad
copenhagen-plank|Copenhagen Plank|ad|sb||seitst:cop
standing-calf-raise|Wadenheben stehend|wa|||calf:ma
barbell-standing-calf-raise|Wadenheben stehend Langhantel|wa|||calf:lh
smith-machine-reverse-calf-raise|Schienbeinheben Multipresse|sc|||tib:mp
leg-press-calf-raise|Wadenheben Beinpresse|wa|||calfpress
single-leg-calf-raise|Wadenheben einbeinig|wa|||calf:ein
barbell-seated-calf-raise|Wadenheben sitzend Langhantel|wa|||calfsit:lh
donkey-calf-raise|Wadenheben vorgebeugt|wa|||donkey
tib-raise|Schienbeinheben|sc|||tib:wand
crunch|Crunches|bh||sb|crunch:bank
weighted-crunch|Crunches mit Gewicht|bh||sb|crunch:gew
cable-crunch|Crunches am Kabel|bh||sb|cablecrunch
decline-crunch|Crunches Negativbank|bh||sb|crunch:neg
reverse-crunch|Reverse Crunches|bh||sb|revcrunch
bicycle-crunch|Fahrrad-Crunches|bh sb|||rad
hanging-leg-raise|Beinheben hängend|bh||sb ua|hangleg
hanging-knee-raise|Knieheben hängend|bh||sb ua|hangknee
captain-s-chair-knee-raise|Knieheben am Gerät|bh||sb|kapitaen
lying-leg-raise|Beinheben liegend|bh||sb|lyingleg
ab-wheel-rollout|Ab-Wheel|bh|la|sb|abrad
plank|Unterarmstütz|bh|sb|vs|plank
weighted-plank|Unterarmstütz mit Gewicht|bh|sb|vs|plank:gew
side-plank|Seitstütz|sb||bh ab|seitst
russian-twist|Russian Twist|sb|bh||twist
weighted-russian-twist|Russian Twist mit Gewicht|sb|bh||twist:gew
woodchop|Holzhacker am Kabel|sb|bh|vs|chop
pallof-press|Pallof Press|sb bh||vs|pallof
dumbbell-side-bend|Seitbeugen Kurzhantel|sb|||seitbeug
dead-bug|Dead Bug|bh||sb|kaefer
hollow-hold|Hollow Hold|bh||sb|hohl
v-up|Klappmesser|bh||sb|klapp
mountain-climber|Mountain Climbers|bh|vs|qu|kletter
rowing|Rudergerät|la or|qu po|bi bb|rudern
running|Laufband|qu wa|bb po||lauf
treadmill-incline-walk|Laufband mit Steigung|po wa|bb qu||lauf:steig
stair-climbing|Stepper|po qu|wa|bb|stepper
elliptical|Crosstrainer|qu po|bb wa||cross
assault-bike|Assault Bike|qu|po bb|vs|fahrrad:air
cycling|Fahrrad-Ergometer|qu|po wa|bb|fahrrad
ski-erg|Ski-Ergometer|la|tr bh|po|ski
battle-ropes|Battle Ropes|vs|ss ua|bh|seile
cable-lateral-raise|Seitheben Kabel einarmig, hinterm Rücken|ss||or|latraise:hinten
`.trim().split('\n').map(z=>{const[b,n,h,s,l,m]=z.split('|'),w=x=>x?x.split(' '):[],[mo,g]=(m||'').split(':');return{b,n,h:w(h),s:w(s),l:w(l),m:mo,g:g||''}});
