/* =====================================================================
   AYAZ — kabuk: kayıt, dil, platform, Tam Sürüm, ekran katmanları,
   paylaş/puan/görüş/sil, giriş (klasik kumanda + klavye + oyun kolu), yerleşim.
   Mr. Anduv! ortak standartları (CLAUDE.md). Tulpar 1.1.2 kabuğundan uyarlandı.
   ===================================================================== */
'use strict';
let W=320,VH=184;const SC=3;
const cv=document.getElementById('cv');cv.width=W*SC;cv.height=VH*SC;
let ctx=cv.getContext('2d');
const KAYIT='ayaz_v1';
let save={sound:true,shake:true,unlocked:1,best:0,tam:false,rh:[],done:{}};
try{Object.assign(save,JSON.parse(localStorage.getItem(KAYIT)||'{}'));}catch(e){}
if(!Array.isArray(save.rh))save.rh=[];
function persist(){try{localStorage.setItem(KAYIT,JSON.stringify(save));}catch(e){}}
const APP_VER='1.2.2';
const $=id=>document.getElementById(id);

/* ---------- bölüm listesi (Senaryo Kitabı: Prolog + 1. Kısım) ---------- */
const CH=[
 {no:'P',  tr:'Bir Kar Gecesi', en:'A Snowy Night',    yerTr:'Üsküdar, üç yıl önce', yerEn:'Üsküdar, three years ago', var:true},
 {no:'1.1',tr:'Tünel',          en:'The Tünel',        yerTr:'Karaköy Tüneli',      yerEn:'Karaköy Tünel station', var:true},
 {no:'1.2',tr:'Peronlar',       en:'The Platforms',    yerTr:'Tünel rayları',       yerEn:'Tünel tracks'},
 {no:'1.3',tr:'Antrepo',        en:'The Warehouse',    yerTr:'Karaköy limanı',      yerEn:'Karaköy docks'},
 {no:'1.4',tr:'Galata Damları', en:'Galata Rooftops',  yerTr:'Galata',              yerEn:'Galata'},
 {no:'1.5',tr:'Pasaj',          en:'The Arcade',       yerTr:'Beyoğlu',             yerEn:'Beyoğlu'},
 {no:'1.6',tr:'Komando I',      en:'Commando I',       yerTr:'1920',                yerEn:'1920'},
 {no:'1.7',tr:'Kulüp',          en:'The Club',         yerTr:'Beyoğlu',             yerEn:'Beyoğlu'},
 {no:'1.8',tr:'Rüstem',         en:'Rüstem',           yerTr:'Mahzen',              yerEn:'The cellar'}];
const TAM_SINIR=4; // Prolog + 1.1–1.3 ücretsiz; 1.4'ten sonrası Tam Sürüm

