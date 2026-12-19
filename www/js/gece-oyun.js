/* =====================================================================
   AYAZ — GECE YOLU oynanışı: Operasyon (Hitman), Gölge Birliği (Commandos),
   patron, kovalama, kâbus; görüş konileri, kılık, kelepçe, sessiz etkisiz bırakma,
   ekip geçişi; yeni arka planlar, kişiler, müzik, arayüz.
   ===================================================================== */
'use strict';
let geceNo=0,gStat=null,gEkip=null,gAktif=0,gFail=null,gPortre=[],gListeScroll=-1;
save.gece=Object.assign({acik:1,son:1,y:{}},save.gece||{});
if(save.done&&save.done[0])save.gece.acik=Math.max(save.gece.acik,11);
if(save.done&&save.done[1])save.gece.acik=Math.max(save.gece.acik,111);
/* 38 kuralı: yeni oyuncuya ilk 38 bölüm ücretsiz; 38'i çoktan geçmiş, Tam Sürüm'ü almamış oyuncu bulunduğu yerin
   üstündeki ilk 38 katına kadar sürer (40 → 76, 80 → 114). Sınır bir kez hesaplanır, kayda yazılır, sonra büyümez. */
if(!save.sinir38){const h=save.gece.acik;save.sinir38=h>GECE_UCRETSIZ?GECE_UCRETSIZ*(Math.floor(h/GECE_UCRETSIZ)+1):GECE_UCRETSIZ;persist();}
const geceKilit=n=>n>save.sinir38&&!tamMi();

/* ---------- metinler ---------- */
Object.assign(L10.tr,{story:'Gece Yolu',storyAlt:'Kaldığın yer: Bölüm {c}',g_gece:'Gece',g_kalan:'1923\'e {k} bölüm daha',
 g_bitti:'Bölüm {n} bitti',g_son:'1923',g_sira:'Sıradaki: {c}',g_sessiz:'Sessiz Komiser',g_golgeGibi:'Gölge gibi',
 g_hedef:'HEDEF',g_hedefTut:'Hedef tutuklandı · çıkışa git',g_hedefKel:'Hedefi bul, arkasından yaklaş: B ile kelepçele',g_kacis:'Görünmeden çıkışa ulaş',
 g_alarm:'ALARM',g_alarmT:'Fark edildin!',g_kilik:'Kılık: {k}',g_kilikYok:'Ateş ettin, kılık düştü',k_garson:'garson',k_hamal:'hamal',k_vapur:'vapur görevlisi',
 g_bayil:'Sessizce etkisiz',g_kelepce:'Kelepçe!',g_sivil:'Sivil yaralandı',g_tabanca:'Tabanca',
 g_fail_kacti:'Kaçtı',g_fail_sivil:'Siviller zarar gördü',g_fail_yakala:'Yakalandınız',g_fail_hedef:'Hedef kaçtı',
 g_patron:'Patron',g_kovala:'Kaçağı yakala',g_kabus:'Sadece yürü',g_hedefKac:'Hedef kaçıyor!',
 g_sandik:'Sandık',g_sandikDepo:'depoda',g_sandikTas:'Bekir taşıyor',g_sandikKayik:'kayıkta',g_ekipEksik:'Kayığa herkes gelmeli: {k}',g_sandikYok:'Önce cephane sandığı kayığa',
 g_kilitHilmi:'Bu kilidi Telgrafçı Hilmi açar',g_kirikBekir:'Bu kapıyı Hamal Bekir kırar',g_sandikBekir:'Sandığı Hamal Bekir taşır',g_dikkat:'"Şurada bir yaralı var!"',g_dikkatSaadet:'Nöbetçinin dikkatini Hemşire Saadet dağıtır',
 g_kilitAcildi:'Kilit açıldı',g_kapiKirildi:'Kapı açıldı',g_sec:'Sıradaki',g_yuklendi:'Sandık kayıkta',
 tamTxtEnd:'{n} bölüm ücretsizdi, hepsini bitirdin! 1923\'e uzanan yolun devamı Tam Sürüm\'le açılır; ilerlemen kayıtlı, kaldığın yerden sürer.'});
Object.assign(L10.en,{story:'Night Road',storyAlt:'Continue: Chapter {c}',g_gece:'Night',g_kalan:'{k} more chapters to 1923',
 g_bitti:'Chapter {n} cleared',g_son:'1923',g_sira:'Next: {c}',g_sessiz:'Silent Inspector',g_golgeGibi:'Like a shadow',
 g_hedef:'TARGET',g_hedefTut:'Target arrested · head for the exit',g_hedefKel:'Find the target, sneak up behind: B to cuff',g_kacis:'Reach the exit unseen',
 g_alarm:'ALARM',g_alarmT:'You were spotted!',g_kilik:'Disguise: {k}',g_kilikYok:'You fired, the disguise is blown',k_garson:'waiter',k_hamal:'porter',k_vapur:'ferry crew',
 g_bayil:'Silent takedown',g_kelepce:'Cuffed!',g_sivil:'Civilian hurt',g_tabanca:'Pistol',
 g_fail_kacti:'He got away',g_fail_sivil:'Civilians were hurt',g_fail_yakala:'You were caught',g_fail_hedef:'The target escaped',
 g_patron:'Boss',g_kovala:'Catch the runner',g_kabus:'Just walk',g_hedefKac:'The target is running!',
 g_sandik:'Crate',g_sandikDepo:'in the depot',g_sandikTas:'Bekir carries it',g_sandikKayik:'on the boat',g_ekipEksik:'Everyone must reach the boat: {k}',g_sandikYok:'Get the ammunition crate onto the boat first',
 g_kilitHilmi:'Hilmi the telegraphist can pick this lock',g_kirikBekir:'Bekir the porter can break this door',g_sandikBekir:'Bekir the porter carries the crate',g_dikkat:'"There\'s a wounded man over there!"',g_dikkatSaadet:'Nurse Saadet can distract the guard',
 g_kilitAcildi:'Lock picked',g_kapiKirildi:'Door open',g_sec:'Next',g_yuklendi:'Crate on the boat',
 tamTxtEnd:'You finished all {n} free chapters! The rest of the road to 1923 unlocks with the Full Version; your progress is saved.'});
Object.assign(TIPS.tr,{
 gece:'<b>Gece Yolu:</b> 1923 bölüm. Her gece on bölüm: Devriye, Operasyon, Gölge Birliği ve gecenin sonunda özel bir bölüm. Her 100. bölümde bir patron.',
 operasyon:'<b>Operasyon:</b> nöbetçilerin <b>görüş konisine</b> girme. Arkalarından yaklaşıp <b>B</b>: sessizce etkisiz bırak. Hedefin arkasında <b>B</b>: kelepçe. Alarm çalmazsa ve kimse ölmezse: <b>Sessiz Komiser</b>.',
 kilik:'<b>Kılık:</b> garson, hamal ya da vapur görevlisi. Nöbetçiler seni ancak çok yakından fark eder. Ateş edersen kılık düşer.',
 golge:'<b>Gölge Birliği:</b> 1919–1923, İstanbul\'un gizli grupları. Cephane sandığını kayığa taşı, ekibin hepsi kayığa gelsin. <b>'+AR_U+' + B</b>: sıradaki kişi (ya da üstteki resimlerine dokun). Kan dökülmez: arkadan <b>B</b> ile bayılt.',
 kilit:'<b>Kilitli kapı:</b> Telgrafçı Hilmi önünde <b>B</b> ile açar.',
 kirik:'<b>Çürük kapı:</b> Hamal Bekir önünde <b>B</b> ile kırar. Sandığı da yalnız o taşır.',
 dikkat:'<b>Hemşire Saadet:</b> nöbetçiler onu ancak çok yakından fark eder. Nöbetçinin yanında <b>B</b>: dikkatini dağıtır.',
 patron:'<b>Patron:</b> sağlığı yarıya inince adamlarını çağırır. Siperlerin arkasında çömel, atlayışla yaklaş.',
 kovalama:'<b>Kovalama:</b> kaçak sokağın sonuna varmadan ona yetiş. Ona ateş edersen sendeler.',
 kabus:'<b>Kâbus:</b> silah yok. Sadece yürü.'});
Object.assign(TIPS.en,{
 gece:'<b>Night Road:</b> 1923 chapters. Ten per night: Patrol, Operation, Shadow Unit and a special chapter at the end of the night. A boss every 100th chapter.',
 operasyon:'<b>Operation:</b> stay out of the guards\' <b>sight cones</b>. Sneak up behind and press <b>B</b>: silent takedown. <b>B</b> behind the target: cuffs. No alarm and nobody killed: <b>Silent Inspector</b>.',
 kilik:'<b>Disguise:</b> waiter, porter or ferry crew. Guards only notice you up close. Firing blows your cover.',
 golge:'<b>Shadow Unit:</b> 1919–1923, the secret groups of Istanbul. Carry the ammunition crate to the boat and bring the whole team. <b>'+AR_U+' + B</b>: next member (or tap their portraits). No bloodshed: <b>B</b> from behind knocks a guard out.',
 kilit:'<b>Locked door:</b> Hilmi the telegraphist picks it with <b>B</b>.',
 kirik:'<b>Rotten door:</b> Bekir the porter breaks it with <b>B</b>. Only he can carry the crate.',
 dikkat:'<b>Nurse Saadet:</b> guards only notice her up close. <b>B</b> next to a guard: distract him.',
 patron:'<b>Boss:</b> at half health he calls his men. Crouch behind cover, close in with a shootdodge.',
 kovalama:'<b>Chase:</b> catch the runner before he reaches the end of the street. Shoot him and he stumbles.',
 kabus:'<b>Nightmare:</b> no gun. Just walk.'});
['gece','operasyon','kilik','golge','kilit','kirik','dikkat','patron','kovalama','kabus'].forEach(k=>TIP_ORDER.push(k));

