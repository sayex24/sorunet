# Pişti Ocağı (geçici ad) - canlı pişti
- `mantik.js` kurallar ve rakip (sunucuda da çalışır), `oyun.js` ekran, `ag.js` canlı bağlantı (Firebase REST+SSE ya da claude.ai önizleme kaydı), `ayar.js` Firebase adresi/anahtarı (BOŞ, kullanıcıdan bekleniyor), `kurallar.json` veritabanı kuralları, `firebase-komut.txt` kullanıcının panele yapıştıracağı kurulum metni.
- Testler: `arac/denge.js` (kurallar), `arac/test.js`, `arac/canli.js` (127.0.0.1:9000'de firebase-database-emulator jar ister), `arac/onizleme.js`.
- Resimler: `arac/model/uret.py` (Kick IQ model parçalarını kullanır).
- Bilinen sınır: iki telefon da desteyi tohumdan kurar; uygulamayı kurcalayan rakibin elini görebilir. Bahis/ödül yok; lig büyürse dağıtım sunucuya alınmalı (Blaze ister).
- Rastgele rakibe yazılan ad gösterilmez, lig adı gösterilir. Serbest sohbet yok.
- Sırada: Firebase bilgisi, Android paketi (`A.paylas` köprüsü), mağaza/reklam, sonra okey ve Kick IQ düellosu aynı temelle.
