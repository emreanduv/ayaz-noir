/* =====================================================================
   AYAZ — sahneler: katmanlı arka planlar (Üsküdar, Karaköy, Tünel, Galata),
   kar, ışık haritası ve çizgi roman kareleri.
   Mekânlar İstanbul'un gerçek coğrafyasına sadık: Üsküdar'dan karşı kıyı
   (Sarayburnu, Galata Kulesi), Boğaz'da Kız Kulesi; Karaköy'de 1875 Tüneli.
   Kutsal mekânlar yalnız uzak siluet ve ışık olarak; dokunulmaz.
   ===================================================================== */
'use strict';
const LW=640,LH=240,BGO=2; // katman genişliği, yüksekliği, çözünürlük çarpanı
function wrapX(P,x,fn){fn(x);if(x<40)fn(x+LW);if(x>LW-40)fn(x-LW);}
function domeSil(cx,base,r,col){ // uzak kubbe silueti (dokunulmaz, yalnız ufuk çizgisi)
 g.beginPath();g.arc(cx,base,r,Math.PI,0);g.lineTo(cx+r,base+2);g.lineTo(cx-r,base+2);g.closePath();g.fillStyle=col;g.fill();
 g.fillStyle=col;g.fillRect(cx-0.4,base-r-2.4,0.8,2.6);}
function minaret(x,base,h,col){g.fillStyle=col;g.fillRect(x-0.9,base-h,1.8,h);g.beginPath();g.moveTo(x-1,base-h);g.lineTo(x,base-h-4.5);g.lineTo(x+1,base-h);g.closePath();g.fill();g.fillRect(x-1.5,base-h*0.72,3,0.8);}
function galataTower(x,base,s,col,lit){g.save();g.translate(x,base);g.scale(s,s);
 g.fillStyle=col;g.beginPath();g.moveTo(-6,0);g.lineTo(-5.2,-38);g.lineTo(5.2,-38);g.lineTo(6,0);g.closePath();g.fill();
 g.fillRect(-6.6,-41,13.2,3);g.beginPath();g.moveTo(-6,-41);g.lineTo(0,-55);g.lineTo(6,-41);g.closePath();g.fill();
 if(lit){for(let i=-4;i<=4;i+=2.6){g.fillStyle='rgba(255,214,140,.85)';g.fillRect(i-0.6,-39.6,1.2,1.6);}glow(0,-40,16,'255,200,120',0.35);
  for(let k=0;k<4;k++){g.fillStyle='rgba(255,210,140,.5)';g.fillRect(-1+((k%2)*1.6-0.8),-30+k*7,1,1.6);}}
 g.restore();}
function kizKulesi(x,base,s){g.save();g.translate(x,base);g.scale(s,s);const c='#141a26';
 ell(0,1,14,2.6);g.fillStyle='#0b0f18';g.fill();
 g.fillStyle=c;g.fillRect(-10,-6,20,6);g.fillRect(-3.2,-20,6.4,14);g.beginPath();g.moveTo(-4,-20);g.lineTo(0,-28);g.lineTo(4,-20);g.closePath();g.fill();
 g.fillRect(4,-10,5,4);
 for(const wx of[-7,-4,5,8]){g.fillStyle='rgba(255,210,140,.8)';g.fillRect(wx,-4,1.3,1.6);}
 g.fillStyle='rgba(255,220,160,.95)';g.fillRect(-1,-17,2,2.4);glow(0,-16,10,'255,210,140',0.5);g.restore();}
function woodHouse(x,base,w,h,col,r,lit=0.55,kar=true){ // cumbalı ahşap ev
 const roofH=h*0.28;g.fillStyle=col;g.fillRect(x,base-h,w,h);
 // cumba
 const cw=w*0.42,cx=x+w*0.3;g.fillStyle=shade(col,.08);g.fillRect(cx,base-h*0.78,cw,h*0.36);
 g.fillStyle=shade(col,-.3);g.fillRect(cx,base-h*0.42,cw,1.2);
 // çatı
 g.beginPath();g.moveTo(x-3,base-h);g.lineTo(x+w*0.5,base-h-roofH);g.lineTo(x+w+3,base-h);g.closePath();g.fillStyle=shade(col,-.25);g.fill();
 if(kar){g.beginPath();g.moveTo(x-3.4,base-h+0.6);g.lineTo(x+w*0.5,base-h-roofH-0.8);g.lineTo(x+w+3.4,base-h+0.6);g.lineTo(x+w+1,base-h+1.4);g.lineTo(x+w*0.5,base-h-roofH+1.6);g.lineTo(x-1,base-h+1.4);g.closePath();g.fillStyle='#d6e2ee';g.fill();}
 // pencereler
 const rows=Math.max(1,(h/12)|0);for(let j=0;j<rows;j++)for(let i=0;i<3;i++){const wx=x+3+i*(w-8)/2.6,wy=base-h+5+j*11;if(wy>base-5)continue;
  const on=r()<lit;g.fillStyle=on?(r()<0.7?'rgba(255,196,110,.9)':'rgba(190,215,255,.75)'):'rgba(10,14,22,.8)';g.fillRect(wx,wy,3,4.4);if(on){g.fillStyle='rgba(60,30,10,.5)';g.fillRect(wx+1.3,wy,0.4,4.4);g.fillRect(wx,wy+2,3,0.4);glow(wx+1.5,wy+2.2,6,'255,190,110',0.25);}}}
