// ============================================================================
// DỮ LIỆU ĐỀ THI MÔ PHỎNG HSK 3 - QUYỂN 3 BÀI 14 (3_14)
// Đường dẫn: data/mock_3_14.js
// ============================================================================

window.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};

window.HSK_MOCK_EXAMS["3_14"] = [
    {
        id: "exam_3_14_1",
        title: "Đề số 01: 我看了一个电影 (Chuẩn HSK 3 - 70 câu)",
        desc: "Kiểm tra từ vựng & ngữ pháp Bài 14: 动态助词“了(2)”, 离合词, 范围副词“都”",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_14_1", caption: "上火车" },
                { label: "B", icon: "mock3_14_2", caption: "坐火车去旅行" },
                { label: "C", icon: "mock3_14_3", caption: "中午十二点" },
                { label: "D", icon: "mock3_14_4", caption: "火车开了" },
                { label: "E", icon: "mock3_14_5", caption: "有些人在看书" }
            ],
            questions: [
                { num: 1, audio: "女：你们上火车后看见王老师了吗？ 男：没看见，那时候车上人很多。", answer: "A", explain: "Từ khóa: 上火车后 (sau khi lên tàu hỏa)." },
                { num: 2, audio: "男：上次课外旅行我们是坐火车去的。 女：坐火车去挺方便的。", answer: "B", explain: "Từ khóa: 坐火车 (đi tàu hỏa)." },
                { num: 3, audio: "女：现在几点了？ 男：中午十二点，咱们吃饭吧。", answer: "C", explain: "Từ khóa: 中午十二点 (12 giờ trưa)." },
                { num: 4, audio: "男：快点儿，中午车已经开了！ 女：好，咱们赶快找座位坐下。", answer: "D", explain: "Từ khóa: 中午车开了 (buổi trưa tàu khởi hành rồi)." },
                { num: 5, audio: "女：车开后，大家在做什么？ 男：有些人在看书，有些人睡觉了。", answer: "E", explain: "Từ khóa: 有些人在看书 (có người đang đọc sách)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_14_6", caption: "有的睡觉了" },
                { label: "B", icon: "mock3_14_7", caption: "看了一个电影" },
                { label: "C", icon: "mock3_14_8", caption: "在写汉字" },
                { label: "D", icon: "mock3_14_9", caption: "都会写汉字了" },
                { label: "E", icon: "mock3_14_11", caption: "请大家不要说话" }
            ],
            questions: [
                { num: 6, audio: "男：火车上那么吵，你睡着了吗？ 女：有的乘客已经睡觉了，我没睡。", answer: "A", explain: "Từ khóa: 有的睡觉了 (có người ngủ rồi)." },
                { num: 7, audio: "女：你在火车上做什么了？ 男：我看了一个电影，很有意思。", answer: "B", explain: "Trợ từ 了(2): 看了一个电影 (đã xem một bộ phim)." },
                { num: 8, audio: "男：陈天中，你在干什么呢？ 女：他在写汉字呢，写得很认真。", answer: "C", explain: "Từ khóa: 写汉字 (viết chữ Hán)." },
                { num: 9, audio: "女：你们都会写汉字了吗？ 男：我们都会写了。", answer: "D", explain: "Phó từ 都: 我们都会写了 (chúng tôi đều biết viết rồi)." },
                { num: 10, audio: "男：上课的时候，请大家不要说话！ 女：好的，老师，我们认真听课。", answer: "E", explain: "Từ khóa: 不要说话 (đừng nói chuyện)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：你们上火车后看见王老师了吗？ 男：没看见。中午车开后，有些人在看书，有些人睡觉了。 问：陈天中看见王老师了吗？", options: ["A. 没看见", "B. 看见了", "C. 在火车站看见了"], answer: "A", explain: "Trả lời 没看见 (không nhìn thấy)." },
            { num: 12, audio: "男：中午车开后，你在火车上做什么了？ 女：我看了一个电影，你呢？ 问：女的在火车上做什么了？", options: ["A. 睡觉了", "B. 看了一个电影", "C. 写作业了"], answer: "B", explain: "Trợ từ 了(2): 看了一个电影 (đã xem một bộ phim)." },
            { num: 13, audio: "女：你们会说汉语了，也会写汉字了吗？ 男：我们都会写了。 问：男的的意思是什么？", options: ["A. 他们都会写汉字了", "B. 他们还不会写", "C. 只有一个人会写"], answer: "A", explain: "Phó từ 都: 我们都会写了 (đều biết viết rồi)." },
            { num: 14, audio: "男：老师，我听不见。 女：请大家不要说话！请听老师的问题。 问：为什么有人听不见？", options: ["A. 因为外面下雨了", "B. 因为大家在说话", "C. 因为老师没来"], answer: "B", explain: "Vì mọi người đang nói chuyện nên 大家不要说话." },
            { num: 15, audio: "女：你们都会写哪些汉字了？ 男：我会写这些字了，您看！ 问：老师问的是什么？", options: ["A. 什么时候去北京", "B. 都会写哪些汉字了", "C. 谁没来上课"], answer: "B", explain: "Câu hỏi của giáo viên: 你们都会写哪些汉字了？" },
            { num: 16, audio: "男：明年女儿上中学。 女：对。儿子也上小学了。 问：明年女儿上什么学校？", options: ["A. 中学", "B. 小学", "C. 大学"], answer: "A", explain: "明年女儿上中学 (năm sau con gái học trung học)." },
            { num: 17, audio: "女：我们家有了一个中学生。 男：还有一个小学生。 问：他们家有几个学生？", options: ["A. 两个", "B. 一个", "C. 三个"], answer: "A", explain: "Một học sinh trung học và một học sinh tiểu học -> 2 người." },
            { num: 18, audio: "男：上学后，他们都忙了。 女：是的。太晚了，睡觉吧。 问：什么时候孩子们都忙了？", options: ["A. 上学后", "B. 放假后", "C. 吃晚饭前"], answer: "A", explain: "上学后，他们都忙了 (sau khi đi học, họ đều bận)." },
            { num: 19, audio: "女：现在几点了？ 男：已经很晚了，咱们明天再写吧。 问：男的觉得现在怎么样？", options: ["A. 太晚了", "B. 太早了", "C. 刚到中午"], answer: "A", explain: "Từ khóa: 很晚了 (muộn rồi)." },
            { num: 20, audio: "男：你昨天看电影了吗？ 女：我昨天没看电影，去超市买东西了。 问：女的昨天看电影了吗？", options: ["A. 没看", "B. 看了", "C. 看了一半"], answer: "A", explain: "Phủ định của hành động đã xảy ra dùng 没, không dùng 了." }
        ],
        listeningP3: [
            { num: 21, audio: "女：你们上火车后看见王老师了吗？ 男：没看见。中午车开后，有些人在看书，有些人睡觉了。 女：你呢？ 男：我看了一个电影。 问：火车什么时候开的？", options: ["A. 中午", "B. 早上", "C. 晚上"], answer: "A", explain: "Từ khóa: 中午车开后 (sau khi xe khởi hành vào buổi trưa)." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：车开后，有些人在做什么？", options: ["A. 看书", "B. 吃饭", "C. 打球"], answer: "A", explain: "Từ khóa: 有些人在看书 (có người đang đọc sách)." },
            { num: 23, audio: "男：你们会说汉语了，也会写汉字了吗？ 女：我们都会写了。 男：老师，我听不见。 女：请大家不要说话！请听老师的问题：你们都会写哪些汉字了？ 男：我会写这些字了，您看！ 问：白家月会写汉字了吗？", options: ["A. 会写了", "B. 不会写", "C. 只会写一点儿"], answer: "A", explain: "白家月 trả lời: 我们都会写了 (đều biết viết rồi)." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：老师让大家不要做什么？", options: ["A. 不要说话", "B. 不要写字", "C. 不要看书"], answer: "A", explain: "Từ khóa: 请大家不要说话 (đừng nói chuyện)." },
            { num: 25, audio: "(Nghe lại đoạn 23-24) 问：陈天中听见老师的问题了吗？", options: ["A. 听见了，并展示了自己写的字", "B. 一直没听见", "C. 睡着了"], answer: "A", explain: "Sau khi nhắc không nói chuyện, 陳天中 trả lời 我会写这些字了，您看！" },
            { num: 26, audio: "男：明年女儿上中学。 女：对。儿子也上小学了。 男：我们家有了一个中学生。 女：还有一个小学生。 男：上学后，他们都忙了。 女：是的。太晚了，睡觉吧。 问：明年儿子上什么？", options: ["A. 小学", "B. 中学", "C. 幼儿园"], answer: "A", explain: "儿子也上小学了 (con trai cũng đi học tiểu học rồi)." },
            { num: 27, audio: "(Nghe lại đoạn 26-27) 问：最后女的建议做什么？", options: ["A. 睡觉", "B. 去学校", "C. 看电影"], answer: "A", explain: "太晚了，睡觉吧 (muộn quá rồi, đi ngủ thôi)." },
            { num: 28, audio: "下课后，白家月和陈天中在教室里聊上次课外旅行。他们坐火车去的。中午车开后，有些人看书，有些人睡觉，陈天中看了一个电影。回到学校后，老师问大家会不会写汉字，同学们说都会写了。 问：他们上次课外旅行坐什么去的？", options: ["A. 火车", "B. 飞机", "C. 船"], answer: "A", explain: "上火车 / 坐火车 (đi tàu hỏa)." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：陈天中在车上做了什么？", options: ["A. 看了一个电影", "B. 写了一封信", "C. 买了一本书"], answer: "A", explain: "陈天中看了一个电影 (Trần Thiên Trung đã xem một bộ phim)." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：关于同学们写汉字的情况，下面哪句对？", options: ["A. 同学们说都会写了", "B. 同学们都不会写", "C. 只有老师会写"], answer: "A", explain: "同学们说都会写了 (các bạn nói đều biết viết rồi)." }
        ],
        readingP1A: {
            pool: [
                "A. 没看见。中午车开后，有些人在看书，有些人睡觉了。",
                "B. 我看了一个电影。",
                "C. 我们都会写了。",
                "D. 请大家不要说话！请听老师的问题。",
                "E. 儿子也上小学了。"
            ],
            questions: [
                { num: 31, q: "你们上火车后看见王老师了吗？", answer: "A", explain: "Trả lời không thấy và kể việc trên tàu." },
                { num: 32, q: "车开后大家都在忙，你呢？", answer: "B", explain: "我看了一个电影 (tôi đã xem một bộ phim)." },
                { num: 33, q: "你们会说汉语了，也会写汉字了吗？", answer: "C", explain: "Phó từ 都: 我们都会写了." },
                { num: 34, q: "老师，我听不见。", answer: "D", explain: "Yêu cầu giữ trật tự và nghe câu hỏi." },
                { num: 35, q: "明年女儿上中学。", answer: "E", explain: "儿子也上小学了 (con trai cũng đi học tiểu học rồi)." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 我会写这些字了，您看！",
                "B. 上学后，他们都忙了。",
                "C. 是的。太晚了，睡觉吧。",
                "D. 我昨天没去商店，在家看书了。",
                "E. 她们都很喜欢学汉语。"
            ],
            questions: [
                { num: 36, q: "你们都会写哪些汉字了？", answer: "A", explain: "我会写这些字了，您看！" },
                { num: 37, q: "现在家里有一个中学生和一个小学生。", answer: "B", explain: "上学后，他们都忙了." },
                { num: 38, q: "现在已经晚上十一点半了。", answer: "C", explain: "太晚了，睡觉吧." },
                { num: 39, q: "你昨天去商店买东西了吗？", answer: "D", explain: "Phủ định hành động đã xảy ra dùng 没." },
                { num: 40, q: "那几个女同学汉语学得怎么样？", answer: "E", explain: "她们 (họ - nhóm nữ) 都很喜欢学汉语." }
            ]
        },
        readingP2A: {
            pool: ["A. 火车", "B. 中午", "C. 有些", "D. 写", "E. 都"],
            questions: [
                { num: 41, q: "我们坐（ ）去北京，中午十二点就到了。", answer: "A", explain: "Đi tàu hỏa: 坐火车." },
                { num: 42, q: "（ ）车开后，大家在车上吃午饭、休息。", answer: "B", explain: "Buổi trưa: 中午." },
                { num: 43, q: "（ ）人在看书，有的人在听音乐。", answer: "C", explain: "Có người/một số: 有些人." },
                { num: 44, q: "我每天都在本子上（ ）汉字。", answer: "D", explain: "Viết chữ Hán: 写汉字." },
                { num: 45, q: "我们班的同学（ ）会说汉语了。", answer: "E", explain: "Phó từ 都: 同学都会说汉语了." }
            ]
        },
        readingP2B: {
            pool: ["A. 了", "B. 听见", "C. 说话", "D. 哪些", "E. 明年"],
            questions: [
                { num: 46, q: "A: 你昨天晚上做什么了？<br>B: 我看（ ）一个电影。", answer: "A", explain: "Trợ từ động thái 了(2): 看了一个电影." },
                { num: 47, q: "A: 老师刚才说的话，你（ ）了吗？<br>B: 听见了。", answer: "B", explain: "Nghe thấy: 听见." },
                { num: 48, q: "A: 教室里怎么这么吵？<br>B: 上课不要（ ）。", answer: "C", explain: "Từ ly hợp 说话: 不要说话." },
                { num: 49, q: "A: 你会写（ ）汉字？<br>B: 我会写这些字。", answer: "D", explain: "Những chữ nào: 哪些汉字." },
                { num: 50, q: "A: 你的女儿什么时候上中学？<br>B: （ ）九月。", answer: "E", explain: "Năm sau: 明年." }
            ]
        },
        readingP3: [
            { num: 51, text: "你们上火车后看见王老师了吗？没看见。中午车开后，有些人在看书，有些人睡觉了，我看了一个电影。", q: "说话人在火车上做什么了？", options: ["A. 看了一个电影", "B. 写了一封信", "C. 买了一张票"], answer: "A", explain: "我看了一个电影 (tôi đã xem một bộ phim)." },
            { num: 52, text: "中午车开后，车厢里很安静，有些人在看书，有的睡觉了。", q: "车开后，车上的人在做什么？", options: ["A. 有些人看书，有的睡觉", "B. 大家都在唱歌", "C. 都在下车"], answer: "A", explain: "有些人在看书，有的睡觉了." },
            { num: 53, text: "王老师问大家：你们会说汉语了，也会写汉字了吗？白家月说：我们都会写了。", q: "白家月会不会写汉字？", options: ["A. 会写了", "B. 不会写", "C. 只会写一点儿"], answer: "A", explain: "我们都会写了 (chúng tôi đều biết viết rồi)." },
            { num: 54, text: "课堂上有的同学在说话，老师说：请大家不要说话！请听老师的问题：你们都会写哪些汉字了？", q: "老师让大家注意什么？", options: ["A. 不要说话，认真听问题", "B. 赶快回家", "C. 不要写汉字"], answer: "A", explain: "请大家不要说话！请听老师的问题." },
            { num: 55, text: "明年女儿上中学，儿子也上小学了。家里有了一个中学生，还有一个小学生。", q: "明年女儿上什么？", options: ["A. 中学", "B. 小学", "C. 大学"], answer: "A", explain: "明年女儿上中学 (năm sau con gái học trung học)." },
            { num: 56, text: "上学后，孩子们都忙了，每天要写作业、复习生词。晚上十一点多了，太晚了，大家快睡觉吧。", q: "现在几点了？", options: ["A. 很晚了，十一点多了", "B. 刚到中午十二点", "C. 早上七点"], answer: "A", explain: "晚上十一点多了，太晚了." },
            { num: 57, text: "我学汉语半年了。刚开始的时候，我不会写汉字，也听不太懂老师说话。现在我每天都写字、听汉语，已经会说汉语也会写不少汉字了。", q: "说话人现在怎么样？", options: ["A. 会说汉语也会写不少汉字了", "B. 还不会说汉语", "C. 已经不学汉语了"], answer: "A", explain: "已经会说汉语也会写不少汉字了." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "说话人每天做什么？", options: ["A. 写字、听汉语", "B. 坐火车去旅游", "C. 看电影"], answer: "A", explain: "每天都写字、听汉语." },
            { num: 59, text: "小王和小李是好朋友，她们都是中学生。每天早上七点，她们一起去上学；放学后，她们一起回家做作业。", q: "小王和小李是什么人？", options: ["A. 中学生", "B. 小学生", "C. 老师"], answer: "A", explain: "她们都是中学生." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "她们每天什么时候一起去上学？", options: ["A. 早上七点", "B. 中午十二点", "C. 晚上八点"], answer: "A", explain: "每天早上七点，她们一起去上学." }
        ],
        writingP1: [
            { num: 61, before: "我们坐火（", py: "chē", after: "）去旅行，中午出发。", answer: "车", explain: "火车 (huǒchē)." },
            { num: 62, before: "我昨天看（", py: "le", after: "）一个很有意思的电影。", answer: "了", explain: "Trợ từ 了(2): 看了一个电影." },
            { num: 63, before: "我们班的同学（", py: "dōu", after: "）会写汉字了。", answer: "都", explain: "Phó từ 都: 同学都会写汉字了." },
            { num: 64, before: "上课的时候，请大家不要说（", py: "huà", after: "）。", answer: "话", explain: "说话 (shuōhuà)." },
            { num: 65, before: "明年女儿上中（", py: "xué", after: "），儿子上小学。", answer: "学", explain: "中学 (zhōngxué)." }
        ],
        writingP2: [
            { num: 66, word: "一个人", py: "yí gè rén", icon: "mock3_14_7", sample: "我在火车上看了一个电影。" },
            { num: 67, word: "会", py: "huì", icon: "mock3_14_9", sample: "这些汉字我们都会写了。" },
            { num: 68, word: "不要", py: "búyào", icon: "mock3_14_11", sample: "请大家不要说话，认真听老师讲课。" },
            { num: 69, word: "中学", py: "zhōngxué", icon: "mock3_14_19", sample: "明年我的女儿要上中学了。" },
            { num: 70, word: "晚", py: "wǎn", icon: "mock3_14_27", sample: "现在太晚了，咱们明天再继续吧。" }
        ]
    },
    {
        id: "exam_3_14_2",
        title: "Đề số 02: 我看了一个电影 (Luyện tập mở rộng - 70 câu)",
        desc: "Đề luyện tập tổng hợp củng cố 动态助词“了(2)”, 离合词 và 范围副词“都” Bài 14.",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_14_10", caption: "听见了" },
                { label: "B", icon: "mock3_14_12", caption: "听老师说话" },
                { label: "C", icon: "mock3_14_13", caption: "哪些字" },
                { label: "D", icon: "mock3_14_14", caption: "汉字“字”" },
                { label: "E", icon: "mock3_14_15", caption: "说汉语" }
            ],
            questions: [
                { num: 1, audio: "女：外面有人叫你，你听见了吗？ 男：听见了，我这就过去。", answer: "A", explain: "Từ khóa: 听见了 (nghe thấy rồi)." },
                { num: 2, audio: "男：上课的时候要认真听老师说话。 女：对，这样才能学好。", answer: "B", explain: "Từ khóa: 听老师说话 (nghe thầy/cô nói)." },
                { num: 3, audio: "女：老师问我们都会写哪些汉字了。 男：你会写哪些？", answer: "C", explain: "Từ khóa: 哪些汉字 (những chữ Hán nào)." },
                { num: 4, audio: "男：这个“字”字怎么写？ 女：我来写给你看。", answer: "D", explain: "Từ khóa: “字”字 (chữ 'tự')." },
                { num: 5, audio: "女：现在大家都会说汉语了吗？ 男：对，我们都会说汉语了。", answer: "E", explain: "Từ khóa: 会说汉语了 (biết nói tiếng Trung rồi)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_14_16", caption: "练习写汉字" },
                { label: "B", icon: "mock3_14_17", caption: "明年日历" },
                { label: "C", icon: "mock3_14_18", caption: "去上学" },
                { label: "D", icon: "mock3_14_20", caption: "小学学校" },
                { label: "E", icon: "mock3_14_28", caption: "睡觉吧" }
            ],
            questions: [
                { num: 6, audio: "男：你每天都练习写汉字吗？ 女：是的，每天写十个汉字。", answer: "A", explain: "Từ khóa: 写汉字 (viết chữ Hán)." },
                { num: 7, audio: "女：你什么时候上中学？ 男：明年九月。", answer: "B", explain: "Từ khóa: 明年 (năm sau)." },
                { num: 8, audio: "男：早上七点了，快去上学吧！ 女：好的，我背上书包就走。", answer: "C", explain: "Từ khóa: 去上学 (đi học)." },
                { num: 9, audio: "女：弟弟今年上小学了。 男：小学离家很近，很方便。", answer: "D", explain: "Từ khóa: 上小学 (học tiểu học)." },
                { num: 10, audio: "男：已经很晚了，明天还要早起，睡觉吧！ 女：晚安，明天见。", answer: "E", explain: "Từ khóa: 太晚了，睡觉吧 (muộn rồi, đi ngủ thôi)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：你昨天晚上看电影了吗？ 男：我看了一个电影，还吃了一点儿水果。 问：男的昨天晚上做什么了？", options: ["A. 看了一个电影", "B. 去火车站了", "C. 写作业了"], answer: "A", explain: "我看了一个电影." },
            { num: 12, audio: "男：你们班同学都会写汉字了吗？ 女：我们都会写了，但是有几个字写得还不太好。 问：她们班的同学会写汉字吗？", options: ["A. 都会写了", "B. 都不会写", "C. 没人会写"], answer: "A", explain: "Phó từ 都: 我们都会写了." },
            { num: 13, audio: "女：刚才老师说什么了？我没听见。 男：老师说请大家不要说话，认真听问题。 问：女的听见老师说什么了吗？", options: ["A. 没听见", "B. 听见了", "C. 听懂了一半"], answer: "A", explain: "我没听见 (tôi không nghe thấy)." },
            { num: 14, audio: "男：中午火车开后，你在车上做什么了？ 女：有些人在看书，有的睡觉了，我一直在看书。 问：女的在火车上做什么了？", options: ["A. 一直在看书", "B. 睡觉了", "C. 看电影了"], answer: "A", explain: "我一直在看书 (tôi luôn đọc sách)." },
            { num: 15, audio: "女：明年你的孩子上什么学校？ 男：女儿上中学，儿子上小学。 问：明年儿子上什么学校？", options: ["A. 小学", "B. 中学", "C. 大学"], answer: "A", explain: "儿子上小学." },
            { num: 16, audio: "男：上学后，他们每天都很忙。 女：是啊，早上要早起，晚上还要写作业。 问：什么时候他们都很忙？", options: ["A. 上学后", "B. 放假时", "C. 星期天"], answer: "A", explain: "上学后，他们每天都很忙." },
            { num: 17, audio: "女：这些汉字你都会写吗？ 男：这些字我都会写了，但是那些字我还不会。 问：男的哪些字还不会写？", options: ["A. 那些字", "B. 这些字", "C. 所有的字"], answer: "A", explain: "那些字我还不会 (những chữ kia tôi chưa biết)." },
            { num: 18, audio: "男：已经晚上十二点了，怎么还不睡觉？ 女：太晚了，我这就去睡觉。 问：女的现在打算做什么？", options: ["A. 去睡觉", "B. 去上学", "C. 坐火车"], answer: "A", explain: "太晚了，我这就去睡觉." },
            { num: 19, audio: "女：那几个女同学在干什么？ 男：她们在练习说汉语呢。 问：她们在做什么？", options: ["A. 练习说汉语", "B. 坐火车", "C. 睡觉"], answer: "A", explain: "她们在练习说汉语呢." },
            { num: 20, audio: "男：你昨天去商店买衣服了吗？ 女：我昨天没买衣服，买了一本书。 问：女的昨天买衣服了吗？", options: ["A. 没买", "B. 买了", "C. 买了两件"], answer: "A", explain: "Phủ định hành động đã xảy ra dùng 没." }
        ],
        listeningP3: [
            { num: 21, audio: "女：你今天下午去哪儿了？ 男：我去电影院看了一个电影。 女：好看吗？ 男：很好看，中午我还和朋友一起吃了饭。 问：男的今天下午去哪儿了？", options: ["A. 电影院", "B. 火车站", "C. 超市"], answer: "A", explain: "去电影院看了一个电影." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：男的什么时候和朋友一起吃了饭？", options: ["A. 中午", "B. 早上", "C. 晚上"], answer: "A", explain: "中午我还和朋友一起吃了饭." },
            { num: 23, audio: "男：老师问我们都会写哪些汉字了。 女：我都会写了，你呢？ 男：我也都会写了，就是有的字写得有点儿慢。 问：女的会写汉字了吗？", options: ["A. 会写了", "B. 不会写", "C. 没听见"], answer: "A", explain: "我都会写了." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：男的写汉字怎么样？", options: ["A. 都会写了，但有的写得有点儿慢", "B. 一个也不会写", "C. 写得特别快"], answer: "A", explain: "我也都会写了，就是有的字写得有点儿慢." },
            { num: 25, audio: "家里有两个孩子，女儿今年读五年级，明年上中学；儿子今年刚上小学。上学后，他们都忙了，每天早上七点就出门，晚上写完作业已经很晚了。 问：明年女儿上什么学校？", options: ["A. 中学", "B. 小学", "C. 大学"], answer: "A", explain: "明年上中学." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：儿子什么时候上的小学？", options: ["A. 今年", "B. 明年", "C. 去年"], answer: "A", explain: "儿子今年刚上小学." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：上学后，孩子们怎么样？", options: ["A. 都忙了", "B. 都不写作业", "C. 每天睡到中午"], answer: "A", explain: "上学后，他们都忙了." },
            { num: 28, audio: "昨天我们班去旅行，坐火车去的。中午车开后，有些人在看书，有的睡觉了，我看了一个电影。晚上回到家，已经很晚了，我洗完脸就睡觉了。 问：他们坐什么去旅行的？", options: ["A. 火车", "B. 汽车", "C. 飞机"], answer: "A", explain: "坐火车去的." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：说话人在车上做什么了？", options: ["A. 看了一个电影", "B. 写了一封信", "C. 打电话了"], answer: "A", explain: "我看了一个电影." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：说话人晚上回家后怎么样？", options: ["A. 已经很晚了，洗完脸就睡觉了", "B. 还在看电影", "C. 出去买东西了"], answer: "A", explain: "晚上回到家，已经很晚了，我洗完脸就睡觉了." }
        ],
        readingP1A: {
            pool: [
                "A. 我看了一个电影，很有意思。",
                "B. 我们都会写了。",
                "C. 我没听见，请再说一遍。",
                "D. 明年女儿上中学，儿子上小学。",
                "E. 太晚了，咱们明天再继续吧。"
            ],
            questions: [
                { num: 31, q: "你昨天晚上在家里做什么了？", answer: "A", explain: "我看了一个电影，很有意思." },
                { num: 32, q: "你们都会写这些汉字了吗？", answer: "B", explain: "我们都会写了." },
                { num: 33, q: "刚才老师说的话，你听见了吗？", answer: "C", explain: "我没听见，请再说一遍." },
                { num: 34, q: "明年你的两个孩子都上什么学校？", answer: "D", explain: "明年女儿上中学，儿子上小学." },
                { num: 35, q: "现在已经晚上十二点了。", answer: "E", explain: "太晚了，咱们明天再继续吧." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 上学后，他们都忙了。",
                "B. 有些人在看书，有的睡觉了。",
                "C. 请大家不要说话！",
                "D. 我会写这些字了。",
                "E. 她是中学生，他是小学生。"
            ],
            questions: [
                { num: 36, q: "中午车开后，车上的人在做什么？", answer: "B", explain: "有些人在看书，有的睡觉了." },
                { num: 37, q: "课堂上大家都在说话，老师该说什么？", answer: "C", explain: "请大家不要说话！" },
                { num: 38, q: "老师问：你们都会写哪些汉字了？", answer: "D", explain: "我会写这些字了." },
                { num: 39, q: "孩子上中学和小学以后，家里怎么样？", answer: "A", explain: "上学后，他们都忙了." },
                { num: 40, q: "那两个孩子分别是什么学生？", answer: "E", explain: "她是中学生，他是小学生." }
            ]
        },
        readingP2A: {
            pool: ["A. 火车", "B. 中午", "C. 有的", "D. 写", "E. 都"],
            questions: [
                { num: 41, q: "明天早上我们去（ ）站坐车。", answer: "A", explain: "火车站 (ga tàu hỏa)." },
                { num: 42, q: "我们（ ）十二点吃午饭。", answer: "B", explain: "中午十二点." },
                { num: 43, q: "车开后，有些人看书，（ ）睡觉了。", answer: "C", explain: "有些……，有的……." },
                { num: 44, q: "他每天晚上都在本子上（ ）字。", answer: "D", explain: "写字 (viết chữ)." },
                { num: 45, q: "我们家的孩子（ ）很喜欢学习。", answer: "E", explain: "Phó từ 都: 孩子都很喜欢学习." }
            ]
        },
        readingP2B: {
            pool: ["A. 了", "B. 听见", "C. 说话", "D. 哪些", "E. 上学"],
            questions: [
                { num: 46, q: "A: 你昨天看电影了吗？<br>B: 看（ ）一个电影。", answer: "A", explain: "Trợ từ 了(2): 看了一个电影." },
                { num: 47, q: "A: 你（ ）老师说的话了吗？<br>B: 听见了。", answer: "B", explain: "听见 (nghe thấy)." },
                { num: 48, q: "A: 为什么大家都不（ ）了？<br>B: 因为老师进来了。", answer: "C", explain: "Từ ly hợp 说话." },
                { num: 49, q: "A: 你会写（ ）字？<br>B: 这些字我都会写。", answer: "D", explain: "哪些字 (những chữ nào)." },
                { num: 50, q: "A: 孩子们每天几点去（ ）？<br>B: 早上七点。", answer: "E", explain: "Từ ly hợp 上学 (đi học)." }
            ]
        },
        readingP3: [
            { num: 51, text: "昨天我们坐火车去旅行，中午车开后，有些人在看书，有的睡觉了，我看了一个电影。", q: "说话人在火车上做什么了？", options: ["A. 看了一个电影", "B. 写了一封信", "C. 买了一张票"], answer: "A", explain: "我看了一个电影." },
            { num: 52, text: "老师问：你们会说汉语了，也会写汉字了吗？同学们说：我们都会写了。", q: "同学们会写汉字了吗？", options: ["A. 都会写了", "B. 都不会写", "C. 只会写一点儿"], answer: "A", explain: "我们都会写了." },
            { num: 53, text: "上课的时候，有的同学在说话，陈天中说他听不见。老师请大家不要说话，认真听问题。", q: "陈天中为什么说听不见？", options: ["A. 因为大家在说话，有点儿吵", "B. 因为他生病了", "C. 因为老师没说话"], answer: "A", explain: "大家在说话 nên 老师说 请大家不要说话." },
            { num: 54, text: "明年女儿上中学，儿子也上小学了。上学后，他们都忙了。", q: "明年儿子上什么？", options: ["A. 小学", "B. 中学", "C. 大学"], answer: "A", explain: "儿子也上小学了." },
            { num: 55, text: "晚上十一点半了，太晚了，大家快睡觉吧，明天还要去学校呢。", q: "现在什么时候了？", options: ["A. 太晚了，晚上十一点半", "B. 早上七点", "C. 中午十二点"], answer: "A", explain: "晚上十一点半了，太晚了." },
            { num: 56, text: "小王和小李都是中学生，她们每天一起去上学。她们都很喜欢汉语，每天都练习说汉语和写汉字。", q: "小王和小李是什么学生？", options: ["A. 中学生", "B. 小学生", "C. 大学生"], answer: "A", explain: "都是中学生." },
            { num: 57, text: "小弟弟今年刚上小学，他是一个可爱的小学生。每天放学回家，他都会先喝水，再写字。", q: "小弟弟今年上什么？", options: ["A. 小学", "B. 中学", "C. 大学"], answer: "A", explain: "今年刚上小学." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "放学回家后，小弟弟先做什么？", options: ["A. 喝水", "B. 睡觉", "C. 看电影"], answer: "A", explain: "先喝水，再写字." },
            { num: 59, text: "以前我不会写汉字，现在每天坚持写字，已经会写很多汉字了。朋友都说我的汉语进步很大。", q: "说话人现在会写汉字了吗？", options: ["A. 已经会写很多汉字了", "B. 还不会写", "C. 只会写一个字"], answer: "A", explain: "已经会写很多汉字了." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "朋友们觉得说话人怎么样？", options: ["A. 汉语进步很大", "B. 写字很慢", "C. 不喜欢学汉语"], answer: "A", explain: "朋友都说我的汉语进步很大." }
        ],
        writingP1: [
            { num: 61, before: "中午火（", py: "chē", after: "）开后，大家在车上休息。", answer: "车", explain: "火车 (huǒchē)." },
            { num: 62, before: "我昨天看（", py: "le", after: "）一个电影，很有意思。", answer: "了", explain: "Trợ từ 了(2): 看了一个电影." },
            { num: 63, before: "我们班的同学（", py: "dōu", after: "）会说汉语了。", answer: "都", explain: "Phó từ 都: 同学都会说汉语了." },
            { num: 64, before: "请大家不要说（", py: "huà", after: "），听老师的问题。", answer: "话", explain: "说话 (shuōhuà)." },
            { num: 65, before: "弟弟今年上小（", py: "xué", after: "），是一个小学生。", answer: "学", explain: "小学 (xiǎoxué)." }
        ],
        writingP2: [
            { num: 66, word: "火车", py: "huǒchē", icon: "mock3_14_1", sample: "我们上火车后就找座位坐下了。" },
            { num: 67, word: "写", py: "xiě", icon: "mock3_14_8", sample: "我每天都在练习写汉字。" },
            { num: 68, word: "听", py: "tīng", icon: "mock3_14_10", sample: "老师说的话我都听见了。" },
            { num: 69, word: "上学", py: "shàngxué", icon: "mock3_14_18", sample: "他们每天早上七点去上学。" },
            { num: 70, word: "睡觉", py: "shuìjiào", icon: "mock3_14_28", sample: "太晚了，咱们快睡觉吧。" }
        ]
    }
];