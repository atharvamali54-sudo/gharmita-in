// Security: Strict HTML escaping against Stored XSS
function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

async function computeSha256(text) {
    const enc = new TextEncoder().encode(text);
    const buf = await crypto.subtle.digest('SHA-256', enc);
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

const EMAILJS_PUBLIC_KEY = 'PfAaODZ_GPiBPHvOi';
const EMAILJS_SERVICE_ID = 'service_lst67g7';
const EMAILJS_TEMPLATE_ID = 'template_ope5xzi';

if (window.emailjs) {
    try { emailjs.init(EMAILJS_PUBLIC_KEY); } catch(e) {}
}

let currentCompletingOrderId = null;
let isDutyOn = false;
let allOrdersData = null;
let currentWorkerUid = null;
let currentWorkerService = "Cleaning"; 
let activeChatOrderId = null;
let activeChatListener = null;
let locationWatchId = null;
let locationSharingOrderId = null;
let earningsChartInstance = null;
let workerTripMap = null;
let workerTripMarker = null;
let workerTripCustomerMarker = null;
let workerTripRouteLine = null;
let workerTripPath = null;
let workerTripPathPoints = [];
let workerTripLastLocation = null;
let workerTripMapOrderId = null;
let currentWorkerVerificationStatus = 'pending'; // 'pending' | 'approved' | 'rejected'
let currentWorkerRejectReason = '';
let currentWorkerAadharPhoto = null;
let reuploadAadharBase64 = null;

// Pune Area Coordinates for delivery routing
const PUNE_AREA_COORDINATES = {
    "Kothrud": { lat: 18.5074, lng: 73.8077 },
    "Baner": { lat: 18.5590, lng: 73.7868 },
    "Wakad": { lat: 18.5987, lng: 73.7661 },
    "Hinjawadi": { lat: 18.5913, lng: 73.7389 },
    "Viman Nagar": { lat: 18.5679, lng: 73.9143 },
    "Kharadi": { lat: 18.5516, lng: 73.9348 },
    "Hadapsar": { lat: 18.5089, lng: 73.9259 },
    "Aundh": { lat: 18.5626, lng: 73.8087 },
    "Shivajinagar": { lat: 18.5314, lng: 73.8446 },
    "Pimpri": { lat: 18.6279, lng: 73.8009 },
    "Chinchwad": { lat: 18.6298, lng: 73.7823 },
    "Bhosari": { lat: 18.6247, lng: 73.8504 },
    "Nigdi": { lat: 18.6529, lng: 73.7674 },
    "Sangvi": { lat: 18.5772, lng: 73.8156 },
    "Pashan": { lat: 18.5414, lng: 73.7929 },
    "Bavdhan": { lat: 18.5158, lng: 73.7819 },
    "Warje": { lat: 18.4795, lng: 73.7992 },
    "Sinhagad Road": { lat: 18.4735, lng: 73.8228 },
    "Dhankawadi": { lat: 18.4682, lng: 73.8519 },
    "Katraj": { lat: 18.4575, lng: 73.8677 },
    "Bibwewadi": { lat: 18.4692, lng: 73.8617 },
    "Kondhwa": { lat: 18.4695, lng: 73.8890 },
    "Undri": { lat: 18.4552, lng: 73.9080 },
    "Pisoli": { lat: 18.4414, lng: 73.9174 },
    "Handewadi": { lat: 18.4746, lng: 73.9367 },
    "Wanowrie": { lat: 18.4905, lng: 73.8966 },
    "Camp": { lat: 18.5133, lng: 73.8785 },
    "Koregaon Park": { lat: 18.5362, lng: 73.8940 },
    "Kalyani Nagar": { lat: 18.5482, lng: 73.9038 },
    "Yerawada": { lat: 18.5529, lng: 73.8797 },
    "Vishrantwadi": { lat: 18.5683, lng: 73.8763 },
    "Dhanori": { lat: 18.5867, lng: 73.8856 },
    "Lohegaon": { lat: 18.5997, lng: 73.9268 },
    "Wagholi": { lat: 18.5808, lng: 73.9787 },
    "Chandan Nagar": { lat: 18.5539, lng: 73.9272 },
    "Kharadi IT Park": { lat: 18.5516, lng: 73.9348 },
    "Magarpatta": { lat: 18.5167, lng: 73.9287 },
    "Fatima Nagar": { lat: 18.5029, lng: 73.8988 },
    "Salunke Vihar": { lat: 18.4789, lng: 73.8943 },
    "NIBM": { lat: 18.4770, lng: 73.8989 },
    "Mohammed Wadi": { lat: 18.4754, lng: 73.9152 },
    "Market Yard": { lat: 18.4877, lng: 73.8647 },
    "Swargate": { lat: 18.5018, lng: 73.8636 },
    "Deccan": { lat: 18.5173, lng: 73.8415 },
    "FC Road": { lat: 18.5246, lng: 73.8415 },
    "JM Road": { lat: 18.5284, lng: 73.8465 },
    "Model Colony": { lat: 18.5342, lng: 73.8344 },
    "Senapati Bapat Road": { lat: 18.5312, lng: 73.8298 },
    "Law College Road": { lat: 18.5165, lng: 73.8302 },
    "Karve Nagar": { lat: 18.4912, lng: 73.8189 },
    "Balewadi": { lat: 18.5772, lng: 73.7717 },
    "Mahalunge": { lat: 18.5685, lng: 73.7483 },
    "Pimple Saudagar": { lat: 18.5987, lng: 73.7978 },
    "Pimple Gurav": { lat: 18.5833, lng: 73.8143 },
    "Tathawade": { lat: 18.6186, lng: 73.7513 },
    "Punawale": { lat: 18.6291, lng: 73.7428 },
    "Ravet": { lat: 18.6473, lng: 73.7381 },
    "Moshi": { lat: 18.6732, lng: 73.8504 }
};

function calculateDistanceKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c * 1.3;
}

function formatDistance(distKm) {
    if (!Number.isFinite(distKm) || distKm <= 0) return "--";
    if (distKm < 1) {
        return Math.round(distKm * 1000) + " मी";
    }
    return distKm.toFixed(1) + " किमी";
}

function calculateEtaMinutes(distKm) {
    if (!Number.isFinite(distKm) || distKm <= 0) return 1;
    const speedKmPerHour = 22;
    return Math.max(1, Math.round((distKm / speedKmPerHour) * 60) + 1);
}

function getCustomerCoordinates(order) {
    if (!order) return { lat: 18.5204, lng: 73.8567 };
    if (order.customerLocation && Number.isFinite(Number(order.customerLocation.lat)) && Number.isFinite(Number(order.customerLocation.lng))) {
        return { lat: Number(order.customerLocation.lat), lng: Number(order.customerLocation.lng) };
    }
    if (Number.isFinite(Number(order.customerLat)) && Number.isFinite(Number(order.customerLng))) {
        return { lat: Number(order.customerLat), lng: Number(order.customerLng) };
    }
    if (order.area && PUNE_AREA_COORDINATES[order.area]) {
        return PUNE_AREA_COORDINATES[order.area];
    }
    return { lat: 18.5204, lng: 73.8567 };
}

// =========================================================
// SpeedyHome Loud Delivery Alert Sound & Vibration System
// =========================================================
let audioCtx = null;
let orderAlertInterval = null;
let isAlertRinging = false;
let currentAlertOrderId = null;

function getAudioContext() {
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
            audioCtx = new AudioContextClass();
        }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
    }
    return audioCtx;
}

// Ensure audio context unlocks on any user touch or click
['click', 'touchstart', 'keydown'].forEach(evtName => {
    document.addEventListener(evtName, () => {
        getAudioContext();
    }, { once: false, passive: true });
});

function playLoudDeliveryChime() {
    try {
        const ctx = getAudioContext();
        if (!ctx) return;

        const now = ctx.currentTime;
        // SpeedyHome loud delivery notification chord
        const notes = [
            { freq: 784, start: 0.00, dur: 0.12 },     // G5
            { freq: 988, start: 0.13, dur: 0.12 },     // B5
            { freq: 1175, start: 0.26, dur: 0.15 },    // D6
            { freq: 1568, start: 0.42, dur: 0.26 },    // G6
            { freq: 1175, start: 0.72, dur: 0.13 },    // D6
            { freq: 1568, start: 0.86, dur: 0.36 }     // G6
        ];

        notes.forEach(n => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.setValueAtTime(n.freq, now + n.start);

            gain.gain.setValueAtTime(0.001, now + n.start);
            gain.gain.exponentialRampToValueAtTime(0.95, now + n.start + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now + n.start);
            osc.stop(now + n.start + n.dur + 0.05);
        });

        // Mobile Vibration
        if (navigator.vibrate) {
            navigator.vibrate([350, 150, 350, 150, 500]);
        }
    } catch (err) {
        console.warn("Loud chime error:", err);
    }
}

function startOrderAlert(orderId, orderDetails) {
    if (isAlertRinging && currentAlertOrderId === orderId) return;

    isAlertRinging = true;
    currentAlertOrderId = orderId;

    const alertModal = document.getElementById('incomingOrderAlertModal');
    const alertSub = document.getElementById('incomingOrderAlertSub');
    if (alertModal) {
        if (alertSub && orderDetails) {
            const budgetVal = (orderDetails.budget || '₹500').replace('₹', '');
            const hasVoice = (orderDetails.voiceNoteUrl || orderDetails.hasVoiceNote) ? ' • 🎙️ व्हॉइस मेसेज' : '';
            alertSub.innerText = `${orderDetails.service || 'नवीन काम'} • ₹${budgetVal} • ${orderDetails.area || 'Pune'}${hasVoice}`;
        }
        alertModal.classList.remove('hidden');
    }

    // Trigger OS-level system push notification (Sound + Vibration on lockscreen/background)
    if ((window.SpeedyHomePush || window.GharBandhuPush) && typeof (window.SpeedyHomePush || window.GharBandhuPush).showSystemNotification === 'function') {
        const srv = (orderDetails && orderDetails.service) ? orderDetails.service : 'नवीन काम';
        const cost = (orderDetails && orderDetails.budget) ? orderDetails.budget : '₹500';
        const loc = (orderDetails && orderDetails.area) ? orderDetails.area : 'पुणे';
        (window.SpeedyHomePush || window.GharBandhuPush).showSystemNotification({
            title: `⚡ नवीन ऑर्डर उपलब्ध: ${srv} (${cost})`,
            body: `पत्ता: ${loc}. त्वरित स्वीकारा आणि आजच कमाई सुरू करा!`,
            url: 'worker.html',
            tag: 'order-alert-' + (orderId || 'new')
        });
    }

    playLoudDeliveryChime();

    if (orderAlertInterval) clearInterval(orderAlertInterval);
    orderAlertInterval = setInterval(() => {
        if (!isAlertRinging) {
            clearInterval(orderAlertInterval);
            orderAlertInterval = null;
            return;
        }
        playLoudDeliveryChime();
    }, 1600);
}

function stopOrderAlert() {
    isAlertRinging = false;
    currentAlertOrderId = null;
    if (orderAlertInterval) {
        clearInterval(orderAlertInterval);
        orderAlertInterval = null;
    }
    const alertModal = document.getElementById('incomingOrderAlertModal');
    if (alertModal) {
        alertModal.classList.add('hidden');
    }
    if (navigator.vibrate) {
        try { navigator.vibrate(0); } catch(e) {}
    }
}

function stopOrderAlertSoundOnly() {
    if (orderAlertInterval) {
        clearInterval(orderAlertInterval);
        orderAlertInterval = null;
    }
    isAlertRinging = false;
    if (navigator.vibrate) {
        try { navigator.vibrate(0); } catch(e) {}
    }
}

function acceptCurrentActiveOffer() {
    if (currentAlertOrderId) {
        acceptOrder(currentAlertOrderId);
    }
}

function testOrderAlertSound() {
    getAudioContext();
    playLoudDeliveryChime();
    alert("🔔 रिंगटोन आणि व्हायब्रेशन यशस्वीरीत्या टेस्ट झाले! नवीन काम आल्यावर असाच मोठा आवाज वाजेल.");
}


const auth = firebase.auth();

// Dispatch policy.  Offers are reserved for one matching on-duty worker for
// 30 seconds.  Once accepted, the worker has 15 minutes to mark "On The Way".
// Server-side timestamps are preferable, but these deadlines are deliberately
// stored on the order so every open worker dashboard sees the same state.
const OFFER_WINDOW_MS = 30 * 1000;
const ON_THE_WAY_WINDOW_MS = 15 * 60 * 1000;
let dispatchTimerId = null;
let offerClaimInFlight = false;

function orderNow() {
    return Date.now();
}


function triggerWhatsAppAlertsOnOrderAccept(orderId, orderItem, workerMobile) {
    if (!orderItem) return;
    const custMobile = orderItem.customerMobile;
    const custName = orderItem.customerName || 'Customer';
    const service = orderItem.service || 'सेवा';
    const budget = orderItem.budget || '';

    const customerMsg = `*नमस्कार ${custName} जी!* 🏠\nतुमची SpeedyHome ऑर्डर यशस्वीरीत्या CONFIRMED झाली आहे!\n\n⚡ *सेवा:* ${service}\n👷 *कामगार मोबाईल:* ${workerMobile}\n💰 *रक्कम:* ${budget}\n\nकामगार लवकरच तुमच्या पत्त्यावर पोहोचेल. धन्यवाद!\n- SpeedyHome.online पुणे`;
    const workerMsg = `*नवीन काम CONFIRMED!* 🛠️\n\n⚡ *सेवा:* ${service}\n👤 *ग्राहक:* ${custName}\n📞 *मोबाईल:* ${custMobile}\n📍 *पत्ता:* ${orderItem.address}\n💰 *रक्कम:* ${budget}\n\n१५ मिनिटांच्या आत On The Way करा!\n- SpeedyHome`;

    // Queue notification event in Firebase
    queueNotification(orderId, 'whatsapp_order_accepted', {
        customerMobile: custMobile,
        workerMobile: workerMobile,
        customerMessage: customerMsg,
        workerMessage: workerMsg
    });

    // Check if background WhatsApp webhook gateway is configured in Firebase settings
    database.ref('settings/whatsapp').once('value').then(snap => {
        const cfg = snap.val();
        if (cfg && cfg.webhookUrl && cfg.enabled) {
            fetch(cfg.webhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    to: custMobile,
                    message: customerMsg,
                    apiKey: cfg.apiKey || '',
                    instanceId: cfg.instanceId || ''
                })
            }).catch(e => console.warn('WhatsApp gateway send error:', e));
        }
    }).catch(() => {});
}

function queueNotification(orderId, type, data) {
    // A Cloud Function / webhook can listen here and send the real EmailJS or
    // WhatsApp Business message.  Browser JavaScript must not contain WhatsApp
    // credentials and cannot send WhatsApp messages in the background.
    return database.ref('notificationEvents').push({
        orderId,
        type,
        data: data || {},
        createdAt: firebase.database.ServerValue.TIMESTAMP,
        status: 'pending'
    }).catch(error => console.warn('Notification event could not be queued:', error));
}

function normalizeServiceName(s) {
    if (!s) return '';
    return String(s)
        .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}⚡🚨🚰🔧🔨🧹🪚🎨❄️🔌🧱🔑🦟🌿🪟📺📦🚿]/gu, '')
        .replace(/^\/+/, '')
        .trim()
        .toLowerCase();
}

function isAreaMatching(orderArea, workerArea) {
    if (!orderArea || !workerArea) return true;
    const a1 = String(orderArea).trim().toLowerCase().replace(/,\s*pune/g, '');
    const a2 = String(workerArea).trim().toLowerCase().replace(/,\s*pune/g, '');
    return a1 === a2 || a1.includes(a2) || a2.includes(a1);
}

function isMatchingPendingOrder(order, selectedArea) {
    if (!order || order.status !== 'Pending') return false;
    const jobService = normalizeServiceName(order.service);
    const workerService = normalizeServiceName(currentWorkerService);
    const areaMatch = isAreaMatching(order.area, selectedArea);
    return areaMatch && (jobService === workerService || !jobService || !workerService);
}

function getActiveOfferForCurrentWorker() {
    if (!allOrdersData || !currentWorkerUid) return null;
    const now = orderNow();
    const entry = Object.entries(allOrdersData).find(([id, order]) => {
        return order && order.status === 'Pending' &&
               order.offerWorkerUid === currentWorkerUid &&
               Number(order.offerExpiresAt) > now;
    });
    return entry ? { orderId: entry[0], order: entry[1] } : null;
}

function declineOrder(orderId) {
    if (!orderId || !currentWorkerUid) return;
    stopOrderAlert();
    database.ref('orders/' + orderId).transaction(current => {
        if (!current || current.status !== 'Pending' || current.offerWorkerUid !== currentWorkerUid) return;
        return {
            ...current,
            offerWorkerUid: null,
            offeredAt: null,
            offerExpiresAt: null,
            offerDeclines: { ...(current.offerDeclines || {}), [currentWorkerUid]: orderNow() }
        };
    }, () => {
        claimNextOffer();
        renderJobs();
    });
}

function claimNextOffer() {
    // Only 1 order offered at a time. If worker already has an active order or an active offer, or is not approved, do not claim another!
    if (offerClaimInFlight || !isDutyOn || currentWorkerVerificationStatus !== 'approved' || !currentWorkerUid || getActiveOrderForCurrentWorker() || getActiveOfferForCurrentWorker() || !allOrdersData) return;
    const selectedArea = document.getElementById('workingAreaSelect')?.value;
    const candidate = Object.entries(allOrdersData)
        .map(([id, order]) => ({ id, order }))
        .find(({ order }) => isMatchingPendingOrder(order, selectedArea) &&
            (!order.offerExpiresAt || Number(order.offerExpiresAt) <= orderNow()));
    if (!candidate) return;

    offerClaimInFlight = true;
    database.ref('orders/' + candidate.id).transaction(order => {
        const now = orderNow();
        if (!isMatchingPendingOrder(order, selectedArea)) return;
        if (order.offerExpiresAt && Number(order.offerExpiresAt) > now) return;
        if (order.offerDeclines && Number(order.offerDeclines[currentWorkerUid]) > now - OFFER_WINDOW_MS) return;
        return {
            ...order,
            offerWorkerUid: currentWorkerUid,
            offeredAt: now,
            offerExpiresAt: now + OFFER_WINDOW_MS
        };
    }, () => {
        offerClaimInFlight = false;
        renderJobs();
    });
}

function expireCurrentOffer() {
    if (!currentWorkerUid || !allOrdersData) return;
    const now = orderNow();
    Object.entries(allOrdersData).forEach(([orderId, order]) => {
        if (order.status !== 'Pending' || order.offerWorkerUid !== currentWorkerUid || Number(order.offerExpiresAt) > now) return;
        stopOrderAlert();
        database.ref('orders/' + orderId).transaction(current => {
            if (!current || current.status !== 'Pending' || current.offerWorkerUid !== currentWorkerUid || Number(current.offerExpiresAt) > orderNow()) return;
            return {
                ...current,
                offerWorkerUid: null,
                offeredAt: null,
                offerExpiresAt: null,
                offerDeclines: { ...(current.offerDeclines || {}), [currentWorkerUid]: orderNow() }
            };
        }, () => {
            claimNextOffer();
            renderJobs();
        });
    });
}

function releaseExpiredAcceptedOrder() {
    const active = getActiveOrderForCurrentWorker();
    if (!active || active.order.status !== 'Accepted' || Number(active.order.onTheWayDeadline) > orderNow()) return;
    const orderId = active.orderId;
    database.ref('orders/' + orderId).transaction(order => {
        if (!order || order.status !== 'Accepted' || order.workerUid !== currentWorkerUid || Number(order.onTheWayDeadline) > orderNow()) return;
        return {
            ...order,
            status: 'Pending',
            workerUid: null,
            workerMobile: null,
            acceptedAt: null,
            onTheWayDeadline: null,
            offerWorkerUid: null,
            offeredAt: null,
            offerExpiresAt: null,
            reassignedAt: orderNow(),
            reassignmentReason: 'Worker did not start within 15 minutes'
        };
    }, (_, committed) => {
        if (committed) releaseActiveOrderLock(orderId);
    });
}

function updateDeadlineLabels() {
    const now = orderNow();
    document.querySelectorAll('[data-offer-expires]').forEach(el => {
        const secLeft = Math.max(0, Math.ceil((Number(el.dataset.offerExpires) - now) / 1000));
        el.textContent = `${secLeft} sec left`;
        const alertSub = document.getElementById('incomingOrderAlertSub');
        if (alertSub && currentAlertOrderId && allOrdersData?.[currentAlertOrderId]) {
            const currentItem = allOrdersData[currentAlertOrderId];
            const budgetVal = (currentItem.budget || '₹500').replace('₹', '');
            const hasVoice = (currentItem.voiceNoteUrl || currentItem.hasVoiceNote) ? ' • 🎙️ व्हॉइस मेसेज' : '';
            alertSub.innerText = `${currentItem.service || 'काम'} • ₹${budgetVal} • ${secLeft} सेकंदात स्वीकारा${hasVoice}`;
        }
    });
    document.querySelectorAll('[data-on-the-way-deadline]').forEach(el => {
        const seconds = Math.max(0, Math.ceil((Number(el.dataset.onTheWayDeadline) - now) / 1000));
        el.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')} left to start`;
    });
}

function startDispatchTimers() {
    if (dispatchTimerId) return;
    dispatchTimerId = setInterval(() => {
        expireCurrentOffer();
        releaseExpiredAcceptedOrder();
        claimNextOffer();
        updateDeadlineLabels();
    }, 1000);
}

// Instant Worker Avatar Render on Startup
(function initWorkerPhotoImmediately() {
    try {
        const session = JSON.parse(localStorage.getItem('current_user_session') || '{}');
        let finalPhoto = session.photo || session.photoUrl; if (!finalPhoto && session.mobile) { try { const k1 = JSON.parse(localStorage.getItem('gharmitra_user_worker_' + session.mobile) || '{}'); finalPhoto = k1.photo || k1.photoUrl || null; } catch(e) {} } const combinedData = { photo: finalPhoto }; if (finalPhoto) { const setAvatar = () => { const el = document.getElementById('workerHeaderAvatar'); if (el) el.src = finalPhoto;
            };
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', setAvatar);
            } else {
                setAvatar();
            }
        }
    } catch(e) {}
})();

// Page Load Var Local Session Check
if (document.readyState === 'loading') {
    document.addEventListener("DOMContentLoaded", loadLocalWorkerSession);
} else {
    loadLocalWorkerSession();
}

function resolveWorkerName(userData) {
    if (!userData) return "";

    const candidates = [
        userData.fullName,
        userData.name,
        userData.workerName,
        userData.username,
        userData.userName,
        userData.displayName
    ];
    for (const c of candidates) {
        if (c && typeof c === 'string' && c.trim() && c.trim().toLowerCase() !== 'worker') {
            return c.trim();
        }
    }

    const mobile = userData.mobile || getCurrentWorkerMobile();
    if (mobile) {
        const keysToTry = [
            'gharmitra_user_worker_' + mobile,
            'gharkam_user_' + mobile,
            'gharmitra_user_' + mobile,
            'gharmitra_user_customer_' + mobile,
            'worker_profile',
            'customer_profile'
        ];

        for (const k of keysToTry) {
            try {
                const raw = localStorage.getItem(k);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    const n = parsed.fullName || parsed.name || parsed.workerName || parsed.customerName || parsed.username || parsed.userName;
                    if (n && typeof n === 'string' && n.trim() && n.trim().toLowerCase() !== 'worker') {
                        return n.trim();
                    }
                }
            } catch (e) {}
        }
    }

    return "";
}

function applyWorkerName(foundName) {
    if (!foundName || foundName === "Worker") return;
    const el = document.getElementById('workerUsername');
    if (el) el.innerText = foundName;
    try {
        let s = JSON.parse(localStorage.getItem('current_user_session') || '{}');
        s.fullName = foundName;
        s.name = foundName;
        localStorage.setItem('current_user_session', JSON.stringify(s));
        localStorage.setItem('speedy_user_session', JSON.stringify(s));
        localStorage.setItem('speedy_user_session', JSON.stringify(s));
    } catch (e) {}
}