function snowLayer(P,n,seed,ymax){const r=srand(seed);for(let i=0;i<n;i++){const x=r()*LW,y=r()*ymax,s=0.3+r()*0.6;circ(x,y,s);g.fillStyle=`rgba(230,238,248,${0.2+r()*0.4})`;g.fill();}}

/* ---------- arka plan tanımları ---------- */
const BGS={
 uskudar:{sky:['#05070e','#141a2c','#3a3448'],moon:false,layers:[
  {par:0.06,make(){const r=srand(11);
    // karşı kıyı: Sarayburnu sırtı, uzak kubbe/minare siluetleri ve şehir ışıkları; Galata Kulesi
    const col='#1a2032';g.fillStyle=col;g.beginPath();g.moveTo(0,170);for(let x=0;x<=LW;x+=8)g.lineTo(x,150-Math.sin(x/LW*TAU*2)*8-Math.sin(x*0.05)*3);g.lineTo(LW,175);g.lineTo(0,175);g.closePath();g.fill();
    domeSil(120,146,9,col);minaret(106,146,26,col);minaret(134,146,24,col);domeSil(200,150,7,col);minaret(190,150,20,col);minaret(212,150,20,col);
    galataTower(420,152,0.9,col,true);
    for(let i=0;i<180;i++){const x=r()*LW,y=148+r()*24;g.fillStyle=r()<0.7?`rgba(255,200,130,${0.3+r()*0.5})`:`rgba(200,220,255,${0.3+r()*0.4})`;g.fillRect(x,y,0.8,0.8);}
    // Boğaz
    g.fillStyle=lg(0,172,0,240,['#0c1220','#070a12']);g.fillRect(0,172,LW,68);
    for(let i=0;i<90;i++){const x=r()*LW,y=176+r()*50;g.fillStyle=`rgba(255,200,140,${0.08+r()*0.18})`;g.fillRect(x,y,2+r()*6,0.6);}
    kizKulesi(300,200,1.1);
    // vapur
    g.fillStyle='#10141e';rrect(520,196,34,5,1.5);g.fill();g.fillRect(530,190,14,6);g.fillRect(538,185,3,5);for(let k=0;k<6;k++){g.fillStyle='rgba(255,220,150,.85)';g.fillRect(523+k*5,197.5,1.6,1.2);}glow(537,198,14,'255,210,140',0.3);
   }},
  {par:0.22,make(){const r=srand(23);for(let i=0;i<18;i++){const w=24+r()*16,h=22+r()*26;woodHouse(i*LW/18+r()*6,240,w,h,['#20242e','#262230','#1e2630'][i%3],r,0.5);}snowLayer(null,120,5,240);}},
 ]},
 karakoy:{sky:['#04060c','#121828','#2e3044'],layers:[
  {par:0.05,make(){const r=srand(31);const col='#171d2c';
    g.fillStyle=col;g.beginPath();g.moveTo(0,190);for(let x=0;x<=LW;x+=6)g.lineTo(x,150-Math.max(0,Math.sin(x/LW*TAU))*30-r()*4);g.lineTo(LW,190);g.closePath();g.fill();
    galataTower(LW*0.25,128,1.5,col,true);
    for(let i=0;i<260;i++){const x=r()*LW,y=120+r()*70;if(y<150-Math.max(0,Math.sin(x/LW*TAU))*30)continue;g.fillStyle=`rgba(255,${190+r()*40|0},130,${0.25+r()*0.5})`;g.fillRect(x,y,0.9,0.9);}
   }},
  {par:0.2,make(){const r=srand(37);for(let i=0;i<12;i++){const x=i*LW/12,w=44+r()*12,h=70+r()*60;const col=['#1e222c','#242632','#1c2430'][i%3];
    g.fillStyle=col;g.fillRect(x,240-h,w,h);g.fillStyle=shade(col,.1);g.fillRect(x-1,240-h,w+2,3); // korniş
    for(let j=0;j<6;j++)for(let k=0;k<4;k++){const wx=x+4+k*(w-8)/3.6,wy=240-h+8+j*12;if(wy>230)continue;const on=r()<0.4;
     rrect(wx,wy,4,7,1.6);g.fillStyle=on?'rgba(255,200,120,.85)':'rgba(8,12,20,.85)';g.fill();if(on)glow(wx+2,wy+3,7,'255,190,110',0.2);}
    g.fillStyle='#e0e8f0';g.fillRect(x-1,240-h-1.2,w+2,1.6);}
    snowLayer(null,140,9,240);}},
 ]},
 galata:{sky:['#05070e','#151b2e','#3c3650'],layers:[
  {par:0.04,make(){const r=srand(41);const col='#182032';
    // Haliç'in öbür yakası: tarihî yarımada sırtı
    g.fillStyle=col;g.beginPath();g.moveTo(0,186);for(let x=0;x<=LW;x+=8)g.lineTo(x,160-Math.sin(x/LW*TAU)*10);g.lineTo(LW,190);g.closePath();g.fill();
    domeSil(160,158,10,col);minaret(144,158,28,col);minaret(176,158,28,col);domeSil(330,154,8,col);minaret(318,154,22,col);minaret(342,154,22,col);
    for(let i=0;i<200;i++){const x=r()*LW,y=158+r()*28;g.fillStyle=`rgba(255,205,140,${0.2+r()*0.5})`;g.fillRect(x,y,0.8,0.8);}
    g.fillStyle=lg(0,186,0,240,['#0b1120','#06090f']);g.fillRect(0,186,LW,54);}},
  {par:0.14,make(){galataTower(LW*0.6,236,2.8,'#141a28',true);}},
  {par:0.26,make(){const r=srand(43);for(let i=0;i<14;i++){const x=i*LW/14+r()*8,w=40,h=40+r()*40,col='#1a1e28';g.fillStyle=col;g.fillRect(x,240-h,w,h);
    g.beginPath();g.moveTo(x-2,240-h);g.lineTo(x+w/2,240-h-12);g.lineTo(x+w+2,240-h);g.closePath();g.fillStyle='#2a1c1a';g.fill();
    g.fillStyle='#d8e4ee';g.beginPath();g.moveTo(x-2,240-h+0.5);g.lineTo(x+w/2,240-h-12.6);g.lineTo(x+w+2,240-h+0.5);g.lineTo(x+w/2,240-h-10.4);g.closePath();g.fill();
    g.fillStyle='#14161c';g.fillRect(x+w*0.7,240-h-16,4,10); // baca
    for(let k=0;k<4;k++){const on=r()<0.45;g.fillStyle=on?'rgba(255,196,110,.8)':'rgba(8,12,20,.8)';g.fillRect(x+5+k*9,240-h+8,3.6,5);}}
    snowLayer(null,140,13,240);}},
 ]},
 tunel:{sky:['#030305','#0a0b10','#121318'],under:true,layers:[
  {par:0.3,make(){ // tonoz kemerler, uzakta lambalar
    g.fillStyle='#0c0d12';g.fillRect(0,0,LW,LH);
    for(let i=0;i<8;i++){const x=i*80;g.beginPath();g.moveTo(x,240);g.lineTo(x,90);g.arc(x+40,90,40,Math.PI,0);g.lineTo(x+80,240);g.lineTo(x+70,240);g.lineTo(x+70,92);g.arc(x+40,92,30,0,Math.PI,true);g.lineTo(x+10,240);g.closePath();
     g.fillStyle=lg(0,40,0,240,['#2a2620','#17150f']);g.fill();g.strokeStyle='#050505';g.lineWidth=0.6;g.stroke();
     glow(x+40,70,30,'255,200,120',0.25);circ(x+40,70,1.6);g.fillStyle='#ffe0a0';g.fill();}}},
 ]}};
