/* =====================================================================
   AYAZ — GECE YOLU: 1923 bölüm (Senaryo Kitabı, "1923 Bölüm: Dört Ustanın Dersi")
   Ritim: her gece 10 bölüm → Devriye, Devriye, Operasyon, Devriye, Gölge Birliği,
   Devriye, Devriye, Operasyon, Gölge Birliği, özel (hikâye / kâbus / kovalama / patron).
   Bölüm numarasıyla tohumlanır: 47. bölüm herkes için 47. bölümdür.
   ===================================================================== */
'use strict';
const GECE_SON=1923,GECE_UCRETSIZ=38; // 38 kuralı (Emre, 19 Aralık 2026; evren kitabı 15, Gelişim Defteri G146)

/* ---------- hikâye bölümleri (kitaptaki 26 bölüm) ---------- */
const HIK=[
 {k:'P',  n:10,  tr:'Bir Kar Gecesi',en:'A Snowy Night',el:'P'},
 {k:'1.1',n:110, tr:'Tünel',en:'The Tünel',el:'1.1'},
 {k:'1.2',n:180, tr:'Peronlar',en:'The Platforms',tur:'devriye',bg:'tunel',ic:true,pompali:true,el:'1.2',
  a:['Rüstem\'in adamları Tünel hattına yayılmıştı. Selim\'in kanı daha kurumamıştı.','Rüstem\'s men had spread along the Tünel line. Selim\'s blood had not yet dried.'],
  z:['Peronun sonunda bir sandık etiketi buldum: Karaköy, antrepo 7.','At the end of the platform I found a crate label: Karaköy, warehouse 7.']},
 {k:'1.3',n:260, tr:'Antrepo',en:'The Warehouse',tur:'devriye',bg:'karakoy',ic:true,el:'1.3',
  a:['Antrepo 7. Kar sandıklarla geliyordu, liman suyu kadar soğuk.','Warehouse 7. Kar came in crates, as cold as the harbour water.'],
  z:['Ferhat arka kapıdan kaçtı. Çatılara doğru koşuyordu.','Ferhat ran out the back door, heading for the rooftops.']},
 {k:'1.4',n:330, tr:'Galata Damları',en:'Galata Rooftops',tur:'kovalama',bg:'galata',kacak:'Ferhat',
  a:['Ferhat\'ın topallığı damlarda bile belli oluyordu. Ama hızlıydı.','Ferhat\'s limp showed even on the rooftops. But he was fast.'],
  z:['"Kulüp," dedi Ferhat soluk soluğa. "Rüstem kulüpte."','"The club," Ferhat gasped. "Rüstem is at the club."']},
 {k:'1.5',n:410, tr:'Pasaj',en:'The Arcade',tur:'operasyon',bg:'karakoy',hedef:'Ferhat',
  a:['Ferhat eski bir pasajın otelinde saklanıyordu. Bu kez sessiz gitmeliydim.','Ferhat was hiding in an old arcade hotel. This time I had to go quietly.'],
  z:['Kelepçeyi taktığımda Rüstem\'in kulübünün adını ikinci kez söyledi.','When the cuffs clicked, he said the name of Rüstem\'s club a second time.']},
 {k:'1.6',n:480, tr:'Komando I',en:'Commando I',tur:'golge',yil:1920,
  a:['1920. Karlı bir gece. İşgal hastanesinin bodrumunda bir şeyler deneniyordu.','1920. A snowy night. Something was being tested in the cellar of the occupied hospital.'],
  z:['Sandıklar kayığa yüklendi. Kayıtların bir kısmı kayboldu.','The crates were loaded on the boat. Part of the records went missing.']},
 {k:'1.7',n:560, tr:'Kulüp',en:'The Club',tur:'devriye',bg:'karakoy',ic:true,
  a:['Kulübün müziği kar sesini bastırıyordu. Sahnede kimse dans etmiyordu.','The club\'s music drowned out the snow. Nobody was dancing on stage.'],
  z:['Rüstem mahzene inip kapıyı kilitledi.','Rüstem went down to the cellar and locked the door.']},
 {k:'1.8',n:690, tr:'Rüstem',en:'Rüstem',tur:'patron',bg:'tunel',ic:true,patron:'Rüstem',
  a:['Mahzende fıçılar, siperler ve Rüstem.','Barrels, cover and Rüstem in the cellar.'],
  z:['Rüstem düştü. Cebinden Haliç tersanesinin bir makbuzu çıktı: Demirhan.','Rüstem fell. From his pocket came a receipt from the Haliç shipyard: Demirhan.']},
 {k:'2.1',n:710, tr:'Kasımpaşa Sabahı',en:'Kasımpaşa Morning',tur:'operasyon',bg:'halic',polis:true,
  a:['Sabah oldu ama kar dinmedi. Komiser Bora\'nın ekibi her köşedeydi. Polise silah çekmeyecektim.','Morning came but the snow didn\'t stop. Commissioner Bora\'s team was on every corner. I would not draw on the police.'],
  z:['Ara sokaktan çıktım. Bora beni görmedi, ama izimi buldu.','I slipped out through the back street. Bora didn\'t see me, but he found my tracks.']},
 {k:'2.2',n:780, tr:'Lokanta',en:'The Tavern',tur:'devriye',bg:'halic',ic:true,
  a:['Demirhan Ağa buluşmayı eski bir meyhanede istemişti. Tuzaktı.','Demirhan Ağa wanted to meet at an old tavern. It was a trap.'],
  z:['Kapıda bir kadın sigara içiyordu. Adı Leyla\'ydı. Gözü bende değil, kapıdaydı.','A woman smoked by the door. Her name was Leyla. Her eyes weren\'t on me, but on the door.']},
 {k:'2.3',n:860, tr:'Tersane',en:'The Shipyard',tur:'devriye',bg:'halic',nisanci:true,
  a:['Haliç tersanesi. Vinçlerin tepesinde nişancılar.','The Haliç shipyard. Snipers on top of the cranes.'],
  z:['Yük gemisinin ambarı açıktı. Kar sandıkları içerideydi.','The cargo ship\'s hold was open. The crates of Kar were inside.']},
 {k:'2.4',n:930, tr:'Gemi',en:'The Ship',tur:'devriye',bg:'halic',ic:true,
  a:['Ambarın dibine indim. Gemi suya oturmuştu, ben de.','I went down to the bottom of the hold. The ship sat low in the water, so did I.'],
  z:['Ambar ateş aldı. Gemi Haliç\'in dibine yavaşça oturdu.','The hold caught fire. The ship slowly settled to the bottom of the Haliç.']},
 {k:'2.5',n:1010,tr:'Leyla',en:'Leyla',tur:'operasyon',bg:'halic',hedef:'Leyla\'nın peşindeki adam',
  a:['Fener\'de terk edilmiş bir yalı. Leyla beni bekliyordu, ya da öyle sandım.','An abandoned yalı in Fener. Leyla was waiting for me, or so I thought.'],
  z:['Sonra bir bardak su uzattı. Su değildi.','Then she handed me a glass of water. It wasn\'t water.']},
 {k:'2.6',n:1080,tr:'Kâbus',en:'Nightmare',tur:'kabus',
  a:['Üsküdar\'daki ev. Kar içeri yağıyordu.','The house in Üsküdar. The snow was falling indoors.'],
  z:['Uyandığımda bileklerimde zincir vardı.','When I woke up there were chains on my wrists.']},
 {k:'2.7',n:1160,tr:'Komando II',en:'Commando II',tur:'golge',yil:1921,
  a:['1921. Karakol dağılmıştı ama iş bitmemişti. Felah Grubu aynı hastanenin bodrumuna indi.','1921. Karakol had been dissolved but the work was not done. The Felah Group went down to the same hospital cellar.'],
  z:['Formülün ilk kayıtları bir telgraf kutusunda Anadolu\'ya gitti.','The first records of the formula left for Anatolia inside a telegraph box.']},
 {k:'2.8',n:1230,tr:'Kaçış',en:'Escape',tur:'operasyon',bg:'halic',ic:true,silahsiz:true,
  a:['Köşkün bodrumu. Zincir gevşekti; biri gevşetmişti.','The cellar of the mansion. The chain was loose; someone had loosened it.'],
  z:['Merdivenin başında Leyla\'nın eşarbı asılıydı. Yol gösteriyordu.','Leyla\'s scarf hung at the top of the stairs. It was showing me the way.']},
 {k:'2.9',n:1290,tr:'Demirhan Ağa',en:'Demirhan Ağa',tur:'patron',bg:'halic',patron:'Demirhan Ağa',
  a:['Ayvansaray\'da köşk. Demirhan Ağa iki kat yukarıda bekliyordu.','The mansion in Ayvansaray. Demirhan Ağa waited two floors up.'],
  z:['Demirhan yere düşerken bile gülümsedi. "Sen beni değil," dedi, "onun çocuklarını vurdun."','Demirhan smiled even as he fell. "You didn\'t shoot me," he said, "you shot her children."']},
 {k:'3.1',n:1310,tr:'İhsan Bey',en:'İhsan Bey',tur:'devriye',bg:'levent',ic:true,
  a:['Nişantaşı\'nda bir kulüp. İhsan Bey, Kar\'ın 1920\'lere uzanan kökünü anlattı.','A club in Nişantaşı. İhsan Bey told me the roots of Kar, reaching back to the 1920s.'],
  z:['Kulübü bastılar. İhsan Bey arka kapıdan bana bir adres verdi: Dudullu.','They raided the club. İhsan Bey gave me an address at the back door: Dudullu.']},
 {k:'3.2',n:1410,tr:'Çelik Fabrika',en:'Steel Factory',tur:'devriye',bg:'levent',ic:true,
  a:['Dudullu\'da holdingin tesisi. Kar\'ın üretim hattı.','The holding\'s plant in Dudullu. The Kar production line.'],
  z:['Hattı durdurdum. Kazanlar soğudu.','I shut the line down. The boilers went cold.']},
 {k:'3.3',n:1510,tr:'Komando III',en:'Commando III',tur:'golge',yil:1922,
  a:['1922. Mim Mim Grubu formülü yakmaya karar verdi.','1922. The Mim Mim Group decided to burn the formula.'],
  z:['Formül yandı. Ama bir kopya o gece bir vapurla İstanbul\'dan çıktı.','The formula burned. But that night a copy left Istanbul on a ferry.']},
 {k:'3.4',n:1610,tr:'Leyla\'nın Sonu',en:'Leyla\'s End',tur:'devriye',bg:'levent',ic:true,
  a:['Maslak\'ta bir otopark. Leyla bu kez gerçekten benim tarafımdaydı.','A car park in Maslak. This time Leyla was really on my side.'],
  z:['Leyla beni kurtarırken vuruldu. Kar, otoparkın girişine kadar yağıyordu.','Leyla was hit while saving me. The snow fell all the way to the car park entrance.']},
 {k:'3.5',n:1710,tr:'Kule Lobisi',en:'Tower Lobby',tur:'devriye',bg:'levent',ic:true,
  a:['Levent\'teki cam kule. Lobide bir ordu kadar güvenlik.','The glass tower in Levent. An army\'s worth of security in the lobby.'],
  z:['Asansörün önünde Komiser Bora vardı. Silahını indirdi. "Gördüm," dedi.','Commissioner Bora stood at the lift. He lowered his gun. "I\'ve seen it," he said.']},
 {k:'3.6',n:1810,tr:'Kat Kat',en:'Floor by Floor',tur:'devriye',bg:'levent',dikey:true,
  a:['Ofis katları, asansör boşluğu ve camın dışında kar fırtınası.','Office floors, the lift shaft and a snowstorm outside the glass.'],
  z:['Çatıdan helikopter sesi geliyordu.','The sound of a helicopter came from the roof.']},
 {k:'3.7',n:1920,tr:'Çatı',en:'The Roof',tur:'patron',bg:'levent',patron:'Nevra Akalın\'ın koruması',
  a:['Gökdelenin çatısı. Helikopter kalkmak üzereydi.','The roof of the skyscraper. The helicopter was about to take off.'],
  z:['Helikopter kalkmadı. Nevra Akalın\'ın çantasındaki belgeler kara düştü.','The helicopter never took off. The papers in Nevra Akalın\'s bag fell into the snow.']},
 {k:'E',  n:1923,tr:'Sabah, Boğaz',en:'Morning, the Bosphorus',tur:'final',
  a:['Sabah. Boğaz.','Morning. The Bosphorus.'],
  z:['Kar dinmişti. Belgenin altında bir imza vardı, adı yoktu. Bazı insanlar tarihe adını değil, işini bırakır.','The snow had stopped. There was a signature at the bottom of the page, but no name. Some people leave history their work, not their name.']}];