function editWorkerName() {
    const currentName = document.getElementById('workerUsername').innerText.trim();
    const promptDefault = (currentName === "Worker" || currentName === "Loading...") ? "" : currentName;
    const newName = prompt("तुमचे नाव टाका (Enter your name):", promptDefault);
    if (!newName || !newName.trim()) return;
    const trimmed = newName.trim();

    applyWorkerName(trimmed);

    const mobile = getCurrentWorkerMobile();
    if (mobile) {
        ['gharmitra_user_worker_' + mobile, 'gharkam_user_' + mobile, 'gharmitra_user_' + mobile].forEach(k => {
            try {
                let cur = JSON.parse(localStorage.getItem(k) || '{}');
                cur.fullName = trimmed;
                cur.name = trimmed;
                localStorage.setItem(k, JSON.stringify(cur));
            } catch (e) {}
        });
    }

    const uid = currentWorkerUid || getLocalWorkerId();
    if (uid) {
        database.ref('workers/' + uid).update({ name: trimmed, fullName: trimmed });
    }

    alert("नाव अपडेट झाले: " + trimmed);
}

function applyWorkerPhoto(photoUrl) {
    if (!photoUrl) return;
    const headerImg = document.getElementById('workerHeaderAvatar');
    if (headerImg) headerImg.src = photoUrl;
    const topImg = document.getElementById('topWorkerAvatar');
    if (topImg) topImg.src = photoUrl;
    const topBadge = document.getElementById('topWorkerAvatarBadge');
    if (topBadge) topBadge.classList.remove('hidden');
    const modalImg = document.getElementById('workerModalPhotoPreview');
    if (modalImg) modalImg.src = photoUrl;
    try {
        let s = JSON.parse(localStorage.getItem('current_user_session') || '{}');
        s.photo = photoUrl;
        s.photoUrl = photoUrl;
        localStorage.setItem('current_user_session', JSON.stringify(s));
        localStorage.setItem('speedy_user_session', JSON.stringify(s));
        if (s.mobile) {
            ['gharmitra_user_worker_' + s.mobile, 'gharkam_user_' + s.mobile, 'gharmitra_user_' + s.mobile].forEach(k => {
                try {
                    let cur = JSON.parse(localStorage.getItem(k) || '{}');
                    cur.photo = photoUrl;
                    cur.photoUrl = photoUrl;
                    localStorage.setItem(k, JSON.stringify(cur));
                } catch (e) {}
            });
        }
    } catch (e) {}
}

function triggerWorkerDashboardPhotoChange() {
    const modal = document.getElementById('workerPhotoUpdateModal');
    const modalPreview = document.getElementById('workerModalPhotoPreview');
    const curAvatar = document.getElementById('workerHeaderAvatar');
    if (modalPreview && curAvatar) {
        modalPreview.src = curAvatar.src;
    }
    if (modal) modal.classList.remove('hidden');
}

function closeWorkerPhotoModal() {
    const modal = document.getElementById('workerPhotoUpdateModal');
    if (modal) modal.classList.add('hidden');
}

function triggerDashboardCamera() {
    const cam = document.getElementById('dashboardWorkerPhotoCamera');
    if (cam) cam.click();
}

function triggerDashboardGallery() {
    const gal = document.getElementById('dashboardWorkerPhotoGallery');
    if (gal) gal.click();
}

function compressWorkerDashboardImage(file, maxWidth = 360, maxHeight = 360, quality = 0.72) {
    return new Promise((resolve, reject) => {
        if (!file || !file.type.match(/image.*/)) {
            return reject(new Error('Selected file is not an image'));
        }
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = new Image();
            img.onload = function() {
                let width = img.width;
                let height = img.height;
                if (width > height) {
                    if (width > maxWidth) {
                        height = Math.round((height * maxWidth) / width);
                        width = maxWidth;
                    }
                } else {
                    if (height > maxHeight) {
                        width = Math.round((width * maxHeight) / height);
                        height = maxHeight;
                    }
                }
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
                resolve(compressedDataUrl);
            };
            img.onerror = () => reject(new Error('Image failed to load for compression'));
            img.src = e.target.result;
        };
        reader.onerror = () => reject(new Error('File reading error'));
        reader.readAsDataURL(file);
    });
}

async function handleDashboardWorkerPhotoSelected(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    try {
        const compressedBase64 = await compressWorkerDashboardImage(file, 360, 360, 0.72);
        applyWorkerPhoto(compressedBase64);
        closeWorkerPhotoModal();

        const mobile = getCurrentWorkerMobile();
        const uid = currentWorkerUid || getLocalWorkerId();

        if (mobile) {
            ['gharmitra_user_worker_' + mobile, 'gharkam_user_' + mobile, 'gharmitra_user_' + mobile].forEach(k => {
                try {
                    let cur = JSON.parse(localStorage.getItem(k) || '{}');
                    cur.photo = compressedBase64;
                    cur.photoUrl = compressedBase64;
                    localStorage.setItem(k, JSON.stringify(cur));
                } catch (e) {}
            });

            if (typeof database !== 'undefined') {
                database.ref('workers/accounts/workers/' + mobile).update({
                    photo: compressedBase64,
                    photoUrl: compressedBase64,
                    updatedAt: firebase.database.ServerValue.TIMESTAMP
                }).catch(() => {});
            }
        }

        if (uid && typeof database !== 'undefined') {
            database.ref('workers/' + uid).update({
                photo: compressedBase64,
                photoUrl: compressedBase64
            }).catch(() => {});
        }

        alert("✅ कामगाराचा नवीन फोटो यशस्वीरित्या सेव्ह झाला!");
    } catch (err) {
        console.error("Dashboard photo change error:", err);
        alert("❌ फोटो सेव्ह करण्यात अडचण आली. कृपया दुसरा फोटो निवडा.");
    }
}

// =========================================================
// Worker Aadhaar KYC Verification & Status Controller
// =========================================================

function updateKycUI(status, rejectReason) {
    currentWorkerVerificationStatus = status || 'pending';
    currentWorkerRejectReason = rejectReason || '';

    const banner = document.getElementById('workerKycStatusBanner');
    const headerBadge = document.getElementById('workerKycHeaderBadge');
    const prevKycStatus = window._lastWorkerKycStatus;
    window._lastWorkerKycStatus = currentWorkerVerificationStatus;

    if (prevKycStatus && prevKycStatus !== 'approved' && currentWorkerVerificationStatus === 'approved') {
        if ((window.SpeedyHomePush || window.GharBandhuPush) && typeof (window.SpeedyHomePush || window.GharBandhuPush).showSystemNotification === 'function') {
            (window.SpeedyHomePush || window.GharBandhuPush).showSystemNotification({
                title: '🎉 आधार KYC मंजूर झाले!',
                body: 'अभिनंदन! तुमचे स्पीडीहोम प्रोफाइल मंजूर झाले आहे. तुम्ही आता Duty ON करून काम सुरू करू शकता.',
                url: 'worker.html',
                tag: 'kyc-approved'
            });
        }
    }

    if (currentWorkerVerificationStatus === 'approved') {
        if (headerBadge) {
            headerBadge.className = "bg-emerald-400/20 text-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-400/30 flex items-center gap-1";
        }
        if (headerText) headerText.innerText = "✓ आधार व्हेरिफाइड पार्टनर";
        if (banner) {
            banner.className = "hidden";
            banner.innerHTML = "";
        }
    } else if (currentWorkerVerificationStatus === 'rejected') {
        if (headerBadge) {
            headerBadge.className = "bg-rose-500/20 text-rose-200 text-[10px] font-bold px-2 py-0.5 rounded-full border border-rose-400/30 flex items-center gap-1";
        }
        if (headerText) headerText.innerText = "✕ आधार नाकारले (Rejected)";
        if (banner) {
            banner.className = "mb-4 p-4 rounded-2xl shadow-sm text-xs transition bg-rose-50 border-rose-300 text-rose-900 flex items-start gap-3";
            banner.innerHTML = `
                <span class="text-2xl shrink-0">⚠️</span>
                <div class="flex-1">
                    <div class="flex items-center justify-between mb-1">
                        <strong class="font-bold text-rose-950 text-sm">आधार कार्ड पडताळणी नाकारली (KYC Rejected)</strong>
                        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-200 text-rose-900 border border-rose-300">Rejected</span>
                    </div>
                    <p class="text-rose-800 leading-relaxed mb-2.5">
                        <strong>कारण:</strong> ${escapeHtml(currentWorkerRejectReason || "आधार कार्डचा फोटो अस्पष्ट आहे. कृपया पुन्हा स्पष्ट फोटो अपलोड करा.")}
                    </p>
                    <button type="button" onclick="openWorkerReuploadKycModal()" class="bg-rose-600 hover:bg-rose-700 active:scale-95 text-white font-bold px-3.5 py-2 rounded-xl text-xs shadow transition flex items-center gap-1.5 cursor-pointer">
                        <i class="fa-solid fa-id-card"></i> पुन्हा आधार कार्ड अपलोड करा
                    </button>
                </div>
            `;
        }
        if (isDutyOn) {
            isDutyOn = false;
            if (dutyBtn) {
                dutyBtn.className = "w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 rounded-xl shadow-md transition text-sm flex items-center justify-center gap-2 mb-6";
                dutyBtn.innerHTML = "🔴 Duty OFF (Click ON)";
            }
            const headerDot = document.getElementById('dutyDot');
            const headerDText = document.getElementById('dutyText');
            if (headerDot) headerDot.className = "w-2 h-2 rounded-full bg-red-500";
            if (headerDText) headerDText.innerText = "Duty OFF";
        }
    } else {
        // Pending Review
        if (headerBadge) {
            headerBadge.className = "bg-amber-400/20 text-amber-200 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-400/30 flex items-center gap-1 animate-pulse";
        }
        if (headerText) headerText.innerText = "⏳ आधार पडताळणी प्रलंबित";
        if (banner) {
            banner.className = "mb-4 p-4 rounded-2xl shadow-sm text-xs transition bg-amber-50 border-amber-300 text-amber-900 flex items-start gap-3";
            banner.innerHTML = `
                <span class="text-2xl shrink-0">⏳</span>
                <div class="flex-1">
                    <div class="flex items-center justify-between mb-1">
                        <strong class="font-bold text-amber-950 text-sm">आधार कार्ड पडताळणी प्रलंबित (KYC Under Review)</strong>
                        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-200 text-amber-900 border border-amber-300">Pending</span>
                    </div>
                    <p class="text-amber-800 leading-relaxed">
                        तुमचे आधार कार्ड ॲडमिन पडताळणीसाठी पाठवले आहे. महिला व कौटुंबिक सुरक्षिततेसाठी ॲडमिनने मंजूर (Approve) केल्यावरच तुम्ही <strong>Duty ON</strong> करू शकाल आणि नवीन कामे स्वीकारू शकाल.
                    </p>
                </div>
            `;
        }
        if (isDutyOn) {
            isDutyOn = false;
            if (dutyBtn) {
                dutyBtn.className = "w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 rounded-xl shadow-md transition text-sm flex items-center justify-center gap-2 mb-6";
                dutyBtn.innerHTML = "🔴 Duty OFF (Click ON)";
            }
            const headerDot = document.getElementById('dutyDot');
            const headerDText = document.getElementById('dutyText');
            if (headerDot) headerDot.className = "w-2 h-2 rounded-full bg-red-500";
            if (headerDText) headerDText.innerText = "Duty OFF";
        }
    }
}

function showWorkerKycAlertModal(status, rejectReason) {
    const modal = document.getElementById('workerKycAlertModal');
    const title = document.getElementById('kycAlertTitle');
    const desc = document.getElementById('kycAlertDesc');
    const icon = document.getElementById('kycAlertIcon');
    const actionBox = document.getElementById('kycAlertActionBox');
    if (!modal) return;

    if (status === 'rejected') {
        if (icon) icon.innerText = "⚠️";
        if (title) title.innerText = "आधार पडताळणी नाकारली गेली आहे";
        if (desc) desc.innerText = "कारण: " + (rejectReason || "आधार फोटो अस्पष्ट आहे. कृपया पुन्हा स्पष्ट आधार कार्ड अपलोड करा.");
        if (actionBox) {
            actionBox.innerHTML = `
                <button type="button" onclick="closeWorkerKycAlertModal(); openWorkerReuploadKycModal();" class="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-3 rounded-xl text-xs shadow transition flex items-center justify-center gap-2 cursor-pointer">
                    <i class="fa-solid fa-id-card"></i> पुन्हा आधार कार्ड अपलोड करा
                </button>
                <button type="button" onclick="closeWorkerKycAlertModal()" class="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-xl text-xs transition cursor-pointer">
                    रद्द करा
                </button>
            `;
        }
    } else {
        if (icon) icon.innerText = "⏳";
        if (title) title.innerText = "आधार पडताळणी प्रलंबित आहे (Pending)";
        if (desc) desc.innerText = "महिला व कौटुंबिक सुरक्षिततेसाठी स्पीडीहोमच्या नियमानुसार ॲडमिनने आधार कार्ड मंजूर (Approve) केल्यावरच तुम्हाला Duty ON करता येईल आणि कामाच्या नोटिफिकेशन्स मिळतील.";
        if (actionBox) {
            actionBox.innerHTML = `
                <button type="button" onclick="closeWorkerKycAlertModal()" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl text-xs shadow transition cursor-pointer">
                    समजले (OK)
                </button>
            `;
        }
    }
    modal.classList.remove('hidden');
}

function closeWorkerKycAlertModal() {
    const modal = document.getElementById('workerKycAlertModal');
    if (modal) modal.classList.add('hidden');
}

function openWorkerReuploadKycModal() {
    reuploadAadharBase64 = null;
    const modal = document.getElementById('reuploadKycModal');
    const preview = document.getElementById('reuploadAadharPreviewImg');
    const placeholder = document.getElementById('reuploadAadharPlaceholder');
    const camInput = document.getElementById('reuploadAadharCameraInput');
    const galInput = document.getElementById('reuploadAadharGalleryInput');

    if (camInput) camInput.value = '';
    if (galInput) galInput.value = '';
    if (preview) {
        preview.src = '';
        preview.classList.add('hidden');
    }
    if (placeholder) placeholder.classList.remove('hidden');
    if (modal) modal.classList.remove('hidden');
}

function closeWorkerReuploadKycModal() {
    const modal = document.getElementById('reuploadKycModal');
    if (modal) modal.classList.add('hidden');
}

function triggerReuploadAadharCamera() {
    const input = document.getElementById('reuploadAadharCameraInput');
    if (input) input.click();
}

function triggerReuploadAadharGallery() {
    const input = document.getElementById('reuploadAadharGalleryInput');
    if (input) input.click();
}

async function handleReuploadAadharSelected(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    try {
        const compressed = await compressWorkerDashboardImage(file, 900, 900, 0.78);
        reuploadAadharBase64 = compressed;
        const preview = document.getElementById('reuploadAadharPreviewImg');
        const placeholder = document.getElementById('reuploadAadharPlaceholder');
        if (preview) {
            preview.src = compressed;
            preview.classList.remove('hidden');
        }
        if (placeholder) placeholder.classList.add('hidden');
    } catch(err) {
        console.error("Reupload Aadhaar compress error:", err);
        alert("फोटो कॉम्प्रेस करताना त्रुटी आली. कृपया पुन्हा निवडा.");
    }
}

async function submitReuploadAadhar() {
    if (!reuploadAadharBase64) {
        alert("कृपया आधी आधार कार्डचा फोटो कॅमेरा किंवा गॅलरीतून निवडा!");
        return;
    }

    const mobile = getCurrentWorkerMobile();
    const uid = currentWorkerUid || getLocalWorkerId();

    const updatePayload = {
        aadharCardPhoto: reuploadAadharBase64,
        verificationStatus: 'pending',
        kycSubmittedAt: firebase.database.ServerValue.TIMESTAMP,
        kycRejectReason: null
    };

    try {
        if (mobile && typeof database !== 'undefined') {
            await database.ref('workers/accounts/workers/' + mobile).update(updatePayload);
            await database.ref('workers/local_worker_' + mobile).update(updatePayload);
        }
        if (uid && typeof database !== 'undefined') {
            await database.ref('workers/' + uid).update(updatePayload);
        }

        currentWorkerVerificationStatus = 'pending';
        currentWorkerAadharPhoto = reuploadAadharBase64;
        updateKycUI('pending', '');
        closeWorkerReuploadKycModal();
        alert("✅ तुमचे आधार कार्ड यशस्वीरीत्या सबमिट झाले आहे! ॲडमिन कडून लवकरच पडताळणी केली जाईल.");
    } catch (err) {
        console.error("Reupload Aadhaar submit error:", err);
        alert("आधार कार्ड सबमिट करताना अडचण आली: " + err.message);
    }
}

function loadLocalWorkerSession() {
    let session = localStorage.getItem('speedy_user_session') || localStorage.getItem('current_user_session');
    if (session) {
        let userData;
        try {
            userData = JSON.parse(session);
        } catch (error) {
            console.warn('Invalid local worker session:', error);
            return;
        }

        // A customer must never become a worker merely by opening worker.html.
        if (userData.role !== 'worker') {
            currentWorkerUid = null;
            return;
        }

        let name = resolveWorkerName(userData);
        const service = userData.workType || userData.service || "Cleaning";
        let photo = userData.photo || userData.photoUrl || null;
        const rawMobile = userData.mobile || getCurrentWorkerMobile();
        const workerMobile = String(rawMobile || '').replace(/\D/g, '').slice(-10);

        if (workerMobile) {
            currentWorkerUid = 'local_worker_' + workerMobile;
            if (userData.mobile !== workerMobile) {
                userData.mobile = workerMobile;
                try { localStorage.setItem('current_user_session', JSON.stringify(userData)); } catch(e) {}
            }
        } else if (!currentWorkerUid) {
            currentWorkerUid = getLocalWorkerId();
        }

        if (!photo && workerMobile) {
            try {
                const k1 = JSON.parse(localStorage.getItem('gharmitra_user_worker_' + workerMobile) || '{}');
                photo = k1.photo || k1.photoUrl || null;
            } catch(e) {}
            if (!photo) {
                try {
                    const k2 = JSON.parse(localStorage.getItem('gharkam_user_' + workerMobile) || '{}');
                    photo = k2.photo || k2.photoUrl || null;
                } catch(e) {}
            }
        }

        const initialWallet = userData.wallet !== undefined ? userData.wallet : (userData.balance !== undefined ? userData.balance : 0);
        updateWorkerUI({
            name: name || "Worker",
            service: service,
            wallet: initialWallet,
            workerIndex: workerMobile ? workerMobile.slice(-6) : 100001,
            photo: photo,
            photoUrl: photo
        });
        if (photo) {
            applyWorkerPhoto(photo);
        }

        // Initialize KYC status from session
        currentWorkerVerificationStatus = userData.verificationStatus || 'approved';
        currentWorkerRejectReason = userData.kycRejectReason || '';
        currentWorkerAadharPhoto = userData.aadharCardPhoto || null;
        updateKycUI(currentWorkerVerificationStatus, currentWorkerRejectReason);

        // Immediate Live Balance Check Helper (Unified & Conflict-Free)
        const refreshWorkerWalletLive = () => {
            if (!workerMobile || typeof database === 'undefined') return;
            Promise.all([
                database.ref('workers/local_worker_' + workerMobile).once('value'),
                database.ref('workers/accounts/workers/' + workerMobile).once('value')
            ]).then(([lwSnap, accSnap]) => {
                const lw = lwSnap.val() || {};
                const acc = accSnap.val() || {};
                const b1 = lw.wallet !== undefined ? Number(lw.wallet) : (lw.walletBalance !== undefined ? Number(lw.walletBalance) : (lw.balance !== undefined ? Number(lw.balance) : null));
                const b2 = acc.wallet !== undefined ? Number(acc.wallet) : (acc.walletBalance !== undefined ? Number(acc.walletBalance) : (acc.balance !== undefined ? Number(acc.balance) : null));
                const valid = [b1, b2].filter(b => b !== null && !isNaN(b));
                if (valid.length > 0) {
                    const bestBal = Math.max(...valid);
                    updateWorkerWalletUI(bestBal);
                }
            }).catch(() => {});
        };

        window.refreshWorkerWalletLive = refreshWorkerWalletLive;

        // Fallback: Query Firebase worker node or order history
        const uid = currentWorkerUid || getLocalWorkerId();
        if (uid) {
            database.ref('workers/' + uid).on('value', (snap) => {
                const wData = snap.val();
                if (wData) {
                    const fbName = wData.name || wData.fullName || wData.workerName;
                    if (fbName && fbName !== "Worker") {
                        applyWorkerName(fbName);
                    }
                    if (wData.photo || wData.photoUrl) {
                        applyWorkerPhoto(wData.photo || wData.photoUrl);
                    }
                    if (wData.verificationStatus !== undefined) {
                        currentWorkerVerificationStatus = wData.verificationStatus;
                        currentWorkerRejectReason = wData.kycRejectReason || '';
                        if (wData.aadharCardPhoto) currentWorkerAadharPhoto = wData.aadharCardPhoto;
                        updateKycUI(currentWorkerVerificationStatus, currentWorkerRejectReason);
                    }
                    let calcRating = 5.0;
                    let calcReviews = 0;
                    if (wData.ratings && typeof wData.ratings === 'object') {
                        const rList = Object.values(wData.ratings);
                        calcReviews = rList.length;
                        if (calcReviews > 0) {
                            const sum = rList.reduce((acc, curr) => acc + (Number(curr.rating) || 5), 0);
                            calcRating = Number((sum / calcReviews).toFixed(1));
                        }
                    } else if (wData.rating !== undefined || wData.totalReviews !== undefined) {
                        calcRating = Number(wData.rating || 5.0);
                        calcReviews = Number(wData.totalReviews || 0);
                    }
                    const avgEl = document.getElementById('workerAvgRating');
                    const revEl = document.getElementById('workerTotalReviews');
                    if (avgEl) avgEl.innerText = calcRating.toFixed(1);
                    if (revEl) revEl.innerText = calcReviews;
                }
            });

            if (workerMobile) {
                const syncWallet = (snap) => {
                    const data = snap.val();
                    if (data) {
                        const bal = data.wallet !== undefined ? Number(data.wallet) : (data.walletBalance !== undefined ? Number(data.walletBalance) : (data.balance !== undefined ? Number(data.balance) : null));
                        if (bal !== null && !isNaN(bal)) {
                            updateWorkerWalletUI(bal);
                        }
                        if (data.photo || data.photoUrl) {
                            applyWorkerPhoto(data.photo || data.photoUrl);
                        }
                        if (data.verificationStatus !== undefined) {
                            currentWorkerVerificationStatus = data.verificationStatus;
                            currentWorkerRejectReason = data.kycRejectReason || '';
                            if (data.aadharCardPhoto) currentWorkerAadharPhoto = data.aadharCardPhoto;
                            updateKycUI(currentWorkerVerificationStatus, currentWorkerRejectReason);
                        }
                    }
                    refreshWorkerWalletLive();
                };

                // Direct node listeners for local_worker and accounts/workers
                database.ref('workers/local_worker_' + workerMobile).on('value', syncWallet);
                database.ref('workers/accounts/workers/' + workerMobile).on('value', syncWallet);

                // Direct leaf-node listeners on /wallet for instant zero-overhead sync
                database.ref('workers/local_worker_' + workerMobile + '/wallet').on('value', snap => {
                    const val = snap.val();
                    if (val !== null && val !== undefined && !isNaN(val)) {
                        updateWorkerWalletUI(Number(val));
                    }
                });
                database.ref('workers/accounts/workers/' + workerMobile + '/wallet').on('value', snap => {
                    const val = snap.val();
                    if (val !== null && val !== undefined && !isNaN(val)) {
                        updateWorkerWalletUI(Number(val));
                    }
                });

                // Instant notification and live update when transaction occurs
                database.ref('walletTransactions/local_worker_' + workerMobile).limitToLast(1).on('child_added', txSnap => {
                    const tx = txSnap.val();
                    if (tx && tx.balanceAfter !== undefined) {
                        updateWorkerWalletUI(Number(tx.balanceAfter));
                        if (tx.timestamp && (Date.now() - Number(tx.timestamp) < 60000) && tx.type === 'CREDIT') {
                            if (typeof showApkToast === 'function') {
                                showApkToast(`🎉 ₹${tx.amount} वॉलेटमध्ये जमा झाले! नवीन शिल्लक: ₹${tx.balanceAfter}`);
                            }
                        }
                    }
                });

                // Multi-tab BroadcastChannel listener
                try {
                    if ('BroadcastChannel' in window && !window._walletBroadcastHooked) {
                        window._walletBroadcastHooked = true;
                        const bc = new BroadcastChannel('gharmitra_wallet_channel');
                        bc.onmessage = (e) => {
                            if (e.data && e.data.mobile === workerMobile && e.data.wallet !== undefined) {
                                updateWorkerWalletUI(Number(e.data.wallet));
                                if (e.data.amount && typeof showApkToast === 'function') {
                                    showApkToast(`🎉 ₹${e.data.amount} वॉलेटमध्ये जमा झाले! नवीन शिल्लक: ₹${e.data.wallet}`);
                                }
                            }
                        };
                    }
                } catch(e) {}

                // Polling Heartbeat every 3 seconds to guarantee instant real-time sync without reload
                if (!window._walletPollInterval) {
                    window._walletPollInterval = setInterval(refreshWorkerWalletLive, 3000);
                }

                // App Resume / Tab Focus / Visibility change triggers immediate check
                if (!window._walletFocusHookAdded) {
                    window._walletFocusHookAdded = true;
                    document.addEventListener('visibilitychange', () => {
                        if (document.visibilityState === 'visible') refreshWorkerWalletLive();
                    });
                    window.addEventListener('focus', refreshWorkerWalletLive);
                    window.addEventListener('storage', e => {
                        if (e.key === 'current_user_session' || e.key === 'gharmitra_wallet_sync') {
                            if (e.key === 'gharmitra_wallet_sync' && e.newValue) {
                                try {
                                    const parsed = JSON.parse(e.newValue);
                                    if (parsed && parsed.mobile === workerMobile && parsed.wallet !== undefined) {
                                        updateWorkerWalletUI(Number(parsed.wallet));
                                        if (parsed.amount && typeof showApkToast === 'function') {
                                            showApkToast(`🎉 ₹${parsed.amount} वॉलेटमध्ये जमा झाले! नवीन शिल्लक: ₹${parsed.wallet}`);
                                        }
                                    }
                                } catch(err) {}
                            }
                            refreshWorkerWalletLive();
                        }
                    });
                }

                refreshWorkerWalletLive();

                database.ref('orders').orderByChild('customerMobile').equalTo(workerMobile).limitToLast(5).once('value').then(oSnap => {
                    const orders = oSnap.val();
                    if (orders) {
                        const found = Object.values(orders).find(o => o.customerName && o.customerName !== 'Worker');
                        if (found) applyWorkerName(found.customerName);
                    }
                });
            }
        }

        loadWorkerEarnings(currentWorkerUid);
    } else {
        renderEarningsChart([0, 0, 0, 0, 0, 0, 0]);
    }
}

