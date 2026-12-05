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

let currentOrderId = null;
        let activeListener = null;
        let workerLocationListener = null;
        let activeLocationOrderId = null;
        let workerLiveMap = null;
        let workerLiveMarker = null;
        let workerCustomerMarker = null;
        let workerRouteLine = null;
        let workerLocationPath = null;
        let workerPathPoints = [];
        let currentOrderCustomerCoords = null;
        let currentTrackedOrder = null;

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

function getOrderCustomerCoords(orderData) {
    if (!orderData) return { lat: 18.5204, lng: 73.8567 };
    if (orderData.customerLocation && Number.isFinite(Number(orderData.customerLocation.lat)) && Number.isFinite(Number(orderData.customerLocation.lng))) {
        return { lat: Number(orderData.customerLocation.lat), lng: Number(orderData.customerLocation.lng) };
    }
    if (Number.isFinite(Number(orderData.customerLat)) && Number.isFinite(Number(orderData.customerLng))) {
        return { lat: Number(orderData.customerLat), lng: Number(orderData.customerLng) };
    }
    if (orderData.area && PUNE_AREA_COORDINATES[orderData.area]) {
        return PUNE_AREA_COORDINATES[orderData.area];
    }
    return { lat: 18.5204, lng: 73.8567 };
}

        let selectedRating = 5;
let activeCustomerChatOrderId = null;
let activeCustomerChatListener = null;
let customerProfile = null;
let pendingProfileChanges = null;
let profileOtpCode = null;

const EMAILJS_PUBLIC_KEY = 'PfAaODZ_GPiBPHvOi';
const EMAILJS_SERVICE_ID = 'service_lst67g7';
const EMAILJS_TEMPLATE_ID = 'template_ope5xzi';

if (window.emailjs) {
    emailjs.init(EMAILJS_PUBLIC_KEY);
}

function customerStorageKey(mobile) {
    return 'gharmitra_user_customer_' + mobile;
}

function readCustomerSession() {
    try {
        const saved = JSON.parse(localStorage.getItem('speedy_user_session') || localStorage.getItem('current_user_session') || 'null');
        return saved && (saved.role === 'customer' || !saved.role || saved.customerId) ? saved : null;
    } catch (error) {
        console.warn('Could not read customer session:', error);
        return null;
    }
}

function setProfileStatus(message, type = 'info') {
    const status = document.getElementById('profileStatus');
    if (!status) return;
    status.textContent = message;
    status.className = 'mt-4 p-3 rounded-xl text-xs font-semibold ' + (
        type === 'error' ? 'bg-red-50 border border-red-200 text-red-700' :
        type === 'success' ? 'bg-emerald-50 border border-emerald-200 text-emerald-700' :
        'bg-blue-50 border border-blue-200 text-blue-700'
    );
    status.classList.remove('hidden');
}

let currentCustomerLocation = null;

function populateSavedAddress() {
    const addressInput = document.getElementById('customerAddress');
    const areaSelect = document.getElementById('areaSelect');
    const savedBadge = document.getElementById('savedAddressBadge');

    let savedAddr = '';
    try {
        savedAddr = localStorage.getItem('gharmitra_saved_address') || localStorage.getItem('gharmitra_customer_address') || '';
    } catch(e) {}

    let savedArea = '';
    try {
        savedArea = localStorage.getItem('gharmitra_saved_area') || '';
    } catch(e) {}

    if (customerProfile) {
        if (customerProfile.address && !savedAddr) savedAddr = customerProfile.address;
        if (customerProfile.area && !savedArea) savedArea = customerProfile.area;
    }

    if (addressInput && savedAddr && !addressInput.value) {
        addressInput.value = savedAddr;
        if (savedBadge) {
            savedBadge.classList.remove('hidden');
            savedBadge.classList.add('inline-flex');
            const badgeText = document.getElementById('savedAddressBadgeText');
            if (badgeText) badgeText.innerText = "पत्ता सेव्ह आहे (Saved)";
        }
    }

    if (areaSelect && savedArea && (!areaSelect.value || areaSelect.value === 'Swargate')) {
        areaSelect.value = savedArea;
    }

    // Populate APK Form Inputs (Active in APK App mode)
    const apkAddressInput = document.getElementById('apkCustomerAddress');
    const apkAreaSelect = document.getElementById('apkAreaSelect');
    const apkNameInput = document.getElementById('apkCustomerName');
    const apkMobileInput = document.getElementById('apkCustomerMobile');
    const apkDateInput = document.getElementById('apkBookingDate');
    const nameInput = document.getElementById('customerName');
    const mobileInput = document.getElementById('customerMobile');

    if (apkAddressInput && savedAddr && !apkAddressInput.value) {
        apkAddressInput.value = savedAddr;
    }
    if (apkAreaSelect && savedArea && (!apkAreaSelect.value || apkAreaSelect.value === 'Dhankawadi')) {
        apkAreaSelect.value = savedArea;
    }
    if (customerProfile) {
        if (customerProfile.name) {
            if (nameInput && !nameInput.value) nameInput.value = customerProfile.name;
            if (apkNameInput && !apkNameInput.value) apkNameInput.value = customerProfile.name;
        }
        if (customerProfile.mobile) {
            if (mobileInput && !mobileInput.value) mobileInput.value = customerProfile.mobile;
            if (apkMobileInput && !apkMobileInput.value) apkMobileInput.value = customerProfile.mobile;
        }
    }
    if (apkDateInput && !apkDateInput.value) {
        apkDateInput.valueAsDate = new Date();
    }
    
    // Sync to Pronto Header & Profile Displays
    const apkHeaderAddr = document.getElementById('apkHeaderAddressText');
    if (apkHeaderAddr) {
        if (savedAddr) {
            apkHeaderAddr.innerText = savedAddr.length > 32 ? savedAddr.substring(0, 30) + '...' : savedAddr;
        } else if (savedArea) {
            apkHeaderAddr.innerText = savedArea + ', Pune';
        } else {
            apkHeaderAddr.innerText = 'Sinhagad Road, Pune';
        }
    }
    const profName = (customerProfile && (customerProfile.fullName || customerProfile.name)) || (apkNameInput && apkNameInput.value) || (nameInput && nameInput.value) || '';
    const profMobile = (customerProfile && customerProfile.mobile) || (apkMobileInput && apkMobileInput.value) || (mobileInput && mobileInput.value) || '';
    const apkProfName = document.getElementById('apkProfileNameDisplay');
    const apkProfMob = document.getElementById('apkProfileMobileDisplay');
    const apkProfAddr = document.getElementById('apkProfileAddressDisplay');
    const apkProfLetter = document.getElementById('apkProfileAvatarLetter');
    const apkHeadInit = document.getElementById('apkHeaderAvatarInitial');
    if (apkProfName && profName) apkProfName.innerText = profName;
    if (apkProfMob && profMobile) apkProfMob.innerText = profMobile.startsWith('+91') ? profMobile : '+91 ' + profMobile;
    if (apkProfAddr && (savedAddr || savedArea)) apkProfAddr.innerText = savedAddr || (savedArea + ', Pune');
    const initialChar = profName ? profName.trim().charAt(0).toUpperCase() : 'U';
    if (typeof renderCustomerHeaderAndProfileAvatar === 'function') {
        renderCustomerHeaderAndProfileAvatar(initialChar);
    } else {
        if (apkProfLetter) apkProfLetter.innerText = initialChar;
        if (apkHeadInit) apkHeadInit.innerText = initialChar;
    }

    setupApkFieldSync();

    try {
        const savedLocStr = localStorage.getItem('gharmitra_saved_location');
        if (savedLocStr) {
            const savedLoc = JSON.parse(savedLocStr);
            if (savedLoc && savedLoc.lat && savedLoc.lng) {
                currentCustomerLocation = savedLoc;
                renderGpsLocationBadge(savedLoc.lat, savedLoc.lng, savedLoc.accuracy);
            }
        }
    } catch (e) {}

    setTimeout(() => {
        if (typeof initCustomerPinMap === 'function') {
            initCustomerPinMap();
        }
        if (typeof setupAreaSelectMapSync === 'function') {
            setupAreaSelectMapSync();
        }
    }, 150);
}

function handleApkAddressChange() {
    const apkAddressInput = document.getElementById('apkCustomerAddress');
    const addressInput = document.getElementById('customerAddress');
    if (!apkAddressInput) return;
    const val = apkAddressInput.value.trim();
    if (addressInput) addressInput.value = val;
    handleAddressChange();
}
window.handleApkAddressChange = handleApkAddressChange;

function focusApkAddressForEdit() {
    const apkAddressInput = document.getElementById('apkCustomerAddress');
    if (apkAddressInput) {
        apkAddressInput.focus();
        apkAddressInput.select();
        apkAddressInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}
window.focusApkAddressForEdit = focusApkAddressForEdit;

function resetCustomerGpsLocation() {
    try {
        localStorage.removeItem('gharmitra_saved_location');
    } catch(e) {}
    currentCustomerLocation = null;
    const badge = document.getElementById('gpsLocationBadge');
    const apkBadge = document.getElementById('apkGpsLocationBadge');
    if (badge) {
        badge.classList.add('hidden');
        badge.classList.remove('inline-flex');
    }
    if (apkBadge) {
        apkBadge.classList.add('hidden');
        apkBadge.classList.remove('inline-flex');
    }
    const pinCoords = document.getElementById('pinCoordsText');
    const apkPinCoords = document.getElementById('apkPinCoordsText');
    if (pinCoords) pinCoords.innerText = '';
    if (apkPinCoords) apkPinCoords.innerText = '';
}
window.resetCustomerGpsLocation = resetCustomerGpsLocation;

function setupApkFieldSync() {
    const pairs = [
        ['customerName', 'apkCustomerName'],
        ['customerMobile', 'apkCustomerMobile'],
        ['serviceSelect', 'apkServiceSelect'],
        ['areaSelect', 'apkAreaSelect'],
        ['customerAddress', 'apkCustomerAddress'],
        ['budgetInput', 'apkBudgetInput'],
        ['bookingDate', 'apkBookingDate'],
        ['bookingTime', 'apkBookingTime']
    ];

    pairs.forEach(([pId, aId]) => {
        const pEl = document.getElementById(pId);
        const aEl = document.getElementById(aId);
        if (pEl && aEl && !aEl._syncHooked) {
            aEl._syncHooked = true;
            aEl.addEventListener('input', () => { pEl.value = aEl.value; });
            aEl.addEventListener('change', () => {
                pEl.value = aEl.value;
                if (aId === 'apkAreaSelect') {
                    if (typeof setupAreaSelectMapSync === 'function') {
                        const evt = new Event('change');
                        pEl.dispatchEvent(evt);
                    }
                }
            });
            pEl.addEventListener('input', () => { aEl.value = pEl.value; });
            pEl.addEventListener('change', () => { aEl.value = pEl.value; });
        }
    });
}
window.setupApkFieldSync = setupApkFieldSync;

function handleAddressChange() {
    const addressInput = document.getElementById('customerAddress');
    const savedBadge = document.getElementById('savedAddressBadge');
    const badgeText = document.getElementById('savedAddressBadgeText');
    if (!addressInput) return;

    const val = addressInput.value.trim();
    if (val) {
        try {
            localStorage.setItem('gharmitra_saved_address', val);
            localStorage.setItem('gharmitra_customer_address', val);
        } catch(e) {}

        if (customerProfile) {
            customerProfile.address = val;
            try {
                localStorage.setItem('current_user_session', JSON.stringify(customerProfile));
                localStorage.setItem('speedy_user_session', JSON.stringify(customerProfile));
                localStorage.setItem('speedy_user_session', JSON.stringify(customerProfile));
            } catch(e) {}
        }

        if (savedBadge) {
            savedBadge.classList.remove('hidden');
            savedBadge.classList.add('inline-flex');
        }
        if (badgeText) {
            badgeText.innerText = "पत्ता सेव्ह केला (Auto-saved)";
        }
    } else {
        if (savedBadge) {
            savedBadge.classList.add('hidden');
            savedBadge.classList.remove('inline-flex');
        }
    }
}

function focusAddressForEdit() {
    const addressInput = document.getElementById('customerAddress');
    if (addressInput) {
        addressInput.focus();
        addressInput.select();
        addressInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function renderGpsLocationBadge(lat, lng, accuracy) {
    const badge = document.getElementById('gpsLocationBadge');
    const text = document.getElementById('gpsLocationText');
    const link = document.getElementById('gpsMapLink');

    const apkBadge = document.getElementById('apkGpsLocationBadge');
    const apkText = document.getElementById('apkGpsLocationText');

    if (badge) {
        badge.classList.remove('hidden');
        badge.classList.add('inline-flex');
    }
    if (apkBadge) {
        apkBadge.classList.remove('hidden');
        apkBadge.classList.add('inline-flex');
    }

    const accText = accuracy ? ` (±${accuracy}m)` : '';
    if (text) text.innerText = `अचूक GPS जोडले${accText}`;
    if (apkText) apkText.innerText = `अचूक स्थान शोधले${accText}`;
    if (link) {
        link.href = `https://www.google.com/maps?q=${lat},${lng}`;
    }
}

let customerPinMap = null;
let customerPinMarker = null;
let customerPinGpsCircle = null;
let gpsWatchId = null;

function initCustomerPinMap(forcedLat, forcedLng) {
    const isApp = document.documentElement.classList.contains('is-app-env');
    const targetMapId = (isApp && document.getElementById('apkCustomerPinMap')) ? 'apkCustomerPinMap' : 'customerPinMap';
    const mapEl = document.getElementById(targetMapId);
    if (!mapEl || typeof L === 'undefined') return;

    if (customerPinMap) {
        if (forcedLat && forcedLng) {
            updateCustomerPinMapLocation(forcedLat, forcedLng, false);
        }
        setTimeout(() => {
            try { customerPinMap.invalidateSize(); } catch(e) {}
        }, 150);
        return;
    }

    let startLat = 18.5074;
    let startLng = 73.8077;
    let startZoom = 14;

    if (forcedLat && forcedLng) {
        startLat = Number(forcedLat);
        startLng = Number(forcedLng);
        startZoom = 16;
    } else if (currentCustomerLocation && currentCustomerLocation.lat && currentCustomerLocation.lng) {
        startLat = Number(currentCustomerLocation.lat);
        startLng = Number(currentCustomerLocation.lng);
        startZoom = 16;
    } else {
        const areaSelect = document.getElementById('areaSelect');
        if (areaSelect && areaSelect.value && PUNE_AREA_COORDINATES[areaSelect.value]) {
            startLat = PUNE_AREA_COORDINATES[areaSelect.value].lat;
            startLng = PUNE_AREA_COORDINATES[areaSelect.value].lng;
            startZoom = 15;
        }
    }

    try {
        customerPinMap = L.map(targetMapId, {
            zoomControl: true,
            attributionControl: false
        }).setView([startLat, startLng], startZoom);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19
        }).addTo(customerPinMap);

        const pinIcon = L.divIcon({
            className: 'customer-pin-icon',
            html: `
                <div style="position: relative; display: flex; flex-direction: column; align-items: center; transform: translate(-50%, -100%); cursor: grab;">
                    <div style="background: #ef4444; color: white; width: 34px; height: 34px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 14px rgba(239,68,68,0.5); border: 2.5px solid white;">
                        <i class="fa-solid fa-house" style="transform: rotate(45deg); font-size: 13px;"></i>
                    </div>
                    <div style="width: 10px; height: 4px; background: rgba(0,0,0,0.3); border-radius: 50%; margin-top: -2px;"></div>
                </div>
            `,
            iconSize: [0, 0],
            iconAnchor: [0, 0]
        });

        customerPinMarker = L.marker([startLat, startLng], {
            draggable: true,
            icon: pinIcon
        }).addTo(customerPinMap);

        const updateFromPin = (lat, lng) => {
            lat = Number(lat.toFixed(6));
            lng = Number(lng.toFixed(6));
            currentCustomerLocation = {
                lat: lat,
                lng: lng,
                accuracy: 5,
                timestamp: Date.now(),
                userAdjusted: true
            };
            try {
                localStorage.setItem('gharmitra_saved_location', JSON.stringify(currentCustomerLocation));
            } catch(e) {}

            const coordsSpan = document.getElementById('pinCoordsText');
            const apkCoordsSpan = document.getElementById('apkPinCoordsText');
            if (coordsSpan) coordsSpan.innerText = `${lat}, ${lng}`;
            if (apkCoordsSpan) apkCoordsSpan.innerText = `${lat}, ${lng}`;

            renderGpsLocationBadge(lat, lng, 5);

            const savedBadge = document.getElementById('savedAddressBadge');
            if (savedBadge) {
                savedBadge.classList.remove('hidden');
                savedBadge.classList.add('inline-flex');
                const badgeText = document.getElementById('savedAddressBadgeText');
                if (badgeText) badgeText.innerText = "मॅपवर जागा निश्चित केली";
            }

            // Sync with nearest Pune Area
            let closestArea = null;
            let minDistance = Infinity;
            if (typeof PUNE_AREA_COORDINATES === 'object') {
                for (const [areaName, coords] of Object.entries(PUNE_AREA_COORDINATES)) {
                    const d = calculateDistanceKm(lat, lng, coords.lat, coords.lng);
                    if (d < minDistance) {
                        minDistance = d;
                        closestArea = areaName;
                    }
                }
            }
            const areaSelect = document.getElementById('areaSelect');
            const apkAreaSelect = document.getElementById('apkAreaSelect');
            if (areaSelect && closestArea && minDistance < 10) {
                areaSelect.value = closestArea;
                if (apkAreaSelect) apkAreaSelect.value = closestArea;
                try {
                    localStorage.setItem('gharmitra_saved_area', closestArea);
                } catch(e) {}
            }
        };

        customerPinMarker.on('dragend', function (e) {
            const pos = e.target.getLatLng();
            updateFromPin(pos.lat, pos.lng);
            const pinInfo = document.getElementById('pinAccuracyInfo');
            if (pinInfo) {
                pinInfo.innerHTML = '<span class="text-emerald-600 font-bold"><i class="fa-solid fa-circle-check"></i> घराची अचूक जागा मॅपवर निश्चित केली!</span>';
            }
        });

        customerPinMap.on('click', function (e) {
            const lat = e.latlng.lat;
            const lng = e.latlng.lng;
            customerPinMarker.setLatLng([lat, lng]);
            updateFromPin(lat, lng);
            const pinInfo = document.getElementById('pinAccuracyInfo');
            if (pinInfo) {
                pinInfo.innerHTML = '<span class="text-emerald-600 font-bold"><i class="fa-solid fa-circle-check"></i> घराची अचूक जागा मॅपवर निश्चित केली!</span>';
            }
        });

        const coordsSpan = document.getElementById('pinCoordsText');
        if (coordsSpan) {
            coordsSpan.innerText = `${startLat.toFixed(5)}, ${startLng.toFixed(5)}`;
        }

        setTimeout(() => {
            try { customerPinMap.invalidateSize(); } catch(e) {}
        }, 300);

    } catch (mapErr) {
        console.warn("Could not initialize customerPinMap:", mapErr);
    }
}

function updateCustomerPinMapLocation(lat, lng, flyTo = true) {
    if (!customerPinMap) {
        initCustomerPinMap(lat, lng);
        return;
    }
    if (customerPinMarker) {
        customerPinMarker.setLatLng([lat, lng]);
    }
    if (customerPinMap) {
        if (flyTo) {
            customerPinMap.setView([lat, lng], 17);
        } else {
            customerPinMap.panTo([lat, lng]);
        }
        setTimeout(() => {
            try { customerPinMap.invalidateSize(); } catch(e) {}
        }, 200);
    }
    const coordsSpan = document.getElementById('pinCoordsText');
    const apkCoordsSpan = document.getElementById('apkPinCoordsText');
    if (coordsSpan) coordsSpan.innerText = `${Number(lat).toFixed(5)}, ${Number(lng).toFixed(5)}`;
    if (apkCoordsSpan) apkCoordsSpan.innerText = `${Number(lat).toFixed(5)}, ${Number(lng).toFixed(5)}`;
}

function setupAreaSelectMapSync() {
    const areaSelect = document.getElementById('areaSelect');
    if (!areaSelect || areaSelect._mapSyncHooked) return;
    areaSelect._mapSyncHooked = true;
    areaSelect.addEventListener('change', function() {
        const chosen = this.value;
        if (chosen && PUNE_AREA_COORDINATES[chosen]) {
            const coords = PUNE_AREA_COORDINATES[chosen];
            if (!currentCustomerLocation || !currentCustomerLocation.userAdjusted) {
                currentCustomerLocation = {
                    lat: coords.lat,
                    lng: coords.lng,
                    accuracy: 100,
                    timestamp: Date.now()
                };
                updateCustomerPinMapLocation(coords.lat, coords.lng, true);
                renderGpsLocationBadge(coords.lat, coords.lng, 100);
            }
        }
    });
}

async function detectCustomerExactLocation() {
    if (typeof triggerHapticFeedback === 'function') {
        triggerHapticFeedback(60);
    }
    const btn = document.getElementById('detectGpsBtn');
    const apkBtn = document.getElementById('apkDetectGpsBtn');
    const originalBtnHtml = btn ? btn.innerHTML : '';
    const originalApkBtnHtml = apkBtn ? apkBtn.innerHTML : '';
    const pinInfo = document.getElementById('pinAccuracyInfo');
    const apkPinInfo = document.getElementById('apkPinAccuracyInfo');

    if (!navigator.geolocation) {
        alert("आपल्या डिव्हाइसवर Geolocation (GPS) सपोर्ट उपलब्ध नाही.");
        return;
    }

    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-satellite-dish fa-spin text-blue-600"></i> <span>GPS अचूक शोधत आहे...</span>';
    }
    if (apkBtn) {
        apkBtn.disabled = true;
        apkBtn.innerHTML = '<i class="fa-solid fa-satellite-dish fa-spin text-blue-600"></i> <span>GPS शोधत आहे...</span>';
    }
    if (pinInfo) {
        pinInfo.innerHTML = '<span class="text-blue-600 font-semibold"><i class="fa-solid fa-satellite-dish fa-spin"></i> सॅटेलाइट GPS सिग्नल शोधत आहे...</span>';
    }
    if (apkPinInfo) {
        apkPinInfo.innerHTML = '<span class="text-blue-600 font-semibold"><i class="fa-solid fa-satellite-dish fa-spin"></i> सॅटेलाइट GPS शोधत आहे...</span>';
    }

    let bestFix = null;
    const maxWaitTime = 7000;

    const finalizeGpsLocation = async (position) => {
        try {
            if (typeof triggerHapticFeedback === 'function') {
                triggerHapticFeedback(60);
            }
            const lat = Number(position.coords.latitude.toFixed(6));
            const lng = Number(position.coords.longitude.toFixed(6));
            const accuracy = Math.round(position.coords.accuracy || 0);

            currentCustomerLocation = {
                lat: lat,
                lng: lng,
                accuracy: accuracy,
                timestamp: Date.now(),
                userAdjusted: true
            };

            try {
                localStorage.setItem('gharmitra_saved_location', JSON.stringify(currentCustomerLocation));
            } catch(e) {}

            updateCustomerPinMapLocation(lat, lng, true);

            // Find closest Pune Area from PUNE_AREA_COORDINATES
            let closestArea = null;
            let minDistance = Infinity;
            if (typeof PUNE_AREA_COORDINATES === 'object') {
                for (const [areaName, coords] of Object.entries(PUNE_AREA_COORDINATES)) {
                    const d = calculateDistanceKm(lat, lng, coords.lat, coords.lng);
                    if (d < minDistance) {
                        minDistance = d;
                        closestArea = areaName;
                    }
                }
            }

            const areaSelect = document.getElementById('areaSelect');
            const apkAreaSelect = document.getElementById('apkAreaSelect');
            if (areaSelect && closestArea && minDistance < 15) {
                areaSelect.value = closestArea;
                try {
                    localStorage.setItem('gharmitra_saved_area', closestArea);
                } catch(e) {}
            }
            if (apkAreaSelect && closestArea && minDistance < 15) {
                apkAreaSelect.value = closestArea;
            }

            // Reverse geocode via OpenStreetMap Nominatim with fallback
            let detectedAddressText = "";
            try {
                const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`, {
                    headers: { 'Accept-Language': 'mr,en' }
                });
                if (res.ok) {
                    const data = await res.json();
                    if (data && data.address) {
                        const a = data.address;
                        const parts = [];
                        if (a.building || a.house_number || a.apartment) {
                            parts.push(a.building || a.house_number || a.apartment);
                        }
                        if (a.road || a.pedestrian || a.suburb) {
                            parts.push(a.road || a.pedestrian || a.suburb);
                        }
                        if (a.neighbourhood || a.residential) {
                            parts.push(a.neighbourhood || a.residential);
                        }
                        if (closestArea && !parts.some(p => p.toLowerCase().includes(closestArea.toLowerCase()))) {
                            parts.push(closestArea);
                        }
                        parts.push('Pune');
                        if (a.postcode) {
                            parts.push(a.postcode);
                        }
                        detectedAddressText = parts.filter(Boolean).join(', ');
                    }
                }
            } catch (fetchErr) {
                console.warn("Nominatim fetch error:", fetchErr);
            }

            const addressInput = document.getElementById('customerAddress');
            const apkAddressInput = document.getElementById('apkCustomerAddress');
            if (addressInput) {
                const currentVal = addressInput.value.trim();
                if (!currentVal) {
                    addressInput.value = detectedAddressText || `${closestArea || 'Pune'}, Maharashtra (GPS: ${lat.toFixed(5)}, ${lng.toFixed(5)})`;
                } else if (detectedAddressText && !currentVal.toLowerCase().includes(closestArea ? closestArea.toLowerCase() : 'pune')) {
                    addressInput.value = `${currentVal}, ${detectedAddressText}`;
                }
                try {
                    localStorage.setItem('gharmitra_saved_address', addressInput.value.trim());
                    localStorage.setItem('gharmitra_customer_address', addressInput.value.trim());
                } catch(e) {}
            }
            if (apkAddressInput) {
                const currentVal = apkAddressInput.value.trim();
                if (!currentVal) {
                    apkAddressInput.value = detectedAddressText || `${closestArea || 'Pune'}, Maharashtra (GPS: ${lat.toFixed(5)}, ${lng.toFixed(5)})`;
                } else if (detectedAddressText && !currentVal.toLowerCase().includes(closestArea ? closestArea.toLowerCase() : 'pune')) {
                    apkAddressInput.value = `${currentVal}, ${detectedAddressText}`;
                }
            }

            // If APK map accordion is closed, gently open it to show the pinned location
            const apkMapAcc = document.getElementById('apkMapAccordion');
            if (apkMapAcc && !apkMapAcc.open) {
                apkMapAcc.open = true;
                setTimeout(() => {
                    if (customerPinMap) {
                        try { customerPinMap.invalidateSize(); } catch(e) {}
                    }
                }, 200);
            }

            renderGpsLocationBadge(lat, lng, accuracy);

            const savedBadge = document.getElementById('savedAddressBadge');
            if (savedBadge) {
                savedBadge.classList.remove('hidden');
                savedBadge.classList.add('inline-flex');
                const badgeText = document.getElementById('savedAddressBadgeText');
                if (badgeText) badgeText.innerText = "पत्ता व अचूक GPS सेव्ह झाले";
            }

            if (btn) {
                btn.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-600"></i> <span class="text-emerald-700">GPS लॉक (±${accuracy}m)</span>`;
                setTimeout(() => {
                    btn.disabled = false;
                    btn.innerHTML = '<i class="fa-solid fa-crosshairs text-blue-600"></i> <span>अचूक लोकेशन मिळवा (GPS)</span>';
                }, 3000);
            }

            if (apkBtn) {
                apkBtn.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-600"></i> <span class="text-emerald-700">GPS लॉक</span>`;
                setTimeout(() => {
                    apkBtn.disabled = false;
                    apkBtn.innerHTML = '<i class="fa-solid fa-crosshairs text-blue-600"></i> <span>अचूक GPS</span>';
                }, 3000);
            }

            if (pinInfo) {
                pinInfo.innerHTML = `<span class="text-emerald-600 font-bold"><i class="fa-solid fa-circle-check"></i> अचूक GPS लॉक (±${accuracy}m)</span> • मॅपवर पिन हलवून सूक्ष्म बदल करू शकता`;
            }
            if (apkPinInfo) {
                apkPinInfo.innerHTML = `<span class="text-emerald-600 font-bold"><i class="fa-solid fa-circle-check"></i> अचूक GPS लॉक (±${accuracy}m)</span>`;
            }

        } catch (err) {
            console.error("GPS processing error:", err);
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = originalBtnHtml;
            }
            if (apkBtn) {
                apkBtn.disabled = false;
                apkBtn.innerHTML = originalApkBtnHtml;
            }
        }
    };

    if (gpsWatchId !== null) {
        navigator.geolocation.clearWatch(gpsWatchId);
        gpsWatchId = null;
    }

    let isDone = false;
    const stopWatching = () => {
        if (isDone) return;
        isDone = true;
        if (gpsWatchId !== null) {
            navigator.geolocation.clearWatch(gpsWatchId);
            gpsWatchId = null;
        }
        if (bestFix) {
            finalizeGpsLocation(bestFix);
        } else {
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = originalBtnHtml;
            }
            if (apkBtn) {
                apkBtn.disabled = false;
                apkBtn.innerHTML = originalApkBtnHtml;
            }
            if (pinInfo) {
                pinInfo.innerHTML = '<i class="fa-solid fa-hand-pointer text-blue-500"></i> मॅपवर कुठेही टॅप करा किंवा लाल पिन ड्रॅग करा';
            }
        }
    };

    const timer = setTimeout(stopWatching, maxWaitTime);

    gpsWatchId = navigator.geolocation.watchPosition(
        (position) => {
            const acc = position.coords.accuracy || 999;
            if (!bestFix || acc < (bestFix.coords.accuracy || 999)) {
                bestFix = position;
            }

            if (btn) {
                btn.innerHTML = `<i class="fa-solid fa-satellite-dish fa-spin text-blue-600"></i> <span>GPS अचूक करत आहे... (±${Math.round(acc)}m)</span>`;
            }

            // High precision satellite fix achieved (<= 20 meters)
            if (acc <= 20) {
                clearTimeout(timer);
                stopWatching();
            }
        },
        (err) => {
            console.warn("Geolocation watch error:", err);
            if (bestFix) {
                clearTimeout(timer);
                stopWatching();
            } else {
                clearTimeout(timer);
                if (gpsWatchId !== null) {
                    navigator.geolocation.clearWatch(gpsWatchId);
                    gpsWatchId = null;
                }
                if (btn) {
                    btn.disabled = false;
                    btn.innerHTML = originalBtnHtml;
                }
                if (pinInfo) {
                    pinInfo.innerHTML = '<i class="fa-solid fa-hand-pointer text-blue-500"></i> मॅपवर कुठेही टॅप करा किंवा लाल पिन ड्रॅग करा';
                }
                let errorMsg = "GPS अचूक लोकेशन मिळवण्यात अडचण आली.";
                if (err.code === 1) {
                    errorMsg = "लोकेशन ॲक्सेस नाकारला गेला. कृपया ब्राउझर / ॲपमध्ये Location Permission Allow (चालू) करा.";
                } else if (err.code === 2) {
                    errorMsg = "डिव्हाइसचे लोकेशन उपलब्ध नाही. कृपया फोनचे GPS चालू करा.";
                } else if (err.code === 3) {
                    errorMsg = "लोकेशन शोधण्याची वेळ संपली. कृपया पुन्हा प्रयत्न करा.";
                }
                alert(errorMsg);
            }
        },
        {
            enableHighAccuracy: true,
            maximumAge: 0,
            timeout: 10000
        }
    );
}

function populateBookingProfile() {
    customerProfile = readCustomerSession();
    if (!customerProfile) {
        populateSavedAddress();
        return;
    }

    const nameInput = document.getElementById('customerName');
    const mobileInput = document.getElementById('customerMobile');
    if (nameInput) nameInput.value = customerProfile.fullName || customerProfile.name || '';
    if (mobileInput) mobileInput.value = customerProfile.mobile || '';

    populateSavedAddress();
}

function openProfileModal() {
    customerProfile = readCustomerSession();
    if (!customerProfile) {
        alert('Profile edit करण्यासाठी आधी sign in करा.');
        window.location.href = './index.html';
        return;
    }

    document.getElementById('profileName').value = customerProfile.fullName || customerProfile.name || '';
    document.getElementById('profileEmail').value = customerProfile.email || '';
    document.getElementById('profileMobile').value = customerProfile.mobile || '';
    const profAddress = document.getElementById('profileAddress');
    if (profAddress) {
        profAddress.value = customerProfile.address || localStorage.getItem('gharmitra_saved_address') || '';
    }
    document.getElementById('profileOtp').value = '';
    document.getElementById('profileOtpArea').classList.add('hidden');
    document.getElementById('profileSaveBtn').classList.remove('hidden');
    document.getElementById('profileStatus').classList.add('hidden');
    pendingProfileChanges = null;
    profileOtpCode = null;
    document.getElementById('profileModal').classList.remove('hidden');
    document.getElementById('profileModal').classList.add('flex');
}

function closeProfileModal() {
    document.getElementById('profileModal').classList.remove('flex');
    document.getElementById('profileModal').classList.add('hidden');
}

function writeCustomerProfile(profile, previousMobile) {
    const oldMobile = previousMobile || profile.mobile;
    const serialized = JSON.stringify(profile);
    localStorage.setItem(customerStorageKey(profile.mobile), serialized);
    localStorage.setItem('gharmitra_user_' + profile.mobile, serialized);
    localStorage.setItem('current_user_session', serialized);
    localStorage.setItem('speedy_user_session', serialized);
    localStorage.setItem('speedy_user_session', serialized);

    if (oldMobile !== profile.mobile) {
        localStorage.removeItem(customerStorageKey(oldMobile));
        localStorage.removeItem('gharmitra_user_' + oldMobile);
    }

    // Sync updated customer profile to Firebase Realtime Database
    if (typeof database !== 'undefined' && profile && profile.mobile) {
        const cleanMobile = String(profile.mobile).replace(/\D/g, '').slice(-10);
        database.ref('workers/accounts/customers/' + cleanMobile).update({
            fullName: profile.fullName || profile.name || '',
            name: profile.name || profile.fullName || '',
            email: profile.email || '',
            mobile: cleanMobile,
            address: profile.address || '',
            role: 'customer',
            updatedAt: firebase.database.ServerValue.TIMESTAMP
        }).catch(e => console.warn('Customer cloud update:', e));
    }

    customerProfile = profile;
    populateBookingProfile();
}

function saveProfile(event) {
    event.preventDefault();
    customerProfile = readCustomerSession();
    if (!customerProfile) return;

    const nextName = document.getElementById('profileName').value.trim();
    const nextEmail = document.getElementById('profileEmail').value.trim().toLowerCase();
    const nextMobile = document.getElementById('profileMobile').value.trim();
    const profAddress = document.getElementById('profileAddress');
    const nextAddress = profAddress ? profAddress.value.trim() : '';

    if (!nextName || !nextEmail || !/^\d{10}$/.test(nextMobile)) {
        setProfileStatus('पूर्ण नाव, योग्य email आणि 10-digit mobile number द्या.', 'error');
        return;
    }

    const currentName = customerProfile.fullName || customerProfile.name || '';
    const currentAddress = customerProfile.address || '';
    const nameChanged = nextName !== currentName;
    const emailChanged = nextEmail !== String(customerProfile.email || '').toLowerCase();
    const mobileChanged = nextMobile !== String(customerProfile.mobile || '');
    const addressChanged = nextAddress !== currentAddress;

    // Check if anything actually changed
    if (!nameChanged && !emailChanged && !mobileChanged && !addressChanged) {
        setProfileStatus('कोणताही बदल केलेला नाही.', 'info');
        return;
    }

    const nextProfile = { ...customerProfile, fullName: nextName, name: nextName, email: nextEmail, mobile: nextMobile, address: nextAddress, role: 'customer' };

    // STRICT SECURITY: Any edit in profile requires OTP to customer's registered email
    const targetEmail = customerProfile.email || nextEmail;
    if (!targetEmail) {
        setProfileStatus('नोंदणीकृत ई-मेल उपलब्ध नाही. कृपया ॲडमिनशी संपर्क साधा.', 'error');
        return;
    }

    pendingProfileChanges = { profile: nextProfile, previousMobile: customerProfile.mobile };
    profileOtpCode = String(Math.floor(100000 + Math.random() * 900000));
    setProfileStatus('सुरक्षेसाठी ई-मेलवर ६-अंकी OTP पाठवत आहोत…', 'info');

    if (!window.emailjs) {
        setProfileStatus('OTP सेवा उपलब्ध नाही. कृपया पुन्हा प्रयत्न करा.', 'error');
        return;
    }

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        to_email: customerProfile.email,
        email: customerProfile.email,
        user_email: customerProfile.email,
        otp_code: profileOtpCode,
        message: 'Your SpeedyHome profile update OTP is: ' + profileOtpCode
    }).then(() => {
        document.getElementById('profileOtpArea').classList.remove('hidden');
        document.getElementById('profileSaveBtn').classList.add('hidden');
        setProfileStatus('OTP तुमच्या जुन्या email वर पाठवला आहे. तो टाकून बदल save करा.', 'success');
        document.getElementById('profileOtp').focus();
    }).catch(error => {
        console.error('Profile OTP error:', error);
        pendingProfileChanges = null;
        profileOtpCode = null;
        setProfileStatus('OTP पाठवता आला नाही. EmailJS setup तपासा आणि पुन्हा प्रयत्न करा.', 'error');
    });
}