const HIK_N={};HIK.forEach(h=>HIK_N[h.n]=h);

/* ---------- patronlar (her 100. bölüm, kurgu lakaplar) ---------- */
const PATRON=['Kör Necmi','Topal Haşmet','Kasap Rıfkı','Çakal Selami','Kara Sedat','Zehir Nuri','Bıçkın Ziya','Çolak Hayri','Kel Rıza','Demir Yaşar',
 'Paşa Tevfik','Kurt Celal','Sessiz Kemal','Tilki Fikret','Kanarya Sabri','Kumarbaz Nazmi','Gözlüklü Fehmi','Buz Erol','Sarı Cevdet'];

/* ---------- semtler ---------- */
const SEMT=[
 {son:100, bg:'uskudar',ad:['Üsküdar','Kuzguncuk','Salacak'],mat:'kaldirim',ev:'ahsap',dus:'serseri'},
 {son:700, bg:'karakoy',bg2:'galata',ad:['Karaköy','Galata','Tophane','Beyoğlu'],mat:'kaldirim',ev:'tugla',dus:'serseri'},
 {son:1300,bg:'halic',ad:['Kasımpaşa','Fener','Balat','Ayvansaray'],mat:'tas',ev:'tugla',dus:'serseri'},
 {son:1922,bg:'levent',ad:['Nişantaşı','Levent','Maslak','Dudullu'],mat:'beton',ev:'beton',dus:'koruma'},
 {son:1923,bg:'uskudar',ad:['Boğaz'],mat:'kaldirim',ev:'ahsap',dus:'serseri'}];