function getLocalWorkerId() {
    const session = JSON.parse(localStorage.getItem('current_user_session') || '{}');
    if (session.role !== 'worker') return null;
    const cleanMob = String(session.mobile || '').replace(/\D/g, '').slice(-10);
    return cleanMob ? "local_worker_" + cleanMob : null;
}

function getCurrentWorkerMobile() {
    const session = JSON.parse(localStorage.getItem('current_user_session') || '{}');
    if (session.role !== 'worker') return "";
    return String(session.mobile || '').replace(/\D/g, '').slice(-10);
}

function getActiveOrderForCurrentWorker() {
    if (!allOrdersData || !currentWorkerUid) return null;

    return Object.entries(allOrdersData)
        .map(([orderId, order]) => ({ orderId, order }))
        .find(({ order }) =>
            order &&
            (order.status === 'Accepted' || order.status === 'On The Way' || order.status === 'Reached Location' || order.status === 'In Progress') &&
            (
                order.workerUid === currentWorkerUid ||
                (order.workerMobile && order.workerMobile === getCurrentWorkerMobile())
            )
        ) || null;
}

function ensureWorkerTripMap() {
    // Find visible map container (in APK app or Web portal)
    const mapElement = document.getElementById('workerTripMap');
    if (!mapElement) return;

    if (workerTripMap) {
        setTimeout(() => workerTripMap?.invalidateSize(), 50);
        setTimeout(() => workerTripMap?.invalidateSize(), 250);
        return;
    }

    try {
        workerTripMap = L.map(mapElement, {
            zoomControl: true,
            attributionControl: true
        }).setView([18.5204, 73.8567], 13);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            subdomains: ['a', 'b', 'c'],
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(workerTripMap);

        workerTripPath = L.polyline(workerTripPathPoints, {
            color: '#6366f1',
            weight: 4,
            opacity: 0.72
        }).addTo(workerTripMap);

        setTimeout(() => workerTripMap?.invalidateSize(), 100);
        setTimeout(() => workerTripMap?.invalidateSize(), 350);
        setTimeout(() => workerTripMap?.invalidateSize(), 700);
    } catch(mapErr) {
        console.warn('Map initialization error:', mapErr);
    }
}

function destroyWorkerTripMap() {
    if (workerTripMap) {
        workerTripMap.remove();
    }
    workerTripMap = null;
    workerTripMarker = null;
    workerTripCustomerMarker = null;
    workerTripRouteLine = null;
    workerTripPath = null;
}

function resetWorkerTripState() {
    destroyWorkerTripMap();
    workerTripPathPoints = [];
    workerTripLastLocation = null;
    workerTripMapOrderId = null;
}

function updateWorkerTripStatus(status) {
    const statusEl = document.getElementById('workerTripStatus');
    const metaEl = document.getElementById('workerTripLocationMeta');
    if (!statusEl || !metaEl) return;

    if (status === 'On The Way') {
        statusEl.innerText = 'Live • On The Way';
        statusEl.className = 'text-[10px] font-bold text-emerald-600';
        metaEl.innerText = 'Live GPS sharing सुरू आहे...';
    } else if (status === 'In Progress') {
        statusEl.innerText = 'काम चालू आहे • On Site';
        statusEl.className = 'text-[10px] font-bold text-amber-600';
        metaEl.innerText = 'दारावर पोहोचले • स्टार्ट पिन व्हेरिफाइड';
    } else {
        statusEl.innerText = 'Ready to start';
        statusEl.className = 'text-[10px] font-bold text-amber-600';
        metaEl.innerText = 'On The Way केल्यावर live GPS सुरू होईल';
    }
}

function updateWorkerTripMap(orderId, location) {
    if (!location || !Number.isFinite(Number(location.lat)) || !Number.isFinite(Number(location.lng))) {
        return;
    }

    workerTripMapOrderId = orderId;
    workerTripLastLocation = location;
    ensureWorkerTripMap();
    if (!workerTripMap) return;

    const currentOrder = (allOrdersData && allOrdersData[orderId]) ? allOrdersData[orderId] : {};
    const custCoords = getCustomerCoordinates(currentOrder);
    const workerLatLng = [Number(location.lat), Number(location.lng)];
    const custLatLng = [custCoords.lat, custCoords.lng];

    // Worker Marker (Moving Motorcycle)
    if (!workerTripMarker) {
        workerTripMarker = L.marker(workerLatLng, {
            icon: L.divIcon({
                className: '',
                html: `<div class="delivery-worker-marker">
                         <div class="delivery-marker-pulse"></div>
                         <div class="delivery-marker-icon worker-bike"><i class="fa-solid fa-motorcycle"></i></div>
                         <div class="delivery-marker-label">तुम्ही (You)</div>
                       </div>`,
                iconSize: [42, 42],
                iconAnchor: [21, 21]
            })
        }).addTo(workerTripMap);
    } else {
        workerTripMarker.setLatLng(workerLatLng);
    }

    // Customer Marker (House Pin)
    if (!workerTripCustomerMarker) {
        const custName = currentOrder.customerName ? currentOrder.customerName.split(' ')[0] : 'Customer';
        workerTripCustomerMarker = L.marker(custLatLng, {
            icon: L.divIcon({
                className: '',
                html: `<div class="delivery-home-marker">
                         <div class="delivery-marker-icon home-pin"><i class="fa-solid fa-house-chimney"></i></div>
                         <div class="delivery-marker-label">🏠 ${custName}</div>
                       </div>`,
                iconSize: [40, 40],
                iconAnchor: [20, 20]
            })
        }).addTo(workerTripMap);
    } else {
        workerTripCustomerMarker.setLatLng(custLatLng);
    }

    // Route Polyline (Worker -> Customer)
    const routePoints = [workerLatLng, custLatLng];
    if (!workerTripRouteLine) {
        workerTripRouteLine = L.polyline(routePoints, {
            color: '#2563eb',
            weight: 4,
            opacity: 0.85,
            dashArray: '7, 8'
        }).addTo(workerTripMap);
    } else {
        workerTripRouteLine.setLatLngs(routePoints);
    }

    // Auto-fit bounds so both Worker and Customer house are visible
    try {
        workerTripMap.fitBounds([workerLatLng, custLatLng], {
            padding: [45, 45],
            maxZoom: 16
        });
        setTimeout(() => workerTripMap?.invalidateSize(), 150);
        setTimeout(() => workerTripMap?.invalidateSize(), 500);
    } catch(e) {}

    // Distance & ETA calculation
    const distKm = calculateDistanceKm(workerLatLng[0], workerLatLng[1], custLatLng[0], custLatLng[1]);
    const etaMin = calculateEtaMinutes(distKm);
    const formattedDist = formatDistance(distKm);

    const metaEl = document.getElementById('workerTripLocationMeta');
    const etaEl = document.getElementById('workerTripEta');
    const distEl = document.getElementById('workerTripDistance');
    const navBtn = document.getElementById('workerNavBtn');

    if (metaEl) {
        const updatedAt = Number(location.updatedAt);
        metaEl.innerHTML = Number.isFinite(updatedAt) && updatedAt > 0
            ? `<i class="fa-solid fa-satellite-dish text-emerald-500"></i> GPS अपडेट ` + new Date(updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            : `<i class="fa-solid fa-satellite-dish text-emerald-500"></i> Live GPS सुरू आहे...`;
    }
    if (distEl) {
        distEl.innerText = formattedDist;
    }
    if (etaEl) {
        etaEl.innerText = `~${etaMin} मिनिटे`;
    }
    if (navBtn) {
        navBtn.href = `https://www.google.com/maps/dir/?api=1&origin=${workerLatLng[0]},${workerLatLng[1]}&destination=${custLatLng[0]},${custLatLng[1]}&travelmode=driving`;
    }
}

function publishWorkerLocation(orderId, position) {
    const coords = position.coords;
    const currentOrder = (allOrdersData && allOrdersData[orderId]) ? allOrdersData[orderId] : {};
    const custCoords = getCustomerCoordinates(currentOrder);

    const workerLat = Number(coords.latitude.toFixed(6));
    const workerLng = Number(coords.longitude.toFixed(6));
    const distKm = calculateDistanceKm(workerLat, workerLng, custCoords.lat, custCoords.lng);
    const etaMin = calculateEtaMinutes(distKm);
    const formattedDist = formatDistance(distKm);

    const liveLocation = {
        lat: workerLat,
        lng: workerLng,
        accuracy: Math.round(coords.accuracy || 0),
        distanceKm: Number(distKm.toFixed(2)),
        formattedDistance: formattedDist,
        etaMinutes: etaMin,
        updatedAt: firebase.database.ServerValue.TIMESTAMP
    };
    updateWorkerTripMap(orderId, liveLocation);
    return database.ref("orders/" + orderId + "/workerLocation").set(liveLocation);
}

function startLocationSharing(orderId) {
    if (!orderId || locationSharingOrderId === orderId) return;

    if (!navigator.geolocation) {
        alert("तुमच्या device वर location सुविधा उपलब्ध नाही.");
        return;
    }

    ensureWorkerTripMap();
    updateWorkerTripStatus('On The Way');
    stopLocationSharing(locationSharingOrderId, false);
    locationSharingOrderId = orderId;

    const handleLocationError = (error) => {
        console.warn("Worker location error:", error.message);
    };

    navigator.geolocation.getCurrentPosition(
        position => publishWorkerLocation(orderId, position).catch(console.error),
        handleLocationError,
        { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 }
    );

    locationWatchId = navigator.geolocation.watchPosition(
        position => publishWorkerLocation(orderId, position).catch(console.error),
        handleLocationError,
        { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 }
    );
}

function stopLocationSharing(orderId, clearRemoteLocation = false) {
    if (locationWatchId !== null) {
        navigator.geolocation?.clearWatch(locationWatchId);
        locationWatchId = null;
    }

    const orderToClear = orderId || locationSharingOrderId;
    locationSharingOrderId = null;

    if (clearRemoteLocation && orderToClear) {
        return database.ref("orders/" + orderToClear + "/workerLocation").remove();
    }

    return Promise.resolve();
}

function releaseActiveOrderLock(orderId) {
    if (!currentWorkerUid) return Promise.resolve();

    return database.ref("workers/" + currentWorkerUid + "/activeOrderId").transaction(
        activeOrderId => activeOrderId === orderId ? null : activeOrderId
    ).catch(error => {
        console.warn("Could not release active order lock:", error);
    });
}

auth.onAuthStateChanged((user) => {
    // Workers in SpeedyHome are strictly identified by their local session & clean mobile identity.
    loadLocalWorkerSession();
});

function updateWorkerWalletUI(newBalance) {
    if (newBalance === undefined || newBalance === null || isNaN(newBalance)) return;
    const cleanBal = Math.max(0, Math.round(Number(newBalance) || 0));

    const w1 = document.getElementById('walletAmount');
    const w2 = document.getElementById('apkWalletAmount');
    const w3 = document.getElementById('modalPaymentsWalletBalance');
    const w4 = document.getElementById('modalCurrentWallet');

    const els = [w1, w2, w3, w4];
    els.forEach(el => {
        if (el) {
            const oldVal = el.innerText;
            el.innerText = cleanBal;
            if (oldVal !== String(cleanBal)) {
                el.classList.add('scale-110', 'text-emerald-500', 'transition-all');
                setTimeout(() => {
                    el.classList.remove('scale-110');
                }, 400);
            }
        }
    });

    try {
        const s = JSON.parse(localStorage.getItem('current_user_session') || '{}');
        s.balance = cleanBal;
        s.wallet = cleanBal;
        localStorage.setItem('current_user_session', JSON.stringify(s));
        localStorage.setItem('speedy_user_session', JSON.stringify(s));
    } catch(e) {}
}

function updateWorkerUI(data) {
    if (data.name) {
        document.getElementById('workerUsername').innerText = data.name;
    }
    const photoToApply = data.photo || data.photoUrl;
    if (photoToApply) {
        applyWorkerPhoto(photoToApply);
    }
    
    const workerNum = data.workerIndex || 1;
    document.getElementById('workerID').innerText = 'GK-' + String(workerNum).padStart(6, '0');
    
    let cleanService = (data.service || "Cleaning").replace(/^\/+/, '').trim();
    currentWorkerService = cleanService;
    document.getElementById('workerService').innerText = currentWorkerService;

    if(data.wallet !== undefined) updateWorkerWalletUI(data.wallet);
    if(data.rating !== undefined) document.getElementById('workerAvgRating').innerText = Number(data.rating).toFixed(1);
    if(data.totalReviews !== undefined) document.getElementById('workerTotalReviews').innerText = data.totalReviews;
    
    renderJobs();
}

function loadWorkerEarnings(workerUid) {
    const uid = workerUid || currentWorkerUid || getLocalWorkerId();
    const mobile = getCurrentWorkerMobile();

    function processOrders(orders) {
        let todaySum = 0;
        let todayCount = 0;
        let weeklyData = [0, 0, 0, 0, 0, 0, 0];
        let orderRatingSum = 0;
        let orderRatingCount = 0;

        const now = new Date();
        const todayYear = now.getFullYear();
        const todayMonth = now.getMonth();
        const todayDate = now.getDate();

        // Calculate Monday 00:00:00 of the current week
        const currentDayOfWeek = (now.getDay() + 6) % 7; // 0 = Mon, 6 = Sun
        const startOfWeek = new Date(todayYear, todayMonth, todayDate - currentDayOfWeek, 0, 0, 0, 0).getTime();
        const endOfWeek = startOfWeek + (7 * 24 * 60 * 60 * 1000);

        if (orders && (uid || mobile)) {
            Object.values(orders).forEach(order => {
                if (!order || order.status !== 'Completed') return;

                // Match worker: by UID or Mobile number
                const isMatch = (
                    (uid && (order.workerUid === uid || order.workerUid === ('local_worker_' + mobile))) ||
                    (mobile && (order.workerMobile === mobile || order.workerUid === ('local_worker_' + mobile)))
                );

                if (!isMatch) return;

                const amount = parseInt(order.budget ? String(order.budget).replace(/[^0-9]/g, '') : '500') || 500;

                // Determine order completion time / date
                let orderTime = order.completedAt || order.timestamp;
                if (!orderTime && order.date) {
                    const parsed = new Date(order.date).getTime();
                    if (!isNaN(parsed)) orderTime = parsed;
                }
                if (!orderTime) orderTime = Date.now();

                const orderDateObj = new Date(orderTime);

                // Today's check (calendar day match or order.date match)
                const isToday = (
                    orderDateObj.getFullYear() === todayYear &&
                    orderDateObj.getMonth() === todayMonth &&
                    orderDateObj.getDate() === todayDate
                ) || (order.date && (
                    order.date === (todayYear + '-' + String(todayMonth + 1).padStart(2, '0') + '-' + String(todayDate).padStart(2, '0'))
                ));

                if (isToday) {
                    todaySum += amount;
                    todayCount++;
                }

                // Current week check
                if (orderTime >= startOfWeek && orderTime < endOfWeek) {
                    const dayIndex = (orderDateObj.getDay() + 6) % 7; // Mon=0 .. Sun=6
                    weeklyData[dayIndex] += amount;
                }

                // Ratings check
                if (order.customerRating || order.rating) {
                    const r = Number(order.customerRating || order.rating) || 5;
                    orderRatingSum += r;
                    orderRatingCount++;
                }
            });
        }

        if (orderRatingCount > 0) {
            const currentDisplayedReviews = parseInt(document.getElementById('workerTotalReviews')?.innerText || '0', 10);
            if (orderRatingCount >= currentDisplayedReviews) {
                const avg = Number((orderRatingSum / orderRatingCount).toFixed(1));
                const avgEl = document.getElementById('workerAvgRating');
                const revEl = document.getElementById('workerTotalReviews');
                if (avgEl) avgEl.innerText = avg.toFixed(1);
                if (revEl) revEl.innerText = orderRatingCount;
            }
        }

        const todayEarningsEl = document.getElementById('todayEarnings');
        const todayJobsCountEl = document.getElementById('todayJobsCount');
        if (todayEarningsEl) todayEarningsEl.innerText = todaySum;
        if (todayJobsCountEl) todayJobsCountEl.innerText = todayCount;

        renderEarningsChart(weeklyData);
        syncApkDashboardData();
    }

    if (allOrdersData) {
        processOrders(allOrdersData);
    } else {
        database.ref('orders').once('value').then(snapshot => {
            processOrders(snapshot.val());
        }).catch(err => {
            console.warn('Error loading worker earnings:', err);
            renderEarningsChart([0, 0, 0, 0, 0, 0, 0]);
        });
    }
}

function renderEarningsChart(dataVals) {
    const canvas = document.getElementById('weeklyEarningsChart');
    if (!canvas || typeof Chart === 'undefined') return;

    const ctx = canvas.getContext('2d');
    if (earningsChartInstance) earningsChartInstance.destroy();

    earningsChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['सोम', 'मंगळ', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रव'],
            datasets: [{
                label: 'कमाई (₹)',
                data: dataVals,
                backgroundColor: '#3b82f6',
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true, grid: { display: false } },
                x: { grid: { display: false } }
            },
            plugins: { legend: { display: false } }
        }
    });
}

function openServiceModal() { document.getElementById('serviceModal').classList.remove('hidden'); }
function closeServiceModal() { document.getElementById('serviceModal').classList.add('hidden'); }

function updateWorkerService() {
    const newService = document.getElementById('newServiceSelect').value;
    
    // Update local UI
    currentWorkerService = newService;
    document.getElementById('workerService').innerText = newService;

    // Update Local Session
    let localSession = JSON.parse(localStorage.getItem('current_user_session') || '{}');
    localSession.workType = newService;
    localSession.service = newService;
    localStorage.setItem('current_user_session', JSON.stringify(localSession));

    // Update Firebase if logged in
    const user = auth.currentUser;
    if (user) {
        database.ref('workers/' + user.uid).update({ service: newService });
        database.ref('users/' + user.uid).update({ service: newService, workType: newService });
    }

    alert("तुमची सर्विस यशस्वीरीत्या बदलण्यात आली आहे!");
    closeServiceModal();
    renderJobs();
}

function openCreditModal() {
    const modal = document.getElementById('creditModal');
    if (modal) {
        const curWalletEl = document.getElementById('walletAmount');
        const modalWalletEl = document.getElementById('modalCurrentWallet');
        if (curWalletEl && modalWalletEl) {
            modalWalletEl.innerText = curWalletEl.innerText;
        }
        modal.classList.remove('hidden');
        const input = document.getElementById('creditAmountInput');
        if (input) {
            setTimeout(() => input.focus(), 100);
        }
    }
}

function closeCreditModal() {
    const modal = document.getElementById('creditModal');
    if (modal) modal.classList.add('hidden');
}

function setQuickCreditAmount(amt) {
    const input = document.getElementById('creditAmountInput');
    if (input) input.value = amt;
}

function submitCreditPayment() {
    const input = document.getElementById('creditAmountInput');
    let amt = parseInt(input ? input.value : 0, 10);
    if (!amt || isNaN(amt) || amt < 10) {
        alert("कृपया किमान ₹१० किंवा त्याहून अधिक रक्कम टाका (Minimum amount is ₹10).");
        if (input) {
            input.value = '10';
            input.focus();
        }
        return;
    }
    payWithRazorpay(amt);
}

