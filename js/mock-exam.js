// ============================================================================
// ENGINE LUYỆN THI MÔ PHỎNG HSK 3 (DÙNG CHUNG CHO MỌI BÀI HỌC)
// Đường dẫn: js/mock-exam.js
// ============================================================================

window.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};

const MOCK_ADMIN_PIN_KEY = 'hsk3_mock_admin_pin_v1';
const MOCK_CUSTOM_PREFIX = 'hsk3_mock_custom_';

window.MOCK_SVGS = {
    shoe: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#f8fafc"/><path d="M22 62 Q35 64 98 62 L95 52 Q75 50 62 35 L42 35 Q36 48 22 54 Z" fill="#991b1b"/><path d="M20 62 L100 62 L99 68 L21 68 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/><path d="M52 38 L60 44 M56 35 L64 41" stroke="#fde68a" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    climb: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#f0fdf4"/><polygon points="15,82 55,22 95,82" fill="#15803d" opacity="0.8"/><polygon points="50,82 85,32 115,82" fill="#166534"/><circle cx="52" cy="36" r="4" fill="#fbbf24"/><path d="M52 40 L52 50 M47 44 L57 44" stroke="#ffffff" stroke-width="2"/></svg>`,
    photoTree: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#eff6ff"/><rect x="28" y="46" width="6" height="32" fill="#78350f"/><circle cx="31" cy="36" r="16" fill="#22c55e"/><circle cx="62" cy="44" r="5" fill="#f59e0b"/><rect x="57" y="50" width="10" height="22" rx="3" fill="#e11d48"/><rect x="82" y="46" width="18" height="13" rx="2" fill="#1e293b"/><circle cx="91" cy="52.5" r="3.5" fill="#38bdf8"/></svg>`,
    noBattery: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#fef2f2"/><rect x="44" y="14" width="32" height="62" rx="5" fill="#1e293b"/><rect x="48" y="20" width="24" height="48" fill="#334155"/><rect x="53" y="36" width="14" height="20" rx="1.5" fill="none" stroke="#ef4444" stroke-width="2"/><rect x="57" y="33" width="6" height="3" fill="#ef4444"/><line x1="50" y1="58" x2="70" y2="34" stroke="#ef4444" stroke-width="2.5"/></svg>`,
    coat: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#fffbeb"/><path d="M45 18 L75 18 L88 42 L78 46 L73 32 L73 76 L47 76 L47 32 L42 46 L32 42 Z" fill="#b45309"/><line x1="60" y1="22" x2="60" y2="76" stroke="#78350f" stroke-width="1.5"/><circle cx="56" cy="38" r="1.8" fill="#fde68a"/><circle cx="56" cy="50" r="1.8" fill="#fde68a"/></svg>`,
    birds: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#f0f9ff"/><path d="M10 75 Q45 55 95 60" stroke="#78350f" stroke-width="5" fill="none"/><circle cx="42" cy="48" r="7" fill="#f59e0b"/><polygon points="49,47 55,49 49,51" fill="#ea580c"/><circle cx="72" cy="42" r="6" fill="#38bdf8"/><polygon points="78,41 83,43 78,45" fill="#0284c7"/></svg>`,
    email: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#f8fafc"/><rect x="28" y="20" width="64" height="42" rx="4" fill="#334155"/><rect x="32" y="24" width="56" height="34" fill="#ffffff"/><rect x="44" y="31" width="32" height="20" rx="2" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><polyline points="44,31 60,42 76,31" fill="none" stroke="#d97706" stroke-width="1.5"/><path d="M22 64 L98 64 L92 70 L28 70 Z" fill="#94a3b8"/></svg>`,
    concert: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#fdf2f8"/><rect x="20" y="16" width="80" height="44" rx="4" fill="#831843"/><text x="42" y="42" fill="#fbcfe8" font-size="18">♪ ♫ ♪</text><circle cx="35" cy="72" r="5" fill="#475569"/><circle cx="52" cy="72" r="5" fill="#475569"/><circle cx="69" cy="72" r="5" fill="#475569"/><circle cx="86" cy="72" r="5" fill="#475569"/></svg>`,
    sun: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#fefce8"/><circle cx="60" cy="45" r="18" fill="#f59e0b"/><g stroke="#f59e0b" stroke-width="3" stroke-linecap="round"><line x1="60" y1="14" x2="60" y2="21"/><line x1="60" y1="69" x2="60" y2="76"/><line x1="29" y1="45" x2="36" y2="45"/><line x1="84" y1="45" x2="91" y2="45"/><line x1="38" y1="23" x2="43" y2="28"/><line x1="77" y1="62" x2="82" y2="67"/><line x1="82" y1="23" x2="77" y2="28"/><line x1="43" y1="62" x2="38" y2="67"/></g></svg>`,
    passers: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#f1f5f9"/><circle cx="38" cy="32" r="6" fill="#0284c7"/><rect x="33" y="40" width="10" height="24" rx="3" fill="#0284c7"/><circle cx="76" cy="32" r="6" fill="#64748b"/><rect x="71" y="40" width="10" height="24" rx="3" fill="#64748b"/><path d="M86 52 L98 52 M94 48 L98 52 L94 56" stroke="#991b1b" stroke-width="2" fill="none"/></svg>`,
    uglyPhoto: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#fff1f2"/><rect x="36" y="14" width="48" height="62" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/><circle cx="60" cy="42" r="14" fill="#fde68a"/><line x1="53" y1="39" x2="57" y2="39" stroke="#1e293b" stroke-width="2"/><line x1="63" y1="39" x2="67" y2="39" stroke="#1e293b" stroke-width="2"/><path d="M54 50 Q60 45 66 50" stroke="#991b1b" stroke-width="2" fill="none"/></svg>`,
    compareCoats: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#f8fafc"/><rect x="24" y="20" width="28" height="48" rx="4" fill="#1e293b"/><rect x="68" y="20" width="28" height="48" rx="4" fill="#d97706"/><text x="53" y="48" fill="#991b1b" font-weight="bold" font-size="13">VS</text></svg>`,
    exercise: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#ecfdf5"/><circle cx="62" cy="24" r="6" fill="#059669"/><path d="M60 32 L54 48 L42 66 M54 48 L68 62 L74 74 M48 38 L72 36" stroke="#059669" stroke-width="3.5" stroke-linecap="round" fill="none"/></svg>`,
    cars: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#f1f5f9"/><rect x="20" y="38" width="36" height="18" rx="4" fill="#dc2626"/><circle cx="28" cy="58" r="4" fill="#1e293b"/><circle cx="48" cy="58" r="4" fill="#1e293b"/><rect x="66" y="42" width="34" height="15" rx="4" fill="#2563eb"/><circle cx="74" cy="58" r="4" fill="#1e293b"/><circle cx="92" cy="58" r="4" fill="#1e293b"/></svg>`,
    classroom: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#fefce8"/><rect x="24" y="18" width="72" height="34" rx="2" fill="#14532d" stroke="#92400e" stroke-width="3"/><circle cx="60" cy="64" r="6" fill="#1e293b"/><rect x="52" y="71" width="16" height="12" rx="2" fill="#991b1b"/></svg>`,
    cafeText: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#fff7ed"/><rect x="34" y="54" width="52" height="6" fill="#9a3412"/><rect x="44" y="42" width="14" height="12" rx="2" fill="#ffffff" stroke="#9a3412"/><rect x="68" y="32" width="12" height="20" rx="2" fill="#1e293b"/></svg>`,
    cloudy: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#e2e8f0"/><path d="M36 58 H84 A12 12 0 0 0 82 34 A16 16 0 0 0 51 30 A13 13 0 0 0 36 58 Z" fill="#64748b"/></svg>`,
    laughing: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#fef2f2"/><circle cx="60" cy="45" r="22" fill="#fde68a"/><path d="M50 40 Q53 36 56 40" stroke="#1e293b" stroke-width="2" fill="none"/><path d="M64 40 Q67 36 70 40" stroke="#1e293b" stroke-width="2" fill="none"/><path d="M50 49 Q60 61 70 49 Z" fill="#991b1b"/></svg>`,
    wardrobe: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#faf5ff"/><rect x="32" y="16" width="56" height="58" rx="3" fill="#a855f7" opacity="0.2" stroke="#7e22ce" stroke-width="2"/><line x1="60" y1="16" x2="60" y2="74" stroke="#7e22ce" stroke-width="2"/></svg>`,
    viewingPhotos: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#eff6ff"/><rect x="26" y="22" width="68" height="44" rx="4" fill="#1e3a8a"/><rect x="32" y="28" width="25" height="20" fill="#93c5fd"/><rect x="63" y="28" width="25" height="20" fill="#fde68a"/></svg>`
};

