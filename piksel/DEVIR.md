# Plum Hollow Pixel (deneme)
Plum Hollow'un piksel, yürüyen karakterli denemesi. Asıl oyundan (`../ciftlik`) ayrı: paket `com.plumhollow.pixel`, kayıt anahtarı `plum-pixel-2`. Reklam ve satın alma yok.
- 0.2: harita 112x44 (çiftlik, köy, orman, karanlık orman), 7 ev içi, 15 katlı mağara, 5 canavar, demirci Bruno, cadı Selvi. `S.yer`: dis | mag | ev adı. `cizim2.js` insanlar, portreler, evler, canavarlar.
- `mantik.js` kurallar ve harita, `cizim.js` bütün piksel çizimler (kodla), `ses.js`, `oyun.js` ekran ve girdi.
- Test: `arac/iki.sh <klasör>`, `node arac/hiz.js`, `node arac/denge.js 28`, çizimler `node arac/galeri.js <png>`, simge `node arac/simge.js`.
- APK: `android/` içinde `gradle assembleRelease`; imza dosyası depoda yok.
- Menüdeki "Deneme araçları" mağaza sürümünde kaldırılmalı.
