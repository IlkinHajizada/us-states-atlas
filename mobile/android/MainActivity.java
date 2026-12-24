package com.ilkinhajizada.yolatlasi;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.MimeTypeMap;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;
import java.io.IOException;
import java.util.HashMap;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * The atlas on Android: one web view that shows the built site from files inside the app, so it
 * needs neither a server nor the internet. Built by scripts/build-android-app.sh.
 */
public final class MainActivity extends Activity {
    /** Android keeps this address for files inside apps: no request for it leaves the phone. */
    private static final String HOST = "appassets.androidplatform.net";
    private static final String HOME = "https://" + HOST + "/";
    private static final String LAST_PAGE = "lastPage";
    /** The oldest WebView that shows the site well, see cssTarget in astro.config.ts. */
    private static final int OLDEST_ENGINE = 111;
    /** Gives the page a voice, which WebView lacks, and tells the app the colour of the page's sign. */
    private static final String PAGE_OPENED = """
        if (!('speechSynthesis' in window)) {
          window.SpeechSynthesisUtterance = class {
            constructor(text) { this.text = text; }
          };
          window.speechSynthesis = {
            cancel() {},
            speak({ text, lang, rate }) { AtlasApp.speak(text, lang, rate); },
          };
        }
        {
          const paint = () => {
            const colors = [...document.querySelectorAll('meta[name="theme-color"]')];
            AtlasApp.paint(colors.find((meta) => matchMedia(meta.media).matches).content);
          };
          matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paint);
          paint();
        }
        """;

    private final Bridge bridge = new Bridge();
    private FrameLayout frame;
    private WebView web;
    private OnBackInvokedCallback back;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        frame = new FrameLayout(this);
        setContentView(frame);
        paint(getColor(R.color.sign));
        fitSystemBars();

