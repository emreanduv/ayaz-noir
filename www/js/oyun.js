/* =====================================================================
   AYAZ — oyun: ses, fizik, Ayaz, serseriler, mermiler, ağır çekim, çay,
   kamera, çizim, çizgi roman, Serbest mod, rehber, döngü, açılış.
   Oynanış: Darkwing Duck (NES) yan kaydırmalı düzeni + Max Payne ağır çekim/atlayış.
   ===================================================================== */
'use strict';
let state='title',mode='story',lv=null,lvIdx=0,pl=null,ents=[],mermi=[],parts=[],items=[],dlights=[];
let vurusDur=0,cam={x:0,y:0,sx:0},zt=0,shake=0,ts=1,slowOn=false,cpAt=null,cpCay=0,comicQ=null,deadT=0,endT=0;
let free={wave:0,score:0,next:0,kills:0,bestShown:false,goal:false};
const DT=1/60;

/* ---------- ses: sentez müzik ve efektler ---------- */
let AC=null,master=null,musBus=null,musLP=null,sfxBus=null,sfxLP=null,NOISE=null,windSrc=null,windG=null;
function initAudio(){if(AC){if(AC.state==='suspended')AC.resume();return;}
 try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.55;master.connect(AC.destination);
  musLP=AC.createBiquadFilter();musLP.type='lowpass';musLP.frequency.value=6000;musBus=AC.createGain();musBus.gain.value=.5;musBus.connect(musLP);musLP.connect(master);
  sfxLP=AC.createBiquadFilter();sfxLP.type='lowpass';sfxLP.frequency.value=12000;sfxBus=AC.createGain();sfxBus.gain.value=.9;sfxBus.connect(sfxLP);sfxLP.connect(master);
  NOISE=AC.createBuffer(1,AC.sampleRate*1.5,AC.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  windG=AC.createGain();windG.gain.value=0;const wf=AC.createBiquadFilter();wf.type='bandpass';wf.frequency.value=420;wf.Q.value=0.6;
  windSrc=AC.createBufferSource();windSrc.buffer=NOISE;windSrc.loop=true;windSrc.connect(wf);wf.connect(windG);windG.connect(master);windSrc.start();
 }catch(e){AC=null;}}
const ses=()=>AC&&save.sound;
function env(gn,t0,a,d,v){gn.gain.setValueAtTime(0.0001,t0);gn.gain.exponentialRampToValueAtTime(v,t0+a);gn.gain.exponentialRampToValueAtTime(0.0001,t0+a+d);}
function osc(type,f,t0,a,d,v,slide,bus){if(!ses())return;const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t0);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(20,slide),t0+a+d);env(gn,t0,a,d,v);o.connect(gn);gn.connect(bus||sfxBus);o.start(t0);o.stop(t0+a+d+.05);}
function noise(t0,d,v,ft,f,q=1,bus){if(!ses())return;const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),gn=AC.createGain();s.buffer=NOISE;fl.type=ft;fl.frequency.value=f;fl.Q.value=q;env(gn,t0,.003,d,v);s.connect(fl);fl.connect(gn);gn.connect(bus||sfxBus);s.start(t0,Math.random());s.stop(t0+d+.05);}
function tone(f,d,type='square',v=.1,slide=0,delay=0){if(!ses())return;osc(type,f,AC.currentTime+delay,.005,d,v,slide?f+slide:0);}
const SFX={
 tabanca(v=1){if(!ses())return;const t0=AC.currentTime;noise(t0,.14,.5*v,'bandpass',1500,.8);noise(t0,.05,.35*v,'highpass',4000);osc('sine',150,t0,.002,.16,.5*v,45);noise(t0,.22,.42*v,'lowpass',420,.7);osc('sine',72,t0,.002,.2,.55*v,38);noise(t0+.03,.5,.06*v,'bandpass',900,.5);},
 kovan(){if(!ses())return;const t0=AC.currentTime;const f=2900+Math.random()*900;osc('triangle',f,t0,.001,.05,.035);osc('triangle',f*1.5,t0+.04,.001,.04,.02);},
 pompali(v=1){if(!ses())return;const t0=AC.currentTime;noise(t0,.3,.6*v,'lowpass',2200);noise(t0,.08,.4*v,'highpass',3000);osc('sine',110,t0,.002,.28,.6*v,35);noise(t0+.32,.04,.2*v,'bandpass',2500,4);noise(t0+.42,.04,.2*v,'bandpass',1800,4);},
 dusman(v){if(!ses())return;const t0=AC.currentTime;noise(t0,.12,.32*v,'bandpass',1100,.9);osc('sine',130,t0,.002,.12,.3*v,50);},
 sekme(){if(!ses())return;osc('sine',2600+Math.random()*900,AC.currentTime,.002,.13,.06,800);},
 vurus(){if(!ses())return;const t0=AC.currentTime;noise(t0,.08,.35,'lowpass',500);osc('sine',90,t0,.002,.1,.25,50);},
 can(){if(!ses())return;const t0=AC.currentTime;osc('sawtooth',160,t0,.005,.18,.08,90);noise(t0,.1,.2,'lowpass',700);},
 sarjor(){if(!ses())return;const t0=AC.currentTime;noise(t0,.03,.2,'bandpass',3000,5);noise(t0+.35,.03,.25,'bandpass',2200,5);noise(t0+.55,.03,.25,'bandpass',3600,6);},
 zipla(){if(!ses())return;noise(AC.currentTime,.12,.08,'lowpass',900);},
 kar(){if(!ses())return;noise(AC.currentTime,.07,.12,'lowpass',650);},
 cay(){if(!ses())return;const t0=AC.currentTime;for(let i=0;i<3;i++)osc('sine',320+i*20,t0+i*.13,.01,.09,.08,260);osc('triangle',2700,t0+.45,.002,.08,.05);osc('triangle',3400,t0+.5,.002,.06,.03);},
 aldi(){if(!ses())return;const t0=AC.currentTime;osc('triangle',880,t0,.004,.07,.06);osc('triangle',1320,t0+.06,.004,.1,.05);},
 agir(){if(!ses())return;const t0=AC.currentTime;osc('sawtooth',380,t0,.01,.5,.08,70);noise(t0,.5,.14,'lowpass',500);},
 kalp(){if(!ses())return;const t0=AC.currentTime;osc('sine',58,t0,.005,.12,.35,40);osc('sine',52,t0+.18,.005,.14,.28,38);},
 olum(){if(!ses())return;const t0=AC.currentTime;osc('sine',180,t0,.01,1.2,.25,40);noise(t0,.6,.15,'lowpass',400);},
 sayfa(){if(!ses())return;noise(AC.currentTime,.18,.1,'bandpass',2500,.6);},
 tus(){if(!ses())return;noise(AC.currentTime,.015,.05,'bandpass',3200,3);},
 kontrol(){if(!ses())return;const t0=AC.currentTime;[523,659,784].forEach((f,i)=>osc('triangle',f,t0+i*.07,.005,.25,.05));},
 telefon(){if(!ses())return;const t0=AC.currentTime;for(let i=0;i<8;i++){osc('sine',i%2?1600:1300,t0+i*.05,.002,.045,.03);}},
 siren(){if(!ses())return;const t0=AC.currentTime;const o=AC.createOscillator(),gn=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(700,t0);for(let i=0;i<4;i++){o.frequency.linearRampToValueAtTime(1050,t0+i*.6+.3);o.frequency.linearRampToValueAtTime(700,t0+i*.6+.6);}gn.gain.setValueAtTime(.0001,t0);gn.gain.exponentialRampToValueAtTime(.05,t0+.3);gn.gain.exponentialRampToValueAtTime(.0001,t0+2.4);o.connect(gn);gn.connect(sfxBus);o.start(t0);o.stop(t0+2.5);},
 dalga(){if(!ses())return;const t0=AC.currentTime;[294,349,440].forEach((f,i)=>osc('sawtooth',f,t0+i*.12,.01,.35,.04,f*0.98));}};
// müzik: piyano (üçgen + sinüs), yaylı döşeme (süzülmüş testere), bas, fırça
const NTF=n=>{const m=/^([A-G])(b|s)?(\d)$/.exec(n);if(!m)return 0;const st={C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]==='s'?1:m[2]==='b'?-1:0);return 440*Math.pow(2,(st-9)/12+(+m[3]-4));};
const SONGS={
 prolog:{bpm:66,ch:[['D3','F3','A3'],['Bb2','D3','F3'],['G2','Bb2','D3'],['A2','Cs3','E3']],
  mel:['D5','.','F5','E5','D5','.','A4','.','.','.','.','.','.','.','.','.','Bb4','.','D5','C5','Bb4','.','A4','.','G4','.','.','.','.','.','.','.',
       'D5','.','F5','E5','D5','.','A5','.','G5','.','F5','.','E5','.','.','.','F5','.','E5','D5','Cs5','.','.','.','.','.','.','.','.','.','.','.'],dr:0},
 tunel:{bpm:84,ch:[['A2','C3','E3'],['F2','A2','C3'],['D2','F2','A2'],['E2','Gs2','B2']],
  mel:['A4','.','.','C5','B4','.','A4','.','E5','.','.','.','.','.','.','.','F5','.','E5','.','D5','.','C5','.','B4','.','.','.','Gs4','.','.','.'],dr:1,puls:true},
 serbest:{bpm:100,ch:[['E2','G2','B2'],['C2','E2','G2'],['A2','C3','E3'],['B2','Ds3','Fs3']],
  mel:['E5','.','G5','.','Fs5','E5','.','B4','.','.','.','.','.','.','.','.','C5','.','E5','.','D5','C5','.','A4','.','.','B4','.','.','.','.','.'],dr:2,puls:true}};