/* ---------- müzik ---------- */
SONGS.operasyon={bpm:72,ch:[['A2','C3','E3'],['A2','C3','E3'],['F2','A2','C3'],['E2','Gs2','B2']],
 mel:['.','.','E5','.','.','.','C5','.','.','.','B4','.','.','.','.','.','.','.','A4','.','.','.','B4','C5','.','.','B4','.','.','.','.','.'],dr:1};
SONGS.golge={bpm:76,ch:[['D3','Fs3','A3'],['G2','Bb2','D3'],['C3','Eb3','G3'],['D3','Fs3','A3']], // hicaz rengi
 mel:['D5','.','Eb5','.','Fs5','.','.','.','G5','.','Fs5','Eb5','D5','.','.','.','A4','.','Bb4','.','C5','.','Bb4','A4','Fs4','.','.','.','D4','.','.','.'],dr:1};
SONGS.kabus={bpm:54,ch:[['D3','F3','A3'],['Bb2','D3','F3'],['C3','E3','G3'],['A2','Cs3','E3']],
 mel:['A4','.','.','.','F4','.','G4','.','A4','.','.','.','.','.','.','.','G4','.','.','.','E4','.','F4','.','D4','.','.','.','.','.','.','.'],dr:0};

/* ---------- malzemeler, paletler ---------- */
MAT.kapiL={b:'#4a2e1a',L:'#6c4628',D:'#26160c'};MAT.kapiK={b:'#5a4a34',L:'#76644a',D:'#2e2416'};
DUS.koruma=[{jak:'#16181e',jakD:'#08090c',bere:'#1a1410',pants:'#14161c',skin:'#d3b096',goz:'150,230,255',sac:'#1a1410'},
 {jak:'#1e2028',jakD:'#0a0b10',bere:'#2a1c12',pants:'#181a20',skin:'#c9a07e',goz:'150,230,255',sac:'#2a1c12'}];
DUS.nisanci=[{jak:'#2a2e26',jakD:'#14160f',bere:'#3a3a2a',pants:'#22241c',skin:'#cfae92',goz:'255,120,100'}];
const KISI={
 sivil:v=>[{coat:'#6a4a3a',hat:'yok',sac:'#2a1a10',skin:'#e0b896',scarf:'#3a5a7a'},{coat:'#3a4a6a',hat:'bere',bere:'#8a2a2a',skin:'#d8b090',scarf:'#c8b060'},
  {coat:'#5a5a5a',hat:'fotr',bere:'#2a2a2a',skin:'#caa080',scarf:null},{coat:'#7a3a3a',hat:'basortu',bere:'#6a7a9a',skin:'#e4c0a0',scarf:null},
  {coat:'#4a5a3a',hat:'kasket',bere:'#3a3226',skin:'#d0a888',scarf:'#8a3a2a'}][v%5],
 hedef:v=>({coat:'#8a6a44',hat:'fotr',bere:'#2a2018',skin:'#d8b494',kurk:true,altin:true}),
 kacak:v=>({coat:'#2a2420',hat:'bere',bere:'#3a3a40',skin:'#d0b09a',scarf:'#5a1a1a'}),
 polis:v=>({coat:'#1d2a44',hat:'polis',bere:'#16203a',skin:'#d6b294',yelek:true}),
 nobetci:v=>({coat:'#5c5a44',hat:'kepi',bere:'#4a4836',skin:'#d8b896',tufek:true}),
 bekir:()=>({coat:'#6a4a2a',hat:'fes',skin:'#c89a76',semer:true,salvar:'#2e2a26'}),
 recep:()=>({coat:'#1e2a3e',hat:'kasket',bere:'#2a2a30',skin:'#c89470',kusak:'#8a2a24'}),
 hilmi:()=>({coat:'#2a2a30',hat:'fes',skin:'#dcb896',gozluk:true}),
 saadet:()=>({coat:'#2c2c38',hat:'hemsire',skin:'#e2c0a2',kol:true})};
const UYE_AD={tr:{bekir:'Hamal Bekir',recep:'Sandalcı Recep',hilmi:'Telgrafçı Hilmi',saadet:'Hemşire Saadet'},en:{bekir:'Bekir the porter',recep:'Recep the boatman',hilmi:'Hilmi the telegraphist',saadet:'Nurse Saadet'}};

/* ---------- başlatma ---------- */
function geceBasla(n,cp){n=Math.max(1,Math.min(GECE_SON,n|0));
 if(geceKilit(n)){tamEkrani(()=>geceBasla(n,cp),true,()=>{if(state!=='title')goTitle();});return;}
 initAudio();['ovTitle','ovSel','ovWin','ovPause'].forEach(id=>$(id).hidden=true);
 mode='gece';geceNo=n;lvIdx=-1;save.gece.son=n;persist();
 const L=geceKur(n);
 if(!cp||!gStat){cp=null;cpAt=null;cpCay=0;gStat={olum:0,alarm:false,sivil:0,oldur:0,bayil:0,t:0,dusman:0};}else gStat.olum++;
 gFail=null;gEkip=null;
 kurBolum(L,cp);
 pl.cay=cp?cpCay:Math.min(3,(n>=10?1:0)+Math.floor(n/300));
 gStat.dusman=Math.max(gStat.dusman,ents.filter(e=>!e.ozel&&!e.boss).length);
 if(L.sabah)karKur(16);
 lv.alarm=false;
 if(L.golge)golgeKur(L);
 if(L.tren){L.tren.t=L.tren.per*0.5;L.tren.x=-9999;L.deco.push({k:'tren',on:true,T:L.tren,get x(){return this.T.x;},y:L.tren.y},{k:'trenIsik',x:L.tren.x0+20,y:L.tren.y-50,T:L.tren},{k:'trenIsik',x:L.tren.x1-20,y:L.tren.y-50,T:L.tren});}
 if(L.aski)for(const A of L.aski){A.dus=false;A.vy=0;A.yy=A.y;A.indi=false;L.deco.push({k:'aski',on:true,A,get x(){return this.A.x;},get y(){return this.A.yy;}});}
 if(L.amac==='hedef'){lv.kosul=()=>ents.some(e=>e.kind==='hedef'&&e.tutuklu);lv.kosulMesaj=()=>t('g_hedefKel');}
 if(L.amac==='patron'){lv.kosul=()=>!ents.some(e=>e.boss&&!e.dead);lv.kosulMesaj=()=>t('g_patron')+': '+(ents.find(e=>e.boss)||{}).ad;}
 if(L.kabus||L.silahsiz&&!L.golge)pl.aim=1.1;
 if(L.comicBas&&!cp)comic(L.comicBas,()=>{state='play';});else state='play';
 if(!seen('gece')&&!cp&&!L.comicBas)setTimeout(()=>{if(state==='play'&&!coachOn)showTip('gece');},350);}
window.__ayaz.geceBasla=geceBasla;
Object.defineProperty(window.__ayaz,'gStat',{get:()=>gStat});Object.defineProperty(window.__ayaz,'gEkip',{get:()=>gEkip});

function geceEntKur(d,e){if(mode!=='gece')return;const n=geceNo,k=e.t;
 if(e.devriye!=null)d.dev=(e.devriye||0)*16;
 if(k==='koruma'){d.kind='koruma';d.pal=DUS.koruma[(e.v||0)%DUS.koruma.length];}
 if(k==='nisanci'){d.kind='serseri';d.nisanci=true;d.menzil=330;d.aimSure=0.95;d.hasarG=24;d.pal=DUS.nisanci[0];}
 if(e.patron){d.boss=true;d.ad=e.patron;d.hp=d.hpMax=28+Math.floor(n/60);d.menzil=280;d.react=0.15;d.uyan=true;d.aimSure=0.4;d.h=31;}
 if(KISI[k]){d.ozel=true;d.kind=k;d.nisanYok=true;d.hp=1;d.ad=e.ad||null;d.P=KISI[k](e.v||0);d.h=26;d.hw=5;d.f=k==='kacak'?1:-1;}
 if(k==='kacak'){d.st='kac';}
 const zor=Math.min(1,n/1600);if(!d.ozel&&!d.boss){d.react=Math.max(0.12,d.react-zor*0.12);if(n>900&&hsh(n*31+(e.x|0))<0.3)d.hp+=2;}}

/* ---------- Gölge Birliği kurulumu ---------- */
function golgeKur(L){const bas=pl;gEkip=L.ekip.map((rol,i)=>{const m=i===0?bas:yeniOyuncu(bas.x-14*i,bas.y);m.rol=rol;m.tutunamaz=rol!=='recep';m.f=1;return m;});
 gAktif=0;pl=gEkip[0];
 gEkip.forEach(m=>L.deco.push({k:'uye',on:true,m,get x(){return this.m.x;},get y(){return this.m.y;}}));
 const S={x:L.sandik.x,y:L.sandik.y,tasiyan:null,yuklendi:false};L.sandikO=S;
 L.deco.push({k:'sandik',on:true,S,get x(){return this.S.x;},get y(){return this.S.y;}});
 L.deco.push({k:'kayik',on:true,x:L.kayik.x,y:L.kayik.y},{k:'su',on:true,x:L.su.x0+60,y:L.su.y,x0:L.su.x0});
 for(const D of L.kapilar)L.deco.push({k:'kapiGolge',on:true,D,x:px(D.tx),y:py(D.ty1+1)});
 L.kosul=()=>S.yuklendi&&gEkip.every(m=>m.x>L.cikis.x-48);
 L.kosulMesaj=()=>!S.yuklendi?t('g_sandikYok'):t('g_ekipEksik').replace('{k}',gEkip.filter(m=>m.x<=L.cikis.x-48).map(m=>UYE_AD[LANG][m.rol]).join(', '));
 if(L.ekip.includes('hilmi')&&!seen('kilit'))L.tips.push({x:8,k:'kilit'});
 if(L.ekip.includes('saadet'))L.tips.push({x:14,k:'dikkat'});}
