package cz.krovak.matematikanek;

import android.app.Activity;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.ValueCallback;
import android.webkit.WebSettings;
import android.webkit.WebView;

/** Okno s aplikací. Nemá oprávnění k internetu, vše se načítá z assets. */
public class MainActivity extends Activity {
    private WebView web;
    private String pendingBackup;
    public class Backup {
        @android.webkit.JavascriptInterface public void exportData(final String data) {
            runOnUiThread(new Runnable(){ public void run(){ pendingBackup=data; android.content.Intent i=new android.content.Intent(android.content.Intent.ACTION_CREATE_DOCUMENT); i.setType("application/json"); i.addCategory(android.content.Intent.CATEGORY_OPENABLE); i.putExtra(android.content.Intent.EXTRA_TITLE,"matematikanek-zaloha.json"); startActivityForResult(i,41); }});
        }
        @android.webkit.JavascriptInterface public void importData() {
            runOnUiThread(new Runnable(){ public void run(){ android.content.Intent i=new android.content.Intent(android.content.Intent.ACTION_OPEN_DOCUMENT); i.setType("application/json"); i.addCategory(android.content.Intent.CATEGORY_OPENABLE); startActivityForResult(i,42); }});
        }
    }
    @Override protected void onActivityResult(int request,int result,android.content.Intent data) {
        super.onActivityResult(request,result,data);
        if(result!=RESULT_OK||data==null||data.getData()==null)return;
        try {
            if(request==41 && pendingBackup!=null) {
                try(java.io.OutputStream out=getContentResolver().openOutputStream(data.getData())) { out.write(pendingBackup.getBytes("UTF-8")); }
                pendingBackup=null; android.widget.Toast.makeText(this,"Záloha uložena",0).show();
            } else if(request==42) {
                java.io.ByteArrayOutputStream buf=new java.io.ByteArrayOutputStream();
                try(java.io.InputStream in=getContentResolver().openInputStream(data.getData())) { byte[] b=new byte[8192]; int n; while((n=in.read(b))!=-1){if(buf.size()+n>5000000)throw new java.io.IOException("Limit");buf.write(b,0,n);} }
                web.evaluateJavascript("window.restoreBackup("+org.json.JSONObject.quote(buf.toString("UTF-8"))+")",null);
            }
        } catch(Exception e){android.widget.Toast.makeText(this,"Chyba zálohy",1).show();}
    }

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web = new WebView(this);
        web.setBackgroundColor(0xFFDFF3FF);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setVerticalScrollBarEnabled(false);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        s.setSupportZoom(false);
        web.setWebChromeClient(new android.webkit.WebChromeClient());
        web.setWebViewClient(new android.webkit.WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView v,String url){return true;}
        });
        s.setAllowFileAccessFromFileURLs(false);
        s.setAllowUniversalAccessFromFileURLs(false);
        web.addJavascriptInterface(new Backup(),"NativeBackup");
        setContentView(web);
        // Android 15+ kreslí i pod lištami, obsah proto odsadíme
        if (android.os.Build.VERSION.SDK_INT >= 35) ((View) web.getParent()).setOnApplyWindowInsetsListener((v, w) -> {
            android.graphics.Insets o = w.getInsets(android.view.WindowInsets.Type.displayCutout());
            v.setPadding(o.left, o.top, o.right, o.bottom);
            return android.view.WindowInsets.CONSUMED;
        });
        web.loadUrl("file:///android_asset/index.html");
        celaObrazovka();
    }

    private void celaObrazovka() {
        web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
    }

    @Override
    public void onWindowFocusChanged(boolean f) {
        super.onWindowFocusChanged(f);
        if (f) celaObrazovka();
    }

    @Override
    protected void onPause() { web.evaluateJavascript("window.stopAudio && window.stopAudio()", null); web.onPause(); super.onPause(); }

    @Override
    protected void onResume() { super.onResume(); web.onResume(); }

    @Override
    protected void onDestroy() { web.destroy(); super.onDestroy(); }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.zpet()", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String v) {
                if (!"true".equals(v)) moveTaskToBack(true);
            }
        });
    }
}