/* ---------- dil ---------- */
const AR_L='◀︎',AR_R='▶︎',AR_U='▲︎',AR_D='▼︎';
const L10={
tr:{subtitle:'Kar o gece İstanbul\'a sessiz yağıyordu.',free:'Serbest: Galata Damları',story:'Hikâye',freeAlt:'En iyi: {b} · hedef 1923',storyAlt:'Kaldığın yer: {c}',
 share:'Öner',shareWin:'Paylaş',shareText:'Ayaz: İstanbul karında bir dedektif. Bir Mr. Anduv! yapımı.',copied:'Bağlantı kopyalandı',
 help:'Nasıl Oynanır',settings:'Ayarlar',back:'Geri',pause:'Mola',resume:'Devam',restart:'Baştan başla',home:'Ana ekran',close:'Kapat',ok:'Tamam',continue:'Devam',
 langBtn:'Dil: Türkçe',soundOn:'Ses: açık',soundOff:'Ses: kapalı',shakeOn:'Sarsıntı: açık',shakeOff:'Sarsıntı: kapalı',
 rate:'Puan ver',rateQ:'Ayaz\'ı beğendin mi?',idea:'Önerim var',later:'Sonra',feedback:'Bize yaz',erase:'Verilerimi sil',silS:'Verilerin silinsin mi?',silM:'Bölümler, rekor, rehber ve ayarlar bu cihazdan ve varsa iCloud kopyasından silinir; geri alınamaz. Tam Sürüm satın alımın kalır.',silE:'Evet, sil',silV:'Vazgeç',
 resetGuide:'Rehberi baştan göster',guideReset:'Rehber baştan gösterilecek',
 tamTtl:'Tam Sürüm',tamBuy:'Tam Sürümü Al',tamRestore:'Satın alımı geri yükle',tamLater:'Şimdi değil',tamTxt:'Ayaz\'ın bütün hikâyesi: prolog, üç kısım, bütün bölümler ve 1923\'e uzanan son. Bir kez al, hep senin.',tamTxtEnd:'Antrepo\'yu bitirdin, eline sağlık! Hikâyenin devamı için Tam Sürüm\'ü bir kez al.',tamOk:'Tam Sürüm açıldı. Kar yağmaya devam ediyor.',tamNone:'Geri yüklenecek satın alım bulunamadı',
 soon:'yakında',locked:'kilitli',part1:'1. Kısım: Karlı Gece',part23:'2. ve 3. Kısım: yakında',
 hp:'SAĞLIK',cay:'ÇAY',slow:'AĞIR ÇEKİM',ammo:'MERMİ',score:'PUAN',wave:'DALGA',best:'EN İYİ',
 dead1:'Ayaz düştü',dead2:'Son kontrol noktasından devam',tap:'Devam için A',
 freeOver:'Damlarda gece bitti',freeTxt:'Puan: {s} · Dalga: {w}',newBest:'Yeni rekor!',goal1923:'1923 puana ulaştın: kar dindi!',
 chDone:'{c} bitti',chDoneTxt:'Sıradaki bölüm: {n}',sliceEnd:'Devamı yolda',sliceTxt:'1.2 Peronlar ve 1. Kısım\'ın geri kalanı çok yakında. Bu arada Serbest modda Galata damlarında rekor kır.',
 checkpoint:'Kontrol noktası',reload:'Şarjör',cayGot:'Çay +1',cayUse:'Çay içildi',cayFull:'Çay dolu (8)',shotgun:'Pompalı tüfek!',shells:'Fişek +',
 feedbackSub:'Ayaz · görüş'},
en:{subtitle:'That night the snow fell silent on Istanbul.',free:'Free: Galata Rooftops',story:'Story',freeAlt:'Best: {b} · goal 1923',storyAlt:'Continue: {c}',
 share:'Share',shareWin:'Share',shareText:'Ayaz: a detective in the Istanbul snow. A Mr. Anduv! production.',copied:'Link copied',
 help:'How to Play',settings:'Settings',back:'Back',pause:'Paused',resume:'Resume',restart:'Restart',home:'Main menu',close:'Close',ok:'OK',continue:'Continue',
 langBtn:'Language: English',soundOn:'Sound: on',soundOff:'Sound: off',shakeOn:'Screen shake: on',shakeOff:'Screen shake: off',
 rate:'Rate us',rateQ:'Enjoying Ayaz?',idea:'I have an idea',later:'Later',feedback:'Write to us',erase:'Delete my data',silS:'Delete your data?',silM:'Chapters, best score, guide and settings are deleted from this device and from any iCloud copy. This cannot be undone. Your Full Version purchase stays.',silE:'Yes, delete',silV:'Cancel',
 resetGuide:'Show the guide again',guideReset:'The guide will show again',
 tamTtl:'Full Version',tamBuy:'Get the Full Version',tamRestore:'Restore purchase',tamLater:'Not now',tamTxt:'The whole story of Ayaz: prologue, three parts, every chapter and the ending that reaches back to 1923. Buy once, keep forever.',tamTxtEnd:'You cleared the Warehouse, well done! Unlock the rest of the story once.',tamOk:'Full Version unlocked. The snow keeps falling.',tamNone:'No purchase found to restore',
 soon:'soon',locked:'locked',part1:'Part 1: Snowy Night',part23:'Parts 2 and 3: coming soon',
 hp:'HEALTH',cay:'TEA',slow:'SLOW-MO',ammo:'AMMO',score:'SCORE',wave:'WAVE',best:'BEST',
 dead1:'Ayaz is down',dead2:'Back to the last checkpoint',tap:'Press A',
 freeOver:'The night on the roofs is over',freeTxt:'Score: {s} · Wave: {w}',newBest:'New record!',goal1923:'You reached 1923 points: the snow has stopped!',
 chDone:'{c} cleared',chDoneTxt:'Next chapter: {n}',sliceEnd:'More on the way',sliceTxt:'1.2 The Platforms and the rest of Part 1 are coming very soon. Meanwhile, set a record on the Galata rooftops in Free mode.',
 checkpoint:'Checkpoint',reload:'Reload',cayGot:'Tea +1',cayUse:'Tea',cayFull:'Tea full (8)',shotgun:'Shotgun!',shells:'Shells +',
 feedbackSub:'Ayaz · feedback'}};
