/* =====================================================================
   AYAZ — PUSU: siper nişancısı (deneme, 3 sahne)
   Ayaz siperin arkasında; adamlar kapıdan, kanepenin, gişenin, sandıkların arkasından çıkar.
   Dokun: oraya ateş. Siper (aşağı kaydır / SİPER düğmesi / B): eğil, kurşundan kaçın, şarjör dolar.
   Kırmızı parıltı = ateş etmek üzere. Başa isabet tek kurşun. Sivili vurma. Ağır çekim: AĞIR (Q).
   Kumanda / klavye: yönler nişangâhı gezdirir, A ateş, B siper, Q ağır çekim.
   ===================================================================== */
'use strict';
const PV_W=320,PV_H=184,PV_ZEMIN=150;
let pu=null; // pusu durumu

/* ---------- sahneler: arka, saklanma yerleri, ön siper ---------- */
function duvarKagidi(x0,y0,w,h,a,b){g.fillStyle=a;g.fillRect(x0,y0,w,h);for(let x=x0;x<x0+w;x+=10){g.fillStyle=b;g.fillRect(x,y0,3,h);for(let y=y0+5;y<y0+h;y+=12){circ(x+6.5,y,1.3);g.fillStyle='rgba(190,150,90,.25)';g.fill();}}}
function pencereKar(x,y,w,h,t,manzara){rrect(x-3,y-3,w+6,h+6,2);fs('#3a2414',OL,0.6);
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=lg(0,y,0,y+h,['#0a1020','#1c2640','#2e3450']);g.fillRect(x,y,w,h);
 if(manzara){g.fillStyle='#141a2a';g.beginPath();g.moveTo(x,y+h*0.72);for(let i=0;i<=w;i+=4)g.lineTo(x+i,y+h*0.66-Math.sin(i*0.15)*2);g.lineTo(x+w,y+h);g.lineTo(x,y+h);g.closePath();g.fill();
  for(let i=0;i<16;i++){g.fillStyle=`rgba(255,${200+(i*7)%40},130,.8)`;g.fillRect(x+(i*37)%w,y+h*0.68+(i*13)%6,0.9,0.9);}}
 for(let i=0;i<14;i++){circ(x+((i*29+t*7)%w),y+((i*17+t*22)%h),0.5);g.fillStyle='rgba(235,242,250,.85)';g.fill();}
 g.restore();g.fillStyle='#3a2414';g.fillRect(x+w/2-1,y,2,h);g.fillRect(x,y+h/2-1,w,2);g.fillStyle='rgba(230,240,250,.9)';g.fillRect(x-4,y+h+2,w+8,2);}
function kapiCiz(x,y,w,h,acik){rrect(x-3,y-3,w+6,h+3,2);fs('#2a180c',OL,0.6);g.fillStyle='#0c0a08';g.fillRect(x,y,w,h);
 const aw=w*(1-acik*0.82);g.fillStyle=lg(x,0,x+aw,0,['#5a3a20','#7a5030','#4a2e18']);g.fillRect(x,y,aw,h);g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=0.6;
 g.strokeRect(x+3,y+4,aw-6,h*0.4);g.strokeRect(x+3,y+h*0.5,aw-6,h*0.42);circ(x+aw-4,y+h*0.52,1);g.fillStyle='#d8b060';g.fill();}