const BGC={};
function bgOf(k){const B=BGS[k];if(!B)return null;if(!B.ready){B.ready=true;B.layers.forEach(L=>{L.img=mk(LW,LH,L.make,BGO);});}return B;}
function drawBG(k,camX,camY,ufuk){const B=bgOf(k);if(!B){g.fillStyle='#050608';g.fillRect(0,0,W,VH);return;}
 g.fillStyle=lg(0,0,0,VH,B.sky);g.fillRect(0,0,W,VH);
 if(!B.under){glow(W*0.78,VH*0.2,70,'120,140,200',0.18);}
 g.imageSmoothingEnabled=true;const sy=ufuk-camY;
 for(const L of B.layers){const ox=((camX*L.par)%LW+LW)%LW;const y=B.under?(VH-LH)/2:sy+(VH*0.55-sy)*L.par*0.8-LH+26;
  for(let x=-ox;x<W;x+=LW)g.drawImage(L.img,x,y,LW,LH);}
 if(!B.under){g.fillStyle=lg(0,sy-60,0,sy+10,['rgba(120,130,160,0)','rgba(120,130,160,.10)']);g.fillRect(0,sy-60,W,70);}}
/* ---------- iç mekân arka duvarları (oda bölgeleri) ---------- */
const WALLS={
 kagit:(x,y,w,h,s)=>{ // eski duvar kâğıdı, lambri
  g.fillStyle='#3a3228';g.fillRect(x,y,w,h);
  for(let i=x;i<x+w;i+=8){g.fillStyle='rgba(90,70,50,.35)';g.fillRect(i,y,3,h-14);for(let j=y+4;j<y+h-16;j+=10){circ(i+5.5,j,1.2);g.fillStyle='rgba(120,95,60,.3)';g.fill();}}
  g.fillStyle=lg(0,y+h-14,0,y+h,['#3a2414','#24160c']);g.fillRect(x,y+h-14,w,14);g.fillStyle='rgba(255,220,160,.15)';g.fillRect(x,y+h-14,w,0.8);},
 sade:(x,y,w,h)=>{g.fillStyle=lg(0,y,0,y+h,['#2e2c2a','#22201e']);g.fillRect(x,y,w,h);g.fillStyle='#1a1410';g.fillRect(x,y+h-6,w,6);},
 mutfak:(x,y,w,h)=>{g.fillStyle='#2c3230';g.fillRect(x,y,w,h);for(let i=x;i<x+w;i+=6)for(let j=y+h-30;j<y+h-12;j+=6){g.fillStyle=((i+j)/6%2)?'#3a4442':'#465250';g.fillRect(i+0.3,j+0.3,5.4,5.4);}},
 karo:(x,y,w,h)=>{g.fillStyle='#8a8574';g.fillRect(x,y,w,h);
  for(let j=y;j<y+h;j+=4)for(let i=x+((j/4)%2)*4;i<x+w;i+=8){g.fillStyle='#a8a290';g.fillRect(i+0.3,j+0.3,7.4,3.4);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(i+0.4,j+0.4,7,0.5);}
  g.fillStyle='#5a2a20';g.fillRect(x,y+h*0.55,w,3);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(x,y,w,h);},
 beton:(x,y,w,h)=>{g.fillStyle='#24272c';g.fillRect(x,y,w,h);const r=srand(x|0);for(let i=0;i<w*h/30;i++){g.fillStyle=`rgba(${r()<0.5?80:10},${r()<0.5?85:12},90,.25)`;g.fillRect(x+r()*w,y+r()*h,1,1);}
  for(let i=x;i<x+w;i+=32){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(i,y,1,h);}}};

