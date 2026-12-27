# Pocket Fairground: devir notu

İzometrik lunapark kurma oyunu, ilk deneme. Kullanıcı "Lunapark Şehri" (oyuncubey.com) tarzı istedi; o sayfa bu ortamdan açılmadı, oyun görülmedi. Bu oyunun adı, çizimleri ve kodu özgün. İngilizce ve Türkçe.

- `mantik.js`: oyuncaklar ve fiyatlar (`TIP`), araziler (`ALAN`), görevler (`GOREV`), ziyaretçi davranışı, para. `cizim.js`: çizimler, her oyuncak kare kare hazırlanır. `ses.js`: sesler ve ezgi. `oyun.js`: ekran, yazılar, kayıt (`pocket-fairground-1`, değiştirme).
- `arac/denge.js [dakika]`: ne zaman ne açılıyor. `arac/test.js <klasör>`: tarayıcı testi.
- Denge (robot): ilk 10 dakikada korsan gemisi, 18'de dönme dolap, 28'de çarpışan arabalar, 47'de zincirli salıncak, 75'te düşüş kulesi. Kullanıcı kazancın bol olmasını ve oyunun çabuk bitmesini istemiyor.
- Kalanlar: kullanıcının yorumu, reklam ve mağaza, Android paketi (`last-gallon/android` örnek), ad kontrolü.