function avizeCiz(x,y,t,a=1){ln(x,0,x,y,'#3a2a1a',0.7);ell(x,y,12,3);fs('#8a6a2a',OL,0.4);for(const dx of[-9,-4.5,0,4.5,9]){ln(x+dx,y,x+dx,y+5,'#c8a050',0.5);circ(x+dx,y+6,1.1);g.fillStyle='#ffe0a0';g.fill();}glow(x,y+5,40,'255,210,140',0.55*a);}
const PSAHNE=[
 {ad:['Ev','The House'],yer:['Üsküdar, üç yıl önce','Üsküdar, three years ago'],par:40,
  arka(t,S){duvarKagidi(0,0,PV_W,PV_ZEMIN,'#3a3026','#4a3a2c');
   g.fillStyle=lg(0,PV_ZEMIN,0,PV_H,['#4a3020','#2a1a10']);g.fillRect(0,PV_ZEMIN,PV_W,PV_H-PV_ZEMIN);for(let x=0;x<PV_W;x+=18){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x,PV_ZEMIN,1,PV_H);}
   g.fillStyle='#24160c';g.fillRect(0,PV_ZEMIN-8,PV_W,8);
   pencereKar(130,38,58,56,t,true);pencereKar(206,38,58,56,t,true);
   kapiCiz(26,62,36,88,S.kapi[0]);
   g.fillStyle='#1a120a';g.beginPath();g.moveTo(286,150);g.lineTo(286,70);g.quadraticCurveTo(305,52,320,70);g.lineTo(320,150);g.closePath();g.fill(); // mutfak kemeri
   avizeCiz(160,22,t);rrect(78,40,20,26,1);fs('#6a4a2a',OL,0.5);g.fillStyle=lg(0,42,0,64,['#3a4458','#202838']);g.fillRect(80,42,16,22);},
  sakla:[ // saklanma yerleri (önündeki eşya bu sırayla çizilir)
   {ciz(t){rrect(96,112,92,40,6);fs(lg(0,112,0,152,['#7a2a2a','#4a1414']),OL,0.6);rrect(90,104,104,16,6);fs('#6a2222',OL,0.6);rrect(86,112,12,40,4);fs('#5a1a1a',OL,0.5);rrect(186,112,12,40,4);fs('#5a1a1a',OL,0.5);},ust:108},
   {ciz(t){rrect(226,92,52,58,2);fs(lg(0,92,0,150,['#5a3a22','#3a2412']),OL,0.6);for(let i=0;i<3;i++){rrect(230+i*16,98,13,22,1);g.fillStyle='rgba(170,200,230,.25)';g.fill();circ(236+i*16,108,2.2);g.fillStyle='#e8e0d0';g.fill();}g.strokeStyle='rgba(0,0,0,.4)';g.strokeRect(230,126,44,20);},ust:94}],
  dogus:[{x:44,y:150,s:2.2,tip:'kapi',k:0},{x:140,y:150,s:2.3,tip:'arka',o:0},{x:178,y:150,s:2.3,tip:'arka',o:0},{x:252,y:150,s:2.2,tip:'arka',o:1},{x:302,y:150,s:2.0,tip:'yan'}],
  dalga:[[1,0],[4],[2,0],[3,1,4],[0,2,3]],
  on(t,eg){const y=PV_H-34+eg*16;rrect(-10,y,PV_W*0.62,60,4);fs(lg(0,y,0,y+40,['#6a4628','#3a2412']),OL,0.8);ln(-10,y+10,PV_W*0.62-10,y+10,'rgba(0,0,0,.35)',1);for(let x=10;x<PV_W*0.6;x+=36){circ(x,y+5,1.4);g.fillStyle='#2a1a0c';g.fill();}}},
 {ad:['Tünel gişesi','The Tünel ticket hall'],yer:['Karaköy','Karaköy'],par:45,
  arka(t,S){g.fillStyle='#8a8574';g.fillRect(0,0,PV_W,PV_ZEMIN);for(let y=0;y<PV_ZEMIN;y+=5)for(let x=((y/5)%2)*5;x<PV_W;x+=10){g.fillStyle='#a8a290';g.fillRect(x+0.3,y+0.3,9.4,4.4);}
   g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,0,PV_W,PV_ZEMIN);g.fillStyle='#5a2a20';g.fillRect(0,96,PV_W,5);
   g.fillStyle=lg(0,PV_ZEMIN,0,PV_H,['#6a6458','#3a362e']);g.fillRect(0,PV_ZEMIN,PV_W,PV_H-PV_ZEMIN);
   for(const cx of[70,250]){rrect(cx-5,0,10,PV_ZEMIN,1);fs(lg(cx-5,0,cx+5,0,['#2a2e36','#4a505a','#22262c']),OL,0.5);}
   g.fillStyle='#0c0d12';g.beginPath();g.moveTo(132,150);g.lineTo(132,74);g.arc(160,74,28,Math.PI,0);g.lineTo(188,150);g.closePath();g.fill(); // peron kemeri
   txt('PERON',160,40,'#e8eef4',7,'center',true);circ(160,24,9);fs('#f0ead8',OL,0.6);ln(160,24,160,18,'#1a1a1a',0.8);ln(160,24,164,26,'#1a1a1a',0.8);
   if(window.MrPano){const A=AFISLER[0];g.save();MrPano.ciz(g,A,86,46,40,14,{olcek:SC,en:LANG==='en',yaziFont:'Bungee',sozFont:'Rubik'});g.restore();const B=AFISLER.find(a=>a[0]==='TAMGA YOLU')||AFISLER[1];g.save();MrPano.ciz(g,B,196,46,40,14,{olcek:SC,en:LANG==='en',yaziFont:'Bungee',sozFont:'Rubik'});g.restore();}
   avizeCiz(110,14,t,0.8);avizeCiz(210,14,t,0.8);},
  sakla:[
   {ciz(t){rrect(14,84,64,66,2);fs(lg(0,84,0,150,['#5a3a24','#3a2414']),OL,0.6);g.fillStyle='rgba(255,210,140,.7)';g.fillRect(20,92,52,18);txt('GİŞE',46,76,'#e2b866',6,'center',true);ln(20,101,72,101,'#3a2414',0.8);},ust:88},
   {ciz(t){for(const bx of[200,226]){rrect(bx,124,24,26,1);fs(lg(0,124,0,150,['#7a5a34','#4a3218']),OL,0.5);ln(bx,137,bx+24,137,'rgba(0,0,0,.4)',0.7);}rrect(212,100,24,24,1);fs(lg(0,100,0,124,['#7a5a34','#4a3218']),OL,0.5);},ust:102}],
  dogus:[{x:42,y:150,s:2.0,tip:'arka',o:0},{x:160,y:150,s:1.7,tip:'kapi2'},{x:222,y:150,s:2.2,tip:'arka',o:1},{x:290,y:150,s:2.1,tip:'yan'},{x:96,y:150,s:2.1,tip:'yan2'}],
  sivil:[1,3],
  dalga:[[1],[0,3],[2,4],[1,0,2],[3,4,1]],
  on(t,eg){const y=PV_H-30+eg*16;rrect(-6,y,PV_W*0.6,14,3);fs(lg(0,y,0,y+14,['#7a5a34','#4a3218']),OL,0.7);for(let x=4;x<PV_W*0.6;x+=40){rrect(x,y+12,5,40,1);fs('#2a2e36',OL,0.5);}}},
 {ad:['Antrepo','The Warehouse'],yer:['Karaköy limanı','Karaköy docks'],par:50,
  arka(t,S){g.fillStyle='#3a1e16';g.fillRect(0,0,PV_W,PV_ZEMIN);for(let y=0;y<PV_ZEMIN;y+=6)for(let x=((y/6)%2)*7;x<PV_W;x+=14){g.fillStyle='#5a2e24';g.fillRect(x+0.5,y+0.5,13,5);}
   g.fillStyle='rgba(0,0,0,.5)';g.fillRect(0,0,PV_W,PV_ZEMIN);g.fillStyle=lg(0,PV_ZEMIN,0,PV_H,['#4a4e56','#24272c']);g.fillRect(0,PV_ZEMIN,PV_W,PV_H-PV_ZEMIN);
   // kepenk
   const ka=S.kapi[0];rrect(118,58,84,92,1);fs('#0a0c10',OL,0.6);g.fillStyle=lg(0,58,0,150,['#6a6e76','#3a3e46']);g.fillRect(120,58,80,92*(1-ka*0.7));for(let y=60;y<58+92*(1-ka*0.7);y+=5)ln(120,y,200,y,'rgba(0,0,0,.35)',0.6);
   for(const lx of[60,160,260]){ln(lx,0,lx,20,'#2a2a2a',0.8);g.beginPath();g.moveTo(lx-9,26);g.lineTo(lx-4,18);g.lineTo(lx+4,18);g.lineTo(lx+9,26);g.closePath();fs('#3a4046',OL,0.4);glow(lx,30,46,'255,210,150',0.5);}
   txt('ANTREPO 7',160,40,'#c8b080',6,'center',true);},
  sakla:[
   {ciz(t){for(const[bx,by]of[[10,114],[42,114],[26,82]]){rrect(bx,by,34,36,1);fs(lg(0,by,0,by+36,['#7a5a34','#4a3218']),OL,0.55);ln(bx,by+18,bx+34,by+18,'rgba(0,0,0,.4)',0.7);ln(bx+1,by+1,bx+33,by+35,'rgba(0,0,0,.3)',0.6);}},ust:84},
   {ciz(t){for(const[bx,by]of[[230,112],[266,112]]){rrect(bx,by,36,38,1);fs(lg(0,by,0,by+38,['#6a5030','#3e2c16']),OL,0.55);ln(bx,by+19,bx+36,by+19,'rgba(0,0,0,.4)',0.7);}},ust:114}],
  dogus:[{x:43,y:150,s:2.1,tip:'arka',o:0},{x:160,y:150,s:1.9,tip:'kapi'},{x:248,y:150,s:2.2,tip:'arka',o:1},{x:284,y:150,s:2.2,tip:'arka',o:1},{x:96,y:150,s:2.0,tip:'yan2'}],
  varil:[{x:212,y:150},{x:104,y:150}],
  dalga:[[1,0],[2,3],[4,1,0],[2,3,1],[0,2,3,4]],patron:'Ferhat',
  on(t,eg){const y=PV_H-32+eg*16;rrect(-8,y,PV_W*0.58,60,2);fs(lg(0,y,0,y+40,['#7a5a34','#3e2a14']),OL,0.8);ln(-8,y+14,PV_W*0.58-8,y+14,'rgba(0,0,0,.4)',1);ln(-6,y+2,PV_W*0.58-12,y+40,'rgba(0,0,0,.25)',1);}}];

