// ============================================================================
// ENGINE LUYỆN THI MÔ PHỎNG HSK 3 & HSK 4 (3.0) (DÙNG CHUNG CHO MỌI BÀI HỌC)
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
    viewingPhotos: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#eff6ff"/><rect x="26" y="22" width="68" height="44" rx="4" fill="#1e3a8a"/><rect x="32" y="28" width="25" height="20" fill="#93c5fd"/><rect x="63" y="28" width="25" height="20" fill="#fde68a"/></svg>`,
    mock4a_1_65: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#eff6ff"/><rect x="30" y="14" width="50" height="62" rx="4" fill="#ffffff" stroke="#3b82f6" stroke-width="2"/><rect x="38" y="24" width="22" height="4" rx="2" fill="#1d4ed8"/><line x1="38" y1="36" x2="72" y2="36" stroke="#94a3b8" stroke-width="2"/><line x1="38" y1="45" x2="72" y2="45" stroke="#94a3b8" stroke-width="2"/><line x1="38" y1="54" x2="62" y2="54" stroke="#94a3b8" stroke-width="2"/><circle cx="72" cy="60" r="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><path d="M68 60 L71 63 L76 57" stroke="#d97706" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M84 54 L98 28 L103 31 L89 57 Z" fill="#991b1b"/><polygon points="84,54 89,57 83,61" fill="#f59e0b"/></svg>`,
    mock4a_1_66: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#fffbeb"/><rect x="18" y="14" width="84" height="54" rx="5" fill="#d97706" stroke="#92400e" stroke-width="2"/><rect x="24" y="20" width="72" height="42" rx="2" fill="#fef3c7"/><rect x="34" y="26" width="28" height="30" rx="2" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/><circle cx="48" cy="26" r="2.5" fill="#dc2626"/><line x1="39" y1="34" x2="57" y2="34" stroke="#1e293b" stroke-width="1.8"/><line x1="39" y1="41" x2="57" y2="41" stroke="#64748b" stroke-width="1.5"/><line x1="39" y1="48" x2="52" y2="48" stroke="#64748b" stroke-width="1.5"/><rect x="68" y="28" width="22" height="26" rx="2" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/><circle cx="79" cy="28" r="2.5" fill="#2563eb"/><line x1="72" y1="36" x2="86" y2="36" stroke="#991b1b" stroke-width="1.8"/><line x1="72" y1="43" x2="86" y2="43" stroke="#64748b" stroke-width="1.5"/><rect x="52" y="68" width="16" height="10" fill="#92400e"/></svg>`,
    mock4a_1_67: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#fef2f2"/><rect x="14" y="64" width="92" height="7" rx="2" fill="#78350f"/><rect x="18" y="42" width="24" height="22" rx="2" fill="#991b1b"/><rect x="20" y="34" width="22" height="8" rx="1" fill="#1e40af"/><rect x="17" y="26" width="24" height="8" rx="1" fill="#15803d"/><rect x="74" y="44" width="28" height="20" rx="2" fill="#334155"/><rect x="77" y="47" width="22" height="14" fill="#bfdbfe"/><circle cx="58" cy="38" r="10" fill="#fed7aa"/><path d="M48 38 Q50 28 58 28 Q66 28 68 38" fill="#1e293b"/><path d="M49 48 Q58 50 67 48 L69 64 L47 64 Z" fill="#475569"/><path d="M45 36 L50 38 M71 36 L66 38" stroke="#fed7aa" stroke-width="3" stroke-linecap="round"/><path d="M55 41 Q58 39 61 41" stroke="#991b1b" stroke-width="1.5" fill="none"/><path d="M46 20 L48 14 M58 18 L58 12 M70 20 L68 14" stroke="#ef4444" stroke-width="2" stroke-linecap="round"/></svg>`,
    mock4a_1_68: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#f0fdf4"/><rect x="16" y="18" width="88" height="14" rx="3" fill="#15803d"/><text x="60" y="28" text-anchor="middle" fill="#ffffff" font-size="9" font-weight="bold">食堂</text><rect x="14" y="54" width="92" height="24" rx="3" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/><rect x="24" y="44" width="22" height="10" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/><circle cx="31" cy="48" r="3" fill="#f59e0b"/><circle cx="39" cy="48" r="3" fill="#22c55e"/><rect x="52" y="44" width="22" height="10" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/><circle cx="59" cy="48" r="3" fill="#ef4444"/><circle cx="67" cy="48" r="3" fill="#facc15"/><rect x="80" y="44" width="20" height="10" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/><rect x="84" y="46" width="12" height="6" rx="1" fill="#38bdf8"/></svg>`,
    mock4a_1_69: `<svg viewBox="0 0 120 90" class="w-full h-24"><rect width="120" height="90" rx="10" fill="#fff7ed"/><rect x="22" y="14" width="76" height="22" rx="4" fill="#dc2626"/><text x="60" y="29" text-anchor="middle" fill="#fef08a" font-size="12" font-weight="bold">加油!</text><circle cx="40" cy="54" r="6" fill="#fed7aa"/><rect x="34" y="60" width="12" height="18" rx="3" fill="#2563eb"/><line x1="34" y1="62" x2="26" y2="46" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/><circle cx="60" cy="52" r="6.5" fill="#fed7aa"/><rect x="53" y="59" width="14" height="19" rx="3" fill="#f59e0b"/><line x1="67" y1="61" x2="75" y2="45" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/><circle cx="82" cy="54" r="6" fill="#fed7aa"/><rect x="76" y="60" width="12" height="18" rx="3" fill="#16a34a"/><line x1="88" y1="62" x2="96" y2="46" stroke="#16a34a" stroke-width="3.5" stroke-linecap="round"/></svg>`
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
    return `<img src="images/MOCK/${cleanName}.jpg" alt="${cleanName}" onerror="this.style.display='none'" class="w-full h-28 object-contain rounded-lg bg-white">`;
}

