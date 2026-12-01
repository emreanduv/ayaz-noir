// Ayaz: İstanbul karından haberler (G109; çekirdek bildirim-ortak.js)
BildirimOrtak.kur({
  urun: 'ayaz',
  dil: () => { try { return (JSON.parse(localStorage.getItem('ayaz_v1') || '{}').lang) === 'en' ? 'en' : 'tr'; } catch (e) { return 'tr'; } },
  mesajlar: {
    tr: [
      ['Kar dinmedi', 'Karaköy’de vapurlar seferleri kısalttı. Tünel’in ışıkları gece yarısına kadar yanık.'],
      ['Selim’den not', '“Tünel’de buluşalım. Kimseye söyleme.” Kâğıt hâlâ cebinde.'],
      ['Üsküdar, gece', 'Kız Kulesi’nin ışığı karın içinden zor seçiliyor. Sokaklar sessiz.'],
      ['Galata damlarında', 'Bacalardan duman, çatılarda ayak izleri. Biri yine damlarda.'],
      ['Çay demlendi', 'İnce belli bardakta sıcak bir çay. Ayaz’ın gecesi uzun.'],
      ['Liman yolu', 'Antrepoda sandıklar boşaltılıyor. Rüstem’in adamları geceyi bekliyor.'],
      ['Karaköy’de fısıltı', 'Sokakta Kar diye bir şeyden söz ediliyor. Kimse adını yüksek sesle söylemiyor.']
    ],
    en: [
      ['The snow keeps falling', 'Ferries at Karaköy have cut back their runs. The Tünel lights stay on until midnight.'],
      ['A note from Selim', '“Meet me at the Tünel. Tell no one.” The paper is still in your pocket.'],
      ['Üsküdar, night', 'The light of the Maiden’s Tower barely shows through the snow. The streets are silent.'],
      ['On the Galata rooftops', 'Smoke from the chimneys, footprints on the roofs. Someone is up there again.'],
      ['The tea is ready', 'A hot glass of tea. It is a long night for Ayaz.'],
      ['The harbour road', 'Crates are being unloaded at the warehouse. Rüstem’s men are waiting for nightfall.'],
      ['Whispers in Karaköy', 'People on the street talk about something called Kar. Nobody says it out loud.']
    ]
  },
  ayarSatiri: '#setHelp',
  silDugmesi: '#setErase',
  kayitAnahtari: /^ayaz_v1$/,
  renk: { zemin: '#121822', yazi: '#e9eef3', vurgu: '#e2b866' }
});
