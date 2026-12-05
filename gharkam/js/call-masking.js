/**
 * SpeedyHome - In-App Masked Voice Call (WebRTC) + Screen Privacy
 * Uses Firebase Realtime Database (calls/{orderId}) for WebRTC SDP & ICE signaling.
 * Real phone numbers are never exposed in device call logs.
 */

const SpeedyHomeCallMasking = (function () {
    const ICE_SERVERS = {
        iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:stun1.l.google.com:19302' }
        ]
    };

    let pc = null;
    let localStream = null;
    let activeCallOrderId = null;
    let activeRole = null; // 'customer' | 'worker'
    let activeFallbackNumber = '';
    let activePeerName = 'Verified User';
    let callTimerInterval = null;
    let callSeconds = 0;
    let isMuted = false;
    let listeningOrderId = null;
    let callRefListener = null;
    let iceListener = null;
    let ringtoneInterval = null;

    function maskDisplayNumber(phoneNumber) {
        if (!phoneNumber) return 'Not available';
        const cleaned = String(phoneNumber).replace(/\D/g, '');
        if (cleaned.length < 4) return phoneNumber;
        const lastDigits = cleaned.slice(-3);
        return `+91 ••••• ••${lastDigits}`;
    }

    function dialRealPhoneCall(realNumber) {
        if (!realNumber) {
            alert('फोन नंबर उपलब्ध नाही.');
            return;
        }
        const cleaned = String(realNumber).replace(/[^\d+]/g, '');
        const targetUri = cleaned.startsWith('+') ? `tel:${cleaned}` : `tel:+91${cleaned.slice(-10)}`;
        window.location.href = targetUri;
    }

    function ensureCallOverlayDOM() {
        if (document.getElementById('speedyWebRtcCallOverlay')) return;
        const wrapper = document.createElement('div');
        wrapper.innerHTML = `
            <div id="speedyWebRtcCallOverlay" class="hidden fixed inset-0 z-[10100] bg-slate-950/90 backdrop-blur-md flex-col items-center justify-between p-6 text-white select-none">
                <div class="w-full max-w-sm flex items-center justify-between pt-2">
                    <span class="inline-flex items-center gap-1.5 text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3 py-1 rounded-full">
                        <i class="fa-solid fa-shield-halved"></i> Masked WebRTC Call
                    </span>
                    <span id="speedyRtcCallTimer" class="font-mono text-xs font-bold text-slate-300">00:00</span>
                </div>

                <div class="flex flex-col items-center text-center space-y-4 my-auto">
                    <div class="relative">
                        <div class="w-28 h-28 rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-4xl font-black shadow-2xl border-4 border-white/20">
                            <i class="fa-solid fa-user"></i>
                        </div>
                        <span id="speedyRtcPulseRing" class="absolute inset-0 rounded-full border-2 border-emerald-400 animate-ping opacity-40"></span>
                    </div>
                    <div class="space-y-1">
                        <h3 id="speedyRtcPeerName" class="text-xl font-black tracking-tight">Verified Partner</h3>
                        <p id="speedyRtcStatusText" class="text-xs font-semibold text-emerald-300">कॉल जोडला जात आहे...</p>
                        <p class="text-[11px] text-slate-400">🔒 तुमचा मोबाईल नंबर पूर्णपणे गोपनीय आहे</p>
                    </div>
                </div>

                <div class="w-full max-w-sm space-y-4 pb-4">
                    <div id="speedyRtcIncomingActions" class="hidden grid grid-cols-2 gap-4">
                        <button type="button" id="speedyRtcRejectBtn" class="py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-black text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer">
                            <i class="fa-solid fa-phone-slash"></i> नकार द्या
                        </button>
                        <button type="button" id="speedyRtcAcceptBtn" class="py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm shadow-lg flex items-center justify-center gap-2 cursor-pointer animate-pulse">
                            <i class="fa-solid fa-phone"></i> कॉल उचला
                        </button>
                    </div>

                    <div id="speedyRtcActiveActions" class="flex items-center justify-center gap-5">
                        <button type="button" id="speedyRtcMuteBtn" class="w-14 h-14 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center text-lg transition cursor-pointer" title="Mute / Unmute">
                            <i class="fa-solid fa-microphone"></i>
                        </button>
                        <button type="button" id="speedyRtcHangupBtn" class="w-16 h-16 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center text-xl shadow-xl shadow-rose-600/30 transition cursor-pointer" title="End Call">
                            <i class="fa-solid fa-phone-slash"></i>
                        </button>
                        <button type="button" id="speedyRtcFallbackBtn" class="w-14 h-14 rounded-full bg-white/15 hover:bg-white/25 text-amber-300 flex items-center justify-center text-lg transition cursor-pointer" title="Direct Phone Fallback">
                            <i class="fa-solid fa-phone-volume"></i>
                        </button>
                    </div>
                </div>
                <audio id="speedyRemoteAudio" autoplay playsinline class="hidden"></audio>
            </div>
        `;
        document.body.appendChild(wrapper.firstElementChild);

        document.getElementById('speedyRtcMuteBtn').onclick = toggleMute;
        document.getElementById('speedyRtcHangupBtn').onclick = () => endCall(true);
        document.getElementById('speedyRtcRejectBtn').onclick = () => rejectIncomingCall();
        document.getElementById('speedyRtcFallbackBtn').onclick = () => {
            const num = activeFallbackNumber;
            endCall(true);
            if (num) dialRealPhoneCall(num);
        };
    }

    function playRingtoneBeep() {
        stopRingtoneBeep();
        dismissIncomingCallNotification();
        const beep = () => {
            try {
                const Ctx = window.AudioContext || window.webkitAudioContext;
                if (!Ctx) return;
                const ctx = new Ctx();
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.value = 520;
                gain.gain.value = 0.08;
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start();
                setTimeout(() => { osc.stop(); ctx.close().catch(() => {}); }, 280);
            } catch (e) {}
        };
        beep();
        ringtoneInterval = setInterval(beep, 1800);
    }

    function stopRingtoneBeep() {
        if (ringtoneInterval) {
            clearInterval(ringtoneInterval);
            ringtoneInterval = null;
        }
    }

    function startCallTimer() {
        stopCallTimer();
        callSeconds = 0;
        const timerEl = document.getElementById('speedyRtcCallTimer');
        callTimerInterval = setInterval(() => {
            callSeconds++;
            const mm = String(Math.floor(callSeconds / 60)).padStart(2, '0');
            const ss = String(callSeconds % 60).padStart(2, '0');
            if (timerEl) timerEl.innerText = `${mm}:${ss}`;
        }, 1000);
    }

    function stopCallTimer() {
        if (callTimerInterval) {
            clearInterval(callTimerInterval);
            callTimerInterval = null;
        }
    }

    function toggleMute() {
        if (!localStream) return;
        isMuted = !isMuted;
        localStream.getAudioTracks().forEach(t => { t.enabled = !isMuted; });
        const btn = document.getElementById('speedyRtcMuteBtn');
        if (btn) {
            btn.innerHTML = isMuted ? '<i class="fa-solid fa-microphone-slash text-rose-400"></i>' : '<i class="fa-solid fa-microphone"></i>';
            btn.classList.toggle('bg-rose-500/30', isMuted);
        }
    }

    function showOverlay(peerName, statusText, isIncoming) {
        ensureCallOverlayDOM();
        const ov = document.getElementById('speedyWebRtcCallOverlay');
        const nameEl = document.getElementById('speedyRtcPeerName');
        const stEl = document.getElementById('speedyRtcStatusText');
        const incEl = document.getElementById('speedyRtcIncomingActions');
        const actEl = document.getElementById('speedyRtcActiveActions');
        const timerEl = document.getElementById('speedyRtcCallTimer');

        if (nameEl) nameEl.innerText = peerName || 'Verified Partner';
        if (stEl) stEl.innerText = statusText || 'Connecting...';
        if (timerEl) timerEl.innerText = '00:00';

        if (incEl && actEl) {
            if (isIncoming) {
                incEl.classList.remove('hidden');
                incEl.classList.add('grid');
                actEl.classList.add('hidden');
            } else {
                incEl.classList.add('hidden');
                incEl.classList.remove('grid');
                actEl.classList.remove('hidden');
            }
        }
        if (ov) {
            ov.classList.remove('hidden');
            ov.classList.add('flex');
        }
    }

    function requestCallPermissionsUpfront() {
        try {
            if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
                Notification.requestPermission().catch(() => {});
            }
        } catch (e) {}
    }

    function triggerIncomingCallNotification(peerLabel, orderId) {
        const title = `📞 इनकमिंग कॉल: ${peerLabel}`;
        const body = 'SpeedyHome मास्क व्हॉइस कॉल • उचलण्यासाठी टॅप करा';
        try {
            if (window.SpeedyHomeCallBridge && typeof window.SpeedyHomeCallBridge.showIncomingCallNotification === 'function') {
                window.SpeedyHomeCallBridge.showIncomingCallNotification(title, body, String(orderId || ''));
            }
        } catch (e) {}
        try {
            if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
                navigator.serviceWorker.controller.postMessage({
                    type: 'SHOW_NOTIFICATION',
                    title: title,
                    options: {
                        body: body,
                        tag: 'speedyhome-incoming-call',
                        renotify: true,
                        requireInteraction: true,
                        vibrate: [500, 250, 500, 250, 500],
                        data: { orderId: orderId, isCall: true, url: window.location.href },
                        actions: [
                            { action: 'accept_call', title: '🟢 कॉल उचला' },
                            { action: 'reject_call', title: '🔴 नकार द्या' }
                        ]
                    }
                });
            } else if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
                const n = new Notification(title, { body: body, tag: 'speedyhome-incoming-call', requireInteraction: true });
                n.onclick = () => { window.focus(); n.close(); };
            }
        } catch (e) {}
    }

    function dismissIncomingCallNotification() {
        try {
            if (window.SpeedyHomeCallBridge && typeof window.SpeedyHomeCallBridge.dismissIncomingCallNotification === 'function') {
                window.SpeedyHomeCallBridge.dismissIncomingCallNotification();
            }
        } catch (e) {}
    }

    function cleanupPeer() {
        stopRingtoneBeep();
        stopCallTimer();
        isMuted = false;
        if (iceListener && activeCallOrderId && typeof database !== 'undefined') {
            database.ref(`orders/${activeCallOrderId}/webrtcCall/candidates`).off('child_added', iceListener);
            iceListener = null;
        }
        if (pc) {
            try { pc.close(); } catch (e) {}
            pc = null;
        }
        if (localStream) {
            localStream.getTracks().forEach(t => { try { t.stop(); } catch (e) {} });
            localStream = null;
        }
        const ov = document.getElementById('speedyWebRtcCallOverlay');
        if (ov) {
            ov.classList.add('hidden');
            ov.classList.remove('flex');
        }
        activeCallOrderId = null;
    }

    async function endCall(updateDb) {
        const oid = activeCallOrderId;
        cleanupPeer();
        if (updateDb && oid && typeof database !== 'undefined') {
            try {
                await database.ref(`orders/${oid}/webrtcCall`).update({
                    status: 'ended',
                    endedAt: firebase.database.ServerValue.TIMESTAMP
                });
            } catch (e) {}
        }
    }

    async function rejectIncomingCall() {
        const oid = activeCallOrderId;
        cleanupPeer();
        if (oid && typeof database !== 'undefined') {
            try {
                await database.ref(`orders/${oid}/webrtcCall`).update({
                    status: 'rejected',
                    endedAt: firebase.database.ServerValue.TIMESTAMP
                });
            } catch (e) {}
        }
    }

    function createPeerConnection(orderId, myRole) {
        const conn = new RTCPeerConnection(ICE_SERVERS);
        conn.ontrack = (event) => {
            const remoteAudio = document.getElementById('speedyRemoteAudio');
            if (remoteAudio && event.streams && event.streams[0]) {
                remoteAudio.srcObject = event.streams[0];
                remoteAudio.play().catch(() => {});
            }
        };
        conn.onicecandidate = (event) => {
            if (event.candidate && typeof database !== 'undefined') {
                database.ref(`orders/${orderId}/webrtcCall/candidates`).push({
                    from: myRole,
                    candidate: event.candidate.toJSON()
                });
            }
        };
        conn.onconnectionstatechange = () => {
            const stEl = document.getElementById('speedyRtcStatusText');
            if (conn.connectionState === 'connected') {
                stopRingtoneBeep();
                if (stEl) stEl.innerText = '🔊 कॉल चालू आहे (Connected)';
                startCallTimer();
            } else if (conn.connectionState === 'disconnected' || conn.connectionState === 'failed' || conn.connectionState === 'closed') {
                endCall(false);
            }
        };
        return conn;
    }

    async function startMaskedVoiceCall(orderId, callerRole, peerName, fallbackNumber) {
        if (!orderId || typeof database === 'undefined') {
            if (fallbackNumber) dialRealPhoneCall(fallbackNumber);
            return;
        }
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof RTCPeerConnection === 'undefined') {
            if (fallbackNumber) dialRealPhoneCall(fallbackNumber);
            else alert('तुमच्या ब्राउझरमध्ये WebRTC व्हॉइस कॉल सपोर्ट उपलब्ध नाही.');
            return;
        }

        cleanupPeer();
        activeCallOrderId = orderId;
        activeRole = callerRole;
        activePeerName = peerName || 'Verified User';
        activeFallbackNumber = fallbackNumber || '';

        showOverlay(activePeerName, 'मायक्रोफोन तपासत आहे...', false);

        try {
            localStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
        } catch (err) {
            cleanupPeer();
            if (fallbackNumber && confirm('मायक्रोफोन परवानगी मिळाली नाही. थेट फोन कॉल करायचा का?')) {
                dialRealPhoneCall(fallbackNumber);
            }
            return;
        }

        const stEl = document.getElementById('speedyRtcStatusText');
        if (stEl) stEl.innerText = '🔔 रिंग वाजत आहे (Ringing)...';

        pc = createPeerConnection(orderId, callerRole);
        localStream.getTracks().forEach(track => pc.addTrack(track, localStream));

        const callRef = database.ref(`orders/${orderId}/webrtcCall`);
        await callRef.remove().catch(() => {});

        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);

        await callRef.set({
            orderId: orderId,
            callerRole: callerRole,
            callerName: callerRole === 'customer' ? 'Customer' : 'SpeedyHome Partner',
            status: 'ringing',
            offer: { type: offer.type, sdp: offer.sdp },
            createdAt: firebase.database.ServerValue.TIMESTAMP
        });

        listenForIncomingCalls(orderId, callerRole);

        // Attach ICE candidates from the callee
        iceListener = callRef.child('candidates').on('child_added', async (snap) => {
            const val = snap.val();
            if (val && val.from !== callerRole && val.candidate && pc) {
                try { await pc.addIceCandidate(new RTCIceCandidate(val.candidate)); } catch (e) {}
            }
        });
    }

    async function acceptIncomingCall(orderId, myRole, callData) {
        stopRingtoneBeep();
        const incEl = document.getElementById('speedyRtcIncomingActions');
        const actEl = document.getElementById('speedyRtcActiveActions');
        const stEl = document.getElementById('speedyRtcStatusText');
        if (incEl) { incEl.classList.add('hidden'); incEl.classList.remove('grid'); }
        if (actEl) actEl.classList.remove('hidden');
        if (stEl) stEl.innerText = 'जोडले जात आहे...';

        try {
            localStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
        } catch (err) {
            alert('मायक्रोफोन परवानगी आवश्यक आहे.');
            rejectIncomingCall();
            return;
        }

        pc = createPeerConnection(orderId, myRole);
        localStream.getTracks().forEach(track => pc.addTrack(track, localStream));

        await pc.setRemoteDescription(new RTCSessionDescription(callData.offer));
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);

        const callRef = database.ref(`orders/${orderId}/webrtcCall`);
        await callRef.update({
            status: 'answered',
            answer: { type: answer.type, sdp: answer.sdp },
            answeredAt: firebase.database.ServerValue.TIMESTAMP
        });

        iceListener = callRef.child('candidates').on('child_added', async (snap) => {
            const val = snap.val();
            if (val && val.from !== myRole && val.candidate && pc) {
                try { await pc.addIceCandidate(new RTCIceCandidate(val.candidate)); } catch (e) {}
            }
        });
    }

    function listenForIncomingCalls(orderId, myRole) {
        if (!orderId || typeof database === 'undefined') return;
        requestCallPermissionsUpfront();
        try { if (window.SpeedyHomeCallBridge && window.SpeedyHomeCallBridge.setActiveCallWatch) { window.SpeedyHomeCallBridge.setActiveCallWatch(String(orderId), String(myRole)); } } catch (e) {}
        if (listeningOrderId === orderId && callRefListener) return;

        if (listeningOrderId && callRefListener) {
            database.ref(`orders/${listeningOrderId}/webrtcCall`).off('value', callRefListener);
        }
        listeningOrderId = orderId;

        const callRef = database.ref(`orders/${orderId}/webrtcCall`);
        callRefListener = callRef.on('value', async (snap) => {
            const data = snap.val();
            if (!data) return;

            // Incoming call for me
            if (data.status === 'ringing' && data.callerRole !== myRole && data.offer && !pc) {
                activeCallOrderId = orderId;
                activeRole = myRole;
                const peerLabel = data.callerRole === 'customer' ? 'ग्राहक (Customer)' : 'कारागीर (Partner)';
                showOverlay(peerLabel, '📞 इनकमिंग मास्क व्हॉइस कॉल...', true);
                playRingtoneBeep();
                triggerIncomingCallNotification(peerLabel, orderId);
                const acceptBtn = document.getElementById('speedyRtcAcceptBtn');
                if (acceptBtn) {
                    acceptBtn.onclick = () => acceptIncomingCall(orderId, myRole, data);
                }
                return;
            }

            // Caller receives answer from callee
            if (data.status === 'answered' && data.callerRole === myRole && data.answer && pc && !pc.currentRemoteDescription) {
                try {
                    await pc.setRemoteDescription(new RTCSessionDescription(data.answer));
                } catch (e) {}
                return;
            }

            // Remote hung up or rejected
            if ((data.status === 'ended' || data.status === 'rejected') && activeCallOrderId === orderId) {
                cleanupPeer();
                if (typeof window.showSpeedyToast === 'function') {
                    window.showSpeedyToast(data.status === 'rejected' ? '📵 कॉल नाकारला गेला.' : '📵 कॉल समाप्त झाला.', 'info');
                }
            }
        });
    }


    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
        navigator.serviceWorker.addEventListener('message', (event) => {
            if (event.data && event.data.type === 'CALL_ACTION') {
                if (event.data.action === 'accept_call') {
                    const btn = document.getElementById('speedyRtcAcceptBtn');
                    if (btn) btn.click();
                } else if (event.data.action === 'reject_call') {
                    rejectIncomingCall();
                }
            }
        });
    }

    return {
        maskDisplayNumber,
        dialRealPhoneCall,
        startMaskedVoiceCall,
        listenForIncomingCalls,
        endCall
    };
})();

const GharBandhuCallMasking = SpeedyHomeCallMasking;
window.SpeedyHomeCallMasking = SpeedyHomeCallMasking;
window.GharBandhuCallMasking = GharBandhuCallMasking;

function initiateDirectCall(realNumber, personName) {
    SpeedyHomeCallMasking.dialRealPhoneCall(realNumber, personName);
}