function verifyProfileOtp() {
    const enteredOtp = document.getElementById('profileOtp').value.replace(/\D/g, '');
    if (!pendingProfileChanges || !profileOtpCode) {
        setProfileStatus('आधी Save Profile दाबून OTP मागवा.', 'error');
        return;
    }
    if (enteredOtp !== profileOtpCode) {
        setProfileStatus('OTP चुकीचा आहे. जुन्या email मधील OTP पुन्हा तपासा.', 'error');
        return;
    }

    const updatedProf = pendingProfileChanges.profile;
    writeCustomerProfile(updatedProf, pendingProfileChanges.previousMobile);
    if (updatedProf.address) {
        try {
            localStorage.setItem('gharmitra_saved_address', updatedProf.address);
            localStorage.setItem('gharmitra_customer_address', updatedProf.address);
        } catch(e) {}
        const addrField = document.getElementById('customerAddress');
        if (addrField) addrField.value = updatedProf.address;
        const savedBadge = document.getElementById('savedAddressBadge');
        if (savedBadge) {
            savedBadge.classList.remove('hidden');
            savedBadge.classList.add('inline-flex');
        }
    }
    pendingProfileChanges = null;
    profileOtpCode = null;
    document.getElementById('profileOtpArea').classList.add('hidden');
    document.getElementById('profileSaveBtn').classList.remove('hidden');
    setProfileStatus('🎉 OTP यशस्वीरीत्या व्हेरिफाय झाला! प्रोफाईल अपडेट झाले.', 'success');
    setTimeout(closeProfileModal, 1000);
}

document.getElementById('bookingDate').valueAsDate = new Date();
populateBookingProfile();

                function ensureWorkerLiveMap() {
            const mapEl = document.getElementById('workerLiveMap');
            if (!mapEl) return;

            if (workerLiveMap) {
                setTimeout(() => workerLiveMap.invalidateSize(), 50);
                return;
            }

            workerLiveMap = L.map('workerLiveMap', {
                zoomControl: true,
                attributionControl: true
            }).setView([18.5204, 73.8567], 13);

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '&copy; OpenStreetMap contributors'
            }).addTo(workerLiveMap);

            workerLocationPath = L.polyline([], {
                color: '#6366f1',
                weight: 3,
                opacity: 0.5
            }).addTo(workerLiveMap);

            setTimeout(() => workerLiveMap?.invalidateSize(), 100);
        }

        function stopWorkerLocationTracking() {
            if (activeLocationOrderId && workerLocationListener) {
                database.ref("orders/" + activeLocationOrderId + "/workerLocation")
                    .off("value", workerLocationListener);
            }

            activeLocationOrderId = null;
            workerLocationListener = null;

            if (workerLiveMap) {
                if (workerLiveMarker) {
                    workerLiveMap.removeLayer(workerLiveMarker);
                }
                if (workerCustomerMarker) {
                    workerLiveMap.removeLayer(workerCustomerMarker);
                }
                if (workerRouteLine) {
                    workerLiveMap.removeLayer(workerRouteLine);
                }
            }

            workerLiveMarker = null;
            workerCustomerMarker = null;
            workerRouteLine = null;
            workerPathPoints = [];

            if (workerLocationPath) {
                workerLocationPath.setLatLngs([]);
            }

            const etaEl = document.getElementById('workerEta');
            if (etaEl) etaEl.innerText = "--";
            const distEl = document.getElementById('workerDistance');
            if (distEl) distEl.innerText = "--";
        }

        function updateWorkerLiveLocation(location) {
            const locationMeta = document.getElementById('workerLocationUpdated');
            const accuracyMeta = document.getElementById('workerLocationAccuracy');
            const etaEl = document.getElementById('workerEta');
            const distEl = document.getElementById('workerDistance');
            const trackMapBtn = document.getElementById('trackMapBtn');

            if (!location || !Number.isFinite(Number(location.lat)) || !Number.isFinite(Number(location.lng))) {
                if (locationMeta) locationMeta.innerText = "Location waiting...";
                if (accuracyMeta) accuracyMeta.innerText = "Worker location मिळत आहे...";
                return;
            }

            ensureWorkerLiveMap();
            if (!workerLiveMap) return;

            const workerLatLng = [Number(location.lat), Number(location.lng)];
            const custCoords = currentOrderCustomerCoords || getOrderCustomerCoords(currentTrackedOrder);
            const custLatLng = [custCoords.lat, custCoords.lng];

            // 1. Worker Moving Marker (Scooter / Bike)
            if (!workerLiveMarker) {
                workerLiveMarker = L.marker(workerLatLng, {
                    icon: L.divIcon({
                        className: '',
                        html: `<div class="delivery-worker-marker">
                                 <div class="delivery-marker-pulse"></div>
                                 <div class="delivery-marker-icon worker-bike"><i class="fa-solid fa-motorcycle"></i></div>
                                 <div class="delivery-marker-label">कामगार (Worker)</div>
                               </div>`,
                        iconSize: [42, 42],
                        iconAnchor: [21, 21]
                    })
                }).addTo(workerLiveMap);
            } else {
                workerLiveMarker.setLatLng(workerLatLng);
            }

            // 2. Customer Home Marker
            if (!workerCustomerMarker) {
                workerCustomerMarker = L.marker(custLatLng, {
                    icon: L.divIcon({
                        className: '',
                        html: `<div class="delivery-home-marker">
                                 <div class="delivery-marker-icon home-pin"><i class="fa-solid fa-house-chimney"></i></div>
                                 <div class="delivery-marker-label">तुमचे घर (Home)</div>
                               </div>`,
                        iconSize: [40, 40],
                        iconAnchor: [20, 20]
                    })
                }).addTo(workerLiveMap);
            } else {
                workerCustomerMarker.setLatLng(custLatLng);
            }

            // 3. Route Polyline Connecting Worker to Customer Home
            const routePoints = [workerLatLng, custLatLng];
            if (!workerRouteLine) {
                workerRouteLine = L.polyline(routePoints, {
                    color: '#2563eb',
                    weight: 4,
                    opacity: 0.85,
                    dashArray: '7, 8'
                }).addTo(workerLiveMap);
            } else {
                workerRouteLine.setLatLngs(routePoints);
            }

            // 4. Auto-fit bounds so both Worker and Customer are visible together
            try {
                workerLiveMap.fitBounds([workerLatLng, custLatLng], {
                    padding: [45, 45],
                    maxZoom: 16
                });
            } catch(e) {}

            // 5. Distance and ETA calculations
            let distKm = Number(location.distanceKm);
            if (!Number.isFinite(distKm) || distKm <= 0) {
                distKm = calculateDistanceKm(workerLatLng[0], workerLatLng[1], custLatLng[0], custLatLng[1]);
            }
            let etaMin = Number(location.etaMinutes);
            if (!Number.isFinite(etaMin) || etaMin <= 0) {
                etaMin = calculateEtaMinutes(distKm);
            }
            const formattedDist = location.formattedDistance || formatDistance(distKm);

            if (distEl) {
                distEl.innerText = formattedDist;
            }
            if (etaEl) {
                etaEl.innerText = `~${etaMin} मिनिटे`;
            }
            if (locationMeta) {
                const updatedAt = Number(location.updatedAt);
                locationMeta.innerText = Number.isFinite(updatedAt) && updatedAt > 0
                    ? "Live • " + new Date(updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    : "कामगार निघत आहे...";
            }
            if (accuracyMeta) {
                accuracyMeta.innerHTML = `<i class="fa-solid fa-satellite-dish text-emerald-500"></i> Worker Live GPS जोडलेले आहे` + (location.accuracy ? ` (±${Math.round(location.accuracy)}m)` : '');
            }
            if (trackMapBtn) {
                trackMapBtn.href = `https://www.google.com/maps/dir/?api=1&origin=${workerLatLng[0]},${workerLatLng[1]}&destination=${custLatLng[0]},${custLatLng[1]}&travelmode=driving`;
            }
        }

        function startWorkerLocationTracking(orderId, orderData) {
            if (!orderId) return;
            if (orderData) {
                currentTrackedOrder = orderData;
                currentOrderCustomerCoords = getOrderCustomerCoords(orderData);
            }
            ensureWorkerLiveMap();

            if (activeLocationOrderId === orderId && workerLocationListener) {
                return;
            }

            stopWorkerLocationTracking();
            activeLocationOrderId = orderId;
            const locationRef = database.ref("orders/" + orderId + "/workerLocation");

            workerLocationListener = snapshot => {
                updateWorkerLiveLocation(snapshot.val());
            };
            locationRef.on("value", workerLocationListener);
        }

        function setRating(rating) {
            selectedRating = rating;
            const stars = document.querySelectorAll('#starContainer i');
            stars.forEach((star, index) => {
                if (index < rating) {
                    star.classList.remove('text-slate-300');
                    star.classList.add('text-amber-400', 'fa-solid');
                } else {
                    star.classList.remove('text-amber-400', 'fa-solid');
                    star.classList.add('text-slate-300', 'fa-solid');
                }
            });
        }

        function submitWorkerRating() {
            if (!currentOrderId) return;

            database.ref("orders/" + currentOrderId).once("value", (snapshot) => {
                const orderData = snapshot.val();
                if (!orderData) {
                    closeRatingModal();
                    return;
                }

                const workerId = orderData.workerUid || orderData.workerId || (orderData.workerMobile ? 'local_worker_' + orderData.workerMobile : null);
                const reviewCommentEl = document.getElementById('reviewComment');
                const reviewText = reviewCommentEl ? reviewCommentEl.value.trim() : '';

                const ratingPayload = {
                    rating: selectedRating,
                    review: reviewText,
                    customerName: orderData.customerName || 'Customer',
                    customerMobile: orderData.customerMobile || orderData.phone || '',
                    orderId: currentOrderId,
                    service: orderData.service || orderData.workType || '',
                    workerName: orderData.workerName || '',
                    workerMobile: orderData.workerMobile || '',
                    timestamp: firebase.database.ServerValue.TIMESTAMP
                };

                // Update order record so customer order history and Admin portal reflect review status
                database.ref("orders/" + currentOrderId).update({
                    isRated: true,
                    customerRating: selectedRating,
                    customerReview: reviewText,
                    rating: selectedRating,
                    review: reviewText,
                    reviewedAt: firebase.database.ServerValue.TIMESTAMP
                });

                if (workerId) {
                    const ratingRef = database.ref("workers/" + workerId + "/ratings").push();
                    ratingRef.set(ratingPayload).then(() => {
                        // Recalculate worker's aggregated rating and review count
                        database.ref("workers/" + workerId + "/ratings").once("value", (snap) => {
                            const ratingsVal = snap.val() || {};
                            const rList = Object.values(ratingsVal);
                            const count = rList.length;
                            const sum = rList.reduce((acc, curr) => acc + (Number(curr.rating) || 5), 0);
                            const avg = count > 0 ? Number((sum / count).toFixed(1)) : 5.0;

                            database.ref("workers/" + workerId).update({
                                rating: avg,
                                totalReviews: count
                            });
                        });
                    }).catch(err => {
                        console.warn("Could not save to worker ratings node:", err);
                    });
                }

                alert("तुमचा अभिप्राय यशस्वीरीत्या सबमिट झाला! धन्यवाद.");
                if (reviewCommentEl) reviewCommentEl.value = '';
                closeRatingModal();
            });
        }

        function openOrderRating(orderId) {
            currentOrderId = orderId;
            closeMyOrdersModal();
            setRating(5);
            const reviewCommentEl = document.getElementById('reviewComment');
            if (reviewCommentEl) reviewCommentEl.value = '';
            document.getElementById('ratingModal').classList.remove('hidden');
            document.getElementById('ratingModal').classList.add('flex');
        }

        function closeRatingModal() {
            document.getElementById('ratingModal').classList.remove('flex');
            document.getElementById('ratingModal').classList.add('hidden');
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

        function renderCustomerChatMessages(messages) {
            const chatBox = document.getElementById('customerChatMessagesContainer');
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
                const isMe = message.sender === 'customer';
                const time = Number(message.timestamp)
                    ? new Date(Number(message.timestamp)).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    : '';
                chatBox.innerHTML += `<div class="flex ${isMe ? 'justify-end' : 'justify-start'}">
                    <div class="max-w-[78%] p-2.5 rounded-2xl ${isMe ? 'bg-blue-600 text-white rounded-br-md' : 'bg-white border border-slate-200 text-slate-800 rounded-bl-md'}">
                        <p class="break-words">${escapeChatText(message.text)}</p>
                        ${time ? `<span class="block text-[9px] mt-1 ${isMe ? 'text-blue-100' : 'text-slate-400'}">${time}</span>` : ''}
                    </div>
                </div>`;
            });
            chatBox.scrollTop = chatBox.scrollHeight;
        }

        function openCustomerChatModal(orderId) {
            if (!orderId) return;

            database.ref('orders/' + orderId).once('value').then(snapshot => {
                const order = snapshot.val();
                if (!order || !['Accepted', 'On The Way', 'In Progress'].includes(order.status)) {
                    alert("Worker ने order accept केल्यानंतरच chat सुरू करता येईल.");
                    return;
                }

                if (activeCustomerChatOrderId && activeCustomerChatListener) {
                    database.ref('orders/' + activeCustomerChatOrderId + '/chats')
                        .off('value', activeCustomerChatListener);
                }

                activeCustomerChatOrderId = orderId;
                document.getElementById('customerChatModal').classList.remove('hidden');
                document.getElementById('customerChatModal').classList.add('flex');

                const chatRef = database.ref('orders/' + orderId + '/chats');
                activeCustomerChatListener = snapshot => renderCustomerChatMessages(snapshot.val());
                chatRef.on('value', activeCustomerChatListener);
                document.getElementById('customerChatInputMsg')?.focus();
            });
        }

        function closeCustomerChatModal() {
            if (activeCustomerChatOrderId && activeCustomerChatListener) {
                database.ref('orders/' + activeCustomerChatOrderId + '/chats')
                    .off('value', activeCustomerChatListener);
            }
            activeCustomerChatOrderId = null;
            activeCustomerChatListener = null;
            document.getElementById('customerChatModal').classList.remove('flex');
            document.getElementById('customerChatModal').classList.add('hidden');
        }

        function sendCustomerChatMessage() {
            const input = document.getElementById('customerChatInputMsg');
            const text = input?.value.trim();
            if (!text || !activeCustomerChatOrderId) return;

            database.ref('orders/' + activeCustomerChatOrderId).once('value').then(snapshot => {
                const order = snapshot.val();
                if (!order || !['Accepted', 'On The Way', 'In Progress'].includes(order.status)) {
                    closeCustomerChatModal();
                    alert("ही order पूर्ण झाली आहे. Chat बंद करण्यात आला आहे.");
                    return;
                }

                return database.ref('orders/' + activeCustomerChatOrderId + '/chats').push({
                    sender: 'customer',
                    senderName: order.customerName || 'Customer',
                    text,
                    timestamp: firebase.database.ServerValue.TIMESTAMP
                });
            }).then(() => {
                if (input) input.value = "";
            }).catch(error => {
                console.error("Customer chat error:", error);
                alert("मेसेज पाठवताना अडचण आली.");
            });
        }

        // ==========================================
        // VOICE NOTE RECORDING & PREVIEW LOGIC
        // ==========================================
        let voiceMediaRecorder = null;
        let voiceAudioChunks = [];
        let voiceStream = null;
        let voiceRecordTimer = null;
        let voiceRecordSeconds = 0;
        const MAX_VOICE_RECORD_SECONDS = 30;
        let currentVoiceNoteBlob = null;
        let currentVoiceNoteDataUrl = "";
        let isVoicePlaying = false;

        function triggerHapticFeedback(duration = 60) {
            if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
                try {
                    navigator.vibrate(duration);
                } catch (e) {
                    console.debug('Haptic feedback error:', e);
                }
            }
        }

        async function startVoiceRecording() {
            triggerHapticFeedback(60);

            const promptEl = document.getElementById('voiceRecordPrompt');
            const activeEl = document.getElementById('voiceRecordingActive');
            const previewEl = document.getElementById('voiceAudioPreviewCard');
            const badgeEl = document.getElementById('voiceNoteBadge');

            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                alert("तुमच्या ब्राउझरमध्ये व्हॉइस रेकॉर्डिंग सपोर्ट नाही / Voice recording is not supported in this browser.");
                return;
            }

            try {
                voiceAudioChunks = [];
                voiceStream = await navigator.mediaDevices.getUserMedia({ audio: true });

                let mimeType = 'audio/webm;codecs=opus';
                if (typeof MediaRecorder !== 'undefined' && typeof MediaRecorder.isTypeSupported === 'function') {
                    if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) {
                        mimeType = 'audio/webm;codecs=opus';
                    } else if (MediaRecorder.isTypeSupported('audio/mp4')) {
                        mimeType = 'audio/mp4';
                    } else if (MediaRecorder.isTypeSupported('audio/ogg')) {
                        mimeType = 'audio/ogg';
                    } else {
                        mimeType = '';
                    }
                }

                voiceMediaRecorder = mimeType ? new MediaRecorder(voiceStream, { mimeType }) : new MediaRecorder(voiceStream);

                voiceMediaRecorder.ondataavailable = (event) => {
                    if (event.data && event.data.size > 0) {
                        voiceAudioChunks.push(event.data);
                    }
                };

                voiceMediaRecorder.onstop = () => {
                    if (voiceStream) {
                        voiceStream.getTracks().forEach(track => track.stop());
                        voiceStream = null;
                    }
                    if (voiceRecordTimer) {
                        clearInterval(voiceRecordTimer);
                        voiceRecordTimer = null;
                    }

                    if (voiceAudioChunks.length > 0) {
                        const recordedBlob = new Blob(voiceAudioChunks, { type: voiceMediaRecorder.mimeType || 'audio/webm' });
                        currentVoiceNoteBlob = recordedBlob;

                        const reader = new FileReader();
                        reader.onloadend = () => {
                            currentVoiceNoteDataUrl = reader.result;
                            setupVoicePreviewPlayer(currentVoiceNoteDataUrl);
                        };
                        reader.readAsDataURL(recordedBlob);
                    }
                };

                voiceMediaRecorder.start(200);
                voiceRecordSeconds = 0;
                updateVoiceTimerDisplay();

                if (promptEl) promptEl.classList.add('hidden');
                if (previewEl) previewEl.classList.add('hidden');
                if (badgeEl) badgeEl.classList.add('hidden');
                if (activeEl) {
                    activeEl.classList.remove('hidden');
                    activeEl.classList.add('flex');
                }

                const apkPromptEl = document.getElementById('apkVoiceRecordPrompt');
                const apkActiveEl = document.getElementById('apkVoiceRecordingActive');
                const apkPreviewEl = document.getElementById('apkVoiceAudioPreviewCard');
                const apkBadgeEl = document.getElementById('apkVoiceNoteBadge');
                if (apkPromptEl) apkPromptEl.classList.add('hidden');
                if (apkPreviewEl) apkPreviewEl.classList.add('hidden');
                if (apkBadgeEl) apkBadgeEl.classList.add('hidden');
                if (apkActiveEl) {
                    apkActiveEl.classList.remove('hidden');
                    apkActiveEl.classList.add('flex');
                }

                voiceRecordTimer = setInterval(() => {
                    voiceRecordSeconds++;
                    updateVoiceTimerDisplay();
                    if (voiceRecordSeconds >= MAX_VOICE_RECORD_SECONDS) {
                        stopVoiceRecording();
                    }
                }, 1000);

            } catch (err) {
                console.error("Microphone access error:", err);
                alert("मायक्रोफोन परवानगी नाकारली किंवा त्रुटी आली / Microphone permission denied or error: " + err.message);
            }
        }

        function stopVoiceRecording() {
            triggerHapticFeedback(60);

            if (voiceMediaRecorder && voiceMediaRecorder.state !== 'inactive') {
                try {
                    voiceMediaRecorder.stop();
                } catch (e) {
                    console.error("Error stopping voice recorder:", e);
                }
            }
            if (voiceRecordTimer) {
                clearInterval(voiceRecordTimer);
                voiceRecordTimer = null;
            }
        }

        function updateVoiceTimerDisplay() {
            const timerDisplay = document.getElementById('voiceRecordTimer');
            const apkTimerDisplay = document.getElementById('apkVoiceRecordTimer');
            const mins = String(Math.floor(voiceRecordSeconds / 60)).padStart(2, '0');
            const secs = String(voiceRecordSeconds % 60).padStart(2, '0');
            const formattedTime = `${mins}:${secs} / 00:30`;
            if (timerDisplay) timerDisplay.innerText = formattedTime;
            if (apkTimerDisplay) apkTimerDisplay.innerText = formattedTime;
        }

        function setupVoicePreviewPlayer(audioSrc) {
            const promptEl = document.getElementById('voiceRecordPrompt');
            const activeEl = document.getElementById('voiceRecordingActive');
            const previewEl = document.getElementById('voiceAudioPreviewCard');
            const badgeEl = document.getElementById('voiceNoteBadge');
            const audioEl = document.getElementById('voiceAudioElement');
            const progressBar = document.getElementById('voiceProgressBar');
            const currentTimeEl = document.getElementById('voiceCurrentTime');
            const totalTimeEl = document.getElementById('voiceTotalTime');
            const durationBadge = document.getElementById('voiceAudioDurationBadge');

            if (activeEl) {
                activeEl.classList.add('hidden');
                activeEl.classList.remove('flex');
            }
            if (promptEl) promptEl.classList.add('hidden');
            if (badgeEl) {
                badgeEl.classList.remove('hidden');
                badgeEl.classList.add('inline-flex');
            }
            if (previewEl) previewEl.classList.remove('hidden');

            const apkPromptEl = document.getElementById('apkVoiceRecordPrompt');
            const apkActiveEl = document.getElementById('apkVoiceRecordingActive');
            const apkBadgeEl = document.getElementById('apkVoiceNoteBadge');
            const apkPreviewEl = document.getElementById('apkVoiceAudioPreviewCard');
            if (apkActiveEl) {
                apkActiveEl.classList.add('hidden');
                apkActiveEl.classList.remove('flex');
            }
            if (apkPromptEl) apkPromptEl.classList.add('hidden');
            if (apkBadgeEl) {
                apkBadgeEl.classList.remove('hidden');
                apkBadgeEl.classList.add('inline-flex');
            }
            if (apkPreviewEl) apkPreviewEl.classList.remove('hidden');

            if (audioEl) {
                audioEl.src = audioSrc;
                audioEl.load();

                audioEl.onloadedmetadata = () => {
                    const dur = Math.round(audioEl.duration) || voiceRecordSeconds || 0;
                    const durStr = `00:${String(dur).padStart(2, '0')}`;
                    if (totalTimeEl) totalTimeEl.innerText = durStr;
                    if (durationBadge) durationBadge.innerText = `${dur}s`;
                };

                audioEl.ontimeupdate = () => {
                    if (audioEl.duration) {
                        const percent = (audioEl.currentTime / audioEl.duration) * 100;
                        if (progressBar) progressBar.style.width = percent + '%';
                        const curSec = Math.floor(audioEl.currentTime);
                        if (currentTimeEl) currentTimeEl.innerText = `00:${String(curSec).padStart(2, '0')}`;
                    }
                };

                audioEl.onended = () => {
                    isVoicePlaying = false;
                    const playIcon = document.getElementById('voicePlayIcon');
                    if (playIcon) playIcon.className = 'fa-solid fa-play text-white text-xs ml-0.5';
                    if (progressBar) progressBar.style.width = '0%';
                    if (currentTimeEl) currentTimeEl.innerText = '00:00';
                };
            }
        }

        function togglePlayVoicePreview() {
            triggerHapticFeedback(60);
            const audioEl = document.getElementById('voiceAudioElement');
            const playIcon = document.getElementById('voicePlayIcon');
            if (!audioEl) return;

            if (isVoicePlaying) {
                audioEl.pause();
                isVoicePlaying = false;
                if (playIcon) playIcon.className = 'fa-solid fa-play text-white text-xs ml-0.5';
            } else {
                audioEl.play().then(() => {
                    isVoicePlaying = true;
                    if (playIcon) playIcon.className = 'fa-solid fa-pause text-white text-xs';
                }).catch(err => {
                    console.error("Audio playback error:", err);
                });
            }
        }

        function seekVoicePreview(event) {
            const audioEl = document.getElementById('voiceAudioElement');
            const track = document.getElementById('voiceProgressTrack');
            if (!audioEl || !track || !audioEl.duration) return;

            const rect = track.getBoundingClientRect();
            const clickX = event.clientX - rect.left;
            const fraction = Math.max(0, Math.min(1, clickX / rect.width));
            audioEl.currentTime = fraction * audioEl.duration;
        }

        function deleteVoiceNote() {
            triggerHapticFeedback(60);

            const audioEl = document.getElementById('voiceAudioElement');
            if (audioEl) {
                audioEl.pause();
                audioEl.src = "";
            }
            isVoicePlaying = false;
            currentVoiceNoteBlob = null;
            currentVoiceNoteDataUrl = "";
            voiceAudioChunks = [];
            voiceRecordSeconds = 0;

            const promptEl = document.getElementById('voiceRecordPrompt');
            const activeEl = document.getElementById('voiceRecordingActive');
            const previewEl = document.getElementById('voiceAudioPreviewCard');
            const badgeEl = document.getElementById('voiceNoteBadge');
            const playIcon = document.getElementById('voicePlayIcon');
            const progressBar = document.getElementById('voiceProgressBar');
            const currentTimeEl = document.getElementById('voiceCurrentTime');

            if (playIcon) playIcon.className = 'fa-solid fa-play text-white text-xs ml-0.5';
            if (progressBar) progressBar.style.width = '0%';
            if (currentTimeEl) currentTimeEl.innerText = '00:00';

            if (previewEl) previewEl.classList.add('hidden');
            if (activeEl) {
                activeEl.classList.add('hidden');
                activeEl.classList.remove('flex');
            }
            if (badgeEl) badgeEl.classList.add('hidden');
            if (promptEl) promptEl.classList.remove('hidden');

            const apkPromptEl = document.getElementById('apkVoiceRecordPrompt');
            const apkActiveEl = document.getElementById('apkVoiceRecordingActive');
            const apkBadgeEl = document.getElementById('apkVoiceNoteBadge');
            const apkPreviewEl = document.getElementById('apkVoiceAudioPreviewCard');
            const apkPlayIcon = document.getElementById('apkVoicePlayIcon');
            const apkProgressBar = document.getElementById('apkVoiceProgressBar');
            const apkCurrentTime = document.getElementById('apkVoiceCurrentTime');

            if (apkPlayIcon) apkPlayIcon.className = 'fa-solid fa-play ml-0.5';
            if (apkProgressBar) apkProgressBar.style.width = '0%';
            if (apkCurrentTime) apkCurrentTime.innerText = '00:00';
            if (apkPreviewEl) apkPreviewEl.classList.add('hidden');
            if (apkActiveEl) {
                apkActiveEl.classList.add('hidden');
                apkActiveEl.classList.remove('flex');
            }
            if (apkBadgeEl) apkBadgeEl.classList.add('hidden');
            if (apkPromptEl) apkPromptEl.classList.remove('hidden');
        }

        window.startVoiceRecording = startVoiceRecording;
        window.stopVoiceRecording = stopVoiceRecording;
        window.togglePlayVoicePreview = togglePlayVoicePreview;
        window.seekVoicePreview = seekVoicePreview;
        window.deleteVoiceNote = deleteVoiceNote;
        window.triggerHapticFeedback = triggerHapticFeedback;

        function resetSubmitButtons(isEmergency = false) {
            const submitBtn = document.getElementById('submitBtn');
            const apkSubmitBtn = document.getElementById('apkSubmitBtn');
            if (submitBtn) {
                submitBtn.disabled = false;
                if (isEmergency) {
                    submitBtn.className = 'w-full bg-red-600 hover:bg-red-700 text-white font-black py-3.5 rounded-xl shadow-lg shadow-red-500/25 transition text-sm flex items-center justify-center gap-2 mt-4 cursor-pointer';
                    submitBtn.innerHTML = '<i class="fa-solid fa-bolt text-yellow-300"></i> <span>₹५० भरा आणि १०-मिनिट इमर्जन्सी बुक करा</span>';
                } else {
                    submitBtn.className = 'w-full bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-bold py-3.5 rounded-xl shadow-md transition text-sm flex items-center justify-center gap-2 mt-4 cursor-pointer';
                    submitBtn.innerHTML = '<i id="submitBtnIcon" class="fa-solid fa-lock text-xs"></i> <span id="submitBtnText">Proceed to Pay ₹99 &amp; Confirm Booking</span>';
                }
            }
            if (apkSubmitBtn) {
                apkSubmitBtn.disabled = false;
                if (isEmergency) {
                    apkSubmitBtn.className = 'w-full bg-red-600 hover:bg-red-700 active:scale-[0.99] text-white font-black text-sm py-3 px-5 rounded-xl shadow-md shadow-red-500/25 transition flex items-center justify-center gap-2 cursor-pointer';
                    apkSubmitBtn.innerHTML = '<i class="fa-solid fa-bolt text-yellow-300"></i> <span>₹५० भरा आणि १०-मिनिट इमर्जन्सी बुक करा</span>';
                } else {
                    apkSubmitBtn.className = 'w-full bg-[#1868fe] hover:bg-blue-700 active:scale-[0.99] text-white font-extrabold text-sm py-3 px-5 rounded-xl shadow-md shadow-blue-500/20 transition flex items-center justify-center gap-2 cursor-pointer';
                    apkSubmitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> <span id="apkSubmitBtnText">Proceed to Pay ₹99 &amp; Confirm Booking</span>';
                }
            }
            if (!isEmergency && typeof recalculateBookingCheckoutBill === 'function') {
                try { recalculateBookingCheckoutBill(); } catch (e) {}
            }
        }
        window.resetSubmitButtons = resetSubmitButtons;

        async function checkCustomerUnpaidDues(mobile) {
            if (!mobile) return null;
            const cleanMob = String(mobile).replace(/\D/g, '').slice(-10);
            if (!cleanMob || cleanMob.length !== 10) return null;

            try {
                let all = null;
                try {
                    const snap = await Promise.race([
                        database.ref("orders").once("value"),
                        new Promise((_, rej) => setTimeout(() => rej(new Error('orders_timeout')), 4000))
                    ]);
                    all = snap.val() || {};
                } catch (sdkErr) {
                    const resp = await fetch('https://gharkam-6c879-default-rtdb.firebaseio.com/orders.json');
                    all = resp.ok ? (await resp.json() || {}) : {};
                }
                for (const [orderId, ord] of Object.entries(all)) {
                    if (!ord) continue;
                    const ordMob = String(ord.customerMobile || '').replace(/\D/g, '').slice(-10);
                    if (ordMob === cleanMob) {
                        const isDispute = (ord.status === 'Payment Dispute' || ord.isPaymentDisputed === true || ord.paymentStatus === 'Unpaid Dispute') &&
                                          ord.paymentStatus !== 'Paid' &&
                                          ord.isDisputeResolved !== true;
                        if (isDispute) {
                            return { orderId, ...ord };
                        }
                    }
                }
            } catch(err) {
                console.warn("Unpaid dues check error:", err);
            }
            return null;
        }
        window.checkCustomerUnpaidDues = checkCustomerUnpaidDues;

        let currentUnpaidDisputedOrder = null;

        function openUnpaidDuesModal(unpaidOrder) {
            if (!unpaidOrder) return;
            currentUnpaidDisputedOrder = unpaidOrder;

            const modal = document.getElementById('unpaidDuesModal');
            const unpaidAmt = Number(unpaidOrder.unpaidAmount || unpaidOrder.finalAmount || unpaidOrder.orderAmount || 160);

            if (!modal) {
                const proceed = confirm(`तुमचे मागील ऑर्डरचे ₹${unpaidAmt} बिल प्रलंबित आहे.\n\nआता Razorpay/UPI द्वारे हे बिल भरून नवीन बुकिंग अनलॉक करायचे आहे का?`);
                if (proceed) {
                    payUnpaidDisputeBill(unpaidOrder.orderId, unpaidAmt);
                }
                return;
            }

            const orderShortCode = '#' + String(unpaidOrder.orderId || '').slice(-6).toUpperCase();
            const serviceName = unpaidOrder.service || unpaidOrder.category || 'घरकाम सेवा (Home Service)';
            const disputeReason = unpaidOrder.disputeReason || 'कामाचे बिल भरलेले नाही / वाद';

            const codeEl = document.getElementById('unpaidModalOrderCode');
            const srvEl = document.getElementById('unpaidModalServiceName');
            const reasonEl = document.getElementById('unpaidModalDisputeReason');
            const amtEl = document.getElementById('unpaidModalAmountDisplay');
            const payTextEl = document.getElementById('unpaidModalPayBtnText');

            if (codeEl) codeEl.innerText = orderShortCode;
            if (srvEl) srvEl.innerText = serviceName;
            if (reasonEl) reasonEl.innerText = `"${disputeReason}"`;
            if (amtEl) amtEl.innerText = `₹${unpaidAmt}`;
            if (payTextEl) payTextEl.innerText = `₹${unpaidAmt} त्वरित भरा (UPI / GPay / PhonePe)`;

            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }
        window.openUnpaidDuesModal = openUnpaidDuesModal;

        function closeUnpaidDuesModal() {
            const modal = document.getElementById('unpaidDuesModal');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        }
        window.closeUnpaidDuesModal = closeUnpaidDuesModal;

        async function executeDisputeDuesPayment() {
            if (!currentUnpaidDisputedOrder || !currentUnpaidDisputedOrder.orderId) {
                alert("ऑर्डर माहिती उपलब्ध नाही. कृपया पेज रिफ्रेश करा.");
                return;
            }
            const unpaidAmt = Number(currentUnpaidDisputedOrder.unpaidAmount || currentUnpaidDisputedOrder.finalAmount || currentUnpaidDisputedOrder.orderAmount || 160);
            await payUnpaidDisputeBill(currentUnpaidDisputedOrder.orderId, unpaidAmt);
        }
        window.executeDisputeDuesPayment = executeDisputeDuesPayment;

        async function payUnpaidDisputeBill(orderId, amount) {
            if (!orderId) return;
            const unpaidAmt = Number(amount) || 160;
            const amountInPaise = Math.round(unpaidAmt * 100);

            const custName = (typeof customerProfile !== 'undefined' && customerProfile && (customerProfile.fullName || customerProfile.name)) || 
                             document.getElementById('customerName')?.value || 
                             document.getElementById('apkCustomerName')?.value || 'ग्राहक';

            const custMobile = (typeof customerProfile !== 'undefined' && customerProfile && customerProfile.mobile) || 
                               document.getElementById('customerMobile')?.value || 
                               document.getElementById('apkCustomerMobile')?.value || '';

            const custEmail = (typeof customerProfile !== 'undefined' && customerProfile && customerProfile.email) || 'customer@speedyhome.online';

            const RAZORPAY_KEY = window.RAZORPAY_KEY_ID || 'rzp_live_TfQXrLjDz1z9nO';

            const options = {
                key: RAZORPAY_KEY,
                amount: amountInPaise,
                currency: 'INR',
                name: 'स्पीडीहोम (SpeedyHome) Pune',
                description: `थकीत बिल भरणा - Order #${String(orderId).slice(-6).toUpperCase()}`,
                prefill: {
                    name: custName,
                    contact: custMobile,
                    email: custEmail
                },
                theme: { color: '#059669' },
                config: {
                    display: {
                        blocks: {
                            upi: {
                                name: "Pay via UPI / QR (GPay, PhonePe, Paytm)",
                                instruments: [{ method: "upi" }]
                            }
                        },
                        sequence: ["block.upi", "block.other"],
                        preferences: { show_default_blocks: true }
                    }
                },
                handler: async function (resp) {
                    try {
                        const paymentId = resp.razorpay_payment_id || ('PAY_DUE_' + Date.now());

                        // Update order in Firebase
                        await database.ref('orders/' + orderId).update({
                            status: 'Completed',
                            paymentStatus: 'Paid',
                            isPaymentDisputed: false,
                            isDisputeResolved: true,
                            disputeResolutionNote: `ग्राहकाने Razorpay द्वारे ₹${unpaidAmt} थकीत बिल ऑनलाइन भरले (Txn: ${paymentId})`,
                            disputeResolvedAt: firebase.database.ServerValue.TIMESTAMP,
                            disputeResolvedBy: 'Customer Online Self-Payment',
                            paidOnlineAmount: unpaidAmt,
                            paidOnlineAt: firebase.database.ServerValue.TIMESTAMP,
                            razorpayPaymentId: paymentId
                        });

                        // Also record resolution in qualityDisputeResolutions if present
                        try {
                            await database.ref('qualityDisputeResolutions/alert_' + orderId).set({
                                resolvedAt: firebase.database.ServerValue.TIMESTAMP,
                                resolvedBy: 'Customer Online Self-Payment',
                                resolutionNote: `ग्राहकाने Razorpay द्वारे ₹${unpaidAmt} थकीत बिल भरले.`
                            });
                        } catch(e) {}

                        closeUnpaidDuesModal();

                        alert(`✅ अभिनंदन! ₹${unpaidAmt} चे थकीत बिल यशस्वीरीत्या भरले गेले आहे.\n\nतुमचे खाते आता अनलॉक झाले असून तुम्ही नवीन ऑर्डर बुक करू शकता! 🎉`);

                        // Close live status panel and restore clean booking form
                        if (typeof closeLiveStatusView === 'function') {
                            closeLiveStatusView();
                        }

                        // If user was tracking this order, refresh its UI
                        if (typeof trackOrder === 'function' && typeof currentOrderId !== 'undefined' && currentOrderId === orderId) {
                            trackOrder(orderId);
                        }
                    } catch(err) {
                        console.error("Dispute payment resolution error:", err);
                        alert("पेमेंट झाले पण सिस्टीम अपडेट करताना त्रुटी आली. कृपया 7875160724 वर संपर्क साधा: " + err.message);
                    }
                }
            };

            try {
                if (typeof Razorpay !== 'undefined') {
                    const rzp = new Razorpay(options);
                    rzp.on('payment.failed', function (failResp) {
                        console.error('[Dispute Payment Failed]', failResp);
                        alert("पेमेंट अयशस्वी झाले: " + (failResp.error ? failResp.error.description : 'कृपया पुन्हा प्रयत्न करा'));
                    });
                    rzp.open();
                } else {
                    const proceed = confirm(`Razorpay गेटवे लोड होत नाही. चाचणीसाठी ₹${unpaidAmt} भरले म्हणून सिस्टीममध्ये नोंद करायची का?`);
                    if (proceed) {
                        await options.handler({ razorpay_payment_id: 'PAY_DUE_TEST_' + Date.now() });
                    }
                }
            } catch(err) {
                console.error("Razorpay open error:", err);
                alert("पेमेंट सुरू करताना अडचण आली: " + err.message);
            }
        }
        window.payUnpaidDisputeBill = payUnpaidDisputeBill;