/* ---------- başlat ---------- */
save.pusu=Object.assign({acik:1,y:{},rek:{}},save.pusu||{});
function pusuBasla(i){i=Math.max(0,Math.min(PSAHNE.length-1,i|0));initAudio();['ovTitle','ovSel','ovWin','ovPause','ovOda','ovPusu'].forEach(id=>{const e=$(id);if(e)e.hidden=true;});
 const S=PSAHNE[i];mode='pusu';lv={pusu:true,muzik:'tunel',dis:false,lights:[],rooms:[],deco:[],h:12,w:20,g:Array.from({length:12},()=>Array(20).fill('.')),mats:[],mat:'tas'};pl={hp:100,x:0,y:0,f:1,h:26};ents=[];mermi=[];parts=[];items=[];dlights=[];
 pu={i,S,t:0,dalga:-1,dalgaT:1.2,dusmanlar:[],mermi:8,dolum:0,eg:0,egHedef:0,nis:{x:PV_W*0.6,y:100},ates:0,isabet:0,atis:0,hasar:0,puan:0,kombo:0,komboT:0,agir:40,agirAcik:false,izler:[],kapi:[0,0],varil:(S.varil||[]).map(v=>({...v,pat:false})),bitti:false,hitMark:0,sivilVur:0};
 slowOn=false;ts=1;state='play';toast((LANG==='en'?'Scene ':'Sahne ')+(i+1)+' · '+S.ad[LANG==='en'?1:0]);
 if(!seen('pusu'))setTimeout(()=>{if(state==='play'&&!coachOn)showTip('pusu');},300);}
window.__ayaz.pusuBasla=pusuBasla;

/* ---------- görüş: sanal 320×184 sahneyi ekrana oturt ---------- */
function pvOlcek(){if(W<VH){const s=Math.min(W/PV_W,VH/PV_H);return{s,ox:(W-PV_W*s)/2,oy:Math.max(0,(VH-PV_H*s)*0.42)};}
 // yatay tam ekran: sahne yüksekliği biraz taşar (tavan kırpılır), yanlarda dar perde kalır
 const s=Math.min(W/PV_W,VH/(PV_H-18));return{s,ox:(W-PV_W*s)/2,oy:VH-PV_H*s};}
function pvEkrandan(cx,cy){const r=cv.getBoundingClientRect();const X=(cx-r.left)/r.width*W,Y=(cy-r.top)/r.height*VH;const o=pvOlcek();return{x:(X-o.ox)/o.s,y:(Y-o.oy)/o.s};}

