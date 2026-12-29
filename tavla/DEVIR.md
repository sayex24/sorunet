# Tavla (deneme, 29 Aralık 2026)
Bota karşı, telefonda dik tahta. Pişti'nin yazı tipi, portre ve ses altyapısı kullanılır.
- `mantik.js` kurallar + bot (kolay/orta gürültülü değerleme, zor rakibin 21 zarını da hesaplar). Test: `node arac/test-mantik.js` (kaba kuvvetle karşılaştırma), `node arac/ayar.js` katsayı denemesi, `node arac/test.js <klasör> [en boy dil sn]` dokunarak maç.
- `oyun.js` ekran. Zar `crypto.getRandomValues`; bot zarı bilmez. Mars 2 puan; katlama zarı, "vur kaç" yasağı yok.
- Beğenilirse: ayrı uygulama, Pişti sunucusuyla canlı masa (zarı sunucu atar).
- Tahta gerçek yönünde (evim sağ alt, rakibinki sağ üst); dik ekranda dar, yan tutunca büyük (`olc`, `.yan`). Kullanıcı zar adlarını istemedi.
- Öğretici: `ogret()` (`M.og`), ilk açılışta sorulur, `S.ogr` ile hatırlanır. Test: `node arac/test-ogret.js <klasör> [en boy dil]`.