/* ---------- kar ---------- */
const KAR=[];
function karKur(n){KAR.length=0;for(let i=0;i<n;i++)KAR.push({x:Math.random()*500,y:Math.random()*460,z:0.4+Math.random()*1.4,s:Math.random()*TAU});}
function karCiz(dt,camX,camY,yogun,ruzgar=-8,on=false){ // on: ön plan (büyük, bulanık)
 g.save();for(const k of KAR){if((k.z>1.2)!==on)continue;
  k.y+=dt*(10+k.z*12);k.x+=dt*(ruzgar*k.z+Math.sin(k.s+k.y*0.04)*6);
  let sx=((k.x-camX*k.z*0.35)%(W+20)+W+20)%(W+20)-10,sy=((k.y-camY*k.z*0.35)%(VH+20)+VH+20)%(VH+20)-10;
  const r=on?0.9+k.z*0.5:0.35+k.z*0.35;circ(sx,sy,r);g.fillStyle=`rgba(236,242,250,${on?0.45:0.25+k.z*0.35})`;g.fill();}
 g.restore();}

/* ---------- ışık haritası (noir: karanlık, ışık kuyuları) ---------- */
let LM=null,LMx=null;
function isikHaritasi(karanlik,isiklar,camX,camY){
 const w=Math.ceil(W/2),h=Math.ceil(VH/2);
 if(!LM||LM.width!==w||LM.height!==h){LM=document.createElement('canvas');LM.width=w;LM.height=h;LMx=LM.getContext('2d');}
 const x=LMx;x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h);x.fillStyle=karanlik;x.fillRect(0,0,w,h);
 x.globalCompositeOperation='destination-out';
 for(const L of isiklar){const sx=(L.x-camX)/2,sy=(L.y-camY)/2,r=L.r/2;if(sx<-r||sx>w+r||sy<-r||sy>h+r)continue;
  const gr=x.createRadialGradient(sx,sy,0,sx,sy,r);gr.addColorStop(0,`rgba(0,0,0,${L.a??1})`);gr.addColorStop(0.55,`rgba(0,0,0,${(L.a??1)*0.55})`);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;
  if(L.koni){x.save();x.beginPath();x.moveTo(sx-2,sy);x.lineTo(sx-r*0.55,sy+r);x.lineTo(sx+r*0.55,sy+r);x.lineTo(sx+2,sy);x.closePath();x.clip();x.fillRect(sx-r,sy-r,r*2,r*2);x.restore();
   const g2=x.createRadialGradient(sx,sy,0,sx,sy,r*0.3);g2.addColorStop(0,'rgba(0,0,0,.8)');g2.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g2;x.fillRect(sx-r,sy-r,r*2,r*2);}
  else x.fillRect(sx-r,sy-r,r*2,r*2);}
 g.save();g.imageSmoothingEnabled=true;g.drawImage(LM,0,0,W,VH);g.restore();
 // sıcak renk katkısı
 for(const L of isiklar){if(!L.renk)continue;const sx=L.x-camX,sy=L.y-camY;if(sx<-L.r||sx>W+L.r||sy<-L.r||sy>VH+L.r)continue;glow(sx,sy+(L.koni?L.r*0.35:0),L.r*(L.koni?0.7:0.6),L.renk,(L.a??1)*0.22);}}

