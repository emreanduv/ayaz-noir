/* =====================================================================
   AYAZ — bölümler: Prolog (Bir Kar Gecesi, Üsküdar), 1.1 Tünel (Karaköy),
   Serbest (Galata Damları). Haritalar karo ızgarası (16 px) + dekor + düşman.
   Karakterler: '#' katı, '=' ince zemin (raf/basamak), 'H' merdiven, 'o' boru/kanca.
   ===================================================================== */
'use strict';
// Mr. Anduv! ortak afiş seti (kaynak: emreanduv/kaptan-mecit km3/veri/takimlar.json → afisler)
const AFISLER=[["MR. ANDUV!","Bir Mr. Anduv! yapımıdır","A Mr. Anduv! production","#141414","#2a2410","#f3d35a","#f3d35a","imza"],["KAPTAN MECİT","Sahaya çık, maçı sen çevir","Take the pitch, turn the match","#c8102e","#7a0a1c","#ffffff","#ffd23f","top"],["CHAMPION BATTLE MANAGER","Kulübünü kur, dünyayı yen","Build your club, beat the world","#2e9e44","#16582a","#ffffff","#f3d35a","kupa"],["LEGEND HEADS","Efsanelerle kafa kafaya","Head to head with legends","#ee7b30","#a8431a","#ffffff","#fff2c2","kafa"],["KARAGÖZ İLE HACİVAT","Gök Yolu: Tulpar'la 1923 bölüm","Sky Road: 1923 levels on Tulpar","#e0782a","#5a2a10","#fff4dc","#ffd27a","kanat"],["KURT YOLU","Bozbörü'yle bozkırda","Across the steppe with the grey wolf","#1d2b38","#3e5468","#ffffff","#e8c070","kurt"],["GÖKALP","Gök katlarında bir alp","An alp across the sky layers","#1a1440","#3a2a6a","#ffffff","#9ad0ff","gokalp"],["DEMİR KAĞNI","Yük ağır, yol uzun","Heavy load, long road","#4a3018","#2a1a0c","#fff0d0","#e8b04a","kagni"],["TAMGA YOLU","Basamak basamak bir yol","One road, step by step","#3a2412","#7a4a1e","#ffe9c2","#e8b04a","tamga"],["HİSAR: KARA GECE","Kale düşerse sabah olmaz","If the keep falls, dawn never comes","#1a1a2e","#3a2a5e","#f4e6c8","#e9b949","kale"],["MALAZGİRT AKINCILARI","1071'in akıncısı ol","Ride with the raiders of 1071","#7a1f3d","#3e0e1e","#ffffff","#f2c230","ok"],["TOPÇULAR","Nişan al, ateşle, fethet","Aim, fire, conquer","#5b3a1e","#2e1c0e","#fff0d0","#f2c230","gulle"],["KIRMIZI YALI","Boğaz'da bir gece, bir sır","One night on the Bosphorus, one secret","#b71c1c","#4a0a0a","#ffffff","#ffcf9a","yali"],["NUTUK SALONU","Nutuk'un tamamı, salonda","The whole of Nutuk, in the hall","#132545","#2a4a7a","#ffffff","#e9c46a","kursu"],["YAŞAM REHBERİ","Her gün bir sayfa","A page every day","#14171a","#2e3a30","#e9d8a6","#e9d8a6","kitap"],["GEZİ PASAPORTU","Gittiğin her yer bir mühür","Every place you go, a stamp","#0b1e22","#14444a","#ffffff","#4fd1c5","pusula"],["SAAT VİTRİNİ","Bileğine yakışanı bul","Find the one for your wrist","#0b1e22","#3a2a0a","#ffffff","#ffb21e","saat"],["FUTBOL VİTRİNİ","Maçlar tek vitrinde","Every match in one window","#1f3b3c","#0e2020","#ffffff","#86d36e","vitrin"],["BORSA VİTRİNİ","Piyasa tek bakışta","The market at a glance","#0d1b3e","#1e3a7a","#ffffff","#f3d35a","vitrin"],["FIRSAT VİTRİNİ","Günün fırsatları burada","Today's deals, here","#ed713c","#9a3a14","#ffffff","#fff2c2","vitrin"],["BİLGİ VİTRİNİ","Bilgi tek ekranda","Knowledge on one screen","#2a4f8a","#14284a","#ffffff","#bfe0ff","vitrin"],["YOUTUBE · MR. ANDUV!","Yapım günlükleri YouTube'da","Making-of diaries on YouTube","#c4302b","#6a0e0a","#ffffff","#ffffff","oynat"],["INSTAGRAM · MR. ANDUV!","Perde arkası Instagram'da","Behind the scenes on Instagram","#c13584","#5b2a9a","#ffffff","#ffd27a","kamera"],["TIKTOK · MR. ANDUV!","15 saniyede yeni bölüm","New levels in 15 seconds","#010101","#1a1a1a","#ffffff","#25f4ee","nota"],["SPOTIFY · MR. ANDUV!","Oyunların şarkıları Spotify'da","The games' songs on Spotify","#1db954","#0b4a22","#0b0b0b","#0b0b0b","nota"],["X · MR. ANDUV!","Yenilikler ilk burada","News first, here","#0f1419","#2a3038","#ffffff","#9ad0ff","imza"]];