// ==========================================
// CHECKOUT PAYMENT METHOD & DYNAMIC BILL BREAKDOWN
// ==========================================
const BASE_VISITING_BOOKING_CHARGE = 99;
let currentBookingPaymentMethod = 'online'; // 'online' | 'pay_after'
let isBookingWalletApplied = false;

function getBookingPaymentMethod() {
    const radio = document.querySelector('input[name="bookingPaymentMethod"]:checked') ||
                  document.querySelector('input[name="webBookingPaymentMethod"]:checked') ||
                  document.getElementById('paymentMethodOnlineRadio');
    return radio ? radio.value : currentBookingPaymentMethod;
}
window.getBookingPaymentMethod = getBookingPaymentMethod;

function updateBookingPaymentMethod(method) {
    currentBookingPaymentMethod = method;

    // Sync radio inputs across both forms
    const apkRadio = document.querySelector(`input[name="bookingPaymentMethod"][value="${method}"]`);
    if (apkRadio) apkRadio.checked = true;
    const webRadio = document.querySelector(`input[name="webBookingPaymentMethod"][value="${method}"]`);
    if (webRadio) webRadio.checked = true;

    // Update container border & highlight styles
    const apkOnlineLabel = document.getElementById('paymentOptionOnlineLabel');
    const apkPayAfterLabel = document.getElementById('paymentOptionPayAfterLabel');
    const webOnlineLabel = document.getElementById('webPaymentOptionOnlineLabel');
    const webPayAfterLabel = document.getElementById('webPaymentOptionPayAfterLabel');

    if (method === 'online') {
        if (apkOnlineLabel) apkOnlineLabel.className = "cursor-pointer border-2 border-emerald-600 bg-emerald-50/40 rounded-xl p-2.5 flex items-start gap-2.5 transition relative block";
        if (apkPayAfterLabel) apkPayAfterLabel.className = "cursor-pointer border-2 border-slate-200 hover:border-slate-300 bg-white rounded-xl p-2.5 flex items-start gap-2.5 transition relative block";
        if (webOnlineLabel) webOnlineLabel.className = "cursor-pointer border-2 border-blue-600 bg-blue-50/40 rounded-xl p-3 flex items-start gap-2.5 transition relative block";
        if (webPayAfterLabel) webPayAfterLabel.className = "cursor-pointer border-2 border-slate-200 hover:border-slate-300 bg-white rounded-xl p-3 flex items-start gap-2.5 transition relative block";
    } else {
        if (apkOnlineLabel) apkOnlineLabel.className = "cursor-pointer border-2 border-slate-200 hover:border-slate-300 bg-white rounded-xl p-2.5 flex items-start gap-2.5 transition relative block";
        if (apkPayAfterLabel) apkPayAfterLabel.className = "cursor-pointer border-2 border-emerald-600 bg-emerald-50/40 rounded-xl p-2.5 flex items-start gap-2.5 transition relative block";
        if (webOnlineLabel) webOnlineLabel.className = "cursor-pointer border-2 border-slate-200 hover:border-slate-300 bg-white rounded-xl p-3 flex items-start gap-2.5 transition relative block";
        if (webPayAfterLabel) webPayAfterLabel.className = "cursor-pointer border-2 border-blue-600 bg-blue-50/40 rounded-xl p-3 flex items-start gap-2.5 transition relative block";
    }

    recalculateBookingCheckoutBill();
}
window.updateBookingPaymentMethod = updateBookingPaymentMethod;

function handleBookingWalletToggle() {
    const apkCb = document.getElementById('bookingUseWalletCheckbox');
    const webCb = document.getElementById('webBookingUseWalletCheckbox');
    const checked = !!((apkCb && apkCb.checked) || (webCb && webCb.checked));

    if (apkCb) apkCb.checked = checked;
    if (webCb) webCb.checked = checked;

    isBookingWalletApplied = checked;
    recalculateBookingCheckoutBill();
}
window.handleBookingWalletToggle = handleBookingWalletToggle;