/* ---------- sokak eşyaları (ön dekor) ---------- */
function streetLamp(x,y,t,on=true,kp=false){ // y: zemin
 g.save();g.translate(x,y);
 rrect(-1.3,-46,2.6,46,1);fs(lg(-1.3,0,1.3,0,['#3a3f48','#1a1d22']),OL,0.35);
 rrect(-2.4,-3,4.8,3,1);fs('#1a1d22',OL,0.3);
 g.beginPath();g.moveTo(0,-46);g.quadraticCurveTo(0,-52,6,-52);g.strokeStyle='#22262c';g.lineWidth=1.3;g.stroke();
 g.beginPath();g.moveTo(3,-52);g.lineTo(9,-52);g.lineTo(8,-49);g.lineTo(4,-49);g.closePath();fs('#1a1d22',OL,0.3);
 if(on){const fl=0.9+Math.sin(t*23)*0.05+(Math.sin(t*3.1)>0.97?-0.4:0);g.fillStyle=`rgba(255,228,170,${fl})`;g.fillRect(4.4,-49,3.2,1);glow(6,-48,14,'255,214,150',0.8*fl);}
 g.fillStyle='#e6eef6';rrect(2.6,-53.4,7,1.6,0.8);g.fill();
 if(kp){g.fillStyle=`rgba(255,214,150,${0.5+Math.sin(t*4)*0.2})`;circ(0,-20,1.4);g.fill();}
 g.restore();}
function drawDeco(d,t){const x=d.x,y=d.y;
 switch(d.k){
 case 'lamba':streetLamp(x,y,t,d.on!==false,d.kp);break;
 case 'pencere':{ // dış duvarda ışıklı pencere; içinde kar yağan sokak
  rrect(x-7,y-12,14,16,1.4);fs('#1a1410',OL,0.4);
  g.fillStyle=d.ic?lg(0,y-11,0,y+3,['#0e1626','#1c2638']):lg(0,y-11,0,y+3,['rgba(255,205,130,.95)','rgba(220,150,80,.95)']);g.fillRect(x-5.6,y-10.6,11.2,13.2);
  if(d.ic){for(let i=0;i<6;i++){circ(x-5+((i*37+t*8)%10),y-10+((i*23+t*14)%13),0.45);g.fillStyle='rgba(230,240,250,.8)';g.fill();}}
  else glow(x,y-4,16,'255,190,110',0.3);
  g.fillStyle='#24180e';g.fillRect(x-0.5,y-10.6,1,13.2);g.fillRect(x-5.6,y-4.5,11.2,1);
  g.fillStyle='#e6eef6';g.fillRect(x-7.5,y+3.6,15,1.4);break;}
 case 'kapi':{ // bölüm sonu kapısı: aralık, sıcak ışık
  rrect(x-9,y-34,18,34,2);fs('#1c130c',OL,0.5);
  g.fillStyle=lg(0,y-32,0,y,['rgba(255,220,150,.95)','rgba(255,170,80,.9)']);g.fillRect(x-7,y-32,14,32);
  g.beginPath();g.moveTo(x-7,y-32);g.lineTo(x+1,y-30);g.lineTo(x+1,y-2);g.lineTo(x-7,y);g.closePath();fs(lg(x-7,0,x+1,0,['#3a2414','#5a381c']),OL,0.4);
  circ(x-0.5,y-15,0.8);g.fillStyle='#d8b060';g.fill();glow(x+3,y-16,26,'255,200,120',0.5+Math.sin(t*2)*0.08);break;}
 case 'kasa':{rrect(x-8,y-14,16,14,1);fs(lg(0,y-14,0,y,['#7a5a34','#4a3218']),OL,0.45);ln(x-8,y-7,x+8,y-7,'rgba(0,0,0,.4)',0.6);ln(x-7,y-13,x+7,y-1,'rgba(0,0,0,.35)',0.6);if(d.kar){g.fillStyle='#e8f0f8';rrect(x-8.5,y-15.5,17,2.4,1.2);g.fill();}break;}
 case 'koltuk':{rrect(x-14,y-10,28,10,2);fs(lg(0,y-10,0,y,['#6a2a2a','#3a1414']),OL,0.45);rrect(x-14,y-16,28,7,2.6);fs('#5a2222',OL,0.45);rrect(x-16,y-12,4,12,1.6);fs('#4a1a1a',OL,0.4);rrect(x+12,y-12,4,12,1.6);fs('#4a1a1a',OL,0.4);break;}
 case 'masa':{rrect(x-12,y-11,24,2.4,0.8);fs('#5a3a22',OL,0.4);ln(x-10,y-9,x-10,y,'#3a2414',1.2);ln(x+10,y-9,x+10,y,'#3a2414',1.2);if(d.cay)drawCayGlass(x+4,y-11,0.6,t);break;}
 case 'cerceve':{rrect(x-6,y-8,12,9,0.6);fs('#6a4a2a',OL,0.4);g.fillStyle=lg(0,y-7,0,y,['#3a4458','#202838']);g.fillRect(x-4.6,y-6.6,9.2,6.2);break;}
 case 'abajur':{ln(x,y,x,y-14,'#2a2016',1);g.beginPath();g.moveTo(x-5,y-14);g.lineTo(x-3,y-20);g.lineTo(x+3,y-20);g.lineTo(x+5,y-14);g.closePath();fs('rgba(230,190,120,.95)',OL,0.35);glow(x,y-16,18,'255,200,120',0.45);break;}
 case 'telefon':{rrect(x-4,y-4,8,4,1);fs('#2a2a2a',OL,0.35);rrect(x-5,y-6,10,2,1);fs('#1a1a1a',OL,0.3);if(d.cal&&Math.sin(t*20)>0){ln(x-7,y-8,x-9,y-10,'#e8e0c0',0.4);ln(x+7,y-8,x+9,y-10,'#e8e0c0',0.4);}break;}
 case 'pano':{if(window.MrPano){const A=AFISLER[d.i%AFISLER.length];rrect(x-1.5,y-1.5,d.w+3,d.h+3,1.5);fs('#101216',OL,0.4);g.save();MrPano.ciz(g,A,x,y,d.w,d.h,{olcek:SC,en:LANG==='en',yaziFont:'Bungee',sozFont:'Rubik'});g.restore();glow(x+d.w/2,y+d.h/2,d.w*0.6,'200,210,255',0.12);}break;}
 case 'tabela':{rrect(x-14,y-6,28,9,1);fs('#0e1a2a',OL,0.4);txt(d.s,x,y-4.6,'#e8eef4',5.2,'center',true,false);break;}
 case 'vagon':drawVagon(x,y,t);break;
 case 'kedi':{const k=d;drawKedi(k.x,k.y,k.f||1,t,k.kac);break;}
 case 'kartopu':{ell(x,y-2,7,3);g.fillStyle=lg(0,y-5,0,y,['#ffffff','#b8c8da']);g.fill();break;}
 case 'araba':drawAraba(x,y,d.c||'#3a2a2a');break;
 case 'gisesi':{rrect(x-14,y-26,28,26,1);fs(lg(0,y-26,0,y,['#5a3a24','#3a2414']),OL,0.45);g.fillStyle='rgba(255,210,140,.75)';g.fillRect(x-10,y-21,20,8);glow(x,y-17,16,'255,200,120',0.3);txt('GİŞE',x,y-30,'#e2b866',5,'center',true,false);break;}
 case 'tren':break;
 }}
