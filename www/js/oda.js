/* =====================================================================
   AYAZ — BASKIN: tek ekranlık odalar (deneme, 10 oda)
   Max Payne'in en keyifli anı merkezde: kapıdan dal, zaman yavaşlasın, odayı temizle.
   Dokun/tıkla: oraya nişan al ve ateş et. Kumanda: hareket, A zıpla, ↓+A atlayış, B ateş (kendiliğinden nişan).
   Varil patlar, avize düşer, cam kırılır. Süre + kombo + yıldız; ölünce anında yeniden.
   ===================================================================== */
'use strict';
const ODALAR=[
 {ad:['Mutfak','The Kitchen'],yer:['Üsküdar, üç yıl önce','Üsküdar, three years ago'],par:9,bg:'uskudar',m:'ahsap',dv:'kagit',
  h:["####################",
     "#..................#",
     "#..................#",
     "#....l.......l.....#",
     "#..................#",
     "#.......====.......#",
     "#..................#",
     "#P....v.......e..e.#",
     "####################"]},
 {ad:['Merdiven boşluğu','The Stairwell'],yer:['Üsküdar','Üsküdar'],par:10,bg:'uskudar',m:'ahsap',dv:'kagit',
  h:["####################",
     "#..........e.......#",
     "#....=========.....#",
     "#............H.....#",
     "#......e.....H..e..#",
     "#...=====....H=====#",
     "#............H.....#",
     "#P......b....H...e.#",
     "####################"]},
 {ad:['Tünel gişesi','The Tünel ticket hall'],yer:['Karaköy','Karaköy'],par:9,bg:'karakoy',m:'karo',dv:'karo',
  h:["####################",
     "#..................#",
     "#...l.....l.....l..#",
     "#..................#",
     "#..........gg......#",
     "#..................#",
     "#..................#",
     "#P..e...#...k..e.v.#",
     "####################"]},
 {ad:['Peron','The Platform'],yer:['Tünel','The Tünel'],par:11,bg:'tunel',m:'beton',dv:'beton',
  h:["####################",
     "#..................#",
     "#..................#",
     "#oooooo............#",
     "#.........e....e...#",
     "#......==========..#",
     "#..................#",
     "#P..b...v....b...k.#",
     "####################"]},
 {ad:['Antrepo','The Warehouse'],yer:['Karaköy limanı','Karaköy docks'],par:12,bg:'karakoy',m:'beton',dv:'beton',
  h:["####################",
     "#..................#",
     "#..e..........e....#",
     "#=====.......======#",
     "#....H.............#",
     "#....H....v........#",
     "#....H...###.......#",
     "#P...H..v###.b.e.k.#",
     "####################"]},
 {ad:['Galata damı','Galata rooftop'],yer:['Galata','Galata'],par:10,bg:'galata',m:'cati',dv:null,dis:true,
  h:["....................",
     "....................",
     "..........e.........",
     "........#####.......",
     "...e.........e......",
     "..####.......==.....",
     "....................",
     "P......v...e...b....",
     "####################"]},
 {ad:['Otel koridoru','The hotel corridor'],yer:['Beyoğlu, eski pasaj','Beyoğlu, old arcade'],par:9,bg:'karakoy',m:'karo',dv:'kagit',
  h:["####################",
     "#..................#",
     "#..l.....l.....l...#",
     "#..................#",
     "#.....gg.....gg....#",
     "#..................#",
     "#..................#",
     "#P..e..b..e..b..e..#",
     "####################"]},
 {ad:['Meyhane','The tavern'],yer:['Haliç','The Haliç'],par:11,bg:'halic',m:'ahsap',dv:'kagit',
  h:["####################",
     "#..................#",
     "#.....l.......l....#",
     "#..................#",
     "#...====....====...#",
     "#..................#",
     "#..............e...#",
     "#P..#v..k..e...#.b.#",
     "####################"]},
 {ad:['Kulüp sahnesi','The club stage'],yer:['Beyoğlu','Beyoğlu'],par:13,bg:'karakoy',m:'karo',dv:'karo',
  h:["####################",
     "#..................#",
     "#..l....l....l..l..#",
     "#..e...........e...#",
     "#=====........=====#",
     "#..................#",
     "#.....##########...#",
     "#P..b.##########k..#",
     "####################"]},
 {ad:['Mahzen: Rüstem','The cellar: Rüstem'],yer:['Kulübün altı','Beneath the club'],par:18,bg:'tunel',m:'tugla',dv:'beton',patron:'Rüstem',
  h:["####################",
     "#..................#",
     "#....l........l....#",
     "#..................#",
     "#..====......====..#",
     "#..................#",
     "#..................#",
     "#P..#.v..b...v.R...#",
     "####################"]}];

