// ============================================================================
// DỮ LIỆU ĐỀ THI MÔ PHỎNG HSK 3 - QUYỂN 3 BÀI 8 (3_8)
// Đường dẫn: data/mock_3_8.js
// ============================================================================

window.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};

window.HSK_MOCK_EXAMS["3_8"] = [
    {
        id: "exam_3_8_1",
        title: "Đề số 01: 今天我出院了 (Chuẩn HSK 3 - 70 câu)",
        desc: "Kiểm tra từ vựng & 4 điểm ngữ pháp Bài 8: 动词/形容词+下去, 离合词, 时量补语 (2), ……以前/以后/前/后",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_8_1", caption: "在体育馆跑步" },
                { label: "B", icon: "mock3_8_2", caption: "打羽毛球" },
                { label: "C", icon: "mock3_8_3", caption: "耳朵疼" },
                { label: "D", icon: "mock3_8_4", caption: "感冒发烧" },
                { label: "E", icon: "mock3_8_5", caption: "腿疼住院" }
            ],
            questions: [
                { num: 1, audio: "女：天中，最近怎么常看见你来体育馆？ 男：我今年胖了十多斤，每天下午都来跑一个小时步。", answer: "A", explain: "Từ khóa: 在体育馆跑步 (chạy bộ ở nhà thi đấu)." },
                { num: 2, audio: "男：昨天游完泳以后，我的耳朵一直有点儿疼。 女：是不是进水了？让医生检查一下吧。", answer: "C", explain: "Từ khóa: 耳朵一直有点儿疼 (đau tai)." },
                { num: 3, audio: "女：我下课以后常去打羽毛球，你也一起来玩吧。 男：好啊，不过我打得不怎么样，你得教教我。", answer: "B", explain: "Từ khóa: 打羽毛球 (đánh cầu lông)." },
                { num: 4, audio: "男：你怎么突然住院了？大家都很担心你。 女：我的腿疼了几个星期了，医生说需要住院做检查。", answer: "E", explain: "Từ khóa: 腿疼住院 (đau chân nằm viện)." },
                { num: 5, audio: "女：你怎么看上去这么没精神？是不是感冒发烧了？ 男：是啊，有点儿发低烧，我打算回去睡一觉。", answer: "D", explain: "Từ khóa: 感冒发烧 (cảm cúm sốt)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_8_6", caption: "医生开药" },
                { label: "B", icon: "mock3_8_7", caption: "饭后吃药" },
                { label: "C", icon: "mock3_8_8", caption: "朋友来医院探望" },
                { label: "D", icon: "mock3_8_9", caption: "今天出院了" },
                { label: "E", icon: "mock3_8_10", caption: "在病房休息" }
            ],
            questions: [
                { num: 6, audio: "男：太好了，今天我终于出院了！ 女：太棒了，回家以后你还要多注意休息。", answer: "D", explain: "Từ khóa: 今天出院了 (hôm nay xuất viện)." },
                { num: 7, audio: "女：出院前，医生给我开了几种药，还告诉了我吃药的方法。 男：这些药每天吃几次？", answer: "A", explain: "Từ khóa: 医生开药 (bác sĩ kê đơn thuốc)." },
                { num: 8, audio: "男：医生说这几种药每天吃三次，都要在饭后吃。 女：记住了，千万别忘了。", answer: "B", explain: "Từ khóa: 饭后吃药 (uống thuốc sau bữa ăn)." },
                { num: 9, audio: "女：安妮专门买水果来医院看望病人。 男：有人来看我，我心里开心多了。", answer: "C", explain: "Từ khóa: 来医院探望病人 (tới bệnh viện thăm người bệnh)." },
                { num: 10, audio: "男：医生说除了吃药以外，最重要的是多休息。 女：那你快躺下好好休息吧。", answer: "E", explain: "Từ khóa: 好好休息 (nghỉ ngơi)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：陈天中，你为什么每天下午都来体育馆跑步？ 男：因为我今年胖了十多斤，不能再胖下去了。 问：陈天中为什么每天跑步？", options: ["A. 他要参加比赛", "B. 他不想再胖下去了", "C. 医生让他跑的"], answer: "B", explain: "Trần Thiên Trung không muốn tiếp tục béo lên nữa (不能再胖下去了)." },
            { num: 12, audio: "男：李文，你们的羽毛球水平太高了，我打得不怎么样。 女：没关系，我可以教你。 问：男的意思是什么？", options: ["A. 他打得非常好", "B. 他打得一般，不太好", "C. 他不喜欢打羽毛球"], answer: "B", explain: "“不怎么样” có nghĩa là bình thường, không giỏi lắm." },
            { num: 13, audio: "女：你今天看上去有点儿不舒服，是不是感冒了？ 男：昨天游完泳以后，耳朵一直有点儿疼，好像还发低烧了。 问：男的什么时候开始耳朵疼的？", options: ["A. 今天早上", "B. 昨天游完泳以后", "C. 几个星期前"], answer: "B", explain: "Bắt đầu đau tai sau khi bơi xong hôm qua (昨天游完泳以后)." },
            { num: 14, audio: "男：如果下午还发烧，我送你去医院让医生检查一下吧。 女：好，谢谢你的关心，我会注意的。 问：女的下午如果还发烧，应该怎么办？", options: ["A. 去医院看医生", "B. 去体育馆跑步", "C. 继续去游泳"], answer: "A", explain: "Chiều vẫn sốt thì phải đi bệnh viện khám bác sĩ (去看医生)." },
            { num: 15, audio: "女：你平时身体这么好，怎么突然住院了？ 男：我的腿疼了几个星期了，我上次来医院已经过去差不多两年了。 问：男的上次来医院是什么时候？", options: ["A. 几个星期前", "B. 一个月前", "C. 差不多两年前"], answer: "C", explain: "Bổ ngữ thời lượng: 已经过去差不多两年了." },
            { num: 16, audio: "男：医生给开的药应该怎么吃？ 女：有一种药每天睡前吃一次，其他几种每天吃三次，饭后吃。 问：关于吃药的方法，哪句话是对的？", options: ["A. 所有药都在睡前吃", "B. 有一种药每天睡前吃一次", "C. 饭前吃三次"], answer: "B", explain: "Có một loại thuốc uống 1 lần trước khi ngủ (每天睡前吃一次)." },
            { num: 17, audio: "女：考完试以后，你打算去哪儿玩？ 男：我想先回家休息几天，然后再和朋友一起去旅游。 问：男的考完试以后先做什么？", options: ["A. 马上去旅游", "B. 回家休息几天", "C. 去医院检查"], answer: "B", explain: "Từ ly hợp 考完试: thi xong về nhà nghỉ mấy hôm." },
            { num: 18, audio: "男：听说你和女朋友已经结婚了？ 女：是啊，我们是前年结的，已经结婚两年了。 问：他们结婚多长时间了？", options: ["A. 一年", "B. 两年", "C. 三个星期"], answer: "B", explain: "Đã kết hôn được 2 năm (已经结婚两年了)." },
            { num: 19, audio: "女：这几天天气太热了，如果再热下去就不能出门了。 男：天气预报说明天就会下雨，到时候就凉快了。 问：这几天天气怎么样？", options: ["A. 非常热", "B. 很凉快", "C. 一直在下雨"], answer: "A", explain: "Bổ ngữ xu hướng 下去: 再热下去 (tiếp tục nóng)." },
            { num: 20, audio: "男：李医生特别关心病人，每次看病都说得很清楚。 女：是啊，大家都喜欢找他看病。 问：大家对李医生的评价怎么样？", options: ["A. 态度不太好", "B. 特别关心病人", "C. 经常不在医院"], answer: "B", explain: "Bác sĩ Lý đặc biệt quan tâm người bệnh (特别关心病人)." }
        ],
        listeningP3: [
            { num: 21, audio: "女：天中，最近常看见你来体育馆跑步，你的运动习惯真不错！ 男：哪儿啊，因为我今年胖了十多斤，有点儿不健康，不能再胖下去了。 女：我下课以后常去打羽毛球，你也来玩吧。 男：你们水平太高了，我打得不怎么样。 女：没关系，我可以教你。 问：陈天中今年体重有什么变化？", options: ["A. 瘦了十斤", "B. 胖了十多斤", "C. 没变化"], answer: "B", explain: "Năm nay béo lên hơn 10 cân (胖了十多斤)." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：李文邀请陈天中下课后去做什么？", options: ["A. 去游泳", "B. 去打羽毛球", "C. 去吃晚饭"], answer: "B", explain: "Lý Văn rủ đi đánh cầu lông (打羽毛球)." },
            { num: 23, audio: "女：天中，你怎么了？看上去有点儿不舒服。 男：昨天游完泳以后，耳朵一直有点儿疼，好像还有点儿发低烧。 女：我送你去医院让医生检查一下吧。 男：不用，我先回去睡一觉，可能休息休息就好了。 女：好吧，如果下午还发烧，就一定要去看医生。 问：陈天中现在想先做什么？", options: ["A. 马上住院", "B. 回去睡一觉休息一下", "C. 去吃药"], answer: "B", explain: "Muốn về ngủ một giấc nghỉ ngơi trước (先回去睡一觉)." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：陈天中为什么会耳朵疼？", options: ["A. 昨天游完泳以后开始的", "B. 打羽毛球撞到了", "C. 睡眠不好"], answer: "A", explain: "Sau khi bơi xong hôm qua (昨天游完泳以后)." },
            { num: 25, audio: "陈天中的腿疼了几个星期了，今天突然住院做检查。好朋友安妮来医院看他，觉得他看起来一点儿也不像病人。陈天中说自己很少生病，上次来医院已经过去差不多两年了。安妮问他是不是每天跑步、游泳运动太多了，天中说还得做完检查才能知道。 问：陈天中为什么住院？", options: ["A. 发高烧", "B. 腿疼了几个星期，需要做检查", "C. 感冒了"], answer: "B", explain: "Đau chân mấy tuần nên phải nhập viện kiểm tra." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：安妮觉得陈天中腿疼可能是什么原因？", options: ["A. 运动太多了", "B. 吃药太多了", "C. 睡觉太少"], answer: "A", explain: "Annie đoán có thể do vận động quá nhiều (运动太多了)." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：安妮来看望陈天中后，他的心情怎么样？", options: ["A. 很担心", "B. 开心多了", "C. 有点儿难过"], answer: "B", explain: "Có người tới thăm nên vui hơn nhiều (开心多了)." },
            { num: 28, audio: "今天陈天中出院了。出院前，医生给他开了几种药，而且详细地告诉了他吃药的方法：有一种药需要每天睡前吃一次，其他几种每天吃三次，都要在饭后吃。除了吃药，医生还说最重要的是回家以后多休息，别太早开始运动。 问：陈天中今天有什么好消息？", options: ["A. 考完试了", "B. 出院了", "C. 买新车了"], answer: "B", explain: "Hôm nay Trần Thiên Trung xuất viện (今天出院了)." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：其他几种药应该在什么时候吃？", options: ["A. 睡前吃", "B. 饭前吃", "C. 饭后吃"], answer: "C", explain: "Các loại thuốc khác ngày uống 3 lần sau bữa ăn (饭后吃)." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：医生说回家以后最重要的是什么？", options: ["A. 多休息", "B. 多跑步", "C. 多喝咖啡"], answer: "A", explain: "Quan trọng nhất là nghỉ ngơi nhiều (最重要的是多休息)." }
        ],
        readingP1A: {
            pool: [
                "A. 谢谢关心，如果下午还发烧，我一定去看医生。",
                "B. 医生说最重要的是多休息，暂时不能运动。",
                "C. 因为我今年胖了十多斤，不能再胖下去了。",
                "D. 没关系，我下课以后常去打，我可以教你。",
                "E. 医生给我开了几种药，告诉我每天饭后吃。"
            ],
            questions: [
                { num: 31, q: "你最近怎么每天下午都来体育馆跑一个小时步？", answer: "C", explain: "Vì năm nay béo lên hơn 10 cân, không thể béo thêm nữa." },
                { num: 32, q: "你们的羽毛球水平太高了，我打得不怎么样。", answer: "D", explain: "Không sao, tôi có thể dạy bạn." },
                { num: 33, q: "你看上去有点儿不舒服，是不是感冒发烧了？", answer: "A", explain: "Cảm ơn sự quan tâm, chiều còn sốt sẽ đi khám." },
                { num: 34, q: "你今天出院了，医生有没有给你开药？", answer: "E", explain: "Bác sĩ kê cho mấy loại thuốc uống sau ăn." },
                { num: 35, q: "你的腿恢复得怎么样？明天能跟我去跑步吗？", answer: "B", explain: "Bác sĩ bảo quan trọng nhất là nghỉ ngơi, tạm thời chưa vận động được." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 我们是前年结的，已经结婚差不多两年了。",
                "B. 别担心，听医生的话好好休息，很快就会好的。",
                "C. 我先去洗个澡，然后再跟你一起去吃饭。",
                "D. 我上个月就出院了，现在身体已经完全健康了。",
                "E. 登机以前，请大家再检查一下自己的行李和护照。"
            ],
            questions: [
                { num: 36, q: "听说你前段时间腿疼住院了，现在好点儿了吗？", answer: "D", explain: "Tôi xuất viện từ tháng trước rồi, giờ khỏe hẳn." },
                { num: 37, q: "我第一次住院做检查，心里有点儿紧张和担心。", answer: "B", explain: "Đừng lo, nghe lời bác sĩ nghỉ ngơi sẽ mau khỏi." },
                { num: 38, q: "你们两个是什么时候结婚的？", answer: "A", explain: "Cưới năm kia, đã kết hôn gần 2 năm rồi." },
                { num: 39, q: "刚打完羽毛球出了一身汗，咱们现在去食堂吗？", answer: "C", explain: "Từ ly hợp 洗澡: đi tắm cái đã rồi mới đi ăn." },
                { num: 40, q: "飞机马上就要起飞了，我们还要注意什么？", answer: "E", explain: "Trước khi lên máy bay kiểm tra lại hành lý." }
            ]
        },
        readingP2A: {
            pool: ["A. 健康", "B. 突然", "C. 习惯", "D. 关心", "E. 种"],
            questions: [
                { num: 41, q: "每天早睡早起、坚持运动是一个非常好的生活（ ）。", answer: "C", explain: "Thói quen sinh hoạt tốt: 生活习惯." },
                { num: 42, q: "爷爷虽然年纪大了，但是身体一直很（ ），很少生病。", answer: "A", explain: "Cơ thể khỏe mạnh: 身体很健康." },
                { num: 43, q: "昨天晚上天气（ ）变冷，很多人都感冒发烧了。", answer: "B", explain: "Đột nhiên trở lạnh: 突然变冷." },
                { num: 44, q: "出院前，医生给我开了三（ ）不同的药。", answer: "E", explain: "Ba loại thuốc: 三种药." },
                { num: 45, q: "父母总是非常（ ）孩子的学习和身体状况。", answer: "D", explain: "Quan tâm: 关心." }
            ]
        },
        readingP2B: {
            pool: ["A. 得", "B. 注意", "C. 差不多", "D. 开心", "E. 以后"],
            questions: [
                { num: 46, q: "A: 医生说我的腿什么时候能好？<br>B: 医生说你下个星期（ ）回来再做一次检查。", answer: "A", explain: "Động từ năng nguyện 得 (děi): cần/phải quay lại kiểm tra." },
                { num: 47, q: "A: 你上次来医院看病是什么时候？<br>B: 我身体一直不错，上次来医院已经过去（ ）两年了。", answer: "C", explain: "Khoảng/gần 2 năm: 差不多两年了." },
                { num: 48, q: "A: 医生说你什么时候可以出院？<br>B: 可能两天（ ），我现在还需要再观察一下。", answer: "E", explain: "Hai ngày nữa (sau 2 ngày): 两天以后." },
                { num: 49, q: "A: 谢谢你们专门来医院看我！<br>B: 别客气，看到你精神这么好，我们也（ ）多了。", answer: "D", explain: "Vui hơn nhiều: 开心多了." },
                { num: 50, q: "A: 感冒的时候应该怎么照顾自己？<br>B: 多喝热水，多休息，还要（ ）穿暖和一点儿。", answer: "B", explain: "Chú ý: 注意." }
            ]
        },
        readingP3: [
            { num: 51, text: "陈天中今年胖了十多斤，他觉得这样有点儿不健康，不能再胖下去了，所以决定每天下午去体育馆跑一个小时步。", q: "陈天中每天下午在体育馆待多长时间？", options: ["A. 半个小时", "B. 一个小时", "C. 两个小时"], answer: "B", explain: "Chạy bộ 1 tiếng mỗi chiều (跑一个小时步)." },
            { num: 52, text: "昨天陈天中游完泳以后，耳朵一直有点儿疼，今天早上还有点儿发低烧。他打算先回去睡一觉，如果下午还发烧就去看医生。", q: "陈天中今天早上有什么症状？", options: ["A. 腿疼", "B. 耳朵疼且发低烧", "C. 肚子疼"], answer: "B", explain: "Đau tai và sốt nhẹ (耳朵疼、发低烧)." },
            { num: 53, text: "安妮去医院看望住院的陈天中。她说天中看起来一点儿也不像病人，可能是平时跑步、游泳运动太多，才导致腿疼的。", q: "安妮为什么觉得陈天中不像病人？", options: ["A. 他还能打羽毛球", "B. 他看起来精神很好", "C. 他已经出院了"], answer: "B", explain: "Trông không giống người bệnh chút nào." },
            { num: 54, text: "这本书太有意思了，我从昨天晚上开始看，一直看到今天早上，还想继续读下去，连早饭都忘了吃。", q: "说话人对这本书的态度是什么？", options: ["A. 觉得很无聊", "B. 非常喜欢，想继续读下去", "C. 已经读完了"], answer: "B", explain: "Rất thích, muốn đọc tiếp (还想继续读下去)." },
            { num: 55, text: "医生给病人开的药各有不同的吃法：白色的小药片每天睡前吃一次，另外两种药每天吃三次，而且必须在饭后吃。", q: "白色的小药片应该什么时候吃？", options: ["A. 饭前吃", "B. 饭后吃", "C. 每天睡前吃一次"], answer: "C", explain: "Uống một lần trước khi ngủ mỗi ngày (每天睡前吃一次)." },
            { num: 56, text: "我们大学上个月已经放假了，放假以后同学们有的回家看父母，有的去各地旅游，还有的留在学校准备下学期的考试。", q: "他们学校什么时候放假的？", options: ["A. 这个星期", "B. 上个月", "C. 下个月"], answer: "B", explain: "Đã nghỉ lễ từ tháng trước (上个月已经放假了)." },
            { num: 57, text: "很多人觉得生病了只要吃药就能好，其实医生常说，除了按时吃药以外，更重要的是保持良好的生活习惯和多休息。特别是住院的病人，出院以后身体还比较虚弱，千万不能马上做剧烈运动，必须按照医生的方法慢慢恢复。", q: "根据这段话，病人出院以后应该注意什么？", options: ["A. 马上每天跑步一小时", "B. 多休息，不能马上剧烈运动", "C. 不用再吃药了"], answer: "B", explain: "Nghỉ ngơi nhiều, không vận động mạnh ngay sau xuất viện." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "医生认为生病时除了吃药，更重要的是什么？", options: ["A. 好习惯和多休息", "B. 多喝咖啡", "C. 每天去医院"], answer: "A", explain: "Thói quen sinh hoạt tốt và nghỉ ngơi nhiều." },
            { num: 59, text: "王老师非常关心学生。上周班里的留学生大卫突然发高烧住院了，王老师下课以后立刻买水果去医院看他，还帮他联系医生、拿药。大卫感动极了，他说王老师就像自己的亲人一样，有老师和同学的关心，他开心多了，病也好得特别快。", q: "王老师为什么去医院？", options: ["A. 自己腿疼做检查", "B. 去看望发高烧住院的大卫", "C. 去拿体检报告"], answer: "B", explain: "Đi thăm lưu học sinh David bị sốt cao nhập viện." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "大卫住院后心情怎么样？", options: ["A. 一直很难过", "B. 因为有人关心，开心多了", "C. 非常生气"], answer: "B", explain: "Nhờ có thầy giáo và bạn bè quan tâm nên vui hơn nhiều." }
        ],
        writingP1: [
            { num: 61, before: "我每天下午都去学校的体（", py: "yù", after: "）馆锻炼身体。", answer: "育", explain: "体育馆 (tǐyùguǎn)." },
            { num: 62, before: "今天天气太冷了，我好像有点儿感（", py: "mào", after: "）了。", answer: "冒", explain: "感冒 (gǎnmào)." },
            { num: 63, before: "你突然住院，大家都很担（", py: "xīn", after: "）你。", answer: "心", explain: "担心 (dānxīn)." },
            { num: 64, before: "医生说我的腿没事，明天就可以出（", py: "yuàn", after: "）了。", answer: "院", explain: "出院 (chūyuàn)." },
            { num: 65, before: "医生的话我都记在（", py: "xīn", after: "）里了，一定多注意休息。", answer: "心", explain: "心里 (xīnlǐ)." }
        ],
        writingP2: [
            { num: 66, word: "羽毛球", py: "yǔmáoqiú", icon: "mock3_8_2", sample: "李文下课以后常去体育馆打羽毛球。" },
            { num: 67, word: "发烧", py: "fāshāo", icon: "mock3_8_4", sample: "他感冒发烧了，必须去医院看医生。" },
            { num: 68, word: "病人", py: "bìngrén", icon: "mock3_8_8", sample: "安妮买了很多水果去医院看望病人。" },
            { num: 69, word: "方法", py: "fāngfǎ", icon: "mock3_8_6", sample: "出院前，医生详细地告诉了他吃药的方法。" },
            { num: 70, word: "出院", py: "chūyuàn", icon: "mock3_8_9", sample: "他的腿好多了，今天终于可以出院了。" }
        ]
    },
    {
        id: "exam_3_8_2",
        title: "Đề số 02: 今天我出院了 (Luyện tập mở rộng - 70 câu)",
        desc: "Đề luyện tập tổng hợp củng cố phản xạ từ vựng y tế, thói quen sức khỏe và 4 điểm ngữ pháp Bài 8.",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_8_11", caption: "爷爷量体温发低烧" },
                { label: "B", icon: "mock3_8_12", caption: "拄拐杖腿受伤" },
                { label: "C", icon: "mock3_8_13", caption: "睡前吃一次药" },
                { label: "D", icon: "mock3_8_14", caption: "洗完澡去吃饭" },
                { label: "E", icon: "mock3_8_15", caption: "登机前检查行李" }
            ],
            questions: [
                { num: 1, audio: "女：爷爷昨天晚上发低烧了，今天咱们带他去医院检查一下吧。 男：好的，我马上去开车。", answer: "A", explain: "Từ khóa: 爷爷发低烧 (ông nội sốt nhẹ)." },
                { num: 2, audio: "男：你的腿可以走路了，但是医生说还不能运动。 女：我知道了，我会注意保护腿的。", answer: "B", explain: "Từ khóa: 腿受伤走路 (chân bị thương tập đi)." },
                { num: 3, audio: "女：这种药每天只需要在睡前吃一次，千万别吃多了。 男：好的，我都记在心里了。", answer: "C", explain: "Từ khóa: 睡前吃一次药 (uống thuốc trước khi ngủ)." },
                { num: 4, audio: "男：天气太热了，我刚运动完，想先洗个澡再去吃饭。 女：行，我在楼下等你。", answer: "D", explain: "Từ ly hợp 洗澡: 先洗个澡再去吃饭." },
                { num: 5, audio: "女：登机以前，请大家检查好自己的行李，别落东西。 男：知道了，谢谢提醒。", answer: "E", explain: "Từ khóa: 登机前检查行李 (kiểm tra hành lý trước khi lên máy bay)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_8_16", caption: "游完泳不舒服" },
                { label: "B", icon: "mock3_8_17", caption: "肥胖不健康" },
                { label: "C", icon: "mock3_8_18", caption: "开心的婚礼" },
                { label: "D", icon: "mock3_8_19", caption: "考完试去旅游" },
                { label: "E", icon: "mock3_8_20", caption: "老人坚持早锻炼" }
            ],
            questions: [
                { num: 6, audio: "男：您看起来真年轻，有什么健康的好方法吗？ 女：我每天早上都坚持锻炼一个小时。", answer: "E", explain: "Từ khóa: 坚持早锻炼 (kiên trì tập thể dục buổi sáng)." },
                { num: 7, audio: "女：他最近吃得太多，也不运动，胖了二十多斤。 男：太胖了对身体不健康，得减肥了。", answer: "B", explain: "Từ khóa: 胖了不健康 (béo không tốt cho sức khỏe)." },
                { num: 8, audio: "男：小张下个月就要跟女朋友结婚了，他们开心极了。 女：真替他们高兴！", answer: "C", explain: "Từ ly hợp 结婚: 跟女朋友结婚." },
                { num: 9, audio: "女：考完试以后，我打算和好朋友一起去海边旅游。 男：祝你们玩得开心！", answer: "D", explain: "Từ ly hợp 考试: 考完试以后去旅游." },
                { num: 10, audio: "男：夏天游泳虽然凉快，但是游完泳一定要注意擦干耳朵。 女：是啊，不然容易不舒服。", answer: "A", explain: "Từ ly hợp 游泳: 游完泳擦干耳朵." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：刘医生，您下个星期天天都来医院吗？ 男：我下个星期一不来，其他时间都在。 问：刘医生下个星期什么时候不在医院？", options: ["A. 星期一", "B. 星期三", "C. 星期五"], answer: "A", explain: "Thứ Hai tuần sau không đến (下个星期一不来)." },
            { num: 12, audio: "男：你的耳朵疼了多长时间了？ 女：有时候疼，有时候不疼，差不多一个月吧。 问：女的耳朵疼了多久？", options: ["A. 两天", "B. 一个星期", "C. 差不多一个月"], answer: "C", explain: "Khoảng một tháng (差不多一个月)." },
            { num: 13, audio: "女：现在她很喜欢汉语，学习非常努力。 男：是啊，她还打算一直学下去，将来去中国留学呢。 问：女的同学打算怎么做？", options: ["A. 不学汉语了", "B. 一直学下去", "C. 换一个专业"], answer: "B", explain: "Bổ ngữ xu hướng 下去: 一直学下去 (tiếp tục học)." },
            { num: 14, audio: "男：你来中国多长时间了？汉语说得这么流利！ 女：我来中国已经两年多了，交了很多中国朋友。 问：女的来中国多久了？", options: ["A. 两年多", "B. 两个月", "C. 两个星期"], answer: "A", explain: "Bổ ngữ thời lượng: 来中国已经两年多了." },
            { num: 15, audio: "女：学校什么时候放假？咱们一起去看电影吧。 男：学校已经放假三天了，我昨天就回到老家了。 问：学校放假了吗？", options: ["A. 还没放假", "B. 已经放假三天了", "C. 下个月放假"], answer: "B", explain: "Trường đã nghỉ lễ 3 ngày rồi (已经放假三天了)." },
            { num: 16, audio: "男：你每天早上都锻炼吗？ 女：以前不常锻炼，最近为了健康，我开始习惯每天跑步了。 问：女的最近有什么新习惯？", options: ["A. 每天喝咖啡", "B. 每天跑步", "C. 每天熬夜看书"], answer: "B", explain: "Tập thói quen chạy bộ mỗi ngày (习惯每天跑步了)." },
            { num: 17, audio: "女：我不想在这里住下去了，房间太小，而且离公司太远。 男：那下个星期我陪你一起去找新房子吧。 问：女的为什么想搬家？", options: ["A. 房租太贵", "B. 房间小且离公司远", "C. 邻居太吵"], answer: "B", explain: "Không muốn tiếp tục ở đây nữa vì phòng nhỏ và xa công ty." },
            { num: 18, audio: "男：那次去上海旅游玩得开心极了！ 女：是啊，虽然已经过去半年了，但我还常常想起那次旅行。 问：他们去上海旅游是什么时候的事？", options: ["A. 半年前", "B. 上个星期", "C. 昨天"], answer: "A", explain: "Đã qua nửa năm rồi (已经过去半年了)." },
            { num: 19, audio: "女：医生，这些药我吃完了还需要再来买吗？ 男：如果你的病好了，就不用再吃药了，多注意休息就行。 问：医生是什么意思？", options: ["A. 病好了就不用再吃药", "B. 必须一直吃一年", "C. 每天要吃五次"], answer: "A", explain: "Khỏi bệnh thì không cần uống thuốc nữa." },
            { num: 20, audio: "男：昨天晚上你怎么突然头疼、发烧了？ 女：可能白天吹风感冒了，吃完药睡了一觉，今天好多了。 问：女的今天感觉怎么样？", options: ["A. 还是发高烧", "B. 好多了", "C. 腿开始疼了"], answer: "B", explain: "Uống thuốc ngủ một giấc, hôm nay đỡ hơn nhiều (今天好多了)." }
        ],
        listeningP3: [
            { num: 21, audio: "女：爷爷最近身体不太舒服，昨天晚上还发低烧了，如果再发烧下去，咱们得带他去医院看看。 男：别担心，爷爷平时身体很健康，经常锻炼，不会有大问题的。 女：可是他上次去医院体检已经过去一年多了，还是让医生检查一下放心。 男：有道理，那明天早上咱们就陪爷爷去医院。 问：爷爷昨天晚上怎么了？", options: ["A. 腿疼", "B. 发低烧了", "C. 耳朵疼"], answer: "B", explain: "Tối qua ông nội bị sốt nhẹ (发低烧了)." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：他们决定什么时候陪爷爷去医院？", options: ["A. 今天下午", "B. 明天早上", "C. 下个星期"], answer: "B", explain: "Sáng mai cùng ông đi bệnh viện (明天早上)." },
            { num: 23, audio: "男：张阿姨，您看起来真年轻，一点儿也不像六十多岁的人，有什么健康的好方法吗？ 女：哪有什么特别的方法，我就是每天早上六点起床，去公园锻炼一个小时，已经坚持十多年了。 男：这个习惯太好了！我以后吃完早饭也要出来运动。 女：只锻炼几天没用，你一定要一直坚持下去才行。 问：张阿姨每天锻炼多长时间？", options: ["A. 半个小时", "B. 一个小时", "C. 两个小时"], answer: "B", explain: "Mỗi sáng tập 1 tiếng (锻炼一个小时)." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：张阿姨给男的提出了什么建议？", options: ["A. 每天睡前吃药", "B. 要一直坚持锻炼下去", "C. 去体育馆打羽毛球"], answer: "B", explain: "Phải kiên trì tập luyện tiếp tục (一直坚持下去)." },
            { num: 25, audio: "很多病人住院以后总是很着急，希望马上就能出院。其实，生病恢复需要一个过程，如果病还没好就急着出院，回家以后不注意休息，很容易再次生病。所以，病人一定要听医生的话，该检查的时候认真检查，出院以后也要按时吃药。 问：很多病人住院以后有什么想法？", options: ["A. 想一直住在医院", "B. 希望马上就能出院", "C. 不想吃药"], answer: "B", explain: "Hy vọng có thể xuất viện ngay (希望马上就能出院)." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：如果病还没好就出院，可能会怎么样？", options: ["A. 更容易健康", "B. 很容易再次生病", "C. 医生会表扬"], answer: "B", explain: "Rất dễ bị ốm lại (很容易再次生病)." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：这段话主要告诉病人应该怎么做？", options: ["A. 听医生的话，按时检查和吃药", "B. 每天去游泳", "C. 自己决定吃什么药"], answer: "A", explain: "Nghe lời bác sĩ, kiểm tra và uống thuốc đúng giờ." },
            { num: 28, audio: "今年夏天，李文和陈天中约定一起锻炼身体。因为天中今年胖了十多斤，不能再胖下去了。他们每天下午下课以后，先去体育馆跑半个小时步，然后再打一个小时羽毛球。两个月以后，天中瘦了八斤，不但身体更健康了，而且羽毛球水平也提高了很多！ 问：他们每天下午先做什么运动？", options: ["A. 游泳", "B. 跑步", "C. 打羽毛球"], answer: "B", explain: "Chạy bộ nửa tiếng trước rồi mới đánh cầu lông (先跑步)." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：两个月以后，陈天中瘦了多少斤？", options: ["A. 五斤", "B. 八斤", "C. 十多斤"], answer: "B", explain: "Gầy đi 8 cân (瘦了八斤)." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：坚持运动后，陈天中还有什么收获？", options: ["A. 羽毛球水平提高了很多", "B. 认识了新医生", "C. 学会了游泳"], answer: "A", explain: "Trình độ đánh cầu lông nâng cao rất nhiều." }
        ],
        readingP1A: {
            pool: [
                "A. 医生说明天，很多病人等着住院呢，不能再住下去了。",
                "B. 放心吧，我会记住的，一定按时饭后吃药。",
                "C. 别担心，我已经吃过药了，休息一晚就好了。",
                "D. 差不多两年了，我平时身体一直很健康。",
                "E. 每天早上坚持跑步，保持良好的生活习惯。"
            ],
            questions: [
                { num: 31, q: "医生说你什么时候可以出院？我去医院接你。", answer: "A", explain: "Bác sĩ bảo ngày mai xuất viện, nhiều bệnh nhân đang chờ." },
                { num: 32, q: "你要记住医生的话，出院以后要多休息。", answer: "B", explain: "Yên tâm, tôi sẽ nhớ và uống thuốc sau ăn đúng giờ." },
                { num: 33, q: "你上次来医院看病已经过去多长时间了？", answer: "D", explain: "Gần 2 năm rồi, bình thường tôi rất khỏe." },
                { num: 34, q: "你看上去脸色不太好，是不是感冒发烧了？", answer: "C", explain: "Đừng lo, tôi uống thuốc rồi, nghỉ một đêm là khỏi." },
                { num: 35, q: "你平时有什么保持健康的好方法？", answer: "E", explain: "Kiên trì chạy bộ mỗi sáng, giữ thói quen tốt." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 可能两天以后，我还需要再做几个血液检查。",
                "B. 去年夏天结的，他们已经结婚一年多了。",
                "C. 我下个星期一不来，其他时间都在医院。",
                "D. 是啊，已经过去三个多星期了，时间过得真快！",
                "E. 我想先洗个澡，然后再和你一起去体育馆。"
            ],
            questions: [
                { num: 36, q: "刘医生，您下个星期哪几天在医院门诊？", answer: "C", explain: "Thứ Hai tuần sau không đến, thời gian khác đều có mặt." },
                { num: 37, q: "你什么时候能出院回家？", answer: "A", explain: "Khoảng 2 ngày nữa, còn cần làm vài xét nghiệm." },
                { num: 38, q: "咱们大学开学已经三个多星期了吧？", answer: "D", explain: "Đúng vậy, đã qua hơn 3 tuần rồi." },
                { num: 39, q: "小王和他女朋友是什么时候结婚的？", answer: "B", explain: "Cưới mùa hè năm ngoái, đã kết hôn hơn 1 năm." },
                { num: 40, q: "刚打完球出了一身汗，咱们现在就去吃饭吗？", answer: "E", explain: "Tôi muốn tắm trước rồi mới đi cùng bạn." }
            ]
        },
        readingP2A: {
            pool: ["A. 突然", "B. 病人", "C. 方法", "D. 腿", "E. 常"],
            questions: [
                { num: 41, q: "我下课以后（ ）去体育馆和同学们一起打羽毛球。", answer: "E", explain: "Thường xuyên: 常." },
                { num: 42, q: "昨天踢足球的时候不小心摔了一跤，现在（ ）还有点儿疼。", answer: "D", explain: "Đau chân: 腿疼." },
                { num: 43, q: "医院里每天都有很多（ ）排队等着看医生。", answer: "B", explain: "Bệnh nhân: 病人." },
                { num: 44, q: "今天下午天气（ ）下起大雨，很多人都没带伞。", answer: "A", explain: "Đột nhiên đổ mưa: 突然下起大雨." },
                { num: 45, q: "学习汉语最重要的是找到适合自己的学习（ ）。", answer: "C", explain: "Phương pháp học tập: 学习方法." }
            ]
        },
        readingP2B: {
            pool: ["A. 低", "B. 习惯", "C. 得", "D. 种", "E. 其他"],
            questions: [
                { num: 46, q: "A: 你量体温了吗？烧得厉害吗？<br>B: 量了，三十七度五，只是有点儿发（ ）烧。", answer: "A", explain: "Sốt nhẹ: 发低烧." },
                { num: 47, q: "A: 感冒的时候能吃这（ ）药吗？<br>B: 最好先问一下医生，别自己乱吃药。", answer: "D", explain: "Loại thuốc này: 这种药." },
                { num: 48, q: "A: 明天早上八点有课，你起得来吗？<br>B: 没问题，我已经（ ）每天六点半起床了。", answer: "B", explain: "Đã quen với việc dậy lúc 6h30: 已经习惯." },
                { num: 49, q: "A: 医生说我的病什么时候能完全好？<br>B: 医生说你（ ）按时吃药，还要多注意休息。", answer: "C", explain: "Cần/phải uống thuốc đúng giờ: 得按时吃药." },
                { num: 50, q: "A: 你们班除了大卫以外，（ ）同学都去爬山了吗？<br>B: 都去了，只有大卫因为感冒没去。", answer: "E", explain: "Các bạn học khác: 其他同学." }
            ]
        },
        readingP3: [
            { num: 51, text: "最近陈天中每天下午都去体育馆跑步，每次跑一个小时。因为他今年胖了十多斤，觉得太胖不健康，决定不能再胖下去了。", q: "陈天中现在对自己的体重有什么看法？", options: ["A. 觉得太瘦了", "B. 觉得有点儿胖，不够健康", "C. 非常满意"], answer: "B", explain: "Cảm thấy béo lên hơn 10 cân là không khỏe mạnh." },
            { num: 52, text: "昨天游完泳以后，我的耳朵一直有点儿疼，晚上还有点儿发低烧。朋友劝我如果今天下午还发烧，就一定要去医院让医生检查一下。", q: "朋友建议“我”下午还发烧的话怎么办？", options: ["A. 继续去游泳", "B. 去医院找医生检查", "C. 在家多吃西瓜"], answer: "B", explain: "Khuyên đi bệnh viện cho bác sĩ kiểm tra." },
            { num: 53, text: "王医生对每一位病人都非常关心。每次病人出院前，他都会把吃药的方法清清楚楚地写在纸上，提醒病人睡前和饭后分别吃哪种药。", q: "王医生在病人出院前会做什么？", options: ["A. 送病人回家", "B. 把吃药的方法写清楚提醒病人", "C. 陪病人打羽毛球"], answer: "B", explain: "Viết rõ cách uống thuốc lên giấy để nhắc bệnh nhân." },
            { num: 54, text: "我和弟弟都是体育迷，我最喜欢打羽毛球，弟弟最喜欢踢足球。每个周末我们都会去学校体育馆运动两个小时，出完汗再回家洗澡休息。", q: "他们周末去体育馆运动多长时间？", options: ["A. 一个小时", "B. 两个小时", "C. 三个小时"], answer: "B", explain: "Vận động 2 tiếng đồng hồ (运动两个小时)." },
            { num: 55, text: "李文前年去北京工作，到现在已经过去差不多两年了。虽然工作很忙，但他一直保持着每天早睡早起、坚持锻炼的好习惯。", q: "李文去北京工作多长时间了？", options: ["A. 差不多两年了", "B. 刚刚两个月", "C. 两年以后"], answer: "A", explain: "Đã qua gần 2 năm rồi (已经过去差不多两年了)." },
            { num: 56, text: "考完试以后，学校就要放假了。同学们都开心极了，大家有的买了回家的火车票，有的决定留下来一起学做中国菜。", q: "同学们为什么这么开心？", options: ["A. 因为要放假了", "B. 因为发奖学金了", "C. 因为不用考试了"], answer: "A", explain: "Vì thi xong sắp được nghỉ lễ (考完试以后，学校就要放假了)." },
            { num: 57, text: "很多人在生病的时候喜欢自己去药店买药，其实这样做有时候并不安全。不同的病需要吃不同的药，有的药适合饭前吃，有的药必须在饭后吃，还有的药睡前吃效果最好。所以，身体不舒服的时候，最好先去看医生，按照医生开的方法吃药。", q: "为什么生病时最好先去看医生？", options: ["A. 药店的药太贵", "B. 不同的病和药有不同的吃法，听医生的更安全", "C. 医生会免费送药"], answer: "B", explain: "Mỗi bệnh và thuốc có cách dùng khác nhau, nghe bác sĩ an toàn hơn." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "这段话主要讲的是什么？", options: ["A. 怎么锻炼身体", "B. 生病后应该科学、安全地看病吃药", "C. 什么时候应该住院"], answer: "B", explain: "Nên đi khám và uống thuốc an toàn, khoa học khi bị bệnh." },
            { num: 59, text: "张爷爷今年七十岁了，他上次去医院看病已经过去三年多了。很多人问他有什么保持健康的好方法，张爷爷笑着说：“其实很简单，第一是每天坚持锻炼一个小时，第二是吃饭不要吃太饱，第三是心里不要总担心这担心那，每天开开心心的。”", q: "张爷爷上次去医院是什么时候？", options: ["A. 三个月前", "B. 三年多前", "C. 昨天晚上"], answer: "B", explain: "Đã qua hơn 3 năm rồi (已经过去三年多了)." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "根据张爷爷的话，哪一项不是他保持健康的方法？", options: ["A. 每天坚持锻炼", "B. 每天睡前吃三种药", "C. 保持心情开心，不乱担心"], answer: "B", explain: "Ông không uống thuốc mỗi tối mà duy trì tập thể dục và tinh thần vui vẻ." }
        ],
        writingP1: [
            { num: 61, before: "他今年胖了十多斤，不能再（", py: "pàng", after: "）下去了。", answer: "胖", explain: "胖 (pàng)." },
            { num: 62, before: "昨天游完泳以后，我的（", py: "ěr", after: "）朵一直有点儿疼。", answer: "耳", explain: "耳朵 (ěrduo)." },
            { num: 63, before: "谢谢你的（", py: "guān", after: "）心，我现在感觉好多了。", answer: "关", explain: "关心 (guānxīn)." },
            { num: 64, before: "出院前，医生给我（", py: "kāi", after: "）了几种饭后吃的药。", answer: "开", explain: "开药 (kāi yào)." },
            { num: 65, before: "你下个星期（", py: "děi", after: "）回医院再做一次检查。", answer: "得", explain: "得 (děi)." }
        ],
        writingP2: [
            { num: 66, word: "习惯", py: "xíguàn", icon: "mock3_8_20", sample: "爷爷每天早上坚持锻炼的习惯真不错。" },
            { num: 67, word: "耳朵", py: "ěrduo", icon: "mock3_8_16", sample: "昨天游完泳以后，他的耳朵一直有点儿疼。" },
            { num: 68, word: "担心", py: "dānxīn", icon: "mock3_8_12", sample: "他的腿受伤住院了，朋友们都很担心他。" },
            { num: 69, word: "以后", py: "yǐhòu", icon: "mock3_8_19", sample: "考完试以后，我们打算一起去海边旅游。" },
            { num: 70, word: "健康", py: "jiànkāng", icon: "mock3_8_17", sample: "吃得太多又不运动，对身体很不健康。" }
        ]
    }
];