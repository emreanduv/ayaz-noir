/* Ayaz — cila katmanı (19 Ara 2026, Emre: "gerçekçi, kaliteli, profesyonel, cilalı").
 * Evrenin ortak çekirdeklerinden: ornek-ses.js (G120 gerçek kayıt), ses-ayar.js (G150 Müzik/Efekt ayrı),
 * his.js (G117 sarsıntı + vuruş duraklaması), titresim.js (G110). Sesler CC0: sesler/LISANSLAR-SES.md.
 * Pusu'ya: gerçek tabanca/şarjör/isabet sesleri, kovan fırlaması, geri tepme, namlu ışığı, ıskalayan düşman kurşunu,
 * isabet tepkisi, dalga başlığı, son düşmanda ağır çekim, düşük canda kalp atışı, film greni ve renk tonu.
 * Ses dosyası yüklenmezse eski sentez sesleri çalar (oyun hiç sessiz kalmaz). */
(function(){
'use strict';
const OS=()=>window.OrnekSes;
if(OS())OrnekSes.kur({ac:()=>AC,sfx:()=>sfxBus,muzik:()=>musBus,kok:'sesler/',takim:{
 tabanca:['tabanca1','tabanca2','tabanca3'],dusman:['dusmanAtes1','dusmanAtes2','dusmanAtes3','dusmanAtes4'],sarjor:['sarjor'],
 vurus:['vurus1','vurus2','vurus3','vurus4'],tahta:['tahta1','tahta2','tahta3'],patlama:['patlama'],cam:['cam'],tik:['tik1','tik2'],carpma:['carpma1','carpma2']}});
const cal=(ad,o)=>!!(OS()&&ses()&&OrnekSes.cal(ad,o));
// SFX: gerçek kayıt önce, sentez yedek (bütün modlarda)
const E=Object.assign({},SFX);
SFX.tabanca=function(v=1){if(!ses())return;if(!cal('tabanca',{ses:0.95*v,perde:0.04}))E.tabanca(v);};
SFX.dusman=function(v=1){if(!ses())return;if(!cal('dusman',{ses:0.42*v,perde:0.05}))E.dusman(v);};
SFX.sarjor=function(){if(!ses())return;if(!cal('sarjor',{ses:0.7,perde:0.03,ara:0.3}))E.sarjor&&E.sarjor();};
SFX.vurus=function(){if(!ses())return;if(!cal('vurus',{ses:0.55}))E.vurus&&E.vurus();};
if(E.cam)SFX.cam=function(){if(!ses())return;if(!cal('cam',{ses:0.6}))E.cam();};
// Ayarlar: Müzik / Ses efektleri ayrı (G150); ana "Ses" satırı hepsini kapatır
if(window.SesAyar){const uygula=()=>{try{if(musBus)musBus.gain.value=SesAyar.muzik()?0.5:0;if(sfxBus)sfxBus.gain.value=SesAyar.efekt()?0.9:0;}catch(e){}};
 SesAyar.kur({ayarSatiri:'#setSound',muzik:true,efekt:true,konusma:false,dil:()=>LANG,degisti:uygula});
 const _ia=initAudio;initAudio=function(){_ia();uygula();};}

// Yardım → Lisanslar ve kaynaklar (HUKUK: her ürünün yardım ekranında)
(function(){const h=$('ovHelp'),ok=$('hReset');if(!h||!ok||$('lisans'))return;const d=document.createElement('div');d.id='lisans';d.className='list';d.style.cssText='font-size:11px;opacity:.85;max-width:420px;text-align:left';
 const yaz=()=>{const en=LANG==='en';d.innerHTML=`<b>${en?'Licences and sources':'Lisanslar ve kaynaklar'}</b><br>${en?'Sound':'Ses'}: OpenGameArt CC0 — The Free Firearm Sound Library (Ben Jaszczak et al.), zer0_sol, Till Behrend, rubberduck, artisticdude.<br>${en?'Fonts':'Yazı tipleri'}: Bungee, Rubik (SIL OFL 1.1).<br>${en?'Drawings, music and story':'Çizimler, müzik ve hikâye'}: Mr. Anduv!`;};
 yaz();h.insertBefore(d,ok);const _r=window.refreshUI;if(typeof _r==='function')refreshUI=function(){_r.apply(this,arguments);yaz();};})();
if(typeof pu==='undefined')return;
// ---------- Pusu: his ----------
const sars=v=>{shake=Math.max(shake,v);if(window.His)His.sars(Math.min(1,v/10));};
const _ates=pAtes;pAtes=function(x,y){const hp0=pu?pu.dusmanlar.map(d=>d.hp):[],once=pu&&pu.atis,can=pu?pu.dusmanlar.filter(d=>!d.dead&&!d.sivil).length:0,isb=pu&&pu.isabet;
 _ates(x,y);if(!pu||pu.atis===once)return;
 pu.dusmanlar.forEach((d,i)=>{if(!d.dead&&hp0[i]!=null&&d.hp<hp0[i])d.itme=1;});
 // geri tepme: nişangâh yukarı kalkar, yavaşça iner
 pu.tepme=Math.min(1,(pu.tepme||0)+0.6);pu.isik=0.09;sars(2.2);
 // kovan: Ayaz'ın tabancasından sağa fırlar, yere düşünce çınlar
 const gx=PV_W*0.8+6,gy=PV_H-24;pu.kovan=pu.kovan||[];pu.kovan.push({x:gx,y:gy-6,vx:40+Math.random()*40,vy:-120-Math.random()*50,r:Math.random()*6,vr:18,t:0,ses:false});
 if(pu.isabet===isb){// ıska: tahtaya/sıvaya kurşun
  cal('tahta',{ses:0.22,gecikme:0.03});for(let i=0;i<6;i++)parts.push({k:'toz',x,y,vx:(Math.random()-0.5)*50,vy:-Math.random()*40,life:0.5+Math.random()*0.3,r:1+Math.random()*1.5});}
 else{const kalan=pu.dusmanlar.filter(d=>!d.dead&&!d.sivil).length;
  if(kalan<can){if(window.Titresim)Titresim.orta();
   // dalganın son adamı: Max Payne ağır çekimi
   if(kalan===0)pu.sonAgir=0.75;}
  else if(window.Titresim)Titresim.hafif();}};
const _dus=pDusman;pDusman=function(d,dt){_dus(d,dt);if(d.itme)d.itme=Math.max(0,d.itme-dt*4);};
// düşman kurşunu her zaman isabet etmez: ıskalayınca vızıltı ve önündeki siperden kıymık
const _vur=oyuncuVurPusu;oyuncuVurPusu=function(v){const sans=pu&&pu.dusmanlar.some(d=>d.boss&&!d.dead)?0.82:0.72;
 if(Math.random()>sans){pu.hasar=Math.max(0,pu.hasar-v);pVizilti();return;}
 _vur(v);sars(5);vurusDur=Math.max(vurusDur,0.05);};
function pVizilti(){if(ses()){const t0=AC.currentTime,o=AC.createOscillator(),gn=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(2400+Math.random()*800,t0);o.frequency.exponentialRampToValueAtTime(700,t0+0.16);gn.gain.setValueAtTime(0.0001,t0);gn.gain.exponentialRampToValueAtTime(0.05,t0+0.03);gn.gain.exponentialRampToValueAtTime(0.0001,t0+0.18);o.connect(gn);gn.connect(sfxBus);o.start(t0);o.stop(t0+0.2);}
 cal('tahta',{ses:0.35,gecikme:0.05});const x=PV_W*(0.08+Math.random()*0.5),y=PV_H-30;for(let i=0;i<7;i++)parts.push({k:'kiymik',x,y,vx:(Math.random()-0.5)*90,vy:-60-Math.random()*80,life:0.6,r:Math.random()*3});sars(1.5);}
// patlayan varil gerçek patlama sesiyle
const _var=pVaril;pVaril=function(V){const s=save.sound;if(OS()&&ses()&&OrnekSes.cal('patlama',{ses:0.9})){save.sound=false;try{_var(V);}finally{save.sound=s;}}else _var(V);sars(10);if(window.Titresim)Titresim.agir();};
// ---------- Pusu: güncelleme ekleri ----------
const _up=update;update=function(){
 if(mode==='pusu'&&pu&&state==='play'){
  const dt=DT;
  if(pu.sonAgir>0){pu.sonAgir-=dt;ts=Math.min(ts,0.3);}
  if(pu.tepme>0){pu.tepme=Math.max(0,pu.tepme-dt*5);}
  pu.isik=Math.max(0,(pu.isik||0)-dt);
  if(pu.dalga!==pu.sonDalga){pu.sonDalga=pu.dalga;if(pu.dalga>=0&&pu.dalga<pu.S.dalga.length)pu.baslik={t:1.4,s:(LANG==='en'?'WAVE ':'DALGA ')+(pu.dalga+1)+' / '+pu.S.dalga.length};}
  if(pu.baslik){pu.baslik.t-=dt;if(pu.baslik.t<=0)pu.baslik=null;}
  for(const k of pu.kovan||[]){k.t+=dt;k.vy+=520*dt;k.x+=k.vx*dt;k.y+=k.vy*dt;k.r+=k.vr*dt;if(k.y>PV_H-6&&k.vy>0){k.vy*=-0.35;k.vx*=0.5;k.vr*=0.5;k.y=PV_H-6;if(!k.ses){k.ses=true;SFX.kovan&&SFX.kovan();}}}
  if(pu.kovan)pu.kovan=pu.kovan.filter(k=>k.t<1.4);
  // düşük can: kalp atışı
  if(pl.hp>0&&pl.hp<35){pu.kalp=(pu.kalp||0)-dt;if(pu.kalp<=0){pu.kalp=0.85;if(ses()){const t0=AC.currentTime;[0,0.16].forEach((g0,i)=>{const o=AC.createOscillator(),gn=AC.createGain();o.type='sine';o.frequency.setValueAtTime(62-i*6,t0+g0);gn.gain.setValueAtTime(0.0001,t0+g0);gn.gain.exponentialRampToValueAtTime(0.28,t0+g0+0.02);gn.gain.exponentialRampToValueAtTime(0.0001,t0+g0+0.16);o.connect(gn);gn.connect(sfxBus);o.start(t0+g0);o.stop(t0+g0+0.2);});}}}
 }
 _up();
 if(mode==='pusu'&&pu)for(const q of parts)if(q.k==='toz'||q.k==='kiymik'){q.vy-=200*DT*(q.k==='toz'?0.85:0.2);q.vx*=0.96;}};
// ---------- Pusu: çizim ekleri ----------
let gren=null;function grenYap(){gren=document.createElement('canvas');gren.width=gren.height=96;const c=gren.getContext('2d'),im=c.createImageData(96,96);for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255|0;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=26;}c.putImageData(im,0,0);}
const _dw=drawWorld;drawWorld=function(){
 if(!(mode==='pusu'&&pu)){_dw();return;}
 // geri tepme nişangâhı oynatır (çizimde)
 const ny0=pu.nis.y;pu.nis.y=ny0-(pu.tepme||0)*7;
 // isabet alan düşman geri sarsılır
 const xs=pu.dusmanlar.map(d=>d.x);for(const d of pu.dusmanlar)if(d.itme)d.x+=Math.sin(d.itme*9)*d.itme*2.2*-d.f;
 _dw();
 pu.dusmanlar.forEach((d,i)=>d.x=xs[i]);pu.nis.y=ny0;
 const o=pvOlcek(),eg=pu.eg;
 g.save();g.translate(o.ox,o.oy);g.scale(o.s,o.s);g.beginPath();g.rect(0,0,PV_W,PV_H);g.clip();g.translate(0,-eg*14);
 // toz ve kıymık
 for(const q of parts){const a=Math.min(1,q.life*2);if(q.k==='toz'){circ(q.x,q.y,q.r*(1.6-q.life));g.fillStyle=`rgba(150,140,128,${a*0.45})`;g.fill();}else if(q.k==='kiymik'){g.save();g.translate(q.x,q.y+eg*14);g.rotate(q.r+q.life*9);g.fillStyle=`rgba(110,74,40,${a})`;g.fillRect(-1.4,-0.4,2.8,0.9);g.restore();}}
 // düşman namlu alevi ve ışığı
 for(const d of pu.dusmanlar)if(d.ates>0&&!d.dead){const K=pKutu(d),mx=d.x+d.f*11*d.s,my=K.y-19*d.s;glow(mx,my,30*d.s,'255,200,120',0.9);muzzle(mx,my,d.f>0?0:Math.PI,1.3*d.s,zt);}
 g.restore();
 g.save();g.translate(o.ox,o.oy);g.scale(o.s,o.s);
 // kovanlar (önde)
 for(const k of pu.kovan||[]){g.save();g.translate(k.x,k.y);g.rotate(k.r);g.fillStyle='#d6a640';g.fillRect(-1.6,-0.8,3.2,1.6);g.fillStyle='#8a6420';g.fillRect(1,-0.8,0.6,1.6);g.restore();}
 g.restore();
 // namlu ışığı bütün sahneyi bir an aydınlatır
 if(pu.isik>0){g.save();g.globalCompositeOperation='lighter';g.fillStyle=`rgba(255,190,110,${pu.isik*1.1})`;g.fillRect(0,0,W,VH);g.restore();}
 // renk tonu: soğuk gölge, sıcak ışık (noir)
 g.save();g.globalCompositeOperation='soft-light';g.fillStyle='rgba(30,55,110,.2)';g.fillRect(0,0,W,VH);g.restore();
 // düşük can: kenarlar kararır, nabız gibi kızarır
 if(pl.hp<35&&state==='play'){const n=0.5+0.5*Math.sin(zt*7.4);g.fillStyle=rg(W/2,VH/2,Math.min(W,VH)*0.3,Math.max(W,VH)*0.7,['rgba(0,0,0,0)',`rgba(90,0,8,${0.35+0.25*n})`]);g.fillRect(0,0,W,VH);}
 // ağır çekimde ince renk ayrışması çizgisi
 if(pu.agirAcik||pu.sonAgir>0){g.fillStyle='rgba(255,255,255,.04)';for(let y=(zt*40)%4;y<VH;y+=4)g.fillRect(0,y,W,1);}
 // film greni
 if(!gren)grenYap();g.save();g.globalAlpha=0.55;const ox=(Math.random()*96)|0,oy=(Math.random()*96)|0;g.translate(-ox,-oy);g.fillStyle=g.createPattern(gren,'repeat');g.fillRect(0,0,W+96,VH+96);g.restore();
 // dalga başlığı
 if(pu.baslik){const b=pu.baslik,a=Math.min(1,b.t*2,(1.4-b.t)*4);g.save();g.globalAlpha=a;g.fillStyle='rgba(5,7,11,.6)';g.fillRect(0,VH*0.36,W,20);txt(b.s,W/2,VH*0.36+14,'#ffe2a6',9,'center',true);g.restore();}};
})();