const GOLGE_YER=['Sirkeci rıhtımı','Tophane depoları','Salıpazarı iskelesi','Haydarpaşa','Kadıköy iskelesi','Kartal kıyısı'];
const GOLGE_YER_EN=['Sirkeci quay','Tophane depots','Salıpazarı pier','Haydarpaşa','Kadıköy pier','Kartal shore'];
function geceKisim(n){return n<=100?0:n<=700?1:n<=1300?2:n<=1922?3:4;}
function geceSemt(n){return SEMT[geceKisim(n)];}
function geceYil(n){return n<=100?1919:n<=700?1920:n<=1300?1921:n<1922?(n<1650?1922:1923):1923;}

/* ---------- bölüm türü ---------- */
function geceTur(n){
 if(n===1923)return 'final';if(n===1922)return 'golge';if(n===1921)return 'devriye';
 const h=HIK_N[n];if(h)return h.tur||'hikaye';
 const r=n%10;
 if(r===0){if(n%100===0)return 'patron';if(n%100===50)return 'kabus';return 'kovalama';}
 return['','devriye','devriye','operasyon','devriye','golge','devriye','devriye','operasyon','golge'][r];}
const TUR_AD={tr:{devriye:'Devriye',operasyon:'Operasyon',golge:'Gölge Birliği',patron:'Patron',kabus:'Kâbus',kovalama:'Kovalama',final:'1923',hikaye:'Hikâye'},
 en:{devriye:'Patrol',operasyon:'Operation',golge:'Shadow Unit',patron:'Boss',kabus:'Nightmare',kovalama:'Chase',final:'1923',hikaye:'Story'}};
function geceYer(n){const tur=geceTur(n);if(tur==='golge'){const i=(n*7)%GOLGE_YER.length;return (LANG==='en'?GOLGE_YER_EN:GOLGE_YER)[i]+' · '+geceYil(n);}
 const S=geceSemt(n);return S.ad[Math.floor((n-1)/10)%S.ad.length];}
function geceAd(n){const h=HIK_N[n];const tur=geceTur(n);
 const bas=(LANG==='en'?'Chapter ':'Bölüm ')+n;
 if(h)return bas+' · '+(LANG==='en'?h.en:h.tr);
 return bas+' · '+TUR_AD[LANG][tur]+' · '+geceYer(n);}
const TUR_IKON={devriye:'▸',operasyon:'◉',golge:'☾',patron:'♛',kabus:'✶',kovalama:'»',final:'★',hikaye:'✎'};

/* ---------- üreteç yardımcıları ---------- */
function G_r(n,k){return srand(n*7919+k*104729+17);}
function gAralik(r,a,b){return a+Math.floor(r()*(b-a+1));}
function gSec(r,l){return l[Math.floor(r()*l.length)];}
// zemin sütunu: x..x+w-1 sütunlarını fy'den dibe kadar doldur
function gZemin(L,x,w,fy,m){F(L,x,fy,x+w-1,L.h-1,'#',m);}
function gIsik(L,x,y,renk,r=84,ek){L.lights.push(Object.assign({x,y,r,renk:renk||'255,214,160'},ek||{}));}
function gLamba(L,tx,fy,kp){L.deco.push({k:'lamba',x:px(tx),y:py(fy),kp});gIsik(L,px(tx)+6,py(fy)-48,'255,214,150',90,{koni:true});}

/* ---------- ana üreteç ---------- */
function geceKur(n){const h=HIK_N[n];
 if(h&&h.el==='P'){const L=bolumP();L.geceN=n;L.tur='hikaye';return L;}
 if(h&&h.el==='1.1'){const L=bolum11();L.geceN=n;L.tur='hikaye';return L;}
 const tur=geceTur(n);const r=G_r(n,1);
 let L;
 if(h&&h.el==='1.2')L=bolum12();else if(h&&h.el==='1.3')L=bolum13();
 else if(tur==='golge')L=uretGolge(n,r,h);
 else if(tur==='patron')L=uretPatron(n,r,h);
 else if(tur==='kovalama')L=uretKovalama(n,r,h);
 else if(tur==='kabus')L=uretKabus(n,r,h);
 else if(tur==='final')L=uretFinal(n,r,h);
 else L=uretDevriye(n,r,h,tur==='operasyon');
 gYerlestir(L);
 L.geceN=n;L.tur=tur;if(h){L.hik=h;L.comicBas=h.a?'GH'+h.k+'a':null;L.comicSon=h.z?'GH'+h.k+'z':null;}
 return L;}