async function payWithRazorpay(customAmount) {
    // Enforce minimum ₹10 as requested
    const parsedAmount = parseInt(customAmount, 10);
    const amountToAdd = (!isNaN(parsedAmount) && parsedAmount >= 10) ? parsedAmount : 10;
    const amountInPaise = amountToAdd * 100;
    const RAZORPAY_KEY = window.RAZORPAY_KEY_ID || 'rzp_live_TfQXrLjDz1z9nO';
    const backendApiBase = window.SPEEDYHOME_API_URL || window.GHARBANDHU_API_URL || (window.location.hostname === 'localhost' ? 'http://localhost:5000' : '');

    // Attempt to create order via backend if available
    let backendOrder = null;
    if (backendApiBase) {
        try {
            const resp = await fetch(`${backendApiBase}/api/create-order`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount: amountToAdd, isRupees: true })
            });
            if (resp.ok) {
                backendOrder = await resp.json();
            }
        } catch (err) {
            console.log('[Razorpay] Backend offline, falling back to direct checkout', err);
        }
    }

    // Ensure any security shield or blur is cleared before opening Razorpay
    document.body.classList.remove('screen-protected-blur');
    const shield = document.getElementById('securityScreenShield');
    if (shield) shield.style.display = 'none';

    const options = {
        key: RAZORPAY_KEY,
        amount: (backendOrder && backendOrder.amount) ? backendOrder.amount : amountInPaise,
        currency: 'INR',
        name: 'SpeedyHome Online',
        description: `SpeedyHome Partner Service Credits (₹${amountToAdd})`,
        prefill: {
            name: (window.auth && auth.currentUser && auth.currentUser.displayName) || 'SpeedyHome Partner',
            email: (window.auth && auth.currentUser && auth.currentUser.email) || 'partner@speedyhome.online',
            contact: (typeof getCurrentWorkerMobile === 'function' ? getCurrentWorkerMobile() : '') || '9876543210'
        },
        config: {
            display: {
                blocks: {
                    upi: {
                        name: "Pay via UPI / QR",
                        instruments: [
                            { method: "upi" }
                        ]
                    }
                },
                sequence: ["block.upi", "block.other"],
                preferences: {
                    show_default_blocks: true
                }
            }
        },
        handler: async function (response) {
            console.log('[Razorpay Response]', response);

            // If backend order was used, verify signature with backend
            if (backendOrder && response.razorpay_signature) {
                try {
                    const verifyResp = await fetch(`${backendApiBase}/api/verify-payment`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature
                        })
                    });
                    const verifyData = await verifyResp.json();
                    if (!verifyData.success) {
                        alert('पेमेंट स्वाक्षरी पडताळणी अयशस्वी: ' + (verifyData.message || 'Signature mismatch'));
                        return;
                    }
                } catch (verifyErr) {
                    console.warn('[Razorpay Signature Check Warning]', verifyErr);
                }
            }

            // Secure server-authoritative recharge
            try {
                const token = localStorage.getItem('gharmitra_auth_token');
                const headers = { 'Content-Type': 'application/json' };
                if (token) headers['Authorization'] = `Bearer ${token}`;

                fetch(`${backendApiBase}/api/wallet/recharge`, {
                    method: 'POST',
                    headers: headers,
                    body: JSON.stringify({
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_signature: response.razorpay_signature,
                        amount: amountToAdd
                    })
                }).then(r => r.json()).then(rData => {
                    if (rData.success && rData.balance !== undefined) {
                        const el = document.getElementById('walletAmount');
                        if (el) el.innerText = rData.balance;
                    }
                }).catch(err => console.warn('[Wallet Recharge Error]', err));
            } catch (err) {
                console.warn('[Wallet Recharge Error]', err);
            }

            alert(`पेमेंट यशस्वी! पेमेंट आयडी: ${response.razorpay_payment_id}\nखात्यात ₹${amountToAdd} क्रेडिट जमा झाले!`);
            closeCreditModal();
        },
        modal: {
            ondismiss: function () {
                console.log('[Razorpay] User cancelled the checkout modal');
                document.body.classList.remove('screen-protected-blur');
            }
        },
        theme: { color: '#2563eb' }
    };

    if (backendOrder && backendOrder.order_id) {
        options.order_id = backendOrder.order_id;
    } else if (window.RAZORPAY_TEST_ORDER_ID) {
        options.order_id = window.RAZORPAY_TEST_ORDER_ID;
    }

    const rzp = new Razorpay(options);
    rzp.on('payment.failed', function (failResp) {
        console.error('[Razorpay Payment Failed]', failResp);
        document.body.classList.remove('screen-protected-blur');
        alert('पेमेंट अयशस्वी झाले: ' + (failResp.error?.description || 'कृपया पुन्हा प्रयत्न करा.'));
    });
    rzp.open();
}

function addMoneyToFirebaseWallet(amount) {
    // Client-side direct write removed for security.
    // Balances are authoritatively managed and verified server-side.
}

function escapeChatText(value) {
    return String(value || '').replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    }[character]));
}

function renderWorkerChatMessages(messages) {
    const chatBox = document.getElementById('chatMessagesContainer');
    if (!chatBox) return;

    chatBox.innerHTML = "";
    const messageList = messages
        ? Object.values(messages).sort((a, b) => Number(a.timestamp || 0) - Number(b.timestamp || 0))
        : [];

    if (!messageList.length) {
        chatBox.innerHTML = '<p class="text-center text-slate-400 py-4">अद्याप कोणताही मेसेज नाही.</p>';
        return;
    }

    messageList.forEach(message => {
        const isMe = message.sender === 'worker';
        const time = Number(message.timestamp)
            ? new Date(Number(message.timestamp)).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            : '';
        chatBox.innerHTML += `<div class="flex ${isMe ? 'justify-end' : 'justify-start'}">
            <div class="max-w-[75%] p-2.5 rounded-2xl ${isMe ? 'bg-blue-600 text-white rounded-br-md' : 'bg-white border border-slate-200 text-slate-800 rounded-bl-md'}">
                <p class="break-words">${escapeChatText(message.text)}</p>
                ${time ? `<span class="block text-[9px] mt-1 ${isMe ? 'text-blue-100' : 'text-slate-400'}">${time}</span>` : ''}
            </div>
        </div>`;
    });
    chatBox.scrollTop = chatBox.scrollHeight;
}

function openChatModal(orderId, customerName) {
    if (!orderId) return;

    database.ref('orders/' + orderId).once('value').then(snapshot => {
        const order = snapshot.val();
        if (!order || !['Accepted', 'On The Way'].includes(order.status)) {
            alert("Order accept झाल्यानंतरच customerशी chat करता येईल.");
            return;
        }

        if (activeChatOrderId && activeChatListener) {
            database.ref('orders/' + activeChatOrderId + '/chats')
                .off('value', activeChatListener);
        }

        activeChatOrderId = orderId;
        document.getElementById('chatCustomerName').innerText = customerName || order.customerName || 'Client';
        document.getElementById('chatModal').classList.remove('hidden');

        const chatRef = database.ref('orders/' + orderId + '/chats');
        activeChatListener = snapshot => renderWorkerChatMessages(snapshot.val());
        chatRef.on('value', activeChatListener);
        document.getElementById('chatInputMsg')?.focus();
    });
}

function closeChatModal() {
    if (activeChatOrderId && activeChatListener) {
        database.ref('orders/' + activeChatOrderId + '/chats')
            .off('value', activeChatListener);
    }
    document.getElementById('chatModal').classList.add('hidden');
    activeChatOrderId = null;
    activeChatListener = null;
}

function sendChatMessage() {
    const txt = document.getElementById('chatInputMsg').value.trim();
    if(!txt || !activeChatOrderId) return;

    database.ref('orders/' + activeChatOrderId).once('value').then(snapshot => {
        const order = snapshot.val();
        if (!order || !['Accepted', 'On The Way'].includes(order.status)) {
            closeChatModal();
            alert("ही order पूर्ण झाली आहे. Chat बंद करण्यात आला आहे.");
            return;
        }

        return database.ref('orders/' + activeChatOrderId + '/chats').push({
            sender: 'worker',
            senderName: order.workerMobile || 'Worker',
            text: txt,
            timestamp: firebase.database.ServerValue.TIMESTAMP
        });
    }).then(() => {
        document.getElementById('chatInputMsg').value = "";
    }).catch(error => {
        console.error("Worker chat error:", error);
        alert("मेसेज पाठवताना अडचण आली.");
    });
}

function openImagePreview(url) {
  document.getElementById('previewModalImg').src = url;
  document.getElementById('imagePreviewModal').classList.remove('hidden');
}
function closeImagePreview() {
  document.getElementById('imagePreviewModal').classList.add('hidden');
  document.getElementById('previewModalImg').src = "";
}


function getWorkerCurrentWalletBalance() {
    const webText = document.getElementById('walletAmount')?.innerText;
    const apkText = document.getElementById('apkWalletAmount')?.innerText;
    const modalText = document.getElementById('modalPaymentsWalletBalance')?.innerText;
    const raw = String(webText || apkText || modalText || '').replace(/\D/g, '');
    let val = parseInt(raw, 10);
    if (isNaN(val)) {
        try {
            const s = JSON.parse(localStorage.getItem('current_user_session') || '{}');
            val = Number(s.wallet !== undefined ? s.wallet : (s.balance || 0));
        } catch(e) { val = 0; }
    }
    return isNaN(val) ? 0 : val;
}

function toggleDuty() {
    if (!isDutyOn) {
        if (currentWorkerVerificationStatus !== 'approved') {
            showWorkerKycAlertModal(currentWorkerVerificationStatus, currentWorkerRejectReason);
            return;
        }

        // Rule: Worker wallet must have at least ₹10 to turn Duty ON
        const currentBal = getWorkerCurrentWalletBalance();
        if (currentBal < 10) {
            alert("⚠️ ड्युटी चालू (Duty ON) करण्यासाठी तुमच्या वॉलेटमध्ये किमान ₹१० शिल्लक असणे आवश्यक आहे!\n\nसध्याची शिल्लक: ₹" + currentBal + "\n\nनवीन कामे स्वीकारण्यासाठी कृपया आधी वॉलेट रिचार्ज करा.");
            openCreditModal();
            return;
        }
    }
    isDutyOn = !isDutyOn;
    getAudioContext();
    if (!isDutyOn) {
        stopOrderAlert();
    }
    const btn = document.getElementById('dutyToggleBtn');
    const headerDot = document.getElementById('dutyDot');
    const headerText = document.getElementById('dutyText');

    if (isDutyOn) {
        btn.className = "w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl shadow-md transition text-sm flex items-center justify-center gap-2 mb-6";
        btn.innerHTML = "🟢 Duty ON (Click OFF)";
        headerDot.className = "w-2 h-2 rounded-full bg-emerald-500 animate-pulse";
        headerText.innerText = "Duty ON";
    } else {
        btn.className = "w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 rounded-xl shadow-md transition text-sm flex items-center justify-center gap-2 mb-6";
        btn.innerHTML = "🔴 Duty OFF (Click ON)";
        headerDot.className = "w-2 h-2 rounded-full bg-red-500";
        headerText.innerText = "Duty OFF";
    }
    updateApkDutyUI();
    renderJobs();
}

function filterAreaJobs() {
    const val = document.getElementById('workingAreaSelect')?.value;
    const apkArea = document.getElementById('apkWorkingAreaSelect');
    if (apkArea && val) apkArea.value = val;
    claimNextOffer();
    renderJobs();
}

database.ref("orders").on("value", (snapshot) => {
    allOrdersData = snapshot.val();
    renderJobs();
    claimNextOffer();
    startDispatchTimers();
    loadWorkerEarnings();
});

function renderJobs() {
    const jobsContainer = document.getElementById('availableJobsContainer');
    const acceptedContainer = document.getElementById('acceptedJobsContainer');
    const jobCountBadge = document.getElementById('jobCount');
    const selectedArea = document.getElementById('workingAreaSelect').value;

    destroyWorkerTripMap();
    acceptedContainer.innerHTML = "";

    if (!isDutyOn) {
        stopOrderAlert();
        if (currentWorkerVerificationStatus !== 'approved') {
            jobsContainer.innerHTML = `
                <div class="text-center py-10">
                    <span class="text-5xl block mb-3">🪪</span>
                    <p class="font-bold text-amber-700 text-sm">आधार कार्ड पडताळणी प्रलंबित आहे</p>
                    <p class="text-xs text-slate-500 mt-1 max-w-xs mx-auto">महिला व कौटुंबिक सुरक्षिततेसाठी ॲडमिन मंजुरीनंतरच कामे उपलब्ध होतील.</p>
                </div>`;
            jobCountBadge.innerText = "KYC Pending";
            return;
        }
        jobsContainer.innerHTML = `<div class="text-center py-10"><span class="text-5xl block mb-3">😴</span><p class="font-bold text-slate-700 text-sm">तुम्ही सध्या Duty OFF वर आहात</p></div>`;
        jobCountBadge.innerText = "0 New Jobs";
        return;
    }

    if (!allOrdersData) {
        jobsContainer.innerHTML = '<p class="text-slate-400 text-xs text-center py-10">सध्या एकही काम उपलब्ध नाही...</p>';
        jobCountBadge.innerText = "0 New Jobs";
        return;
    }

    jobsContainer.innerHTML = "";
    const keys = Object.keys(allOrdersData).reverse();

    // 10-Minute Emergency SOS Alert Check
    let pendingEmergencyOrder = null;
    let pendingEmergencyKey = null;
    keys.forEach(k => {
        const ord = allOrdersData[k];
        if (ord && ord.isEmergency && ord.status === 'Pending') {
            const isAreaMatch = isAreaMatching(ord.area, selectedArea);
            const isServiceMatch = (normalizeServiceName(ord.service) === normalizeServiceName(currentWorkerService));
            if (isAreaMatch && isServiceMatch && !pendingEmergencyOrder) {
                pendingEmergencyOrder = ord;
                pendingEmergencyKey = k;
            }
        }
    });

    if (pendingEmergencyOrder && isDutyOn && currentWorkerVerificationStatus === 'approved') {
        showEmergencySosAlert(pendingEmergencyKey, pendingEmergencyOrder);
    } else {
        hideEmergencySosAlert();
    }
    const activeOrderEntry = getActiveOrderForCurrentWorker();
    const activeOrderId = activeOrderEntry ? activeOrderEntry.orderId : null;
    let pendingCount = 0;
    let foundExclusiveOfferKey = null;
    let foundExclusiveOfferItem = null;

    if (workerTripMapOrderId && workerTripMapOrderId !== activeOrderId) {
        resetWorkerTripState();
    }

    keys.forEach(key => {
        const item = allOrdersData[key];
        const imgUrl = item.photoUrl || item.imageUrl || item.photo || item.image || null;
        const voiceUrl = item.voiceNoteUrl || item.voiceNote || item.audioUrl || null;
        const isAreaMatch = isAreaMatching(item.area, selectedArea);

        const jobService = normalizeServiceName(item.service);
        const workerService = normalizeServiceName(currentWorkerService);
        const isServiceMatch = (jobService === workerService || !jobService || !workerService);

        const photoHtml = imgUrl ? `<div class="my-2"><div class="relative cursor-pointer group rounded-xl overflow-hidden border border-slate-200" onclick="openImagePreview('${imgUrl}')"><img src="${imgUrl}" class="w-full h-44 object-cover"></div></div>` : '';
        const voiceHtml = voiceUrl ? `
            <div class="my-2.5 p-3 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-blue-50 border border-emerald-200/90 shadow-2xs space-y-2">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                        <span class="w-7 h-7 rounded-xl bg-emerald-600 text-white flex items-center justify-center text-xs shadow-xs shrink-0">
                            <i class="fa-solid fa-microphone"></i>
                        </span>
                        <div>
                            <h5 class="text-xs font-black text-slate-800">ग्राहकाचा व्हॉइस मेसेज (Customer Voice Note)</h5>
                            <p class="text-[10px] text-slate-500">कामाचे सविस्तर वर्णन ऐकण्यासाठी प्ले करा</p>
                        </div>
                    </div>
                    <span class="text-[10px] font-extrabold text-emerald-800 bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded-full flex items-center gap-1 shadow-2xs shrink-0">
                        <i class="fa-solid fa-volume-high text-emerald-600"></i> ऑडिओ उपलब्ध
                    </span>
                </div>
                <audio controls controlsList="nodownload" preload="metadata" class="w-full h-9 rounded-xl border border-emerald-200 bg-white" src="${voiceUrl}">
                    तुमच्या ब्राउझरमध्ये ऑडिओ प्लेअर सपोर्ट नाही.
                </audio>
            </div>` : '';

        // An assigned worker must finish the active order before seeing any
        // other pending order.  A pending job is visible only during this
        // worker's exclusive 30-second offer window.
        const isCurrentWorkersOffer = (!item.offerWorkerUid || Number(item.offerExpiresAt) <= orderNow() || item.offerWorkerUid === currentWorkerUid);
        // STTRICTLY ONE ORDER AT A TIME: Only render if pendingCount === 0
        if (pendingCount === 0 && !activeOrderId && item.status === 'Pending' && isAreaMatch && isServiceMatch && isCurrentWorkersOffer) {
            pendingCount++;
            foundExclusiveOfferKey = key;
            foundExclusiveOfferItem = item;
            const jobCard = document.createElement('div');
            jobCard.className = "bg-white border-2 border-blue-500 p-4 rounded-2xl shadow-lg space-y-3 relative overflow-hidden";

            const hasGps = !!(item.hasExactGps || (item.customerLat && item.customerLng));
            const mapQuery = hasGps ? `${item.customerLat},${item.customerLng}` : encodeURIComponent(item.address);
            const gpsBadge = hasGps ? `<span class="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full ml-1"><i class="fa-solid fa-crosshairs text-emerald-600"></i> अचूक GPS</span>` : '';

            jobCard.innerHTML = `
            <div class="flex justify-between items-start">
            <div><span class="bg-blue-100 text-blue-700 text-[11px] font-bold px-2.5 py-1 rounded-full">⚡ ${escapeHtml(item.service)}</span><h4 class="font-bold text-slate-800 text-sm mt-2"><i class="fa-solid fa-user text-blue-600"></i> ${escapeHtml(item.customerName)}</h4></div>
            <span class="text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">${escapeHtml(item.budget || "₹500")}</span>
            </div>
            <div class="text-xs text-slate-600 space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-100">
            <p><i class="fa-solid fa-location-dot text-red-500 mr-1.5"></i><strong>पत्ता:</strong> ${escapeHtml(item.address)}${gpsBadge}</p>
            <p><i class="fa-regular fa-calendar text-blue-500 mr-1.5"></i><strong>तारीख:</strong> ${item.date || 'Not specified'}</p>
            <p><i class="fa-regular fa-clock text-blue-500 mr-1.5"></i><strong>वेळ:</strong> ${item.time || 'Not specified'}</p>
            <p class="text-slate-400"><i class="fa-solid fa-shield-halved text-emerald-500 mr-1.5"></i>कॉलिंग सुविधा (Masked Call) On The Way केल्यानंतर सुरू होईल.</p>
            </div>
            ${voiceHtml}
            ${photoHtml}
            <div class="flex items-center justify-between text-xs font-bold text-amber-800 bg-amber-50 border border-amber-300 px-3 py-2 rounded-xl">
                <span class="flex items-center gap-1.5"><span class="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span> नवीन काम स्वीकारा</span>
                <span class="bg-amber-200/80 px-2.5 py-0.5 rounded-md font-extrabold" data-offer-expires="${item.offerExpiresAt}">30 sec left</span>
            </div>
            <div class="grid grid-cols-3 gap-2">
            <button onclick="acceptOrder('${key}')" class="col-span-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl text-xs transition shadow-md flex items-center justify-center gap-1.5">🤝 Accept Order</button>
            <button onclick="declineOrder('${key}')" class="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl text-xs transition flex items-center justify-center gap-1 border border-slate-200" title="हे काम सोडून पुढील काम पहा">❌ Skip</button>
            </div>
            <a href="https://maps.google.com/?q=${mapQuery}" target="_blank" class="block text-center text-[11px] font-bold text-emerald-600 hover:underline py-1"><i class="fa-solid fa-map-location-dot mr-1"></i> नकाशावर पत्ता पहा</a>`;
            jobsContainer.appendChild(jobCard);
        }

        if ((item.status === 'Accepted' || item.status === 'On The Way' || item.status === 'Reached Location' || item.status === 'In Progress') && key === activeOrderId) {
            const rawCustPhone = item.customerMobile || '';
            const cleanCustDigits = String(rawCustPhone).replace(/[^\d+]/g, '');
            const custTelHref = cleanCustDigits
                ? (cleanCustDigits.startsWith('+') ? `tel:${cleanCustDigits}` : `tel:+91${cleanCustDigits.slice(-10)}`)
                : '#';
            const maskedCustPhone = (window.SpeedyHomeCallMasking || window.GharBandhuCallMasking)
                ? (window.SpeedyHomeCallMasking || window.GharBandhuCallMasking).maskDisplayNumber(rawCustPhone)
                : (rawCustPhone ? '+91 ••••• ••' + String(rawCustPhone).slice(-3) : 'उपलब्ध नाही');

            if (window.SpeedyHomeCallMasking && window.SpeedyHomeCallMasking.listenForIncomingCalls) {
                window.SpeedyHomeCallMasking.listenForIncomingCalls(key, 'worker');
            }
            const activeHasGps = !!(item.hasExactGps || (item.customerLat && item.customerLng));
            const activeNavDest = activeHasGps ? `${item.customerLat},${item.customerLng}` : encodeURIComponent(item.address);
            const activeGpsBadge = activeHasGps ? `<span class="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full ml-1"><i class="fa-solid fa-crosshairs text-emerald-600"></i> अचूक GPS</span>` : '';

            const isSosDispatched = !!(item.assignedBy && (item.assignedBy.includes('Force Dispatch') || item.assignedBy.includes('SOS')));
            const activeCard = document.createElement('div');
            activeCard.className = isSosDispatched
                ? "bg-white p-5 rounded-2xl border-2 border-amber-500 shadow-xl space-y-4 ring-2 ring-amber-400/30"
                : "bg-white p-5 rounded-2xl border border-emerald-200 shadow-md space-y-4";
            activeCard.innerHTML = `
            <div class="flex justify-between items-center border-b pb-3 border-slate-100 flex-wrap gap-2">
            <div class="flex items-center gap-1.5 flex-wrap">
                <span class="font-bold text-slate-800 text-xs">🛠️ Active Task In-Progress</span>
                ${isSosDispatched ? `<span class="bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-[10px] px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 shadow-sm"><i class="fa-solid fa-bolt text-amber-900 animate-pulse"></i> ⚡ ॲडमिन इमर्जन्सी डिस्पॅच</span>` : ''}
            </div>
            <span class="text-[10px] font-bold px-2.5 py-1 rounded-full ${item.status === 'In Progress' ? 'bg-amber-100 text-amber-800 border border-amber-300' : 'bg-emerald-100 text-emerald-700'}">${item.status}</span>
            </div>

            <div class="bg-blue-50/70 p-3.5 rounded-xl border border-blue-100 text-xs space-y-1.5 text-slate-700">
            <p><strong>ग्राहक:</strong> ${item.customerName}</p>
            <p><strong>सेवा:</strong> ${item.service}</p>
            <p><strong>पत्ता:</strong> ${escapeHtml(item.address)}${activeGpsBadge}</p>
            <p><strong>तारीख:</strong> ${item.date || 'Not specified'}</p>
            <p><strong>वेळ:</strong> ${item.time || 'Not specified'}</p>
            ${(item.status === 'On The Way' || item.status === 'Reached Location' || item.status === 'In Progress')
                ? `<div class="bg-white p-3 rounded-xl border border-emerald-200 space-y-2 mt-2">
                    <div class="flex items-center justify-between">
                        <span class="text-[11px] font-bold text-slate-700"><i class="fa-solid fa-shield-halved text-emerald-600"></i> ग्राहक संपर्क:</span>
                        <span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">सुरक्षित संपर्क</span>
                    </div>
                    <p class="text-xs text-slate-700"><strong>ग्राहक:</strong> ${item.customerName || 'Customer'} (<span class="font-bold text-blue-600">${maskedCustPhone}</span>)</p>
                    <button type="button" onclick="window.SpeedyHomeCallMasking && window.SpeedyHomeCallMasking.startMaskedVoiceCall('${key}', 'worker', '${escapeHtml(item.customerName || 'Customer')}', '${cleanCustDigits}')" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 px-3 rounded-xl transition shadow-sm flex items-center justify-center gap-2 cursor-pointer">
                        <i class="fa-solid fa-phone"></i> ग्राहकाला मास्क कॉल करा (WebRTC)
                    </button>
                   </div>`
                : `<p class="text-slate-500"><i class="fa-solid fa-lock mr-1"></i>कॉलिंग सुविधा On The Way केल्यानंतर सुरू होईल.</p>`}
            </div>
            ${voiceHtml}
            ${photoHtml}
            <!-- Primary Next-Step Action Card (Always Visible At Top Without Scrolling Past Map) -->
            ${item.status === 'Accepted' ? `
            <div class="pt-1 space-y-2">
                <div class="flex items-center justify-between text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-2 rounded-lg"><span>Mark On The Way within 15 minutes</span><span data-on-the-way-deadline="${item.onTheWayDeadline || orderNow()}">15:00 left to start</span></div>
                <button onclick="updateStatus('${key}', 'On The Way')" class="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition shadow-md flex items-center justify-center gap-2 cursor-pointer">
                    🚗 On The Way (ग्राहकाकडे निघा)
                </button>
            </div>
            ` : item.status === 'On The Way' ? `
            <div class="pt-1">
                <button onclick="updateStatus('${key}', 'Reached Location')" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition shadow-md flex items-center justify-center gap-2 cursor-pointer">
                    📍 Reached at Location (लोकेशनवर पोहोचलो)
                </button>
            </div>
            ` : item.status === 'Reached Location' ? `
            <div class="pt-1 bg-gradient-to-br from-purple-50 to-indigo-50 border-2 border-purple-300 rounded-2xl p-3.5 space-y-2 shadow-sm">
                <div class="flex items-center justify-between">
                    <span class="text-xs font-black text-purple-900 flex items-center gap-1.5">
                        <span class="w-2.5 h-2.5 rounded-full bg-purple-600 animate-ping"></span>
                        📍 तुम्ही लोकेशनवर पोहोचला आहात!
                    </span>
                    <span class="text-[10px] font-bold bg-purple-600 text-white px-2 py-0.5 rounded-full">Step: Start Work</span>
                </div>
                <p class="text-[11px] text-purple-800 leading-snug">काम सुरू करण्यासाठी ग्राहकाच्या स्क्रीनवरील किंवा 'Your Orders' मधील QR कोड स्कॅन करा किंवा ४-अंकी Start PIN टाका:</p>
                <button onclick="openWorkerQrScannerModal('${key}')" class="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-extrabold py-3 px-4 rounded-xl text-xs sm:text-sm transition shadow-lg flex items-center justify-center gap-2 cursor-pointer">
                    <i class="fa-solid fa-qrcode text-base"></i> ग्राहकाचा QR स्कॅन करा / Start PIN टाका
                </button>
            </div>
            ` : item.status === 'In Progress' ? `
            <!-- Live Running Meter & Action Controls -->
            <div class="pt-1 space-y-2.5">
                <div class="bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-3.5 rounded-2xl shadow-md border border-indigo-900/50">
                    <div class="flex items-center justify-between text-[11px] mb-1.5 pb-1 border-b border-white/10">
                        <span id="workerMeterLiveBadge_${key}" class="inline-flex items-center gap-1 font-bold ${item.isWorkPaused ? 'text-amber-300' : 'text-emerald-400'}">
                            <i class="fa-solid ${item.isWorkPaused ? 'fa-circle-pause' : 'fa-circle-dot'} animate-pulse"></i>
                            ${item.isWorkPaused ? 'काम पॉज आहे (सामान खरेदी)' : 'काम चालू आहे (Live Work)'}
                        </span>
                        <span class="text-slate-300 text-[10px]">₹३ / मिनिट दर (Base ₹६०)</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <div>
                            <span class="text-[10px] text-slate-400 block">वेळ (Duration):</span>
                            <span id="workerLiveTimerDisplay_${key}" class="text-xl font-mono font-black text-amber-300">00:00:00</span>
                        </div>
                        <div class="text-right">
                            <span class="text-[10px] text-slate-400 block">चालू बिल (Live Fare):</span>
                            <span id="workerLiveFareDisplay_${key}" class="text-2xl font-black text-emerald-400">₹60</span>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-2">
                    <button onclick="toggleWorkerJobPause('${key}')" class="py-2.5 px-3 rounded-xl font-bold text-xs transition shadow-sm flex items-center justify-center gap-1.5 ${item.isWorkPaused ? 'bg-amber-500 hover:bg-amber-600 text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'}">
                        ${item.isWorkPaused ? '<i class="fa-solid fa-play mr-1"></i> Resume Work (OTP)' : '<i class="fa-solid fa-pause mr-1"></i> Pause (सामान)'}
                    </button>
                    <button onclick="openWorkCompletionOtpModal('${key}')" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-3 rounded-xl text-xs transition shadow-md flex items-center justify-center gap-1.5">
                        <i class="fa-solid fa-flag-checkered mr-1"></i> Complete Work
                    </button>
                </div>
            </div>
            ` : `
            <div class="pt-1">
                <button onclick="updateStatus('${key}', 'Completed')" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition shadow-sm flex items-center justify-center gap-2">
                    ✓ Complete Work (काम पूर्ण झाले)
                </button>
            </div>
            `}
             <div class="worker-live-card">
                 <div class="flex items-center justify-between gap-3 mb-3">
                     <span class="text-xs font-black tracking-[.12em] text-slate-900 flex items-center gap-2">
                         <span class="live-dot"></span>
                         🛵 LIVE GPS & ROUTE TRACKING
                     </span>
                     <span id="workerTripStatus" class="text-[10px] font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">Ready to start</span>
                 </div>
                 <div class="worker-live-map-shell">
                     <span class="live-map-chip"><i class="fa-solid fa-motorcycle text-blue-600"></i> थेट रस्ता (Live Route)</span>
                     <div id="workerTripMap" aria-label="Worker live route map"></div>
                     <div class="tracking-eta-card">
                         <div class="flex items-center justify-between gap-4">
                             <div>
                                 <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">ग्राहकाचे अंतर</span>
                                 <strong id="workerTripDistance" class="text-blue-600 text-sm">--</strong>
                             </div>
                             <div class="border-l border-slate-200 pl-3">
                                 <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">अंदाजे वेळ</span>
                                 <strong id="workerTripEta" class="text-emerald-600 text-sm">--</strong>
                             </div>
                         </div>
                     </div>
                 </div>
                 <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 mt-3">
                     <span id="workerTripLocationMeta" class="text-[10px] text-slate-500 flex items-center gap-1">
                         <i class="fa-solid fa-satellite-dish text-emerald-500"></i> On The Way केल्यावर live GPS सुरू होईल
                     </span>
                     <a id="workerNavBtn" href="https://www.google.com/maps/dir/?api=1&destination=${activeNavDest}" target="_blank" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-1.5 px-3 rounded-xl text-[11px] transition shadow-sm flex items-center justify-center gap-1.5 shrink-0">
                         <i class="fa-solid fa-diamond-turn-right"></i> Google Navigation
                     </a>
                 </div>
             </div>
            <div class="grid grid-cols-2 gap-2">
            <a href="https://maps.google.com/?q=${activeNavDest}" target="_blank" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs transition shadow-sm flex items-center justify-center gap-1.5">📍 Map</a>
            <button onclick="openChatModal('${key}', '${item.customerName}')" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs transition shadow-sm flex items-center justify-center gap-1.5">💬 Chat</button>
            </div>`;
            // Determine if running in APK mobile app environment
            const isAppMode = document.documentElement.classList.contains('is-app-env') ||
                              document.documentElement.classList.contains('is-mobile-app') ||
                              sessionStorage.getItem('gharmitra_is_app') === 'true' ||
                              sessionStorage.getItem('gharmitra_mobile_app_mode') === 'true';

            const apkAcceptedContainer = document.getElementById('apkAcceptedJobsContainer');
            if (apkAcceptedContainer) apkAcceptedContainer.innerHTML = '';
            acceptedContainer.innerHTML = '';

            // Mount activeCard directly into the active/visible container so Leaflet binds to real DOM!
            if (isAppMode && apkAcceptedContainer) {
                apkAcceptedContainer.appendChild(activeCard);
            } else {
                acceptedContainer.appendChild(activeCard);
            }

            workerTripMapOrderId = key;
            ensureWorkerTripMap();
            updateWorkerTripStatus(item.status);
            if (workerTripLastLocation) {
                updateWorkerTripMap(key, workerTripLastLocation);
            }

            if (item.status === 'On The Way') {
                startLocationSharing(key);
            } else if (item.status === 'In Progress') {
                startWorkerLiveTimerInterval(key, item);
            } else {
                if (_workerLiveTimerInterval) {
                    clearInterval(_workerLiveTimerInterval);
                    _workerLiveTimerInterval = null;
                }
            }
        }
    });

    if (activeOrderId) {
        pendingCount = 0;
        if (activeOrderEntry.order.status === 'Accepted') {
            stopLocationSharing(activeOrderId, false);
        }
        stopOrderAlert();
    } else if (foundExclusiveOfferKey && foundExclusiveOfferItem) {
        startOrderAlert(foundExclusiveOfferKey, foundExclusiveOfferItem);
    } else {
        stopOrderAlert();
    }

    jobCountBadge.innerText = `${pendingCount} New Jobs`;
    updateDeadlineLabels();

    // Sync available jobs into APK app container (DO NOT overwrite acceptedContainer with innerHTML!)
    const apkJobsContainer = document.getElementById('apkAvailableJobsContainer');
    const apkJobCountBadgeSub = document.getElementById('apkJobCountBadgeSub');
    if (apkJobsContainer && jobsContainer) {
        apkJobsContainer.innerHTML = jobsContainer.innerHTML;
    }
    if (apkJobCountBadgeSub) {
        apkJobCountBadgeSub.innerText = `${pendingCount} New Jobs`;
    }

    syncApkDashboardData();
}