const T=16;
function Lv(w,h,o){const L=Object.assign({w,h,g:[],mats:[],rooms:[],deco:[],lights:[],ents:[],items:[],cps:[],tips:[],trig:[],mat:'tas'},o);for(let y=0;y<h;y++)L.g.push(Array(w).fill('.'));return L;}
function F(L,x0,y0,x1,y1,ch='#',m){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(y>=0&&y<L.h&&x>=0&&x<L.w)L.g[y][x]=ch;if(m)L.mats.push([x0,y0,x1,y1,m]);}
const px=tx=>tx*T+8,py=ty=>ty*T;

/* ---------- Prolog: Bir Kar Gecesi (Üsküdar, üç yıl önce) ---------- */
function bolumP(){const L=Lv(120,16,{id:'P',bg:'uskudar',dis:true,karanlik:'rgba(6,10,24,.66)',ufuk:224,muzik:'prolog',mat:'kaldirim',baslangic:[3,14],
  comicBas:'P0',comicSon:'P9',siradaki:1});
 F(L,0,14,119,15,'#','kaldirim');
 // bahçe duvarı (tutunma öğretir) ve kar yığını
 F(L,15,13,15,13,'#','tas');F(L,28,11,29,13,'#','tas');
 // ev: dış duvarlar, çatı, kat döşemesi (merdiven boşluğu), iç duvarlar
 F(L,40,3,40,10,'#','siva');F(L,104,1,104,13,'#','siva');
 F(L,41,14,103,14,'#','ahsap');
 F(L,40,2,104,2,'#','cati');F(L,43,1,101,1,'#','cati');F(L,48,0,96,0,'#','cati');
 F(L,41,8,85,8,'#','ahsap');F(L,94,8,103,8,'#','ahsap');
 F(L,66,9,66,10,'#','siva');F(L,72,3,72,4,'#','siva');
 // arka merdiven (ince basamaklar)
 F(L,82,12,83,12,'=');F(L,84,11,85,11,'=');F(L,86,10,87,10,'=');F(L,88,9,89,9,'=');F(L,90,9,91,9,'=');
 // raf (ince zemin) mutfakta
 F(L,96,11,99,11,'=');
 L.rooms.push([41,9,65,13,'kagit'],[67,9,103,13,'mutfak'],[41,3,103,7,'kagit']);
 // dekor
 L.deco.push({k:'lamba',x:px(6),y:py(14)},{k:'araba',x:px(11),y:py(14),c:'#4a2a2a'},{k:'lamba',x:px(22),y:py(14),kp:true},{k:'kedi',x:px(28)+8,y:py(11),f:-1,kacabilir:true},
  {k:'lamba',x:px(36),y:py(14)},{k:'pencere',x:px(40),y:py(6),on:true},{k:'kartopu',x:px(33),y:py(14)},{k:'kartopu',x:px(18),y:py(14)},
  {k:'koltuk',x:px(50),y:py(14)},{k:'abajur',x:px(45),y:py(14)},{k:'cerceve',x:px(55),y:py(11)},{k:'telefon',x:px(60),y:py(14),cal:true},{k:'pencere',x:px(58),y:py(12),ic:true},
  {k:'masa',x:px(72),y:py(14),cay:true},{k:'pencere',x:px(78),y:py(12),ic:true},{k:'pencere',x:px(100),y:py(12),ic:true},
  {k:'pencere',x:px(48),y:py(6),ic:true},{k:'cerceve',x:px(62),y:py(5)},{k:'pencere',x:px(84),y:py(6),ic:true},{k:'cerceve',x:px(96),y:py(5)},
  {k:'kapi',x:px(43),y:py(8),son:true});
 L.lights.push({x:px(6)+6,y:py(14)-48,r:90,koni:true,renk:'255,214,150'},{x:px(22)+6,y:py(14)-48,r:90,koni:true,renk:'255,214,150'},{x:px(36)+6,y:py(14)-48,r:90,koni:true,renk:'255,214,150'},
  {x:px(45),y:py(14)-16,r:70,renk:'255,200,120'},{x:px(80),y:py(9)+2,r:90,renk:'255,220,170',sallan:true},{x:px(58),y:py(3)+2,r:80,renk:'255,210,150',sallan:true},{x:px(88),y:py(3)+2,r:70,renk:'255,210,150',titre:true},
  {x:px(43),y:py(8)-16,r:60,renk:'255,200,120'},{x:px(30),y:py(14)-20,r:120,a:0.25});
 L.ents.push({t:'serseri',x:53,y:14,v:0},{t:'serseri',x:63,y:14,v:1},{t:'serseri',x:92,y:14,v:2},{t:'serseri',x:98,y:8,v:1},{t:'serseri',x:76,y:8,v:0},{t:'serseri',x:58,y:8,v:2});
 L.items.push({k:'cay',x:px(72)+4,y:py(14)-11},{k:'cay',x:px(68),y:py(8)});
 L.cps.push({x:22,y:14},{x:42,y:14,gizli:true},{x:95,y:8,gizli:true});
 L.tips.push({x:20,k:'tutun'},{x:44,k:'ates'},{x:80,k:'ince'},{x:60,k:'atlayis',y:8});
 L.trig.push({x:38,comic:'P1'});
 L.cikis={x:px(43),y:py(8)};
 return L;}