function drawKedi(x,y,f,t,kac){ // Van kedisi: beyaz, biri mavi biri kehribar göz
 g.save();g.translate(x,y);g.scale(f,1);const run=kac>0;const ph=t*14;
 for(const[lx,o] of[[-3,0],[3,1.5]]){const a=run?Math.sin(ph+o)*0.6:0;cap(lx,-3,lx+Math.sin(a)*2,0,0.8);fs('#eef0f2',OL,0.3);}
 ell(0,-4,4.6,2.6);fs(lg(0,-6,0,-2,['#ffffff','#cfd6de']),OL,0.35);
 g.beginPath();g.moveTo(-4,-4.5);g.quadraticCurveTo(-8,-6+Math.sin(t*3)*1.5,-7,-10);g.strokeStyle='#e8ecf0';g.lineWidth=1.3;g.lineCap='round';g.stroke();
 ell(4.6,-6.6,2.6,2.2);fs('#f6f8fa',OL,0.35);poly([3.2,-8,3.6,-10.4,4.6,-8.4]);fs('#f6f8fa',OL,0.3);poly([5.2,-8.4,6.2,-10.4,6.4,-7.8]);fs('#f6f8fa',OL,0.3);
 circ(5.2,-6.8,0.45);g.fillStyle='#4aa0f0';g.fill();circ(6.6,-6.6,0.4);g.fillStyle='#f0b030';g.fill();g.restore();}
function drawAraba(x,y,c){ // karla kaplı park etmiş eski araba
 g.save();g.translate(x,y);rrect(-22,-11,44,8,3);fs(lg(0,-11,0,-3,[shade(c,.15),c,shade(c,-.3)]),OL,0.45);
 g.beginPath();g.moveTo(-13,-11);g.quadraticCurveTo(-10,-19,-2,-19);g.lineTo(8,-19);g.quadraticCurveTo(13,-19,15,-11);g.closePath();fs(shade(c,-.1),OL,0.45);
 g.fillStyle='rgba(20,30,45,.85)';g.beginPath();g.moveTo(-10.5,-11.6);g.quadraticCurveTo(-8.6,-17.4,-2.4,-17.4);g.lineTo(2,-17.4);g.lineTo(2,-11.6);g.closePath();g.fill();g.beginPath();g.moveTo(3.4,-11.6);g.lineTo(3.4,-17.4);g.lineTo(8,-17.4);g.quadraticCurveTo(11.4,-17.4,12.8,-11.6);g.closePath();g.fill();
 for(const wx of[-13,13]){circ(wx,-3,4);fs('#101010',OL,0.4);circ(wx,-3,1.6);g.fillStyle='#8a8e96';g.fill();}
 g.fillStyle='#eef4fa';g.beginPath();g.moveTo(-12,-18.8);g.quadraticCurveTo(0,-23,14.2,-18.4);g.quadraticCurveTo(2,-19.6,-12,-18.8);g.fill();rrect(-23,-12.4,13,2.2,1.1);g.fill();rrect(13,-12.2,10,2,1);g.fill();
 g.restore();}