let musKey=null,musStep=0,musNext=0;
function musicTick(){if(!ses()||(window.SesKurtarici&&SesKurtarici.disMuzik&&SesKurtarici.disMuzik())){return;}/* G140: Spotify/YouTube çalarken oyun müziği susar, efektler sürer */
 const k=state==='title'?'prolog':(lv?lv.muzik:null);if(!k||uiPaused()&&state!=='title'){return;}
 if(k!==musKey){musKey=k;musStep=0;musNext=AC.currentTime+.1;}
 const S=SONGS[k],st=60/S.bpm/2;if(musNext<AC.currentTime-.2)musNext=AC.currentTime+.02;
 while(musNext<AC.currentTime+.25){const i=musStep,t0=musNext,bar=Math.floor(i/8)%S.ch.length,C=S.ch[bar];
  if(i%8===0){for(const n of C){const f=NTF(n);for(const dt of[-3,3]){const o=AC.createOscillator(),gn=AC.createGain(),fl=AC.createBiquadFilter();o.type='sawtooth';o.frequency.value=f*2;o.detune.value=dt*3;fl.type='lowpass';fl.frequency.value=900;
     gn.gain.setValueAtTime(.0001,t0);gn.gain.linearRampToValueAtTime(.018,t0+st*2);gn.gain.linearRampToValueAtTime(.012,t0+st*6);gn.gain.linearRampToValueAtTime(.0001,t0+st*8.2);o.connect(fl);fl.connect(gn);gn.connect(musBus);o.start(t0);o.stop(t0+st*8.4);}}
   osc('sine',NTF(C[0]),t0,.01,st*7,.16,0,musBus);}
  if(S.puls&&i%2===0)osc('triangle',NTF(C[0])*(i%4?2:1),t0,.005,st*.8,.07,0,musBus);
  const m=S.mel[i%S.mel.length];if(m&&m!=='.'){const f=NTF(m);osc('triangle',f,t0,.004,st*3.2,.075,0,musBus);osc('sine',f*2,t0,.002,st*1.2,.02,0,musBus);}
  if(S.dr&&state==='play'){if(i%8===0||(S.dr>1&&i%8===5))osc('sine',62,t0,.003,.16,.3,40,musBus);if(i%8===4)noise(t0,.12,.09,'bandpass',1800,.7,musBus);if(S.dr>1||i%2)noise(t0,.03,.025,'highpass',7000,1,musBus);}
  musStep++;musNext+=st;}}
function sesOrtam(){if(!AC)return;const dis=lv&&lv.dis&&!icerde(pl?pl.x:0,pl?pl.y-10:0);const hedef=!save.sound?0:(state==='title'?.03:state==='play'||state==='dead'?(dis?.05:.012):0.01);
 windG.gain.setTargetAtTime(hedef,AC.currentTime,.4);
 const lp=slowOn?650:6000,lp2=slowOn?1800:12000;musLP.frequency.setTargetAtTime(lp,AC.currentTime,.12);sfxLP.frequency.setTargetAtTime(lp2,AC.currentTime,.12);}

/* ---------- harita yardımcıları ---------- */
const SOLID='#';
function tile(tx,ty){if(tx<0||tx>=lv.w)return '#';if(ty<0||ty>=lv.h)return '.';return lv.g[ty][tx];}
const solidAt=(x,y)=>tile(Math.floor(x/T),Math.floor(y/T))==='#';
function matAt(tx,ty){for(let i=lv.mats.length-1;i>=0;i--){const m=lv.mats[i];if(tx>=m[0]&&tx<=m[2]&&ty>=m[1]&&ty<=m[3])return m[4];}return lv.mat;}
function icerde(x,y){if(!lv)return false;const tx=x/T,ty=y/T;return lv.rooms.some(r=>tx>=r[0]&&tx<=r[2]+1&&ty>=r[1]&&ty<=r[3]+1);}
function los(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/6);for(let i=1;i<n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;if(solidAt(x,y))return false;}return true;}
// varlık: x (orta), y (ayak), hw (yarı genişlik), h (boy)
function moveX(e,dx){if(!dx)return false;const nx=e.x+dx,edge=nx+(dx>0?e.hw:-e.hw),tx=Math.floor(edge/T);
 for(let y=e.y-e.h+1;y<e.y;y+=8){if(tile(tx,Math.floor(y/T))==='#'){e.x=dx>0?tx*T-e.hw-0.01:(tx+1)*T+e.hw+0.01;return true;}}
 if(tile(tx,Math.floor((e.y-1)/T))==='#'){e.x=dx>0?tx*T-e.hw-0.01:(tx+1)*T+e.hw+0.01;return true;}
 e.x=nx;return false;}
function moveY(e,dy){e.onGround=false;if(!dy)return false;const ny=e.y+dy;
 if(dy>0){const ty=Math.floor(ny/T),oy=Math.floor((e.y-0.01)/T);
  for(let x=e.x-e.hw+1;x<=e.x+e.hw-1;x+=Math.max(1,e.hw-1)){const tx=Math.floor(x/T),c=tile(tx,ty);
   const ust=c==='#'||((c==='='||(c==='H'&&tile(tx,ty-1)!=='H'))&&ty>oy&&!e.drop);
   if(ust&&ty*T>=e.y-0.01){e.y=ty*T;e.vy=0;e.onGround=true;return true;}}
  e.y=ny;return false;}
 const ty=Math.floor((ny-e.h)/T);for(let x=e.x-e.hw+1;x<=e.x+e.hw-1;x+=Math.max(1,e.hw-1)){if(tile(Math.floor(x/T),ty)==='#'){e.y=(ty+1)*T+e.h;e.vy=0;return true;}}
 e.y=ny;return false;}
function zeminVar(x,y){const c=tile(Math.floor(x/T),Math.floor((y+2)/T));return c==='#'||c==='='||c==='H';}

/* ---------- bölüm kurma ---------- */
function yeniOyuncu(x,y){return{x,y,vx:0,vy:0,hw:5,h:26,f:1,an:'idle',onGround:false,hp:100,healTo:0,cay:0,sil:'tabanca',sarjor:12,dolum:0,fisek:0,
 slow:60,ates:0,atesCd:0,aim:0,dive:false,prone:0,hang:null,climb:0,ladder:false,drop:0,cayT:0,hasar:0,jumped:false,moved:0,grabCd:0,diveUsed:false,ayakT:0,sx:x};}
function kurBolum(L,cp){lv=L;ents=[];mermi=[];parts=[];items=[];dlights=[];
 const bas=cp||{x:L.baslangic[0],y:L.baslangic[1]};
 pl=yeniOyuncu(px(bas.x),py(bas.y));
 const sinir=cp?cp.x-1:-1;
 for(const e of L.ents){if(e.x<sinir)continue;const d=yeniDusman(e.t,px(e.x),py(e.y),e.v||0);if(window.geceEntKur)geceEntKur(d,e);ents.push(d);}
 for(const it of L.items){if(it.x/T<sinir)continue;items.push(Object.assign({al:false,t0:Math.random()*6},it));}
 L.deco.forEach(d=>{if(d.k==='kedi'){d.x0=d.x0??d.x;d.y0=d.y0??d.y;d.x=d.x0;d.y=d.y0;d.kac=0;}});
 if(cp)for(const tr of L.trig)if(tr.x<cp.x)tr.ok=true;
 cam.x=pl.x-W/2;cam.y=pl.y-VH*0.6;camClamp();cam.sx=0;
 karKur(L.dis?110:0);slowOn=false;ts=1;}
function yeniDusman(kind,x,y,v){const P=(DUS[kind]||DUS.serseri);return{kind,x,y,vx:0,vy:0,hw:5,h:kind==='kabadayi'?28:26,f:-1,hp:kind==='kabadayi'?7:4,st:'idle',stT:0,aimT:0,aim:0,ates:0,flash:0,
 dead:false,deadT:0,pal:P[v%P.length],homeX:x,an:'idle',onGround:false,burst:0,crouch:0,react:0.22+Math.random()*0.3,uyan:false,ph:Math.random()*6,dusme:0};}
function startChapter(i,cp){if(!CH[i]||!CH[i].var){toast(t('soon'));return;}
 if(i>=TAM_SINIR&&!tamMi()){tamEkrani(()=>startChapter(i,cp),true,()=>goTitle());return;}
 $('ovTitle').hidden=true;mode='story';lvIdx=i;save.last=i;persist();const L=BOLUMLER[i]();cpAt=null;cpCay=0;
 kurBolum(L,null);
 if(L.comicBas&&!cp)comic(L.comicBas,()=>{state='play';});else state='play';}
