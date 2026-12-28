# Pişti Ocağı (geçici ad) - canlı pişti
- `mantik.js` kurallar ve rakip (telefon + sunucu ortak), `oyun.js` ekran, `ag.js` bağlantı, `ayar.js` depoda boş; gerçeği `android/ayar.js` (key + sunucu, depoda yok).
- Kimlik Firebase (misafir/Google); gold, eşya, maç: `sunucu/` (Cloudflare Worker + Durable Objects, ücretsiz paket). Telefona yalnız kendi kartları gider, bilinmeyen kartlar 100+ numara alır. Hesabı ve sonucu sunucu yazar.
- Sunucu denemesi: `cd sunucu && npm i && echo DENEME=1 > .dev.vars && npx wrangler dev --port 8799`; sonra `node sunucu/test.js`, `node arac/canli.js <klasör> oda|gold`, `node arac/hesap.js <klasör>`. `.dev.vars` ASLA yayına gitmez.
- Sunucu gerektirmeyen: `arac/denge.js`, `arac/test.js`, `arac/dagit.js`. Kullanıcının odasına katılma: `arac/katil.js <KOD> <klasör>`.
- `kurallar.json`: eski Firebase veritabanı artık kapalı; oyuncu yalnız eski kaydını okuyup silebilir (sunucu gold taşıması ilk girişte bir kez, en çok 10.000).
- Portreler `arac/karakter.js`, resimler `arac/model/uret.py`.
- Eksik: Facebook girişi, ödeme doğrulama (SATIS=0), reklam ödülünün sunucu doğrulaması (AdMob SSV; şimdi günde 5 sınırı var), Play imzalama SHA-1'inin Firebase'e eklenmesi.
- Bilinen kalan: çok sayıda misafir hesapla gold toplama (Google incelemesi için 1.000/5.000 masaları misafire açık; gold satışı açılırken wrangler.toml içinde GOOGLE_MASA=1 yap ve Play'de uygulama erişimine test hesabı ekle), reklam ödülü beyan.
- Yayındaki sunucu: https://pisti-ocagi.oyun-ocagi.workers.dev (Cloudflare gamesyx1 hesabı). Yayınlama: `.dev.vars` yokken `CLOUDFLARE_API_TOKEN=proxy-injected CLOUDFLARE_ACCOUNT_ID=... npx wrangler deploy`. Gerçek deneme: `arac/gercek.js`.