function acceptOrder(orderId) {
    stopOrderAlert();
    if (!currentWorkerUid) {
        currentWorkerUid = getLocalWorkerId();
    }
    if (!currentWorkerUid) {
        alert("Order accept करण्यासाठी आधी Worker account ने login करा.");
        return;
    }

    const activeOrder = getActiveOrderForCurrentWorker();
    if (activeOrder) {
        alert("तुमच्याकडे आधीच एक active order आहे. ती पूर्ण केल्यानंतरच नवीन order दिसेल.");
        return;
    }

    const activeLockRef = database.ref("workers/" + currentWorkerUid + "/activeOrderId");
    activeLockRef.transaction(
        activeOrderId => activeOrderId || orderId,
        (lockError, lockCommitted) => {
            if (lockError) {
                alert("Order accept करताना अडचण आली. पुन्हा प्रयत्न करा.");
                return;
            }

            if (!lockCommitted) {
                alert("तुमच्याकडे आधीच एक active order आहे. ती पूर्ण केल्यानंतरच नवीन order दिसेल.");
                renderJobs();
                return;
            }

            database.ref("orders/" + orderId).transaction(
                order => {
                    if (!order || order.status !== 'Pending' || order.workerUid) {
                        return;
                    }
                    // If currently reserved exclusively by ANOTHER worker and not expired, cannot accept
                    if (order.offerWorkerUid && order.offerWorkerUid !== currentWorkerUid && Number(order.offerExpiresAt) > orderNow()) {
                        return;
                    }

                    return {
                        ...order,
                        status: "Accepted",
                        workerUid: currentWorkerUid,
                        workerId: currentWorkerUid,
                        workerMobile: getCurrentWorkerMobile(),
                        workerName: document.getElementById('workerUsername')?.innerText || 'Worker',
                        workerPhoto: document.getElementById('workerHeaderAvatar')?.src || '',
                        acceptedAt: firebase.database.ServerValue.TIMESTAMP,
                        onTheWayDeadline: orderNow() + ON_THE_WAY_WINDOW_MS,
                        offerWorkerUid: null,
                        offeredAt: null,
                        offerExpiresAt: null
                    };
                },
                (orderError, orderCommitted) => {
                    if (orderError || !orderCommitted) {
                        releaseActiveOrderLock(orderId);
                        alert(orderError ? "Order accept करताना अडचण आली." : "ही order दुसऱ्या worker ने आधीच accept केली आहे.");
                        return;
                    }

                    queueNotification(orderId, 'order_accepted', {
                        workerMobile: getCurrentWorkerMobile(),
                        customerMobile: allOrdersData?.[orderId]?.customerMobile || ''
                    });
                    if (allOrdersData?.[orderId]) {
                        triggerWhatsAppAlertsOnOrderAccept(orderId, allOrdersData[orderId], getCurrentWorkerMobile());
                    }
                    alert("तुम्ही हे काम यशस्वीरीत्या स्वीकारले आहे! 15 मिनिटांच्या आत On The Way करा.");
                }
            );
        }
    );
}



// =========================================================
// Work Completion OTP Verification Functions
// =========================================================

function openWorkCompletionOtpModal(orderId) {
    const activeOrder = getActiveOrderForCurrentWorker();
    if (!activeOrder || activeOrder.orderId !== orderId) {
        alert("ही order तुमची active order नाही.");
        return;
    }

    currentCompletingOrderId = orderId;
    const orderData = activeOrder.order;
    const modal = document.getElementById('completionOtpModal');
    const input = document.getElementById('workCompletionOtpInput');
    const statusMsg = document.getElementById('completionOtpStatusMsg');

    if (input) input.value = '';
    if (statusMsg) {
        statusMsg.className = 'hidden';
        statusMsg.innerText = '';
    }

    // Generate or read 4-digit OTP (Always sync completionOtp & completionOtpHash to Firebase so customer sees it on screen)
    let otp = orderData.completionOtp;
    if (!otp) {
        otp = String(Math.floor(1000 + Math.random() * 9000));
        orderData.completionOtp = otp;
        database.ref("orders/" + orderId).update({
            completionOtp: otp,
            otpGeneratedAt: firebase.database.ServerValue.TIMESTAMP
        });
        computeSha256(otp + "_" + orderId).then(otpHash => {
            database.ref("orders/" + orderId).update({
                completionOtpHash: otpHash,
                otpGeneratedAt: firebase.database.ServerValue.TIMESTAMP
            });
        });
    } else if (!orderData.completionOtpHash) {
        computeSha256(String(otp) + "_" + orderId).then(otpHash => {
            database.ref("orders/" + orderId).update({
                completionOtpHash: otpHash
            });
        });
    }

    // Send email to customer via EmailJS
    sendCompletionOtpEmail(orderData, otp);

    // Calculate final minute fare summary
    const now = Date.now();
    const startedAt = Number(orderData.workStartedAt || now);
    let pausedSec = Number(orderData.totalPausedSeconds || 0);
    if (orderData.isWorkPaused && orderData.workCurrentPauseStartedAt) {
        pausedSec += Math.floor((now - Number(orderData.workCurrentPauseStartedAt)) / 1000);
    }
    const netActiveSec = Math.max(0, Math.floor((now - startedAt) / 1000) - pausedSec);
    const billedMins = Math.max(1, Math.ceil(netActiveSec / 60));
    let finalFare = 60;
    if (billedMins > 20) {
        finalFare = 60 + ((billedMins - 20) * 3);
    }

    const activeTimeEl = document.getElementById('completionSummaryActiveTime');
    const pausedTimeEl = document.getElementById('completionSummaryPausedTime');
    const laborFareEl = document.getElementById('completionSummaryLaborFare');
    const totalFareEl = document.getElementById('completionSummaryTotalFare');

    if (activeTimeEl) activeTimeEl.innerText = `${billedMins} मिनिटे (${Math.floor(netActiveSec / 60)} मि. ${netActiveSec % 60} से.)`;
    if (pausedTimeEl) pausedTimeEl.innerText = `${Math.floor(pausedSec / 60)} मिनिटे`;
    if (laborFareEl) laborFareEl.innerText = `₹${finalFare}`;

    window._workerCurrentLaborFare = finalFare;
    window._workerCurrentOrderId = orderId;

    const existingMatCost = Number(orderData.materialCost || 0);
    const costInput = document.getElementById('workerMaterialCostInput');
    const itemsInput = document.getElementById('workerMaterialItemsInput');
    const previewBox = document.getElementById('workerReceiptPreviewBox');
    const previewImg = document.getElementById('workerReceiptPreviewImg');

    if (existingMatCost > 0) {
        if (costInput) costInput.value = existingMatCost;
        if (itemsInput) itemsInput.value = orderData.materialItems || '';
        if (orderData.materialReceiptUrl) {
            window._workerReceiptDataUrl = orderData.materialReceiptUrl;
            if (previewImg) previewImg.src = orderData.materialReceiptUrl;
            if (previewBox) previewBox.classList.remove('hidden');
        }
        setWorkerMaterialMode(true, false);
    } else {
        if (costInput) costInput.value = '';
        if (itemsInput) itemsInput.value = '';
        window._workerReceiptDataUrl = null;
        if (previewBox) previewBox.classList.add('hidden');
        setWorkerMaterialMode(false, false);
    }

    calculateWorkerCombinedBill();

    if (modal) modal.classList.remove('hidden');
    if (input) setTimeout(() => input.focus(), 150);
}

function closeCompletionOtpModal() {
    const modal = document.getElementById('completionOtpModal');
    if (modal) modal.classList.add('hidden');
    const input = document.getElementById('workCompletionOtpInput');
    if (input) input.value = '';
}

function sendCompletionOtpEmail(orderData, otp) {
    let customerEmail = orderData.customerEmail || '';
    if (!customerEmail && orderData.customerMobile) {
        const savedUser = localStorage.getItem('gharmitra_user_customer_' + orderData.customerMobile) || localStorage.getItem('gharmitra_user_' + orderData.customerMobile);
        if (savedUser) {
            try { customerEmail = JSON.parse(savedUser).email || ''; } catch(e) {}
        }
    }

    if (customerEmail && window.emailjs) {
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
            to_email: customerEmail,
            email: customerEmail,
            user_email: customerEmail,
            otp_code: otp,
            message: `SpeedyHome.online काम पूर्ण करण्यासाठी OTP आहे: ${otp}. काम पूर्ण झाल्यावर हा ४-अंकी OTP कामगाराला सांगा.`
        }).then(() => {
            console.log("Work Completion OTP sent to email:", customerEmail);
        }).catch(err => {
            console.warn("EmailJS sending error:", err);
        });
    }
}

function resendCompletionOtp() {
    if (!currentCompletingOrderId) return;
    const activeOrder = getActiveOrderForCurrentWorker();
    if (!activeOrder) return;

    const resendBtn = document.getElementById('resendOtpBtn');
    if (resendBtn) resendBtn.innerText = "पाठवत आहे...";

    const newOtp = String(Math.floor(1000 + Math.random() * 9000));
    computeSha256(newOtp + "_" + currentCompletingOrderId).then(otpHash => {
        activeOrder.order.completionOtp = newOtp;
        activeOrder.order.completionOtpHash = otpHash;
        return database.ref("orders/" + currentCompletingOrderId).update({
            completionOtp: newOtp,
            completionOtpHash: otpHash,
            otpGeneratedAt: firebase.database.ServerValue.TIMESTAMP
        });
    }).then(() => {
        sendCompletionOtpEmail(activeOrder.order, newOtp);
        const statusMsg = document.getElementById('completionOtpStatusMsg');
        if (statusMsg) {
            statusMsg.className = 'text-xs font-bold p-2.5 rounded-xl text-center bg-blue-50 text-blue-700 border border-blue-200 block';
            statusMsg.innerText = 'नवा ४-अंकी OTP ग्राहकाच्या ईमेलवर व स्क्रीनवर पाठवला आहे!';
        }
    }).finally(() => {
        if (resendBtn) resendBtn.innerHTML = '<i class="fa-solid fa-rotate-right mr-1"></i> OTP पुन्हा पाठवा (Resend OTP)';
    });
}

function verifyAndCompleteWork() {
    if (!currentCompletingOrderId) return;
    const input = document.getElementById('workCompletionOtpInput');
    const enteredOtp = (input ? input.value : '').trim();
    const statusMsg = document.getElementById('completionOtpStatusMsg');

    if (enteredOtp.length !== 4) {
        if (statusMsg) {
            statusMsg.className = 'text-xs font-bold p-2.5 rounded-xl text-center bg-red-50 text-red-600 border border-red-200 block';
            statusMsg.innerText = 'कृपया ग्राहकाकडून ४-अंकी OTP घेऊन येथे टाका.';
        }
        return;
    }

    // Verify OTP from Firebase directly to prevent any bypass
    database.ref("orders/" + currentCompletingOrderId).once("value").then(snap => {
        const orderData = snap.val();
        if (!orderData) {
            alert("ऑर्डर सापडली नाही.");
            return;
        }

        computeSha256(enteredOtp + "_" + currentCompletingOrderId).then(enteredHash => {
        const storedHash = orderData.completionOtpHash;
        const legacyPlainOtp = String(orderData.completionOtp || '').trim();
        const isMatch = (storedHash && enteredHash === storedHash) || (legacyPlainOtp && enteredOtp === legacyPlainOtp);

        if (!isMatch) {
            if (statusMsg) {
                statusMsg.className = 'text-xs font-bold p-2.5 rounded-xl text-center bg-red-50 text-red-600 border border-red-200 block animate-shake';
                statusMsg.innerText = '❌ चुकीचा OTP! ग्राहकाच्या ईमेल किंवा स्क्रीनवरील योग्य OTP टाका.';
            }
            return;
        }

        finalizeOrderCompletion(currentCompletingOrderId);
    });
    return;
    if (false) {
            if (statusMsg) {
                statusMsg.className = 'text-xs font-bold p-2.5 rounded-xl text-center bg-red-50 text-red-600 border border-red-200 block animate-shake';
                statusMsg.innerText = '❌ चुकीचा OTP! ग्राहकाच्या ईमेल किंवा स्क्रीनवरील योग्य OTP टाका.';
            }
            return;
        }

        // OTP Verified Successfully! Finalize work completion
        finalizeOrderCompletion(currentCompletingOrderId);
    });
}