function storyFrom(i){initAudio();hide('ovTitle');startChapter(i);}
function startFree(){initAudio();hide('ovTitle');mode='free';lvIdx=-1;cpAt=null;kurBolum(bolumSerbest(),null);pl.cay=2;
 free={wave:0,score:0,next:1.2,kills:0,bestShown:false,goal:false};state='play';if(!seen('serbest'))setTimeout(()=>{if(state==='play'&&!coachOn)showTip('serbest');},400);}
function restartLevel(full){if(mode==='free'){startFree();return;}if(mode==='gece'){geceBasla(geceNo,full?null:cpAt);return;}
 const L=BOLUMLER[lvIdx]();if(full){cpAt=null;cpCay=0;}kurBolum(L,cpAt);pl.cay=full?0:cpCay;state='play';}
function goTitle(){state='title';mode='story';lv=null;['ovPause','ovSet','ovHelp','ovWin','rateBox','ovSel','ovTam'].forEach(id=>$(id).hidden=true);coachHide();show('ovTitle');musKey=null;}

/* ---------- çizgi roman akışı ---------- */
function comic(key,sonra){const sayfa=COMIC[key];if(!sayfa){sonra&&sonra();return;}comicQ={key,sayfa,i:0,n:0,t:0,sonra};state='comic';SFX.sayfa();}
function oyunTus(tus){
 if(state==='comic'&&tus==='a'){const S=comicQ;const tot=S.sayfa[S.i].reduce((a,p)=>a+(LANG==='en'?p.en:p.tr).length+1,0);
  if(S.n<tot){S.n=tot;return;}S.i++;S.n=0;S.t=0;SFX.sayfa();if(S.i>=S.sayfa.length){const f=S.sonra;comicQ=null;state='play';f&&f();}return;}
 if(state==='dead'&&(mode==='story'||mode==='gece')&&deadT>1.1&&tus==='a'){restartLevel(false);return;}}

/* ---------- Ayaz ---------- */
let prevA=0,prevB=0,prevQ=0,prevE=0,prevD=0,prevU=0;
function oyuncu(dt){const p=pl,aP=inp.a&&!prevA,bH=inp.b,qP=inp.q&&!prevQ,eP=inp.e&&!prevE;
 p.ates=Math.max(0,p.ates-dt);p.atesCd-=dt;p.hasar=Math.max(0,p.hasar-dt);p.grabCd-=dt;p.cayT=Math.max(0,p.cayT-dt);
 if(p.healTo>0){const h=Math.min(p.healTo,dt*40);p.hp=Math.min(100,p.hp+h);p.healTo-=h;}
 if(p.mesgul>0){p.mesgul-=dt;p.vx=0;p.an=p.mesgulAn||'idle';gravity(p,dt);if(p.mesgul<=0&&p.mesgulSon){const f=p.mesgulSon;p.mesgulSon=null;f();}return;}
 if(window.geceEylem&&inp.b&&!prevB&&geceEylem(p)){p.atesKilit=true;return;}
 // ağır çekim
 if(qP){if(slowOn)slowOn=false;else if(p.slow>10){slowOn=true;SFX.agir();}}
 if(slowOn){p.slow-=dt/ (ts||1)*(p.dive?20:22)*ts;if(p.slow<=0){p.slow=0;slowOn=false;}}
 // çay
 if((eP&&p.hp<100&&p.cay>0)||(p.hp<35&&p.cay>0&&p.cayT<=0&&p.healTo<=0&&!p.hang&&!p.dive)){if(p.cay>0&&p.cayT<=0){p.cay--;p.cayT=0.7;p.healTo=55;SFX.cay();toast(t('cayUse'));}}
 // tutunma
 if(p.hang){hangUpdate(p,dt,aP);return;}
 // merdiven
 const midT=tile(Math.floor(p.x/T),Math.floor((p.y-10)/T)),altT=tile(Math.floor(p.x/T),Math.floor((p.y+2)/T));
 if(!p.ladder&&!p.dive&&((inp.up&&midT==='H')||(inp.down&&altT==='H'&&p.onGround))){p.ladder=true;p.x=Math.floor(p.x/T)*T+8;p.vx=0;if(inp.down&&altT==='H')p.y+=3;if(!seen('merdiven'))showTip('merdiven');}
 if(p.ladder){const c=tile(Math.floor(p.x/T),Math.floor((p.y-4)/T));p.vy=(inp.down?70:0)-(inp.up?70:0);p.an='ladder';
  if(aP){p.ladder=false;p.vy=-200;p.vx=(inp.right-inp.left)*80;}
  else{const oy=p.y;p.y+=p.vy*dt;if(c!=='H'&&tile(Math.floor(p.x/T),Math.floor((p.y-2)/T))!=='H'){p.ladder=false;if(inp.up){p.y=Math.floor(oy/T)*T;}}
   if(p.vy>0&&tile(Math.floor(p.x/T),Math.floor((p.y)/T))==='#'){p.y=Math.floor(p.y/T)*T;p.ladder=false;p.onGround=true;}
   if(p.vy===0)p.t0=(p.t0||0);}
  silahUpdate(p,dt,bH,false);return;}
 // atlayış / yere yatış
 if(p.prone>0){p.prone-=dt;p.vx*=0.85;moveX(p,p.vx*dt);p.an='prone';silahUpdate(p,dt,bH,true);if(p.prone<=0){p.an='idle';}gravity(p,dt);return;}
 if(p.dive){p.an='dive';moveX(p,p.vx*dt);p.vy=Math.min(p.vy+620*dt,420);const yer=moveY(p,p.vy*dt);silahUpdate(p,dt,bH,true);
  if(yer){p.dive=false;p.prone=0.42;p.vx*=0.4;toz(p.x,p.y,8,'kar');SFX.kar();shake=Math.max(shake,2);if(slowOn&&p.slowDive){slowOn=false;p.slowDive=false;}}return;}
 const yon=(inp.right?1:0)-(inp.left?1:0);
 p.crouch=inp.down&&p.onGround;
 if(p.crouch){p.vx*=0.7;p.h=16;}else{if(p.h!==26&&!solidAt(p.x,p.y-26)&&!solidAt(p.x-4,p.y-26)&&!solidAt(p.x+4,p.y-26))p.h=26;}
 const hiz=92*(p.hizK||1),ivme=p.onGround?900:520;
 if(!p.crouch){if(yon){p.vx+=yon*ivme*dt;p.vx=Math.max(-hiz,Math.min(hiz,p.vx));if(!p.atesHold)p.f=yon;}else{const s=Math.sign(p.vx);p.vx-=s*Math.min(Math.abs(p.vx),(p.onGround?1000:260)*dt);}}
 if(yon&&p.onGround&&!p.atesHold)p.f=yon;
 if(p.crouch&&yon)p.f=yon;
 // zıpla, in, atlayış
 if(aP){
  if(inp.down){const zem=tile(Math.floor(p.x/T),Math.floor((p.y+2)/T));
   if(p.onGround&&(zem==='='||zem==='H')){p.drop=0.25;p.y+=2;p.onGround=false;}
   else if((!p.diveUsed||p.onGround)&&!(lv&&lv.golge)){dalis(p,yon||p.f);}}
  else if(p.onGround){p.vy=-320*(p.ziplaK||1);p.onGround=false;p.jumped=true;SFX.zipla();toz(p.x,p.y,4,'kar');}}
 if(!inp.a&&p.vy<-140)p.vy=-140;
 p.drop=Math.max(0,p.drop-dt);
 const wasGround=p.onGround,ovy=p.vy;
 moveX(p,p.vx*dt);gravity(p,dt);
 if(p.onGround){p.diveUsed=false;if(!wasGround&&ovy>180){toz(p.x,p.y,5,'kar');SFX.kar();}}
 // tutunma kontrolü: kenar ve kanca
 if(!p.onGround&&p.grabCd<=0&&!p.tutunamaz){
  const hy=p.y-p.h;
  if(inp.up||p.vy>=0){for(let dx=-6;dx<=6;dx+=6){const tx=Math.floor((p.x+dx)/T),ty=Math.floor((hy-6)/T);for(const yy of[ty-1,ty,ty+1]){if(tile(tx,yy)==='o'){const ky=yy*T+4;if(Math.abs(hy-ky)<15){p.hang={k:'kanca',y:ky};p.y=ky+26;p.vx=0;p.vy=0;p.h=26;p.diveUsed=false;SFX.zipla();return;}}}}}
  {const ttx=Math.floor(p.x/T);for(const ty of[Math.floor((hy-4)/T),Math.floor((hy+6)/T)]){const top=ty*T;
    if(tile(ttx,ty)==='='&&hy-top>-8&&hy-top<14&&(p.vy>-80||inp.up)){p.hang={k:'kenar',tx:ttx,ty,top,ince:true};p.y=top+26;p.vx=0;p.vy=0;p.h=26;p.diveUsed=false;if(!seen('tutun'))showTip('tutun');return;}}}
  if(p.vy>-60&&(yon===p.f||inp.up)){const fx=p.x+p.f*(p.hw+2),tx=Math.floor(fx/T);
   for(const ty of[Math.floor((hy)/T),Math.floor((hy+8)/T)]){const top=ty*T;
    if(tile(tx,ty)==='#'&&tile(tx,ty-1)!=='#'&&tile(Math.floor(p.x/T),ty-1)!=='#'&&tile(Math.floor(p.x/T),ty)!=='#'&&hy-top>-6&&hy-top<10){
     p.hang={k:'kenar',tx,ty,top};p.x=p.f>0?tx*T-p.hw-0.5:(tx+1)*T+p.hw+0.5;p.y=top+26;p.vx=0;p.vy=0;p.h=26;p.diveUsed=false;if(!seen('tutun'))showTip('tutun');break;}}}}
 // animasyon
 if(p.onGround)p.an=p.crouch?'crouch':(Math.abs(p.vx)>12?'run':'idle');else p.an=p.vy<0?'jump':'fall';
 if(p.an==='run'){p.ayakT-=dt;if(p.ayakT<=0){p.ayakT=0.3;if(lv.dis&&!icerde(p.x,p.y-4))noise(AC?AC.currentTime:0,.04,.035,'lowpass',500);}p.moved+=Math.abs(p.vx*dt);if(Math.random()<0.15&&lv.dis)toz(p.x-p.f*3,p.y,1,'kar');}
 silahUpdate(p,dt,bH,false);}
