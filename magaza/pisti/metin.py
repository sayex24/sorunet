import os
D='magaza/pisti/metin/'
EN=("Pişti Ocağı: Live Card Game","Play Pişti live with a friend or a real opponent. Count cards, take the pile!","""Pişti is the card game every Turkish coffee house knows. Learn it in a minute, then spend years getting better at it.

Match the card on the table and take the whole pile. Catch a single card with its match and shout "Pişti!" for bonus points. Every card you remember gives you an edge.

PLAY LIVE
• Sit down at a live table and meet a real opponent
• Send a room code to a friend and play for free
• 15 seconds a move, so the game never drags
• React with emojis and ready-made phrases
• Lose your connection? Come back and carry on

FAIR CARDS
• The server shuffles and deals, so nobody can see your hand
• The last capture stays on screen for card counters

PRACTISE WITH BOTS
• Easy, medium and hard opponents
• Bot games work offline

MAKE IT YOURS
• 8 card backs, 6 table cloths and emoji packs
• Daily gift and optional reward ads
• Win live games to climb from Apprentice to Legend
• Sign in with Google to keep your gold on a new phone

New to Pişti? The rules are explained in the game. Available in English and Turkish.

Pişti Ocağı is free to play and contains ads. It is meant for adults. Gold is virtual: it has no cash value, cannot be bought and cannot be exchanged for money or prizes.""","Pişti Ocağı opens its doors! Live tables, private rooms with friends and three bots to practise with.")
TR=("Pişti Ocağı: Canlı Kart Oyunu","Arkadaşınla ya da gerçek rakiple canlı pişti. Kartları say, eli topla!","""Kahvehanenin en sevilen oyunu artık cebinde. Kuralını bir dakikada öğrenirsin, ustası olmak yıllar sürer.

Masadaki kartın eşini at, eli topla. Tek kalan kartı eşiyle yakala, "Pişti!" de, bonus puanı al. Aklında tuttuğun her kart seni öne geçirir.

CANLI OYNA
• Canlı masaya otur, gerçek rakiple karşılaş
• Arkadaşına oda kodu yolla, bedava oyna
• Her hamleye 15 saniye, oyun hiç uzamaz
• Emoji ve hazır mesaj gönder
• Bağlantın kopsa da dön, kaldığın yerden devam et

ADİL KART
• Kartları sunucu karıştırıp dağıtır, elini kimse göremez
• Son alınan kart ekranda kalır, kart sayanlar için

BOTLARLA ÇALIŞ
• Kolay, orta ve zor rakipler
• Bot ile internetsiz de oynanır

MASANI SÜSLE
• 8 kart arkası, 6 masa örtüsü, emoji paketleri
• Günlük hediye ve isteğe bağlı ödüllü reklam
• Canlı maç kazan, Çırak'tan Efsane'ye yüksel
• Google ile giriş yap, yeni telefonda goldun geri gelsin

Pişti bilmiyor musun? Kurallar oyunun içinde anlatılıyor. Türkçe ve İngilizce.

Pişti Ocağı ücretsizdir ve reklam içerir. Yetişkinler içindir. Gold sanaldır: para değeri yoktur, satın alınamaz, paraya ya da ödüle çevrilemez.""","Pişti Ocağı açıldı! Canlı masalar, arkadaşınla özel oda ve antrenman için üç bot seni bekliyor.")
for t in(EN,TR):assert len(t[0])<=30 and len(t[1])<=80 and len(t[2])<4000 and len(t[3])<500,[len(x) for x in t]
yaz=lambda f,s:open(D+f,'w',encoding='utf-8-sig').write(s.strip()+'\n')
for f,t in(('magaza-ingilizce.txt',EN),('magaza-turkce.txt',TR)):yaz(f,f"UYGULAMA ADI\n{t[0]}\n\nKISA AÇIKLAMA\n{t[1]}\n\nTAM AÇIKLAMA\n{t[2]}\n\nSÜRÜM NOTU\n{t[3]}")
G='https://sayex24.github.io/sorunet/pisti/gizlilik.html'
KURAL='''KURALLAR (hepsine uy):
- Yalnız Pişti Ocağı uygulamasında çalış. Hesaptaki başka uygulamalara dokunma, hiçbir şeyi silme.
- Ödeme, banka, vergi, kimlik ekranlarına girme. Hiçbir sözleşmeyi ya da yasal beyanı benim yerime kabul etme: dur, ne yazdığını kısaca söyle, ben işaretleyeyim.
- Dosya seçme bende: dur, hangi dosyayı seçeceğimi yaz.
- "İncelemeye gönder", "Yayınla", "Kullanıma sun" düğmelerine basma, taslağı kaydet.
- Burada cevabı olmayan soru çıkarsa tahmin etme, soruyu aynen bana yaz. Bitince yapılanları ve eksikleri listele.'''
A=lambda t:f"[AD]\n{t[0]}\n[KISA AÇIKLAMA]\n{t[1]}\n[TAM AÇIKLAMA]\n{t[2]}\n[BİTTİ]"
yaz('komut-1-magaza.txt',f'''Google Play Console'da "Pişti Ocağı" oyununu hazırlayacaksın. Tek uygulama: varsayılan dil İngilizce, Türkçe çeviri olarak eklenecek, bütün dünyada yayınlanacak.

{KURAL}

1) UYGULAMAYI OLUŞTUR
- Aynı adlı uygulama varsa yenisini açma, onunla devam et.
- Ad: {EN[0]}
- Paket adı sorulursa: com.pistiocagi.game
- Varsayılan dil: İngilizce (ABD) en-US. Tür: Oyun. Ücretsiz.

2) MAĞAZA
- Kategori: Oyun > Kart. E-posta: sirinb2434@gmail.com. Web sitesi ve telefon boş kalsın.
- İngilizce (ABD):
{A(EN)}
- Kendi çevirini ekle > Türkçe (tr-TR):
{A(TR)}
- Görselleri "3-Gorseller" klasöründen ben seçeceğim: simge-512.png; İngilizcede Ingilizce klasöründeki kapak ve 6 ekran; Türkçede Turkce klasöründeki kapak ve 6 ekran. Tablet zorunlu değilse boş kalsın.
- Yapay zeka sorusu çıkarsa: Evet, görseller yapay zekayla üretildi. Hepsini etiketle.

3) UYGULAMA İÇERİĞİ
- Gizlilik politikası: {G}
- Reklamlar: Evet.
- Uygulama erişimi: Bütün işlevler özel erişim olmadan kullanılabilir (misafir olarak oynanıyor).
- Hedef kitle: YALNIZ 18 ve üzeri. Çocuklara yönelik değil.
- Reklam kimliği: Evet. Amaç: Reklam veya pazarlama, Analiz, Sahtekârlığı önleme.
- Haber, sağlık, finansal özellik, devlet uygulaması: Hayır.
- Tacirlik sorulursa: Evet, hesaptaki diğer oyunla aynı.

4) İÇERİK DERECELENDİRME
IARC şartlarını kabul etmeyi bana bırak. E-posta: sirinb2434@gmail.com. Kategori: Oyun.
- Şiddet, korku, cinsellik, küfür, kaba mizah, uyuşturucu, alkol, tütün, yasaklı semboller, terör: Hayır.
- Kumar: Oyunda gerçek para, para ödülü ya da nakde çevirme YOK. Ama canlı masalara sanal gold ile giriliyor ve kazanan iki katını alıyor. Gold satın alınamıyor.
  Soru "simüle kumar" ya da "sanal para ile bahis" ise: Evet. Soru "gerçek para" ya da "nakit ödül" ise: Hayır. Farklı sorulursa işaretlemeden soruyu bana yaz.
- Kullanıcılar etkileşime girebiliyor mu: Evet. Yalnız emoji ve hazır mesajlar, serbest yazışma ya da sesli sohbet yok. Kullanıcı içeriği, fotoğraf, konum paylaşma: Hayır.
- Oyuncular arası öğe takası: Hayır.
- Dijital ürün satın alma: Evet (yalnız "reklamsız"). Rastgele ödül kutusu: Hayır.

5) VERİ GÜVENLİĞİ
- Veri topluyor veya paylaşıyor: Evet. Aktarımda şifreli: Evet.
- Hesap oluşturma: Evet, dış hesapla giriş (OAuth, Google). Misafir oyun da var.
- Hesap silme bağlantısı: {G}#silme
- Hesabı silmeden bazı verileri silme isteği: Evet, aynı bağlantı (e-postayla istenebilir).
- YALNIZ TOPLANAN (paylaşılmıyor):
  E-posta adresi: isteğe bağlı; Uygulama işlevi, Hesap yönetimi.
  Ad: isteğe bağlı; Uygulama işlevi, Hesap yönetimi (Google girişi ve takma ad).
  Kullanıcı kimlikleri: zorunlu; Uygulama işlevi, Hesap yönetimi, Sahtekârlığı önleme.
  Diğer işlemler (oyun ilerlemesi ve hamleler): zorunlu; Uygulama işlevi, Sahtekârlığı önleme.
- HEM TOPLANAN HEM PAYLAŞILAN (Google AdMob), zorunlu; Reklam, Analiz, Sahtekârlığı önleme:
  Yaklaşık konum; Uygulama etkileşimleri; Kilitlenme kayıtları; Teşhis; Cihaz veya diğer kimlikler.
- Hiçbiri geçici işlenmiyor. Başka veri işaretleme.

Hepsini kaydet, incelemeye gönderme.''')
yaz('komut-2-kapali-test.txt',f'''Google Play Console'da "Pişti Ocağı" (com.pistiocagi.game) uygulamasının kapalı testini hazırlayacaksın.

{KURAL}

1) Test ve yayınlama > Kapalı test > Alpha. Ülkeler/bölgeler: hepsini ekle, kaydet.
2) Test kullanıcıları: Plum Hollow için kullandığım e-posta listelerini bu kanal için de seç, kaydet. Geri bildirim adresi: sirinb2434@gmail.com
3) Yeni sürüm oluştur. İmzalamada Google'ın önerdiği ayar kalsın. AAB'yi ben seçeceğim: pisti-ocagi-1.0.0.aab. Paket com.pistiocagi.game, sürüm 1.0.0, sürüm kodu 8 olmalı, kontrol et.
4) Sürüm notları:
<en-US>
{EN[3]}
</en-US>
<tr-TR>
{TR[3]}
</tr-TR>
5) PC Üzerinde Google Play Games açıksa kapat.
6) ÜRÜN: Para kazanma > Tek seferlik ürünler. Yalnız bir ürün ekle, bütün ülkelerde sun, etkinleştir:
   Kimlik: reklamsiz (harfi harfine) | 2.99 USD
   EN: No ads between games | Removes ads between games. Optional reward ads stay.
   TR: Oyun arası reklam yok | Oyun arasındaki reklamı kaldırır. Ödüllü reklam kalır.
   Başka ürün ekleme, gold satışı şimdilik yok.
7) AAB yüklendikten sonra Uygulama bütünlüğü > Play Uygulama İmzalama sayfasında "Uygulama imzalama anahtarı sertifikası" bölümündeki SHA-1 değerini bana aynen yaz. "Yükleme anahtarı"nınkini değil. Anahtar değiştirme ya da yükseltme düğmelerine dokunma.
8) Taslağı kaydet, hataları ve uyarıları listele. İncelemeye ben göndereceğim.''')
yaz('komut-3-google-girisi.txt','''Bu komut GAMESYX1 Google hesabında çalışır. Firebase Console > "Pisti Ocagi" (pisti-ocagi-47323) projesi.

SHA-1: BURAYA_YAPISTIR

1) Project settings > General > Your apps > Android uygulaması com.pistiocagi.game.
2) "Add fingerprint" ile yukarıdaki SHA-1 değerini ekle ve kaydet. SHA-1 yerinde hâlâ BURAYA_YAPISTIR yazıyorsa dur ve bana sor.
3) Var olan SHA-1'i SİLME, ikisi birlikte duracak.
4) Başka hiçbir ayara dokunma, Spark paketinde kal. Bitince kayıtlı SHA-1 değerlerini bana yaz.''')
yaz('0-ONCE-BUNU-OKU.txt','''PİŞTİ OCAĞI: GOOGLE PLAY PAKETİ (1.0.0)

1  Telefon denemesi: APK, içinde deneme reklamları var.
2  Google Play dosyası: AAB, içinde gerçek reklamlar var.
3  Görseller: simge, iki dilde kapak ve 6 ekran görüntüsü.
4  Metinler: mağaza yazıları ve dört komut.
5  İmza anahtarı: jks ve imza.properties GİZLİ. Yedekle, kimseye gönderme.

SIRA
1. APK'yı iki telefonda dene: 100 gold masası, Google girişi, reklam.
2. Sorunsuzsa firebase-komut-5.txt metnini gamesyx1 hesabında panele yapıştır.
3. Play Console hesabında komut-1-magaza.txt metnini yapıştır.
4. Sonra komut-2-kapali-test.txt. Panel sana bir SHA-1 değeri verecek.
5. O değeri komut-3-google-girisi.txt içindeki BURAYA_YAPISTIR yerine koy, gamesyx1 hesabında yapıştır. Bu yapılmazsa mağazadan indirenler Google ile giremez.
6. Bana yaz, son kontrolden sonra incelemeye gönder.
7. 12 testçi bağlantıdan katılıp 14 gün kalmalı. Üretime ondan sonra başvurulur.

Kendi gerçek reklamlarına tıklama. Telefonunu AdMob > Ayarlar > Test cihazları'na ekle.
AdMob > Engelleme denetimleri'nde kumar ve bahis reklamlarının kapalı olduğunu kontrol et.''')
