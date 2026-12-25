# Dolmuş Kaptanı: Play Console'a girilecek her şey

## Mağaza girişi
**Uygulama adı**
> Dolmuş Kaptanı: Yolcu Bulmaca

**Kısa açıklama**
> Yolcuyu kendi rengindeki dolmuşa bindir, durağı doldurma. İstanbul bekliyor!

**Tam açıklama**
> Kadıköy, Kadıköy! Hadi bakalım, kalkıyoruz!
>
> Meydan yolcu dolu, dolmuşlar sırada. Önü açık yolcuya dokun, kendi rengindeki dolmuşa binsin. Rengi tutmayan yolcu durakta bekler. Ama dikkat: durakta sadece 5 kişilik yer var. Durak dolarsa sefer biter!
>
> NASIL OYNANIR?
> • Yolcuya dokun, aynı renkteki dolmuşa bindir.
> • 3 yolcu binince dolmuş kalkar, sıradaki gelir.
> • Sonraki dolmuşların rengine bak, hamleni önceden hesapla.
> • Gazete okuyan yolcunun rengi, önü açılınca belli olur.
>
> NELER VAR?
> • İlerledikçe gelen sürprizler: örtülü dolmuş, el ele iki arkadaş, pazar arabası, aceleci yolcu, yağmur ve patron bölümleri
> • Kolay başlayan, gittikçe zorlaşan yüzlerce bölüm
> • Kadıköy'den başlayan, değişen İstanbul manzaraları
> • Geri al, Karıştır ve Ek yer jokerleri
> • Dolmuşun için süsler, birbirinden farklı kornalar
> • Her gün büyüyen günlük hediye
> • Tek parmakla oynanır, internet olmadan da açılır
>
> Oyun ücretsiz oynanır. Reklam ve isteğe bağlı uygulama içi satın alma içerir. Kaptan Premium aboneliği her ay otomatik yenilenir, Google Play'den istediğin zaman iptal edilir.
>
> Direksiyon sende kaptan. Yolun açık olsun!

**Kategori:** Oyun, Bulmaca. **Etiketler:** Bulmaca, Renk eşleştirme, Basit eğlence, Çevrimdışı.
**E-posta:** sirinb2434@gmail.com
**Gizlilik politikası:** https://sayex24.github.io/sorunet/dolmus-kaptani/gizlilik.html

**Dosyalar (bu klasörde):** simge-512.png, kapak-1024x500.png, ekran-1 … ekran-4.png. Tanıtım videosu: video/yatay.mp4 YouTube'a "Liste dışı" ya da "Herkese açık" yüklenir (para kazanma kapalı, yaş sınırı yok), linki "Tanıtım videosu" alanına yapıştırılır.

## Uygulama içeriği formları
- **Reklam:** Evet, reklam içeriyor.
- **Uygulama erişimi:** Bütün özellikler özel erişim olmadan kullanılabilir.
- **Hedef kitle:** 13-15, 16-17, 18 ve üzeri. 13 yaş altını seçme. "Çocukların ilgisini çekebilir mi?" sorusu çıkarsa dürüst cevap ver: çizgi karakterler var, oyun çocuklara yönelik değil.
- **İçerik derecelendirme:** Kategori Oyun. Şiddet, korku, cinsellik, küfür, uyuşturucu, kumar: Hayır. Kullanıcılar arası iletişim, konum paylaşımı: Hayır. Dijital ürün satın alma: Evet. Rastgele ödül kutusu: Hayır.
- **Reklam kimliği:** Evet, kullanıyor. Amaç: Reklam, Analiz, Sahteciliği önleme.
- **Haber, sağlık, finans, devlet uygulaması:** Hayır.

### Veri güvenliği
Veri topluyor veya paylaşıyor mu: **Evet**. Aktarım sırasında şifreli: **Evet**. Hesap oluşturma: **Yok**. Topladığımız veriler AdMob'dan gelir:

| Veri | Toplanıyor | Paylaşılıyor | Amaç |
|---|---|---|---|
| Yaklaşık konum (IP'den) | Evet | Evet | Reklam, Analiz, Sahteciliği önleme |
| Uygulama etkileşimleri | Evet | Evet | Reklam, Analiz, Sahteciliği önleme |
| Kilitlenme kayıtları ve teşhis | Evet | Evet | Reklam, Analiz, Sahteciliği önleme |
| Cihaz kimlikleri | Evet | Evet | Reklam, Analiz, Sahteciliği önleme |

Hepsi "zorunlu" ve "kısa süreli işlenmiyor" olarak işaretlenir.

## Ürünler (kimlikler birebir aynı olmalı)
| Kimlik | Tür | Ad | Fiyat |
|---|---|---|---|
| `kurtarma` | Tek seferlik | Kurtarma paketi | 19,99 TL |
| `baslangic` | Tek seferlik | Kaptan başlangıç paketi | 39,99 TL |
| `reklamsiz` | Tek seferlik | Reklamsız oyna | 99,99 TL |
| `altin500` | Tek seferlik | 500 altın | 29,99 TL |
| `altin1800` | Tek seferlik | 1.800 altın | 89,99 TL |
| `altin5000` | Tek seferlik | 5.000 altın | 199,99 TL |
| `premium` | Abonelik, aylık otomatik yenilenen | Kaptan Premium | 79,99 TL |

Ürünler, AAB ilk kez yüklendikten sonra eklenebilir. Hepsini "Etkin" yap.

## AdMob
1. admob.google.com: Uygulama ekle, Android, "Dolmuş Kaptanı".
2. İki reklam birimi: **Ödüllü** ve **Geçiş**.
3. Üç kimlik `dolmus-kaptani/android/app/src/main/res/values/ayar.xml` dosyasına girer: uygulama kimliği (`~` işaretli), ödüllü ve geçiş (`/` işaretli). Sonra AAB yeniden üretilir. Şu anki dosyada Google'ın test kimlikleri var, onlarla para kazanılmaz.
4. Gizlilik ve mesajlaşma: Avrupa onay mesajını yayınla.

## Yayın sırası
1. Play Console'da uygulama oluştur (Türkçe, Oyun, Ücretsiz).
2. İç test kanalına AAB'yi yükle, kendi e-postanı lisans test kullanıcısı yap, telefonda bir satın alma dene.
3. Mağaza girişi, formlar ve ürünler.
4. Kişisel hesap 13 Kasım 2023'ten sonra açıldıysa: kapalı testte en az 12 kişi, 14 gün kesintisiz.
5. Üretim erişimi iste, yayınla.

## Kapalı test daveti (arkadaşlara gönder)
> Selam! Yeni oyunum Dolmuş Kaptanı'nı yayınlamadan önce test edecek 12 kişiye ihtiyacım var. Linkten katıl, oyunu indir ve 14 gün boyunca silme, arada bir oyna. Beğenmediğin yeri de yaz bana. Teşekkürler kaptan!

## İlk sürüm notu
> İlk sefer başlıyor! Yolcuları topla, durağı doldurma, İstanbul'u gez.