/* ---------- 1.1 Tünel (Karaköy, üç yıl sonra) ---------- */
function bolum11(){const L=Lv(170,24,{id:'1.1',bg:'karakoy',dis:true,karanlik:'rgba(6,9,20,.7)',ufuk:224,muzik:'tunel',mat:'beton',baslangic:[3,14],
  comicBas:'T0',comicSon:'T9',siradaki:2});
 // sokak
 F(L,0,14,30,23,'#','kaldirim');F(L,31,14,59,23,'#','karo');
 // istasyon binası: cephe duvarı, gişe salonu tavanı
 F(L,31,0,59,8,'#','tas');F(L,31,9,31,10,'#','tas');
 // aşağı inen basamaklar ve alt salon
 F(L,60,15,61,15,'=');F(L,62,16,63,16,'=');F(L,64,17,65,17,'=');F(L,66,18,67,18,'=');F(L,68,19,69,19,'=');
 F(L,60,0,169,8,'#','beton');F(L,60,20,169,23,'#','karo');F(L,169,9,169,19,'#','beton');
 // siper sandıkları
 F(L,84,19,84,19,'#','ahsap');F(L,108,19,108,19,'#','ahsap');F(L,140,19,140,19,'#','ahsap');F(L,141,18,141,19,'#','ahsap');
 // bakım çukuru ve borular
 F(L,118,20,127,23,'.');F(L,117,16,128,16,'o');
 // asma bakım iskelesi + merdiven (yan yol)
 F(L,96,14,104,14,'=');F(L,95,14,95,19,'H');
 L.rooms.push([32,9,59,13,'karo'],[60,9,168,19,'karo'],[118,20,127,23,'beton']);
 L.deco.push({k:'lamba',x:px(4),y:py(14),kp:true},{k:'araba',x:px(10),y:py(14),c:'#2a3444'},{k:'pano',x:px(14)-4,y:py(14)-58,w:66,h:20,i:3},{k:'lamba',x:px(22),y:py(14)},
  {k:'tabela',x:px(33),y:py(9)+6,s:'KARAKÖY'},{k:'pencere',x:px(35),y:py(5),on:true},{k:'pencere',x:px(41),y:py(5),on:true},{k:'pencere',x:px(47),y:py(5),on:true},{k:'pencere',x:px(53),y:py(5),on:true},{k:'tabela',x:px(45),y:py(2),s:'TÜNEL · 1875',on:true},{k:'gisesi',x:px(44),y:py(14)},{k:'pano',x:px(50),y:py(10),w:48,h:15,i:9},
  {k:'vagon',x:px(84),y:py(20)},{k:'tabela',x:px(74),y:py(10),s:'BEYOĞLU ↑'},{k:'pano',x:px(100),y:py(10),w:60,h:18,i:7},{k:'vagon',x:px(150),y:py(20)},
  {k:'kasa',x:px(90),y:py(20)},{k:'kasa',x:px(131),y:py(20)},{k:'tabela',x:px(160),y:py(16),s:'PERON'});
 for(const lx of[4,22])L.lights.push({x:px(lx)+6,y:py(14)-48,r:90,koni:true,renk:'255,214,150'});
 L.lights.push({x:px(40),y:py(9)+2,r:80,renk:'255,220,170',sallan:true},{x:px(52),y:py(9)+2,r:80,renk:'255,220,170',titre:true},{x:px(44),y:py(14)-17,r:40,renk:'255,200,120'});
 for(let lx=64;lx<168;lx+=10)L.lights.push({x:px(lx),y:py(9)+2,r:84,renk:'255,214,160',sallan:lx%20===4,titre:lx===104||lx===144});
 L.ents.push({t:'serseri',x:17,y:14,v:0},{t:'serseri',x:27,y:14,v:1},
  {t:'serseri',x:41,y:14,v:2},{t:'serseri',x:49,y:14,v:0},{t:'serseri',x:56,y:14,v:1},
  {t:'serseri',x:79,y:20,v:2},{t:'serseri',x:91,y:20,v:0},{t:'serseri',x:100,y:14,v:1},{t:'serseri',x:112,y:20,v:2},
  {t:'serseri',x:134,y:20,v:0},{t:'serseri',x:145,y:20,v:1},{t:'serseri',x:153,y:20,v:2});
 L.items.push({k:'cay',x:px(44),y:py(14)-12},{k:'cay',x:px(103),y:py(14)},{k:'cay',x:px(133),y:py(20)});
 L.cps.push({x:4,y:14,gizli:true},{x:58,y:14,gizli:true},{x:129,y:20,gizli:true});
 L.tips.push({x:62,k:'ince'},{x:93,k:'merdiven'},{x:113,k:'kanca'});
 L.selim={x:px(164),y:py(20)};L.cikis={x:px(160),y:py(20),selim:true};
 return L;}