function resolveMockSvg(iconKeyOrSvg) {
    if (!iconKeyOrSvg) return window.MOCK_SVGS.photoTree;
    if (window.MOCK_SVGS[iconKeyOrSvg]) {
        return window.MOCK_SVGS[iconKeyOrSvg];
    }
    if (String(iconKeyOrSvg).trim().startsWith('<')) {
        return iconKeyOrSvg;
    }
    const cleanName = String(iconKeyOrSvg).replace(/\.jpg$/i, '');
    return `<img src="images/MOCK/${cleanName}.jpg" alt="${cleanName}" class="w-full h-28 object-contain rounded-lg bg-white">`;
}

function getExamsForLesson(lessonKey) {
    try {
        const localRaw = localStorage.getItem(MOCK_CUSTOM_PREFIX + lessonKey);
        if (localRaw) {
            const parsed = JSON.parse(localRaw);
            if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
    } catch (e) {}
    return window.HSK_MOCK_EXAMS[lessonKey] || [];
}

function saveCustomExamsForLesson(lessonKey, examsList) {
    localStorage.setItem(MOCK_CUSTOM_PREFIX + lessonKey, JSON.stringify(examsList));
}

let activeMockExamIdx = 0;
let mockTeacherMode = false;
let mockSpeechRate = 0.92;
let mockAdminUnlocked = false;

window.addEventListener('hskDataLoaded', () => {
    const mockTab = document.getElementById('tab-mockexam');
    if (mockTab && !mockTab.classList.contains('hidden')) {
        renderMockExamSection();
    }
});

function speakMockAudio(text) {
    if (!('speechSynthesis' in window) || !text) return;
    window.speechSynthesis.cancel();
    const clean = String(text)
        .replace(/男：/g, '男，')
        .replace(/女：/g, '女，')
        .replace(/问：/g, '。请问，');
    const utt = new SpeechSynthesisUtterance(clean);
    utt.lang = 'zh-CN';
    utt.rate = mockSpeechRate;
    window.speechSynthesis.speak(utt);
}

function renderMockExamSection() {
    const container = document.getElementById('mock-exam-container');
    if (!container) return;

    const exams = getExamsForLesson(currentLessonKey);
    if (activeMockExamIdx >= exams.length) activeMockExamIdx = 0;

    const lessonTitle = currentLesson
        ? `Quyển ${currentLesson.bookCode} · Bài ${currentLesson.lessonNum}: ${currentLesson.titleZh || ''}`
        : currentLessonKey;

    let topBarHtml = `
        <div class="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                    <span class="text-xs font-bold uppercase tracking-wider text-rose-800 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
                        🎯 Mô phỏng đề thi chuẩn HSK 3 (70 câu • 300 điểm)
                    </span>
                    <h2 class="text-lg sm:text-xl font-bold text-slate-900 mt-2 zh-font">${lessonTitle}</h2>
                </div>
                <button onclick="openMockAdminModal()" class="px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold flex items-center gap-1.5 transition-colors">
                    <span>⚙️</span> <span>Admin Quản lý Đề</span>
                </button>
            </div>
    `;

    if (exams.length === 0) {
        container.innerHTML = topBarHtml + `
            <div class="py-10 px-4 text-center space-y-3">
                <div class="text-4xl">📂</div>
                <h3 class="text-base sm:text-lg font-bold text-slate-800">Chưa có dữ liệu đề thi cho bài này (${currentLessonKey})</h3>
                <p class="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                    Để thêm đề cho bài này, hãy đặt file <code class="bg-slate-100 px-1.5 py-0.5 rounded font-bold text-rose-800">data/mock_${currentLessonKey}.js</code> vào thư mục <code class="bg-slate-100 px-1.5 py-0.5 rounded">data/</code>, hoặc bấm nút bên dưới để tạo / dán trực tiếp.
                </p>
                <button onclick="openMockAdminModal()" class="px-5 py-2.5 rounded-xl bg-rose-800 hover:bg-rose-900 text-white text-xs font-bold shadow-xs">
                    + Tạo / Nạp đề trực tiếp
                </button>
            </div>
        </div>`;
        return;
    }

    const exam = exams[activeMockExamIdx];

    topBarHtml += `
        <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap items-center gap-2">
                ${exams.map((ex, idx) => `
                    <button onclick="activeMockExamIdx=${idx}; renderMockExamSection();" class="pill-filter ${idx === activeMockExamIdx ? 'active' : ''} px-4 py-2 rounded-xl text-xs font-bold">
                        📄 ${ex.title.split(':')[0]}
                    </button>
                `).join('')}
            </div>

            <div class="flex flex-wrap items-center gap-2">
                <select onchange="mockSpeechRate = parseFloat(this.value)" class="px-2.5 py-1.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl text-slate-700">
                    <option value="0.78" ${mockSpeechRate === 0.78 ? 'selected' : ''}>Tốc độ đọc: 0.8x</option>
                    <option value="0.92" ${mockSpeechRate === 0.92 ? 'selected' : ''}>Tốc độ đọc: 1.0x</option>
                    <option value="1.15" ${mockSpeechRate === 1.15 ? 'selected' : ''}>Tốc độ đọc: 1.2x</option>
                </select>
                <button onclick="mockTeacherMode = !mockTeacherMode; renderMockExamSection();" class="px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${mockTeacherMode ? 'bg-rose-800 text-white border-rose-800' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'}">
                    ${mockTeacherMode ? '👁️ Đang hiện kịch bản nghe' : '🙈 Chế độ GV (Kịch bản nghe)'}
                </button>
                <button onclick="renderMockExamSection(); window.scrollTo({top:0,behavior:'smooth'});" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold">
                    ↺ Làm lại
                </button>
                <button onclick="gradeMockExam()" class="px-4 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold shadow-xs">
                    ✓ Nộp bài & Chấm điểm
                </button>
            </div>
        </div>
        <p class="text-xs text-slate-500">${exam.desc || ''}</p>
    </div>`;

    const resultHtml = `<div id="mock-score-banner" class="hidden"></div>`;

    const listeningHtml = `
        <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <div class="border-b border-slate-100 pb-3 flex items-center justify-between">
                <div>
                    <span class="text-xs font-bold text-rose-800 uppercase">一、听力 (30 题 • 100 分)</span>
                    <h3 class="text-lg font-bold text-slate-900">Phần 1: Nghe hiểu</h3>
                </div>
                <span class="text-xs text-slate-400">Bấm nút 🔊 để nghe từng câu</span>
            </div>

            ${renderPictureMatchGroup("第一部分 (1–5题): Nghe hội thoại và chọn bức tranh phù hợp (A–E)", exam.listeningP1A)}
            ${renderPictureMatchGroup("第一部分 (6–10题): Nghe hội thoại và chọn bức tranh phù hợp (A–E)", exam.listeningP1B)}

            <div class="space-y-4 pt-4 border-t border-slate-100">
                <h4 class="text-sm font-bold text-slate-800 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">第二部分 (11–20题): Nghe hội thoại ngắn và chọn đáp án đúng</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    ${(exam.listeningP2 || []).map(q => renderMockRadioCard(q, true)).join('')}
                </div>
            </div>

            <div class="space-y-4 pt-4 border-t border-slate-100">
                <h4 class="text-sm font-bold text-slate-800 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">第三部分 (21–30题): Nghe hội thoại dài / đoạn văn và chọn đáp án đúng</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    ${(exam.listeningP3 || []).map(q => renderMockRadioCard(q, true)).join('')}
                </div>
            </div>
        </div>
    `;

    const readingHtml = `
        <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <div class="border-b border-slate-100 pb-3">
                <span class="text-xs font-bold text-rose-800 uppercase">二、阅读 (30 题 • 100 分)</span>
                <h3 class="text-lg font-bold text-slate-900">Phần 2: Đọc hiểu</h3>
            </div>

            ${renderPoolMatchGroup("第一部分 (31–35题): Chọn câu ghép thành hội thoại đúng", exam.readingP1A, false)}
            ${renderPoolMatchGroup("第一部分 (36–40题): Chọn câu ghép thành hội thoại đúng", exam.readingP1B, false)}
            ${renderPoolMatchGroup("第二部分 (41–45题): Chọn từ thích hợp điền vào chỗ trống", exam.readingP2A, true)}
            ${renderPoolMatchGroup("第二部分 (46–50题): Chọn từ thích hợp hoàn thành hội thoại", exam.readingP2B, true)}

            <div class="space-y-4 pt-4 border-t border-slate-100">
                <h4 class="text-sm font-bold text-slate-800 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">第三部分 (51–60题): Đọc đoạn văn và chọn đáp án đúng</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    ${(exam.readingP3 || []).map(q => renderMockReadingP3Card(q)).join('')}
                </div>
            </div>
        </div>
    `;

    const writingHtml = `
        <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <div class="border-b border-slate-100 pb-3">
                <span class="text-xs font-bold text-rose-800 uppercase">三、书写 (10 题 • 100 分)</span>
                <h3 class="text-lg font-bold text-slate-900">Phần 3: Viết</h3>
            </div>

            <div class="space-y-3">
                <h4 class="text-sm font-bold text-slate-800 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">第一部分 (61–65题): Nhìn phiên âm, gõ chữ Hán thích hợp vào chỗ trống</h4>
                <div class="space-y-2.5">
                    ${(exam.writingP1 || []).map(q => `
                        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                            <div class="flex flex-wrap items-center gap-1.5 text-base sm:text-lg zh-font text-slate-900">
                                <span class="font-bold text-rose-800 mr-1">${q.num}.</span>
                                <span>${q.before}</span>
                                <span class="inline-flex flex-col items-center">
                                    <span class="text-xs font-bold text-rose-700 leading-none mb-0.5">${q.py}</span>
                                    <input type="text" id="mock-q-${q.num}" maxlength="2" placeholder="字" class="w-12 h-8 text-center font-bold border-2 border-slate-300 focus:border-rose-700 rounded-lg bg-white text-base">
                                </span>
                                <span>${q.after}</span>
                            </div>
                            <div id="mock-fb-${q.num}" class="hidden text-xs p-2 rounded-lg"></div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="space-y-3 pt-4 border-t border-slate-100">
                <h4 class="text-sm font-bold text-slate-800 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">第二部分 (66–70题): Nhìn tranh và dùng từ gợi ý đặt câu hoàn chỉnh</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    ${(exam.writingP2 || []).map(q => `
                        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                            <div class="flex items-center gap-3">
                                <div class="w-32 shrink-0 rounded-xl overflow-hidden border border-slate-200 bg-white">
                                    ${resolveMockSvg(q.icon)}
                                </div>
                                <div>
                                    <span class="text-xs font-bold text-slate-400">Câu ${q.num}</span>
                                    <div class="zh-font text-2xl font-bold text-rose-900">${q.word}</div>
                                    <div class="text-xs font-semibold text-slate-500">${q.py || ''}</div>
                                </div>
                            </div>
                            <input type="text" id="mock-q-${q.num}" placeholder="Gõ câu tiếng Trung có chứa từ「${q.word}」..." class="w-full px-3.5 py-2 text-base bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-rose-700 zh-font">
                            <div id="mock-fb-${q.num}" class="hidden text-xs p-2.5 rounded-lg"></div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="pt-4 flex flex-wrap items-center justify-end gap-3">
                <button onclick="renderMockExamSection(); window.scrollTo({top:0,behavior:'smooth'});" class="px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold">↺ Xóa bài làm lại</button>
                <button onclick="gradeMockExam()" class="px-6 py-2.5 rounded-xl bg-rose-800 hover:bg-rose-900 text-white text-xs font-bold shadow-sm">✓ Nộp bài & Chấm điểm ngay</button>
            </div>
        </div>
    `;

    container.innerHTML = `<div class="space-y-6">${topBarHtml}${resultHtml}${listeningHtml}${readingHtml}${writingHtml}</div>`;
}

function renderPictureMatchGroup(title, group) {
    if (!group) return '';
    return `
        <div class="space-y-4 pt-3">
            <h4 class="text-sm font-bold text-slate-800 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">${title}</h4>
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
                ${(group.pictures || []).map(p => `
                    <div class="p-2.5 rounded-xl border border-slate-200 bg-slate-50/60 text-center space-y-1.5">
                        <div class="text-xs font-extrabold text-rose-800 bg-white border border-rose-200 rounded-md py-0.5">${p.label}</div>
                        ${resolveMockSvg(p.icon)}
                        <div class="zh-font text-xs font-medium text-slate-600">${p.caption || ''}</div>
                    </div>
                `).join('')}
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${(group.questions || []).map(q => renderMockSelectRow(q, ['A', 'B', 'C', 'D', 'E'], true)).join('')}
            </div>
        </div>
    `;
}

function renderPoolMatchGroup(title, group, inlineBadges) {
    if (!group) return '';
    return `
        <div class="space-y-3 pt-3">
            <h4 class="text-sm font-bold text-slate-800 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">${title}</h4>
            <div class="${inlineBadges ? 'flex flex-wrap gap-2' : 'space-y-1.5'} p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 text-sm sm:text-base zh-font text-slate-800">
                ${(group.pool || []).map(opt => inlineBadges
                    ? `<span class="font-bold bg-white px-3 py-1 rounded-lg border border-amber-200">${opt}</span>`
                    : `<div>${opt}</div>`
                ).join('')}
            </div>
            <div class="space-y-2.5">
                ${(group.questions || []).map(q => renderMockSelectRow(q, ['A', 'B', 'C', 'D', 'E'], false)).join('')}
            </div>
        </div>
    `;
}

function renderMockSelectRow(q, letters, isAudio) {
    return `
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2 min-w-0">
                    <span class="font-bold text-rose-800 text-sm shrink-0">${q.num}.</span>
                    ${isAudio
                        ? `<button onclick="speakMockAudio('${escapeJsSingleQuote(q.audio)}')" class="px-3 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-900 text-xs font-bold flex items-center gap-1 shrink-0">🔊 Nghe câu ${q.num}</button>`
                        : `<span class="zh-font text-base text-slate-900 font-medium">${q.q}</span>`
                    }
                </div>
                <select id="mock-q-${q.num}" class="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-800 focus:border-rose-700 shrink-0">
                    <option value="">-- Chọn --</option>
                    ${letters.map(l => `<option value="${l}">${l}</option>`).join('')}
                </select>
            </div>
            ${isAudio ? `<div class="mock-transcript ${mockTeacherMode ? '' : 'hidden'} text-sm text-slate-600 bg-white p-2 rounded-lg border border-slate-200 zh-font">${q.audio}</div>` : ''}
            <div id="mock-fb-${q.num}" class="hidden text-xs p-2 rounded-lg"></div>
        </div>
    `;
}

function renderMockRadioCard(q, isAudio) {
    return `
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
                <span class="font-bold text-rose-800 text-sm">Câu ${q.num}</span>
                ${isAudio ? `<button onclick="speakMockAudio('${escapeJsSingleQuote(q.audio)}')" class="px-3 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-900 text-xs font-bold">🔊 Phát âm thanh</button>` : ''}
            </div>
            ${isAudio ? `<div class="mock-transcript ${mockTeacherMode ? '' : 'hidden'} text-sm text-slate-600 bg-white p-2 rounded-lg border border-slate-200 zh-font">${q.audio}</div>` : ''}
            <div class="space-y-1.5">
                ${(q.options || []).map(opt => {
                    const letter = opt.trim().charAt(0);
                    return `
                        <label class="flex items-center gap-2 p-2 rounded-lg bg-white border border-slate-200 hover:border-rose-700 cursor-pointer text-sm font-medium zh-font">
                            <input type="radio" name="mock-q-${q.num}" value="${letter}" class="accent-rose-800">
                            <span>${opt}</span>
                        </label>
                    `;
                }).join('')}
            </div>
            <div id="mock-fb-${q.num}" class="hidden text-xs p-2 rounded-lg"></div>
        </div>
    `;
}

function renderMockReadingP3Card(q) {
    return `
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 flex flex-col justify-between">
            <div class="space-y-2">
                <div class="text-xs font-bold text-rose-800">Câu ${q.num}</div>
                <p class="zh-font text-sm sm:text-base text-slate-800 bg-white p-3 rounded-lg border border-slate-200 leading-relaxed">${q.text}</p>
                <p class="zh-font text-sm sm:text-base font-bold text-slate-900">★ ${q.q}</p>
                <div class="space-y-1.5">
                    ${(q.options || []).map(opt => {
                        const letter = opt.trim().charAt(0);
                        return `
                            <label class="flex items-center gap-2 p-2 rounded-lg bg-white border border-slate-200 hover:border-rose-700 cursor-pointer text-sm font-medium zh-font">
                                <input type="radio" name="mock-q-${q.num}" value="${letter}" class="accent-rose-800">
                                <span>${opt}</span>
                            </label>
                        `;
                    }).join('')}
                </div>
            </div>
            <div id="mock-fb-${q.num}" class="hidden text-xs p-2 rounded-lg"></div>
        </div>
    `;
}

function gradeMockExam() {
    const exams = getExamsForLesson(currentLessonKey);
    const exam = exams[activeMockExamIdx];
    if (!exam) return;

    let listenCorrect = 0, readCorrect = 0, writeCorrect = 0;

    [
        ...(exam.listeningP1A?.questions || []),
        ...(exam.listeningP1B?.questions || []),
        ...(exam.listeningP2 || []),
        ...(exam.listeningP3 || [])
    ].forEach(q => {
        const ok = getMockInputVal(q.num) === q.answer;
        if (ok) listenCorrect++;
        showMockFeedback(q.num, ok, q.answer, q.explain);
    });

    [
        ...(exam.readingP1A?.questions || []),
        ...(exam.readingP1B?.questions || []),
        ...(exam.readingP2A?.questions || []),
        ...(exam.readingP2B?.questions || []),
        ...(exam.readingP3 || [])
    ].forEach(q => {
        const ok = getMockInputVal(q.num) === q.answer;
        if (ok) readCorrect++;
        showMockFeedback(q.num, ok, q.answer, q.explain);
    });

    (exam.writingP1 || []).forEach(q => {
        const el = document.getElementById(`mock-q-${q.num}`);
        const ok = (el ? el.value.trim() : '') === q.answer;
        if (ok) writeCorrect++;
        showMockFeedback(q.num, ok, q.answer, q.explain);
    });

    (exam.writingP2 || []).forEach(q => {
        const el = document.getElementById(`mock-q-${q.num}`);
        const val = el ? el.value.trim() : '';
        const ok = val.includes(q.word) && val.length >= q.word.length + 2;
        if (ok) writeCorrect++;
        const fb = document.getElementById(`mock-fb-${q.num}`);
        if (fb) {
            fb.classList.remove('hidden');
            fb.className = ok
                ? "text-xs p-2.5 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200"
                : "text-xs p-2.5 rounded-lg bg-amber-50 text-amber-950 border border-amber-200";
            fb.innerHTML = `${ok ? '✅ Đạt yêu cầu chứa từ khóa!' : '⚠️ Chưa đạt (cần đặt câu hoàn chỉnh chứa từ「' + q.word + '」).'}<br><strong>Câu mẫu tham khảo:</strong> <span class="zh-font font-bold text-rose-900">${q.sample}</span>`;
        }
    });

    const listenScore = Math.round((listenCorrect / 30) * 100);
    const readScore = Math.round((readCorrect / 30) * 100);
    const writeScore = Math.round((writeCorrect / 10) * 100);
    const totalScore = listenScore + readScore + writeScore;
    const passed = totalScore >= 180;

    document.querySelectorAll('.mock-transcript').forEach(el => el.classList.remove('hidden'));

    const banner = document.getElementById('mock-score-banner');
    if (banner) {
        banner.classList.remove('hidden');
        banner.className = `p-6 rounded-2xl border-2 shadow-sm space-y-4 ${passed ? 'bg-emerald-50 border-emerald-400' : 'bg-rose-50 border-rose-300'}`;
        banner.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <span class="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${passed ? 'bg-emerald-600 text-white' : 'bg-rose-700 text-white'}">
                        ${passed ? '🎉 CHÚC MỪNG! ĐẠT CHUẨN HSK 3 (≥ 180/300)' : '📚 CHƯA ĐẠT CHUẨN (< 180/300) - CỐ GẮNG THÊM NHÉ!'}
                    </span>
                    <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">Tổng điểm: ${totalScore} / 300 điểm</h3>
                </div>
                <div class="grid grid-cols-3 gap-2.5 text-center">
                    <div class="bg-white px-4 py-2.5 rounded-xl border border-slate-200">
                        <div class="text-[11px] text-slate-500 font-semibold">Nghe (听力)</div>
                        <div class="text-lg font-extrabold text-rose-800">${listenScore}/100</div>
                        <div class="text-[10px] text-slate-400">(${listenCorrect}/30 câu)</div>
                    </div>
                    <div class="bg-white px-4 py-2.5 rounded-xl border border-slate-200">
                        <div class="text-[11px] text-slate-500 font-semibold">Đọc (阅读)</div>
                        <div class="text-lg font-extrabold text-rose-800">${readScore}/100</div>
                        <div class="text-[10px] text-slate-400">(${readCorrect}/30 câu)</div>
                    </div>
                    <div class="bg-white px-4 py-2.5 rounded-xl border border-slate-200">
                        <div class="text-[11px] text-slate-500 font-semibold">Viết (书写)</div>
                        <div class="text-lg font-extrabold text-rose-800">${writeScore}/100</div>
                        <div class="text-[10px] text-slate-400">(${writeCorrect}/10 câu)</div>
                    </div>
                </div>
            </div>
        `;
        banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function getMockInputVal(num) {
    const sel = document.getElementById(`mock-q-${num}`);
    if (sel) return sel.value.trim().toUpperCase();
    const rad = document.querySelector(`input[name="mock-q-${num}"]:checked`);
    return rad ? rad.value.trim().toUpperCase() : '';
}

function showMockFeedback(num, isOk, correctAns, explain) {
    const fb = document.getElementById(`mock-fb-${num}`);
    if (!fb) return;
    fb.classList.remove('hidden');
    fb.className = isOk
        ? "text-xs p-2 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200"
        : "text-xs p-2 rounded-lg bg-rose-50 text-rose-800 border border-rose-200";
    fb.innerHTML = `${isOk ? '✅ Chính xác!' : '❌ Sai. Đáp án đúng: <strong>' + correctAns + '</strong>.'} ${explain || ''}`;
}

function openMockAdminModal() {
    toggleModal('mock-admin-modal', true);
    renderMockAdminBody();
}

function verifyMockAdminPin() {
    const input = document.getElementById('mock-admin-pin-input');
    const savedPin = localStorage.getItem(MOCK_ADMIN_PIN_KEY) || '1234';
    if (input && input.value.trim() === savedPin) {
        mockAdminUnlocked = true;
        renderMockAdminBody();
    } else {
        alert('Mã PIN không chính xác! (Mặc định là 1234)');
    }
}

function renderMockAdminBody() {
    const body = document.getElementById('mock-admin-body');
    if (!body) return;

    if (!mockAdminUnlocked) {
        body.innerHTML = `
            <div class="max-w-sm mx-auto py-6 text-center space-y-4">
                <div class="text-3xl">🔐</div>
                <h4 class="font-bold text-slate-900">Xác thực quyền Giáo viên / Admin</h4>
                <p class="text-xs text-slate-500">Nhập mã PIN quản trị (mặc định: <strong>1234</strong>).</p>
                <input type="password" id="mock-admin-pin-input" placeholder="Nhập mã PIN..." onkeydown="if(event.key==='Enter') verifyMockAdminPin()" class="w-full px-4 py-2.5 text-center text-sm font-bold bg-slate-50 border border-slate-300 rounded-xl focus:border-rose-700">
                <button onclick="verifyMockAdminPin()" class="w-full py-2.5 rounded-xl bg-rose-800 hover:bg-rose-900 text-white text-xs font-bold">Mở khóa Quản trị</button>
            </div>
        `;
        return;
    }

    const exams = getExamsForLesson(currentLessonKey);
    const currentExam = exams[activeMockExamIdx] || null;

    body.innerHTML = `
        <div class="space-y-5">
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <div class="text-xs font-bold text-rose-800">Bài học hiện tại: ${currentLessonKey}</div>
                    <div class="text-[11px] text-slate-500">Hiện có ${exams.length} đề thi mô phỏng.</div>
                </div>
                <div class="flex flex-wrap gap-2">
                    <button onclick="createBlankMockExamForLesson()" class="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold">+ Tạo đề trống mới</button>
                    <button onclick="downloadLessonMockJsFile()" class="px-3.5 py-2 rounded-xl bg-rose-800 hover:bg-rose-900 text-white text-xs font-bold">📥 Tải file data/mock_${currentLessonKey}.js</button>
                </div>
            </div>

            ${exams.length > 0 && currentExam ? `
                <div class="space-y-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <select onchange="activeMockExamIdx=parseInt(this.value); renderMockAdminBody();" class="px-3 py-1.5 text-xs font-bold bg-white border border-slate-300 rounded-xl">
                            ${exams.map((ex, idx) => `<option value="${idx}" ${idx === activeMockExamIdx ? 'selected' : ''}>${ex.title}</option>`).join('')}
                        </select>
                        <div class="flex gap-2">
                            <button onclick="resetLessonMockToDefault()" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold">↺ Xóa bản nháp trình duyệt</button>
                            <button onclick="deleteCurrentMockExam()" class="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold">🗑️ Xóa đề</button>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label class="text-[11px] font-bold text-slate-600">Tên đề thi:</label>
                            <input type="text" id="admin-exam-title" value="${escapeJsSingleQuote(currentExam.title)}" class="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl font-bold">
                        </div>
                        <div>
                            <label class="text-[11px] font-bold text-slate-600">Mô tả ngắn:</label>
                            <input type="text" id="admin-exam-desc" value="${escapeJsSingleQuote(currentExam.desc || '')}" class="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl">
                        </div>
                    </div>

                    <div class="max-h-72 overflow-y-auto border border-slate-200 rounded-xl divide-y divide-slate-100 bg-white">
                        ${buildAdminQuestionEditorRows(currentExam)}
                    </div>

                    <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
                        <button onclick="saveAdminVisualEdits()" class="px-5 py-2.5 rounded-xl bg-rose-800 hover:bg-rose-900 text-white text-xs font-bold shadow-xs">💾 Lưu thay đổi trên trình duyệt</button>
                        <button onclick="document.getElementById('admin-raw-json-box').classList.toggle('hidden')" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold">{ } Sửa / Nạp JSON hoặc JS</button>
                    </div>

                    <div id="admin-raw-json-box" class="hidden space-y-2 pt-3 border-t border-slate-200">
                        <p class="text-[11px] text-slate-500">Hỗ trợ dán 1 object đề thi <code>{...}</code>, mảng đề <code>[...]</code>, hoặc toàn bộ nội dung file <code>mock_X_Y.js</code>:</p>
                        <textarea id="admin-raw-json-textarea" rows="8" class="w-full p-3 font-mono text-[11px] bg-slate-900 text-emerald-300 rounded-xl">${JSON.stringify(currentExam, null, 2)}</textarea>
                        <button onclick="applyAdminRawJson()" class="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold">✓ Nạp dữ liệu vào bài này</button>
                    </div>
                </div>
            ` : `
                <div class="space-y-2 pt-2">
                    <p class="text-xs font-bold text-slate-700">Hoặc dán trực tiếp nội dung file <code>mock_${currentLessonKey}.js</code> / JSON vào đây để nạp nhanh:</p>
                    <textarea id="admin-raw-json-textarea" rows="8" placeholder="Dán nội dung file mock_${currentLessonKey}.js hoặc JSON vào đây..." class="w-full p-3 font-mono text-[11px] bg-slate-900 text-emerald-300 rounded-xl"></textarea>
                    <button onclick="applyAdminRawJson()" class="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold">✓ Nạp dữ liệu ngay</button>
                </div>
            `}
        </div>
    `;
}

function buildAdminQuestionEditorRows(exam) {
    const rows = [];
    const pushRows = (list, type) => {
        (list || []).forEach((q, idx) => {
            const textVal = q.audio || q.q || q.text || `${q.before || ''} (${q.py || ''}) ${q.after || ''}` || q.word || '';
            const ansVal = q.answer || q.sample || '';
            rows.push(`
                <div class="p-2.5 flex flex-col sm:flex-row sm:items-center gap-2 text-xs hover:bg-slate-50">
                    <span class="font-bold text-rose-800 w-14 shrink-0">Câu ${q.num}</span>
                    <input type="text" data-adm-type="${type}" data-adm-idx="${idx}" data-adm-field="text" value="${escapeJsSingleQuote(textVal)}" class="flex-1 px-2.5 py-1.5 border border-slate-200 rounded-lg zh-font">
                    <input type="text" data-adm-type="${type}" data-adm-idx="${idx}" data-adm-field="ans" value="${escapeJsSingleQuote(ansVal)}" class="w-full sm:w-36 px-2.5 py-1.5 border border-emerald-300 bg-emerald-50/40 rounded-lg font-bold text-emerald-900 zh-font">
                </div>
            `);
        });
    };
    pushRows(exam.listeningP1A?.questions, 'lp1a');
    pushRows(exam.listeningP1B?.questions, 'lp1b');
    pushRows(exam.listeningP2, 'lp2');
    pushRows(exam.listeningP3, 'lp3');
    pushRows(exam.readingP1A?.questions, 'rp1a');
    pushRows(exam.readingP1B?.questions, 'rp1b');
    pushRows(exam.readingP2A?.questions, 'rp2a');
    pushRows(exam.readingP2B?.questions, 'rp2b');
    pushRows(exam.readingP3, 'rp3');
    pushRows(exam.writingP1, 'wp1');
    pushRows(exam.writingP2, 'wp2');
    return rows.join('');
}

function saveAdminVisualEdits() {
    const exams = JSON.parse(JSON.stringify(getExamsForLesson(currentLessonKey)));
    const exam = exams[activeMockExamIdx];
    if (!exam) return;

    const titleEl = document.getElementById('admin-exam-title');
    const descEl = document.getElementById('admin-exam-desc');
    if (titleEl) exam.title = titleEl.value.trim() || exam.title;
    if (descEl) exam.desc = descEl.value.trim();

    document.querySelectorAll('[data-adm-type]').forEach(inp => {
        const type = inp.getAttribute('data-adm-type');
        const idx = parseInt(inp.getAttribute('data-adm-idx'));
        const field = inp.getAttribute('data-adm-field');
        const val = inp.value.trim();

        const map = {
            lp1a: exam.listeningP1A?.questions,
            lp1b: exam.listeningP1B?.questions,
            lp2: exam.listeningP2,
            lp3: exam.listeningP3,
            rp1a: exam.readingP1A?.questions,
            rp1b: exam.readingP1B?.questions,
            rp2a: exam.readingP2A?.questions,
            rp2b: exam.readingP2B?.questions,
            rp3: exam.readingP3,
            wp1: exam.writingP1,
            wp2: exam.writingP2
        };
        const item = map[type]?.[idx];
        if (!item) return;

        if (field === 'ans') {
            if (type === 'wp2') item.sample = val;
            else item.answer = val.toUpperCase();
        } else {
            if (item.audio !== undefined) item.audio = val;
            else if (item.text !== undefined) item.text = val;
            else if (item.q !== undefined) item.q = val;
            else if (item.word !== undefined) item.word = val;
        }
    });

    saveCustomExamsForLesson(currentLessonKey, exams);
    renderMockExamSection();
    alert('✅ Đã lưu thay đổi! Bạn có thể bấm "Tải file data/mock_' + currentLessonKey + '.js" để lưu cứng vào thư mục data/.');
}

function createBlankMockExamForLesson() {
    const exams = JSON.parse(JSON.stringify(getExamsForLesson(currentLessonKey)));
    const template = {
        id: `exam_${currentLessonKey}_${Date.now()}`,
        title: `Đề số 0${exams.length + 1}: Bài ${currentLessonKey} (Chuẩn HSK 3)`,
        desc: `Đề luyện tập mô phỏng HSK 3 - Bài ${currentLessonKey}`,
        listeningP1A: { pictures: [], questions: [] },
        listeningP1B: { pictures: [], questions: [] },
        listeningP2: [],
        listeningP3: [],
        readingP1A: { pool: [], questions: [] },
        readingP1B: { pool: [], questions: [] },
        readingP2A: { pool: [], questions: [] },
        readingP2B: { pool: [], questions: [] },
        readingP3: [],
        writingP1: [],
        writingP2: []
    };
    exams.push(template);
    activeMockExamIdx = exams.length - 1;
    saveCustomExamsForLesson(currentLessonKey, exams);
    renderMockAdminBody();
    renderMockExamSection();
}

function deleteCurrentMockExam() {
    const exams = JSON.parse(JSON.stringify(getExamsForLesson(currentLessonKey)));
    if (!exams.length || !confirm('Xóa đề thi này?')) return;
    exams.splice(activeMockExamIdx, 1);
    activeMockExamIdx = 0;
    saveCustomExamsForLesson(currentLessonKey, exams);
    renderMockAdminBody();
    renderMockExamSection();
}

function resetLessonMockToDefault() {
    localStorage.removeItem(MOCK_CUSTOM_PREFIX + currentLessonKey);
    activeMockExamIdx = 0;
    renderMockAdminBody();
    renderMockExamSection();
}

function applyAdminRawJson() {
    const ta = document.getElementById('admin-raw-json-textarea');
    if (!ta) return;
    let raw = ta.value.trim();

    try {
        const assignMatch = raw.match(/window\.HSK_MOCK_EXAMS\s*\[\s*["'][^"']+["']\s*\]\s*=\s*(\[[\s\S]*\])\s*;?\s*$/);
        if (assignMatch) {
            raw = assignMatch[1];
        }

        const parsed = JSON.parse(raw);
        let exams = JSON.parse(JSON.stringify(getExamsForLesson(currentLessonKey)));

        if (Array.isArray(parsed)) {
            exams = parsed;
            activeMockExamIdx = 0;
        } else if (parsed && typeof parsed === 'object') {
            if (exams.length === 0) {
                exams.push(parsed);
                activeMockExamIdx = 0;
            } else {
                exams[activeMockExamIdx] = parsed;
            }
        } else {
            throw new Error('Dữ liệu phải là một object {...} hoặc mảng đề thi [...]');
        }

        saveCustomExamsForLesson(currentLessonKey, exams);
        renderMockAdminBody();
        renderMockExamSection();
        alert('✅ Đã nạp dữ liệu thành công!');
    } catch (e) {
        alert('❌ Lỗi định dạng dữ liệu: ' + e.message);
    }
}

function downloadLessonMockJsFile() {
    const exams = getExamsForLesson(currentLessonKey);
    const content = `// Dữ liệu đề thi mô phỏng HSK 3 - Bài ${currentLessonKey}\nwindow.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};\nwindow.HSK_MOCK_EXAMS["${currentLessonKey}"] = ${JSON.stringify(exams, null, 2)};\n`;
    const blob = new Blob([content], { type: 'application/javascript' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `mock_${currentLessonKey}.js`;
    a.click();
}