const TIPS={
tr:{kontrol:`<b>${AR_L} ${AR_R}</b> yürü · <b>A</b> zıpla (basılı tut: daha yüksek) · <b>B</b> ateş`,
 tutun:'<b>Tutun:</b> yüksek bir duvara ya da tahtaya zıpla (<b>'+AR_U+'</b> basılı), Ayaz kenarına tutunur. <b>'+AR_U+'</b> ya da <b>A</b>: çık · <b>'+AR_D+'</b>: bırak.',
 ates:'<b>B</b> ateş. <b>'+AR_U+' + B</b>: çapraz yukarı · <b>'+AR_D+' + yön + B</b>: çapraz aşağı (havada yalnız <b>'+AR_D+'</b>) · <b>'+AR_D+'</b>: çömel, kurşunun altından geç. Nişan düşmana kendiliğinden kilitlenir.',
 atlayis:'<b>Atlayış:</b> <b>'+AR_D+' + A</b>. Ayaz yana atılır, zaman yavaşlar, havadayken <b>B</b> ile ateş et. Klavyede <b>Q</b>: ağır çekim aç/kapa.',
 cay:'<b>Çay:</b> sağlığın azalınca Ayaz kendiliğinden bir bardak içer (en çok 8). Klavyede <b>E</b> ile istediğin an.',
 merdiven:'<b>Merdiven:</b> önünde dur, <b>'+AR_U+'</b> / <b>'+AR_D+'</b> ile tırman.',
 kanca:'<b>Boru ve kanca:</b> altında zıpla, <b>'+AR_U+'</b> basılı tutarak tutun. <b>A</b> ile yukarı atıl.',
 ince:'<b>İnce zemin</b> (raf, balkon, basamak): <b>'+AR_D+' + A</b> ile aşağı in.',
 kontrolNok:'<b>Kontrol noktası</b> (sokak lambası): düşersen buradan devam edersin.',
 kapi:'<b>Işıklı kapı</b>: bölümün sonu. Önüne gel, <b>'+AR_U+'</b>.',
 pompali:'<b>Pompalı:</b> yakın mesafede yıkıcı. Fişek bitince tabancaya dönersin.',
 serbest:'<b>Serbest:</b> Galata damlarında dalga dalga gelen adamlara karşı dayan. Ağır çekimde ve atlayışta vuruş iki kat puan.'},
en:{kontrol:`<b>${AR_L} ${AR_R}</b> walk · <b>A</b> jump (hold: higher) · <b>B</b> shoot`,
 tutun:'<b>Grab:</b> jump at a high wall or a plank (hold <b>'+AR_U+'</b>) and Ayaz grabs the edge. <b>'+AR_U+'</b> or <b>A</b>: climb · <b>'+AR_D+'</b>: let go.',
 ates:'<b>B</b> shoots. <b>'+AR_U+' + B</b>: aim up diagonally · <b>'+AR_D+' + direction + B</b>: aim down diagonally (in the air just <b>'+AR_D+'</b>) · <b>'+AR_D+'</b>: crouch under bullets. Aim locks onto enemies on its own.',
 atlayis:'<b>Shootdodge:</b> <b>'+AR_D+' + A</b>. Ayaz dives sideways, time slows down, shoot with <b>B</b> in the air. Keyboard <b>Q</b>: toggle slow-mo.',
 cay:'<b>Tea:</b> when your health runs low Ayaz drinks a glass on his own (carry up to 8). Keyboard <b>E</b> drinks any time.',
 merdiven:'<b>Ladder:</b> stand in front, climb with <b>'+AR_U+'</b> / <b>'+AR_D+'</b>.',
 kanca:'<b>Pipes and hooks:</b> jump underneath and hold <b>'+AR_U+'</b> to hang. <b>A</b> flips you up.',
 ince:'<b>Thin floors</b> (shelves, balconies, steps): <b>'+AR_D+' + A</b> drops through.',
 kontrolNok:'<b>Checkpoint</b> (street lamp): if you fall, you continue from here.',
 kapi:'<b>Lit door</b>: end of the chapter. Step in front and press <b>'+AR_U+'</b>.',
 pompali:'<b>Shotgun:</b> devastating up close. When the shells run out you switch back to the pistol.',
 serbest:'<b>Free mode:</b> hold the Galata rooftops against wave after wave. Hits in slow-mo or mid-dive score double.'}};
const TIP_ORDER=['kontrol','ates','tutun','atlayis','cay','merdiven','kanca','ince','kontrolNok','kapi','pompali','serbest'];
let LANG=save.lang||'tr';
const t=k=>L10[LANG][k]??L10.tr[k]??k;
const chAd=i=>{const c=CH[i];return c.no+' '+(LANG==='en'?c.en:c.tr);};
const seen=k=>save.rh.includes(k);
function applyLang(){document.documentElement.lang=LANG;document.querySelectorAll('[data-t]').forEach(el=>{el.textContent=t(el.dataset.t);});refreshUI();}
function refreshUI(){
 const al=tamAlinabilir();['bTam','setTam','setRestore'].forEach(id=>{const el=$(id);if(el)el.hidden=!(al||(id==='setRestore'&&satisVar()));});
 $('freeAlt').textContent=t('freeAlt').replace('{b}',save.best||0);
 const son=Math.min(save.unlocked-1,CH.filter(c=>c.var).length-1);$('storyAlt').textContent=t('storyAlt').replace('{c}',chAd(Math.max(0,son)));
 $('bMusic').textContent=save.sound?'♪':'✕';
 $('setLang').textContent=t('langBtn');$('setSound').textContent=save.sound?t('soundOn'):t('soundOff');$('setShake').textContent=save.shake?t('shakeOn'):t('shakeOff');
 $('setErase').textContent=t('erase');
 $('setRate').hidden=!canRate();
 $('helpList').innerHTML=TIP_ORDER.map(k=>`<div class="it">${TIPS[LANG][k]}</div>`).join('');
 const L=$('selList');L.innerHTML='';
 const baslik=s=>{const d=document.createElement('div');d.className='imza';d.style.cssText='font-size:13px;margin-top:4px';d.textContent=s;L.appendChild(d);};
 baslik(t('part1'));
 CH.forEach((c,i)=>{const b=document.createElement('button');b.className='mb';b.type='button';
  const acik=c.var&&i<save.unlocked;b.disabled=!acik;
  b.innerHTML=`${c.no} · ${LANG==='en'?c.en:c.tr}${save.done[i]?' ✓':''}<span class="alt">${LANG==='en'?c.yerEn:c.yerTr}${c.var?(acik?'':' · '+t('locked')):' · '+t('soon')}</span>`;
  if(acik)b.addEventListener('click',()=>{initAudio();tone(660,.05,'square',.04);hide('ovSel');storyFrom(i);});L.appendChild(b);});
 baslik(t('part23'));
}
refreshUI=(f=>function(){f.apply(this,arguments);try{sigdir();}catch(e){}})(refreshUI);