function drawVagon(x,y,t){ // Tünel vagonu: kırmızı-krem, ahşap pencereli (1875 hattının çizgisinde)
 g.save();g.translate(x,y);const w=96,h=34;
 rrect(-w/2,-h-6,w,h,4);fs(lg(0,-h-6,0,-6,['#c84a3a','#8a2a20','#5a1a14']),OL,0.6);
 rrect(-w/2,-h-6,w,10,4);fs(lg(0,-h-6,0,-h+4,['#efe6cc','#c8bc9c']),OL,0.5);
 for(let i=0;i<7;i++){const wx=-w/2+6+i*12.8;rrect(wx,-h+6,9,10,1.4);g.fillStyle=lg(0,-h+6,0,-h+16,['rgba(255,214,150,.9)','rgba(200,140,80,.85)']);g.fill();g.strokeStyle='#3a1a10';g.lineWidth=0.5;g.stroke();}
 rrect(-w/2-2,-8,w+4,4,1.5);fs('#1a1a1a',OL,0.4);for(const wx of[-30,30]){circ(wx,-3,4.4);fs('#151515',OL,0.4);circ(wx,-3,1.6);g.fillStyle='#6a6e76';g.fill();}
 txt('TÜNEL',0,-h-4.4,'#5a1a14',5.4,'center',true,false);
 glow(0,-h+10,50,'255,200,120',0.18);g.restore();}

/* ---------- çizgi roman ----------
   Sayfa: 1–3 kare; her karede bir sahne ve altyazı kutusu (daktilo yazısı). */