function geceSec(i){if(!gEkip||state!=='play'||i>=gEkip.length||i===gAktif)return;const eski=pl;eski.vx=0;eski.crouch=true;
 gAktif=i;pl=gEkip[i];pl.crouch=false;toast(UYE_AD[LANG][pl.rol]);tone(520,.06,'triangle',.05);}

/* ---------- görüş konisi, devriye ---------- */
function koniGorur(e,h,R){if(!h||(h.hp<=0&&!h.dead))return 0;const dx=h.x-e.x,dy=(h.y-12)-(e.y-12),ad=Math.abs(dx);
 if(dx*e.f<-4)return 0;let r=R;if(h.crouch||h.an==='crouch'||h.prone>0)r*=0.55;if(h.kilik)r=Math.min(r,36);if(h.rol==='saadet')r=Math.min(r,30);
 if(h.dead)r=Math.min(R,90);
 if(ad>r||Math.abs(dy)>ad*0.3+14)return 0;
 if(!los(e.x+e.f*3,e.y-22,h.x,h.y-(h.crouch||h.dead?6:18)))return 0;
 return 1-ad/r*0.6;}
function fizik(e,dt){if(e.vx&&!zeminVar(e.x+Math.sign(e.vx)*(e.hw+2),e.y)&&e.onGround&&!e.zipla)e.vx=0;
 moveX(e,e.vx*dt);e.vy=Math.min(e.vy+860*dt,430);moveY(e,e.vy*dt);if(e.y>lv.h*T+40){e.dead=true;e.hp=0;}}
function devriyeYuru(e,dt,hiz){e.ph=(e.ph||0)+dt;
 if(e.bekle>0){e.bekle-=dt;e.vx=0;e.an='idle';return;}
 const dev=e.dev||0;if(dev<=0){e.vx=0;e.an='idle';if(e.ph%4<dt*1.01){e.f=-e.f;}return;}
 const sol=e.homeX-dev,sag=e.homeX+dev;
 if((e.f>0&&e.x>=sag)||(e.f<0&&e.x<=sol)||!zeminVar(e.x+e.f*(e.hw+3),e.y)||solidAt(e.x+e.f*(e.hw+3),e.y-8)){e.f=-e.f;e.bekle=0.8+((e.ph*7)%1.2);e.vx=0;return;}
 e.vx=e.f*hiz;e.an='run';}
function farkHesap(e,dt,hedefler,R){let v=0;for(const h of hedefler){const q=koniGorur(e,h,h===pl?R:Math.min(40,R));if(q>v)v=q;}
 for(const o of ents){if(o!==e&&o.dead&&(!o.ozel||o.kind==='nobetci')&&o.deadT>0.5&&Math.abs(o.x-e.x)<70&&koniGorur(e,o,70)>0){v=Math.max(v,1);e.ceset=true;}}
 if(v>0)e.fark=Math.min(1.2,(e.fark||0)+dt*(0.8+v*1.8));else e.fark=Math.max(0,(e.fark||0)-dt*0.35);
 return e.fark>=1||e.ceset;}
function geceAlarm(kim){if(lv.alarm)return;lv.alarm=true;gStat.alarm=true;toast(t('g_alarmT'));SFX.siren();shake=Math.max(shake,3);
 for(const e of ents){if(e.dead)continue;if(!e.ozel){e.uyan=true;if(e.st==='idle'){e.st='alert';e.stT=e.react;}}if(e.kind==='hedef'&&!e.tutuklu){e.kac=true;toast(t('g_hedefKac'));}}}

/* ---------- yapay zekâ ---------- */
function geceDusman(e,dt){if(mode!=='gece'||!lv)return false;
 if(e.dead){if(e.ozel){e.deadT+=dt;fizik(e,dt);e.vx*=0.9;return true;}return false;}
 if(e.boss)return false;
 switch(e.kind){
 case 'sivil':return sivilAI(e,dt);
 case 'hedef':return hedefAI(e,dt);
 case 'kacak':return kacakAI(e,dt);
 case 'nobetci':case 'polis':return nobetAI(e,dt);}
 if(lv.gizli&&!lv.alarm&&!lv.golge&&e.st==='idle'){devriyeYuru(e,dt,22);if(farkHesap(e,dt,[pl],110)||e.uyan)geceAlarm(e);fizik(e,dt);return true;}
 return false;}
function sivilAI(e,dt){if(e.yarali){e.vx=0;e.an='crouch';fizik(e,dt);return true;}
 const panik=lv.alarm||e.uyan||(pl.ates>0&&Math.abs(pl.x-e.x)<200);
 if(panik){e.panik=3;}
 if(e.panik>0){e.panik-=dt;e.f=pl.x>e.x?-1:1;e.vx=e.f*58;e.an='run';if(!zeminVar(e.x+e.f*(e.hw+3),e.y)||solidAt(e.x+e.f*(e.hw+3),e.y-8)){e.vx=0;e.an='crouch';}}
 else{if(!e.dev)e.dev=32;devriyeYuru(e,dt,14);}
 fizik(e,dt);return true;}
function hedefAI(e,dt){if(e.tutuklu){e.vx=0;e.an='tutuklu';fizik(e,dt);return true;}
 if(e.kac&&!e.yarali){e.f=1;e.vx=66;e.an='run';
  if(e.onGround&&(solidAt(e.x+e.hw+4,e.y-8)||!zeminVar(e.x+e.hw+10,e.y))){e.vy=-320;e.zipla=true;}if(e.onGround&&e.vy>=0)e.zipla=false;
  if(lv.cikis&&e.x>lv.cikis.x-4)geceBasarisiz('hedef');}
 else{if(!e.dev)e.dev=40;devriyeYuru(e,dt,e.yarali?0:14);}
 fizik(e,dt);return true;}
function kacakAI(e,dt){if(e.tutuklu){e.vx=0;e.an='tutuklu';fizik(e,dt);return true;}
 if(state!=='play'){fizik(e,dt);return true;}
 e.sendele=Math.max(0,(e.sendele||0)-dt);const hiz=e.sendele>0?30:78;e.f=1;e.vx=hiz;e.an='run';
 if(e.onGround&&(solidAt(e.x+e.hw+4,e.y-8)||solidAt(e.x+e.hw+4,e.y-24)||!zeminVar(e.x+e.hw+12,e.y))){e.vy=-330;e.zipla=true;}
 if(e.onGround&&e.vy>=0)e.zipla=false;
 if(lv.kacisX&&e.x>lv.kacisX)geceBasarisiz('kacti');
 if(Math.abs(pl.x-e.x)<14&&Math.abs(pl.y-e.y)<24&&pl.hp>0)kelepce(pl,e);
 fizik(e,dt);return true;}
function nobetAI(e,dt){
 if(e.dikkat>0){e.dikkat-=dt;e.f=e.dikkatF;e.vx=e.f*18;e.an='run';e.fark=0;fizik(e,dt);return true;}
 if(!lv.alarm){devriyeYuru(e,dt,20);const hedefler=gEkip||[pl];if(farkHesap(e,dt,hedefler,e.kind==='polis'?115:105))geceAlarm(e);}
 else{let en=null,ed=1e9;for(const m of (gEkip||[pl])){const d=Math.abs(m.x-e.x);if(d<ed&&Math.abs(m.y-e.y)<60){ed=d;en=m;}}
  if(en){e.f=en.x>e.x?1:-1;e.vx=e.f*(e.kind==='polis'?78:66);e.an='run';
   if(e.onGround&&solidAt(e.x+e.f*(e.hw+4),e.y-8)){e.vy=-300;e.zipla=true;}if(e.onGround&&e.vy>=0)e.zipla=false;
   if(ed<11&&Math.abs(en.y-e.y)<22&&state==='play')geceBasarisiz('yakala');}else{e.vx=0;e.an='idle';}}
 fizik(e,dt);return true;}

/* ---------- vuruş, ölüm, başarısızlık ---------- */
function geceVurus(e,m){if(mode!=='gece')return false;
 if(e.kind==='sivil'){if(!e.yarali){e.yarali=true;gStat.sivil++;toast(t('g_sivil'));SFX.can();if(gStat.sivil>=3)geceBasarisiz('sivil');}return true;}
 if(e.kind==='hedef'){e.yarali=true;e.kac=false;gStat.hedefYara=1;return true;}
 if(e.kind==='kacak'){e.sendele=0.8;SFX.vurus();return true;}
 return true;}
function geceOldu(e){if(mode==='gece'&&gStat&&!e.ozel)gStat.oldur++;}
function geceBasarisiz(k){if(state!=='play')return;gFail=k;state='dead';deadT=0;slowOn=false;SFX.olum();if(window.Titresim)Titresim.agir();}

/* ---------- B: bağlama göre eylem ---------- */
const arkasinda=(p,e)=>Math.sign(p.x-e.x)!==e.f||Math.abs(p.x-e.x)<4;
const yakinMi=(p,e,r)=>Math.abs(e.x-p.x)<r&&Math.abs(e.y-p.y)<20;
function geceEylem(p){if(mode!=='gece'||state!=='play'||!lv)return false;
 if(lv.golge){if(inp.up&&gEkip&&gEkip.length>1){geceSec((gAktif+1)%gEkip.length);return true;}return uyeEylem(p);}
 for(const e of ents){if(e.dead)continue;if((e.kind==='hedef'||e.kind==='kacak')&&!e.tutuklu&&yakinMi(p,e,20)){kelepce(p,e);return true;}}
 for(const e of ents){if(e.dead||e.ozel||e.boss)continue;
  if(yakinMi(p,e,16)&&arkasinda(p,e)&&e.st==='idle'&&!(lv.alarm&&e.uyan)){bayilt(p,e);return true;}}
 return false;}
function kelepce(p,e){if(e.tutuklu)return;e.tutuklu=true;e.vx=0;p.mesgul=0.7;p.mesgulAn='crouch';p.f=e.x>p.x?1:-1;
 SFX.sarjor();toast(t('g_kelepce'));yazi(e.x,e.y-34,t('g_kelepce'),'#ffd27a');
 if(e.kind==='kacak'){p.mesgulSon=()=>{if(!lv.bitti){lv.bitti=true;geceBitti();}};}
 else toast(t('g_hedefTut'));}