/* kişi ve eşyalar duvarın içine düşmesin: ayak hizası boş olana dek yukarı */
function gKirp(L,w){L.w=w;L.g=L.g.map(r=>r.slice(0,w));}
function gYerlestir(L){const bos=(x,y)=>y<1||y>=L.h||x<0||x>=L.w||L.g[y][x]!=='#';
 for(const e of L.ents){let k=0;while(k<12&&(!bos(e.x,e.y-1)||!bos(e.x,e.y-2))){e.y--;k++;}}
 for(const it of L.items){const tx=Math.floor(it.x/T);let ty=Math.round(it.y/T),k=0;while(k<12&&!bos(tx,ty-1)){ty--;k++;}it.y=py(ty);}}

/* ---------- Devriye (Darkwing Duck) ve Operasyon (Hitman) ---------- */
function uretDevriye(n,r,h,gizli){
 const S=geceSemt(n);const kis=geceKisim(n);const zor=Math.min(1,n/1600);
 const ic=h&&h.ic;let bg=(h&&h.bg)||(kis===1&&(Math.floor(n/10)%2)?S.bg2:S.bg);if(ic&&!h.bg)bg='tunel';
 const uzun=gizli?gAralik(r,150,190):gAralik(r,130,170)+Math.floor(zor*40);
 const L=Lv(uzun+60,24,{id:'G'+n,bg,dis:!(ic&&bg==='tunel'),karanlik:gizli?'rgba(4,7,18,.74)':'rgba(6,9,20,.68)',ufuk:224,muzik:gizli?'operasyon':(kis>=2?'tunel':'serbest'),mat:S.mat,baslangic:[3,16]});
 L.gizli=!!gizli;if(h&&h.silahsiz)L.silahsiz=true;if(h&&h.polis)L.polis=true;
 let x=0,fy=16;const MIN=9,MAX=19;
 gZemin(L,0,8,fy,S.mat);gLamba(L,2,fy,true);x=8;
 const oneriler=['duz','duz','basamak','cati','ikikat','bosluk','kanca','ic','merdiven'];
 let sonKp=0,dusmanSay=0;const kapi=[];
 const dusmanKoy=(tx,ty,ust)=>{if(tx<24)return;if(n<3&&dusmanSay>=3+n)return;let kind=S.dus;
  if(r()<0.08+zor*0.3)kind='kabadayi';if(h&&h.nisanci&&r()<0.5)kind='nisanci';
  L.ents.push({t:kind,x:tx,y:ty,v:gAralik(r,0,2),devriye:gizli?gAralik(r,3,6):0});dusmanSay++;};
 while(x<uzun){let tip=gSec(r,oneriler);
  if(n<4&&(tip==='kanca'||tip==='bosluk'))tip='duz';
  if(n<8&&tip==='kanca')tip='cati';
  if(gizli&&(tip==='bosluk'||tip==='kanca'))tip='ic';
  if(h&&h.ic&&r()<0.5)tip='ic';
  const w=gAralik(r,9,16);
  if(tip==='duz'){gZemin(L,x,w,fy,S.mat);
   if(r()<0.5){const tx=x+gAralik(r,2,w-3);L.deco.push({k:gSec(r,['araba','kasa','pano']),x:px(tx),y:py(fy),c:gSec(r,['#2a3444','#3a2a2a','#2a3a2e']),w:56,h:17,i:gAralik(r,0,25)});
    const son=L.deco[L.deco.length-1];if(son.k==='pano'){son.y=py(fy)-44;son.x=px(tx)-20;}}
   if(r()<0.6)gLamba(L,x+gAralik(r,1,w-2),fy);
   if(r()<0.55+zor*0.3)dusmanKoy(x+gAralik(r,3,w-2),fy);
   if(L.dis&&r()<0.25)L.deco.push({k:'kedi',x:px(x+4),y:py(fy)});
   x+=w;}
  else if(tip==='basamak'){let d=gAralik(r,-4,3);if(d===0)d=2;let nf=Math.max(MIN,Math.min(MAX,fy-d));
   const sw=gAralik(r,2,3);gZemin(L,x,sw,fy,S.mat);x+=sw;fy=nf;gZemin(L,x,w,fy,S.mat);
   if(r()<0.6)dusmanKoy(x+gAralik(r,2,w-2),fy);x+=w;}
  else if(tip==='bosluk'){const gw=gAralik(r,2,3);x+=gw; // ölümcül boşluk, en çok 3
   const nf=Math.max(MIN,Math.min(MAX,fy+gAralik(r,-1,2)));fy=nf;gZemin(L,x,w,fy,S.mat);if(r()<0.5)dusmanKoy(x+w-2,fy);x+=w;}
  else if(tip==='kanca'){gZemin(L,x,2,fy,S.mat);x+=2;const gw=gAralik(r,5,7);
   F(L,x-1,fy-6,x+gw,fy-6,'o');x+=gw;gZemin(L,x,w,fy,S.mat);L.tips.push({x:x-gw-3,k:'kanca'});x+=w;}
  else if(tip==='cati'){gZemin(L,x,w,fy,S.mat);const bw=gAralik(r,4,Math.min(8,w-3)),bx=x+gAralik(r,1,w-bw-1),bh=gAralik(r,2,3);
   F(L,bx,fy-bh,bx+bw-1,fy-1,'#',S.ev==='ahsap'?'ahsap':'cati');
   const pw=gAralik(r,3,5),pxs=Math.max(x,bx-pw-1);F(L,pxs,fy-bh-3,pxs+pw-1,fy-bh-3,'=');
   if(r()<0.7)dusmanKoy(bx+Math.floor(bw/2),fy-bh);
   L.items.push(r()<0.5?{k:'cay',x:px(pxs+1),y:py(fy-bh-3)}:{k:'cay',x:px(bx+1),y:py(fy-bh)});
   L.tips.push({x:bx-2,k:'tutun'});x+=w;}
  else if(tip==='ikikat'){const ww=Math.max(w,12);gZemin(L,x,ww,fy,'karo');
   if(fy-9>=1){F(L,x,fy-9,x+ww-1,fy-8,'#',S.ev);L.rooms.push([x,fy-7,x+ww-1,fy-1,gSec(r,['kagit','sade','karo'])]);}
   F(L,x+1,fy-4,x+ww-2,fy-4,'=');F(L,x+ww-2,fy-4,x+ww-2,fy-1,'H');
   for(let lx=x+2;lx<x+ww;lx+=5)gIsik(L,px(lx),py(fy-7)+2,'255,214,160',70,{sallan:(lx%2)===0});
   dusmanKoy(x+gAralik(r,2,ww-4),fy-4);if(r()<0.6)dusmanKoy(x+gAralik(r,2,ww-4),fy);
   L.tips.push({x:x+ww-4,k:'merdiven'});x+=ww;}
  else if(tip==='ic'){const ww=Math.max(w,14);gZemin(L,x,ww,fy,'karo');
   if(fy-8>=1){F(L,x,fy-8,x+ww-1,fy-7,'#',S.ev);L.rooms.push([x,fy-6,x+ww-1,fy-1,gSec(r,['kagit','sade','beton','mutfak'])]);}
   for(let lx=x+2;lx<x+ww;lx+=6)gIsik(L,px(lx),py(fy-6)+2,'255,214,160',70,{titre:r()<0.2});
   L.deco.push({k:gSec(r,['masa','koltuk','abajur','cerceve']),x:px(x+gAralik(r,2,ww-3)),y:py(fy)-(r()<0.3?40:0)});
   if(r()<0.5)F(L,x+gAralik(r,3,ww-4),fy-1,x+gAralik(r,3,ww-4),fy-1,'#','ahsap'); // siper
   dusmanKoy(x+gAralik(r,3,ww-2),fy);if(r()<0.4+zor*0.3)dusmanKoy(x+gAralik(r,3,ww-2),fy);x+=ww;}
  else if(tip==='merdiven'){gZemin(L,x,3,fy,S.mat);const up=gAralik(r,4,5);const nf=fy-up;
   if(nf>=MIN){F(L,x+3,nf,x+5,fy-1,'#',S.ev);gZemin(L,x+3,3,fy,S.mat);F(L,x+2,nf,x+2,fy-1,'H');fy=nf;x+=6;gZemin(L,x,w,fy,S.mat);L.tips.push({x:x-6,k:'merdiven'});if(r()<0.5)dusmanKoy(x+gAralik(r,2,w-2),fy);x+=w;}
   else{gZemin(L,x+3,w,fy,S.mat);x+=3+w;}}
  // kontrol noktası
  if(x-sonKp>45&&!gizli){gLamba(L,x-2,fy,true);L.cps.push({x:x-2,y:fy});sonKp=x;}
  if(r()<0.18)L.items.push({k:'cay',x:px(x-3),y:py(fy)});
  if(n>=20&&r()<0.06+zor*0.05)L.items.push({k:'fisek',x:px(x-4),y:py(fy)});}
 // son: düz zemin ve kapı
 gZemin(L,x,12,fy,S.mat);gLamba(L,x+2,fy);
 L.deco.push({k:'kapi',x:px(x+8),y:py(fy)});L.cikis={x:px(x+8),y:py(fy)};
 F(L,x+11,0,x+11,L.h-1,'#',S.ev);x+=12;gKirp(L,x);
 if(h&&h.pompali||(!gizli&&n%20===12))L.items.push({k:'pompali',x:px(20),y:py(16)});
 // arka plan panosu (yalnız Mr. Anduv!)
 for(let i=0;i<Math.floor(uzun/60);i++){const tx=20+i*60+gAralik(r,0,20);if(tx<uzun-10)L.deco.push({k:'pano',x:px(tx),y:py(8),w:60,h:18,i:(n+i*5)%26,uzak:true});}
 // Operasyon: hedef, siviller, kılık
 if(gizli)operasyonKur(L,n,r,h,uzun);
 // kâr yağışı: içeride yok; Devriye'de ilk bölümlerde rehber
 return L;}

