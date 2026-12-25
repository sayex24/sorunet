# Dolmuş Kaptanı: devir notu

Tek parmaklı yolcu bulmacası. Hedef: Play Store ve App Store, gelir reklam ve satın almadan. Kod HTML; sonra Android (AAB) ve iPhone paketine girecek. Aynı repodaki `son-mesaj/` ve `koca-sofra/` ayrı oyunlardır, kökteki `index.html` SoruNet'in gizlilik sayfasıdır: bu oyunla çalışırken onlara dokunma.

Demo: https://claude.ai/artifact/RBc4TSoDZXDAaPU5pNvcrV (slug `c3d65f2c-c437-4e63-9bee-46b6ee0a549a`, ilk sürüm `1798188299-a193`). Yeni sürüm aynı slug'a konur, güncel sürüm önce `get_artifact` ile okunur.

## Kural
Önü açık yolcuya dokun. Rengi öndeki dolmuşla aynıysa biner, değilse durakta bekler (5 yer). 3 kişi dolunca dolmuş kalkar, durakta bekleyenlerden uyanlar kendiliğinden biner. Durak dolu ve uyan yolcu yoksa kaybedilir. 4. bölümden itibaren engeller, 6. bölümden itibaren rengi gizli gazeteli yolcular gelir. 10'dan itibaren her 5 bölümde bir zor bölüm, her 10 bölümde yeni semt.

## Dosyalar
- `mantik.js`: kurallar ve bölüm üretici. Her bölüm gizli bir çözümle kurulur, çözülebilir olması garantidir.
- `bolumler.js`: 1-200. bölümlerin tohumları. Sonrası 101-200'ün aynalanmış ve renkleri değişmiş hali (`Mantik.level`).
- `cizim.js`: bütün çizimler (8 kişi, dolmuş, semtler, engeller).
- `oyun.js`: ekran, ses, can, mağaza, kayıt (`localStorage`, anahtar `dolmus-kaptani-1`, değiştirme).
- `arac/denge.js`: zorluk ölçer ve tohum seçer. `arac/test.js`: tarayıcı testleri.

## Gelir düzeni (fiyatlar örnek, reklam ve ödeme deneme)
- 5 can, 25 dakikada 1 can; kaybedince ya da bölümü bırakınca 1 can gider.
- Ödüllü reklam: devam et, altını 3 katla, can, güç, 30 altın. Bölüm arası reklam: 6. bölümden sonra, en sık 2,5 dakikada bir.
- Başlangıç paketi 39,99; Premium 79,99/ay (sınırsız can, reklamsız, günlük 100 altın); Reklamsız 99,99; altın 29,99 / 89,99 / 199,99 TL.
- Altınla: Geri al 60, Karıştır 100, Ek yer 80, can 120, dolmuş süsleri, kornalar.

## Ölçülenler
- Kullanıcı oyunun daha zor olmasını istedi, bölümler buna göre yeniden seçildi. 400 bölüm denendi, hepsi çözülebilir. İnsana benzeyen robotun kazanma oranı (normal / zor bölüm): 1-5 yaklaşık %100; 6-20 %64 / %33; 21-40 %48 / %18; 41-60 %38 / %12; 61-400 %39 / %11.
- İlk 60 bölüm ile 100, 150, 200, 201, 250 ve 333 ekranda baştan sona oynatıldı; 320, 360, 390 ve 820 piksel genişlikte test edildi.
- Denenmedi: gerçek telefon, seslerin kulağa nasıl geldiği.

## Kalan işler
1. Kullanıcının yorumuna göre zorluk ve can ayarı.
2. Android paketi (AAB): gerçek AdMob ve Google Play ödemesi, gizlilik politikası. 13 Kasım 2023'ten sonra açılan kişisel geliştirici hesabında önce 12 kişiyle 14 gün kapalı test gerekir.
3. iPhone: yıllık 99 dolarlık Apple geliştirici hesabı ve Mac ya da bulutta derleme.