/* ---------- düşman ---------- */
function pDogur(idx,sivil){const S=pu.S,D=S.dogus[idx];if(pu.dusmanlar.some(d=>d.idx===idx&&!d.bitti))return;
 const boss=!sivil&&S.patron&&pu.dalga===S.dalga.length-1&&idx===S.dalga[S.dalga.length-1][0];
 const d={idx,D,x:D.x,y:D.y,s:D.s,f:D.x>160?-1:1,tip:D.tip,cik:0,st:'cik',stT:0.35,hp:boss?6:2,sivil:!!sivil,flash:0,dead:false,deadT:0,ates:0,
  pal:sivil?null:(boss?DUS.kabadayi[0]:DUS.serseri[(idx+pu.dalga)%3]),kind:boss?'kabadayi':'serseri',boss,ad:boss?S.patron:null,tur:0};
 if(D.tip==='yan'){d.x=D.x+30*(D.x>160?1:-1);}if(D.tip==='yan2'){d.x=D.x-30;d.f=1;}
 if(D.tip==='kapi')pu.kapi[0]=1;if(D.tip==='kapi2')pu.kapi[1]=1;
 pu.dusmanlar.push(d);}
function pDusman(d,dt){d.flash=Math.max(0,d.flash-dt);d.ates=Math.max(0,d.ates-dt);
 if(d.dead){d.deadT+=dt;if(d.deadT>1.4)d.bitti=true;return;}
 d.stT-=dt;
 if(d.st==='cik'){d.cik=Math.min(1,d.cik+dt/0.35);if(d.tip==='yan')d.x+=(d.D.x-d.x)*Math.min(1,dt*10);if(d.tip==='yan2')d.x+=(d.D.x-d.x)*Math.min(1,dt*10);
  if(d.stT<=0){d.st=d.sivil?'bekle':'nisan';d.stT=d.sivil?2.2:(d.boss?0.55:0.75+Math.random()*0.5);}}
 else if(d.st==='nisan'){if(d.stT<=0){d.ates=0.08;SFX.dusman(0.9);if(pu.eg<0.5&&state==='play'){pu.hasar+=d.boss?16:11;oyuncuVurPusu(d.boss?16:11);}
   d.tur++;if(d.tur>=(d.boss?4:2)&&d.tip==='arka'){d.st='in';d.stT=0.6;}else{d.st='nisan';d.stT=0.9+Math.random()*0.7;}}}
 else if(d.st==='in'){d.cik=Math.max(0,d.cik-dt/0.3);if(d.stT<=0){d.st='cik';d.stT=0.35;d.tur=0;}}
 else if(d.st==='bekle'){if(d.stT<=0){d.st='git';}}
 else if(d.st==='git'){d.cik=Math.max(0,d.cik-dt/0.4);if(d.cik<=0)d.bitti=true;}}
function oyuncuVurPusu(v){pl.hp-=v;shake=Math.max(shake,5);SFX.can();if(window.Titresim)Titresim.hafif();pu.hitMark=0;pu.kirmizi=0.35;if(pl.hp<=0){pl.hp=0;state='dead';deadT=0;SFX.olum();}}
function pKutu(d){const s=d.s,taban=d.D.o!=null?Math.min(d.y,pu.S.sakla[d.D.o].ust+18*s):d.y,y=taban+(1-d.cik)*s*30;return{x:d.x,y,s,bas:{x:d.x+0.5*d.f*s,y:y-27.2*s,r:3.9*s},govde:{x0:d.x-4*s,x1:d.x+4*s,y0:y-22.5*s,y1:y-(d.tip==='arka'?0:2)*s}};}

/* ---------- ateş ---------- */
function pAtes(x,y){if(state!=='play'||pu.eg>0.3||pu.bitti)return;
 if(pu.dolum>0)return;if(pu.mermi<=0){SFX.sarjor();toast(LANG==='en'?'Reload: take cover':'Şarjör boş: siper al');return;}
 pu.mermi--;pu.atis++;pu.ates=0.07;SFX.tabanca();shake=Math.max(shake,1.6);pu.nis={x,y};
 // varil
 for(const V of pu.varil)if(!V.pat&&Math.abs(x-V.x)<7&&y>V.y-18&&y<V.y){pVaril(V);pu.isabet++;return;}
 // önden arkaya: önce en büyük (yakın) düşman
 const sirali=pu.dusmanlar.filter(d=>!d.dead&&d.cik>0.35).sort((a,b)=>b.s-a.s);
 for(const d of sirali){const K=pKutu(d);
  // saklanma yerinin arkasında kalan kısım vurulmaz
  const occ=d.D.o!=null?pu.S.sakla[d.D.o].ust:999;
  const basVur=Math.hypot(x-K.bas.x,y-K.bas.y)<K.bas.r&&y<occ+2;const govVur=x>K.govde.x0&&x<K.govde.x1&&y>K.govde.y0&&y<Math.min(K.govde.y1,occ);
  if(basVur||govVur){pu.isabet++;
   if(d.sivil){d.dead=true;d.deadT=0;pu.sivilVur++;pu.puan=Math.max(0,pu.puan-500);toast(LANG==='en'?'A civilian! −500':'Sivil! −500');SFX.can();return;}
   d.hp-=basVur?6:1;d.flash=0.1;vurusDur=Math.max(vurusDur,basVur||d.hp<=0?0.07:0.035);
   for(let i=0;i<8;i++)parts.push({k:'kar',x,y,vx:(Math.random()-0.5)*120,vy:-Math.random()*90,life:0.6,r:0.8+Math.random()});
   if(d.hp<=0){d.dead=true;d.deadT=0;pu.kombo++;pu.komboT=2;pu.agir=Math.min(100,pu.agir+18);const b=(basVur?250:100)*pu.kombo*(pu.agirAcik?2:1);pu.puan+=b;
    yazi(x,y-8,(basVur?(LANG==='en'?'HEADSHOT ':'KAFA ') :'')+'+'+b,basVur?'#ffd27a':'#e9eef3');SFX.vurus();shake=Math.max(shake,3);}
   else{yazi(x,y-6,'•','#ff8a7a');d.st='nisan';d.stT=Math.max(d.stT,0.4);}
   pu.hitMark=0.15;return;}}
 // ıska: duvarda kurşun izi
 pu.izler.push({x,y});if(pu.izler.length>40)pu.izler.shift();kivilcimP(x,y);}