const pk=(w,h,r)=>Math.min(h/r,w/(r*1.7));
const PANEL={
 skyline(w,h,t){g.save();g.scale(w/280,w/280);const B=bgOf('uskudar');const sh=h*280/w;g.fillStyle=lg(0,0,0,sh,B.sky);g.fillRect(0,0,280,sh);
  g.imageSmoothingEnabled=true;g.drawImage(B.layers[0].img,-60-t*2,sh-LH+20,LW,LH);g.drawImage(B.layers[1].img,-120-t*5,sh-LH+50,LW,LH);
  for(let i=0;i<60;i++){circ((i*53+t*6)%280,(i*37+t*(10+i%5))%sh,0.6+(i%3)*0.3);g.fillStyle='rgba(235,242,250,.6)';g.fill();}g.restore();},
 lamba(w,h,t){g.fillStyle=lg(0,0,0,h,['#06080e','#141a26']);g.fillRect(0,0,w,h);
  g.fillStyle='#dfe8f2';g.fillRect(0,h*0.82,w,h*0.18);
  g.save();g.translate(w*0.62,h*0.82);g.scale(pk(w,h,80),pk(w,h,80));streetLamp(0,0,t,true);
  g.save();g.globalCompositeOperation='lighter';g.fillStyle=lg(0,-48,0,0,['rgba(255,214,150,.35)','rgba(255,214,150,0)']);g.beginPath();g.moveTo(5,-48);g.lineTo(-20,0);g.lineTo(32,0);g.closePath();g.fill();g.restore();
  drawAyaz({x:-12,y:0,f:1,an:'idle',t,vx:0,aim:0.5});g.restore();
  for(let i=0;i<50;i++){circ((i*41+t*4)%w,(i*29+t*(12+i%4))%h,0.5+(i%3)*0.4);g.fillStyle='rgba(235,242,250,.55)';g.fill();}},
 kapiAralik(w,h,t){g.fillStyle='#120e0a';g.fillRect(0,0,w,h);
  g.save();g.translate(w*0.5,h*0.92);g.scale(pk(w,h,52),pk(w,h,52));
  rrect(-14,-44,28,44,2);fs('#2a1c12',OL,0.6);g.fillStyle=lg(0,-42,0,0,['rgba(255,214,150,.95)','rgba(230,140,60,.9)']);g.fillRect(-11,-42,22,42);
  g.beginPath();g.moveTo(-11,-42);g.lineTo(6,-38);g.lineTo(6,-3);g.lineTo(-11,0);g.closePath();fs(lg(-11,0,6,0,['#3a2414','#6a4422']),OL,0.5);
  g.save();g.globalCompositeOperation='lighter';g.fillStyle=lg(0,0,0,14,['rgba(255,200,120,.45)','rgba(255,200,120,0)']);g.beginPath();g.moveTo(6,0);g.lineTo(11,0);g.lineTo(40,14);g.lineTo(-4,14);g.closePath();g.fill();g.restore();
  for(let i=0;i<5;i++){ell(-30+i*7,6+(i%2)*2,2,0.8);g.fillStyle='rgba(80,90,110,.6)';g.fill();} // karda ayak izleri
  g.restore();},
 beyaz(w,h,t){g.fillStyle=lg(0,0,0,h,['#fffaf0','#e8dcc4']);g.fillRect(0,0,w,h);
  g.save();g.translate(w*0.3,h*0.95);g.scale(pk(w,h,60),pk(w,h,60));g.fillStyle='rgba(20,16,12,.92)';rrect(-6,-38,13,38,4);g.fill();circ(0.5,-42,4.6);g.fill(); // eşikte siluet
  g.restore();g.fillStyle='rgba(255,255,255,.4)';g.fillRect(0,0,w,h);},
 siyah(w,h){g.fillStyle='#050505';g.fillRect(0,0,w,h);},
 tunelCephe(w,h,t){g.fillStyle=lg(0,0,0,h,['#05070c','#141a28']);g.fillRect(0,0,w,h);
  g.save();g.translate(w*0.5,h);g.scale(pk(w,h,90),pk(w,h,90));
  g.fillStyle='#2a2a30';g.fillRect(-60,-70,120,70);g.fillStyle='#3a3a42';g.fillRect(-62,-74,124,6);
  for(let i=-2;i<=2;i++){rrect(i*22-7,-60,14,22,7);g.fillStyle='rgba(255,205,130,.85)';g.fill();glow(i*22,-50,14,'255,200,120',0.3);}
  rrect(-12,-30,24,30,10);g.fillStyle='#120c08';g.fill();g.fillStyle='rgba(255,205,130,.5)';g.fillRect(-9,-26,18,26);
  txt('TÜNEL',0,-68,'#e2b866',7,'center',true,false);
  g.fillStyle='#e4ecf4';g.fillRect(-64,-75,128,2);g.fillRect(-90,0,180,3);
  drawAyaz({x:-40,y:0,f:1,an:'idle',t,vx:0,aim:0.4});g.restore();
  for(let i=0;i<60;i++){circ((i*41+t*4)%w,(i*29+t*(12+i%4))%h,0.5+(i%3)*0.4);g.fillStyle='rgba(235,242,250,.55)';g.fill();}},
 selim(w,h,t){g.fillStyle=lg(0,0,0,h,['#0c0b08','#2a2418']);g.fillRect(0,0,w,h);
  g.save();g.translate(w*0.5,h*0.9);g.scale(pk(w,h,48),pk(w,h,48));g.fillStyle='#4a4436';g.fillRect(-80,0,160,10);
  drawSelim(6,0,-1,t);glow(6,-30,30,'255,210,140',0.35);g.restore();},
 vurus(w,h,t){g.fillStyle='#160404';g.fillRect(0,0,w,h);g.save();g.globalCompositeOperation='lighter';g.fillStyle=rg(w*0.7,h*0.4,0,w*0.6,['rgba(255,240,200,.95)','rgba(255,80,40,.4)','rgba(0,0,0,0)']);g.fillRect(0,0,w,h);g.restore();
  g.save();g.translate(w*0.45,h*0.95);g.scale(pk(w,h,48),pk(w,h,48));g.rotate(-0.35);g.fillStyle='rgba(10,4,4,.95)';rrect(-4,-30,9,30,3);g.fill();circ(0.5,-34,4);g.fill();g.restore();
  txt('BAM',w*0.72,h*0.12,'#fff1c8',Math.max(10,h*0.2),'center',true);},
 siren(w,h,t){const k=Math.sin(t*8)>0;g.fillStyle=lg(0,0,0,h,[k?'#2a0a10':'#0a1030','#05060a']);g.fillRect(0,0,w,h);
  g.save();g.globalCompositeOperation='lighter';glow(w*0.2,h*0.3,w*0.5,k?'255,40,40':'40,80,255',0.6);glow(w*0.8,h*0.3,w*0.4,k?'40,80,255':'255,40,40',0.5);g.restore();
  g.fillStyle='#dfe8f2';g.fillRect(0,h*0.85,w,h*0.15);
  g.save();g.translate(w*0.5,h*0.85);g.scale(pk(w,h,60),pk(w,h,60));drawAyaz({x:0,y:0,f:1,an:'run',t,vx:90,aim:0.4});g.restore();},
 belge(w,h){g.fillStyle='#e8dcc0';g.fillRect(0,0,w,h);}
};
function captionBox(s,x,y,w,n){ // altyazı kutusu: sararmış kâğıt, daktilo
 g.font='500 7.4px '+FR;const words=s.split(' ');const lines=[];let cur='';
 for(const wd of words){const tt=cur?cur+' '+wd:wd;if(g.measureText(tt).width>w-8){lines.push(cur);cur=wd;}else cur=tt;}if(cur)lines.push(cur);
 const h=lines.length*9.4+6;g.fillStyle='rgba(0,0,0,.5)';g.fillRect(x+1.5,y+1.5,w,h);g.fillStyle='#efe4c6';g.fillRect(x,y,w,h);g.strokeStyle='#14100a';g.lineWidth=0.6;g.strokeRect(x,y,w,h);
 let left=n;g.fillStyle='#1a140c';g.textAlign='left';g.textBaseline='top';
 lines.forEach((l,i)=>{if(left<=0)return;const show=l.slice(0,Math.max(0,left));left-=l.length+1;g.fillText(show,x+4,y+4+i*9.4);});
 return h;}