let odaNo=0,odaS=null,odaNis=null;
save.oda=Object.assign({acik:1,y:{},rek:{}},save.oda||{});

function odaKur(i){const O=ODALAR[i],H=O.h,hy=H.length,ofs=24-hy; // tavan payı: oda alt kısma oturur
 const L=Lv(20,24,{id:'O'+(i+1),bg:O.bg,dis:!!O.dis,karanlik:'rgba(6,8,18,.5)',ufuk:224,muzik:i===9?'serbest':'tunel',mat:O.m,baslangic:[1,ofs+hy-1]});
 if(!O.dis){F(L,0,0,19,ofs-1,'#',O.m);L.rooms.push([1,ofs+1,18,ofs+hy-2,O.dv||'sade']);}
 L.oda=true;L.odaI=i;L.variller=[];L.camlar=[];L.avizeler=[];
 for(let y=0;y<hy;y++)for(let x=0;x<20;x++){const c=H[y][x],ty=y+ofs;
  if(c==='#'||c==='='||c==='H'||c==='o'){L.g[ty][x]=c;if(c==='#')L.mats.push([x,ty,x,ty,O.m]);}
  else if(c==='P')L.baslangic=[x,ty+1];
  else if(c==='e')L.ents.push({t:'serseri',x,y:ty+1,v:(x+y)%3});
  else if(c==='k')L.ents.push({t:'kabadayi',x,y:ty+1,v:0});
  else if(c==='b')L.ents.push({t:'serseri',x,y:ty+1,v:x%3,bicak:true});
  else if(c==='R')L.ents.push({t:'kabadayi',x,y:ty+1,v:0,patron:O.patron});
  else if(c==='v')L.variller.push({x:px(x),y:py(ty+1),pat:false});
  else if(c==='g')L.camlar.push({x:x*T,y:ty*T,kir:false});
  else if(c==='l')L.avizeler.push({x:px(x),y:ty*T,ipY:py(ofs+(O.dis?0:0)),dus:false,yy:ty*T+8,vy:0,indi:false});}
 // ışık: avizeler ve genel
 for(const A of L.avizeler)L.lights.push({x:A.x,y:A.yy+6,r:80,renk:'255,214,160',avize:A});
 for(let lx=3;lx<20;lx+=5)L.lights.push({x:px(lx),y:py(ofs+1),r:60,renk:'255,210,150',a:0.6});
 if(O.dis)L.lights.push({x:px(10),y:py(ofs),r:200,a:0.35});
 L.cps=[];L.tips=[];L.cikis=null;
 return L;}

function odaBasla(i){i=Math.max(0,Math.min(ODALAR.length-1,i|0));initAudio();['ovTitle','ovSel','ovWin','ovPause','ovOda'].forEach(id=>{const e=$(id);if(e)e.hidden=true;});
 mode='gece';geceNo=0;odaNo=i;lvIdx=-1;gFail=null;gEkip=null;
 const L=odaKur(i);cpAt=null;cpCay=0;gStat={olum:0,alarm:false,sivil:0,oldur:0,bayil:0,t:0,dusman:0};
 kurBolum(L,null);pl.cay=1;pl.f=1;
 for(const A of L.avizeler)L.deco.push({k:'avize',on:true,A,get x(){return this.A.x;},get y(){return this.A.yy;}});
 for(const V of L.variller)L.deco.push({k:'varil',on:true,V,x:V.x,y:V.y});
 for(const C of L.camlar)L.deco.push({k:'cam',on:true,C,x:C.x+8,y:C.y});
 for(const e of ents){e.uyan=true;e.st='alert';e.stT=0.55+Math.random()*0.35;e.react=Math.max(0.2,e.react);if(e.bicak){e.kind='serseri';e.bicakci=true;e.hp=3;}}
 gStat.dusman=ents.length;
 odaS={t:0,kombo:0,komboT:0,puan:0,hasarYok:true,bitti:false,giris:1.4};
 slowOn=true;ts=0.32;SFX.agir();
 cam.x=(L.w*T-W)/2;cam.y=L.h*T-VH;camClamp();
 state='play';toast((LANG==='en'?'Room ':'Oda ')+(i+1)+' · '+ODALAR[i].ad[LANG==='en'?1:0]);
 if(!seen('baskin'))setTimeout(()=>{if(state==='play'&&!coachOn)showTip('baskin');},300);}