function gravity(p,dt){p.vy=Math.min(p.vy+860*dt,430);moveY(p,p.vy*dt);}
function dalis(p,f){p.f=f;p.dive=true;p.diveUsed=true;p.vx=175*f;p.vy=p.onGround?-150:-60;p.onGround=false;p.h=12;SFX.zipla();
 if(p.slow>8&&!slowOn){slowOn=true;p.slowDive=true;p.slow-=10;SFX.agir();}
 markSeen('atlayis');}
function hangUpdate(p,dt,aP){const H=p.hang;p.an='hang';p.vx=0;p.vy=0;
 if(p.climb>0){p.climb-=dt;p.an='climb';if(p.climb<=0){p.hang=null;if(!H.ince)p.x=H.tx*T+(p.f>0?6:T-6);p.y=H.top;p.onGround=true;}return;}
 if(H.k==='kanca'){const yon=(inp.right?1:0)-(inp.left?1:0);if(yon){const nx=p.x+yon*42*dt;if(tile(Math.floor(nx/T),Math.floor((H.y-1)/T))==='o'||tile(Math.floor(nx/T),Math.floor((H.y+3)/T))==='o'){p.x=nx;p.f=yon;}}
  if(aP){p.hang=null;p.vy=-250;p.grabCd=0.25;SFX.zipla();return;}if(inp.down&&!prevD){p.hang=null;p.grabCd=0.3;return;}
  silahUpdate(p,dt,inp.b,false,true);return;}
 if(H.ince){const yon=(inp.right?1:0)-(inp.left?1:0);if(yon){const nx=p.x+yon*42*dt;if(tile(Math.floor(nx/T),H.ty)==='='){p.x=nx;p.f=yon;H.tx=Math.floor(nx/T);}}}
 if(aP||(inp.up&&!prevU)){p.climb=0.24;SFX.zipla();return;}
 if(inp.down&&!prevD){p.hang=null;p.grabCd=0.35;p.y+=1;}}

/* ---------- silah ---------- */
function hedefBul(p,ox,oy,taban){let en=null,enS=1e9;
 for(const e of ents){if(e.dead||e.nisanYok)continue;const ex=e.x,ey=e.y-(e.crouch>0?10:17);const dx=ex-ox,dy=ey-oy;if(dx*p.f<4)continue;const d=Math.hypot(dx,dy);if(d>235)continue;
  const a=Math.atan2(dy,Math.abs(dx));if(Math.abs(a-taban)>0.62)continue;if(!los(ox,oy,ex,ey))continue;const s=d+Math.abs(a-taban)*120;if(s<enS){enS=s;en={e,a};}}
 return en;}
function silahUpdate(p,dt,bH,yatik,asili){
 if(p.dolum>0){p.dolum-=dt*(slowOn?2.2:1);if(p.dolum<=0){p.sarjor=12;}}
 const sh=p.sil==='pompali';
 let ox=p.x+p.f*3,oy=p.y-(p.crouch?13:20.5);if(yatik){oy=p.y-(p.dive?9:3);ox=p.x+p.f*6;}if(asili)oy=p.y-16;
 const yonT=(inp.right?1:0)-(inp.left?1:0);
 // çapraz aşağı: havadayken ↓, yerde ↓ + yön (çömelip aşağıdaki kata ateş)
 const asagiCapraz=inp.down&&!asili&&!p.ladder&&(yatik||!p.onGround||yonT!==0);
 const taban=(inp.up&&!yatik&&!asili)?-0.72:(asagiCapraz?(yatik?0.45:0.62):0);
 const h=hedefBul(p,ox,oy,taban);let hedefAci=h?Math.max(-1.25,Math.min(1.1,h.a)):taban;if(lv&&lv.silahsiz)hedefAci=1.1;
 if(window.odaNisan){const N=odaNisan();if(N){const dxn=N.x-ox,dyn=N.y-oy;if(Math.abs(dxn)>2&&!yatik)p.f=dxn>0?1:-1;hedefAci=Math.max(-1.35,Math.min(1.3,Math.atan2(dyn,Math.abs(dxn))));bH=bH||N.ates;}}
 p.aim+=(hedefAci-p.aim)*Math.min(1,dt*22);
 if(p.atesKilit){if(!inp.b)p.atesKilit=false;bH=false;}
 if(lv&&(lv.golge||lv.silahsiz))bH=false;
 p.atesHold=bH;
 if(bH&&p.atesCd<=0&&!p.cayT&&!(p.climb>0)){
  if(!sh&&p.sarjor<=0){if(p.dolum<=0){p.dolum=0.9;SFX.sarjor();}return;}
  const dx=Math.cos(p.aim)*p.f,dy=Math.sin(p.aim),L=sh?13:8;const mx=ox+dx*L,my=oy+dy*L;
  if(sh){for(let i=0;i<6;i++){const a=p.aim+(Math.random()-0.5)*0.36;mermiAt(mx,my,Math.cos(a)*p.f*480,Math.sin(a)*480,'p',1,0.3);}p.fisek--;p.atesCd=0.75;SFX.pompali();shake=Math.max(shake,4);
   if(!p.onGround&&!p.dive){p.vx-=p.f*40;}if(p.fisek<=0){p.sil='tabanca';toast(t('reload'));}}
  else{mermiAt(mx,my,dx*560,dy*560,'p',1,0.9);p.sarjor--;p.atesCd=0.24;SFX.tabanca();shake=Math.max(shake,1.8);cam.x-=p.f*1.6;if(p.sarjor<=0){p.dolum=0.9;SFX.sarjor();}}
  p.ates=0.06;dlights.push({x:mx,y:my,r:sh?110:80,renk:'255,200,120',life:0.07});
  // kovan
  parts.push({k:'kovan',x:p.x,y:oy,vx:-p.f*(30+Math.random()*30),vy:-80-Math.random()*40,life:1.2,rot:0});
  for(const e of ents)if(!e.dead&&Math.abs(e.x-p.x)<200&&Math.abs(e.y-p.y)<80)e.uyan=true;
  if(!seen('ates'))markSeen('ates');}}
function mermiAt(x,y,vx,vy,own,dmg,life){mermi.push({x,y,vx,vy,own,dmg,life,iz:[]});}