function recalculateBookingCheckoutBill() {
    const method = getBookingPaymentMethod();
    const apkCb = document.getElementById('bookingUseWalletCheckbox');
    const webCb = document.getElementById('webBookingUseWalletCheckbox');
    const isWalletChecked = !!((apkCb && apkCb.checked) || (webCb && webCb.checked));

    const availableWallet = (typeof customerWalletBalance !== 'undefined' ? customerWalletBalance : 0);

    // Update wallet available displays
    const apkAvailEl = document.getElementById('bookingWalletAvailableText');
    const webAvailEl = document.getElementById('webBookingWalletAvailableText');
    const formattedBal = '₹' + availableWallet.toLocaleString('en-IN');
    if (apkAvailEl) apkAvailEl.innerText = formattedBal;
    if (webAvailEl) webAvailEl.innerText = formattedBal;

    // Show/hide wallet option based on balance & method
    const apkWalletBox = document.getElementById('bookingWalletOptionContainer');
    const webWalletBox = document.getElementById('webBookingWalletOptionContainer');
    if (availableWallet > 0 && method === 'online') {
        if (apkWalletBox) apkWalletBox.classList.remove('hidden');
        if (webWalletBox) webWalletBox.classList.remove('hidden');
    } else {
        if (apkWalletBox) apkWalletBox.classList.add('hidden');
        if (webWalletBox) webWalletBox.classList.add('hidden');
    }

    // Calculate discount & total
    let discount = 0;
    if (isWalletChecked && availableWallet > 0 && method === 'online') {
        discount = Math.min(availableWallet, BASE_VISITING_BOOKING_CHARGE);
    }
    const totalToPay = Math.max(0, BASE_VISITING_BOOKING_CHARGE - discount);

    // Update Bill Breakdown UI elements
    const baseTexts = [document.getElementById('bookingBaseChargeText'), document.getElementById('webBookingBaseChargeText')];
    baseTexts.forEach(el => { if (el) el.innerText = `₹${BASE_VISITING_BOOKING_CHARGE}`; });

    const discountRows = [document.getElementById('bookingWalletDiscountRow'), document.getElementById('webBookingWalletDiscountRow')];
    const discountTexts = [document.getElementById('bookingWalletDiscountText'), document.getElementById('webBookingWalletDiscountText')];

    discountRows.forEach(row => {
        if (row) {
            if (discount > 0) row.classList.remove('hidden');
            else row.classList.add('hidden');
        }
    });
    discountTexts.forEach(el => { if (el) el.innerText = `-₹${discount}`; });

    const totalTexts = [document.getElementById('bookingEstimatedTotalText'), document.getElementById('webBookingEstimatedTotalText')];
    totalTexts.forEach(el => { if (el) el.innerText = `₹${totalToPay}`; });

    // Update CTA Button Labels
    const apkBtnText = document.getElementById('apkSubmitBtnText');
    const submitBtnText = document.getElementById('submitBtnText');

    let label = '';
    if (method === 'online') {
        label = `Proceed to Pay ₹${totalToPay} & Confirm Booking`;
    } else {
        label = `Confirm Booking (Pay Later)`;
    }

    if (apkBtnText) apkBtnText.innerText = label;
    if (submitBtnText) submitBtnText.innerText = label;

    return {
        method,
        baseCharge: BASE_VISITING_BOOKING_CHARGE,
        walletDiscount: discount,
        totalToPay
    };
}
window.recalculateBookingCheckoutBill = recalculateBookingCheckoutBill;

        async function handleApkFormSubmit(e) {
            if (e) e.preventDefault();
            await handleFormSubmit(e);
        }
        window.handleApkFormSubmit = handleApkFormSubmit;

        async function handleFormSubmit(e) {
            if (e) e.preventDefault();
            const submitBtn = document.getElementById('submitBtn');
            const apkSubmitBtn = document.getElementById('apkSubmitBtn');
            
            const isEmergency = (document.querySelector('input[name="bookingType"]:checked')?.value === 'emergency') ||
                                (document.querySelector('input[name="apkBookingType"]:checked')?.value === 'emergency');

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = isEmergency
                    ? '<i class="fa-solid fa-spinner fa-spin"></i> <span>₹५० पेमेंट गेटवे उघडत आहे...</span>'
                    : '<i class="fa-solid fa-spinner fa-spin"></i> <span>Booking in progress...</span>';
            }
            if (apkSubmitBtn) {
                apkSubmitBtn.disabled = true;
                apkSubmitBtn.innerHTML = isEmergency
                    ? '<i class="fa-solid fa-spinner fa-spin"></i> <span>₹५० पेमेंट गेटवे उघडत आहे...</span>'
                    : '<i class="fa-solid fa-spinner fa-spin"></i> <span>Booking in progress...</span>';
            }

            const isAppMode = document.documentElement.classList.contains('is-app-env') ||
                              document.documentElement.classList.contains('is-mobile-app');

            // Accurately select inputs based on active mode (Desktop Website vs APK Mobile App)
            const service = (isAppMode ? document.getElementById('apkServiceSelect')?.value : document.getElementById('serviceSelect')?.value) ||
                            document.getElementById('serviceSelect')?.value || document.getElementById('apkServiceSelect')?.value;

            const name = ((isAppMode ? document.getElementById('apkCustomerName')?.value : document.getElementById('customerName')?.value) ||
                          document.getElementById('customerName')?.value || document.getElementById('apkCustomerName')?.value || '').trim();

            const mobile = ((isAppMode ? document.getElementById('apkCustomerMobile')?.value : document.getElementById('customerMobile')?.value) ||
                            document.getElementById('customerMobile')?.value || document.getElementById('apkCustomerMobile')?.value || '').trim();

            const area = (isAppMode ? document.getElementById('apkAreaSelect')?.value : document.getElementById('areaSelect')?.value) ||
                         document.getElementById('areaSelect')?.value || document.getElementById('apkAreaSelect')?.value;

            const address = ((isAppMode ? document.getElementById('apkCustomerAddress')?.value : document.getElementById('customerAddress')?.value) ||
                             document.getElementById('customerAddress')?.value || document.getElementById('apkCustomerAddress')?.value || '').trim();

            const budget = (isAppMode ? document.getElementById('apkBudgetInput')?.value : document.getElementById('budgetInput')?.value) ||
                           document.getElementById('budgetInput')?.value || document.getElementById('apkBudgetInput')?.value;

            const date = (isAppMode ? document.getElementById('apkBookingDate')?.value : document.getElementById('bookingDate')?.value) ||
                         document.getElementById('bookingDate')?.value || document.getElementById('apkBookingDate')?.value;

            const time = (isAppMode ? document.getElementById('apkBookingTime')?.value : document.getElementById('bookingTime')?.value) ||
                         document.getElementById('bookingTime')?.value || document.getElementById('apkBookingTime')?.value;

            const photoInput = isAppMode
                ? (document.getElementById('apkJobPhoto')?.files?.length ? document.getElementById('apkJobPhoto') : document.getElementById('jobPhoto'))
                : (document.getElementById('jobPhoto')?.files?.length ? document.getElementById('jobPhoto') : document.getElementById('apkJobPhoto'));

            if (!service || !name || !mobile || mobile.length !== 10 || !area || !address) {
                alert("कृपया सर्व आवश्यक माहिती आणि अचूक १० अंकी मोबाईल नंबर भरा!");
                resetSubmitButtons(isEmergency);
                return;
            }

            // Check if customer has any unpaid disputed order before proceeding
            try {
                const unpaidOrder = await checkCustomerUnpaidDues(mobile);
                if (unpaidOrder) {
                    openUnpaidDuesModal(unpaidOrder);
                    resetSubmitButtons(isEmergency);
                    return;
                }
            } catch (dueErr) {
                console.warn('Unpaid dues pre-check skipped:', dueErr);
            }

            // Enforce minimum ₹180 wallet balance before booking appointment
            let latestWalletBal = Number(customerWalletBalance || 0);
            if (mobile) {
                try {
                    let fetchedBal = null;
                    if (typeof database !== 'undefined') {
                        try {
                            const balSnap = await Promise.race([
                                database.ref(`customers/${mobile}/walletBalance`).once('value'),
                                new Promise((_, rej) => setTimeout(() => rej(new Error('wallet_timeout')), 3500))
                            ]);
                            if (balSnap && balSnap.exists()) {
                                fetchedBal = Number(balSnap.val() || 0);
                            }
                        } catch (sdkWalletErr) {
                            const r = await fetch(`https://gharkam-6c879-default-rtdb.firebaseio.com/customers/${encodeURIComponent(mobile)}/walletBalance.json`);
                            if (r && r.ok) {
                                const val = await r.json();
                                if (val !== null && val !== undefined) fetchedBal = Number(val || 0);
                            }
                        }
                    }
                    if (fetchedBal !== null && !isNaN(fetchedBal)) {
                        latestWalletBal = fetchedBal;
                        customerWalletBalance = latestWalletBal;
                        if (typeof updateCustomerWalletUI === 'function') updateCustomerWalletUI();
                    }
                } catch (walletFetchErr) {
                    console.warn('Wallet balance pre-check fallback:', walletFetchErr);
                }
            }
            if (latestWalletBal < 180) {
                showCustomerWalletWarningBanner(latestWalletBal);
                resetSubmitButtons(isEmergency);
                return;
            }

            if (isEmergency) {
                const RAZORPAY_KEY = window.RAZORPAY_KEY_ID || 'rzp_live_TfQXrLjDz1z9nO';
                const amountInPaise = 5000;

                const options = {
                    key: RAZORPAY_KEY,
                    amount: amountInPaise,
                    currency: 'INR',
                    name: 'स्पीडीहोम (SpeedyHome) Pune',
                    description: `१०-मिनिट इमर्जन्सी SOS (₹५० ॲडव्हान्स) - ${service}`,
                    prefill: {
                        name: name,
                        contact: mobile,
                        email: (customerProfile && customerProfile.email) || 'customer@speedyhome.online'
                    },
                    theme: { color: '#dc2626' },
                    config: {
                        display: {
                            blocks: {
                                upi: {
                                    name: "Pay via UPI / QR (GPay, PhonePe, Paytm)",
                                    instruments: [{ method: "upi" }]
                                }
                            },
                            sequence: ["block.upi", "block.other"],
                            preferences: { show_default_blocks: true }
                        }
                    },
                    handler: async function (resp) {
                        try {
                            const paymentId = resp.razorpay_payment_id || ('PAY_SOS_' + Date.now());
                            await executeOrderCreation({
                                isEmergency: true,
                                paymentId: paymentId,
                                service, name, mobile, area, address, budget, date, time, photoInput
                            });
                        } catch (err) {
                            console.error('[SOS Save Error]', err);
                            alert("ऑर्डर सेव्ह करताना अडचण आली: " + err.message);
                        } finally {
                            resetSubmitButtons(isEmergency);
                        }
                    },
                    modal: {
                        ondismiss: function () {
                            resetSubmitButtons(isEmergency);
                            alert("पेमेंट रद्द झाले. १०-मिनिट इमर्जन्सी सेवेसाठी ₹५० ॲडव्हान्स भरणे आवश्यक आहे.");
                        }
                    }
                };

                try {
                    if (typeof Razorpay !== 'undefined') {
                        const rzp = new Razorpay(options);
                        rzp.on('payment.failed', function (failResp) {
                            alert("पेमेंट अयशस्वी झाले: " + (failResp.error ? failResp.error.description : 'कृपया पुन्हा प्रयत्न करा'));
                            resetSubmitButtons(isEmergency);
                        });
                        rzp.open();
                    } else {
                        const proceed = confirm("Razorpay थेट पेमेंट: ₹५० ॲडव्हान्स स्पीडीहोम खात्यात जमा करून १०-मिनिट सायरन सुरू करायचा का?");
                        if (proceed) {
                            await options.handler({ razorpay_payment_id: 'PAY_SOS_TEST_' + Date.now() });
                        } else {
                            resetSubmitButtons(isEmergency);
                        }
                    }
                } catch(err) {
                    console.error('[SOS Checkout Error]', err);
                    alert("पेमेंट सुरू करताना अडचण आली: " + err.message);
                    resetSubmitButtons(isEmergency);
                }
                return;
            }

            // Normal Booking Flow
            try {
                const bill = typeof recalculateBookingCheckoutBill === 'function' ? recalculateBookingCheckoutBill() : { method: 'online', totalToPay: 99, walletDiscount: 0 };

            if (bill.method === 'online' && bill.totalToPay > 0) {
                const RAZORPAY_KEY = window.RAZORPAY_KEY_ID || 'rzp_live_TfQXrLjDz1z9nO';
                const amountInPaise = Math.round(bill.totalToPay * 100);

                const options = {
                    key: RAZORPAY_KEY,
                    amount: amountInPaise,
                    currency: 'INR',
                    name: 'SpeedyHome Services Pune',
                    description: `Doorstep Service Booking (${service})`,
                    prefill: {
                        name: name,
                        contact: mobile,
                        email: (customerProfile && customerProfile.email) || 'care@speedyhome.online'
                    },
                    theme: { color: '#0b5f3a' },
                    config: {
                        display: {
                            blocks: {
                                upi: {
                                    name: "Instant UPI / QR (GPay, PhonePe, Paytm)",
                                    instruments: [{ method: "upi" }]
                                }
                            },
                            sequence: ["block.upi", "block.other"],
                            preferences: { show_default_blocks: true }
                        }
                    },
                    handler: async function (resp) {
                        try {
                            const paymentId = resp.razorpay_payment_id || ('PAY_ONLINE_' + Date.now());
                            await executeOrderCreation({
                                isEmergency: false,
                                paymentMethod: 'online',
                                paymentId: paymentId,
                                paymentStatus: 'Paid',
                                paidAmount: bill.totalToPay,
                                walletDiscount: bill.walletDiscount,
                                walletUsed: bill.walletDiscount > 0,
                                service, name, mobile, area, address, budget, date, time, photoInput
                            });
                        } catch (err) {
                            console.error('[Online Payment Order Save Error]', err);
                            alert("Error saving booking: " + err.message);
                        } finally {
                            resetSubmitButtons(false);
                        }
                    },
                    modal: {
                        ondismiss: function () {
                            resetSubmitButtons(false);
                        }
                    }
                };

                try {
                    if (typeof Razorpay !== 'undefined') {
                        const rzp = new Razorpay(options);
                        rzp.on('payment.failed', function (failResp) {
                            alert("Payment failed: " + (failResp.error ? failResp.error.description : 'Please try again or select Pay After Service.'));
                            resetSubmitButtons(false);
                        });
                        rzp.open();
                    } else {
                        const proceed = confirm(`Proceed with secure payment of ₹${bill.totalToPay} to confirm your appointment?`);
                        if (proceed) {
                            await options.handler({ razorpay_payment_id: 'PAY_ONLINE_DIRECT_' + Date.now() });
                        } else {
                            resetSubmitButtons(false);
                        }
                    }
                } catch(err) {
                    console.error('[Razorpay Checkout Error]', err);
                    alert("Error initiating payment: " + err.message);
                    resetSubmitButtons(false);
                }
                return;
            }

            // Normal Booking Flow (Pay After Service or 100% Wallet Paid)
            try {
                const isWalletCovered = (bill.method === 'online' && bill.totalToPay === 0);
                await executeOrderCreation({
                    isEmergency: false,
                    paymentMethod: isWalletCovered ? 'online_wallet' : 'pay_after',
                    paymentStatus: isWalletCovered ? 'Paid (Wallet)' : 'Pay After Service (Cash / Direct UPI)',
                    isPayAfterService: !isWalletCovered,
                    paidAmount: isWalletCovered ? 0 : 0,
                    walletDiscount: bill.walletDiscount,
                    walletUsed: bill.walletDiscount > 0,
                    service, name, mobile, area, address, budget, date, time, photoInput
                });
            } catch (err) {
                console.error("Booking Error:", err);
                alert("Error placing booking: " + err.message);
            } finally {
                resetSubmitButtons(false);
            }
            } catch (err) {
                console.error("Booking Error:", err);
                alert("बुकिंग करताना अडचण आली: " + err.message);
            } finally {
                resetSubmitButtons(false);
            }
        }
        window.handleFormSubmit = handleFormSubmit;

        async function executeOrderCreation(params) {
            const { isEmergency, paymentId, paymentMethod, paymentStatus, paidAmount, walletDiscount, walletUsed, isPayAfterService, service, name, mobile, area, address, budget, date, time, photoInput } = params;
            let photoUrl = "";

            if (photoInput && photoInput.files && photoInput.files.length > 0) {
                const file = photoInput.files[0];
                if (file.size <= 5 * 1024 * 1024) {
                    const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
                    if (allowedMimes.includes(file.type.toLowerCase())) {
                        const formData = new FormData();
                        formData.append("image", file);
                        const apiKey = "d541e208822d67e4ed1fc4244d04c0c3"; 
                        try {
                            const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
                                method: "POST",
                                body: formData
                            });
                            const result = await response.json();
                            if (result.success) {
                                photoUrl = result.data.url; 
                            }
                        } catch(e) {
                            console.warn("Photo upload skipped:", e);
                        }
                    }
                }
            }

            
            // Check if customer elected to use wallet balance
            const isWalletChecked = (document.getElementById('useWalletBalanceCheckbox')?.checked) ||
                                    (document.getElementById('apkUseWalletCheckbox')?.checked);
            let appliedWalletDeduction = 0;
            if (isWalletChecked && customerWalletBalance > 0) {
                const estBudget = parseInt(String(budget || '').replace(/\D/g, '')) || 500;
                appliedWalletDeduction = Math.min(customerWalletBalance, estBudget);
            }

            const newOrderRef = database.ref("orders").push();
            currentOrderId = newOrderRef.key;

            let customerEmail = (customerProfile && customerProfile.email) ? customerProfile.email : "";
            if (!customerEmail) {
                const savedUser = localStorage.getItem('gharmitra_user_customer_' + mobile) || localStorage.getItem('gharmitra_user_' + mobile);
                if (savedUser) {
                    try { customerEmail = JSON.parse(savedUser).email || ""; } catch(e) {}
                }
            }

            try {
                if (address) {
                    localStorage.setItem('gharmitra_saved_address', address.trim());
                    localStorage.setItem('gharmitra_customer_address', address.trim());
                }
                if (area) {
                    localStorage.setItem('gharmitra_saved_area', area);
                }
                if (customerProfile) {
                    customerProfile.address = address.trim();
                    customerProfile.area = area;
                    localStorage.setItem('current_user_session', JSON.stringify(customerProfile));
                localStorage.setItem('speedy_user_session', JSON.stringify(customerProfile));
                }
            } catch(e) {}

            const custLat = (currentCustomerLocation && currentCustomerLocation.lat) ? Number(currentCustomerLocation.lat) : (PUNE_AREA_COORDINATES[area] ? PUNE_AREA_COORDINATES[area].lat : 18.5204);
            const custLng = (currentCustomerLocation && currentCustomerLocation.lng) ? Number(currentCustomerLocation.lng) : (PUNE_AREA_COORDINATES[area] ? PUNE_AREA_COORDINATES[area].lng : 73.8567);
            const custMapsUrl = (currentCustomerLocation && currentCustomerLocation.lat)
                ? `https://www.google.com/maps?q=${currentCustomerLocation.lat},${currentCustomerLocation.lng}`
                : `https://maps.google.com/?q=${encodeURIComponent(address + ', ' + area + ', Pune')}`;

            const payload = {
                service: service,
                customerName: name,
                customerMobile: mobile,
                customerEmail: customerEmail,
                area: area,
                address: address,
                customerLat: custLat,
                customerLng: custLng,
                customerLocationAccuracy: (currentCustomerLocation && currentCustomerLocation.accuracy) ? currentCustomerLocation.accuracy : null,
                customerMapsUrl: custMapsUrl,
                hasExactGps: !!(currentCustomerLocation && currentCustomerLocation.lat),
                budget: isEmergency ? "₹3/मिनिट (₹50 ॲडव्हान्स प्राप्त)" : (budget && budget.includes('3/min') ? "₹3/मिनिट (Base ₹60)" : ("₹" + (budget || "3/मिनिट"))),
                orderAmount: 60,
                walletDeduction: appliedWalletDeduction,
                walletUsed: appliedWalletDeduction > 0,
                date: date || new Date().toISOString().split('T')[0],
                time: time || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                photoUrl: photoUrl,
                voiceNoteUrl: currentVoiceNoteDataUrl || "",
                hasVoiceNote: !!currentVoiceNoteDataUrl,
                status: "Pending",
                paymentMethod: paymentMethod || (isEmergency ? 'emergency_sos' : 'pay_after'),
                paymentStatus: paymentStatus || (isEmergency ? 'Captured' : 'Pay After Service'),
                paidAmount: typeof paidAmount === 'number' ? paidAmount : (isEmergency ? 50 : 0),
                baseVisitingCharge: BASE_VISITING_BOOKING_CHARGE,
                pricingType: "minute_based",
                ratePerMinute: 3,
                minBaseFare: 60,
                minBaseMinutes: 20,
                startOtp: String(Math.floor(1000 + Math.random() * 9000)),
                completionOtp: String(Math.floor(1000 + Math.random() * 9000)),
                preferredWorkerId: (window._selectedPreferredWorker && window._selectedPreferredWorker.uid) ? window._selectedPreferredWorker.uid : null,
                preferredWorkerName: (window._selectedPreferredWorker && window._selectedPreferredWorker.name) ? window._selectedPreferredWorker.name : null,
                preferredWorkerMobile: (window._selectedPreferredWorker && window._selectedPreferredWorker.mobile) ? window._selectedPreferredWorker.mobile : null,
                timestamp: firebase.database.ServerValue.TIMESTAMP
            };

            if (isEmergency) {
                payload.isEmergency = true;
                payload.orderType = "emergency_sos";
                payload.priority = "SOS_CRITICAL";
                payload.advancePaidToAdmin = 50;
                payload.emergencyBonusToWorker = 30;
                payload.bonusCredited = false;
                payload.paymentId = paymentId || ("PAY_SOS_" + Date.now());
                payload.paymentStatus = "Captured";
                payload.paidToAdminAt = firebase.database.ServerValue.TIMESTAMP;
            }

            try {
                await Promise.race([
                    newOrderRef.set(payload),
                    new Promise((_, rej) => setTimeout(() => rej(new Error('order_save_timeout')), 8000))
                ]);
            } catch (saveSdkErr) {
                const restSavePayload = { ...payload, timestamp: Date.now() };
                if (restSavePayload.paidToAdminAt) restSavePayload.paidToAdminAt = Date.now();
                const restResp = await fetch(`https://gharkam-6c879-default-rtdb.firebaseio.com/orders/${encodeURIComponent(currentOrderId)}.json`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(restSavePayload)
                });
                if (!restResp.ok) {
                    throw new Error('ऑर्डर Firebase मध्ये सेव्ह होऊ शकली नाही.');
                }
            }
            if (appliedWalletDeduction > 0 && mobile) {
                const cleanMob = String(mobile).replace(/\D/g, '').slice(-10);
                database.ref('customers/' + cleanMob + '/walletBalance').transaction(b => Math.max(0, (b || 0) - appliedWalletDeduction));
                database.ref('customers/' + cleanMob + '/walletTransactions').push({
                    type: 'DEBIT',
                    amount: appliedWalletDeduction,
                    reason: 'ऑर्डरसाठी वॉलेट बॅलन्स वजा केले',
                    orderId: currentOrderId,
                    timestamp: firebase.database.ServerValue.TIMESTAMP
                });
            }
            deleteVoiceNote();

            if (isEmergency) {
                alert("🎉 ₹५० ॲडव्हान्स यशस्वीरित्या जमा झाला!\n\n🚨 १०-मिनिट इमर्जन्सी ऑर्डर नोंदवली गेली आहे! जवळच्या कारागिराला तात्काळ सायरन अलर्ट पाठवला गेला आहे.");
            } else {
                alert("तुमची अपॉइंटमेंट यशस्वीरीत्या बुक झाली आहे!");
            }

            // Cleanly close booking sheets and reset form
            if (typeof closeQuickBookingSheet === 'function') closeQuickBookingSheet();
            const apkForm = document.getElementById('apkBookingForm');
            if (apkForm) apkForm.reset();
            const webForm = document.getElementById('bookingForm');
            if (webForm) webForm.reset();

            // Redirect cleanly to "My Bookings" with order in Pending state
            if (typeof customerNavTo === 'function') {
                customerNavTo('orders');
            }
            if (typeof fetchCustomerOrders === 'function') {
                fetchCustomerOrders();
            }

            trackLiveStatus(currentOrderId);

            setTimeout(() => {
                const liveCol = document.getElementById('customerLiveStatusColumn');
                if (liveCol) {
                    liveCol.classList.remove('hidden');
                    liveCol.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
                const apkLiveCard = document.getElementById('apkCustomerLiveStatusCard');
                if (apkLiveCard) {
                    apkLiveCard.classList.remove('hidden');
                    apkLiveCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 200);
        }
        window.executeOrderCreation = executeOrderCreation;

        // ==========================================
        // FAMILY SAFETY SHARE CARD LOGIC
        // ==========================================
        let currentTrackedOrderData = null;

        function shareFamilySafetyOnWhatsApp() {
            triggerHapticFeedback(60);

            const orderId = currentOrderId || '';
            const orderData = currentTrackedOrderData || {};

            const shortOrderId = orderId ? orderId.slice(-6).toUpperCase() : 'N/A';
            const workerName = orderData.workerName || 'Verified Professional';
            const workerMobile = orderData.workerMobile || 'Masked / Protected';
            const serviceName = orderData.service || 'Home Service';
            const address = orderData.address || 'Pune';
            const workerRating = document.getElementById('safetyWorkerRating') ? document.getElementById('safetyWorkerRating').innerText : '4.9 Verified';

            const originUrl = (typeof window !== 'undefined' && window.location.origin && window.location.origin !== 'null')
                ? window.location.origin
                : 'https://speedyhome.online';
            const liveTrackLink = orderId ? `${originUrl}/gharkam/customer.html?track=${encodeURIComponent(orderId)}` : originUrl;

            const message = 
`🛡️ *SPEEDYHOME FAMILY SAFETY DETAILS*
━━━━━━━━━━━━━━━━━━━━
Dear Family, here are the verified details of the home service technician visiting our home:

👤 *Worker Name:* ${workerName}
📞 *Mobile:* ${workerMobile}
⭐ *Rating:* ${workerRating}
🛠️ *Service:* ${serviceName}
📍 *Address:* ${address}
🆔 *Order ID:* #${shortOrderId}
🔒 *Verification Status:* Identity & Police Verified (Aadhaar Verified)

🗺️ *Live Tracking & Safety:*
${liveTrackLink}

_Sent securely via SpeedyHome Family Safety Shield._`;

            const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
            window.open(waUrl, '_blank');
        }

        window.shareFamilySafetyOnWhatsApp = shareFamilySafetyOnWhatsApp;

        function setLiveStatusVisible(isVisible) {
            const mainContainer = document.getElementById('customerMainContainer');
            const bookingCol = document.getElementById('customerBookingColumn');
            const liveCol = document.getElementById('customerLiveStatusColumn');

            if (!liveCol) return;

            if (isVisible) {
                liveCol.classList.remove('hidden');
                if (mainContainer) {
                    mainContainer.classList.add('max-w-6xl');
                }
                if (bookingCol) {
                    bookingCol.classList.remove('lg:col-span-12');
                    bookingCol.classList.add('lg:col-span-7');
                }
            } else {
                liveCol.classList.add('hidden');
                if (mainContainer) {
                    mainContainer.classList.add('max-w-6xl');
                }
                if (bookingCol) {
                    bookingCol.classList.remove('lg:col-span-7');
                    bookingCol.classList.add('lg:col-span-12');
                }
            }
        }

        function closeLiveStatusView() {
            if (activeListener) {
                database.ref("orders/" + activeListener).off();
                activeListener = null;
            }
            if (workerLocationListener && activeLocationOrderId) {
                database.ref("orders/" + activeLocationOrderId + "/workerLiveLocation").off();
                workerLocationListener = null;
                activeLocationOrderId = null;
            }
            try {
                if (typeof localStorage !== 'undefined') {
                    localStorage.removeItem('gharmitra_active_order_id');
                }
            } catch (e) {}
            currentOrderId = null;
            setLiveStatusVisible(false);
            if (typeof window !== 'undefined' && window.scrollTo) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }

        const lastTrackedCustomerOrderStatus = {};
        const lastTrackedCustomerPauseState = {};
        const lastTrackedCustomerResumeOtp = {};

        function showCustomerPauseResumeAlert(type, title, body) {
            const banner = document.getElementById('customerPauseResumeAlertBanner');
            const iconEl = document.getElementById('pauseResumeAlertIcon');
            const titleEl = document.getElementById('pauseResumeAlertTitle');
            const bodyEl = document.getElementById('pauseResumeAlertBody');
            if (!banner) return;

            if (type === 'paused') {
                banner.className = 'fixed top-4 right-4 left-4 sm:left-auto sm:max-w-md z-[105] bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-2xl border-2 border-amber-300/70 rounded-2xl px-4 py-3.5 transition-all duration-300';
                if (iconEl) iconEl.innerText = '⏸️';
            } else if (type === 'resume_otp') {
                banner.className = 'fixed top-4 right-4 left-4 sm:left-auto sm:max-w-md z-[105] bg-gradient-to-r from-indigo-600 to-purple-700 text-white shadow-2xl border-2 border-indigo-300/70 rounded-2xl px-4 py-3.5 transition-all duration-300';
                if (iconEl) iconEl.innerText = '🔑';
            } else {
                banner.className = 'fixed top-4 right-4 left-4 sm:left-auto sm:max-w-md z-[105] bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-2xl border-2 border-emerald-300/70 rounded-2xl px-4 py-3.5 transition-all duration-300';
                if (iconEl) iconEl.innerText = '▶️';
            }
            if (titleEl) titleEl.innerText = title;
            if (bodyEl) bodyEl.innerText = body;
            banner.classList.remove('hidden');
        }
        window.showCustomerPauseResumeAlert = showCustomerPauseResumeAlert;

        function trackLiveStatus(orderId) {
            if (!orderId) return;
            currentOrderId = orderId;
            try {
                if (typeof localStorage !== 'undefined') {
                    localStorage.setItem('gharmitra_active_order_id', orderId);
                }
            } catch (e) {}

            setLiveStatusVisible(true);

            if (activeListener) {
                database.ref("orders/" + activeListener).off();
            }
            activeListener = orderId;

            let _sdkSnapshotDelivered = false;
            const handleSnapshotData = (data) => {
                if (!data) return;

                // Push Notification Alert for Customer on status changes
                const prevStatus = lastTrackedCustomerOrderStatus[orderId];
                if (prevStatus && prevStatus !== data.status) {
                    if ((window.SpeedyHomePush || window.GharBandhuPush) && typeof (window.SpeedyHomePush || window.GharBandhuPush).showSystemNotification === 'function') {
                        const workerName = data.workerName || 'स्पीडीहोम कामगार';
                        const srv = data.service || 'घरकाम';
                        if (data.status === 'Accepted') {
                            (window.SpeedyHomePush || window.GharBandhuPush).showSystemNotification({
                                title: `👷 ऑर्डर स्वीकारली: ${srv}`,
                                body: `${workerName} यांनी तुमची ऑर्डर स्वीकारली आहे आणि ते लवकरच पोहोचतील.`,
                                url: 'customer.html',
                                tag: 'cust-order-' + orderId
                            });
                        } else if (data.status === 'On The Way') {
                            (window.SpeedyHomePush || window.GharBandhuPush).showSystemNotification({
                                title: `🚴 कामगार निघाला आहे: ${workerName}`,
                                body: `${workerName} तुमच्या घराकडे निघाले आहेत. थेट नकाशावर ट्रॅक करा!`,
                                url: 'customer.html',
                                tag: 'cust-order-' + orderId
                            });
                        } else if (data.status === 'In Progress') {
                            (window.SpeedyHomePush || window.GharBandhuPush).showSystemNotification({
                                title: `🛠️ काम सुरू झाले: ${srv}`,
                                body: `${workerName} यांनी कामाला सुरुवात केली आहे.`,
                                url: 'customer.html',
                                tag: 'cust-order-' + orderId
                            });
                        } else if (data.status === 'Completed') {
                            (window.SpeedyHomePush || window.GharBandhuPush).showSystemNotification({
                                title: `🎉 काम पूर्ण झाले: ${srv}`,
                                body: `ऑर्डर यशस्वीरित्या पूर्ण झाली! कृपया अनुभव रेटिंग द्या.`,
                                url: 'customer.html',
                                tag: 'cust-order-' + orderId
                            });
                        }
                    }
                }
                lastTrackedCustomerOrderStatus[orderId] = data.status;

                // Pause / Resume & Resume-OTP Notifications
                const prevPaused = lastTrackedCustomerPauseState[orderId];
                const isNowPaused = data.status === 'In Progress' && !!data.isWorkPaused;
                const workerDisplay = data.workerName || 'स्पीडीहोम कामगार';
                const pushApi = window.SpeedyHomePush || window.GharBandhuPush;

                if (data.status === 'In Progress') {
                    if (prevPaused !== true && isNowPaused) {
                        showCustomerPauseResumeAlert(
                            'paused',
                            '⏸️ काम तात्पुरते थांबवले आहे',
                            `${workerDisplay} यांनी काम पॉज केले आहे. या वेळेचे शुल्क आकारले जाणार नाही.`
                        );
                        if (pushApi && typeof pushApi.showSystemNotification === 'function') {
                            pushApi.showSystemNotification({
                                title: '⏸️ काम तात्पुरते थांबवले आहे',
                                body: `${workerDisplay} यांनी काम तात्पुरते पॉज केले आहे (शुल्क लागू नाही).`,
                                url: 'customer.html',
                                tag: 'cust-pause-' + orderId
                            });
                        }
                    } else if (prevPaused === true && !isNowPaused) {
                        showCustomerPauseResumeAlert(
                            'resumed',
                            '▶️ काम पुन्हा सुरू झाले!',
                            `${workerDisplay} यांनी काम आणि लाईव्ह टायमर पुन्हा सुरू केले आहेत.`
                        );
                        if (pushApi && typeof pushApi.showSystemNotification === 'function') {
                            pushApi.showSystemNotification({
                                title: '▶️ काम पुन्हा सुरू झाले!',
                                body: `${workerDisplay} यांनी काम व टायमर पुन्हा सुरू केले आहेत.`,
                                url: 'customer.html',
                                tag: 'cust-resume-' + orderId
                            });
                        }
                        delete lastTrackedCustomerResumeOtp[orderId];
                    }
                    lastTrackedCustomerPauseState[orderId] = isNowPaused;
                } else {
                    delete lastTrackedCustomerPauseState[orderId];
                    delete lastTrackedCustomerResumeOtp[orderId];
                }

                // Resume OTP Display & Notification
                const resumeOtpCard = document.getElementById('customerResumeOtpCard');
                const resumeOtpDisp = document.getElementById('customerResumeOtpDisplay');
                const apkResumeCard = document.getElementById('apkResumeOtpCard');
                const apkResumeDisp = document.getElementById('apkResumeOtpDisplay');
                const activeResumeOtp = (isNowPaused && data.resumeOtpRequested && data.resumeOtp) ? String(data.resumeOtp).trim() : '';

                if (activeResumeOtp) {
                    if (resumeOtpCard) resumeOtpCard.classList.remove('hidden');
                    if (resumeOtpDisp) resumeOtpDisp.innerText = activeResumeOtp;
                    if (apkResumeCard) apkResumeCard.classList.remove('hidden');
                    if (apkResumeDisp) apkResumeDisp.innerText = activeResumeOtp;

                    if (lastTrackedCustomerResumeOtp[orderId] !== activeResumeOtp) {
                        lastTrackedCustomerResumeOtp[orderId] = activeResumeOtp;
                        showCustomerPauseResumeAlert(
                            'resume_otp',
                            `▶️ पुन्हा सुरू OTP: ${activeResumeOtp}`,
                            `${workerDisplay} पुन्हा काम सुरू करू इच्छितात. त्यांना हा नवा OTP द्या: ${activeResumeOtp}`
                        );
                        if (pushApi && typeof pushApi.showSystemNotification === 'function') {
                            pushApi.showSystemNotification({
                                title: `▶️ काम पुन्हा सुरू OTP: ${activeResumeOtp}`,
                                body: `${workerDisplay} पुन्हा काम सुरू करू इच्छितात. नवा OTP: ${activeResumeOtp}`,
                                url: 'customer.html',
                                tag: 'cust-resume-otp-' + orderId
                            });
                        }
                    }
                } else {
                    if (resumeOtpCard) resumeOtpCard.classList.add('hidden');
                    if (apkResumeCard) apkResumeCard.classList.add('hidden');
                    delete lastTrackedCustomerResumeOtp[orderId];
                }

                if (prevStatus && prevStatus !== data.status) {
                    const ordersModalEl = document.getElementById('myOrdersModal');
                    const apkOrdersEl = document.getElementById('apkOrdersView');
                    if ((ordersModalEl && !ordersModalEl.classList.contains('hidden')) || (apkOrdersEl && !apkOrdersEl.classList.contains('hidden'))) {
                        if (typeof fetchCustomerOrders === 'function') fetchCustomerOrders();
                    }
                    if (data.status === 'Reached Location') {
                        setTimeout(() => {
                            const qrEl = document.getElementById('customerWorkStartQrCard');
                            if (qrEl && !qrEl.classList.contains('hidden')) {
                                try { qrEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
                            }
                        }, 200);
                    }
                }

                currentTrackedOrderData = data;

                // Sync APK Live Status Card
                const apkLiveCard = document.getElementById('apkCustomerLiveStatusCard');
                if (apkLiveCard) {
                    apkLiveCard.classList.remove('hidden');
                    const apkSrv = document.getElementById('apkStatusService');
                    const apkBud = document.getElementById('apkStatusBudget');
                    const apkWork = document.getElementById('apkStatusWorker');
                    const apkRating = document.getElementById('apkStatusWorkerRating');
                    const apkBadgeText = document.getElementById('apkStatusBadgeText');
                    const apkOtpCard = document.getElementById('apkCompletionOtpCard');
                    const apkOtpCode = document.getElementById('apkOtpCodeDisplay');
                    const apkCommActions = document.getElementById('apkCommActions');
                    const apkCallBtn = document.getElementById('apkCallWorkerBtn');

                    if (apkSrv) apkSrv.innerText = data.service || "-";
                    if (apkBud) apkBud.innerText = data.budget || "-";
                    if (apkWork) apkWork.innerText = data.workerName || "Finding Worker...";
                    if (apkBadgeText) {
                        apkBadgeText.innerText = (data.status === 'In Progress' && data.isWorkPaused)
                            ? "काम पॉज आहे (सामान)"
                            : (data.status || "Pending");
                    }
                    if (typeof updateApk4StepTracker === 'function') {
                        updateApk4StepTracker(data.status, data.isWorkPaused);
                    }

                    let activeCompletionOtp = data.completionOtp ? String(data.completionOtp).trim() : '';
                    if (!activeCompletionOtp && data.status !== 'Completed' && data.status !== 'Cancelled' && data.status !== 'Payment Dispute') {
                        if (!window['_ensuredCompOtp_' + orderId]) {
                            window['_ensuredCompOtp_' + orderId] = String(Math.floor(1000 + Math.random() * 9000));
                            database.ref("orders/" + orderId).update({
                                completionOtp: window['_ensuredCompOtp_' + orderId],
                                completionOtpHash: null
                            }).catch(() => {});
                        }
                        activeCompletionOtp = window['_ensuredCompOtp_' + orderId];
                    }
                    if (apkOtpCard && apkOtpCode && activeCompletionOtp && data.status !== 'Completed' && data.status !== 'Cancelled' && data.status !== 'Payment Dispute') {
                        apkOtpCard.classList.remove('hidden');
                        apkOtpCode.innerText = activeCompletionOtp;
                    } else if (apkOtpCard) {
                        apkOtpCard.classList.add('hidden');
                    }

                    const canComm = data.status === 'Accepted' || data.status === 'On The Way' || data.status === 'In Progress';
                    if (apkCommActions) {
                        apkCommActions.classList.toggle('hidden', !canComm);
                        apkCommActions.classList.toggle('grid', canComm);
                    }
                    if (apkCallBtn) {
                        apkCallBtn.href = '#';
                        apkCallBtn.onclick = function (ev) {
                            if (ev) ev.preventDefault();
                            if (window.SpeedyHomeCallMasking && window.SpeedyHomeCallMasking.startMaskedVoiceCall) {
                                window.SpeedyHomeCallMasking.startMaskedVoiceCall(orderId, 'customer', data.workerName || 'Verified Partner', data.workerMobile || '');
                            }
                        };
                    }
                    if (window.SpeedyHomeCallMasking && window.SpeedyHomeCallMasking.listenForIncomingCalls && canComm) {
                        window.SpeedyHomeCallMasking.listenForIncomingCalls(orderId, 'customer');
                    }
                }

                document.getElementById('statusService').innerText = data.service || "-";
                document.getElementById('statusBudget').innerText = data.budget ? data.budget.replace('₹', '') : "-";
                document.getElementById('statusAddress').innerText = data.address || "-";

                const badgeEl = document.getElementById('statusBadge');
                const badgeTextEl = document.getElementById('statusBadgeText');
                const stepsContainer = document.getElementById('stepsTrackerContainer');
                const completedMsgBox = document.getElementById('completedOrCancelledMsg');
                const cancelContainer = document.getElementById('cancelContainer');
                const cancelOrderBtn = document.getElementById('cancelOrderBtn');
                const cancelNoticeText = document.getElementById('cancelNoticeText');
                const apkCancelContainer = document.getElementById('apkCancelContainer');
                const workerMobileEl = document.getElementById('statusWorker');
                const ratingDisplay = document.getElementById('statusWorkerRating');
                const mapContainer = document.getElementById('mapTrackingContainer');
                const trackMapBtn = document.getElementById('trackMapBtn');
                const customerCommActions = document.getElementById('customerCommActions');
                const customerChatAction = document.getElementById('customerChatAction');
                const callWorkerBtn = document.getElementById('customerCallWorkerBtn');
                const workerNumDisplay = document.getElementById('customerWorkerNumberDisplay');

                let rawWorkerMobile = data.workerMobile || '';
                let maskedWorkerNumber = (window.SpeedyHomeCallMasking || window.GharBandhuCallMasking)
                    ? (window.SpeedyHomeCallMasking || window.GharBandhuCallMasking).maskDisplayNumber(rawWorkerMobile)
                    : (rawWorkerMobile ? '+91 ••••• ••' + String(rawWorkerMobile).slice(-3) : 'Not available');

                let workerDisplayName = data.workerName || "Verified Partner";
                let workerPhotoHtml = (data.workerPhoto) ? `<img src="${data.workerPhoto}" class="w-6 h-6 rounded-full inline-block object-cover border border-amber-300 mr-1.5 shadow-sm align-middle" alt="Worker">` : `<i class="fa-solid fa-user-check text-emerald-600 mr-1"></i>`;
                let workerInfo = `${workerPhotoHtml}<strong>${workerDisplayName}</strong> • <span class="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold border border-emerald-200"><i class="fa-solid fa-shield-halved"></i> ${maskedWorkerNumber}</span>`;

                if (callWorkerBtn) {
                    callWorkerBtn.href = "#";
                    callWorkerBtn.onclick = function (ev) {
                        if (ev) ev.preventDefault();
                        if (window.SpeedyHomeCallMasking && window.SpeedyHomeCallMasking.startMaskedVoiceCall) {
                            window.SpeedyHomeCallMasking.startMaskedVoiceCall(orderId, 'customer', data.workerName || 'Verified Partner', rawWorkerMobile);
                        }
                    };
                    callWorkerBtn.classList.remove('opacity-50', 'pointer-events-none');
                }
                if (workerNumDisplay) {
                    workerNumDisplay.innerHTML = `<i class="fa-solid fa-shield-halved text-[9px]"></i> ${maskedWorkerNumber} • थेट फोन कॉल`;
                }

                const targetWorkerId = data.workerUid || data.workerId || (data.workerMobile ? 'local_worker_' + data.workerMobile : null);
                if (targetWorkerId) {
                    database.ref("workers/" + targetWorkerId).once("value", (workerSnap) => {
                        const workerData = workerSnap.val();
                        if (workerData && workerData.ratings) {
                            let total = 0, count = 0;
                            Object.values(workerData.ratings).forEach(r => {
                                total += Number(r.rating);
                                count++;
                            });
                            let avg = count > 0 ? (total / count).toFixed(1) : "5.0";
                            ratingDisplay.innerText = `${avg} (${count} reviews)`;
                        } else if (workerData && (workerData.rating !== undefined || workerData.totalReviews !== undefined)) {
                            const r = Number(workerData.rating || 5.0).toFixed(1);
                            const c = Number(workerData.totalReviews || 0);
                            ratingDisplay.innerText = `${r} (${c} reviews)`;
                        } else {
                            ratingDisplay.innerText = "New Worker (No ratings yet)";
                        }
                    });
                } else {
                    ratingDisplay.innerText = "Not assigned yet";
                }

                // Family Safety Share Card
                const safetyCard = document.getElementById('familySafetyShareCard');
                if (safetyCard) {
                    const isWorkerAssigned = !!(data.workerName || data.workerMobile || ['Accepted', 'On The Way', 'In Progress', 'Completed'].includes(data.status));
                    if (isWorkerAssigned && data.status !== 'Cancelled') {
                        safetyCard.classList.remove('hidden');

                        const safetyWorkerName = document.getElementById('safetyWorkerName');
                        const safetyWorkerAvatar = document.getElementById('safetyWorkerAvatar');
                        const safetyWorkerService = document.getElementById('safetyWorkerService');
                        const safetyWorkerPhone = document.getElementById('safetyWorkerPhone');
                        const safetyWorkerRating = document.getElementById('safetyWorkerRating');

                        if (safetyWorkerName) safetyWorkerName.innerText = data.workerName || "Verified Partner";
                        if (safetyWorkerAvatar) {
                            safetyWorkerAvatar.src = data.workerPhoto || "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=100&auto=format&fit=crop&q=80";
                        }
                        if (safetyWorkerService) safetyWorkerService.innerText = data.service || "Home Service";
                        if (safetyWorkerPhone) safetyWorkerPhone.innerText = maskedWorkerNumber;
                        if (safetyWorkerRating && ratingDisplay) {
                            safetyWorkerRating.innerText = ratingDisplay.innerText || "4.9 Verified";
                        }
                    } else {
                        safetyCard.classList.add('hidden');
                    }
                }

                const canCommunicate = data.status === 'Accepted' || data.status === 'On The Way' || data.status === 'In Progress';
                if (customerCommActions) {
                    customerCommActions.classList.toggle('hidden', !canCommunicate);
                } else if (customerChatAction) {
                    customerChatAction.classList.toggle('hidden', !canCommunicate);
                }



                if (!canCommunicate && activeCustomerChatOrderId) {
                    closeCustomerChatModal();
                }

                // SpeedyHome live moving location handling. The worker
                // publishes GPS coordinates under this order in Firebase.
                if (data.status === 'On The Way' || data.status === 'In Progress') {
                    mapContainer.classList.remove('hidden');
                    currentTrackedOrder = data;
                    currentOrderCustomerCoords = getOrderCustomerCoords(data);
                    startWorkerLocationTracking(orderId, data);
                    if (data.workerLocation) {
                        updateWorkerLiveLocation(data.workerLocation);
                    }
                } else {
                    mapContainer.classList.add('hidden');
                    stopWorkerLocationTracking();
                }

                const otpCard = document.getElementById('customerCompletionOtpCard');
                const otpDisplay = document.getElementById('customerOtpCodeDisplay');
                const shownCompletionOtp = data.completionOtp ? String(data.completionOtp).trim() : (window['_ensuredCompOtp_' + orderId] || '');
                if (shownCompletionOtp && data.status !== 'Completed' && data.status !== 'Cancelled' && data.status !== 'Payment Dispute') {
                    if (otpCard) otpCard.classList.remove('hidden');
                    if (otpDisplay) otpDisplay.innerText = shownCompletionOtp;
                } else {
                    if (otpCard) otpCard.classList.add('hidden');
                }

                if (data.status === 'Completed' || data.status === 'Cancelled' || data.status === 'Payment Dispute') {
                    if (otpCard) otpCard.classList.add('hidden');
                    stepsContainer.classList.add('hidden');
                    if (cancelContainer) cancelContainer.classList.add('hidden');
                    if (apkCancelContainer) apkCancelContainer.classList.add('hidden');
                    completedMsgBox.classList.remove('hidden');
                    mapContainer.classList.add('hidden');

                    if (data.status === 'Completed') {
                        badgeEl.className = "bg-emerald-100 text-emerald-700 text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1";
                        badgeTextEl.innerText = "Work Completed";
                        workerMobileEl.innerHTML = workerInfo;
                        document.getElementById('finishedIcon').innerText = "🎉";
                        document.getElementById('finishedTitle').innerText = "Order Completed Successfully";
                        const completedDesc = document.getElementById('finishedDesc');
                        if (completedDesc) {
                            completedDesc.innerText = "काम यशस्वीरित्या पूर्ण झाले! वरील तपशीलात कामाचा वेळ, साहित्य व एकूण बिलाची संपूर्ण माहिती पहा.";
                        }

                        if (!data.isRated && !window['ratingPrompted_' + orderId]) {
                            window['ratingPrompted_' + orderId] = true;
                            document.getElementById('ratingModal').classList.remove('hidden');
                            document.getElementById('ratingModal').classList.add('flex');
                        }
                    } else if (data.status === 'Payment Dispute' || data.isPaymentDisputed) {
                        badgeEl.className = "bg-rose-100 text-rose-800 text-[11px] font-black px-3 py-1 rounded-full flex items-center gap-1 animate-pulse border border-rose-300";
                        badgeTextEl.innerText = "⚠️ पेमेंट बाकी / वाद";
                        workerMobileEl.innerHTML = workerInfo;
                        document.getElementById('finishedIcon').innerText = "⚠️";
                        document.getElementById('finishedTitle').innerText = "पेमेंट वाद (Payment Dispute / Unpaid)";
                        const unpaidAmt = Number(data.unpaidAmount || data.finalAmount || data.orderAmount || 160);
                        const finishedDesc = document.getElementById('finishedDesc');
                        if (finishedDesc) {
                            finishedDesc.innerHTML = `
                                <div class="bg-rose-50 border border-rose-200 rounded-2xl p-4 mt-2 text-left space-y-2.5">
                                    <div class="flex items-center justify-between">
                                        <span class="text-rose-800 font-bold text-xs flex items-center gap-1">
                                            <i class="fa-solid fa-triangle-exclamation text-rose-600"></i> कामगाराने ₹${unpaidAmt} बिलाचा वाद नोंदवला आहे.
                                        </span>
                                        <span class="bg-rose-600 text-white font-black text-xs px-2.5 py-0.5 rounded-full shadow-xs">₹${unpaidAmt}</span>
                                    </div>
                                    <p class="text-[11px] text-slate-600">तक्रार: "${escapeHtml(data.disputeReason || 'कामाचे बिल भरलेले नाही')}"</p>
                                    <p class="text-[11px] text-slate-700 font-semibold">थकीत बिल भरल्याशिवाय नवीन सर्व्हिस बुक करता येणार नाही.</p>
                                    <div class="pt-1 flex flex-col gap-2">
                                        <button type="button" onclick="payUnpaidDisputeBill('${orderId}', ${unpaidAmt})" class="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 hover:from-emerald-700 hover:to-green-700 text-white font-black px-4 py-2.5 rounded-xl text-xs transition shadow-md cursor-pointer active:scale-95">
                                            <i class="fa-solid fa-credit-card"></i> <span>₹${unpaidAmt} त्वरित भरा (UPI / GPay / PhonePe)</span>
                                        </button>
                                        <a href="tel:7875160724" class="inline-flex items-center justify-center gap-1.5 bg-white border border-rose-200 text-rose-700 font-bold px-3 py-2 rounded-xl text-xs hover:bg-rose-50 transition">
                                            <i class="fa-solid fa-phone"></i> हेल्पलाइन कॉल (7875160724)
                                        </a>
                                    </div>
                                </div>
                            `;
                        }
                    } else {
                        badgeEl.className = "bg-red-100 text-red-700 text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1";
                        badgeTextEl.innerText = "Order Cancelled";
                        workerMobileEl.innerText = "Cancelled";
                        document.getElementById('finishedIcon').innerText = "❌";
                        document.getElementById('finishedTitle').innerText = "Order Was Cancelled";
                    }
                } 
                else {
                    stepsContainer.classList.remove('hidden');
                    completedMsgBox.classList.add('hidden');

                    // Cancellation Policy:
                    // Customer can cancel ONLY before worker is 'On The Way' (strictly 'Pending' or 'Accepted').
                    // Once worker is 'On The Way', 'Reached Location', or 'In Progress', cancellation is blocked.
                    const canCancelOrder = (data.status === 'Pending' || data.status === 'Accepted');
                    if (canCancelOrder) {
                        if (cancelContainer) cancelContainer.classList.remove('hidden');
                        if (cancelOrderBtn) cancelOrderBtn.classList.remove('hidden');
                        if (cancelNoticeText) cancelNoticeText.classList.add('hidden');
                        if (apkCancelContainer) apkCancelContainer.classList.remove('hidden');
                    } else {
                        if (apkCancelContainer) apkCancelContainer.classList.add('hidden');
                        if (cancelOrderBtn) cancelOrderBtn.classList.add('hidden');
                        if (cancelNoticeText) {
                            cancelNoticeText.classList.remove('hidden');
                            if (data.status === 'On The Way') {
                                cancelNoticeText.innerHTML = '<i class="fa-solid fa-motorcycle text-indigo-600 mr-1"></i> कारागीर प्रवासात (On The Way) असल्यामुळे आता ऑर्डर रद्द करता येणार नाही.';
                            } else if (data.status === 'Reached Location') {
                                cancelNoticeText.innerHTML = '<i class="fa-solid fa-location-dot text-purple-600 mr-1"></i> कारागीर पत्त्यावर पोहोचला असल्याने ऑर्डर रद्द करता येणार नाही.';
                            } else if (data.status === 'In Progress') {
                                cancelNoticeText.innerHTML = '<i class="fa-solid fa-person-digging text-emerald-600 mr-1"></i> काम चालू (In Progress) असल्यामुळे ऑर्डर रद्द करता येणार नाही.';
                            } else {
                                cancelNoticeText.innerHTML = '<i class="fa-solid fa-circle-info text-slate-600 mr-1"></i> या स्थितीत ऑर्डर रद्द करता येणार नाही.';
                            }
                        }
                        if (cancelContainer) cancelContainer.classList.remove('hidden');
                    }

                    document.getElementById('step1Dot').className = "w-6 h-6 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5";
                    document.getElementById('step2Dot').className = "w-6 h-6 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5";
                    document.getElementById('step3Dot').className = "w-6 h-6 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5";
                    document.getElementById('step4Dot').className = "w-6 h-6 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5";

                    if (data.status === 'Pending') {
                        badgeEl.className = "bg-amber-100 text-amber-700 text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1";
                        badgeTextEl.innerText = "Finding Worker";
                        workerMobileEl.innerText = "Finding Worker...";
                        document.getElementById('step1Dot').className = "w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5";
                    } 
                    else if (data.status === 'Accepted') {
                        badgeEl.className = "bg-blue-100 text-blue-700 text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1";
                        badgeTextEl.innerText = "Worker Accepted";
                        workerMobileEl.innerHTML = workerInfo;
                        document.getElementById('step1Dot').className = "w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5";
                        document.getElementById('step2Dot').className = "w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5";
                    } 
                    else if (data.status === 'On The Way') {
                        badgeEl.className = "bg-indigo-100 text-indigo-700 text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1";
                        badgeTextEl.innerText = "Worker On The Way";
                        workerMobileEl.innerHTML = workerInfo;
                        document.getElementById('step1Dot').className = "w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5";
                        document.getElementById('step2Dot').className = "w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5";
                        document.getElementById('step3Dot').className = "w-6 h-6 rounded-full bg-indigo-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5";
                    }
                    else if (data.status === 'Reached Location') {
                        badgeEl.className = "bg-purple-100 text-purple-700 text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1";
                        badgeTextEl.innerText = "कामगार पोहोचला (Start QR)";
                        workerMobileEl.innerHTML = workerInfo;
                        document.getElementById('step1Dot').className = "w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5";
                        document.getElementById('step2Dot').className = "w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5";
                        document.getElementById('step3Dot').className = "w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5";
                        document.getElementById('step4Dot').className = "w-6 h-6 rounded-full bg-purple-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 animate-pulse";
                    }
                    else if (data.status === 'In Progress') {
                        badgeEl.className = data.isWorkPaused
                            ? "bg-amber-100 text-amber-800 text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1"
                            : "bg-emerald-100 text-emerald-800 text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1";
                        badgeTextEl.innerText = data.isWorkPaused ? "काम पॉज आहे (सामान)" : "काम चालू आहे (₹३/मि.)";
                        workerMobileEl.innerHTML = workerInfo;
                        document.getElementById('step1Dot').className = "w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5";
                        document.getElementById('step2Dot').className = "w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5";
                        document.getElementById('step3Dot').className = "w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5";
                        document.getElementById('step4Dot').className = data.isWorkPaused
                            ? "w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5"
                            : "w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 animate-pulse";
                    }
                }

                // --- Pay-Per-Minute QR Code & Live Meter Dynamic Controller ---
                handleCustomerPayPerMinuteState(orderId, data);
                if (typeof updateCustomerOrderDetailsSummary === 'function') {
                    updateCustomerOrderDetailsSummary(orderId, data);
                }
            };

            database.ref("orders/" + orderId).on("value", (snapshot) => {
                _sdkSnapshotDelivered = true;
                handleSnapshotData(snapshot.val());
            });

            // Fast REST hydration for cold page loads / ?track= links before WebSocket settles
            try {
                fetch(`https://gharkam-6c879-default-rtdb.firebaseio.com/orders/${encodeURIComponent(orderId)}.json`)
                    .then((res) => (res && res.ok ? res.json() : null))
                    .then((restData) => {
                        if (!_sdkSnapshotDelivered && restData) {
                            handleSnapshotData(restData);
                        }
                    }).catch(() => {});
            } catch (e) {}
        }

        function cancelCurrentOrder() {
            if (!currentOrderId) {
                alert("सध्या कोणतीही सक्रिय ऑर्डर उपलब्ध नाही!");
                return;
            }

            database.ref("orders/" + currentOrderId).once("value", (snapshot) => {
                const data = snapshot.val();
                if (!data) return;

                if (data.status === 'On The Way') {
                    alert("❌ ऑर्डर रद्द करता येणार नाही! कारागीर तुमच्या पत्त्यावर येण्यासाठी निघाला आहे (Worker is On The Way).");
                    return;
                }
                if (data.status === 'Reached Location') {
                    alert("❌ ऑर्डर रद्द करता येणार नाही! कारागीर तुमच्या पत्त्यावर पोहोचला आहे (Worker Reached Location).");
                    return;
                }
                if (data.status === 'In Progress') {
                    alert("❌ ऑर्डर रद्द करता येणार नाही! काम सुरू आहे (Work is In Progress).");
                    return;
                }
                if (data.status === 'Completed') {
                    alert("❌ हे काम पूर्ण झाले आहे, त्यामुळे ऑर्डर रद्द करता येणार नाही.");
                    return;
                }
                if (data.status === 'Cancelled') {
                    alert("ही ऑर्डर आधीच रद्द झाली आहे.");
                    return;
                }

                // Customer can cancel strictly when status is 'Pending' or 'Accepted' (before 'On The Way')
                if (data.status === 'Pending' || data.status === 'Accepted') {
                    const confirmMsg = data.status === 'Accepted'
                        ? "कारागिराने हे काम स्वीकारले आहे (परंतु तो अजून निघालेला नाही).\nतुम्हाला नक्की ही ऑर्डर रद्द (Cancel) करायची आहे का?"
                        : "तुम्हाला नक्की ही ऑर्डर रद्द (Cancel) करायची आहे का?";

                    if (confirm(confirmMsg)) {
                        const updates = {
                            status: "Cancelled",
                            cancelledAt: firebase.database.ServerValue.TIMESTAMP,
                            cancelledBy: "customer",
                            cancelReason: "ग्राहक यांनी प्रवास सुरू होण्यापूर्वी ऑर्डर रद्द केली (Cancelled by Customer before travel)"
                        };

                        database.ref("orders/" + currentOrderId).update(updates).then(() => {
                            if (data.workerUid) {
                                database.ref("workers/" + data.workerUid + "/activeOrderId").transaction(
                                    activeOrderId => activeOrderId === currentOrderId ? null : activeOrderId
                                ).catch(() => {});
                            }
                            alert("तुमची ऑर्डर यशस्वीरीत्या रद्द (Cancelled) झाली आहे.");
                        }).catch((err) => {
                            console.error("Order cancellation failed:", err);
                            alert("ऑर्डर रद्द करताना अडचण आली, कृपया पुन्हा प्रयत्न करा.");
                        });
                    }
                } else {
                    alert("❌ या स्थितीत ऑर्डर रद्द करता येणार नाही.");
                }
            });
        }

        // Helper to retrieve logged-in customer mobile number
        function getLoggedInCustomerMobile() {
            if (window.customerProfile && window.customerProfile.mobile) {
                return String(window.customerProfile.mobile).replace(/\D/g, '').slice(-10);
            }
            if (typeof readCustomerSession === 'function') {
                const s = readCustomerSession();
                if (s && s.mobile) return String(s.mobile).replace(/\D/g, '').slice(-10);
            }
            const formMob = document.getElementById('customerMobile')?.value?.trim();
            if (formMob && formMob.length >= 10) return formMob.replace(/\D/g, '').slice(-10);
            const profMob = document.getElementById('profileMobile')?.value?.trim();
            if (profMob && profMob.length >= 10) return profMob.replace(/\D/g, '').slice(-10);

            try {
                const directMob = localStorage.getItem('gharmitra_customer_mobile') || localStorage.getItem('gharmitra_user_mobile');
                if (directMob && directMob.replace(/\D/g, '').length >= 10) {
                    return directMob.replace(/\D/g, '').slice(-10);
                }
            } catch(e) {}

            try {
                for (let i = 0; i < localStorage.length; i++) {
                    const key = localStorage.key(i);
                    if (key && (key.startsWith('gharmitra_user_customer_') || key.startsWith('gharmitra_user_') || key === 'current_user_session' || key === 'speedy_user_session')) {
                        const parsed = JSON.parse(localStorage.getItem(key));
                        if (parsed && parsed.mobile) {
                            return String(parsed.mobile).replace(/\D/g, '').slice(-10);
                        }
                    }
                }
            } catch(e) {}
            return '';
        }

        function isCustomerAppModeActive() {
            try {
                return document.documentElement.classList.contains('is-app-env') ||
                    document.body.classList.contains('is-mobile-app') ||
                    sessionStorage.getItem('gharmitra_is_app') === 'true' ||
                    new URLSearchParams(window.location.search).get('app') === 'true';
            } catch (e) {
                return false;
            }
        }
        window.isCustomerAppModeActive = isCustomerAppModeActive;

        function openMyOrdersModal() {
            const ordersView = document.getElementById('apkOrdersView');
            if (ordersView && isCustomerAppModeActive()) {
                customerNavTo('orders');
                return;
            }
            const modal = document.getElementById('myOrdersModal');
            if (!modal) return;
            modal.classList.remove('hidden');
            modal.classList.add('flex');

            const signedInMobile = getLoggedInCustomerMobile();
            const searchInput = document.getElementById('searchMobileInput');

            if (!signedInMobile || signedInMobile.length < 10) {
                if (searchInput) searchInput.value = "";
                const container = document.getElementById('desktopOrdersListContainer') || document.getElementById('ordersListContainer');
                if (container) {
                    container.innerHTML = '<p class="text-xs text-amber-700 bg-amber-50 p-4 rounded-xl text-center border border-amber-200">सुरक्षेसाठी कृपया आधी लॉगिन करा. तुम्ही फक्त तुमच्याच लॉगिन नंबरची ऑर्डर हिस्टरी पाहू शकता.</p>';
                }
                return;
            }

            if (searchInput) {
                searchInput.value = signedInMobile;
                searchInput.readOnly = true; // Strict lock
            }
            fetchCustomerOrders();
        }

        function closeMyOrdersModal() {
            const modal = document.getElementById('myOrdersModal');
            if (modal) {
                modal.classList.remove('flex');
                modal.classList.add('hidden');
            }
        }

        function fetchCustomerOrders() {
            const inputEl = document.getElementById('searchMobileInput');
            const container = document.getElementById('ordersListContainer');
            const desktopContainer = document.getElementById('desktopOrdersListContainer');
            const searchBtn = document.getElementById('searchOrdersBtn');

            const signedInMobile = getLoggedInCustomerMobile();
            if (!signedInMobile || signedInMobile.length !== 10) {
                const noLoginHtml = `
                    <div class="text-center py-12 px-4 bg-white rounded-2xl border border-slate-200 space-y-3 shadow-xs">
                        <div class="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto text-xl shadow-inner">
                            <i class="fa-solid fa-lock"></i>
                        </div>
                        <h3 class="font-bold text-slate-800 text-sm">Sign In Required</h3>
                        <p class="text-xs text-slate-500 max-w-xs mx-auto">Please sign in with your mobile number to view your active and past bookings history.</p>
                        <a href="index.html" class="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 px-5 rounded-xl shadow transition">
                            <i class="fa-solid fa-right-to-bracket"></i> Sign In / Register
                        </a>
                    </div>
                `;
                if (container) container.innerHTML = noLoginHtml;
                if (desktopContainer) desktopContainer.innerHTML = noLoginHtml;
                return;
            }

            // Strictly enforce logged-in user's mobile (disallow searching other users' numbers)
            const mobile = signedInMobile;
            if (inputEl) inputEl.value = mobile;

            if (searchBtn) {
                searchBtn.disabled = true;
                searchBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>Searching...</span>';
            }

            if (container) container.innerHTML = '<p class="text-xs text-slate-400 text-center py-8"><i class="fa-solid fa-spinner fa-spin mr-1"></i> ऑर्डर्स शोधत आहोत...</p>';
            if (desktopContainer) desktopContainer.innerHTML = '<p class="text-xs text-slate-400 text-center py-8"><i class="fa-solid fa-spinner fa-spin mr-1"></i> ऑर्डर्स शोधत आहोत...</p>';

            // Load orders and match by mobile
            database.ref("orders").once("value", (snapshot) => {
                if (searchBtn) {
                    searchBtn.disabled = false;
                    searchBtn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> <span>Search</span>';
                }

                const all = snapshot.val() || {};
                const matchedOrders = {};

                Object.keys(all).forEach(key => {
                    const ord = all[key];
                    if (!ord) return;
                    const ordMob = String(ord.customerMobile || ord.mobile || ord.customerPhone || '').replace(/\D/g, '').slice(-10);
                    if (ordMob === mobile) {
                        matchedOrders[key] = ord;
                    }
                });

                renderCustomerOrdersList(matchedOrders, mobile);

            }).catch(error => {
                console.error("Fetch Orders Error:", error);
                if (searchBtn) {
                    searchBtn.disabled = false;
                    searchBtn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> <span>Search</span>';
                }
                const errHtml = '<p class="text-xs text-red-500 text-center py-8">Unable to load orders: ' + escapeHtml(error.message) + '</p>';
                if (container) container.innerHTML = errHtml;
                if (desktopContainer) desktopContainer.innerHTML = errHtml;
            });
        }

        function renderCustomerOrdersList(orders, searchedMobile) {
            window._customerOrdersCache = orders || {};
            if (window.SpeedyHomeCallMasking && window.SpeedyHomeCallMasking.listenForIncomingCalls) {
                Object.entries(window._customerOrdersCache).forEach(([oid, o]) => {
                    if (o && ['Accepted', 'On The Way', 'Reached Location', 'In Progress'].includes(o.status)) {
                        window.SpeedyHomeCallMasking.listenForIncomingCalls(oid, 'customer');
                    }
                });
            }
            if (typeof populateApkBookAgainCard === 'function') {
                populateApkBookAgainCard(window._customerOrdersCache);
            }
            const container = document.getElementById('ordersListContainer');
            const desktopContainer = document.getElementById('desktopOrdersListContainer');
            if (!container && !desktopContainer) return;
            if (container) container.innerHTML = '';
            if (desktopContainer) desktopContainer.innerHTML = '';

            const keys = Object.keys(orders || {});
            if (keys.length === 0) {
                const emptyHtml = `
                    <div class="text-center py-8 px-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                        <div class="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto text-xl">
                            <i class="fa-solid fa-box-open"></i>
                        </div>
                        <p class="text-xs font-bold text-slate-700">No orders found for mobile ${escapeHtml(searchedMobile)}</p>
                        <p class="text-[11px] text-slate-500">You can book a new service appointment anytime.</p>
                        <button type="button" onclick="customerNavTo('home')" class="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2 px-4 rounded-xl transition cursor-pointer">
                            Book New Service
                        </button>
                    </div>
                `;
                if (container) container.innerHTML = emptyHtml;
                if (desktopContainer) desktopContainer.innerHTML = emptyHtml;
                return;
            }

            // Separate active and past orders
            const activeOrders = [];
            const pastOrders = [];

            const ACTIVE_ORDER_STATUSES = ['Pending', 'Accepted', 'On The Way', 'Reached Location', 'In Progress'];

            // Sort newest first
            keys.sort((a, b) => (orders[b].timestamp || 0) - (orders[a].timestamp || 0)).forEach(orderId => {
                const order = orders[orderId];
                if (ACTIVE_ORDER_STATUSES.includes(order.status)) {
                    activeOrders.push({ id: orderId, data: order });
                } else {
                    pastOrders.push({ id: orderId, data: order });
                }
            });

            // 1. Render Active Orders (if any)
            if (activeOrders.length > 0) {
                const activeHeader = document.createElement('div');
                activeHeader.className = "flex items-center gap-2 pt-1 pb-1";
                activeHeader.innerHTML = `
                    <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                    <h4 class="text-xs font-black text-slate-800 uppercase tracking-wider">Active & Live Orders (${activeOrders.length})</h4>
                `;
                if (container) container.appendChild(activeHeader);
                if (desktopContainer) desktopContainer.appendChild(activeHeader.cloneNode(true));

                activeOrders.forEach(({ id: orderId, data: order }) => {
                    let badgeClass = "bg-amber-100 text-amber-800 border-amber-300";
                    let statusLabel = "Pending (कारागीर शोधत आहे)";
                    if (order.status === 'Accepted') {
                        badgeClass = "bg-blue-100 text-blue-800 border-blue-300";
                        statusLabel = "Worker Accepted";
                    } else if (order.status === 'On The Way') {
                        badgeClass = "bg-indigo-100 text-indigo-800 border-indigo-300";
                        statusLabel = "On The Way (येत आहे)";
                    } else if (order.status === 'Reached Location') {
                        badgeClass = "bg-purple-100 text-purple-800 border-purple-300 animate-pulse";
                        statusLabel = "कामगार पोहोचला (Scan QR / PIN)";
                    } else if (order.status === 'In Progress') {
                        badgeClass = "bg-emerald-100 text-emerald-800 border-emerald-300 animate-pulse";
                        statusLabel = order.isWorkPaused ? "काम पॉज आहे" : "काम चालू आहे (In Progress)";
                    }

                    const effectivePin = String(order.startOtp || '1234').trim();
                    const startToken = `gharmitra:start:${orderId}:${effectivePin}`;
                    const isReached = order.status === 'Reached Location';
                    const isInProgress = order.status === 'In Progress';

                    const card = document.createElement('div');
                    card.className = isReached
                        ? "bg-gradient-to-br from-purple-50 via-white to-indigo-50 border-2 border-purple-400 p-4 rounded-2xl space-y-3 text-xs shadow-md"
                        : "bg-gradient-to-br from-white to-blue-50/40 border-2 border-blue-300 p-4 rounded-2xl space-y-3 text-xs shadow-sm hover:shadow-md transition";
                    card.innerHTML = `
                        <div class="flex items-center justify-between gap-2 border-b pb-2 ${isReached ? 'border-purple-200' : 'border-blue-100'}">
                            <span class="font-black text-slate-900 text-sm flex items-center gap-1.5">
                                <i class="fa-solid fa-wrench text-blue-600"></i> ${escapeHtml(order.service || 'Service')}
                            </span>
                            <span class="px-2.5 py-1 rounded-full font-bold text-[10px] border ${badgeClass}">
                                ${statusLabel}
                            </span>
                        </div>
                        <div class="grid grid-cols-2 gap-2 text-slate-600">
                            <p><strong>Order ID:</strong> <span class="font-mono font-bold text-slate-800">#${orderId.slice(-6).toUpperCase()}</span></p>
                            <p><strong>Budget:</strong> <span class="text-emerald-700 font-extrabold">${escapeHtml(order.budget || '-')}</span></p>
                            <p><strong>Date & Time:</strong> ${escapeHtml(order.date || '-')} (${escapeHtml(order.time || '-')})</p>
                            <p><strong>Location:</strong> ${escapeHtml(order.area || '-')}</p>
                            ${order.workerName ? `<p class="col-span-2 text-indigo-700 font-bold"><i class="fa-solid fa-helmet-safety mr-1"></i> Worker: ${escapeHtml(order.workerName)}</p>` : ''}
                        </div>
                        ${isReached ? `
                            <div class="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-2xl p-3.5 text-center space-y-2.5 shadow-inner border border-indigo-400/40">
                                <p class="text-[11px] font-bold text-indigo-100">📍 कामगार पोहोचला आहे — काम सुरू करण्यासाठी हा QR स्कॅन करू द्या किंवा हा ४-अंकी PIN सांगा:</p>
                                <div class="bg-white p-2.5 rounded-xl inline-block mx-auto shadow">
                                    <div class="order-qr-box flex items-center justify-center min-w-[140px] min-h-[140px]" data-qr-text="${escapeHtml(startToken)}"></div>
                                </div>
                                <div class="bg-white/10 rounded-xl p-2 flex items-center justify-between px-3">
                                    <span class="text-[11px] font-bold text-indigo-200"><i class="fa-solid fa-key text-amber-300 mr-1"></i> Start PIN:</span>
                                    <span class="font-mono font-black text-xl tracking-widest text-emerald-400">${escapeHtml(effectivePin)}</span>
                                </div>
                            </div>
                        ` : !isInProgress ? `
                            <div class="bg-amber-50 border border-amber-200 rounded-xl p-2.5 flex items-center justify-between">
                                <span class="text-[11px] font-bold text-amber-900"><i class="fa-solid fa-shield-halved text-amber-600 mr-1"></i> Start OTP PIN:</span>
                                <span class="font-mono font-black text-sm tracking-widest bg-white px-2.5 py-1 rounded-lg border border-amber-300 text-amber-900">${escapeHtml(effectivePin)}</span>
                            </div>
                        ` : `
                            <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 text-[11px] text-emerald-900 space-y-1">
                                <div class="font-bold flex items-center justify-between">
                                    <span><i class="fa-solid fa-stopwatch mr-1"></i> काम सुरू आहे (₹३/मि. मीटर चालू)</span>
                                    ${order.workStartedAt ? `<span class="font-mono text-[10px] bg-white px-2 py-0.5 rounded border border-emerald-200">${Math.max(1, Math.ceil((Date.now() - Number(order.workStartedAt)) / 60000))} मि. पासून</span>` : ''}
                                </div>
                                ${order.isWorkPaused && order.resumeOtpRequested && order.resumeOtp ? `
                                    <div class="bg-amber-50 border-2 border-amber-400 rounded-lg px-2.5 py-1.5 flex items-center justify-between animate-pulse">
                                        <span class="text-[10px] font-bold text-amber-900"><i class="fa-solid fa-play text-amber-600 mr-1"></i> पुन्हा सुरू OTP:</span>
                                        <span class="font-mono font-black text-sm tracking-widest text-orange-700">${escapeHtml(String(order.resumeOtp))}</span>
                                    </div>
                                ` : ''}
                                ${order.completionOtp ? `
                                    <div class="bg-white border border-emerald-300 rounded-lg px-2.5 py-1.5 flex items-center justify-between">
                                        <span class="text-[10px] font-bold text-emerald-900"><i class="fa-solid fa-key text-amber-500 mr-1"></i> काम पूर्ण OTP:</span>
                                        <span class="font-mono font-black text-sm tracking-widest text-emerald-700">${escapeHtml(String(order.completionOtp))}</span>
                                    </div>
                                ` : ''}
                                ${(Number(order.materialCost || 0) > 0 || (order.materialItems && String(order.materialItems).trim())) ? `
                                    <div class="text-[10px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1">
                                        🛍️ साहित्य: <strong>${escapeHtml(order.materialItems || 'साहित्य')}</strong> (₹${Number(order.materialCost || 0)})
                                    </div>
                                ` : ''}
                            </div>
                        `}
                        <button type="button" onclick="trackSelectedOrder('${orderId}')" class="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 text-white font-extrabold py-2.5 px-4 rounded-xl text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer">
                            <i class="fa-solid fa-location-crosshairs text-amber-300"></i>
                            <span>${isReached ? 'QR कोड व Live Status स्क्रीनवर पहा' : 'Live Tracking व स्टेटस पहा'}</span>
                        </button>
                    `;
                    if (container) container.appendChild(card);
                    if (desktopContainer) desktopContainer.appendChild(card.cloneNode(true));
                });

                // Render QR codes into every .order-qr-box (works in both Desktop Modal & APK List)
                document.querySelectorAll('.order-qr-box').forEach((qrEl) => {
                    const qrText = qrEl.getAttribute('data-qr-text');
                    if (!qrText) return;
                    qrEl.innerHTML = '';
                    if (typeof QRCode !== 'undefined') {
                        try {
                            new QRCode(qrEl, {
                                text: qrText,
                                width: 140,
                                height: 140,
                                colorDark: "#0f172a",
                                colorLight: "#ffffff",
                                correctLevel: QRCode.CorrectLevel.M
                            });
                            return;
                        } catch (e) {}
                    }
                    const img = document.createElement('img');
                    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(qrText)}`;
                    img.alt = 'Work Start QR Code';
                    img.className = 'w-36 h-36 mx-auto rounded-lg';
                    qrEl.appendChild(img);
                });

                // Auto-attach live tracker to top active order if not already tracking
                if (!currentOrderId && activeOrders[0] && typeof trackLiveStatus === 'function') {
                    trackLiveStatus(activeOrders[0].id);
                }
            }

            // 2. Render Past Orders (if any)
            if (pastOrders.length > 0) {
                const pastHeader = document.createElement('div');
                pastHeader.className = "flex items-center gap-2 pt-3 pb-1";
                pastHeader.innerHTML = `
                    <i class="fa-solid fa-history text-slate-400"></i>
                    <h4 class="text-xs font-bold text-slate-600 uppercase tracking-wider">Past Orders (${pastOrders.length})</h4>
                `;
                if (container) container.appendChild(pastHeader);
                if (desktopContainer) desktopContainer.appendChild(pastHeader.cloneNode(true));

                pastOrders.forEach(({ id: orderId, data: order }) => {
                    const isDisputed = (order.status === 'Payment Dispute' || order.isPaymentDisputed) && !order.isDisputeResolved && order.paymentStatus !== 'Paid';
                    const isCompleted = order.status === 'Completed';
                    let badgeClass = isCompleted ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-red-50 text-red-700 border-red-200";
                    let statusText = isCompleted ? "Completed" : (order.status === 'Cancelled' ? "Cancelled" : escapeHtml(order.status || "Cancelled"));
                    if (isDisputed) {
                        badgeClass = "bg-rose-100 text-rose-800 border-rose-300 font-black animate-pulse";
                        statusText = "Payment Due";
                    }

                    const card = document.createElement('div');
                    card.className = isDisputed
                        ? "bg-rose-50/70 border-2 border-rose-300 p-3.5 rounded-2xl space-y-2 text-xs hover:border-rose-400 transition"
                        : "bg-slate-50 border border-slate-200 p-3.5 rounded-2xl space-y-2 text-xs hover:border-slate-300 transition";
                    card.innerHTML = `
                        <div class="flex items-center justify-between border-b pb-2 ${isDisputed ? 'border-rose-200' : 'border-slate-200'}">
                            <span class="font-bold text-slate-800"><i class="fa-solid fa-wrench text-slate-500"></i> ${escapeHtml(order.service || 'Service')}</span>
                            <span class="px-2 py-0.5 rounded-full font-bold text-[10px] border ${badgeClass}">${statusText}</span>
                        </div>
                        <div class="grid grid-cols-2 gap-1.5 text-slate-600">
                            <p><strong>Order ID:</strong> <span class="font-mono">#${orderId.slice(-6).toUpperCase()}</span></p>
                            <p><strong>Bill:</strong> <span class="font-bold ${isDisputed ? 'text-rose-600' : 'text-emerald-600'}">${order.finalAmount ? '₹' + order.finalAmount : escapeHtml(order.budget || '-')}</span></p>
                            <p><strong>Date &amp; Time:</strong> ${escapeHtml(order.date || '-')} ${order.time ? '(' + escapeHtml(order.time) + ')' : ''}</p>
                            <p><strong>Location:</strong> ${escapeHtml(order.area || '-')}</p>
                            ${(isCompleted || isDisputed) ? `
                                <p><strong>⏱️ कामाचा वेळ:</strong> ${order.totalWorkMinutes ? order.totalWorkMinutes + ' मिनिटे' : (order.workStartedAt && order.completedAt ? Math.max(1, Math.ceil((Number(order.completedAt) - Number(order.workStartedAt)) / 60000)) + ' मिनिटे' : '-')}</p>
                                <p><strong>🛍️ साहित्य:</strong> ${(Number(order.materialCost || 0) > 0 || (order.materialItems && String(order.materialItems).trim())) ? `${escapeHtml(order.materialItems || 'साहित्य')} (₹${Number(order.materialCost || 0)})` : 'नाही (₹0)'}</p>
                            ` : ''}
                        </div>
                        ${isDisputed ? `
                        <div class="bg-white border border-rose-200 rounded-xl p-2.5 space-y-1 text-slate-800">
                            <p class="text-rose-700 font-bold flex items-center gap-1">
                                <i class="fa-solid fa-triangle-exclamation text-rose-600"></i> Unpaid Balance: ₹${order.unpaidAmount || order.finalAmount || order.orderAmount || 500}
                            </p>
                            <p class="text-[11px] text-slate-600 font-semibold italic">Reason: "${escapeHtml(order.disputeReason || 'Payment pending for completed service')}"</p>
                            <div class="pt-1 flex flex-wrap gap-2">
                                <button type="button" onclick="payUnpaidDisputeBill('${orderId}', ${order.unpaidAmount || order.finalAmount || order.orderAmount || 160})" class="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-black px-3 py-1.5 rounded-lg text-[11px] inline-flex items-center gap-1 shadow-xs cursor-pointer active:scale-95">
                                    <i class="fa-solid fa-credit-card"></i> <span>Pay ₹${order.unpaidAmount || order.finalAmount || order.orderAmount || 160} Now</span>
                                </button>
                                <a href="tel:7875160724" class="bg-rose-600 hover:bg-rose-700 text-white font-bold px-3 py-1.5 rounded-lg text-[11px] inline-flex items-center gap-1 shadow-xs">
                                    <i class="fa-solid fa-phone"></i> Call Support (7875160724)
                                </a>
                            </div>
                        </div>
                        ` : ''}
                        <div class="flex items-center justify-end gap-2 pt-1 border-t ${isDisputed ? 'border-rose-200' : 'border-slate-200'}">
                            ${isCompleted && !order.isRated ? `
                                <button onclick="openOrderRating('${orderId}')" class="bg-amber-500 hover:bg-amber-600 text-white font-bold py-1 px-3 rounded-lg text-[11px] transition flex items-center gap-1 shadow-sm">
                                    <i class="fa-solid fa-star text-[10px]"></i> Rate Worker
                                </button>
                            ` : ''}
                            ${isCompleted ? `
                                <button type="button" onclick="openCustomerOrderInvoice('${orderId}')" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-1 px-3 rounded-lg text-[11px] transition cursor-pointer">
                                    🧾 बिल / PDF
                                </button>
                            ` : ''}
                            <button type="button" onclick="rebookCustomerOrder('${orderId}')" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-1 px-3 rounded-lg text-[11px] transition cursor-pointer">
                                🔄 पुन्हा बुक करा
                            </button>
                            <button onclick="trackSelectedOrder('${orderId}')" class="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-1 px-3 rounded-lg text-[11px] transition">
                                View Details
                            </button>
                        </div>
                    `;
                    if (container) container.appendChild(card);
                    if (desktopContainer) desktopContainer.appendChild(card.cloneNode(true));
                });
            }
        }

        function trackSelectedOrder(orderId) {
            if (typeof closeMyOrdersModal === 'function') closeMyOrdersModal();
            if (typeof isCustomerAppModeActive === 'function' && isCustomerAppModeActive()) {
                customerNavTo('home');
            }
            trackLiveStatus(orderId);
            setTimeout(() => {
                const isApp = typeof isCustomerAppModeActive === 'function' && isCustomerAppModeActive();
                const qrCard = document.getElementById(isApp ? 'apkWorkStartQrCard' : 'customerWorkStartQrCard');
                const meterCard = document.getElementById(isApp ? 'apkLiveWorkMeterCard' : 'customerLiveWorkMeterCard');
                const summaryCard = document.getElementById(isApp ? 'apkCustomerLiveStatusCard' : 'customerLiveStatusColumn');
                const target = (qrCard && !qrCard.classList.contains('hidden'))
                    ? qrCard
                    : ((meterCard && !meterCard.classList.contains('hidden'))
                        ? meterCard
                        : (summaryCard || document.getElementById('stepsTrackerContainer')));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 150);
        }
        window.trackSelectedOrder = trackSelectedOrder;

        // Bottom Nav bar handler (Dedicated Full-Page Screens: Home, Bookings, Money, Profile)
        function customerNavTo(target) {
            document.querySelectorAll('.bottom-nav-item').forEach(btn => btn.classList.remove('active'));
            const header = document.getElementById('apkCustomerHeader');
            const homeView = document.getElementById('apkHomeView');
            const ordersView = document.getElementById('apkOrdersView');
            const moneyView = document.getElementById('apkMoneyView');
            const profileScreen = document.getElementById('apkDedicatedProfileScreen');

            if (typeof closeQuickBookingSheet === 'function') closeQuickBookingSheet();
            if (typeof closeProfileModal === 'function') closeProfileModal();
            if (typeof closeCustomerWalletModal === 'function') closeCustomerWalletModal();
            if (typeof closeMyOrdersModal === 'function') closeMyOrdersModal();
            if (typeof closeCustomerSupportModal === 'function') closeCustomerSupportModal();

            if (target === 'home') {
                document.getElementById('cNavHome')?.classList.add('active');
                if (ordersView) ordersView.classList.add('hidden');
                if (moneyView) moneyView.classList.add('hidden');
                if (profileScreen) profileScreen.classList.add('hidden');
                if (header) header.classList.remove('hidden');
                if (homeView) homeView.classList.remove('hidden');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else if (target === 'orders') {
                document.getElementById('cNavOrders')?.classList.add('active');
                if (homeView) homeView.classList.add('hidden');
                if (moneyView) moneyView.classList.add('hidden');
                if (profileScreen) profileScreen.classList.add('hidden');
                if (header) header.classList.add('hidden');
                if (ordersView) ordersView.classList.remove('hidden');
                fetchCustomerOrders();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else if (target === 'money') {
                document.getElementById('cNavMoney')?.classList.add('active');
                if (homeView) homeView.classList.add('hidden');
                if (ordersView) ordersView.classList.add('hidden');
                if (profileScreen) profileScreen.classList.add('hidden');
                if (header) header.classList.add('hidden');
                if (moneyView) moneyView.classList.remove('hidden');
                if (typeof initCustomerWalletAndVip === 'function') initCustomerWalletAndVip();
                if (typeof updateCustomerVipStampsUI === 'function') updateCustomerVipStampsUI();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else if (target === 'profile') {
                if (typeof openApkProfileView === 'function') openApkProfileView();
            } else if (target === 'help') {
                if (typeof openAiCareSupportModal === 'function') openAiCareSupportModal('customer');
                else if (typeof openCustomerSupportModal === 'function') openCustomerSupportModal();
            }
        }

        // ==========================================
        // PRONTO-STYLE APK MOBILE APP CONTROLLER
        // ==========================================
        function quickSelectApkCatalogService(serviceName, defaultBudget) {
            const select = document.getElementById('apkServiceSelect');
            if (select) {
                let matched = false;
                for (let i = 0; i < select.options.length; i++) {
                    const opt = select.options[i];
                    if (opt.value.toLowerCase().includes(serviceName.toLowerCase()) ||
                        opt.text.toLowerCase().includes(serviceName.toLowerCase()) ||
                        serviceName.toLowerCase().includes(opt.value.toLowerCase())) {
                        select.selectedIndex = i;
                        matched = true;
                        break;
                    }
                }
                if (!matched && select.options.length > 0) {
                    for (let i = 0; i < select.options.length; i++) {
                        if (select.options[i].value === serviceName) {
                            select.selectedIndex = i;
                            break;
                        }
                    }
                }
            }
            if (defaultBudget) {
                const budgetInput = document.getElementById('apkBudgetInput');
                if (budgetInput) budgetInput.value = defaultBudget;
            }
            const titleEl = document.getElementById('apkSheetTitle');
            if (titleEl) {
                titleEl.innerText = `Book ${serviceName}`;
            }
            if (typeof openApkServiceDetailSheet === 'function') {
                openApkServiceDetailSheet(serviceName, defaultBudget);
            } else {
                openQuickBookingSheet();
            }
        }

        function openQuickBookingSheet(mode) {
            const sheet = document.getElementById('apkQuickBookingSheet');
            if (!sheet) return;
            sheet.classList.remove('hidden');
            sheet.classList.add('flex');

            const dateInput = document.getElementById('apkBookingDate');
            const timeInput = document.getElementById('apkBookingTime');
            const now = new Date();

            setTimeout(() => { if (typeof recalculateBookingCheckoutBill === 'function') recalculateBookingCheckoutBill(); }, 50);
            if (mode === 'instant') {
                const titleEl = document.getElementById('apkSheetTitle');
                if (titleEl) titleEl.innerText = '⚡ Instant Service Booking (5-10 min)';
                if (dateInput) {
                    const y = now.getFullYear();
                    const m = String(now.getMonth() + 1).padStart(2, '0');
                    const d = String(now.getDate()).padStart(2, '0');
                    dateInput.value = `${y}-${m}-${d}`;
                }
                if (timeInput) {
                    const hh = String(now.getHours()).padStart(2, '0');
                    const mm = String(now.getMinutes()).padStart(2, '0');
                    timeInput.value = `${hh}:${mm}`;
                }
            } else if (mode === 'scheduled') {
                const titleEl = document.getElementById('apkSheetTitle');
                if (titleEl) titleEl.innerText = '📅 Scheduled Service Booking';
                if (dateInput && !dateInput.value) {
                    const y = now.getFullYear();
                    const m = String(now.getMonth() + 1).padStart(2, '0');
                    const d = String(now.getDate()).padStart(2, '0');
                    dateInput.value = `${y}-${m}-${d}`;
                }
            }
        }

        function closeQuickBookingSheet() {
            const sheet = document.getElementById('apkQuickBookingSheet');
            if (!sheet) return;
            sheet.classList.remove('flex');
            sheet.classList.add('hidden');
        }

        function filterApkCatalog(category, btn) {
            document.querySelectorAll('.apk-filter-pill').forEach(p => {
                p.classList.remove('active', 'bg-[#0b5f3a]', 'text-white');
                p.classList.add('bg-white', 'text-slate-700', 'border', 'border-slate-200');
            });
            if (btn) {
                btn.classList.add('active', 'bg-[#0b5f3a]', 'text-white');
                btn.classList.remove('bg-white', 'text-slate-700', 'border', 'border-slate-200');
            }

            const cards = document.querySelectorAll('.apk-catalog-card');
            cards.forEach(card => {
                const cats = (card.getAttribute('data-category') || '').toLowerCase();
                if (category === 'all' || cats.includes(category.toLowerCase())) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
            window._apkActiveProCategory = category || 'all';
            if (typeof renderApkProfessionalsList === 'function') {
                renderApkProfessionalsList();
            }
        }

        function openApkProfileView() {
            document.querySelectorAll('.bottom-nav-item').forEach(btn => btn.classList.remove('active'));
            const header = document.getElementById('apkCustomerHeader');
            const homeView = document.getElementById('apkHomeView');
            const ordersView = document.getElementById('apkOrdersView');
            const moneyView = document.getElementById('apkMoneyView');
            const profileScreen = document.getElementById('apkDedicatedProfileScreen');

            if (header) header.classList.add('hidden');
            if (homeView) homeView.classList.add('hidden');
            if (ordersView) ordersView.classList.add('hidden');
            if (moneyView) moneyView.classList.add('hidden');
            if (profileScreen) profileScreen.classList.remove('hidden');

            const sess = typeof readCustomerSession === 'function' ? readCustomerSession() : null;
            const name = (sess && (sess.fullName || sess.name)) || localStorage.getItem('gharmitra_user_name') || 'SpeedyHome User';
            const mobile = (sess && sess.mobile) || localStorage.getItem('gharmitra_user_mobile') || '';
            const addr = (sess && sess.address) || localStorage.getItem('gharmitra_saved_address') || 'Pune, Maharashtra';

            const nameEl = document.getElementById('apkProfileNameDisplay');
            const mobileEl = document.getElementById('apkProfileMobileDisplay');
            const addrEl = document.getElementById('apkProfileAddressDisplay');
            const avatarLetter = document.getElementById('apkProfileAvatarLetter');
            const walletBalEl = document.getElementById('apkProfileWalletBal');

            if (nameEl) nameEl.innerText = name;
            if (mobileEl) mobileEl.innerText = mobile ? (mobile.startsWith('+91') ? mobile : '+91 ' + mobile) : '+91 7875160724';
            if (addrEl) addrEl.innerText = addr;
            const initCh = name ? name.trim().charAt(0).toUpperCase() : 'U';
            if (typeof renderCustomerHeaderAndProfileAvatar === 'function') {
                renderCustomerHeaderAndProfileAvatar(initCh);
            } else if (avatarLetter && name) {
                avatarLetter.innerText = initCh;
            }
            if (walletBalEl) walletBalEl.innerText = (typeof customerWalletBalance !== 'undefined' ? customerWalletBalance : 0).toLocaleString('en-IN');

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function closeApkProfileView() {
            customerNavTo('home');
        }

        function openApkAddressSelectorModal() {
            const modal = document.getElementById('apkAddressSelectorModal');
            if (!modal) return;
            const curArea = document.getElementById('apkAreaSelect')?.value || 'Dhankawadi';
            const curAddr = document.getElementById('apkCustomerAddress')?.value || '';
            const modalArea = document.getElementById('apkModalAreaSelect');
            const modalAddr = document.getElementById('apkModalAddressInput');
            if (modalArea) modalArea.value = curArea;
            if (modalAddr) modalAddr.value = curAddr;
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeApkAddressSelectorModal() {
            const modal = document.getElementById('apkAddressSelectorModal');
            if (!modal) return;
            modal.classList.remove('flex');
            modal.classList.add('hidden');
        }

        function syncApkAreaSelection(val) {
            const apkArea = document.getElementById('apkAreaSelect');
            if (apkArea) apkArea.value = val;
        }

        function saveApkModalAddress() {
            const modalArea = document.getElementById('apkModalAreaSelect');
            const modalAddr = document.getElementById('apkModalAddressInput');
            const apkArea = document.getElementById('apkAreaSelect');
            const apkAddr = document.getElementById('apkCustomerAddress');
            const headerAddr = document.getElementById('apkHeaderAddressText');
            const profAddr = document.getElementById('apkProfileAddressDisplay');

            if (modalArea && apkArea) apkArea.value = modalArea.value;
            if (modalAddr && apkAddr) apkAddr.value = modalAddr.value.trim();

            const finalAddr = (modalAddr && modalAddr.value.trim()) || (modalArea ? modalArea.value + ', Pune' : 'Pune');
            if (headerAddr) {
                headerAddr.innerText = finalAddr.length > 32 ? finalAddr.substring(0, 30) + '...' : finalAddr;
            }
            if (profAddr) profAddr.innerText = finalAddr;

            try {
                if (modalAddr && modalAddr.value.trim()) localStorage.setItem('gharmitra_saved_address', modalAddr.value.trim());
                if (modalArea && modalArea.value) localStorage.setItem('gharmitra_saved_area', modalArea.value);
            } catch(e) {}

            closeApkAddressSelectorModal();
        }

        function shareReferralCode() {
            const text = "स्पीडीहोम ॲपवरून कोणतीही घरगुती सेवा (प्लंबिंग, इलेक्ट्रिक, सफाई) फक्त ₹३/मिनिटात बुक करा! पहिल्या बुकिंगवर ₹१०० कॅशबॅक: https://speedyhome.online";
            if (navigator.share) {
                navigator.share({
                    title: 'SpeedyHome Home Services',
                    text: text,
                    url: 'https://speedyhome.online'
                }).catch(() => {});
            } else {
                window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
            }
        }

        function showAboutInfoModal() {
            alert("SpeedyHome (स्पीडीहोम) - पुणे शहरातील अग्रगण्य जलद घरगुती सेवा प्लॅटफॉर्म. प्लंबिंग, इलेक्ट्रिशियन, क्लिनिंग आणि सर्व प्रकारच्या घरगुती कामांसाठी ५-१० मिनिटांत अनुभवी कारागीर.");
        }

        function showTermsInfoModal() {
            alert("नियम व अटी (Terms of Service):\n१. कामाचे बिलिंग डिजिटल टायमरवर अचूक वेळेनुसार (₹३/मि.) होते.\n२. काम समाधानकारक न झाल्यास ७ दिवसांत मोफत रिव्हिजिट.\n३. ऑन द वे स्टेटस नंतर ऑर्डर रद्द करता येत नाही.");
        }

        function showPrivacyInfoModal() {
            alert("गोपनीयता धोरण (Privacy Policy):\nतुमचा फोन नंबर व पत्ता सुरक्षित ठेवला जातो आणि केवळ नियुक्त कारागिराशी काम पूर्ण करण्यासाठी जोडला जातो.");
        }

        function handleApkSignOut() {
            if (confirm("तुम्हाला नक्की साइन आउट (Logout) करायचे आहे का?")) {
                try {
                    localStorage.removeItem('speedy_user_session');
                    localStorage.removeItem('current_user_session');
                    localStorage.removeItem('gharmitra_current_order_id');
                    localStorage.removeItem('gharmitra_auth_token');
                    if (window.firebase && window.firebase.auth) {
                        window.firebase.auth().signOut().catch(() => {});
                    }
                } catch(e) {}
                window.location.href = "index.html?logout=true";
            }
        }

        function customerLogout() {
            handleApkSignOut();
        }
        window.customerLogout = customerLogout;

        window.openMyOrdersModal = openMyOrdersModal;
        window.closeMyOrdersModal = closeMyOrdersModal;
        window.fetchCustomerOrders = fetchCustomerOrders;
        window.trackSelectedOrder = trackSelectedOrder;
        window.customerNavTo = customerNavTo;
        window.trackLiveStatus = trackLiveStatus;
        window.setLiveStatusVisible = setLiveStatusVisible;
        window.closeLiveStatusView = closeLiveStatusView;
        window.initCustomerOrderState = initCustomerOrderState;
        window.detectCustomerExactLocation = detectCustomerExactLocation;
        window.handleAddressChange = handleAddressChange;
        window.focusAddressForEdit = focusAddressForEdit;
        window.populateSavedAddress = populateSavedAddress;
        window.renderGpsLocationBadge = renderGpsLocationBadge;
        window.initCustomerPinMap = initCustomerPinMap;
        window.updateCustomerPinMapLocation = updateCustomerPinMapLocation;
        window.setupAreaSelectMapSync = setupAreaSelectMapSync;

        window.quickSelectApkCatalogService = quickSelectApkCatalogService;
        window.openQuickBookingSheet = openQuickBookingSheet;
        window.closeQuickBookingSheet = closeQuickBookingSheet;
        window.filterApkCatalog = filterApkCatalog;
        window.openApkProfileView = openApkProfileView;
        window.closeApkProfileView = closeApkProfileView;
        window.openApkAddressSelectorModal = openApkAddressSelectorModal;
        window.closeApkAddressSelectorModal = closeApkAddressSelectorModal;
        window.syncApkAreaSelection = syncApkAreaSelection;
        window.saveApkModalAddress = saveApkModalAddress;
        window.shareReferralCode = shareReferralCode;
        window.showAboutInfoModal = showAboutInfoModal;
        window.showTermsInfoModal = showTermsInfoModal;
        window.showPrivacyInfoModal = showPrivacyInfoModal;
        window.handleApkSignOut = handleApkSignOut;


// =========================================================
// Society Maintenance Pass (Society Bulk Pass / AMC) Modal
// =========================================================
function openSocietyPassModal() {
    const modal = document.getElementById('societyPassModal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
}

function closeSocietyPassModal() {
    const modal = document.getElementById('societyPassModal');
    if (modal) {
        modal.classList.remove('flex');
        modal.classList.add('hidden');
    }
}

function selectSocietyPassPlan(planType) {
    const planSelect = document.getElementById('socSelectedPlan');
    if (!planSelect) return;
    if (planType === 'Silver') {
        planSelect.value = "Silver Pass (20-50 Flats) - ₹4,999/mo";
    } else if (planType === 'Gold') {
        planSelect.value = "Gold Pass (50-120 Flats) - ₹8,999/mo";
    } else if (planType === 'Platinum') {
        planSelect.value = "Platinum Custom AMC (120+ Flats)";
    }
    planSelect.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function handleSocietyPassSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('socSubmitBtn');
    const msgEl = document.getElementById('socStatusMsg');
    const socName = (document.getElementById('socName')?.value || '').trim();
    const socArea = document.getElementById('socArea')?.value || '';
    const socFlats = parseInt(document.getElementById('socFlats')?.value || '0', 10);
    const socContactName = (document.getElementById('socContactName')?.value || '').trim();
    const socContactMobile = (document.getElementById('socContactMobile')?.value || '').trim();
    const socSelectedPlan = document.getElementById('socSelectedPlan')?.value || '';

    if (!socName || !socContactName || !socContactMobile || socContactMobile.length !== 10) {
        alert("कृपया सर्व माहिती अचूक भरा (१० अंकी मोबाईल नंबर आवश्यक).");
        return;
    }

    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> अर्ज सादर होत आहे...';
    }

    try {
        const newRef = database.ref('societyPassEnquiries').push();
        const payload = {
            societyName: socName,
            area: socArea,
            flats: socFlats,
            contactName: socContactName,
            contactMobile: socContactMobile,
            plan: socSelectedPlan,
            status: 'New',
            timestamp: firebase.database.ServerValue.TIMESTAMP
        };
        await newRef.set(payload);

        if (msgEl) {
            msgEl.className = "text-xs font-semibold p-3 rounded-xl text-center bg-emerald-50 text-emerald-800 border border-emerald-200";
            msgEl.innerHTML = "🎉 अभिनंदन! आपला सोसायटी पास अर्ज यशस्वीरीत्या नोंदवला गेला आहे. आमची टीम लवकरच आपल्याशी संपर्क करेल.";
            msgEl.classList.remove('hidden');
        }

        const waAdminMsg = "नमस्कार स्पीडीहोम! आम्ही आमच्या सोसायटीसाठी सोसायटी मेंटेनन्स पास (Society Bulk Pass) मध्ये स्वारस्य दाखवत आहोत.\n\n🏢 *सोसायटी:* " + encodeURIComponent(socName) + "\n📍 *परिसर:* " + encodeURIComponent(socArea) + "\n🏘️ *एकूण फ्लॅट्स:* " + socFlats + "\n👤 *संपर्क व्यक्ती:* " + encodeURIComponent(socContactName) + " (" + socContactMobile + ")\n📋 *प्लॅन:* " + encodeURIComponent(socSelectedPlan) + "\n\nकृपया पुढील प्रक्रियेसाठी संपर्क साधावा.";
        
        setTimeout(() => {
            if (confirm("आपला अर्ज सेव्ह झाला आहे! त्वरित स्पीडीहोम टीमशी व्हॉट्सॲपवर बोलण्यासाठी 'OK' दाबा.")) {
                window.open("https://wa.me/917875160724?text=" + waAdminMsg, '_blank');
            }
            closeSocietyPassModal();
            document.getElementById('societyPassForm')?.reset();
            if (msgEl) msgEl.classList.add('hidden');
        }, 1200);

    } catch (err) {
        console.error("Society Pass Error:", err);
        if (msgEl) {
            msgEl.className = "text-xs font-semibold p-3 rounded-xl text-center bg-red-50 text-red-700 border border-red-200";
            msgEl.innerText = "अर्ज पाठवताना त्रुटी आली: " + err.message;
            msgEl.classList.remove('hidden');
        }
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> सोसायटी पाससाठी अर्ज करा (Submit Application)';
        }
    }
}

window.openSocietyPassModal = openSocietyPassModal;
window.closeSocietyPassModal = closeSocietyPassModal;
window.selectSocietyPassPlan = selectSocietyPassPlan;
window.handleSocietyPassSubmit = handleSocietyPassSubmit;

// =========================================================
// Customer Live Status Visibility & Initialization
// =========================================================
function initCustomerOrderState() {
    populateSavedAddress();

    // 1. Check URL param first: e.g. customer.html?track=-Oabc123
    let urlTrackId = null;
    try {
        if (typeof window !== 'undefined' && window.location && window.location.search) {
            const params = new URLSearchParams(window.location.search);
            urlTrackId = params.get('track');
        }
    } catch (e) {}

    if (urlTrackId) {
        trackLiveStatus(urlTrackId);
        return;
    }

    // 2. Check localStorage for active order
    let savedOrderId = null;
    try {
        if (typeof localStorage !== 'undefined') {
            savedOrderId = localStorage.getItem('gharmitra_active_order_id');
        }
    } catch (e) {}

    const activeStatuses = ['Pending', 'Accepted', 'On The Way', 'Reached Location', 'In Progress'];

    const findAndTrackLatestCustomerOrder = () => {
        const loggedMob = typeof getLoggedInCustomerMobile === 'function' ? getLoggedInCustomerMobile() : '';
        if (!loggedMob || loggedMob.length !== 10 || typeof database === 'undefined') {
            setLiveStatusVisible(false);
            return;
        }
        database.ref("orders").once("value").then((snap) => {
            const all = snap.val() || {};
            let bestId = null;
            let bestTs = -1;
            Object.keys(all).forEach((id) => {
                const ord = all[id];
                if (!ord || !activeStatuses.includes(ord.status)) return;
                const ordMob = String(ord.customerMobile || ord.mobile || ord.customerPhone || '').replace(/\D/g, '').slice(-10);
                if (ordMob === loggedMob) {
                    const ts = Number(ord.timestamp || 0);
                    if (ts >= bestTs) {
                        bestTs = ts;
                        bestId = id;
                    }
                }
            });
            if (bestId) {
                trackLiveStatus(bestId);
            } else {
                setLiveStatusVisible(false);
            }
        }).catch(() => {
            setLiveStatusVisible(false);
        });
    };

    if (savedOrderId && typeof database !== 'undefined') {
        database.ref("orders/" + savedOrderId).once("value").then((snapshot) => {
            const data = snapshot.val();
            if (data && activeStatuses.includes(data.status)) {
                trackLiveStatus(savedOrderId);
            } else {
                try {
                    if (typeof localStorage !== 'undefined') {
                        localStorage.removeItem('gharmitra_active_order_id');
                    }
                } catch (e) {}
                findAndTrackLatestCustomerOrder();
            }
        }).catch(() => {
            findAndTrackLatestCustomerOrder();
        });
    } else {
        findAndTrackLatestCustomerOrder();
    }
}

if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCustomerOrderState);
    } else {
        initCustomerOrderState();
    }
}


// ==========================================
// 10-MINUTE EMERGENCY SOS BREAKDOWN SYSTEM (₹50 ADVANCE TO ADMIN)
// ==========================================

function openEmergencySosModal() {
    const modal = document.getElementById('emergencySosModal');
    if (!modal) return;

    modal.classList.remove('hidden');
    modal.classList.add('flex');

    const nameInput = document.getElementById('sosCustomerName');
    const mobileInput = document.getElementById('sosCustomerMobile');
    const areaSelect = document.getElementById('sosAreaSelect');
    const addressInput = document.getElementById('sosAddress');

    const curName = document.getElementById('apkCustomerName')?.value || document.getElementById('customerName')?.value || (customerProfile && customerProfile.name) || '';
    const curMobile = document.getElementById('apkCustomerMobile')?.value || document.getElementById('customerMobile')?.value || (customerProfile && customerProfile.mobile) || '';
    const curArea = document.getElementById('apkAreaSelect')?.value || document.getElementById('areaSelect')?.value || (customerProfile && customerProfile.area) || 'Dhankawadi';
    const curAddress = document.getElementById('apkCustomerAddress')?.value || document.getElementById('customerAddress')?.value || (customerProfile && customerProfile.address) || '';

    if (nameInput && !nameInput.value) nameInput.value = curName;
    if (mobileInput && !mobileInput.value) mobileInput.value = curMobile;
    if (areaSelect && curArea) areaSelect.value = curArea;
    if (addressInput && !addressInput.value) addressInput.value = curAddress;
}
window.openEmergencySosModal = openEmergencySosModal;

function closeEmergencySosModal() {
    const modal = document.getElementById('emergencySosModal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}
window.closeEmergencySosModal = closeEmergencySosModal;

function detectSosGpsLocation() {
    const btn = document.getElementById('sosGpsBtn');
    const text = document.getElementById('sosGpsText');
    const addr = document.getElementById('sosAddress');
    const area = document.getElementById('sosAreaSelect');

    if (!navigator.geolocation) {
        alert("आपल्या डिव्हाइसवर GPS उपलब्ध नाही.");
        return;
    }
    if (btn) {
        btn.disabled = true;
        if (text) text.innerText = "GPS शोधत आहे...";
    }
    navigator.geolocation.getCurrentPosition((pos) => {
        if (btn) {
            btn.disabled = false;
            if (text) text.innerText = "✓ GPS स्थान मिळाले";
        }
        const lat = Number(pos.coords.latitude.toFixed(6));
        const lng = Number(pos.coords.longitude.toFixed(6));
        currentCustomerLocation = {
            lat: lat,
            lng: lng,
            accuracy: Math.round(pos.coords.accuracy || 10),
            timestamp: Date.now()
        };
        let closestArea = null;
        let minDistance = Infinity;
        if (typeof PUNE_AREA_COORDINATES === 'object') {
            for (const [areaName, coords] of Object.entries(PUNE_AREA_COORDINATES)) {
                const d = calculateDistanceKm(lat, lng, coords.lat, coords.lng);
                if (d < minDistance) {
                    minDistance = d;
                    closestArea = areaName;
                }
            }
        }
        if (area && closestArea) {
            area.value = closestArea;
        }
        if (addr && (!addr.value.trim() || addr.value.startsWith('GPS:'))) {
            addr.value = `GPS: ${lat}, ${lng} (${closestArea || 'Pune'})`;
        }
    }, (err) => {
        if (btn) {
            btn.disabled = false;
            if (text) text.innerText = "GPS स्थान घ्या";
        }
        alert("GPS स्थान मिळवता आले नाही. कृपया पत्ता मॅन्युअली टाईप करा.");
    }, { enableHighAccuracy: true, timeout: 8000 });
}
window.detectSosGpsLocation = detectSosGpsLocation;

async function handleEmergencySosSubmit(e) {
    if (e) e.preventDefault();
    const submitBtn = document.getElementById('sosSubmitBtn');
    const categoryEl = document.querySelector('input[name="sosCategory"]:checked');
    const category = categoryEl ? categoryEl.value : 'Emergency SOS Breakdown';

    const name = document.getElementById('sosCustomerName')?.value.trim();
    const mobile = document.getElementById('sosCustomerMobile')?.value.trim();
    const area = document.getElementById('sosAreaSelect')?.value;
    const address = document.getElementById('sosAddress')?.value.trim();

    if (!name || !mobile || mobile.length !== 10 || !address) {
        alert("कृपया सर्व माहिती आणि अचूक १० अंकी मोबाईल नंबर भरा!");
        return;
    }

    const unpaidOrder = await checkCustomerUnpaidDues(mobile);
    if (unpaidOrder) {
        openUnpaidDuesModal(unpaidOrder);
        return;
    }

    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>₹५० पेमेंट गेटवे उघडत आहे...</span>';
    }

    const RAZORPAY_KEY = window.RAZORPAY_KEY_ID || 'rzp_live_TfQXrLjDz1z9nO';
    const amountInPaise = 5000;

    const options = {
        key: RAZORPAY_KEY,
        amount: amountInPaise,
        currency: 'INR',
        name: 'SpeedyHome Online',
        description: `10-Min Emergency SOS Advance (₹50) - ${category}`,
        prefill: {
            name: name,
            contact: mobile,
            email: (customerProfile && customerProfile.email) || 'customer@speedyhome.online'
        },
        theme: { color: '#dc2626' },
        config: {
            display: {
                blocks: {
                    upi: {
                        name: "Pay via UPI / QR (GPay, PhonePe, Paytm)",
                        instruments: [{ method: "upi" }]
                    }
                },
                sequence: ["block.upi", "block.other"],
                preferences: { show_default_blocks: true }
            }
        },
        handler: async function (resp) {
            console.log('[Emergency SOS Razorpay Success]', resp);
            try {
                const paymentId = resp.razorpay_payment_id || ('PAY_SOS_' + Date.now());
                const custLat = (currentCustomerLocation && currentCustomerLocation.lat) ? Number(currentCustomerLocation.lat) : (PUNE_AREA_COORDINATES[area] ? PUNE_AREA_COORDINATES[area].lat : 18.5204);
                const custLng = (currentCustomerLocation && currentCustomerLocation.lng) ? Number(currentCustomerLocation.lng) : (PUNE_AREA_COORDINATES[area] ? PUNE_AREA_COORDINATES[area].lng : 73.8567);

                const newOrderRef = database.ref("orders").push();
                currentOrderId = newOrderRef.key;

                const payload = {
                    service: "🚨 " + category,
                    customerName: name,
                    customerMobile: mobile,
                    customerEmail: (customerProfile && customerProfile.email) || "",
                    area: area,
                    address: address,
                    customerLat: custLat,
                    customerLng: custLng,
                    hasExactGps: !!(currentCustomerLocation && currentCustomerLocation.lat),
                    customerMapsUrl: `https://www.google.com/maps?q=${custLat},${custLng}`,
                    budget: "₹५० ॲडव्हान्स जमा + कामाचा अंदाज",
                    date: new Date().toISOString().split('T')[0],
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    isEmergency: true,
                    orderType: "emergency_sos",
                    priority: "SOS_CRITICAL",
                    advancePaidToAdmin: 50,
                    emergencyBonusToWorker: 30,
                    bonusCredited: false,
                    paymentId: paymentId,
                    paymentStatus: "Captured",
                    status: "Pending",
                    completionOtp: String(Math.floor(1000 + Math.random() * 9000)),
                    timestamp: firebase.database.ServerValue.TIMESTAMP
                };

                await newOrderRef.set(payload);

                closeEmergencySosModal();
                alert("🎉 ₹५० ॲडव्हान्स यशस्वीरित्या जमा झाला!\n\n🚨 १०-मिनिट इमर्जन्सी सायरन वाजवला गेला आहे! पुण्यातील जवळच्या उपलब्ध कारागिराला तातडीने पाठवले जात आहे.");
                
                trackLiveStatus(currentOrderId);

                const apkLiveCard = document.getElementById('apkCustomerLiveStatusCard');
                if (apkLiveCard) {
                    apkLiveCard.classList.remove('hidden');
                    apkLiveCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            } catch(saveErr) {
                console.error('[SOS Save Error]', saveErr);
                alert("ऑर्डर सेव्ह करताना अडचण आली: " + saveErr.message);
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fa-solid fa-credit-card"></i> <span>₹५० भरा आणि १०-मिनिट सायरन वाजवा</span>';
                }
            }
        },
        modal: {
            ondismiss: function () {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fa-solid fa-credit-card"></i> <span>₹५० भरा आणि १०-मिनिट सायरन वाजवा</span>';
                }
            }
        }
    };

    try {
        if (typeof Razorpay !== 'undefined') {
            const rzp = new Razorpay(options);
            rzp.on('payment.failed', function (failResp) {
                console.error('[Emergency SOS Payment Failed]', failResp);
                alert("पेमेंट अयशस्वी झाले: " + (failResp.error ? failResp.error.description : 'कृपया पुन्हा प्रयत्न करा'));
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fa-solid fa-credit-card"></i> <span>₹५० भरा आणि १०-मिनिट सायरन वाजवा</span>';
                }
            });
            rzp.open();
        } else {
            const proceed = confirm("Razorpay थेट पेमेंट: ₹५० ॲडव्हान्स स्पीडीहोम खात्यात जमा करून १०-मिनिट सायरन सुरू करायचा का?");
            if (proceed) {
                await options.handler({ razorpay_payment_id: 'PAY_SOS_TEST_' + Date.now() });
            } else {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fa-solid fa-credit-card"></i> <span>₹५० भरा आणि १०-मिनिट सायरन वाजवा</span>';
                }
            }
        }
    } catch(err) {
        console.error('[SOS Checkout Error]', err);
        alert("पेमेंट सुरू करताना अडचण आली: " + err.message);
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-credit-card"></i> <span>₹५० भरा आणि १०-मिनिट सायरन वाजवा</span>';
        }
    }
}
window.handleEmergencySosSubmit = handleEmergencySosSubmit;

