package com.pistiocagi.game;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.*;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;
import androidx.webkit.WebViewAssetLoader;

/** Oyunu WebView içinde açar; paylaşma ve geri tuşunu oyuna bağlar. */
public class MainActivity extends Activity {
  static final String ADRES = "https://appassets.androidplatform.net/assets/oyun/index.html";
  FrameLayout kok; WebView web; boolean sayfa; int ustu, alti;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    kok = new FrameLayout(this); kok.setBackgroundColor(Color.rgb(58, 28, 12));
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    if (Build.VERSION.SDK_INT >= 28) { WindowManager.LayoutParams p = getWindow().getAttributes(); p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES; getWindow().setAttributes(p); }
    kok.setOnApplyWindowInsetsListener((v, i) -> {
      float d = getResources().getDisplayMetrics().density;
      ustu = Build.VERSION.SDK_INT >= 28 && i.getDisplayCutout() != null ? Math.round(i.getDisplayCutout().getSafeInsetTop() / d) : 0;
      /* klavye açılınca pencere yukarı kayar, kod kutusu altında kalmaz */
      int k = Build.VERSION.SDK_INT >= 30 ? i.getInsets(WindowInsets.Type.ime()).bottom : 0; kok.setPadding(0, 0, 0, k);
      kenar(); return i;
    });
    setContentView(kok); tamEkran(); webKur();
    if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::geriBas);
  }
  void js(String s) { if (web != null) web.evaluateJavascript(s, null); }
  void kenar() { if (sayfa) js("kenar(0,0," + ustu + ")"); }
  void geriBas() { if (sayfa) js("geri()"); else finish(); }
  @SuppressWarnings("deprecation") @Override public void onBackPressed() { geriBas(); }
  @SuppressWarnings("deprecation") void tamEkran() {
    if (Build.VERSION.SDK_INT >= 30) { getWindow().setDecorFitsSystemWindows(false); WindowInsetsController c = getWindow().getDecorView().getWindowInsetsController(); if (c != null) { c.hide(WindowInsets.Type.systemBars()); c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); } }
    else getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }
  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) tamEkran(); }

  void webKur() {
    sayfa = false; web = new WebView(this); web.setBackgroundColor(Color.rgb(58, 28, 12)); web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    WebSettings s = web.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false); s.setTextZoom(100); s.setAllowFileAccess(false); s.setAllowContentAccess(false);
    WebViewAssetLoader yol = new WebViewAssetLoader.Builder().addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
    web.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return yol.shouldInterceptRequest(r.getUrl()); }
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return !r.getUrl().toString().startsWith("https://appassets.androidplatform.net/"); }
      @Override public void onPageFinished(WebView v, String u) { if (!sayfa) { sayfa = true; kenar(); } }
      @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { kok.removeView(v); v.destroy(); webKur(); return true; }
    });
    web.addJavascriptInterface(new Kopru(), "Android");
    kok.addView(web, new FrameLayout.LayoutParams(-1, -1)); web.loadUrl(ADRES);
  }
  @Override protected void onPause() { super.onPause(); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); }

  class Kopru {
    @JavascriptInterface public void paylas(String y) { runOnUiThread(() -> { try { startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, y), null)); } catch (Exception e) { } }); }
    @JavascriptInterface public void cik() { runOnUiThread(MainActivity.this::finish); }
  }
}