function bayilt(p,e){e.dead=true;e.bayil=true;e.deadT=0;e.hp=0;e.vx=p.f*24;e.vy=-70;e.st='dead';p.mesgul=0.42;p.mesgulAn='crouch';
 gStat.bayil++;SFX.vurus();yazi(e.x,e.y-34,'zZ','#9fb0c2');if(!seen('sessiz'))markSeen('sessiz');}
function kapiYakin(p,tur){if(!lv.kapilar)return null;for(const D of lv.kapilar){if(D.acik)continue;const dx=Math.abs(px(D.tx)-p.x);if(dx<22&&p.y>py(D.ty0)&&p.y<=py(D.ty1+1)+2&&(!tur||D.tur===tur))return D;}return null;}
function kapiAc(D){for(let ty=D.ty0;ty<=D.ty1;ty++)lv.g[ty][D.tx]='.';D.acik=true;}
function uyeEylem(p){const rol=p.rol,S=lv.sandikO;
 // sessiz bayıltma (Bekir, Recep)
 if(rol==='bekir'||rol==='recep'){for(const e of ents){if(e.dead||e.kind!=='nobetci')continue;if(yakinMi(p,e,16)&&arkasinda(p,e)&&!(lv.alarm)){bayilt(p,e);return true;}}}
 if(rol==='bekir'){
  if(S.tasiyan===p){S.tasiyan=null;p.hizK=1;p.ziplaK=1;S.y=p.y;S.x=p.x+p.f*9;return true;}
  if(!S.yuklendi&&Math.abs(S.x-p.x)<18&&Math.abs(S.y-p.y)<20){S.tasiyan=p;p.hizK=0.66;p.ziplaK=0.72;SFX.aldi();return true;}
  const D=kapiYakin(p,'K');if(D){p.mesgul=0.7;p.mesgulAn='crouch';p.mesgulSon=()=>{kapiAc(D);SFX.pompali(0.5);shake=Math.max(shake,3);toast(t('g_kapiKirildi'));};return true;}}
 if(rol==='hilmi'){const D=kapiYakin(p,'L');if(D){p.mesgul=1.3;p.mesgulAn='crouch';p.mesgulSon=()=>{kapiAc(D);SFX.kontrol();toast(t('g_kilitAcildi'));};return true;}}
 if(rol==='saadet'){for(const e of ents){if(e.dead||e.kind!=='nobetci'||lv.alarm)continue;if(yakinMi(p,e,34)){e.dikkat=4.5;e.dikkatF=e.x>p.x?1:-1;e.fark=0;yazi(p.x,p.y-34,'!','#ffd27a');toast(t('g_dikkat'));return true;}}}
 // yapamadığı iş: kimin yapacağını söyle
 if(kapiYakin(p,'L')){toast(t('g_kilitHilmi'));return true;}
 if(kapiYakin(p,'K')){toast(t('g_kirikBekir'));return true;}
 if(!S.yuklendi&&!S.tasiyan&&Math.abs(S.x-p.x)<18){toast(t('g_sandikBekir'));return true;}
 for(const e of ents){if(!e.dead&&e.kind==='nobetci'&&yakinMi(p,e,34)&&!arkasinda(p,e)){toast(t('g_dikkatSaadet'));return true;}}
 return true;}

/* ---------- eşyalar ---------- */
function geceEsya(it,p){if(it.k==='kilik'&&!lv.golge){p.kilik=it.tur;it.al=true;SFX.aldi();toast(t('g_kilik').replace('{k}',t('k_'+it.tur)));if(!seen('kilik'))setTimeout(()=>{if(state==='play')showTip('kilik');},50);}
 else if(it.k==='tabanca'){lv.silahsiz=false;it.al=true;SFX.sarjor();toast(t('g_tabanca'));}}

/* ---------- her kare ---------- */
function geceTick(dt){if(!lv||!gStat)return;gStat.t+=dt;const L=lv;
 if(L.tren)trenTick(L.tren,dt);
 if(L.aski)for(const A of L.aski)askiTick(A,dt);
 if(L.golge){if(slowOn)slowOn=false;const S=L.sandikO;
  if(S.tasiyan){S.x=S.tasiyan.x-S.tasiyan.f*3;S.y=S.tasiyan.y-15;
   if(S.tasiyan.x>L.cikis.x-14){const b=S.tasiyan;S.tasiyan=null;S.yuklendi=true;b.hizK=1;b.ziplaK=1;S.x=L.kayik.x-4;S.y=L.kayik.y-4;SFX.kontrol();toast(t('g_yuklendi'));}}
  for(const m of gEkip){if(m===pl)continue;m.vx=0;m.crouch=true;m.vy=Math.min(m.vy+860*dt,430);moveY(m,m.vy*dt);}
  if(!L.bitti&&state==='play'&&L.kosul()){L.bitti=true;SFX.kontrol();geceBitti();return;}}
 if(pl.kilik&&pl.ates>0){pl.kilik=null;toast(t('g_kilikYok'));}
 for(const e of ents){if(e.boss&&!e.dead&&!e.faz2&&e.hp<e.hpMax/2){e.faz2=true;e.aimSure=0.3;toast(e.ad+'!');SFX.siren();
   for(const dx of[-150,150]){const x=Math.max(40,Math.min(lv.w*T-40,e.x+dx));const d=yeniDusman(geceSemt(geceNo).dus==='koruma'?'koruma':'serseri',x,py(16)-20,1);geceEntKur(d,{t:'serseri'});d.uyan=true;d.st='alert';d.stT=0.6;ents.push(d);}}}}

/* ---------- bölüm sonu ve yıldızlar ---------- */
function geceYildiz(L){const s=gStat;let y=1,not='';
 if(L.amac==='hedef'){y+=s.alarm?0:1;y+=(s.oldur===0&&s.sivil===0)?1:0;if(y===3)not=t('g_sessiz');}
 else if(L.golge){y+=s.alarm?0:1;y+=s.bayil===0?1:0;if(y===3)not=t('g_golgeGibi');}
 else if(L.amac==='kacis'){y+=s.alarm?0:1;y+=s.olum===0?1:0;}
 else if(L.amac==='patron'){y+=s.olum===0?1:0;y+=pl.hp>=50?1:0;}
 else if(L.kabus||L.sabah){y=s.olum===0?3:s.olum<3?2:1;}
 else if(L.amac==='kovalama'){y+=s.olum===0?1:0;y+=pl.hp>=70?1:0;}
 else{y+=s.olum===0?1:0;y+=(s.dusman>0&&(s.oldur+s.bayil)/s.dusman>=0.7)?1:0;}
 return{s:Math.max(1,Math.min(3,y)),not};}
function geceBitti(){const L=lv,n=geceNo;slowOn=false;const Y=geceYildiz(L);
 save.gece.y[n]=Math.max(save.gece.y[n]||0,Y.s);save.gece.acik=Math.max(save.gece.acik,Math.min(GECE_SON,n+1));persist();refreshUI();
 const bitir=()=>{state='end';
  const ttl=n===GECE_SON?t('g_son'):t('g_bitti').replace('{n}',n);
  const txt='★'.repeat(Y.s)+'☆'.repeat(3-Y.s)+(Y.not?' · '+Y.not:'')+(n<GECE_SON?' · '+t('g_sira').replace('{c}',geceAd(n+1)):'');
  showWin(ttl,txt,n<GECE_SON?()=>geceBasla(n+1):()=>goTitle());};
 if(L.comicSon)comic(L.comicSon,bitir);else bitir();}