// ==========================================
// 🚨 BOOKING TYPE TOGGLES & HELPERS (Normal vs Emergency)
// ==========================================

function toggleBookingType(type) {
    const isEmergency = (type === 'emergency');
    const normalLabel = document.getElementById('normalBookingLabel');
    const emergencyLabel = document.getElementById('emergencyBookingLabel');
    const notice = document.getElementById('emergencyBookingNotice');
    const submitBtn = document.getElementById('submitBtn');

    if (normalLabel && emergencyLabel) {
        if (isEmergency) {
            normalLabel.className = 'cursor-pointer border-2 border-slate-200 bg-white hover:border-blue-400 p-3.5 rounded-2xl flex items-start gap-3 transition shadow-xs';
            emergencyLabel.className = 'cursor-pointer border-2 border-red-600 bg-red-50/60 p-3.5 rounded-2xl flex items-start gap-3 transition shadow-xs';
        } else {
            normalLabel.className = 'cursor-pointer border-2 border-blue-600 bg-blue-50/50 p-3.5 rounded-2xl flex items-start gap-3 transition shadow-xs';
            emergencyLabel.className = 'cursor-pointer border-2 border-slate-200 bg-white hover:border-red-400 p-3.5 rounded-2xl flex items-start gap-3 transition shadow-xs';
        }
    }
    if (notice) {
        if (isEmergency) notice.classList.remove('hidden');
        else notice.classList.add('hidden');
    }
    if (submitBtn) {
        if (isEmergency) {
            submitBtn.className = 'w-full bg-red-600 hover:bg-red-700 text-white font-black py-3.5 rounded-xl shadow-lg shadow-red-500/25 transition text-sm flex items-center justify-center gap-2 mt-4 cursor-pointer';
            submitBtn.innerHTML = '<i class="fa-solid fa-bolt text-yellow-300"></i> <span>₹५० भरा आणि १०-मिनिट इमर्जन्सी बुक करा</span>';
        } else {
            submitBtn.className = 'w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-md transition text-sm flex items-center justify-center gap-2 mt-4 cursor-pointer';
            submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> <span>Book Appointment Now</span>';
        }
    }

    // Sync with APK inputs
    const apkNormalRadio = document.querySelector('input[name="apkBookingType"][value="normal"]');
    const apkEmergencyRadio = document.querySelector('input[name="apkBookingType"][value="emergency"]');
    if (apkNormalRadio && apkEmergencyRadio) {
        if (isEmergency) apkEmergencyRadio.checked = true;
        else apkNormalRadio.checked = true;
        syncApkBookingTypeUI(isEmergency);
    }
}
window.toggleBookingType = toggleBookingType;