function finalizeOrderCompletion(orderId) {
    stopOrderAlert();
    if (_workerLiveTimerInterval) {
        clearInterval(_workerLiveTimerInterval);
        _workerLiveTimerInterval = null;
    }
    const btn = document.getElementById('verifyOtpBtn');
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> पूर्ण करत आहे...';
    }

    const activeOrder = getActiveOrderForCurrentWorker();
    const orderData = (activeOrder && activeOrder.orderId === orderId) ? activeOrder.order : {};
    const now = Date.now();
    const startedAt = Number(orderData.workStartedAt || now);
    let pausedSec = Number(orderData.totalPausedSeconds || 0);
    if (orderData.isWorkPaused && orderData.workCurrentPauseStartedAt) {
        pausedSec += Math.floor((now - Number(orderData.workCurrentPauseStartedAt)) / 1000);
    }
    const netActiveSec = Math.max(0, Math.floor((now - startedAt) / 1000) - pausedSec);
    const billedMins = Math.max(1, Math.ceil(netActiveSec / 60));
    let finalFare = 60;
    if (billedMins > 20) {
        finalFare = 60 + ((billedMins - 20) * 3);
    }

    const matCost = Number(orderData.materialCost || 0);
    const totalCombinedFare = finalFare + matCost;
    const matItems = orderData.materialItems || '';
    const receiptUrl = orderData.materialReceiptUrl || null;

    stopLocationSharing(orderId, true).then(() =>
        database.ref("orders/" + orderId).update({
            status: 'Completed',
            workerLocation: null,
            completionOtpVerified: true,
            laborAmount: finalFare,
            materialCost: matCost,
            materialItems: matItems,
            materialReceiptUrl: receiptUrl,
            finalAmount: totalCombinedFare,
            orderAmount: totalCombinedFare,
            budget: matCost > 0 ? `₹${totalCombinedFare} (मजुरी: ₹${finalFare} + साहित्य: ₹${matCost})` : `₹${totalCombinedFare} (${billedMins} मि. काम)`,
            totalWorkMinutes: billedMins,
            totalPausedSeconds: pausedSec,
            offerWorkerUid: null,
            offerExpiresAt: null,
            offeredAt: null,
            completedAt: firebase.database.ServerValue.TIMESTAMP
        })
    ).then(() => {
        return releaseActiveOrderLock(orderId);
    }).then(() => {
        stopOrderAlert();
        closeCompletionOtpModal();

        // Check if this was a 10-Minute Emergency SOS Order: Credit ₹30 extra bonus!
        database.ref("orders/" + orderId).once("value").then((snap) => {
            const ordData = snap.val();
            if (ordData && ordData.isEmergency && ordData.emergencyBonusToWorker === 30 && !ordData.bonusCredited) {
                const bonusAmount = 30;
                const workerId = (workerProfile && workerProfile.uid) || currentWorkerUid || ('local_worker_' + currentWorkerMobile);
                if (workerId) {
                    database.ref('workers/' + workerId + '/walletBalance').transaction((curr) => {
                        return (curr || 0) + bonusAmount;
                    });
                    database.ref('walletTransactions/' + workerId).push({
                        type: 'CREDIT',
                        amount: bonusAmount,
                        reason: 'Emergency SOS Extra Bonus (१०-मिनिट काम पूर्ण)',
                        orderId: orderId,
                        timestamp: firebase.database.ServerValue.TIMESTAMP
                    });
                    database.ref('orders/' + orderId).update({
                        bonusCredited: true,
                        bonusCreditedAt: firebase.database.ServerValue.TIMESTAMP
                    });
                    if (typeof showApkToast === 'function') {
                        showApkToast("🎉 ₹३० इमर्जन्सी एक्स्ट्रा बोनस तुमच्या वॉलेटमध्ये जमा झाला!");
                    }
                }
            }
        }).catch(err => console.error('Bonus credit error:', err));

        // Check for Customer SpeedyHome VIP Club Reward (10% Cashback on 3rd Order milestone)
        database.ref("orders/" + orderId).once("value").then((snap) => {
            const ordData = snap.val();
            if (!ordData) return;
            const custMob = String(ordData.customerMobile || '').replace(/\D/g, '').slice(-10);
            if (custMob && custMob.length === 10 && !ordData.vipCashbackAwarded) {
                database.ref("orders").once("value").then((allOrdersSnap) => {
                    const allOrders = allOrdersSnap.val() || {};
                    let completedCount = 0;
                    Object.keys(allOrders).forEach(k => {
                        const o = allOrders[k];
                        if (o && o.status === 'Completed' && String(o.customerMobile || '').replace(/\D/g, '').slice(-10) === custMob) {
                            completedCount++;
                        }
                    });

                    // If this completion marks the 3rd, 6th, 9th, etc. completed order for customer!
                    if (completedCount > 0 && completedCount % 3 === 0) {
                        // Sort completed orders to accurately check the previous 2 orders in this cycle
                        const custCompletedOrders = [];
                        Object.keys(allOrders).forEach(k => {
                            const o = allOrders[k];
                            if (o && o.status === 'Completed' && String(o.customerMobile || '').replace(/\D/g, '').slice(-10) === custMob) {
                                custCompletedOrders.push({ id: k, ...o });
                            }
                        });
                        custCompletedOrders.sort((a, b) => (Number(a.completedAt || a.timestamp) || 0) - (Number(b.completedAt || b.timestamp) || 0));

                        // Get previous 2 orders in this cycle
                        const len = custCompletedOrders.length;
                        const ord1 = custCompletedOrders[len - 3];
                        const ord2 = custCompletedOrders[len - 2];

                        const getAmt = (o) => {
                            if (!o) return 0;
                            if (typeof o.orderAmount === 'number' && o.orderAmount > 0) return o.orderAmount;
                            const r = String(o.budget || '').split('(')[0];
                            const m = r.match(/\d+/);
                            return m ? parseInt(m[0], 10) : 500;
                        };

                        const amt1 = getAmt(ord1);
                        const amt2 = getAmt(ord2);
                        const prevTwoTotal = amt1 + amt2;

                        // Condition: First 2 orders MUST total at least ₹5,000 (e.g. 3k + 3k = 6k >= 5k; if 2k + 2k = 4k < 5k -> not eligible)
                        if (prevTwoTotal >= 5000) {
                            const budgetNum = getAmt(ordData);
                            const cashbackAmount = Math.max(30, Math.round(budgetNum * 0.10));

                            database.ref('customers/' + custMob + '/walletBalance').transaction((b) => (b || 0) + cashbackAmount);
                            database.ref('customers/' + custMob + '/walletTransactions').push({
                                type: 'CREDIT',
                                amount: cashbackAmount,
                                reason: `👑 VIP क्लब ३-ऑर्डर रिवॉर्ड (१०% कॅशबॅक - मागील २ ऑर्डर्स एकूण ₹${prevTwoTotal})`,
                                orderId: orderId,
                                timestamp: firebase.database.ServerValue.TIMESTAMP
                            });
                            database.ref('orders/' + orderId).update({
                                vipCashbackAwarded: true,
                                vipCashbackAmount: cashbackAmount,
                                vipCycleTwoOrdersTotal: prevTwoTotal
                            });
                            if (typeof showApkToast === 'function') {
                                showApkToast(`🎉 ग्राहकाला ३-ऑर्डर VIP रिवॉर्ड अंतर्गत ₹${cashbackAmount} कॅशबॅक जमा झाला!`);
                            }
                        } else {
                            database.ref('orders/' + orderId).update({
                                vipCashbackAwarded: false,
                                vipCashbackReason: `पहिल्या २ ऑर्डर्सचे एकूण बिल ₹${prevTwoTotal} (किमान ₹५,००० पेक्षा कमी)`,
                                vipCycleTwoOrdersTotal: prevTwoTotal
                            });
                            if (typeof showApkToast === 'function') {
                                showApkToast(`मागील २ ऑर्डर्स ₹५,००० पेक्षा कमी असल्याने (₹${prevTwoTotal}) कॅशबॅक लागू झाला नाही.`);
                            }
                        }
                    }
                }).catch(err => console.warn('Customer VIP check error:', err));
            }
        }).catch(err => console.error('Order read error for VIP:', err));

        // Tiered Commission deduction from worker wallet on completing the order:
        // - छोट्या दुरुस्ती कामांवर (₹150 ते ₹1,000 पर्यंत): फक्त 8%
        // - मध्यम/मोठ्या कामांवर (₹1,001 ते ₹3,000): 9%
        // - खूप मोठ्या कामांवर (₹3,001 ते ₹10,000+): 10%
        // - साहित्याच्या बिलावर (Material Cost): 0% कमिशन (कमिशन-मुक्त)
        database.ref("orders/" + orderId).once("value").then((snap) => {
            const ordData = snap.val();
            if (!ordData || ordData.commissionDeducted) return;

            // CRITICAL RULE: Commission is tiered ONLY on laborAmount (मजुरी), 0% on materialCost (साहित्य)!
            const laborFare = (typeof ordData.laborAmount === 'number' && ordData.laborAmount > 0)
                ? ordData.laborAmount
                : ((typeof ordData.orderAmount === 'number' && ordData.orderAmount > 0) ? ordData.orderAmount : 60);

            const matCost = Number(ordData.materialCost || 0);

            let commissionPercent = 8;
            let slabLabel = "छोटी दुरुस्ती (₹१,००० पर्यंत @ ८%)";
            if (laborFare > 3000) {
                commissionPercent = 10;
                slabLabel = "मोठे काम (₹३,०००+ @ १०%)";
            } else if (laborFare > 1000) {
                commissionPercent = 9;
                slabLabel = "मोठे काम (₹१,०००-₹३,००० @ ९%)";
            } else {
                commissionPercent = 8;
                slabLabel = "छोटी दुरुस्ती (₹१,००० पर्यंत @ ८%)";
            }

            const commission = Math.max(1, Math.round(laborFare * (commissionPercent / 100)));

            const workerId = (typeof workerProfile !== 'undefined' && workerProfile && workerProfile.uid) || 
                             (typeof currentWorkerUid !== 'undefined' && currentWorkerUid) || 
                             ('local_worker_' + (typeof getCurrentWorkerMobile === 'function' ? getCurrentWorkerMobile() : ''));

            if (workerId) {
                // Deduct tiered commission from worker wallet in Firebase
                database.ref('workers/' + workerId + '/wallet').transaction((curr) => {
                    return Math.max(0, (Number(curr) || 50) - commission);
                });
                database.ref('workers/' + workerId + '/walletBalance').transaction((curr) => {
                    return Math.max(0, (Number(curr) || 50) - commission);
                });

                // Record debit transaction in passbook
                database.ref('walletTransactions/' + workerId).push({
                    type: 'DEBIT',
                    amount: commission,
                    reason: `स्पीडीहोम कमिशन (${commissionPercent}% मजुरीवर वजावट - ${slabLabel}) - ₹${laborFare} मजुरी ${matCost > 0 ? `(साहित्य ₹${matCost} कमिशन-मुक्त)` : ""}`,
                    orderId: orderId,
                    timestamp: firebase.database.ServerValue.TIMESTAMP
                });

                // Mark order as commission deducted
                database.ref('orders/' + orderId).update({
                    commissionDeducted: true,
                    commissionAmount: commission,
                    commissionPercentage: commissionPercent,
                    commissionDeductedAt: firebase.database.ServerValue.TIMESTAMP
                });

                // Update UI display
                const curBal = getWorkerCurrentWalletBalance();
                const newBal = Math.max(0, curBal - commission);
                const w1 = document.getElementById('walletAmount');
                const w2 = document.getElementById('apkWalletAmount');
                const w3 = document.getElementById('modalPaymentsWalletBalance');
                if (w1) w1.innerText = newBal;
                if (w2) w2.innerText = newBal;
                if (w3) w3.innerText = newBal;

                if (typeof showApkToast === 'function') {
                    showApkToast(`₹${commission} (${commissionPercent}% कमिशन) तुमच्या वॉलेटमधून वजा झाले.`);
                }

                // If balance drops below ₹10, auto turn duty OFF!
                if (newBal < 10 && isDutyOn) {
                    toggleDuty();
                    setTimeout(() => {
                        alert(`⚠️ काम पूर्ण झाल्यानंतर तुमचे वॉलेट शिल्लक ₹१० पेक्षा कमी (₹${newBal}) झाल्यामुळे ड्युटी आपोआप बंद (OFF) झाली आहे.\n\nनवीन कामे मिळण्यासाठी कृपया आधी वॉलेट रिचार्ज करा!`);
                        openCreditModal();
                    }, 600);
                }
            }
        }).catch(err => console.error('Commission deduction error:', err));

        loadWorkerEarnings();
        alert("🎉 OTP यशस्वीरीत्या व्हेरिफाय झाला! काम पूर्ण झाले आहे.");
        renderJobs();
    }).catch(error => {
        console.error("Completion error:", error);
        alert("काम पूर्ण करताना अडचण आली: " + error.message);
    }).finally(() => {
        stopOrderAlert();
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<i class="fa-solid fa-check"></i> व्हेरिफाय करा';
        }
    });
}

function reportCustomerPaymentDispute() {
    const activeOrder = getActiveOrderForCurrentWorker();
    const orderId = currentCompletingOrderId || (activeOrder ? activeOrder.orderId : null);
    if (!orderId) {
        alert("कोणतीही सक्रिय ऑर्डर सापडली नाही.");
        return;
    }

    const orderData = (activeOrder && activeOrder.orderId === orderId) ? activeOrder.order : ((allOrdersData && allOrdersData[orderId]) || {});

    const confirmReason = prompt(
        "⚠️ ग्राहक पैसे देण्यास नकार देत आहे का?\n\nकाही अडचण किंवा वाद असल्यास खाली थोडक्यात कारण लिहा (किंवा Cancel दाबा):",
        "ग्राहकाने कामाचे पैसे देण्यास नकार दिला / वाद घालत आहे"
    );

    if (confirmReason === null) return; // User pressed Cancel
    const disputeReason = confirmReason.trim() || "ग्राहकाने कामाचे पैसे देण्यास नकार दिला / वाद घालत आहे";

    // Calculate current live metered fare & materials
    const now = Date.now();
    const startedAt = Number(orderData.workStartedAt || now);
    let pausedSec = Number(orderData.totalPausedSeconds || 0);
    if (orderData.isWorkPaused && orderData.workCurrentPauseStartedAt) {
        pausedSec += Math.floor((now - Number(orderData.workCurrentPauseStartedAt)) / 1000);
    }
    const netActiveSec = Math.max(0, Math.floor((now - startedAt) / 1000) - pausedSec);
    const billedMins = Math.max(1, Math.ceil(netActiveSec / 60));
    let finalFare = 60;
    if (billedMins > 20) {
        finalFare = 60 + ((billedMins - 20) * 3);
    }

    const matCost = Number(orderData.materialCost || 0);
    const totalCombinedFare = finalFare + matCost;
    const matItems = orderData.materialItems || '';
    const receiptUrl = orderData.materialReceiptUrl || null;

    stopOrderAlert();
    if (_workerLiveTimerInterval) {
        clearInterval(_workerLiveTimerInterval);
        _workerLiveTimerInterval = null;
    }

    const workerName = (typeof workerProfile !== 'undefined' && workerProfile && (workerProfile.fullName || workerProfile.name)) || 'कामगार';
    const workerMob = typeof getCurrentWorkerMobile === 'function' ? getCurrentWorkerMobile() : (currentWorkerMobile || '');

    stopLocationSharing(orderId, true).then(() =>
        database.ref("orders/" + orderId).update({
            status: 'Payment Dispute',
            paymentStatus: 'Unpaid Dispute',
            isPaymentDisputed: true,
            isDisputeResolved: false,
            disputeReason: disputeReason,
            disputeReportedBy: 'Worker',
            disputeReportedAt: firebase.database.ServerValue.TIMESTAMP,
            workerLocation: null,
            completionOtpVerified: false,
            laborAmount: finalFare,
            materialCost: matCost,
            materialItems: matItems,
            materialReceiptUrl: receiptUrl,
            finalAmount: totalCombinedFare,
            orderAmount: totalCombinedFare,
            unpaidAmount: totalCombinedFare,
            budget: `₹${totalCombinedFare} (पेमेंट बाकी / वाद)`,
            totalWorkMinutes: billedMins,
            totalPausedSeconds: pausedSec,
            disputedAt: firebase.database.ServerValue.TIMESTAMP
        })
    ).then(() => {
        // Post high-priority alert to admin_notifications
        database.ref("admin_notifications").push({
            type: 'PAYMENT_DISPUTE',
            orderId: orderId,
            workerName: workerName,
            workerPhone: workerMob,
            customerName: orderData.customerName || 'ग्राहक',
            customerMobile: orderData.customerMobile || '',
            customerAddress: orderData.address || orderData.location || '',
            unpaidAmount: totalCombinedFare,
            reason: disputeReason,
            createdAt: firebase.database.ServerValue.TIMESTAMP,
            status: 'PENDING'
        });
        return releaseActiveOrderLock(orderId);
    }).then(() => {
        closeCompletionOtpModal();
        alert(`🚨 पेमेंट वाद (Non-Payment) यशस्वीरीत्या नोंदवला आहे!\n\nथकीत रक्कम: ₹${totalCombinedFare}\n\nस्पीडीहोम ॲडमिन टीमकडे त्वरित अलर्ट गेला आहे. तुम्ही सुरक्षितपणे तिथून निघू शकता.\nग्राहक जोपर्यंत हे बिल भरत नाही तोपर्यंत त्याचे ॲप ब्लॉक केले जाईल आणि ॲडमिन द्वारे पाठपुरावा करून तुमची रक्कम मिळवून दिली जाईल.`);
        if (typeof renderJobs === 'function') renderJobs();
    }).catch(error => {
        console.error("Payment dispute report error:", error);
        alert("तक्रार नोंदवताना त्रुटी आली: " + (error.message || error));
    });
}

function updateStatus(orderId, newStatus) {
    const activeOrder = getActiveOrderForCurrentWorker();
    if (!activeOrder || activeOrder.orderId !== orderId) {
        alert("ही order तुमची active order नाही.");
        return;
    }

    if (newStatus === 'On The Way' && activeOrder.order.status === 'Accepted' && Number(activeOrder.order.onTheWayDeadline) <= orderNow()) {
        releaseExpiredAcceptedOrder();
        alert('15 मिनिटांची वेळ संपली आहे. ही order दुसऱ्या worker कडे पाठवली जात आहे.');
        return;
    }

    // Worker reached location -> update status and prompt to scan QR
    if (newStatus === 'Reached Location') {
        stopLocationSharing(orderId, false);
        database.ref("orders/" + orderId).update({
            status: 'Reached Location',
            reachedAt: firebase.database.ServerValue.TIMESTAMP
        }).then(() => {
            alert("📍 तुम्ही लोकेशनवर पोहोचला आहात! आता ग्राहकाच्या मोबाईलवरील QR कोड स्कॅन करा किंवा Start PIN टाका.");
            if (typeof openWorkerQrScannerModal === 'function') {
                openWorkerQrScannerModal(orderId);
            }
            renderJobs();
        }).catch(error => {
            console.error("Status update error:", error);
            alert("स्टेटस अपडेट करताना अडचण आली: " + (error?.message || error));
        });
        return;
    }

    // Work Completion REQUIRES Customer OTP Verification
    if (newStatus === 'Completed') {
        openWorkCompletionOtpModal(orderId);
        return;
    }

    database.ref("orders/" + orderId).update({
        status: newStatus,
        onTheWayAt: firebase.database.ServerValue.TIMESTAMP,
        onTheWayDeadline: null
    }).then(() => {
        if (newStatus === 'On The Way') {
            startLocationSharing(orderId);
            queueNotification(orderId, 'worker_on_the_way', {
                workerMobile: getCurrentWorkerMobile(),
                customerMobile: activeOrder.order.customerMobile || ''
            });
        }
        alert("स्टेटस अपडेट केले: " + newStatus);
    }).catch(error => {
        console.error("Status update error:", error);
        alert("स्टेटस अपडेट करताना अडचण आली.");
    });
}

// =========================================================
// Dedicated Worker APK Mobile App Dashboard Controller
// =========================================================

function updateApkDutyUI() {
    const apkPillDot = document.getElementById('apkHeaderDutyDot');
    const apkPillText = document.getElementById('apkHeaderDutyText');
    if (apkPillDot) {
        apkPillDot.className = isDutyOn ? "w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" : "w-2.5 h-2.5 rounded-full bg-rose-500";
    }
    if (apkPillText) {
        apkPillText.innerText = isDutyOn ? "Duty ON" : "Duty OFF";
    }

    const apkOnlineTitle = document.getElementById('apkOnlineStatusTitle');
    const apkOnlineSub = document.getElementById('apkOnlineStatusSub');
    const apkSwitchBg = document.getElementById('apkDutySwitchBg');
    const apkSwitchThumb = document.getElementById('apkDutySwitchThumb');
    const apkOnlineCard = document.getElementById('apkOnlineStatusCard');

    if (isDutyOn) {
        if (apkOnlineTitle) apkOnlineTitle.innerHTML = 'You are <span class="text-slate-900 font-extrabold">Online</span>';
        if (apkOnlineSub) apkOnlineSub.innerText = 'You will receive new job requests';
        if (apkSwitchBg) apkSwitchBg.className = "w-12 h-7 bg-emerald-500 rounded-full p-1 transition-colors duration-300 flex items-center justify-end cursor-pointer shrink-0";
        if (apkSwitchThumb) apkSwitchThumb.className = "w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300";
        if (apkOnlineCard) apkOnlineCard.className = "bg-[#eafaf1] border border-[#c7eed8] rounded-2xl p-3.5 mx-3.5 mt-3 flex items-center justify-between shadow-xs transition cursor-pointer";
    } else {
        if (apkOnlineTitle) apkOnlineTitle.innerHTML = 'You are <span class="text-slate-700 font-extrabold">Offline</span>';
        if (apkOnlineSub) apkOnlineSub.innerText = 'Turn ON duty to receive new job requests';
        if (apkSwitchBg) apkSwitchBg.className = "w-12 h-7 bg-slate-300 rounded-full p-1 transition-colors duration-300 flex items-center justify-start cursor-pointer shrink-0";
        if (apkSwitchThumb) apkSwitchThumb.className = "w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300";
        if (apkOnlineCard) apkOnlineCard.className = "bg-slate-100 border border-slate-200 rounded-2xl p-3.5 mx-3.5 mt-3 flex items-center justify-between shadow-xs transition cursor-pointer";
    }

    const apkBigBtn = document.getElementById('apkBigDutyBtn');
    if (apkBigBtn) {
        if (isDutyOn) {
            apkBigBtn.className = "w-full bg-[#ff4d4f] hover:bg-[#ff3538] text-white font-bold py-3.5 rounded-2xl shadow-md text-sm flex items-center justify-center gap-2 cursor-pointer transition active:scale-98";
            apkBigBtn.innerHTML = '<i class="fa-solid fa-power-off"></i> Go Offline';
        } else {
            apkBigBtn.className = "w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-2xl shadow-md text-sm flex items-center justify-center gap-2 cursor-pointer transition active:scale-98";
            apkBigBtn.innerHTML = '<i class="fa-solid fa-power-off"></i> Go Online';
        }
    }
}

function calculateApkAnalytics(timeframe = 'weekly') {
    if (!allOrdersData) return;
    const workerUid = currentWorkerUid || getLocalWorkerId();
    const session = getStoredWorkerSession();
    const workerMobile = session ? session.mobile : null;

    const now = new Date();
    const startOfWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7)).getTime();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();

    let totalJobs = 0;
    let totalEarnings = 0;
    const uniqueCustomers = new Set();
    let ratingSum = 0;
    let ratingCount = 0;

    Object.values(allOrdersData).forEach(order => {
        if (!order || order.status !== 'Completed') return;
        const isMatch = (
            (workerUid && (order.workerUid === workerUid || order.workerUid === ('local_worker_' + workerMobile))) ||
            (workerMobile && (order.workerMobile === workerMobile || order.workerUid === ('local_worker_' + workerMobile)))
        );
        if (!isMatch) return;

        let orderTime = order.completedAt || order.timestamp;
        if (!orderTime && order.date) {
            const p = new Date(order.date).getTime();
            if (!isNaN(p)) orderTime = p;
        }
        if (!orderTime) orderTime = Date.now();

        if (timeframe === 'weekly' && orderTime < startOfWeek) return;
        if (timeframe === 'monthly' && orderTime < startOfMonth) return;

        totalJobs++;
        const amt = parseInt(order.budget ? String(order.budget).replace(/[^0-9]/g, '') : '500', 10) || 500;
        totalEarnings += amt;

        if (order.customerMobile) uniqueCustomers.add(order.customerMobile);
        if (order.customerRating || order.rating) {
            ratingSum += Number(order.customerRating || order.rating);
            ratingCount++;
        }
    });

    const jobsEl = document.getElementById('apkWeekTotalJobs');
    const earnEl = document.getElementById('apkWeekTotalEarnings');
    const custEl = document.getElementById('apkWeekCustomers');
    const rateEl = document.getElementById('apkWeekAvgRating');

    if (jobsEl) jobsEl.innerText = totalJobs;
    if (earnEl) earnEl.innerText = '₹' + totalEarnings;
    if (custEl) custEl.innerText = uniqueCustomers.size;
    if (rateEl) {
        const avg = ratingCount > 0 ? (ratingSum / ratingCount).toFixed(1) : (document.getElementById('workerAvgRating')?.innerText || '5.0');
        rateEl.innerText = avg;
    }
}

function changeApkAnalyticsFilter(val) {
    calculateApkAnalytics(val);
}