/* Operasyon: nöbetçiler devriyede, hedef ortalarda, siviller kalabalık, kılık bir yerde */
function operasyonKur(L,n,r,h,uzun){
 const zeminli=tx=>{let ty=L.h-1;if(L.g[ty][tx]!=='#')return -1;while(ty>2&&L.g[ty-1][tx]==='#')ty--;return L.g[ty-1][tx]==='.'&&L.g[ty-2][tx]==='.'&&L.g[ty-3][tx]!=='H'?ty:-1;};
 const yer=(a,b)=>{for(let k=0;k<30;k++){const tx=gAralik(r,a,b);const ty=zeminli(tx);if(ty>0)return[tx,ty];}return[a,16];};
 if(L.polis){ // 2.1: polis devriyeleri, hedef yok, kimseye ateş edilmez
  L.silahsiz=true;L.ents=L.ents.map(e=>Object.assign(e,{t:'polis'}));L.amac='kacis';return;}
 L.amac=L.silahsiz?'kacis':'hedef';
 if(!L.silahsiz){const [hx,hy]=yer(Math.floor(uzun*0.55),Math.floor(uzun*0.8));L.ents.push({t:'hedef',x:hx,y:hy,v:n%3,ad:h&&h.hedef});
  // iki koruma hedefin yanında
  for(const d of[-3,3]){const tx=hx+d;const ty=zeminli(tx);if(ty>0)L.ents.push({t:geceSemt(n).dus,x:tx,y:ty,v:1,devriye:2});}}
 const sivilSay=L.silahsiz?0:gAralik(r,4,8);for(let i=0;i<sivilSay;i++){const [sx,sy]=yer(12,uzun-8);L.ents.push({t:'sivil',x:sx,y:sy,v:i});}
 const [kx,ky]=yer(14,Math.floor(uzun*0.4));L.items.push({k:'kilik',x:px(kx),y:py(ky),tur:gSec(r,['garson','hamal','vapur'])});
 L.tips.push({x:4,k:'operasyon'});}

