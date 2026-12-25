package com.dolmuskaptani.oyun;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.*;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;
import androidx.webkit.WebViewAssetLoader;
import com.android.billingclient.api.*;
import com.google.ads.mediation.admob.AdMobAdapter;
import com.google.android.gms.ads.*;
import com.google.android.gms.ads.interstitial.*;
import com.google.android.gms.ads.rewarded.*;
import com.google.android.ump.*;
import java.util.*;
import org.json.JSONObject;

/** Oyunu WebView içinde açar; reklamı (AdMob) ve ödemeyi (Google Play) window.Android köprüsüyle oyuna bağlar. */
public class MainActivity extends Activity implements PurchasesUpdatedListener {
  static final String ADRES = "https://appassets.androidplatform.net/assets/oyun/index.html";
  static final String PREMIUM = "premium", REKLAMSIZ = "reklamsiz", BASLANGIC = "baslangic";
  static final List<String> TEK = Arrays.asList(BASLANGIC, REKLAMSIZ, "altin500", "altin1800", "altin5000", "kurtarma");
  final Handler ui = new Handler(Looper.getMainLooper());
  final Map<String, ProductDetails> urun = new HashMap<>();
  FrameLayout kok; WebView web; BillingClient odeme; ConsentInformation izin;
  RewardedAd odullu; InterstitialAd gecis;
  boolean sayfa, reklamHazir, odulluYuk, gecisYuk, odul;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    kok = new FrameLayout(this); kok.setBackgroundColor(Color.rgb(255, 198, 26));
    /* çentik ve gezinme çubuğunun altında düğme kalmasın */
    kok.setOnApplyWindowInsetsListener((v, i) -> {
      if (Build.VERSION.SDK_INT >= 30) { android.graphics.Insets s = i.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout()); v.setPadding(s.left, s.top, s.right, s.bottom); }
      else v.setPadding(i.getSystemWindowInsetLeft(), i.getSystemWindowInsetTop(), i.getSystemWindowInsetRight(), i.getSystemWindowInsetBottom());
      return i;
    });
    if ((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
    setContentView(kok); webKur();
    if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::geriBas);
    odeme = BillingClient.newBuilder(this).setListener(this).enableAutoServiceReconnection()
        .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build()).build();
    izinAl();
  }

  void webKur() {
    sayfa = false; web = new WebView(this); web.setBackgroundColor(Color.rgb(255, 198, 26)); web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    WebSettings s = web.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false); s.setTextZoom(100); s.setAllowFileAccess(false); s.setAllowContentAccess(false);
    WebViewAssetLoader yol = new WebViewAssetLoader.Builder().addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
    web.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return yol.shouldInterceptRequest(r.getUrl()); }
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { if (r.getUrl().toString().startsWith("https://appassets.androidplatform.net/")) return false; ac(r.getUrl().toString()); return true; }
      @Override public void onPageFinished(WebView v, String u) { if (!sayfa) { sayfa = true; odemeBaglan(); } }
      @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { kok.removeView(v); v.destroy(); webKur(); return true; }
    });
    web.addJavascriptInterface(new Kopru(), "Android");
    kok.addView(web, new FrameLayout.LayoutParams(-1, -1)); web.loadUrl(ADRES);
  }

  void js(String k) { ui.post(() -> { if (web != null) web.evaluateJavascript(k, null); }); }
  void mesaj(String m) { js("alimOlmadi(" + JSONObject.quote(m) + ")"); }
  void ac(String u) { try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(u))); } catch (Exception e) { mesaj("Sayfa açılamadı"); } }
  void geriBas() { if (sayfa) js("geri()"); else finish(); }
  @SuppressWarnings("deprecation") @Override public void onBackPressed() { geriBas(); }
  @Override protected void onPause() { super.onPause(); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); if (sayfa) alimlariOku(false); }
  @Override protected void onDestroy() { odeme.endConnection(); kok.removeAllViews(); web.destroy(); web = null; super.onDestroy(); }

  /** Oyundan çağrılan işlevler */
  class Kopru {
    @JavascriptInterface public void reklam(boolean g) { ui.post(() -> reklamGoster(g)); }
    @JavascriptInterface public void al(String id) { ui.post(() -> satinAl(id)); }
    @JavascriptInterface public void onayla(String id, String jeton) { ui.post(() -> onayVer(id, jeton)); }
    @JavascriptInterface public void geriYukle() { ui.post(() -> alimlariOku(true)); }
    @JavascriptInterface public void gizlilik() { ui.post(() -> ac(getString(R.string.gizlilik_adresi))); }
    @JavascriptInterface public boolean izinGerek() { return izin != null && izin.getPrivacyOptionsRequirementStatus() == ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED; }
    @JavascriptInterface public void izin() { ui.post(() -> UserMessagingPlatform.showPrivacyOptionsForm(MainActivity.this, e -> { })); }
    @JavascriptInterface public void cik() { ui.post(() -> moveTaskToBack(true)); }
  }

  /* ---------- reklam ---------- */
  void izinAl() {
    izin = UserMessagingPlatform.getConsentInformation(this);
    izin.requestConsentInfoUpdate(this, new ConsentRequestParameters.Builder().build(),
        () -> UserMessagingPlatform.loadAndShowConsentFormIfRequired(this, e -> reklamBaslat()), e -> reklamBaslat());
    reklamBaslat();
  }
  void reklamBaslat() {
    if (reklamHazir || !izin.canRequestAds()) return; reklamHazir = true;
    MobileAds.setRequestConfiguration(new RequestConfiguration.Builder().setMaxAdContentRating(RequestConfiguration.MAX_AD_CONTENT_RATING_PG).build());
    new Thread(() -> MobileAds.initialize(this, x -> ui.post(() -> { odulluYukle(); gecisYukle(); }))).start();
  }
  /** Kişiselleştirilmemiş reklam ister: gizlilik sayfasında böyle yazıyor */
  AdRequest istek() { Bundle b = new Bundle(); b.putString("npa", "1"); return new AdRequest.Builder().addNetworkExtrasBundle(AdMobAdapter.class, b).build(); }
  void odulluYukle() {
    if (!reklamHazir || odulluYuk || odullu != null) return; odulluYuk = true;
    RewardedAd.load(this, getString(R.string.admob_odullu), istek(), new RewardedAdLoadCallback() {
      @Override public void onAdLoaded(RewardedAd a) { odulluYuk = false; odullu = a; }
      @Override public void onAdFailedToLoad(LoadAdError e) { odulluYuk = false; ui.postDelayed(MainActivity.this::odulluYukle, 60000); }
    });
  }
  void gecisYukle() {
    if (!reklamHazir || gecisYuk || gecis != null) return; gecisYuk = true;
    InterstitialAd.load(this, getString(R.string.admob_gecis), istek(), new InterstitialAdLoadCallback() {
      @Override public void onAdLoaded(InterstitialAd a) { gecisYuk = false; gecis = a; }
      @Override public void onAdFailedToLoad(LoadAdError e) { gecisYuk = false; ui.postDelayed(MainActivity.this::gecisYukle, 60000); }
    });
  }
  void bitti(int r) { js("reklamBitti(" + r + ")"); }
  void reklamGoster(boolean g) {
    if (g) {
      if (gecis == null) { gecisYukle(); bitti(0); return; }
      InterstitialAd a = gecis; gecis = null;
      a.setFullScreenContentCallback(new FullScreenContentCallback() {
        @Override public void onAdDismissedFullScreenContent() { bitti(1); gecisYukle(); }
        @Override public void onAdFailedToShowFullScreenContent(AdError e) { bitti(0); gecisYukle(); }
      });
      a.show(this); return;
    }
    if (odullu == null) { odulluYukle(); bitti(0); return; }
    RewardedAd a = odullu; odullu = null; odul = false;
    a.setFullScreenContentCallback(new FullScreenContentCallback() {
      @Override public void onAdDismissedFullScreenContent() { bitti(odul ? 1 : 2); odulluYukle(); }
      @Override public void onAdFailedToShowFullScreenContent(AdError e) { bitti(0); odulluYukle(); }
    });
    a.show(this, x -> odul = true);
  }

  /* ---------- ödeme ---------- */
  void odemeBaglan() {
    if (odeme.isReady()) { urunleriOku(); alimlariOku(false); return; }
    odeme.startConnection(new BillingClientStateListener() {
      @Override public void onBillingSetupFinished(BillingResult r) { if (tamam(r)) { urunleriOku(); alimlariOku(false); } }
      @Override public void onBillingServiceDisconnected() { }
    });
  }
  static boolean tamam(BillingResult r) { return r.getResponseCode() == BillingClient.BillingResponseCode.OK; }
  void urunleriOku() { urunOku(TEK, BillingClient.ProductType.INAPP); urunOku(Collections.singletonList(PREMIUM), BillingClient.ProductType.SUBS); }
  void urunOku(List<String> ids, String tur) {
    List<QueryProductDetailsParams.Product> l = new ArrayList<>();
    for (String i : ids) l.add(QueryProductDetailsParams.Product.newBuilder().setProductId(i).setProductType(tur).build());
    odeme.queryProductDetailsAsync(QueryProductDetailsParams.newBuilder().setProductList(l).build(), (r, sonuc) -> {
      if (!tamam(r)) return;
      ui.post(() -> {
        JSONObject o = new JSONObject();
        for (ProductDetails p : sonuc.getProductDetailsList()) try {
          urun.put(p.getProductId(), p);
          if (p.getOneTimePurchaseOfferDetails() != null) o.put(p.getProductId(), p.getOneTimePurchaseOfferDetails().getFormattedPrice());
          else if (p.getSubscriptionOfferDetails() != null && !p.getSubscriptionOfferDetails().isEmpty()) {
            List<ProductDetails.PricingPhase> f = p.getSubscriptionOfferDetails().get(0).getPricingPhases().getPricingPhaseList();
            o.put(p.getProductId(), f.get(f.size() - 1).getFormattedPrice() + "/ay");
          }
        } catch (Exception e) { }
        js("fiyatlar(" + o + ")");
      });
    });
  }
  void satinAl(String id) {
    ProductDetails p = urun.get(id);
    if (p == null) { mesaj("Google Play'e bağlanılamadı, biraz sonra dene"); odemeBaglan(); return; }
    BillingFlowParams.ProductDetailsParams.Builder b = BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(p);
    if (p.getSubscriptionOfferDetails() != null && !p.getSubscriptionOfferDetails().isEmpty()) b.setOfferToken(p.getSubscriptionOfferDetails().get(0).getOfferToken());
    BillingResult r = odeme.launchBillingFlow(this, BillingFlowParams.newBuilder().setProductDetailsParamsList(Collections.singletonList(b.build())).build());
    if (!tamam(r)) { mesaj("Ödeme ekranı açılamadı"); odemeBaglan(); }
  }
  @Override public void onPurchasesUpdated(BillingResult r, List<Purchase> l) {
    if (tamam(r) && l != null) { for (Purchase p : l) ver(p); return; }
    int k = r.getResponseCode();
    if (k == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) { mesaj("Bu ürün zaten hesabında"); ui.post(() -> alimlariOku(false)); }
    else mesaj(k == BillingClient.BillingResponseCode.USER_CANCELED ? "" : "Satın alma tamamlanmadı");
  }
  void ver(Purchase p) {
    if (p.getPurchaseState() == Purchase.PurchaseState.PENDING) { mesaj("Ödeme bekleniyor. Onaylanınca hesabına eklenir"); return; }
    if (p.getPurchaseState() != Purchase.PurchaseState.PURCHASED) return;
    for (String id : p.getProducts()) js("alindi(" + JSONObject.quote(id) + "," + JSONObject.quote(p.getPurchaseToken()) + "," + p.isAcknowledged() + ")");
  }
  /** Açılışta ve geri dönüşte: yarım kalan alımları verir, Premium ve Reklamsız hakkını tazeler */
  void alimlariOku(boolean soyle) {
    if (!odeme.isReady()) { if (soyle) mesaj("Google Play'e bağlanılamadı"); return; }
    odeme.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build(), (r1, tek) ->
      odeme.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.SUBS).build(), (r2, abone) -> {
        if (!tamam(r1) || !tamam(r2)) { if (soyle) mesaj("Google Play'e bağlanılamadı"); return; }
        js("haklar(" + var(abone, PREMIUM) + "," + var(tek, REKLAMSIZ) + ")");
        for (Purchase p : tek) if (p.getPurchaseState() == Purchase.PurchaseState.PURCHASED) ver(p);
        for (Purchase p : abone) if (p.getPurchaseState() == Purchase.PurchaseState.PURCHASED) ver(p);
        if (soyle) mesaj(tek.isEmpty() && abone.isEmpty() ? "Geri yüklenecek alım yok" : "Satın alımların yüklendi");
      }));
  }
  static boolean var(List<Purchase> l, String id) { for (Purchase p : l) if (p.getProducts().contains(id) && p.getPurchaseState() == Purchase.PurchaseState.PURCHASED) return true; return false; }
  /** Oyun ürünü kaydettikten sonra çağrılır. Tek kullanımlıklar tüketilir ki yeniden alınabilsin */
  void onayVer(String id, String jeton) {
    if (PREMIUM.equals(id) || REKLAMSIZ.equals(id) || BASLANGIC.equals(id)) odeme.acknowledgePurchase(AcknowledgePurchaseParams.newBuilder().setPurchaseToken(jeton).build(), r -> { });
    else odeme.consumeAsync(ConsumeParams.newBuilder().setPurchaseToken(jeton).build(), (r, t) -> { });
  }
}
