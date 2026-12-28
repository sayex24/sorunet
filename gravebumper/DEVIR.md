# Gravebumper: devir notu

Yandan görünüşlü, arabayla zombi ezme ve güçlendirme oyunu (Earn to Die tarzı, ad, çizim ve kod özgün). Dünyaya açık, İngilizce ve Türkçe, telefonda hep yatay. Deneme: https://claude.ai/artifact/WixHh2DSSPSKL57cmVGEvS (güncellerken `f/` klasörü dahil bütün dosyaları aynı yere koy).

## Kullanıcının istekleri
Zombiye çarpınca belirgin yavaşlama (`CARP`), az para, uzun oyun, engebeli yol, varile çarpınca biraz benzin (`VARIL`), yeni haritaya sıfırdan başlama, her 2 sürüşte bir geçiş reklamı, mağazada reklam izleyip para. Görüntü ve akıcılık onaylandı (yeni iki bölüm ve yatay düzen gerçek telefonda denenmedi).

## Dosyalar
- `mantik.js`: yol, araç fiziği, zombiler, bölümler (`BOLUM`), araçlar ve fiyatlar (`ARAC`). `cizim.js`: bütün çizimler. `ses.js`. `oyun.js`: ekranlar, yazılar (`DIL`), mağaza, reklam, kayıt (`gravebumper-1`, değiştirme). `f/`: Saira yazı tipleri (OFL).
- `arac/denge.js`: kaç günde bittiğini ölçer (bölüm başına 18-27 gün). `arac/test.js`, `arac/test-magaza.js`: tarayıcı testleri. `arac/hiz.js [bölüm]`: hız, tek başına çalıştır. `arac/simge.js`: simge.
- `android/`: WebView, AdMob, Google Play ödemesi. Paket adı `com.gravebumper.game` (Play'e yüklenince değişmez). `gradle bundleRelease` mağaza dosyası, `gradle assembleRelease -Ptest` bölüm seçme düğmeli telefon denemesi. `local.properties` içine SDK yolu yazılır.
- İmza anahtarı (`gravebumper-yukleme.jks`, `imza.properties`) repoya KONMAZ, kullanıcıda durur.

## Gelir
Ürün kimlikleri: `para1`, `para2`, `para3` (tek kullanımlık), `reklamsiz` (kalıcı). Fiyatlar oyunda örnek, gerçeği Play'den gelir. Satın alınan para (`P.alt`) yeni haritada kalır, kazanılan sıfırlanır. Ödüllü reklam günde 5.

## Kalanlar
1. AdMob'da Gravebumper uygulaması ve iki reklam birimi (ödüllü, geçiş). Kimlikler `android/app/build.gradle` içine girince `-Pyayin` açılır; şu an yalnız deneme reklamı var.
2. Play Console: uygulama, 4 ürün, mağaza metni ve görseller (`magaza/gravebumper/`).
3. `gizlilik.html` `main` dalına konmalı, yoksa oyundaki bağlantı açılmaz.
4. iPhone.

- 28 Aralık: gerçek AdMob kimlikleri girildi (`-Pyayin`), sürüm 1.0.1 (kod 2), alımlar kayıttan 6 sn sonra onaylanıyor.

- 28 Aralık: adı Last Gallon'dı. Google Play'de aynı ad ve `com.lastgallon.game` paketi başkasına ait çıktı (Studio420), yayından önce Gravebumper / `com.gravebumper.game` yapıldı, yeni imza anahtarı, sürüm 1.0.0. `lisanslar.txt` yazı tipi ve kitaplık lisansları, mağazadaki "Lisanslar" düğmesinden açılır; pakette kalmalı.