/* ---------- serseriler ---------- */
function dusman(e,dt){
 e.flash=Math.max(0,e.flash-dt);e.ates=Math.max(0,e.ates-dt);
 if(window.geceDusman&&geceDusman(e,dt))return;
 if(e.dead){e.deadT+=dt;e.vy=Math.min(e.vy+860*dt,430);moveX(e,e.vx*dt);e.vx*=0.94;moveY(e,e.vy*dt);return;}
 const p=pl,dx=p.x-e.x,dy=(p.y-13)-(e.y-13),ad=Math.abs(dx);
 const goz=los(e.x,e.y-22,p.x,p.y-(p.h>16?20:6));
 const menzil=(e.menzil||(e.kind==='kabadayi'?160:230))+(e.uyan?80:0);
 const gorur=state==='play'&&p.hp>0&&ad<menzil&&Math.abs(dy)<70&&goz&&(e.uyan||dx*e.f>0||ad<60);
 e.stT-=dt;
 if(e.st==='idle'){e.an='idle';e.ph+=dt;const hx=e.homeX+Math.sin(e.ph*0.5)*22;const yon=Math.sign(hx-e.x);if(Math.abs(hx-e.x)>3){e.vx=yon*28;e.f=yon;e.an='run';}else e.vx=0;
  if(gorur){e.st='alert';e.stT=e.react;e.uyan=true;}}
 else{
  if(!gorur&&e.st!=='aim'){e.kayip=(e.kayip||0)+dt;if(e.kayip>3){e.st='idle';e.kayip=0;}}else e.kayip=0;
  e.f=dx>0?1:-1;
  const hedefAci=Math.max(-0.75,Math.min(0.75,Math.atan2(p.y-(p.dive||p.prone>0?6:p.crouch?12:18)-(e.y-20.5),ad)));
  e.aim+=(hedefAci-e.aim)*Math.min(1,dt*6);
  if(e.st==='alert'){let hv=0;const ideal=e.kind==='kabadayi'?70:130;if(ad>ideal+40)hv=e.f;else if(ad<ideal-60)hv=-e.f;
   if(hv&&!zeminVar(e.x+hv*(e.hw+3),e.y))hv=0;e.vx=hv*(e.kind==='kabadayi'?42:36);e.an=hv?'run':'idle';
   if(e.stT<=0&&gorur){e.st='aim';e.aimT=e.aimSure||0.45;e.burst=e.boss?(Math.random()<0.5?3:2):e.kind==='kabadayi'?1:(Math.random()<0.5?2:1);e.vx=0;}}
  else if(e.st==='aim'){e.vx=0;e.an='idle';e.aimT-=dt;if(e.aimT<=0){dusmanAtes(e);e.burst--;if(e.burst>0)e.aimT=0.24;else{e.st='cool';e.stT=0.9+Math.random()*0.7;e.crouch=(Math.random()<0.35)?e.stT:0;}}}
  else if(e.st==='cool'){e.vx=0;e.an=e.crouch>0?'crouch':'idle';e.crouch=Math.max(0,e.crouch-dt);if(e.stT<=0)e.st='alert',e.stT=0.1;}}
 if(e.vx&&!zeminVar(e.x+Math.sign(e.vx)*(e.hw+2),e.y))e.vx=0;
 if(e.itme){if(zeminVar(e.x+Math.sign(e.itme)*(e.hw+2),e.y))moveX(e,e.itme*dt);e.itme*=0.86;if(Math.abs(e.itme)<4)e.itme=0;}
 moveX(e,e.vx*dt);e.vy=Math.min(e.vy+860*dt,430);moveY(e,e.vy*dt);
 if(e.y>lv.h*T+40){e.dead=true;e.hp=0;}}
function dusmanAtes(e){const sh=e.kind==='kabadayi';const dx=Math.cos(e.aim)*e.f,dy=Math.sin(e.aim);const L=sh?12:7.5;const mx=e.x+0.5*e.f+dx*(8+L),my=e.y-21.2+dy*(8+L);
 if(sh){for(let i=0;i<4;i++){const a=e.aim+(Math.random()-0.5)*0.3;mermiAt(mx,my,Math.cos(a)*e.f*230,Math.sin(a)*230,'e',8,0.65);}}
 else{const a=e.aim+(Math.random()-0.5)*0.06;const hz=e.nisanci?330:215;mermiAt(mx,my,Math.cos(a)*e.f*hz,Math.sin(a)*hz,'e',e.hasarG||14,1.6);}
 e.ates=0.07;const d=Math.abs(e.x-pl.x);SFX.dusman(Math.max(0.25,1-d/300));dlights.push({x:mx,y:my,r:70,renk:'255,190,110',life:0.07});}
function dusmanVur(e,m){if(e.dead)return;if(e.ozel&&window.geceVurus&&geceVurus(e,m))return;e.hp-=m.dmg;e.flash=0.08;e.uyan=true;if(e.st==='idle'){e.st='alert';e.stT=0.2;}
 SFX.vurus();for(let i=0;i<5;i++)parts.push({k:'sis',x:m.x,y:m.y,vx:Math.sign(m.vx)*(20+Math.random()*50),vy:(Math.random()-0.6)*50,life:0.5,r:1+Math.random()});
 for(let i=0;i<7;i++)parts.push({k:'kar',x:m.x,y:m.y,vx:Math.sign(m.vx)*(40+Math.random()*90),vy:-30-Math.random()*70,life:0.6+Math.random()*0.3,r:0.6+Math.random()*0.9});
 if(!e.boss&&e.hp>0){e.itme=Math.sign(m.vx)*85;if(e.onGround)e.vy=-45;}vurusDur=Math.max(vurusDur,e.hp<=0?0.09:0.045);shake=Math.max(shake,e.hp<=0?3.5:2);
 pl.slow=Math.min(100,pl.slow+2);
 if(e.hp<=0){e.dead=true;e.deadT=0;if(window.geceOldu)geceOldu(e);e.vx=Math.sign(m.vx)*(slowOn?90:60);e.vy=-90;e.st='dead';pl.slow=Math.min(100,pl.slow+12);
  if(mode==='free'){const b=100*(1+(slowOn?1:0)+(pl.dive?1:0));free.score+=b;free.kills++;yazi(e.x,e.y-34,'+'+b,slowOn||pl.dive?'#ffd27a':'#e9eef3');}
  const r=Math.random();if(e.kind==='kabadayi'&&r<0.6)items.push({k:'fisek',x:e.x,y:e.y,al:false,t0:0,dus:true,vy:-60});else if(r<(mode==='free'?0.22:0.15))items.push({k:'cay',x:e.x,y:e.y,al:false,t0:0,dus:true,vy:-60});}}

/* ---------- mermiler, parçacıklar ---------- */
function mermiler(dt){for(const m of mermi){m.iz.push([m.x,m.y]);if(m.iz.length>(slowOn?14:5))m.iz.shift();m.x+=m.vx*dt;m.y+=m.vy*dt;m.life-=dt;
  if(solidAt(m.x,m.y)){m.life=0;kivilcim(m.x-Math.sign(m.vx)*2,m.y);if(Math.random()<0.3)SFX.sekme();continue;}
  if(m.own==='p'&&window.geceMermi&&geceMermi(m)){m.life=0;continue;}
  if(m.own==='p'){for(const e of ents){if(e.dead)continue;const top=e.y-(e.crouch>0?16:e.h);if(Math.abs(m.x-e.x)<e.hw+2&&m.y>top&&m.y<e.y){dusmanVur(e,m);m.life=0;break;}}}
  else if(pl.hp>0&&state==='play'){const p=pl;let top=p.y-p.h,bot=p.y;if(p.dive){top=p.y-12;}if(p.prone>0){top=p.y-7;}if(p.hang)top=p.y-26;
   if(Math.abs(m.x-p.x)<p.hw+1&&m.y>top&&m.y<bot){m.life=0;oyuncuVur(m.dmg,m.vx);}}}
 mermi=mermi.filter(m=>m.life>0);}
function oyuncuVur(d,yon){const p=pl;if(p.hasar>0.25)return;p.hp-=d;p.hasar=0.35;SFX.can();shake=Math.max(shake,4);if(window.Titresim)Titresim.hafif();
 for(let i=0;i<5;i++)parts.push({k:'sis',x:p.x,y:p.y-16,vx:Math.sign(yon)*(20+Math.random()*40),vy:(Math.random()-0.6)*40,life:0.45,r:1+Math.random()});
 if(p.hp<=0){p.hp=0;olum();}}
function olum(){const p=pl;state='dead';deadT=0;p.an='dead';p.hang=null;p.ladder=false;p.dive=false;slowOn=true;SFX.olum();if(window.Titresim)Titresim.agir();
 if(mode==='free'){setTimeout(serbestBitti,1400);}}
function kivilcim(x,y){for(let i=0;i<5;i++)parts.push({k:'kivilcim',x,y,vx:(Math.random()-0.5)*120,vy:(Math.random()-0.8)*100,life:0.25+Math.random()*0.2});dlights.push({x,y,r:26,renk:'255,200,120',life:0.05});}
function toz(x,y,n,k){for(let i=0;i<n;i++)parts.push({k,x:x+(Math.random()-0.5)*8,y:y-1,vx:(Math.random()-0.5)*50,vy:-Math.random()*40,life:0.4+Math.random()*0.3,r:0.8+Math.random()});}
function yazi(x,y,s,c){parts.push({k:'yazi',x,y,vx:0,vy:-20,life:1.1,s,c});}
function parcaciklar(dt){for(const q of parts){q.life-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;
  if(q.k==='kovan'){q.vy+=600*dt;q.rot+=dt*20;if(solidAt(q.x,q.y)){q.y-=2;q.vy*=-0.4;q.vx*=0.6;if(!q.cin&&Math.abs(q.vy)>20){q.cin=1;if(Math.random()<0.7)SFX.kovan();}}}
  else if(q.k==='kivilcim')q.vy+=300*dt;else if(q.k==='kar'){q.vy+=80*dt;q.vx*=0.95;}else if(q.k==='sis'){q.vx*=0.92;q.vy*=0.92;}}
 parts=parts.filter(q=>q.life>0);for(const L of dlights)L.life-=dt;dlights=dlights.filter(L=>L.life>0);}