function kivilcimP(x,y){for(let i=0;i<6;i++)parts.push({k:'kivilcim',x,y,vx:(Math.random()-0.5)*80,vy:-Math.random()*70,life:0.3});}
function pVaril(V){V.pat=true;shake=Math.max(shake,9);SFX.pompali(1);vurusDur=0.1;pu.patla={x:V.x,y:V.y-10,t:0.5};
 for(let i=0;i<34;i++)parts.push({k:'kivilcim',x:V.x,y:V.y-10,vx:(Math.random()-0.5)*240,vy:-Math.random()*200,life:0.6+Math.random()*0.4});
 for(const d of pu.dusmanlar)if(!d.dead&&!d.sivil&&Math.abs(d.x-V.x)<60){d.hp=0;d.dead=true;d.deadT=0;pu.kombo++;pu.komboT=2;pu.puan+=150*pu.kombo;yazi(d.x,d.y-60,'+'+150*pu.kombo,'#ffd27a');}}

/* ---------- güncelleme ---------- */
const _updateP=update;
update=function(){if(mode!=='pusu'||!pu){_updateP();return;}zt+=DT;
 if(state==='dead'){deadT+=DT;return;}if(state!=='play')return;
 if(vurusDur>0){vurusDur-=DT;return;}
 const hedefTs=pu.agirAcik?0.35:1;ts+=(hedefTs-ts)*0.2;const dt=DT*ts;pu.t+=dt;
 if(pu.agirAcik){pu.agir-=DT*30;if(pu.agir<=0){pu.agir=0;pu.agirAcik=false;}}
 // siper: aşağı / B / ekran kaydırma
 const siper=inp.b||pu.dokSiper;pu.egHedef=siper?1:0;pu.eg+=(pu.egHedef-pu.eg)*Math.min(1,DT*16);
 if(pu.eg>0.7&&pu.mermi<8&&pu.dolum<=0){pu.dolum=0.55;SFX.sarjor();}
 if(pu.dolum>0){pu.dolum-=DT;if(pu.dolum<=0)pu.mermi=8;}
 // nişangâh: yönlerle
 const nx=(inp.right?1:0)-(inp.left?1:0),ny=(inp.down?1:0)-(inp.up?1:0);if(nx||ny){pu.nis.x=Math.max(4,Math.min(PV_W-4,pu.nis.x+nx*DT*200));pu.nis.y=Math.max(4,Math.min(PV_H-30,pu.nis.y+ny*DT*200));}
 if(inp.a&&!pu.prevA)pAtes(pu.nis.x,pu.nis.y);pu.prevA=inp.a;
 if(inp.q&&!pu.prevQ&&pu.agir>20){pu.agirAcik=!pu.agirAcik;SFX.agir();}pu.prevQ=inp.q;
 pu.komboT-=dt;if(pu.komboT<=0)pu.kombo=0;pu.hitMark=Math.max(0,pu.hitMark-DT);pu.kirmizi=Math.max(0,(pu.kirmizi||0)-DT);pu.ates=Math.max(0,pu.ates-DT);
 if(pu.patla){pu.patla.t-=DT;if(pu.patla.t<=0)pu.patla=null;}
 pu.kapi=pu.kapi.map(k=>Math.max(0,k-DT*0.6));
 for(const d of pu.dusmanlar)pDusman(d,dt);pu.dusmanlar=pu.dusmanlar.filter(d=>!d.bitti);
 // dalgalar
 const canli=pu.dusmanlar.filter(d=>!d.dead&&!d.sivil).length;
 if(canli===0){pu.dalgaT-=dt;if(pu.dalgaT<=0){pu.dalga++;const S=pu.S;
   if(pu.dalga>=S.dalga.length){if(!pu.bitti){pu.bitti=true;setTimeout(pusuBitti,700);}}
   else{S.dalga[pu.dalga].forEach((ix,k)=>setTimeout(()=>{if(pu&&mode==='pusu')pDogur(ix,false);},k*380));
    if(S.sivil&&pu.dalga%2===1)setTimeout(()=>{if(pu&&mode==='pusu')pDogur(S.sivil[(pu.dalga>>1)%S.sivil.length],true);},900);
    pu.dalgaT=1.1;}}}
 for(const q of parts){q.life-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.k!=='yazi')q.vy+=260*dt;}parts=parts.filter(q=>q.life>0);
 shake=Math.max(0,shake-DT*20);};

