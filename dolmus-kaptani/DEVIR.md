# Dolmuş Kaptanı: devir notu

Tek parmaklı yolcu bulmacası. Hedef: Play Store ve App Store, gelir reklam ve satın almadan. Kod HTML; sonra Android (AAB) ve iPhone paketine girecek. Aynı repodaki `son-mesaj/` ve `koca-sofra/` ayrı oyunlardır, kökteki `index.html` SoruNet'in gizlilik sayfasıdır: bu oyunla çalışırken onlara dokunma.

Demo: https://claude.ai/artifact/RBc4TSoDZXDAaPU5pNvcrV (slug `c3d65f2c-c437-4e63-9bee-46b6ee0a549a`, ilk sürüm `1798188299-a193`). Yeni sürüm aynı slug'a konur, güncel sürüm önce `get_artifact` ile okunur.

## Kural
Önü açık yolcuya dokun. Rengi öndeki dolmuşla aynıysa biner, değilse durakta bekler (5 yer). 3 kişi dolunca dolmuş kalkar, durakta bekleyenlerden uyanlar kendiliğinden biner. Kurallar ekrandaki dolmuşa bağlıdır: yenisi yanaşana kadar dokunulan herkes durakta yer kaplar (`Mantik.bekliyor`, `ilerle`; kullanıcı hızlı basınca durağın atlandığını buldu, 1.0.6'da düzeldi). Durak dolu ve uyan yolcu yoksa kaybedilir. 4. bölümden itibaren engeller, 6. bölümden itibaren rengi gizli gazeteli yolcular gelir. 10'dan itibaren her 5 bölümde bir zor bölüm, her 10 bölümde yeni semt.

## Dil (kullanıcı oyunu dünyaya açacak)
Türkçe ve İngilizce. İlk açılışta sorulur (`dilSec`, `P.dil`), sonra ana ekrandaki TR/EN düğmesinden ve Ayarlar'dan değişir; eski kayıtlar Türkçe açılır. İngilizce adı "Dolmuş Driver", Türkçe adı "Dolmuş Kaptanı" (Android `values` ve `values-tr`; AdMob'daki ad Dolmuş Driver). Yazılar `dil.js` tablosunda, anahtar Türkçe yazının kendisi. Yeni yazı eklenince tabloya da ekle, `arac/test-dil.js` eksiği bulur. Play'de varsayılan dil İngilizce.

## Zorluk sırası (kullanıcı ilerledikçe eklensin istedi)
12 örtülü dolmuş, 22 iki arkadaş, 32 pazar arabası (durakta 2 yer), 42 aceleci yolcu (hamle sayar), 52 yağmur (4 yer), 60'tan itibaren her 20 bölümde bir patron bölümü (hepsi birden, 5 kat ödül). Her yenilik ilk bölümünde tek başına gelir ve bir kez tanıtılır (`YENI`, `P.gor`), sonra en çok üçü karışır (`Mantik.ozel`). Önerilip eklenmeyenler: uyuyan yolcu, 2/4 kişilik dolmuş, iki şerit, turnike, kilitli kapı.
İlk girişte 3 sayfalık anlatım açılır (`ogren`), sonra ana ekrandaki Yardım ve Ayarlar'dan açılır. Oyunda "joker" denir.

## Dosyalar
- `mantik.js`: kurallar ve bölüm üretici. Her bölüm gizli bir çözümle kurulur, çözülebilir olması garantidir.
- `bolumler.js`: 1-120. bölümlerin tohumları. Sonrası 21-120'nin aynalanmış ve renkleri değişmiş hali (`Mantik.level`).
- `cizim.js`: bütün çizimler (8 kişi, dolmuş, semtler, engeller).
- `oyun.js`: ekran, ses, can, mağaza, kayıt (`localStorage`, anahtar `dolmus-kaptani-1`, değiştirme).
- `s/`: kaptanın sesi. Kullanıcı yapay sesleri beğenmedi, `oyun.js` içinde `KAPTAN=0` ile kapalı ve AAB'ye konmuyor; ElevenLabs ödemesi çözülünce ya da gerçek kayıt gelince açılacak (`arac/seslendir.py`, Chatterbox Multilingual modeli, MIT; modelin kendi sesi, kopya ses yok). `f/`: yazı tipleri (OFL).
- `android/`: Android projesi. WebView + AdMob + Google Play ödemesi; oyun `window.Android` köprüsünü kullanır. Paket adı `com.dolmuskaptani.oyun`, reklam kimlikleri `app/build.gradle` içinde: normal derleme deneme reklamı, `gradle bundleRelease -Pyayin` gerçek reklam gösterir. Herkese açık sürüm mutlaka `-Pyayin` ile, `versionCode` artırılarak derlenir. İmza anahtarı repoya KONMAZ, kullanıcıda durur.
- `gizlilik.html`: gizlilik politikası. `../magaza/dolmus-kaptani/PLAY-STORE.md`: mağaza metinleri, formlar, ürün listesi, yayın sırası. `../magaza/dolmus-kaptani/video/`: tanıtım videoları (`arac/video/uret.js`).
- `arac/test-kopru.js`: reklam ve satın alma köprüsünün testi.
- `arac/denge.js`: zorluk ölçer ve tohum seçer. `arac/test.js`: tarayıcı testleri.