function isHsk4Exam(exam) {
    if (!exam) return false;
    return exam.examLevel === 'HSK4' || Array.isArray(exam.listeningP1) || Boolean(exam.readingP3A);
}

function getPoolLetters(pool) {
    const letters = [];
    const count = (pool || []).length || 5;
    for (let i = 0; i < count; i++) {
        letters.push(String.fromCharCode(65 + i));
    }
    return letters;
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

function updateMockEssayCharCount(num, minChars) {
    const el = document.getElementById(`mock-q-${num}`);
    const counter = document.getElementById(`mock-essay-count-${num}`);
    if (!el || !counter) return;
    const len = el.value.replace(/\s+/g, '').length;
    counter.textContent = `${len} / ${minChars} chữ`;
    counter.className = len >= minChars
        ? 'text-xs font-bold text-emerald-700'
        : 'text-xs font-bold text-amber-700';
}

function renderMockExamSection() {
    const container = document.getElementById('mock-exam-container');
    if (!container) return;

    const exams = getExamsForLesson(currentLessonKey);
    if (activeMockExamIdx >= exams.length) activeMockExamIdx = 0;

    const lessonTitle = currentLesson
        ? `Quyển ${currentLesson.bookCode} · Bài ${currentLesson.lessonNum}: ${currentLesson.titleZh || ''}`
        : currentLessonKey;

    const currentExam = exams[activeMockExamIdx] || null;
    const hsk4Mode = isHsk4Exam(currentExam);
    const badgeLabel = hsk4Mode
        ? '🎯 Mô phỏng đề thi chuẩn HSK 4 (3.0) (70 câu • 300 điểm)'
        : '🎯 Mô phỏng đề thi chuẩn HSK 3 (70 câu • 300 điểm)';

    let topBarHtml = `
        <div class="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                    <span class="text-xs font-bold uppercase tracking-wider text-rose-800 bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
                        ${badgeLabel}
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

    const exam = currentExam;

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

    if (hsk4Mode) {
        container.innerHTML = `<div class="space-y-6">${topBarHtml}${resultHtml}${renderHsk4Sections(exam)}</div>`;
        return;
    }

    // ================= GIAO DIỆN HSK 3 (GIỮ NGUYÊN 100%) =================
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

    const writingP2List = Array.isArray(exam.writingP2) ? exam.writingP2 : [];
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
                    ${writingP2List.map(q => `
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

// ================= GIAO DIỆN HSK 4 (3.0) =================
function renderHsk4Sections(exam) {
    const listeningHtml = `
        <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <div class="border-b border-slate-100 pb-3 flex items-center justify-between">
                <div>
                    <span class="text-xs font-bold text-rose-800 uppercase">一、听力 (32 题 • 约 20 分钟 • 100 分)</span>
                    <h3 class="text-lg font-bold text-slate-900">Phần 1: Nghe hiểu (không có hình)</h3>
                </div>
                <span class="text-xs text-slate-400">Bấm nút 🔊 để nghe từng câu</span>
            </div>

            <div class="space-y-4">
                <h4 class="text-sm font-bold text-slate-800 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">第一部分 (第1~14题): 请选出正确答案</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    ${(exam.listeningP1 || []).map(q => renderMockRadioCard(q, true)).join('')}
                </div>
            </div>

            <div class="space-y-4 pt-4 border-t border-slate-100">
                <h4 class="text-sm font-bold text-slate-800 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">第二部分 (第15~32题): 请选出正确答案</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    ${(exam.listeningP2 || []).map(q => renderMockRadioCard(q, true)).join('')}
                </div>
            </div>
        </div>
    `;

    const readingHtml = `
        <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <div class="border-b border-slate-100 pb-3">
                <span class="text-xs font-bold text-rose-800 uppercase">二、阅读 (32 题 • 30 分钟 • 100 分)</span>
                <h3 class="text-lg font-bold text-slate-900">Phần 2: Đọc hiểu</h3>
            </div>

            ${renderPoolMatchGroup(exam.readingP1A?.note || "第一部分 (第33~37题): 选词填空（6选5，1个干扰项）", exam.readingP1A, true)}
            ${renderPoolMatchGroup(exam.readingP1B?.note || "第一部分 (第38~42题): 选词填空（6选5，1个干扰项）", exam.readingP1B, true)}

            <div class="space-y-4 pt-4 border-t border-slate-100">
                <h4 class="text-sm font-bold text-slate-800 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">第二部分 (第43~57题): 请选出正确答案</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    ${(exam.readingP2 || []).map(q => renderMockReadingP3Card(q)).join('')}
                </div>
            </div>

            <div class="space-y-4 pt-4 border-t border-slate-100">
                <h4 class="text-sm font-bold text-slate-800 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">第三部分 (第58~64题): 选句填空</h4>
                ${renderSentenceClozeGroup(exam.readingP3A)}
                ${renderSentenceClozeGroup(exam.readingP3B)}
            </div>
        </div>
    `;

    const wp2 = exam.writingP2 && !Array.isArray(exam.writingP2) ? exam.writingP2 : null;
    const writingHtml = `
        <div class="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <div class="border-b border-slate-100 pb-3">
                <span class="text-xs font-bold text-rose-800 uppercase">三、写作 (6 题 • 25 分钟 • 100 分)</span>
                <h3 class="text-lg font-bold text-slate-900">Phần 3: Viết</h3>
            </div>

            <div class="space-y-4">
                <h4 class="text-sm font-bold text-slate-800 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">第一部分 (第65~69题): 看图，用词造句</h4>
                ${exam.writingP1Image ? `
                    <div class="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex justify-center">
                        <img src="images/MOCK/${exam.writingP1Image}.jpg"
                             alt="${exam.writingP1Image}"
                             onerror="if(!this.dataset.t1){this.dataset.t1='1';this.src='images/MOCK/${exam.writingP1Image}.webp';}else if(!this.dataset.t2){this.dataset.t2='1';this.src='images/MOCK/${exam.writingP1Image}.png';}else{this.style.display='none';}"
                             class="w-full max-w-4xl rounded-xl object-contain bg-white shadow-xs">
                    </div>
                ` : ''}
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    ${(exam.writingP1 || []).map((q, idx) => `
                        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                            <div class="flex items-center gap-3">
                                ${exam.writingP1Image ? `
                                    <div class="w-12 h-12 shrink-0 rounded-xl bg-rose-800 text-white font-extrabold text-lg flex items-center justify-center shadow-xs">
                                        ${q.picNum || (idx + 1)}
                                    </div>
                                ` : `
                                    <div class="w-32 shrink-0 rounded-xl overflow-hidden border border-slate-200 bg-white">
                                        ${resolveMockSvg(q.icon)}
                                    </div>
                                `}
                                <div>
                                    <span class="text-xs font-bold text-slate-400">Câu ${q.num}${exam.writingP1Image ? ` • Hình ${q.picNum || (idx + 1)}` : ''}</span>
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

            ${wp2 ? `
                <div class="space-y-3 pt-4 border-t border-slate-100">
                    <h4 class="text-sm font-bold text-slate-800 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">第二部分 (第${wp2.num}题): 写短文（不少于 ${wp2.minChars || 80} 字）</h4>
                    <div class="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                        <p class="zh-font text-sm sm:text-base font-bold text-slate-900">${wp2.num}. ${wp2.prompt}</p>
                        ${wp2.promptVi ? `<p class="text-xs text-slate-600">${wp2.promptVi}</p>` : ''}
                        ${wp2.tips ? `<p class="text-xs bg-amber-50 border border-amber-200 text-amber-900 p-2.5 rounded-lg">💡 ${wp2.tips}</p>` : ''}
                        <textarea id="mock-q-${wp2.num}" rows="5" oninput="updateMockEssayCharCount(${wp2.num}, ${wp2.minChars || 80})" placeholder="Viết đoạn văn tiếng Trung tại đây (tối thiểu ${wp2.minChars || 80} chữ)..." class="w-full p-3.5 text-base bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-rose-700 zh-font"></textarea>
                        <div class="flex items-center justify-between">
                            <span class="text-xs text-slate-500">Không tính khoảng trắng</span>
                            <span id="mock-essay-count-${wp2.num}" class="text-xs font-bold text-amber-700">0 / ${wp2.minChars || 80} chữ</span>
                        </div>
                        <div id="mock-fb-${wp2.num}" class="hidden text-xs p-3 rounded-lg"></div>
                    </div>
                </div>
            ` : ''}

            <div class="pt-4 flex flex-wrap items-center justify-end gap-3">
                <button onclick="renderMockExamSection(); window.scrollTo({top:0,behavior:'smooth'});" class="px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold">↺ Xóa bài làm lại</button>
                <button onclick="gradeMockExam()" class="px-6 py-2.5 rounded-xl bg-rose-800 hover:bg-rose-900 text-white text-xs font-bold shadow-sm">✓ Nộp bài & Chấm điểm ngay</button>
            </div>
        </div>
    `;

    return listeningHtml + readingHtml + writingHtml;
}

function renderSentenceClozeGroup(group) {
    if (!group) return '';
    const letters = getPoolLetters(group.pool);
    return `
        <div class="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div class="font-bold text-rose-800 text-sm">${group.title || '选句填空'}</div>
            <p class="zh-font text-sm sm:text-base text-slate-800 bg-white p-3.5 rounded-xl border border-slate-200 leading-relaxed">${group.text}</p>
            <div class="space-y-1.5 p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 text-sm zh-font text-slate-800">
                ${(group.pool || []).map(opt => `<div>${opt}</div>`).join('')}
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                ${(group.questions || []).map(q => renderMockSelectRow(q, letters, false)).join('')}
            </div>
        </div>
    `;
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
    const letters = getPoolLetters(group.pool);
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
                ${(group.questions || []).map(q => renderMockSelectRow(q, letters, false)).join('')}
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

    if (isHsk4Exam(exam)) {
        gradeHsk4MockExam(exam);
        return;
    }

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

    (Array.isArray(exam.writingP2) ? exam.writingP2 : []).forEach(q => {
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
    showMockScoreBanner('HSK 3', totalScore, listenScore, listenCorrect, 30, readScore, readCorrect, 30, writeScore, `${writeCorrect}/10 câu`);
}

function gradeHsk4MockExam(exam) {
    let listenCorrect = 0, readCorrect = 0, wp1Correct = 0;

    const lList = [...(exam.listeningP1 || []), ...(exam.listeningP2 || [])];
    lList.forEach(q => {
        const ok = getMockInputVal(q.num) === q.answer;
        if (ok) listenCorrect++;
        showMockFeedback(q.num, ok, q.answer, q.explain);
    });

    const rList = [
        ...(exam.readingP1A?.questions || []),
        ...(exam.readingP1B?.questions || []),
        ...(exam.readingP2 || []),
        ...(exam.readingP3A?.questions || []),
        ...(exam.readingP3B?.questions || [])
    ];
    rList.forEach(q => {
        const ok = getMockInputVal(q.num) === q.answer;
        if (ok) readCorrect++;
        showMockFeedback(q.num, ok, q.answer, q.explain);
    });

    const wp1List = exam.writingP1 || [];
    wp1List.forEach(q => {
        const el = document.getElementById(`mock-q-${q.num}`);
        const val = el ? el.value.trim() : '';
        const ok = val.includes(q.word) && val.length >= q.word.length + 2;
        if (ok) wp1Correct++;
        const fb = document.getElementById(`mock-fb-${q.num}`);
        if (fb) {
            fb.classList.remove('hidden');
            fb.className = ok
                ? "text-xs p-2.5 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200"
                : "text-xs p-2.5 rounded-lg bg-amber-50 text-amber-950 border border-amber-200";
            fb.innerHTML = `${ok ? '✅ Đạt yêu cầu chứa từ khóa!' : '⚠️ Chưa đạt (cần đặt câu hoàn chỉnh chứa từ「' + q.word + '」).'}<br><strong>Câu mẫu tham khảo:</strong> <span class="zh-font font-bold text-rose-900">${q.sample}</span>`;
        }
    });

    let wp2Score = 0;
    let wp2Label = '';
    const wp2 = exam.writingP2 && !Array.isArray(exam.writingP2) ? exam.writingP2 : null;
    if (wp2) {
        const el = document.getElementById(`mock-q-${wp2.num}`);
        const len = el ? el.value.replace(/\s+/g, '').length : 0;
        const minC = wp2.minChars || 80;
        wp2Score = len >= minC ? 40 : Math.round((len / minC) * 40);
        wp2Label = `${wp1Correct}/${wp1List.length} câu + đoạn ${len} chữ`;
        const fb = document.getElementById(`mock-fb-${wp2.num}`);
        if (fb) {
            fb.classList.remove('hidden');
            fb.className = len >= minC
                ? "text-xs p-3 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 space-y-1.5"
                : "text-xs p-3 rounded-lg bg-amber-50 text-amber-950 border border-amber-200 space-y-1.5";
            fb.innerHTML = `<div>${len >= minC ? '✅ Đạt yêu cầu độ dài (' + len + '/' + minC + ' chữ)!' : '⚠️ Chưa đủ số chữ (' + len + '/' + minC + ' chữ).'}</div><div><strong>Bài mẫu tham khảo:</strong> <span class="zh-font text-rose-900 font-medium">${wp2.sample || ''}</span></div>`;
        }
    }

    const listenScore = lList.length ? Math.round((listenCorrect / lList.length) * 100) : 0;
    const readScore = rList.length ? Math.round((readCorrect / rList.length) * 100) : 0;
    const wp1Score = wp1List.length ? Math.round((wp1Correct / wp1List.length) * 60) : 0;
    const writeScore = wp1Score + wp2Score;
    const totalScore = listenScore + readScore + writeScore;

    showMockScoreBanner('HSK 4', totalScore, listenScore, listenCorrect, lList.length || 32, readScore, readCorrect, rList.length || 32, writeScore, wp2Label || `${wp1Correct}/5 câu`);
}

function showMockScoreBanner(levelLabel, totalScore, listenScore, listenCorrect, listenTotal, readScore, readCorrect, readTotal, writeScore, writeDetail) {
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
                        ${passed ? '🎉 CHÚC MỪNG! ĐẠT CHUẨN ' + levelLabel + ' (≥ 180/300)' : '📚 CHƯA ĐẠT CHUẨN (< 180/300) - CỐ GẮNG THÊM NHÉ!'}
                    </span>
                    <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">Tổng điểm: ${totalScore} / 300 điểm</h3>
                </div>
                <div class="grid grid-cols-3 gap-2.5 text-center">
                    <div class="bg-white px-4 py-2.5 rounded-xl border border-slate-200">
                        <div class="text-[11px] text-slate-500 font-semibold">Nghe (听力)</div>
                        <div class="text-lg font-extrabold text-rose-800">${listenScore}/100</div>
                        <div class="text-[10px] text-slate-400">(${listenCorrect}/${listenTotal} câu)</div>
                    </div>
                    <div class="bg-white px-4 py-2.5 rounded-xl border border-slate-200">
                        <div class="text-[11px] text-slate-500 font-semibold">Đọc (阅读)</div>
                        <div class="text-lg font-extrabold text-rose-800">${readScore}/100</div>
                        <div class="text-[10px] text-slate-400">(${readCorrect}/${readTotal} câu)</div>
                    </div>
                    <div class="bg-white px-4 py-2.5 rounded-xl border border-slate-200">
                        <div class="text-[11px] text-slate-500 font-semibold">Viết (写作)</div>
                        <div class="text-lg font-extrabold text-rose-800">${writeScore}/100</div>
                        <div class="text-[10px] text-slate-400">(${writeDetail})</div>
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
        if (!Array.isArray(list)) return;
        list.forEach((q, idx) => {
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

    if (isHsk4Exam(exam)) {
        pushRows(exam.listeningP1, 'lp1');
        pushRows(exam.listeningP2, 'lp2');
        pushRows(exam.readingP1A?.questions, 'rp1a');
        pushRows(exam.readingP1B?.questions, 'rp1b');
        pushRows(exam.readingP2, 'rp2');
        pushRows(exam.readingP3A?.questions, 'rp3a');
        pushRows(exam.readingP3B?.questions, 'rp3b');
        pushRows(exam.writingP1, 'wp1');
        if (exam.writingP2 && !Array.isArray(exam.writingP2)) {
            rows.push(`
                <div class="p-2.5 flex flex-col sm:flex-row sm:items-center gap-2 text-xs hover:bg-slate-50">
                    <span class="font-bold text-rose-800 w-14 shrink-0">Câu ${exam.writingP2.num}</span>
                    <input type="text" data-adm-type="wp2obj" data-adm-idx="0" data-adm-field="text" value="${escapeJsSingleQuote(exam.writingP2.prompt || '')}" class="flex-1 px-2.5 py-1.5 border border-slate-200 rounded-lg zh-font">
                    <input type="text" data-adm-type="wp2obj" data-adm-idx="0" data-adm-field="ans" value="${escapeJsSingleQuote(exam.writingP2.sample || '')}" class="w-full sm:w-36 px-2.5 py-1.5 border border-emerald-300 bg-emerald-50/40 rounded-lg font-bold text-emerald-900 zh-font">
                </div>
            `);
        }
        return rows.join('');
    }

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

        if (type === 'wp2obj' && exam.writingP2 && !Array.isArray(exam.writingP2)) {
            if (field === 'ans') exam.writingP2.sample = val;
            else exam.writingP2.prompt = val;
            return;
        }

        const map = {
            lp1: exam.listeningP1,
            lp1a: exam.listeningP1A?.questions,
            lp1b: exam.listeningP1B?.questions,
            lp2: exam.listeningP2,
            lp3: exam.listeningP3,
            rp1a: exam.readingP1A?.questions,
            rp1b: exam.readingP1B?.questions,
            rp2: exam.readingP2,
            rp2a: exam.readingP2A?.questions,
            rp2b: exam.readingP2B?.questions,
            rp3: exam.readingP3,
            rp3a: exam.readingP3A?.questions,
            rp3b: exam.readingP3B?.questions,
            wp1: exam.writingP1,
            wp2: Array.isArray(exam.writingP2) ? exam.writingP2 : null
        };
        const item = map[type]?.[idx];
        if (!item) return;

        if (field === 'ans') {
            if (type === 'wp2' || (isHsk4Exam(exam) && type === 'wp1')) item.sample = val;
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
    const isLevel4 = String(currentLessonKey).startsWith('4');
    const template = isLevel4 ? {
        id: `exam_${currentLessonKey}_${Date.now()}`,
        title: `Đề số 0${exams.length + 1}: Bài ${currentLessonKey} (Chuẩn HSK 4)`,
        desc: `Đề luyện tập mô phỏng HSK 4 (3.0) - Bài ${currentLessonKey}`,
        examLevel: "HSK4",
        totalQuestions: 70,
        listeningP1: [],
        listeningP2: [],
        readingP1A: { note: "第33~37题：选词填空。请注意：其中一个选项为干扰项，需排除。", pool: [], questions: [] },
        readingP1B: { note: "第38~42题：选词填空。请注意：其中一个选项为干扰项，需排除。", pool: [], questions: [] },
        readingP2: [],
        readingP3A: { title: "58~60. 选句填空", text: "", pool: [], questions: [] },
        readingP3B: { title: "61~64. 选句填空", text: "", pool: [], questions: [] },
        writingP1: [],
        writingP2: { num: 70, minChars: 80, prompt: "", promptVi: "", tips: "", sample: "" }
    } : {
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
    const label = String(currentLessonKey).startsWith('4') ? 'HSK 4' : 'HSK 3';
    const content = `// Dữ liệu đề thi mô phỏng ${label} - Bài ${currentLessonKey}\nwindow.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};\nwindow.HSK_MOCK_EXAMS["${currentLessonKey}"] = ${JSON.stringify(exams, null, 2)};\n`;
    const blob = new Blob([content], { type: 'application/javascript' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `mock_${currentLessonKey}.js`;
    a.click();
}