window.__ayaz.odaBasla=odaBasla;

/* ---------- dokunarak / fareyle nişan ---------- */
function ekranDunya(cx,cy){const r=cv.getBoundingClientRect();return{x:(cx-r.left)/r.width*W+cam.x,y:(cy-r.top)/r.height*VH+cam.y};}
function odaNisan(){if(!lv||!lv.oda||!odaNis||state!=='play')return null;return odaNis;}
const scr=$('screen');
scr.addEventListener('pointerdown',e=>{if(!lv||!lv.oda||state!=='play'||e.target.closest('button'))return;const w=ekranDunya(e.clientX,e.clientY);odaNis={x:w.x,y:w.y,ates:true,id:e.pointerId};},true);
addEventListener('pointermove',e=>{if(odaNis&&(odaNis.id===e.pointerId||e.pointerType==='mouse')&&lv&&lv.oda){const w=ekranDunya(e.clientX,e.clientY);odaNis.x=w.x;odaNis.y=w.y;}
 else if(e.pointerType==='mouse'&&lv&&lv.oda&&e.target===cv){const w=ekranDunya(e.clientX,e.clientY);odaNis={x:w.x,y:w.y,ates:false,id:-1};}});
['pointerup','pointercancel'].forEach(ev=>addEventListener(ev,e=>{if(odaNis&&odaNis.id===e.pointerId)odaNis=null;}));

/* ---------- oda düzeni: kombo, avize, varil, cam, bıçakçı ---------- */
const _geceTick=geceTick;
geceTick=function(dt){if(!lv||!lv.oda){_geceTick(dt);return;}
 const S=odaS;if(S.bitti)return;S.t+=dt;S.komboT-=dt;if(S.komboT<=0)S.kombo=0;
 if(S.giris>0){S.giris-=dt/(ts||1);if(S.giris<=0&&slowOn&&!pl.dive)slowOn=false;}
 if(pl.hp<100)S.hasarYok=false;
 for(const A of lv.avizeler)avizeTick(A,dt);
 for(const C of lv.camlar)if(!C.kir&&pl.x>C.x-2&&pl.x<C.x+T+2&&pl.y>C.y&&pl.y-pl.h<C.y+T)camKir(C,pl.dive);
 if(ents.every(e=>e.dead)&&!S.bitti){S.bitti=true;setTimeout(odaBitti,650);slowOn=true;}};
const _geceOldu=geceOldu;
geceOldu=function(e){_geceOldu(e);if(!lv||!lv.oda)return;const S=odaS;S.kombo++;S.komboT=1.6;
 const b=100*S.kombo*(pl.dive?2:1)*(slowOn?1.5:1)|0;S.puan+=b;yazi(e.x,e.y-36,(S.kombo>1?'x'+S.kombo+' ':'')+'+'+b,S.kombo>2?'#ffd27a':'#e9eef3');
 pl.slow=Math.min(100,pl.slow+15);};
const _geceDusman=geceDusman;
geceDusman=function(e,dt){if(lv&&lv.oda&&e.bicakci&&!e.dead){const dx=pl.x-e.x;e.f=dx>0?1:-1;e.an='run';
  if(e.stT>0){e.stT-=dt;e.vx=0;e.an='idle';}else{e.vx=e.f*(Math.abs(dx)>14?96:0);
   if(e.onGround&&(solidAt(e.x+e.f*(e.hw+4),e.y-8))){e.vy=-300;}
   if(Math.abs(dx)<14&&Math.abs(pl.y-e.y)<20&&pl.hp>0&&!(e.vurCd>0)&&!pl.dive){oyuncuVur(30,e.f);e.vurCd=0.9;SFX.vurus();}}
  e.vurCd=Math.max(0,(e.vurCd||0)-dt);fizik(e,dt);return true;}
 return _geceDusman(e,dt);};
