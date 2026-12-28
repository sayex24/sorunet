# Pocket Fairground: devir notu

İzometrik lunapark kurma oyunu, ilk deneme. Kullanıcı "Lunapark Şehri" (oyuncubey.com) tarzı istedi; o sayfa bu ortamdan açılmadı, oyun görülmedi. Bu oyunun adı, çizimleri ve kodu özgün. İngilizce ve Türkçe.

- `mantik.js`: oyuncaklar ve fiyatlar (`TIP`), araziler (`ALAN`), ziyaretçi davranışı, para. `cizim.js`: çizimler, her oyuncak kare kare hazırlanır. `ses.js`: sesler ve ezgi. `oyun.js`: ekran, yazılar, kayıt (`pocket-fairground-1`, değiştirme).
- `arac/denge.js [dakika]`: ne zaman ne açılıyor. `arac/test.js <klasör>`: tarayıcı testi.
- Denge (robot): bir park 2-2,5 saat. Korsan gemisi 7-10, dönme dolap 19-26, çarpışan arabalar 25-33, perili köşk 45-57, düşüş kulesi 98-155. dakikada. Kullanıcı kazancın bol olmasını ve oyunun çabuk bitmesini istemiyor.
- İkinci tur (28 Aralık): 4 yeni oyuncak, 3 park (`PARK`, her biri sıfırdan, sonraki 9. seviyede açılır), tamirci ve maskot (`EKIP`), yağmur, akşam havai fişek, ziyaretçi kartı. Ayarlardaki "Test: açık park" yalnız deneme içindir, mağaza sürümünde kaldırılacak. `arac/test2.js` bunları dener.
- Üçüncü tur (28 Aralık): seviye yalnız görevle atlanır (`GOREV`, seviye başına 3 görev, 12'den sonra `gorevler` üretir; `gorevAl`). Sonraki park 9. seviyede açılır. Yolda hareketli trafik (`trafik`, `Cizim.araba`), zengin zemin, gölgeler. Robotla 9. seviye 33-45 dakika. `arac/hiz.js` hız ölçer.
- Kalanlar: kullanıcının yorumu, reklam ve mağaza, Android paketi (`last-gallon/android` örnek), ad kontrolü.
