/* =====================================================================
   AYAZ — çizim: kalem, karakterler (Ayaz, serseriler, Selim), eşyalar, karolar.
   Mr. Anduv! çizgisi (Tamga Yolu / Tulpar): konturlu, hacimli, ışık alan,
   gölgeli çizim; piksel kare yok. Her şey vektörle, SC kat çözünürlükte.
   ===================================================================== */
'use strict';
let g=ctx;const OL='#05070b';
const TAU=Math.PI*2;
const SHC={};
function shade(h,a){const k=h+a;if(SHC[k])return SHC[k];let n=parseInt(h.slice(1),16),r=n>>16,gg=n>>8&255,b=n&255;const f=a<0?0:255,p=Math.abs(a);r=Math.round((f-r)*p+r);gg=Math.round((f-gg)*p+gg);b=Math.round((f-b)*p+b);return SHC[k]='#'+((1<<24)|(r<<16)|(gg<<8)|b).toString(16).slice(1);}
function rgbaH(h,a){const n=parseInt(h.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`;}
function circ(x,y,r){g.beginPath();g.arc(x,y,Math.max(0.01,r),0,TAU);}
function ell(x,y,rx,ry,rot=0){g.beginPath();g.ellipse(x,y,Math.max(0.01,rx),Math.max(0.01,ry),rot,0,TAU);}
function rrect(x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
function cap(x1,y1,x2,y2,r){const a=Math.atan2(y2-y1,x2-x1);g.beginPath();g.arc(x1,y1,r,a+Math.PI/2,a-Math.PI/2);g.arc(x2,y2,r,a-Math.PI/2,a+Math.PI/2);g.closePath();}
function poly(p){g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();}
function fs(fill,ol=OL,lw=0.45){g.fillStyle=fill;g.fill();if(ol){g.lineWidth=lw;g.strokeStyle=ol;g.lineJoin='round';g.stroke();}}
function lg(x0,y0,x1,y1,st){const gr=g.createLinearGradient(x0,y0,x1,y1);st.forEach((c,i)=>gr.addColorStop(i/(st.length-1),c));return gr;}
function rg(x,y,r0,r1,st,x1=x,y1=y){const gr=g.createRadialGradient(x,y,r0,x1,y1,r1);st.forEach((c,i)=>gr.addColorStop(i/(st.length-1),c));return gr;}
function ln(x1,y1,x2,y2,c,w){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke();}
function srand(s){s=Math.abs(s|0)%2147483646+1;return()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};}
function hsh(a){a=(a^61)^(a>>>16);a=a+(a<<3)|0;a^=a>>>4;a=Math.imul(a,0x27d4eb2d);a^=a>>>15;return (a>>>0)/4294967296;}
// mantıksal ölçüde ayrı tuval (SC kat çözünürlük); fn içinde g o tuvaldir
function mk(w,h,fn,olc=SC){const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*olc));c.height=Math.max(1,Math.ceil(h*olc));const old=g;g=c.getContext('2d');g.scale(olc,olc);try{fn();}finally{g=old;}return c;}
const GLS={};
function glowSpr(rgb){if(GLS[rgb])return GLS[rgb];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,`rgba(${rgb},1)`);gr.addColorStop(0.3,`rgba(${rgb},0.45)`);gr.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=gr;x.fillRect(0,0,64,64);return GLS[rgb]=c;}
function glow(x,y,r,rgb,a=1){if(a<=0||r<=0)return;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,a);g.imageSmoothingEnabled=true;g.drawImage(glowSpr(rgb),x-r,y-r,r*2,r*2);g.restore();}
function feetShadow(x,y,w,a=0.38){ell(x,y+0.3,w,1.3);g.fillStyle=`rgba(0,0,0,${a})`;g.fill();}
const FB='"Bungee","Rubik",sans-serif',FR='"Rubik",sans-serif';
function txt(s,x,y,col,size,al='left',bold,shadow=true){g.font=(bold?'400 ':'800 ')+size+'px '+(bold?FB:FR);g.textAlign=al;g.textBaseline='top';if(shadow){g.fillStyle='rgba(0,0,0,.75)';g.fillText(s,x+size*.08,y+size*.08);}g.fillStyle=col;g.fillText(s,x,y);}

/* ---------- uzuv: iki parçalı kol/bacak ---------- */
function limb(x0,y0,a1,l1,a2,l2,r1,r2,col,lw=0.4){
 const x1=x0+Math.sin(a1)*l1,y1=y0+Math.cos(a1)*l1,x2=x1+Math.sin(a2)*l2,y2=y1+Math.cos(a2)*l2;
 cap(x0,y0,x1,y1,r1);fs(col,OL,lw);cap(x1,y1,x2,y2,r2);fs(col,OL,lw);circ(x1,y1,Math.min(r1,r2)*.98);g.fillStyle=col;g.fill();
 return[x1,y1,x2,y2];}
function shoe(x,y,f,col){g.beginPath();g.moveTo(x-1.6*f,y-1.6);g.quadraticCurveTo(x+1.2*f,y-2.2,x+3.2*f,y-0.6);g.lineTo(x+3.2*f,y);g.lineTo(x-1.8*f,y);g.closePath();fs(lg(0,y-2,0,y,[shade(col,.25),col]),OL,0.35);}

/* ---------- silahlar ---------- */
function drawPistol(){ // namlu +x yönünde, kabza aşağı; orijin el
 rrect(-0.6,-1.7,6.4,1.9,0.4);fs(lg(0,-1.7,0,0.2,['#5d6470','#2a2e36']),OL,0.3);
 rrect(-0.4,-0.1,1.8,3.1,0.5);fs('#1b1e24',OL,0.3);ln(0.2,-1.3,5.4,-1.3,'rgba(220,230,245,.45)',0.25);}
function drawShotgun(){
 rrect(-4.8,-1.1,4.2,2.4,0.8);fs(lg(0,-1,0,1.3,['#7a4a2a','#4a2a16']),OL,0.3); // dipçik
 rrect(-0.8,-1.5,12.4,1.5,0.4);fs(lg(0,-1.5,0,0,['#6a707c','#30343c']),OL,0.3);
 rrect(3.2,-0.2,4.6,1.6,0.6);fs('#5a3a20',OL,0.3);ln(0,-1.2,11.2,-1.2,'rgba(220,230,245,.4)',0.22);}
function muzzle(x,y,a,s,t){g.save();g.translate(x,y);g.rotate(a);const k=1+Math.sin(t*90)*.2;
 g.globalCompositeOperation='lighter';g.fillStyle=rg(2,0,0,6*s,['rgba(255,250,220,1)','rgba(255,190,80,.8)','rgba(255,120,30,0)']);
 g.beginPath();g.moveTo(0,-1.2*s);g.lineTo(7*s*k,0);g.lineTo(0,1.2*s);g.closePath();g.fill();
 g.beginPath();g.moveTo(1,-0.4);g.lineTo(3*s,-3*s*k);g.lineTo(2.2*s,-0.3);g.lineTo(3*s,3*s*k);g.lineTo(1,0.4);g.closePath();g.fill();g.restore();
 glow(x+Math.cos(a)*3,y+Math.sin(a)*3,16*s,'255,190,90',0.9);}

/* ---------- AYAZ ----------
   p: {x,y (ayak ortası), f (1 sağ, -1 sol), an (animasyon), t (zaman), aim (radyan, yatay=0, yukarı negatif),
       sil ('tabanca'|'pompali'), ates (namlu alevi süresi), vx, cay (içme anı), hasar} */
const AY={coat:'#283041',coatL:'#3b4660',coatD:'#141924',pants:'#1c1f27',shoe:'#0b0c10',skin:'#dfae88',skinD:'#b07e5e',hair:'#16110e',scarf:'#9b2a2f',scarfD:'#5e1418',shirt:'#d9dee6'};
function ayazHead(hx,hy,f,blink){const s=AY.skin;
 // boyun
 rrect(hx-1.3,hy+2.2,2.6,2.6,0.8);fs(AY.skinD,null);
 // yüz
 ell(hx+0.25*f,hy,3.45,3.9);fs(rg(hx-1*f,hy-1.4,0.3,4.6,[shade(s,.18),s,AY.skinD],hx,hy));
 // çene sakal gölgesi
 g.save();ell(hx+0.25*f,hy,3.45,3.9);g.clip();ell(hx+1.1*f,hy+2.9,3.2,1.7);g.fillStyle='rgba(40,30,30,.32)';g.fill();g.restore();
 // saç: geriye taranmış, alında tutam
 g.beginPath();g.moveTo(hx-3.5*f,hy+0.8);g.quadraticCurveTo(hx-4.3*f,hy-3.8,hx-0.4*f,hy-4.6);g.quadraticCurveTo(hx+3.6*f,hy-4.9,hx+3.9*f,hy-1.6);
 g.quadraticCurveTo(hx+2.2*f,hy-2.9,hx+0.6*f,hy-2.2);g.quadraticCurveTo(hx-1*f,hy-1.4,hx-1.6*f,hy+1.3);g.closePath();fs(lg(hx,hy-5,hx,hy+1,['#3a302a',AY.hair]),OL,0.38);
 ln(hx+1.2*f,hy-3.9,hx+2.9*f,hy-2.6,'rgba(160,150,140,.35)',0.3);
 // kulak
 ell(hx-1.3*f,hy+0.4,0.8,1.15);fs(AY.skinD,OL,0.3);
 // kaş + göz (yorgun, kısık)
 ln(hx+1.1*f,hy-1.25,hx+3.1*f,hy-0.95,'#1a120e',0.55);
 if(blink){ln(hx+1.5*f,hy-0.1,hx+2.9*f,hy-0.1,'#2a1a14',0.35);}
 else{ell(hx+2.2*f,hy-0.15,0.75,0.55);g.fillStyle='#f2efe8';g.fill();circ(hx+2.45*f,hy-0.1,0.38);g.fillStyle='#2a3a4a';g.fill();
  ln(hx+1.4*f,hy-0.62,hx+3*f,hy-0.55,'rgba(40,25,20,.7)',0.3);}
 // burun, ağız
 g.beginPath();g.moveTo(hx+3.1*f,hy-0.2);g.lineTo(hx+3.9*f,hy+1.2);g.lineTo(hx+3.1*f,hy+1.35);g.strokeStyle=AY.skinD;g.lineWidth=0.35;g.stroke();
 ln(hx+2*f,hy+2.35,hx+3.1*f,hy+2.25,'#7a4a3a',0.32);}
function scarfTail(x,y,f,t,vx,len=6){ // rüzgârda atkı ucu
 const w=Math.sin(t*9)*1.2,dr=-f*(2+Math.min(4,Math.abs(vx)*0.04));
 g.beginPath();g.moveTo(x,y-0.8);g.quadraticCurveTo(x+dr*0.6,y+w*0.5,x+dr*len*0.32,y+1.5+w);g.lineTo(x+dr*len*0.3,y+3+w);g.quadraticCurveTo(x+dr*0.4,y+2,x,y+1.2);g.closePath();
 fs(lg(x,y,x+dr*2,y+3,[AY.scarf,AY.scarfD]),OL,0.32);}
function coatShape(f,sx,sy,hx,hy,flap,len){ // omuzdan diz altına palto
 const bx=-f*flap; g.beginPath();
 g.moveTo(sx-2.8*f,sy-0.6);g.quadraticCurveTo(sx+0.2*f,sy-1.8,sx+3*f,sy-0.4);
 g.lineTo(hx+3.1*f,hy+1);g.quadraticCurveTo(hx+3.6*f,hy+len*0.6,hx+3.4*f+bx*0.2,hy+len);
 g.quadraticCurveTo(hx+bx*0.5,hy+len+1.2,hx-3.6*f+bx,hy+len-0.6);
 g.quadraticCurveTo(hx-3.4*f+bx*0.5,hy+len*0.5,hx-3*f,hy+1);g.closePath();}
function drawAyaz(p){
 const f=p.f,t=p.t,an=p.an,x=p.x,y=p.y;
 g.save();g.translate(x,y);
 if(p.hasar>0&&((p.hasar*30|0)%2))g.globalAlpha=.55;
 if(an==='dive'||an==='prone'){drawAyazDive(p);g.restore();return;}
 if(an==='dead'){drawAyazDead(p);g.restore();return;}
 const run=an==='run',air=an==='jump'||an==='fall',cr=an==='crouch',hang=an==='hang'||an==='climb',lad=an==='ladder';
 const ph=run?t*10.5:0,bob=run?Math.abs(Math.sin(ph))*-1.1:(an==='idle'?Math.sin(t*2.2)*0.35:0);
 const hipY=cr?-8.6:-13+bob,shY=cr?-16:-22.4+bob;
 const lean=run?0.9*f:air?0.4*f:0;
 const sx=lean,hx=0;
 // bacaklar
 let la1,la2,lb1,lb2;
 if(run){const s=Math.sin(ph),c=Math.cos(ph);la1=s*0.85*f;la2=la1-Math.max(0,-c)*1.3*f;lb1=-s*0.85*f;lb2=lb1-Math.max(0,c)*1.3*f;}
 else if(air){la1=0.55*f;la2=-0.25*f;lb1=-0.25*f;lb2=-0.95*f;if(an==='fall'){la1=0.2*f;la2=0.1*f;lb1=-0.15*f;lb2=-0.3*f;}}
 else if(cr){la1=1.35*f;la2=-0.9*f;lb1=0.5*f;lb2=-1.45*f;}
 else if(hang){la1=0.08*f;la2=-0.05*f;lb1=-0.1*f;lb2=-0.25*f+Math.sin(t*3)*0.1;}
 else if(lad){const s=Math.sin(t*6);la1=0.3+s*0.2;la2=-0.2;lb1=-0.3-s*0.2;lb2=-0.4;}
 else{la1=0.12*f;la2=0.02*f;lb1=-0.1*f;lb2=-0.06*f;}
 const L1=6.8,L2=6.6;
 const back=limb(hx-0.6*f,hipY,lb1,L1,lb2,L2,1.75,1.45,shade(AY.pants,-0.3));shoe(back[2],back[3]+1,f,AY.shoe);
 // palto arka kanadı
 const flap=Math.min(5,Math.abs(p.vx||0)*0.035+(air?2.4:0)+(run?Math.sin(ph*2)*0.6:0))+Math.sin(t*3)*0.3;
 coatShape(f,sx,shY,hx,hipY,flap,cr?6:8.2);fs(lg(-4,shY,4,hipY+8,[AY.coatL,AY.coat,AY.coatD]),OL,0.45);
 const front=limb(hx+0.6*f,hipY,la1,L1,la2,L2,1.8,1.5,AY.pants);shoe(front[2],front[3]+1,f,AY.shoe);
 // gövde (paltonun önü), yaka ve gömlek
 g.beginPath();g.moveTo(sx-2.9*f,shY-0.2);g.quadraticCurveTo(sx+0.2*f,shY-1.4,sx+3.1*f,shY);g.lineTo(hx+3.3*f,hipY+2);g.lineTo(hx-3.1*f,hipY+2.2);g.closePath();
 fs(lg(sx-3*f,0,sx+3*f,0,[AY.coatD,AY.coat,AY.coatL]),OL,0.45);
 ln(sx+0.9*f,shY+0.6,hx+1.3*f,hipY+1.8,'rgba(0,0,0,.35)',0.4); // önlük çizgisi
 circ(hx+1.6*f,hipY-2.2,0.35);g.fillStyle='#0c0f14';g.fill();circ(hx+1.5*f,hipY-5.2,0.35);g.fill();
 ln(hx-3*f,hipY+0.8,hx+3.2*f,hipY+0.6,'#0d1017',0.9); // kemer
 g.beginPath();g.moveTo(sx+0.2*f,shY-0.4);g.lineTo(sx+1.7*f,shY+2.8);g.lineTo(sx+2.6*f,shY-0.2);g.closePath();fs(AY.shirt,null);
 // atkı
 rrect(sx-2.4,shY-1.9,4.8+0.2,2.6,1.1);fs(lg(0,shY-2,0,shY+0.7,[shade(AY.scarf,.15),AY.scarfD]),OL,0.35);
 scarfTail(sx-1.6*f,shY-0.6,f,t,p.vx||0,air?8:6);
 // baş
 const hdx=sx+0.6*f,hdy=shY-5.2+(cr?0.4:0);
 ayazHead(hdx,hdy,f,((t*0.7)%3)>2.9);
 // kollar
 const shx=sx+0.6*f,shy=shY+0.9;
 if(hang){ // yakaya/kenara tutunma: iki kol yukarı
  limb(shx-1*f,shy,Math.PI-0.15*f,5.6,Math.PI-0.05*f,5,1.45,1.25,AY.coatD);limb(shx+1*f,shy,Math.PI+0.1*f,5.6,Math.PI+0.05*f,5,1.5,1.3,AY.coat);
  circ(shx+1.4*f,shy-10.6,1.1);fs(AY.skin,OL,0.3);circ(shx-0.6*f,shy-10.6,1.05);fs(AY.skinD,OL,0.3);
 }else if(lad){const s=Math.sin(t*6);limb(shx,shy,Math.PI-0.5+s*0.3,5.4,Math.PI-0.2,4.6,1.45,1.25,AY.coat);}
 else if(p.cay>0){ // çay içme: bardak ağza
  limb(shx,shy,0.6*f,5,-2.4*f,4.8,1.5,1.3,AY.coat);const cx=shx+5.6*f,cy=shy-4.2;g.save();g.translate(cx,cy);g.rotate(-0.5*f);drawCayGlass(0,0,0.75,t);g.restore();
 }else{
  const aim=p.aim||0,sh=p.sil==='pompali';
  // arka kol (destek eli)
  const ang=aim;const dx=Math.cos(ang)*f,dy=Math.sin(ang);
  const ex=shx+dx*8.6,ey=shy+dy*8.6;
  // arka kol: silaha uzanır
  g.beginPath();cap(shx-1.4*f,shy+0.5,shx+dx*4.8-0.2*f,shy+dy*4.8+1,1.35);fs(AY.coatD,OL,0.35);
  cap(shx+dx*4.8-0.2*f,shy+dy*4.8+1,ex-dx*1.2,ey-dy*1.2+0.6,1.15);fs(AY.coatD,OL,0.35);
  // silah
  g.save();g.translate(ex,ey);g.scale(f,1);g.rotate(ang);if(sh)drawShotgun();else drawPistol();g.restore();
  // ön kol
  cap(shx,shy,shx+dx*4.6,shy+dy*4.6+0.3,1.5);fs(AY.coat,OL,0.4);cap(shx+dx*4.6,shy+dy*4.6+0.3,ex,ey,1.3);fs(AY.coat,OL,0.4);
  circ(ex,ey+0.2,1.05);fs(AY.skin,OL,0.3);
  if(p.ates>0){const mx=ex+dx*(sh?11.6:6.3),my=ey+dy*(sh?11.6:6.3)-1.1;muzzle(mx,my,f>0?ang:Math.PI-ang,sh?1.25:0.85,t);}
 }
 g.restore();}
function drawAyazDive(p){const f=p.f,t=p.t;g.save();g.scale(f,1);const pr=p.an==='prone';
 g.translate(0,pr?-3:-9);g.rotate(pr?0:-0.08);
 // gövde yatay: bacaklar geride
 limb(-5,0.6,-1.5,6.6,-1.62,6.4,1.7,1.45,shade(AY.pants,-0.3));limb(-5,-0.4,-1.38,6.6,-1.5,6.4,1.75,1.5,AY.pants);
 shoe(-17.8,1.8,-1,AY.shoe);
 g.beginPath();g.moveTo(5,-3.2);g.quadraticCurveTo(-2,-4.4,-10,-2.4-Math.sin(t*14)*1.2);g.lineTo(-12.5,1.2+Math.sin(t*14)*1.5);g.quadraticCurveTo(-3,3.4,5,2.8);g.closePath();
 fs(lg(0,-4,0,3,[AY.coatL,AY.coat,AY.coatD]),OL,0.45);
 rrect(3,-3.6,3,5.8,1.2);fs(lg(0,-3.6,0,2,[shade(AY.scarf,.15),AY.scarfD]),OL,0.35);
 g.save();g.scale(1,1);scarfTail(4,-1.6,1,t,240,9);g.restore();
 ayazHead(8.5,-0.8,1,false);
 const aim=p.aim||0,ex=6+Math.cos(aim)*9,ey=0.4+Math.sin(aim)*9;
 cap(4.5,0.6,ex,ey,1.35);fs(AY.coat,OL,0.4);circ(ex,ey,1.05);fs(AY.skin,OL,0.3);
 g.save();g.translate(ex,ey);g.rotate(aim);if(p.sil==='pompali')drawShotgun();else drawPistol();g.restore();
 if(p.ates>0)muzzle(ex+Math.cos(aim)*(p.sil==='pompali'?11.6:6.3),ey+Math.sin(aim)*6.3-1.1,aim,p.sil==='pompali'?1.25:0.85,t);
 g.restore();}
function drawAyazDead(p){const f=p.f;g.save();g.scale(f,1);g.translate(0,-2.4);
 limb(-4,0,-1.62,6.6,-1.5,6.4,1.7,1.45,AY.pants);
 g.beginPath();g.moveTo(5,-2.6);g.quadraticCurveTo(-3,-3.6,-11,-1.4);g.lineTo(-12,2.2);g.quadraticCurveTo(-3,2.6,5,2.4);g.closePath();fs(lg(0,-3,0,3,[AY.coatL,AY.coatD]),OL,0.45);
 rrect(3,-2.8,3,5,1.2);fs(AY.scarfD,OL,0.35);ayazHead(8.6,-0.2,1,true);g.restore();}

/* ---------- serseriler (Kar'lı adamlar) ---------- */
const DUS={
 serseri:[{jak:'#4a3a2c',jakD:'#2a2018',bere:'#4c535e',pants:'#2b3a52',skin:'#d0b39c',goz:'150,230,255'},
          {jak:'#3c4a3a',jakD:'#1e281e',bere:'#7a2a2a',pants:'#30323a',skin:'#c9a890',goz:'150,230,255'},
          {jak:'#55303a',jakD:'#2e161c',bere:'#2a2c32',pants:'#2b3a52',skin:'#d8baa0',goz:'150,230,255'}],
 kabadayi:[{jak:'#16171b',jakD:'#060708',bere:'#3a3026',pants:'#1e2026',skin:'#c69c7c',goz:'150,230,255'}]};
function thugHead(hx,hy,f,P,kind,blink){
 ell(hx+0.2*f,hy,3.3,3.8);fs(rg(hx-1*f,hy-1.2,0.3,4.6,[shade(P.skin,.12),P.skin,shade(P.skin,-.25)],hx,hy));
 // solgun, çökük göz altları
 ell(hx+2.1*f,hy+0.6,1.2,0.6);g.fillStyle='rgba(80,60,90,.35)';g.fill();
 if(!blink){ell(hx+2.1*f,hy-0.2,0.7,0.55);g.fillStyle='#e8f6ff';g.fill();circ(hx+2.35*f,hy-0.15,0.32);g.fillStyle='#4fd0ff';g.fill();glow(hx+2.3*f,hy-0.15,2.4,P.goz,0.55);}
 ln(hx+1.2*f,hy-1.2,hx+3*f,hy-1.5,'#2a1c16',0.5);
 g.beginPath();g.moveTo(hx+3*f,hy-0.2);g.lineTo(hx+3.8*f,hy+1.2);g.lineTo(hx+3*f,hy+1.3);g.strokeStyle=shade(P.skin,-.3);g.lineWidth=0.35;g.stroke();
 if(kind==='kabadayi'){ // kasket ve bıyık
  g.beginPath();g.moveTo(hx-3.6*f,hy-1.4);g.quadraticCurveTo(hx-2.8*f,hy-4.9,hx+0.8*f,hy-4.6);g.quadraticCurveTo(hx+3.8*f,hy-4.2,hx+5*f,hy-2);g.lineTo(hx+3*f,hy-1.6);g.closePath();
  fs(lg(0,hy-5,0,hy-1,[shade(P.bere,.2),P.bere]),OL,0.38);
  g.beginPath();g.moveTo(hx+1.4*f,hy+1.9);g.quadraticCurveTo(hx+2.8*f,hy+1.2,hx+4*f,hy+2.1);g.quadraticCurveTo(hx+2.8*f,hy+2.4,hx+1.4*f,hy+1.9);fs('#1a120e',null);
 }else{ // bere
  g.beginPath();g.moveTo(hx-3.5*f,hy-0.6);g.quadraticCurveTo(hx-3.6*f,hy-5.6,hx+0.4*f,hy-5.4);g.quadraticCurveTo(hx+3.9*f,hy-5,hx+3.6*f,hy-1.3);g.closePath();
  fs(lg(0,hy-5.6,0,hy-1,[shade(P.bere,.15),P.bere]),OL,0.38);rrect(hx-3.8,hy-2.1,7.6,1.5,0.6);fs(shade(P.bere,-.2),OL,0.3);
  ln(hx+1.8*f,hy+2.4,hx+3*f,hy+2.2,'#5a3a30',0.32);}}
function drawThug(e,t){
 const f=e.f,P=e.pal,kind=e.kind,x=e.x,y=e.y;g.save();g.translate(x,y);
 if(e.flash>0)g.filter='brightness(2.2)';
 if(e.dead){g.scale(f,1);const k=Math.min(1,e.deadT*3);g.translate(0,-2.6*k);g.rotate(-Math.PI/2*k*0.98);g.translate(0,-0*k);
  drawThugBody(1,P,kind,0,t,'dead',0);g.restore();return;}
 drawThugBody(f,P,kind,e.aim,t,e.an,e.ates);g.restore();
 if(e.st==='aim'&&e.aimT>0){ // nişan parıltısı: ateşten önce uyarı
  const sx=x+Math.cos(e.aim)*f*10,sy=y-19.5+Math.sin(e.aim)*10;glow(sx,sy,5+Math.sin(t*40)*1.5,'255,80,60',0.75);}}
function drawThugBody(f,P,kind,aim,t,an,ates){
 const big=kind==='kabadayi'?1.08:1;g.scale(big,big);
 const run=an==='run',cr=an==='crouch',ph=t*10;
 const hipY=cr?-8.6:-13,shY=cr?-16:-22.2;
 let la1=0.1*f,la2=0,lb1=-0.1*f,lb2=-0.05*f;
 if(run){const s=Math.sin(ph),c=Math.cos(ph);la1=s*0.8*f;la2=la1-Math.max(0,-c)*1.2*f;lb1=-s*0.8*f;lb2=lb1-Math.max(0,c)*1.2*f;}
 if(cr){la1=1.35*f;la2=-0.9*f;lb1=0.5*f;lb2=-1.45*f;}
 if(an==='dead'){la1=0.1;la2=0;lb1=-0.15;lb2=-0.1;}
 const b=limb(-0.6*f,hipY,lb1,6.8,lb2,6.6,1.8,1.5,shade(P.pants,-0.3));shoe(b[2],b[3]+1,f,'#121212');
 const a=limb(0.6*f,hipY,la1,6.8,la2,6.6,1.85,1.55,P.pants);shoe(a[2],a[3]+1,f,'#151515');
 // ceket (kısa, deri/eşofman)
 g.beginPath();g.moveTo(-3.4*f,shY-0.2);g.quadraticCurveTo(0,shY-1.6,3.4*f,shY);g.lineTo(3.6*f,hipY+1.6);g.quadraticCurveTo(0,hipY+2.6,-3.6*f,hipY+1.4);g.closePath();
 fs(lg(-3*f,0,3*f,0,[P.jakD,P.jak,shade(P.jak,.18)]),OL,0.45);
 ln(0.8*f,shY+0.4,1.2*f,hipY+1.6,'rgba(0,0,0,.4)',0.4);
 if(kind!=='kabadayi'){ // kapüşon
  g.beginPath();g.moveTo(-3.4*f,shY+0.6);g.quadraticCurveTo(-5*f,shY-2.6,-2.2*f,shY-3.6);g.lineTo(-1*f,shY-0.4);g.closePath();fs(P.jakD,OL,0.35);}
 const hx=0.5*f,hy=shY-5;thugHead(hx,hy,f,P,kind,((t*0.9+P.skin.length)%3.4)>3.3);
 const shx=0.5*f,shy=shY+1;
 if(an==='dead'){limb(shx,shy,0.3,5,0.5,4.6,1.4,1.2,P.jak);return;}
 const dx=Math.cos(aim)*f,dy=Math.sin(aim);const ex=shx+dx*8,ey=shy+dy*8;
 cap(shx,shy,ex,ey,1.35);fs(P.jak,OL,0.4);circ(ex,ey+0.2,1);fs(P.skin,OL,0.3);
 g.save();g.translate(ex,ey);g.scale(f,1);g.rotate(aim);if(kind==='kabadayi')drawShotgun();else drawPistol();g.restore();
 if(ates>0){const L=kind==='kabadayi'?11.6:6.3;muzzle(ex+dx*L,ey+dy*L-1.1,f>0?aim:Math.PI-aim,kind==='kabadayi'?1.2:0.8,t);}}

/* ---------- Selim (ortak; yalnız sahne ve çizgi roman) ---------- */
function drawSelim(x,y,f,t,an){g.save();g.translate(x,y);
 const P={coat:'#a08a64',coatD:'#6a5a3e',pants:'#2e2a26',skin:'#d9a882',hair:'#4a2e1c'};
 const hipY=-13,shY=-22.4;
 const b=limb(-0.6*f,hipY,-0.1*f,6.8,-0.05*f,6.6,1.8,1.5,shade(P.pants,-0.3));shoe(b[2],b[3]+1,f,'#2a1a12');
 g.beginPath();g.moveTo(-3*f,shY);g.quadraticCurveTo(0,shY-1.4,3*f,shY);g.lineTo(3.6*f,-4.6);g.quadraticCurveTo(0,-3.4,-3.8*f,-4.8);g.closePath();fs(lg(-3,0,3,0,[P.coatD,P.coat]),OL,0.45);
 const a=limb(0.6*f,hipY,0.1*f,6.8,0.02*f,6.6,1.85,1.55,P.pants);shoe(a[2],a[3]+1,f,'#2a1a12');
 ln(-3.2*f,hipY,3.3*f,hipY,'#4a3a26',1);
 const hx=0.5*f,hy=shY-5;
 ell(hx+0.2*f,hy,3.4,3.8);fs(rg(hx-1*f,hy-1.2,0.3,4.6,[shade(P.skin,.12),P.skin,shade(P.skin,-.25)],hx,hy));
 g.beginPath();g.moveTo(hx-3.5*f,hy);g.quadraticCurveTo(hx-3.4*f,hy-4.8,hx+0.6*f,hy-4.6);g.quadraticCurveTo(hx+3.6*f,hy-4.3,hx+3.4*f,hy-1.8);g.quadraticCurveTo(hx+1*f,hy-3,hx-2*f,hy+1);g.closePath();fs(P.hair,OL,0.38);
 ell(hx+2.1*f,hy-0.2,0.6,0.5);g.fillStyle='#1a1410';g.fill();
 g.beginPath();g.moveTo(hx+1.2*f,hy+1.9);g.quadraticCurveTo(hx+2.6*f,hy+1.2,hx+3.9*f,hy+2.1);g.quadraticCurveTo(hx+2.6*f,hy+2.5,hx+1.2*f,hy+1.9);fs('#3a2414',null);
 limb(0.5*f,shY+1,0.25*f,5.2,0.1*f,4.6,1.4,1.2,P.coat);
 g.restore();}

/* ---------- eşyalar ---------- */
function drawCayGlass(x,y,s,t){ // ince belli bardak, tabak, buhar; orijin bardağın dibi
 g.save();g.translate(x,y);g.scale(s,s);
 ell(0,0.6,4.6,1.1);fs(lg(0,0,0,1.6,['#f4f4f0','#b8b8b0']),OL,0.35);ln(-3.6,0.4,3.6,0.4,'#c8202a',0.4);
 g.beginPath();g.moveTo(-2.2,-8.4);g.quadraticCurveTo(-2.6,-6,-1.2,-4.6);g.quadraticCurveTo(-2.4,-2,-1.9,0);g.lineTo(1.9,0);g.quadraticCurveTo(2.4,-2,1.2,-4.6);g.quadraticCurveTo(2.6,-6,2.2,-8.4);g.closePath();
 fs('rgba(220,235,245,.35)',OL,0.35);
 g.save();g.clip();g.fillStyle=lg(0,-7,0,0,['#d4561e','#8a2408','#5a1404']);g.fillRect(-3,-7,6,7.2);g.restore();
 ln(-1.4,-7.6,-1,-1,'rgba(255,255,255,.5)',0.35);
 for(let i=0;i<2;i++){const o=Math.sin(t*2+i*2)*0.8;g.beginPath();g.moveTo(-0.6+i*1.2,-9.2);g.quadraticCurveTo(-1.6+i*1.2+o,-11.4,-0.4+i*1.2,-13.2+o*0.4);g.strokeStyle='rgba(235,240,245,.35)';g.lineWidth=0.5;g.stroke();}
 g.restore();}
function drawShellBox(x,y){rrect(x-4,y-5,8,5,0.8);fs(lg(0,y-5,0,y,['#b8342a','#6a1810']),OL,0.35);rrect(x-3,y-7,1.6,2.4,0.4);fs('#d8b040',OL,0.25);rrect(x-0.8,y-7,1.6,2.4,0.4);fs('#d8b040',OL,0.25);rrect(x+1.4,y-7,1.6,2.4,0.4);fs('#d8b040',OL,0.25);}
function drawGunPickup(x,y,t){g.save();g.translate(x-5,y-3+Math.sin(t*3)*0.8);drawShotgun();g.restore();glow(x,y-3,9,'255,210,140',0.25+Math.sin(t*4)*0.1);}

/* ---------- karolar (malzeme) ----------
   Her malzeme 16×16 karo; üstü açıksa (dış mekân) kar şapkası. Önbellekli. */
const MAT={
 tugla:{b:'#5a2e24',L:'#7a4636',D:'#341812',harc:'#2a1e1a'},
 tas:{b:'#4a4e56',L:'#666c76',D:'#2a2e34'},
 kaldirim:{b:'#3c3f46',L:'#5a5e68',D:'#202228'},
 ahsap:{b:'#5a3a24',L:'#7a5232',D:'#2e1c10'},
 siva:{b:'#8a7a66',L:'#a69680',D:'#5a4c3e'},
 karo:{b:'#c9c2ae',L:'#e4dfcf',D:'#8e8672'},
 beton:{b:'#53575e',L:'#6c7078',D:'#30333a'},
 cati:{b:'#6a2e22',L:'#8a4430',D:'#3a160e'},
 demir:{b:'#3a3f48',L:'#5a616e',D:'#1a1d22'}};
const TCACHE={};
function tileImg(mat,v,top,kar){const k=mat+v+(top?1:0)+(kar?1:0);if(TCACHE[k])return TCACHE[k];
 return TCACHE[k]=mk(16,16,()=>{const m=MAT[mat],r=srand(v*977+mat.length*31);
  g.fillStyle=m.b;g.fillRect(0,0,16,16);
  if(mat==='tugla'){for(let row=0;row<4;row++){const off=row%2?4:0;for(let i=-1;i<3;i++){const x0=i*8+off,y0=row*4;const c=shade(m.b,(r()-0.5)*0.22);g.fillStyle=c;g.fillRect(x0+0.5,y0+0.5,7,3);g.fillStyle=rgbaH(m.L,0.5);g.fillRect(x0+0.5,y0+0.5,7,0.6);g.fillStyle=rgbaH(m.D,0.6);g.fillRect(x0+0.5,y0+3,7,0.5);}}g.fillStyle=m.harc;for(let row=0;row<=4;row++)g.fillRect(0,row*4-0.25,16,0.5);}
  else if(mat==='karo'){for(let yy=0;yy<16;yy+=4)for(let xx=0;xx<16;xx+=8){g.fillStyle=shade(m.b,(r()-0.5)*0.08);g.fillRect(xx+0.4,yy+0.4,7.2,3.2);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(xx+0.6,yy+0.6,6.8,0.6);}g.fillStyle='rgba(60,55,45,.5)';for(let yy=0;yy<=16;yy+=4)g.fillRect(0,yy-0.2,16,0.4);}
  else if(mat==='ahsap'){for(let yy=0;yy<16;yy+=4){g.fillStyle=shade(m.b,(r()-0.5)*0.2);g.fillRect(0,yy,16,4);g.fillStyle=rgbaH(m.D,0.7);g.fillRect(0,yy+3.6,16,0.4);ln((r()*16)|0,yy+0.5,((r()*16)|0)+0.1,yy+3.5,rgbaH(m.D,0.5),0.3);for(let k=0;k<3;k++){g.fillStyle=rgbaH(m.L,0.18);g.fillRect(r()*16,yy+0.8+r()*2,3+r()*5,0.35);}}}
  else if(mat==='cati'){for(let yy=0;yy<16;yy+=4)for(let xx=-4+(yy/4%2)*4;xx<16;xx+=8){ell(xx+4,yy+3,4,2.6);g.fillStyle=lg(0,yy,0,yy+4,[m.L,m.b,m.D]);g.fill();g.strokeStyle=OL;g.lineWidth=0.3;g.stroke();}}
  else{for(let i=0;i<26;i++){g.fillStyle=rgbaH(r()<0.5?m.L:m.D,0.25+r()*0.25);const s=0.5+r()*1.4;g.fillRect(r()*16,r()*16,s,s);}
   if(mat==='tas'||mat==='kaldirim'){g.fillStyle=rgbaH(m.D,0.8);g.fillRect(0,7.8,16,0.5);g.fillRect(((r()*12)|0)+2,0,0.5,8);g.fillRect(((r()*12)|0)+2,8,0.5,8);}
   if(mat==='demir'){for(let k=2;k<16;k+=6){circ(k,2,0.6);g.fillStyle=m.L;g.fill();circ(k,14,0.6);g.fill();}}}
  // hacim: üst ışık, alt gölge
  if(top){g.fillStyle=lg(0,0,0,4,[rgbaH(m.L,0.9),rgbaH(m.L,0)]);g.fillRect(0,0,16,4);g.fillStyle=OL;g.fillRect(0,0,16,0.5);}
  g.fillStyle=lg(0,10,0,16,['rgba(0,0,0,0)','rgba(0,0,0,.25)']);g.fillRect(0,10,16,6);
  if(kar){ // kar şapkası: yumuşak, mavi gölgeli
   g.beginPath();g.moveTo(-0.5,3.2);for(let x=0;x<=16;x+=2)g.lineTo(x,2.6+Math.sin(x*0.9+v)*0.8+(r()*0.5));g.lineTo(16.5,-1.5);g.lineTo(-0.5,-1.5);g.closePath();
   g.fillStyle=lg(0,-1,0,4,['#ffffff','#dfe9f3','#a9bdd2']);g.fill();g.strokeStyle='rgba(120,140,170,.6)';g.lineWidth=0.3;g.stroke();}
 });}
function plankImg(mat,kar){const k='p'+mat+(kar?1:0);if(TCACHE[k])return TCACHE[k];return TCACHE[k]=mk(16,6,()=>{const m=MAT[mat]||MAT.ahsap;
 rrect(0,0.4,16,3.6,0.8);fs(lg(0,0,0,4,[m.L,m.b,m.D]),OL,0.35);ln(1,1.2,15,1.2,'rgba(255,255,255,.12)',0.4);
 g.fillStyle='rgba(0,0,0,.35)';g.fillRect(1,4,1.2,2);g.fillRect(13.8,4,1.2,2);
 if(kar){g.beginPath();g.moveTo(0,1);g.quadraticCurveTo(8,-1.6,16,1);g.lineTo(16,0);g.lineTo(0,0);g.closePath();g.fillStyle='#e8f0f8';g.fill();}});}
function ladderImg(){if(TCACHE.lad)return TCACHE.lad;return TCACHE.lad=mk(16,16,()=>{const c='#6a6f78';cap(3,0,3,16,0.8);fs(lg(2,0,4,0,['#8a909a',c,'#3a3e46']),OL,0.3);cap(13,0,13,16,0.8);fs(lg(12,0,14,0,['#8a909a',c,'#3a3e46']),OL,0.3);for(const y of[3,8,13]){cap(3,y,13,y,0.6);fs('#7a808a',OL,0.25);}});}
function hookImg(){if(TCACHE.hook)return TCACHE.hook;return TCACHE.hook=mk(16,16,()=>{ // tavandaki boru ve tutamak
 rrect(-1,1,18,4,1.6);fs(lg(0,1,0,5,['#8a8f98','#4a4f58','#2a2d33']),OL,0.35);ln(0,2,16,2,'rgba(255,255,255,.25)',0.5);
 g.beginPath();g.arc(8,9,3,Math.PI*0.05,Math.PI*0.95,true);g.strokeStyle='#9aa0aa';g.lineWidth=1.2;g.stroke();g.strokeStyle=OL;g.lineWidth=0.3;g.stroke();
 ln(8,5,8,6.2,'#6a6f78',1);});}