/* ---------- Gölge Birliği (Commandos): 1919–1923 ---------- */
function uretGolge(n,r,h){
 const yil=(h&&h.yil)||geceYil(n);const zor=Math.min(1,n/1700);
 const ekip=yil<=1919?['bekir','recep']:yil===1920?['bekir','recep','hilmi']:['bekir','recep','hilmi','saadet'];
 const uzun=gAralik(r,110,150);
 const L=Lv(uzun+60,24,{id:'G'+n,bg:'eski',dis:true,karanlik:'rgba(8,8,16,.78)',ufuk:224,muzik:'golge',mat:'tas',baslangic:[3,16],eski:true});
 L.golge=true;L.gizli=true;L.ekip=ekip;L.yil=yil;L.kapilar=[];
 let x=0;const fy=16;
 gZemin(L,0,10,fy,'tas');L.deco.push({k:'gazlamba',x:px(5),y:py(fy)});gIsik(L,px(5),py(fy)-30,'255,200,120',70);x=10;
 const engel=[];
 if(ekip.includes('hilmi'))engel.push('L');engel.push('K');
 let kapiSay=0;const sandikX=Math.floor(uzun*0.45);
 while(x<uzun){const w=gAralik(r,10,16);const tip=gSec(r,['acik','acik','depo','duvar','iskele']);
  gZemin(L,x,w,fy,tip==='iskele'?'ahsap':'tas');
  if(tip==='depo'){if(fy-8>=1){F(L,x,fy-8,x+w-1,fy-7,'#','tugla');L.rooms.push([x,fy-6,x+w-1,fy-1,'beton']);}
   for(let lx=x+2;lx<x+w;lx+=6)gIsik(L,px(lx),py(fy-6)+2,'255,200,120',60);
   L.deco.push({k:'kasa',x:px(x+2),y:py(fy)},{k:'kasa',x:px(x+w-3),y:py(fy)});}
  else if(tip==='duvar'&&kapiSay<3){const tur=engel[kapiSay%engel.length];const dx=x+Math.floor(w/2);
   F(L,dx,0,dx,fy-1,'#','tugla');F(L,dx,fy-4,dx,fy-1,'#',tur==='L'?'kapiL':'kapiK');
   L.kapilar.push({tx:dx,ty0:fy-4,ty1:fy-1,tur});kapiSay++;
   // kanca yolu yalnız Recep için (duvarın üstünden): duvar boyunca kanca, diğer yanda iniş
   if(r()<0.5){F(L,dx-3,fy-6,dx+3,fy-6,'o');F(L,dx,fy-6,dx,fy-6,'#','tugla');}
   L.tips.push({x:dx-4,k:tur==='L'?'kilit':'kirik'});}
  else if(tip==='iskele'){L.deco.push({k:'gazlamba',x:px(x+3),y:py(fy)});gIsik(L,px(x+3),py(fy)-30,'255,200,120',70);}
  else{if(r()<0.5){L.deco.push({k:'gazlamba',x:px(x+gAralik(r,1,w-2)),y:py(fy)});gIsik(L,px(x+2),py(fy)-30,'255,200,120',70);}}
  // nöbetçiler
  const nSay=r()<0.35+zor*0.4?2:1;for(let i=0;i<nSay;i++)if(x>18){let gx=x+gAralik(r,2,w-2);if(L.g[fy-1][gx]==='#')gx+=2;L.ents.push({t:'nobetci',x:gx,y:fy,v:i,devriye:gAralik(r,3,7)});}
  if(x<=sandikX&&x+w>sandikX){L.sandik={x:px(sandikX),y:py(fy)};L.deco.push({k:'gazlamba',x:px(sandikX+2),y:py(fy)});gIsik(L,px(sandikX+2),py(fy)-30,'255,200,120',70);}
  x+=w;}
 if(!L.sandik)L.sandik={x:px(Math.floor(uzun*0.45)),y:py(fy)};
 // kıyı ve kayık
 gZemin(L,x,8,fy,'ahsap');L.kayik={x:px(x+11),y:py(fy)+10};
 F(L,x+8,fy+2,x+15,L.h-1,'#','tas');L.su={x0:px(x+8),y:py(fy)+8};
 F(L,x+15,0,x+15,L.h-1,'#','tas');gKirp(L,x+16);
 L.cikis={x:px(x+6),y:py(fy),golge:true};
 L.tips.push({x:2,k:'golge'});
 return L;}

/* ---------- Patron (her 100) ---------- */
function uretPatron(n,r,h){
 const S=geceSemt(n);const bg=(h&&h.bg)||S.bg;const ic=h&&h.ic;
 const L=Lv(64,22,{id:'G'+n,bg,dis:!ic,karanlik:'rgba(6,8,18,.66)',ufuk:224,muzik:'serbest',mat:S.mat,baslangic:[4,16]});
 gZemin(L,0,64,16,S.mat);F(L,0,0,1,21,'#',S.ev);F(L,62,0,63,21,'#',S.ev);
 if(ic){F(L,0,0,63,5,'#',S.ev);L.rooms.push([2,6,61,15,'beton']);for(let lx=8;lx<60;lx+=10)gIsik(L,px(lx),py(6)+2,'255,214,160',80,{sallan:lx%20===8});}
 else for(let lx=8;lx<60;lx+=16)gLamba(L,lx,16);
 // siperler ve platformlar
 F(L,14,15,15,15,'#','ahsap');F(L,30,15,31,15,'#','ahsap');F(L,46,15,47,15,'#','ahsap');
 F(L,8,12,14,12,'=');F(L,24,11,38,11,'=');F(L,48,12,55,12,'=');
 if(!ic){F(L,20,8,24,8,'o');F(L,40,8,44,8,'o');}
 const ad=(h&&h.patron)||PATRON[(Math.floor(n/100)-1)%PATRON.length];
 L.ents.push({t:'kabadayi',x:50,y:16,v:0,patron:ad});
 L.items.push({k:'cay',x:px(10),y:py(12)},{k:'cay',x:px(52),y:py(12)},{k:'fisek',x:px(31),y:py(11)});
 L.deco.push({k:'kapi',x:px(58),y:py(16)});L.cikis={x:px(58),y:py(16)};L.amac='patron';
 L.tips.push({x:4,k:'patron'});
 return L;}