/* ---------- eşyalar, kontrol noktası, tetikler, çıkış ---------- */
function esyalar(dt){const p=pl;
 for(const it of items){if(it.al)continue;if(it.dus){it.vy+=600*dt;it.y+=it.vy*dt;if(solidAt(it.x,it.y)||tile(Math.floor(it.x/T),Math.floor(it.y/T))==='='){it.y=Math.floor(it.y/T)*T;it.dus=false;}}
  if(Math.abs(it.x-p.x)<10&&it.y>p.y-30&&it.y<p.y+6){
   if(it.k==='cay'){if(p.cay>=8){if(!it.uyari){toast(t('cayFull'));it.uyari=1;}continue;}p.cay++;it.al=true;SFX.aldi();toast(t('cayGot'));if(!seen('cay'))setTimeout(()=>{if(state==='play')showTip('cay');},50);}
   else if(it.k==='fisek'){p.fisek+=6;if(p.sil!=='pompali'&&p.fisek>0)p.sil='pompali';it.al=true;SFX.aldi();toast(t('shells')+'6');}
   else if(it.k==='pompali'){p.sil='pompali';p.fisek+=8;it.al=true;SFX.sarjor();toast(t('shotgun'));if(!seen('pompali'))setTimeout(()=>{if(state==='play')showTip('pompali');},50);}
   else if(window.geceEsya)geceEsya(it,p);}}
 if(mode!=='story'&&mode!=='gece')return;
 for(const c of lv.cps){if(cpAt&&cpAt.x>=c.x)continue;if(p.x>px(c.x)-4&&Math.abs(p.y-py(c.y))<40){cpAt={x:c.x,y:c.y};cpCay=p.cay;if(!c.gizli){SFX.kontrol();toast(t('checkpoint'));if(!seen('kontrolNok'))showTip('kontrolNok');}}}
 for(const tp of lv.tips){if(seen(tp.k))continue;if(Math.abs(p.x-px(tp.x))<20&&(tp.y==null||Math.abs(p.y-py(tp.y))<40)&&!coachOn){showTip(tp.k);break;}}
 for(const tr of lv.trig){if(tr.ok)continue;if(p.x>px(tr.x)){tr.ok=true;comic(tr.comic,()=>{state='play';});return;}}
 // kedi kaçar
 for(const d of lv.deco){if(d.k!=='kedi')continue;if(!d.kac&&Math.abs(p.x-d.x)<70){d.kac=1;d.f=1;}if(d.kac){d.x+=dt*110;if(d.x>px(30))d.y=Math.min(py(14),d.y+dt*160);}}
 // telefon çalar
 for(const d of lv.deco){if(d.k==='telefon'&&d.cal&&Math.abs(p.x-d.x)<160&&Math.abs(p.y-d.y)<60){d.zil=(d.zil||0)-dt;if(d.zil<=0){d.zil=1.6;SFX.telefon();}}}
 const C=lv.cikis;if(C){const yakin=C.selim?p.x>C.x:(Math.abs(p.x-C.x)<12&&Math.abs(p.y-C.y)<24);
  if(yakin&&!lv.bitti){if(lv.kosul&&!lv.kosul()){if(!lv.kosulUyari||zt-lv.kosulUyari>2.5){lv.kosulUyari=zt;toast(lv.kosulMesaj?lv.kosulMesaj():'');}}
   else{lv.bitti=true;if(mode==='gece')geceBitti();else bolumSonu();}}
  else if(!C.selim&&Math.abs(p.x-C.x)<60&&Math.abs(p.y-C.y)<30&&!seen('kapi')&&!coachOn)showTip('kapi');}}
function bolumSonu(){const L=lv;slowOn=false;comic(L.comicSon,()=>{
  save.done[lvIdx]=true;save.unlocked=Math.max(save.unlocked,lvIdx+2);persist();refreshUI();
  const n=L.siradaki;const sonraki=CH[n];
  if(sonraki&&sonraki.var)showWin(t('chDone').replace('{c}',chAd(lvIdx)),t('chDoneTxt').replace('{n}',chAd(n)),()=>startChapter(n));
  else showWin(t('sliceEnd'),t('sliceTxt'),()=>goTitle());
  state='end';});}

/* ---------- Serbest mod: dalgalar ---------- */
function serbest(dt){if(state!=='play')return;const canli=ents.filter(e=>!e.dead).length;
 if(canli===0){free.next-=dt;if(free.next<=0){free.wave++;const n=free.wave;if(n>1){free.score+=250*(n-1);yazi(pl.x,pl.y-40,'+'+250*(n-1),'#ffd27a');}
   SFX.dalga();toast(t('wave')+' '+n);const adet=Math.min(10,2+n);
   for(let i=0;i<adet;i++){const D=lv.dogus,d=D[(i*3+n)%D.length];const kind=(n>=3&&Math.random()<Math.min(0.4,(n-2)*0.1))?'kabadayi':'serseri';
    const e=yeniDusman(kind,px(d[0])+Math.random()*8,py(d[1])+(d[1]?0:-10),(i+n)%3);e.uyan=true;e.st='alert';e.stT=0.8+i*0.25;ents.push(e);}
   items.push({k:'cay',x:px(10+((n*13)%44)),y:py(4),al:false,t0:0,dus:true,vy:0});
   if(n===2)items.push({k:'pompali',x:px(32),y:py(4),al:false,t0:0,dus:true,vy:0});else if(n>2&&n%2===0)items.push({k:'fisek',x:px(8+((n*7)%46)),y:py(4),al:false,t0:0,dus:true,vy:0});
   free.next=2.6;ents=ents.filter(e=>!e.dead||e.deadT<6);}}
 if(free.score>=1923&&!free.goal){free.goal=true;toast(t('goal1923'));SFX.kontrol();}}
function serbestBitti(){if(state!=='dead'||mode!=='free')return;const yeni=free.score>(save.best||0);if(yeni){save.best=free.score;persist();}
 showWin(t('freeOver'),t('freeTxt').replace('{s}',free.score).replace('{w}',free.wave)+(yeni?' · '+t('newBest'):'')+(free.goal?' · '+t('goal1923'):''),()=>goTitle());state='end';}

/* ---------- rehber ---------- */
function coachTick(){if(state!=='play'||coachOn||!pl)return;
 if(coachSoft){if(pl.jumped&&pl.moved>48){markSeen('kontrol');coachHide();}return;}
 if(!seen('kontrol')&&(mode==='story'||mode==='gece')){pl.moved=0;pl.jumped=false;softTip('kontrol');return;}
 if(!seen('ates')){for(const e of ents){if(!e.dead&&e.st!=='idle'&&Math.abs(e.x-pl.x)<W*0.6){showTip('ates');return;}}}
 if(!seen('atlayis')&&seen('ates')&&((mode==='story'&&lvIdx>=0)||(mode==='gece'&&lv&&!lv.golge&&!lv.silahsiz&&!lv.gizli))){for(const e of ents){if(!e.dead&&e.st==='aim'&&Math.abs(e.x-pl.x)<160){showTip('atlayis');return;}}}
 if(!seen('kanca')&&lv){const tx=Math.floor(pl.x/T);for(let dx=-3;dx<=4;dx++)for(let ty=0;ty<lv.h;ty++)if(tile(tx+dx,ty)==='o'&&Math.abs(ty*T-pl.y)<90){showTip('kanca');return;}}}

/* ---------- güncelleme ---------- */
function update(){zt+=DT;
 if(state==='comic'){prevA=1;comicQ.t+=DT;const S=comicQ;const once=S.n;S.n+=DT*48;if((S.n|0)>(once|0)&&((S.n|0)%3===0))SFX.tus();
  const p=S.sayfa[S.i];if(p&&p.some(x=>x.s==='siren')&&!S.sirenCal){S.sirenCal=1;SFX.siren();}return;}
 if(state==='title'){return;}
 if(!lv)return;
 if(vurusDur>0&&state==='play'){vurusDur-=DT;kameraGuncelle();shake=Math.max(0,shake-DT*20);return;}
 const hedefTs=slowOn?0.32:1;ts+=(hedefTs-ts)*0.15;
 const wdt=DT*ts,pdt=DT*(slowOn?Math.max(ts,0.62):1);
 if(slowOn&&(zt*60|0)%40===0)SFX.kalp();
 if(state==='play'){oyuncu(pdt);if(pl.y>lv.h*T+30&&pl.hp>0){pl.hp=0;olum();}}
 if(state==='dead'){deadT+=DT;pl.vy=Math.min(pl.vy+600*wdt,400);moveY(pl,pl.vy*wdt);}
 for(const e of ents)dusman(e,wdt);
 mermiler(wdt);parcaciklar(wdt);
 if(state==='play'){esyalar(wdt);if(mode==='free')serbest(DT);else if(mode==='gece'&&window.geceTick)geceTick(wdt);}
 if(state==='end')endT+=DT;
 prevA=inp.a;prevB=inp.b;prevQ=inp.q;prevE=inp.e;prevD=inp.down;prevU=inp.up;
 kameraGuncelle();shake=Math.max(0,shake-DT*20);sesOrtam();}