function toggleApkBookingType(type) {
    const isEmergency = (type === 'emergency');
    const apkNormalRadio = document.querySelector('input[name="apkBookingType"][value="normal"]');
    const apkEmergencyRadio = document.querySelector('input[name="apkBookingType"][value="emergency"]');
    if (apkNormalRadio && apkEmergencyRadio) {
        if (isEmergency) apkEmergencyRadio.checked = true;
        else apkNormalRadio.checked = true;
    }
    syncApkBookingTypeUI(isEmergency);

    // Sync with Website inputs
    const webNormalRadio = document.querySelector('input[name="bookingType"][value="normal"]');
    const webEmergencyRadio = document.querySelector('input[name="bookingType"][value="emergency"]');
    if (webNormalRadio && webEmergencyRadio) {
        if (isEmergency) webEmergencyRadio.checked = true;
        else webNormalRadio.checked = true;
        toggleBookingType(isEmergency ? 'emergency' : 'normal');
    }
}
window.toggleApkBookingType = toggleApkBookingType;

function syncApkBookingTypeUI(isEmergency) {
    const apkNormalLabel = document.getElementById('apkNormalBookingLabel');
    const apkEmergencyLabel = document.getElementById('apkEmergencyBookingLabel');
    const apkNotice = document.getElementById('apkEmergencyBookingNotice');
    const apkSubmitBtn = document.getElementById('apkSubmitBtn');

    if (apkNormalLabel && apkEmergencyLabel) {
        if (isEmergency) {
            apkNormalLabel.className = 'cursor-pointer border-2 border-slate-200 bg-white hover:border-blue-400 p-2 rounded-xl flex items-center gap-2 transition shadow-2xs';
            apkEmergencyLabel.className = 'cursor-pointer border-2 border-red-600 bg-red-50/70 p-2 rounded-xl flex items-center gap-2 transition shadow-2xs';
        } else {
            apkNormalLabel.className = 'cursor-pointer border-2 border-blue-600 bg-blue-50/50 p-2 rounded-xl flex items-center gap-2 transition shadow-2xs';
            apkEmergencyLabel.className = 'cursor-pointer border-2 border-slate-200 bg-white hover:border-red-400 p-2 rounded-xl flex items-center gap-2 transition shadow-2xs';
        }
    }
    if (apkNotice) {
        if (isEmergency) apkNotice.classList.remove('hidden');
        else apkNotice.classList.add('hidden');
    }
    if (apkSubmitBtn) {
        if (isEmergency) {
            apkSubmitBtn.className = 'w-full bg-red-600 hover:bg-red-700 active:scale-[0.99] text-white font-black text-sm py-3 px-5 rounded-xl shadow-md shadow-red-500/25 transition flex items-center justify-center gap-2 cursor-pointer';
            apkSubmitBtn.innerHTML = '<i class="fa-solid fa-bolt text-yellow-300"></i> <span>₹५० भरा आणि १०-मिनिट इमर्जन्सी बुक करा</span>';
        } else {
            apkSubmitBtn.className = 'w-full bg-[#1868fe] hover:bg-blue-700 active:scale-[0.99] text-white font-extrabold text-sm py-3 px-5 rounded-xl shadow-md shadow-blue-500/20 transition flex items-center justify-center gap-2 cursor-pointer';
            apkSubmitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> <span>Book Appointment Now (फक्त ₹३/मि.)</span>';
        }
    }
}
window.syncApkBookingTypeUI = syncApkBookingTypeUI;

// Keep safe stubs for backward-compatibility
window.openEmergencySosModal = function() {
    toggleBookingType('emergency');
    const f = document.getElementById('bookingForm') || document.getElementById('apkBookingForm');
    if (f) f.scrollIntoView({ behavior: 'smooth', block: 'center' });
};
window.closeEmergencySosModal = function() {};
window.detectSosGpsLocation = function() { if (typeof detectCustomerExactLocation === 'function') detectCustomerExactLocation(); };
window.handleEmergencySosSubmit = function(e) { if (e) e.preventDefault(); handleFormSubmit(e); };

// =========================================================
// SpeedyHome VIP Club (3 Orders = 10% Cashback) & Wallet Engine
// =========================================================

let customerWalletBalance = 0;
let customerCompletedOrdersCount = 0;
let customerWalletTransactions = [];
let customerWalletMobileListener = null;

function getActiveCustomerMobileForWallet() {
    let mob = '';
    if (typeof customerProfile !== 'undefined' && customerProfile && customerProfile.mobile) {
        mob = customerProfile.mobile;
    }
    if (!mob && typeof getLoggedInCustomerMobile === 'function') {
        mob = getLoggedInCustomerMobile();
    }
    if (!mob) {
        const apkMob = document.getElementById('apkCustomerMobile')?.value;
        const webMob = document.getElementById('customerMobile')?.value;
        const searchMob = document.getElementById('searchMobileInput')?.value;
        mob = apkMob || webMob || searchMob || localStorage.getItem('gharmitra_customer_mobile') || '';
    }
    return String(mob).replace(/\D/g, '').slice(-10);
}

function initCustomerWalletAndVip() {
    const mob = getActiveCustomerMobileForWallet();
    if (mob && mob.length === 10) {
        loadCustomerWalletAndVip(mob);
    }
}

function loadCustomerWalletAndVip(cleanMobile) {
    if (!cleanMobile || cleanMobile.length !== 10) return;
    if (typeof database === 'undefined') return;

    localStorage.setItem('gharmitra_customer_mobile', cleanMobile);

    // 1. Listen to customer wallet balance
    if (customerWalletMobileListener !== cleanMobile) {
        if (customerWalletMobileListener) {
            database.ref('customers/' + customerWalletMobileListener + '/walletBalance').off();
            database.ref('customers/' + customerWalletMobileListener + '/walletTransactions').off();
        }
        customerWalletMobileListener = cleanMobile;

        database.ref('customers/' + cleanMobile + '/walletBalance').on('value', (snap) => {
            customerWalletBalance = Number(snap.val()) || 0;
            updateCustomerWalletUI();
        });

        database.ref('customers/' + cleanMobile + '/walletTransactions').on('value', (snap) => {
            const data = snap.val() || {};
            customerWalletTransactions = Object.keys(data).map(k => ({ id: k, ...data[k] })).reverse();
            renderCustomerWalletTransactions();
        });
    }

    // 2. Query completed orders to calculate VIP Stamps (1, 2, 3) and evaluate 5k threshold
    database.ref('orders').once('value', (snapshot) => {
        const all = snapshot.val() || {};
        const completedList = [];
        Object.keys(all).forEach(k => {
            const ord = all[k];
            if (ord && ord.status === 'Completed' && String(ord.customerMobile || '').replace(/\D/g, '').slice(-10) === cleanMobile) {
                completedList.push({ id: k, ...ord });
            }
        });

        completedList.sort((a, b) => (Number(a.completedAt || a.timestamp) || 0) - (Number(b.completedAt || b.timestamp) || 0));
        customerCompletedOrders = completedList;
        customerCompletedOrdersCount = completedList.length;
        updateCustomerVipStampsUI();
    }).catch(err => console.warn('Customer VIP load error:', err));
}

function getOrderBillAmount(ord) {
    if (!ord) return 0;
    if (typeof ord.orderAmount === 'number' && ord.orderAmount > 0) return ord.orderAmount;
    const raw = String(ord.budget || '').split('(')[0];
    const match = raw.match(/\d+/);
    return match ? parseInt(match[0], 10) : 500;
}

function updateCustomerWalletUI() {
    const webBal = document.getElementById('webWalletBalance');
    const apkBal = document.getElementById('apkWalletBalance');
    const modalBal = document.getElementById('modalWalletBalance');
    const apkVipCardBal = document.getElementById('apkVipCardWalletBal');
    const webDeductBal = document.getElementById('walletAvailableDeductAmount');
    const apkDeductBal = document.getElementById('apkWalletAvailableDeductAmount');
    const webDeductBox = document.getElementById('walletDeductionBox');
    const apkDeductBox = document.getElementById('apkWalletDeductionBox');

    const balText = customerWalletBalance.toLocaleString('en-IN');
    if (webBal) webBal.innerText = balText;
    if (apkBal) apkBal.innerText = balText;
    if (modalBal) modalBal.innerText = balText;
    if (apkVipCardBal) apkVipCardBal.innerText = balText;
    if (webDeductBal) webDeductBal.innerText = balText;
    if (apkDeductBal) apkDeductBal.innerText = balText;
    const apkProfBal = document.getElementById('apkProfileWalletBal');
    if (apkProfBal) apkProfBal.innerText = balText;
    const apkMoneyBalEl = document.getElementById('apkMoneyBalance');
    if (apkMoneyBalEl) apkMoneyBalEl.innerText = balText;
    const warnBalEl = document.getElementById('warningCurrentWalletBalance');
    if (warnBalEl) warnBalEl.innerText = balText;

    if (customerWalletBalance > 0) {
        if (webDeductBox) webDeductBox.classList.remove('hidden');
        if (apkDeductBox) apkDeductBox.classList.remove('hidden');
    } else {
        if (webDeductBox) webDeductBox.classList.add('hidden');
        if (apkDeductBox) apkDeductBox.classList.add('hidden');
    }
}

function updateCustomerVipStampsUI() {
    const cycle = customerCompletedOrdersCount % 3;
    const cycleStartIdx = Math.floor(customerCompletedOrdersCount / 3) * 3;
    const currentCycleOrders = (typeof customerCompletedOrders !== 'undefined' && customerCompletedOrders)
        ? customerCompletedOrders.slice(cycleStartIdx)
        : [];

    // Web Stamps Elements
    const webStamp1 = document.getElementById('webStamp1');
    const webStamp1Icon = document.getElementById('webStamp1Icon');
    const webStamp2 = document.getElementById('webStamp2');
    const webStamp2Icon = document.getElementById('webStamp2Icon');
    const webStamp3 = document.getElementById('webStamp3');
    const webStamp3Icon = document.getElementById('webStamp3Icon');
    const webStatusText = document.getElementById('webVipStatusText');

    // APK Stamps Elements
    const apkStamp1 = document.getElementById('apkStamp1');
    const apkStamp1Icon = document.getElementById('apkStamp1Icon');
    const apkStamp2 = document.getElementById('apkStamp2');
    const apkStamp2Icon = document.getElementById('apkStamp2Icon');
    const apkStamp3 = document.getElementById('apkStamp3');
    const apkStamp3Icon = document.getElementById('apkStamp3Icon');
    const apkStatusText = document.getElementById('apkVipStatusText');

    // Modal Elements
    const modalMilestone = document.getElementById('modalVipMilestoneText');
    const modalProgress = document.getElementById('modalVipProgressBar');
    const modalSub = document.getElementById('modalVipSubText');

    let statusMsg = '';
    let percent = 0;
    let isCycleEligible = false;

    if (cycle === 0 && customerCompletedOrdersCount === 0) {
        // Fresh customer
        if (webStamp1) { webStamp1.className = 'w-12 h-14 rounded-xl border-2 border-dashed border-slate-300 bg-white flex flex-col items-center justify-center p-1 text-center transition shadow-xs'; }
        if (webStamp1Icon) { webStamp1Icon.innerText = '⚪'; }
        if (apkStamp1) { apkStamp1.className = 'flex-1 rounded-xl border-2 border-dashed border-slate-300 bg-white p-2 text-center transition'; }
        if (apkStamp1Icon) { apkStamp1Icon.innerText = '⚪'; }

        if (webStamp2) { webStamp2.className = 'w-12 h-14 rounded-xl border-2 border-dashed border-slate-300 bg-white flex flex-col items-center justify-center p-1 text-center transition shadow-xs'; }
        if (webStamp2Icon) { webStamp2Icon.innerText = '⚪'; }
        if (apkStamp2) { apkStamp2.className = 'flex-1 rounded-xl border-2 border-dashed border-slate-300 bg-white p-2 text-center transition'; }
        if (apkStamp2Icon) { apkStamp2Icon.innerText = '⚪'; }

        if (webStamp3) { webStamp3.className = 'w-14 h-14 rounded-xl border-2 border-amber-400 bg-amber-50 flex flex-col items-center justify-center p-1 text-center shadow-xs relative'; }
        if (webStamp3Icon) { webStamp3Icon.innerText = '🎁'; }
        if (apkStamp3) { apkStamp3.className = 'flex-1 rounded-xl border-2 border-amber-400 bg-amber-50 p-2 text-center relative shadow-xs'; }
        if (apkStamp3Icon) { apkStamp3Icon.innerText = '🎁'; }

        statusMsg = '⭐ पात्रता अट: पहिल्या २ ऑर्डर्सचे एकूण बिल किमान ₹५,००० (उदा. ₹३k + ₹३k) असणे आवश्यक आहे. ३ ऱ्या ऑर्डरवर १०% कॅशबॅक मिळेल!';
        percent = 0;
    } else if (cycle === 1) {
        // Order 1 is completed
        const ord1Amt = getOrderBillAmount(currentCycleOrders[0]);
        const needed = Math.max(0, 5000 - ord1Amt);

        if (webStamp1) { webStamp1.className = 'w-12 h-14 rounded-xl border-2 border-emerald-500 bg-emerald-50 flex flex-col items-center justify-center p-1 text-center transition shadow-xs'; }
        if (webStamp1Icon) { webStamp1Icon.innerText = '✅'; }
        if (apkStamp1) { apkStamp1.className = 'flex-1 rounded-xl border-2 border-emerald-500 bg-emerald-50 p-2 text-center transition shadow-xs'; }
        if (apkStamp1Icon) { apkStamp1Icon.innerText = '✅'; }

        if (webStamp2) { webStamp2.className = 'w-12 h-14 rounded-xl border-2 border-dashed border-blue-400 bg-blue-50/50 flex flex-col items-center justify-center p-1 text-center transition shadow-xs'; }
        if (webStamp2Icon) { webStamp2Icon.innerText = '⚪'; }
        if (apkStamp2) { apkStamp2.className = 'flex-1 rounded-xl border-2 border-dashed border-blue-400 bg-blue-50/50 p-2 text-center transition'; }
        if (apkStamp2Icon) { apkStamp2Icon.innerText = '⚪'; }

        if (webStamp3) { webStamp3.className = 'w-14 h-14 rounded-xl border-2 border-amber-400 bg-amber-50 flex flex-col items-center justify-center p-1 text-center shadow-xs relative'; }
        if (webStamp3Icon) { webStamp3Icon.innerText = '🎁'; }
        if (apkStamp3) { apkStamp3.className = 'flex-1 rounded-xl border-2 border-amber-400 bg-amber-50 p-2 text-center relative shadow-xs'; }
        if (apkStamp3Icon) { apkStamp3Icon.innerText = '🎁'; }

        statusMsg = `ऑर्डर १ (₹${ord1Amt}) पूर्ण! १०% कॅशबॅक पात्रतेसाठी ऑर्डर २ चे बिल किमान ₹${needed} असावे लागेल (२ ऑर्डर्स एकूण ≥ ₹५,००० आवश्यक).`;
        percent = 33;
    } else if (cycle === 2) {
        // Orders 1 & 2 are completed! Check threshold!
        const ord1Amt = getOrderBillAmount(currentCycleOrders[0]);
        const ord2Amt = getOrderBillAmount(currentCycleOrders[1]);
        const twoTotal = ord1Amt + ord2Amt;
        isCycleEligible = twoTotal >= 5000;

        if (webStamp1) { webStamp1.className = 'w-12 h-14 rounded-xl border-2 border-emerald-500 bg-emerald-50 flex flex-col items-center justify-center p-1 text-center transition shadow-xs'; }
        if (webStamp1Icon) { webStamp1Icon.innerText = '✅'; }
        if (apkStamp1) { apkStamp1.className = 'flex-1 rounded-xl border-2 border-emerald-500 bg-emerald-50 p-2 text-center transition shadow-xs'; }
        if (apkStamp1Icon) { apkStamp1Icon.innerText = '✅'; }

        if (isCycleEligible) {
            // Qualified!
            if (webStamp2) { webStamp2.className = 'w-12 h-14 rounded-xl border-2 border-emerald-500 bg-emerald-50 flex flex-col items-center justify-center p-1 text-center transition shadow-xs'; }
            if (webStamp2Icon) { webStamp2Icon.innerText = '✅'; }
            if (apkStamp2) { apkStamp2.className = 'flex-1 rounded-xl border-2 border-emerald-500 bg-emerald-50 p-2 text-center transition shadow-xs'; }
            if (apkStamp2Icon) { apkStamp2Icon.innerText = '✅'; }

            if (webStamp3) { webStamp3.className = 'w-14 h-14 rounded-xl border-2 border-amber-500 bg-amber-100 flex flex-col items-center justify-center p-1 text-center shadow-md relative animate-pulse'; }
            if (webStamp3Icon) { webStamp3Icon.innerText = '🎁'; }
            if (apkStamp3) { apkStamp3.className = 'flex-1 rounded-xl border-2 border-amber-500 bg-amber-100 p-2 text-center relative shadow-md animate-pulse'; }
            if (apkStamp3Icon) { apkStamp3Icon.innerText = '🎁'; }

            statusMsg = `🎉 अभिनंदन! पहिल्या २ ऑर्डर्सचे एकूण बिल ₹${twoTotal} झाले (किमान ₹५,००० पात्रता पूर्ण)! आता ३ री ऑर्डर पूर्ण करा आणि १०% थेट कॅशबॅक मिळवा!`;
            percent = 66;
        } else {
            // Not qualified (< 5000)
            if (webStamp2) { webStamp2.className = 'w-12 h-14 rounded-xl border-2 border-amber-500 bg-amber-50 flex flex-col items-center justify-center p-1 text-center transition shadow-xs'; }
            if (webStamp2Icon) { webStamp2Icon.innerText = '⚠️'; }
            if (apkStamp2) { apkStamp2.className = 'flex-1 rounded-xl border-2 border-amber-500 bg-amber-50 p-2 text-center transition shadow-xs'; }
            if (apkStamp2Icon) { apkStamp2Icon.innerText = '⚠️'; }

            if (webStamp3) { webStamp3.className = 'w-14 h-14 rounded-xl border-2 border-slate-300 bg-slate-100 opacity-60 flex flex-col items-center justify-center p-1 text-center shadow-xs relative'; }
            if (webStamp3Icon) { webStamp3Icon.innerText = '🔒'; }
            if (apkStamp3) { apkStamp3.className = 'flex-1 rounded-xl border-2 border-slate-300 bg-slate-100 opacity-60 p-2 text-center relative shadow-xs'; }
            if (apkStamp3Icon) { apkStamp3Icon.innerText = '🔒'; }

            statusMsg = `⚠️ पहिल्या २ ऑर्डर्सचे एकूण बिल ₹${twoTotal} झाले (किमान ₹५,००० आवश्यक होते, उदा. ₹३k + ₹३k). त्यामुळे या सायकलसाठी १०% कॅशबॅक ऑफर लागू नाही.`;
            percent = 66;
        }
    } else if (cycle === 0 && customerCompletedOrdersCount > 0) {
        // Cycle just completed!
        const lastCycleOrders = (typeof customerCompletedOrders !== 'undefined' && customerCompletedOrders)
            ? customerCompletedOrders.slice(-3)
            : [];
        const ord1Amt = getOrderBillAmount(lastCycleOrders[0]);
        const ord2Amt = getOrderBillAmount(lastCycleOrders[1]);
        const wasEligible = (ord1Amt + ord2Amt) >= 5000;

        if (wasEligible) {
            if (webStamp3) { webStamp3.className = 'w-14 h-14 rounded-xl border-2 border-emerald-500 bg-emerald-100 flex flex-col items-center justify-center p-1 text-center shadow-xs relative'; }
            if (webStamp3Icon) { webStamp3Icon.innerText = '🎉'; }
            if (apkStamp3) { apkStamp3.className = 'flex-1 rounded-xl border-2 border-emerald-500 bg-emerald-100 p-2 text-center relative shadow-xs'; }
            if (apkStamp3Icon) { apkStamp3Icon.innerText = '🎉'; }
            statusMsg = '🎉 अभिनंदन! मागील सायकलमध्ये तुम्ही १०% कॅशबॅक मिळवला आहे! पुढील ३ ऑर्डर्ससाठी नवीन सायकल सुरू झाली आहे (पहिल्या २ ऑर्डर्स ≥ ₹५k).';
        } else {
            statusMsg = 'मागील सायकल पूर्ण झाली. पुढील ३ ऑर्डर्ससाठी नवीन सायकल सुरू झाली आहे. पहिल्या २ ऑर्डर्सचे एकूण बिल किमान ₹५,००० ठेवा!';
        }
        percent = 100;
    }

    if (webStatusText) webStatusText.innerText = statusMsg;
    if (apkStatusText) apkStatusText.innerText = statusMsg;
    if (modalMilestone) modalMilestone.innerText = `${cycle} / 3 Completed (${customerCompletedOrdersCount} total)`;
    if (modalProgress) modalProgress.style.width = `${percent}%`;
    
    const apkMoneyBal = document.getElementById('apkMoneyBalance');
    const apkMoneyMilestone = document.getElementById('apkMoneyMilestone');
    const apkMoneyProgress = document.getElementById('apkMoneyProgressBar');
    const apkMoneySub = document.getElementById('apkMoneySubText');

    if (apkMoneyBal) apkMoneyBal.innerText = customerWalletBalance.toLocaleString('en-IN');
    if (apkMoneyMilestone) apkMoneyMilestone.innerText = `${cycle} / 3 Completed (${customerCompletedOrdersCount} total)`;
    if (apkMoneyProgress) apkMoneyProgress.style.width = `${percent}%`;
    if (apkMoneySub) {
        apkMoneySub.innerText = (cycle === 2 && !isCycleEligible)
            ? '⚠️ Total bill of first 2 orders is under ₹5,000. Cashback is not applicable on the 3rd order.'
            : (cycle === 2 && isCycleEligible)
            ? '🎉 Milestone unlocked! 10% cashback will be credited to your wallet upon completing your 3rd order.'
            : 'Eligibility: Minimum ₹5,000 combined bill across first 2 orders. 10% cashback is credited to your wallet after 3rd order.';
    }

    if (modalSub) {
        modalSub.innerText = (cycle === 2 && !isCycleEligible)
            ? '⚠️ पहिल्या २ ऑर्डर्सचे एकूण बिल ₹५,००० पेक्षा कमी असल्याने या ३ ऱ्या ऑर्डरवर कॅशबॅक लागू होणार नाही.'
            : (cycle === 2 && isCycleEligible)
            ? '🎉 तुमची पात्रता पूर्ण झाली आहे! ३ री ऑर्डर पूर्ण होताच १०% कॅशबॅक थेट वॉलेटमध्ये जमा होईल.'
            : 'पात्रता अट: पहिल्या २ ऑर्डर्सचे एकूण बिल किमान ₹५,००० (उदा. ₹३,००० + ₹३,०००) असणे आवश्यक आहे. २ ऑर्डर्स ₹५,००० पेक्षा कमी असल्यास ऑफर लागू होणार नाही.';
    }
}

function renderCustomerWalletTransactions() {
    const containers = [
        document.getElementById('modalWalletTransactionsList'),
        document.getElementById('apkMoneyTransactionsList')
    ].filter(Boolean);

    if (containers.length === 0) return;

    if (!customerWalletTransactions || customerWalletTransactions.length === 0) {
        const emptyHtml = '<p class="text-xs text-slate-400 text-center py-4">No transactions found.</p>';
        containers.forEach(c => c.innerHTML = emptyHtml);
        return;
    }

    const txHtml = customerWalletTransactions.slice(0, 15).map(t => {
        const isCredit = t.type === 'CREDIT';
        const dateStr = t.timestamp ? new Date(t.timestamp).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '';
        const defaultReason = isCredit ? 'Cashback Credited' : 'Wallet Debited';
        return `
            <div class="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 bg-white text-xs shadow-2xs">
                <div class="flex items-center gap-2">
                    <span class="w-7 h-7 rounded-lg ${isCredit ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'} flex items-center justify-center text-xs font-black shrink-0">
                        ${isCredit ? '↓' : '↑'}
                    </span>
                    <div>
                        <strong class="font-bold text-slate-800 block leading-tight">${escapeHtml(t.reason || defaultReason)}</strong>
                        <span class="text-[10px] text-slate-400">${dateStr}</span>
                    </div>
                </div>
                <span class="font-black ${isCredit ? 'text-emerald-600' : 'text-slate-800'} text-sm">
                    ${isCredit ? '+' : '-'}₹${t.amount || 0}
                </span>
            </div>
        `;
    }).join('');

    containers.forEach(c => c.innerHTML = txHtml);
}