/* ---------- platform ---------- */
const CAP=window.Capacitor,native=!!(CAP&&CAP.isNativePlatform&&CAP.isNativePlatform());
const NAV_UA=navigator['user'+'Agent']||'';
const isElectron=/Electron/i.test(NAV_UA),isQuest=/OculusBrowser|Quest/i.test(NAV_UA);
const platformName=()=>native?(CAP.getPlatform?CAP.getPlatform():'native'):isElectron?'steam':isQuest?'quest':'web';

/* ---------- Tam Sürüm (Mr. Anduv! kuralı G70): ücretsiz indirme, Prolog + 1.1–1.3 serbest, devamı tek seferlik 1,99 $ ---------- */
const TAM_URUN='com.anduv.ayaz.tamsurum';
const satisVar=()=>(native&&['ios','android'].includes(CAP.getPlatform&&CAP.getPlatform())&&!isQuest)||!!window.__TAM_TEST;
const NP=()=>CAP&&CAP.Plugins&&CAP.Plugins.NativePurchases;
const tamMi=()=>!satisVar()||!!save.tam;
const tamAlinabilir=()=>satisVar()&&!save.tam;
function tamAc(neden){save.tam=true;save.tamNeden=save.tamNeden||neden;persist();refreshUI();}
let tamSonra=null,tamVaz=null,tamFiyat='';
async function tamFiyatOku(){if(!satisVar()||!NP())return'';try{const r=await NP().getProducts({productIdentifiers:[TAM_URUN],productType:'inapp'});return(r&&r.products&&r.products[0]&&r.products[0].priceString)||'';}catch(e){return'';}}
async function tamSatinAl(){if(!NP())return false;try{const r=await NP().purchaseProduct({productIdentifier:TAM_URUN,productType:'inapp',quantity:1});if(r&&r.transactionId){tamAc('satin');return true;}}catch(e){}return false;}
async function tamGeriYukle(){if(!NP())return false;try{try{await NP().restorePurchases();}catch(e){}const r=await NP().getPurchases({productType:'inapp'});const v=((r&&r.purchases)||[]).some(p=>p.productIdentifier===TAM_URUN&&(p.purchaseState===undefined||p.purchaseState==='PURCHASED'||p.purchaseState==='1'||p.purchaseState===1));if(v){tamAc('geri-yukle');return true;}}catch(e){}return false;}
function tamEkrani(sonra,bolumSonu,vazgec){tamSonra=sonra||null;tamVaz=vazgec||null;$('tamTxt').textContent=bolumSonu?t('tamTxtEnd').replace('{n}',save.sinir38||38):t('tamTxt');$('tBuy').textContent=t('tamBuy')+(tamFiyat?' · '+tamFiyat:'');show('ovTam');
 tamFiyatOku().then(p=>{if(p){tamFiyat=p;$('tBuy').textContent=t('tamBuy')+' · '+p;}});}
function tamKapat(acildi){hide('ovTam');const s=tamSonra,v=tamVaz;tamSonra=null;tamVaz=null;if(acildi&&s)s();else if(!acildi&&v)v();}
const canRate=()=>native&&!isQuest&&!!(CAP.Plugins&&CAP.Plugins.InAppReview);

/* ---------- ekran katmanları ---------- */
const OVS=['coach','ovSil','ovTam','rateBox','ovWin','ovHelp','ovSet','ovSel','ovPause','ovLang','ovTitle'];
let coachOn=false,coachSoft=false,retTo=null,silAn=0,silindi=false,winNext=null;
const vis=id=>{const el=$(id);return el&&!el.hidden;};
function sigdir(){document.querySelectorAll('.ov').forEach(el=>{if(el.hidden||el.id==='ovHelp'||el.id==='ovSel')return;el.style.zoom='';let z=1;
  for(let k=0;k<4;k++){const ch=el.clientHeight,sh=el.scrollHeight;if(sh<=ch+1)break;z=Math.max(.7,z*ch/sh*.98);el.style.zoom=z;}});}
function show(id){$(id).hidden=false;refreshUI();odakSifirla();sigdir();requestAnimationFrame(sigdir);}
function hide(id){$(id).hidden=true;odakSifirla();}
function uiPaused(){return coachOn||['ovSil','ovTam','rateBox','ovWin','ovHelp','ovSet','ovSel','ovPause','ovLang'].some(vis);}
function toggleMenu(force){const open=force!==undefined?force:!vis('ovPause');if(open&&!(state==='play'||state==='comic'||state==='dead'))return;if(open){$('pRestart').hidden=mode==='free'&&state!=='play';show('ovPause');}else hide('ovPause');}
function toast(msg){const el=$('toast');el.textContent=msg;el.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>el.hidden=true,2000);}
function showTip(k){coachOn=true;$('coachTxt').innerHTML=TIPS[LANG][k];$('coachOk').hidden=false;$('coach').classList.remove('soft');$('coach').hidden=false;$('coach').dataset.k=k;tone(880,.08,'triangle',.05);odakSifirla();}
function softTip(k){coachSoft=true;$('coachTxt').innerHTML=TIPS[LANG][k];$('coachOk').hidden=true;$('coach').classList.add('soft');$('coach').hidden=false;$('coach').dataset.k=k;}
function coachHide(){$('coach').hidden=true;coachOn=false;coachSoft=false;}
function markSeen(k){if(!seen(k)){save.rh.push(k);persist();}}
$('coachOk').addEventListener('click',()=>{markSeen($('coach').dataset.k);coachHide();});