/* ---------- Kovalama ---------- */
function uretKovalama(n,r,h){
 const S=geceSemt(n);const bg=(h&&h.bg)||S.bg;const uzun=gAralik(r,150,190);
 const L=Lv(uzun+60,24,{id:'G'+n,bg,dis:true,karanlik:'rgba(6,9,20,.6)',ufuk:224,muzik:'serbest',mat:S.mat,baslangic:[3,16]});
 let x=0,fy=16;gZemin(L,0,14,fy,S.mat);gLamba(L,6,fy);x=14;
 while(x<uzun){const w=gAralik(r,6,12);const tip=gSec(r,['duz','basamak','bosluk','cati']);
  if(tip==='basamak'){const d=gSec(r,[-2,-1,1,2]);fy=Math.max(10,Math.min(19,fy-d));gZemin(L,x,w,fy,S.mat);}
  else if(tip==='bosluk'){x+=2;gZemin(L,x,w,fy,S.mat);}
  else if(tip==='cati'){gZemin(L,x,w,fy,S.mat);F(L,x+2,fy-2,x+4,fy-1,'#','cati');}
  else gZemin(L,x,w,fy,S.mat);
  if(r()<0.4)gLamba(L,x+gAralik(r,1,w-1),fy);
  if(r()<0.18)if(x>24)L.ents.push({t:S.dus,x:x+gAralik(r,2,w-1),y:fy,v:1});
  x+=w;}
 gZemin(L,x,14,fy,S.mat);F(L,x+13,0,x+13,L.h-1,'#',S.ev);gKirp(L,x+14);
 L.kacisX=px(x+10);L.amac='kovalama';
 L.ents.push({t:'kacak',x:12,y:16,v:n%3,ad:(h&&h.kacak)||null});
 L.tips.push({x:3,k:'kovalama'});
 return L;}

/* ---------- Kâbus ---------- */
function uretKabus(n,r,h){
 const uzun=gAralik(r,110,140);
 const L=Lv(uzun+60,24,{id:'G'+n,bg:'uskudar',dis:true,karanlik:'rgba(20,2,8,.82)',ufuk:224,muzik:'kabus',mat:'ahsap',baslangic:[3,16],kabus:true});
 L.silahsiz=true;let x=0,fy=16;gZemin(L,0,10,fy,'ahsap');x=10;
 while(x<uzun){const w=gAralik(r,5,10);const tip=gSec(r,['duz','bosluk','basamak','kanca']);
  if(tip==='bosluk'){x+=gAralik(r,2,3);fy=Math.max(10,Math.min(19,fy+gAralik(r,-1,1)));}
  if(tip==='basamak')fy=Math.max(10,Math.min(19,fy+gSec(r,[-2,-1,1,2])));
  if(tip==='kanca'&&n>=150){gZemin(L,x,2,fy,'ahsap');x+=2;const gw=5;F(L,x-1,fy-6,x+gw,fy-6,'o');x+=gw;}
  gZemin(L,x,w,fy,'ahsap');
  for(let i=0;i<w;i+=2)L.deco.push({k:'iz',x:px(x+i)+(i%4?3:-3),y:py(fy)});
  if(r()<0.3){L.deco.push({k:'pencere',x:px(x+2),y:py(fy)-40,ic:true});}
  x+=w;}
 gZemin(L,x,12,fy,'ahsap');L.deco.push({k:'kapi',x:px(x+6),y:py(fy)});L.cikis={x:px(x+6),y:py(fy)};F(L,x+11,0,x+11,L.h-1,'#','ahsap');gKirp(L,x+12);
 L.tips.push({x:3,k:'kabus'});
 return L;}

/* ---------- 1923: sabah, Boğaz ---------- */
function uretFinal(n,r,h){
 const L=Lv(90,20,{id:'G1923',bg:'uskudar',dis:true,karanlik:'rgba(30,40,70,.12)',ufuk:224,muzik:'prolog',mat:'kaldirim',baslangic:[3,14],sabah:true});
 gZemin(L,0,90,14,'kaldirim');for(let lx=6;lx<84;lx+=14)L.deco.push({k:'lamba',x:px(lx),y:py(14),on:false});
 L.deco.push({k:'kedi',x:px(40),y:py(14)});
 L.deco.push({k:'kapi',x:px(84),y:py(14)});L.cikis={x:px(84),y:py(14)};F(L,89,0,89,19,'#','tas');
 return L;}

/* ---------- hikâye bölümlerinin çizgi roman sayfaları ---------- */
HIK.forEach(hk=>{if(hk.a)COMIC['GH'+hk.k+'a']=[[{s:hk.tur==='golge'?'siyah':'skyline',tr:hk.a[0],en:hk.a[1]}]];
 if(hk.z)COMIC['GH'+hk.k+'z']=[[{s:hk.k==='E'?'beyaz':'siyah',tr:hk.z[0],en:hk.z[1]}]];});

/* =====================================================================
   ELLE ÇİZİLMİŞ HİKÂYE BÖLÜMLERİ
   ===================================================================== */
/* 1.2 Peronlar: Tünel hattı. Her 9 saniyede bir tren geçer; rayda kalan ezilir.
   An: trenin geldiğini gören adamları raya çek, iskeleye çık, tren onları süpürsün. */