function openCustomerWalletModal() {
    const moneyView = document.getElementById('apkMoneyView');
    if (moneyView && isCustomerAppModeActive()) {
        customerNavTo('money');
        return;
    }
    initCustomerWalletAndVip();
    const modal = document.getElementById('customerWalletModal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
}
window.openCustomerWalletModal = openCustomerWalletModal;

function closeCustomerWalletModal() {
    const modal = document.getElementById('customerWalletModal');
    if (modal) {
        modal.classList.remove('flex');
        modal.classList.add('hidden');
    }
}
window.closeCustomerWalletModal = closeCustomerWalletModal;

function showCustomerWalletWarningBanner(currentBal) {
    const banner = document.getElementById('customerWalletMinWarningBanner');
    const balSpan = document.getElementById('warningCurrentWalletBalance');
    const shownBal = Number.isFinite(Number(currentBal)) ? Math.max(0, Number(currentBal)) : Number(customerWalletBalance || 0);
    if (balSpan) {
        balSpan.textContent = typeof toMarathiDigits === 'function' ? toMarathiDigits(shownBal) : String(shownBal);
    }
    if (banner) {
        banner.classList.remove('hidden');
        try {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (e) {}
    }
}
window.showCustomerWalletWarningBanner = showCustomerWalletWarningBanner;

function hideCustomerWalletWarningBanner() {
    const banner = document.getElementById('customerWalletMinWarningBanner');
    if (banner) {
        banner.classList.add('hidden');
    }
}
window.hideCustomerWalletWarningBanner = hideCustomerWalletWarningBanner;

function setCustomerQuickRechargeAmount(amount, mode) {
    const inputId = mode === 'apk' ? 'apkCustomerRechargeAmountInput' : 'customerRechargeAmountInput';
    const inputEl = document.getElementById(inputId);
    if (inputEl) {
        inputEl.value = String(amount);
    }
}
window.setCustomerQuickRechargeAmount = setCustomerQuickRechargeAmount;

function submitCustomerWalletRecharge(mode) {
    const isApk = mode === 'apk';
    const inputEl = document.getElementById(isApk ? 'apkCustomerRechargeAmountInput' : 'customerRechargeAmountInput');
    const btnEl = document.getElementById(isApk ? 'apkCustomerRechargeBtn' : 'customerRechargeBtn');
    const amount = parseInt(inputEl ? inputEl.value : '', 10);

    if (!amount || isNaN(amount) || amount < 1) {
        alert('कृपया किमान ₹1 किंवा त्यापेक्षा जास्त रक्कम टाका!');
        if (inputEl) inputEl.focus();
        return;
    }

    let cleanMobile = (typeof getActiveCustomerMobileForWallet === 'function' ? getActiveCustomerMobileForWallet() : '') ||
        (typeof getLoggedInCustomerMobile === 'function' ? getLoggedInCustomerMobile() : '');

    if (!cleanMobile || cleanMobile.length !== 10) {
        const enteredMob = prompt('वॉलेट रिचार्जसाठी कृपया तुमचा १० अंकी मोबाईल नंबर टाका:');
        const digits = String(enteredMob || '').replace(/\D/g, '').slice(-10);
        if (digits.length === 10) {
            cleanMobile = digits;
            try { localStorage.setItem('gharmitra_customer_mobile', cleanMobile); } catch (e) {}
            const webMobEl = document.getElementById('customerMobile');
            if (webMobEl && !webMobEl.value) webMobEl.value = cleanMobile;
            const apkMobEl = document.getElementById('apkCustomerMobile');
            if (apkMobEl && !apkMobEl.value) apkMobEl.value = cleanMobile;
            if (typeof loadCustomerWalletAndVip === 'function') loadCustomerWalletAndVip(cleanMobile);
        } else {
            alert('कृपया आधी लॉगिन करा किंवा बुकिंग फॉर्ममध्ये अचूक १० अंकी मोबाईल नंबर टाका!');
            return;
        }
    }

    if (typeof Razorpay === 'undefined') {
        alert('Razorpay पेमेंट सिस्टम लोड होत आहे, कृपया काही सेकंदांनी पुन्हा प्रयत्न करा.');
        return;
    }

    const origBtnText = btnEl ? btnEl.textContent : 'पैसे जोडा (Pay)';
    if (btnEl) {
        btnEl.disabled = true;
        btnEl.textContent = 'प्रतीक्षा करा...';
    }

    document.body.classList.remove('screen-protected-blur');
    const custNameEl = document.getElementById(isApk ? 'apkCustomerName' : 'customerName');
    const custName = (custNameEl && custNameEl.value ? custNameEl.value.trim() : '') ||
        (typeof customerProfile !== 'undefined' && customerProfile && (customerProfile.fullName || customerProfile.name)) ||
        'SpeedyHome Customer';
    const custEmail = (typeof customerProfile !== 'undefined' && customerProfile && customerProfile.email) || 'care@speedyhome.online';
    const rzpKey = window.RAZORPAY_KEY_ID || 'rzp_live_TfQXrLjDz1z9nO';

    const restoreBtn = () => {
        if (btnEl) {
            btnEl.disabled = false;
            btnEl.textContent = origBtnText;
        }
    };

    const options = {
        key: rzpKey,
        amount: Math.round(amount * 100),
        currency: 'INR',
        name: 'SpeedyHome Wallet',
        description: `Customer Wallet Recharge - ₹${amount}`,
        prefill: {
            name: custName,
            contact: cleanMobile,
            email: custEmail
        },
        config: {
            display: {
                blocks: {
                    upi: {
                        name: 'Pay via UPI / QR (GPay, PhonePe, Paytm)',
                        instruments: [{ method: 'upi' }]
                    }
                },
                sequence: ['block.upi', 'block.other'],
                preferences: { show_default_blocks: true }
            }
        },
        theme: { color: '#059669' },
        handler: async function (response) {
            try {
                if (typeof database === 'undefined') {
                    throw new Error('Firebase database not initialized');
                }
                const walletRef = database.ref(`customers/${cleanMobile}/walletBalance`);
                let updatedBalance = Number(customerWalletBalance || 0) + amount;
                try {
                    const txnResult = await walletRef.transaction((current) => {
                        return (Number(current) || 0) + amount;
                    });
                    if (txnResult && txnResult.committed && txnResult.snapshot) {
                        updatedBalance = Number(txnResult.snapshot.val() || 0);
                    } else {
                        const curSnap = await walletRef.once('value');
                        updatedBalance = (Number(curSnap.val()) || 0) + amount;
                        await walletRef.set(updatedBalance);
                    }
                } catch (txnErr) {
                    const curSnap = await walletRef.once('value');
                    updatedBalance = (Number(curSnap.val()) || 0) + amount;
                    await walletRef.set(updatedBalance);
                }

                await database.ref(`customers/${cleanMobile}/walletTransactions`).push({
                    type: 'CREDIT',
                    amount: amount,
                    reason: `Wallet Recharge (${response.razorpay_payment_id || 'Razorpay'})`,
                    paymentId: response.razorpay_payment_id || '',
                    timestamp: Date.now()
                });

                customerWalletBalance = updatedBalance;
                if (typeof loadCustomerWalletAndVip === 'function') loadCustomerWalletAndVip(cleanMobile);
                if (typeof updateCustomerWalletUI === 'function') updateCustomerWalletUI();
                if (typeof recalculateBookingCheckoutBill === 'function') recalculateBookingCheckoutBill();

                if (updatedBalance >= 180) {
                    hideCustomerWalletWarningBanner();
                }
                if (inputEl) inputEl.value = '180';
                if (!isApk && typeof openCustomerWalletModal === 'function') {
                    openCustomerWalletModal();
                }
                alert(`✅ ₹${amount} तुमच्या वॉलेटमध्ये यशस्वीरित्या जमा झाले आहेत!\nनवीन बॅलन्स: ₹${updatedBalance}`);
            } catch (err) {
                console.error('Customer wallet recharge DB error:', err);
                if (!isApk && typeof openCustomerWalletModal === 'function') {
                    openCustomerWalletModal();
                }
                alert('❌ पेमेंट झाले पण वॉलेट अपडेट करताना त्रुटी आली: ' + (err.message || err));
            } finally {
                restoreBtn();
            }
        },
        modal: {
            ondismiss: function () {
                restoreBtn();
                if (!isApk && typeof openCustomerWalletModal === 'function') {
                    openCustomerWalletModal();
                }
            }
        }
    };

    try {
        if (!isApk && typeof closeCustomerWalletModal === 'function') {
            closeCustomerWalletModal();
        }
        const rzp = new Razorpay(options);
        rzp.on('payment.failed', function (resp) {
            restoreBtn();
            if (!isApk && typeof openCustomerWalletModal === 'function') {
                openCustomerWalletModal();
            }
            alert('❌ पेमेंट अयशस्वी झाले: ' + (resp && resp.error && resp.error.description ? resp.error.description : 'कृपया पुन्हा प्रयत्न करा.'));
        });
        rzp.open();
    } catch (openErr) {
        console.error('Razorpay open error:', openErr);
        restoreBtn();
        if (!isApk && typeof openCustomerWalletModal === 'function') {
            openCustomerWalletModal();
        }
        alert('❌ Razorpay उघडताना त्रुटी आली.');
    }
}
window.submitCustomerWalletRecharge = submitCustomerWalletRecharge;

function toggleWalletDeduction() {
    const webCheck = document.getElementById('useWalletBalanceCheckbox');
    const apkCheck = document.getElementById('apkUseWalletCheckbox');
    if (webCheck && apkCheck) {
        apkCheck.checked = webCheck.checked;
    }
}
window.toggleWalletDeduction = toggleWalletDeduction;

function toggleApkWalletDeduction() {
    const webCheck = document.getElementById('useWalletBalanceCheckbox');
    const apkCheck = document.getElementById('apkUseWalletCheckbox');
    if (webCheck && apkCheck) {
        webCheck.checked = apkCheck.checked;
    }
}
window.toggleApkWalletDeduction = toggleApkWalletDeduction;

// Listen to mobile input events to automatically bind wallet & VIP
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initCustomerWalletAndVip, 500);

    const inputs = ['customerMobile', 'apkCustomerMobile', 'searchMobileInput'];
    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', (e) => {
                const clean = String(e.target.value).replace(/\D/g, '').slice(-10);
                if (clean.length === 10) {
                    loadCustomerWalletAndVip(clean);
                }
            });
        }
    });
});

// =========================================================
// Pay-Per-Minute (₹3/min) Live QR, Work Meter & Material Engine
// =========================================================
let _customerLiveMeterInterval = null;
let _currentLiveMeterOrderData = null;
window._lastCustomerReceiptUrl = null;

function handleCustomerPayPerMinuteState(orderId, data) {
    _currentLiveMeterOrderData = data;
    const qrCardDesktop = document.getElementById('customerWorkStartQrCard');
    const qrCardMobile = document.getElementById('apkWorkStartQrCard');
    const meterCardDesktop = document.getElementById('customerLiveWorkMeterCard');
    const meterCardMobile = document.getElementById('apkLiveWorkMeterCard');

    // 1. Worker Reached Location -> Render Dynamic Start QR and 4-digit PIN
    if (data.status === 'Reached Location') {
        if (_customerLiveMeterInterval) {
            clearInterval(_customerLiveMeterInterval);
            _customerLiveMeterInterval = null;
        }
        if (meterCardDesktop) meterCardDesktop.classList.add('hidden');
        if (meterCardMobile) meterCardMobile.classList.add('hidden');

        if (qrCardDesktop) qrCardDesktop.classList.remove('hidden');
        if (qrCardMobile) qrCardMobile.classList.remove('hidden');

        const startPin = data.startOtp || '1234';
        const startToken = `gharmitra:start:${orderId}:${startPin}`;

        const dOtpEl = document.getElementById('customerStartOtpDisplay');
        const mOtpEl = document.getElementById('apkStartOtpDisplay');
        if (dOtpEl) dOtpEl.innerText = startPin;
        if (mOtpEl) mOtpEl.innerText = startPin;

        renderCustomerStartQr('customerWorkStartQrContainer', startToken);
        renderCustomerStartQr('apkWorkStartQrContainer', startToken);
        return;
    } else {
        if (qrCardDesktop) qrCardDesktop.classList.add('hidden');
        if (qrCardMobile) qrCardMobile.classList.add('hidden');
    }

    // 2. Work In Progress -> Activate Synchronized Live Meter with Material Breakdown
    if (data.status === 'In Progress') {
        if (meterCardDesktop) meterCardDesktop.classList.remove('hidden');
        if (meterCardMobile) meterCardMobile.classList.remove('hidden');

        const updateLiveMeterUI = () => {
            const curData = _currentLiveMeterOrderData || data;
            const now = Date.now();
            const startedAt = Number(curData.workStartedAt || now);
            let pausedSec = Number(curData.totalPausedSeconds || 0);
            if (curData.isWorkPaused && curData.workCurrentPauseStartedAt) {
                pausedSec += Math.floor((now - Number(curData.workCurrentPauseStartedAt)) / 1000);
            }
            const netActiveSec = Math.max(0, Math.floor((now - startedAt) / 1000) - pausedSec);

            const hrs = Math.floor(netActiveSec / 3600);
            const mins = Math.floor((netActiveSec % 3600) / 60);
            const secs = netActiveSec % 60;
            const timeString = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

            // Labor pricing: ₹60 base fare for first 20 mins, then ₹3/min
            const billedMins = Math.ceil(netActiveSec / 60);
            let laborFare = 60;
            if (billedMins > 20) {
                laborFare = 60 + ((billedMins - 20) * 3);
            }

            // Material Cost Breakdown
            const matCost = Number(curData.materialCost || 0);
            const matItems = curData.materialItems || 'साहित्य / स्पेअर पार्ट';
            const matReceiptUrl = curData.materialReceiptUrl || '';

            const dMatBox = document.getElementById('customerMaterialBreakdownBox');
            const mMatBox = document.getElementById('apkMaterialBreakdownBox');
            const dMatCost = document.getElementById('customerMaterialCostDisplay');
            const mMatCost = document.getElementById('apkMaterialCostDisplay');
            const dMatItems = document.getElementById('customerMaterialItemsDisplay');
            const mMatItems = document.getElementById('apkMaterialItemsDisplay');
            const dReceiptBtn = document.getElementById('customerMaterialReceiptBtn');
            const mReceiptBtn = document.getElementById('apkMaterialReceiptBtn');

            const hasMatText = curData.materialItems && String(curData.materialItems).trim().length > 0;
            if (matCost > 0 || hasMatText) {
                if (dMatBox) dMatBox.classList.remove('hidden');
                if (mMatBox) mMatBox.classList.remove('hidden');
                if (dMatCost) dMatCost.innerText = `₹${matCost}`;
                if (mMatCost) mMatCost.innerText = `₹${matCost}`;
                if (dMatItems) dMatItems.innerText = matItems;
                if (mMatItems) mMatItems.innerText = matItems;

                if (matReceiptUrl) {
                    window._lastCustomerReceiptUrl = matReceiptUrl;
                    if (dReceiptBtn) dReceiptBtn.classList.remove('hidden');
                    if (mReceiptBtn) mReceiptBtn.classList.remove('hidden');
                } else {
                    if (dReceiptBtn) dReceiptBtn.classList.add('hidden');
                    if (mReceiptBtn) mReceiptBtn.classList.add('hidden');
                }
            } else {
                if (dMatBox) dMatBox.classList.add('hidden');
                if (mMatBox) mMatBox.classList.add('hidden');
            }

            const totalCombinedFare = laborFare + matCost;

            const hhStr = String(hrs).padStart(2, '0');
            const mmStr = String(mins).padStart(2, '0');
            const ssStr = String(secs).padStart(2, '0');
            const isPausedNow = !!curData.isWorkPaused;

            const update3dDigit = (elId, nextDigitStr) => {
                const tileEl = document.getElementById(elId);
                if (!tileEl) return;
                tileEl.classList.toggle('is-paused', isPausedNow);
                if (tileEl.textContent !== nextDigitStr) {
                    tileEl.textContent = nextDigitStr;
                    tileEl.classList.remove('is-ticking');
                    void tileEl.offsetWidth;
                    tileEl.classList.add('is-ticking');
                }
            };

            update3dDigit('customerLiveTimerHrs', hhStr);
            update3dDigit('customerLiveTimerMins', mmStr);
            update3dDigit('customerLiveTimerSecs', ssStr);
            update3dDigit('apkLiveTimerHrs', hhStr);
            update3dDigit('apkLiveTimerMins', mmStr);
            update3dDigit('apkLiveTimerSecs', ssStr);

            document.querySelectorAll('[data-3d-colon]').forEach((colEl) => {
                colEl.classList.toggle('is-paused', isPausedNow);
            });

            const liveNowStr = new Date(now).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
            const startClockStr = new Date(startedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
            ['customerCurrentClockNow', 'apkCurrentClockNow'].forEach((id) => {
                const el = document.getElementById(id);
                if (el) el.innerText = liveNowStr;
            });
            ['customerWorkStartedAtText', 'apkWorkStartedAtText'].forEach((id) => {
                const el = document.getElementById(id);
                if (el) el.innerText = startClockStr;
            });

            const dAmt = document.getElementById('customerLiveWorkAmount');
            const mAmt = document.getElementById('apkLiveWorkAmount');
            if (dAmt) dAmt.innerText = `₹${totalCombinedFare}`;
            if (mAmt) mAmt.innerText = `₹${totalCombinedFare}`;

            // Pause State Indicator
            const dPauseBanner = document.getElementById('customerWorkPausedBanner');
            const mPauseBanner = document.getElementById('apkWorkPausedBanner');
            const dStatusText = document.getElementById('customerMeterStatusText');
            const mStatusText = document.getElementById('apkMeterStatusText');

            if (curData.isWorkPaused) {
                if (dPauseBanner) dPauseBanner.classList.remove('hidden');
                if (mPauseBanner) mPauseBanner.classList.remove('hidden');
                if (dStatusText) dStatusText.innerText = '⏸️ काम पॉज आहे (सामान खरेदी)';
                if (mStatusText) mStatusText.innerText = '⏸️ काम पॉज आहे';
            } else {
                if (dPauseBanner) dPauseBanner.classList.add('hidden');
                if (mPauseBanner) mPauseBanner.classList.add('hidden');
                if (dStatusText) dStatusText.innerText = '🟢 काम चालू आहे (Live Work)';
                if (mStatusText) mStatusText.innerText = '🟢 काम चालू आहे';
            }

            if (typeof updateCustomerOrderDetailsSummary === 'function') {
                updateCustomerOrderDetailsSummary(orderId, curData, {
                    timeString,
                    laborFare,
                    matCost,
                    totalCombinedFare,
                    isPaused: !!curData.isWorkPaused
                });
            }
        };

        if (_customerLiveMeterInterval) {
            clearInterval(_customerLiveMeterInterval);
            _customerLiveMeterInterval = null;
        }
        updateLiveMeterUI();
        _customerLiveMeterInterval = setInterval(updateLiveMeterUI, 1000);
        return;
    } else {
        _currentLiveMeterOrderData = null;
        if (meterCardDesktop) meterCardDesktop.classList.add('hidden');
        if (meterCardMobile) meterCardMobile.classList.add('hidden');
        if (_customerLiveMeterInterval) {
            clearInterval(_customerLiveMeterInterval);
            _customerLiveMeterInterval = null;
        }
    }

    // 3. Completed State
    if (data.status === 'Completed') {
        const finalVal = data.finalAmount || data.orderAmount;
        if (finalVal) {
            const dBud = document.getElementById('statusBudget');
            const mBud = document.getElementById('apkStatusBudget');
            if (dBud) dBud.innerText = String(finalVal).replace(/₹/g, '');
            if (mBud) mBud.innerText = `₹${String(finalVal).replace(/₹/g, '')} (${data.totalWorkMinutes || 0} मि. काम)`;
        }
    }
}

function updateCustomerOrderDetailsSummary(orderId, data, liveMetrics) {
    if (!data) return;

    const shortId = '#' + String(orderId || '').slice(-6).toUpperCase();
    const bookingDt = `${data.date || '-'} ${data.time ? '(' + data.time + ')' : ''}`.trim();

    let durationText = 'काम सुरू होणे बाकी';
    let laborFare = Number(data.laborAmount || 0);
    const matCost = liveMetrics ? Number(liveMetrics.matCost || 0) : Number(data.materialCost || 0);
    const matItems = (data.materialItems || '').trim();

    if (liveMetrics && data.status === 'In Progress') {
        durationText = liveMetrics.isPaused ? `${liveMetrics.timeString} (पॉज)` : `${liveMetrics.timeString} (चालू)`;
        laborFare = Number(liveMetrics.laborFare || 60);
    } else if (data.status === 'In Progress') {
        const now = Date.now();
        const startedAt = Number(data.workStartedAt || now);
        let pausedSec = Number(data.totalPausedSeconds || 0);
        if (data.isWorkPaused && data.workCurrentPauseStartedAt) {
            pausedSec += Math.floor((now - Number(data.workCurrentPauseStartedAt)) / 1000);
        }
        const netSec = Math.max(0, Math.floor((now - startedAt) / 1000) - pausedSec);
        const h = Math.floor(netSec / 3600);
        const m = Math.floor((netSec % 3600) / 60);
        const s = netSec % 60;
        const ts = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        durationText = data.isWorkPaused ? `${ts} (पॉज)` : `${ts} (चालू)`;
        const billedMins = Math.ceil(netSec / 60);
        laborFare = billedMins > 20 ? (60 + (billedMins - 20) * 3) : 60;
    } else if (data.status === 'Completed' || data.status === 'Payment Dispute') {
        let mins = Number(data.totalWorkMinutes || 0);
        if (!mins && data.workStartedAt && data.completedAt) {
            mins = Math.max(1, Math.ceil((Number(data.completedAt) - Number(data.workStartedAt)) / 60000));
        }
        durationText = mins > 0 ? `${mins} मिनिटे` : 'पूर्ण झाले';
        const finalAmt = Number(data.finalAmount || data.orderAmount || 0);
        if (!laborFare && finalAmt > 0) {
            laborFare = Math.max(0, finalAmt - matCost);
        }
    } else if (data.status === 'Cancelled') {
        durationText = 'रद्द (Cancelled)';
    } else if (data.status === 'Reached Location') {
        durationText = 'QR / PIN नंतर सुरू होईल';
    }

    const matText = (matCost > 0 || matItems)
        ? `${matItems ? matItems : 'साहित्य'} (₹${matCost})`
        : 'साहित्य नोंद नाही (₹0)';

    const totalFare = liveMetrics
        ? Number(liveMetrics.totalCombinedFare || (laborFare + matCost))
        : (Number(data.finalAmount || data.orderAmount || 0) || (laborFare + matCost));

    let fareText = data.budget || '₹180 / तास';
    if (data.status === 'In Progress' || data.status === 'Completed' || data.status === 'Payment Dispute' || totalFare > 0) {
        if (matCost > 0) {
            fareText = `मजुरी ₹${laborFare} + साहित्य ₹${matCost} = ₹${totalFare}`;
        } else if (totalFare > 0) {
            fareText = `₹${totalFare}`;
        }
    }

    let payStateText = `कामानंतर (${data.paymentMethod === 'online' ? 'Online' : 'UPI / Cash'})`;
    if (data.paymentStatus === 'Paid') {
        payStateText = `✅ Paid (${data.paymentMethod || 'Online'})`;
    } else if (data.status === 'Payment Dispute' || data.isPaymentDisputed) {
        payStateText = '⚠️ पेमेंट बाकी (Dispute)';
    } else if (data.status === 'Completed') {
        payStateText = data.paymentMethod ? `✅ ${data.paymentMethod}` : '✅ पूर्ण (Settled)';
    } else if (data.status === 'Cancelled') {
        payStateText = '❌ Cancelled';
    }

    if (data.materialReceiptUrl) {
        window._lastCustomerReceiptUrl = data.materialReceiptUrl;
    }

    const setVal = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.innerText = val;
    };
    const toggleReceipt = (id, show) => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('hidden', !show);
    };

    ['', 'apk'].forEach((prefix) => {
        setVal(prefix ? `${prefix}StatusOrderIdBadge` : 'statusOrderIdBadge', shortId);
        setVal(prefix ? `${prefix}StatusBookingDateTime` : 'statusBookingDateTime', bookingDt);
        setVal(prefix ? `${prefix}StatusWorkDuration` : 'statusWorkDuration', durationText);
        setVal(prefix ? `${prefix}StatusMaterialUsed` : 'statusMaterialUsed', matText);
        setVal(prefix ? `${prefix}StatusFareBreakdown` : 'statusFareBreakdown', fareText);
        setVal(prefix ? `${prefix}StatusPaymentState` : 'statusPaymentState', payStateText);
        toggleReceipt(prefix ? `${prefix}SummaryReceiptBtn` : 'statusSummaryReceiptBtn', !!data.materialReceiptUrl);
    });
}
window.updateCustomerOrderDetailsSummary = updateCustomerOrderDetailsSummary;

function renderCustomerStartQr(containerId, qrText) {
    const container = document.getElementById(containerId);
    if (!container) return;
    if (container._renderedQrText === qrText) return;
    container.innerHTML = '';
    container._renderedQrText = qrText;

    if (typeof QRCode !== 'undefined') {
        try {
            new QRCode(container, {
                text: qrText,
                width: 150,
                height: 150,
                colorDark: "#0f172a",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.M
            });
            return;
        } catch(e) {
            console.warn('QRCode library render error, using SVG fallback:', e);
        }
    }

    const img = document.createElement('img');
    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrText)}`;
    img.alt = 'Work Start QR Code';
    img.className = 'w-36 h-36 mx-auto rounded-xl';
    container.appendChild(img);
}

function openCustomerReceiptModal() {
    const url = window._lastCustomerReceiptUrl;
    if (!url) return;
    const modal = document.getElementById('customerReceiptModal');
    const img = document.getElementById('customerReceiptModalImg');
    if (img) img.src = url;
    if (modal) modal.classList.remove('hidden');
}

function closeCustomerReceiptModal() {
    const modal = document.getElementById('customerReceiptModal');
    if (modal) modal.classList.add('hidden');
}

// Two-Way Sync between Desktop and Mobile Area & Service Selects
document.addEventListener('DOMContentLoaded', () => {
    const bindSync = (id1, id2) => {
        const el1 = document.getElementById(id1);
        const el2 = document.getElementById(id2);
        if (el1 && el2) {
            el1.addEventListener('change', () => { if (el2.value !== el1.value) el2.value = el1.value; });
            el2.addEventListener('change', () => { if (el1.value !== el2.value) el1.value = el2.value; });
        }
    };
    bindSync('areaSelect', 'apkAreaSelect');
    bindSync('serviceSelect', 'apkServiceSelect');
});


// =========================================================
// AI Care Customer Support Drawer & Chat Modal Handlers
// =========================================================
function openAiCareSupportModal(role) {
    const modal = document.getElementById('aiCareDrawerModal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    } else if (typeof openCustomerSupportModal === 'function') {
        openCustomerSupportModal();
    }
}

function closeAiCareSupportModal() {
    const modal = document.getElementById('aiCareDrawerModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    } else if (typeof closeCustomerSupportModal === 'function') {
        closeCustomerSupportModal();
    }
}

window.openAiCareSupportModal = openAiCareSupportModal;
window.closeAiCareSupportModal = closeAiCareSupportModal;

// =========================================================
// Quick Time Slots, Promo Code, Re-book & Customer PDF Bill
// =========================================================
function selectCustomerTimeSlot(slotType) {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const formatDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

    let targetDate = formatDate(now);
    let targetTime = `${pad(now.getHours())}:${pad(now.getMinutes())}`;

    if (slotType === 'now') {
        const soon = new Date(now.getTime() + 15 * 60000);
        targetDate = formatDate(soon);
        targetTime = `${pad(soon.getHours())}:${pad(soon.getMinutes())}`;
    } else if (slotType === 'afternoon') {
        targetTime = '14:00';
    } else if (slotType === 'evening') {
        targetTime = '17:30';
    } else if (slotType === 'tomorrow') {
        const tmr = new Date(now.getTime() + 86400000);
        targetDate = formatDate(tmr);
        targetTime = '10:00';
    }

    ['bookingDate', 'apkBookingDate'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = targetDate;
    });
    ['bookingTime', 'apkBookingTime'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = targetTime;
    });

    if (typeof window.showSpeedyToast === 'function') {
        window.showSpeedyToast(`✅ स्लॉट निवडला: ${targetDate} (${targetTime})`, 'success');
    }
}
window.selectCustomerTimeSlot = selectCustomerTimeSlot;

function applyCustomerPromoCode() {
    const input = document.getElementById('customerPromoCodeInput');
    const statusEl = document.getElementById('customerPromoStatusText');
    const code = (input ? input.value : '').trim().toUpperCase();
    const validCodes = ['PUNE50', 'SPEEDY50', 'FIRST50', 'WELCOME'];

    if (!code) {
        alert('कृपया प्रोमो कोड टाका (उदा. PUNE50).');
        return;
    }
    if (validCodes.includes(code)) {
        window._appliedCustomerPromoCode = code;
        if (statusEl) {
            statusEl.className = 'text-[11px] font-bold text-emerald-700';
            statusEl.innerText = `🎉 कोड ${code} लागू झाला! पहिल्या बुकिंग लाभासाठी नोंदवले आहे.`;
            statusEl.classList.remove('hidden');
        }
        alert(`🎉 प्रोमो कोड ${code} लागू झाला!`);
    } else {
        window._appliedCustomerPromoCode = null;
        if (statusEl) {
            statusEl.className = 'text-[11px] font-bold text-rose-600';
            statusEl.innerText = '❌ हा प्रोमो कोड वैध नाही. PUNE50 किंवा FIRST50 वापरा.';
            statusEl.classList.remove('hidden');
        }
    }
}
window.applyCustomerPromoCode = applyCustomerPromoCode;

function rebookCustomerOrder(orderId) {
    const ord = (window._customerOrdersCache && window._customerOrdersCache[orderId]) || currentTrackedOrderData;
    if (!ord) return;

    if (ord.service) {
        ['serviceSelect', 'apkServiceSelect'].forEach((id) => {
            const el = document.getElementById(id);
            if (el) el.value = ord.service;
        });
    }
    if (ord.area) {
        ['areaSelect', 'apkAreaSelect'].forEach((id) => {
            const el = document.getElementById(id);
            if (el) el.value = ord.area;
        });
    }
    if (ord.address) {
        ['customerAddress', 'apkCustomerAddress'].forEach((id) => {
            const el = document.getElementById(id);
            if (el) el.value = ord.address;
        });
    }

    if (typeof closeMyOrdersModal === 'function') closeMyOrdersModal();
    selectCustomerTimeSlot('now');
    const form = document.getElementById('bookingForm') || document.getElementById('apkBookingForm');
    if (form) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    alert(`🔄 ${ord.service || 'सर्व्हिस'} ची माहिती भरली आहे! आता फक्त पुष्टी करा.`);
}
window.rebookCustomerOrder = rebookCustomerOrder;

function openCustomerOrderInvoice(orderId) {
    const ord = (window._customerOrdersCache && window._customerOrdersCache[orderId]) || currentTrackedOrderData;
    const modal = document.getElementById('customerInvoiceModal');
    const body = document.getElementById('customerInvoiceBody');
    if (!ord || !modal || !body) return;

    const shortId = '#' + String(orderId || '').slice(-6).toUpperCase();
    const matCost = Number(ord.materialCost || 0);
    const totalAmt = Number(ord.finalAmount || ord.orderAmount || 0);
    const laborAmt = typeof ord.laborAmount === 'number' ? ord.laborAmount : Math.max(0, totalAmt - matCost);
    const mins = Number(ord.totalWorkMinutes || 0);

    body.innerHTML = `
        <div class="flex justify-between border-b border-slate-200 pb-2">
            <span><strong>ऑर्डर ID:</strong> <span class="font-mono">${escapeHtml(shortId)}</span></span>
            <span><strong>तारीख:</strong> ${escapeHtml(ord.date || '-')}</span>
        </div>
        <p><strong>ग्राहक:</strong> ${escapeHtml(ord.customerName || '-')}</p>
        <p><strong>पत्ता:</strong> ${escapeHtml(ord.address || '-')}</p>
        <p><strong>सर्व्हिस:</strong> ${escapeHtml(ord.service || '-')}</p>
        <p><strong>कामगार:</strong> ${escapeHtml(ord.workerName || 'SpeedyHome Partner')}</p>
        <div class="border-t border-slate-200 pt-2 space-y-1">
            <div class="flex justify-between"><span>कामाचा वेळ:</span><strong>${mins > 0 ? mins + ' मिनिटे' : '-'}</strong></div>
            <div class="flex justify-between"><span>मजुरी (Labor):</span><strong>₹${laborAmt}</strong></div>
            <div class="flex justify-between"><span>साहित्य (${escapeHtml(ord.materialItems || 'काहीही नाही')}):</span><strong>₹${matCost}</strong></div>
            <div class="flex justify-between text-sm font-black text-emerald-700 border-t border-slate-200 pt-1.5">
                <span>एकूण बिल:</span><span>₹${totalAmt || (laborAmt + matCost)}</span>
            </div>
        </div>
        <p class="text-[11px] text-slate-500 pt-1"><strong>पेमेंट स्थिती:</strong> ${escapeHtml(ord.paymentStatus || 'Settled')}</p>
    `;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}
window.openCustomerOrderInvoice = openCustomerOrderInvoice;

function closeCustomerOrderInvoice() {
    const modal = document.getElementById('customerInvoiceModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}
window.closeCustomerOrderInvoice = closeCustomerOrderInvoice;


// ==========================================
// CHOOSE YOUR PROFESSIONAL (APK APP)
// ==========================================
window._apkWorkersCache = [];
window._apkAvailableOnlyFilter = false;
window._apkActiveProCategory = 'all';
window._selectedPreferredWorker = null;
window._apkModalWorkerUid = null;

function mapServiceToApkCategory(serviceName) {
    const s = String(serviceName || '').toLowerCase();
    if (s.includes('plumb')) return 'plumbing';
    if (s.includes('electr')) return 'electric';
    if (s.includes('carpent')) return 'carpentry';
    if (s.includes('paint')) return 'painting';
    if (s.includes('clean') || s.includes('bath') || s.includes('pest')) return 'cleaning';
    if (s.includes('ac')) return 'ac';
    if (s.includes('appl')) return 'appliances';
    return 'other';
}

function computeWorkerRatingStats(w) {
    let avg = 4.9;
    let count = 0;
    if (w && w.ratings && typeof w.ratings === 'object') {
        const vals = Object.values(w.ratings);
        count = vals.length;
        if (count > 0) {
            const sum = vals.reduce((acc, r) => acc + Number(r.rating || 5), 0);
            avg = Number((sum / count).toFixed(1));
        }
    } else if (w && (w.rating !== undefined || w.totalReviews !== undefined)) {
        avg = Number(w.rating || 4.9);
        count = Number(w.totalReviews || 0);
    }
    return { avg: avg.toFixed(1), count };
}

function initApkProfessionalsRealtime() {
    const listEl = document.getElementById('apkProfessionalsList');
    if (!listEl || typeof database === 'undefined') return;
    if (window._apkWorkersListenerAttached) return;
    window._apkWorkersListenerAttached = true;

    database.ref('workers').on('value', (snap) => {
        const allWorkers = snap.val() || {};
        const workerMap = new Map();

        if (allWorkers.accounts && allWorkers.accounts.workers) {
            Object.entries(allWorkers.accounts.workers).forEach(([mob, acc]) => {
                if (!acc || typeof acc !== 'object') return;
                const uid = 'local_worker_' + mob;
                workerMap.set(uid, {
                    uid,
                    name: acc.fullName || acc.name || 'SpeedyHome Partner',
                    mobile: mob,
                    service: acc.workType || acc.service || 'Cleaning',
                    area: acc.area || 'Pune',
                    isDutyOn: Boolean(acc.isDutyOn || acc.dutyStatus === 'ON'),
                    activeOrderId: acc.activeOrderId || null,
                    ratings: acc.ratings || {},
                    rating: acc.rating,
                    totalReviews: acc.totalReviews,
                    experience: acc.experience || acc.yearsExperience || 2,
                    completedJobs: Number(acc.completedJobs || acc.totalJobs || 0),
                    photo: acc.photo || acc.photoUrl || acc.selfieUrl || null,
                    verificationStatus: acc.verificationStatus || 'approved'
                });
            });
        }

        Object.entries(allWorkers).forEach(([uid, w]) => {
            if (uid === 'accounts' || !w || typeof w !== 'object') return;
            const mob = w.mobile || (uid.startsWith('local_worker_') ? uid.replace('local_worker_', '') : '');
            const existing = workerMap.get(uid) || (mob ? Array.from(workerMap.values()).find(x => x.mobile === mob) : null);
            workerMap.set(uid, {
                uid,
                name: w.name || w.fullName || (existing && existing.name) || 'SpeedyHome Partner',
                mobile: mob || (existing && existing.mobile) || '',
                service: w.service || w.workType || (existing && existing.service) || 'Cleaning',
                area: w.area || (existing && existing.area) || 'Pune',
                isDutyOn: Boolean(w.isDutyOn || w.dutyStatus === 'ON' || w.activeOrderId || (existing && existing.isDutyOn)),
                activeOrderId: w.activeOrderId || (existing && existing.activeOrderId) || null,
                ratings: w.ratings || (existing && existing.ratings) || {},
                rating: w.rating !== undefined ? w.rating : (existing && existing.rating),
                totalReviews: w.totalReviews !== undefined ? w.totalReviews : (existing && existing.totalReviews),
                experience: w.experience || w.yearsExperience || (existing && existing.experience) || 2,
                completedJobs: Number(w.completedJobs || w.totalJobs || (existing && existing.completedJobs) || 0),
                photo: w.photo || w.photoUrl || w.selfieUrl || (existing && existing.photo) || null,
                verificationStatus: w.verificationStatus || (existing && existing.verificationStatus) || 'approved'
            });
        });

        const list = Array.from(workerMap.values())
            .filter(w => w.verificationStatus !== 'rejected')
            .map(w => {
                const stats = computeWorkerRatingStats(w);
                const isBusy = Boolean(w.activeOrderId);
                const isAvailable = Boolean(w.isDutyOn && !isBusy);
                const statusKey = isBusy ? 'busy' : (isAvailable ? 'available' : 'offline');
                return {
                    ...w,
                    ratingAvg: stats.avg,
                    ratingCount: stats.count,
                    statusKey,
                    categoryKey: mapServiceToApkCategory(w.service)
                };
            });

        const rank = { available: 0, busy: 1, offline: 2 };
        list.sort((a, b) => {
            if (rank[a.statusKey] !== rank[b.statusKey]) return rank[a.statusKey] - rank[b.statusKey];
            if (Number(b.ratingAvg) !== Number(a.ratingAvg)) return Number(b.ratingAvg) - Number(a.ratingAvg);
            return b.completedJobs - a.completedJobs;
        });

        window._apkWorkersCache = list;
        renderApkProfessionalsList();
    });
}

function toggleApkAvailableWorkersOnly() {
    window._apkAvailableOnlyFilter = !window._apkAvailableOnlyFilter;
    const btn = document.getElementById('apkAvailableOnlyToggle');
    if (btn) {
        if (window._apkAvailableOnlyFilter) {
            btn.classList.add('bg-emerald-600', 'text-white', 'border-emerald-600');
            btn.classList.remove('bg-white', 'text-slate-700', 'border-slate-200');
        } else {
            btn.classList.remove('bg-emerald-600', 'text-white', 'border-emerald-600');
            btn.classList.add('bg-white', 'text-slate-700', 'border-slate-200');
        }
    }
    renderApkProfessionalsList();
}
window.toggleApkAvailableWorkersOnly = toggleApkAvailableWorkersOnly;

function renderApkProfessionalsList() {
    const sectionEl = document.getElementById('apkProfessionalsSection');
    const listEl = document.getElementById('apkProfessionalsList');
    const countBadge = document.getElementById('apkAvailableWorkersCountBadge');
    if (!listEl) return;

    const q = (window._apkSearchQuery || '').trim().toLowerCase();
    if (!q) {
        if (sectionEl) sectionEl.classList.add('hidden');
        return;
    }
    if (sectionEl) sectionEl.classList.remove('hidden');

    const all = (window._apkWorkersCache || []).filter(w => w.isDutyOn === true && w.statusKey !== 'offline');
    const availableCount = all.filter(w => w.statusKey === 'available').length;
    if (countBadge) {
        countBadge.innerText = `${availableCount} On Duty`;
    }

    const activeCat = (window._apkActiveProCategory || 'all').toLowerCase();
    const filtered = all.filter(w => {
        if (window._apkAvailableOnlyFilter && w.statusKey !== 'available') return false;
        if (
            !String(w.name || '').toLowerCase().includes(q) &&
            !String(w.service || '').toLowerCase().includes(q) &&
            !String(w.area || '').toLowerCase().includes(q)
        ) {
            return false;
        }
        if (activeCat !== 'all' && w.categoryKey !== activeCat && !String(w.service || '').toLowerCase().includes(activeCat)) {
            return false;
        }
        return true;
    });

    if (filtered.length === 0) {
        listEl.innerHTML = `
            <div class="bg-white rounded-2xl p-4 border border-slate-200 text-center space-y-1.5">
                <p class="text-xs font-bold text-slate-700">सध्या या शोधासाठी कोणताही On-Duty कारागीर उपलब्ध नाही.</p>
                <p class="text-[10px] text-slate-500">थेट Instant Booking करा — आम्ही जवळचा कारागीर पाठवू.</p>
            </div>
        `;
        return;
    }

    const defaultAvatar = 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=200&auto=format&fit=crop&q=80';
    listEl.innerHTML = filtered.slice(0, 12).map(w => {
        const photoUrl = w.photo || defaultAvatar;
        const statusBadge = w.statusKey === 'available'
            ? '<span class="inline-flex items-center gap-1 text-[9px] font-black px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">🟢 Available</span>'
            : '<span class="inline-flex items-center gap-1 text-[9px] font-black px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">🟡 Busy</span>';

        const expText = `${w.experience || 2}+ yrs exp`;
        const jobsText = `${w.completedJobs || 0} jobs`;
        const reviewsText = w.ratingCount > 0 ? `(${w.ratingCount})` : '(New)';

        return `
            <div onclick="openApkWorkerProfileModal('${escapeHtml(w.uid)}')" class="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex items-center gap-3 cursor-pointer active:scale-[0.99]">
                <div class="relative shrink-0">
                    <img src="${escapeHtml(photoUrl)}" alt="${escapeHtml(w.name)}" onerror="this.onerror=null;this.src='${defaultAvatar}';" class="w-16 h-16 rounded-2xl object-cover border border-slate-200 bg-slate-100">
                    <span class="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-blue-600 text-white text-[9px] font-black flex items-center justify-center border-2 border-white shadow-xs" title="Verified">✓</span>
                </div>
                <div class="flex-1 min-w-0 space-y-1">
                    <div class="flex items-start justify-between gap-1.5">
                        <div class="min-w-0">
                            <h4 class="text-xs font-black text-slate-900 truncate">${escapeHtml(w.name)}</h4>
                            <p class="text-[10px] font-bold text-emerald-700 truncate">${escapeHtml(w.service)} • ₹3/min</p>
                        </div>
                        ${statusBadge}
                    </div>
                    <div class="flex flex-wrap items-center gap-2 text-[10px] text-slate-600 font-semibold">
                        <span class="text-amber-600 font-black">★ ${escapeHtml(w.ratingAvg)} <span class="text-slate-400 font-medium">${reviewsText}</span></span>
                        <span class="text-slate-300">•</span>
                        <span>🧰 ${escapeHtml(expText)}</span>
                        <span class="text-slate-300">•</span>
                        <span>✅ ${escapeHtml(jobsText)}</span>
                    </div>
                    <div class="flex items-center justify-between pt-0.5">
                        <span class="text-[10px] text-slate-400 truncate">📍 ${escapeHtml(w.area || 'Pune')}</span>
                        <button type="button" onclick="event.stopPropagation(); bookSelectedApkWorker('${escapeHtml(w.uid)}')" class="px-3 py-1 rounded-full bg-[#0b5f3a] hover:bg-emerald-700 text-white font-black text-[10px] shadow-xs transition cursor-pointer">
                            Book Now
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}
window.renderApkProfessionalsList = renderApkProfessionalsList;