/* ---------- kişiler ---------- */
function kisiCiz(x,y,f,t,an,P,o={}){g.save();g.translate(x,y);
 const run=an==='run',cr=an==='crouch'||an==='tutuklu',hang=an==='hang'||an==='climb',jmp=an==='jump'||an==='fall',ph=t*10;
 const hipY=cr?-8.6:-13,shY=cr?-16:-22.2;
 let la1=0.08*f,la2=0,lb1=-0.08*f,lb2=-0.04*f;
 if(run){const s=Math.sin(ph),c=Math.cos(ph);la1=s*0.8*f;la2=la1-Math.max(0,-c)*1.2*f;lb1=-s*0.8*f;lb2=lb1-Math.max(0,c)*1.2*f;}
 if(cr){la1=1.35*f;la2=-0.9*f;lb1=0.5*f;lb2=-1.45*f;}
 if(jmp){la1=0.9*f;la2=-0.6*f;lb1=-0.3*f;lb2=0.4*f;}
 const pant=P.salvar||shade(P.coat,-0.35);
 const b=limb(-0.6*f,hipY,lb1,6.8,lb2,6.6,1.8,1.5,shade(pant,-0.2));shoe(b[2],b[3]+1,f,'#141210');
 const a=limb(0.6*f,hipY,la1,6.8,la2,6.6,1.85,1.55,pant);shoe(a[2],a[3]+1,f,'#18140f');
 // sırttaki semer (hamal)
 if(P.semer){g.beginPath();g.moveTo(-2.6*f,shY-0.6);g.quadraticCurveTo(-7.4*f,shY+3,-6.4*f,hipY+0.4);g.lineTo(-3*f,hipY-0.4);g.closePath();fs(lg(-7*f,0,-3*f,0,['#5a3a1e','#8a6234']),OL,0.4);
  ln(-6.8*f,shY+3.5,-3.2*f,shY+2.5,'#3a2410',0.5);ln(-6.6*f,shY+7,-3*f,shY+6,'#3a2410',0.5);}
 // palto / ceket
 const etek=P.hat==='hemsire'||P.hat==='kepi'?hipY+5.5:hipY+2;
 g.beginPath();g.moveTo(-3.4*f,shY-0.2);g.quadraticCurveTo(0,shY-1.6,3.4*f,shY);g.lineTo(3.8*f,etek);g.quadraticCurveTo(0,etek+1.2,-3.8*f,etek-0.2);g.closePath();
 fs(lg(-3*f,0,3*f,0,[shade(P.coat,-0.3),P.coat,shade(P.coat,0.16)]),OL,0.45);
 if(P.kurk){g.beginPath();g.moveTo(-3.6*f,shY+0.4);g.quadraticCurveTo(0,shY-2.6,3.8*f,shY+0.2);g.quadraticCurveTo(0,shY+2.2,-3.6*f,shY+0.4);fs('#6a5030',OL,0.3);}
 if(P.yelek){g.fillStyle='rgba(200,230,90,.9)';g.fillRect(-3.2*f-(f<0?6.4:0)*0,shY+4,6.4*f,1.1);}
 if(P.kusak){g.fillStyle=P.kusak;g.fillRect(-3.6,hipY-0.6,7.2,2);}
 if(P.kol){rrect(-0.6*f-1.6,shY+3,3.2,2.4,0.4);fs('#f2f2ee',null);circ(-0.6*f,shY+4.2,0.8);g.fillStyle='#c81e24';g.fill();circ(-0.6*f+0.35*f,shY+4.0,0.6);g.fillStyle='#f2f2ee';g.fill();}
 if(P.scarf){g.beginPath();g.moveTo(-2.8*f,shY-0.4);g.quadraticCurveTo(0.6*f,shY+1.6,3.2*f,shY-0.2);g.lineTo(2.6*f,shY+1.4);g.quadraticCurveTo(0,shY+2.6,-2.6*f,shY+1);g.closePath();fs(P.scarf,OL,0.3);}
 // baş
 const hx=0.5*f,hy=shY-5;
 ell(hx+0.2*f,hy,3.3,3.8);fs(rg(hx-1*f,hy-1.2,0.3,4.6,[shade(P.skin,.12),P.skin,shade(P.skin,-.25)],hx,hy));
 const kapali=an==='tutuklu'||((t*0.8+(P.coat.charCodeAt(2)||0))%3.6)>3.5;
 if(!kapali){ell(hx+2.1*f,hy-0.2,0.55,0.5);g.fillStyle='#1a1410';g.fill();}else ln(hx+1.6*f,hy-0.1,hx+2.6*f,hy-0.1,'#2a1c14',0.35);
 if(P.gozluk){circ(hx+2.2*f,hy-0.2,1.1);g.strokeStyle='#c8b070';g.lineWidth=0.3;g.stroke();}
 ln(hx+1.4*f,hy+2.1,hx+2.8*f,hy+2,'#6a3a2c',0.32);
 const H=P.hat;
 if(H==='fes'){rrect(hx-2.6,hy-6.6,5.2,3.6,0.6);fs(lg(0,hy-7,0,hy-3,['#c0302a','#7a1a14']),OL,0.38);ln(hx,hy-6.6,hx-2.8*f,hy-4.2,'#1a1210',0.5);}
 else if(H==='kasket'||H==='polis'){g.beginPath();g.moveTo(hx-3.6*f,hy-1.4);g.quadraticCurveTo(hx-2.8*f,hy-4.9,hx+0.8*f,hy-4.6);g.quadraticCurveTo(hx+3.8*f,hy-4.2,hx+5*f,hy-2);g.lineTo(hx+3*f,hy-1.6);g.closePath();fs(lg(0,hy-5,0,hy-1,[shade(P.bere,.2),P.bere]),OL,0.38);
  if(H==='polis'){g.fillStyle='#d8c060';g.fillRect(hx-1.2,hy-3.6,2.4,0.8);}}
 else if(H==='kepi'){rrect(hx-3.4,hy-5.4,6.8,3,1);fs(lg(0,hy-6,0,hy-2,[shade(P.bere,.2),P.bere]),OL,0.38);g.beginPath();g.moveTo(hx+1*f,hy-2.6);g.lineTo(hx+5*f,hy-2.2);g.lineTo(hx+1*f,hy-1.8);g.closePath();fs('#2a2418',OL,0.3);}
 else if(H==='fotr'){ell(hx,hy-3.4,5,1.1);fs(P.bere,OL,0.35);rrect(hx-2.8,hy-6.6,5.6,3.4,1.2);fs(lg(0,hy-7,0,hy-3,[shade(P.bere,.25),P.bere]),OL,0.38);g.fillStyle='#6a4a2a';g.fillRect(hx-2.8,hy-4.2,5.6,0.7);}
 else if(H==='bere'){g.beginPath();g.moveTo(hx-3.5*f,hy-0.6);g.quadraticCurveTo(hx-3.6*f,hy-5.6,hx+0.4*f,hy-5.4);g.quadraticCurveTo(hx+3.9*f,hy-5,hx+3.6*f,hy-1.3);g.closePath();fs(lg(0,hy-5.6,0,hy-1,[shade(P.bere,.15),P.bere]),OL,0.38);}
 else if(H==='basortu'||H==='hemsire'){const c=H==='hemsire'?'#f0f0ea':P.bere;g.beginPath();g.moveTo(hx-3.8*f,hy+2.6);g.quadraticCurveTo(hx-4.6*f,hy-5.6,hx+0.6*f,hy-5);g.quadraticCurveTo(hx+4.2*f,hy-4.4,hx+3.4*f,hy-1.8);g.quadraticCurveTo(hx+1*f,hy-3.2,hx-1.6*f,hy-1);g.lineTo(hx-1.2*f,hy+3.4);g.closePath();fs(c,OL,0.38);
  if(H==='hemsire'){circ(hx-0.6*f,hy-3.6,0.9);g.fillStyle='#c81e24';g.fill();circ(hx-0.25*f,hy-3.8,0.7);g.fillStyle=c;g.fill();}}
 else{g.beginPath();g.moveTo(hx-3.4*f,hy);g.quadraticCurveTo(hx-3.4*f,hy-4.8,hx+0.6*f,hy-4.6);g.quadraticCurveTo(hx+3.6*f,hy-4.3,hx+3.4*f,hy-1.8);g.quadraticCurveTo(hx+1*f,hy-3,hx-2*f,hy+1);g.closePath();fs(P.sac||'#2a1a10',OL,0.38);}
 // kollar
 const shx=0.5*f,shy=shY+1;
 if(an==='tutuklu'){limb(shx,shy,-0.5*f,5,-0.2*f,4.4,1.4,1.2,P.coat);ln(-2.2*f,hipY+1,-1.2*f,hipY+1,'#c8c8d0',0.6);}
 else if(hang||o.tasi){limb(shx,shy,-2.9*f,5,-3.0*f,4.6,1.4,1.2,P.coat);limb(-0.4*f,shy,-2.7*f,5,-2.9*f,4.6,1.4,1.2,shade(P.coat,-0.15));}
 else if(P.tufek){ln(-1*f,shy+6,2.6*f,shy-9,'#3a2a1a',1.1);ln(2.2*f,shy-8,2.8*f,shy-12,'#5a5e66',0.6);limb(shx,shy,0.6*f,4.6,-0.6*f,4,1.4,1.2,P.coat);}
 else limb(shx,shy,(run?Math.sin(ph)*0.5:0.15)*f,5.2,(run?Math.sin(ph)*0.5+0.4:0.1)*f,4.6,1.4,1.2,P.coat);
 if(P.altin&&Math.sin(t*3)>0.6)glow(hx+0.6*f,shY+1.6,3,'255,220,120',0.6);
 g.restore();}
const _drawThug=drawThug;
drawThug=function(e,t){
 if(e.ozel){const f=e.f;if(e.dead){g.save();g.translate(e.x,e.y);const k=Math.min(1,e.deadT*3);g.rotate(-Math.PI/2*k*0.98*f);kisiCiz(0,0,f,t,'idle',e.P);g.restore();
   if(e.bayil)txt('zZ',e.x+4,e.y-14-Math.sin(t*2)*1.5,'#9fb0c2',5,'center');return;}
  kisiCiz(e.x,e.y,f,t,e.an,e.P);
  if(e.yarali){circ(e.x-f*1.5,e.y-17,1);g.fillStyle='rgba(150,20,26,.8)';g.fill();}
  return;}
 if(e.boss&&!e.dead){g.save();g.translate(e.x,e.y);g.scale(1.18,1.18);g.translate(-e.x,-e.y);_drawThug(e,t);g.restore();return;}
 _drawThug(e,t);if(e.bayil&&e.dead)txt('zZ',e.x+4,e.y-14-Math.sin(t*2)*1.5,'#9fb0c2',5,'center');};
const _drawAyaz=drawAyaz;
drawAyaz=function(p){if(p.rol){kisiCiz(p.x,p.y,p.f,p.t,p.mesgul>0?'crouch':p.an,KISI[p.rol](),{tasi:lv&&lv.sandikO&&lv.sandikO.tasiyan&&p.rol==='bekir'&&p.an!=='crouch'});return;}
 _drawAyaz(p);
 if(p.kilik&&!p.dead){const f=p.f,x=p.x,y=p.y-(p.crouch?6:0);
  if(p.kilik==='garson'){g.beginPath();g.moveTo(x-2.6*f,y-19);g.lineTo(x+3.2*f,y-19);g.lineTo(x+3.6*f,y-6);g.lineTo(x-2.2*f,y-6);g.closePath();fs('rgba(238,238,230,.95)',OL,0.35);ln(x-3*f,y-13,x+3.6*f,y-13,'#c8c8c0',0.5);}
  else if(p.kilik==='hamal'){g.beginPath();g.moveTo(x-2.6*f,y-22);g.quadraticCurveTo(x-7.6*f,y-18,x-6.6*f,y-10);g.lineTo(x-3*f,y-11);g.closePath();fs(lg(x-7*f,0,x-3*f,0,['#5a3a1e','#8a6234']),OL,0.4);}
  else{rrect(x-2.6,y-31.5,5.8,2.2,0.8);fs('#14203a',OL,0.35);g.fillStyle='#d8b850';g.fillRect(x-2.4,y-30.4,5.4,0.6);}}};
