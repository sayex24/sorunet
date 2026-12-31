package com.pistiocagi.game;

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
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.webkit.JavascriptInterface;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;
import androidx.credentials.*;
import androidx.credentials.exceptions.*;
import androidx.webkit.WebViewAssetLoader;
import com.android.billingclient.api.*;
import com.google.android.play.core.appupdate.*;
import com.google.android.play.core.install.model.AppUpdateType;
import com.google.android.play.core.install.model.UpdateAvailability;
import com.google.ads.mediation.admob.AdMobAdapter;
import com.google.android.gms.ads.*;
import com.google.android.gms.ads.interstitial.*;
import com.google.android.gms.ads.rewarded.*;
import com.google.android.libraries.identity.googleid.*;
import com.google.android.ump.*;
import java.util.*;
import org.json.JSONObject;

/** Oyunu WebView içinde açar; reklamı (AdMob) ve ödemeyi (Google Play) window.Android köprüsüyle oyuna bağlar. */
public class MainActivity extends Activity implements PurchasesUpdatedListener {
  static final String ADRES = "https://appassets.androidplatform.net/assets/oyun/index.html";
  static final String REKLAMSIZ = "reklamsiz";
  static final List<String> TEK = Arrays.asList("gold1", "gold2", "gold3", REKLAMSIZ);
  final Handler ui = new Handler(Looper.getMainLooper());
  final Map<String, ProductDetails> urun = new HashMap<>();
  FrameLayout kok; WebView web; BillingClient odeme; ConsentInformation izin;
  RewardedAd odullu; InterstitialAd gecis;
  boolean sayfa, reklamHazir, odulluYuk, gecisYuk, odul; int sol, sag, ustu;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    kok = new FrameLayout(this); kok.setBackgroundColor(Color.rgb(58, 28, 12));
    /* tam ekran; çentik payı oyuna bildirilir, düğmeler altında kalmaz */
    getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    if (Build.VERSION.SDK_INT >= 28) { android.view.WindowManager.LayoutParams p = getWindow().getAttributes(); p.layoutInDisplayCutoutMode = android.view.WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES; getWindow().setAttributes(p); }
    kok.setOnApplyWindowInsetsListener((v, i) -> {
      if (Build.VERSION.SDK_INT >= 28 && i.getDisplayCutout() != null) { float d = getResources().getDisplayMetrics().density; sol = Math.round(i.getDisplayCutout().getSafeInsetLeft() / d); sag = Math.round(i.getDisplayCutout().getSafeInsetRight() / d); ustu = Math.round(i.getDisplayCutout().getSafeInsetTop() / d); } else sol = sag = ustu = 0;
      /* klavye açılınca pencere yukarı kayar */
      kok.setPadding(0, 0, 0, Build.VERSION.SDK_INT >= 30 ? i.getInsets(WindowInsets.Type.ime()).bottom : 0);
      kenar(); return i;
    });
    if ((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
    setContentView(kok); tamEkran(); webKur();
    if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::geriBas);
    odeme = BillingClient.newBuilder(this).setListener(this).enableAutoServiceReconnection()
        .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build()).build();
    izinAl(); if (b == null) davetAl(getIntent());
  }
  /** Davet bağlantısı: /o/KOD. Kod, sayfa açılınca oyuna verilir */
  String davet;
  void davetAl(Intent i) {
    if (i == null || !Intent.ACTION_VIEW.equals(i.getAction()) || i.getData() == null || i.getData().getPath() == null) return;
    java.util.regex.Matcher m = java.util.regex.Pattern.compile("^/o/([A-Z2-9]{5})/?$").matcher(i.getData().getPath());
    if (m.find()) { davet = m.group(1); davetVer(); }
  }
  void davetVer() { if (sayfa && davet != null) { js("davet(" + JSONObject.quote(davet) + ")"); davet = null; } }
  @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); davetAl(i); }

  /** Google Play'de yeni sürüm var mı. Yalnız Play'den kurulan uygulamada yanıt gelir */
  AppUpdateManager yeniS; AppUpdateInfo yeniB;
  void guncelBak() {
    try {
      if (yeniS == null) yeniS = AppUpdateManagerFactory.create(this);
      yeniS.getAppUpdateInfo().addOnSuccessListener(b -> {
        if (b.updateAvailability() == UpdateAvailability.DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS) { yeniB = b; guncelleAc(); }
        else if (b.updateAvailability() == UpdateAvailability.UPDATE_AVAILABLE) { yeniB = b; js("yeniSurum(" + b.availableVersionCode() + ")"); }
      });
    } catch (Exception e) { }
  }
  /** Google'ın güncelleme ekranı; açılmazsa oyunun Play sayfası */
  void guncelleAc() {
    AppUpdateInfo b = yeniB; yeniB = null;
    try { if (b != null && b.isUpdateTypeAllowed(AppUpdateType.IMMEDIATE) && yeniS.startUpdateFlowForResult(b, this, AppUpdateOptions.defaultOptions(AppUpdateType.IMMEDIATE), 77)) return; } catch (Exception e) { }
    try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + getPackageName())).setPackage("com.android.vending")); } catch (Exception e) { ac("https://play.google.com/store/apps/details?id=" + getPackageName()); }
  }

  void kenar() { if (sayfa) js("kenar(" + sol + "," + sag + "," + ustu + ")"); }
  @SuppressWarnings("deprecation") void tamEkran() {
    if (Build.VERSION.SDK_INT >= 30) { getWindow().setDecorFitsSystemWindows(false); android.view.WindowInsetsController c = getWindow().getDecorView().getWindowInsetsController(); if (c != null) { c.hide(WindowInsets.Type.systemBars()); c.setSystemBarsBehavior(android.view.WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); } }
    else getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }
  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) tamEkran(); }

  void webKur() {
    sayfa = false; web = new WebView(this); web.setBackgroundColor(Color.rgb(58, 28, 12)); web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    WebSettings s = web.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false); s.setTextZoom(100); s.setAllowFileAccess(false); s.setAllowContentAccess(false);
    WebViewAssetLoader yol = new WebViewAssetLoader.Builder().addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
    web.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return yol.shouldInterceptRequest(r.getUrl()); }
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { if (r.getUrl().toString().startsWith("https://appassets.androidplatform.net/")) return false; ac(r.getUrl().toString()); return true; }
      @Override public void onPageFinished(WebView v, String u) { if (!sayfa) { sayfa = true; kenar(); davetVer(); odemeBaglan(); guncelBak(); } }
      @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { kok.removeView(v); v.destroy(); webKur(); return true; }
    });
    web.addJavascriptInterface(new Kopru(), "Android");
    kok.addView(web, new FrameLayout.LayoutParams(-1, -1)); web.loadUrl(ADRES);
  }

  void js(String k) { ui.post(() -> { if (web != null) web.evaluateJavascript(k, null); }); }
  void mesaj(String m) { js("alimOlmadi(" + JSONObject.quote(m) + ")"); }
  void ac(String u) { try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(u))); } catch (Exception e) { mesaj("baglanti"); } }
  void geriBas() { if (sayfa) js("geri()"); else finish(); }
  @SuppressWarnings("deprecation") @Override public void onBackPressed() { geriBas(); }
  @Override protected void onPause() { super.onPause(); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); if (sayfa) { alimlariOku(false); guncelBak(); } }
  @Override protected void onDestroy() { odeme.endConnection(); kok.removeAllViews(); web.destroy(); web = null; super.onDestroy(); }

  /** Oyundan çağrılan işlevler */
  class Kopru {
    @JavascriptInterface public void reklam(boolean g) { ui.post(() -> reklamGoster(g)); }
    @JavascriptInterface public void al(String id) { ui.post(() -> satinAl(id, null)); }
    /** hesap: oyuncu numarasının özeti; sunucu ödemenin o hesaba ait olduğuna bakar */
    @JavascriptInterface public void al(String id, String hesap) { ui.post(() -> satinAl(id, hesap)); }
    @JavascriptInterface public void onayla(String id, String jeton) { ui.post(() -> onayVer(id, jeton)); }
    @JavascriptInterface public void geriYukle() { ui.post(() -> alimlariOku(true)); }
    @JavascriptInterface public int surum() { return BuildConfig.VERSION_CODE; }
    @JavascriptInterface public void guncelle() { ui.post(() -> guncelleAc()); }
    @JavascriptInterface public void gizlilik() { ui.post(() -> ac(getString(R.string.gizlilik_adresi))); }
    @JavascriptInterface public boolean izinGerek() { return izin != null && izin.getPrivacyOptionsRequirementStatus() == ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED; }
    /** izin geri alınınca eski izinle yüklenmiş reklam gösterilmez */
    @JavascriptInterface public void kisisel(boolean v) { ui.post(() -> { android.content.SharedPreferences p = getSharedPreferences("reklam", 0); if (p.getBoolean("kisisel", false) == v) return; p.edit().putBoolean("kisisel", v).apply(); odullu = null; gecis = null; odulluYukle(); gecisYukle(); }); }
    @JavascriptInterface public void izin() { ui.post(() -> UserMessagingPlatform.showPrivacyOptionsForm(MainActivity.this, e -> { })); }
    @JavascriptInterface public void paylas(String y) { ui.post(() -> { try { startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, y), null)); } catch (Exception e) { } }); }
    @JavascriptInterface public void google(String gid) { ui.post(() -> googleGir(gid)); }
    @JavascriptInterface public void googleCik() { ui.post(() -> CredentialManager.create(MainActivity.this).clearCredentialStateAsync(new ClearCredentialStateRequest(), null, Runnable::run, new CredentialManagerCallback<Void, ClearCredentialException>() { @Override public void onResult(Void v) { } @Override public void onError(ClearCredentialException e) { } })); }
    @JavascriptInterface public void cik() { ui.post(() -> moveTaskToBack(true)); }
  }

  /* ---------- Google ile giriş ---------- */
  void googleGir(String gid) {
    GetCredentialRequest q = new GetCredentialRequest.Builder().addCredentialOption(new GetSignInWithGoogleOption.Builder(gid).build()).build();
    CredentialManager.create(this).getCredentialAsync(this, q, null, getMainExecutor2(), new CredentialManagerCallback<GetCredentialResponse, GetCredentialException>() {
      @Override public void onResult(GetCredentialResponse c) {
        String t = "";
        try { if (GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL.equals(c.getCredential().getType())) t = GoogleIdTokenCredential.createFrom(c.getCredential().getData()).getIdToken(); } catch (Exception e) { }
        js("googleSonuc(" + JSONObject.quote(t) + ")");
      }
      @Override public void onError(GetCredentialException e) { android.util.Log.w("giris", e.getType() + " " + e.getMessage()); js("googleSonuc('')"); }
    });
  }
  java.util.concurrent.Executor getMainExecutor2() { return r -> ui.post(r); }

  /* ---------- reklam ---------- */
  void izinAl() {
    izin = UserMessagingPlatform.getConsentInformation(this);
    izin.requestConsentInfoUpdate(this, new ConsentRequestParameters.Builder().build(),
        () -> UserMessagingPlatform.loadAndShowConsentFormIfRequired(this, e -> reklamBaslat()), e -> reklamBaslat());
    reklamBaslat();
  }
  void reklamBaslat() {
    if (reklamHazir || !izin.canRequestAds()) return; reklamHazir = true;
    MobileAds.setRequestConfiguration(new RequestConfiguration.Builder().setMaxAdContentRating(RequestConfiguration.MAX_AD_CONTENT_RATING_T).build());
    new Thread(() -> MobileAds.initialize(this, x -> ui.post(() -> { odulluYukle(); gecisYukle(); }))).start();
  }
  /** Oyuncu izin vermediyse kişiselleştirilmemiş reklam istenir. İzin formu (UMP) olan ülkelerde seçimi form iletir */
  boolean kisisel() { return izin.getPrivacyOptionsRequirementStatus() == ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED || getSharedPreferences("reklam", 0).getBoolean("kisisel", false); }
  AdRequest istek() { if (kisisel()) return new AdRequest.Builder().build(); Bundle b = new Bundle(); b.putString("npa", "1"); return new AdRequest.Builder().addNetworkExtrasBundle(AdMobAdapter.class, b).build(); }
  /** reklam gelmeyince bekleme uzar: 1, 2, 4, 8, en çok 15 dakika */
  int odulluBos, gecisBos;
  static long bekle(int n) { return Math.min(900000L, 60000L << Math.min(n, 4)); }
  void odulluYukle() {
    if (!reklamHazir || odulluYuk || odullu != null) return; odulluYuk = true;
    RewardedAd.load(this, getString(R.string.admob_odullu), istek(), new RewardedAdLoadCallback() {
      @Override public void onAdLoaded(RewardedAd a) { odulluYuk = false; odulluBos = 0; odullu = a; }
      @Override public void onAdFailedToLoad(LoadAdError e) { odulluYuk = false; ui.postDelayed(MainActivity.this::odulluYukle, bekle(odulluBos++)); }
    });
  }
  void gecisYukle() {
    if (!reklamHazir || gecisYuk || gecis != null) return; gecisYuk = true;
    InterstitialAd.load(this, getString(R.string.admob_gecis), istek(), new InterstitialAdLoadCallback() {
      @Override public void onAdLoaded(InterstitialAd a) { gecisYuk = false; gecisBos = 0; gecis = a; }
      @Override public void onAdFailedToLoad(LoadAdError e) { gecisYuk = false; ui.postDelayed(MainActivity.this::gecisYukle, bekle(gecisBos++)); }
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
  void urunleriOku() { urunOku(TEK, BillingClient.ProductType.INAPP); }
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
  void satinAl(String id, String hesap) {
    ProductDetails p = urun.get(id);
    if (p == null) { mesaj("baglanti"); odemeBaglan(); return; }
    BillingFlowParams.ProductDetailsParams.Builder b = BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(p);
    if (p.getSubscriptionOfferDetails() != null && !p.getSubscriptionOfferDetails().isEmpty()) b.setOfferToken(p.getSubscriptionOfferDetails().get(0).getOfferToken());
    BillingFlowParams.Builder f = BillingFlowParams.newBuilder().setProductDetailsParamsList(Collections.singletonList(b.build()));
    if (hesap != null && hesap.length() == 64) f.setObfuscatedAccountId(hesap);
    BillingResult r = odeme.launchBillingFlow(this, f.build());
    if (!tamam(r)) { mesaj("ekran"); odemeBaglan(); }
  }
  @Override public void onPurchasesUpdated(BillingResult r, List<Purchase> l) {
    if (tamam(r) && l != null) { for (Purchase p : l) ver(p); return; }
    int k = r.getResponseCode();
    if (k == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) { mesaj("var"); ui.post(() -> alimlariOku(false)); }
    else mesaj(k == BillingClient.BillingResponseCode.USER_CANCELED ? "" : "tamam");
  }
  void ver(Purchase p) {
    if (p.getPurchaseState() == Purchase.PurchaseState.PENDING) { mesaj("bekle"); return; }
    if (p.getPurchaseState() != Purchase.PurchaseState.PURCHASED) return;
    for (String id : p.getProducts()) js("alindi(" + JSONObject.quote(id) + "," + JSONObject.quote(p.getPurchaseToken()) + "," + p.isAcknowledged() + ")");
  }
  /** Açılışta ve geri dönüşte: yarım kalan alımları verir, Reklamsız hakkını tazeler */
  void alimlariOku(boolean soyle) {
    if (!odeme.isReady()) { if (soyle) mesaj("baglanti"); return; }
    odeme.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build(), (r, tek) -> {
      if (!tamam(r)) { if (soyle) mesaj("baglanti"); return; }
      js("haklar(false," + var(tek, REKLAMSIZ) + ")");
      for (Purchase p : tek) if (p.getPurchaseState() == Purchase.PurchaseState.PURCHASED) ver(p);
      if (soyle) mesaj(tek.isEmpty() ? "yok" : "yuklendi");
    });
  }
  static boolean var(List<Purchase> l, String id) { for (Purchase p : l) if (p.getProducts().contains(id) && p.getPurchaseState() == Purchase.PurchaseState.PURCHASED) return true; return false; }
  /** Oyun ürünü kaydettikten sonra çağrılır. Tek kullanımlıklar tüketilir ki yeniden alınabilsin */
  void onayVer(String id, String jeton) {
    if (REKLAMSIZ.equals(id)) odeme.acknowledgePurchase(AcknowledgePurchaseParams.newBuilder().setPurchaseToken(jeton).build(), r -> { });
    else odeme.consumeAsync(ConsumeParams.newBuilder().setPurchaseToken(jeton).build(), (r, t) -> { });
  }
}
