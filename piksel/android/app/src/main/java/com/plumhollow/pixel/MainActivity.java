package com.plumhollow.pixel;

import android.app.Activity;
import android.graphics.Color;
import android.os.*;
import android.view.*;
import android.webkit.*;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;
import androidx.webkit.WebViewAssetLoader;

/** Oyunu WebView içinde tam ekran ve yatay açar. */
public class MainActivity extends Activity {
  FrameLayout kok; WebView web; boolean sayfa; int sol, sag, ustu;
  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    kok = new FrameLayout(this); kok.setBackgroundColor(Color.rgb(42, 26, 52));
    if (Build.VERSION.SDK_INT >= 28) { WindowManager.LayoutParams p = getWindow().getAttributes(); p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES; getWindow().setAttributes(p); }
    kok.setOnApplyWindowInsetsListener((v, i) -> {
      if (Build.VERSION.SDK_INT >= 28 && i.getDisplayCutout() != null) { float d = getResources().getDisplayMetrics().density; DisplayCutout c = i.getDisplayCutout(); sol = Math.round(c.getSafeInsetLeft() / d); sag = Math.round(c.getSafeInsetRight() / d); ustu = Math.round(c.getSafeInsetTop() / d); } else sol = sag = ustu = 0;
      kenar(); return i;
    });
    setContentView(kok); tamEkran(); webKur();
    if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::geriBas);
  }
  void webKur() {
    sayfa = false; web = new WebView(this); web.setBackgroundColor(Color.rgb(42, 26, 52)); web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    WebSettings s = web.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false); s.setTextZoom(100); s.setAllowFileAccess(false); s.setAllowContentAccess(false);
    WebViewAssetLoader yol = new WebViewAssetLoader.Builder().addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
    web.setWebViewClient(new WebViewClient() {
      @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return yol.shouldInterceptRequest(r.getUrl()); }
      @Override public void onPageFinished(WebView v, String u) { sayfa = true; kenar(); }
      @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { kok.removeView(v); v.destroy(); webKur(); return true; }
    });
    web.addJavascriptInterface(new Kopru(), "Android");
    kok.addView(web, new FrameLayout.LayoutParams(-1, -1)); web.loadUrl("https://appassets.androidplatform.net/assets/oyun/index.html");
  }
  class Kopru { @JavascriptInterface public void cik() { runOnUiThread(MainActivity.this::finish); } }
  void kenar() { if (sayfa) web.evaluateJavascript("kenar(" + sol + "," + sag + "," + ustu + ")", null); }
  void geriBas() { if (sayfa) web.evaluateJavascript("geri()", null); else finish(); }
  @SuppressWarnings("deprecation") @Override public void onBackPressed() { geriBas(); }
  @SuppressWarnings("deprecation") void tamEkran() {
    if (Build.VERSION.SDK_INT >= 30) { getWindow().setDecorFitsSystemWindows(false); WindowInsetsController c = getWindow().getDecorView().getWindowInsetsController(); if (c != null) { c.hide(WindowInsets.Type.systemBars()); c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); } }
    else getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
  }
  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) tamEkran(); }
  @Override protected void onPause() { super.onPause(); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); }
}
