"""Play Console için Chrome'daki Claude'a verilecek komut sayfasını üretir: python3 komut.py <çıktı.html>"""
import sys,html,json,os
KURAL='''KURALLAR (hepsine uy):
- Yalnız {ad} uygulamasında çalış. Hesaptaki başka uygulamalara dokunma, hiçbir şeyi silme.
- Ödeme, banka, vergi, kimlik doğrulama ekranlarına girme. Hiçbir sözleşmeyi, politika ya da ihracat beyanını benim yerime kabul etme: o kutulara gelince dur, ne yazdığını kısaca söyle, ben işaretleyeyim.
- Dosya yükleme gereken yerde dur, hangi dosyayı seçeceğimi yaz, ben seçince devam et.
- "İncelemeye gönder", "Yayınla", "Kullanıma sun" gibi son düğmelere basma. Taslağı kaydet, basmayı bana bırak.
- Menü adları değişmiş olabilir, aynı anlama gelen yeri bul. Burada cevabı olmayan bir soru çıkarsa tahmin etme, bana sor.
- Bitince ne yaptığını ve ne eksik kaldığını kısa bir listeyle yaz.'''
FORM='''3) UYGULAMA İÇERİĞİ (Politika > Uygulama içeriği):
- Gizlilik politikası: {giz}
- Reklamlar: Evet, reklam içeriyor.
- Uygulama erişimi: Bütün işlevler özel erişim olmadan kullanılabilir.
- Hedef kitle: 13-15, 16-17, 18 ve üzeri. 13 yaş altını SEÇME.{cocuk}
- İçerik derecelendirme: e-posta {mail}, kategori Oyun.
{derece}
  Cinsellik, küfür, uyuşturucu, alkol, tütün, kumar: Hayır.
  Kullanıcılar arası iletişim, içerik paylaşma, konum paylaşma: Hayır.
  Dijital ürün satın alma: Evet. Rastgele ödül kutusu: Hayır.
- Reklam kimliği: Evet, kullanıyor. Amaç: Reklam veya pazarlama, Analiz, Sahtekârlığı önleme.
- Haber uygulaması, sağlık, finansal özellik, devlet uygulaması: Hayır / yok.
- Veri güvenliği: Veri topluyor veya paylaşıyor: Evet. Aktarımda şifreli: Evet. Hesap oluşturma: Yok. Silme isteği yolu: Hayır (oyunun sunucusu yok, veri bizde tutulmuyor).
  Hem toplanan hem paylaşılan veriler: Yaklaşık konum; Uygulama etkileşimleri; Kilitlenme kayıtları; Teşhis; Cihaz veya diğer kimlikler.
  Hepsi için: geçici işlenmiyor, toplanması zorunlu, amaç Reklam veya pazarlama + Analiz + Sahtekârlığı önleme.
  Bunların kaynağı Google AdMob. Başka veri işaretleme.'''
os.chdir(os.path.dirname(os.path.abspath(__file__)))
def oku(g,d):
    x=open(f'{g}/metin/magaza-{d}.txt',encoding='utf-8-sig').read().split('\n');i=[k for k,l in enumerate(x) if l.startswith(('TAM AÇIKLAMA','SÜRÜM NOTU'))]
    return x[1],x[4],'\n'.join(x[i[0]+1:i[1]]).strip(),x[i[1]+1]
O=[dict(ad='Plum Hollow',g='ciftlik',pk='com.plumhollow.game',aab='plum-hollow-1.0.1.aab',zip='Plum-Hollow-Google-Play',giz='https://sayex24.github.io/sorunet/ciftlik/gizlilik.html',kat='Simülasyon',
 cocuk='\n  "Mağaza girişi istemeden çocukların ilgisini çekebilir mi?" sorulursa: Evet (çizimler sevimli). Bundan sonra yeni soru açılırsa bana sor.',derece='  Şiddet, kan, korku: Hayır.',
 ur=[('baslangic','Starter gift','25 gems and coins for your farm. One time only.','Başlangıç hediyesi','Çiftliğin için 25 elmas ve para. Yalnızca bir kez.','1.99'),('elmas1','Small gem pack','25 gems.','Küçük elmas paketi','25 elmas.','0.99'),('elmas2','Medium gem pack','130 gems.','Orta elmas paketi','130 elmas.','3.99'),('elmas3','Large gem pack','400 gems.','Büyük elmas paketi','400 elmas.','9.99'),('kart','Farm Pass','Orders pay 20% more, 3 gems every day, no forced ads.','Çiftlik Kartı','Siparişler %20 fazla öder, her gün 3 elmas, zorunlu reklam yok.','5.99'),('reklamsiz','No forced ads','Removes ads between levels. Optional reward ads stay.','Zorunlu reklam yok','Seviye arasındaki reklamı kaldırır. Ödüllü reklam kalır.','2.99')]),
dict(ad='Gravebumper',g='gravebumper',pk='com.gravebumper.game',aab='gravebumper-1.0.0.aab',zip='Gravebumper-Google-Play',giz='https://sayex24.github.io/sorunet/gravebumper/gizlilik.html',kat='Yarış',cocuk='',
 derece='  Şiddet: Evet. Zombiler (hayali yaratıklar) arabayla eziliyor ve silahla vuruluyor, çizgi film tarzında.\n  Parçalanma: Evet, zombilerin başı ve kolları komik biçimde fırlıyor. Gerçekçi kan yok, yeşil balçık var.\n  Korku: Hafif, çizgi zombiler.',
 ur=[('para1','$1,500 cash','In-game cash for car parts. Stays with you on the next map.','1.500 oyun parası','Araç parçaları için oyun parası. Yeni haritada da kalır.','0.99'),('para2','$6,000 cash','In-game cash for car parts. Stays with you on the next map.','6.000 oyun parası','Araç parçaları için oyun parası. Yeni haritada da kalır.','2.99'),('para3','$20,000 cash','In-game cash for car parts. Stays with you on the next map.','20.000 oyun parası','Araç parçaları için oyun parası. Yeni haritada da kalır.','6.99'),('reklamsiz','No forced ads','Removes the ad after every 2 runs. Optional reward ads stay.','Zorunlu reklam yok','Her 2 sürüşte çıkan reklamı kaldırır. Ödüllü reklam kalır.','2.99')])]
