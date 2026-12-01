// ============================================================================
// DỮ LIỆU ĐỀ THI MÔ PHỎNG HSK 3 - QUYỂN 3 BÀI 17 (3_17)
// Đường dẫn: data/mock_3_17.js
// ============================================================================

window.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};

window.HSK_MOCK_EXAMS["3_17"] = [
    {
        id: "exam_3_17_1",
        title: "Đề số 01: 我要多向认真的人学习 (Chuẩn HSK 3 - 70 câu)",
        desc: "Kiểm tra từ vựng & ngữ pháp Bài 17: 介词“向”, 反问句“不是……吗？”, 递进复句“……，更……”, 条件复句“只有……，才……”",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_17_1", caption: "向老师请教" },
                { label: "B", icon: "mock3_17_2", caption: "在楼梯口等" },
                { label: "C", icon: "mock3_17_3", caption: "害怕见老师" },
                { label: "D", icon: "mock3_17_4", caption: "做事不认真出错" },
                { label: "E", icon: "mock3_17_5", caption: "在图书馆看书" }
            ],
            questions: [
                { num: 1, audio: "男：这道题我还是不太明白，一会儿下课我想向李老师请教一下。 女：好，李老师在办公室呢，你去问问吧。", answer: "A", explain: "Từ khóa: 向李老师请教 (hỏi/thỉnh giáo thầy Lý)." },
                { num: 2, audio: "女：别再向前走了，李老师的办公室已经到了。 男：你进去吧，我在楼梯那儿等你。", answer: "B", explain: "Từ khóa: 在楼梯那儿等你 (đợi ở chỗ cầu thang)." },
                { num: 3, audio: "男：你怎么站在门口不进去？ 女：最近我做错了好几件事，我害怕见李老师，怕他生气。", answer: "C", explain: "Từ khóa: 害怕见李老师 (sợ gặp thầy Lý)." },
                { num: 4, audio: "女：这么简单的事情你怎么又做错了？ 男：刚才没认真看，不小心弄错了，真是太不应该了。", answer: "D", explain: "Từ khóa: 简单的事情做错了 (làm sai việc đơn giản vì không chú ý)." },
                { num: 5, audio: "男：这几天怎么总能在图书馆看见陈天中？ 女：他不想现在就工作，还想继续学习，所以每天都来图书馆。", answer: "E", explain: "Từ khóa: 图书馆学习 (học ở thư viện)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_17_6", caption: "跟电脑有关的书" },
                { label: "B", icon: "mock3_17_7", caption: "手机没电关机" },
                { label: "C", icon: "mock3_17_8", caption: "上网查留学资料" },
                { label: "D", icon: "mock3_17_9", caption: "屋子里整理书" },
                { label: "E", icon: "mock3_17_10", caption: "写日记想未来" }
            ],
            questions: [
                { num: 6, audio: "男：我还没想好学什么呢。 女：你不是喜欢玩电脑吗？你可以去看看跟电脑有关系的书。", answer: "A", explain: "Từ khóa: 跟电脑有关系的书 (sách liên quan đến máy tính)." },
                { num: 7, audio: "女：天中，我给你打了好几次电话，你的手机怎么关机了？ 男：对不起，我的手机没电，自动关机了。", answer: "B", explain: "Từ khóa: 手机关机 (điện thoại tắt nguồn)." },
                { num: 8, audio: "男：我想去中国留学，可是还没想好去哪个国家或城市。 女：那你先上网查一查吧，我给你介绍几个有用的网站。", answer: "C", explain: "Từ khóa: 上网查一查 (lên mạng tra cứu)." },
                { num: 9, audio: "女：我记得那个屋子里有些跟电脑有关的书，咱们进去找找吧。 男：好，就在书架最下面一层。", answer: "D", explain: "Từ khóa: 那个屋子里找书 (tìm sách trong căn phòng đó)." },
                { num: 10, audio: "男：大学生活马上就要结束了，我每天晚上都在写日记，想一想以后做什么。 女：慢慢想，别太着急。", answer: "E", explain: "Từ khóa: 写日记想以后做什么 (viết nhật ký suy nghĩ tương lai)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：别再向前走了，李老师的办公室已经到了。 男：你进去吧，我在楼梯那儿等你。我害怕见李老师。 问：男的为什么在楼梯那儿等？", options: ["A. 他害怕见李老师", "B. 他要去拿书包", "C. 办公室门关着"], answer: "A", explain: "Cậu ấy sợ gặp thầy Lý (害怕见李老师)." },
            { num: 12, audio: "男：我把简单的事情做错了，李老师一定觉得我不认真。 女：有的人虽然很聪明，但是在简单的事情中出错，因为他们认为事情简单，就不会认真去做了。 问：女的认为为什么有人会在简单的事情上出错？", options: ["A. 因为他们不聪明", "B. 因为他们认为事情简单，不认真去做", "C. 因为时间不够"], answer: "B", explain: "Vì họ cho rằng việc đơn giản nên không làm kỹ (认为事情简单，就不会认真去做了)." },
            { num: 13, audio: "女：最近怎么总在图书馆看见你？同学们都在到处找工作呢。 男：我不想现在就工作，还想继续学习，我爸妈也同意。 问：男的为什么还来图书馆？", options: ["A. 他找不到工作", "B. 他想继续学习", "C. 图书馆有电脑"], answer: "B", explain: "Cậu ấy muốn tiếp tục học (还想继续学习)." },
            { num: 14, audio: "男：可我还没想好学什么，所以来图书馆看看。 女：你不是喜欢玩电脑吗？你可以去看看跟电脑有关系的书。 问：女的建议男的看什么书？", options: ["A. 历史书", "B. 跟电脑有关的书", "C. 旅游书"], answer: "B", explain: "Gợi ý xem sách liên quan đến máy tính (跟电脑有关的书)." },
            { num: 15, audio: "女：你不是说今天下午有事吗？怎么还在这儿？ 男：事情提前做完了，所以现在有时间。 问：女的话是什么意思？", options: ["A. 她以为男的下午有事", "B. 她不知道男的在哪儿", "C. 她想让男的现在走"], answer: "A", explain: "Câu hỏi tu từ “不是……吗？” biểu thị sự xác nhận/nhắc nhở." },
            { num: 16, audio: "男：前天我看见家月了，她告诉我你打算继续留学？ 女：是，可是我还没想好学什么，更没想好去哪个国家。 问：男的是什么时候看见家月的？", options: ["A. 昨天", "B. 前天", "C. 今天早上"], answer: "B", explain: "Nhìn thấy Gia Nguyệt vào hôm kia (前天)." },
            { num: 17, audio: "女：你可以去中国学中文啊，比如北京、上海这样的大城市。 男：好，那我上网查一查。 问：女的建议男的去哪儿学中文？", options: ["A. 中国的大城市", "B. 学校的阅览室", "C. 美国的大学"], answer: "A", explain: "Gợi ý đi Trung Quốc học tiếng Trung ở các thành phố lớn như Bắc Kinh, Thượng Hải." },
            { num: 18, audio: "男：来中国留学，我不仅学会了中文，更了解了中国文化。 女：这真是非常有用的经历。 问：男的来中国留学有什么收获？", options: ["A. 只学会了做饭", "B. 学会了中文，更了解了中国文化", "C. 找到了好工作"], answer: "B", explain: "Cấu trúc “……，更……” biểu thị mức độ sâu hơn." },
            { num: 19, audio: "女：大学毕业后，同学们选择的方向都不同。 男：我认为只有想清楚自己真正喜欢什么，才能做出最合适的选择。 问：男的觉得怎样才能做出最合适的选择？", options: ["A. 只有想清楚真正喜欢什么", "B. 听父母的安排", "C. 跟着同学一起选"], answer: "A", explain: "Cấu trúc “只有……，才……” nhấn mạnh điều kiện duy nhất." },
            { num: 20, audio: "男：对我来说，想清楚“真正喜欢什么”是个难题。 女：别急，多试试，慢慢就会明白了。 问：对男的来说，什么是难题？", options: ["A. 买电脑", "B. 想清楚自己真正喜欢什么", "C. 去图书馆"], answer: "B", explain: "Nghĩ rõ mình thực sự thích gì là một bài toán khó (难题)." }
        ],
        listeningP3: [
            { num: 21, audio: "在教学楼里，刘小雪和同学边走边聊。到了李老师办公室门口，小雪让同学别再向前走了。同学说自己在楼梯那儿等，因为最近做错了好几件事，害怕见李老师，怕老师生气。小雪说做错事很常见，有的人虽然聪明，但因为觉得事情简单而不认真，结果出错。同学说以后要多向认真的人学习。 问：小雪的同学为什么在楼梯那儿等？", options: ["A. 他害怕见李老师", "B. 他要接电话", "C. 办公室在楼下"], answer: "A", explain: "Vì sợ gặp thầy Lý (害怕见李老师)." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：小雪的同学打算以后怎么做？", options: ["A. 少做事情", "B. 多向认真的人学习", "C. 换一个老师"], answer: "B", explain: "Định sau này học hỏi nhiều hơn từ người chăm chỉ, nghiêm túc." },
            { num: 23, audio: "在阅览室门口，白家月碰到陈天中，奇怪他最近怎么总来图书馆，因为同学们都在到处找工作。陈天中说自己不想现在就工作，还想继续学习，爸妈也同意，可还没想好学什么。白家月提醒他喜欢玩电脑，可以去那个屋子里找跟电脑有关的书。 问：现在同学们都在做什么？", options: ["A. 到处找工作", "B. 准备出国留学", "C. 在屋子里打扫"], answer: "A", explain: "Các bạn học đều đang đi tìm việc khắp nơi (到处找工作)." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：陈天中为什么还没找工作？", options: ["A. 身体不舒服", "B. 想继续学习，还没想好学什么", "C. 爸妈不同意他工作"], answer: "B", explain: "Muốn tiếp tục học và chưa nghĩ ra học gì." },
            { num: 25, audio: "李文在校园里碰到陈天中，问他手机怎么关机了，天中说是没电了。李文说前天见家月，知道天中打算继续留学。天中说还没想好学什么，更没想好去哪个国家。李文建议他去中国学中文，比如北京、上海，并表示要介绍几个有用的网站。 问：陈天中的手机为什么关机了？", options: ["A. 手机没电了", "B. 他不想接电话", "C. 手机坏了"], answer: "A", explain: "Điện thoại hết pin (手机没电了)." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：陈天中对留学有什么想法？", options: ["A. 已经决定去上海", "B. 还没想好学什么，更没想好去哪个国家", "C. 不打算留学了"], answer: "B", explain: "Chưa nghĩ ra học gì, càng chưa nghĩ ra đi nước nào." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：李文打算帮陈天中做什么？", options: ["A. 帮他找工作", "B. 介绍几个有用的网站", "C. 陪他去买手机"], answer: "B", explain: "Giới thiệu cho cậu ấy vài trang web hữu ích." },
            { num: 28, audio: "大学生活快结束了，陈天中在日记里写道：最近常被问到“以后想做什么”，这个问题真不容易回答。问了几个同学，大家选择的方向不同：有的继续在学校学习，有的打算出国留学，还有的决定先找工作。天中认为只有想清楚自己真正喜欢什么，才能做出最合适的选择，这对他来说是个难题。 问：陈天中最近常被问到什么问题？", options: ["A. 以后想做什么", "B. 什么时候毕业", "C. 喜欢哪个国家"], answer: "A", explain: "Thường được hỏi “sau này muốn làm gì” (以后想做什么)." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：同学们的选择有哪些？", options: ["A. 只有找工作", "B. 继续学习、出国留学、先找工作", "C. 全部去中国留学"], answer: "B", explain: "Có người học tiếp, có người đi du học, có người tìm việc trước." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：陈天中认为做出最合适选择的条件是什么？", options: ["A. 只有想清楚自己真正喜欢什么", "B. 找一个大城市", "C. 问老师的问题"], answer: "A", explain: "Chỉ khi nghĩ rõ bản thân thực sự thích gì mới chọn được phù hợp nhất." }
        ],
        readingP1A: {
            pool: [
                "A. 你进去吧，我在楼梯那儿等你。",
                "B. 你可以去看看跟电脑有关系的书。",
                "C. 对不起，我的手机没电，自动关机了。",
                "D. 以后我要多向认真的人学习。",
                "E. 只有想清楚自己真正喜欢什么，才能做出最合适的选择。"
            ],
            questions: [
                { num: 31, q: "别再向前走了，李老师的办公室已经到了。", answer: "A", explain: "Cậu vào đi, tớ đợi cậu ở chỗ cầu thang." },
                { num: 32, q: "你觉得自己以后应该怎么做？", answer: "D", explain: "Sau này mình phải học hỏi nhiều hơn từ người chăm chỉ." },
                { num: 33, q: "我还没想好学什么呢，你有什么建议？", answer: "B", explain: "Cậu có thể đi xem sách liên quan đến máy tính." },
                { num: 34, q: "天中，我给你打了好几次电话，怎么关机了？", answer: "C", explain: "Xin lỗi, điện thoại hết pin tự tắt nguồn." },
                { num: 35, q: "你觉得怎么才能做出最合适的选择？", answer: "E", explain: "Chỉ khi nghĩ rõ mình thực sự thích gì mới chọn được đúng." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 我还没想好学什么，更没想好去哪个国家。",
                "B. 别急，做错事情是很常见的。",
                "C. 我不想现在就工作，还想继续学习。",
                "D. 好，那我上网查一查。",
                "E. 我记得那个屋子里有些跟电脑有关的书。"
            ],
            questions: [
                { num: 36, q: "最近我做错了好几件事，怕李老师生气。", answer: "B", explain: "Đừng lo, làm sai chuyện là điều rất thường gặp." },
                { num: 37, q: "同学们都在到处找工作呢，你怎么还来图书馆？", answer: "C", explain: "Tớ chưa muốn đi làm ngay, còn muốn học tiếp." },
                { num: 38, q: "跟电脑有关的书可能放在哪儿？", answer: "E", explain: "Tớ nhớ trong căn phòng kia có vài cuốn sách liên quan đến máy tính." },
                { num: 39, q: "你打算继续留学，都准备好了吗？", answer: "A", explain: "Mình chưa nghĩ ra học gì, càng chưa nghĩ ra đi nước nào." },
                { num: 40, q: "你可以去中国学中文，比如北京、上海。", answer: "D", explain: "Được, vậy mình lên mạng tra cứu một chút." }
            ]
        },
        readingP2A: {
            pool: ["A. 向", "B. 常见", "C. 同意", "D. 留学", "E. 难题"],
            questions: [
                { num: 41, q: "以后我要多（ ）认真的人学习。", answer: "A", explain: "Học hỏi từ ai: 向……学习." },
                { num: 42, q: "做错事情在学习中是很（ ）的。", answer: "B", explain: "Rất thường gặp: 很常见." },
                { num: 43, q: "我想继续学习，我爸妈也（ ）。", answer: "C", explain: "Bố mẹ cũng đồng ý: 我爸妈也同意." },
                { num: 44, q: "他大学毕业以后打算去中国（ ）。", answer: "D", explain: "Du học Trung Quốc: 去中国留学." },
                { num: 45, q: "对我来说，想清楚自己真正喜欢什么是个（ ）。", answer: "E", explain: "Một bài toán khó/vấn đề khó: 一个难题." }
            ]
        },
        readingP2B: {
            pool: ["A. 害怕", "B. 继续", "C. 比如", "D. 有用", "E. 方向"],
            questions: [
                { num: 46, q: "A: 你怎么站在办公室门口不进去？<br>B: 我有点儿（ ）见李老师，怕他生气。", answer: "A", explain: "Sợ gặp thầy Lý: 害怕见李老师." },
                { num: 47, q: "A: 休息十分钟后，咱们还（ ）上课吗？<br>B: 是的，休息完继续学习。", answer: "B", explain: "Tiếp tục lên lớp: 继续上课." },
                { num: 48, q: "A: 大家选择未来的（ ）都一样吗？<br>B: 不一样，有的人想工作，有的人想留学。", answer: "E", explain: "Hướng lựa chọn tương lai: 未来的方向." },
                { num: 49, q: "A: 中国有哪些大城市适合学中文？<br>B: （ ）北京、上海，那里有很多好大学。", answer: "C", explain: "Ví dụ như: 比如." },
                { num: 50, q: "A: 我给你介绍几个（ ）的网站吧。<br>B: 太好了，谢谢你！", answer: "D", explain: "Trang web hữu ích: 有用的网站." }
            ]
        },
        readingP3: [
            { num: 51, text: "小雪的同学到了李老师办公室门口却不想进去，他在楼梯那儿等。因为他最近做错了好几件事，害怕见李老师，怕老师生气。", q: "小雪的同学为什么害怕见李老师？", options: ["A. 怕老师因为自己做错事生气", "B. 老师让他去图书馆", "C. 他忘记带作业了"], answer: "A", explain: "Sợ thầy giận vì gần đây làm sai vài việc." },
            { num: 52, text: "有的人虽然很聪明，但是在简单的事情中出错，因为他们认为事情简单，就不会认真去做了。", q: "为什么聪明人有时也会在简单的事情上出错？", options: ["A. 题目太难了", "B. 认为事情简单，不认真去做", "C. 没有时间"], answer: "B", explain: "Cho rằng việc đơn giản nên không làm nghiêm túc." },
            { num: 53, text: "同学们都在到处找工作，可是陈天中这几天总来图书馆。他说自己不想现在就工作，还想继续学习，爸妈也同意。", q: "陈天中最近为什么总来图书馆？", options: ["A. 他想继续学习", "B. 他在图书馆工作", "C. 他在等朋友"], answer: "A", explain: "Cậu ấy muốn tiếp tục học (还想继续学习)." },
            { num: 54, text: "白家月知道陈天中喜欢玩电脑，就建议他去那个屋子里看看跟电脑有关系的书。", q: "白家月为什么建议陈天中看跟电脑有关的书？", options: ["A. 因为天中喜欢玩电脑", "B. 因为天中要考电脑", "C. 因为书店在打折"], answer: "A", explain: "Vì Thiên Trung thích chơi máy tính (喜欢玩电脑)." },
            { num: 55, text: "陈天中的手机因为没电关机了。李文告诉他，可以去中国学中文，比如北京、上海，还可以上网查一查。", q: "陈天中的手机为什么关机了？", options: ["A. 没电了", "B. 坏了", "C. 忘了开"], answer: "A", explain: "Hết pin (没电了)." },
            { num: 56, text: "陈天中说自己还没想好学什么，更没想好去哪个国家。李文说要给他介绍几个有用的网站。", q: "关于陈天中，哪句话是对的？", options: ["A. 他已经决定去哪个国家了", "B. 他还没想好学什么，更没想好去哪个国家", "C. 他不想上网查"], answer: "B", explain: "Chưa nghĩ ra học gì, càng chưa nghĩ ra đi nước nào." },
            { num: 57, text: "大学生活马上就要结束了，陈天中经常被问到“以后想做什么”。他问了几个同学，发现大家选择的方向都不同：有的继续在学校学习，有的打算出国留学，还有的决定先找工作。陈天中觉得，只有想清楚自己真正喜欢什么，才能做出最合适的选择。", q: "陈天中问了几个同学以后发现什么？", options: ["A. 大家选择的方向都不同", "B. 大家都想找工作", "C. 大家都不想毕业"], answer: "A", explain: "Phát hiện hướng lựa chọn của mọi người đều khác nhau (大家选择的方向都不同)." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "陈天中认为怎样才能做出最合适的选择？", options: ["A. 只有想清楚自己真正喜欢什么", "B. 听别人的意见", "C. 随便选一个"], answer: "A", explain: "Chỉ khi nghĩ rõ mình thực sự thích gì." },
            { num: 59, text: "在学习和生活里，遇到难题是很正常的。有的人因为怕犯错而不敢开始，其实只有认真去做、多向别人学习，才能慢慢找到正确的方向。对自己来说，想清楚真正喜欢什么虽然不容易，但只要坚持思考，就会有收获。", q: "遇到难题时，怎么做才能慢慢找到正确的方向？", options: ["A. 怕犯错不敢开始", "B. 只有认真去做、多向别人学习", "C. 放弃学习"], answer: "B", explain: "Chỉ khi làm nghiêm túc và học hỏi nhiều từ người khác." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "这段话主要想告诉我们什么？", options: ["A. 面对难题要认真去做、多学习，坚持思考", "B. 大学生活很快结束", "C. 千万不要犯错"], answer: "A", explain: "Đối mặt bài toán khó cần làm nghiêm túc, học hỏi nhiều và kiên trì suy nghĩ." }
        ],
        writingP1: [
            { num: 61, before: "别再向前走了，我在楼（", py: "tī", after: "）那儿等你。", answer: "梯", explain: "楼梯 (lóutī)." },
            { num: 62, before: "最近我做错了好几件事，害（", py: "pà", after: "）见李老师。", answer: "怕", explain: "害怕 (hàipà)." },
            { num: 63, before: "有的人虽然很聪（", py: "míng", after: "），但做事不认真也会出错。", answer: "明", explain: "聪明 (cōngmíng)." },
            { num: 64, before: "我认（", py: "wéi", after: "）只有想清楚自己喜欢什么才能选好。", answer: "为", explain: "认为 (rènwéi)." },
            { num: 65, before: "我记得那个（", py: "wū", after: "）子里有些跟电脑有关的书。", answer: "屋", explain: "屋子 (wūzi)." }
        ],
        writingP2: [
            { num: 66, word: "向", py: "xiàng", icon: "mock3_17_1", sample: "下课后我想向李老师请教一个问题。" },
            { num: 67, word: "害怕", py: "hàipà", icon: "mock3_17_3", sample: "做错了事情，他害怕见老师。" },
            { num: 68, word: "关机", py: "guānjī", icon: "mock3_17_7", sample: "我的手机没电了，所以自动关机了。" },
            { num: 69, word: "查", py: "chá", icon: "mock3_17_8", sample: "我想去中国留学，先上网查一查资料。" },
            { num: 70, word: "难题", py: "nántí", icon: "mock3_17_10", sample: "想清楚自己真正喜欢什么，对我来说是个难题。" }
        ]
    },
    {
        id: "exam_3_17_2",
        title: "Đề số 02: 我要多向认真的人学习 (Luyện tập mở rộng - 70 câu)",
        desc: "Đề luyện tập mở rộng củng cố từ vựng & ngữ pháp Bài 17 trong các tình huống đời sống và học tập.",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_17_11", caption: "前天去北京旅游" },
                { label: "B", icon: "mock3_17_12", caption: "回答老师的问题" },
                { label: "C", icon: "mock3_17_13", caption: "辨别方向看地图" },
                { label: "D", icon: "mock3_17_14", caption: "继续努力练习" },
                { label: "E", icon: "mock3_17_15", caption: "同意别人的看法" }
            ],
            questions: [
                { num: 1, audio: "男：你什么时候回来的？ 女：我前天就从北京回来了，今天已经来学校上课了。", answer: "A", explain: "Từ khóa: 前天回来 (về hôm kia)." },
                { num: 2, audio: "女：老师问的这个问题你回答得怎么样？ 男：我提前准备了，所以回答得很清楚。", answer: "B", explain: "Từ khóa: 回答问题 (trả lời câu hỏi)." },
                { num: 3, audio: "男：我们好像走错方向了，周围的楼都不太一样。 女：别急，我用手机地图查一查方向。", answer: "C", explain: "Từ khóa: 方向 (phương hướng)." },
                { num: 4, audio: "女：这次考试成绩不错，不过生词还要多记。 男：对，我要继续努力，争取下次考得更好。", answer: "D", explain: "Từ khóa: 继续努力 (tiếp tục cố gắng)." },
                { num: 5, audio: "男：我觉得先查清楚资料再做决定比较好。 女：我也同意你的看法，这样更稳妥。", answer: "E", explain: "Từ khóa: 同意看法 (đồng ý quan điểm)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_17_16", caption: "国家大学校园" },
                { label: "B", icon: "mock3_17_17", caption: "觉得很简单" },
                { label: "C", icon: "mock3_17_18", caption: "真正的朋友" },
                { label: "D", icon: "mock3_17_19", caption: "生气不高兴" },
                { label: "E", icon: "mock3_17_20", caption: "到处寻找钥匙" }
            ],
            questions: [
                { num: 6, audio: "男：你想去哪个国家留学？ 女：我想去中国，那里有很多好大学，还有不少留学生。", answer: "A", explain: "Từ khóa: 国家 / 留学 (quốc gia / du học)." },
                { num: 7, audio: "女：这道题看起来很容易，可是做起来可别不认真。 男：说得对，越是简单的题越要仔细。", answer: "B", explain: "Từ khóa: 容易 / 认真 (dễ dàng / nghiêm túc)." },
                { num: 8, audio: "男：我遇到困难的时候，他总是第一个来帮我。 女：他真是你真正的朋友。", answer: "C", explain: "Từ khóa: 真正的朋友 (người bạn thực sự)." },
                { num: 9, audio: "女：你怎么了？脸色这么不好看，是不是生气了？ 男：刚才不小心弄错了文件，正在生自己的气呢。", answer: "D", explain: "Từ khóa: 生气 (tức giận / bực mình)." },
                { num: 10, audio: "男：我的钥匙找不到了，刚才还在屋子里呢。 女：别着急，咱们一起在屋子里到处找找。", answer: "E", explain: "Từ khóa: 到处找 (tìm khắp nơi)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：你前天不是说要去上海出差吗？怎么还在学校？ 男：出差改到下周了，所以这几天还在学校。 问：男的什么时候去上海出差？", options: ["A. 前天", "B. 下周", "C. 今天"], answer: "B", explain: "Đi công tác Thượng Hải vào tuần sau (下周)." },
            { num: 12, audio: "男：这个语法点看起来很容易，可是我做练习的时候总是错。 女：因为你认为它容易，没有认真看例子。 问：男的为什么总是做错？", options: ["A. 觉得容易，没有认真看例子", "B. 没带词典", "C. 听力不好"], answer: "A", explain: "Vì nghĩ dễ nên không xem kỹ ví dụ." },
            { num: 13, audio: "女：你同意小王的计划吗？ 男：我不太同意，我觉得还需要再查一查有关的资料。 问：男的现在同意小王的计划吗？", options: ["A. 完全同意", "B. 不太同意，想再查资料", "C. 已经开始做了"], answer: "B", explain: "Không đồng ý lắm, muốn tra thêm tài liệu liên quan." },
            { num: 14, audio: "男：你在屋子里到处找什么呢？ 女：我在找昨天买的中文书，不知道放在哪儿了。 问：女的在找什么？", options: ["A. 手机", "B. 昨天买的中文书", "C. 眼镜"], answer: "B", explain: "Đang tìm cuốn sách tiếng Trung mua hôm qua." },
            { num: 15, audio: "女：你不是喜欢喝咖啡吗？今天怎么喝茶了？ 男：医生说最近少喝点儿咖啡对身体更好。 问：男的今天为什么喝茶？", options: ["A. 咖啡喝完了", "B. 听医生建议少喝咖啡", "C. 茶更便宜"], answer: "B", explain: "Nghe lời bác sĩ uống ít cà phê hơn." },
            { num: 16, audio: "男：去中国留学，不仅能学好中文，更能了解很多中国文化。 女：是啊，比如中国菜、传统节日等。 问：去中国留学有什么好处？", options: ["A. 能学好中文，更能了解中国文化", "B. 不用上课", "C. 机票免费"], answer: "A", explain: "Cấu trúc “不仅……，更能……”. " },
            { num: 17, audio: "女：这个问题真是个难题，我回答不出来。 男：别怕，咱们一起向老师请教一下吧。 问：男的建议怎么做？", options: ["A. 放弃回答", "B. 一起向老师请教", "C. 自己回家"], answer: "B", explain: "Gợi ý cùng hỏi thầy/cô giáo (向老师请教)." },
            { num: 18, audio: "男：只有每天坚持练习，口语才能真正提高。 女：你说得对，不能只停留在想一想。 问：女的同意男的的看法吗？", options: ["A. 同意", "B. 不同意", "C. 没听清楚"], answer: "A", explain: "Nữ nói “你说得对” (bạn nói đúng)." },
            { num: 19, audio: "女：你打算往哪个方向发展？ 男：我想先去大城市工作，积累一些经验，以后再决定。 问：男的打算先做什么？", options: ["A. 先去大城市工作", "B. 马上出国留学", "C. 回家休息"], answer: "A", explain: "Định đi làm ở thành phố lớn trước." },
            { num: 20, audio: "男：这个网站对查留学资料非常有用。 女：太好了，我也去看看。 问：这个网站怎么样？", options: ["A. 非常有用", "B. 已经关了", "C. 只能看视频"], answer: "A", explain: "Rất hữu ích cho việc tra tài liệu du học (非常有用)." }
        ],
        listeningP3: [
            { num: 21, audio: "小李最近做事总出错，有一次连简单的表格也填错了。他很害怕见经理，怕经理生气。后来一位同事告诉他，工作中最常见的问题不是不会做，而是因为觉得太容易而不够认真。小李听后决定以后多向认真的人学习，做完一定再查一遍。 问：小李为什么害怕见经理？", options: ["A. 因为最近做事总出错，怕经理生气", "B. 因为迟到了", "C. 因为要辞职"], answer: "A", explain: "Vì gần đây làm việc hay sai, sợ quản lý giận." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：小李后来决定怎么做？", options: ["A. 多向认真的人学习，做完再查一遍", "B. 不填表格了", "C. 请假休息"], answer: "A", explain: "Học hỏi nhiều từ người nghiêm túc và kiểm tra lại sau khi làm xong." },
            { num: 23, audio: "毕业以后，张明和几个好朋友选择的方向不同。张明想继续学习，打算去中国留学，爸爸妈妈都很同意。可他还没想好去哪个城市，更没想好以后做什么工作。朋友建议他先上网查一查，比如看看北京、上海的学校和生活情况。 问：张明毕业后打算做什么？", options: ["A. 去中国留学，继续学习", "B. 马上开公司", "C. 去旅游不学习"], answer: "A", explain: "Định đi Trung Quốc du học, tiếp tục học." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：朋友建议张明怎么办？", options: ["A. 先上网查一查相关信息", "B. 别去中国了", "C. 等明年再说"], answer: "A", explain: "Gợi ý lên mạng tra cứu thông tin liên quan trước." },
            { num: 25, audio: "今天下午，林娜在屋子里到处找自己的笔记本，找了半天也没找到。后来她发现笔记本放在书架后面，因为昨天整理屋子时太着急，随手放错了地方。她觉得以后做事一定要认真，不能因为着急而弄错。 问：林娜在屋子里找什么？", options: ["A. 笔记本", "B. 手机", "C. 钥匙"], answer: "A", explain: "Tìm cuốn vở ghi chép (笔记本)." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：笔记本为什么在书架后面？", options: ["A. 昨天整理屋子时着急，放错了地方", "B. 别人拿走的", "C. 掉在楼梯上了"], answer: "A", explain: "Vì hôm qua dọn phòng vội vàng nên đặt nhầm chỗ." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：这件事让林娜明白了什么？", options: ["A. 做事要认真，不能因为着急弄错", "B. 不用整理屋子", "C. 笔记本没用"], answer: "A", explain: "Làm việc phải nghiêm túc, không vì vội mà làm sai." },
            { num: 28, audio: "很多人觉得选未来的方向是一件不容易的事。其实，只有先了解自己真正喜欢什么，再结合自己的能力去努力，才能找到合适的路。在这个过程中，遇到难题不要害怕，多向有经验的人请教，你一定会更有收获。 问：说话人认为找到合适道路的前提是什么？", options: ["A. 只有先了解自己真正喜欢什么", "B. 花很多钱", "C. 跟着别人走"], answer: "A", explain: "Cấu trúc “只有……，才……” nhấn mạnh điều kiện tiên quyết." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：遇到难题时，说话人建议怎么做？", options: ["A. 多向有经验的人请教", "B. 关机睡觉", "C. 马上放弃"], answer: "A", explain: "Hỏi han, thỉnh giáo nhiều hơn từ người có kinh nghiệm." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：这段话主要谈的是什么？", options: ["A. 如何选择方向和面对难题", "B. 怎么修电脑", "C. 图书馆的规定"], answer: "A", explain: "Nội dung chính nói về cách chọn hướng đi và đối mặt bài toán khó." }
        ],
        readingP1A: {
            pool: [
                "A. 我前天就回来了，今天正常上课。",
                "B. 别急，咱们用手机查一查方向。",
                "C. 我也同意你的看法，先查清楚再决定。",
                "D. 只有每天坚持练习，才能真正提高。",
                "E. 这个问题太难了，咱们一起向老师请教吧。"
            ],
            questions: [
                { num: 31, q: "你不是去北京了吗？什么时候回来的？", answer: "A", explain: "Tớ về từ hôm kia rồi, hôm nay đi học bình thường." },
                { num: 32, q: "前面好像走错了，怎么办？", answer: "B", explain: "Đừng vội, mình dùng điện thoại tra phương hướng nhé." },
                { num: 33, q: "我觉得先查清楚资料再做决定比较好。", answer: "C", explain: "Mình cũng đồng ý với quan điểm của cậu." },
                { num: 34, q: "口语怎么才能真正提高呢？", answer: "D", explain: "Chỉ khi kiên trì luyện tập mỗi ngày mới thực sự tiến bộ." },
                { num: 35, q: "这道题我实在想不出来，怎么办？", answer: "E", explain: "Câu này khó quá, cùng đi hỏi thầy/cô giáo nhé." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 我在屋子里到处找呢，怎么还没看见？",
                "B. 越是简单的题越要认真，不能大意。",
                "C. 我想去中国留学，那里有很多好大学。",
                "D. 昨天不小心弄错了，正在生自己的气。",
                "E. 这个网站对查资料非常有用。"
            ],
            questions: [
                { num: 36, q: "这道题这么容易，我随便做做就行了。", answer: "B", explain: "Bài càng dễ càng phải nghiêm túc, không chủ quan." },
                { num: 37, q: "你打算去哪个国家留学？", answer: "C", explain: "Mình muốn đi Trung Quốc du học." },
                { num: 38, q: "你怎么不高兴？是不是跟别人吵架了？", answer: "D", explain: "Hôm qua lỡ làm sai, đang tự giận bản thân." },
                { num: 39, q: "你的笔记本放哪儿了？", answer: "A", explain: "Mình đang tìm khắp nơi trong phòng đây." },
                { num: 40, q: "你知道哪儿能查到有用的学习资料吗？", answer: "E", explain: "Trang web này rất hữu ích để tra tài liệu." }
            ]
        },
        readingP2A: {
            pool: ["A. 前天", "B. 继续", "C. 同意", "D. 真正", "E. 回答"],
            questions: [
                { num: 41, q: "他（ ）刚从上海回来，今天就来学校了。", answer: "A", explain: "Hôm kia mới về: 前天刚从上海回来." },
                { num: 42, q: "休息以后，我们（ ）认真听课。", answer: "B", explain: "Tiếp tục nghe giảng: 继续认真听课." },
                { num: 43, q: "大家都（ ）这个计划，明天就开始做。", answer: "C", explain: "Mọi người đều đồng ý: 大家都同意." },
                { num: 44, q: "只有经历过困难，才能体会到（ ）的快乐。", answer: "D", explain: "Niềm vui thực sự: 真正的快乐." },
                { num: 45, q: "老师提出的问题，他（ ）得很清楚。", answer: "E", explain: "Trả lời rất rõ ràng: 回答得很清楚." }
            ]
        },
        readingP2B: {
            pool: ["A. 到处", "B. 容易", "C. 国家", "D. 比如", "E. 关机"],
            questions: [
                { num: 46, q: "A: 你的手机怎么打不通了？<br>B: 没电了，已经自动（ ）了。", answer: "E", explain: "Tự động tắt nguồn: 自动关机." },
                { num: 47, q: "A: 你打算去哪个（ ）留学？<br>B: 我想去中国，看看那里的大学。", answer: "C", explain: "Đi du học nước nào: 去哪个国家留学." },
                { num: 48, q: "A: 你喜欢吃什么中国菜？<br>B: （ ）饺子、烤鸭，我都喜欢。", answer: "D", explain: "Ví dụ như: 比如." },
                { num: 49, q: "A: 为什么大家都在（ ）找他？<br>B: 因为有急事要找他商量。", answer: "A", explain: "Tìm khắp nơi: 到处找他." },
                { num: 50, q: "A: 听懂中文广播（ ）吗？<br>B: 刚开始不太容易，多听就会好很多。", answer: "B", explain: "Có dễ không: 容易吗." }
            ]
        },
        readingP3: [
            { num: 51, text: "小王前天刚从外地出差回来，今天一早就来公司上班了。他说虽然路上很累，但心里很高兴。", q: "小王是什么时候出差回来的？", options: ["A. 前天", "B. 昨天", "C. 今天早上"], answer: "A", explain: "Trở về từ hôm kia (前天刚从外地出差回来)." },
            { num: 52, text: "有些同学觉得简单的生词不用复习，结果考试时却写错了。老师说，越是常见、简单的内容，越要认真对待。", q: "为什么有些同学考试时会写错简单的生词？", options: ["A. 觉得简单不用复习，不够认真", "B. 考试时间太短", "C. 老师没教过"], answer: "A", explain: "Vì nghĩ đơn giản không cần ôn, thiếu nghiêm túc." },
            { num: 53, text: "陈天中想继续学习，打算去中国留学，爸爸妈妈也很同意。他还打算先上网查一查，了解不同城市的情况。", q: "陈天中的爸妈同意他去留学吗？", options: ["A. 同意", "B. 不同意", "C. 还没说"], answer: "A", explain: "Bố mẹ cũng đồng ý (爸爸妈妈也很同意)." },
            { num: 54, text: "在屋子里找东西的时候，如果到处乱找却没有方向，往往要花很多时间。先想一想可能放在哪儿，再认真找，就会容易得多。", q: "找东西时怎样做会容易得多？", options: ["A. 先想一想可能在哪儿，再认真找", "B. 随便乱扔", "C. 不找了"], answer: "A", explain: "Nghĩ xem có thể để ở đâu trước rồi tìm kỹ." },
            { num: 55, text: "李文给陈天中介绍了几个有用的网站，帮他查留学和学中文的资料。陈天中说这对他帮助很大。", q: "李文介绍的网站有什么作用？", options: ["A. 帮天中查留学和学中文的资料", "B. 只能买机票", "C. 教人做饭"], answer: "A", explain: "Giúp Thiên Trung tra tài liệu du học và học tiếng Trung." },
            { num: 56, text: "面对未来的选择，有的人已经有了明确的方向，有的人还在犹豫。其实，还没想清楚的时候不要害怕，多跟老师、朋友聊一聊，更要多查资料了解情况。", q: "还没想清楚选择时，可以怎么做？", options: ["A. 多跟老师、朋友聊一聊，多查资料", "B. 关机不理任何人", "C. 随便放弃"], answer: "A", explain: "Trò chuyện nhiều hơn với thầy cô, bạn bè và tra cứu tài liệu." },
            { num: 57, text: "在学习中文的过程中，很多人一开始觉得汉字很难，甚至有点儿害怕。但是只要每天坚持写一写、查一查词典，遇到不懂的问题就向老师或同学请教，慢慢就会发现中文其实很有意思，水平也会真正提高。", q: "刚开始学汉字时，很多人有什么感受？", options: ["A. 觉得很难，甚至有点儿害怕", "B. 觉得特别简单", "C. 已经全会写了"], answer: "A", explain: "Cảm thấy rất khó, thậm chí hơi sợ (觉得很难，甚至有点儿害怕)." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "根据这段话，怎样才能让中文水平真正提高？", options: ["A. 只有每天坚持练习、多查多问", "B. 只看不写", "C. 考试前一天看一眼"], answer: "A", explain: "Kiên trì luyện viết, tra từ điển và hỏi thầy cô/bạn bè." },
            { num: 59, text: "“只有想清楚自己真正喜欢什么，才能做出最合适的选择。”这句话对正在毕业的大学生很有帮助。选择之前多听听别人的经验，比如学长、学姐的建议，但最终的方向还是要自己认真决定。", q: "关于做选择，这段话认为最终应该由谁决定？", options: ["A. 自己认真决定", "B. 别人随便决定", "C. 抽奖决定"], answer: "A", explain: "Hướng đi cuối cùng vẫn do bản thân tự quyết định nghiêm túc." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "做选择之前，听听学长、学姐的建议有什么作用？", options: ["A. 可以多了解别人的经验", "B. 不用自己思考了", "C. 一定能考第一"], answer: "A", explain: "Có thể biết thêm kinh nghiệm của người khác." }
        ],
        writingP1: [
            { num: 61, before: "他（", py: "qián", after: "）天刚从北京出差回来。", answer: "前", explain: "前天 (qiántiān)." },
            { num: 62, before: "大学毕业后，我想去中国留（", py: "xué", after: "）。", answer: "学", explain: "留学 (liúxué)." },
            { num: 63, before: "你觉得这个办法有（", py: "yòng", after: "）吗？", answer: "用", explain: "有用 (yǒuyòng)." },
            { num: 64, before: "这个问题真不（", py: "róng", after: "）易回答。", answer: "容", explain: "容易 (róngyì)." },
            { num: 65, before: "只（", py: "yǒu", after: "）认真努力，才能取得好成绩。", answer: "有", explain: "只有 (zhǐyǒu)." }
        ],
        writingP2: [
            { num: 66, word: "前天", py: "qiántiān", icon: "mock3_17_11", sample: "我前天刚从北京旅游回来。" },
            { num: 67, word: "回答", py: "huídá", icon: "mock3_17_12", sample: "他认真回答了老师提出的问题。" },
            { num: 68, word: "方向", py: "fāngxiàng", icon: "mock3_17_13", sample: "走错方向的时候，可以先看一看地图。" },
            { num: 69, word: "继续", py: "jìxù", icon: "mock3_17_14", sample: "虽然有点儿累，但我还是要继续练习。" },
            { num: 70, word: "同意", py: "tóngyì", icon: "mock3_17_15", sample: "大家都同意这个学习计划。" }
        ]
    }
];