/* ---------- Serbest: Galata Damları (dalga dalga) ---------- */
function bolumSerbest(){const o=4;const L=Lv(64,20+o,{id:'S',bg:'galata',dis:true,karanlik:'rgba(6,10,24,.55)',ufuk:py(16+o),muzik:'serbest',mat:'cati',baslangic:[22,16+o],serbest:true});
 F(L,0,0,3,19+o,'#','tugla');F(L,60,0,63,19+o,'#','tugla');
 F(L,4,16+o,59,19+o,'#','cati');
 F(L,8,12+o,18,15+o,'#','cati');F(L,26,13+o,35,15+o,'#','cati');F(L,44,11+o,55,15+o,'#','cati');
 F(L,12,9+o,12,11+o,'#','tugla');F(L,50,8+o,50,10+o,'#','tugla');F(L,31,10+o,31,12+o,'#','tugla');
 F(L,19,13+o,25,13+o,'=');F(L,36,13+o,43,13+o,'=');F(L,4,12+o,7,12+o,'=');F(L,56,10+o,59,10+o,'=');
 F(L,20,10+o,24,10+o,'o');F(L,38,9+o,42,9+o,'o');F(L,19,8+o,25,8+o,'=');F(L,37,7+o,43,7+o,'=');
 L.deco.push({k:'lamba',x:px(22),y:py(16+o)},{k:'lamba',x:px(40),y:py(16+o)},{k:'kasa',x:px(6),y:py(16+o),kar:true},{k:'pano',x:px(27),y:py(13+o)-24,w:60,h:18,i:0},{k:'kasa',x:px(57),y:py(16+o),kar:true});
 L.lights.push({x:px(22)+6,y:py(16+o)-48,r:90,koni:true,renk:'255,214,150'},{x:px(40)+6,y:py(16+o)-48,r:90,koni:true,renk:'255,214,150'},{x:px(32),y:py(4+o),r:200,a:0.3});
 L.cikis=null;L.dogus=[[6,o],[16,o],[28,o],[40,o],[50,o],[58,o],[5,15+o],[58,15+o]];
 return L;}