/* ---------- paylaş, puan, görüş, sil ---------- */
const SHARE_URL='https://emreanduv.github.io/ayaz-noir/';
const DESTEK='emreanduvart@gmail.com';
async function shareGame(extra){const text=(extra?extra+' · ':'')+t('shareText');
 try{if(CAP&&CAP.Plugins&&CAP.Plugins.Share){await CAP.Plugins.Share.share({title:'Ayaz',text,url:SHARE_URL});return;}}catch(e){}
 try{if(navigator.share){await navigator.share({title:'Ayaz',text,url:SHARE_URL});return;}}catch(e){if(e&&e.name==='AbortError')return;}
 try{await navigator.clipboard.writeText(text+' '+SHARE_URL);toast(t('copied'));}catch(e){toast(SHARE_URL);}}
function feedback(){const body=`Ayaz ${APP_VER} · ${platformName()} · ${LANG} · ${chAd(Math.max(0,Math.min(save.unlocked-1,CH.length-1)))} · ${t('best')} ${save.best||0}\n\n`;
 location.href='mailto:'+DESTEK+'?subject='+encodeURIComponent(t('feedbackSub'))+'&body='+encodeURIComponent(body);toast(DESTEK);}
function askRate(){try{CAP.Plugins.InAppReview.requestReview();}catch(e){}save.rated=true;persist();}
const rateEligible=()=>canRate()&&!save.rated&&(save.rateAsked||0)<2;
function showWin(ttl,txt,next){winNext=next||null;$('winTtl').textContent=ttl;$('winTxt').textContent=txt;show('ovWin');}
function afterWin(){hide('ovWin');if(window.BildirimOrtak)BildirimOrtak.basari();if(window.Titresim)Titresim.basari();if(rateEligible()){save.rateAsked=(save.rateAsked||0)+1;persist();show('rateBox');}else goNext();}
function goNext(){hide('rateBox');const n=winNext;winNext=null;if(n)n();}

/* ---------- düğmeler ---------- */
const on=(id,f)=>$(id).addEventListener('click',()=>{initAudio();tone(660,.05,'square',.04);f();});
on('lTr',()=>{save.lang=LANG='tr';persist();applyLang();hide('ovLang');goTitle();});
on('lEn',()=>{save.lang=LANG='en';persist();applyLang();hide('ovLang');goTitle();});
on('bFree',()=>startFree());
on('bStory',()=>show('ovSel'));on('sBack',()=>hide('ovSel'));
on('bHelp',()=>{retTo=null;show('ovHelp');});on('bSet',()=>{retTo=null;show('ovSet');});
on('bShare',()=>shareGame());on('bMusic',()=>{save.sound=!save.sound;persist();refreshUI();});
on('pRes',()=>toggleMenu(false));on('pRestart',()=>{toggleMenu(false);restartLevel(true);});
on('pHelp',()=>{retTo='ovPause';hide('ovPause');show('ovHelp');});on('pSet',()=>{retTo='ovPause';hide('ovPause');show('ovSet');});
on('pHome',()=>goTitle());
on('setLang',()=>{LANG=LANG==='tr'?'en':'tr';save.lang=LANG;persist();applyLang();});
on('setSound',()=>{save.sound=!save.sound;persist();refreshUI();});
on('setShake',()=>{save.shake=!save.shake;persist();refreshUI();});
on('setRate',()=>askRate());on('setTam',()=>tamEkrani(null));on('bTam',()=>tamEkrani(null));on('setRestore',async()=>{const ok=await tamGeriYukle();toast(ok?t('tamOk'):t('tamNone'));});
on('tBuy',async()=>{const ok=await tamSatinAl();if(ok){toast(t('tamOk'));tamKapat(true);}});on('tRestore',async()=>{const ok=await tamGeriYukle();toast(ok?t('tamOk'):t('tamNone'));if(ok)tamKapat(true);});on('tLater',()=>tamKapat(false));on('setFeed',()=>feedback());
let helpRet=null;on('setHelp',()=>{helpRet='ovSet';hide('ovSet');show('ovHelp');});
// Verilerimi sil: ayrı soru ekranı. "Vazgeç" tam dokunulan yere gelir ve "Evet, sil" ilk 0,6 sn işlemez; art arda dokunuş silemez.
// Satın alınmış Tam Sürüm kalır; silindi: sayfa yenilenene kadar süren oyun eski kaydı geri yazamaz.
on('setErase',()=>{const r=$('setErase').getBoundingClientRect(),k=$('silKutu');k.style.transform='';show('ovSil');silAn=Date.now();
 const o=$('ovSil').getBoundingClientRect(),z=o.width/$('ovSil').offsetWidth||1,q=k.getBoundingClientRect(),v=$('silHayir').getBoundingClientRect(),kay=(a,b,m0,m1,x,y)=>Math.max(m0+4-a,Math.min(m1-4-b,x-y))/z;
 k.style.transform=`translate(${kay(q.left,q.right,o.left,o.right,r.left+r.width/2,v.left+v.width/2)}px,${kay(q.top,q.bottom,o.top,o.bottom,r.top+r.height/2,v.top+v.height/2)}px)`;});
