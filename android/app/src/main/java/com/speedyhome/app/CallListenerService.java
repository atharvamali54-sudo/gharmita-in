package com.speedyhome.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.os.IBinder;

import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

public class CallListenerService extends Service {

    private static final String SERVICE_CHANNEL_ID = "speedyhome_call_service_v1";
    private static final String CALL_CHANNEL_ID = "speedyhome_incoming_calls_v1";
    private static final int SERVICE_NOTIF_ID = 9000;
    private static final int CALL_NOTIF_ID = 9001;
    private static final String FIREBASE_BASE = "https://gharkam-6c879-default-rtdb.firebaseio.com";

    private ScheduledExecutorService scheduler;
    private String lastNotifiedCallKey = "";

    @Override
    public void onCreate() {
        super.onCreate();
        createChannels();
        startForegroundCompat();
        startPolling();
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        return START_STICKY;
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public void onDestroy() {
        if (scheduler != null) {
            scheduler.shutdownNow();
        }
        super.onDestroy();
    }

    private void createChannels() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return;

            NotificationChannel svcCh = new NotificationChannel(
                    SERVICE_CHANNEL_ID,
                    "SpeedyHome Call Ready",
                    NotificationManager.IMPORTANCE_LOW
            );
            svcCh.setDescription("Keeps masked voice call alerts ready");
            nm.createNotificationChannel(svcCh);

            NotificationChannel callCh = new NotificationChannel(
                    CALL_CHANNEL_ID,
                    "Incoming Voice Calls",
                    NotificationManager.IMPORTANCE_HIGH
            );
            callCh.setDescription("WhatsApp-style incoming masked voice call alerts");
            callCh.enableVibration(true);
            callCh.setVibrationPattern(new long[]{0, 500, 250, 500, 250, 500});
            callCh.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            Uri ringtoneUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE);
            AudioAttributes attrs = new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_NOTIFICATION_RINGTONE)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                    .build();
            callCh.setSound(ringtoneUri, attrs);
            nm.createNotificationChannel(callCh);
        }
    }

    private void startForegroundCompat() {
        Intent openIntent = new Intent(this, MainActivity.class);
        int piFlags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0);
        PendingIntent pi = PendingIntent.getActivity(this, 100, openIntent, piFlags);

        Notification.Builder builder = (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O)
                ? new Notification.Builder(this, SERVICE_CHANNEL_ID)
                : new Notification.Builder(this);

        Notification notif = builder
                .setSmallIcon(R.mipmap.ic_launcher)
                .setContentTitle("SpeedyHome Voice Call Ready")
                .setContentText("सक्रिय ऑर्डरसाठी इनकमिंग कॉल अलर्ट चालू आहे")
                .setContentIntent(pi)
                .setOngoing(true)
                .build();

        if (Build.VERSION.SDK_INT >= 34) {
            startForeground(SERVICE_NOTIF_ID, notif, android.content.pm.ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC);
        } else {
            startForeground(SERVICE_NOTIF_ID, notif);
        }
    }

    private void startPolling() {
        scheduler = Executors.newSingleThreadScheduledExecutor();
        scheduler.scheduleWithFixedDelay(() -> {
            try {
                SharedPreferences prefs = getSharedPreferences("speedy_call_prefs", MODE_PRIVATE);
                String orderId = prefs.getString("active_order_id", "");
                String myRole = prefs.getString("active_role", "");
                if (orderId == null || orderId.isEmpty() || myRole == null || myRole.isEmpty()) {
                    return;
                }

                URL url = new URL(FIREBASE_BASE + "/orders/" + orderId + "/webrtcCall.json");
                HttpURLConnection conn = (HttpURLConnection) url.openConnection();
                conn.setConnectTimeout(4000);
                conn.setReadTimeout(4000);
                conn.setRequestMethod("GET");

                if (conn.getResponseCode() == 200) {
                    BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream()));
                    StringBuilder sb = new StringBuilder();
                    String line;
                    while ((line = br.readLine()) != null) sb.append(line);
                    br.close();

                    String body = sb.toString().trim();
                    if (body.isEmpty() || "null".equals(body)) return;

                    JSONObject obj = new JSONObject(body);
                    String status = obj.optString("status", "");
                    String callerRole = obj.optString("callerRole", "");
                    String createdAt = obj.optString("createdAt", "");
                    String callKey = orderId + "_" + createdAt;

                    if ("ringing".equals(status) && !myRole.equals(callerRole) && !callKey.equals(lastNotifiedCallKey)) {
                        lastNotifiedCallKey = callKey;
                        String peerLabel = "customer".equals(callerRole) ? "ग्राहक (Customer)" : "कारागीर (Partner)";
                        fireFullScreenCallNotification("📞 इनकमिंग कॉल: " + peerLabel, "SpeedyHome मास्क व्हॉइस कॉल • उचलण्यासाठी टॅप करा");
                    } else if ("ended".equals(status) || "rejected".equals(status) || "answered".equals(status)) {
                        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
                        if (nm != null) nm.cancel(CALL_NOTIF_ID);
                    }
                }
                conn.disconnect();
            } catch (Exception ignored) {}
        }, 2, 3, TimeUnit.SECONDS);
    }

    private void fireFullScreenCallNotification(String title, String body) {
        try {
            NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return;

            Intent fullIntent = new Intent(this, MainActivity.class);
            fullIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            int flags = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M ? PendingIntent.FLAG_IMMUTABLE : 0);
            PendingIntent fullPi = PendingIntent.getActivity(this, 101, fullIntent, flags);

            Notification.Builder builder = (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O)
                    ? new Notification.Builder(this, CALL_CHANNEL_ID)
                    : new Notification.Builder(this);

            builder.setSmallIcon(R.mipmap.ic_launcher)
                    .setContentTitle(title)
                    .setContentText(body)
                    .setPriority(Notification.PRIORITY_MAX)
                    .setCategory(Notification.CATEGORY_CALL)
                    .setOngoing(true)
                    .setAutoCancel(true)
                    .setContentIntent(fullPi)
                    .setFullScreenIntent(fullPi, true);

            nm.notify(CALL_NOTIF_ID, builder.build());

            // Also launch MainActivity directly if allowed
            startActivity(fullIntent);
        } catch (Exception ignored) {}
    }
}
