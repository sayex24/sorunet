# Pişti Ocağı (geçici ad) - canlı pişti
- `mantik.js` kurallar ve rakip (sunucuda da çalışır), `oyun.js` ekran, `ag.js` canlı bağlantı (Firebase REST+SSE ya da claude.ai önizleme kaydı), `ayar.js` depoda boş; gerçek adres ve anahtar `android/ayar.js` içinde (depoda yok), `kurallar.json` veritabanı kuralları, `firebase-komut.txt` kullanıcının panele yapıştıracağı kurulum metni.
- Testler: `arac/denge.js` (kurallar), `arac/test.js`, `arac/canli.js` (127.0.0.1:9000'de firebase-database-emulator jar ister), `arac/onizleme.js`.
- Resimler: `arac/model/uret.py` (Kick IQ model parçalarını kullanır).
- Bilinen sınır: iki telefon da desteyi tohumdan kurar; uygulamayı kurcalayan rakibin elini görebilir. Bahis/ödül yok; lig büyürse dağıtım sunucuya alınmalı (Blaze ister).
- Rastgele rakibe yazılan ad gösterilmez, lig adı gösterilir. Serbest sohbet yok.
- Gerçek sunucu testi: `arac/gercek.js`. Paket: com.pistiocagi.game, `gradle assembleRelease`.
- Sırada: mağaza/reklam, sonra okey ve Kick IQ düellosu aynı temelle.

## 0.2 (28 Aralık 2026)
- Kurallar `arac/kurallar.py` ile üretilir; gold yalnız orada yazılı yollarla artar. Testler: `arac/kural-test.js`, `arac/canli.js <klasör> oda|gold`, `arac/onizleme.js <klasör> oda|gold`, `arac/hesap.js`, `arac/dagit.js` (hepsi 127.0.0.1:9000 benzetici ister; dagit hariç).
- Portreler vektör: `arac/karakter.js`. Eski üç boyutlu karakterler `arac/model/uret.py` içinde, kullanılmıyor.
- Google girişi: istemci kimliği veritabanında `ayar/gid`. Play'e çıkınca Google'ın uygulama imzalama SHA-1'i de Firebase'e eklenmeli.
- Eksik: Facebook girişi (Meta geliştirici hesabı), Play ürünleri gold1/gold2/gold3/reklamsiz, biten odaları silen temizlik, gizlilik sayfasının yayını.
- Satın alma jetonu sunucuda Google'a sorulmuyor (Blaze gerekir); jeton tek kullanımlık tutuluyor.
- Gold ile girilen odalar + satılan gold: IARC anketinde simüle kumar/dijital satın alma soruları dürüst cevaplanmalı.

## Güvenlik gözden geçirmesi (0.2.3)
Kapatılanlar (hepsi `arac/kural-test.js` içinde saldırı olarak denenir): hazır sonuçlu oda, yeni oturan rakipten ödül kapma, bekleme süresi silme, günlük sayaçlar (reklam 5, bilgisayar masası 20), bedava/eksik ödemeli eşya, hesabı silip yeniden 500 gold, sahte satın alma, rakip adına hamle, uydurma reklamsız hakkı. Android'de CSP var.
Kalan, yalnız sunucuyla kapanır: (1) deste tohumu iki telefonda da var, kurcalanmış uygulama rakibin elini görebilir; (2) sonuç iki tarafın beyanı, kaybeden inkâr ederse kazanan ödülünü alamaz; (3) bilgisayar masasında sonuç beyan (günde 20 ile sınırlı); (4) satın alma doğrulama; (5) sıra kaydını silerek eşleşmeyi bozma; (6) çok misafir hesapla gold toplama.
Çözüm planı: kartı dağıtan, hamleyi denetleyen ve goldu tutan sunucu (mantik.js aynen kullanılır), Firebase yalnız kimlik için kalır, veritabanı kuralları tamamen kapanır.