        PackageInfo engine = WebView.getCurrentWebViewPackage();
        if (engine == null || engineVersion() < OLDEST_ENGINE) askForUpdate(engine);
        if (engine == null) return;
        web = createWebView();
        if (state == null || web.restoreState(state) == null) web.loadUrl(lastPage());
    }

    @Override
    protected void onSaveInstanceState(Bundle state) {
        super.onSaveInstanceState(state);
        if (web != null) web.saveState(state);
    }

    @Override
    protected void onDestroy() {
        bridge.stopVoice();
        if (web != null) web.destroy();
        super.onDestroy();
    }

    private WebView createWebView() {
        WebView view = new WebView(this);
        // Without this the screen flashes white before the first page.
        view.setBackgroundColor(Color.TRANSPARENT);
        WebSettings settings = view.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBuiltInZoomControls(true);
        settings.setDisplayZoomControls(false);
        // Android's own way enlarges the text in drawings, too. The pages follow the default size where it helps.
        settings.setTextZoom(100);
        settings.setDefaultFontSize(Math.round(16 * getResources().getConfiguration().fontScale));
        view.addJavascriptInterface(bridge, "AtlasApp");
        view.setWebViewClient(new Site());
        frame.addView(view);
        return view;
    }

    /** Opens where the reader stopped, which also keeps the language. */
    private String lastPage() {
        return getPreferences(MODE_PRIVATE).getString(LAST_PAGE, HOME);
    }

    // System bars

    /** The bars continue the sign at the top of the page: green for the US, blue for Europe. */
    @SuppressWarnings("deprecation")
    private void paint(int color) {
        frame.setBackgroundColor(color);
        if (Build.VERSION.SDK_INT < 30) {
            getWindow().setStatusBarColor(color);
            getWindow().setNavigationBarColor(color);
        }
    }

    /** Newer Android draws apps behind the bars: the frame fills that space, the page stays between them. */
    @SuppressWarnings("deprecation")
    private void fitSystemBars() {
        if (Build.VERSION.SDK_INT < 30) return;
        getWindow().setDecorFitsSystemWindows(false);
        getWindow().setNavigationBarContrastEnforced(false);
        frame.setOnApplyWindowInsetsListener((view, insets) -> {
            Insets taken = insets.getInsets(
                WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            view.setPadding(taken.left, taken.top, taken.right, taken.bottom);
            return WindowInsets.CONSUMED;
        });
    }

    // The back gesture goes through the pages first and only then leaves the app.

    private void updateBack() {
        if (Build.VERSION.SDK_INT < 33 || web.canGoBack() == (back != null)) return;
        if (back == null) {
            back = () -> web.goBack();
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, back);
        } else {
            getOnBackInvokedDispatcher().unregisterOnBackInvokedCallback(back);
            back = null;
        }
    }

    /** Android 12 and older. */
    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (web != null && web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    // WebView, the part of Android that draws the pages. It gets its updates from the Play Store.

    private int engineVersion() {
        Matcher version = Pattern.compile("Chrome/(\\d+)").matcher(WebSettings.getDefaultUserAgent(this));
        return version.find() ? Integer.parseInt(version.group(1)) : OLDEST_ENGINE;
    }

    private void askForUpdate(PackageInfo engine) {
        String name = engine == null ? "com.google.android.webview" : engine.packageName;
        new AlertDialog.Builder(this)
            .setMessage(R.string.old_engine)
            .setPositiveButton("Play Store", (dialog, button) -> openOutside(Uri.parse("market://details?id=" + name)))
            .setNegativeButton(android.R.string.cancel, null)
            .show();
    }

    private void openOutside(Uri address) {
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, address));
        } catch (ActivityNotFoundException e) {
            // No app on this phone opens such addresses.
        }
    }

    private final class Site extends WebViewClient {
        /** Answers with the files of the built site. */
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            if (!HOST.equals(request.getUrl().getHost())) return null;
            String path = request.getUrl().getPath();
            try {
                return file(200, "OK", path.endsWith("/") ? path + "index.html" : path);
            } catch (IOException missing) {
                try {
                    return file(404, "Not Found", "/404.html");
                } catch (IOException impossible) {
                    return null;
                }
            }
        }

        private WebResourceResponse file(int status, String reason, String path) throws IOException {
            String type = MimeTypeMap.getSingleton().getMimeTypeFromExtension(path.substring(path.lastIndexOf('.') + 1));
            return new WebResourceResponse(
                type, "utf-8", status, reason, new HashMap<>(), getAssets().open("site" + path));
        }

        /** Pages of the atlas open here; sources and licences open in the default browser. */
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            if (HOST.equals(request.getUrl().getHost())) return false;
            openOutside(request.getUrl());
            return true;
        }

        @Override
        public void onPageCommitVisible(WebView view, String url) {
            view.evaluateJavascript(PAGE_OPENED, null);
        }

        @Override
        public void doUpdateVisitedHistory(WebView view, String url, boolean isReload) {
            getPreferences(MODE_PRIVATE).edit().putString(LAST_PAGE, url).apply();
            updateBack();
        }

        /** A page that is gone after an update: start from the first page. */
        @Override
        public void onReceivedHttpError(WebView view, WebResourceRequest request, WebResourceResponse response) {
            if (request.isForMainFrame() && !view.canGoBack()) view.loadUrl(HOME);
        }

        /** Android may end the page's process while the app is in the background: open the page again. */
        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            frame.removeView(view);
            view.destroy();
            web = createWebView();
            web.loadUrl(lastPage());
            return true;
        }
    }

    /** What the pages ask the app for. */
    private final class Bridge {
        private TextToSpeech speech;

        @JavascriptInterface
        public void paint(String color) {
            runOnUiThread(() -> MainActivity.this.paint(Color.parseColor(color)));
        }

        /** Reads a name aloud with the voice of the phone. */
        @JavascriptInterface
        public void speak(String text, String language, float rate) {
            runOnUiThread(() -> {
                if (speech != null && say(text, language, rate)) return;
                // The voice takes a moment to start, so the first name waits for it.
                stopVoice();
                speech = new TextToSpeech(MainActivity.this, (status) -> {
                    if (status == TextToSpeech.SUCCESS) say(text, language, rate);
                });
            });
        }

        private boolean say(String text, String language, float rate) {
            speech.setLanguage(Locale.forLanguageTag(language));
            speech.setSpeechRate(rate);
            return speech.speak(text, TextToSpeech.QUEUE_FLUSH, null, null) == TextToSpeech.SUCCESS;
        }

        private void stopVoice() {
            if (speech != null) speech.shutdown();
        }
    }
}
