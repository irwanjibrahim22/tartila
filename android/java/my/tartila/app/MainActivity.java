package my.tartila.app;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

/** Memaparkan halaman Tartila daripada aset apps. Audio dimuat turun sekali bagi setiap ayat, kemudian dibaca dari storan telefon. */
public class MainActivity extends Activity {
    static final String HOS = "appassets.androidplatform.net", ASAL = "https://" + HOS + "/";
    static final String QARI = "https://everyayah.com/data/Alafasy_64kbps/";
    private WebView web;

    @SuppressLint("SetJavaScriptEnabled")
    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        final FrameLayout bingkai = new FrameLayout(this);
        bingkai.setBackgroundColor(0xff8d1723);
        if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true); // versi ujian sahaja
        web = new WebView(this);
        web.setBackgroundColor(0xff8d1723);
        bingkai.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        setContentView(bingkai);
        if (Build.VERSION.SDK_INT >= 30) bingkai.setOnApplyWindowInsetsListener((v, w) -> {
            Insets i = w.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            v.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsets.CONSUMED;
        });
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!HOS.equals(u.getHost())) return null;
                String p = u.getPath();
                if (p == null || p.equals("/")) p = "/index.html";
                return p.startsWith("/qari/") ? qari(p.substring(6)) : aset(p.substring(1));
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (HOS.equals(r.getUrl().getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (RuntimeException e) { /* tiada pelayar */ }
                return true;
            }
        });
        if (b == null || web.restoreState(b) == null) web.loadUrl(ASAL + "index.html");
    }

    private WebResourceResponse aset(String p) {
        try {
            String m = jenis(p);
            return jawab(200, "OK", m, m.startsWith("font") || m.startsWith("image/png") ? null : "utf-8", getAssets().open("www/" + p));
        } catch (IOException e) { return jawab(404, "Not Found", "text/plain", "utf-8", kosong()); }
    }

    private WebResourceResponse qari(String n) {
        if (!n.matches("\\d{6}\\.mp3")) return jawab(404, "Not Found", "text/plain", "utf-8", kosong());
        File dir = new File(getFilesDir(), "qari"), f = new File(dir, n);
        try {
            if (!f.isFile()) {
                if (!dir.isDirectory() && !dir.mkdirs() && !dir.isDirectory()) throw new IOException("storan");
                File t = File.createTempFile("muat", ".tmp", dir);
                try { muatTurun(QARI + n, t); if (!t.renameTo(f)) throw new IOException("simpan"); }
                finally { if (t.exists()) t.delete(); }
            }
            return jawab(200, "OK", "audio/mpeg", null, new FileInputStream(f));
        } catch (IOException e) { return jawab(504, "Offline", "text/plain", "utf-8", kosong()); }
    }

    private static void muatTurun(String url, File t) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(15000); c.setReadTimeout(30000);
        try {
            if (c.getResponseCode() != 200) throw new IOException("http " + c.getResponseCode());
            long perlu = c.getContentLengthLong(), dapat = 0;
            try (InputStream in = c.getInputStream(); FileOutputStream out = new FileOutputStream(t)) {
                byte[] a = new byte[16384]; int k;
                while ((k = in.read(a)) > 0) { out.write(a, 0, k); dapat += k; }
            }
            if (dapat == 0 || (perlu > 0 && dapat != perlu)) throw new IOException("terputus");
        } finally { c.disconnect(); }
    }

    private static InputStream kosong() { return new ByteArrayInputStream(new byte[0]); }

    private static WebResourceResponse jawab(int kod, String sebab, String m, String enc, InputStream in) {
        Map<String, String> h = new HashMap<>(Collections.singletonMap("Cache-Control", "no-store"));
        return new WebResourceResponse(m, enc, kod, sebab, h, in);
    }

    static String jenis(String p) {
        String x = p.substring(p.lastIndexOf('.') + 1);
        switch (x) {
            case "html": return "text/html";
            case "js": return "text/javascript";
            case "css": return "text/css";
            case "json": case "webmanifest": return "application/json";
            case "svg": return "image/svg+xml";
            case "woff2": return "font/woff2";
            case "ttf": return "font/ttf";
            default: return "application/octet-stream";
        }
    }

    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }

    @SuppressWarnings("deprecation")
    @Override public void onBackPressed() {
        // 1 = panel ditutup, 2 = sudah di muka depan (keluar), 0 = undur satu halaman atau balik ke muka depan
        web.evaluateJavascript("(()=>{const p=document.getElementById('panel');if(p&&p.open){p.close();return 1}return document.querySelector('.kulit')?2:0})()", v -> {
            if ("1".equals(v)) return;
            if ("2".equals(v)) finish();
            else if (web.canGoBack()) web.goBack();
            else web.evaluateJavascript("location.hash='indeks'", null);
        });
    }

    @Override protected void onDestroy() { ((ViewGroup) web.getParent()).removeView(web); web.destroy(); super.onDestroy(); }
}