const BOLUMLER=[bolumP,bolum11];

/* ---------- çizgi roman sayfaları (Senaryo Kitabı) ---------- */
const COMIC={
 P0:[[{s:'skyline',tr:'Kar o gece İstanbul\'a ilk kez bu kadar sessiz yağıyordu.',en:'That night the snow fell on Istanbul more quietly than ever before.'}],
     [{s:'lamba',tr:'Üç yıl önceydi. Mesaiden erken çıkmıştım. Eve, Üsküdar\'a dönüyordum.',en:'Three years ago. I had left work early. I was heading home, to Üsküdar.'}]],
 P1:[[{s:'kapiAralik',tr:'Kapı aralıktı.',en:'The door was ajar.'}],[{s:'siyah',tr:'İçeriden yabancı sesler geliyordu. Kar\'ın sesleri. Silahımı çektim.',en:'Strange voices came from inside. Voices high on Kar. I drew my gun.'}]],
 P9:[[{s:'beyaz',tr:'Ben geç kalmıştım.',en:'I was too late.'}],[{s:'siyah',tr:'O geceden sonra kar benim için hiç dinmedi.',en:'After that night, the snow never stopped for me.'}],[{s:'siyah',tr:'Üç yıl sonra.',en:'Three years later.'}]],
 T0:[[{s:'tunelCephe',tr:'Üç yıl boyunca Kar\'ın izini sürdüm. Narkotikte bir hayalet oldum; adım bile kayıtlardan silindi.',en:'For three years I followed the trail of Kar. I became a ghost in Narcotics; even my name was wiped from the files.'}],
     [{s:'selim',tr:'Selim, ortağım ve tek dostum, beni Tünel\'de bekliyordu. Bu işi bilen tek kişi oydu.',en:'Selim, my partner and only friend, was waiting for me at the Tünel. He was the only one who knew.'}]],
 T9:[[{s:'selim',tr:'"Geç kaldın Ayaz," dedi Selim. Gülümsüyordu.',en:'"You\'re late, Ayaz," Selim said. He was smiling.'}],[{s:'vurus',tr:'Bir el silah sesi. Selim yere düştü.',en:'One shot. Selim went down.'}],
     [{s:'siren',tr:'Elimde silah, yanımda vurulmuş bir polis. Sirenler yaklaşıyordu. Artık iki taraf da beni arıyordu.',en:'A gun in my hand, a fallen cop at my feet. Sirens closing in. Now both sides were hunting me.'}]]};