function avizeTick(A,dt){if(!A.dus||A.indi)return;A.vy=Math.min(A.vy+900*dt,520);A.yy+=A.vy*dt;
 for(const e of ents)if(!e.dead&&Math.abs(e.x-A.x)<14&&A.yy>e.y-28&&A.yy<e.y){e.hp=0;e.dead=true;e.deadT=0;e.vx=Math.sign(e.x-A.x||1)*60;e.vy=-80;e.st='dead';geceOldu(e);}
 const tx=Math.floor(A.x/T);if(tile(tx,Math.floor(A.yy/T))==='#'||tile(tx,Math.floor(A.yy/T))==='='){A.indi=true;A.yy=Math.floor(A.yy/T)*T;shake=Math.max(shake,4);SFX.pompali(0.6);for(let i=0;i<14;i++)parts.push({k:'kivilcim',x:A.x,y:A.yy-2,vx:(Math.random()-0.5)*160,vy:-Math.random()*120,life:0.4+Math.random()*0.3});
  for(const L of lv.lights)if(L.avize===A)L.a=0;}}
function varilPatla(V){if(V.pat)return;V.pat=true;shake=Math.max(shake,8);SFX.pompali(1);SFX.siren&&0;
 dlights.push({x:V.x,y:V.y-10,r:160,renk:'255,170,80',life:0.35});
 for(let i=0;i<30;i++)parts.push({k:'kivilcim',x:V.x,y:V.y-8,vx:(Math.random()-0.5)*260,vy:-Math.random()*220,life:0.5+Math.random()*0.5});
 for(let i=0;i<12;i++)parts.push({k:'kar',x:V.x,y:V.y-8,vx:(Math.random()-0.5)*200,vy:-Math.random()*160,life:0.8,r:1.2});
 for(const e of ents)if(!e.dead&&Math.hypot(e.x-V.x,(e.y-12)-(V.y-8))<52){e.hp=0;e.dead=true;e.deadT=0;e.vx=Math.sign(e.x-V.x||1)*160;e.vy=-220;e.st='dead';geceOldu(e);}
 if(Math.hypot(pl.x-V.x,(pl.y-12)-(V.y-8))<44)oyuncuVur(45,Math.sign(pl.x-V.x||1));
 for(const W2 of lv.variller)if(!W2.pat&&Math.abs(W2.x-V.x)<60)setTimeout(()=>varilPatla(W2),120);}
function camKir(C,atlayis){C.kir=true;SFX.sekme();SFX.kar&&SFX.kar();for(let i=0;i<22;i++)parts.push({k:'kivilcim',x:C.x+Math.random()*T,y:C.y+Math.random()*T,vx:(Math.random()-0.5)*(atlayis?260:140),vy:-Math.random()*120,life:0.5+Math.random()*0.4});
 if(atlayis&&odaS){odaS.puan+=150;yazi(C.x+8,C.y-6,'+150','#bfe0ff');}}
const _geceMermi=geceMermi;
geceMermi=function(m){if(!lv||!lv.oda)return _geceMermi(m);
 for(const V of lv.variller)if(!V.pat&&Math.abs(m.x-V.x)<6&&m.y>V.y-14&&m.y<V.y){varilPatla(V);return true;}
 for(const A of lv.avizeler)if(!A.dus&&Math.abs(m.x-A.x)<3&&m.y<A.yy-2&&m.y>A.ipY-8){A.dus=true;A.vy=0;SFX.sekme();return false;}
 for(const C of lv.camlar)if(!C.kir&&m.x>C.x&&m.x<C.x+T&&m.y>C.y&&m.y<C.y+T){camKir(C,false);return false;}
 return false;};

/* ---------- bitiş ---------- */
function odaYildiz(){const O=ODALAR[odaNo],S=odaS;let y=1;if(S.t<=O.par)y++;if(S.hasarYok)y++;return y;}
function odaBitti(){if(!lv||!lv.oda||state!=='play')return;const S=odaS,y=odaYildiz(),i=odaNo,en=LANG==='en';
 const sure=S.t.toFixed(1);const rek=save.oda.rek[i];const yeni=!rek||S.t<rek;
 save.oda.y[i]=Math.max(save.oda.y[i]||0,y);if(yeni)save.oda.rek[i]=+sure;save.oda.acik=Math.max(save.oda.acik,Math.min(ODALAR.length,i+2));persist();
 state='end';slowOn=false;
 const ttl=(en?'Clear! ':'Temiz! ')+sure+(en?' s':' sn');
 const txt='★'.repeat(y)+'☆'.repeat(3-y)+' · '+(en?'Score ':'Puan ')+S.puan+(yeni?(en?' · New record':' · Yeni rekor'):'')+' · '+(en?'Par ':'Hedef ')+ODALAR[i].par+(en?' s':' sn');
 showWin(ttl,txt,i+1<ODALAR.length?()=>odaBasla(i+1):()=>goTitle());}