def komut(o):
    e,t=oku(o['g'],'ingilizce'),oku(o['g'],'turkce');k=KURAL.format(ad=o['ad']);m='sirinb2434@gmail.com'
    a=f'''Google Play Console'da "{o['ad']}" oyununu hazırlayacaksın. Tek uygulama olacak: varsayılan dil İngilizce, Türkçe çeviri olarak eklenecek, bütün dünyada yayınlanacak.

{k}

1) UYGULAMAYI OLUŞTUR
- Aynı adlı uygulama zaten varsa yenisini açma, onunla devam et.
- Ad: {e[0]}
- Varsayılan dil: İngilizce (ABD) en-US. Tür: Oyun. Ücretsiz.

2) MAĞAZA
- Mağaza ayarları: kategori Oyun > {o['kat']}. E-posta: {m}. Web sitesi ve telefon boş kalsın.
- Ana mağaza girişi, İngilizce (ABD):
[AD]
{e[0]}
[KISA AÇIKLAMA]
{e[1]}
[TAM AÇIKLAMA]
{e[2]}
[BİTTİ]
- Görseller (ben seçeceğim, "{o['zip']}/3-Gorseller" klasöründen): simge-512.png, kapak-1024x500.png, telefon ekran görüntüleri Ingilizce klasöründeki 6 resim. Tablet görselleri zorunlu değilse boş bırak.
- Çevirileri yönet > kendi çevirini ekle > Türkçe (tr-TR):
[AD]
{t[0]}
[KISA AÇIKLAMA]
{t[1]}
[TAM AÇIKLAMA]
{t[2]}
[BİTTİ]
- Türkçe ekran görüntüleri: Turkce klasöründeki 6 resim. {'Türkçe kapak: Turkce/kapak-1024x500.png. Simge aynı.' if o['g']=='ciftlik' else 'Simge ve kapak aynı.'}

{FORM.format(giz=o['giz'],cocuk=o['cocuk'],derece=o['derece'],mail=m)}

Hepsini kaydet, "İncelemeye gönder"e basma.'''
    ur='\n'.join(f'- Kimlik: {i} | {p} USD\n  EN: {x} | {y}\n  TR: {z} | {w}' for i,x,y,z,w,p in o['ur'])
    b=f'''Google Play Console'da "{o['ad']}" uygulamasının ilk sürümünü ve satın alma ürünlerini hazırlayacaksın.

{k}

1) HANGİ KANAL?
- Kontrol paneline bak. "Üretim" (Production) açıksa üretim kanalını kullan.
- "Üretim erişimi için başvur" ya da "12 test kullanıcısı, 14 gün" şartı görünüyorsa Test ve yayınlama > Kapalı test kanalını kullan ve bana bunu söyle.

2) ÜLKELER
- Seçtiğin kanalda Ülkeler/bölgeler > hepsini seç (bütün ülkeler ve bölgeler), kaydet.

3) SÜRÜM (taslak)
- Yeni sürüm oluştur. İmza anahtarı olarak Google'ın önerdiği Play Uygulama İmzalama kalsın, koşul onayı çıkarsa bana bırak.
- AAB dosyasını ben seçeceğim: "{o['zip']}/2-Google-Play-dosyasi/{o['aab']}". Yükleme bitince paket adının {o['pk']} olduğunu kontrol et, değilse dur.
- Sürüm notları:
<en-US>
{e[3]}
</en-US>
<tr-TR>
{t[3]}
</tr-TR>
- Taslak olarak kaydet. Hata çıkarsa aynen bana yaz. Yalnız uyarıysa listele.
- Kapalı testse test kullanıcısı listesini benden iste.

4) ÜRÜNLER (Play ile para kazanma > Ürünler > Tek seferlik ürünler)
- Sayfa ödeme hesabı kurmamı isterse dur ve bana söyle, sen kurma.
- Aşağıdaki {len(o['ur'])} ürünü oluştur. Kimlikler birebir aynı olmalı, sonradan değişmez.
- Her birinde bir satın alma seçeneği aç: kimlik "satinal", tür Satın al (Buy), "geriye dönük uyumlu" (backwards compatible) seçeneği varsa açık, bütün ülkeler, fiyat aşağıdaki USD tutarı, diğer ülkelerin fiyatını Google dönüştürsün. Vergi kategorisi: dijital uygulama satışı (varsayılan).
- Varsayılan dil İngilizce, Türkçeyi çeviri olarak ekle.
- Satın alma seçeneğini etkinleştir. Ürünler için bu izin var, oyunu yayınlamaz.
{ur}

Sonunda kanalı, ülke sayısını, sürümün durumunu ve etkin ürünleri yaz. Son "gönder" düğmesini bana bırak.'''
    return a,b