/* ---------- bitiş ---------- */
function pusuBitti(){if(!pu||state!=='play')return;const S=pu.S,i=pu.i,en=LANG==='en';
 const isab=pu.atis?pu.isabet/pu.atis:0;let y=1;if(isab>=0.7)y++;if(pu.hasar<=20&&!pu.sivilVur)y++;
 save.pusu.y[i]=Math.max(save.pusu.y[i]||0,y);if(!save.pusu.rek[i]||pu.puan>save.pusu.rek[i])save.pusu.rek[i]=pu.puan;save.pusu.acik=Math.max(save.pusu.acik,Math.min(PSAHNE.length,i+2));persist();
 state='end';showWin((en?'Clear! ':'Temiz! ')+S.ad[en?1:0],'★'.repeat(y)+'☆'.repeat(3-y)+' · '+(en?'Score ':'Puan ')+pu.puan+' · '+(en?'Accuracy ':'İsabet ')+'%'+Math.round(isab*100)+' · '+(en?'Damage ':'Hasar ')+pu.hasar,
  i+1<PSAHNE.length?()=>pusuBasla(i+1):()=>goTitle());}
const _restartP=restartLevel;restartLevel=function(f){if(mode==='pusu'&&pu){pusuBasla(pu.i);return;}_restartP(f);};
const _oyunTusP=oyunTus;oyunTus=function(tus){if(mode==='pusu'&&state==='dead'&&deadT>0.6&&tus==='a'){pusuBasla(pu.i);return;}_oyunTusP(tus);};
const _goTitleP=goTitle;goTitle=function(){pu=null;_goTitleP();};

/* ---------- çizim ---------- */
const _drawWorldP=drawWorld;
drawWorld=function(){if(mode!=='pusu'||!pu){_drawWorldP();return;}
 const o=pvOlcek(),eg=pu.eg,sk=save.shake?shake:0;g.fillStyle='#07090f';g.fillRect(0,0,W,VH);
 g.save();g.translate(o.ox+(Math.random()-0.5)*sk,o.oy+(Math.random()-0.5)*sk);g.scale(o.s,o.s);
 g.beginPath();g.rect(0,0,PV_W,PV_H);g.clip();
 g.save();g.translate(0,-eg*14);
 const S=pu.S;S.arka(zt,pu);
 for(const h of pu.izler){circ(h.x,h.y,1);g.fillStyle='#120c08';g.fill();circ(h.x,h.y,1.8);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=0.5;g.stroke();}
 // varil
 for(const V of pu.varil){if(V.pat){ell(V.x,V.y-1,10,2.4);g.fillStyle='rgba(20,14,10,.85)';g.fill();continue;}rrect(V.x-7,V.y-18,14,18,2);fs(lg(V.x-7,0,V.x+7,0,['#6a1410','#c8281e','#6a1410']),OL,0.5);ln(V.x-7,V.y-12,V.x+7,V.y-12,'#3a0a08',0.8);ln(V.x-7,V.y-5,V.x+7,V.y-5,'#3a0a08',0.8);g.save();g.translate(V.x,V.y-9);g.beginPath();g.moveTo(0,-3.4);g.lineTo(3,2.2);g.lineTo(-3,2.2);g.closePath();g.fillStyle='#f2c230';g.fill();g.restore();}
 // düşmanlar katman katman: her saklanma yerinin arkasındakiler önce
 const ciz=d=>{const K=pKutu(d);g.save();g.translate(d.x,K.y);g.scale(d.s,d.s);if(d.flash>0)g.filter='brightness(2.2)';
  if(d.dead){const k=Math.min(1,d.deadT*3);g.translate(0,-2*k);g.rotate(-Math.PI/2*k*0.95*d.f);g.globalAlpha=Math.max(0,1-(d.deadT-0.9)*2);}
  if(d.sivil)kisiCiz(0,0,d.f,zt,'idle',KISI.sivil(d.idx));else drawThugBody(d.f,d.pal,d.kind,0,zt,d.dead?'dead':'idle',d.ates);
  g.restore();
  if(!d.dead&&!d.sivil&&d.st==='nisan'&&d.stT<0.45){const K2=pKutu(d);glow(d.x+d.f*8*d.s,K2.y-20*d.s,6+Math.sin(zt*40)*2,'255,60,40',0.9);}
  if(d.boss&&!d.dead){txt(d.ad,d.x,pKutu(d).y-38*d.s,'#ffe2a6',6,'center',true);}};
 const n=S.sakla.length;
 for(let k=0;k<n;k++){for(const d of pu.dusmanlar)if(d.D.o===k)ciz(d);S.sakla[k].ciz(zt);}
 for(const d of pu.dusmanlar)if(d.D.o==null)ciz(d);
 if(pu.patla){const p=pu.patla;glow(p.x,p.y,90*p.t*2,'255,170,80',1);}
 for(const q of parts){const a=Math.min(1,q.life*3);if(q.k==='kar'){circ(q.x,q.y,q.r||1);g.fillStyle=`rgba(235,242,250,${a})`;g.fill();}else if(q.k==='kivilcim'){g.fillStyle=`rgba(255,220,140,${a})`;g.fillRect(q.x,q.y,1.1,1.1);}else if(q.k==='yazi'){txt(q.s,q.x,q.y,q.c,7,'center',true);}}
 g.restore();
 // ön siper ve Ayaz'ın eli
 S.on(zt,eg);
 if(eg<0.6){const gx=PV_W*0.8,gy=PV_H-20+eg*40;const a=Math.atan2(pu.nis.y-gy,pu.nis.x-gx);
  cap(PV_W+14,PV_H+26,gx,gy,9);fs(lg(gx,0,PV_W,0,['#283041','#141924']),OL,0.8);
  g.save();g.translate(gx,gy);g.rotate(a);g.scale(4.4,4.4);drawPistol();g.restore();
  circ(gx,gy,5.6);fs('#dfae88',OL,0.6);
  if(pu.ates>0){const mx=gx+Math.cos(a)*40,my=gy+Math.sin(a)*40;glow(mx,my,22,'255,220,150',1);muzzle(mx,my,a,2.6,zt);}}
 g.restore();
 // karartma, ağır çekim tonu, hasar kırmızısı
 g.fillStyle=rg(W/2,VH/2,Math.min(W,VH)*0.4,Math.max(W,VH)*0.8,['rgba(0,0,0,0)','rgba(0,0,0,.45)']);g.fillRect(0,0,W,VH);
 if(pu.agirAcik){g.save();g.globalCompositeOperation='multiply';g.fillStyle='rgba(190,200,230,.85)';g.fillRect(0,0,W,VH);g.restore();}
 if(pu.kirmizi>0){g.fillStyle=`rgba(150,10,16,${pu.kirmizi})`;g.fillRect(0,0,W,VH);}};
