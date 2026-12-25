/* HİKÂYELER. Kısa yazım dili:
   @story kimlik|ad|tanıtım cümlesi|başlangıç saati|ortam sesi      cast anahtar|ad|durum|renk
   pre anahtar|metin|saat (oyundan önceki mesaj)                      vid saniye:ses ... (video ses zamanlaması)
   #düğüm main=a t=30 late=x hint=...
   a: mesaj   n: anlatım   ! vid|img|scr|x|can değer   ! dur saniye   ! yaz anahtar (yazıp siler)   ! sesli anahtar metin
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
=> c1
#tarif
a: Uzun. Paltolu. Yüzü duvara dönüktü.
a: Şimdi size döndü.
! can Paniğe kapıldın.
=> c1
#kapat
a: Bırakırsam onu göremem.
a: İkimiz de onu görmek istiyoruz, değil mi?
=> c1
#sus
a: Telefonunuz titriyor. Açmayın. Sesten hoşlanmıyor.
=> c1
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
=> e1
#n_no
! scr asansorB
n: Işık bir an yanıp sönüyor. Bir an yetiyor.
=> e1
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
#c1 main=b t=45 late=c_bekle hint=Selin seni monitörden görüyor. Köşede ne olduğunu ona sor.
n: Kapının üstündeki küçük ekranda yük yazıyor: 148 kg. Sen 70 kilosun.
! dur 3
n: Rakam değişiyor. 151.
! yaz b
b: Binaya geri girdim. Güvenlik odası kilitli ama monitörler açık.
b: Camdan seni görüyorum. Sakın köşeye geçme.
>b Köşede ne var? -> c_kose
* Tavandaki kapağa uzan -> c_kapak
>a Yük neden 151 kilo? -> c_yuk
#c_kose
b: Bir şey yok.
! dur 2
b: Yani bir şeyin olması gereken yer kapkara. Kamera orayı çekmiyor.
b: Karanlık demin sol köşedeydi. Şimdi sağında.
=> d1
#c_kapak
n: Parmakların kapağa değiyor. Kapağın üstünde bir ağırlık var.
! x steps
n: Tavanda biri yürüyor. Tam elinin üstünde duruyor.
! can Kapağı yerinden oynattın.
=> d1
#c_yuk
a: Üç kilo aldı.
! dur 2
a: Korktukça ağırlaşıyor. Sizin korkunuzla.
=> d1
#c_bekle
n: Ekran bir daha değişiyor. 160.
a: Beklemek de bir seçimdir.
=> d1
#d1
! x buzz
n: Duvardaki acil telefon çalıyor. Yıllardır bağlı olmayan telefon.
call Acil hat, kabin 1|İyi akşamlar. Ben Tamer.|Bana mesaj yazan kimse… o ben değilim.|Işık sönünce sakın nefes alma.|d_ac|d_red
#d_ac
n: Hat kapanıyor. Ahizenin içinden hâlâ nefes sesi geliyor.
a: Kiminle konuştunuz?
=> d2
#d_red
n: Telefon susuyor. Kabinin içinden, tam arkandan aynı zil sesi mırıldanılıyor.
a: Açmamanız iyi oldu.
=> d2
#d2 main=a t=30 late=d_sus hint=Yazan kişi, senin ne bildiğini merak ediyor. Ona fazlasını söyleme.
a: Kiminle konuştuğunuzu soruyorum.
> Yanlış numaraydı. -> d_yalan
> Tamer'le. Sen kimsin? -> d_dogru
>b Bana yazan Tamer değil. -> d_selin
#d_yalan
a: Güzel.
! dur 2
a: Yalan söylerken gözünüz sağa kayıyor. Söylemek istedim.
=> bol
#d_dogru
! yaz a
! dur 3
a: Ben uzun zamandır bu kabindeyim.
! can Ona gerçeği söyledin.
=> bol
#d_selin
b: Biliyorum. Masadaki telefon yerde duruyor.
b: Ekranında sana yazılan mesajlar var. Kendi kendine yazılıyorlar.
=> bol
#d_sus
a: Susuyorsunuz. O da susuyor. Çok iyi anlaşacaksınız.
=> bol
#e1 main=b t=40 late=e_dur hint=Kat düğmeleri sana bir şey anlatıyor. Yanmayan düğmeye değil, yanan düğmeye bak.
n: Kat düğmeleri tek tek yanmaya başlıyor. Kimse basmıyor.
n: 4. 1. 9. Sonra düğmesi olmayan bir yer yanıyor. Eksi 7.
! dur 3
b: Bina planı elimde. Eksi 2'den aşağısı yok.
* 1'e basılı tut -> e_bir
>b Kabin iniyor mu? -> e_in
> Bizi nereye götürüyorsun? -> e_nere
#e_bir
n: Düğme parmağının altında ısınıyor. Yanında ikinci bir parmak beliriyor. Aynı düğmeye basıyor.
! can Elini çekemedin.
=> f1
#e_in
b: Halat sayacı dönüyor. 40 metre. 60 metre.
b: O kadar halat yok.
=> f1
#e_nere
a: Herkesin indiği kata.
=> f1
#e_dur
n: Kabin karar vermeni beklemiyor. İniyor.
=> f1
#f1 main=a t=35 late=f_bak hint=Aynadaki yansıma senden farklı davranıyorsa ona bakmayı bırak.
n: Çelik duvardaki yansıman yavaşça başını çeviriyor. Sen çevirmedin.
! x low
! sesli a (fısıltı) Arkana bakma. Bana bak.
* Yansımaya bak -> f_bak
* Gözlerini kapat, say -> f_say
>b Selin, konuş benimle. -> f_selin
#f_bak
! dur 2
! scr asansorB
n: Bir saniyeliğine yüzünü görüyorsun. Tanıdık geliyor.
=> kapi
#f_say
n: Bir. İki. Üç.
! dur 2
n: "Dört," diyor kulağının dibindeki ses.
! x breathe
=> kapi
#f_selin
b: Buradayım. Merdivendeyim. Sesimi takip et, ona bakma.
b: Sana bir şey söylemedim. O kamerada senin yüzün var.
=> kapi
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
=> c1
#yanimda2
a: Yok, ev boş. Bebeği de yanımıza aldık, sana yazmıştım ya.
=> c1
#kos
n: Kapının kolu buz gibi. İçeriden bir ses "şşş" diyor.
! can Ses seni duydu.
a: Bu arada bebeği yanımıza aldık, mesajım gitmemiş.
=> c1
#gec
a: Sana yazmayı unuttum, bebeği yanımıza almıştık. Evde rahat ol.
=> c1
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
=> e1
#n_no
! scr bebekB
b: Yüz tanındı: aile üyesi.
=> e1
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
#c1 main=b t=45 late=c_bekle hint=Kameranın geçmiş kayıtları var. Bu ses ilk kez duyulmuyor olabilir.
! dur 2
b: Kayıt hazır: son 7 gece, aynı saat.
n: Küçük resimlerin hepsinde aynı oda var. Hepsinde sandalye biraz daha beşiğe yakın.
! yaz a
! dur 2
* Dün geceki kaydı aç -> c_dun
>b Odada şu an kim var? -> c_kim
>a Bu odada kim kalıyordu? -> c_oda
#c_dun
n: Görüntü karlı. Sandalye sallanıyor, sallanıyor ve kameraya dönüyor.
n: Kaydın sonunda bir el merceği kapatıyor. Küçük bir el değil.
! can Kaydı sonuna kadar izledin.
=> d1
#c_kim
b: Bilinen yüz: 0. Bilinmeyen yüz: 0.
! dur 2
b: Yüzü olmayan: 1.
=> d1
#c_oda
! yaz a
a: Eşimin ablası. Çok eskiden.
a: Lütfen o konuyu açma. Hele o evdeyken.
=> d1
#c_bekle
b: Kamera açısı değiştirildi. El ile.
=> d1
#d1 main=a t=40 late=d_merdiven hint=Ses senden cevap bekliyor. Cevap vermek zorunda değilsin.
n: Bebek telsizinin ışığı yanıyor. Kırmızı, sonra yeşil.
! sesli b (fısıltı) Uyudu mu?
! dur 3
! sesli b (fısıltı) Kim var orada?
* Telsizin fişini çek -> d_fis
* Telsize "kimse yok" de -> d_cevap
>a Telsizden biri konuşuyor. -> d_derya
#d_fis
n: Fiş elinde. Işık hâlâ yeşil.
! sesli b (fısıltı) Onu çekme. Karanlıkta duyamıyorum.
=> bol
#d_cevap
! dur 2
n: Uzun bir sessizlik. Sonra yukarıda bir sandalye yere sürtünüyor.
! x creak
! can Ona yerini söyledin.
=> bol
#d_derya
a: O telsizi iki yıl önce attık.
! dur 2
a: Fotoğrafını çeker misin? Hayır. Çekme. Elini de sürme.
=> bol
#d_merdiven
n: Merdivenin en üst basamağı gıcırdıyor. Bir sonraki de.
! x steps
=> bol
#e1 main=b t=35 late=e_bak hint=Kameranın bildirimleri onun nerede olduğunu söylüyor. Tersine git.
b: Hareket algılandı: koridor.
! dur 2
b: Hareket algılandı: merdiven.
! dur 2
b: Hareket algılandı: salon kapısı.
* Koltuğun arkasına saklan -> e_sak
* Bütün ışıkları aç -> e_isik
>a Eve ne kadar kaldı? -> e_yol
#e_sak
n: Halıya küçük bir oyuncak yuvarlanıyor. Tam önünde duruyor. Kurmalı kolu dönüyor.
b: Oyun algılandı.
=> f1
#e_isik
n: Salon, koridor, mutfak. Hepsi yanıyor. Merdivenin ampulü yanmıyor.
n: Orada, karanlıkta, biri senin yaptığın gibi elini düğmeye uzatıyor.
! can Işık onu sana gösterdi.
=> f1
#e_yol
a: On iki dakika. Yağmur var.
a: Lütfen dinle: ninniyi yarım bırakırsa sakın sen tamamlama.
=> f1
#e_bak
n: Kapı kolu iniyor. Yarıda duruyor. Seni bekliyor.
=> f1
#f1 main=b t=40 late=f_tam hint=Derya Hanım'ın korktuğu şeyi düşün: yarım kalan ninni.
! sesli b (fısıltı) Uyusun da büyüsün…
! dur 4
n: Ses susuyor. Gerisini senden bekliyor.
b: Ses algılandı: bekleme.
* Sessiz kal -> f_sus
* Ninninin gerisini mırıldan -> f_tam
* Radyoyu aç -> f_radyo
#f_sus
! dur 3
n: Bir dakika geçiyor. Sonra çocuk odasının kapısı çok yavaş kapanıyor.
=> son
#f_tam
! scr bebekB
n: Kapının önünde duruyor. Kollarını açmış.
! can Ninniyi tamamladın.
=> son
#f_radyo
n: Her kanalda aynı ninni çalıyor. Kapatıyorsun. Çalmaya devam ediyor.
=> son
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
=> c1
#dolap
b: Dolap değil o. Ara kapı.
b: Benim odama açılıyor.
=> c1
#yok315
a: Hayır efendim. 1994'teki tadilatta kapatıldı.
a: Neden sordunuz?
=> c1
#b1s
b: Okudun. Biliyorum, ışığın yandı.
=> c1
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
=> e1
#nefes
n: Halıdaki adımlar yanında duruyor.
breath n_ok|n_no
#n_ok
n: Adımlar 313'e giriyor. Kapı senin arkandan kapanıyor.
=> e1
#n_no
! scr otelB
a: Sizi görüyoruz efendim.
=> e1
#neyap
b: Anahtar kartını ver ona. Oda numarası olmayan misafiri göremiyor.
! vid otel
=> e1
#kal
! vid otel
n: Işıklar sana doğru sönüyor.
=> e1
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
#c1 main=b t=45 late=c_bekle hint=Dolabın arkasındaki kadın seni uyarmaya çalışıyor. Ona güvenebilirsin.
! dur 2
n: Odanın içini ilk kez dikkatle inceliyorsun. İki diş fırçası var. Biri ıslak.
! yaz b
b: Yastığının altına bak. Ben oraya bırakmıştım.
* Yastığın altına bak -> c_yastik
>b Neden bana yardım ediyorsun? -> c_neden
>a Odamı değiştirmek istiyorum. -> c_degis
#c_yastik
n: Otel kâğıdına yazılmış bir liste: isimler ve oda numaraları. On dört isim çizilmiş.
n: En altta senin adın var. Mürekkebi ıslak.
=> d1
#c_neden
b: Çünkü bana kimse etmedi.
! dur 2
b: Duvarın öbür yanında kaç kişi olduğumuzu bilsen vurmayı sen de bırakmazdın.
=> d1
#c_degis
a: Elbette efendim. 315 numara hazır.
! can Seni kayda geçirdiler.
=> d1
#c_bekle
n: Banyodaki musluk kendi kendine açılıyor. İkinci diş fırçası yerinde yok.
=> d1
#d1
! x ring
n: Komodindeki eski telefon çalıyor.
call Resepsiyon, dahili|İyi geceler efendim.|Uyandırma servisini istemiştiniz.|Saat üçte, sizi biz uyandıracağız.|d_ac|d_red
#d_ac
n: Uyandırma servisi istememiştin. Saat 02.41.
=> d2
#d_red
n: Telefon susuyor. Kapının altından bir kâğıt itiliyor: "Uyandırma: 03.00."
=> d2
#d2 main=b t=35 late=d_bekle hint=Saat üçten önce odadan çıkman gerek ama kapıda ne olduğunu önce öğren.
b: Seni aradılar mı? Üç mü dediler?
! dur 2
b: Bana da üç demişlerdi.
* Kapı deliğinden bak -> d_delik
>b Saat üçte ne oluyor? -> d_uc
* Sandalyeyi kapıya daya -> d_sandalye
#d_delik
n: Koridor boş. Sonra görüntü kararıyor. Dışarıdaki de delikten bakıyor.
! x breathe
! can Göz göze geldiniz.
=> bol
#d_uc
b: Kapıyı çalmıyorlar. Açıyorlar.
=> bol
#d_sandalye
n: Sandalyeyi dayıyorsun. Dolabın içinden biri de bir şey sürüklüyor. Aynı sesi çıkarıyor.
=> bol
#d_bekle
! x knock
a: Saat üç efendim.
=> bol
#e1 main=b t=40 late=e_dur hint=Oda numaraları sırayla değişmiyor. Sana ait olmayan numarayı bul.
n: Kapıların numaralarına bakıyorsun. 313. 313. 313.
! dur 2
n: Koridordaki bütün kapılar senin odan. Hepsinin altından ışık sızıyor.
b: Yanlış kapıyı açarsan kendini uyurken bulursun. Uyandırma.
* En yakın kapıyı aç -> e_ac
* Kapıları tek tek dinle -> e_dinle
>b Hangisi gerçek? -> e_hangi
#e_ac
n: Yatakta biri yatıyor. Senin pijamalarınla. Yavaşça doğruluyor.
! x scare
! can Onu uyandırdın.
=> f1
#e_dinle
n: Birinci kapı: horlama. İkinci kapı: ağlama. Üçüncü kapı: senin sesin, "ben yalnızım" diyor.
=> f1
#e_hangi
b: Hiçbiri. Merdiven kapısını ara. Numarası yok.
=> f1
#e_dur
n: Kapıların hepsinin kolu aynı anda iniyor.
! x handle
=> f1
#f1 main=a t=35 late=f_cevap hint=Anons senden bir onay istiyor. Onay verme.
! sesli a Sayın misafirimiz. Lütfen odanıza dönünüz.
! dur 3
! sesli a Lütfen. Yatağınız soğuyor.
* Anons hoparlörünü sök -> f_sok
> Hangi odaya? -> f_cevap
* Merdiven kapısına yürü, koşma -> f_yuru
#f_sok
n: Hoparlörün arkasında kablo yok. Küçük bir delik ve arkasında bir ağız var.
! can Hoparlöre dokundun.
=> son
#f_cevap
a: Hepsine.
! scr otelB
=> son
#f_yuru
n: Arkandaki adımlar da yürüyor. Sen durunca bir adım fazla atıyor.
! x steps
=> son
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
=> c1
#gec
n: Aynaya bakıyorsun. Yol boş. Emniyet kemeri uyarısı yanıyor: arka koltuk.
a: Yolcu alındı.
=> c1
#b_var
b: Durma.
b: Ne olursa olsun arka koltuğa bakma.
a: Yolcu alındı.
=> c1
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
=> e1
#n_no
! scr yolB
a: Yolcunuz sizinle konuşmak istiyor.
=> e1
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
#c1 main=b t=45 late=c_bekle hint=Kerem'e arkada gördüğünü değil, duyduğunu anlat.
n: Radyo kendiliğinden açılıyor. Cızırtının altında biri köy isimleri okuyor.
! dur 3
a: 1 kilometre sonra köy meydanı. Kahve kapalıdır.
b: Hâlâ gidiyor musun? Konumun çok tuhaf. Haritada yeşil bir boşluğun içindesin.
* Radyoyu kapat -> c_radyo
>b Radyo köy isimleri okuyor. -> c_koy
* Dikiz aynasına bak -> c_ayna
#c_radyo
n: Düğmeyi çeviriyorsun. Ses bu kez arka koltuktan devam ediyor.
=> d1
#c_koy
b: Hangi isimler?
! dur 2
b: Dur, yazma. Onlar barajın altında kalanlar. Sırayla okunuyorsa en son bizimki gelir.
=> d1
#c_ayna
n: Aynada arka cam buğulu. Buğunun üstünde içeriden çizilmiş bir ev var.
! can Aynaya baktın.
=> d1
#c_bekle
a: Önünüzde yavaş yürüyenler var. Lütfen bekleyin.
n: Yol boş. Ama araba kendiliğinden yavaşlıyor.
=> d1
#d1
! x ring
n: Telefon çekmiyor. Yine de çalıyor.
call Ev|(fısıltı) Sobayı yaktım.|(fısıltı) Geç kaldın. Çorba soğudu.|(fısıltı) Kapıyı açık bıraktım.|d_ac|d_red
#d_ac
n: Bu ses sana konuşmuyor. Arka koltuktan biri "geliyorum" diyor.
=> d2
#d_red
n: Reddediyorsun. Arka koltuktan derin bir iç çekiş duyuluyor.
! can Onu üzdün.
=> d2
#d2 main=a t=35 late=d_yavas hint=Yol ayrımında uygulamanın değil, yolun işaretlerine bak.
n: Yol ikiye ayrılıyor. Soldaki tabela paslı, okunmuyor. Sağda tabela yok.
a: Eve gitmek için soldan devam edin.
> Kimin evine? -> d_kim
* Sağa sap -> d_sag
* Geri vitese tak -> d_geri
#d_kim
a: Onun evine. Sizinki için ayrıca yol ücreti alınır.
=> bol
#d_sag
n: Sağa sapıyorsun. On saniye sonra aynı ayrımdasın. Paslı tabela yeni boyanmış.
=> bol
#d_geri
n: Geri görüş kamerası açılıyor. Ekranda yol değil, arka koltuk var. Biri kameraya doğru eğiliyor.
! x low
! can Ekrana çok uzun baktın.
=> bol
#d_yavas
a: Teşekkürler. Yolcunuz yavaş sürmenizi seviyor.
=> bol
#e1 main=b t=40 late=e_sus hint=Islak bir yolcu, kırk yıl önce bir yerde bekletilmiş olabilir. Kerem'e sor.
n: Emniyet kemeri uyarısı susuyor. Biri kemerini takmış.
! dur 2
! sesli a (fısıltı) Çok üşüdüm.
b: Haritada bir şey buldum. O yolda 1986'dan beri dokuz araba kaybolmuş.
b: Hepsi bulunmuş. Gölde. Hepsinin kaloriferi açıkmış.
* Kaloriferi aç -> e_kal
* Camları indir -> e_cam
>b Kimi bekliyordu? -> e_kim
#e_kal
! sesli a (fısıltı) Sağ ol.
n: Camlar buğulanıyor. Önünü göremiyorsun.
=> f1
#e_cam
n: Rüzgâr içeri doluyor. Arkadan dişlerin birbirine vurma sesi geliyor. Çok hızlı.
! can Onu kızdırdın.
=> f1
#e_kim
b: Oğlunu. "Gelip beni alacak" diye beklemiş. Su yükselmiş, o beklemiş.
=> f1
#e_sus
n: Omzuna su damlıyor. Bir daha.
=> f1
#f1 main=a t=35 late=f_gaz hint=Sesi oğlunu çağırıyor. Sen oğlu değilsin ama onu bekletmene de gerek yok.
! x low
a: Hız sınırı kaldırıldı.
n: Gaz pedalı kendi kendine iniyor.
! sesli a (fısıltı) Oğlum, sen mi geldin?
> Hayır, ben senin oğlun değilim. -> f_hayir
> Seni eve götüreceğim. -> f_evet
* Pedala asıl -> f_gaz
#f_hayir
! dur 3
! scr yolB
n: Ön koltuğa geçmiş.
=> son
#f_evet
n: Pedal yumuşuyor. Omzuna ıslak, hafif bir el konuyor.
! dur 2
=> son
#f_gaz
n: Pedalı ayağınla yukarı çekiyorsun. Pedalın altında bir el var.
! can Ele dokundun.
=> son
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
=> c1
#durdur
b: Durduramıyoruz. Bu saatte seferimiz yok.
b: Son metro 00.05'te kalktı. Siz hangi trendesiniz?
=> c1
#fener
n: Fenerin ışığında kimse yok. Ama koltukta, tam karşında, ıslak bir palto izi var.
=> c1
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
=> e1
#n_no
! scr metroB
a: Buradasın.
=> e1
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
#c1 main=b t=45 late=c_bekle hint=Destek hattındaki kişiye duvardaki haritayı anlat.
n: Kapının üstündeki hat haritasına bakıyorsun. Son durağın adı kazınmış.
! dur 3
b: Yanınızda kimse yoksa bulunduğunuz vagonun numarasını yazar mısınız?
n: Vagon numarası: 0.
>b Numara 0 yazıyor. -> c_sifir
* Yan vagona geç -> c_gec
> Beni kaç kere çektin? -> c_kac
#c_sifir
! yaz b
! dur 3
b: Bizde 0 numaralı vagon yok.
b: Yirmi yıl önce hizmetten alındı. İçinde biri unutulmuştu.
=> d1
#c_gec
n: Kapıyı açıp yan vagona geçiyorsun. Aynı koltuklar, aynı çizik. Kendi çantan koltukta duruyor.
=> d1
#c_kac
a: Fotoğraf gönderdi.
a: Fotoğraf gönderdi.
a: Fotoğraf gönderdi.
n: Evinin önü. İşyerin. Uyuduğun oda.
! can Hepsine tek tek baktın.
=> d1
#c_bekle
n: Tünelin duvarında, camın dışında, biri trenle aynı hızda yürüyor.
=> d1
#d1
! x ring
n: Koltuktaki unutulmuş bir telefon çalıyor. Senin değil.
call Anne|(fısıltı) Neredesin kızım?|(fısıltı) Son metroya yetişebildin mi?|(fısıltı) Işığı açık bıraktım.|d_ac|d_red
#d_ac
n: Ekranda tarih yazıyor. Yirmi yıl önceki bir gece. 1 cevaplanan arama.
a: O benim telefonum.
=> d2
#d_red
n: Ekranda yazıyor: 7.304 cevapsız arama.
a: Hiç kimse açmadı.
=> d2
#d2 main=a t=35 late=d_birak hint=Telefon ona ait. Onda ne yapacağın onun sana nasıl davranacağını belirler.
a: Onu yerine bırak.
* Telefonu koltuğa bırak -> d_birak
* Galerisine bak -> d_galeri
>b Unutulan kişi kimdi? -> d_unut
#d_birak
n: Telefon koltuktan yavaşça kayıyor, birinin cebine giriyor gibi kayboluyor.
a: Sen iyi birisin. Bu yüzden seni seçtim.
=> bol
#d_galeri
n: Tek bir fotoğraf var. Uyuyakalmış genç bir kadın, bu koltukta. Fotoğrafı karşısındaki biri çekmiş.
! can İzin almadan baktın.
=> bol
#d_unut
b: Dosyada isim yok. "Son seferde uyuyan yolcu" yazıyor.
b: Görevli vagonu kontrol etmeden kapatmış. Üç gün sonra açmışlar.
=> bol
#e1 main=b t=40 late=e_otur hint=Kalabalık bir vagonda herkes aynı yöne bakıyorsa sen bakma.
n: Tren hiç durmadı. Ama vagon artık dolu.
! dur 2
n: Herkes sessizce oturuyor. Hepsinin başı öne eğik, ellerinde kapalı telefonlar var.
b: Yolcu sayacı 41 gösteriyor. Lütfen kimseyle konuşmayın.
* Boş koltuğa otur -> e_otur
* Ayakta dur, yere bak -> e_yer
>b Bu insanlar kim? -> e_kim
#e_otur
n: Oturunca kırk baş birden kalkıyor.
! x scare
! can Bir yolcunun yerine oturdun.
=> f1
#e_yer
n: Ayakkabılara bakıyorsun. Hepsi ıslak. Bir çift ayakkabı, burnu sana dönük duruyor.
=> f1
#e_kim
b: Son metroyu kaçırdığını sananlar.
! dur 2
b: Kaçırmamışlar.
=> f1
#f1 main=a t=35 late=f_poz hint=Kendi fotoğrafını çekmesine izin verirsen o kare sende değil, onda kalır.
! sesli a (fısıltı) Kıpırdama. Çekiyorum.
! dur 3
a: Gülümser misin?
* Kamerayı elinle kapat -> f_kapat
* Gülümse -> f_poz
> Bir kere de ben seni çekeyim. -> f_cek
#f_kapat
n: Avucunun içinde soğuk bir mercek hissediyorsun. Hava boş. Elin değil.
=> son
#f_poz
! scr metroB
a: Çok güzel çıktın.
! can Ona bir kareni verdin.
=> son
#f_cek
! yaz a
! dur 3
a: Bunu bana kimse söylememişti.
n: Ekranda boş koltuk görünüyor. Flaş patladığında bir an, saçlarını düzelten bir kadın var.
=> son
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
=> c1
#vana
n: Kazanın arkasında vana yok. Yere serilmiş bir battaniye, bir kaşık ve bir şarj aleti var.
! can Kaşığa bastın.
=> c1
#hasta
b: Nasıl yazıyor?
b: Nihat Bey salıdan beri yoğun bakımda. Kızı aradı beni.
=> c1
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
=> e1
#n_no
! scr bodrumB
a: Buldum.
=> e1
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
#c1 main=a t=45 late=c_bekle hint=Duvardaki çiziklere bak. Biri orada gün saymış.
n: Merdivenin yanındaki duvarda çentikler var. Beşerli gruplar. Saymaya başlıyorsun.
! dur 3
n: İki yüz yetmiş dört. Sonuncusu taze, altında beton tozu var.
a: Neden durdun?
> Bu çizikler ne? -> c_cizik
* Çentiklere dokun -> c_dokun
>b Burada biri yaşıyor olabilir. -> c_abla
#c_cizik
a: Eski kiracı. Sayı saymayı severdi.
! dur 2
a: Senin taşındığın günden başlamış.
=> d1
#c_dokun
n: Duvar boşluk sesi veriyor. Tıkladığında, içeriden aynı ritimle cevap geliyor.
! x knock
! can Duvara vurdun.
=> d1
#c_abla
b: Çık oradan. Şaka yapmıyorum.
b: Geçen ay sende kaldığımda biri gece saçımı okşadı. Seni sandım.
=> d1
#c_bekle
a: Saymayı bitirdin mi? Ben de sayıyorum. Merdivende on bir basamak var.
=> d1
#d1
! x ring
n: Telefonun çalıyor. Zil sesi iki yerden geliyor: elinden ve kazanın arkasından.
call Ev sahibi, Nihat Bey|(fısıltı) Alo?|(fısıltı) Sesin buradan çok güzel geliyor.|(fısıltı) Duvarın içinden dinlemekten yorulmuştum.|d_ac|d_red
#d_ac
n: Cümlenin sonunu telefondan değil, odadan duyuyorsun.
=> d2
#d_red
n: Kazanın arkasındaki zil sesi de kesiliyor. Birisi elini telefonun üstüne kapattı.
=> d2
#d2 main=b t=35 late=d_don hint=Kaçış yolunu ablana sor. O evi senden önce görmüştü.
a: Kapatma. Yüz yüze konuşalım.
! dur 2
! x creak
* Geri geri merdivene yürü -> d_geri
* Yerdeki kürek sapını al -> d_kurek
>b Bodrumdan başka çıkış var mı? -> d_cikis
#d_geri
n: Bir basamak. İki basamak. Üçüncü basamakta topuğun yumuşak bir şeye değiyor. Bir el.
! x breathe
! can Eline bastın.
=> bol
#d_kurek
n: Sapı kaldırıyorsun. Ucuna bir kâğıt bağlı: "Bunu alacağını biliyordum."
=> bol
#d_cikis
b: Kömür kapağı var ama içeriden kilitliydi. Kilidi bu hafta yeni takılmış.
=> bol
#d_don
a: Dondun. Hep böyle yapıyorsun. Mutfakta fare gördüğünde de öyle yapmıştın.
=> bol
#e1 main=a t=40 late=e_dur hint=Senin hakkında çok şey biliyor. Bilmediği bir şey söylersen şaşırır.
! sesli a (fısıltı) En sevdiğin şarkıyı biliyorum.
! dur 3
n: Karanlıktan mırıldanma geliyor. Duşta söylediğin şarkı. Senin yaptığın yanlışla birlikte.
* Ses çıkarmadan yana kay -> e_kay
> O şarkıyı hiç sevmem. -> e_yalan
* Yukarıya bağır -> e_bagir
#e_kay
n: Sırtın soğuk bir rafa değiyor. Rafta sıra sıra eşyaların var. Kaybettiğini sandıkların.
=> f1
#e_yalan
! dur 3
a: Yalan.
a: Yalan söylüyorsun. Neden yalan söylüyorsun?
! can Onu sinirlendirdin.
=> f1
#e_bagir
n: Bağırıyorsun. O da bağırıyor. Aynı kelimeyi, aynı sesle. Senin sesinle.
! x low
=> f1
#e_dur
n: Şarkı bitiyor. Alkışlıyor. Çok yakından.
=> f1
#f1 main=b t=35 late=f_tut hint=Sana uzanan ışığın kimden geldiğini sormadan ona gitme.
! x off
n: Ampul sönüyor. Merdivenin başında bir telefon ışığı yanıyor.
! sesli b (fısıltı) Benim, ablan. Elini uzat.
* Elini uzat -> f_tut
>b Abla, geldin mi? -> f_sor
* Yerinde kal -> f_kal
#f_tut
! scr bodrumB
n: Tuttuğun elin tırnaklarında beton tozu var.
! can Yanlış ele uzandın.
=> son
#f_sor
! yaz b
! dur 2
b: Ne? Hayır, evdeyim. Neden sordun?
n: Merdivendeki ışık sönüyor.
=> son
#f_kal
! dur 3
! sesli a (fısıltı) Akıllanmışsın.
=> son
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
=> c1
#kol
b: Halamın bahçesinde, kiraz ağacından düştün. Ben o gün soldan düştüm.
=> c1
#ece
a: Şaka yapma. Ben de az önce senden mesaj aldım.
a: "Işığı kapatmasını söyle" yazmışsın.
=> c1
#b1s
b: Cevap vermiyorsun. Ben de vermezdim.
=> c1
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
=> e1
#n_no
! scr aynaB
b: Seni duydu.
=> e1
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
#c1 main=b t=45 late=c_bekle hint=Yansımanın elindeki ayrıntı farklı. Ona yazıp sor.
n: Diş fırçana uzanıyorsun. Aynada fırça zaten elinde.
! dur 3
n: Musluğu kapatıyorsun. Aynadaki musluk akmaya devam ediyor.
b: Suyu kapatma. Sesimizi örtüyor.
>b Kimden saklanıyoruz? -> c_kim
* Aynaya nefes ver, buğulandır -> c_bugu
>a Ece, telefonu kapatma. -> c_ece
#c_kim
b: Senden önce bu evde oturanın yansımasından.
! dur 2
b: Kendisi gitti. Yansıması gitmedi.
=> d1
#c_bugu
n: Buğuda parmak izleri çıkıyor. İçeriden yazılmış bir yazı: "ÇIK".
! dur 2
n: Altına, daha büyük harflerle: "KAPIDAN DEĞİL".
=> d1
#c_ece
a: Kapatmadım ki. Hâlâ görüntüdesin.
! dur 2
a: Neden kameraya o kadar yaklaştın? Gözünü kırpsana.
! can Telefonun kamerası sana ait değil artık.
=> d1
#c_bekle
n: Aynadaki sen beklemekten sıkılıyor. Gözlerini kapıya çeviriyor.
=> d1
#d1 main=b t=40 late=d_bak hint=Fısıltı senin sesini taklit ediyor. Asıl yansıman sana hep yazarak konuştu.
! x creak
! sesli b (fısıltı) Kapıyı aç. Benim.
n: Ses senin sesin. Kapının dışından geliyor.
b: O ben değilim. Ben sana yazıyorum.
* Kapıyı kilitle -> d_kilit
* Kapıyı aç -> d_bak
>b Sana neden inanayım? -> d_inan
#d_kilit
n: Kilidi çeviriyorsun. Aynada kilit çevrilmiyor. Orada kapı hâlâ aralık.
=> bol
#d_bak
n: Koridor boş. Halıda yalnız kendi ayak izlerin var. Hepsi banyoya doğru. İki çift.
! can Onu içeri aldın.
=> bol
#d_inan
b: Çünkü sen düşersen ben de düşerim. O ise sadece seyreder.
=> bol
#e1 main=a t=40 late=e_dur hint=Ece'nin gördüğü şeyle senin gördüğün aynı değil. İkisini karşılaştır.
! yaz a
a: Ekran görüntüsü aldım. Bak, saymaya çalış.
! p aynaA
a: Kaç kişi görüyorsun?
> İki. -> e_iki
> Bir. -> e_bir
* Yüzünü yıka, tekrar bak -> e_yika
#e_iki
a: Ben üç görüyorum.
! dur 2
a: Üçüncüsü senin üstünden bana bakıyor.
=> f1
#e_bir
a: O zaman seni artık göremiyorsun.
! can Kendini saymayı unuttun.
=> f1
#e_yika
n: Başını kaldırıyorsun. Aynadaki sen hâlâ eğilmiş, yüzünü yıkıyor. Kalkmıyor.
! x breathe
=> f1
#e_dur
a: Cevap verme. Ağzın oynuyor ama ses senden gelmiyor.
=> f1
#f1 main=b t=35 late=f_el hint=Yansıman sana elini uzatmıyorsa bir bildiği var.
n: Işık bir kez sönüp yanıyor. Kapıdaki kişi artık yansımanın hemen arkasında.
! sesli b (fısıltı) Sırayla.
* Cama vur, onu uyar -> f_vur
* Elini cama uzat -> f_el
>b Arkanda! -> f_yaz
#f_vur
! x knock
n: Yansıman irkilip kenara çekiliyor. Karanlık el boşluğu tutuyor.
=> son
#f_el
! scr aynaB
b: Dokunma demiştim.
! can Cam bir an yumuşadı.
=> son
#f_yaz
b: Biliyorum. Yıllardır arkamda.
! dur 2
b: Şimdi ilk kez benden başkasına bakıyor.
=> son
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
=> c1
#sayi
a: Yedi. Biri merdiveninizi çıkıyor.
=> c1
#cevir
n: Işığın dönüşünü durduruyorsun. Kayalıkta dokuz kişi yan yana duruyor.
! can Işığı durdurunca seni gördüler.
=> c1
#b1s
a: Fener? Yine mi uyudunuz?
=> c1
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
=> e1
#n_no
! scr fenerB
a: Bekçi uyanıkmış.
=> e1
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
#c1 main=b t=45 late=c_bekle hint=Eski nöbet defterinde o gecenin kaydı var.
n: Masadaki nöbet defterini açıyorsun. Son dolu sayfa 1986'dan. Yazı yarıda kesilmiş.
! dur 3
a: Fener, sis basıyor. Kayaları göremiyoruz. Çok yakınız.
b: Barometre çöktü. Fırtına geliyor, haberin olsun.
* Yarım kalan sayfayı oku -> c_defter
* Sis düdüğünü dene -> c_duduk
>b O geceki bekçi kimdi? -> c_bekci
#c_defter
n: "02.40, sis. 02.55, gözlerim kapanıyor. 03.00, bir gemi ışık istiyor, birazdan…"
n: Altına, bugünün mürekkebiyle: "Birazdan ne?"
=> d1
#c_duduk
n: Kol paslı, dönmüyor. Düdüğün borusundan deniz suyu akıyor.
=> d1
#c_bekci
! yaz b
! dur 2
b: Benim babam.
b: Emekli olana kadar her gece aynı saatte uyandı. Hiç konuşmadı.
=> d1
#c_bekle
a: Fener, cevap verin. Çocuk da var gemide.
! can Çağrıyı cevapsız bıraktın.
=> d1
#d1
! x hiss
n: Telsiz kendiliğinden açılıyor.
call Telsiz, kanal 16|Fener, burası Martı iki.|Sizi duyuyoruz. Neden cevap vermiyorsunuz?|Dokuz kişiyiz. Su çok soğuk.|d_ac|d_red
#d_ac
n: Mandala basıyorsun. Kendi nefesin, kırk yıl gecikmeyle geri dönüyor.
=> d2
#d_red
n: Telsizi kapatıyorsun. Aynı ses bu kez pencerenin dışından geliyor. Otuz metre yüksekte.
=> d2
#d2 main=a t=40 late=d_isik hint=Işığa ne olduğuna bak. O gece söndüyse bu gece de sönebilir.
! x off
n: Lamba titriyor. Dönüş yavaşlıyor.
a: Işık gidiyor. Fener, ışık gidiyor!
* Yedek ampulü tak -> d_ampul
* Lambayı elle çevir -> d_cevir
> Bekleyin, düzeltiyorum. -> d_bekle
#d_ampul
n: Yedek kutusunda ampul yok. Dokuz ıslak düğme var. Denizci ceketi düğmeleri.
=> bol
#d_cevir
n: Omzunu dayayıp çeviriyorsun. Işık kayalara vurunca yüzler görünüyor. Hepsi sana bakıyor.
! can Işığı onların üstünde tuttun.
=> bol
#d_bekle
! dur 2
a: O da öyle demişti.
=> bol
#d_isik
n: Işık üç saniye sönüyor. Kayalıkta üç şey yer değiştiriyor.
=> bol
#e1 main=b t=40 late=e_dur hint=Merdivendeki ses kaç kişi? Say. Limana söyle.
! x steps
n: Merdivende ayak sesleri. Bir kişi. Üç kişi.
! dur 3
! sesli a Bekçi. Kapıyı açın. Çocuk üşüyor.
b: Kıyı ekibi fırtınadan çıkamıyor. Yalnızsın. Kapıyı açma!
* Kapıyı aç -> e_ac
* Battaniyeyi kapının önüne bırak -> e_bat
>b Aralarında çocuk var mıydı? -> e_cocuk
#e_ac
n: Eşikte kimse yok. Küçük, ıslak ayak izleri senin yanından geçip odaya giriyor.
! can Onları içeri aldın.
=> f1
#e_bat
n: Kapı aralığından battaniyeyi itiyorsun. Birisi yavaşça çekip alıyor.
! dur 2
a: Isındı.
=> f1
#e_cocuk
b: Kaptanın oğlu. Yedi yaşında. Gazeteler yazmadı, babam yazdı.
=> f1
#e_dur
n: Kapıya dokuz el birden vuruyor. Yavaş ve aynı anda.
! x knock
=> f1
#f1 main=a t=35 late=f_uyu hint=O gece felaket uykuyla geldi. Ne olursa olsun uyanık kal.
n: Üstüne ağır bir uyku çöküyor. Göz kapakların kapanıyor.
! sesli a (fısıltı) Uyu bekçi. Uyumak kolay.
! dur 3
* Yüzünü denize çevir, camı aç -> f_cam
* Bir dakika gözlerini kapat -> f_uyu
> Uyumayacağım. -> f_hayir
#f_cam
n: Rüzgâr yüzünü kesiyor. Uyanıksın. Aşağıda dokuz gölge başını kaldırıyor.
=> son
#f_uyu
! dur 2
! scr fenerB
n: Gözünü açtığında saat 03.00. Hâlâ 03.00.
! can Uykuya yenildin.
=> son
#f_hayir
! yaz a
a: Kırk yıldır bunu duymayı bekledik.
=> son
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
=> c1
#degil
g: Öğretmen|Sınıfta olan herkes öğrencidir.
=> c1
#yirmibes
b: Bunu nereden biliyorsun?
b: Gezi günü geç kalmıştım. Otobüs bensiz gitti. Otobüs dönmedi.
=> c1
#b1s
g: Öğretmen|Cevap yok. Sınıfa bekliyorum.
=> c1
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
=> e1
#n_no
! scr okulB
g: Öğretmen|Buldum. Yerine otur.
=> e1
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
#c1 main=g t=45 late=c_bekle hint=Sevgi Hanım'a grup fotoğrafını sor.
g: Murat|Öğretmenim, yeni çocuk bizi görmüyor.
! dur 2
g: Ayşe|Görecek. Işıkları kapatınca herkes görüyor.
n: Grup fotoğrafına dokunuyorsun. Bir otobüsün önünde gülümseyen çocuklar. En sağda boş bir yer.
>g Hangi okuldasınız? -> c_okul
>b Grup fotoğrafındaki otobüs hangi gezinin? -> c_gezi
* Koridora feneri tut -> c_fener
#c_okul
g: Ayşe|Üst kattayız.
! dur 2
g: Murat|Sen de tam altımızdasın. Sandalyeni çektiğini duyduk.
! x creak
=> d1
#c_gezi
! yaz b
! dur 3
b: O fotoğraf hiç basılmadı. Makine otobüsteydi.
=> d1
#c_fener
n: Işığın ucunda askılıkta yirmi dört önlük asılı. Hafifçe sallanıyorlar. Camlar kapalı.
! can Feneri çok uzun tuttun.
=> d1
#c_bekle
g: Öğretmen|Çocuklar, sıraya girin. Aşağı ineceğiz.
=> d1
#d1
! x ring
n: Müdür odasındaki eski telefon çalıyor. Kablosu yıllar önce kesilmiş.
call Müdür odası|Ben sekiz B sınıfının öğretmeniyim.|Bir öğrencim eksik. Bulmadan gidemem.|Kapıları kilitleyin. Kimse çıkmasın.|d_ac|d_red
#d_ac
n: Ahizeyi bırakıyorsun. Okulun bütün kapılarından aynı anda kilit sesi geliyor.
! x key
=> d2
#d_red
n: Telefon susuyor. Merdivenden düzenli adımlar iniyor. İkişerli sıra halinde.
! x steps
=> d2
#d2 main=b t=40 late=d_dur hint=Eksik olan öğrencinin kim olduğunu Sevgi Hanım biliyor. Baskı yapmadan sor.
g: Öğretmen|Yoklama defterini kim aldı?
n: Masanın üstünde defter duruyor. Az önce yoktu.
* Defterin son sayfasını aç -> d_defter
>b Sevgi Hanım, o yıl hangi sınıftaydınız? -> d_sevgi
* Defteri çekmeceye sakla -> d_sakla
#d_defter
n: Yirmi dört ismin yanında artı var. Yirmi beşincinin üstü o kadar çok silinmiş ki kâğıt delinmiş.
=> bol
#d_sevgi
b: Neden soruyorsun?
! dur 2
b: Lütfen o defteri kapat.
=> bol
#d_sakla
g: Ayşe|Öğretmenim, çekmecede!
! can Ayşe seni gördü.
=> bol
#d_dur
n: Defterin sayfaları kendi kendine çevriliyor. Boş bir satırda duruyor.
=> bol
#e1 main=g t=40 late=e_yanlis hint=Tahtadaki soruyu çocukların sesi yanıtlıyor. Soru sana değil.
n: Tahtaya görünmeyen bir tebeşir yazıyor: "Otobüs saat kaçta kalktı?"
! dur 3
g: Öğretmen|25 numara tahtaya.
! sesli g Ayşe|Seni bekliyoruz.
>g Sekizde. -> e_yanlis
>b Otobüs kaçta kalkmıştı? -> e_saat
* Tahtayı sil -> e_sil
#e_yanlis
g: Murat|Yanlış.
g: Ayşe|Yanlış.
g: Öğretmen|Yanlış. Kapıya bir sıra daha koyun.
! can Yanlış cevap verdin.
=> f1
#e_saat
! yaz b
b: Yedi buçukta. Ben sekizde gelmiştim.
! dur 2
b: Annem saati kurmayı unutmuş. Bütün hayatım o yarım saat.
=> f1
#e_sil
n: Siliyorsun. Altından aynı soru çıkıyor. Onun altından da. Otuz dokuz kat tebeşir.
=> f1
#f1 main=g t=35 late=f_don hint=Oyunu sen kazanamazsın. Ama saymayı uzatabilirsin.
! x off
g: Ayşe|Saklambaç oynayalım. Ebe biziz.
! sesli g Ayşe|(fısıltı) Bir. İki. Üç.
! dur 2
* Dolaba gir -> f_dolap
* Sıranın altına çömel -> f_don
>g Ben saymayı seçiyorum, siz saklanın. -> f_say
#f_dolap
n: Dolabın içi dar. Omzuna bir omuz değiyor. "Şşş," diyor, "burası benim yerim."
! x breathe
=> son
#f_don
! scr okulB
g: Murat|Sobe.
! can Seni buldular.
=> son
#f_say
g: Ayşe|Olur!
n: Yirmi dört çift ayak kahkahalarla uzaklaşıyor. İlk kez çocuk gibi geliyor sesleri.
=> son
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
=> c1
#oldu
a: Biliyorum. Ama kapı açık kalmış.
=> c1
#ses
a: Biri mutfak penceresini zorluyor. Bana bakmıyor bile.
=> c1
#b1s
a: Vaktimiz az. Anneni ara.
=> c1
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
=> e1
#n_no
! scr babaB
b: Beni duydu!
! x knock
=> e1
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
#c1 main=a t=45 late=c_bekle hint=Annen hâlâ yatakta mı? Onu telaşlandırmadan öğren.
! dur 2
a: Mutfakta kaldı. Çekmeceleri açıyor. Gümüşlerin yerini bilmiyor.
! yaz b
b: Uyuyamadım. Baban da böyle gecelerde kalkar, evi dolaşırdı.
> Baba, nereden görüyorsun? -> c_nere
>b Anne, kapını kilitle. -> c_kilit
> Benimle ilk ne zaman gurur duydun? -> c_gurur
#c_nere
a: Koltuktan. Üç yıldır buradan bakıyorum evladım. Annen televizyonu bana açık bırakıyor.
=> d1
#c_kilit
b: Korkutma beni. Kilitledim.
! dur 2
b: Merdiven gıcırdadı.
=> d1
#c_gurur
! yaz a
! dur 3
a: Bisikletten düşüp kalktığında. "Bir şey yok" demiştin. Dizin kanıyordu.
a: Hâlâ "bir şey yok" diyorsun.
=> d1
#c_bekle
a: Yaz bana. Ses verince burada kalmam kolaylaşıyor.
=> d1
#d1 main=b t=40 late=d_bekle hint=Babanın sesi seni sakinleştiriyor. Annen de duymak isteyebilir.
! sesli a (cızırtı) Evladım. Korkma. Sesini duymak iyi geldi.
! dur 3
n: Üç yıldır duymadığın ses. Bir daha dinlemek için parmağın ekranda bekliyor.
b: Aşağıda biri öksürdü. Baban gibi öksürdü.
>b Anne, bu ses kaydını dinle. -> d_dinlet
>a Baba, adam nerede şimdi? -> d_adam
>b Yatağın altına gir. -> d_yatak
#d_dinlet
! dur 3
b: Bu kaydı nereden buldun?
b: Bu kelimeleri bize hiç söylememişti.
=> bol
#d_adam
a: Salonun kapısında. Koltuğa bakıyor. Boş sanıyor.
=> bol
#d_yatak
b: Dizlerim tutmuyor. Yatağın üstünde oturuyorum.
! x creak
! can Annen ses çıkardı.
=> bol
#d_bekle
a: Salona girdi. Acele et evladım.
=> bol
#e1 main=b t=40 late=e_dur hint=Annenin konuşması tehlikeli. Ona yazmasını, sesini çıkarmamasını söyle.
! x steps
b: Merdivenin ortasında. Işık vuruyor kapının altından.
! dur 3
b: Kapı kolunu tuttu.
>b Kapıya sandalye daya. -> e_sandalye
>b Sakın ses çıkarma, bana yaz. -> e_sus
>a Baba, yetiş! -> e_yetis
#e_sandalye
n: Sandalye yere sürtünüyor. Dışarıdaki duruyor. Artık içeride biri olduğunu biliyor.
! can Sandalyenin sesi duyuldu.
=> f1
#e_sus
b: tamam
! dur 2
b: kolu yavas yavas indiriyor
=> f1
#e_yetis
a: Geliyorum. Merdiven eskisi kadar kolay değil.
! x steps
b: Bir kişi daha çıkıyor. Ağır ağır. Babanın terliklerinin sesi bu!
=> f1
#e_dur
b: Neden yazmıyorsun? Kapı açılıyor.
=> f1
#f1 main=a t=35 late=f_bekle hint=Baban bunu yapabilir ama gücünü senden alıyor.
! x slam
n: Hattın öbür ucunda bir şey devriliyor. Sonra evin bütün ışıkları aynı anda yanıyor.
! sesli a (cızırtı) Çık dışarı. Bu evin sahibi benim.
! dur 2
b: Biri babanın sesiyle bağırdı!
> Baba, gücün var mı? -> f_guc
>b Anne, kapıyı sakın açma. -> f_kapi
* Telefona bağır: "Polis yolda!" -> f_bagir
#f_guc
a: Az kaldı. Sen yazdıkça oluyor.
=> son
#f_kapi
b: Açmıyorum. Kapının altından iki gölge görüyorum.
b: Birinin ayakları yere değmiyor.
=> son
#f_bagir
! scr babaB
n: Görüntülü arama bir anlığına açılıyor. Koltuğun önünde ayakta duran, ışığı arkasına almış biri var.
=> son
#f_bekle
a: Yaz evladım. Susunca siliniyorum.
! can Babanı yalnız bıraktın.
=> son
%gec|Geç kalan|Annen iyileşecek. Babanın telefonu bir daha açılmadı.|0
%koltuk|Sıcak minder|Annen o koltuğu kimseye vermiyor.|1
%iyi|İyi tarafı|Her yıl aynı gece televizyon bir dakikalığına açılıyor.|1
%tik|Tek tik|Artık her gece kapıyı gerçekten kilitliyorsun.|2
`;
