# Plum Hollow: devir notu

FarmVille tarzı izometrik çiftlik, ilk deneme (28 Aralık). Kullanıcı online olmasını istiyor; ayırt edici fikir ortak köy: komşular birlikte sipariş tamamlar, köye yapı gelir. Çizim, ad ve kod özgün. İngilizce ve Türkçe.

- `mantik.js`: bütün kurallar. Her hareket `yap(S, ad, veri, zaman)` kapısından geçer, durum düz JSON, süreler saat damgası, rastgelelik `S.r` tohumundan. Online'da aynı dosya sunucuda (ör. Firebase Functions) hareketi denetleyecek. Komşular şimdilik `komsu(i, seviye, zaman)` ile bilgisayar üretimi; ortak köyde komşu payı `komPay` ile zamana bağlı.
- Görüntü (28 Aralık: önce gerçekçi render yapıldı, kullanıcı "çok ciddi, daha tatlımsı olsun" dedi; şimdi oyuncak gibi tombul, parlak, iri gözlü. Bu tarzdan şaşma): nesneler Blender'da kodla modellenip Cycles ile render edilir. `arac/model/ortak.py` gereçler, `nesne.py <png klasörü> [ad ...]` render (`ORNEK=40` kalite; hepsi 3 süreçle ~8 dk), `paketle.py <png klasörü> <oyun klasörü>` -> `g/*.webp` + `resimler.js`. Kurulum: Python 3.13 sanal ortamı, `pip install bpy numpy pillow`. `cizim.js` bu resimleri basar, zemini desenlerden kurar, duman/çeşme/ateş gibi hareketleri çizer.
- `ses.js` sesler, `oyun.js` ekran ve kayıt (`plum-hollow-1`, değiştirme), `f/` yazı tipi.
- `arac/denge.js [dakika]` denge robotu, `arac/test.js <klasör>` tarayıcı testi, `arac/hiz.js` hız. Robotla 2-6. seviye ilk 30 dakika, 9. seviye 2,5 saatten sonra. Kullanıcı kazancın bol olmasını ve oyunun çabuk bitmesini istemiyor.
- Ayarlardaki "Büyük çiftliği dene" yalnız deneme içindir (8. seviye, kaydedilmez), mağaza sürümünde kaldırılacak.
- Kalanlar: kullanıcının yorumu; online (kullanıcı kod bilmiyor, bütün işi biz yapacağız, ondan yalnız Firebase hesabı ve izin istenecek): hesap, arkadaş kodu, ziyaret, hediye, ortak köy, sunucu denetimi, hesap silme; mağaza ve reklam; Android; ad kontrolü (web aramasında aynı adlı mobil oyun çıkmadı).