const _restart=restartLevel;
restartLevel=function(full){if(lv&&lv.oda){odaBasla(odaNo);return;}_restart(full);};
const _geceAd=geceAd;
geceAd=function(n){if(lv&&lv.oda){const O=ODALAR[odaNo];return(LANG==='en'?'Room ':'Oda ')+(odaNo+1)+' · '+O.ad[LANG==='en'?1:0];}return _geceAd(n);};

/* ---------- çizim ---------- */
const _drawDeco3=drawDeco;
drawDeco=function(d,t){
 if(d.k==='avize'){const A=d.A,x=A.x,y=A.yy;if(!A.dus)ln(x,A.ipY,x,y-4,'#5a4a30',0.7);
  ell(x,y,9,2.4);fs('#8a6a2a',OL,0.4);for(const dx of[-7,-3.5,0,3.5,7]){ln(x+dx,y,x+dx,y+4,'#c8a050',0.4);circ(x+dx,y+4.5,0.9);g.fillStyle='#ffe0a0';g.fill();}
  if(!A.indi)glow(x,y+3,26,'255,210,140',0.55);return;}
 if(d.k==='varil'){const V=d.V;if(V.pat){ell(V.x,V.y-1,9,2);g.fillStyle='rgba(20,14,10,.8)';g.fill();return;}
  rrect(V.x-6,V.y-14,12,14,2);fs(lg(V.x-6,0,V.x+6,0,['#6a1410','#b8241c','#6a1410']),OL,0.45);ln(V.x-6,V.y-10,V.x+6,V.y-10,'#3a0a08',0.7);ln(V.x-6,V.y-4,V.x+6,V.y-4,'#3a0a08',0.7);
  g.save();g.translate(V.x,V.y-7);g.beginPath();g.moveTo(0,-3);g.lineTo(2.6,2);g.lineTo(-2.6,2);g.closePath();g.fillStyle='#f2c230';g.fill();g.restore();return;}
 if(d.k==='cam'){const C=d.C;if(C.kir){ln(C.x,C.y,C.x,C.y+T,'#3a3e46',1);ln(C.x+T,C.y,C.x+T,C.y+T,'#3a3e46',1);return;}
  g.fillStyle='rgba(150,190,230,.22)';g.fillRect(C.x,C.y,T,T);ln(C.x+3,C.y+3,C.x+8,C.y+12,'rgba(230,245,255,.5)',0.5);g.strokeStyle='#3a3e46';g.lineWidth=1;g.strokeRect(C.x,C.y,T,T);return;}
 _drawDeco3(d,t);};
const _geceUstCiz=geceUstCiz;
geceUstCiz=function(){_geceUstCiz();if(!lv||!lv.oda)return;
 if(odaNis&&state==='play'){const x=odaNis.x-cam.x,y=odaNis.y-cam.y;g.strokeStyle='rgba(255,230,170,.85)';g.lineWidth=0.7;circ(x,y,4);g.stroke();ln(x-7,y,x-2,y,'rgba(255,230,170,.85)',0.6);ln(x+2,y,x+7,y,'rgba(255,230,170,.85)',0.6);ln(x,y-7,x,y-2,'rgba(255,230,170,.85)',0.6);ln(x,y+2,x,y+7,'rgba(255,230,170,.85)',0.6);}
 g.save();g.translate(-cam.x,-cam.y);for(const e of ents)if(e.bicakci&&!e.dead){ln(e.x+e.f*4,e.y-15,e.x+e.f*9,e.y-17,'#d8dce4',0.8);}g.restore();};
