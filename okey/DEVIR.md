# 101 Okey (deneme, 29 Aralık 2026)
Kullanıcı "101 Plus'a benzer" ve "kendine özgü tasarım" istedi. Yalnız oyun kuralı ortak; ad, görsel ve düzen bizim (İznik çinisi: laleli beyaz taş, kobalt masa, Selçuklu yıldızı). Dik ekran, bota karşı.
- `mantik.js`: kurallar, `coz` (en yüksek perler), botlar. Test `node arac/test-mantik.js [el] [tohum]`, ekran `node arac/test.js <klasör> [en boy dil sn]`.
- Seçilen kurallar: 101 ya da 5 çift; 12-13-1 yok; katlamalı isteğe bağlı; yandan alınan taş o elde kullanılır ya da geri verilir; bitiren -101, açmayan 202, okey elde 101; okeyle/elden/çiftten bitiş x2; çift açanın kalanı x2; işlek ya da okey atma +101; dört çift iptal. Kaynaklarda tartışmalı: çift açanın seriye işlemesi (burada serbest).
- Taşlar `arac/model/uret.py` (Blender, tavla ışığını kullanır), portreler `g/c_*` (pisti portrelerinin mavi-beyazı).

## Çevrimiçi sürüm (1 Ocak 2027) – ad: Okey Ocağı (Çini Okey mağazada vardı), com.okeyocagi.game
- `sunucu/`: Pişti sunucusundan uyarlama, ayrı Worker `okey-ocagi` (yayında), ayrı gold; giriş aynı Firebase projesi. 4 kişilik otoriter masa; boş yere bilgisayar; gold yalnız insanlar arasında; tek insan kalırsa maç bedava.
- Test: `sunucu/test.js <port> [bölüm]` (HIZ=1), `arac/canli.js <klasör> <port> masa|oda`, `arac/ekranlar.js`.
- Kullanıcı çini tasarımını BEĞENMEDİ ("çok kötü, başka ai applerde olmayan"). Üç yeni yön sunuldu: kahvehane masası (gerçekçi, puanlar yazboz kâğıdında), kibrit kutusu, gazete. Taslaklar `arac/tasarim/`.
- Eksik: seçilen tasarım, gizlilik sayfası, AdMob, Google girişi (GID), Play paketi.

- 1 Ocak 2027: kullanıcı 101 Plus gibi CANLI renk, PROFESYONEL görsel ve YAN EKRAN istedi. Son taslak `arac/tasarim/` e3 (ana sayfa) ve e4 (masa, 2x15 ıstaka); üç boyutlu sahneler sahne3.py (yan, masa_y, tas3b, ik_*). Onaylanınca oyuna uygulanacak: oyun.js yerleşimi SUT=15 SIR=2, android landscape.