S='';J=[]
for o in O:
    a,b=komut(o);S+=f'<section><h2>{o["ad"]}</h2>'
    for n,(bas,ne,k) in enumerate((('Mağaza sayfası ve formlar','İngilizce ve Türkçe yazılar, görseller, içerik formları.',a),('Sürüm, ülkeler ve ürünler','1. komut bitince. AAB, bütün ülkeler, satın almalar.',b))):
        i=len(J);J.append(k);S+=f'<article><div class="ust"><div><h3>{n+1}. {bas}</h3><p>{ne}</p></div><button data-i="{i}">Kopyala</button></div><details><summary>Komutu oku</summary><pre id="k{i}">{html.escape(k)}</pre></details></article>'
    S+='</section>'
open(sys.argv[1],'w').write('''<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Play Store Komutları</title><style>
:root{color-scheme:light dark;--z:#f4f7ef;--k:#fff;--y:#22301c;--s:#5b6a53;--c:#d5dfcb;--v:#2f7a37;--vy:#fff}@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--z:#141a12;--k:#1e261b;--y:#eaf1e4;--s:#a9b7a0;--c:#364231;--v:#7fce82;--vy:#10200f}}:root[data-theme=dark]{--z:#141a12;--k:#1e261b;--y:#eaf1e4;--s:#a9b7a0;--c:#364231;--v:#7fce82;--vy:#10200f}
*{box-sizing:border-box}body{margin:0;background:var(--z);color:var(--y);font:17px/1.5 system-ui,sans-serif}main{max-width:760px;margin:auto;padding:36px 18px 60px}h1{font-size:32px;line-height:1.15;margin:0 0 10px;text-wrap:balance}h2{font-size:24px;margin:38px 0 12px}h3{font-size:18px;margin:0}p{margin:0;color:var(--s)}ol{margin:18px 0 0;padding-left:22px}li{margin:7px 0}article{background:var(--k);border:1px solid var(--c);border-radius:14px;padding:16px;margin:10px 0}.ust{display:flex;gap:14px;align-items:center;justify-content:space-between}button{flex:none;min-height:46px;min-width:112px;border:0;border-radius:10px;background:var(--v);color:var(--vy);font:600 17px system-ui;cursor:pointer}button:focus-visible,summary:focus-visible{outline:3px solid var(--y);outline-offset:2px}summary{cursor:pointer;margin-top:12px;color:var(--s);min-height:28px}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.5 ui-monospace,monospace;max-height:420px;overflow:auto;border-top:1px solid var(--c);padding-top:12px;margin:8px 0 0}
</style></head><body><main><h1>Play Store komutları</h1><p>Chrome'daki Claude paneline yapıştırılacak hazır komutlar.</p><ol><li>İki ZIP'i masaüstünde aç (sağ tık, "Tümünü ayıkla").</li><li>Chrome'da <b>play.google.com/console</b> sayfasını, sonra sağdaki Claude panelini aç.</li><li>Komutları sırayla yapıştır, biri bitmeden ötekine geçme.</li><li>Claude dosya isteyince dosyayı sen seç. Onay kutularını ve son "gönder" düğmesini de sen tıkla.</li></ol>'''+S+'''</main><script>
document.querySelectorAll('button[data-i]').forEach(b=>b.onclick=async()=>{const p=document.getElementById('k'+b.dataset.i);let ok=0;try{await navigator.clipboard.writeText(p.textContent);ok=1}catch(e){p.closest('details').open=true;const r=document.createRange();r.selectNodeContents(p);const s=getSelection();s.removeAllRanges();s.addRange(r);try{ok=document.execCommand('copy')}catch(e){}}b.textContent=ok?'Kopyalandı':'Seçildi, Ctrl+C';setTimeout(()=>b.textContent='Kopyala',2500)})
</script></body></html>''')
for i,k in enumerate(J):open(sys.argv[1].replace('.html',f'-{i+1}.txt'),'w').write(k)
print([len(k) for k in J])
