// =========================================================
// SpeedyHome 3D Animated UI & Modern Toast Notification Engine
// =========================================================
(function () {
    if (window.__speedy3dUiLoaded) return;
    window.__speedy3dUiLoaded = true;

    const TOAST_STYLE_ID = 'speedy3dGlobalUiStyles';
    if (!document.getElementById(TOAST_STYLE_ID)) {
        const styleEl = document.createElement('style');
        styleEl.id = TOAST_STYLE_ID;
        styleEl.textContent = `
            body {
                font-family: 'Plus Jakarta Sans', 'Noto Sans Devanagari', 'Poppins', sans-serif;
            }
            .speedy-3d-card {
                transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s cubic-bezier(0.22, 1, 0.36, 1);
                transform-style: preserve-3d;
                will-change: transform;
            }
            .speedy-3d-card:hover {
                transform: perspective(1000px) translateY(-5px) rotateX(2deg) rotateY(-1.5deg);
                box-shadow: 0 24px 48px -14px rgba(15, 23, 42, 0.18), 0 0 0 1px rgba(59, 130, 246, 0.18);
            }
            .speedy-3d-btn {
                transition: transform 0.16s ease, box-shadow 0.16s ease;
                box-shadow: 0 5px 0 rgba(15, 23, 42, 0.22), 0 12px 24px -6px rgba(37, 99, 235, 0.35);
            }
            .speedy-3d-btn:hover {
                transform: translateY(-2px);
            }
            .speedy-3d-btn:active {
                transform: translateY(2px);
                box-shadow: 0 2px 0 rgba(15, 23, 42, 0.22), 0 6px 12px -4px rgba(37, 99, 235, 0.28);
            }
            @keyframes speedyFloat3D {
                0%, 100% { transform: translateY(0px) rotateX(0deg); }
                50% { transform: translateY(-8px) rotateX(3deg); }
            }
            .speedy-3d-float {
                animation: speedyFloat3D 4.5s ease-in-out infinite;
            }
            #speedyToastStack {
                position: fixed;
                top: 16px;
                right: 16px;
                z-index: 2147483000;
                display: flex;
                flex-direction: column;
                gap: 10px;
                max-width: min(92vw, 390px);
                pointer-events: none;
            }
            .speedy-toast {
                pointer-events: auto;
                display: flex;
                align-items: flex-start;
                gap: 10px;
                padding: 13px 15px;
                border-radius: 16px;
                color: #fff;
                font-size: 13px;
                line-height: 1.45;
                font-weight: 600;
                box-shadow: 0 18px 36px -10px rgba(2, 6, 23, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.25);
                backdrop-filter: blur(12px);
                transform: perspective(700px) translateX(28px) rotateY(-8deg);
                opacity: 0;
                transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease;
                white-space: pre-line;
            }
            .speedy-toast.is-visible {
                transform: perspective(700px) translateX(0) rotateY(0deg);
                opacity: 1;
            }
            .speedy-toast-success { background: linear-gradient(135deg, #059669, #0d9488); border: 1px solid rgba(110, 231, 183, 0.45); }
            .speedy-toast-error   { background: linear-gradient(135deg, #dc2626, #be123c); border: 1px solid rgba(253, 164, 175, 0.45); }
            .speedy-toast-warn    { background: linear-gradient(135deg, #d97706, #ea580c); border: 1px solid rgba(253, 224, 71, 0.45); }
            .speedy-toast-info    { background: linear-gradient(135deg, #2563eb, #4f46e5); border: 1px solid rgba(147, 197, 253, 0.45); }
        `;
        document.head.appendChild(styleEl);
    }

    function getStack() {
        let stack = document.getElementById('speedyToastStack');
        if (!stack && document.body) {
            stack = document.createElement('div');
            stack.id = 'speedyToastStack';
            document.body.appendChild(stack);
        }
        return stack;
    }

    function showSpeedyToast(rawMsg, forcedType) {
        const msg = String(rawMsg === undefined || rawMsg === null ? '' : rawMsg).trim();
        if (!msg) return;
        const stack = getStack();
        if (!stack) return;

        let type = forcedType || 'info';
        if (!forcedType) {
            if (msg.includes('❌') || msg.includes('अयशस्वी') || msg.includes('चुकीचा') || msg.includes('त्रुटि') || msg.includes('त्रुटी')) {
                type = 'error';
            } else if (msg.includes('⚠️') || msg.includes('कृपया') || msg.includes('किमान') || msg.includes('⏸️')) {
                type = 'warn';
            } else if (msg.includes('✅') || msg.includes('🎉') || msg.includes('यशस्वी') || msg.includes('▶️')) {
                type = 'success';
            }
        }

        const iconMap = { success: '✅', error: '❌', warn: '⚠️', info: 'ℹ️' };
        const toast = document.createElement('div');
        toast.className = `speedy-toast speedy-toast-${type}`;

        const iconSpan = document.createElement('span');
        iconSpan.textContent = iconMap[type] || 'ℹ️';
        iconSpan.style.fontSize = '16px';
        iconSpan.style.flexShrink = '0';

        const textDiv = document.createElement('div');
        textDiv.style.flex = '1';
        textDiv.textContent = msg;

        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.textContent = '✕';
        closeBtn.style.cssText = 'background:rgba(0,0,0,0.2);border:none;color:#fff;width:22px;height:22px;border-radius:999px;font-size:11px;font-weight:700;cursor:pointer;flex-shrink:0;';

        const dismiss = () => {
            toast.classList.remove('is-visible');
            setTimeout(() => { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 280);
        };
        closeBtn.onclick = dismiss;

        toast.appendChild(iconSpan);
        toast.appendChild(textDiv);
        toast.appendChild(closeBtn);
        stack.appendChild(toast);

        requestAnimationFrame(() => toast.classList.add('is-visible'));
        setTimeout(dismiss, type === 'error' ? 6500 : 4800);
    }

    window.showSpeedyToast = showSpeedyToast;
    window.__nativeBrowserAlert = window.alert ? window.alert.bind(window) : null;
    window.alert = function (msg) {
        if (document.body) {
            showSpeedyToast(msg);
        } else if (window.__nativeBrowserAlert) {
            window.__nativeBrowserAlert(msg);
        }
    };
})();
