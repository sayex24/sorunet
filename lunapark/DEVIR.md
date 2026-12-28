# Pocket Fairground: devir notu

İzometrik lunapark kurma oyunu, ilk deneme. Kullanıcı "Lunapark Şehri" (oyuncubey.com) tarzı istedi; o sayfa bu ortamdan açılmadı, oyun görülmedi. Bu oyunun adı, çizimleri ve kodu özgün. İngilizce ve Türkçe.

- `mantik.js`: oyuncaklar ve fiyatlar (`TIP`), araziler (`ALAN`), ziyaretçi davranışı, para. `cizim.js`: çizimler, her oyuncak kare kare hazırlanır. `ses.js`: sesler ve ezgi. `oyun.js`: ekran, yazılar, kayıt (`pocket-fairground-1`, değiştirme).
- `arac/denge.js [dakika]`: ne zaman ne açılıyor. `arac/test.js <klasör>`: tarayıcı testi.
- Denge (robot): bir park 2-2,5 saat. Korsan gemisi 7-10, dönme dolap 19-26, çarpışan arabalar 25-33, perili köşk 45-57, düşüş kulesi 98-155. dakikada. Kullanıcı kazancın bol olmasını ve oyunun çabuk bitmesini istemiyor.
- İkinci tur (28 Aralık): 4 yeni oyuncak, 3 park (`PARK`, her biri sıfırdan, sonraki 9. seviyede açılır), tamirci ve maskot (`EKIP`), yağmur, akşam havai fişek, ziyaretçi kartı. Ayarlardaki "Test: açık park" yalnız deneme içindir, mağaza sürümünde kaldırılacak. `arac/test2.js` bunları dener.
- Üçüncü tur (28 Aralık): seviye yalnız görevle atlanır (`GOREV`, seviye başına 3 görev, 12'den sonra `gorevler` üretir; `gorevAl`). Sonraki park 9. seviyede açılır. Yolda hareketli trafik (`trafik`, `Cizim.araba`), zengin zemin, gölgeler. Robotla 9. seviye 33-45 dakika. `arac/hiz.js` hız ölçer.
- Mağaza ve reklam (28 Aralık): ödüllü reklamlar (bedava para günde 6, 5 dakika çift kazanç, sen yokken kazancı 2 katı, seviye hediyesi), her 2 seviyede bir geçiş reklamı. Ürün kimlikleri: `baslangic`, `para1`, `para2`, `para3`, `kart` (Park Kartı), `reklamsiz`; `baslangic`, `kart`, `reklamsiz` kalıcı, Android tarafında tüketilmez. Köprü `last-gallon/android` ile aynı; `kart` ve `baslangic` geri yüklenince `alindi(id,jeton,true)` gelmeli. `arac/test-magaza.js`.
- Android (28 Aralık): `android/`, paket `com.pocketfairground.game`, dik ve yatay açılır. `gradle bundleRelease` = AAB, `assembleRelease -Ptest` = deneme APK'sı (test parkı düğmesi açık). İkisi de Google deneme reklamlı; `-Pyayin` gerçek AdMob kimlikleri girilene kadar durur. İmza anahtarı kullanıcıda, depoya konmaz. Yazı tipleri `f/` içinde. `arac/gorsel.js [simge]` mağaza görsellerini üretir (`magaza/lunapark`).
- Alımlar kayıttan 6 sn sonra onaylanır (kayıt diske insin). Last Gallon'da (`last-gallon/oyun.js`, `alindi`) hâlâ hemen onaylanıyor; gerçek reklamlı AAB'den önce aynısı yapılmalı.
- Testler `arac/sunucu.js` ile http üzerinden açılır; file:// yenilemede kaydı bazen boş veriyor, http'de 72 denemede hiç olmadı.
- Kalanlar: gerçek telefonda deneme, AdMob kimlikleri, gizlilik sayfasının `main` dalında yayına alınması, Play Console ürünleri, ad kontrolü.