function camClamp(){const mw=lv.w*T,mh=lv.h*T;cam.x=mw<=W?(mw-W)/2:Math.max(0,Math.min(mw-W,cam.x));cam.y=mh<=VH?(mh-VH)/2:Math.max(0,Math.min(mh-VH,cam.y));}
function kameraGuncelle(){if(!pl)return;cam.sx+=(pl.f*W*0.12-cam.sx)*0.03;const hx=pl.x+cam.sx-W/2,hy=pl.y-VH*0.6;cam.x+=(hx-cam.x)*0.12;cam.y+=(hy-cam.y)*0.1;camClamp();}
function gorusDegisti(){if(lv)camClamp();}

/* ---------- çizim ---------- */
function drawWorld(){const sk=save.shake?shake:0;const cx=Math.round((cam.x+(Math.random()-0.5)*sk)*SC)/SC,cy=Math.round((cam.y+(Math.random()-0.5)*sk)*SC)/SC;
 drawBG(lv.bg,cx,cy,lv.ufuk);
 if(lv.bg==='karakoy'&&lv.id==='1.1'){}
 g.save();g.translate(-cx,-cy);
 const x0=Math.max(0,Math.floor(cx/T)-1),x1=Math.min(lv.w-1,Math.ceil((cx+W)/T)+1),y0=Math.max(0,Math.floor(cy/T)-1),y1=Math.min(lv.h-1,Math.ceil((cy+VH)/T)+1);
 // oda duvarları
 for(const r of lv.rooms){if(r[2]<x0||r[0]>x1)continue;(WALLS[r[4]]||WALLS.sade)(r[0]*T,r[1]*T,(r[2]-r[0]+1)*T,(r[3]-r[1]+1)*T);}
 // arka dekor
 for(const d of lv.deco){if(d.x<cx-120||d.x>cx+W+120)continue;if(d.k==='kedi'||d.k==='kasa'||d.on)continue;drawDeco(d,zt);}
 // karolar
 g.imageSmoothingEnabled=true;
 for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){const c=lv.g[ty][tx];if(c==='.')continue;const X=tx*T,Y=ty*T;
  if(c==='#'){const ust=tile(tx,ty-1)!=='#';const m=matAt(tx,ty);const kar=ust&&lv.dis&&!icerde(X+8,Y-8)&&m!=='karo'&&!(ty>0&&tile(tx,ty-1)==='o');g.drawImage(tileImg(m,(tx*7+ty*3)%5,ust,kar),X,Y,T,T);
   if(tile(tx-1,ty)!=='#'){g.fillStyle='rgba(255,255,255,.06)';g.fillRect(X,Y,1,T);}if(tile(tx+1,ty)!=='#'){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(X+T-1.2,Y,1.2,T);}
   if(ust&&!kar){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(X,Y-0.5,T,0.6);}}
  else if(c==='=')g.drawImage(plankImg(matAt(tx,ty)==='karo'?'demir':'ahsap',lv.dis&&!icerde(X+8,Y-8)),X,Y,T,6);
  else if(c==='H')g.drawImage(ladderImg(),X,Y,T,T);
  else if(c==='o')g.drawImage(hookImg(),X,Y,T,T);}
 // ön dekor
 for(const d of lv.deco){if(d.k==='kedi'||d.k==='kasa'||d.on){if(d.x>cx-60&&d.x<cx+W+60)drawDeco(d,zt);}}
 // kontrol noktası lambaları ve eşyalar
 for(const it of items){if(it.al)continue;const bob=Math.sin(zt*3+it.t0)*0.8;
  if(it.k==='cay'){drawCayGlass(it.x,it.y-1+bob*0.3,0.55,zt);glow(it.x,it.y-4,9,'255,190,110',0.25);}
  else if(it.k==='fisek'){drawShellBox(it.x,it.y);glow(it.x,it.y-3,8,'255,200,120',0.2);}
  else if(it.k==='pompali')drawGunPickup(it.x,it.y,zt);
  else if(window.geceEsyaCiz)geceEsyaCiz(it,bob);}
 if(lv.selim&&state!=='end')drawSelim(lv.selim.x,lv.selim.y,-1,zt);
 // gölgeler, düşmanlar, oyuncu
 for(const e of ents){if(e.x<cx-40||e.x>cx+W+40)continue;if(e.onGround)feetShadow(e.x,e.y,6,0.3);drawThug(e,zt+e.ph);}
 if(pl){if(pl.onGround)feetShadow(pl.x,pl.y,6.5,0.35);drawAyaz(Object.assign({},pl,{t:zt,cay:pl.cayT}));}
 // parçacıklar
 for(const q of parts){const a=Math.min(1,q.life*3);
  if(q.k==='kovan'){g.save();g.translate(q.x,q.y);g.rotate(q.rot);g.fillStyle='#d8b050';g.fillRect(-0.9,-0.4,1.8,0.8);g.restore();}
  else if(q.k==='kivilcim'){g.fillStyle=`rgba(255,220,140,${a})`;g.fillRect(q.x,q.y,0.9,0.9);}
  else if(q.k==='kar'){circ(q.x,q.y,q.r);g.fillStyle=`rgba(235,242,250,${a*0.9})`;g.fill();}
  else if(q.k==='sis'){circ(q.x,q.y,q.r*(1.6-q.life));g.fillStyle=`rgba(110,20,24,${a*0.7})`;g.fill();}}
 g.restore();
 // ışık haritası
 const isik=[];for(const L of lv.lights){let a=L.a??1,x=L.x;if(L.titre){a*=0.65+Math.max(0,Math.sin(zt*31)*Math.sin(zt*7))*0.35+(Math.sin(zt*1.3)>0.9?-0.5:0);}if(L.sallan)x+=Math.sin(zt*1.4)*3;isik.push(Object.assign({},L,{x,a}));}
 for(const L of dlights)isik.push(Object.assign({a:1},L));
 if(pl)isik.push({x:pl.x,y:pl.y-14,r:46,a:0.5});
 for(const it of items)if(!it.al)isik.push({x:it.x,y:it.y-4,r:20,a:0.6});
 if(lv.selim)isik.push({x:lv.selim.x,y:lv.selim.y-16,r:40,a:0.6});
 isikHaritasi(lv.karanlik,isik,cx,cy);
 // mermiler (ışıktan sonra: parlak)
 g.save();g.translate(-cx,-cy);
 for(const m of mermi){const iz=m.iz;if(iz.length>1){g.beginPath();g.moveTo(iz[0][0],iz[0][1]);for(const q of iz)g.lineTo(q[0],q[1]);g.lineTo(m.x,m.y);g.strokeStyle=m.own==='p'?'rgba(255,236,190,.55)':'rgba(255,170,120,.55)';g.lineWidth=slowOn?0.9:0.6;g.stroke();
   if(slowOn){g.strokeStyle='rgba(200,220,255,.18)';g.lineWidth=2.4;g.stroke();}}
  circ(m.x,m.y,m.own==='p'?0.8:1);g.fillStyle=m.own==='p'?'#fff6dc':'#ffd0a0';g.fill();glow(m.x,m.y,m.own==='p'?4:5,m.own==='p'?'255,230,170':'255,150,90',0.7);}
 for(const e of ents){if(!e.dead)glow(e.x+e.f*2.3,e.y-27.3,2,'150,230,255',0.35);}
 for(const q of parts)if(q.k==='yazi'){txt(q.s,q.x,q.y,q.c,7,'center',true);}
 g.restore();
 // kar
 if(lv.dis&&!(pl&&icerde(pl.x,pl.y-10)))karCiz(DT*ts,cx,cy,1,-8,false);
 if(lv.dis&&!(pl&&icerde(pl.x,pl.y-10)))karCiz(DT*ts,cx,cy,1,-8,true);
 // ağır çekim: soğuk ton ve kenar karartması
 if(ts<0.95){const k=(1-ts)/0.68;g.save();g.globalCompositeOperation='multiply';g.fillStyle=`rgba(${190},${200},${225},${k*0.9})`;g.fillRect(0,0,W,VH);g.restore();
  g.fillStyle=rg(W/2,VH/2,Math.min(W,VH)*0.3,Math.max(W,VH)*0.75,['rgba(0,0,0,0)',`rgba(0,0,0,${0.55*k})`]);g.fillRect(0,0,W,VH);}
 // genel kenar karartması (sinema)
 g.fillStyle=rg(W/2,VH/2,Math.min(W,VH)*0.45,Math.max(W,VH)*0.8,['rgba(0,0,0,0)','rgba(0,0,0,.45)']);g.fillRect(0,0,W,VH);
 // hasar kırmızısı
 if(pl&&pl.hasar>0){g.fillStyle=`rgba(140,10,16,${pl.hasar*0.6})`;g.fillRect(0,0,W,VH);}
 if(pl&&pl.hp<30&&state==='play'){g.fillStyle=rg(W/2,VH/2,Math.min(W,VH)*0.3,Math.max(W,VH)*0.7,['rgba(0,0,0,0)',`rgba(120,0,10,${0.25+Math.sin(zt*5)*0.1})`]);g.fillRect(0,0,W,VH);}}
