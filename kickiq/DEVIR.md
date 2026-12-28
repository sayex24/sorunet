# Kick IQ 3.1.2 (com.kickiq.game, sürüm kodu 15)
Futbol bilgi oyunu, TR+EN. `veri.js` bilgi tabloları, `soru.js` soruları üretir (3.665), `oyun.js` arayüz ve kayıt.
- Yeni bilgi: `veri.js`e ekle, `node arac/kontrol.js` ve `python3 arac/wiki.py <önbellek> oyuncu|stat|kupa` ile denetle.
- Test: `node arac/test.js <klasör>`, `node arac/kucuk.js <klasör>`, `node arac/tasma.js` (ekran boyları). Mağaza görselleri: `node arac/gorsel.js`. Simge: `node arac/simge.js`.
- Paket: `android/` içinde `gradle assembleRelease -Ptest` (deneme reklamlı APK), `gradle bundleRelease -Pyayin` (gerçek reklamlı AAB). İmza dosyaları depoda yok, kullanıcıda.
- 2.x kaydı file:// adresindeydi; ilk açılışta `aktar.html` okuyup köprüden taşır.
- Resimler: `arac/model/uret.py` (Blender) > `paketle.py` > `g/`. Tema: gece statı, lacivert.
- Ürünler: altin1, altin2, altin3, reklamsiz. Armalar kendi çizimimiz; gerçek amblem konmaz.
- Elle yazılan ~75 soru ve kulüp lakapları kaynakla tek tek karşılaştırılmadı.
- Bira, sigara, bahis markası taşıyan stat/kupa adı konmaz (içerik derecelendirmede Hayır dendi).

## Sırada (kullanıcı "sonra yapacağız" dedi, 28 Aralık 2026)
1. Kodla meydan okuma, sunucusuz: mod + zorluk + aynı 10 soru + puan kısa koda sığar, WhatsApp'tan paylaşılır; arkadaş aynı soruları aynı sırayla oynar, puanlar yan yana çıkar, "Rövanş iste" kodu geri yollar. Kod soru veri sürümünü de taşımalı.
2. Canlı düello (Firebase): oda kodu, 3-2-1, aynı anda aynı soru, hızlıya fazla puan, hazır emoji; serbest sohbet yok. Veri güvenliği, gizlilik sayfası ve IARC anketi yenilenir. Firebase kurulumunu kullanıcı panel komutuyla yapar.