const _drawDeco=drawDeco;
drawDeco=function(d,t){const x=d.x,y=d.y;
 switch(d.k){
 case 'uye':if(d.m!==pl)kisiCiz(d.m.x,d.m.y,d.m.f,t,'crouch',KISI[d.m.rol]());return;
 case 'sandik':{const S=d.S;if(S.tasiyan)return;rrect(x-7,y-10,14,10,1);fs(lg(0,y-10,0,y,['#6a5030','#3e2c16']),OL,0.45);
  ln(x-7,y-5,x+7,y-5,'rgba(0,0,0,.45)',0.6);rrect(x-2.6,y-8.4,5.2,2.4,0.4);fs('#2a2010',null);ln(x-8,y-7,x-8,y-3,'#a08850',0.8);ln(x+8,y-7,x+8,y-3,'#a08850',0.8);
  if(!S.yuklendi)glow(x,y-6,14,'255,210,140',0.22+Math.sin(t*3)*0.08);return;}
 case 'kayik':{g.save();g.translate(x,y);g.beginPath();g.moveTo(-22,-4);g.quadraticCurveTo(-18,4,0,5);g.quadraticCurveTo(18,4,24,-6);g.lineTo(-22,-4);g.closePath();fs(lg(0,-6,0,5,['#7a5434','#3e2614']),OL,0.5);
  ln(-20,-3.5,22,-5,'#a07a4a',0.6);ln(-4,-3,-10,-18,'#5a4028',0.8);g.restore();return;}
 case 'su':{const x0=d.x0;g.fillStyle=lg(0,y-2,0,y+40,['rgba(40,60,90,.8)','rgba(8,14,26,.95)']);g.fillRect(x0,y,140,60);
  for(let i=0;i<10;i++){const wx=x0+((i*23+t*6)%140);ln(wx,y+1+Math.sin(t*2+i)*0.8,wx+6,y+1+Math.sin(t*2+i)*0.8,'rgba(180,210,240,.35)',0.5);}return;}
 case 'kapiGolge':{const D=d.D;const X=px(D.tx)-8,Yb=py(D.ty1+1),Yt=py(D.ty0);
  if(D.acik){g.fillStyle='rgba(10,8,6,.85)';g.fillRect(X+1,Yt,T-2,Yb-Yt);ln(X+1,Yt,X+1,Yb,'#3a2414',1);return;}
  if(D.tur==='L'){rrect(X+5,Yt+(Yb-Yt)/2-3,6,7,1);fs('#c8a040',OL,0.35);circ(X+8,Yt+(Yb-Yt)/2,1);g.fillStyle='#1a1208';g.fill();}
  else{ln(X+3,Yt+8,X+9,Yt+20,'#1a120a',0.8);ln(X+9,Yt+20,X+5,Yt+34,'#1a120a',0.8);ln(X+12,Yt+30,X+8,Yt+44,'#1a120a',0.7);}
  return;}
 case 'gazlamba':{ln(x,y,x,y-30,'#2a2a2a',1.4);rrect(x-3,y-37,6,7,1);fs('rgba(255,200,110,.9)',OL,0.4);g.beginPath();g.moveTo(x-4,y-37);g.lineTo(x,y-40);g.lineTo(x+4,y-37);g.closePath();fs('#1a1a1a',OL,0.3);glow(x,y-33,16,'255,190,100',0.55+Math.sin(t*9)*0.05);return;}
 case 'iz':{ell(x,y-0.4,1.4,0.6);g.fillStyle='rgba(120,10,16,.55)';g.fill();return;}}
 if(d.uzak){g.save();g.globalAlpha=0.55;_drawDeco(d,t);g.restore();return;}
 _drawDeco(d,t);};
function geceEsyaCiz(it,bob){const x=it.x,y=it.y-1+bob;
 if(it.k==='kilik'){rrect(x-5,y-6,10,6,1);fs(it.tur==='garson'?'#efefe8':it.tur==='hamal'?'#8a6234':'#1e2a44',OL,0.4);glow(x,y-3,10,'255,220,150',0.3);}
 else if(it.k==='tabanca'){g.save();g.translate(x-3,y-3);drawPistol();g.restore();glow(x,y-3,9,'255,210,140',0.3);}}

/* ---------- ekran üstü: koniler, işaretler, tonlar ---------- */
function geceUstCiz(){if(!lv)return;
 if(lv.eski){g.save();g.globalCompositeOperation='multiply';g.fillStyle='rgba(225,190,140,.55)';g.fillRect(0,0,W,VH);g.restore();}
 if(lv.kabus){g.fillStyle=`rgba(90,0,10,${0.12+Math.sin(zt*1.6)*0.05})`;g.fillRect(0,0,W,VH);}
 if(lv.sabah){g.save();g.globalCompositeOperation='screen';g.fillStyle=lg(0,0,0,VH,['rgba(255,190,130,.38)','rgba(120,150,200,.15)']);g.fillRect(0,0,W,VH);g.restore();}
 g.save();g.translate(-cam.x,-cam.y);
 const gizliMod=lv.gizli&&!lv.alarm;
 for(const e of ents){if(e.dead||e.x<cam.x-80||e.x>cam.x+W+80)continue;
  const nob=e.kind==='nobetci'||e.kind==='polis';
  if(gizliMod&&(nob||(!e.ozel&&!e.boss))&&!(e.dikkat>0)){const R=nob&&e.kind!=='polis'?105:110,ex=e.x+e.f*3,ey=e.y-21;const k=Math.min(1,e.fark||0);
   g.beginPath();g.moveTo(ex,ey);g.lineTo(ex+e.f*R,ey-R*0.3-14);g.lineTo(ex+e.f*R,ey+R*0.3+14);g.closePath();
   g.fillStyle=lg(ex,0,ex+e.f*R,0,[`rgba(255,${220-k*170|0},${120-k*90|0},${0.16+k*0.22})`,'rgba(255,220,120,0)']);g.fill();
   if(k>0.05)txt(k>=0.8?'!':'?',e.x,e.y-38,k>=0.8?'#ff6a5a':'#ffd27a',8,'center',true);}
  if(e.kind==='hedef'&&!e.tutuklu){txt('◆',e.x,e.y-40+Math.sin(zt*3),'#ffd27a',6,'center');txt(e.ad||t('g_hedef'),e.x,e.y-34,'#ffe2a6',4.4,'center');}
  if(e.kind==='kacak'&&!e.tutuklu&&e.ad)txt(e.ad,e.x,e.y-34,'#ffe2a6',4.4,'center');
  if(e.nisanci&&e.st==='aim'){g.strokeStyle='rgba(255,40,40,.5)';g.lineWidth=0.5;g.beginPath();g.moveTo(e.x+e.f*8,e.y-21);g.lineTo(e.x+e.f*8+Math.cos(e.aim)*e.f*300,e.y-21+Math.sin(e.aim)*300);g.stroke();}
  // B ipucu
  if(state==='play'&&pl&&!e.ozel&&!e.boss&&e.st==='idle'&&yakinMi(pl,e,16)&&arkasinda(pl,e)&&(!lv.golge||pl.rol==='bekir'||pl.rol==='recep'))txt('B',e.x,e.y-36,'#fff3c0',6,'center',true);
  if(state==='play'&&pl&&(e.kind==='nobetci')&&lv.golge&&yakinMi(pl,e,16)&&arkasinda(pl,e)&&(pl.rol==='bekir'||pl.rol==='recep')&&!lv.alarm)txt('B',e.x,e.y-36,'#fff3c0',6,'center',true);
  if(state==='play'&&pl&&e.kind==='hedef'&&!e.tutuklu&&yakinMi(pl,e,20))txt('B',e.x,e.y-46,'#fff3c0',6,'center',true);}
 if(lv.golge&&state==='play'&&pl){const D=kapiYakin(pl);if(D)txt(D.tur==='L'?'B ⚿':'B',px(D.tx),py(D.ty0)-8,'#fff3c0',6,'center',true);
  const S=lv.sandikO;if(!S.tasiyan&&!S.yuklendi&&Math.abs(S.x-pl.x)<18)txt('B',S.x,S.y-16,'#fff3c0',6,'center',true);}
 g.restore();}

