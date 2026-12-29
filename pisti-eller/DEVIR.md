# Pişti Eller (deneme, 29 Aralık 2026)
Kullanıcı yalnız deneme istedi; asıl Pişti'nin üstüne yazılmaz.
- `eller.js`: SVG eller (at, duz, tut, avuc+bas), hareketler. Ten/kol rengi karaktere göre.
- `kur.py <klasör> [android]`: `../pisti`yi kopyalar, `oyun.js`ye elleri bağlar; ikinci parametreyle ayrı uygulama (`com.pistiocagi.eller`, "Pişti Eller") hazırlar. Çıktı depoya girmez.
- Google girişi ve satın alma bu pakette çalışmaz (SHA-1/ürün kayıtlı değil); canlı masa misafirle çalışır.
- Bulunan hata: asıl oyunda alınan kartlar beklemeden kenara gidiyor (`yerles` içinde `s.al` döngüsü `ara.m` kartlarını eziyor). Burada düzeltildi (`m.includes(k)||`), asıl Pişti'de duruyor.