const _geceHUD=geceHUD;
geceHUD=function(){if(!lv||!lv.oda){_geceHUD();return;}const S=odaS,O=ODALAR[odaNo];
 const oy=W<300?38:8;const kalan=ents.filter(e=>!e.dead).length;
 const s=(LANG==='en'?'Room ':'Oda ')+(odaNo+1)+'/'+ODALAR.length+' · '+S.t.toFixed(1)+(LANG==='en'?' s':' sn')+' · '+kalan+(LANG==='en'?' left':' kaldı');
 g.font='800 6px '+FR;const w=g.measureText(s).width+12;rrect(W/2-w/2,oy,w,12,3);g.fillStyle='rgba(5,7,11,.72)';g.fill();txt(s,W/2,oy+2,S.t>O.par?'#e9eef3':'#ffd27a',6,'center');
 if(S.kombo>1)txt('x'+S.kombo,W/2,oy+15,'#ffd27a',10,'center',true);
 txt((LANG==='en'?'Score ':'Puan ')+S.puan,6,VH-11,'rgba(255,226,166,.85)',5.6,'left');
 if(state==='dead'&&deadT>0.4){g.fillStyle=`rgba(0,0,0,${Math.min(0.55,deadT-0.4)})`;g.fillRect(0,0,W,VH);txt(t('dead1'),W/2,VH/2-14,'#e9eef3',13,'center',true);if((zt*2|0)%2)txt(LANG==='en'?'Tap: try again':'Dokun: tekrar dene',W/2,VH/2+6,'#ffd27a',7,'center');}};
// ölünce bekletmeden: 0.5 sn sonra dokunuşla oda baştan
const _oyunTus=oyunTus;
oyunTus=function(tus){if(lv&&lv.oda&&state==='dead'&&deadT>0.5&&tus==='a'){odaBasla(odaNo);return;}_oyunTus(tus);};

/* ---------- metinler ve menü ---------- */
Object.assign(L10.tr,{baskin:'Baskın: 10 oda',baskinAlt:'Deneme · ağır çekimle odaları temizle'});
Object.assign(L10.en,{baskin:'Raid: 10 rooms',baskinAlt:'Prototype · clear rooms in slow motion'});
Object.assign(TIPS.tr,{baskin:'<b>Baskın:</b> içeri girince zaman yavaşlar. <b>Ekrana dokun</b>: oraya nişan al, basılı tut: ateş. Kumandada <b>B</b> kendiliğinden nişan alır. <b>'+AR_D+' + A</b>: atlayış. Kırmızı varili vur, avizenin ipini vur, camdan atlayarak geç. Hızlı ve yara almadan bitir: üç yıldız.'});
Object.assign(TIPS.en,{baskin:'<b>Raid:</b> time slows as you burst in. <b>Tap the screen</b> to aim there, hold to fire. On the controller <b>B</b> aims for you. <b>'+AR_D+' + A</b>: shootdodge. Shoot red barrels, shoot chandelier ropes, dive through glass. Finish fast and unhurt: three stars.'});
TIP_ORDER.unshift('baskin');
(function(){const b=document.createElement('button');b.className='mb';b.id='bOda';b.type='button';b.innerHTML=`<span data-t="baskin"></span><span class="alt" id="odaAlt"></span>`;
 const st=$('bStory');st.parentNode.insertBefore(b,st);b.addEventListener('click',()=>{initAudio();tone(660,.05,'square',.04);odaListe();});
 const ov=document.createElement('div');ov.id='ovOda';ov.className='ov dim';ov.hidden=true;ov.innerHTML='<h2 data-t="baskin"></h2><div id="odaList" style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px;width:min(420px,100%)"></div><button class="mb sm" id="odaGeri" type="button" data-t="back"></button>';
 $('ovSel').parentNode.insertBefore(ov,$('ovSel'));$('odaGeri').addEventListener('click',()=>{ov.hidden=true;});})();
function odaListe(){const L=$('odaList');L.innerHTML='';const en=LANG==='en';
 ODALAR.forEach((O,i)=>{const b=document.createElement('button');b.type='button';b.className='mb sm';b.style.cssText='min-width:0;text-align:left';const y=save.oda.y[i]||0,r=save.oda.rek[i];
  b.innerHTML=`${i+1} · ${O.ad[en?1:0]}<span class="alt">${O.yer[en?1:0]} · ${'★'.repeat(y)}${'☆'.repeat(3-y)}${r?' · '+r+(en?' s':' sn'):''}</span>`;
  b.disabled=i+1>save.oda.acik;if(!b.disabled)b.addEventListener('click',()=>{tone(660,.05,'square',.04);odaBasla(i);});L.appendChild(b);});
 $('ovOda').hidden=false;applyLang();}
refreshUI=(f=>function(){f.apply(this,arguments);try{const a=$('odaAlt');if(a){const top=Object.values(save.oda.y).reduce((s,v)=>s+v,0);a.textContent=t('baskinAlt')+' · ★'+top+'/30';}}catch(e){}})(refreshUI);
