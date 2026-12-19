#!/usr/bin/env bash
# Yayın öncesi kontrol: mağazaya giden her derleme bundan geçer. Bir şey eksikse derleme DURUR.
set -u
hata=0
dal="${GITHUB_REF_NAME:-$(git rev-parse --abbrev-ref HEAD)}"
if [ "$dal" != "main" ]; then echo "::error::Mağaza derlemesi yalnız main dalından alınır (bu dal: $dal)"; hata=1; fi
kontrol() { if ! grep -rq -- "$2" $1; then echo "::error::Eksik: $3 ($1 içinde '$2' yok)"; hata=1; else echo "✓ $3"; fi; }
kontrol www/index.html 'Bir Mr. Anduv! yapımıdır.' 'Ana ekranda imza'
kontrol www/index.html 'id="ovLang"' 'İlk ekranda dil seçimi'
kontrol www/index.html 'id="bHelp"' 'Nasıl Oynanır (ana menü)'
kontrol www/index.html 'id="bShare"' 'Arkadaşına öner'
kontrol www/index.html 'id="setRate"' 'Puan ver (Ayarlar)'
kontrol www/index.html 'id="setFeed"' 'Bize yaz (Ayarlar)'
kontrol www/index.html 'id="setErase"' 'Verilerimi sil (Ayarlar)'
kontrol www/index.html 'id="bMola"' 'Mola düğmesi (G128)'
kontrol www/js "visibilitychange',()=>{if(document.hidden" 'Arka planda kendiliğinden mola (G128)'
kontrol www/js 'function coachTick' 'Rehber (ipucu kartları)'
kontrol www/js 'InAppReview' 'Uygulama içi puan'
kontrol www/js 'tp-kabuk' 'Klasik kumanda (Kurt Yolu ölçüsü)'
kontrol www/js 'KeyW' 'Klavye WASD + oklar'
kontrol www/js 'TAM_URUN' 'Tam Sürüm'
kontrol www/index.html 'bildirim-ortak.js' 'Oyunun dünyasından bildirim'
kontrol www/index.html 'wakeLock' 'Ekran uyanık (web)'
kontrol ios/App/App/AppDelegate.swift 'isIdleTimerDisabled = true' 'Ekran uyanık (iOS)'
kontrol package.json '@capacitor-community/in-app-review' 'In-App Review eklentisi'
kontrol package.json '@capacitor/share' 'Paylaş eklentisi'
SURUM="${SURUM:-$(node -p "require('./package.json').version" 2>/dev/null)}"
if [ -n "${SURUM:-}" ] && [ -f store/SON-SURUM ]; then
  son=$(cat store/SON-SURUM)
  if [ "$(printf '%s\n%s\n' "$son" "$SURUM" | sort -V | head -1)" != "$son" ]; then echo "::error::Sürüm geri gidiyor: $SURUM < $son"; hata=1; else echo "✓ Sürüm $SURUM ≥ $son"; fi
fi
if python3 araclar/turkce-yazi-kontrol.py www; then :; else hata=1; fi
# Ses koruyucu (CLAUDE.md "Ses koruyucu"): arka plandan dönünce ses geri gelsin
if grep -q 'ses-kurtarici.js' www/index.html && grep -q 'W.sesKurtar = later' www/ses-kurtarici.js && grep -q 'SesKoruyucu.shared.baslat' ios/App/App/AppDelegate.swift; then echo "✓ ses koruyucu (JS + iOS)"; else echo "::error::Ses koruyucu eksik (ses-kurtarici.js, AppDelegate SesKoruyucu)"; hata=1; fi
# Tanımsız isim (10 Aralık 2026; Malazgirt dersi: 8 Aralık'ta silinen bir tanım 696 bölümü açılmaz yapmıştı, node --check görmez)
if bash araclar/tanimsiz-denetimi.sh www; then echo "✓ tanımsız isim yok"; else echo "::error::Tanımsız isim var (araclar/tanimsiz-denetimi.sh)"; HATA=1; hata=1; fi
if node araclar/gece-erisim.cjs >/tmp/gece-erisim.txt; then echo "✓ Gece Yolu: 1923 bölümün hepsine erişilir"; else cat /tmp/gece-erisim.txt; echo "::error::Gece Yolu erişilebilirlik denetimi (araclar/gece-erisim.cjs)"; hata=1; fi
[ $hata -eq 0 ] && echo "Yayın kontrolü geçti." || { echo "Yayın kontrolü BAŞARISIZ — derleme durduruldu."; exit 1; }
