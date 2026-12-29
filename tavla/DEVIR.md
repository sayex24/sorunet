# Tavla (deneme, 29 Aralık 2026)
Bota karşı, telefonda dik tahta. Pişti'nin yazı tipi, portre ve ses altyapısı kullanılır.
- `mantik.js` kurallar + bot (kolay/orta gürültülü değerleme, zor rakibin 21 zarını da hesaplar). Test: `node arac/test-mantik.js` (kaba kuvvetle karşılaştırma), `node arac/ayar.js` katsayı denemesi, `node arac/test.js <klasör> [en boy dil sn]` dokunarak maç.
- `oyun.js` ekran. Zar `crypto.getRandomValues`; bot zarı bilmez. Mars 2 puan; katlama zarı, "vur kaç" yasağı yok.
- Beğenilirse: ayrı uygulama, Pişti sunucusuyla canlı masa (zarı sunucu atar).
- Tahta gerçek yönünde (evim sağ alt, rakibinki sağ üst); dik ekranda dar, yan tutunca büyük (`olc`, `.yan`). Kullanıcı zar adlarını istemedi.
- Öğretici: `ogret()` (`M.og`), ilk açılışta sorulur, `S.ogr` ile hatırlanır. Test: `node arac/test-ogret.js <klasör> [en boy dil]`.
- Kurallar araştırıldı (29 Aralık): açılışı kazanan yeniden atar, küp yok, 3 puanlık "backgammon" yok, mars 2, evinde vur-kaç yasak (`Tavla.ayar.vk`, `s.don`; Ayarlar'dan kapanır). Kazananın sonraki ele başlaması gelenek, yazılı kaynak bulunamadı. bkgm.com'daki "toplarken boşa zar harcanmaz" maddesinin kapsamı doğrulanamadı, uygulanmadı.
- Kullanıcı uygulamanın dik kalmasını istedi: Android'de `portrait` kilidi.
- Görünüm (kullanıcı "çocuksu olmasın, ciddi" dedi): ceviz/abanoz/akçaağaç dokular ve pullar Blender'dan (`arac/model/uret.py`), pirinç çizgiler, Marcellus yazı, sepya portreler (`g/f_*`). Konfeti, sarsıntı, çizgi parmak yok.