function drawHUD(){const p=pl;if(!p)return;if(mode==='gece'&&window.geceUstCiz){geceUstCiz();if(lv.golge){geceHUD();return;}}
 // sol üst: sağlık (Ayaz silueti dolar), ağır çekim kum saati
 const x=6,y=6;rrect(x,y,74,26,4);g.fillStyle='rgba(5,7,11,.72)';g.fill();g.strokeStyle='rgba(160,175,195,.5)';g.lineWidth=0.5;g.stroke();
 txt(t('hp'),x+5,y+3,'#9fb0c2',5.2);
 rrect(x+5,y+10,44,5,2);g.fillStyle='#1a1012';g.fill();const hk=p.hp/100;rrect(x+5,y+10,Math.max(0.1,44*hk),5,2);g.fillStyle=lg(x,0,x+44,0,hk<0.35?['#8a1018','#e0303a']:['#8a2a2e','#e6dcd0']);g.fill();
 if(p.healTo>0){rrect(x+5+44*hk,y+10,Math.min(44*(1-hk),44*p.healTo/100),5,2);g.fillStyle='rgba(255,200,140,.4)';g.fill();}
 // çay bardakları
 for(let i=0;i<8;i++){const cx=x+7+i*5.4,cy=y+24;if(i<p.cay){g.save();drawCayGlass(cx,cy,0.32,zt);g.restore();}else{circ(cx,cy-1.4,0.6);g.fillStyle='rgba(160,175,195,.25)';g.fill();}}
 // kum saati
 const hx=x+60,hy=y+5;g.save();g.translate(hx,hy);
 g.beginPath();g.moveTo(0,0);g.lineTo(9,0);g.lineTo(5.2,8);g.lineTo(9,16);g.lineTo(0,16);g.lineTo(3.8,8);g.closePath();g.strokeStyle=slowOn?'#ffd27a':'#9fb0c2';g.lineWidth=0.7;g.stroke();
 const s=p.slow/100;g.save();g.clip();g.fillStyle=slowOn?'#ffd27a':'#d8c49a';g.fillRect(0,16-16*s,9,16*s);g.restore();g.restore();
 // sağ üst: silah ve mermi
 const rx=W-80;rrect(rx,y,52,18,4);g.fillStyle='rgba(5,7,11,.72)';g.fill();g.strokeStyle='rgba(160,175,195,.5)';g.lineWidth=0.5;g.stroke();
 g.save();g.translate(rx+8,y+10);if(p.sil==='pompali'){g.scale(0.9,0.9);g.translate(4,0);drawShotgun();}else{g.scale(1.3,1.3);drawPistol();}g.restore();
 const am=p.sil==='pompali'?String(p.fisek):(p.dolum>0?'· · ·':p.sarjor+' / ∞');txt(am,rx+48,y+5,p.sil!=='pompali'&&p.sarjor<=3?'#ff8a7a':'#e9eef3',7,'right');
 // Serbest: puan ve dalga
 if(mode==='free'){const s2=String(free.score);rrect(W/2-34,y,68,18,4);g.fillStyle='rgba(5,7,11,.72)';g.fill();txt(s2,W/2,y+2.5,free.goal?'#ffd27a':'#e9eef3',8,'center',true);txt(t('wave')+' '+Math.max(1,free.wave)+' · '+t('best')+' '+(save.best||0),W/2,y+12,'#9fb0c2',4.6,'center');}
 else if(lv){txt(mode==='gece'?geceAd(geceNo):chAd(lvIdx),W-6,VH-11,'rgba(200,212,226,.6)',5.4,'right');}
 if(mode==='gece'&&window.geceHUD)geceHUD();
 if(state==='dead'&&deadT>0.8&&mode!=='gece'){g.fillStyle=`rgba(0,0,0,${Math.min(0.6,(deadT-0.8))})`;g.fillRect(0,0,W,VH);txt(t('dead1'),W/2,VH/2-16,'#e9eef3',14,'center',true);
  if(mode==='story'&&deadT>1.1){txt(t('dead2'),W/2,VH/2+4,'#c9d3de',7,'center');if((zt*2|0)%2)txt(t('tap'),W/2,VH/2+16,'#ffd27a',7,'center');}}}
function drawComic(){const S=comicQ,sayfa=S.sayfa[S.i];g.fillStyle='#0b0a08';g.fillRect(0,0,W,VH);
 // kâğıt dokusu
 g.fillStyle='rgba(255,240,210,.03)';for(let i=0;i<40;i++)g.fillRect((i*97)%W,(i*53)%VH,1,1);
 const n=sayfa.length,yan=W>VH*1.15,pad=6;let kalan=S.n;
 for(let k=0;k<n;k++){let x,y,w,h;if(yan){w=(W-pad*(n+1))/n;h=VH-pad*2;x=pad+k*(w+pad);y=pad;}else{w=W-pad*2;h=(VH-pad*(n+1))/n;x=pad;y=pad+k*(h+pad);}
  const P=sayfa[k];const txtS=LANG==='en'?P.en:P.tr;const gor=k===0||kalan>0||S.n>=0;
  g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();
  const ac=Math.min(1,(S.t*2.2)-k*0.5);g.globalAlpha=Math.max(0,ac);
  (PANEL[P.s]||PANEL.siyah)(w,h,zt);g.globalAlpha=1;g.restore();
  g.strokeStyle='#f1ead8';g.lineWidth=1.4;g.strokeRect(x,y,w,h);g.strokeStyle='#000';g.lineWidth=0.4;g.strokeRect(x-0.7,y-0.7,w+1.4,h+1.4);
  captionBox(txtS,x+5,y+5,Math.min(w-10,190),Math.max(0,kalan));kalan-=txtS.length+1;}
 if((zt*1.6|0)%2)txt('A ▸',W-8,VH-12,'rgba(255,230,180,.85)',6,'right');}
function drawTitle(){const B='uskudar';const k=zt*6;drawBG(B,k,0,VH-8);
 karCiz(DT,k,0,1,-6,false);
 const gx=W-(W>VH?44:30),gy=VH-8;g.save();g.fillStyle=lg(0,gy-6,0,VH,['#1c2230','#0a0c12']);g.fillRect(0,gy,W,VH-gy);g.fillStyle='#d6e2ee';g.fillRect(0,gy,W,1.6);
 streetLamp(gx+10,gy,zt,true);g.save();g.globalCompositeOperation='lighter';g.fillStyle=lg(0,gy-50,0,gy,['rgba(255,214,150,.28)','rgba(255,214,150,0)']);g.beginPath();g.moveTo(gx+15,gy-48);g.lineTo(gx-12,gy);g.lineTo(gx+44,gy);g.closePath();g.fill();g.restore();
 drawAyaz({x:gx+4,y:gy,f:-1,an:'idle',t:zt,vx:0,aim:0.55});g.restore();
 karCiz(DT,k,0,1,-6,true);
 g.fillStyle=rg(W/2,VH/2,Math.min(W,VH)*0.4,Math.max(W,VH)*0.8,['rgba(0,0,0,0)','rgba(0,0,0,.55)']);g.fillRect(0,0,W,VH);}
function draw(){ctx.setTransform(SC,0,0,SC,0,0);g=ctx;g.imageSmoothingEnabled=true;
 if(state==='title'||!lv)drawTitle();
 else if(state==='comic')drawComic();
 else{drawWorld();drawHUD();}
 if(uiPaused()&&state!=='title'){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,0,W,VH);}}

/* ---------- döngü ve açılış ---------- */
let acc=0,last=performance.now();
function loop(now){requestAnimationFrame(loop);girisTick();let dt=now-last;last=now;if(dt>100)dt=100;acc+=dt;
 while(acc>=1000/60){acc-=1000/60;if(!uiPaused()){update();}else if(state==='title')zt+=DT;}
 if(!uiPaused())coachTick();
 draw();try{musicTick();}catch(e){}}
if(tamAlinabilir())setTimeout(()=>{tamGeriYukle();},2500);
window.__ayaz={get state(){return state;},get pl(){return pl;},get ents(){return ents;},get lv(){return lv;},startChapter,startFree,goTitle,inp,kaynak,get free(){return free;},oyunTus,get cam(){return cam;}};
function boot(){applyLang();yerlesTekrar();if(!save.lang)show('ovLang');else goTitle();requestAnimationFrame(loop);}
(document.fonts&&document.fonts.load?Promise.race([Promise.all([document.fonts.load('500 8px "Rubik"','ıİşŞğĞçÇöÖüÜ0123456789'),document.fonts.load('800 8px "Rubik"','ıİşŞğĞçÇöÖüÜ'),document.fonts.load('8px "Bungee"','AYAZİŞĞÇÖÜ')]),new Promise(r=>setTimeout(r,1500))]):Promise.resolve()).then(bootHazir,bootHazir);
function bootHazir(){if(document.readyState==='loading')addEventListener('DOMContentLoaded',boot,{once:true});else boot();}
