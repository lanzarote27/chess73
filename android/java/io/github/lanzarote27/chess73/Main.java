package io.github.lanzarote27.chess73;
import android.app.Activity;import android.content.Intent;import android.graphics.Color;import android.net.Uri;import android.os.Build;import android.os.Bundle;import android.util.Log;import android.view.View;import android.view.WindowInsets;import android.webkit.*;import android.widget.FrameLayout;
import java.io.IOException;
/** El juego va dentro de la app; se sirve desde un origen propio para que la memoria sea estable. */
public class Main extends Activity {
  static final String HOST="appassets.androidplatform.net", HOME="https://"+HOST+"/index.html";
  WebView w;FrameLayout f;View full;WebChromeClient.CustomViewCallback cb;
  @Override public void onCreate(Bundle b){super.onCreate(b);
    f=new FrameLayout(this);f.setBackgroundColor(Color.BLACK);w=new WebView(this);w.setBackgroundColor(Color.BLACK);f.addView(w);setContentView(f);
    f.setOnApplyWindowInsetsListener((v,i)->{if(Build.VERSION.SDK_INT>=30){android.graphics.Insets s=i.getInsets(WindowInsets.Type.systemBars()|WindowInsets.Type.displayCutout()|WindowInsets.Type.ime());v.setPadding(s.left,s.top,s.right,s.bottom);return WindowInsets.CONSUMED;}
      v.setPadding(i.getSystemWindowInsetLeft(),i.getSystemWindowInsetTop(),i.getSystemWindowInsetRight(),i.getSystemWindowInsetBottom());return i.consumeSystemWindowInsets();});
    WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(false);s.setAllowContentAccess(false);s.setTextZoom(100);
    w.addJavascriptInterface(new Object(){@JavascriptInterface public void exit(){runOnUiThread(()->finish());}},"C73App");
    w.setWebViewClient(new WebViewClient(){
      @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){Uri u=r.getUrl();if(!HOST.equals(u.getHost()))return null;String p=u.getPath()==null?"":u.getPath().replaceFirst("^/","");
        try{return new WebResourceResponse(p.endsWith(".js")?"text/javascript":p.endsWith(".png")?"image/png":"text/html","utf-8",getAssets().open(p));}catch(IOException e){return new WebResourceResponse("text/plain","utf-8",404,"Not found",null,new java.io.ByteArrayInputStream(new byte[0]));}}
      @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return open(r.getUrl());}
      @Override public void onPageFinished(WebView v,String u){if(getIntent().getBooleanExtra("selftest",false))v.postDelayed(()->v.evaluateJavascript("C73.state()",x->Log.i("CHESS73","SELFTEST "+x)),25000);}});
    w.getSettings().setSupportMultipleWindows(true);
    w.setWebChromeClient(new WebChromeClient(){
      @Override public boolean onCreateWindow(WebView v,boolean d,boolean g,android.os.Message m){WebView t=new WebView(Main.this);t.setWebViewClient(new WebViewClient(){@Override public boolean shouldOverrideUrlLoading(WebView a,WebResourceRequest r){open(r.getUrl());a.destroy();return true;}});((WebView.WebViewTransport)m.obj).setWebView(t);m.sendToTarget();return true;}
      @Override public void onShowCustomView(View v,CustomViewCallback c){if(full!=null){c.onCustomViewHidden();return;}full=v;cb=c;v.setBackgroundColor(Color.BLACK);f.addView(v,new FrameLayout.LayoutParams(-1,-1));bars(false);}
      @Override public void onHideCustomView(){if(full==null)return;f.removeView(full);full=null;cb.onCustomViewHidden();bars(true);}});
    if(b==null||w.restoreState(b)==null)w.loadUrl(HOME);}
  boolean open(Uri u){if(HOST.equals(u.getHost()))return false;if("https".equals(u.getScheme()))try{startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(Exception e){}return true;}
  @SuppressWarnings("deprecation") void bars(boolean show){if(Build.VERSION.SDK_INT>=30){android.view.WindowInsetsController c=getWindow().getInsetsController();if(c==null)return;if(show)c.show(WindowInsets.Type.systemBars());else{c.setSystemBarsBehavior(2);c.hide(WindowInsets.Type.systemBars());}}
    else getWindow().getDecorView().setSystemUiVisibility(show?0:View.SYSTEM_UI_FLAG_FULLSCREEN|View.SYSTEM_UI_FLAG_HIDE_NAVIGATION|View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);}
  @Override public void onSaveInstanceState(Bundle b){super.onSaveInstanceState(b);w.saveState(b);}
  @Override public void onPause(){super.onPause();w.onPause();}
  @Override public void onResume(){super.onResume();w.onResume();}
  @SuppressWarnings("deprecation") @Override public void onBackPressed(){w.evaluateJavascript("C73.back()",r->{if(!"true".equals(r))finish();});}
}
