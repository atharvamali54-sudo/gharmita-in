package com.speedyhome.app;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.AlertDialog;
import android.content.SharedPreferences;
import android.provider.Settings;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.webkit.JavascriptInterface;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import android.webkit.CookieManager;
import android.webkit.GeolocationPermissions;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;

public class MainActivity extends Activity {

    private static final String BASE_URL = "https://atharvamali54-sudo.github.io/gharmita-in/gharkam/";
    private static final String APP_URL = BASE_URL + "index.html?app=true";
    private static final String CUSTOMER_URL = BASE_URL + "customer.html?app=true";
    private static final String WORKER_URL = BASE_URL + "worker.html?app=true";
    private static final int PERMISSION_REQUEST_CODE = 101;
    private static final int FILE_CHOOSER_REQUEST_CODE = 102;

    private WebView webView;
    private ProgressBar progressBar;
    private LinearLayout splashOverlay;
    private LinearLayout offlineLayout;
    private TextView navHomeLabel;
    private TextView navCustomerLabel;
    private TextView navWorkerLabel;
    private ValueCallback<Uri[]> fileUploadCallback;
    private boolean hasPageError = false;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // =========================================================
        // SCREENSHOTS & SCREEN CAPTURE ENABLED
        // Allows normal screenshots (Power + Volume Down, 3-finger swipe)
        // =========================================================
        getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SECURE);

        setContentView(R.layout.activity_main);

        webView = findViewById(R.id.webview);
        progressBar = findViewById(R.id.progressBar);
        splashOverlay = findViewById(R.id.splashOverlay);
        offlineLayout = findViewById(R.id.offlineLayout);
        navHomeLabel = findViewById(R.id.navHomeLabel);
        navCustomerLabel = findViewById(R.id.navCustomerLabel);
        navWorkerLabel = findViewById(R.id.navWorkerLabel);

        setupNativeNavigation();

        if (splashOverlay != null) {
            splashOverlay.postDelayed(new Runnable() {
                @Override
                public void run() {
                    if (splashOverlay != null && splashOverlay.getVisibility() == View.VISIBLE) {
                        splashOverlay.setVisibility(View.GONE);
                    }
                }
            }, 4000);
        }

        requestAppPermissions();
        requestFullScreenIntentPermissionIfNeeded();
        startCallBackgroundService();

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setGeolocationEnabled(true);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(true);
        settings.setJavaScriptCanOpenWindowsAutomatically(true);
        settings.setSupportMultipleWindows(false);

        String defaultUA = settings.getUserAgentString();
        // Remove '; wv' and 'Version/X.X' so Razorpay and web gateways recognize standard Chrome Mobile and display UPI
        String cleanedUA = defaultUA.replace("; wv", "").replaceAll("Version\\/\\d+\\.\\d+\\s*", "");
        settings.setUserAgentString(cleanedUA + " SpeedyHomeApp/1.0");

        // Native app interface bridge for reliable web-app detection
        webView.addJavascriptInterface(new Object(), "SpeedyHomeNative");
        webView.addJavascriptInterface(new Object(), "GharmitraNative");
        webView.addJavascriptInterface(new CallNotificationBridge(), "SpeedyHomeCallBridge");
        createIncomingCallNotificationChannel();

        // Enable third-party cookies for payment gateways and banking authentication
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            CookieManager.getInstance().setAcceptThirdPartyCookies(webView, true);
        }

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (request != null && request.getUrl() != null) {
                    return handleCustomUrl(view, request.getUrl().toString());
                }
                return false;
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return handleCustomUrl(view, url);
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                progressBar.setVisibility(View.GONE);
                if (splashOverlay != null && splashOverlay.getVisibility() == View.VISIBLE) {
                    splashOverlay.setVisibility(View.GONE);
                }
                if (!hasPageError && offlineLayout != null) {
                    offlineLayout.setVisibility(View.GONE);
                    webView.setVisibility(View.VISIBLE);
                }
                updateActiveNavTab(url);
                view.evaluateJavascript("try { document.documentElement.classList.add('is-mobile-app'); sessionStorage.setItem('speedyhome_mobile_app_mode', 'true'); sessionStorage.setItem('gharmitra_mobile_app_mode', 'true'); } catch(e){}", null);
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                super.onReceivedError(view, request, error);
                if (request != null && request.isForMainFrame()) {
                    showOfflineScreen();
                }
            }

            @Override
            public void onReceivedError(WebView view, int errorCode, String description, String failingUrl) {
                super.onReceivedError(view, errorCode, description, failingUrl);
                if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) {
                    showOfflineScreen();
                }
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onProgressChanged(WebView view, int newProgress) {
                if (newProgress < 100) {
                    progressBar.setVisibility(View.VISIBLE);
                    progressBar.setProgress(newProgress);
                } else {
                    progressBar.setVisibility(View.GONE);
                }
            }

            @Override
            public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    if (checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED) {
                        requestPermissions(new String[]{
                                Manifest.permission.ACCESS_FINE_LOCATION,
                                Manifest.permission.ACCESS_COARSE_LOCATION
                        }, PERMISSION_REQUEST_CODE);
                    }
                }
                callback.invoke(origin, true, true);
            }

            @Override
            public void onPermissionRequest(final android.webkit.PermissionRequest request) {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
                    request.grant(request.getResources());
                }
            }

            @Override
            public boolean onShowFileChooser(WebView webView, ValueCallback<Uri[]> filePathCallback, FileChooserParams fileChooserParams) {
                if (fileUploadCallback != null) {
                    fileUploadCallback.onReceiveValue(null);
                }
                fileUploadCallback = filePathCallback;

                Intent intent = fileChooserParams.createIntent();
                try {
                    startActivityForResult(intent, FILE_CHOOSER_REQUEST_CODE);
                } catch (Exception e) {
                    fileUploadCallback = null;
                    return false;
                }
                return true;
            }
        });

        webView.loadUrl(APP_URL);
    }

    /**
     * Intercepts and dispatches custom URI schemes (UPI payments, intents, calls, whatsapp, maps)
     */
    private boolean handleCustomUrl(WebView view, String url) {
        if (url == null || url.trim().isEmpty()) {
            return false;
        }

        // 1. Direct UPI / Payment app schemes (Google Pay, PhonePe, Paytm, BHIM, Cred, etc.)
        if (url.startsWith("upi://") || url.startsWith("tez://") ||
            url.startsWith("phonepe://") || url.startsWith("paytmmp://") ||
            url.startsWith("bhim://") || url.startsWith("credpay://") ||
            url.startsWith("gpay://")) {
            try {
                Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                startActivity(intent);
                return true;
            } catch (ActivityNotFoundException e) {
                Toast.makeText(MainActivity.this, "मोबाईलमध्ये कोणतेही UPI ॲप (GPay / PhonePe / Paytm) सापडले नाही.", Toast.LENGTH_LONG).show();
                return true;
            } catch (Exception e) {
                Toast.makeText(MainActivity.this, "पेमेंट उघडताना त्रुटी: " + e.getMessage(), Toast.LENGTH_SHORT).show();
                return true;
            }
        }

        // 2. Android Intent schemes (e.g. intent://...#Intent;scheme=upi;package=...;end)
        if (url.startsWith("intent://")) {
            try {
                Intent intent = Intent.parseUri(url, Intent.URI_INTENT_SCHEME);
                if (intent != null) {
                    PackageManager pm = getPackageManager();
                    if (intent.resolveActivity(pm) != null) {
                        startActivity(intent);
                        return true;
                    }
                    // Try fallback URL if available
                    String fallbackUrl = intent.getStringExtra("browser_fallback_url");
                    if (fallbackUrl != null && !fallbackUrl.isEmpty()) {
                        view.loadUrl(fallbackUrl);
                        return true;
                    }
                    // Try opening Google Play Store if package is specified
                    String packageName = intent.getPackage();
                    if (packageName != null && !packageName.isEmpty()) {
                        try {
                            Intent marketIntent = new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + packageName));
                            startActivity(marketIntent);
                            return true;
                        } catch (ActivityNotFoundException ignored) {}
                    }
                }
            } catch (Exception e) {
                e.printStackTrace();
            }
            return true;
        }

        // 3. Communications & Maps schemes
        if (url.startsWith("tel:") || url.startsWith("mailto:") || url.startsWith("sms:") ||
            url.startsWith("whatsapp:") || url.contains("api.whatsapp.com") || url.contains("wa.me") ||
            url.contains("maps.google.com") || url.contains("goo.gl/maps") || url.contains("google.com/maps")) {
            try {
                Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                startActivity(intent);
                return true;
            } catch (Exception e) {
                Toast.makeText(MainActivity.this, "ॲप उघडता आले नाही", Toast.LENGTH_SHORT).show();
                return true;
            }
        }

        // 4. Default: Standard HTTP / HTTPS navigation remains within WebView
        return false;
    }

    private void requestAppPermissions() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            java.util.List<String> permList = new java.util.ArrayList<>();
            permList.add(Manifest.permission.ACCESS_FINE_LOCATION);
            permList.add(Manifest.permission.ACCESS_COARSE_LOCATION);
            permList.add(Manifest.permission.CAMERA);
            permList.add(Manifest.permission.RECORD_AUDIO);
            if (Build.VERSION.SDK_INT >= 33) {
                permList.add("android.permission.POST_NOTIFICATIONS");
            }
            String[] permissions = permList.toArray(new String[0]);
            boolean need = false;
            for (String perm : permissions) {
                if (checkSelfPermission(perm) != PackageManager.PERMISSION_GRANTED) {
                    need = true;
                    break;
                }
            }
            if (need) {
                requestPermissions(permissions, PERMISSION_REQUEST_CODE);
            }
        }
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        if (requestCode == PERMISSION_REQUEST_CODE) {
            for (int i = 0; i < permissions.length; i++) {
                if (Manifest.permission.ACCESS_FINE_LOCATION.equals(permissions[i]) &&
                    grantResults[i] == PackageManager.PERMISSION_GRANTED) {
                    if (webView != null) {
                        webView.evaluateJavascript("if (typeof detectCustomerExactLocation === 'function') { detectCustomerExactLocation(); }", null);
                    }
                    break;
                }
            }
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == FILE_CHOOSER_REQUEST_CODE) {
            if (fileUploadCallback != null) {
                Uri[] results = null;
                if (resultCode == RESULT_OK && data != null) {
                    String dataString = data.getDataString();
                    if (dataString != null) {
                        results = new Uri[]{Uri.parse(dataString)};
                    } else if (data.getClipData() != null) {
                        int count = data.getClipData().getItemCount();
                        results = new Uri[count];
                        for (int i = 0; i < count; i++) {
                            results[i] = data.getClipData().getItemAt(i).getUri();
                        }
                    }
                }
                fileUploadCallback.onReceiveValue(results);
                fileUploadCallback = null;
            }
        }
    }

    private void setupNativeNavigation() {
        Button btnRetry = findViewById(R.id.btnRetry);
        if (btnRetry != null) {
            btnRetry.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {
                    hasPageError = false;
                    if (offlineLayout != null) offlineLayout.setVisibility(View.GONE);
                    if (webView != null) {
                        webView.setVisibility(View.VISIBLE);
                        webView.reload();
                    }
                }
            });
        }

        View navHome = findViewById(R.id.navHome);
        if (navHome != null) {
            navHome.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {
                    loadAppSection(APP_URL);
                }
            });
        }

        View navCustomer = findViewById(R.id.navCustomer);
        if (navCustomer != null) {
            navCustomer.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {
                    loadAppSection(CUSTOMER_URL);
                }
            });
        }

        View navWorker = findViewById(R.id.navWorker);
        if (navWorker != null) {
            navWorker.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {
                    loadAppSection(WORKER_URL);
                }
            });
        }

        View navRefresh = findViewById(R.id.navRefresh);
        if (navRefresh != null) {
            navRefresh.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {
                    hasPageError = false;
                    if (offlineLayout != null) offlineLayout.setVisibility(View.GONE);
                    if (webView != null) {
                        webView.setVisibility(View.VISIBLE);
                        webView.reload();
                    }
                    Toast.makeText(MainActivity.this, "Refreshing...", Toast.LENGTH_SHORT).show();
                }
            });
        }

        View navShare = findViewById(R.id.navShare);
        if (navShare != null) {
            navShare.setOnClickListener(new View.OnClickListener() {
                @Override
                public void onClick(View v) {
                    Intent shareIntent = new Intent(Intent.ACTION_SEND);
                    shareIntent.setType("text/plain");
                    shareIntent.putExtra(Intent.EXTRA_SUBJECT, "SpeedyHome - Trusted Home Services");
                    shareIntent.putExtra(Intent.EXTRA_TEXT, "Book trusted electricians, plumbers, cleaners & home services on SpeedyHome: " + BASE_URL + "index.html");
                    startActivity(Intent.createChooser(shareIntent, "Share SpeedyHome"));
                }
            });
        }
    }

    private void loadAppSection(String targetUrl) {
        hasPageError = false;
        if (offlineLayout != null) offlineLayout.setVisibility(View.GONE);
        if (webView != null) {
            webView.setVisibility(View.VISIBLE);
            webView.loadUrl(targetUrl);
        }
    }

    private void showOfflineScreen() {
        hasPageError = true;
        if (splashOverlay != null) splashOverlay.setVisibility(View.GONE);
        if (progressBar != null) progressBar.setVisibility(View.GONE);
        if (webView != null) webView.setVisibility(View.GONE);
        if (offlineLayout != null) offlineLayout.setVisibility(View.VISIBLE);
    }

    private void updateActiveNavTab(String url) {
        if (url == null || navHomeLabel == null || navCustomerLabel == null || navWorkerLabel == null) return;
        int activeColor = 0xFF1E3A8A;
        int inactiveColor = 0xFF64748B;
        navHomeLabel.setTextColor(inactiveColor);
        navCustomerLabel.setTextColor(inactiveColor);
        navWorkerLabel.setTextColor(inactiveColor);
        if (url.contains("customer.html")) {
            navCustomerLabel.setTextColor(activeColor);
        } else if (url.contains("worker.html")) {
            navWorkerLabel.setTextColor(activeColor);
        } else {
            navHomeLabel.setTextColor(activeColor);
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            new AlertDialog.Builder(this)
                .setTitle("Exit SpeedyHome")
                .setMessage("Are you sure you want to exit SpeedyHome?")
                .setPositiveButton("Exit", new android.content.DialogInterface.OnClickListener() {
                    @Override
                    public void onClick(android.content.DialogInterface dialog, int which) {
                        finish();
                    }
                })
                .setNegativeButton("Stay", null)
                .show();
        }
    }

    private static final String CALL_CHANNEL_ID = "speedyhome_incoming_calls_v1";
    private static final int CALL_NOTIFICATION_ID = 9001;

    private void createIncomingCallNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                    CALL_CHANNEL_ID,
                    "Incoming Voice Calls",
                    NotificationManager.IMPORTANCE_HIGH
            );
            channel.setDescription("WhatsApp-style incoming masked voice call alerts");
            channel.enableVibration(true);
            channel.setVibrationPattern(new long[]{0, 500, 250, 500, 250, 500});
            channel.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            Uri ringtoneUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE);
            AudioAttributes audioAttrs = new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_NOTIFICATION_RINGTONE)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                    .build();
            channel.setSound(ringtoneUri, audioAttrs);
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) nm.createNotificationChannel(channel);
        }
    }

    private void requestFullScreenIntentPermissionIfNeeded() {
        if (Build.VERSION.SDK_INT >= 34) {
            try {
                NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                if (nm != null && !nm.canUseFullScreenIntent()) {
                    SharedPreferences prefs = getSharedPreferences("speedy_call_prefs", MODE_PRIVATE);
                    if (!prefs.getBoolean("asked_fsi_perm", false)) {
                        prefs.edit().putBoolean("asked_fsi_perm", true).apply();
                        new AlertDialog.Builder(MainActivity.this)
                                .setTitle("पूर्ण-स्क्रीन कॉल परवानगी")
                                .setMessage("WhatsApp सारखा थेट स्क्रीनवर कॉल दिसण्यासाठी कृपया पुढील स्क्रीनवर 'Allow' चालू करा.")
                                .setPositiveButton("परवानगी द्या", (d, w) -> {
                                    try {
                                        Intent intent = new Intent(Settings.ACTION_MANAGE_APP_USE_FULL_SCREEN_INTENT,
                                                Uri.parse("package:" + getPackageName()));
                                        startActivity(intent);
                                    } catch (Exception ignored) {}
                                })
                                .setNegativeButton("नंतर", null)
                                .show();
                    }
                }
            } catch (Exception ignored) {}
        }
    }

    private void startCallBackgroundService() {
        try {
            Intent svcIntent = new Intent(MainActivity.this, CallListenerService.class);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                startForegroundService(svcIntent);
            } else {
                startService(svcIntent);
            }
        } catch (Exception ignored) {}
    }

    public class CallNotificationBridge {
        @JavascriptInterface
        public void setActiveCallWatch(final String orderId, final String role) {
            try {
                SharedPreferences prefs = getSharedPreferences("speedy_call_prefs", MODE_PRIVATE);
                prefs.edit()
                        .putString("active_order_id", orderId != null ? orderId : "")
                        .putString("active_role", role != null ? role : "")
                        .apply();
                startCallBackgroundService();
            } catch (Exception ignored) {}
        }
        @JavascriptInterface
        public void showIncomingCallNotification(final String title, final String body, final String orderId) {
            runOnUiThread(() -> {
                try {
                    NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                    if (nm == null) return;
                    Intent openIntent = new Intent(MainActivity.this, MainActivity.class);
                    openIntent.addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_NEW_TASK);
                    int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0);
                    PendingIntent fullScreenPi = PendingIntent.getActivity(MainActivity.this, 101, openIntent, flags);

                    Notification.Builder builder = (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O)
                            ? new Notification.Builder(MainActivity.this, CALL_CHANNEL_ID)
                            : new Notification.Builder(MainActivity.this);

                    builder.setSmallIcon(R.mipmap.ic_launcher)
                            .setContentTitle(title != null ? title : "SpeedyHome Incoming Call")
                            .setContentText(body != null ? body : "Tap to answer masked voice call")
                            .setPriority(Notification.PRIORITY_MAX)
                            .setCategory(Notification.CATEGORY_CALL)
                            .setOngoing(true)
                            .setAutoCancel(true)
                            .setContentIntent(fullScreenPi)
                            .setFullScreenIntent(fullScreenPi, true);

                    nm.notify(CALL_NOTIFICATION_ID, builder.build());
                } catch (Exception ignored) {}
            });
        }

        @JavascriptInterface
        public void dismissIncomingCallNotification() {
            runOnUiThread(() -> {
                try {
                    NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                    if (nm != null) nm.cancel(CALL_NOTIFICATION_ID);
                } catch (Exception ignored) {}
            });
        }
    }
}
