# Pişti Ocağı (geçici ad) - canlı pişti
- `mantik.js` kurallar ve rakip (telefon + sunucu ortak), `oyun.js` ekran, `ag.js` bağlantı, `ayar.js` depoda boş; gerçeği `android/ayar.js` (key + sunucu, depoda yok).
- Kimlik Firebase (misafir/Google); gold, eşya, maç: `sunucu/` (Cloudflare Worker + Durable Objects, ücretsiz paket). Telefona yalnız kendi kartları gider, bilinmeyen kartlar 100+ numara alır. Hesabı ve sonucu sunucu yazar.
- Sunucu denemesi: `cd sunucu && npm i && echo DENEME=1 > .dev.vars && npx wrangler dev --port 8799`; sonra `node sunucu/test.js`, `node arac/canli.js <klasör> oda|gold`, `node arac/hesap.js <klasör>`. `.dev.vars` ASLA yayına gitmez.
- Sunucu gerektirmeyen: `arac/denge.js`, `arac/test.js`, `arac/dagit.js`. Kullanıcının odasına katılma: `arac/katil.js <KOD> <klasör>`.
- `kurallar.json`: eski Firebase veritabanı artık kapalı; oyuncu yalnız eski kaydını okuyup silebilir (sunucu gold taşıması ilk girişte bir kez, en çok 10.000).
- Portreler `arac/karakter.js`, resimler `arac/model/uret.py`.
- Eksik: Facebook girişi, reklam ödülünün sunucu doğrulaması (AdMob SSV; şimdi günde 5 sınırı var), Play imzalama SHA-1'inin Firebase'e eklenmesi.
- Bilinen kalan: çok sayıda misafir hesapla gold toplama (Google incelemesi için 1.000/5.000 masaları misafire açık; gold satışı açılırken wrangler.toml içinde GOOGLE_MASA=1 yap ve Play'de uygulama erişimine test hesabı ekle), reklam ödülü beyan.
- Yayındaki sunucu: https://pisti-ocagi.oyun-ocagi.workers.dev (Cloudflare gamesyx1 hesabı). Yayınlama: `.dev.vars` yokken `CLOUDFLARE_API_TOKEN=proxy-injected CLOUDFLARE_ACCOUNT_ID=... npx wrangler deploy`. Gerçek deneme: `arac/gercek.js`.

## Gold satışı (1.1.0, kapalı)
- `sunucu/src/satin.js`: jeton Google Play'e sorulur, tek hesaba bir kez verilir, sunucu tüketir, 4 saatte bir iadeler geri alınır. Testler: `sunucu/satin-test.js`, `arac/satin.js` (8798, `.dev.vars.satin` içinde DENEME, SATIS=1, GP, GOOGLE_ANAHTAR).
- Açmak için: Cloudflare gizli değişkeni GOOGLE_ANAHTAR (hizmet hesabı JSON), wrangler.toml SATIS=1 ve GOOGLE_MASA=1, Play'de gold1/2/3 etkin, mağaza yazısından "satın alınamaz" çıkar, IARC ve uygulama erişimi (test hesabı) yenilenir. Uygulama güncellemesi gerekmez.

## Davet bağlantısı (1.1.0)
- `sunucu/src/davet.js`: `/o/KOD` sayfası, WhatsApp önizlemesi ve `/.well-known/assetlinks.json`. Uygulama `/o/` bağlantılarını açar, kod `window.davet(kod)` ile oyuna gelir. Test: `arac/davet.js`.
- Bedava odada iki telefon da oyunun başındayken başlar (`uz` iletisi).
- Eksik: Google'ın ÖNCEKİ imza anahtarının SHA-256'sı `IZ` listesine eklenmeli (eski Android'de bağlantı doğrudan açılsın diye; yoksa web sayfasındaki "Oyunu aç" çalışır).

## 1.2.0
- Arkadaş odası: 0, 100 ya da 500 gold (`ars=1`, katılan `teklif` görüp `kabul` eder, günde 20 gold maçı, lig puanı yok). Rövanş her yerde: iki taraf isteyince bedel yeniden alınır. Seri skoru `D.seri`, oda 10 dakika rövanşsız kalınca kapanır ve sıfırlanır. İstemci sürümü masaya `?s=2` ile bildirilir (1.0/1.1 bedelli odaya giremez, `surum`). Test: `arac/arkadas.js`.
- Ana sayfa örnekleri `arac/tasarim/ana.js`, kullanıcı seçimi bekleniyor.

## 1.3.0
- Görevler, 7 günlük hediye (`sunucu/src/oyuncu.js`), haftalık lig (`sunucu/src/lig.js`, tek nesne, pazartesi 00:00 TR). Puan ve görev yalnız sunucudaki maçtan; telefondaki bot maçı `botmac` beyanı (30 sn aralık, küçük ödül). Test: `sunucu/lig-test.js`.
- Ana sayfa: kullanıcı 3. örneği seçti, uygulandı.

## 1.4.0
- Güncelleme penceresi: `guncelBak()` (Play In-App Updates) -> `yeniSurum(kod)` -> panel -> Google'ın güncelleme ekranı ya da Play sayfası. "Daha sonra" bir gün susturur. Zorunlu güncelleme: wrangler.toml `ENAZ`=en düşük sürüm kodu. Yalnız 1.4.0 ve sonrasında çalışır.

## 1.4.1 (29 Aralık 2026)
- Canlı masada rakibin takma adı görünür (`sunucu/src/ad.js` gorunurAd). Ad hiç değiştirilmemişse lig adı + numara. 1.4.2: haftalık ligde de takma ad var (`Lig.ad` sütunu; kaydet ve lig çağrısında güncellenir).
- Türkçe/İngilizce küfür, yetkili taklidi, telefon/site içeren ad kaydedilmez (`yasak`, yanıtta `adret`). Test: `node sunucu/ad-test.mjs`.
- Aynı anda arayan iki kişi birbirini kaçırıyordu: ikinci, masayı açan bağlanmadan gelince 'bos' alıyordu. Artık en çok 5 sn bekler. Test: `node sunucu/yaris-test.js` (100 gold sırasını kullanan başka testle aynı anda koşturma).

## 1.4.3 (29 Aralık 2026)
- "El bitti" penceresindeyken bağlantı kopup yeni el başlayınca pencere kalıyordu (masaAl, yeni=0). Test: `node arac/el-kopma.js [port]`.
- Alınan kartlar toplanana kadar ortada duruyor (`yerles`).

## 1.4.4 (29 Aralık 2026) genel hata taraması
- `arac/zorla.js` (rastgele kopma), `arac/durum.js` (iptal, çift basma, uzun kopma; 100 gold sırasını paylaşır, senaryoları tek tek koştur), `arac/tarama.js` (taşan yazı, 5 ekran boyu).
- Düzelen: isim üstten kırpılıyordu, ilk açılıştaki takma ad açıklaması eskiydi, 320 px'te taşan yazılar.

## 1.4.5 (31 Aralık 2026) gold açıkları
- Canlı masaya bilgisayar oturursa masa bedavaya döner (`D.bahis=0`): gold ve lig puanı hareket etmez. Bilgisayar maçları haftalık lige günde en çok 5 kez yazılır.
- Hesaptan hesaba aktarma: arkadaş odasında günlük net kazanç 1000 golda ulaşınca, canlı masada aynı rakiple 10 maçtan sonra `sinir`. Test: `sunucu/acik-test.js <port>`.
- Ödeme, hesap özeti (obfuscatedExternalAccountId) uyuşmazsa ya da yoksa verilmez.
- İkinci saldırı denemesi (31 Aralık): arayıp bağlanmayan biri eşleşme sırasını kilitleyebiliyordu. Artık sıraya masaya bağlanan girer (`Sira.hazir`), rakip oturunca silinir (`cik`); bekleyen varken ikinci bağlanan `bos` alıp yeniden arar. Tür başına sınır `Oyuncu.cok` (ara 25, oda 10, lig 30, sil 5 / dk), masada 5 sn'de 40 ileti. Test: `sunucu/saldiri-test.js <port>`.
- Bilinen: ücretsiz Cloudflare günde 100 bin istekle sınırlı, istek yağmuru oyunu o gün durdurabilir (ücretli plan ya da kendi alan adı gerekir). Reklam ödülü telefondan beyan (günde en çok 5x100).

## 1.4.6 (31 Aralık 2026) reklam
- Kişiselleştirilmiş reklam oyuncunun izniyle: ilk maçtan sonra bir kez sorulur (`krSor`), Ayarlar'dan değişir, `Android.kisisel(bool)`. İzin yoksa `npa=1`. UMP formu gereken ülkelerde (izinGerek) seçim formdan. İçerik sınırı PG yerine T (13+ oyun, MA konmaz). Reklam gelmeyince bekleme 1-2-4-8-15 dk. Test: `arac/reklam-izni.js`.