function syncApkDashboardData() {
    try {
        const nameVal = document.getElementById('workerUsername')?.innerText || 'Worker';
        const apkName = document.getElementById('apkWorkerName');
        if (apkName && nameVal !== 'Loading...') apkName.innerText = nameVal;

        const avatarSrc = document.getElementById('workerHeaderAvatar')?.src;
        const apkAvatar = document.getElementById('apkWorkerAvatar');
        if (apkAvatar && avatarSrc) apkAvatar.src = avatarSrc;

        const idVal = document.getElementById('workerID')?.innerText || 'GK-000000';
        const apkId = document.getElementById('apkWorkerId');
        if (apkId) apkId.innerText = idVal;

        const serviceVal = document.getElementById('workerService')?.innerText || 'Cleaning';
        const apkService = document.getElementById('apkWorkerService');
        if (apkService && serviceVal !== 'Loading...') apkService.innerText = serviceVal;

        const ratingVal = document.getElementById('workerAvgRating')?.innerText || '5.0';
        const revVal = document.getElementById('workerTotalReviews')?.innerText || '0';
        const apkRating = document.getElementById('apkWorkerAvgRating');
        const apkReviews = document.getElementById('apkWorkerTotalReviews');
        if (apkRating) apkRating.innerText = ratingVal;
        if (apkReviews) apkReviews.innerText = `(${revVal} Reviews)`;

        const curBal = getWorkerCurrentWalletBalance();
        const apkWallet = document.getElementById('apkWalletAmount');
        const modalWallet = document.getElementById('modalPaymentsWalletBalance');
        if (apkWallet && curBal !== undefined) apkWallet.innerText = curBal;
        if (modalWallet && curBal !== undefined) modalWallet.innerText = curBal;

        const todayEarnVal = document.getElementById('todayEarnings')?.innerText || '0';
        const todayJobsVal = document.getElementById('todayJobsCount')?.innerText || '0';
        const apkTodayEarn = document.getElementById('apkTodayEarnings');
        const apkTodayJobs = document.getElementById('apkTodayJobsCount');
        if (apkTodayEarn) apkTodayEarn.innerText = todayEarnVal;
        if (apkTodayJobs) apkTodayJobs.innerText = todayJobsVal;

        const jobCountVal = document.getElementById('jobCount')?.innerText || '0 New Jobs';
        const countDigits = (jobCountVal.match(/\d+/) || ['0'])[0];
        const apkJobBadge = document.getElementById('apkJobCountBadge');
        if (apkJobBadge) {
            apkJobBadge.innerText = countDigits;
            apkJobBadge.style.display = (parseInt(countDigits, 10) > 0) ? 'flex' : 'none';
        }

        const areaSelect = document.getElementById('workingAreaSelect');
        const apkAreaSelect = document.getElementById('apkWorkingAreaSelect');
        if (areaSelect && apkAreaSelect) {
            const currentArea = areaSelect.value || 'Swargate';
            if (apkAreaSelect.value !== currentArea) apkAreaSelect.value = currentArea;
        }

        updateApkDutyUI();

        const apkKyc = document.getElementById('apkKycBadge');
        if (apkKyc) {
            if (currentWorkerVerificationStatus === 'approved') {
                apkKyc.className = "bg-amber-100/90 text-amber-900 border border-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-md inline-flex items-center gap-1 cursor-pointer";
                apkKyc.innerHTML = '<i class="fa-solid fa-circle-check text-blue-600"></i> Verified Partner';
            } else if (currentWorkerVerificationStatus === 'rejected') {
                apkKyc.className = "bg-rose-100 text-rose-800 border border-rose-300 text-[10px] font-bold px-2 py-0.5 rounded-md inline-flex items-center gap-1 cursor-pointer";
                apkKyc.innerHTML = '✕ KYC Rejected (Reupload)';
            } else {
                apkKyc.className = "bg-slate-100 text-slate-700 border border-slate-300 text-[10px] font-bold px-2 py-0.5 rounded-md inline-flex items-center gap-1 cursor-pointer";
                apkKyc.innerHTML = '⏳ Pending Verification';
            }
        }

        const filterSelect = document.getElementById('apkAnalyticsTimeFilter');
        calculateApkAnalytics(filterSelect ? filterSelect.value : 'weekly');
    } catch(e) {
        console.warn('syncApkDashboardData error:', e);
    }
}

function scrollToApkJobs() {
    const el = document.getElementById('apkJobsSection');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function focusApkAreaSelect() {
    const el = document.getElementById('apkWorkingAreaSelect');
    if (el) {
        el.focus();
        if (typeof el.showPicker === 'function') {
            try { el.showPicker(); } catch(e) {}
        }
    }
}

function onApkAreaSelectChanged(val) {
    const webArea = document.getElementById('workingAreaSelect');
    if (webArea) {
        webArea.value = val;
        filterAreaJobs();
    }
    showApkToast('📍 भाग बदलला: ' + val);
}

function copyWorkerIdToClipboard() {
    const id = document.getElementById('apkWorkerId')?.innerText || document.getElementById('workerID')?.innerText || 'GK-846473';
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(id).then(() => {
            showApkToast('✅ Worker ID ' + id + ' Copied!');
        }).catch(() => {
            showApkToast('ID: ' + id);
        });
    } else {
        showApkToast('ID: ' + id);
    }
}

function showApkToast(msg) {
    const t = document.getElementById('apkToast');
    if (!t) return;
    t.innerText = msg;
    t.classList.remove('hidden');
    t.classList.add('block');
    t.style.opacity = '1';
    setTimeout(() => {
        t.style.opacity = '0';
        setTimeout(() => {
            t.classList.add('hidden');
            t.classList.remove('block');
        }, 300);
    }, 2200);
}

// Modals: My Jobs
function openWorkerMyJobsModal(tab = 'active') {
    const m = document.getElementById('workerMyJobsModal');
    if (!m) return;
    m.classList.remove('hidden');
    switchMyJobsTab(tab);
    renderMyJobsModalContent();
}

function closeWorkerMyJobsModal() {
    const m = document.getElementById('workerMyJobsModal');
    if (m) m.classList.add('hidden');
}

function switchMyJobsTab(tab) {
    const btnActive = document.getElementById('myJobsTabBtnActive');
    const btnComp = document.getElementById('myJobsTabBtnCompleted');
    const listActive = document.getElementById('myJobsActiveList');
    const listComp = document.getElementById('myJobsCompletedList');

    if (tab === 'completed') {
        if (btnActive) btnActive.className = "pb-2 text-slate-400 hover:text-slate-700";
        if (btnComp) btnComp.className = "pb-2 text-blue-600 border-b-2 border-blue-600";
        if (listActive) listActive.classList.add('hidden');
        if (listComp) listComp.classList.remove('hidden');
    } else {
        if (btnActive) btnActive.className = "pb-2 text-blue-600 border-b-2 border-blue-600";
        if (btnComp) btnComp.className = "pb-2 text-slate-400 hover:text-slate-700";
        if (listActive) listActive.classList.remove('hidden');
        if (listComp) listComp.classList.add('hidden');
    }
}

function renderMyJobsModalContent() {
    const activeList = document.getElementById('myJobsActiveList');
    const compList = document.getElementById('myJobsCompletedList');
    const activeSrc = document.getElementById('acceptedJobsContainer');

    if (activeList) {
        if (activeSrc && activeSrc.children.length > 0 && !activeSrc.innerText.includes('You have not accepted')) {
            activeList.innerHTML = activeSrc.innerHTML;
        } else {
            activeList.innerHTML = `
                <div class="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-200 p-4">
                    <i class="fa-solid fa-briefcase text-2xl text-slate-300 mb-2"></i>
                    <p class="text-xs font-bold text-slate-600">सध्या कोणतेही चालू काम नाही.</p>
                    <p class="text-[11px] text-slate-400 mt-1">नवीन कामे स्वीकारण्यासाठी Duty ON ठेवा.</p>
                </div>
            `;
        }
    }

    if (compList && allOrdersData) {
        const workerUid = currentWorkerUid || getLocalWorkerId();
        const session = getStoredWorkerSession();
        const workerMobile = session ? session.mobile : null;

        const completedOrders = Object.entries(allOrdersData).filter(([id, order]) => {
            if (!order || (order.status !== 'Completed' && order.status !== 'Payment Dispute')) return false;
            return (
                (workerUid && (order.workerUid === workerUid || order.workerUid === ('local_worker_' + workerMobile))) ||
                (workerMobile && (order.workerMobile === workerMobile || order.workerUid === ('local_worker_' + workerMobile)))
            );
        }).sort((a, b) => (b[1].completedAt || b[1].disputedAt || b[1].timestamp || 0) - (a[1].completedAt || a[1].disputedAt || a[1].timestamp || 0));

        if (completedOrders.length === 0) {
            compList.innerHTML = `
                <div class="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-200 p-4">
                    <i class="fa-solid fa-clock-rotate-left text-2xl text-slate-300 mb-2"></i>
                    <p class="text-xs font-bold text-slate-600">कोणतेही पूर्ण झालेले काम आढळले नाही.</p>
                </div>
            `;
        } else {
            let html = '';
            completedOrders.forEach(([id, order]) => {
                const isDisputed = order.status === 'Payment Dispute' || order.isPaymentDisputed;
                const timeVal = order.completedAt || order.disputedAt || order.timestamp || Date.now();
                const dateStr = new Date(timeVal).toLocaleDateString('mr-IN', { day: '2-digit', month: 'short', year: 'numeric' });
                const budgetVal = (order.budget || '₹500').replace('₹', '');
                html += `
                    <div class="p-3 ${isDisputed ? 'bg-rose-50/70 border-rose-200' : 'bg-slate-50 border-slate-200'} rounded-2xl border flex items-center justify-between text-xs">
                        <div class="space-y-0.5">
                            <span class="font-bold text-slate-800 block">${escapeHtml(order.service || 'काम')}</span>
                            <span class="text-[10px] text-slate-500 block">${escapeHtml(order.area || 'पुणे')} • ${dateStr}</span>
                            ${isDisputed ? `<span class="text-[10px] text-rose-600 font-black block"><i class="fa-solid fa-triangle-exclamation"></i> ⚠️ पेमेंट वाद (तक्रार दाखल)</span>` : `<span class="text-[10px] text-emerald-600 font-bold block">✓ पूर्ण झाले</span>`}
                        </div>
                        <div class="text-right">
                            <span class="text-sm font-black ${isDisputed ? 'text-rose-600' : 'text-emerald-700'} block">₹${budgetVal}</span>
                            ${order.customerRating ? `<span class="text-[10px] text-amber-500 font-bold">★ ${order.customerRating}</span>` : ''}
                        </div>
                    </div>
                `;
            });
            compList.innerHTML = html;
        }
    }
}

// Modals: Payments
function openWorkerPaymentsModal() {
    const m = document.getElementById('workerPaymentsModal');
    if (!m) return;
    const curWallet = document.getElementById('walletAmount')?.innerText || '0';
    const modalBal = document.getElementById('modalPaymentsWalletBalance');
    if (modalBal) modalBal.innerText = curWallet;
    m.classList.remove('hidden');
}

function closeWorkerPaymentsModal() {
    const m = document.getElementById('workerPaymentsModal');
    if (m) m.classList.add('hidden');
}

// Modals: Ratings
function openWorkerRatingsModal() {
    const m = document.getElementById('workerRatingsModal');
    if (!m) return;
    const avg = document.getElementById('workerAvgRating')?.innerText || '5.0';
    const count = document.getElementById('workerTotalReviews')?.innerText || '0';
    const scoreEl = document.getElementById('modalRatingsScore');
    const countEl = document.getElementById('modalRatingsCount');
    if (scoreEl) scoreEl.innerText = avg;
    if (countEl) countEl.innerText = count.replace(/[^0-9]/g, '') || '0';

    const listEl = document.getElementById('modalReviewsList');
    if (listEl && allOrdersData) {
        const workerUid = currentWorkerUid || getLocalWorkerId();
        const reviews = Object.values(allOrdersData).filter(o => o && o.customerRating && (o.workerUid === workerUid || o.workerMobile === (getStoredWorkerSession()?.mobile)));
        if (reviews.length === 0) {
            listEl.innerHTML = '<p class="text-center py-6 text-slate-400 text-xs">अद्याप कोणताही अभिप्राय आलेला नाही.</p>';
        } else {
            let html = '';
            reviews.forEach(r => {
                html += `
                    <div class="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1">
                        <div class="flex items-center justify-between">
                            <span class="font-bold text-slate-800">${r.customerName || 'ग्राहक'}</span>
                            <span class="text-amber-500 font-bold">★ ${r.customerRating}</span>
                        </div>
                        <p class="text-slate-600 text-[11px]">${r.customerReview || 'उत्कृष्ट आणि वेळेवर सेवा!'}</p>
                    </div>
                `;
            });
            listEl.innerHTML = html;
        }
    }
    m.classList.remove('hidden');
}

function closeWorkerRatingsModal() {
    const m = document.getElementById('workerRatingsModal');
    if (m) m.classList.add('hidden');
}

// Modals: Support
function openWorkerSupportModal() {
    const m = document.getElementById('workerSupportModal');
    if (m) m.classList.remove('hidden');
}

function closeWorkerSupportModal() {
    const m = document.getElementById('workerSupportModal');
    if (m) m.classList.add('hidden');
}

// Modals: Profile
function openWorkerProfileModal() {
    const m = document.getElementById('workerProfileModal');
    if (m) m.classList.remove('hidden');
}

function closeWorkerProfileModal() {
    const m = document.getElementById('workerProfileModal');
    if (m) m.classList.add('hidden');
}

function workerLogout() {
    if (confirm("तुम्हाला नक्की लॉगआउट (Logout) करायचे आहे का?")) {
        try {
            localStorage.removeItem('speedy_user_session');
            localStorage.removeItem('current_worker_session');
            sessionStorage.removeItem('current_worker_session');
            localStorage.removeItem('current_user_session');
            localStorage.removeItem('gharmitra_auth_token');
            if (window.firebase && window.firebase.auth) {
                window.firebase.auth().signOut().catch(() => {});
            }
        } catch(e) {}
        window.location.href = "index.html?logout=true";
    }
}

// Modals: Notifications
function openWorkerNotificationsModal() {
    const m = document.getElementById('workerNotificationsModal');
    if (!m) return;
    const list = document.getElementById('modalNotificationsList');
    if (list && typeof database !== 'undefined') {
        database.ref('broadcastNotifications').limitToLast(10).once('value', snap => {
            const val = snap.val();
            if (!val) {
                list.innerHTML = '<p class="text-center py-8 text-slate-400 text-xs">कोणतीही नवीन सूचना नाही.</p>';
                return;
            }
            let html = '';
            Object.values(val).reverse().forEach(item => {
                if (item.audience === 'CUSTOMERS') return;
                const timeStr = new Date(item.createdAt || item.timestamp || Date.now()).toLocaleTimeString('mr-IN', { hour: '2-digit', minute: '2-digit' });
                html += `
                    <div class="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1">
                        <div class="flex items-center justify-between">
                            <span class="font-bold text-slate-800">${item.title || 'सूचना'}</span>
                            <span class="text-[10px] text-slate-400">${timeStr}</span>
                        </div>
                        <p class="text-slate-600 text-[11px]">${item.body || ''}</p>
                    </div>
                `;
            });
            list.innerHTML = html || '<p class="text-center py-8 text-slate-400 text-xs">कोणतीही नवीन सूचना नाही.</p>';
        });
    }
    m.classList.remove('hidden');
}

function closeWorkerNotificationsModal() {
    const m = document.getElementById('workerNotificationsModal');
    if (m) m.classList.add('hidden');
}

// Bottom Navigation Switcher
function apkNavSwitch(tab) {
    const tabs = ['home', 'jobs', 'payments', 'support', 'profile'];
    tabs.forEach(t => {
        const btn = document.getElementById('apkNavBtn' + t.charAt(0).toUpperCase() + t.slice(1));
        if (!btn) return;
        if (t === tab) {
            btn.className = "flex flex-col items-center justify-center text-blue-600 font-bold text-[10px] py-1 px-3 transition cursor-pointer";
        } else {
            btn.className = "flex flex-col items-center justify-center text-slate-400 hover:text-blue-600 font-bold text-[10px] py-1 px-3 transition cursor-pointer";
        }
    });

    if (tab === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'jobs') {
        scrollToApkJobs();
    } else if (tab === 'payments') {
        openWorkerPaymentsModal();
    } else if (tab === 'support') {
        openWorkerSupportModal();
    } else if (tab === 'profile') {
        openWorkerProfileModal();
    }
}

// Initial sync on page ready
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(syncApkDashboardData, 600);
});

// Bind all to window
window.updateApkDutyUI = updateApkDutyUI;
window.calculateApkAnalytics = calculateApkAnalytics;
window.changeApkAnalyticsFilter = changeApkAnalyticsFilter;
window.syncApkDashboardData = syncApkDashboardData;
window.scrollToApkJobs = scrollToApkJobs;
window.focusApkAreaSelect = focusApkAreaSelect;
window.onApkAreaSelectChanged = onApkAreaSelectChanged;
window.copyWorkerIdToClipboard = copyWorkerIdToClipboard;
window.showApkToast = showApkToast;
window.openWorkerMyJobsModal = openWorkerMyJobsModal;
window.closeWorkerMyJobsModal = closeWorkerMyJobsModal;
window.switchMyJobsTab = switchMyJobsTab;
window.openWorkerPaymentsModal = openWorkerPaymentsModal;
window.closeWorkerPaymentsModal = closeWorkerPaymentsModal;
window.openWorkerRatingsModal = openWorkerRatingsModal;
window.closeWorkerRatingsModal = closeWorkerRatingsModal;
window.openWorkerSupportModal = openWorkerSupportModal;
window.closeWorkerSupportModal = closeWorkerSupportModal;
window.openWorkerProfileModal = openWorkerProfileModal;
window.closeWorkerProfileModal = closeWorkerProfileModal;
window.workerLogout = workerLogout;
window.openWorkerNotificationsModal = openWorkerNotificationsModal;
window.closeWorkerNotificationsModal = closeWorkerNotificationsModal;
window.apkNavSwitch = apkNavSwitch;


// ==========================================
// 10-MINUTE EMERGENCY SOS ALERT & SIREN SYSTEM (+₹30 WORKER BONUS)
// ==========================================
let sirenOscillator = null;
let sirenGainNode = null;
let sirenAudioCtx = null;
let isSirenPlaying = false;
let activeSosOrderId = null;

function playEmergencySirenAlert() {
    if (isSirenPlaying) return;
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        sirenAudioCtx = new AudioContext();
        isSirenPlaying = true;
        
        let freq = 600;
        let goingUp = true;
        const osc = sirenAudioCtx.createOscillator();
        const gain = sirenAudioCtx.createGain();
        osc.type = 'sawtooth';
        gain.gain.setValueAtTime(0.25, sirenAudioCtx.currentTime);
        osc.connect(gain);
        gain.connect(sirenAudioCtx.destination);
        osc.start();
        sirenOscillator = osc;
        sirenGainNode = gain;

        const sirenInterval = setInterval(() => {
            if (!isSirenPlaying || !sirenAudioCtx || !sirenOscillator) {
                clearInterval(sirenInterval);
                return;
            }
            if (goingUp) {
                freq += 35;
                if (freq >= 950) goingUp = false;
            } else {
                freq -= 35;
                if (freq <= 550) goingUp = true;
            }
            try {
                osc.frequency.setValueAtTime(freq, sirenAudioCtx.currentTime);
            } catch(e) {}
        }, 50);

        if (navigator.vibrate) {
            navigator.vibrate([400, 200, 400, 200, 800]);
        }
    } catch(e) {
        console.warn('Audio siren error:', e);
    }
}

function stopEmergencySirenAlert() {
    isSirenPlaying = false;
    if (sirenOscillator) {
        try { sirenOscillator.stop(); } catch(e) {}
        sirenOscillator = null;
    }
    if (sirenAudioCtx) {
        try { sirenAudioCtx.close(); } catch(e) {}
        sirenAudioCtx = null;
    }
}
window.playEmergencySirenAlert = playEmergencySirenAlert;
window.stopEmergencySirenAlert = stopEmergencySirenAlert;

function showEmergencySosAlert(key, order) {
    activeSosOrderId = key;
    playEmergencySirenAlert();

    const apkCard = document.getElementById('workerSosEmergencyCard');
    const webCard = document.getElementById('websiteSosEmergencyCard');

    const probText = order.service || 'तात्काळ इमर्जन्सी मदत';
    const addrText = (order.address || '') + (order.area ? ' (' + order.area + ')' : '');
    const custText = order.customerName || 'ग्राहक';

    if (apkCard) {
        apkCard.classList.remove('hidden');
        const p = document.getElementById('apkSosProblemText');
        const a = document.getElementById('apkSosAddressText');
        const c = document.getElementById('apkSosCustomerText');
        if (p) p.innerText = probText;
        if (a) a.innerText = addrText;
        if (c) c.innerText = custText;
    }
    if (webCard) {
        webCard.classList.remove('hidden');
        const p = document.getElementById('webSosProblemText');
        const a = document.getElementById('webSosAddressText');
        const c = document.getElementById('webSosCustomerText');
        if (p) p.innerText = probText;
        if (a) a.innerText = addrText;
        if (c) c.innerText = custText;
    }
}

function hideEmergencySosAlert() {
    stopEmergencySirenAlert();
    activeSosOrderId = null;
    const apkCard = document.getElementById('workerSosEmergencyCard');
    const webCard = document.getElementById('websiteSosEmergencyCard');
    if (apkCard) apkCard.classList.add('hidden');
    if (webCard) webCard.classList.add('hidden');
}

async function acceptEmergencySosOrder() {
    if (!activeSosOrderId) {
        alert("सध्या कोणतीही इमर्जन्सी ऑर्डर उपलब्ध नाही.");
        return;
    }
    const orderToAccept = activeSosOrderId;
    hideEmergencySosAlert();
    if (typeof acceptJob === 'function') {
        acceptJob(orderToAccept);
    }
}
window.acceptEmergencySosOrder = acceptEmergencySosOrder;

// =========================================================
// Worker Digital ID Card & QR Gate Pass Functions
// =========================================================

function openWorkerIdCardModal() {
    try {
        const modal = document.getElementById('workerIdCardModal');
        if (!modal) {
            console.warn('workerIdCardModal not found');
            return;
        }

        const wName = document.getElementById('workerUsername')?.innerText || 
                      document.getElementById('apkWorkerName')?.innerText || 
                      'Prathamesh';

        const wService = document.getElementById('workerService')?.innerText || 
                         document.getElementById('apkWorkerService')?.innerText || 
                         (typeof currentWorkerService !== 'undefined' ? currentWorkerService : '') || 
                         'Electrician';

        const wId = document.getElementById('workerIdText')?.innerText || 
                    document.getElementById('apkWorkerId')?.innerText || 
                    (typeof currentWorkerUid !== 'undefined' && currentWorkerUid ? currentWorkerUid : '') || 
                    'GM-PUN-4021';

        const photoElSrc = document.getElementById('workerProfileImg')?.src || 
                           document.getElementById('apkWorkerAvatarImg')?.src || 
                           'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=160&h=160&fit=crop';

        const nameEl = document.getElementById('idCardWorkerName');
        const serviceEl = document.getElementById('idCardService');
        const idEl = document.getElementById('idCardWorkerId');
        const photoEl = document.getElementById('idCardPhoto');
        const qrImgEl = document.getElementById('idCardQrImg');
        const activePassBox = document.getElementById('idCardActiveJobPass');
        const activePassText = document.getElementById('idCardActiveJobText');

        if (nameEl) nameEl.innerText = wName;
        if (serviceEl) serviceEl.innerText = '⚡ ' + wService.replace(/^⚡\s*/, '');
        if (idEl) {
            const cleanIdStr = String(wId).trim();
            idEl.innerText = cleanIdStr.startsWith('ID:') ? cleanIdStr : ('ID: ' + cleanIdStr);
        }
        if (photoEl && photoElSrc) photoEl.src = photoElSrc;

        // Check if worker currently has an active order
        if (typeof getActiveOrderForCurrentWorker === 'function') {
            const activeOrder = getActiveOrderForCurrentWorker();
            if (activeOrder && activeOrder.order) {
                if (activePassBox) activePassBox.classList.remove('hidden');
                if (activePassText) {
                    const ord = activeOrder.order;
                    activePassText.innerText = (ord.area ? ord.area + ', ' : '') + (ord.address ? ord.address + ' ' : '') + '• ग्राहक: ' + (ord.customerName || 'Customer');
                }
            } else {
                if (activePassBox) activePassBox.classList.add('hidden');
            }
        }

        // Generate dynamic QR Code pointing to verify.html
        const verifyBase = (window.location && window.location.origin) ? window.location.origin : 'https://gharmita.in';
        const rawWorkerId = (typeof currentWorkerUid !== 'undefined' && currentWorkerUid) || 
                            (typeof getCurrentWorkerMobile === 'function' ? getCurrentWorkerMobile() : 'local_worker');
        const verifyUrl = verifyBase + '/verify.html?id=' + encodeURIComponent(rawWorkerId);
        const qrApiUrl = 'https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=' + encodeURIComponent(verifyUrl);

        if (qrImgEl) {
            qrImgEl.src = qrApiUrl;
        }

        modal.classList.remove('hidden');
        modal.classList.add('flex');
        modal.style.display = 'flex';
        modal.style.zIndex = '9999';
    } catch(err) {
        console.error('Error opening ID card modal:', err);
        alert('ओळखपत्र उघडताना अडचण आली: ' + err.message);
    }
}
window.openWorkerIdCardModal = openWorkerIdCardModal;

function closeWorkerIdCardModal() {
    const modal = document.getElementById('workerIdCardModal');
    if (modal) {
        modal.style.display = 'none';
        modal.classList.remove('flex');
        modal.classList.add('hidden');
    }
}
window.closeWorkerIdCardModal = closeWorkerIdCardModal;

// =========================================================
// Pay-Per-Minute QR Scanner, Start PIN, Live Meter & Pause Engine
// =========================================================
let _workerLiveTimerInterval = null;
let html5QrScannerInstance = null;
let currentScanningOrderId = null;

