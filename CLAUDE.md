# Ayaz (emreanduv/ayaz-noir)

İstanbul karında geçen noir, 2B yan kaydırmalı aksiyon. İskelet Max Payne 1 (prolog + 3 kısım, ağır çekim, atlayış, ağrı kesici yerine çay, çizgi roman kareleri, kâbus bölümleri); oynanış ve ambiyans Darkwing Duck (NES); çizim Tamga Yolu / Tulpar çizgisinde (vektör, ışık, gölge, kar). Senaryo Kitabı: https://claude.ai/artifact/32Xtit4KmvuFDvR6ejMhL1
Önce 2B oyun baştan sona doğar; sonra 2.5B, en son Unreal 3B (emreanduv/ayaz-unreal, şimdilik duraklatıldı).

- Yapı: Capacitor 8, `www/index.html` (katmanlar) + `www/js/kabuk.js` (kayıt, dil, Tam Sürüm, katmanlar, giriş, klasik kumanda, yerleşim), `cizim.js` (karakterler, eşyalar, karolar), `sahne.js` (arka planlar, ışık haritası, kar, çizgi roman kareleri), `bolumler.js` (haritalar, çizgi roman metinleri), `oyun.js` (ses, fizik, yapay zekâ, döngü).
- Bundle ID `com.anduv.ayazkopru` (App Store Connect "Ayaz", 6841216037); Tam Sürüm ürünü `com.anduv.ayaz.tamsurum`; Gece Yolu'nda ilk 38 bölüm ücretsiz (38 kuralı, evren kitabı 15; `GECE_UCRETSIZ=38`, eski oyuncu için `save.sinir38`).
- **Gece Yolu (1923 bölüm, 1.2.0):** `www/js/gece.js` bölüm numarasını türe/semte/tohuma çevirir ve bölümü üretir (Devriye, Operasyon, Gölge Birliği, patron, kovalama, kâbus, final; 26 hikâye bölümü `HIK` listesinde, P ve 1.1 elle çizilmiş); `www/js/gece-oyun.js` oynanış (görüş konisi, kılık, kelepçe, sessiz bayıltma, ekip geçişi), kişiler, yeni arka planlar (halic, levent, eski), müzik ve liste. Ritim ve sayılar Senaryo Kitabı'ndaki "1923 Bölüm: Dört Ustanın Dersi" bölümündedir; değişiklik önce kitaba.
- Erişilebilirlik denetimi: 1923 bölümün hepsi kurulur ve başlangıçtan çıkışa (Operasyon'da hedefe, Gölge'de sandığa) erişilir; denetim betiği `araclar/gece-erisim.cjs` (`node araclar/gece-erisim.cjs`), yayın kontrolünde çalışır.
- Derleme: `store/TETIK-IOS` değişince `.github/workflows/ios.yml` (macos-latest) → TestFlight; günlük `ci-ios` dalında.
- **Pusu ana yol (Emre, 19 Ara 2026):** siper nişancısı (`www/js/pusu.js`) oyunun devam edeceği tarz; yatay tam ekran ve dokunmatik. Pusu'da ve ana menüde klasik kumanda yok (Emre: "gameboy tuşları bu versiyonda fazlalık"); dikte "Telefonu yan çevir" perdesi, oyun donar. Klasik kumanda yalnız eski platform modlarında (Serbest, Baskın, Gece Yolu) görünür; klavye ve oyun kolu her yerde çalışır.
- Nişan: otomatik nişan açık; Emre "yumuşat" diyene kadar yumuşatılmaz.
- Karakterler ve olaylar Senaryo Kitabı'ndan; yeni bölüm önce kitaba, sonra `bolumler.js`'e.


## Test geri bildirim standardı (Mr. Anduv!, bütün oyun ve uygulamalar)

Emre'nin kuralı: Google Play kapalı testinde ücretli test ekibinin (Testers Community) ve diğer test kullanıcılarının verdiği her geri bildirim **bu repodaki oyuna/uygulamaya da, bundan sonra yapılacak her yeni oyun/uygulamaya da** uygulanır. Yeni bir geri bildirim gelince bu listeye eklenir ve bütün repolara yayılır.