const _drawHUDP=drawHUD;
drawHUD=function(){if(mode!=='pusu'||!pu){_drawHUDP();return;}const o=pvOlcek(),en=LANG==='en';
 // nişangâh
 const nx=o.ox+pu.nis.x*o.s,ny=o.oy+(pu.nis.y-pu.eg*14)*o.s;const c=pu.hitMark>0?'#ff5a4a':'rgba(255,240,200,.9)';
 g.strokeStyle=c;g.lineWidth=0.8;circ(nx,ny,5);g.stroke();for(const[a,b,c2,d]of[[-10,0,-3,0],[3,0,10,0],[0,-10,0,-3],[0,3,0,10]])ln(nx+a,ny+b,nx+c2,ny+d,c,0.8);
 // sol üst: sağlık; sağ üst: mermi
 rrect(6,6,74,16,4);g.fillStyle='rgba(5,7,11,.72)';g.fill();rrect(10,11,52,5,2);g.fillStyle='#1a1012';g.fill();rrect(10,11,Math.max(0.1,52*pl.hp/100),5,2);g.fillStyle=pl.hp<35?'#e0303a':'#e6dcd0';g.fill();
 g.save();g.translate(70,7);g.beginPath();g.moveTo(0,0);g.lineTo(7,0);g.lineTo(4,6);g.lineTo(7,12);g.lineTo(0,12);g.lineTo(3,6);g.closePath();g.strokeStyle=pu.agirAcik?'#ffd27a':'#9fb0c2';g.lineWidth=0.6;g.stroke();g.clip();g.fillStyle='#ffd27a';g.fillRect(0,12-12*pu.agir/100,7,12*pu.agir/100);g.restore();
 const rx=W-80;rrect(rx,6,52,16,4);g.fillStyle='rgba(5,7,11,.72)';g.fill();for(let i=0;i<8;i++){rrect(rx+5+i*5.6,10,3.2,8,1);g.fillStyle=i<pu.mermi?'#d8b050':'rgba(160,175,195,.25)';g.fill();}
 if(pu.dolum>0)txt(en?'RELOAD':'ŞARJÖR',rx+26,24,'#ffd27a',5,'center');
 const s=(en?'Scene ':'Sahne ')+(pu.i+1)+' · '+(en?'Wave ':'Dalga ')+Math.max(1,pu.dalga+1)+'/'+pu.S.dalga.length+' · '+pu.puan;
 g.font='800 6px '+FR;const w=g.measureText(s).width+12;const oy2=W<300?28:8;rrect(W/2-w/2,oy2,w,12,3);g.fillStyle='rgba(5,7,11,.72)';g.fill();txt(s,W/2,oy2+2,'#e9eef3',6,'center');
 if(pu.kombo>1)txt('x'+pu.kombo,W/2,oy2+15,'#ffd27a',10,'center',true);
 // dokunmatik düğmeler: SİPER (sol alt), AĞIR (sağ alt)
 const by=VH-30;pu.dug={siper:{x:6,y:by,w:58,h:24},agir:{x:W-64,y:by,w:58,h:24}};
 for(const[k,lab,on]of[['siper',en?'COVER':'SİPER',pu.eg>0.5],['agir',en?'SLOW':'AĞIR',pu.agirAcik]]){const B=pu.dug[k];rrect(B.x,B.y,B.w,B.h,6);g.fillStyle=on?'rgba(120,80,30,.85)':'rgba(5,7,11,.65)';g.fill();g.strokeStyle=k==='agir'&&pu.agir>20?'#e2b866':'rgba(160,175,195,.6)';g.lineWidth=0.8;g.stroke();txt(lab,B.x+B.w/2,B.y+8,'#e9eef3',7,'center',true);}
 if(state==='dead'&&deadT>0.4){g.fillStyle=`rgba(0,0,0,${Math.min(0.6,deadT-0.4)})`;g.fillRect(0,0,W,VH);txt(t('dead1'),W/2,VH/2-14,'#e9eef3',13,'center',true);if((zt*2|0)%2)txt(en?'Tap: try again':'Dokun: tekrar dene',W/2,VH/2+6,'#ffd27a',7,'center');}};

/* ---------- dokunma ---------- */
function pDug(X,Y,k){const B=pu&&pu.dug&&pu.dug[k];return B&&X>=B.x&&X<=B.x+B.w&&Y>=B.y&&Y<=B.y+B.h;}
$('screen').addEventListener('pointerdown',e=>{if(mode!=='pusu'||!pu||state!=='play'||e.target.closest('button'))return;
 const r=cv.getBoundingClientRect();const X=(e.clientX-r.left)/r.width*W,Y=(e.clientY-r.top)/r.height*VH;
 if(pDug(X,Y,'siper')){pu.dokSiper=true;pu.siperId=e.pointerId;e.stopPropagation();return;}
 if(pDug(X,Y,'agir')){if(pu.agir>20){pu.agirAcik=!pu.agirAcik;SFX.agir();}e.stopPropagation();return;}
 const v=pvEkrandan(e.clientX,e.clientY);pu.kayY=e.clientY;pu.kayId=e.pointerId;pAtes(v.x,v.y+pu.eg*14);e.stopPropagation();},true);
