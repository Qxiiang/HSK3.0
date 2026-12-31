window.HSK_TOPICS = window.HSK_TOPICS || {};

// Quản lý bộ đếm giờ đang chạy để tránh rò rỉ interval khi đổi bài hoặc render lại
window._hskkTimers = window._hskkTimers || {};

function _clearAllHskkTimers() {
    Object.keys(window._hskkTimers).forEach((key) => {
        if (window._hskkTimers[key] && window._hskkTimers[key].interval) {
            clearInterval(window._hskkTimers[key].interval);
        }
    });
    window._hskkTimers = {};
}

function _hskkEscapeJs(str) {
    if (typeof escapeJsSingleQuote === 'function') return escapeJsSingleQuote(str);
    return String(str ?? '')
        .replace(/\\/g, '\\\\')
        .replace(/'/g, "\\'")
        .replace(/\r?\n/g, ' ');
}

function _hskkEscapeHtml(str) {
    if (typeof escapeHtml === 'function') return escapeHtml(str);
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function _isHskk4Data(topicData) {
    if (!topicData || typeof topicData !== 'object') return false;
    return (
        topicData.examLevel === 'HSKK4' ||
        Array.isArray(topicData.part1) ||
        Boolean(topicData.part2) ||
        Array.isArray(topicData.part3)
    );
}

function _formatMmSs(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function _hskkBuildImgCandidates(baseName) {
    const clean = String(baseName || '').trim().replace(/\.(webp|jpg|jpeg|png)$/i, '');
    if (!clean) return [];
    const dirs = ['images/HSKK/', 'images/MOCK/', 'images/', 'image/HSKK/', 'image/MOCK/', 'image/'];
    const exts = ['.webp', '.jpg', '.jpeg', '.png'];
    const list = [];
    dirs.forEach((d) => exts.forEach((e) => list.push(`${d}${clean}${e}`)));
    return list;
}

function tryNextHskkImg(imgEl) {
    if (!imgEl) return;
    const baseName = imgEl.getAttribute('data-base') || '';
    const idx = parseInt(imgEl.getAttribute('data-try-idx') || '0', 10) + 1;
    const candidates = _hskkBuildImgCandidates(baseName);
    if (idx < candidates.length) {
        imgEl.setAttribute('data-try-idx', String(idx));
        imgEl.src = candidates[idx];
    } else {
        imgEl.style.display = 'none';
        const fallback = imgEl.parentElement && imgEl.parentElement.querySelector('.hskk-img-missing');
        if (fallback) fallback.classList.remove('hidden');
    }
}

function speakHskkAudio(text, rate) {
    const cleanText = String(text || '').trim();
    if (!cleanText) return;
    const speechRate = typeof rate === 'number' ? rate : 0.95;

    if (typeof window.speechSynthesis !== 'undefined') {
        try {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(cleanText);
            utter.lang = 'zh-CN';
            utter.rate = speechRate;
            window.speechSynthesis.speak(utter);
            return;
        } catch (err) {
            console.warn('TTS error:', err);
        }
    }
    if (typeof speakText === 'function') {
        speakText(cleanText);
    }
}

function stopHskkAudio() {
    if (typeof window.speechSynthesis !== 'undefined') {
        try {
            window.speechSynthesis.cancel();
        } catch (_) {}
    }
}

function startHskkTimer(timerId, totalSeconds) {
    const displayEl = document.getElementById(`timer-display-${timerId}`);
    const statusEl = document.getElementById(`timer-status-${timerId}`);
    if (!displayEl) return;

    const existing = window._hskkTimers[timerId];
    if (existing && existing.running) {
        // Đang chạy -> tạm dừng
        clearInterval(existing.interval);
        existing.interval = null;
        existing.running = false;
        if (statusEl) statusEl.textContent = 'Đã tạm dừng';
        return;
    }

    const remain = existing && typeof existing.remain === 'number' && existing.remain > 0
        ? existing.remain
        : totalSeconds;

    window._hskkTimers[timerId] = {
        remain,
        total: totalSeconds,
        running: true,
        interval: null
    };

    displayEl.textContent = _formatMmSs(remain);
    displayEl.classList.remove('text-emerald-700', 'text-rose-700');
    displayEl.classList.add('text-amber-700');
    if (statusEl) statusEl.textContent = 'Đang đếm...';

    window._hskkTimers[timerId].interval = setInterval(() => {
        const state = window._hskkTimers[timerId];
        if (!state) return;
        state.remain -= 1;
        displayEl.textContent = _formatMmSs(state.remain);

        if (state.remain <= 10 && state.remain > 0) {
            displayEl.classList.remove('text-amber-700');
            displayEl.classList.add('text-rose-700');
        }
        if (state.remain <= 0) {
            clearInterval(state.interval);
            state.interval = null;
            state.running = false;
            state.remain = 0;
            displayEl.textContent = '00:00';
            if (statusEl) statusEl.textContent = 'Hết giờ!';
        }
    }, 1000);
}

function resetHskkTimer(timerId, totalSeconds) {
    const existing = window._hskkTimers[timerId];
    if (existing && existing.interval) {
        clearInterval(existing.interval);
    }
    window._hskkTimers[timerId] = {
        remain: totalSeconds,
        total: totalSeconds,
        running: false,
        interval: null
    };
    const displayEl = document.getElementById(`timer-display-${timerId}`);
    const statusEl = document.getElementById(`timer-status-${timerId}`);
    if (displayEl) {
        displayEl.textContent = _formatMmSs(totalSeconds);
        displayEl.classList.remove('text-amber-700', 'text-rose-700');
        displayEl.classList.add('text-slate-900');
    }
    if (statusEl) statusEl.textContent = 'Sẵn sàng';
}

function toggleHskkBlock(elId, btnEl, showLabel, hideLabel) {
    const el = document.getElementById(elId);
    if (!el) return;
    const isHidden = el.classList.contains('hidden');
    el.classList.toggle('hidden');
    if (btnEl) {
        btnEl.textContent = isHidden ? (hideLabel || 'Ẩn gợi ý') : (showLabel || 'Xem gợi ý & bài mẫu');
    }
}

function toggleAllHskkHints(show) {
    document.querySelectorAll('.hskk-hint-box').forEach((box) => {
        if (show) box.classList.remove('hidden');
        else box.classList.add('hidden');
    });
}

function updateHskkCharCount(textareaEl, countId) {
    const countEl = document.getElementById(countId);
    if (!countEl || !textareaEl) return;
    const len = textareaEl.value.replace(/\s+/g, '').length;
    countEl.textContent = `${len} ký tự`;
}

function _renderTimerWidget(timerId, label, seconds, accentClass) {
    const bgClass = accentClass || 'bg-slate-50 border-slate-200';
    return `
        <div class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border ${bgClass}">
            <div class="flex items-center gap-2">
                <span class="text-xs font-semibold text-slate-600">${_hskkEscapeHtml(label)}</span>
                <span id="timer-display-${timerId}" class="font-mono text-sm font-bold text-slate-900">${_formatMmSs(seconds)}</span>
                <span id="timer-status-${timerId}" class="text-[11px] text-slate-400">Sẵn sàng</span>
            </div>
            <div class="flex items-center gap-1.5">
                <button type="button" onclick="startHskkTimer('${timerId}', ${seconds})" class="px-2.5 py-1 rounded-lg bg-rose-800 hover:bg-rose-900 text-white text-xs font-semibold">
                    Bắt đầu / Tạm dừng
                </button>
                <button type="button" onclick="resetHskkTimer('${timerId}', ${seconds})" class="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-semibold">
                    Đặt lại
                </button>
            </div>
        </div>
    `;
}

function _renderHskk4Tab(topicData, container) {
    const keyPhrases = Array.isArray(topicData.keyPhrases) ? topicData.keyPhrases : [];
    const part1 = Array.isArray(topicData.part1) ? topicData.part1 : [];
    const part2 = topicData.part2 || null;
    const part3 = Array.isArray(topicData.part3) ? topicData.part3 : [];

    let html = `
        <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="inline-flex items-center gap-1.5 text-xs font-bold bg-rose-50 border border-rose-200 text-rose-800 px-3 py-1 rounded-full">
                    HSK（四级）口语 • Chuẩn HSKK 4
                </span>
                <span class="text-xs font-semibold text-slate-500">
                    ${_hskkEscapeHtml(topicData.durationText || 'Khoảng 20 phút (gồm 10 phút chuẩn bị)')} • ${_hskkEscapeHtml(String(topicData.totalQuestions || 5))} câu
                </span>
            </div>
            <h2 class="text-xl sm:text-2xl font-bold text-slate-900">${_hskkEscapeHtml(topicData.title || 'Đề luyện thi HSKK 4')}</h2>
            ${topicData.description ? `<p class="text-sm text-slate-600 leading-relaxed">${_hskkEscapeHtml(topicData.description)}</p>` : ''}

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs">
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div class="font-bold text-slate-900">Phần 1 (Câu 1–2)</div>
                    <div class="text-slate-600 mt-0.5">听后复述 • Nghe &amp; kể lại (40 giây/câu)</div>
                </div>
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div class="font-bold text-slate-900">Phần 2 (Câu 3)</div>
                    <div class="text-slate-600 mt-0.5">看图说话 • Chuẩn bị 3 phút, nói 2 phút</div>
                </div>
                <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div class="font-bold text-slate-900">Phần 3 (Câu 4–5)</div>
                    <div class="text-slate-600 mt-0.5">回答问题 • Chuẩn bị 3.5 phút, nói 2 phút/câu</div>
                </div>
            </div>

            ${keyPhrases.length ? `
                <div class="pt-2">
                    <button type="button" onclick="toggleHskkBlock('hskk-keyphrases-box', this, 'Xem mẫu câu &amp; từ vựng gợi ý', 'Ẩn mẫu câu &amp; từ vựng gợi ý')" class="text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3 py-1.5 rounded-lg">
                        Xem mẫu câu &amp; từ vựng gợi ý
                    </button>
                    <div id="hskk-keyphrases-box" class="hidden mt-3 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        ${keyPhrases.map((kp) => `
                            <div class="p-3 rounded-xl bg-amber-50/50 border border-amber-200/70 flex items-center justify-between gap-2">
                                <div>
                                    <p class="zh-font text-sm font-bold text-slate-900">${_hskkEscapeHtml(kp.zh)}</p>
                                    ${kp.py ? `<p class="text-xs text-rose-800">${_hskkEscapeHtml(kp.py)}</p>` : ''}
                                    ${kp.vi ? `<p class="text-xs text-slate-500">${_hskkEscapeHtml(kp.vi)}</p>` : ''}
                                </div>
                                <button type="button" onclick="speakHskkAudio('${_hskkEscapeJs(kp.zh)}', 0.95)" class="w-8 h-8 rounded-lg bg-white border border-amber-200 text-rose-700 flex items-center justify-center shrink-0">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
        </div>
    `;

    // PHẦN 1: 第1~2题：听后复述 (40s/câu)
    if (part1.length) {
        html += `
            <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-5">
                <div>
                    <h3 class="text-lg font-bold text-slate-900">第一部分 • 第1~${part1.length}题：听后复述</h3>
                    <p class="text-xs sm:text-sm text-slate-500 mt-1">Nghe một đoạn văn ngắn, sau đó nhắc lại / kể lại đầy đủ ý chính trong 40 giây.</p>
                </div>
                <div class="space-y-4">
        `;

        part1.forEach((item, idx) => {
            const num = item.num || idx + 1;
            const speakSec = item.speakSec || 40;
            const uid = `hskk-p1-${num}`;
            html += `
                <div class="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="font-bold text-sm text-slate-900">Câu ${num} (听后复述 • ${speakSec} giây)</span>
                        <div class="flex flex-wrap items-center gap-1.5">
                            <button type="button" onclick="speakHskkAudio('${_hskkEscapeJs(item.audio)}', 0.92)" class="px-3 py-1.5 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-900 text-xs font-bold">
                                🔊 Nghe tốc độ thường
                            </button>
                            <button type="button" onclick="speakHskkAudio('${_hskkEscapeJs(item.audio)}', 0.78)" class="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-semibold">
                                🐢 Nghe chậm
                            </button>
                            <button type="button" onclick="stopHskkAudio()" class="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-600 text-xs font-semibold">
                                ⏹ Dừng
                            </button>
                        </div>
                    </div>

                    ${_renderTimerWidget(uid, 'Thời gian nói:', speakSec, 'bg-white border-slate-200')}

                    <div>
                        <textarea id="input-${uid}" oninput="updateHskkCharCount(this, 'cnt-${uid}')" rows="2" placeholder="Ghi chú nhanh hoặc gõ lại câu bạn vừa nghe để tự đối chiếu..." class="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-rose-700 zh-font"></textarea>
                        <div class="flex items-center justify-between mt-1.5">
                            <button type="button" onclick="toggleHskkBlock('hint-${uid}', this, 'Xem văn bản nghe &amp; gợi ý', 'Ẩn văn bản nghe')" class="text-xs font-bold text-rose-800 hover:underline">
                                Xem văn bản nghe &amp; gợi ý
                            </button>
                            <span id="cnt-${uid}" class="text-[11px] text-slate-400">0 ký tự</span>
                        </div>
                    </div>

                    <div id="hint-${uid}" class="hskk-hint-box hidden p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 text-xs sm:text-sm space-y-1.5">
                        <div><strong class="text-amber-950">Văn bản nghe:</strong> <span class="zh-font font-bold text-slate-900">${_hskkEscapeHtml(item.audio)}</span></div>
                        ${item.py ? `<div class="text-rose-800">${_hskkEscapeHtml(item.py)}</div>` : ''}
                        ${item.vi ? `<div class="text-slate-600"><em>(${_hskkEscapeHtml(item.vi)})</em></div>` : ''}
                        ${Array.isArray(item.keywords) && item.keywords.length ? `
                            <div class="pt-1 flex flex-wrap gap-1.5">
                                <span class="font-semibold text-amber-900">Từ khóa cần giữ:</span>
                                ${item.keywords.map((kw) => `<span class="px-2 py-0.5 rounded-md bg-white border border-amber-300 text-slate-800 zh-font text-xs font-semibold">${_hskkEscapeHtml(kw)}</span>`).join('')}
                            </div>
                        ` : ''}
                        ${item.tips ? `<div class="text-slate-700 pt-0.5"><strong>Mẹo:</strong> ${_hskkEscapeHtml(item.tips)}</div>` : ''}
                    </div>
                </div>
            `;
        });

        html += `</div></div>`;
    }

    // PHẦN 2: 第3题：看图说话 (3 ảnh liên tiếp, chuẩn bị 3 phút, nói 2 phút)
    if (part2) {
        const num = part2.num || 3;
        const prepSec = part2.prepSec || 180;
        const speakSec = part2.speakSec || 120;
        const uid = `hskk-p2-${num}`;
        const baseImg = part2.image || '';
        const candidates = _hskkBuildImgCandidates(baseImg);
        const firstSrc = candidates[0] || '';
        const panels = Array.isArray(part2.panels) ? part2.panels : [];

        html += `
            <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-5">
                <div>
                    <h3 class="text-lg font-bold text-slate-900">第二部分 • 第${num}题：看图说话</h3>
                    <p class="text-xs sm:text-sm text-slate-500 mt-1">
                        Quan sát 3 bức tranh liên tiếp tạo thành một câu chuyện. Thời gian chuẩn bị <strong>${_formatMmSs(prepSec)}</strong>, thời gian nói <strong>${_formatMmSs(speakSec)}</strong>.
                    </p>
                </div>

                ${baseImg ? `
                    <div class="rounded-2xl border border-slate-200 bg-slate-50 p-3 sm:p-4">
                        <div class="flex items-center justify-between gap-2 mb-2">
                            <span class="text-xs font-bold text-slate-600">Tranh minh họa (Hình 1 → 2 → 3)</span>
                            <span class="text-[11px] font-mono text-slate-400">images/HSKK/${_hskkEscapeHtml(baseImg)}.webp</span>
                        </div>
                        <img
                            src="${_hskkEscapeHtml(firstSrc)}"
                            data-base="${_hskkEscapeHtml(baseImg)}"
                            data-try-idx="0"
                            onerror="tryNextHskkImg(this)"
                            alt="HSKK4 看图说话 ${num}"
                            class="w-full max-w-3xl mx-auto rounded-xl border border-slate-200 bg-white object-contain"
                        />
                        <div class="hskk-img-missing hidden mt-2 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                            Chưa tìm thấy ảnh <strong>${_hskkEscapeHtml(baseImg)}</strong> (.webp / .jpg / .jpeg / .png) trong thư mục <code>images/HSKK/</code> hoặc <code>images/MOCK/</code>. Bạn có thể tạo ảnh 3 ô bằng prompt gợi ý rồi lưu vào thư mục trên để hiển thị.
                        </div>
                    </div>
                ` : ''}

                ${panels.length ? `
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        ${panels.map((p, pIdx) => `
                            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                                <div class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-rose-800 text-white text-xs font-bold">${p.picNum || pIdx + 1}</div>
                                <p class="zh-font text-xs sm:text-sm font-bold text-slate-900">${_hskkEscapeHtml(p.cueZh || '')}</p>
                                ${p.cueVi ? `<p class="text-xs text-slate-500">${_hskkEscapeHtml(p.cueVi)}</p>` : ''}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}

                <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    ${_renderTimerWidget(`${uid}-prep`, 'Chuẩn bị:', prepSec, 'bg-amber-50/60 border-amber-200')}
                    ${_renderTimerWidget(`${uid}-speak`, 'Trả lời:', speakSec, 'bg-rose-50/60 border-rose-200')}
                </div>

                <div>
                    <textarea id="input-${uid}" oninput="updateHskkCharCount(this, 'cnt-${uid}')" rows="4" placeholder="Dàn ý hoặc bài kể chuyện của bạn bằng tiếng Trung..." class="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-rose-700 zh-font"></textarea>
                    <div class="flex items-center justify-between mt-1.5">
                        <button type="button" onclick="toggleHskkBlock('hint-${uid}', this, 'Xem bài mẫu &amp; từ khóa', 'Ẩn bài mẫu')" class="text-xs font-bold text-rose-800 hover:underline">
                            Xem bài mẫu &amp; từ khóa
                        </button>
                        <span id="cnt-${uid}" class="text-[11px] text-slate-400">0 ký tự</span>
                    </div>
                </div>

                <div id="hint-${uid}" class="hskk-hint-box hidden p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-xs sm:text-sm space-y-2">
                    ${Array.isArray(part2.keywords) && part2.keywords.length ? `
                        <div class="flex flex-wrap items-center gap-1.5">
                            <strong class="text-amber-950">Từ vựng nên dùng:</strong>
                            ${part2.keywords.map((kw) => `<span class="px-2 py-0.5 rounded-md bg-white border border-amber-300 text-slate-800 zh-font text-xs font-semibold">${_hskkEscapeHtml(kw)}</span>`).join('')}
                        </div>
                    ` : ''}
                    ${part2.tips ? `<div class="text-slate-700"><strong>Gợi ý kể chuyện:</strong> ${_hskkEscapeHtml(part2.tips)}</div>` : ''}
                    ${part2.sampleZh ? `
                        <div class="pt-1 border-t border-amber-200/80 space-y-1">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <strong class="text-amber-950">Bài nói mẫu:</strong>
                                <button type="button" onclick="speakHskkAudio('${_hskkEscapeJs(part2.sampleZh)}', 0.92)" class="px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-rose-800 text-xs font-semibold">🔊 Nghe bài mẫu</button>
                            </div>
                            <p class="zh-font text-sm text-slate-900 leading-relaxed">${_hskkEscapeHtml(part2.sampleZh)}</p>
                            ${part2.samplePy ? `<p class="text-xs text-rose-800 leading-relaxed">${_hskkEscapeHtml(part2.samplePy)}</p>` : ''}
                            ${part2.sampleVi ? `<p class="text-xs text-slate-600 leading-relaxed"><em>${_hskkEscapeHtml(part2.sampleVi)}</em></p>` : ''}
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    // PHẦN 3: 第4~5题：回答问题 (chuẩn bị 3.5 phút, nói 2 phút/câu)
    if (part3.length) {
        const firstNum = part3[0].num || 4;
        const lastNum = part3[part3.length - 1].num || (firstNum + part3.length - 1);
        html += `
            <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-5">
                <div>
                    <h3 class="text-lg font-bold text-slate-900">第三部分 • 第${firstNum}~${lastNum}题：回答问题</h3>
                    <p class="text-xs sm:text-sm text-slate-500 mt-1">Trả lời câu hỏi theo quan điểm cá nhân. Mỗi câu chuẩn bị <strong>3 phút 30 giây</strong>, trả lời <strong>2 phút</strong>.</p>
                </div>
                <div class="space-y-4">
        `;

        part3.forEach((item, idx) => {
            const num = item.num || firstNum + idx;
            const prepSec = item.prepSec || 210;
            const speakSec = item.speakSec || 120;
            const uid = `hskk-p3-${num}`;
            html += `
                <div class="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                    <div class="flex flex-wrap items-start justify-between gap-2">
                        <div class="space-y-1 flex-1 min-w-[220px]">
                            <span class="inline-block text-xs font-bold text-rose-800 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-md">Câu ${num}</span>
                            <p class="zh-font text-base font-bold text-slate-900">${_hskkEscapeHtml(item.q)}</p>
                            ${item.qPy || item.qVi ? `
                                <button type="button" onclick="toggleHskkBlock('tr-${uid}', this, 'Hiện phiên âm &amp; dịch câu hỏi', 'Ẩn phiên âm &amp; dịch')" class="text-[11px] font-semibold text-slate-500 hover:text-rose-800 underline">
                                    Hiện phiên âm &amp; dịch câu hỏi
                                </button>
                                <div id="tr-${uid}" class="hidden text-xs space-y-0.5 pt-0.5">
                                    ${item.qPy ? `<div class="text-rose-800">${_hskkEscapeHtml(item.qPy)}</div>` : ''}
                                    ${item.qVi ? `<div class="text-slate-600"><em>${_hskkEscapeHtml(item.qVi)}</em></div>` : ''}
                                </div>
                            ` : ''}
                        </div>
                        <button type="button" onclick="speakHskkAudio('${_hskkEscapeJs(item.q)}', 0.92)" class="px-3 py-1.5 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-900 text-xs font-bold shrink-0">
                            🔊 Nghe câu hỏi
                        </button>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        ${_renderTimerWidget(`${uid}-prep`, 'Chuẩn bị:', prepSec, 'bg-amber-50/60 border-amber-200')}
                        ${_renderTimerWidget(`${uid}-speak`, 'Trả lời:', speakSec, 'bg-rose-50/60 border-rose-200')}
                    </div>

                    <div>
                        <textarea id="input-${uid}" oninput="updateHskkCharCount(this, 'cnt-${uid}')" rows="4" placeholder="Ghi dàn ý hoặc câu trả lời tiếng Trung của bạn..." class="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-rose-700 zh-font"></textarea>
                        <div class="flex items-center justify-between mt-1.5">
                            <button type="button" onclick="toggleHskkBlock('hint-${uid}', this, 'Xem gợi ý &amp; bài mẫu', 'Ẩn gợi ý')" class="text-xs font-bold text-rose-800 hover:underline">
                                Xem gợi ý &amp; bài mẫu
                            </button>
                            <span id="cnt-${uid}" class="text-[11px] text-slate-400">0 ký tự</span>
                        </div>
                    </div>

                    <div id="hint-${uid}" class="hskk-hint-box hidden p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-xs sm:text-sm space-y-2">
                        ${Array.isArray(item.outline) && item.outline.length ? `
                            <div>
                                <strong class="text-amber-950">Gợi ý cấu trúc trả lời:</strong>
                                <ul class="list-disc pl-5 mt-1 space-y-0.5 text-slate-700">
                                    ${item.outline.map((line) => `<li>${_hskkEscapeHtml(line)}</li>`).join('')}
                                </ul>
                            </div>
                        ` : ''}
                        ${Array.isArray(item.keywords) && item.keywords.length ? `
                            <div class="flex flex-wrap items-center gap-1.5">
                                <strong class="text-amber-950">Từ khóa:</strong>
                                ${item.keywords.map((kw) => `<span class="px-2 py-0.5 rounded-md bg-white border border-amber-300 text-slate-800 zh-font text-xs font-semibold">${_hskkEscapeHtml(kw)}</span>`).join('')}
                            </div>
                        ` : ''}
                        ${item.sampleZh ? `
                            <div class="pt-1 border-t border-amber-200/80 space-y-1">
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <strong class="text-amber-950">Bài nói mẫu:</strong>
                                    <button type="button" onclick="speakHskkAudio('${_hskkEscapeJs(item.sampleZh)}', 0.92)" class="px-2.5 py-1 rounded-lg bg-white border border-amber-300 text-rose-800 text-xs font-semibold">🔊 Nghe bài mẫu</button>
                                </div>
                                <p class="zh-font text-sm text-slate-900 leading-relaxed">${_hskkEscapeHtml(item.sampleZh)}</p>
                                ${item.samplePy ? `<p class="text-xs text-rose-800 leading-relaxed">${_hskkEscapeHtml(item.samplePy)}</p>` : ''}
                                ${item.sampleVi ? `<p class="text-xs text-slate-600 leading-relaxed"><em>${_hskkEscapeHtml(item.sampleVi)}</em></p>` : ''}
                            </div>
                        ` : ''}
                    </div>
                </div>
            `;
        });

        html += `</div></div>`;
    }

    html += `
        <div class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <span class="text-xs sm:text-sm text-slate-500">Mẹo: Nên tự bấm giờ và nói thành tiếng trước khi mở bài mẫu.</span>
            <div class="flex flex-wrap items-center gap-2">
                <button type="button" onclick="toggleAllHskkHints(false)" class="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-semibold text-xs sm:text-sm">
                    Ẩn tất cả gợi ý
                </button>
                <button type="button" onclick="toggleAllHskkHints(true)" class="px-5 py-2 rounded-xl bg-rose-800 hover:bg-rose-900 text-white font-semibold text-xs sm:text-sm shadow-xs">
                    Hiện tất cả bài mẫu
                </button>
            </div>
        </div>
    `;

    container.innerHTML = html;
}

function renderTopicTab() {
    const container = document.getElementById('topic-container');
    if (!container) return;

    _clearAllHskkTimers();
    stopHskkAudio();

    const topicData = window.HSK_TOPICS[currentLessonKey] || (typeof currentLesson !== 'undefined' && currentLesson && currentLesson.topic);

    if (!topicData) {
        container.innerHTML = `
            <div class="bg-white p-6 rounded-2xl border border-slate-200 text-sm text-slate-500">
                Chưa có nội dung luyện tập theo chủ đề cho bài học này.
            </div>`;
        return;
    }

    // Chế độ đề thi HSKK 4 (3 phần, 5 câu)
    if (_isHskk4Data(topicData)) {
        _renderHskk4Tab(topicData, container);
        return;
    }

    // Chế độ cũ: Luyện tập theo chủ đề (tương thích 100% các bài trước)
    let html = `
        <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="inline-block text-xs font-semibold bg-amber-50 border border-amber-200 text-amber-800 px-3 py-1 rounded-full">
                    Luyện tập theo chủ đề
                </span>
            </div>
            <h2 class="text-xl sm:text-2xl font-bold text-slate-900">${topicData.title || 'Luyện tập theo chủ đề'}</h2>
            ${topicData.description ? `<p class="text-sm text-slate-600 leading-relaxed">${topicData.description}</p>` : ''}
            
            ${topicData.keyPhrases && topicData.keyPhrases.length ? `
                <div class="pt-2">
                    <p class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Mẫu câu gợi ý theo chủ đề:</p>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        ${topicData.keyPhrases.map(kp => `
                            <div class="p-3 rounded-xl bg-amber-50/50 border border-amber-200/70 flex items-center justify-between gap-2">
                                <div>
                                    <p class="zh-font text-sm font-bold text-slate-900">${kp.zh}</p>
                                    <p class="text-xs text-rose-800">${kp.py}</p>
                                    <p class="text-xs text-slate-500">${kp.vi}</p>
                                </div>
                                <button onclick="speakText('${_hskkEscapeJs(kp.zh)}')" class="w-8 h-8 rounded-lg bg-white border border-amber-200 text-rose-700 flex items-center justify-center shrink-0">🔊</button>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
        </div>
    `;

    (topicData.sections || []).forEach((sec, sIdx) => {
        html += `
            <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-5">
                <div>
                    <h3 class="text-lg font-bold text-slate-900">${sec.heading}</h3>
                    ${sec.instruction ? `<p class="text-xs sm:text-sm text-slate-500 mt-1">${sec.instruction}</p>` : ''}
                </div>
                <div class="space-y-4">
        `;

        (sec.items || []).forEach((item, iIdx) => {
            const uid = `topic-${sIdx}-${iIdx}`;
            if (item.type === 'mc') {
                html += `
                    <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                        <p class="zh-font text-sm sm:text-base font-medium text-slate-900">${item.q}</p>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            ${(item.options || []).map(opt => {
                                const letter = opt.trim().charAt(0);
                                return `
                                    <label class="flex items-center gap-2 p-2.5 rounded-lg bg-white border border-slate-200 hover:border-rose-700 cursor-pointer text-xs sm:text-sm zh-font">
                                        <input type="radio" name="${uid}" value="${letter}" class="accent-rose-800">
                                        <span>${opt}</span>
                                    </label>`;
                            }).join('')}
                        </div>
                        <div id="fb-${uid}" class="hidden text-xs p-2.5 rounded-lg"></div>
                    </div>`;
            } else {
                html += `
                    <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                        <p class="zh-font text-sm sm:text-base font-medium text-slate-900">${item.q}</p>
                        <textarea id="input-${uid}" rows="2" placeholder="Nhập câu trả lời bằng tiếng Trung của bạn..." class="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-rose-700 zh-font"></textarea>
                        <div id="fb-${uid}" class="hidden text-xs p-3 rounded-lg bg-amber-50/80 text-amber-950 border border-amber-200 space-y-1">
                            <div><strong>Đáp án tham khảo:</strong> <span class="zh-font font-bold text-rose-900">${item.sampleZh || ''}</span></div>
                            ${item.samplePy ? `<div class="text-rose-800">${item.samplePy}</div>` : ''}
                            ${item.sampleVi ? `<div class="text-slate-600"><em>(${item.sampleVi})</em></div>` : ''}
                        </div>
                    </div>`;
            }
        });

        html += `</div></div>`;
    });

    html += `
        <div class="bg-white p-5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <span id="topic-score-result" class="text-sm font-bold text-rose-800"></span>
            <button onclick="submitTopicExercises()" class="px-6 py-2.5 rounded-xl bg-rose-800 hover:bg-rose-900 text-white font-semibold text-sm shadow-xs">
                Nộp bài &amp; Xem gợi ý
            </button>
        </div>
    `;

    container.innerHTML = html;
}

function submitTopicExercises() {
    const topicData = window.HSK_TOPICS[currentLessonKey] || (typeof currentLesson !== 'undefined' && currentLesson && currentLesson.topic);
    if (!topicData) return;

    if (_isHskk4Data(topicData)) {
        toggleAllHskkHints(true);
        return;
    }

    let mcTotal = 0;
    let mcCorrect = 0;

    (topicData.sections || []).forEach((sec, sIdx) => {
        (sec.items || []).forEach((item, iIdx) => {
            const uid = `topic-${sIdx}-${iIdx}`;
            const fb = document.getElementById(`fb-${uid}`);
            if (!fb) return;
            fb.classList.remove('hidden');

            if (item.type === 'mc') {
                mcTotal++;
                const selected = document.querySelector(`input[name="${uid}"]:checked`);
                if (selected && selected.value === item.answer) {
                    mcCorrect++;
                    fb.innerHTML = `✅ <strong>Chính xác!</strong> ${item.explain || ''}`;
                    fb.className = "text-xs p-2.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200";
                } else {
                    fb.innerHTML = `❌ <strong>Chưa đúng.</strong> Đáp án: <strong>${item.answer}</strong>. ${item.explain || ''}`;
                    fb.className = "text-xs p-2.5 rounded-lg bg-rose-50 text-rose-800 border border-rose-200";
                }
            }
        });
    });

    const resultEl = document.getElementById('topic-score-result');
    if (resultEl) {
        resultEl.textContent = mcTotal > 0
            ? `Trắc nghiệm: Đúng ${mcCorrect}/${mcTotal} câu (Đã hiển thị gợi ý phần tự luận).`
            : `Đã hiển thị gợi ý cho tất cả tình huống.`;
    }
}

window.addEventListener('hskDataLoaded', () => {
    if (typeof currentLessonKey !== 'undefined' && window.HSK_TOPICS && window.HSK_TOPICS[currentLessonKey]) {
        const container = document.getElementById('topic-container');
        if (container) {
            renderTopicTab();
        }
    }
});

// --- TỰ ĐỘNG KẾT NỐI VỚI app.js (renderTopicSection & switchMainTab) ---
// Đặt <script src="tab-chude.js"></script> SAU <script src="app.js"></script> trong index.html
// để tự động hiển thị window.HSK_TOPICS (HSKK 4) mà vẫn giữ nguyên các bài cũ dùng topicExercises.
(function bindTopicTabToApp() {
    function _hasExternalTopicData() {
        const key = typeof currentLessonKey !== 'undefined' ? currentLessonKey : '';
        const lesson = typeof currentLesson !== 'undefined' ? currentLesson : null;
        return Boolean((window.HSK_TOPICS && key && window.HSK_TOPICS[key]) || (lesson && lesson.topic));
    }

    const origRenderTopicSection = typeof window.renderTopicSection === 'function'
        ? window.renderTopicSection
        : null;

    window.renderTopicSection = function() {
        if (_hasExternalTopicData()) {
            renderTopicTab();
            return;
        }
        if (typeof origRenderTopicSection === 'function') {
            origRenderTopicSection.apply(this, arguments);
        } else {
            renderTopicTab();
        }
    };

    const origSwitchMainTab = typeof window.switchMainTab === 'function'
        ? window.switchMainTab
        : null;

    if (typeof origSwitchMainTab === 'function') {
        window.switchMainTab = function(tabId, btn) {
            origSwitchMainTab.apply(this, arguments);
            if (tabId === 'topic' && _hasExternalTopicData()) {
                renderTopicTab();
            }
        };
    }

    // Nếu người dùng đã mở sẵn bài 4A_2 trước khi nạp script
    if (_hasExternalTopicData()) {
        const c = document.getElementById('topic-container');
        if (c) renderTopicTab();
    }
})();