# 101 Okey (deneme, 29 Aralık 2026)
Kullanıcı "101 Plus'a benzer" ve "kendine özgü tasarım" istedi. Yalnız oyun kuralı ortak; ad, görsel ve düzen bizim (İznik çinisi: laleli beyaz taş, kobalt masa, Selçuklu yıldızı). Dik ekran, bota karşı.
- `mantik.js`: kurallar, `coz` (en yüksek perler), botlar. Test `node arac/test-mantik.js [el] [tohum]`, ekran `node arac/test.js <klasör> [en boy dil sn]`.
- Seçilen kurallar: 101 ya da 5 çift; 12-13-1 yok; katlamalı isteğe bağlı; yandan alınan taş o elde kullanılır ya da geri verilir; bitiren -101, açmayan 202, okey elde 101; okeyle/elden/çiftten bitiş x2; çift açanın kalanı x2; işlek ya da okey atma +101; dört çift iptal. Kaynaklarda tartışmalı: çift açanın seriye işlemesi (burada serbest).
- Taşlar `arac/model/uret.py` (Blender, tavla ışığını kullanır), portreler `g/c_*` (pisti portrelerinin mavi-beyazı).