on('silHayir',()=>{hide('ovSil');odakla($('setErase'));$('setErase').focus();});
on('silEvet',()=>{if(silindi||Date.now()-silAn<600)return;silindi=true;persist=()=>{};try{[KAYIT,KAYIT+'·eski','mranduv_ses_ayar','mranduv_grafik','mranduv_grafik_oto','mranduv_yazi','mrAnduvTitresim','mrAnduvHis','mrAnduvFM'].forEach(k=>localStorage.removeItem(k));if(save.tam)localStorage.setItem(KAYIT,JSON.stringify({tam:true,tamNeden:save.tamNeden}));}catch(e){}location.reload();});
on('setOk',()=>{hide('ovSet');if(retTo){show(retTo);retTo=null;}});
on('hReset',()=>{save.rh=[];persist();toast(t('guideReset'));});
on('hOk',()=>{hide('ovHelp');if(helpRet){show(helpRet);helpRet=null;}else if(retTo){show(retTo);retTo=null;}});
on('wShare',()=>shareGame($('winTtl').textContent));on('wGo',()=>afterWin());
on('rYes',()=>{askRate();goNext();});on('rIdea',()=>{feedback();goNext();});on('rLater',()=>goNext());

/* ---------- giriş: klasik kumanda + klavye (WASD + oklar, e.code) + oyun kolu ---------- */
const inp={left:0,right:0,up:0,down:0,a:0,b:0,q:0,e:0};
const YON=['yukari','asagi','sol','sag'],TUSLAR=[...YON,'a','b','menu','q','e'];
const kaynak={pad:{},klavye:{},kol:{}};let onceki={},odak=null,kumandaIzi=false;
function aktifKap(){for(const id of OVS){if(id==='coach'){if(coachOn&&vis('coach'))return $('coach');continue;}if(vis(id))return $(id);}return null;}
const gorunur=el=>!!el&&!el.hidden&&el.offsetParent!==null&&el.getBoundingClientRect().width>0;
const dugmeler=kap=>[...kap.querySelectorAll('button:not([disabled])')].filter(gorunur);
const VARS='#silHayir,#tBuy,#coachOk,#lTr,#bPusu,#bFree,#pRes,#setOk,#hOk,#wGo,#rLater,#selList .gson,#selList button';
function varsayilan(kap){const l=dugmeler(kap);for(const q of VARS.split(',')){const b=l.find(x=>x.matches(q));if(b)return b;}return l[0]||null;}
const GERI={ovSil:'#silHayir',ovTam:'#tLater',ovPause:'#pRes',ovSet:'#setOk',ovHelp:'#hOk',ovSel:'#sBack',ovWin:'#wGo',rateBox:'#rLater',coach:'#coachOk'};
function odakla(b){document.querySelectorAll('.tp-odak').forEach(x=>x.classList.remove('tp-odak'));odak=b;if(b&&kumandaIzi){b.classList.add('tp-odak');try{b.scrollIntoView({block:'nearest'});}catch(e){}}}
function odakSifirla(){odak=null;document.querySelectorAll('.tp-odak').forEach(x=>x.classList.remove('tp-odak'));}
function odakTasi(kap,yon){const l=dugmeler(kap);if(!odak||!l.includes(odak))return odakla(varsayilan(kap));
 const r0=odak.getBoundingClientRect(),x0=r0.left+r0.width/2,y0=r0.top+r0.height/2;let en=null,enP=1e9;
 for(const b of l){if(b===odak)continue;const r=b.getBoundingClientRect(),dx=r.left+r.width/2-x0,dy=r.top+r.height/2-y0;
  const ana=yon==='sag'?dx:yon==='sol'?-dx:yon==='asagi'?dy:-dy,yan=(yon==='sag'||yon==='sol')?Math.abs(dy):Math.abs(dx);if(ana<=4)continue;const p=ana+yan*2.2;if(p<enP){enP=p;en=b;}}
 if(en)odakla(en);}
function olay(tus){const kap=aktifKap();
 if(!kap){if(tus==='menu')toggleMenu();else if(tus==='a'||tus==='b')oyunTus(tus);return;}
 if(tus==='q'||tus==='e')return;
 if(YON.includes(tus))return odakTasi(kap,tus);
 if(tus==='a'){if(!odak||!dugmeler(kap).includes(odak))return odakla(varsayilan(kap));odak.click();return;}
 if(tus==='b'||tus==='menu'){const q=GERI[kap.id];if(q){const g=kap.querySelector(q);if(g&&gorunur(g))g.click();}}}
const kisa={};function bas(k,tus,v){if(!!kaynak[k][tus]===v)return;kaynak[k][tus]=v;if(v){kisa[tus]=true;kumandaIzi=true;initAudio();}}
const KLAVYE={ArrowUp:'yukari',KeyW:'yukari',ArrowDown:'asagi',KeyS:'asagi',ArrowLeft:'sol',KeyA:'sol',ArrowRight:'sag',KeyD:'sag',Enter:'a',NumpadEnter:'a',Space:'a',KeyZ:'a',KeyK:'a',KeyX:'b',KeyJ:'b',ShiftLeft:'b',ShiftRight:'b',ControlLeft:'b',Backspace:'b',Escape:'menu',KeyP:'menu',KeyQ:'q',KeyE:'e'};
addEventListener('keydown',e=>{const k=KLAVYE[e.code];if(!k||(e.key==='Shift'&&vis('ovSil')))return;/* soruda Shift+Tab geri gider, pencereyi kapatmaz */e.preventDefault();if(!e.repeat)bas('klavye',(aktifKap()&&e.code==='Escape')?'b':k,true);},true);
/* Tab açık pencerenin düğmelerinde döner; arkadaki düğmelere geçmez */
addEventListener('keydown',e=>{const kap=aktifKap();if(e.key!=='Tab'||!kap)return;const l=dugmeler(kap);if(!l.length)return;e.preventDefault();kumandaIzi=true;
 const i=l.indexOf(odak);const b=i<0?varsayilan(kap):l[(i+(e.shiftKey?-1:1)+l.length)%l.length];odakla(b);b.focus({preventScroll:true});},true);