/* ---------- HUD ---------- */
function geceHUD(){const p=pl;if(!lv||!p)return;
 if(lv.golge){gPortre=[];const n=gEkip.length;for(let i=0;i<n;i++){const m=gEkip[i],x=6+i*25,y=6,ak=m===pl;
   rrect(x,y,22,22,3);g.fillStyle=ak?'rgba(70,48,22,.9)':'rgba(5,7,11,.72)';g.fill();g.strokeStyle=ak?'#e2b866':'rgba(160,175,195,.5)';g.lineWidth=ak?0.9:0.5;g.stroke();
   g.save();g.beginPath();g.rect(x,y,22,22);g.clip();kisiCiz(x+10,y+31,1,zt,'idle',KISI[m.rol]());g.restore();
   txt(String(i+1),x+19,y+15,'#c9d3de',4.4,'right');gPortre.push({x,y,w:22,h:22,i});}
  txt(UYE_AD[LANG][pl.rol],6,31,'#ffe2a6',5.2);
  const S=lv.sandikO;const sd=S.yuklendi?t('g_sandikKayik'):S.tasiyan?t('g_sandikTas'):t('g_sandikDepo');
  txt(t('g_sandik')+': '+sd+' · '+lv.yil,6,38,'#c9d3de',4.6);
  txt(geceAd(geceNo),W-6,VH-11,'rgba(200,212,226,.6)',5.4,'right');}
 else{let s='';const H=ents.find(e=>e.kind==='hedef');
  if(lv.amac==='hedef')s=H&&H.tutuklu?t('g_hedefTut'):(H&&H.kac?t('g_hedefKac'):t('g_hedefKel'));
  else if(lv.amac==='kacis')s=t('g_kacis');
  else if(lv.amac==='kovalama'){const K=ents.find(e=>e.kind==='kacak');s=t('g_kovala');
   if(K&&lv.kacisX){const bw=80,bx=W/2-40,by=W<300?52:22;rrect(bx,by,bw,4,2);g.fillStyle='rgba(5,7,11,.7)';g.fill();
    const kx=Math.min(1,K.x/lv.kacisX),pxx=Math.min(1,pl.x/lv.kacisX);g.fillStyle='#ff8a7a';g.fillRect(bx+kx*bw-1,by-1,2,6);g.fillStyle='#e9eef3';g.fillRect(bx+pxx*bw-1,by-1,2,6);}}
  else if(lv.kabus)s=t('g_kabus');
  const oy=W<300?38:8;
  if(s&&mode==='gece'){g.font='800 5.2px '+FR;const w=Math.min(W<300?W-16:W-170,g.measureText(s).width+10);rrect(W/2-w/2,oy,w,11,3);g.fillStyle='rgba(5,7,11,.72)';g.fill();txt(s,W/2,oy+2,'#e9eef3',5.2,'center');}
  if(lv.alarm&&lv.gizli&&(zt*3|0)%2)txt(t('g_alarm'),W/2,oy+13,'#ff6a5a',7,'center',true);
  const B=ents.find(e=>e.boss&&!e.dead);if(B){const bw=Math.min(180,W-60),bx=W/2-bw/2,by=VH-26;rrect(bx,by,bw,6,3);g.fillStyle='rgba(5,7,11,.8)';g.fill();
   rrect(bx,by,Math.max(0.1,bw*B.hp/B.hpMax),6,3);g.fillStyle=lg(bx,0,bx+bw,0,['#8a1018','#e0303a']);g.fill();txt(B.ad,W/2,by-8,'#ffe2a6',5.6,'center',true);}}
 if(state==='dead'&&deadT>0.6){g.fillStyle=`rgba(0,0,0,${Math.min(0.6,(deadT-0.6))})`;g.fillRect(0,0,W,VH);
  txt(gFail?t('g_fail_'+gFail):t('dead1'),W/2,VH/2-16,'#e9eef3',14,'center',true);
  if(deadT>1.1){txt(cpAt&&!gFail?t('dead2'):geceAd(geceNo),W/2,VH/2+4,'#c9d3de',6.4,'center');if((zt*2|0)%2)txt(t('tap'),W/2,VH/2+16,'#ffd27a',7,'center');}}}

/* ---------- dokunma ve klavye: ekip geçişi ---------- */
$('screen').addEventListener('pointerdown',e=>{if(mode!=='gece'||!lv||!lv.golge||state!=='play'||!gEkip)return;
 const r=cv.getBoundingClientRect();const x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*VH;
 for(const q of gPortre)if(x>=q.x&&x<=q.x+q.w&&y>=q.y&&y<=q.y+q.h){geceSec(q.i);e.stopPropagation();return;}},true);
addEventListener('keydown',e=>{if(mode!=='gece'||!lv||!lv.golge||!gEkip)return;const m=/^Digit([1-4])$/.exec(e.code);if(m){geceSec(+m[1]-1);e.preventDefault();}
 else if(e.code==='Tab'){geceSec((gAktif+1)%gEkip.length);e.preventDefault();}});

/* ---------- Gece Yolu listesi ---------- */
const KISIM_BAS={1:['Prolog','Prologue'],11:['1. Kısım: Karlı Gece','Part 1: Snowy Night'],71:['2. Kısım: Haliç\'te Soğuk Bir Gün','Part 2: A Cold Day in the Haliç'],131:['3. Kısım: Göğe Biraz Daha Yakın','Part 3: A Bit Closer to Heaven'],193:['Son','Finale']};
function geceListe(){const L=$('selList');if(!L)return;const ac=save.gece.acik;const sonG=Math.min(193,Math.floor((ac-1)/10)+3);
 L.innerHTML='';
 for(let gc=1;gc<=sonG;gc++){if(KISIM_BAS[gc]){const d=document.createElement('div');d.className='imza';d.style.cssText='font-size:13px;margin-top:6px';d.textContent=KISIM_BAS[gc][LANG==='en'?1:0];L.appendChild(d);}
  const n0=(gc-1)*10+1;const satir=document.createElement('div');satir.className='gsat';
  const lab=document.createElement('div');lab.className='glab';lab.textContent=t('g_gece')+' '+gc+' · '+geceYer(Math.min(GECE_SON,n0+1));satir.appendChild(lab);
  const sira=document.createElement('div');sira.className='gsira';
  const son=gc===193?GECE_SON:n0+9;
  for(let n=n0;n<=son;n++){const b=document.createElement('button');b.type='button';b.className='gb'+(n===save.gece.son?' gson':'')+(n%100===0||n===GECE_SON?' gpat':'');
   const y=save.gece.y[n]||0;const tur=geceTur(n);if(geceKilit(n))b.className+=' gtam';
   b.innerHTML=`<i>${TUR_IKON[HIK_N[n]?'hikaye':tur]}</i>${n}<s>${y?'★'.repeat(y):'·'}</s>`;
   b.title=geceAd(n);b.disabled=n>ac;b.setAttribute('aria-label',geceAd(n));
   if(n<=ac)b.addEventListener('click',()=>{gListeScroll=L.scrollTop;tone(660,.05,'square',.04);geceBasla(n);});
   sira.appendChild(b);}
  satir.appendChild(sira);L.appendChild(satir);}
 if(sonG<193){const d=document.createElement('div');d.className='imza';d.style.cssText='opacity:.7;margin:6px 0';d.textContent=t('g_kalan').replace('{k}',GECE_SON-sonG*10);L.appendChild(d);}
 requestAnimationFrame(()=>{if(gListeScroll>=0)L.scrollTop=gListeScroll;else{const s=L.querySelector('.gson');if(s)s.scrollIntoView({block:'center'});}});}
$('selList')&&$('selList').addEventListener('scroll',()=>{gListeScroll=$('selList').scrollTop;},{passive:true});
refreshUI=(f=>function(){f.apply(this,arguments);try{
 $('storyAlt').textContent=t('storyAlt').replace('{c}',save.gece.son+' / '+GECE_SON);
 if(!$('ovSel').hidden)geceListe();}catch(e){}})(refreshUI);
document.querySelector('#ovSel h2')&&(document.querySelector('#ovSel h2').dataset.t='story');

/* ---------- yeni arka planlar ---------- */
BGS.halic={sky:['#04060c','#131a2a','#33304a'],layers:[
 {par:0.05,make(){const r=srand(71);const col='#161d2c';g.fillStyle=col;g.beginPath();g.moveTo(0,190);for(let x=0;x<=LW;x+=8)g.lineTo(x,156-Math.sin(x/LW*TAU)*14-Math.sin(x*0.04)*3);g.lineTo(LW,190);g.closePath();g.fill();
   domeSil(240,146,13,col);minaret(218,146,30,col);minaret(262,146,30,col);minaret(226,148,24,col);minaret(254,148,24,col);domeSil(470,152,8,col);minaret(458,152,20,col);
   for(let i=0;i<220;i++){const x=r()*LW,y=152+r()*34;g.fillStyle=`rgba(255,${195+r()*40|0},130,${0.2+r()*0.5})`;g.fillRect(x,y,0.8,0.8);}
   g.fillStyle=lg(0,186,0,240,['#0a1020','#05080f']);g.fillRect(0,186,LW,54);
   for(let i=0;i<40;i++){const x=r()*LW;g.fillStyle=`rgba(255,200,130,${0.1+r()*0.15})`;g.fillRect(x,190+r()*30,0.8,4+r()*6);}}},
 {par:0.16,make(){const r=srand(73);for(let i=0;i<4;i++){const x=60+i*150+r()*30,h=110+r()*30,c='#1a1f2a';
   ln(x,240,x,240-h,c,4);for(let j=0;j<h;j+=10){ln(x-2,240-j,x+2,240-j-10,c,0.8);}ln(x,240-h,x+70,240-h-4,c,3);ln(x,240-h,x-24,240-h+2,c,3);ln(x+60,240-h-3,x+60,240-h+40,c,0.6);
   circ(x+70,240-h-4,1.4);g.fillStyle='#ff4030';g.fill();glow(x+70,240-h-4,6,'255,70,50',0.5);}
   for(let i=0;i<3;i++){const x=20+i*210,w=150;g.fillStyle='#141820';g.beginPath();g.moveTo(x,220);g.lineTo(x+w,220);g.lineTo(x+w-14,240);g.lineTo(x+14,240);g.closePath();g.fill();g.fillStyle='#1c222c';g.fillRect(x+w*0.6,196,24,24);}}},
 {par:0.27,make(){const r=srand(79);for(let i=0;i<10;i++){const x=i*LW/10,w=58,h=50+r()*30,col=['#2a1c18','#241a18','#2c201a'][i%3];g.fillStyle=col;g.fillRect(x,240-h,w,h);
   for(let k=0;k<4;k++){const ax=x+6+k*13;g.beginPath();g.moveTo(ax,240-h+22);g.lineTo(ax,240-h+12);g.arc(ax+4,240-h+12,4,Math.PI,0);g.lineTo(ax+8,240-h+22);g.closePath();g.fillStyle=r()<0.35?'rgba(255,196,110,.8)':'rgba(8,12,20,.85)';g.fill();}
   g.fillStyle='#e0e8f0';g.fillRect(x-1,240-h-1.2,w+2,1.6);}snowLayer(null,140,17,240);}}]};