Kaynak rapor: Malazgirt Akıncıları, Kasım 2026 (çökme yok; aşağıdaki öneriler). Örnek uygulama: emreanduv/malazgirt-akincilari, `www/js/oyun.js` içindeki "AKINCI REHBERİ, PUAN, PAYLAŞ, GÖRÜŞ (1.6)" bölümü, `www/index.html` (#coach, #scrHelp, #rateBox, #toast), `store/surum-1.6.md`.

Her oyun/uygulamada olması gerekenler:
1. **Adım adım rehber (onboarding):** Yeni bir öğe/ekran/mekanik ilk kez karşılaşıldığında kısa bir ipucu kartı (oyunlarda bir an ağır çekim). İlk "nasıl oynanır" ipucu oyuncu gerçekten yapana kadar kalsın. Görülen ipuçları cihazda saklanır; güncellemeyle gelen eski kullanıcıya bildiği temel ipuçları gösterilmez.
2. **Yardım / "Nasıl Oynanır" ekranı:** Ana menüden, moladan ve Ayarlar'dan açılır; bütün ipuçları; "Rehberi baştan göster" düğmesi.
3. **Uygulama içi puan:** `@capacitor-community/in-app-review` (Google Play In-App Review, iOS SKStoreReview). Anlamlı bir başarıdan sonra kibarca sor ("Puan ver / Önerim var / Sonra"), en çok 2 kez, başarısızlıktan sonra asla; Ayarlar'da her zaman "★ Puan ver". Steam/Quest/web'de gizli.
4. **Paylaş:** `@capacitor/share`; ana menüde "Arkadaşına öner", başarı ekranında "…paylaş" (mağaza bağlantısıyla), yoksa navigator.share, yoksa panoya kopyala.
5. **Görüş bildir:** Ayarlar → "Bize yaz": sürüm, platform ve ilerleme bilgisiyle hazır e-posta (emreanduvart@gmail.com).
6. **Verilerimi sil:** Ayarlar'da ayrı soruyla onaylanan silme (art arda dokunuş silmez, Tam Sürüm kalır; denetim `araclar/testler/silme-denetimi.py`); gizlilik politikasında e-postayla silme talebi (30 gün) ve hangi verinin neden işlendiği (Meta DUC şartı).
7. **ASO:** Kısa açıklama ve uzun açıklamanın ilk 2-3 satırı aranan kelimeleri taşır (oyunun türü + konusu + öne çıkan özellik); yenilikler metni her sürümde güncellenir; App Store notlarında emoji yok.
8. **Mağaza başvurusu cevapları:** Kalıp metin değil, gerçek süreç ve testten sonra yapılan değişiklikler yazılır (örnek: malazgirt-akincilari `store/surum-1.6.md`).
9. **Dil seçimi:** Oyun/uygulama açılınca ilk ekranda dil sorulur (Türkçe öne seçili, İngilizce yanında); Ayarlar'dan sonradan değiştirilebilir. Bu soru atlanmaz.
10. **Varsayılan ayarlar sade ve oyuncu dostu:** otomatik ilerleme/oynatma gibi kendiliğinden işleyen seçenekler varsayılan olarak kapalı; tema aydınlık; yardımcıya devredilebilen işler (ör. basın toplantısı, kadro kurma) varsayılan olarak yardımcıda; otomatik kayıt açık (Champion Battle Manager örneği: Kariyer → Basın: yardımcım, Otomatik kayıt: haftada bir, Asistan kadroyu kursun: açık; Oyun → Tema: aydınlık, Otomatik devam: kapalı).
11. **Fiyat ve Tam Sürüm (Emre'nin kuralı, 17 Kasım 2026; teyit 30 Kasım 2026; evrenin bütün ürünleri):** Yaşam Rehberi ve Nutuk Salonu hariç her ürün 1,99 $; ücretsiz indirme + oyun içinde Tam Sürüm. Bütün mağazalarda aynı düzen: insanlar indirip dener, ilk bölüm sonuna kadar oynanır, devamı için oyun içinde tek seferlik **Tam Sürüm 1,99 $** (Apple IAP / Google Play Billing / Steam / Meta; "Satın alımı geri yükle" düğmesi; kilit ekranı kibar, oyunun ortasında değil bölüm sonunda). Yaşam Rehberi ve Nutuk Salonu tamamen ücretsizdir, kilit yoktur. Repoların public olması fiyatı değiştirmez. Raporlarda ve mesajlarda "fiyat 0" gibi yanlış anlaşılacak ifade kullanılmaz. Gelişim Defteri G70.

Yayın sırası: incelemedeki/testteki mağazada gönderilen sürüme onay gelene kadar dokunulmaz; onay gelince güncel sürüm yüklenir. Yayında olan mağazaya güncel sürüm hemen gönderilir. Derlemeler her zaman bütün değişiklikleri içeren daldan (main) alınır.

### Yayın güvenliği (oyunlar artık mağazada; geri giden sürüm kabul edilemez)
- Mağazaya/TestFlight'a/Play'e/Steam'e/Quest'e giden her derleme **yalnız `main` dalından** alınır. Başka dalda yapılan iş önce `main`'e birleştirilir, sonra derlenir.
- Her derleme iş akışının başında bir **yayın öncesi kontrol** betiği çalışır (örnek: emreanduv/malazgirt-akincilari `araclar/yayin-kontrol.sh`): dal `main` mi, yukarıdaki standart özelliklerin hepsi kodda var mı, "Bir Mr. Anduv! yapımıdır." ana ekranda mı, sürüm numarası son yayınlanandan (`store/SON-SURUM`) küçük mü. Biri tutmazsa derleme durur. Bu repoda yoksa ilk işte eklenir.
- Derlemeden önce depoyu güncelle (`git fetch`), başka bir oturumun son değişikliklerini ezme; birleştirmeden önce farkı kontrol et.
- Mağaza incelemesine göndermeden önce derleme TestFlight / kapalı testte cihazda açılıp yeni özellikler gözle doğrulanır.
- Yayınlanan her sürümden sonra `store/SON-SURUM` güncellenir.

### Pazarlama Defteri (Emre'nin kuralı, 14 Kasım 2026)
Reklam, satış ve pazarlama üretmek kadar önemlidir. Panolar, mağaza sayfaları (ASO, görseller, tanıtım videosu, İngilizce sayfa), "Diğer oyunlarımız" çapraz tanıtımı, sosyal medya paketleri ve haftalık ölçüm tek yerde takip edilir: emreanduv/emreanduv-tamga-yolu `evren/PAZARLAMA.md` (Gelişim Defteri'nin kardeşi; telefondan takip sayfasının bağlantısı defterde). Bu üründe işe başlarken bu ürünün sütunundaki `⏳` pazarlama işlerine bak; yeni bir pazarlama işi ya da dersi olunca deftere satır ekle, uygulayınca `✓` yap, bilmediğini `?` bırak. Mağazaya, sosyal medyaya ya da bir hesaba giden son adım Emre'nindir.

### Reklam panoları (Mr. Anduv! marka tutarlılığı)
Herhangi bir oyunda/uygulamada reklam ya da reklam panosu (stadyum panosu, tabela, kayan şerit) varsa **yalnız Mr. Anduv! ortak pano seti** kullanılır. Kaynak: emreanduv/kaptan-mecit `km3/veri/takimlar.json` → `"panolar"` (Champion Battle Manager ile aynı). Aynı metinler, aynı zemin/yazı renkleri; dönen panolarda 7 saniyede bir değişim (`(i*5 + tur*3) % n`). Başka marka, kurum ya da uydurma marka yok. **Panoda yalnız mağazada yayında olan ürünler yer alır (Emre, 26 Aralık 2026):** TestFlight'taki, incelemede ilk kez bekleyen ya da geliştirilen ürün yazılmaz; ürün yayına girince eklenir. Durum: malazgirt-akincilari `asc-tum-durum.yml`. Listeye yeni oyun/hesap eklenince önce kaynak listeye eklenir, sonra bütün repolarda güncellenir.

### Klasik kumanda (Gameboy modu) standardı — Emre'nin onayladığı ölçü (Kurt Yolu 1.3.5, 11 Kasım 2026)
Klasik kumanda her oyuna konmaz: yalnız yakıştığı oyunlarda (yön + iki tuşla oynanan aksiyon/macera/spor oyunları; karar Claude'un, Emre'nin onayıyla). Konduğu her oyunda bu tarif uygulanır. **Klasik kumandalı oyunlar listesi:** Tamga Yolu, Kurt Yolu, Tulpar, Legend Heads (Kafa Topu), Topçular, Gökalp (Emre onayı, 13 Kas 2026), Ayaz (Emre onayı, 1 Ara 2026). **Kaptan Mecit'te yok** (Emre, 11 Kas 2026: denendi; futbolda iyi bir oyun deneyimi vermedi ve ekranı küçülttü, sahada dokunmatik ideal — 11 kişilik futbol oyunlarına klasik kumanda konmaz). Yeni bir oyun eklenecekse önce Emre sorulur, sonra bu liste bütün bu repolarda güncellenir. Kendi kumandasını sıfırdan yazma; en son çalışan sürümü kopyala: Phaser oyunlarında emreanduv/kurt-yolu `src/kumanda.js` (+ `src/theme.js` gbGenislik), DOM/canvas oyunlarında emreanduv/legend-heads `www/kumanda.js`.

**Ölçü (dik ekran):**
- Oyun ekranı altın/tema çerçevenin içine **boşluksuz** oturur: içeride siyah bant yok, çerçeve ekranın iki kenarına yapışık (kenar payı ≈6 px, çerçeve iç payı ≈7 px, ince çift halka).
- Çerçeve saatin/çentiğin hemen altından başlar (güvenli alan + ≈6 px), kumandanın hemen üstünde biter; arada boş zemin kalmaz.
- Kumanda altta kendi zemininde, ≈222–240 px yükseklik; yön haçı ≈130 px, A/B ≈66 px, MENÜ hapı, oyunun adı ve "Bir Mr. Anduv! yapımıdır.".
- Boşluğu oyun alanını büyüterek kapat, çerçeveyi daraltarak değil: oyunun görüş alanı (genişlik/yükseklik) kumandanın üstünde kalan kutunun oranına göre seçilir (Kurt Yolu: genişlik 360–480; Legend Heads: sahne oranı serbest, kamera izler). Karakterler küçülmez, daha fazla alan görünür.
- Kutunun ölçüsü telefonun gerçek ölçüsüyle (güvenli alan dahil) yerleşim oturduktan sonra hesaplanır ve cihazda saklanır; açılıştaki tahminden farklıysa oyun ana menüdeyken bir kez yeniden kurulur. iPhone açılışın ilk anında güvenli alanı 0 bildirebilir.

**Kurallar:**
- Yerleşim JS ile piksel olarak; `vh`, `cqw/cqh` ve dolguya güvenilmez (WebKit'te taşma). Güvenli alan ölçüm kutusuyla `env(safe-area-inset-*)`'ten okunur; döndürme/yeniden boyutlanmada birkaç kez yeniden ölçülür.
- Oklar CSS üçgen (ya da `&#xFE0E;`); iPhone ◀ ▶'yı emojiye çeviriyor.
- Yan ekranda: yön haçı solda, A/B sağda, oyun ortada tam yükseklikte; paneller ≈150–190 px.
- Odak çerçevesi kamera kaymasını ve düğmenin kendi boyunu hesaba katar. Menülerde yön tuşları gezer, A basar, B geri, MENÜ mola. Bluetooth oyun kolu (Gamepad API) ve klavye her modda çalışır.
- Ayar varsayılan olarak kapalı, Ayarlar'dan açılır; ipucu kartı. Klasik kumanda kapalıyken oyunun desteklemediği yönde "telefonu çevir ya da klasik kumandayı aç" perdesi.
- Her oyunun kabuğu kendi temasında (renk, yazı, logo).

### Mr. Anduv! evreni ve kaynak kuralları (Emre'nin kuralı, 11 Kasım 2026)
Bütün oyun ve uygulamalar tek bir evrende yaşar: **Türk / Türk-İslam kaynağı → oyun, çizim, çizgi film → yeniden kaynağa dönen içerik.** Merkezde para değil karakter ve hikâye durur; her ürün ötekinin kapısıdır.
- **Tek kaynak:** emreanduv/emreanduv-tamga-yolu `evren/EVREN.md` (zaman çizgisi, ortak karakterler, kaynaklar, saygı kuralları). Hayvan/yaratık listesi aynı repoda `src/veri.js` → `YARATIK` (ad, renk, Bitig yazısı; çizimler `src/cizimler*.js`). Yeni karakter, yaratık ya da hikâye önce evren kitabına yazılır, sonra oyuna girer.
- **Ortak karakterler** (Dede Korkut, Temür ve Bozbörü, Tulpar, Keloğlan, Tepegöz, Yelbegen, Karakoncolos, Albastı…) her oyunda aynı ad, görünüş ve kişilikle yer alır. Yeni içerikte "bu karakter başka hangi oyunda yaşayabilir?" diye bakılır.
- **Kaynak:** Yazılı kaynağı olan destan, yazıt, eser, halk inancı, gerçek tarih ve yerli hayvan/yer. Uydurma "eski Türk inancı" yok; tarihî bilgi doğrulanır.
- **Saygı:** Peygamberimiz, ehl-i beyt ve sahabe tasvir edilmez (yüz, beden, ses taklidi yok). Kutsal varlık, mekân ve eşya (Burak, Kâbe, Kur'an, mescit) dövüşmez, yakalanmaz, satılmaz, hasar görmez; gerekirse adı anılmadan ışık ya da his olarak yer alır (örnek: Tamga Yolu 1923. basamak gecesindeki ışık). Ayet/hadis uydurulmaz, değiştirilmez. Tanrı ve kutsal sayılan varlıklar beden olarak çizilmez. Efsane efsane, tarih tarih olarak sunulur; tarihî kişiler karikatürleştirilmez; karşı taraf aşağılanmaz. Dış efsaneler yalnız konuk/rakip olarak, saygıyla.
- **Yer seçimi (Emre, 17 Kas 2026):** Dünya, bölüm, harita ve arka plan seçerken önce Türkiye'nin güzellikleri (Kapadokya, Pamukkale, Van Gölü, Karadeniz yaylaları, Ağrı Dağı, Nemrut, Salda…), sonra Türk yurtları, Türk cumhuriyetleri ve Türk devletlerinin toprakları (Ötüken, Altay, Tanrı Dağları ve Isık Göl, Hazar kıyısı…). Coğrafya gerçeğe uygun çizilir. Ayrıntı: evren kitabı 4b.
- **Tema yazıyla söylenmez, hissettirilir.** İmza her yerde: 1923 ve "Bir Mr. Anduv! yapımıdır.".
- **Şiar:** Türk tarihi, Türk kültürü, Türk-İslam sentezi (iç belge; oyunda yazmaz).
- **Kendiliğinden yönet:** Claude bu mantığı Emre sormadan uygular. Evren kitabındaki "Seçim mantığı" altı kapısına (destan hayvanları, bugünün yerli simgeleri ör. Malaklı, yaşayan efsaneler ör. Van Gölü Canavarı, halk inançları, endemik doğa, ışıkla anılan kutsal) bakarak her oyunda ve her büyük sürümde yeni öneriler getirir, uyanları ekler, evren kitabının "Fikir defteri"ni günceller. Dinî hassasiyeti olan ya da tartışmalı öneri önce Emre'ye sorulur.

### Klavye: WASD + oklar (Emre'nin kuralı, 14 Kasım 2026)
FIFA nesli W-A-S-D'ye alışkın; bütün oyun ve uygulamalarda klavye bu alışkanlığa göre kurulur.
- **W A S D, ok tuşlarıyla aynı işi yapar** (yukarı/sol/aşağı/sağ); oklar kalır. Tuş `e.code` ile okunur (`KeyW`, `KeyA`…): Caps Lock'ta, Türkçe F/Q ve AZERTY klavyede aynı yerdeki tuş çalışır. `e.key === 'a'` yazılmaz.
- Ortak düzen: **Boşluk** ana eylem (vur/atla/ateş/ileri), **Enter** onay, **Esc / P** mola-geri, **Shift** hassas/koşu, **Q / E** ikinci eylemler (güç, etkileşim), **1–9** seçenek/birlik. Oyun bunlardan birini başka işe kullanıyorsa yardım ekranında yazılır.
- Klavyesiz oyun bırakılmaz: tıkla-gez oyunlarında da WASD ile yürüme, E/Boşluk ile yakındaki şeye dokunma olur (örnek: Kırmızı Yalı `www/js/motor.js` "Klavye (WASD + oklar)").
- Yardım / "Nasıl Oynanır" ekranında tuşlar Türkçe ve İngilizce yazılır. Gelişim Defteri G43.

### Mola ve ana menüye dönüş (Emre'nin kuralı, 9 Aralık 2026; bütün oyun ve uygulamalar, mevcut ve yeni)
Emre: "pause düğmesiz, ana sayfaya dön düğmesiz piyasaya çıkmayalım." Bu evrenin pazarlık edilmeyen kurallarındandır; eksik olan derleme mağazaya gitmez. Gelişim Defteri G128, evren kitabı 11. bölüm.
- **Mola düğmesi:** oyun sırasında ekranda her zaman görünür (iki dik çubuk CSS ile ya da `❚❚`; iOS emojiye çevirmesin). Klavyede Esc / P, oyun kolunda Start, klasik kumandada MENÜ aynı molayı açar.
- **Molada her şey durur:** oyun zamanı, sayaçlar, düşmanlar, misafir sabrı, bant, araç; dokunuşlar oyuna geçmez. Duvar saatiyle (`performance.now()`) işleyen sayaçlar molada kaydırılır, dönüşte kalan süre eksilmemiş olur.
- **Mola ekranı:** Devam et (öne çıkan), Ana menü (önce kaydedilir; kayıp olacaksa iki dokunuşla onay), Nasıl Oynanır ve Ayarlar, ses düğmeleri (Müzik / Efektler / Konuşmalar). Ana menüde "Kaldığın yerden devam et".
- **Arka plana gidince kendiliğinden mola:** bildirim, arama, kilit ekranı, başka uygulama (`visibilitychange`; Godot'ta `NOTIFICATION_APPLICATION_FOCUS_OUT/PAUSED`). Oyuncu döndüğünde oyunu mola ekranında bulur, kaybetmiş olmaz.
- **Uygulamalarda karşılığı:** her ekrandan tek dokunuşla ana sayfaya dönüş (alt sekme ya da geri düğmesi); ses ya da okuma oynatan ekranda durdur düğmesi.
- **Denetim:** telefon ölçüsünde (390×844 ve 844×390) mola düğmesi görünüyor mu; molada 10 sn bekle, hiçbir sayaç ilerlemiyor mu; `document.hidden` taklidi + `visibilitychange` ile mola ekranı açılıyor mu; Ana menü kaydedip dönüyor mu. Cihazda: oyna, bildirime bak, dön.
- Örnekler: Dönen Sofra `www/index.html` (`mola`, `molaYaz`, `#pau`), Kurt Yolu `src/rehber.js` `mola` + `src/kumanda.js`, Tamga Yolu `src/menuler.js` START → ANA MENÜ.

### Ses koruyucu (Emre'nin kuralı, 22 Kasım 2026; bütün oyun ve uygulamalar)
**Güncel durum (22 Aralık 2026, G156):** v4–v7 geri alındı; ortak dosya **v8 = v3 davranışı** (dış müzik sezme ve dönüşte motor kurma yok). Aşağıdaki v5 maddesi ve dış müzik anlatımı tarihçedir; ayrıntı "Ses değişikliği akıcılık denetiminden geçmeden yayına çıkmaz" bölümünde.
Uygulama arka plana gidip (başka uygulama, bildirim, kilit ekranı, arama) geri gelince ses kaybolmaz; kapatıp açmak gerekmez. Üç parça, her üründe ilk işte konur ve yayın kontrolünde aranır (kaynak hep emreanduv/kervan-yolu, dosyalar birebir kopyalanır):
- `ses-kurtarici.js` (v3) web kökünde, `index.html` `<head>`'inde **bütün betiklerden önce**: sayfadaki bütün AudioContext'leri (Phaser, Howler dahil) kayda alır; görünürlük/odak/Capacitor appStateChange/ilk dokunuşta birkaç kez `resume()` + sessiz dürtme, duran `<audio>/<video>`'yu sürdürür, `window.sesKurtar()` verir. İsteğe bağlı `SesKurtarici.yenidenKur(fn)`.
- iOS `AppDelegate.swift`: dosya sonundaki `SesKoruyucu` sınıfı (`didFinishLaunching`'te `SesKoruyucu.shared.baslat()`). **Bildirimle** çalışır (didBecomeActive/willEnterForeground/kesinti bitişi/medya sıfırlanması), çünkü SceneDelegate kullanan uygulamada `applicationDidBecomeActive` hiç çağrılmaz. `AVAudioSession` `.playback` + `.mixWithOthers`, `setActive(true)`, sonra bütün sahnelerdeki Capacitor web görünümüne `window.sesKurtar()`.
- Android `MainActivity`: `onResume`'da `webView.onResume()` + `resumeTimers()` + `window.sesKurtar()` (250 ms ve 1 sn).
- Masaüstü (Electron) ve VR (Quest tarayıcı) aynı `ses-kurtarici.js` ile. Gelişim Defteri G90.

### Ses değişikliği akıcılık denetiminden geçmeden yayına çıkmaz (Emre'nin kuralı, 22 Aralık 2026; bütün oyun, uygulama ve projeler, mevcut ve yeni)
Emre: "burada öğrendiklerimizi ve ne yanlıştı da nasıl düzelttik bunları mutlaka not edelim." Gelişim Defteri G156, evren kitabı 17. bölüm.
- **Ne oldu:** 16 Aralık'ta "Kendi müziğinle oyna" (G140, Spotify çalarken oyun müziği sussun) için ses koruyucuya dış müzik sezme, ses oturumu türünü değiştirme, iOS'ta 2 sn'de bir dış ses denetimi ve dönüşte motoru yeniden kurma eklendi (ses-kurtarici v4–v7). Malazgirt'te müzik açıkken oyun iPhone'da saniyede 58 kareden 20'ye düştü (45–46. bölüm, 19 → 21 Aralık kayıtları). 2.5.3'te hata yüzünden müzik hiç çalmadığı için sorun görünmedi; müzik düzeltilince (2.5.4) ortaya çıktı.
- **Yanlış teşhisler:** önce ortak çekirdeklerin gözcü döngüsü ve uçan yazılar suçlandı (2.5.7–2.5.8), sonra dürtme sesi (2.5.9). İkisi gerçek ama küçük sorunlardı; asıl sebebi bulmadılar. Ders: "Müzik: Kapalı'da akıyor mu?" gibi tek değişkenli bir deneme ilk gün yapılsaydı sebep saatler önce bulunurdu.
- **Nasıl düzeldi:** ses katmanı G140 öncesine döndü (Malazgirt 2.5.10, Emre: "oldu"). Ortak dosya **ses-kurtarici v8 = v3 davranışı**; eski API'ler (disMuzik, disMuzikAyar, sesKurtarDisSes) durur ama hiçbir şey yapmaz. iOS SesKoruyucu ve Android MainActivity'deki dış ses denetimi kaldırıldı (`ortak/dis-muzik-geri-al.py`). Spotify dinleyen oyuncu **Ayarlar › Müzik: Kapalı** der; iOS oturumu zaten karışır (`.mixWithOthers`), Spotify durmaz.
- **Kural:** ses koruyucuya, ses oturumuna (AVAudioSession, navigator.audioSession, AudioManager) ya da oyun sırasında çalışan ses mantığına dokunan her değişiklik, yayından önce gerçek iPhone'da **müzik açıkken en ağır bölümde** kare hızıyla ölçülür (Ayarlar başlığına 5 dokunuş → sol üstte kare/sn; ya da ekran kaydı + `ortak/akicilik-denetimi.py --kayit`). Önceki sürümden düşükse yayına çıkmaz. Oyun sırasında `<audio>` çalınmaz, ses oturumu türü değiştirilmez, yerel kabuk web'e saatli (periyodik) çağrı yapmaz.
- **Teşhis yöntemi:** takılma görülünce önce son akıcı sürümle şimdiki arasında değişen şey listelenir; tek değişkenli deneme (Müzik kapalı, Grafik düşük, Efekt kapalı) istenir; sebep bulunmadan düzeltme yayına çıkmaz, "ısınma" denmez. Bulunamazsa son akıcı sürümün ilgili katmanına dönülür.

### Ekran uyanık kalsın (Emre'nin kuralı, 17 Kasım 2026)
Oyun/uygulama açıkken ekran, dokunulmadı diye kararmaz (CBM'de maç izlerken kapanıyordu). iOS `AppDelegate.swift`: `application.isIdleTimerDisabled = true` (açılışta ve `applicationDidBecomeActive`); Android `MainActivity`: `FLAG_KEEP_SCREEN_ON`; masaüstü (Electron): `powerSaveBlocker.start('prevent-display-sleep')`; web/VR: `navigator.wakeLock` (index.html sonundaki küçük betik); Godot: `keep_screen_on` varsayılan açık, kapatılmaz. Yeni her üründe ilk işte konur. Gelişim Defteri G75.

### Kayıt eşitleme: kaldığın yerden devam (Emre'nin kuralı, 21 Kasım 2026)
Telefon değişince ya da iPhone, iPad, Mac arasında geçince oyunlar ve uygulamalar kaldığı yerden devam eder; hiçbir kayıt "çöp olmaz". Sunucu ve üyelik yok: kayıt kullanıcının kendi iCloud hesabında (iCloud anahtar-değer deposu, 1 MB'a kadar) durur.
- Kurulum tek komut: emreanduv/malazgirt-akincilari `araclar/esitle_kur.py <uygulama kökü>` (esitle.js'i sayfaların başına koyar; iOS'a "Esitle" eklentisi, App.entitlements, pbxproj ve ios iş akışına "Eşitleme yetkisi arşive işlenir" adımı). Ortak dosya `www/esitle.js` oradadır; değişince bütün repolara yeniden kurulur.
- App ID'de iCloud yeteneği açık olmalı (emreanduv/legend-heads `asc-icloud.yml`, girdi: virgülle bundle kimlikleri); yoksa dışa aktarım durur. Yeni ürün açılınca ilk işte yapılır.
- Varsayılan: localStorage'daki bütün kayıtlar eşitlenir; cihaza özgü olanlar (kumanda ölçüsü, VR görünüşü, ekran) `ESITLE_HARIC` ile dışarıda kalır. En son değişen kazanır; ilk eşitlemede çakışırsa daha uzun (daha ilerlemiş) kayıt kalır, öteki `anahtar·eski` olarak saklanır. "Verilerimi sil" iCloud'daki kopyayı da siler.
- Android: `android:allowBackup="true"` (Google yedeği) açık kalır. Steam: Steam Cloud (Steamworks ayarı Emre'nin). Kayıt 1 MB'ı aşarsa (CBM kariyeri) iCloud Belgeler'e geçilir.
- Gizlilik politikasında "Cihazlar arası kayıt" paragrafı (TR + EN) bulunur. Gelişim Defteri G84.

### Oyunun dünyasından bildirim (Emre'nin kuralı, 28 Kasım 2026; bütün oyun ve uygulamalar)
Kervan Yolu'nun "İç Anadolu: temel betonu dökülecek. Ankraj kafesi gecikirse beton ekibi boşa bekler. Yük seni bekliyor." bildirimi örnek alınır: her oyun ve uygulama, kapandıktan sonra **kendi dünyasından** kısa, gerçekçi haberler bırakır. Gelişim Defteri G109.
- Yerel bildirim (`@capacitor/local-notifications`); sunucu, hesap, bildirim kimliği yok, veri gönderilmez. Ortak çekirdek birebir kopyalanır: emreanduv/kervan-yolu `www/bildirim-ortak.js` (`BildirimOrtak.kur({...})`). Oyuna özgü metinler ayrı bir paket dosyasında (`bildirim-paket.js`).
- Uygulama arka plana gidince 1, 3 ve 6 gün sonrası için üç haber planlanır; öne gelince bekleyenler silinir. Günde en çok bir, yalnız akşamüstü/öğlen saatleri.
- Metinler oyunun sesiyle ve dünyasından (karakter, yer, olay); TR + EN. Reklam, "seni özledik", "geri dön" yalvarması, sahte aciliyet ya da para teklifi yok. Kutsal ve dinî konular bildirime konmaz. Uygulamalarda karşılığı işe yarar hatırlatmadır (Yaşam Rehberi, Nutuk Salonu, Denge'deki gibi).
- İzin **açılışta ya da oyunun ortasında sorulmaz**: başarı anında (puan sorusunun bağlandığı yerde) `BildirimOrtak.basari()` çağrılır, ikinci başarıdan sonra bir kez kibarca sorulur. Ayarlar'da "Bildirimler" aç/kapa satırı her zaman vardır (çekirdek kendisi ekler). "Verilerimi sil" planlananları da iptal eder.
- Bildirime dokununca mümkünse o habere bağlı iş açılır (Kervan Yolu: o yük tipinde acil sefer, +%25 prim).
- Gizlilik politikasında (vitrindeki kopya dahil) "Bildirimler" paragrafı (TR + EN) bulunur. Yayın öncesi kontrol `bildirim-ortak.js`'i arar.

### Fiyat kuralı (Emre'nin kuralı, 30 Kasım 2026)
Yaşam Rehberi ve Nutuk Salonu hariç her ürünün fiyatı **1,99 $**'dır: mağazadan ücretsiz indirilir, oyun içinde tek seferlik **Tam Sürüm** (1,99 $) ile açılır. Raporlarda, mesajlarda ve notlarda "fiyat 0" ya da "ücretsiz oyun" denmez; "1,99 $ (ücretsiz indirme + oyun içinde Tam Sürüm)" yazılır. Yaşam Rehberi ve Nutuk Salonu tamamen ücretsizdir, Tam Sürüm kilidi yoktur.

### Repolar public (Emre'nin kararı, 29 Kasım 2026)
- **Bütün repolar public.** Emre: "Önce Allah rızası için, sonra kendi markamın ve ülkemin bilinirliği için yapıyorum; mesele 2 dolar değil." Kodun açık olmasıyla Tam Sürüm kilidinin atlanabileceği ve oyunun kopyalanabileceği bilinerek kabul edildi. Yeni oyun/uygulama reposu ilk günden public açılır. (28 Kasım'daki "repolar private" kuralının yerine geçer.)
- Public olduğu için repoya **asla** sır girmez: imza anahtarı (.jks/.keystore/.p8/.p12), şifre, .env, API anahtarı, service account, imza şifresi dosyası. Bunlar GitHub Secrets'ta ya da Emre'nin Mac'inde (Belgeler/<ürün>/imza-anahtari) durur. Her commit öncesi `git diff --cached` sır gözüyle okunur; şüpheli bir şey girdiyse geçmişten de temizlenir ve anahtar yenilenir.
- `pull_request_target` / `issue_comment` tetikleyicili iş akışı yazılmaz (dışarıdan gelen PR sırlara erişmesin).
- Kişisel veri en aza indirilir: test kullanıcılarının e-postaları gibi bilgiler mümkünse GitHub Secrets'tan okunur.
- Mağazalara (App Store, Google Play, Meta, Steam) verilen gizlilik/destek/pazarlama bağlantısı yine vitrin adresidir: `emreanduv.github.io/<ürün-adı>/…`; `github.com/emreanduv/<repo>/…` verilmez.
- Public repolarda GitHub Actions (standart koşucular) ücretsizdir; Actions bütçesi derdi kalmaz.

### Gerçek görsel kuralı: ana ve arka plan görselleri gerçek ya da gerçeğe yakın (Emre'nin kuralı, 21 Aralık 2026; bütün oyun ve uygulamalar, mevcut ve yeni)
Emre: "çizgi film gibi görseller kullanmak yerine kendi gerçek ya da gerçeğe yakın görsellerimizi kullanalım artık." Miditasion'un arka planları ve MrAnduvOS / Gece Ufku (Türkiye Yüzyıl) duvar kâğıtlarıyla görüldü: gerçek görsel ürünü bir anda profesyonel yapar. Gelişim Defteri G153, evren kitabı 16. bölüm, HUKUK 19. madde.
- **Kapsam:** açılış ve ana ekran görselleri, menü ve sahne arka planları, bölüm/kart kapakları, duvar kâğıtları, mağaza ve tanıtım görselleri. Bunlar çizgi film ya da düz çizim olmaz; gerçek fotoğraf ya da gerçeğe yakın (fotoğraf gerçekliğinde 3B çizim / üretim) olur.
- **Karakterler ve yaratıklar da (Emre, 21 Aralık 2026, genişletme: "bundan sonra da çizgi film gibi görseller kullanmayalım; oyunlarımızda, uygulamalarımızda, projelerimizde"):** oynanan karakterler, yaratıklar, araçlar, eşyalar, sahneler ve ara sahneler de çizgi film gibi olmaz; gerçekçi ya da gerçeğe yakın (gerçek dokulu 3B model, fotoğraf gerçekliğinde render, gerçekçi resim) yapılır. Evren kitabındaki ortak karakterler (Dede Korkut, Tulpar, Bozbörü…) aynı ad ve kişilikle, gerçekçi görünüşle yaşar. Yalnız işlev simgeleri (sekme, düğme, ayar ikonları) sade çizgi simge kalabilir; bunlar çizgi film değildir. Yeni ürün ilk sürümden bu kurala göre yapılır; mevcut ürünlerde karakterler büyük sürümlerde sırayla değiştirilir (G153). Kalite tabanı geçerlidir: kaba ya da yer tutucu çizim yok.
- **Kaynak sırası:** (1) kendi çektiğimiz ya da kendi 3B sahnemizden aldığımız görüntü; (2) lisansı belli gerçek fotoğraf: CC0 / kamu malı (Wikimedia Commons CC0-PD, NASA, Poly Haven HDRI ve dokular), CC BY (atıfla); Unsplash / Pexels / Pixabay lisanslı fotoğraf yalnız ürün içinde, ham dosya public repoya girmez (`mranduv-studio/assets/…`); (3) gerçeğe yakın üretim: Blender / Unreal / three.js ile gerçek dokulu sahne ya da yapay zekâ ile fotoğraf gerçekliğinde genel manzara (HUKUK 14). Önce Açık Kaynak Defteri (`evren/KAYNAKLAR.md`).
- **Gerçek yer gerçek fotoğrafla:** adı anılan gerçek bir yer (Kapadokya, Galata, Nemrut…) gösterilecekse o yerin gerçek fotoğrafı ya da ona sadık 3B sahne kullanılır; yapay zekâ ile uydurma "Kapadokya" yapılmaz. Yer seçiminde önce Türkiye, sonra Türk yurtları (evren kitabı 4b).
- **Yasaklar (HUKUK):** tanınır gerçek kişi yüzü, marka/logo/tabela, plaka yok (gerekirse bulanıklaştırılır ya da kırpılır); Türk bayrağı fotoğrafı yalnız kanun ölçüsündeki gerçek bayrak, yapay zekâ bayrağı yok; Kâbe ve Mescid-i Nebevî arka plan yapılmaz; cami ve dinî mekân görseli saygılı ve sakin, üstüne oyun öğesi binmez.
- **Kalite ve okunurluk:** ekranın en az 2 katı çözünürlük (telefonda en az 1170 px genişlik), WebP/JPEG sıkıştırma; Grafik ayarı Düşük'te küçük boy yüklenir (G152). Yazı ve düğme görselin üstüne geliyorsa koyu ya da açık örtü katmanı konur, beyaz yazı açık zeminde kalmaz (19 Aralık dersi). Aydınlık ve Koyu temada ayrı ton.
- **Kayıt:** her görselin kaynağı, lisansı ve çekeni ürünün lisans dosyasına ve Yardım → "Lisanslar ve kaynaklar"a yazılır; yapay zekâ üretimi araç + tarih + istem özetiyle (HUKUK 14). Steam yapay zekâ beyanı Emre'nin son adımıdır.
- **Mevcut ürünler:** Gelişim Defteri G153 sütunundaki `⏳` ürünlerde ana ve arka plan görselleri sırayla değiştirilir; önce mağazadaki ürünler, her ürünün bir sonraki sürümünde. Değişen görsel cihazda (390×844, 844×390) gözle denetlenir.

### Okunurluk: açık zeminde açık yazı yok (Emre'nin kuralı, 21 Aralık 2026; bütün oyun, uygulama ve projeler, mevcut ve yeni)
Emre: "beyaz arka plana beyaz yazı fontundan vazgeç kankam artık, genel kural olarak da." (Yaşam Rehberi kerahat kartı: açık krem zeminde açık gri yazı okunmuyordu; ilk taramada iki temada 408 okunmayan yazı çıktı.) Gelişim Defteri G154.
- **Her yazı, gerçekte üstünde durduğu zemine göre okunur:** normal yazı en az 4,5:1, büyük/kalın başlık en az 3:1 kontrast (WCAG AA). Açık zeminde (krem, beyaz, altın, açık turuncu) yazı koyu; koyu zeminde açık.
- **Tema değişince yazı da değişir:** gece/koyu temada zemin koyulaşıyorsa o zeminin yazısı açılır; zemini temadan bağımsız açık kalan kart (uyarı kartı, altın şerit) sabit koyu yazı taşır. Zemin rengi olarak tanımlanan değişken (ör. `--band`) yazı rengi olarak kullanılmaz; yazı için ayrı değişken (`--band-text`) tutulur.
- **Fotoğraf ya da görsel üstündeki yazı:** altında koyu ya da açık örtü katmanı vardır (G153); beyaz yazı açık gökyüzüne düşmez.
- **Denetim:** ortak araç emreanduv/emreanduv-tamga-yolu `ortak/kontrast.py` (her sayfa × aydınlık ve koyu tema, her yazı zeminine göre ölçülür; kalan sorun varsa çıkış 1). Yayın öncesi kontrol bunu çalıştırır; tutmayan derleme mağazaya gitmez. Tuval (canvas) ve oyun sahnesi yazıları ekran görüntüsünde gözle denetlenir.

### Akıcılık: oyun telefonda kasmaz (Emre'nin kuralı, 21 Aralık 2026; bütün oyun, uygulama ve projeler, mevcut ve yeni)
Emre: "şu an burada çıkan sorunun diğer tüm oyun ve uygulamalarımızda çıkması da kuvvetle muhtemel; buradan öğrendiklerimizi evrenimize ve kurallarımıza işlemeli ve tüm oyun ve uygulamalarımıza uygulamalıyız." Kaynak: Malazgirt, iPhone ekran kaydı. 45. bölüm, 19 Aralık'ta saniyede 58 kare, 21 Aralık'ta 20 kare. Gelişim Defteri G155.
- **Ortak çekirdek DOM'a boşuna yazmaz:** Ayarlar satırı yazısını tazeleyen kod yazı değişmediyse dokunmaz (`if (el.textContent !== v) el.textContent = v`). Aksi halde kendi MutationObserver'ını tetikler; `ses-ayar.js` + `grafik-ayar.js` birlikte boşta saniyede ~60 tur dönüyordu. Düzeltme: `ortak/gozcu-duzelt.py <repo>`. Yeni bir ortak çekirdek gözcü (MutationObserver) kuruyorsa aynı kurala uyar.
- **Ekranda uçan yazı sınırlı:** "+15", "−3" gibi DOM yazıları aynı anda en çok 8; anlamsız yazı ("+0", tavandaki ordu) hiç çıkmaz. Sık olan efekt (ok, vuruş) DOM'a değil tuvale ya da 3B sahneye çizilir.
- **Ağır sahnede denenir:** akıcılık yalnız ilk bölümlerde değil, en ağır durumda ölçülür: son silah ve yükseltmeler, en kalabalık ordu, en çok düşman, şerbet ya da güç anı. Oyun mantığı (`step`) bir karede 2 ms'yi geçmez.
- **Grafik Otomatik koruyucudur (G152):** kare hızı 40'ın altına düşünce kendiliğinden bir kademe iner; yeni ürün ilk derlemeden Otomatik açık gelir.
- **Denetim:** `ortak/akicilik-denetimi.py <www>`: gözcü saniyede 5'ten çok tetikleniyorsa çıkış 1, derleme durur; boşta JS uyarıdır. Gelen her ekran kaydı `ortak/akicilik-denetimi.py --kayit <mp4>` ile ölçülür. Hedef: iPhone kaydında ağır sahnede de en az 50 kare/sn. Bir sürümde düşüş görülürse önceki kayıtla karşılaştırılır, sebep bulunmadan "telefon ısınmış" denmez.

### Sadelik: Nokia 3310 sağlamlığı, iPhone kolaylığı (Emre'nin kuralı, 23 Aralık 2026; bütün oyun, uygulama ve projeler, mevcut ve yeni)
Emre: "insanlara zahmet vermeyen, mümkünse full otomasyon, mümkünse sade basit; eskinin Nokia 3310'u, şimdinin iPhone kullanım kolaylığı olmalı her daim. Kendi kendini süren Tesla'ların çağında insanlara manuel vites araba satamayız." (Yaşam Rehberi: konum için il listesi yerine otomatik konum; Sepetim'de okut-ad-fiyat-adet-karar formu yerine tek düğmeyle arka arkaya okutma.) Gelişim Defteri G157, evren kitabı 18. bölüm. Geliştirme sürecindeki "Yüzde yüz otomasyon" kuralının kullanıcı tarafındaki karşılığıdır.
- **Önce kendiliğinden:** uygulamanın bulabildiği hiçbir şey kullanıcıya sorulmaz: konum, ilçe adı, dil (ilk ekrandaki dil sorusu hariç), ürün adı, saat dilimi, tema, grafik kademesi, önceki seçim. Bilgi telefonda, açık veride ya da önceki kayıtta varsa oradan gelir.
- **Varsayılan doğru olandır, istisna tek dokunuş:** çoğu kullanıcının yapacağı şey kendiliğinden olur (okutulan ürün "Aldım" sayılır); istisna sonradan tek dokunuşla düzeltilir ("Rafa bıraktım"). Her adımda onay sorusu yok.
- **Bir iş, bir düğme:** ana ekranda tek bir öne çıkan eylem; zorunlu form alanı yok, isteğe bağlı alanlar işin akışını kesmez (sonradan, satırın içinde). Aynı bilgi bir kez yazılır, sonra kendiliğinden tekrar kullanılır (bir ürünün fiyatı bir kez yazılınca öbür kayıtlarına da geçer).
- **Az ama öz:** menüde 6'dan fazla ana kapı yok; seyrek kullanılan her şey Menü'de. Yeni bir özellik eklemeden önce "bunu var olan bir akışın içine koyabilir miyim, ya da kendiliğinden yapabilir miyim" diye bakılır.
- **Sağlam:** internet yoksa, izin verilmemişse, veri bulunamazsa uygulama çalışmaya devam eder (yedek yol sessizce devreye girer: konum izni yoksa il listesi, ürün adı bulunamazsa barkod numarası).
- **Denetim:** her yeni ekran ve özellik için "kaç dokunuşta, kaç yazmayla biter" sayılır; yayından önce en sık iş en az dokunuşla yapılabiliyor mu bakılır. Kullanıcıdan bir şey isteyen her satır için "bunu biz bulabilir miyiz" sorusu cevaplanır.