function bolum12(){const L=Lv(156,22,{id:'1.2',bg:'tunel',dis:false,karanlik:'rgba(4,5,10,.58)',ufuk:224,muzik:'tunel',mat:'beton',baslangic:[3,14]});
 F(L,0,0,155,5,'#','beton');F(L,0,6,0,21,'#','beton');F(L,155,6,155,21,'#','beton');
 // ilk peron, ray çukuru, karşı peron
 F(L,1,14,40,21,'#','karo');F(L,41,17,112,21,'#','demir');F(L,113,14,154,21,'#','karo');
 L.rooms.push([1,6,40,13,'karo'],[41,6,112,16,'beton'],[113,6,154,13,'karo']);
 // ray: bakım iskelesi + merdiven, boru (kanca), nişler
 F(L,55,11,75,11,'=');F(L,54,11,54,16,'H');F(L,77,11,92,11,'o');
 F(L,47,15,49,16,'#','beton');F(L,99,15,102,16,'#','beton');F(L,108,15,110,16,'#','beton');
 // perondan inen basamak
 F(L,41,15,42,15,'=');F(L,111,15,112,15,'=');
 for(let lx=6;lx<40;lx+=9)L.lights.push({x:px(lx),y:py(6)+2,r:84,renk:'255,214,160',sallan:lx===24});
 for(let lx=46;lx<112;lx+=12)L.lights.push({x:px(lx),y:py(6)+2,r:70,renk:'255,200,140',titre:lx===70});
 for(let lx=117;lx<154;lx+=9)L.lights.push({x:px(lx),y:py(6)+2,r:84,renk:'255,214,160'});
 L.deco.push({k:'tabela',x:px(10),y:py(9),s:'PERON 1'},{k:'pano',x:px(18),y:py(8),w:60,h:18,i:7},{k:'kasa',x:px(33),y:py(14)},
  {k:'tabela',x:px(120),y:py(9),s:'PERON 2'},{k:'gisesi',x:px(140),y:py(14)},{k:'pano',x:px(126),y:py(8),w:60,h:18,i:0},{k:'kasa',x:px(118),y:py(14)});
 L.ents.push({t:'serseri',x:24,y:14,v:0},{t:'serseri',x:33,y:14,v:1},
  {t:'serseri',x:52,y:17,v:2},{t:'serseri',x:64,y:11,v:0},{t:'serseri',x:72,y:11,v:1},{t:'serseri',x:86,y:17,v:2},{t:'serseri',x:96,y:17,v:0},
  {t:'serseri',x:120,y:14,v:1},{t:'kabadayi',x:131,y:14,v:0},{t:'serseri',x:138,y:14,v:2},{t:'kabadayi',x:147,y:14,v:0});
 L.items.push({k:'pompali',x:px(48),y:py(15)},{k:'cay',x:px(60),y:py(11)},{k:'cay',x:px(100),y:py(15)},{k:'cay',x:px(125),y:py(14)});
 L.cps.push({x:3,y:14,gizli:true},{x:56,y:11},{x:114,y:14});
 L.tips.push({x:38,k:'tren'},{x:52,k:'merdiven'},{x:76,k:'kanca'});
 L.tren={x0:px(41),x1:px(113),y:py(17),per:9,t:4.5,uyari:2};
 L.deco.push({k:'kapi',x:px(151),y:py(14)});L.cikis={x:px(151),y:py(14)};
 return L;}

/* 1.3 Antrepo: Karaköy limanında depo. Tavandan vinçle asılı sandıklar.
   An: ipi vur, sandık altındaki adamların üstüne düşsün, sonra üstüne çıkıp rafa atla. */
function bolum13(){const L=Lv(164,22,{id:'1.3',bg:'karakoy',dis:true,karanlik:'rgba(5,7,16,.56)',ufuk:224,muzik:'tunel',mat:'kaldirim',baslangic:[3,15]});
 F(L,0,15,163,21,'#','kaldirim');F(L,0,0,0,21,'#','tas');F(L,163,0,163,21,'#','tugla');
 // depo: tavan, arka duvar, raflar
 F(L,20,0,150,3,'#','tugla');F(L,20,4,20,10,'#','tugla');L.rooms.push([21,4,150,14,'beton']);
 F(L,26,11,40,11,'=');F(L,44,8,54,8,'=');F(L,30,7,38,7,'=');F(L,84,11,100,11,'=');F(L,90,7,108,7,'=');F(L,126,11,140,11,'=');F(L,134,7,146,7,'=');
 F(L,41,11,41,14,'H');F(L,101,11,101,14,'H');F(L,141,11,141,14,'H');
 F(L,58,13,60,14,'#','ahsap');F(L,112,13,114,14,'#','ahsap');
 for(let lx=24;lx<150;lx+=10)L.lights.push({x:px(lx),y:py(4)+2,r:76,renk:'255,210,150',sallan:lx%30===4,titre:lx===84});
 L.lights.push({x:px(6)+6,y:py(15)-48,r:90,koni:true,renk:'255,214,150'});
 L.deco.push({k:'lamba',x:px(6),y:py(15),kp:true},{k:'tabela',x:px(13),y:py(11),s:'ANTREPO 7'},{k:'pano',x:px(2),y:py(7),w:56,h:17,i:11});
 for(const kx of[24,27,46,50,78,81,104,118,121,144,148])L.deco.push({k:'kasa',x:px(kx),y:py(15),kar:false});
 // vinçte asılı sandıklar (ip vurulunca düşer)
 L.aski=[{x:px(70),y:py(9),ipY:py(4),en:2},{x:px(124),y:py(9),ipY:py(4),en:2}];
 L.ents.push({t:'serseri',x:30,y:15,v:0},{t:'serseri',x:36,y:11,v:1},{t:'serseri',x:48,y:8,v:2},
  {t:'serseri',x:67,y:15,v:0},{t:'kabadayi',x:70,y:15,v:0},{t:'serseri',x:73,y:15,v:1},
  {t:'serseri',x:94,y:11,v:2},{t:'serseri',x:100,y:7,v:0},
  {t:'serseri',x:121,y:15,v:1},{t:'kabadayi',x:125,y:15,v:0},{t:'serseri',x:128,y:15,v:2},
  {t:'serseri',x:138,y:7,v:0},{t:'serseri',x:145,y:15,v:1});
 L.items.push({k:'cay',x:px(34),y:py(7)},{k:'fisek',x:px(52),y:py(8)},{k:'cay',x:px(96),y:py(7)},{k:'cay',x:px(130),y:py(11)});
 L.cps.push({x:3,y:15,gizli:true},{x:56,y:15},{x:110,y:15});
 L.tips.push({x:58,k:'aski'});
 L.deco.push({k:'kapi',x:px(156),y:py(15)});L.cikis={x:px(156),y:py(15)};
 return L;}