BGS.levent={sky:['#03050b','#0d1426','#262c48'],layers:[
 {par:0.05,make(){const r=srand(83);for(let i=0;i<16;i++){const x=i*40+r()*20,w=20+r()*16,h=90+r()*110,col='#121828';g.fillStyle=col;g.fillRect(x,240-h,w,h);
   for(let j=0;j<h/5;j++)for(let k=0;k<w/4;k++)if(r()<0.33){g.fillStyle=`rgba(${r()<0.5?'190,215,255':'255,215,150'},${0.25+r()*0.4})`;g.fillRect(x+1.5+k*4,240-h+3+j*5,2,2.4);}
   circ(x+w/2,240-h-2,1);g.fillStyle='#ff3a2a';g.fill();glow(x+w/2,240-h-2,5,'255,60,40',0.5);}}},
 {par:0.18,make(){const r=srand(89);for(let i=0;i<6;i++){const x=i*110+r()*20,w=70,h=130+r()*60;g.fillStyle=lg(x,0,x+w,0,['#18202e','#22304a','#141a26']);g.fillRect(x,240-h,w,h);
   for(let j=0;j<h;j+=6){g.fillStyle='rgba(120,160,220,.10)';g.fillRect(x,240-h+j,w,0.6);}
   for(let k=0;k<20;k++){g.fillStyle='rgba(200,225,255,.35)';g.fillRect(x+3+r()*(w-6),240-h+4+r()*(h-8),3,2);}}}},
 {par:0.3,make(){g.fillStyle='#10141c';g.fillRect(0,206,LW,34);for(let x=0;x<LW;x+=22){g.fillStyle='#2a3140';g.fillRect(x,200,2,8);circ(x+1,199,1.2);g.fillStyle='rgba(255,220,160,.9)';g.fill();glow(x+1,200,8,'255,210,150',0.3);}
   g.fillStyle='#e0e8f0';g.fillRect(0,205,LW,1.4);snowLayer(null,120,23,240);}}]};
BGS.eski={sky:['#0a0806','#1e1812','#3e3024'],layers:[
 {par:0.05,make(){const r=srand(97);const col='#221c16';g.fillStyle=col;g.beginPath();g.moveTo(0,190);for(let x=0;x<=LW;x+=8)g.lineTo(x,160-Math.sin(x/LW*TAU*1.5)*10);g.lineTo(LW,190);g.closePath();g.fill();
   domeSil(140,154,11,col);minaret(122,154,28,col);minaret(158,154,28,col);domeSil(380,158,8,col);minaret(368,158,22,col);
   for(let i=0;i<70;i++){const x=r()*LW,y=158+r()*28;g.fillStyle=`rgba(255,180,90,${0.2+r()*0.4})`;g.fillRect(x,y,0.8,0.8);}
   g.fillStyle=lg(0,186,0,240,['#1a140e','#0a0806']);g.fillRect(0,186,LW,54);
   // demirli savaş gemileri (silüet)
   for(const sx of[60,300,520]){const c='#16120e';g.fillStyle=c;g.beginPath();g.moveTo(sx,196);g.lineTo(sx+90,196);g.lineTo(sx+82,204);g.lineTo(sx+6,204);g.closePath();g.fill();
    g.fillRect(sx+30,186,26,10);g.fillRect(sx+36,172,5,14);g.fillRect(sx+46,174,5,12);ln(sx+20,196,sx+20,168,c,0.8);ln(sx+70,196,sx+70,170,c,0.8);
    circ(sx+20,168,0.8);g.fillStyle='rgba(255,200,120,.7)';g.fill();}}},
 {par:0.24,make(){const r=srand(101);for(let i=0;i<9;i++){const x=i*72+r()*10;woodHouse(x,240,56,60+r()*30,['#3a2a1e','#42301e','#2e2216'][i%3],r,0.35,true);}snowLayer(null,120,29,240);}}]};

/* ---------- HUD yeri: mola düğmesi için sağ üst boşluk ---------- */
/* ---------- mola düğmesi (Emre'nin kuralı G128): oyun sırasında her zaman görünür ---------- */
on('bMola',()=>toggleMenu(true));
setInterval(()=>{const b=$('bMola');if(!b)return;const goster=!!lv&&(state==='play'||state==='dead'||state==='comic')&&!uiPaused();if(b.hidden===goster)b.hidden=!goster;},200);

/* ---------- 1.2: Tünel treni ---------- */
const TREN_BOY=300,TREN_HIZ=300;
function trenTick(T,dt){T.t-=dt;
 if(T.t<=T.uyari&&T.t>0&&!T.korna){T.korna=true;SFX.siren();toast(LANG==='en'?'Train coming!':'Tren geliyor!');}
 if(T.t<=0){if(T.x<-1000)T.x=T.x1+TREN_BOY/2+40;T.x-=TREN_HIZ*dt;shake=Math.max(shake,Math.abs(T.x-pl.x)<220?1.6:0);
  if(T.x<T.x0-TREN_BOY/2-60){T.x=-9999;T.t=T.per;T.korna=false;}
  const sol=T.x-TREN_BOY/2,sag=T.x+TREN_BOY/2;
  const raydaMi=o=>o.y>=T.y-3&&o.x>sol-4&&o.x<sag+4;
  if(pl&&pl.hp>0&&state==='play'&&raydaMi(pl)&&!pl.trenT){pl.trenT=1;oyuncuVur(45,-1);pl.vx=-160;pl.vy=-260;pl.onGround=false;}
  for(const e of ents)if(!e.dead&&raydaMi(e)){e.hp=0;e.dead=true;e.deadT=0;e.vx=-220;e.vy=-200;e.st='dead';geceOldu(e);SFX.vurus();yazi(e.x,e.y-34,LANG==='en'?'Train!':'Tren!','#ffd27a');}}
 if(pl&&pl.trenT){pl.trenT-=dt;if(pl.trenT<=0)pl.trenT=0;}}
/* ---------- 1.3: vinçte asılı sandık ---------- */
function geceMermi(m){if(mode!=='gece'||!lv||!lv.aski)return false;
 for(const A of lv.aski){if(A.dus||A.indi)continue;if(Math.abs(m.x-A.x)<3.5&&m.y>A.ipY&&m.y<A.yy-12){A.dus=true;A.vy=0;SFX.sekme();slowOn=true;setTimeout(()=>{if(slowOn&&!pl.dive)slowOn=false;},900);return true;}}
 return false;}
function askiTick(A,dt){if(!A.dus||A.indi){if(!A.dus)A.yy=A.y+Math.sin(zt*1.3+A.x)*1.2;return;}
 A.vy=Math.min(A.vy+900*dt,520);A.yy+=A.vy*dt;
 const tx=Math.floor(A.x/T);let zemin=null;for(let ty=Math.floor((A.yy-2)/T);ty<lv.h;ty++){if(tile(tx,ty)==='#'){zemin=ty*T;break;}}
 for(const e of ents)if(!e.dead&&Math.abs(e.x-A.x)<16&&A.yy>e.y-28&&A.yy<e.y+4){e.hp=0;e.dead=true;e.deadT=0;e.vx=Math.sign(e.x-A.x||1)*90;e.vy=-120;e.st='dead';geceOldu(e);yazi(e.x,e.y-34,'+','#ffd27a');}
 if(zemin!==null&&A.yy>=zemin){A.yy=zemin;A.indi=true;const ty=zemin/T;F(lv,tx-1,ty-2,tx,ty-1,'#','ahsap');shake=Math.max(shake,6);SFX.pompali(0.9);toz(A.x,A.yy,14,'kar');
  if(pl&&Math.abs(pl.x-A.x)<16&&pl.y>zemin-34)pl.y=zemin-32;}}
Object.assign(TIPS.tr,{tren:'<b>Tren:</b> raylardan her birkaç saniyede bir tren geçer. Kırmızı ışık yanınca raydan çık: iskeleye, nişe ya da perona. Raydaki adamları tren süpürür.',
 aski:'<b>Vinç:</b> sandığın ipini vur. Altındakilerin üstüne düşer, sonra üstüne çıkıp raflara atlayabilirsin.'});
Object.assign(TIPS.en,{tren:'<b>Train:</b> a train runs along the tracks every few seconds. When the red light comes on, get off the rails: onto the gantry, into a niche or back to the platform. The train sweeps away anyone left on the tracks.',
 aski:'<b>Crane:</b> shoot the rope. The crate drops on whoever is below, then you can climb on it and jump to the shelves.'});
TIP_ORDER.push('tren','aski');
const _drawDeco2=drawDeco;
drawDeco=function(d,t){
 if(d.k==='tren'){const T=d.T;if(T.x<-1000)return;g.save();g.scale(-1,1);for(let i=-1;i<=1;i++)drawVagon(-(T.x+i*100),T.y,t);g.restore();
  glow(T.x-TREN_BOY/2,T.y-20,60,'255,240,200',0.7);return;}
 if(d.k==='trenIsik'){const T=d.T;const yan=T.t<=T.uyari&&(zt*4|0)%2;rrect(d.x-3,d.y-6,6,12,1.5);fs('#1a1a1a',OL,0.4);circ(d.x,d.y-2.5,1.8);g.fillStyle=yan?'#ff3a2a':'#3a0e0a';g.fill();circ(d.x,d.y+2.5,1.8);g.fillStyle=!yan&&T.t>T.uyari?'#3aff6a':'#0e2a14';g.fill();if(yan)glow(d.x,d.y-2.5,14,'255,60,40',0.8);return;}
 if(d.k==='aski'){const A=d.A,x=A.x,y=A.yy;if(!A.dus)ln(x,A.ipY,x,y-12,'#8a7a5a',0.9);else if(!A.indi)ln(x,A.ipY,x,A.ipY+10,'#8a7a5a',0.9);
  rrect(x-4,A.ipY-2,8,4,1);fs('#3a3e46',OL,0.4);
  rrect(x-14,y-12-14,28,26,1.5);fs(lg(0,y-26,0,y,['#7a5a34','#4a3218']),OL,0.5);ln(x-14,y-13,x+14,y-13,'rgba(0,0,0,.45)',0.7);ln(x-13,y-25,x+13,y-1,'rgba(0,0,0,.35)',0.7);ln(x-13,y-1,x+13,y-25,'rgba(0,0,0,.35)',0.7);
  if(!A.indi)ln(x,y-26,x,y-12-14,'#8a7a5a',0.9);return;}
 _drawDeco2(d,t);};
