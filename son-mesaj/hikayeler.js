/* HİKÂYELER. Kısa yazım dili:
   @story kimlik|ad|tanıtım cümlesi|başlangıç saati|ortam sesi      cast anahtar|ad|durum|renk
   pre anahtar|metin|saat (oyundan önceki mesaj)                      vid saniye:ses ... (video ses zamanlaması)
   #düğüm main=a t=30 late=x hint=...
   a: mesaj   n: anlatım   ! vid|img|scr|x|can değer
   > cevap -> düğüm    >b cevap -> düğüm (b sohbetinde)    * eylem -> düğüm    $ gizli seçenek -> düğüm
   => düğüm    == Bölüm 2 adı (bölüm sonu)    call kim|satırlar...|açınca|reddedince    breath olunca|yakalanınca
   =end anahtar     %anahtar|ad|metin|0 kötü, 1 iyi, 2 gizli */
window.HIKAYE = String.raw`
@story asansor|Asansör|Kabinde yalnızsın. Kameraya göre iki kişisiniz.|23.48|hum
cast a|Güvenlik, Tamer|çevrimiçi|#9fc7d8
cast b|Selin, muhasebe|çevrimiçi|#f0b6c4
pre b|Raporu bitirince çık artık, gece yarısı oldu.|23.10
vid 0:low .7:creak 2.2:clack 2.6:breathe
#start main=a hint=Güvenlik seni görüyor. Ne gördüğünü sor.
n: Asansör 9 ile 10. kat arasında durdu. Binada mesaiye kalan tek kişi sensin.
a: İyi akşamlar, güvenlikten Tamer. Asansörde kaldığınızı görüyorum.
a: Sakin olun. Kameradan ikinizi de izliyorum.
> İkimizi mi? -> iki
> Ne kadar sürer? -> sure
* Acil düğmesine bas -> dugme
#iki
a: Siz ve arkanızdaki bey.
! img asansorA
n: Arkanı dönüyorsun. Çelik duvarda bulanık yansıman var. Başka kimse yok.
=> b1
#sure
a: On dakika. Yanınızdaki beye de söyleyin, kıpırdamasın.
n: Kabinde yalnızsın.
=> b1
#dugme
! x buzz
n: Hat açılıyor. Karşıdan yalnızca nefes sesi geliyor. Çok yakından.
a: O düğme yıllardır çalışmıyor.
=> b1
#b1 main=b t=40 late=sus hint=Selin binadan kaçta çıktığını biliyor. Güvenliği ona sor.
b: Hâlâ ofiste misin? Senin katın ışığı yanıyor.
>b Asansörde kaldım. Tamer ilgileniyor. -> selin
>a Arkamdaki nasıl biri? -> tarif
>a Beni izlemeyi bırak. -> kapat
#selin
b: Tamer mi?
b: Tamer abi onda çıktı. Kapıda vedalaştık.
b: Güvenlik masasında şu an kimse yok.
=> bol
#tarif
a: Uzun. Paltolu. Yüzü duvara dönüktü.
a: Şimdi size döndü.
! can Paniğe kapıldın.
=> bol
#kapat
a: Bırakırsam onu göremem.
a: İkimiz de onu görmek istiyoruz, değil mi?
=> bol
#sus
a: Telefonunuz titriyor. Açmayın. Sesten hoşlanmıyor.
=> bol
#bol
! x off
n: Işık sönüyor. Kabin bir kat iniyor ve sarsılarak duruyor.
a: Geldi.
== Kapasite: iki kişi
=> nefes
#nefes
n: Ensende soğuk bir hava var. Arkandaki, nefes alıp almadığını dinliyor.
breath n_ok|n_no
#n_ok
n: Soğukluk yavaşça çekiliyor.
=> kapi
#n_no
! scr asansorB
n: Işık bir an yanıp sönüyor. Bir an yetiyor.
=> kapi
#kapi main=a t=30 late=in hint=Sana "in" diyen ses masada oturmuyor. Kapıyı kapatan düğme de bir cevaptır.
! vid asansor
n: Kapılar açıldı. Düğmelerde böyle bir kat yok.
a: Geldik. İnin.
b: Merdivenle çıkıyorum, 9'dayım. Neredesin?
* İn -> in
* Kapıları kapat -> kapa
>b Gelme Selin. Aşağı in, polisi ara. -> polis
$ Kameraya bak ve el salla -> salla
#in
n: Koridora bir adım atıyorsun. Arkandan bir adım daha duyuluyor.
a: Teşekkürler. O kabinden tek başına çıkılmıyordu.
=end yol
#kapa
n: Kapılar, dışarıdaki el aralığa ulaşmadan kapanıyor.
n: Zemin kat. Selin lobide bekliyor. Sana değil, omzunun üstüne bakıyor.
b: Yanındaki kim?
=end kapasite
#polis
b: Tamam, indim. Dışarıdayım, geliyorlar.
n: Kırk dakika sonra itfaiye kabini açıyor. Kamera kaydında bütün gece yalnızsın.
a: Kayıtta beni göremezler.
=end kayit
#salla
n: Kameraya el sallıyorsun. Kabin ekranında güvenlik görüntüsü beliriyor.
n: Görüntüde el sallayan sen değilsin. Arkandaki.
a: Sonunda bana baktın.
=end goruntu
%yol|Yolcu|Asansör yeniden çalışıyor. İçinde bir sonraki mesaiyi bekleyen biri var: sen.|0
%kapasite|Kapasite: iki kişi|İndin. Ama asansörden kaç kişi çıktığını yalnızca Selin gördü.|1
%kayit|Kayıt|Kurtuldun. Telefonunda hâlâ kayıtlı bir numara var: Güvenlik, Tamer.|1
%goruntu|Görüntü|Her gece 23.48'de kabin 9 ile 10 arasında bir dakika durur. Artık nedenini biliyorsun.|2

@story bebek|Bebek Kamerası|Kamera hareket algıladı. Bebek ise annesinin yanında.|01.20|room
cast a|Derya Hanım|çevrimiçi|#e9dcb0
cast b|Bebek Kamerası|otomatik bildirim|#bfe5d3
pre a|Dolapta yemek var. Bebek uyursa kameradan izlersin, odasına girmene gerek yok.|20.05
pre a|Biz ikide döneriz.|20.06
vid 0:creak .8:creak 1.6:creak 2.3:creak 2.7:low
#start main=b hint=Bildirim yalan söylemez. Önce görüntüye bak.
n: Bebek bakıcılığında ilk gecen. Salonda oturuyorsun, ev sessiz.
b: Hareket algılandı: çocuk odası.
b: Ses algılandı: ninni.
* Kamerayı aç -> kamera
> Bildirimi kapat -> kapat
>a Derya Hanım, odada müzik mi açık kalmış? -> ninni
#kamera
! vid bebek
n: Sallanan sandalye kendi kendine sallanıyor. Sen bakınca duruyor.
=> b1
#kapat
b: Bildirimler kapatılamadı. Odada biri var.
! vid bebek
=> b1
#ninni
a: Ne müziği? O odada hoparlör yok.
! vid bebek
=> b1
#b1 main=a t=40 late=gec hint=Bebeğin nasıl olduğunu annesine sor. Cevap her şeyi değiştirecek.
b: Odadaki kişi sayısı: 2.
>a Bebek iyi, uyuyor. Ama sandalye sallanıyor. -> yanimda
>a Evde başka biri var mı? -> yanimda2
* Çocuk odasına koş -> kos
#yanimda
a: Anlamadım.
a: Bebek benim yanımda. Akşam ateşi çıkınca yanımıza aldık, sana yazmıştım.
=> bol
#yanimda2
a: Yok, ev boş. Bebeği de yanımıza aldık, sana yazmıştım ya.
=> bol
#kos
n: Kapının kolu buz gibi. İçeriden bir ses "şşş" diyor.
! can Ses seni duydu.
a: Bu arada bebeği yanımıza aldık, mesajım gitmemiş.
=> bol
#gec
a: Sana yazmayı unuttum, bebeği yanımıza almıştık. Evde rahat ol.
=> bol
#bol
n: Beşikte bir battaniye var. Battaniye nefes alıyor.
b: Bebek uyandı.
== Beşikteki
=> arama
#arama
n: Telefonun çalıyor. Arayan, evin sabit hattı. Sabit telefon çocuk odasında.
call Ev, çocuk odası|(fısıltı) Uyandırdın.|(fısıltı) Şimdi sen uyutacaksın.|…|nefes|red
#red
n: Çalma sesi kesilmiyor. Koridorun sonundan geliyor, sonra yarısından.
=> nefes
#nefes
n: Salonun kapısında küçük, yavaş adımlar duruyor.
breath n_ok|n_no
#n_ok
n: Adımlar uzaklaşıyor. Ninni yeniden başlıyor.
=> son
#n_no
! scr bebekB
b: Yüz tanındı: aile üyesi.
=> son
#son main=a t=35 late=uyut hint=Ev sahipleri bu odayı senden önce de birine emanet etmiş. Derya Hanım'a sor.
a: Kameradan baktım. O battaniyeye sakın dokunma.
a: Yirmi dakikaya oradayız. Senden önceki bakıcı da aynı şeyi anlatmıştı.
* Evden çık -> cik
* Odaya girip battaniyeyi kaldır -> uyut
>a Önceki bakıcıya ne oldu? -> onceki
$ Kapının önünde ninniyi sen söyle -> soyle
#cik
n: Ayakkabılarını almadan çıkıyorsun. Bahçeden geriye bakınca çocuk odasının ışığı yanıyor.
b: Hareket algılandı: bahçe.
=end bahce
#uyut
n: Battaniyenin altında bir şey yok. Arkandaki sandalye gıcırdıyor.
b: Odadaki kişi sayısı: 1.
=end sayi
#onceki
a: Hiç ayrılmadı ki.
a: Kapıyı kilitle, salonda kal. Işıkları açık tut. Geliyoruz.
n: Arabanın farları pencereye vurduğunda ninni kesiliyor.
=end onceki
#soyle
n: Kapının önüne oturup ninniyi söylüyorsun. İçerideki ses önce eşlik ediyor, sonra ağlıyor, sonra susuyor.
b: Odadaki kişi sayısı: 0.
b: İyi geceler.
=end ninni
%sayi|Kişi sayısı|Kamera artık her gece aynı bildirimi gönderiyor: Ninni algılandı.|0
%bahce|Bahçe|Çıkmayı başardın. Ama son bildirim eve ait değildi.|1
%onceki|Önceki bakıcı|Sabah paranı aldın. Derya Hanım bir şey daha uzattı: çocuk odasının anahtarı.|1
%ninni|Ninni|On bir yıldır ilk kez o odada kimse yok.|2

@story otel|Oda 313|Resepsiyon gürültüden şikâyet ediyor. Sen uyuyordun.|02.05|room
cast a|Resepsiyon|7/24 açık|#e7b8a4
cast b|Oda 315|otel içi mesaj|#bfe5d3
pre a|Hoş geldiniz. Odanız 313. İyi dinlenmeler.|21.40
vid 0:low .9:clack 1.3:clack 1.7:clack 2.1:clack 2.5:off
#start main=a hint=Yalnızsan gürültüyü kim yapıyor? Resepsiyona sor.
a: İyi geceler, 313. Gürültünüz için ikinci şikâyeti aldık.
a: Lütfen odanızdaki kişi duvara vurmasın.
> Ben yalnızım, uyuyordum. -> yalniz
> Şikâyet eden kim? -> kim
* Duvarı dinle -> duvar
#yalniz
a: Kayıtta iki kişi görünüyorsunuz. İki kahvaltı istemişsiniz.
=> b1
#kim
a: 315 numaralı oda.
n: Kapıdaki kat planına bakıyorsun. 313'ten sonra koridor bitiyor.
=> b1
#duvar
! x knock
n: Kulağını dayıyorsun. Tam kulağının hizasından üç kez vuruluyor.
=> b1
#b1 main=b t=40 late=b1s hint=315 sana yardım etmek istiyor olabilir. Ona nerede olduğunu sor.
b: Uyandırdıysam özür dilerim. Başka türlü sesimi duyuramadım.
b: Odandaki dolabı açma.
>b Sen kimsin? -> sen
>b Dolapta ne var? -> dolap
>a 315 diye bir oda var mı? -> yok315
#sen
b: Senden önceki müşteriyim.
b: Çıkışımı hâlâ yapmadılar.
=> bol
#dolap
b: Dolap değil o. Ara kapı.
b: Benim odama açılıyor.
=> bol
#yok315
a: Hayır efendim. 1994'teki tadilatta kapatıldı.
a: Neden sordunuz?
=> bol
#b1s
b: Okudun. Biliyorum, ışığın yandı.
=> bol
#bol
! x handle
n: Dolabın kapağı içeriden itiliyor. Bir parmak kadar açılıyor.
b: Geç kaldım.
== Ara kapı
=> kor
#kor main=a t=35 late=kal hint=Koridor da oda da güvenli değil. Hangisinde ışık olduğuna dikkat et.
! img otelA
n: Koridora fırlıyorsun. Uzakta, halının bittiği yerde biri duruyor.
a: Lütfen odanıza dönün. Koridoru kapatıyoruz.
* Asansöre koş -> asan
* Olduğun yerde kal, nefesini tut -> nefes
>b Şimdi ne yapayım? -> neyap
#asan
! vid otel
n: Işıklar tek tek sönüyor. Son ışığa kadar koşuyorsun.
! can Karanlık sana dokundu.
=> son
#nefes
n: Halıdaki adımlar yanında duruyor.
breath n_ok|n_no
#n_ok
n: Adımlar 313'e giriyor. Kapı senin arkandan kapanıyor.
=> son
#n_no
! scr otelB
a: Sizi görüyoruz efendim.
=> son
#neyap
b: Anahtar kartını ver ona. Oda numarası olmayan misafiri göremiyor.
! vid otel
=> son
#kal
! vid otel
n: Işıklar sana doğru sönüyor.
=> son
#son main=a t=35 late=don hint=Otelden çıkmanın yolu, orada kaldığını hiç kabul etmemek.
a: Odanıza dönerseniz bu geceyi ücret almadan kapatırız.
b: Kabul etme. Bana da öyle dediler.
> Tamam, dönüyorum. -> don
* Kartı yere bırak, merdivenden in -> merdiven
>b Seni de çıkarabilir miyim? -> cikar
$ Resepsiyona 315'in çıkışını yaptır -> cikis
#don
a: Teşekkür ederiz. Süresiz konaklamanız onaylandı.
=end suresiz
#merdiven
n: Lobi karanlık. Resepsiyon masası tozlu, yıllardır kimse oturmamış.
n: Telefonun dışarıda, sokak lambasının altında bir kez daha titriyor.
a: Bizi değerlendirir misiniz?
=end yildiz
#cikar
b: Kapıdan benim adımı söyleyerek çık. Belki yeter.
n: Kapıda "Oya Sezer" diyorsun. Arkanda biri rahatlayarak nefes veriyor.
=end oya
#cikis
> 315, Oya Sezer. Çıkış yapacak. -> cikis2
#cikis2
a: Bir dakika lütfen.
a: Kaydı bulduk. 12 Mart 1994. Gecikme için özür dileriz.
b: Kapı açıldı. Teşekkür ederim.
n: Duvardaki 315 izi boyanın altından siliniyor.
=end hesap
%suresiz|Süresiz konaklama|314 numaralı odaya yeni bir müşteri geldi. Duvara vursan duyar mı?|0
%yildiz|Bir yıldız|Otelin adresinde sabah boş bir arsa buldun. Cebinde hâlâ kart var.|1
%oya|Oya Sezer|Eve iki kişi döndünüz. Biri yolda indi.|1
%hesap|Hesap kapandı|Otuz iki yıl sonra 315'in çıkışı yapıldı.|2

@story yol|Yeni Rota|Navigasyon seni eve götürmüyor. Birine götürüyor.|00.40|wind
cast a|Rota|sesli yönlendirme|#9fc7d8
cast b|Kerem|çevrimiçi|#f0b6c4
pre b|Yola çıktın mı? Orman yolunu kullanma, telefon çekmiyor.|23.55
vid 0:low 1:low 2.2:slam 2.5:breathe
#start main=a hint=Kerem o yolu biliyor. Navigasyondan önce ona güven.
a: 400 metre sonra sağa dönün.
n: Sağda yol yok. Yalnızca ağaçlar var.
a: Rota yeniden hesaplanıyor. Yolcu sayısı: 2.
> Ana yola dön. -> ana
* Uygulamayı kapat -> kapat
>b Navigasyon beni ormana soktu. -> kerem
#ana
a: Ana yol kapalı. Orada sizi bekleyen yok.
=> b1
#kapat
n: Uygulama kapanıyor. Ses kapanmıyor.
a: Düz devam edin.
=> b1
#kerem
b: Hangi yol? Eski köy yolu mu?
b: O yol haritalardan silindi. Baraj yapılınca kapattılar.
=> b1
#b1 main=a t=35 late=dur hint=Yolda duran birini gördüğünde arabayı durdurmak iyi fikir olmayabilir.
a: 200 metre sonra yolcunuzu alın.
! img yolA
n: Farların ucunda biri duruyor.
* Dur -> dur
* Yanından geç -> gec
>b Yolda biri var. -> b_var
#dur
n: Araba duruyor. Yol boş. Arka kapı açılıp kapanıyor.
! can Kapıyı kilitlemeyi unuttun.
a: Yolcu alındı.
=> bol
#gec
n: Aynaya bakıyorsun. Yol boş. Emniyet kemeri uyarısı yanıyor: arka koltuk.
a: Yolcu alındı.
=> bol
#b_var
b: Durma.
b: Ne olursa olsun arka koltuğa bakma.
a: Yolcu alındı.
=> bol
#bol
n: Araba ağırlaşıyor. Arka koltuktan ıslak toprak kokusu geliyor.
a: Varışa 6 dakika. Yolcunuz eve gitmek istiyor.
== Arka koltuk
=> nefes
#nefes
n: Ensende biri nefes alıyor. Senin nefesini duymak için duruyor.
breath n_ok|n_no
#n_ok
n: Koltuk gıcırdıyor. Geriye yaslandı.
=> son
#n_no
! scr yolB
a: Yolcunuz sizinle konuşmak istiyor.
=> son
#son main=b t=40 late=varis hint=Köy barajın altında. Yolcu evini istiyor. Rotanın nerede bittiğini Kerem'e sor.
! vid yol
a: 300 metre sonra hedefinize ulaşacaksınız.
b: Konumunu görüyorum. Önünde yol yok, baraj gölü var!
* Rotayı izle -> varis
* El frenini çek -> fren
>b Eski köyden biri mi kaybolmuştu? -> koy
$ Yolcuya adını sor -> ad
#varis
a: Hedefinize ulaştınız.
n: Farlar suyun altında bir süre daha yanıyor.
=end hedef
#fren
n: Lastikler suya bir metre kala duruyor. Arka kapı açılıyor. Islak ayak izleri göle iniyor.
a: Yolcu indirildi. İyi yolculuklar.
=end indi
#koy
b: Köy boşaltılırken bir kadın çıkmak istememiş. Evi suyun altında kaldı.
b: Fren yap. Sadece fren yap!
n: Duruyorsun. Suyun altında bir pencerede ışık yanıyor.
=end pencere
#ad
n: "Adın ne?" diyorsun. Uzun bir sessizlik oluyor.
a: Yolcunuzun adı Zehra. Kırk yıldır soran olmamıştı.
a: Rota yeniden hesaplanıyor. Ana yol: 2 dakika.
=end zehra
%hedef|Hedefe ulaşıldı|Uygulamada yeni bir durak var. Yolcu sayısı: 3.|0
%indi|Yolcu indirildi|Eve vardın. Arka koltuk sabaha kadar kurumadı.|1
%pencere|Penceredeki ışık|Kerem o gece göl kıyısına bir fener bıraktı.|1
%zehra|Zehra|Navigasyon artık köyün adını gösteriyor.|2

@story metro|Son Metro|Yakındaki biri sana fotoğraf gönderiyor. Hepsinde sen varsın.|00.17|train
cast a|Yakındaki cihaz|bilinmiyor|#ff8a75
cast b|Metro Destek|çevrimiçi|#9fc7d8
pre b|Son seferimize hoş geldiniz. Yardım için bu hattan yazabilirsiniz.|00.05
vid 0:low .6:clack 1.4:clack 2.2:clack 2.9:scare
#start main=a hint=Fotoğraf nereden çekilmiş? Açı sana yerini söyler.
n: Son metrodasın. Vagonda senden başka kimse yok.
a: Fotoğraf gönderdi.
! p metroA
n: Bu senin vagonun. Az önce çekilmiş.
> Kimsin? -> kim
* Vagonu kontrol et -> bak
>b Vagonda biri fotoğrafımı çekiyor. -> destek
#kim
a: Karşında oturuyorum.
n: Karşındaki koltuk boş. Minderi yavaşça yükseliyor, biri kalkmış gibi.
=> b1
#bak
n: Uçtan uca boş. Ama tutamaklardan biri, elle bırakılmış gibi sallanıyor.
=> b1
#destek
b: Kameralara baktım. Vagonda iki yolcu var.
b: Biri sizsiniz. Diğeri kameraya bakıyor.
=> b1
#b1 main=a t=35 late=isik hint=Işık söndüğünde yaklaşıyor. Karanlıkta ne yaptığın önemli.
a: Işıklar her söndüğünde bir koltuk yaklaşıyorum.
> Yaklaşma! -> isik
>b Treni durdurun. -> durdur
* Telefonun fenerini aç -> fener
#isik
! x off
n: Işık sönüyor. Yandığında bir koltuk daha yakın.
! can Yerinden kıpırdayamadın.
=> bol
#durdur
b: Durduramıyoruz. Bu saatte seferimiz yok.
b: Son metro 00.05'te kalktı. Siz hangi trendesiniz?
=> bol
#fener
n: Fenerin ışığında kimse yok. Ama koltukta, tam karşında, ıslak bir palto izi var.
=> bol
#bol
a: Fotoğraf gönderdi.
n: Bu fotoğraf arkandan çekilmiş.
== Tarifesiz sefer
=> isiklar
#isiklar
! vid metro
n: Işıklar üç kez sönüyor.
=> nefes
#nefes
n: Yanındaki koltuk çöküyor. Omzun soğuyor.
breath n_ok|n_no
#n_ok
a: Az önce buradaydın.
=> son
#n_no
! scr metroB
a: Buradasın.
=> son
#son main=b t=35 late=kal hint=Destek sana bir durak söyleyecek. Hangi durakta kapının açıldığına dikkat et.
b: Tren bir sonraki istasyonda duracak ama o istasyon kapalı.
b: Kapı açılırsa inin. Arkanıza bakmayın.
n: Tren yavaşlıyor. Kapılar açılıyor. Peronda tek bir lamba var.
* İn, arkana bakma -> in
* Trende kal -> kal
>a Benden ne istiyorsun? -> ne
$ Bütün fotoğrafları sil -> sil
#in
n: Merdivenleri çıkıyorsun. Sokakta, telefonuna son bir fotoğraf geliyor: perondaki boş tren.
a: İyi geceler.
=end peron
#kal
a: Güzel. Artık yer değiştirelim.
n: Kapılar kapanırken peronda kendini görüyorsun. Gidiyorsun.
=end yer
#ne
a: Hatırlanmak. Kimse kaybolduğumu fark etmedi.
b: Peronda bir kayıp ilanı var. Fotoğrafı bize gönderebilir misiniz?
n: İlanı çekip gönderiyorsun. Tarih yirmi yıl öncesi. Kapılar açık kalıyor.
=end ilan
#sil
n: Fotoğrafları tek tek siliyorsun. Her silişte yanındaki koltuk biraz hafifliyor.
a: Teşekkür ederim. Bunca kareyi taşımak zordu.
=end kare
%yer|Yer değiştirme|Vagonda oturuyorsun. Karşına uykulu bir yolcu biniyor. Telefonunu çıkarıyorsun.|0
%peron|Peron|Galerinde silinmeyen bir fotoğraf kaldı.|1
%ilan|Kayıp ilanı|Ertesi gün dosyası yeniden açıldı.|1
%kare|Son kare|Son metro artık boş gidiyor.|2

@story bodrum|Kombi Arızası|Ev sahibi bodruma inmeni istiyor. Ev sahibi hastanede.|22.50|drip
cast a|Ev sahibi, Nihat Bey|çevrimiçi|#e7b8a4
cast b|Ablam|çevrimiçi|#f0b6c4
pre a|Kira için teşekkürler, evladım. Bir sorun olursa yaz.|Pzt
vid 0:creak .9:creak 1.6:scare 2.2:creak 2.6:breathe
#start main=a hint=İnmeden önce birine haber ver.
a: İyi akşamlar. Kombi basıncı düşmüş, bodruma inip vanayı açar mısın?
a: Işık merdivenin altında. Kapıyı arkandan kapat, soğuk girmesin.
> Şimdi mi? Geç oldu. -> gec
* Bodruma in -> in
>b Nihat Bey bodruma inmemi istiyor. -> abla
#gec
a: Şimdi. Çok ses çıkarmaya başladı.
n: Zeminin altından metal bir vuruş geliyor. Üç kez.
=> in
#abla
b: Bu saatte mi? Kapıyı kapatma bari.
=> in
#in
! img bodrumA
n: Ampul sallanıyor. Kimse dokunmamış olmalı.
=> b1
#b1 main=b t=40 late=vana hint=Ablan ev sahibini tanıyor. Onun nerede olduğunu biliyor.
a: Vana, kazanın arkasında. Biraz daha yaklaş.
>a Beni görüyor musunuz? -> gor
* Kazanın arkasına bak -> vana
>b İndim. Nihat Bey yazıp duruyor. -> hasta
#gor
a: Ampulün altındasın. Üşümüşsün.
=> bol
#vana
n: Kazanın arkasında vana yok. Yere serilmiş bir battaniye, bir kaşık ve bir şarj aleti var.
! can Kaşığa bastın.
=> bol
#hasta
b: Nasıl yazıyor?
b: Nihat Bey salıdan beri yoğun bakımda. Kızı aradı beni.
=> bol
#bol
! x handle
n: Yukarıdaki kapı kapanıyor. Kilit dışarıdan değil, içeriden dönüyor.
a: Hoş geldin.
== Aşağıdaki kiracı
=> ampul
#ampul
! vid bodrum
n: Ampul sallandıkça gölgeler yer değiştiriyor. Biri değiştirmiyor.
=> nefes
#nefes
n: Ampulün ışığı duvara gidince duruyor. Seni dinliyor.
breath n_ok|n_no
#n_ok
a: Nerede olduğunu biliyorum. Acelem yok.
=> son
#n_no
! scr bodrumB
a: Buldum.
=> son
#son main=a t=35 late=yakala hint=Işıktan rahatsız oluyor. Kazan da onun tek ısısı.
a: Dokuz aydır her gece ayak seslerini dinliyorum. Artık birlikte yaşayalım.
* Merdivene koş -> kos
* Ampulü kır -> yakala
>b Kapı kilitli, polisi ara! -> polis
$ Kazanın ateşini söndür -> sondur
#kos
n: Son basamakta bileğini soğuk bir el tutuyor. Ayakkabın elinde kalıyor, sen dışarıdasın.
a: Diğer tekini de bırakır mısın?
=end ayakkabi
#yakala
n: Karanlık, onun evi.
a: Teşekkür ederim. Işık gözümü alıyordu.
=end ev
#polis
b: Aradım! Telefonu kapatma, konuş benimle.
n: Polis, kazanın arkasındaki duvarda küçük bir kapı buluyor. İçeride dokuz aylık not defterleri var. Hepsi seninle ilgili.
=end defter
#sondur
n: Ateş sönüyor. Karanlıkta diş sesleri duyuluyor. Üşüyor.
n: Merdiveni yavaşça, saya saya çıkıyorsun. Kimse seni izlemiyor.
a: Soğuk.
=end ates
%ev|Ortak yaşam|Ablana her gün mesaj gidiyor: İyiyim, merak etme. Yazan sen değilsin.|0
%ayakkabi|Tek ayakkabı|Yeni evine bir kargo geldi. İçinde ayakkabının teki var.|1
%defter|Dokuz ay|Son sayfada bugünün tarihi ve tek kelime vardı: Bugün.|1
%ates|Ateş söndü|Polis geldiğinde duvarın arkasındaki kapı açıktı. İçerisi hâlâ sıcaktı.|2

@story ayna|Görüntülü Arama|Ece ekranda senin arkanda duran birini görüyor.|23.30|drip
cast a|Ece|çevrimiçi|#f0b6c4
cast b|Ben|kendi numaran|#bfe5d3
pre a|Hazır olunca ara, saçını beraber yapalım.|23.12
vid 0:low .9:off 1.2:clack 1.8:off 2.2:scare
#start main=a hint=Arkadaşın gördüğünü anlatıyor. Ayrıntı iste.
n: Banyoda, aynanın karşısındasın. Ece ile görüntülü konuşma az önce koptu.
a: Kapandı mı?
a: Bu arada evde yalnız olduğunu söylemiştin.
> Yalnızım zaten. -> yalniz
> Neden sordun? -> neden
* Aynaya bak -> ayna
#yalniz
a: Kapıdaki kimdi o zaman?
=> b1
#neden
a: Arkanda biri vardı. Kapının yanında. Hiç kıpırdamıyordu.
=> b1
#ayna
! vid ayna
n: Işık titriyor. Aynada, arkandaki kapıda biri var. Arkanı dönüyorsun: kapı boş.
=> b1
#b1 main=b t=40 late=b1s hint=Kendi numarandan mesaj geliyor. Kimin yazdığını anlamak için ona yalnız senin bileceğin bir şey sor.
b: Ona arkana bakmamasını söyle.
n: Mesaj senin numarandan geliyor.
>b Sen kimsin? -> kim
>b Çocukken kolumu nerede kırdım? -> kol
>a Kendi numaramdan mesaj aldım. -> ece
#kim
b: Aynanın bu tarafındaki.
=> bol
#kol
b: Halamın bahçesinde, kiraz ağacından düştün. Ben o gün soldan düştüm.
=> bol
#ece
a: Şaka yapma. Ben de az önce senden mesaj aldım.
a: "Işığı kapatmasını söyle" yazmışsın.
=> bol
#b1s
b: Cevap vermiyorsun. Ben de vermezdim.
=> bol
#bol
n: Aynadaki sen, senden yarım saniye geç göz kırpıyor.
b: Fark ettin.
== Yarım saniye
=> arama
#arama
n: Telefon çalıyor. Ekranda kendi adın yazıyor.
call Ben|Beni dinle. Kapıdaki, ikimizi de istiyor.|Aynaya dokunma.|Dokunursan yer değiştiririz.|nefes|red
#red
b: Açmadın. O zaman yazıyorum: aynaya dokunma.
=> nefes
#nefes
n: Aynada kapıdaki kişi bir adım atıyor. Aynanın dışında ses yok.
breath n_ok|n_no
#n_ok
b: İyi. Bizi ayırt edemedi.
=> son
#n_no
! scr aynaB
b: Seni duydu.
=> son
#son main=b t=35 late=dokun hint=Yansıman bugüne kadar sana yalan söylemedi.
b: Işığı kapatırsan ayna kapanır. O da burada, benimle kalır.
a: İyi misin? Geliyorum, beş dakikaya oradayım.
* Aynaya dokun -> dokun
* Işığı kapat -> isik
>a Gelme, camı kırıyorum. -> kir
$ Aynanın önüne ikinci bir ayna tut -> iki
#dokun
n: Cam ılık. Bir el seninkini tutuyor.
b: Özür dilerim. Çok uzun zamandır buradaydım.
=end taraf
#isik
n: Karanlık. Bir cam çatlama sesi, sonra sessizlik.
n: Işığı açtığında aynada yalnız sen varsın. Yarım saniye gecikme yok.
b: Hoşça kal.
=end hosca
#kir
n: Ayna yüz parçaya bölünüyor. Her parçada kapı var. Kapıların hepsi boş.
a: Kapındayım, aç!
=end parca
#iki
n: İki ayna arasında sonsuz bir koridor açılıyor. Kapıdaki kişi o koridorda yürümeye başlıyor. Uzaklaşıyor.
b: Bunu ben neden düşünemedim?
=end koridor
%taraf|Öteki taraf|Ece geldiğinde saçını soldan ayırmıştın. Hiç soldan ayırmazdın.|0
%hosca|Hoşça kal|Artık her sabah aynaya önce sen gülümsüyorsun.|1
%parca|Parçalar|Yüz parçayı topladınız. Biri eksik.|1
%koridor|Koridor|O hâlâ yürüyor. Ve hiçbir yere varamıyor.|2

@story fener|Fener Bekçisi|Kırk yıl önce batan gemi yardım istiyor.|03.00|sea
cast a|Martı 2|telsiz mesajı|#9fc7d8
cast b|Liman|çevrimiçi|#e9dcb0
pre b|İlk nöbetin kolay gelsin. Işık sabaha kadar dönsün, yeter.|22.00
vid 0:low .8:low 1.8:breathe 2.4:low
#start main=a hint=Geminin adını limana sor.
a: Fener, burası Martı 2. Sizi görüyoruz.
a: Su alıyoruz. Dokuz kişiyiz. Işığı bize çevirin.
> Konumunuz nedir? -> konum
>b Martı 2 yardım istiyor. -> liman
* Denize bak -> deniz
#konum
a: Fenerin hemen altındayız.
n: Aşağıda yalnızca kayalar ve köpük var.
=> b1
#liman
b: Yanlış okudun herhalde. Bu gece denizde kimse yok.
=> b1
#deniz
! img fenerA
n: Kayalıkta bir karaltı duruyor. Işık dönüp geldiğinde yok.
=> b1
#b1 main=b t=40 late=b1s hint=Liman kayıtlarında bu geminin bir tarihi var.
a: Dokuz kişiydik. Şimdi sekiziz.
>b Martı 2 kayıtlarda var mı? -> kayit
>a Kaç kişisiniz, tekrar edin. -> sayi
>a Işığı size çeviriyorum. -> cevir
#kayit
b: Martı 2, 1986'da battı. Fener o gece sönükmüş.
b: Bekçi uyuyakalmış. Dokuz kişi.
=> bol
#sayi
a: Yedi. Biri merdiveninizi çıkıyor.
=> bol
#cevir
n: Işığın dönüşünü durduruyorsun. Kayalıkta dokuz kişi yan yana duruyor.
! can Işığı durdurunca seni gördüler.
=> bol
#b1s
a: Fener? Yine mi uyudunuz?
=> bol
#bol
! x steps
n: Demir merdivenden ıslak ayak sesleri geliyor.
a: Birimiz geldi.
== Dokuz kişi
=> isik
#isik
! vid fener
n: Işık her döndüğünde bir kişi daha yakın.
=> nefes
#nefes
n: Lamba odasının kapısında durdu. Su damlıyor.
breath n_ok|n_no
#n_ok
a: Bekçi yerinde yok. Yine.
=> son
#n_no
! scr fenerB
a: Bekçi uyanıkmış.
=> son
#son main=a t=35 late=sondur hint=O gece eksik olan tek şey ışıktı. Ve bir özür.
b: Ne olursa olsun ışığı söndürme!
a: Bu sefer ışığı açık tutacak mısınız?
* Işığı söndür, saklan -> sondur
> Sabaha kadar. Söz veriyorum. -> soz
>b Kıyı ekibini gönderin. -> ekip
$ Sis düdüğünü dokuz kez çal -> duduk
#sondur
n: Karanlıkta dokuz çift ayak merdiveni çıkıyor.
a: Yine aynı şeyi yaptınız.
=end karanlik
#soz
n: Lambanın başında oturuyorsun. Her dönüşte kayalıkta bir kişi eksiliyor.
a: Işığı gördük. Eve dönüyoruz.
=end sabah
#ekip
b: Yoldalar. Kapıyı kilitle, ışığa bak, uyuma.
n: Gün doğarken ekip kayalıkta dokuz can yeleği buluyor. Kupkuru.
=end yelek
#duduk
n: Dokuz uzun düdük. Her birinin ardından denizden bir cevap geliyor.
a: Dokuz kişiyiz. Hepimiz buradayız. Teşekkürler, Fener.
b: O düdüğü duydum. Kırk yıldır çalışmıyordu.
=end dokuz
%karanlik|Sönük fener|Liman kayıtlarına bir satır eklendi: Bekçi yerinde bulunamadı.|0
%sabah|Söz|Sabah nöbet defterinde ıslak bir imza vardı.|1
%yelek|Dokuz yelek|Liman sana kalıcı görev teklif etti. Kabul ettin.|1
%dokuz|Dokuz düdük|Martı 2'nin dosyası kapandı: Hepsi eve döndü.|2

@story okul|Yoklama|Kapanan okulun sınıf grubu gece yarısı yoklama alıyor.|02.30|wind
cast g|8-B Sınıfı, 1987|25 kişi|#bfe5d3
cast b|Müdür Yardımcısı, Sevgi|çevrimiçi|#e9dcb0
pre b|Bekçilik işini aldığın için sağ ol. Üst kata çıkmana gerek yok.|21.00
vid 0:low .5:creak 1.3:creak 2.4:low
#start main=g hint=Gruba yanlışlıkla eklenmiş olamazsın. Kimin eklediğine bak.
n: Kapanan okulun gece bekçisisin. Telefonun titriyor: 8-B Sınıfı, 1987 grubuna eklendin.
g: Öğretmen|Yoklama alıyorum.
g: Ayşe|Burada.
g: Murat|Burada.
> Yanlış kişiyi eklediniz. -> yanlis
>b 8-B grubu nedir? -> sevgi
* Üst kattaki sınıfa çık -> cik
#yanlis
g: Öğretmen|Numaran listede. 25.
=> b1
#sevgi
b: O grubu kim açmış? 8-B'nin sınıfı 1987'den beri kilitli.
=> b1
#cik
! img okulA
n: Tahtada taze tebeşirle yazılmış: 24 var, 1 yok. Öğretmen masasının yanında biri duruyor.
=> b1
#b1 main=g t=40 late=b1s hint=Sevgi Hanım o yıl bu okuldaydı. Yirmi beşinci öğrenciyi ona sor.
g: Öğretmen|24 var. 1 yok.
g: Öğretmen|25 numara, neredesin?
>g Burada. -> burada
>g Ben öğrenci değilim. -> degil
>b 25 numara kimdi? -> yirmibes
#burada
g: Ayşe|Sesi değişmiş.
g: Murat|O değil bu.
! can Başkasının adına cevap verdin.
=> bol
#degil
g: Öğretmen|Sınıfta olan herkes öğrencidir.
=> bol
#yirmibes
b: Bunu nereden biliyorsun?
b: Gezi günü geç kalmıştım. Otobüs bensiz gitti. Otobüs dönmedi.
=> bol
#b1s
g: Öğretmen|Cevap yok. Sınıfa bekliyorum.
=> bol
#bol
! x ring
n: Okul zili çalıyor. Elektrik yıllar önce kesilmişti.
g: Öğretmen|Ders başladı.
== 25 numara
=> kapi
#kapi
! vid okul
n: Sınıfın kapısı açılıyor. İçeriye sarı bir koridor ışığı doluyor.
=> nefes
#nefes
n: Biri sıraların arasında yürüyor. Her sırada duruyor.
breath n_ok|n_no
#n_ok
g: Öğretmen|Bu sıra boş.
=> son
#n_no
! scr okulB
g: Öğretmen|Buldum. Yerine otur.
=> son
#son main=g t=40 late=otur hint=Aradıkları sen değilsin. Aradıkları kişi seninle aynı telefonda.
g: Ayşe|Onu beklemekten yorulduk.
b: Kapıya geldim. İçeri girmeli miyim?
* Boş sıraya otur -> otur
* Pencereden çık -> pencere
>b Hayır, girme. Uzaklaş buradan. -> girme
$ Sevgi'yi gruba ekle -> ekle
#otur
g: Öğretmen|25 var. Yoklama tamam.
n: Zil çalıyor. Teneffüs yok.
=end tamam
#pencere
n: Çatıdan bahçeye iniyorsun. Arkanda yirmi dört pencerede yirmi dört ışık yanıyor.
g: Öğretmen|Devamsızlık yazıldı.
=end devamsiz
#girme
b: Otuz dokuz yıldır her gece kapıya geliyorum.
b: Bir gün cesaret edeceğim. Bu gece değil.
g: Öğretmen|Yarın yine bekleriz.
=end yarin
#ekle
g: Ayşe|Sevgi?
g: Sevgi|Buradayım. Geç kaldım, özür dilerim.
g: Murat|İyi ki geç kalmışsın.
g: Öğretmen|25 var. Herkes çıkabilir.
n: Yirmi dört ışık tek tek sönüyor.
=end zil
%tamam|Yoklama tamam|Okula yeni bir bekçi aranıyor.|0
%devamsiz|Devamsız|Gruptan çıktın. Her gece 02.30'da yeniden ekleniyorsun.|1
%yarin|Yarın yine|Sevgi Hanım ertesi gece kapının önüne yirmi dört karanfil bıraktı.|1
%zil|Son zil|Grup sessize alındı. Son görülme: 1987.|2

@story baba|Babamın Numarası|Üç yıldır cevapsız kalan numara bu gece yazdı.|21.14|tv
cast a|Babam|son görülme: 3 yıl önce|#e7b8a4
cast b|Annem|çevrimiçi|#f0b6c4
pre a|Baba, bugün işe başladım. Keşke görseydin.|2 yıl önce
pre a|Doğum günün kutlu olsun baba.|1 yıl önce
vid 0:low .75:clack .9:hiss 1.8:creak 2.5:low
#start main=a hint=Babanın bileceği, başkasının bilemeyeceği bir şey sor.
n: Bugün babanın üçüncü yılı. Her yıl olduğu gibi eski numarasına yazıyorsun.
m: İyi geceler baba.
n: Mesajın yanında iki tik beliriyor. Üç yıldır ilk kez.
a: İyi geceler evladım. Kapıyı kilitledin mi?
> Kimsin sen? -> kim
> Baba? -> baba
>b Babamın hattını birine mi verdiniz? -> anne
#kim
a: Her gece bunu sorardım. Sen de her gece "kilitledim" derdin, kilitlemezdin.
=> b1
#baba
a: Buradayım. Televizyonun karşısındayım.
=> b1
#anne
b: Hayır kızmasın ama hattı hiç kapatmadım. Telefonu koltuğunun yanında duruyor.
=> b1
#b1 main=a t=40 late=b1s hint=Telefon baba evinde. Annen şu an nerede?
a: Annen uyudu. Aşağıda bir ses var, bakmaya kalkıyorum.
>b Anne, evde misin? -> evde
>a Baba, sen öldün. -> oldu
>a Nasıl bir ses? -> ses
#evde
b: Evdeyim, yattım. Neden?
b: Aşağıda televizyon açıldı. Ben kapatmıştım.
=> bol
#oldu
a: Biliyorum. Ama kapı açık kalmış.
=> bol
#ses
a: Biri mutfak penceresini zorluyor. Bana bakmıyor bile.
=> bol
#b1s
a: Vaktimiz az. Anneni ara.
=> bol
#bol
! img babaA
n: Annen salondan bir fotoğraf gönderiyor. Koltukta biri oturuyor.
b: Bu saatte misafir mi gelmiş?
== Televizyonun karşısındaki
=> arama
#arama
n: Telefon çalıyor. Ekranda üç yıldır çıkmayan isim var.
call Babam|(cızırtı) Annene söyle, yukarıda kalsın.|Evde yabancı biri var.|Ben onu oyalarım.|nefes|red
#red
a: Açmadın. Olsun. Annene söyle, yukarıda kalsın.
=> nefes
#nefes
! vid baba
b: Merdivende biri var. Çok korkuyorum. Benimle kal.
n: Annenle birlikte nefesini tutuyorsun.
breath n_ok|n_no
#n_ok
b: Durdu. Salona dönüyor.
=> son
#n_no
! scr babaB
b: Beni duydu!
! x knock
=> son
#son main=a t=40 late=gec hint=Babana güven. Ama polisi de çağır.
a: Işığı ben açarım. Sen polisi ara.
b: Aşağıda iki kişi konuşuyor. Biri babanın sesi!
* 155'i ara -> polis
>b Aşağı in, bak. -> gec
>a Baba, dikkat et. -> dikkat
$ Babana kapıyı kilitlediğini söyle -> kilit
#gec
n: Annen merdivenin başına geliyor. Televizyon kapanıyor. Karanlıkta tek bir ses kalıyor.
a: Yetişemedim.
=end gec
#polis
n: Polis, hırsızı salonda buluyor. Köşeye sinmiş, koltuğu gösteriyor: "Kalktı," diyor. "Koltuktaki kalktı."
b: Koltuğun minderi sıcaktı.
=end koltuk
#dikkat
a: Bana artık bir şey olmaz evladım. Bu işin iyi tarafı bu.
n: Annenin sesi titriyor ama gülüyor: Adam kapıdan koşarak çıkmış, ayakkabılarını bırakmış.
=end iyi
#kilit
m: Kapıyı kilitledim baba. Söz, bu sefer gerçekten.
a: Aferin. O zaman ben de gideyim artık.
b: Televizyon kapandı. Dış kapı kilitli. Ben kilitlememiştim.
n: Mesajın yanında tek tik kalıyor.
=end tik
%gec|Geç kalan|Annen iyileşecek. Babanın telefonu bir daha açılmadı.|0
%koltuk|Sıcak minder|Annen o koltuğu kimseye vermiyor.|1
%iyi|İyi tarafı|Her yıl aynı gece televizyon bir dakikalığına açılıyor.|1
%tik|Tek tik|Artık her gece kapıyı gerçekten kilitliyorsun.|2
`;