## Hız (kullanıcı 1.0.3'ün telefonda kastığını söyledi, 1.0.4'te düzeltildi)
`#zemin` tuvali sabit manzara, yalnız değişince çizilir. `#game` her karede hazır resim basar (`Cizim.bas`). 1.0.5: kullanıcı dokununca kastığını söyledi; bekleyen yolcular `#halk` katmanına alındı (sadece hamlede çizilir), dolmuş resimleri boş karede hazırlanır (`hazirlik`), kayıt 0,5 sn sonra yapılır. Oyunda bölüm adına 5 kez hızlı dokununca kare hızı görünür. Yeni bir şey çizerken her karede yol/şekil çizme, `Z.bas` kullan. Çözünürlük en çok 2 kat, yavaş telefonda 1.6 ve 1.25'e iner. 4 kat yavaşlatılmış işlemcide 60. bölüm karesi 97 ms'den 2,6 ms'ye indi.

## Gelir düzeni (fiyatlar örnek, reklam ve ödeme deneme)
- Kullanıcı altının az, satın almanın ön planda olmasını istedi. Başlangıç 60 altın; bölüm 5-8, zor bölüm 15-24; günlük hediye 15-45.
- 5 can, 25 dakikada 1 can; kaybedince ya da bölümü bırakınca 1 can gider.
- Ödüllü reklam: devam et (bölümde 1), altını 2 katla, günde 4 can, 3 güç, 3 kez 15 altın. Bölüm arası reklam: 6. bölümden sonra, en sık 2,5 dakikada bir.
- Teklifler: durak dolunca Kurtarma paketi 19,99; ikinci kayıptan sonra Başlangıç 39,99; can bitince Premium 79,99/ay (sınırsız can, reklamsız, günlük 100 altın). Ayrıca Reklamsız 99,99; altın 29,99 / 89,99 / 199,99 TL. Hepsi `satin()` işlevinden geçer, gerçek ödeme oraya bağlanacak.
- Altınla: devam 150 (sonra 300, 450), Geri al 90, Karıştır 150, Ek yer 120, canlar 150, süsler 600-2.500, kornalar 300-1.200.

## Ölçülenler
- Kullanıcı iki kez daha zor istedi. 400 bölüm denendi, hepsi çözülebilir. Tohumlar `usta` robotuna göre seçildi (hamle başına devam oyunları deneyen dikkatli oyuncu; gazeteli yolcuların rengini bilir, örtülü ve uzaktaki dolmuşları bilmez). 12 sonrası hedef: normal %70, zor %35, patron %30; 24 bölümde ölçülen %73 / %40. Dalgın robotta 22 sonrası yaklaşık %13 / %4.
- İlk 60 bölüm ile 100, 150, 200, 201, 250 ve 333 ekranda baştan sona oynatıldı; 320, 360, 390 ve 820 piksel genişlikte test edildi.
- Denenmedi: gerçek telefon, seslerin kulağa nasıl geldiği.

## Kalan işler
1. Kullanıcının yorumuna göre zorluk ve can ayarı.
2. Android: 1.0.7 kapalı testte (deneme reklamı). Kullanıcı kapalı testte de gerçek reklam istedi: 1.0.9 (kod 10) `-Pyayin` ile derlenir, kullanıcı ve testçiler AdMob'da test cihazı olarak eklenmeli. İmza anahtarı ilk sohbette. Derleme: AAB derlendi (`gradle bundleRelease`; Maven ara sıra yanlış 404 verir, tekrar dene), telefonda denenecek, AdMob kimlikleri girildi, gizlilik sayfası yayında (`main` dalı; sayfa değişirse oraya da gönder). 13 Kasım 2023'ten sonra açılan kişisel geliştirici hesabında önce 12 kişiyle 14 gün kapalı test gerekir.
3. iPhone: yıllık 99 dolarlık Apple geliştirici hesabı ve Mac ya da bulutta derleme.
