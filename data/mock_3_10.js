// ============================================================================
// DỮ LIỆU ĐỀ THI MÔ PHỎNG HSK 3 - QUYỂN 3 BÀI 10 (3_10)
// Đường dẫn: data/mock_3_10.js
// ============================================================================

window.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};

window.HSK_MOCK_EXAMS["3_10"] = [
    {
        id: "exam_3_10_1",
        title: "Đề số 01: 你明天再把书还给我 (Chuẩn HSK 3 - 70 câu)",
        desc: "Kiểm tra từ vựng & 3 điểm ngữ pháp Bài 10: “把”字句(1), 固定格式“在……上/中/下”, “把”字句(2)",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_10_1", caption: "记笔记" },
                { label: "B", icon: "mock3_10_2", caption: "黑板上的数学题" },
                { label: "C", icon: "mock3_10_3", caption: "把作业本放到桌子上" },
                { label: "D", icon: "mock3_10_4", caption: "去办公室问老师" },
                { label: "E", icon: "mock3_10_5", caption: "把书还给老师" }
            ],
            questions: [
                { num: 1, audio: "男：刘小雪，你的数学怎么越来越好？ 女：没什么特别的方法，就是认真听课，认真记笔记。", answer: "A", explain: "Từ khóa: 认真记笔记 (ghi chép bài cẩn thận)." },
                { num: 2, audio: "女：老师写在黑板上的数学题都非常重要，我会把这些题都记在本子上。 男：这个学习方法真好！", answer: "B", explain: "Từ khóa: 黑板上的数学题 (bài toán trên bảng đen)." },
                { num: 3, audio: "男：同学们，下课了，请大家把作业本放到讲台的桌子上。 女：好的，老师。", answer: "C", explain: "Câu chữ 把 (1): 把作业本放到桌子上 (đặt vở bài tập lên bàn)." },
                { num: 4, audio: "女：这几个外语题我也不会，咱们还是一起去办公室问问李老师吧。 男：好，现在就去。", answer: "D", explain: "Từ khóa: 去办公室问老师 (đến văn phòng hỏi cô giáo)." },
                { num: 5, audio: "男：我这本书上还有几个练习，你们回家做一做，明天再把书还给我。 女：谢谢李老师！", answer: "E", explain: "Câu chữ 把 (2): 明天再把书还给我 (ngày mai trả sách lại cho cô)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_10_6", caption: "写邮件" },
                { label: "B", icon: "mock3_10_7", caption: "看历史书" },
                { label: "C", icon: "mock3_10_8", caption: "把礼物送给她" },
                { label: "D", icon: "mock3_10_9", caption: "把名字写在这里" },
                { label: "E", icon: "mock3_10_10", caption: "复习外语" }
            ],
            questions: [
                { num: 6, audio: "女：刘小雪正在家里用电脑给白家月姐姐写邮件呢。 男：她在邮件里写了什么？", answer: "A", explain: "Từ khóa: 在家里写邮件 (viết email ở nhà)." },
                { num: 7, audio: "男：我觉得昨天的历史考试有点儿难，今天得好好看看历史书。 女：我也是，历史有很多时间要记。", answer: "B", explain: "Từ khóa: 看历史书 (đọc sách lịch sử)." },
                { num: 8, audio: "女：昨天是白家月的生日，刘小雪把准备好的礼物送给她了。 男：她一定很开心。", answer: "C", explain: "Câu chữ 把 (2): 把礼物送给她了 (tặng quà cho cô ấy)." },
                { num: 9, audio: "男：对不起，这是老师的笔记本，你不能把名字写在这里。 女：不好意思，我没看清楚。", answer: "D", explain: "Câu chữ 把 (1) phủ định: 不能把名字写在这里 (không được viết tên ở đây)." },
                { num: 10, audio: "女：明天还有外语考试呢，别想昨天的考试了，先复习外语吧。 男：好，咱们一起复习。", answer: "E", explain: "Từ khóa: 复习外语 (ôn tập ngoại ngữ)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "男：小雪，你每天写作业以前都会做什么？ 女：我每天写作业以前，都要把笔记本拿出来看一遍。 问：刘小雪每天写作业前做什么？", options: ["A. 看一遍笔记", "B. 去办公室问老师", "C. 先复习历史"], answer: "A", explain: "Trước khi làm bài tập luôn xem lại vở ghi một lượt (看一遍笔记)." },
            { num: 12, audio: "女：昨天的数学考试你考得怎么样？ 男：我没看清楚要求，做错了好几个题，考得挺差的。 问：男的为什么数学没考好？", options: ["A. 题目太难了", "B. 没看清楚要求，做错了题", "C. 忘了带笔"], answer: "B", explain: "Do không đọc kỹ yêu cầu nên làm sai mấy câu (没看清楚要求)." },
            { num: 13, audio: "男：外语作业里有几个问题，我可以问问你吗？ 女：当然可以。在学习上，遇到什么问题都可以问我。 问：女的的意思是什么？", options: ["A. 她现在很忙", "B. 学习上遇到问题随时可以问她", "C. 她也不会做外语题"], answer: "B", explain: "Cấu trúc 在……上: 在学习上，遇到什么问题都可以问我." },
            { num: 14, audio: "女：李老师，书上第五页的这个对话我看不懂，小雪也不明白。 男：我课上讲过这几句话，再给你们讲一遍。 问：他们看不懂书上第几页的对话？", options: ["A. 第五页", "B. 第七页", "C. 第十页"], answer: "A", explain: "Đoạn hội thoại ở trang 5 (书上第五页的这个对话)." },
            { num: 15, audio: "男：在白家月的影响下，刘小雪最近开始喜欢做什么了？ 女：她开始喜欢拍照了，还说下次带家月看她照的照片呢。 问：刘小雪最近开始喜欢做什么？", options: ["A. 写邮件", "B. 拍照", "C. 学历史"], answer: "B", explain: "Cấu trúc 在……下: 在白家月的影响下，开始喜欢拍照了." },
            { num: 16, audio: "女：中国的学校一般是小学几年，初中几年，高中几年？ 男：一般是小学六年，初中三年，高中三年。 问：中国的初中一般是几年？", options: ["A. 六年", "B. 三年", "C. 四年"], answer: "B", explain: "Tiểu học 6 năm, THCS 3 năm, THPT 3 năm (初中三年)." },
            { num: 17, audio: "男：刘小雪现在上几年级？ 女：她现在上初中二年级，后年就要考高中了。 问：刘小雪什么时候考高中？", options: ["A. 明年", "B. 后年", "C. 今年"], answer: "B", explain: "Hiện học lớp 8 (初中二年级), năm sau nữa (后年) thi cấp 3." },
            { num: 18, audio: "女：我好像把校园卡忘在教室里了，你等我一下，我回去找找。 男：好，我就在图书馆门口等你。 问：女的把校园卡忘在哪儿了？", options: ["A. 办公室", "B. 教室里", "C. 图书馆"], answer: "B", explain: "Câu chữ 把 (1): 把校园卡忘在教室里了." },
            { num: 19, audio: "男：司机叔叔已经把我们的行李放到车上了吗？ 女：放好了，咱们快上车吧。 问：行李现在在哪儿？", options: ["A. 在车上", "B. 在机场门口", "C. 在房间里"], answer: "A", explain: "Câu chữ 把 (1): 把行李放到车上了." },
            { num: 20, audio: "女：今天是妈妈的生日，我要把这些花送给她。 男：妈妈看到这些漂亮的花一定会非常高兴。 问：女的要把花送给谁？", options: ["A. 李老师", "B. 妈妈", "C. 白家月"], answer: "B", explain: "Câu chữ 把 (2): 把这些花送给她 (mẹ)." }
        ],
        listeningP3: [
            { num: 21, audio: "男：刘小雪，你的数学越来越好，能不能介绍一下学习方法？ 女：没有什么特别的方法，认真听课，认真记笔记。老师写在黑板上的题都很重要，所以我会把这些题都记在本子上。 男：我没有记笔记的习惯。 女：笔记挺重要的，我每天写作业以前，都要看一遍。 男：这个方法真好！我以后也试试，希望能提高成绩。 问：刘小雪觉得老师写在黑板上的题怎么样？", options: ["A. 非常简单", "B. 都很重要", "C. 太难了记不住"], answer: "B", explain: "Bài tập thầy cô viết trên bảng đều rất quan trọng (都很重要)." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：听了刘小雪的话，男的打算以后怎么做？", options: ["A. 试试记笔记的方法来提高成绩", "B. 每天去问数学老师", "C. 只做黑板上的题"], answer: "A", explain: "Sẽ thử cách ghi chép để nâng cao thành tích (以后也试试，希望能提高成绩)." },
            { num: 23, audio: "男：小雪，昨天的考试，你考得怎么样？ 女：我觉得历史有点儿难，你呢？ 男：数学考试我没看清楚要求，做错了好几个题，考得挺差的。 女：明天还有考试呢，别想那么多了，先复习外语吧。 男：外语作业里有几个问题，我可以问问你吗？ 女：当然可以。不过这几个题我也不会，咱们还是一起去办公室问问李老师吧。 问：刘小雪觉得昨天的哪门考试有点儿难？", options: ["A. 数学", "B. 历史", "C. 外语"], answer: "B", explain: "Lưu Tiểu Tuyết thấy môn Lịch sử hơi khó (历史有点儿难)." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：他们为什么决定一起去办公室？", options: ["A. 去交数学作业", "B. 两人都不做不出那几个外语题，要去问李老师", "C. 去帮老师打扫办公室"], answer: "B", explain: "Cả hai đều không làm được mấy câu ngoại ngữ nên lên văn phòng hỏi cô Lý." },
            { num: 25, audio: "男：李老师，书上第五页的这个对话我看不懂，小雪也不明白。 女：我课上讲过这几句话，再给你们讲一遍。 男：我终于懂了，这些句子一点儿也不难。 第二个女：我也明白了，谢谢您，李老师。 女：我这本书上还有几个练习，你们回家也做一做，明天再把书还给我。 问：李老师课上讲过书上第五页的这几句话吗？", options: ["A. 讲过", "B. 没讲过", "C. 明天才讲"], answer: "A", explain: "Cô Lý đã giảng trên lớp rồi (我课上讲过这几句话)." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：李老师讲完以后，两个学生听懂了吗？", options: ["A. 还是不明白", "B. 都听明白了", "C. 只听懂了一半"], answer: "B", explain: "Cả hai học sinh đều hiểu (我终于懂了 / 我也明白了)." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：李老师让他们什么时候把书还给她？", options: ["A. 今天下午", "B. 明天", "C. 下个星期"], answer: "B", explain: "Ngày mai trả lại sách cho cô (明天再把书还给我)." },
            { num: 28, audio: "我现在上初中二年级，学习越来越忙，后年就要考高中了。中国的学校一般是小学六年，初中三年，高中三年。妈妈说想考上好大学，就得上一个好高中；为了考上好高中，初中就得有一个不错的成绩，所以我现在非常努力。 问：说话人现在为什么非常努力学习？", options: ["A. 为了今年考大学", "B. 为了初中取得好成绩，后年考上好高中", "C. 妈妈不让她出去玩"], answer: "B", explain: "Để cấp 2 có thành tích tốt và năm sau nữa thi đỗ trường cấp 3 tốt." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：根据这段话，中国的学校一般一共要读多少年（小学到高中）？", options: ["A. 九年", "B. 十二年", "C. 十年"], answer: "B", explain: "Tiểu học 6 năm + THCS 3 năm + THPT 3 năm = 12 năm." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：说话人现在读几年级？", options: ["A. 小学六年级", "B. 初中二年级", "C. 高中一年级"], answer: "B", explain: "Đang học lớp 8 (初中二年级)." }
        ],
        readingP1A: {
            pool: [
                "A. 没什么特别的方法，认真听课，认真记笔记。",
                "B. 别想那么多了，明天还有外语考试，先复习吧。",
                "C. 我课上讲过这几句话，坐下，我再给你们讲一遍。",
                "D. 放好了，他已经把行李都放到车上了。",
                "E. 没关系，你回家做完练习，明天再把书还给我。"
            ],
            questions: [
                { num: 31, q: "李老师，书上第五页的这个对话我们都看不懂。", answer: "C", explain: "Cô đã giảng trên lớp rồi, ngồi xuống cô giảng lại lần nữa." },
                { num: 32, q: "司机把我们的行李放到车上了吗？", answer: "D", explain: "Để xong rồi, bác ấy đã để hành lý lên xe rồi." },
                { num: 33, q: "你的数学越来越好，能不能介绍一下学习方法？", answer: "A", explain: "Không có cách gì đặc biệt, nghe giảng và ghi chép cẩn thận." },
                { num: 34, q: "昨天的数学考试我没看清楚要求，考得挺差的。", answer: "B", explain: "Đừng nghĩ nhiều nữa, mai còn thi ngoại ngữ, ôn tập trước đi." },
                { num: 35, q: "李老师，这本练习书我今天能带回家看看吗？", answer: "E", explain: "Được, về làm bài tập xong ngày mai trả lại sách cho cô." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 当然可以。在学习上，遇到什么问题都可以问我。",
                "B. 对不起，这是老师的本子，你不能把名字写在这里。",
                "C. 谢谢，我也希望通过记笔记能提高自己的成绩。",
                "D. 检票的时候我才发现，我没把护照带在身上。",
                "E. 是啊，在她的帮助下，我的历史成绩提高得非常快。"
            ],
            questions: [
                { num: 36, q: "外语作业里有几个问题，我可以问问你吗？", answer: "A", explain: "Tất nhiên được, trong học tập gặp vấn đề gì đều có thể hỏi tôi." },
                { num: 37, q: "听说你最近的历史成绩进步特别大？", answer: "E", explain: "Đúng vậy, dưới sự giúp đỡ của cô ấy thành tích lịch sử tăng rất nhanh." },
                { num: 38, q: "我可以自己的名字写在这个本子的第一页吗？", answer: "B", explain: "Xin lỗi, đây là vở của giáo viên, bạn không được viết tên ở đây." },
                { num: 39, q: "你怎么还没进站？发生什么事了？", answer: "D", explain: "Lúc soát vé mới phát hiện không mang hộ chiếu theo người." },
                { num: 40, q: "每天写作业前看一遍笔记，这个方法真的很有效。", answer: "C", explain: "Cảm ơn, tôi cũng hy vọng qua việc ghi chép có thể nâng cao thành tích." }
            ]
        },
        readingP2A: {
            pool: ["A. 清楚", "B. 要求", "C. 遍", "D. 提高", "E. 差"],
            questions: [
                { num: 41, q: "你的汉字写得太（ ）了，以后要多练习才能写好。", answer: "E", explain: "Viết kém/xấu: 写得太差了." },
                { num: 42, q: "老师上课说的内容我没听（ ），你再告诉我一下吧。", answer: "A", explain: "Nghe rõ: 没听清楚." },
                { num: 43, q: "我再说一（ ），大家把书打开到第十五页。", answer: "C", explain: "Lượng từ cho hành động: 再说一遍." },
                { num: 44, q: "这次作文老师（ ）写500个汉字，我只写了一半。", answer: "B", explain: "Yêu cầu: 老师要求写500个汉字." },
                { num: 45, q: "每天多听多说，是（ ）外语水平最好的方法。", answer: "D", explain: "Nâng cao trình độ: 提高外语水平." }
            ]
        },
        readingP2B: {
            pool: ["A. 认真", "B. 当然", "C. 复习", "D. 讲", "E. 遇到"],
            questions: [
                { num: 46, q: "A: 李老师，您可以给我（ ）一下我做错的这几个题吗？<br>B: 没问题，你把卷子拿过来吧。", answer: "D", explain: "Giảng bài: 讲一下这几个题." },
                { num: 47, q: "A: 这次数学考试你考了100分，是怎么做到的？<br>B: 做完以后，我又（ ）地检查了一遍。", answer: "A", explain: "Cẩn thận/nghiêm túc: 认真地检查了一遍." },
                { num: 48, q: "A: 还在想昨天的考试吗？一次没考好没关系。<br>B: 好，我不想了，我以后会好好（ ）的。", answer: "C", explain: "Ôn tập chăm chỉ: 好好复习." },
                { num: 49, q: "A: 我以前没（ ）好老师，所以学习成绩一直一般。<br>B: 老师重要，但是自己的努力也很重要。", answer: "E", explain: "Gặp được thầy tốt: 遇到好老师." },
                { num: 50, q: "A: 下周的演讲比赛，你觉得自己能拿第一名吗？<br>B: （ ），我每天都在努力准备呢！", answer: "B", explain: "Đương nhiên rồi: 当然." }
            ]
        },
        readingP3: [
            { num: 51, text: "刘小雪的数学成绩越来越好，同学问她有什么学习方法。她说自己没有什么特别的方法，只是上课认真听讲，把老师写在黑板上的重要题目都记在本子上，每天写作业前看一遍。", q: "刘小雪每天写作业前都会做什么？", options: ["A. 先看一遍笔记", "B. 先复习历史", "C. 给同学打电话"], answer: "A", explain: "Mỗi ngày trước khi làm bài tập đều xem lại ghi chép một lượt." },
            { num: 52, text: "昨天的数学考试，大卫因为太着急，没有看清楚题目的要求，结果做错了好几个本来会做的题，考得挺差的。他决定下次考试一定要认真看题。", q: "大卫昨天的数学考试为什么考得不好？", options: ["A. 生病没去考试", "B. 没看清楚题目要求，做错了会做的题", "C. 题目全都学过但忘了"], answer: "B", explain: "Không đọc kỹ yêu cầu đề bài nên làm sai cả những câu vốn biết làm." },
            { num: 53, text: "书上第五页的对话有几个句子很难，刘小雪和同学都看不懂。他们一起去办公室问李老师，李老师又给他们认真讲了一遍，他们终于明白了。", q: "李老师是在哪儿给他们讲题的？", options: ["A. 教室里", "B. 办公室里", "C. 图书馆里"], answer: "B", explain: "Họ lên văn phòng (办公室) hỏi cô Lý." },
            { num: 54, text: "在白家月姐姐的影响下，刘小雪也开始喜欢拍照了。周末她经常拿着相机去公园拍花草和小鸟，还打算下次家月来北京时，把这些照片拿给她看。", q: "刘小雪打算下次白家月来北京时做什么？", options: ["A. 一起去买相机", "B. 把自己拍的照片拿给她看", "C. 教她学数学"], answer: "B", explain: "Đem ảnh mình chụp cho Bạch Gia Nguyệt xem (把这些照片拿给她看)." },
            { num: 55, text: "中国的学校一般分为小学六年、初中三年和高中三年。刘小雪现在读初中二年级，为了后年能考上一所好高中，她现在每天学习都非常努力。", q: "刘小雪现在读几年级？", options: ["A. 小学六年级", "B. 初中二年级", "C. 高中二年级"], answer: "B", explain: "Hiện đang học lớp 8 (初中二年级)." },
            { num: 56, text: "在工作上，王经理总是能给我很多帮助。刚来公司的时候，我对很多工作都不太清楚，在他的帮助下，我现在已经能把所有工作都做好了。", q: "说话人刚来公司时情况怎么样？", options: ["A. 对很多工作都不太清楚", "B. 已经是经理了", "C. 觉得工作太简单"], answer: "A", explain: "Mới vào công ty nhiều việc chưa nắm rõ (对很多工作都不太清楚)." },
            { num: 57, text: "很多人学习外语的时候，遇到不会的生词或者看不懂的句子，马上就去查词典或者问别人，却没有记笔记的习惯。其实，把这些生词和重要句子记在笔记本上，过几天再拿出来复习一遍，外语水平就能提高得很快。", q: "根据这段话，很多人学外语时缺少什么习惯？", options: ["A. 查词典的习惯", "B. 记笔记的习惯", "C. 问老师的习惯"], answer: "B", explain: "Thiếu thói quen ghi chép (没有记笔记的习惯)." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "说话人认为怎样才能让外语水平提高得很快？", options: ["A. 只看外语电影", "B. 把生词和重要句子记在本子上并经常复习", "C. 每天买新词典"], answer: "B", explain: "Ghi từ mới và câu quan trọng vào vở rồi thường xuyên ôn lại." },
            { num: 59, text: "昨天老师借给我一本历史练习册，让我把上面第五页到第十页的题做一做。我昨天晚上已经把练习都做完了，今天早上一起床就把书放进了书包里，准备到学校后立刻把书还给老师。", q: "说话人今天早上把历史练习册放到哪儿了？", options: ["A. 书包里", "B. 办公桌上", "C. 床头柜上"], answer: "A", explain: "Sáng dậy đã bỏ sách vào cặp (把书放进了书包里)." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "说话人准备到学校后做什么？", options: ["A. 再做一遍练习", "B. 把书还给老师", "C. 去图书馆借新书"], answer: "B", explain: "Đến trường sẽ trả sách lại cho thầy/cô (把书还给老师)." }
        ],
        writingP1: [
            { num: 61, before: "老师的板书非常清（", py: "chu", after: "），最后一排也看得见。", answer: "楚", explain: "清楚 (qīngchu)." },
            { num: 62, before: "我每天写（", py: "zuò", after: "）业以前，都要先看一遍笔记。", answer: "作", explain: "作业 (zuòyè)." },
            { num: 63, before: "这道历（", py: "shǐ", after: "）题有点儿难，我们去问问老师吧。", answer: "史", explain: "历史 (lìshǐ)." },
            { num: 64, before: "在学习上，（", py: "yù", after: "）到什么问题都可以来问我。", answer: "遇", explain: "遇到 (yùdào)." },
            { num: 65, before: "请你们明天再把这本练习书（", py: "huán", after: "）给我。", answer: "还", explain: "还 (huán)." }
        ],
        writingP2: [
            { num: 66, word: "黑板", py: "hēibǎn", icon: "mock3_10_2", sample: "老师写在黑板上的数学题都非常重要。" },
            { num: 67, word: "办公室", py: "bàngōngshì", icon: "mock3_10_4", sample: "他们一起去办公室问李老师外语问题。" },
            { num: 68, word: "把", py: "bǎ", icon: "mock3_10_3", sample: "老师把学生的作业本放到桌子上了。" },
            { num: 69, word: "历史", py: "lìshǐ", icon: "mock3_10_7", sample: "我觉得昨天的历史考试有点儿难。" },
            { num: 70, word: "复习", py: "fùxí", icon: "mock3_10_10", sample: "明天还有考试呢，咱们先复习外语吧。" }
        ]
    },
    {
        id: "exam_3_10_2",
        title: "Đề số 02: 你明天再把书还给我 (Luyện tập mở rộng - 70 câu)",
        desc: "Đề luyện tập tổng hợp mở rộng mẫu câu 把字句(1)(2) và 在……上/中/下 Bài 10.",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_10_11", caption: "把校园卡忘在教室里" },
                { label: "B", icon: "mock3_10_12", caption: "把行李放到车上" },
                { label: "C", icon: "mock3_10_13", caption: "检票时没带护照" },
                { label: "D", icon: "mock3_10_14", caption: "把花送给妈妈" },
                { label: "E", icon: "mock3_10_15", caption: "把笔记借给同学" }
            ],
            questions: [
                { num: 1, audio: "女：糟糕！我好像把校园卡忘在教室里了，得赶紧回去拿。 男：我陪你一起回去找找吧。", answer: "A", explain: "Câu chữ 把 (1): 把校园卡忘在教室里了 (quên thẻ SV trong lớp)." },
                { num: 2, audio: "男：司机叔叔已经帮我们把行李箱放到出租车后备箱里了。 女：太好了，咱们出发吧。", answer: "B", explain: "Câu chữ 把 (1): 把行李放到车上 (để hành lý lên xe)." },
                { num: 3, audio: "女：检票的时候他才突然发现，自己没把护照带出来。 男：这下可麻烦了！", answer: "C", explain: "Câu chữ 把 phủ định: 没把护照带出来 (không mang hộ chiếu)." },
                { num: 4, audio: "男：今天是妈妈的生日，女儿把一束漂亮的鲜花送给了妈妈。 女：妈妈笑得真开心。", answer: "D", explain: "Câu chữ 把 (2): 把花送给妈妈 (tặng hoa cho mẹ)." },
                { num: 5, audio: "女：我把今天上课记的笔记借给同学看了，这样大家都能提高成绩。 男：你真热心！", answer: "E", explain: "Câu chữ 把 (2): 把笔记借给同学 (cho bạn mượn vở ghi)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_10_16", caption: "在比赛中得分" },
                { label: "B", icon: "mock3_10_17", caption: "老师讲解句子" },
                { label: "C", icon: "mock3_10_18", caption: "考试考了100分" },
                { label: "D", icon: "mock3_10_19", caption: "高中毕业照" },
                { label: "E", icon: "mock3_10_20", caption: "认真检查作业" }
            ],
            questions: [
                { num: 6, audio: "男：在昨天的篮球比赛中，大卫表现得非常出色，得分最高。 女：他平时练习最刻苦了。", answer: "A", explain: "Cấu trúc 在……中: 在比赛中得分最高." },
                { num: 7, audio: "女：老师在黑板前耐心地给学生讲解书上的重要句子。 男：同学们听得都很认真。", answer: "B", explain: "Từ khóa: 老师讲解句子 (giáo viên giảng câu)." },
                { num: 8, audio: "男：这次数学考试他考了100分，全班同学都向他表示祝贺。 女：他真是太棒了！", answer: "C", explain: "Từ khóa: 数学考试考了100分 (thi toán được 100 điểm)." },
                { num: 9, audio: "女：中国的学校一般高中三年，这是他们高中毕业时拍的照片。 男：大家看起来都很年轻。", answer: "D", explain: "Từ khóa: 高中毕业 (tốt nghiệp cấp 3)." },
                { num: 10, audio: "男：写完作业以后，他总是认真地再检查一遍，所以很少出错。 女：这是个好习惯。", answer: "E", explain: "Từ khóa: 认真检查作业 (kiểm tra bài tập cẩn thận)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：请你把这本新词典带给王老师，他在三楼办公室呢。 男：好的，我下课就给他送过去。 问：男的下课后要去哪儿？", options: ["A. 去图书馆", "B. 去三楼办公室", "C. 去操场"], answer: "B", explain: "Câu chữ 把 (2): 把这本新词典带给王老师 (ở văn phòng tầng 3)." },
            { num: 12, audio: "男：在假期中，你去什么地方旅游了吗？ 女：没去旅游，我在假期中认识了几个学习汉语的外国朋友。 问：女的在假期中做了什么？", options: ["A. 认识了几个新朋友", "B. 去了上海旅游", "C. 一直在睡觉"], answer: "A", explain: "Cấu trúc 在……中: 在假期中，我认识了几个新朋友." },
            { num: 13, audio: "女：在工作上，他总是能给我很多好建议和帮助。 男：能遇到这么好的同事真幸运。 问：女的在说谁？", options: ["A. 她的同事", "B. 她的学生", "C. 她的医生"], answer: "A", explain: "Cấu trúc 在……上: 在工作上总是能给我很多帮助." },
            { num: 14, audio: "男：书上第十五页的这个句子什么意思？我没看明白。 女：你把书拿过来，我给你讲一遍。 问：女的让男的做什么？", options: ["A. 把书拿过来", "B. 去买一本新书", "C. 自己查词典"], answer: "A", explain: "Bảo bạn nam mang sách lại đây (你把书拿过来)." },
            { num: 15, audio: "女：你想把这些好吃的水果带给谁？ 男：我想带给正在住院的李明，希望他早点儿好起来。 问：男的要把水果带给谁？", options: ["A. 妈妈", "B. 李明", "C. 李老师"], answer: "B", explain: "Câu chữ 把 (2): 带给正在住院的李明." },
            { num: 16, audio: "男：高中的时候我没遇到好老师，所以外语成绩一直比较差。 女：没关系，现在上大学了，只要努力一样能提高。 问：男的高中时外语成绩怎么样？", options: ["A. 非常好", "B. 比较差", "C. 一直是第一名"], answer: "B", explain: "Thành tích ngoại ngữ cấp 3 khá kém (一直比较差)." },
            { num: 17, audio: "女：这几个汉字太难写了，我写了五遍还是记不住。 男：你把每个字的意思弄清楚，记起来就容易多了。 问：男的建议女的怎么做？", options: ["A. 再写二十遍", "B. 先弄清楚每个字的意思", "C. 别写汉字了"], answer: "B", explain: "Hiểu rõ nghĩa của từng chữ thì sẽ dễ nhớ hơn." },
            { num: 18, audio: "男：你把我的手机放在哪儿了？我找了半天也没找到。 女：就在客厅的桌子上，你去看看吧。 问：手机现在在哪儿？", options: ["A. 客厅的桌子上", "B. 书包里", "C. 卧室床上"], answer: "A", explain: "Ở trên bàn phòng khách (就在客厅的桌子上)." },
            { num: 19, audio: "女：在老师的帮助下，他的数学成绩从60分提高到了90分。 男：他自己肯定也非常努力。 问：他的数学成绩提高了多少分？", options: ["A. 20分", "B. 30分", "C. 40分"], answer: "B", explain: "Từ 60 điểm tăng lên 90 điểm (tăng 30 điểm)." },
            { num: 20, audio: "男：后年我弟弟就要初中毕业考高中了，他最近天天都在复习。 女：祝他考上一所理想的高中！ 问：说话人的弟弟现在读几年级？", options: ["A. 初中一年级", "B. 初中二年级", "C. 高中一年级"], answer: "B", explain: "Năm sau nữa (后年) tốt nghiệp THCS nên hiện đang học lớp 8 (初中二年级)." }
        ],
        listeningP3: [
            { num: 21, audio: "女：大卫，你每天晚上在家写作业的时候，遇到不会的题怎么办？ 男：我一般先把课本和课堂笔记拿出来认真看一遍。如果还是不会，第二天早上就去办公室问老师。 女：难怪你的成绩提高得这么快！ 问：大卫在家写作业遇到不会的题时，首先怎么做？", options: ["A. 马上给老师打电话", "B. 先看课本和课堂笔记", "C. 直接抄同学的作业"], answer: "B", explain: "Trước tiên lấy sách giáo khoa và vở ghi ra xem lại một lượt." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：如果看了笔记还是不会，大卫怎么办？", options: ["A. 第二天早上去办公室问老师", "B. 不写了去睡觉", "C. 上网找答案"], answer: "A", explain: "Sáng hôm sau lên văn phòng hỏi thầy/cô giáo." },
            { num: 23, audio: "男：小雪，你把昨天借我的那本历史书带来了吗？ 女：真不好意思，我昨天晚上复习得太晚了，今天早上出门时忘了把书放进书包里了。 男：没关系，我今天下午不用，你明天再把书还给我也行。 问：刘小雪今天把历史书带来了吗？", options: ["A. 带来了", "B. 忘了放进书包，没带来", "C. 书弄丢了"], answer: "B", explain: "Sáng ra cửa quên bỏ sách vào cặp nên không mang theo." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：男的让刘小雪什么时候把书还给他？", options: ["A. 今天中午", "B. 明天", "C. 下个月"], answer: "B", explain: "Ngày mai trả lại cũng được (明天再把书还给我也行)." },
            { num: 25, audio: "刚来中国留学的时候，我的汉语水平很一般，上课经常听不清楚老师讲的内容，心里非常着急。后来，在同屋王明的帮助下，我每天坚持听录音、记笔记，遇到不明白的句子就及时问他。半年以后，我的汉语成绩提高了一大截。 问：说话人刚来中国留学时遇到了什么困难？", options: ["A. 找不到学校", "B. 上课经常听不清楚老师讲的内容", "C. 不习惯吃中国菜"], answer: "B", explain: "Trên lớp thường nghe không rõ nội dung thầy cô giảng." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：说话人是在谁的帮助下提高汉语成绩的？", options: ["A. 同屋王明", "B. 妈妈", "C. 图书馆管理员"], answer: "A", explain: "Cấu trúc 在……下: 在同屋王明的帮助下." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：说话人每天坚持做什么来学习汉语？", options: ["A. 听录音、记笔记", "B. 只看汉语电影", "C. 每天买新书"], answer: "A", explain: "Kiên trì nghe băng ghi âm và ghi chép (坚持听录音、记笔记)." },
            { num: 28, audio: "在生活上，好朋友之间应该互相帮助；在学习上，大家也可以互相交流学习方法。比如，有的同学数学学得好，有的同学外语水平高，我们可以把自己的学习笔记借给对方看，一起复习，共同提高成绩。 问：根据这段话，在生活上好朋友之间应该怎么做？", options: ["A. 互相帮助", "B. 一起去旅游", "C. 每天一起吃饭"], answer: "A", explain: "Trong cuộc sống bạn bè nên giúp đỡ lẫn nhau (在生活上应该互相帮助)." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：在学习上，同学们可以通过什么方式共同提高？", options: ["A. 互相交流方法、借笔记看、一起复习", "B. 只学自己喜欢的科目", "C. 每天只做数学题"], answer: "A", explain: "Trao đổi phương pháp, cho mượn vở ghi và cùng ôn tập." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：这段话主要想告诉我们什么？", options: ["A. 数学比外语更重要", "B. 朋友之间在生活和学习上都可以互相帮助", "C. 记笔记没有用"], answer: "B", explain: "Bạn bè có thể giúp đỡ nhau cả trong cuộc sống lẫn học tập." }
        ],
        readingP1A: {
            pool: [
                "A. 没关系，我课上讲过这几个句子，再给你讲一遍。",
                "B. 检票的时候我才发现，我没把护照带出来。",
                "C. 当然可以，在学习上遇到什么问题都可以来问我。",
                "D. 老师已经把大家的作业本都放到讲台上了。",
                "E. 好的，我明天上午就去办公室把书还给您。"
            ],
            questions: [
                { num: 31, q: "这本书上还有几个练习，你回家做一做，明天再还给我。", answer: "E", explain: "Vâng, sáng mai em sẽ lên văn phòng trả sách cho cô." },
                { num: 32, q: "你知道老师把我们的作业本放到哪儿了吗？", answer: "D", explain: "Cô đã để hết vở bài tập lên bục giảng rồi." },
                { num: 33, q: "李老师，书上第十页的这个对话我还是没看明白。", answer: "A", explain: "Không sao, cô đã giảng trên lớp rồi, giảng lại lần nữa cho em." },
                { num: 34, q: "火车马上就要开了，你怎么还在检票口外面站着？", answer: "B", explain: "Lúc soát vé mới phát hiện không mang hộ chiếu." },
                { num: 35, q: "学姐，以后我在学习上遇到困难，可以请教你吗？", answer: "C", explain: "Tất nhiên được, gặp khó khăn gì cứ đến hỏi chị." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 是啊，在爸爸的影响下，我也对历史产生了浓厚的兴趣。",
                "B. 今天是妈妈的生日，我想把这束花送给她。",
                "C. 没什么特别的，就是每天写作业前先把笔记看一遍。",
                "D. 糟糕，我好像把校园卡忘在图书馆的桌子上了。",
                "E. 别灰心，这次只是没看清楚要求，下次认真检查就行。"
            ],
            questions: [
                { num: 36, q: "你怎么突然翻书包找东西？丢什么了吗？", answer: "D", explain: "Hỏng rồi, hình như tôi để quên thẻ SV trên bàn thư viện." },
                { num: 37, q: "你买这么多漂亮的鲜花是要送给谁啊？", answer: "B", explain: "Hôm nay sinh nhật mẹ, tôi muốn tặng bó hoa này cho mẹ." },
                { num: 38, q: "这次数学考试我做错了好几个简单题，考得太差了。", answer: "E", explain: "Đừng nản lòng, lần này chỉ là chưa đọc kỹ yêu cầu thôi." },
                { num: 39, q: "听说你特别喜欢读中国历史书？", answer: "A", explain: "Đúng vậy, dưới ảnh hưởng của bố tôi cũng rất hứng thú với lịch sử." },
                { num: 40, q: "你每天在家都是怎么复习功课的？", answer: "C", explain: "Không có gì đặc biệt, trước khi làm bài tập xem lại ghi chép 1 lượt." }
            ]
        },
        readingP2A: {
            pool: ["A. 笔记", "B. 页", "C. 年级", "D. 一般", "E. 努力"],
            questions: [
                { num: 41, q: "请大家把课本打开到第五（ ），我们今天学习新对话。", answer: "B", explain: "Trang thứ 5: 第五页." },
                { num: 42, q: "为了考上理想的高中，他现在每天学习都非常（ ）。", answer: "E", explain: "Chăm chỉ/nỗ lực: 非常努力." },
                { num: 43, q: "中国的学校（ ）是小学六年，初中三年，高中三年。", answer: "D", explain: "Thông thường: 一般是." },
                { num: 44, q: "他上课时总是认真记（ ），所以复习起来特别方便。", answer: "A", explain: "Ghi chép: 记笔记." },
                { num: 45, q: "我妹妹今年上小学六（ ），明年就要上初中了。", answer: "C", explain: "Lớp 6: 小学六年级." }
            ]
        },
        readingP2B: {
            pool: ["A. 句子", "B. 当然", "C. 明白", "D. 后年", "E. 数学"],
            questions: [
                { num: 46, q: "A: 老师刚才讲的那个语法，你听（ ）了吗？<br>B: 听懂了，一点儿也不难。", answer: "C", explain: "Nghe hiểu: 听明白." },
                { num: 47, q: "A: 你最喜欢哪门课？<br>B: 我最喜欢（ ）课，因为我觉得做数学题很有意思。", answer: "E", explain: "Môn Toán: 数学课." },
                { num: 48, q: "A: 这个长（ ）里有两个生词，我不知道怎么翻译。<br>B: 你拿过来，我帮你看看。", answer: "A", explain: "Câu dài: 长句子." },
                { num: 49, q: "A: 你弟弟今年上初中一年级吗？<br>B: 对，他（ ）才初中毕业考高中呢。", answer: "D", explain: "Năm sau nữa: 后年." },
                { num: 50, q: "A: 请你把这本书带给李老师，好吗？<br>B: （ ）没问题，我下午正好要去他的办公室。", answer: "B", explain: "Đương nhiên không vấn đề gì: 当然没问题." }
            ]
        },
        readingP3: [
            { num: 51, text: "上课的时候，老师写在黑板上的内容往往是这节课最重要的知识。如果你能认真把这些内容记在笔记本上，回家写作业前再看一遍，学习成绩一定会提高。", q: "这段话主要建议我们养成什么习惯？", options: ["A. 认真记笔记并及时复习", "B. 每天买新笔记本", "C. 只看黑板不写作业"], answer: "A", explain: "Ghi chép bài cẩn thận và ôn tập kịp thời." },
            { num: 52, text: "昨天考数学的时候，大卫因为怕时间不够，做题做得太快，结果没看清楚题目的要求，把一道很简单的题做错了。拿到成绩单后，他后悔极了。", q: "大卫为什么把一道简单的数学题做错了？", options: ["A. 老师没讲过", "B. 做得太快，没看清楚题目要求", "C. 忘记带橡皮了"], answer: "B", explain: "Làm nhanh quá nên không đọc kỹ yêu cầu đề bài." },
            { num: 53, text: "在办公室里，李老师耐心地给刘小雪和她的同学讲解了书上第五页的对话。听完老师的讲解后，两个学生都明白了，还向老师借了一本练习书带回家做。", q: "两个学生从李老师那儿借了什么？", options: ["A. 一本词典", "B. 一本练习书", "C. 一张校园卡"], answer: "B", explain: "Mượn một cuốn sách bài tập (借了一本练习书)." },
            { num: 54, text: "在生活上，妈妈非常关心我；在学习上，爸爸经常辅导我的数学和历史。在父母的关心和帮助下，我每天都过得很开心，学习也很努力。", q: "谁经常在学习上辅导说话人的数学和历史？", options: ["A. 妈妈", "B. 爸爸", "C. 李老师"], answer: "B", explain: "Bố thường kèm môn Toán và Lịch sử (爸爸经常辅导我的数学和历史)." },
            { num: 55, text: "今天是好朋友小美的生日，我昨天去花店买了一束她最喜欢的白花，还写了一张生日卡片。今天下午下课后，我要把这些礼物亲手送给她。", q: "说话人打算什么时候把礼物送给小美？", options: ["A. 昨天晚上", "B. 今天下午下课后", "C. 明天早上"], answer: "B", explain: "Chiều nay sau khi tan học (今天下午下课后)." },
            { num: 56, text: "检票进站的时候，王先生在包里找了半天也没找到护照。后来他才想起来，早上出门太着急，把护照忘在家里客厅的桌子上了。", q: "王先生把护照忘在哪儿了？", options: ["A. 出租车上", "B. 家里客厅的桌子上", "C. 公司办公室里"], answer: "B", explain: "Để quên trên bàn phòng khách ở nhà (忘在家里客厅的桌子上了)." },
            { num: 57, text: "中国的教育制度一般是小学六年、初中三年、高中三年，其中小学六年和初中三年一共九年，属于义务教育。初中毕业以后，学生需要参加考试才能进入高中学习。", q: "中国的义务教育一共有多少年？", options: ["A. 六年", "B. 九年", "C. 十二年"], answer: "B", explain: "Tiểu học 6 năm + THCS 3 năm = 9 năm giáo dục bắt buộc (一共九年)." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "初中毕业以后，学生要怎样才能进入高中学习？", options: ["A. 直接去报名", "B. 需要参加考试", "C. 必须出国留学"], answer: "B", explain: "Cần phải tham gia kỳ thi tuyển sinh (需要参加考试)." },
            { num: 59, text: "学好外语没有什么捷径。在学习中，我们每天都要多听、多说、多读、多写。遇到不懂的句子和语法，不要害羞，要多向老师和同学请教。只要坚持下去，你的外语水平一定会越来越高。", q: "在学习中遇到不懂的句子和语法时，应该怎么办？", options: ["A. 不要害羞，多向老师和同学请教", "B. 跳过去不学", "C. 只背单词不看句子"], answer: "A", explain: "Đừng ngại ngùng, hãy tích cực hỏi thầy cô và bạn bè." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "这段话主要谈论的是什么？", options: ["A. 怎样学好外语", "B. 怎么准备体育比赛", "C. 中国的历史文化"], answer: "A", explain: "Nói về phương pháp học tốt ngoại ngữ (怎样学好外语)." }
        ],
        writingP1: [
            { num: 61, before: "他没有记（", py: "bǐ", after: "）记的习惯，所以复习时总是找不到重点。", answer: "笔", explain: "笔记 (bǐjì)." },
            { num: 62, before: "我没看清楚题目的要（", py: "qiú", after: "），做错了好几个题。", answer: "求", explain: "要求 (yāoqiú)." },
            { num: 63, before: "昨天我没考好，先好好（", py: "fù", after: "）习明天的外语考试吧。", answer: "复", explain: "复习 (fùxí)." },
            { num: 64, before: "在老师的帮助下，他的成绩（", py: "tí", after: "）高得非常快。", answer: "提", explain: "提高 (tígāo)." },
            { num: 65, before: "中国的学校一（", py: "bān", after: "）是小学六年，初中三年。", answer: "般", explain: "一般 (yìbān)." }
        ],
        writingP2: [
            { num: 66, word: "礼物", py: "lǐwù", icon: "mock3_10_8", sample: "昨天是她的生日，我把准备好的礼物送给她了。" },
            { num: 67, word: "名字", py: "míngzi", icon: "mock3_10_9", sample: "这是老师的本子，你不能把名字写在这里。" },
            { num: 68, word: "护照", py: "hùzhào", icon: "mock3_10_13", sample: "检票的时候他才发现，没把护照带出来。" },
            { num: 69, word: "花", py: "huā", icon: "mock3_10_14", sample: "今天是妈妈的生日，我要把这些花送给她。" },
            { num: 70, word: "句子", py: "jùzi", icon: "mock3_10_17", sample: "李老师正在给学生们认真讲解书上的句子。" }
        ]
    }
];