function startWorkerLiveTimerInterval(orderId, orderData) {
    if (_workerLiveTimerInterval) clearInterval(_workerLiveTimerInterval);
    const updateTick = () => {
        const timerEl = document.getElementById(`workerLiveTimerDisplay_${orderId}`);
        const fareEl = document.getElementById(`workerLiveFareDisplay_${orderId}`);
        if (!timerEl && !fareEl) {
            clearInterval(_workerLiveTimerInterval);
            _workerLiveTimerInterval = null;
            return;
        }
        const now = Date.now();
        const startedAt = Number(orderData.workStartedAt || now);
        let pausedSec = Number(orderData.totalPausedSeconds || 0);
        if (orderData.isWorkPaused && orderData.workCurrentPauseStartedAt) {
            pausedSec += Math.floor((now - Number(orderData.workCurrentPauseStartedAt)) / 1000);
        }
        const netActiveSec = Math.max(0, Math.floor((now - startedAt) / 1000) - pausedSec);
        const hrs = Math.floor(netActiveSec / 3600);
        const mins = Math.floor((netActiveSec % 3600) / 60);
        const secs = netActiveSec % 60;
        const timeStr = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

        const billedMins = Math.ceil(netActiveSec / 60);
        let fare = 60;
        if (billedMins > 20) {
            fare = 60 + ((billedMins - 20) * 3);
        }

        if (timerEl) timerEl.innerText = timeStr;
        if (fareEl) fareEl.innerText = `₹${fare}`;
    };
    updateTick();
    _workerLiveTimerInterval = setInterval(updateTick, 1000);
}

function openWorkerQrScannerModal(orderId) {
    currentScanningOrderId = orderId;
    const modal = document.getElementById('workerQrScannerModal');
    const input = document.getElementById('workerStartPinManualInput');
    const errEl = document.getElementById('workerQrScannerErrorMsg');
    if (input) input.value = '';
    if (errEl) { errEl.innerText = ''; errEl.classList.add('hidden'); }
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
    if (input) {
        setTimeout(() => { try { input.focus(); } catch (e) {} }, 120);
    }

    try {
        if (typeof Html5Qrcode !== 'undefined') {
            const readerContainer = document.getElementById('workerQrReader');
            if (readerContainer) {
                readerContainer.innerHTML = '';
            }
            if (html5QrScannerInstance) {
                html5QrScannerInstance.stop().catch(() => {}).finally(() => {
                    initHtml5QrCode(orderId);
                });
            } else {
                initHtml5QrCode(orderId);
            }
        }
    } catch(e) {
        console.warn('QR camera initialization error:', e);
    }
}

function initHtml5QrCode(orderId) {
    try {
        html5QrScannerInstance = new Html5Qrcode("workerQrReader");
        html5QrScannerInstance.start(
            { facingMode: "environment" },
            {
                fps: 10,
                qrbox: { width: 220, height: 220 }
            },
            (decodedText) => {
                console.log("QR Code scanned:", decodedText);
                verifyAndStartJob(orderId, decodedText);
            },
            () => {}
        ).catch(err => {
            console.warn("Unable to start camera for QR scanner:", err);
            const readerContainer = document.getElementById('workerQrReader');
            if (readerContainer) {
                readerContainer.innerHTML = '<div class="p-4 text-center text-slate-300"><i class="fa-solid fa-camera-slash text-2xl mb-1 text-slate-400"></i><p>कॅमेरा परमिशन उपलब्ध नाही.<br>कृपया खालील ४-अंकी Start PIN टाका.</p></div>';
            }
        });
    } catch(err) {
        console.warn("Html5Qrcode instance error:", err);
    }
}

function closeWorkerQrScannerModal() {
    const modal = document.getElementById('workerQrScannerModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
    if (html5QrScannerInstance) {
        html5QrScannerInstance.stop().catch(() => {}).finally(() => {
            html5QrScannerInstance = null;
        });
    }
}

function submitWorkerManualStartPin() {
    const orderId = currentScanningOrderId || (getActiveOrderForCurrentWorker() ? getActiveOrderForCurrentWorker().orderId : null);
    if (!orderId) {
        alert("कोणतीही सक्रिय ऑर्डर सापडली नाही.");
        return;
    }
    const input = document.getElementById('workerStartPinManualInput');
    const pin = (input ? input.value : '').trim();
    if (!pin || pin.length !== 4) {
        const errEl = document.getElementById('workerQrScannerErrorMsg');
        if (errEl) {
            errEl.innerText = "कृपया ग्राहकाच्या स्क्रीनवरील ४-अंकी PIN टाका.";
            errEl.classList.remove('hidden');
        }
        return;
    }
    verifyAndStartJob(orderId, pin);
}

function verifyAndStartJob(orderId, codeOrPin) {
    if (!orderId) {
        alert("ऑर्डर आयडी सापडला नाही.");
        return;
    }
    database.ref("orders/" + orderId).once("value").then(snap => {
        const orderData = snap.val();
        if (!orderData) {
            alert("ऑर्डर सापडली नाही.");
            return;
        }

        const rawOtp = orderData.startOtp ? String(orderData.startOtp).trim() : '';
        const validPin = rawOtp || '1234';
        const cleanInput = String(codeOrPin || '').trim();
        const expectedQrToken = `gharmitra:start:${orderId}:${validPin}`;

        // Robust match checking
        let isMatch = false;
        if (cleanInput === validPin || cleanInput === expectedQrToken) {
            isMatch = true;
        } else if (cleanInput.endsWith(`:${validPin}`) || cleanInput.includes(`:${validPin}`)) {
            isMatch = true;
        } else if (cleanInput.length === 4 && cleanInput === validPin) {
            isMatch = true;
        } else {
            // Also check if scanned string contains a 4-digit PIN matching validPin
            const matchDigits = cleanInput.match(/\b\d{4}\b/);
            if (matchDigits && matchDigits[0] === validPin) {
                isMatch = true;
            }
        }

        if (!isMatch) {
            const errEl = document.getElementById('workerQrScannerErrorMsg');
            if (errEl) {
                errEl.innerText = "❌ चुकीचा QR किंवा Start PIN! कृपया ग्राहकाचा अचूक QR कोड स्कॅन करा किंवा ४-अंकी PIN टाका.";
                errEl.classList.remove('hidden');
            } else {
                alert("❌ चुकीचा QR किंवा Start PIN!");
            }
            return;
        }

        // Correct PIN / QR verified!
        closeWorkerQrScannerModal();
        const now = Date.now();
        const ensuredCompletionOtp = orderData.completionOtp ? String(orderData.completionOtp) : String(Math.floor(1000 + Math.random() * 9000));
        const updatePayload = {
            status: "In Progress",
            workStartedAt: now,
            startOtpVerified: true,
            isWorkPaused: false,
            totalPausedSeconds: 0,
            completionOtp: ensuredCompletionOtp
        };
        if (!orderData.completionOtpHash) {
            computeSha256(ensuredCompletionOtp + "_" + orderId).then(h => {
                database.ref("orders/" + orderId).update({ completionOtpHash: h });
            }).catch(() => {});
        }

        // Update in-memory order cache immediately so UI reacts instantly
        if (allOrdersData && allOrdersData[orderId]) {
            Object.assign(allOrdersData[orderId], updatePayload);
        }

        database.ref("orders/" + orderId).update(updatePayload).then(() => {
            if (typeof showApkToast === 'function') {
                showApkToast("🎉 काम सुरू झाले! वेळ व भाडे गणना चालू झाली.");
            } else {
                alert("🎉 काम सुरू झाले! वेळ व भाडे गणना चालू झाली.");
            }
            renderJobs();
            // Start live timer display immediately
            const curActive = getActiveOrderForCurrentWorker();
            if (curActive && curActive.orderId === orderId) {
                startWorkerLiveTimerInterval(orderId, curActive.order);
            }
        }).catch(err => {
            console.error("Error updating order to In Progress:", err);
            renderJobs();
        });
    }).catch(err => {
        console.error("Database fetch error for order:", err);
        alert("माहिती आणताना अडचण आली. पुन्हा प्रयत्न करा.");
    });
}

let currentResumingOrderId = null;

function openWorkerResumeOtpModal(orderId, forceNewOtp) {
    const activeOrder = getActiveOrderForCurrentWorker();
    const ord = activeOrder && activeOrder.orderId === orderId ? activeOrder.order : (allOrdersData && allOrdersData[orderId]);
    if (!ord) {
        alert("ही order तुमची active order नाही.");
        return;
    }

    currentResumingOrderId = orderId;
    const modal = document.getElementById('workerResumeOtpModal');
    const input = document.getElementById('workerResumeOtpInput');
    const statusMsg = document.getElementById('workerResumeOtpStatusMsg');
    if (input) input.value = '';
    if (statusMsg) {
        statusMsg.className = 'hidden text-xs font-bold p-2.5 rounded-xl text-center';
        statusMsg.innerText = '';
    }

    const newResumeOtp = String(Math.floor(1000 + Math.random() * 9000));
    if (forceNewOtp !== false || !ord.resumeOtp) {
        ord.resumeOtp = newResumeOtp;
        ord.resumeOtpRequested = true;
        database.ref("orders/" + orderId).update({
            resumeOtp: newResumeOtp,
            resumeOtpRequested: true,
            resumeOtpGeneratedAt: firebase.database.ServerValue.TIMESTAMP
        }).then(() => {
            if (typeof sendResumeOtpEmail === 'function') sendResumeOtpEmail(ord, newResumeOtp);
            if (statusMsg) {
                statusMsg.className = 'text-xs font-bold p-2.5 rounded-xl text-center bg-blue-50 text-blue-700 border border-blue-200 block';
                statusMsg.innerText = '📲 ग्राहकाला नवा ४-अंकी Resume OTP पाठवला आहे!';
            }
        }).catch(() => {});
    }

    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
    if (input) setTimeout(() => { try { input.focus(); } catch (e) {} }, 140);
}

function closeWorkerResumeOtpModal() {
    const modal = document.getElementById('workerResumeOtpModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
    const input = document.getElementById('workerResumeOtpInput');
    if (input) input.value = '';
}

function sendResumeOtpEmail(orderData, otp) {
    let customerEmail = orderData.customerEmail || '';
    if (!customerEmail && orderData.customerMobile) {
        const savedUser = localStorage.getItem('gharmitra_user_customer_' + orderData.customerMobile) || localStorage.getItem('gharmitra_user_' + orderData.customerMobile);
        if (savedUser) {
            try { customerEmail = JSON.parse(savedUser).email || ''; } catch (e) {}
        }
    }
    if (customerEmail && window.emailjs) {
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
            to_email: customerEmail,
            email: customerEmail,
            user_email: customerEmail,
            otp_code: otp,
            message: `SpeedyHome.online: कारागीर पुन्हा काम सुरू करू इच्छितात. काम पुन्हा सुरू करण्यासाठी नवा OTP: ${otp}`
        }).catch(err => console.warn("Resume OTP email error:", err));
    }
}

function resendWorkerResumeOtp() {
    if (!currentResumingOrderId) return;
    openWorkerResumeOtpModal(currentResumingOrderId, true);
}

function submitWorkerResumeOtp() {
    const orderId = currentResumingOrderId;
    if (!orderId) return;
    const input = document.getElementById('workerResumeOtpInput');
    const enteredOtp = (input ? input.value : '').trim();
    const statusMsg = document.getElementById('workerResumeOtpStatusMsg');
    const btn = document.getElementById('verifyResumeOtpBtn');

    if (!enteredOtp || enteredOtp.length !== 4) {
        if (statusMsg) {
            statusMsg.className = 'text-xs font-bold p-2.5 rounded-xl text-center bg-red-50 text-red-600 border border-red-200 block';
            statusMsg.innerText = 'कृपया ग्राहकाच्या स्क्रीनवरील ४-अंकी Resume OTP टाका.';
        }
        return;
    }

    if (btn) btn.disabled = true;
    database.ref("orders/" + orderId).once("value").then(snap => {
        const ord = snap.val();
        if (!ord) {
            alert("ऑर्डर सापडली नाही.");
            return;
        }
        const expectedOtp = String(ord.resumeOtp || '').trim();
        if (!expectedOtp || enteredOtp !== expectedOtp) {
            if (statusMsg) {
                statusMsg.className = 'text-xs font-bold p-2.5 rounded-xl text-center bg-red-50 text-red-600 border border-red-200 block';
                statusMsg.innerText = '❌ चुकीचा OTP! ग्राहकाच्या स्क्रीनवर आलेला नवा ४-अंकी Resume OTP टाका.';
            }
            return;
        }

        const now = Date.now();
        const pauseStarted = Number(ord.workCurrentPauseStartedAt || now);
        const addedPausedSec = Math.max(0, Math.floor((now - pauseStarted) / 1000));
        const totalPausedSec = Number(ord.totalPausedSeconds || 0) + addedPausedSec;

        const resumePayload = {
            isWorkPaused: false,
            workCurrentPauseStartedAt: null,
            totalPausedSeconds: totalPausedSec,
            lastResumedAt: now,
            resumeOtpRequested: false,
            resumeOtp: null
        };
        if (allOrdersData && allOrdersData[orderId]) {
            Object.assign(allOrdersData[orderId], resumePayload);
        }

        return database.ref("orders/" + orderId).update(resumePayload).then(() => {
            closeWorkerResumeOtpModal();
            if (typeof showApkToast === 'function') {
                showApkToast("▶️ OTP व्हेरिफाय झाला! काम पुन्हा सुरू झाले.");
            } else {
                alert("▶️ OTP व्हेरिफाय झाला! काम आणि टायमर पुन्हा सुरू झाले.");
            }
            renderJobs();
        });
    }).catch(err => {
        console.error("Resume OTP verification error:", err);
        alert("OTP पडताळणी करताना त्रुटी आली.");
    }).finally(() => {
        if (btn) btn.disabled = false;
    });
}

function toggleWorkerJobPause(orderId) {
    const activeOrder = getActiveOrderForCurrentWorker();
    if (!activeOrder || activeOrder.orderId !== orderId) return;
    const ord = activeOrder.order;
    const now = Date.now();

    if (ord.isWorkPaused) {
        // Require customer Resume OTP notification & verification before resuming work
        openWorkerResumeOtpModal(orderId, true);
    } else {
        // Pause work -> Customer gets notified immediately
        const pausePayload = {
            isWorkPaused: true,
            workCurrentPauseStartedAt: now,
            lastPausedAt: now,
            resumeOtpRequested: false,
            resumeOtp: null
        };
        if (allOrdersData && allOrdersData[orderId]) {
            Object.assign(allOrdersData[orderId], pausePayload);
        }
        database.ref("orders/" + orderId).update(pausePayload).then(() => {
            if (typeof showApkToast === 'function') {
                showApkToast("⏸️ काम पॉज केले आहे! ग्राहकाला सूचना पाठवली आहे.");
            } else {
                alert("⏸️ काम पॉज केले आहे आणि ग्राहकाला सूचना पाठवली आहे!\nया काळात ग्राहकाला कोणतेही बिल आकारले जाणार नाही.\n\nपुन्हा सुरू करताना ग्राहकाकडून नवा Resume OTP घ्यावा लागेल.");
            }
            renderJobs();
        });
    }
}

window.openWorkerResumeOtpModal = openWorkerResumeOtpModal;
window.closeWorkerResumeOtpModal = closeWorkerResumeOtpModal;
window.resendWorkerResumeOtp = resendWorkerResumeOtp;
window.submitWorkerResumeOtp = submitWorkerResumeOtp;

window.openWorkerQrScannerModal = openWorkerQrScannerModal;
window.closeWorkerQrScannerModal = closeWorkerQrScannerModal;
window.submitWorkerManualStartPin = submitWorkerManualStartPin;
window.verifyAndStartJob = verifyAndStartJob;
window.toggleWorkerJobPause = toggleWorkerJobPause;
window.startWorkerLiveTimerInterval = startWorkerLiveTimerInterval;

// =========================================================
// Worker Material Cost & Receipt Handlers
// =========================================================
window._workerCurrentLaborFare = 60;
window._workerCurrentOrderId = null;
window._workerReceiptDataUrl = null;

function setWorkerMaterialMode(enabled, doSync = true) {
    const box = document.getElementById('workerMaterialInputDetailsBox');
    const btnNo = document.getElementById('btnWorkerNoMaterial');
    const btnAdd = document.getElementById('btnWorkerAddMaterial');

    if (enabled) {
        if (box) box.classList.remove('hidden');
        if (btnAdd) {
            btnAdd.className = "px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-600 text-white transition";
        }
        if (btnNo) {
            btnNo.className = "px-2 py-0.5 rounded text-[10px] font-bold text-slate-700 hover:bg-slate-100 transition";
        }
    } else {
        if (box) box.classList.add('hidden');
        if (btnNo) {
            btnNo.className = "px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-600 text-white transition";
        }
        if (btnAdd) {
            btnAdd.className = "px-2 py-0.5 rounded text-[10px] font-bold text-slate-700 hover:bg-slate-100 transition";
        }
        const costInput = document.getElementById('workerMaterialCostInput');
        const itemsInput = document.getElementById('workerMaterialItemsInput');
        if (costInput) costInput.value = '';
        if (itemsInput) itemsInput.value = '';
        window._workerReceiptDataUrl = null;
        const previewBox = document.getElementById('workerReceiptPreviewBox');
        if (previewBox) previewBox.classList.add('hidden');
    }

    calculateWorkerCombinedBill();
    if (doSync) {
        syncWorkerMaterialDetails();
    }
}

function calculateWorkerCombinedBill() {
    const laborFare = Number(window._workerCurrentLaborFare || 60);
    const costInput = document.getElementById('workerMaterialCostInput');
    const matCost = Number(costInput ? costInput.value : 0) || 0;
    const total = laborFare + matCost;
    const totalEl = document.getElementById('completionSummaryTotalFare');
    if (totalEl) totalEl.innerText = `₹${total}`;

    const commNote = document.getElementById('completionSummaryCommissionNote');
    if (commNote) {
        let commPercent = 8;
        let slabName = "८% (₹१,००० पर्यंत)";
        if (laborFare > 3000) {
            commPercent = 10;
            slabName = "१०% (मोठे काम ₹३,०००+)";
        } else if (laborFare > 1000) {
            commPercent = 9;
            slabName = "९% (मोठे काम ₹१,०००-₹३,०००)";
        }
        const estComm = Math.max(1, Math.round(laborFare * (commPercent / 100)));
        commNote.innerHTML = `🛡️ <strong>नोंद:</strong> मजुरी ₹${laborFare} वर <strong>${slabName} = ₹${estComm}</strong> कमिशन वजा होईल. साहित्याचे १००% पैसे (₹${matCost}) कमिशन-मुक्त राहतील.`;
    }
}

function handleWorkerReceiptPhotoUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(evt) {
        const rawImg = new Image();
        rawImg.onload = function() {
            const canvas = document.createElement('canvas');
            const maxDim = 800;
            let width = rawImg.width;
            let height = rawImg.height;

            if (width > height && width > maxDim) {
                height = Math.round((height * maxDim) / width);
                width = maxDim;
            } else if (height > maxDim) {
                width = Math.round((width * maxDim) / height);
                height = maxDim;
            }

            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(rawImg, 0, 0, width, height);

            const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.75);
            window._workerReceiptDataUrl = compressedDataUrl;

            const previewBox = document.getElementById('workerReceiptPreviewBox');
            const previewImg = document.getElementById('workerReceiptPreviewImg');
            if (previewImg) previewImg.src = compressedDataUrl;
            if (previewBox) previewBox.classList.remove('hidden');

            syncWorkerMaterialDetails();
        };
        rawImg.src = evt.target.result;
    };
    reader.readAsDataURL(file);
}

function syncWorkerMaterialDetails() {
    const orderId = window._workerCurrentOrderId || (typeof currentCompletingOrderId !== 'undefined' ? currentCompletingOrderId : null);
    if (!orderId) return;

    calculateWorkerCombinedBill();

    const laborFare = Number(window._workerCurrentLaborFare || 60);
    const costInput = document.getElementById('workerMaterialCostInput');
    const itemsInput = document.getElementById('workerMaterialItemsInput');
    const matCost = Number(costInput ? costInput.value : 0) || 0;
    const matItems = itemsInput ? itemsInput.value.trim() : '';
    const totalFare = laborFare + matCost;

    const updatePayload = {
        laborAmount: laborFare,
        materialCost: matCost,
        materialItems: matItems,
        materialReceiptUrl: window._workerReceiptDataUrl || null,
        finalAmount: totalFare,
        orderAmount: totalFare,
        lastBillSyncAt: firebase.database.ServerValue.TIMESTAMP
    };

    database.ref("orders/" + orderId).update(updatePayload).then(() => {
        console.log("Material bill synced in real-time to customer!");
    }).catch(err => {
        console.warn("Material bill sync error:", err);
    });
}

function viewReceiptImage(src) {
    if (!src) return;
    const modal = document.getElementById('receiptImagePreviewModal');
    const img = document.getElementById('receiptImagePreviewImg');
    if (img) img.src = src;
    if (modal) modal.classList.remove('hidden');
}

function closeReceiptImagePreviewModal() {
    const modal = document.getElementById('receiptImagePreviewModal');
    if (modal) modal.classList.add('hidden');
}

window.setWorkerMaterialMode = setWorkerMaterialMode;
window.calculateWorkerCombinedBill = calculateWorkerCombinedBill;
window.handleWorkerReceiptPhotoUpload = handleWorkerReceiptPhotoUpload;
window.syncWorkerMaterialDetails = syncWorkerMaterialDetails;
window.viewReceiptImage = viewReceiptImage;
window.closeReceiptImagePreviewModal = closeReceiptImagePreviewModal;
window.openWorkCompletionOtpModal = openWorkCompletionOtpModal;
window.closeCompletionOtpModal = closeCompletionOtpModal;
window.verifyAndCompleteWork = verifyAndCompleteWork;
window.resendCompletionOtp = resendCompletionOtp;


// =========================================================
// AI Care Worker Support Drawer & Chat Modal Handlers
// =========================================================
function openWorkerAiCareModal() {
    const modal = document.getElementById('workerAiCareModal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
}

function closeWorkerAiCareModal() {
    const modal = document.getElementById('workerAiCareModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

window.openWorkerAiCareModal = openWorkerAiCareModal;
window.closeWorkerAiCareModal = closeWorkerAiCareModal;


// ==========================================
// 3D PRO WORKER FEATURES: DAILY TARGET & SHIFT CHECKLIST
// ==========================================
function toggleWorkerShiftCheck(btn) {
    if (!btn) return;
    const isChecked = btn.classList.toggle('is-checked');
    if (isChecked) {
        btn.classList.remove('bg-slate-50', 'border-slate-200', 'text-slate-700');
        btn.classList.add('bg-emerald-50', 'border-emerald-400', 'text-emerald-800', 'shadow-xs');
    } else {
        btn.classList.add('bg-slate-50', 'border-slate-200', 'text-slate-700');
        btn.classList.remove('bg-emerald-50', 'border-emerald-400', 'text-emerald-800', 'shadow-xs');
    }
    const total = document.querySelectorAll('.worker-shift-check').length;
    const done = document.querySelectorAll('.worker-shift-check.is-checked').length;
    const badge = document.getElementById('workerChecklistCountBadge');
    if (badge) {
        badge.innerText = done === total ? '✅ 3 / 3 Ready!' : `${done} / ${total} Ready`;
    }
}
window.toggleWorkerShiftCheck = toggleWorkerShiftCheck;

function syncWorkerDailyTargetProgress() {
    const jobsEl = document.getElementById('apkTodayJobsCount');
    const badge = document.getElementById('workerDailyTargetBadge');
    const bar = document.getElementById('workerDailyTargetBar');
    if (!jobsEl || !badge || !bar) return;
    const count = parseInt((jobsEl.innerText || '0').replace(/\D/g, ''), 10) || 0;
    const pct = Math.min(100, Math.max(4, Math.round((count / 5) * 100)));
    badge.innerText = count >= 5 ? `🎉 ${count} / 5 Done!` : `${count} / 5 Jobs`;
    bar.style.width = pct + '%';
}
setInterval(syncWorkerDailyTargetProgress, 2000);