function openApkWorkerProfileModal(uid) {
    const w = (window._apkWorkersCache || []).find(x => x.uid === uid);
    if (!w) return;
    window._apkModalWorkerUid = uid;

    const modal = document.getElementById('apkWorkerProfileModal');
    if (!modal) return;

    const defaultAvatar = 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&auto=format&fit=crop&q=80';
    const photoEl = document.getElementById('apkWorkerModalPhoto');
    if (photoEl) photoEl.src = w.photo || defaultAvatar;

    const nameEl = document.getElementById('apkWorkerModalName');
    if (nameEl) nameEl.innerText = w.name || 'SpeedyHome Partner';

    const subEl = document.getElementById('apkWorkerModalSub');
    if (subEl) subEl.innerText = `📍 ${w.area || 'Pune'} • ${w.service || 'Home Service'}`;

    const pillEl = document.getElementById('apkWorkerModalStatusPill');
    if (pillEl) {
        if (w.statusKey === 'available') {
            pillEl.className = 'absolute top-4 right-4 text-[11px] font-black px-3 py-1 rounded-full shadow-md backdrop-blur-xs bg-emerald-500 text-white';
            pillEl.innerText = '🟢 Available Now';
        } else if (w.statusKey === 'busy') {
            pillEl.className = 'absolute top-4 right-4 text-[11px] font-black px-3 py-1 rounded-full shadow-md backdrop-blur-xs bg-amber-500 text-slate-950';
            pillEl.innerText = '🟡 Currently Busy';
        } else {
            pillEl.className = 'absolute top-4 right-4 text-[11px] font-black px-3 py-1 rounded-full shadow-md backdrop-blur-xs bg-slate-700 text-white';
            pillEl.innerText = '⚪ Offline';
        }
    }

    const jobsEl = document.getElementById('apkWorkerModalJobs');
    if (jobsEl) jobsEl.innerText = `${w.completedJobs || 0}+`;

    const expEl = document.getElementById('apkWorkerModalExp');
    if (expEl) expEl.innerText = `${w.experience || 2}+ Yrs`;

    const ratingEl = document.getElementById('apkWorkerModalRating');
    if (ratingEl) ratingEl.innerText = `★ ${w.ratingAvg || '4.9'}`;

    const revEl = document.getElementById('apkWorkerModalReviews');
    if (revEl) revEl.innerText = w.ratingCount > 0 ? `${w.ratingCount} Reviews` : 'Verified Rating';

    const bioEl = document.getElementById('apkWorkerModalBio');
    if (bioEl) {
        bioEl.innerText = `${w.name} हे ${w.service} क्षेत्रातील ${w.experience || 2}+ वर्षांचा अनुभव असलेले Aadhaar व Police व्हेरिफाईड कारागीर आहेत (${w.area || 'Pune'}).`;
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}
window.openApkWorkerProfileModal = openApkWorkerProfileModal;

function closeApkWorkerProfileModal() {
    const modal = document.getElementById('apkWorkerProfileModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}
window.closeApkWorkerProfileModal = closeApkWorkerProfileModal;

function bookSelectedApkWorker(uid) {
    const targetUid = uid || window._apkModalWorkerUid;
    const w = (window._apkWorkersCache || []).find(x => x.uid === targetUid);
    if (!w) return;

    window._selectedPreferredWorker = {
        uid: w.uid,
        name: w.name,
        mobile: w.mobile,
        service: w.service,
        photo: w.photo || '',
        rating: w.ratingAvg || '4.9'
    };

    closeApkWorkerProfileModal();

    const banner = document.getElementById('apkSelectedProfessionalBanner');
    const defaultAvatar = 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=100&auto=format&fit=crop&q=80';
    if (banner) {
        const photoEl = document.getElementById('apkSelectedProPhoto');
        const nameEl = document.getElementById('apkSelectedProName');
        const ratingEl = document.getElementById('apkSelectedProRating');
        if (photoEl) photoEl.src = w.photo || defaultAvatar;
        if (nameEl) nameEl.innerText = w.name;
        if (ratingEl) ratingEl.innerText = `★ ${w.ratingAvg || '4.9'}`;
        banner.classList.remove('hidden');
        banner.classList.add('flex');
    }

    const serviceSel = document.getElementById('apkServiceSelect');
    if (serviceSel && w.service) {
        const opts = Array.from(serviceSel.options);
        const match = opts.find(o => o.value.toLowerCase() === String(w.service).toLowerCase() || String(w.service).toLowerCase().includes(o.value.toLowerCase()));
        if (match) serviceSel.value = match.value;
    }

    if (typeof openQuickBookingSheet === 'function') {
        openQuickBookingSheet('instant');
    }
    if (typeof window.showSpeedyToast === 'function') {
        window.showSpeedyToast(`👷 ${w.name} निवडले आहेत!`, 'success');
    }
}
window.bookSelectedApkWorker = bookSelectedApkWorker;

function clearApkSelectedProfessional() {
    window._selectedPreferredWorker = null;
    const banner = document.getElementById('apkSelectedProfessionalBanner');
    if (banner) {
        banner.classList.add('hidden');
        banner.classList.remove('flex');
    }
}
window.clearApkSelectedProfessional = clearApkSelectedProfessional;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApkProfessionalsRealtime);
} else {
    initApkProfessionalsRealtime();
}


// ==========================================
// CUSTOMER HEADER & PROFILE EMAIL PHOTO AVATAR
// ==========================================
function speedySimpleMd5(str) {
    function rl(v, s) { return (v << s) | (v >>> (32 - s)); }
    function au(x, y) {
        const x4 = x & 0x40000000, y4 = y & 0x40000000;
        const x8 = x & 0x80000000, y8 = y & 0x80000000;
        const r = (x & 0x3FFFFFFF) + (y & 0x3FFFFFFF);
        if (x4 & y4) return r ^ 0x80000000 ^ x8 ^ y8;
        if (x4 | y4) return (r & 0x40000000) ? (r ^ 0xC0000000 ^ x8 ^ y8) : (r ^ 0x40000000 ^ x8 ^ y8);
        return r ^ x8 ^ y8;
    }
    function f(x, y, z) { return (x & y) | ((~x) & z); }
    function g(x, y, z) { return (x & z) | (y & (~z)); }
    function h(x, y, z) { return x ^ y ^ z; }
    function ii(x, y, z) { return y ^ (x | (~z)); }
    function ff(a, b, c, d, x, s, ac) { a = au(a, au(au(f(b, c, d), x), ac)); return au(rl(a, s), b); }
    function gg(a, b, c, d, x, s, ac) { a = au(a, au(au(g(b, c, d), x), ac)); return au(rl(a, s), b); }
    function hh(a, b, c, d, x, s, ac) { a = au(a, au(au(h(b, c, d), x), ac)); return au(rl(a, s), b); }
    function iii(a, b, c, d, x, s, ac) { a = au(a, au(au(ii(b, c, d), x), ac)); return au(rl(a, s), b); }
    function cwa(s) {
        const l = s.length;
        const n = (((l + 8) - ((l + 8) % 64)) / 64 + 1) * 16;
        const w = Array(n - 1).fill(0);
        let bp = 0, bc = 0;
        while (bc < l) {
            const wc = (bc - (bc % 4)) / 4;
            bp = (bc % 4) * 8;
            w[wc] = w[wc] | (s.charCodeAt(bc) << bp);
            bc++;
        }
        const wc = (bc - (bc % 4)) / 4;
        bp = (bc % 4) * 8;
        w[wc] = w[wc] | (0x80 << bp);
        w[n - 2] = l << 3;
        w[n - 1] = l >>> 29;
        return w;
    }
    function wh(v) {
        let out = '', t = '';
        for (let c = 0; c <= 3; c++) {
            t = '0' + ((v >>> (c * 8)) & 255).toString(16);
            out += t.substr(t.length - 2, 2);
        }
        return out;
    }
    const x = cwa(unescape(encodeURIComponent(str)));
    let a = 0x67452301, b = 0xEFCDAB89, c = 0x98BADCFE, d = 0x10325476;
    const S11=7,S12=12,S13=17,S14=22,S21=5,S22=9,S23=14,S24=20,S31=4,S32=11,S33=16,S34=23,S41=6,S42=10,S43=15,S44=21;
    for (let k = 0; k < x.length; k += 16) {
        const AA=a, BB=b, CC=c, DD=d;
        a=ff(a,b,c,d,x[k+0],S11,0xD76AA478);d=ff(d,a,b,c,x[k+1],S12,0xE8C7B756);c=ff(c,d,a,b,x[k+2],S13,0x242070DB);b=ff(b,c,d,a,x[k+3],S14,0xC1BDCEEE);
        a=ff(a,b,c,d,x[k+4],S11,0xF57C0FAF);d=ff(d,a,b,c,x[k+5],S12,0x4787C62A);c=ff(c,d,a,b,x[k+6],S13,0xA8304613);b=ff(b,c,d,a,x[k+7],S14,0xFD469501);
        a=ff(a,b,c,d,x[k+8],S11,0x698098D8);d=ff(d,a,b,c,x[k+9],S12,0x8B44F7AF);c=ff(c,d,a,b,x[k+10],S13,0xFFFF5BB1);b=ff(b,c,d,a,x[k+11],S14,0x895CD7BE);
        a=ff(a,b,c,d,x[k+12],S11,0x6B901122);d=ff(d,a,b,c,x[k+13],S12,0xFD987193);c=ff(c,d,a,b,x[k+14],S13,0xA679438E);b=ff(b,c,d,a,x[k+15],S14,0x49B40821);
        a=gg(a,b,c,d,x[k+1],S21,0xF61E2562);d=gg(d,a,b,c,x[k+6],S22,0xC040B340);c=gg(c,d,a,b,x[k+11],S23,0x265E5A51);b=gg(b,c,d,a,x[k+0],S24,0xE9B6C7AA);
        a=gg(a,b,c,d,x[k+5],S21,0xD62F105D);d=gg(d,a,b,c,x[k+10],S22,0x02441453);c=gg(c,d,a,b,x[k+15],S23,0xD8A1E681);b=gg(b,c,d,a,x[k+4],S24,0xE7D3FBC8);
        a=gg(a,b,c,d,x[k+9],S21,0x21E1CDE6);d=gg(d,a,b,c,x[k+14],S22,0xC33707D6);c=gg(c,d,a,b,x[k+3],S23,0xF4D50D87);b=gg(b,c,d,a,x[k+8],S24,0x455A14ED);
        a=gg(a,b,c,d,x[k+13],S21,0xA9E3E905);d=gg(d,a,b,c,x[k+2],S22,0xFCEFA3F8);c=gg(c,d,a,b,x[k+7],S23,0x676F02D9);b=gg(b,c,d,a,x[k+12],S24,0x8D2A4C8A);
        a=hh(a,b,c,d,x[k+5],S31,0xFFFA3942);d=hh(d,a,b,c,x[k+8],S32,0x8771F681);c=hh(c,d,a,b,x[k+11],S33,0x6D9D6122);b=hh(b,c,d,a,x[k+14],S34,0xFDE5380C);
        a=hh(a,b,c,d,x[k+1],S31,0xA4BEEA44);d=hh(d,a,b,c,x[k+4],S32,0x4BDECFA9);c=hh(c,d,a,b,x[k+7],S33,0xF6BB4B60);b=hh(b,c,d,a,x[k+10],S34,0xBEBFBC70);
        a=hh(a,b,c,d,x[k+13],S31,0x289B7EC6);d=hh(d,a,b,c,x[k+0],S32,0xEAA127FA);c=hh(c,d,a,b,x[k+3],S33,0xD4EF3085);b=hh(b,c,d,a,x[k+6],S34,0x04881D05);
        a=hh(a,b,c,d,x[k+9],S31,0xD9D4D039);d=hh(d,a,b,c,x[k+12],S32,0xE6DB99E5);c=hh(c,d,a,b,x[k+15],S33,0x1FA27CF8);b=hh(b,c,d,a,x[k+2],S34,0xC4AC5665);
        a=iii(a,b,c,d,x[k+0],S41,0xF4292244);d=iii(d,a,b,c,x[k+7],S42,0x432AFF97);c=iii(c,d,a,b,x[k+14],S43,0xAB9423A7);b=iii(b,c,d,a,x[k+5],S44,0xFC93A039);
        a=iii(a,b,c,d,x[k+12],S41,0x655B59C3);d=iii(d,a,b,c,x[k+3],S42,0x8F0CCC92);c=iii(c,d,a,b,x[k+10],S43,0xFFEFF47D);b=iii(b,c,d,a,x[k+1],S44,0x85845DD1);
        a=iii(a,b,c,d,x[k+8],S41,0x6FA87E4F);d=iii(d,a,b,c,x[k+15],S42,0xFE2CE6E0);c=iii(c,d,a,b,x[k+6],S43,0xA3014314);b=iii(b,c,d,a,x[k+13],S44,0x4E0811A1);
        a=iii(a,b,c,d,x[k+4],S41,0xF7537E82);d=iii(d,a,b,c,x[k+11],S42,0xBD3AF235);c=iii(c,d,a,b,x[k+2],S43,0x2AD7D2BB);b=iii(b,c,d,a,x[k+9],S44,0xEB86D391);
        a=au(a,AA);b=au(b,BB);c=au(c,CC);d=au(d,DD);
    }
    return (wh(a) + wh(b) + wh(c) + wh(d)).toLowerCase();
}

function applyAvatarPhotoOrInitial(el, photoUrl, fallbackInitial) {
    if (!el) return;
    if (photoUrl) {
        const img = document.createElement('img');
        img.src = photoUrl;
        img.alt = 'Profile';
        img.className = 'w-full h-full object-cover rounded-full';
        img.onerror = function () {
            el.textContent = fallbackInitial || 'U';
        };
        el.innerHTML = '';
        el.appendChild(img);
    } else {
        el.textContent = fallbackInitial || 'U';
    }
}

function renderCustomerHeaderAndProfileAvatar(fallbackInitial) {
    const apkHeadInit = document.getElementById('apkHeaderAvatarInitial');
    const apkProfLetter = document.getElementById('apkProfileAvatarLetter');
    const prof = customerProfile || {};
    const nameStr = prof.fullName || prof.name || '';
    const initChar = fallbackInitial || (nameStr ? nameStr.trim().charAt(0).toUpperCase() : 'U');

    const authUser = (window.firebase && firebase.auth) ? firebase.auth().currentUser : null;
    const email = (prof.email || (authUser && authUser.email) || '').trim().toLowerCase();
    let photoUrl = prof.photo || prof.photoUrl || prof.photoURL || (authUser && authUser.photoURL) || '';

    if (!photoUrl && email) {
        photoUrl = `https://www.gravatar.com/avatar/${speedySimpleMd5(email)}?s=160&d=404`;
    }

    applyAvatarPhotoOrInitial(apkHeadInit, photoUrl, initChar);
    applyAvatarPhotoOrInitial(apkProfLetter, photoUrl, initChar);

    // Check Firebase RTDB for uploaded customer photo if not already in local session
    const mob = String(prof.mobile || '').replace(/\D/g, '').slice(-10);
    if (!window._custPhotoFetchedFromDb && mob && typeof database !== 'undefined') {
        window._custPhotoFetchedFromDb = true;
        Promise.all([
            database.ref('customers/' + mob + '/photoUrl').once('value').catch(() => null),
            database.ref('workers/accounts/customers/' + mob + '/photoUrl').once('value').catch(() => null)
        ]).then(([s1, s2]) => {
            const dbPhoto = (s1 && s1.val()) || (s2 && s2.val()) || '';
            if (dbPhoto) {
                try {
                    if (customerProfile) {
                        customerProfile.photo = dbPhoto;
                        customerProfile.photoUrl = dbPhoto;
                        localStorage.setItem('current_user_session', JSON.stringify(customerProfile));
                        localStorage.setItem('speedy_user_session', JSON.stringify(customerProfile));
                    }
                } catch (e) {}
                applyAvatarPhotoOrInitial(apkHeadInit, dbPhoto, initChar);
                applyAvatarPhotoOrInitial(apkProfLetter, dbPhoto, initChar);
            }
        });
    }
}
window.renderCustomerHeaderAndProfileAvatar = renderCustomerHeaderAndProfileAvatar;

function handleApkCustomerProfilePhotoUpload(event) {
    const file = event && event.target && event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
        const img = new Image();
        img.onload = async function () {
            const canvas = document.createElement('canvas');
            const maxDim = 256;
            const scale = Math.min(maxDim / img.width, maxDim / img.height, 1);
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.82);

            try {
                if (customerProfile) {
                    customerProfile.photo = dataUrl;
                    customerProfile.photoUrl = dataUrl;
                    localStorage.setItem('current_user_session', JSON.stringify(customerProfile));
                    localStorage.setItem('speedy_user_session', JSON.stringify(customerProfile));
                }
            } catch (err) {}

            renderCustomerHeaderAndProfileAvatar();

            const mob = String((customerProfile && customerProfile.mobile) || '').replace(/\D/g, '').slice(-10);
            if (mob && typeof database !== 'undefined') {
                try {
                    await Promise.all([
                        database.ref('customers/' + mob).update({ photoUrl: dataUrl, photo: dataUrl }),
                        database.ref('workers/accounts/customers/' + mob).update({ photoUrl: dataUrl, photo: dataUrl })
                    ]);
                } catch (err) {}
            }
            if (typeof window.showSpeedyToast === 'function') {
                window.showSpeedyToast('✅ प्रोफाइल फोटो अपडेट झाला!', 'success');
            }
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}
window.handleApkCustomerProfilePhotoUpload = handleApkCustomerProfilePhotoUpload;

if (window.firebase && firebase.auth) {
    try {
        firebase.auth().onAuthStateChanged((user) => {
            if (user && user.photoURL && typeof renderCustomerHeaderAndProfileAvatar === 'function') {
                renderCustomerHeaderAndProfileAvatar();
            }
        });
    } catch (e) {}
}


// ==========================================
// PRO APK APP FEATURES: SEARCH, SERVICE DETAIL, BOOK AGAIN, PROMO, NOTIFS, 4-STEP TRACKER
// ==========================================
window._apkSearchQuery = '';
window._apkNotificationsHistory = [];
window._apkLatestOrderForRebook = null;

function filterApkBySearch(query) {
    window._apkSearchQuery = String(query || '').trim().toLowerCase();
    const clearBtn = document.getElementById('apkServiceSearchClearBtn');
    if (clearBtn) {
        if (window._apkSearchQuery) {
            clearBtn.classList.remove('hidden');
            clearBtn.classList.add('flex');
        } else {
            clearBtn.classList.add('hidden');
            clearBtn.classList.remove('flex');
        }
    }
    const cards = document.querySelectorAll('.apk-catalog-card');
    cards.forEach(card => {
        const text = (card.innerText || '').toLowerCase();
        const cat = (card.getAttribute('data-category') || '').toLowerCase();
        if (!window._apkSearchQuery || text.includes(window._apkSearchQuery) || cat.includes(window._apkSearchQuery)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
    if (typeof renderApkProfessionalsList === 'function') {
        renderApkProfessionalsList();
    }
}
window.filterApkBySearch = filterApkBySearch;

function clearApkServiceSearch() {
    const inp = document.getElementById('apkServiceSearchInput');
    if (inp) inp.value = '';
    filterApkBySearch('');
}
window.clearApkServiceSearch = clearApkServiceSearch;

function openApkServiceDetailSheet(serviceName, defaultBudget) {
    const sheet = document.getElementById('apkServiceDetailSheet');
    if (!sheet) {
        if (typeof openQuickBookingSheet === 'function') openQuickBookingSheet('instant');
        return;
    }
    const titleEl = document.getElementById('apkDetailServiceTitle');
    const rateEl = document.getElementById('apkDetailServiceRate');
    const chargeEl = document.getElementById('apkDetailServiceChargeValue');
    const iconEl = document.getElementById('apkDetailServiceIcon');
    const photoEl = document.getElementById('apkDetailServicePhoto');
    const listEl = document.getElementById('apkDetailIncludedList');

    const displayName = (serviceName === 'Glass & Aluminium') ? 'Glass & Sliding' : (serviceName || 'Home Service');
    if (titleEl) titleEl.innerText = displayName;
    if (rateEl) rateEl.innerText = defaultBudget || '₹200';
    if (chargeEl) chargeEl.innerText = defaultBudget || '₹200';

    const s = String(serviceName || '').toLowerCase();
    let icon = '🛠️';
    let photo = 'assets/services/painting.jpg';
    let items = [
        'Aadhaar व Police व्हेरिफाईड अनुभवी कारागीर',
        'संपूर्ण तपासणी व पारदर्शक दरपत्रक',
        '७ दिवसांची मोफत सर्व्हिस गॅरंटी'
    ];

    if (s.includes('paint')) {
        icon = '🎨';
        photo = 'assets/services/painting.jpg';
        items = [
            'इंटीरियर व एक्सटीरियर वॉल पेंटिंग (₹20/sq ft)',
            'वॉल पुट्टी, प्रायमर, सँडिंग व स्मूद फिनिशिंग',
            'फर्निचर व फ्लोअरिंग कव्हर करून स्वच्छ काम',
            'ओलावा/क्रॅक टच-अप व सिंगल रूम रिपेंटिंग'
        ];
    } else if (s.includes('bath')) {
        icon = '🚿';
        photo = 'assets/services/bathroom.jpg';
        items = [
            'बाथरूम फ्लोअर व वॉल टाइल्स डीप स्क्रबिंग (₹4/min)',
            'कमोड, वॉशबेसिन, नळ व शॉवर हार्ड-वॉटर डाग काढणे',
            'अँटी-बॅक्टेरियल सॅनिटायझेशन व दुर्गंधी मुक्त स्वच्छता',
            'एक्झॉस्ट फॅन व ग्लास पार्टिशन क्लिनिंग'
        ];
    } else if (s.includes('clean')) {
        icon = '🧹';
        photo = 'assets/services/cleaning.jpg';
        items = [
            'संपूर्ण घर, किचन व हॉल डीप क्लिनिंग (₹3/min)',
            'ओटा, गॅस स्टोव्ह, टाइल्स व कॅबिनेटवरील तेलकटपणा साफ करणे',
            'फ्लोअर मॉबिंग, डस्टिंग, खिडक्या व पंखे स्वच्छता',
            'इको-फ्रेंडली व सुरक्षित क्लिनिंग केमिकल्सचा वापर'
        ];
    } else if (s.includes('appl')) {
        icon = '🔌';
        photo = 'assets/services/appliances.jpg';
        items = [
            'AC सर्व्हिसिंग, कूलिंग व गॅस चेक, तसेच LED TV व DTH माउंटिंग (₹200)',
            'वॉशिंग मशीन (Top/Front Load), फ्रिज व मायक्रोवेव्ह रिपेअर',
            'गिझर, मिक्सर, चिमणी व वॉटर प्युरिफायर (RO) सर्व्हिसिंग',
            'मूळ स्पेअर पार्ट्स व अचूक फॉल्ट डायग्नोसिस'
        ];
    } else if (s.includes('plumb')) {
        icon = '🚰';
        photo = 'assets/services/plumbing.jpg';
        items = [
            'नळ (Tap), सिंक, शावर व पाईप लीकेज दुरुस्ती (₹3/min)',
            'वॉशबेसिन, कमोड, फ्लश टँक व जेट स्प्रे इन्स्टॉलेशन',
            'ब्लॉक झालेली ड्रेनेज लाइन व सिंक पाइप साफ करणे',
            'वॉटर टँक, मोटर कनेक्शन व प्रेशर पंप फिटिंग'
        ];
    } else if (s.includes('electr')) {
        icon = '💡';
        photo = 'assets/services/electrician.jpg';
        items = [
            'स्विचबोर्ड, सॉकेट, फॅन, ट्यूबलाइट व झूमर फिटिंग (₹200)',
            'MCB, ELCB, इन्व्हर्टर कनेक्शन व शॉर्ट-सर्किट दुरुस्ती',
            'नवीन वायरिंग, बेल, गिझर पॉइंट व AC पॉवर सॉकेट काम',
            'सुरक्षित व्होल्टेज तपासणी व अर्थिंग टेस्टिंग'
        ];
    } else if (s.includes('carpent')) {
        icon = '🪚';
        photo = 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&auto=format&fit=crop&q=80';
        items = [
            'दरवाजे, कपाट (Wardrobe), ड्रॉवर व बिजागरे (Hinges) दुरुस्ती (₹20/sq ft)',
            'कस्टम फर्निचर, किचन ट्रॉली, बेड व शेल्फ तयार करणे',
            'फर्निचर पॉलिशिंग, लॅमिनेट फिक्सिंग व मोडून गेलेले जॉइंट्स जोडणे',
            'पडदे रॉड, आरसा व वॉल कॅबिनेट फिटिंग'
        ];
    } else if (s.includes('mason')) {
        icon = '🧱';
        photo = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&auto=format&fit=crop&q=80';
        items = [
            'फ्लोअर व वॉल टाइल्स, मार्बल व ग्रॅनाइट बसवणे (₹200/sq ft)',
            'भिंतींचे प्लास्टर, क्रॅक रिपेअर व सिमेंट वॉटरप्रूफिंग',
            'बाथरूम, बाल्कनी व टेरेस लिकेज सीलिंग व ग्राउटिंग',
            'ब्रिकवर्क, किचन प्लॅटफॉर्म व लहान बांधकाम दुरुस्ती'
        ];
    } else if (s.includes('lock')) {
        icon = '🔑';
        photo = 'https://images.unsplash.com/photo-1558002038-1055907df827?w=400&auto=format&fit=crop&q=80';
        items = [
            'मुख्य दरवाजा, कपाट व डिजिटल/स्मार्ट लॉक बसवणे व उघडणे (₹200)',
            'अडकलेले किंवा तुटलेले कुलूप बदलणे व दुरुस्ती',
            'डुप्लिकेट चावी व हाय-सिक्युरिटी लॅच इन्स्टॉलेशन',
            'दरवाजाला इजा न करता तात्काळ लॉक अनलॉकिंग'
        ];
    } else if (s.includes('pest')) {
        icon = '🐜';
        photo = 'assets/services/pest-control.jpg';
        items = [
            'झुरळ (Cockroach), मुंग्या व पालींसाठी जेल व स्प्रे ट्रीटमेंट (₹20/sq ft)',
            'वाळवी (Termite) व बेड-बग्स (ढेकूण) नियंत्रण',
            'किचन, बाथरूम व संपूर्ण घराचे सुरक्षित हर्बल/ओडरलेस स्प्रे',
            'लहान मुले व पाळीव प्राण्यांसाठी पूर्णपणे सुरक्षित केमिकल्स'
        ];
    } else if (s.includes('garden')) {
        icon = '🌱';
        photo = 'assets/services/gardening.jpg';
        items = [
            'बाल्कनी, टेरेस गार्डन व लॉन ट्रिमिंग व देखभाल (₹300/hour)',
            'कुंड्या बदलणे (Repotting), खत घालणे व माती तयार करणे',
            'वाळलेली पाने काढणे, रोपांची छाटणी व कीड संरक्षण',
            'ड्रिप इरिगेशन सेटअप व नवीन शोभिवंत झाडे लावणे'
        ];
    } else if (s.includes('glass') || s.includes('slid')) {
        icon = '🪟';
        photo = 'assets/services/glass-aluminium.jpg';
        items = [
            'अॅल्युमिनियम स्लायडिंग खिडक्या, ट्रॅक व रोलर दुरुस्ती (₹20/sq ft)',
            'टफन ग्लास (Toughened Glass), आरसा व मॉस्किटो नेट फिटिंग',
            'खिडकीच्या काचा बदलणे, सिलिकॉन सीलिंग व वॉटरप्रूफिंग',
            'ऑफिस ग्लास पार्टिशन व बाल्कनी स्लायडिंग काम'
        ];
    } else if (s.includes('mov')) {
        icon = '📦';
        photo = 'assets/services/moving-shifting.jpg';
        items = [
            'घर व ऑफिस शिफ्टिंगसाठी सुरक्षित पॅकिंग व लोडिंग (₹40/km)',
            'टीव्ही, फ्रिज, काचेच्या वस्तू व फर्निचर बबल-रॅप पॅकिंग',
            'फर्निचर डिसमँटलिंग व नवीन ठिकाणी री-असेंबली',
            'प्रशिक्षित कामगार व वेळेवर सुरक्षित डिलिव्हरी'
        ];
    }

    if (iconEl) iconEl.innerText = icon;
    if (photoEl) {
        photoEl.src = photo;
        photoEl.alt = displayName;
    }
    if (listEl) {
        listEl.innerHTML = items.map(i => `<li>${escapeHtml(i)}</li>`).join('');
    }

    sheet.classList.remove('hidden');
    sheet.classList.add('flex');
}
window.openApkServiceDetailSheet = openApkServiceDetailSheet;

function closeApkServiceDetailSheet() {
    const sheet = document.getElementById('apkServiceDetailSheet');
    if (sheet) {
        sheet.classList.add('hidden');
        sheet.classList.remove('flex');
    }
}
window.closeApkServiceDetailSheet = closeApkServiceDetailSheet;

function proceedFromServiceDetailToBooking() {
    closeApkServiceDetailSheet();
    if (typeof openQuickBookingSheet === 'function') {
        openQuickBookingSheet('instant');
    }
}
window.proceedFromServiceDetailToBooking = proceedFromServiceDetailToBooking;

function applyApkPromoAndBook(code) {
    window._appliedCustomerPromoCode = code || 'PUNE50';
    const promoInput = document.getElementById('customerPromoCodeInput');
    if (promoInput) promoInput.value = window._appliedCustomerPromoCode;
    if (typeof openQuickBookingSheet === 'function') {
        openQuickBookingSheet('instant');
    }
    if (typeof window.showSpeedyToast === 'function') {
        window.showSpeedyToast(`🎉 प्रोमो कोड ${window._appliedCustomerPromoCode} लागू केला!`, 'success');
    }
}
window.applyApkPromoAndBook = applyApkPromoAndBook;

function populateApkBookAgainCard(ordersObj) {
    const card = document.getElementById('apkBookAgainCard');
    const nameEl = document.getElementById('apkBookAgainServiceName');
    if (!card || !nameEl || !ordersObj) return;
    const entries = Object.entries(ordersObj);
    if (entries.length === 0) {
        card.classList.add('hidden');
        return;
    }
    entries.sort((a, b) => Number((b[1] && b[1].timestamp) || 0) - Number((a[1] && a[1].timestamp) || 0));
    const [oid, ord] = entries[0];
    if (!ord || !ord.service) return;
    window._apkLatestOrderForRebook = { oid, ord };
    nameEl.innerText = `${ord.service} • ${ord.area || 'Pune'}`;
    card.classList.remove('hidden');
    card.classList.add('flex');
}
window.populateApkBookAgainCard = populateApkBookAgainCard;

function rebookLatestApkOrder() {
    const item = window._apkLatestOrderForRebook;
    if (!item || !item.ord) return;
    const serviceSel = document.getElementById('apkServiceSelect');
    if (serviceSel && item.ord.service) {
        const opts = Array.from(serviceSel.options);
        const match = opts.find(o => item.ord.service.toLowerCase().includes(o.value.toLowerCase()));
        if (match) serviceSel.value = match.value;
    }
    if (typeof openQuickBookingSheet === 'function') {
        openQuickBookingSheet('instant');
    }
    if (typeof window.showSpeedyToast === 'function') {
        window.showSpeedyToast(`🔄 ${item.ord.service} पुन्हा बुक करण्यासाठी तयार!`, 'info');
    }
}
window.rebookLatestApkOrder = rebookLatestApkOrder;

function addApkInAppNotification(title, body) {
    window._apkNotificationsHistory.unshift({
        title,
        body,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    if (window._apkNotificationsHistory.length > 20) {
        window._apkNotificationsHistory.pop();
    }
    const badge = document.getElementById('apkNotifUnreadBadge');
    if (badge) {
        badge.innerText = String(Math.min(9, window._apkNotificationsHistory.length));
        badge.classList.remove('hidden');
        badge.classList.add('flex');
    }
    const list = document.getElementById('apkNotificationsList');
    if (list) {
        list.innerHTML = window._apkNotificationsHistory.map(n => `
            <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-0.5">
                <div class="flex items-center justify-between">
                    <strong class="text-xs font-black text-slate-900">${escapeHtml(n.title)}</strong>
                    <span class="text-[10px] text-slate-400 font-medium">${escapeHtml(n.time)}</span>
                </div>
                <p class="text-[11px] text-slate-600">${escapeHtml(n.body)}</p>
            </div>
        `).join('');
    }
}
window.addApkInAppNotification = addApkInAppNotification;

function openApkNotificationsModal() {
    const modal = document.getElementById('apkNotificationsModal');
    const badge = document.getElementById('apkNotifUnreadBadge');
    if (badge) {
        badge.classList.add('hidden');
        badge.classList.remove('flex');
    }
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
}
window.openApkNotificationsModal = openApkNotificationsModal;

function closeApkNotificationsModal() {
    const modal = document.getElementById('apkNotificationsModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}
window.closeApkNotificationsModal = closeApkNotificationsModal;

function updateApk4StepTracker(status, isPaused) {
    const s = String(status || 'Pending');
    let step = 1;
    if (s === 'Accepted' || s === 'On The Way') step = 2;
    else if (s === 'In Progress') step = 3;
    else if (s === 'Completed') step = 4;

    if (window._lastApkNotifStatus !== s + '_' + Boolean(isPaused)) {
        window._lastApkNotifStatus = s + '_' + Boolean(isPaused);
        const msgMap = {
            'Accepted': 'कारागिराने तुमची ऑर्डर स्वीकारली आहे!',
            'On The Way': 'कारागीर तुमच्या घराकडे निघाला आहे.',
            'In Progress': isPaused ? 'काम तात्पुरते पॉज केले आहे.' : 'काम सुरू झाले आहे (Live Timer चालू).',
            'Completed': 'काम पूर्ण झाले आहे! कृपया बिल व पावती तपासा.'
        };
        if (msgMap[s]) {
            addApkInAppNotification(`ऑर्डर अपडेट: ${s}`, msgMap[s]);
        }
    }

    for (let i = 1; i <= 4; i++) {
        const dot = document.getElementById(`apkStep${i}Dot`);
        const lbl = document.getElementById(`apkStep${i}Label`);
        if (dot) {
            if (i <= step) {
                dot.className = 'w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[9px] shadow-2xs';
            } else {
                dot.className = 'w-5 h-5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[9px]';
            }
        }
        if (lbl) {
            lbl.className = i <= step ? 'text-emerald-700 font-extrabold' : 'text-slate-500';
        }
    }
    for (let l = 1; l <= 3; l++) {
        const line = document.getElementById(`apkStepLine${l}`);
        if (line) {
            line.className = l < step
                ? 'h-0.5 flex-1 bg-emerald-500 -mt-3.5 rounded-full'
                : 'h-0.5 flex-1 bg-slate-200 -mt-3.5 rounded-full';
        }
    }
}
window.updateApk4StepTracker = updateApk4StepTracker;