addEventListener('keyup',e=>{const k=KLAVYE[e.code];if(!k)return;e.preventDefault();bas('klavye',k,false);if(e.code==='Escape')bas('klavye','b',false);},true);
addEventListener('blur',()=>{for(const k in kaynak)for(const x in kaynak[k])kaynak[k][x]=false;});
function kolOku(){const kollar=navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[];if(!kollar.length)return;
 const k=kollar[0],b=i=>!!(k.buttons[i]&&k.buttons[i].pressed),ax=k.axes[0]||0,ay=k.axes[1]||0;
 const d={yukari:b(12)||ay<-.5,asagi:b(13)||ay>.5,sol:b(14)||ax<-.5,sag:b(15)||ax>.5,a:b(0),b:b(2)||b(7)||b(5),q:b(4)||b(6),e:b(3),menu:b(9)||b(8)};
 if(b(1)&&!d.a)d.a=true;
 for(const[x,v]of Object.entries(d))bas('kol',x,v);}
let tapA=0;const basili={};
function girisTick(){try{kolOku();}catch(e){}
 const tut={};for(const x of TUSLAR){tut[x]=!!(kaynak.pad[x]||kaynak.klavye[x]||kaynak.kol[x]||kisa[x]);kisa[x]=false;}
 for(const x of TUSLAR)if(tut[x]&&!onceki[x])olay(x);onceki=tut;
 const oyun=!aktifKap();
 inp.left=oyun&&tut.sol?1:0;inp.right=oyun&&tut.sag?1:0;inp.up=oyun&&tut.yukari?1:0;inp.down=oyun&&tut.asagi?1:0;inp.a=oyun&&tut.a?1:0;inp.b=oyun&&tut.b?1:0;inp.q=oyun&&tut.q?1:0;inp.e=oyun&&tut.e?1:0;
 if(tapA>0){tapA--;inp.a=1;}
 const kap=aktifKap();if(kap&&kumandaIzi){if(!odak||!odak.isConnected||!dugmeler(kap).includes(odak))odakla(varsayilan(kap));}else if(!kap&&odak)odakla(null);}
$('screen').addEventListener('pointerdown',e=>{initAudio();if(e.target.closest('button'))return;if(aktifKap())return;if(state==='comic'||state==='dead'||state==='end')oyunTus('a');});
addEventListener('pointerdown',e=>{if(!e.target.closest('.tp-kabuk'))kumandaIzi=false;},true);
document.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='play'&&!vis('ovPause'))toggleMenu(true);});

/* ---------- kabuk ve yerleşim (Kurt Yolu 1.3.5 onaylı ölçü) ---------- */
let kabuk=null;
const dokunmatik=()=>matchMedia('(pointer:coarse)').matches||native;
function kabukKur(){const k=document.createElement('div');k.className='tp-kabuk';k.setAttribute('aria-label','Klasik kumanda');
 k.innerHTML=`<div class="tp-ad">AYAZ</div><div class="tp-hac"><i class="d"></i><i class="y"></i><i class="m"></i><b class="b1"></b><b class="b2"></b><b class="b3"></b><b class="b4"></b></div>
 <div class="tp-dug b" data-t2="b">B</div><div class="tp-dug a" data-t2="a">A</div><div class="tp-menu" data-t2="menu">MENÜ</div><div class="tp-imza">Bir Mr. Anduv! yapımıdır.</div>`;
 const hac=k.querySelector('.tp-hac');
 const hacYaz=e=>{const r=hac.getBoundingClientRect(),x=e.clientX-(r.left+r.width/2),y=e.clientY-(r.top+r.height/2),o=Math.hypot(x,y)>12*(r.width/130);
  const d={yukari:o&&y<-Math.abs(x)*.6,asagi:o&&y>Math.abs(x)*.6,sol:o&&x<-Math.abs(y)*.5,sag:o&&x>Math.abs(y)*.5};
  for(const[x2,v]of Object.entries(d))bas('pad',x2,v);hac.className='tp-hac '+Object.keys(d).filter(x2=>d[x2]).map(x2=>'on-'+x2).join(' ');};
 const hacBirak=()=>{for(const x of YON)bas('pad',x,false);hac.className='tp-hac';};
 hac.addEventListener('pointerdown',e=>{e.preventDefault();try{hac.setPointerCapture(e.pointerId);}catch(_){}hacYaz(e);});
 hac.addEventListener('pointermove',e=>{if(hac.hasPointerCapture&&hac.hasPointerCapture(e.pointerId))hacYaz(e);});
 ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>hac.addEventListener(ev,hacBirak));
 k.querySelectorAll('.tp-dug,.tp-menu').forEach(d=>{const x=d.dataset.t2;
  d.addEventListener('pointerdown',e=>{e.preventDefault();try{d.setPointerCapture(e.pointerId);}catch(_){}d.classList.add('bas');bas('pad',x,true);});
  ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>d.addEventListener(ev,()=>{d.classList.remove('bas');bas('pad',x,false);}));});
 document.body.appendChild(k);return k;}