addEventListener('pointermove',e=>{if(!pu||mode!=='pusu')return;if(e.pointerId===pu.kayId&&e.clientY-pu.kayY>40){pu.dokSiper=true;pu.siperId=e.pointerId;}
 if(e.pointerType==='mouse'){const v=pvEkrandan(e.clientX,e.clientY);pu.nis={x:v.x,y:v.y};}});
['pointerup','pointercancel'].forEach(ev=>addEventListener(ev,e=>{if(pu&&(e.pointerId===pu.siperId)){pu.dokSiper=false;pu.siperId=null;}if(pu&&e.pointerId===pu.kayId)pu.kayId=null;}));

/* ---------- metinler, menü ---------- */
Object.assign(L10.tr,{pusu:'Pusu: 3 sahne',pusuAlt:'Siperden dokun, vur'});
Object.assign(L10.en,{pusu:'Ambush: 3 scenes',pusuAlt:'Tap to shoot from cover'});
Object.assign(TIPS.tr,{pusu:'<b>Pusu:</b> adama <b>dokun</b>, ateş et. Kafaya isabet tek kurşun. <b>SİPER</b>e basılı tut ya da parmağını aşağı kaydır: eğil, kurşun geçsin, şarjör dolsun. Kırmızı parıltı: ateş etmek üzere! Sivili vurma. Ağır çekim göstergesi dolunca <b>AĞIR</b>. Kumandada yönler nişangâh, A ateş, B siper (klavyede X / Shift).'});
Object.assign(TIPS.en,{pusu:'<b>Ambush:</b> <b>tap</b> an enemy to shoot. A headshot takes one bullet. Hold <b>COVER</b> or swipe down: duck, let the bullets pass, reload. Red glint: he is about to fire! Don\'t hit civilians. When the meter fills, press <b>SLOW</b>. Controller: d-pad moves the sight, A fires, B takes cover.'});
TIP_ORDER.unshift('pusu');
(function(){const b=document.createElement('button');b.className='mb';b.id='bPusu';b.type='button';b.innerHTML=`<span data-t="pusu"></span><span class="alt" id="pusuAlt"></span>`;
 b.classList.add('ana');const st=$('bFree');st.classList.remove('ana');st.parentNode.insertBefore(b,st);b.addEventListener('click',()=>{initAudio();tone(660,.05,'square',.04);pusuListe();});
 const ov=document.createElement('div');ov.id='ovPusu';ov.className='ov dim';ov.hidden=true;ov.innerHTML='<h2 data-t="pusu"></h2><div id="pusuList" style="display:flex;flex-direction:column;gap:7px;width:min(360px,100%)"></div><button class="mb sm" id="pusuGeri" type="button" data-t="back"></button>';
 $('ovSel').parentNode.insertBefore(ov,$('ovSel'));$('pusuGeri').addEventListener('click',()=>{ov.hidden=true;});})();
function pusuListe(){const L=$('pusuList');L.innerHTML='';const en=LANG==='en';
 PSAHNE.forEach((S,i)=>{const b=document.createElement('button');b.type='button';b.className='mb';b.style.cssText='min-width:0;text-align:left';const y=save.pusu.y[i]||0,r=save.pusu.rek[i];
  b.innerHTML=`${i+1} · ${S.ad[en?1:0]}<span class="alt">${S.yer[en?1:0]} · ${'★'.repeat(y)}${'☆'.repeat(3-y)}${r?' · '+r:''}</span>`;
  b.disabled=i+1>save.pusu.acik;if(!b.disabled)b.addEventListener('click',()=>{tone(660,.05,'square',.04);pusuBasla(i);});L.appendChild(b);});
 $('ovPusu').hidden=false;applyLang();}
refreshUI=(f=>function(){f.apply(this,arguments);try{const a=$('pusuAlt');if(a){const top=Object.values(save.pusu.y).reduce((s,v)=>s+v,0);a.textContent=t('pusuAlt')+' · ★'+top+'/9';}}catch(e){}})(refreshUI);

/* ---------- tam ekran yatay: klasik kumanda yok, dikte 'yan çevir' perdesi ---------- */
(function(){const T=()=>LANG==='en'?['Turn your phone sideways','Pusu is played in landscape.','Main menu']:['Telefonu yan çevir','Pusu yatay ekranda oynanır.','Ana menü'];
 function yaz(){const t=T();const a=$('pCevirT'),b=$('pCevirG');if(a)a.innerHTML=`<b>${t[0]}</b><br><small>${t[1]}</small>`;if(b)b.textContent=t[2];}
 yaz();const bg=$('pCevirG');if(bg)bg.addEventListener('click',()=>goTitle());
 const _pb=pusuBasla;pusuBasla=function(i){_pb(i);yaz();if(typeof yerlesTekrar==='function')yerlesTekrar();};
 const _gt=goTitle;goTitle=function(){_gt();if(typeof yerlesTekrar==='function')yerlesTekrar();};
 const _up=update;update=function(dt){if(mode==='pusu'&&!$('pCevir').hidden)return;_up(dt);};
 window.__pusuCevir=yaz;})();
