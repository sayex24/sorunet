# Plum Hollow: devir notu

FarmVille tarzı izometrik çiftlik, ilk deneme (28 Aralık). Kullanıcı online olmasını istiyor; ayırt edici fikir ortak köy: komşular birlikte sipariş tamamlar, köye yapı gelir. Çizim, ad ve kod özgün. İngilizce ve Türkçe.

- `mantik.js`: bütün kurallar. Her hareket `yap(S, ad, veri, zaman)` kapısından geçer, durum düz JSON, süreler saat damgası, rastgelelik `S.r` tohumundan. Online'da aynı dosya sunucuda (ör. Firebase Functions) hareketi denetleyecek. Komşular şimdilik `komsu(i, seviye, zaman)` ile bilgisayar üretimi; ortak köyde komşu payı `komPay` ile zamana bağlı.
- `cizim.js` çizimler, `ses.js` sesler, `oyun.js` ekran ve kayıt (`plum-hollow-1`, değiştirme), `f/` yazı tipi.
- `arac/denge.js [dakika]` denge robotu, `arac/test.js <klasör>` tarayıcı testi, `arac/hiz.js` hız. Robotla 2-6. seviye ilk 30 dakika, 9. seviye 2,5 saatten sonra. Kullanıcı kazancın bol olmasını ve oyunun çabuk bitmesini istemiyor.
- Ayarlardaki "Büyük çiftliği dene" yalnız deneme içindir (8. seviye, kaydedilmez), mağaza sürümünde kaldırılacak.
- Kalanlar: kullanıcının yorumu; online (kullanıcı kod bilmiyor, bütün işi biz yapacağız, ondan yalnız Firebase hesabı ve izin istenecek): hesap, arkadaş kodu, ziyaret, hediye, ortak köy, sunucu denetimi, hesap silme; mağaza ve reklam; Android; ad kontrolü (web aramasında aynı adlı mobil oyun çıkmadı).