let prob=null;
function guvenli(){if(!prob){prob=document.createElement('div');prob.style.cssText='position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';document.body.appendChild(prob);}
 const c=getComputedStyle(prob),n=v=>parseFloat(v)||0;return{ust:n(c.paddingTop),sag:n(c.paddingRight),alt:n(c.paddingBottom),sol:n(c.paddingLeft)};}
const yer=(el,o)=>{for(const p of['left','right','top','bottom','transform'])el.style[p]=o[p]??'';};
// görüş alanı: yatayda yükseklik 184, dikeyde genişlik 256; boşluk oyun alanını büyüterek kapanır
function setView(bw,bh){if(bw<10||bh<10)return;let w,h;if(bh/bw>=184/224){w=224;h=Math.min(400,Math.round(224*bh/bw));}else{h=184;w=Math.min(440,Math.round(184*bw/bh));}
 if(w!==W||h!==VH){W=w;VH=h;cv.width=W*SC;cv.height=VH*SC;try{localStorage.setItem('ayaz_kutu',JSON.stringify([W,VH]));}catch(e){}if(typeof gorusDegisti==='function')gorusDegisti();}}
function yerles(){const fr=$('frame'),vw=innerWidth,vh=innerHeight,g=guvenli();
 const pusu=typeof mode!=='undefined'&&mode==='pusu',tam=pusu||(typeof state!=='undefined'&&state==='title');document.body.classList.toggle('pusu-tam',tam);
 const cev=$('pCevir');if(cev)cev.hidden=!(pusu&&vh>vw);
 const kum=dokunmatik()&&!tam;if(kum&&!kabuk)kabuk=kabukKur();if(kabuk)kabuk.hidden=!kum;
 if(tam){yer(fr,{left:g.sol+'px',right:g.sag+'px',top:'0px',bottom:'0px'});}
 else if(!kum){yer(fr,{left:Math.max(6,g.sol+6)+'px',right:Math.max(6,g.sag+6)+'px',top:Math.max(6,g.ust+6)+'px',bottom:Math.max(6,g.alt+6)+'px'});}
 else{const q=s=>kabuk.querySelector(s),hac=q('.tp-hac'),A=q('.tp-dug.a'),B=q('.tp-dug.b'),ad=q('.tp-ad'),menu=q('.tp-menu'),imza=q('.tp-imza');
  if(vh>=vw){const z=Math.max(1,Math.min(1.15,(vw-g.sol-g.sag-40)/300)),KG=Math.round(232*z),P=vh-g.alt-KG;
   yer(fr,{left:6+g.sol+'px',right:6+g.sag+'px',top:g.ust+6+'px',bottom:(vh-P)+4+'px'});
   const sc=`scale(${z.toFixed(3)})`;
   yer(ad,{left:'50%',top:P+8+'px',transform:'translateX(-50%)'});
   yer(hac,{left:16+g.sol+'px',top:P+38*z+'px',transform:sc});
   yer(A,{right:18+g.sag+'px',top:P+36*z+'px',transform:sc});
   yer(B,{right:18+g.sag+82*z+'px',top:P+86*z+'px',transform:sc});
   yer(menu,{left:'50%',top:P+178*z+'px',transform:'translateX(-50%) '+sc});
   yer(imza,{right:10+g.sag+'px',top:P+212*z+'px'});
  }else{const S=Math.round(Math.min(190,Math.max(150,vw*.18)));
   yer(fr,{left:g.sol+S+'px',right:g.sag+S+'px',top:Math.max(6,g.ust)+'px',bottom:Math.max(6,g.alt)+'px'});
   const ort=vh/2;
   yer(ad,{left:g.sol+S/2+'px',top:Math.max(8,g.ust+6)+'px',transform:'translateX(-50%) scale(.8)'});
   yer(hac,{left:g.sol+(S-130)/2+'px',top:ort-65+'px'});
   yer(A,{right:g.sag+14+'px',top:ort-80+'px'});yer(B,{right:g.sag+S-80+'px',top:ort-8+'px'});
   yer(menu,{left:g.sol+S/2+'px',bottom:Math.max(10,g.alt+8)+'px',transform:'translateX(-50%)'});
   yer(imza,{right:g.sag+S/2+'px',bottom:Math.max(12,g.alt+10)+'px',transform:'translateX(50%)'});}}
 const sc=$('screen').getBoundingClientRect();setView(Math.round(sc.width),Math.round(sc.height));}
function yerlesTekrar(){yerles();requestAnimationFrame(()=>{yerles();sigdir();});[60,250,700,1500].forEach(x=>setTimeout(()=>{yerles();sigdir();},x));}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>sigdir());
addEventListener('resize',yerlesTekrar);addEventListener('orientationchange',yerlesTekrar);if(window.visualViewport)visualViewport.addEventListener('resize',yerlesTekrar);

// kumanda yalnız platform modlarında: kip değişince yerleşim yeniden kurulur
(function(){let son='';setInterval(()=>{const k=(typeof state!=='undefined'?state==='title':0)+'|'+(typeof mode!=='undefined'?mode:'');if(k!==son){son=k;if(typeof yerlesTekrar==='function')yerlesTekrar();}},300);})();
