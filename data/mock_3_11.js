// ============================================================================
// DỮ LIỆU ĐỀ THI MÔ PHỎNG HSK 3 - QUYỂN 3 BÀI 11 (3_11)
// Đường dẫn: data/mock_3_11.js
// ============================================================================

window.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};

window.HSK_MOCK_EXAMS["3_11"] = [
    {
        id: "exam_3_11_1",
        title: "Đề số 01: 看来我没办法解决这个问题 (Chuẩn HSK 3 - 70 câu)",
        desc: "Kiểm tra từ vựng & 4 điểm ngữ pháp Bài 11: 还是 vs 或者, 固定短语“看来”, “把”字句(3), 对……来说",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_11_1", caption: "在第一会议室开会" },
                { label: "B", icon: "mock3_11_2", caption: "发会议邮件" },
                { label: "C", icon: "mock3_11_3", caption: "笔记本电脑连线" },
                { label: "D", icon: "mock3_11_4", caption: "听不见声音" },
                { label: "E", icon: "mock3_11_5", caption: "找别人帮忙解决" }
            ],
            questions: [
                { num: 1, audio: "男：后天上午十点，会议地点换到第一会议室开会。 女：好的，我记下了。", answer: "A", explain: "Từ khóa: 第一会议室开会 (họp ở phòng họp số 1)." },
                { num: 2, audio: "女：会议时间和地点换了，你打算怎么通知大家？ 男：我正要给大家发邮件呢。", answer: "B", explain: "Từ khóa: 给大家发邮件 (gửi email thông báo)." },
                { num: 3, audio: "男：咱们早点儿去会议室，你帮我把笔记本电脑接好吧。 女：没问题，我马上过去。", answer: "C", explain: "Câu chữ 把: 把笔记本电脑接好 (kết nối máy tính xách tay)." },
                { num: 4, audio: "女：电脑接好了，但是开机以后听不见声音，怎么回事？ 男：我检查一下哪里出问题了。", answer: "D", explain: "Từ khóa: 听不见声音 (không nghe thấy âm thanh)." },
                { num: 5, audio: "男：看来我没办法解决这个问题，只能找别人来帮帮忙了。 女：好，我去叫技术同事。", answer: "E", explain: "Từ khóa: 找别人帮忙 (nhờ người khác giúp đỡ)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_11_6", caption: "请假" },
                { label: "B", icon: "mock3_11_7", caption: "休假旅游" },
                { label: "C", icon: "mock3_11_8", caption: "把工作做完" },
                { label: "D", icon: "mock3_11_9", caption: "写日记" },
                { label: "E", icon: "mock3_11_10", caption: "一家人在一起生活" }
            ],
            questions: [
                { num: 6, audio: "男：老张今天怎么没来上班？ 女：他说家里有点儿事，所以请假了。", answer: "A", explain: "Từ khóa: 家里有事请假 (xin nghỉ phép vì việc nhà)." },
                { num: 7, audio: "女：最近好几个同事都休假去外地玩了。 男：是啊，他们休假回来了。", answer: "B", explain: "Từ khóa: 同事休假 (đồng nghiệp nghỉ phép)." },
                { num: 8, audio: "男：吃完午饭，我跟您一起把这些工作做完吧。 女：太好了，谢谢你。", answer: "C", explain: "Câu chữ 把 (3): 把这些工作做完 (làm xong chỗ công việc này)." },
                { num: 9, audio: "女：王一雪晚上在家里写日记，写她最近对工作的想法。 男：写日记是个好习惯。", answer: "D", explain: "Từ khóa: 在家里写日记 (viết nhật ký ở nhà)." },
                { num: 10, audio: "男：对王一雪来说，生活也很重要，她不愿意离开家人去别的城市工作。 女：家人在一起最温暖。", answer: "E", explain: "Từ khóa: 家人在一起生活 (sống cùng gia đình)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：同乐，会议下午几点开始？ 男：今天下午经理不在，不开会了，改到后天上午十点。 问：今天下午为什么不开会？", options: ["A. 因为今天下午经理不在", "B. 因为会议室坏了", "C. 因为大家休假了"], answer: "A", explain: "Chiều nay giám đốc không có mặt nên không họp (今天下午经理不在，不开会了)." },
            { num: 12, audio: "男：开会的时候，我们用会议室的电脑还是自己的笔记本电脑？ 女：会议室的电脑或者自己的电脑都可以。 问：开会时可以用什么电脑？", options: ["A. 只能用会议室的电脑", "B. 会议室的电脑或自己的笔记本电脑都可以", "C. 只能用自己的电脑"], answer: "B", explain: "Dùng máy của phòng họp hoặc laptop cá nhân đều được." },
            { num: 13, audio: "女：电脑接好了吗？ 男：已经接好了，您开机看看有没有问题。现在什么都看不见。 问：开机以后，电脑有什么问题？", options: ["A. 声音太小", "B. 什么都看不见", "C. 没电了"], answer: "B", explain: "Bật máy lên thì không nhìn thấy gì cả (现在什么都看不见)." },
            { num: 14, audio: "男：现在听得见声音了吗？ 女：听得见声音，但是声音有点儿小，听不清楚。 问：现在的声音怎么样？", options: ["A. 声音太大", "B. 声音有点儿小，听不清楚", "C. 根本听不见"], answer: "B", explain: "Nghe thấy nhưng hơi nhỏ, nghe không rõ (声音有点儿小，听不清楚)." },
            { num: 15, audio: "女：电梯坏了，咱们怎么上六楼？ 男：这么高的楼，看来咱们只能走上去了。 问：男的意思是什么？", options: ["A. 只能走上去", "B. 等电梯修好", "C. 今天不上去"], answer: "A", explain: "Cấu trúc 看来 + 结论: xem ra chỉ có thể đi bộ lên." },
            { num: 16, audio: "男：老张没来，好几个同事也休假了，这么多工作我怕干不完。 女：别着急，经理还没回来呢，下周才能开会。 问：女的为什么说不着急？", options: ["A. 因为工作很少", "B. 因为经理还没回来，下周才开会", "C. 因为老张来了"], answer: "B", explain: "Giám đốc chưa về, tuần sau mới họp nên không cần vội." },
            { num: 17, audio: "女：吃完饭，我跟您一起把这些工作做完。 男：你先去吃，我想再干一会儿。 问：男的现在想做什么？", options: ["A. 马上吃饭", "B. 再干一会儿活", "C. 去请假"], answer: "B", explain: "Muốn làm thêm một lát nữa (我想再干一会儿)." },
            { num: 18, audio: "男：最近有不少同事去上海工作了，你愿意去吗？ 女：虽然去上海可能会有更好的机会，但是我不愿意离开家人。 问：女的为什么不愿意去上海工作？", options: ["A. 上海没有机会", "B. 她不愿意离开家人", "C. 她不喜欢上海的天气"], answer: "B", explain: "Không muốn rời xa gia đình (不愿意离开家人)." },
            { num: 19, audio: "女：对孩子来说，玩也是一种学习。 男：你说得对，玩的时候也能学到很多东西。 问：说话人认为对孩子来说，玩是什么？", options: ["A. 浪费时间", "B. 也是一种学习", "C. 不重要"], answer: "B", explain: "Cấu trúc 对……来说: đối với trẻ nhỏ, chơi cũng là một cách học." },
            { num: 20, audio: "男：我们今天去、明天去还是后天去？ 女：后天吧，我明天有事。 问：他们打算什么时候去？", options: ["A. 今天", "B. 明天", "C. 后天"], answer: "C", explain: "Chọn 后天 (ngày kia)." }
        ],
        listeningP3: [
            { num: 21, audio: "女：会议下午几点开始？ 男：今天下午经理不在，不开会了。 女：那什么时候开会？ 男：后天上午十点，会议地点换到第一会议室。我正要给大家发邮件。 女：开会的时候，我们用会议室的电脑还是自己的笔记本电脑？ 男：会议室的电脑或者自己的电脑都可以。 女：那到时候咱们早点儿过去，你帮我把电脑接好吧。 问：会议改到什么时候开始？", options: ["A. 今天下午", "B. 后天上午十点", "C. 明天上午"], answer: "B", explain: "Đổi sang 10 giờ sáng ngày kia (后天上午十点)." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：女的让男的早点儿过去帮她做什么？", options: ["A. 打扫会议室", "B. 把电脑接好", "C. 发邮件"], answer: "B", explain: "Giúp kết nối máy tính (帮我把电脑接好吧)." },
            { num: 23, audio: "女：电脑接好了吗？ 男：已经接好了，您开机看看有没有问题。 女：现在什么都看不见。 男：我检查一下哪里出问题了……您再试一下。 女：看见了，但是听不见声音。 男：现在呢？ 女：听得见声音，但是声音有点儿小，听不清楚。 男：看来我没办法解决这个问题，只能找别人来帮帮忙了。 问：最后男的决定怎么办？", options: ["A. 自己再修一修", "B. 找别人来帮忙", "C. 不用电脑了"], answer: "B", explain: "Xem ra không giải quyết được, chỉ có thể nhờ người khác giúp." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：第二次试的时候，电脑出现了什么问题？", options: ["A. 什么都看不见", "B. 听不见声音", "C. 突然关机了"], answer: "B", explain: "Nhìn thấy hình nhưng không nghe thấy tiếng (看见了，但是听不见声音)." },
            { num: 25, audio: "女：同乐，你看见老张了吗？ 男：老张没来。他说家里有点儿事，所以请假了。 女：好几个同事都休假了，开会前这么多工作我怕干不完。 男：十二点多了，咱们先去吃饭吧。吃完饭，我跟您一起把这些工作做完。 女：你先去吃，我想再干一会儿。明天开会前要发到公司的邮箱里。 男：您没看到邮件吗？经理还没回来呢，下周才能开会。 女：那不着急了。走，吃饭去。 问：老张今天为什么没来？", options: ["A. 休假去旅游了", "B. 家里有点儿事，请假了", "C. 生病住院了"], answer: "B", explain: "Nhà có chút việc nên xin nghỉ phép (家里有点儿事，所以请假了)." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：女的后来为什么说不着急了？", options: ["A. 因为工作做完了", "B. 因为经理还没回来，下周才开会", "C. 因为老张来了"], answer: "B", explain: "Giám đốc chưa về, tuần sau mới họp nên không vội nữa." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：最后两人一起去做什么了？", options: ["A. 去吃饭", "B. 去开会", "C. 去发邮件"], answer: "A", explain: "Cùng nhau đi ăn cơm (走，吃饭去)." },
            { num: 28, audio: "前几天，上海的同事来北京了。一起吃饭时，他们跟我说最近有不少同事去上海工作了，问我愿意不愿意也去上海。我是这样想的：现在丈夫和孩子都在北京，刘明的工作很忙，小雪和小明也还小，我去别的城市工作就要离开他们。虽然去上海可能会有更好的机会，但是对我来说，生活也很重要，我不愿意为工作或学习离开家人。 问：上海的同事问说话人什么？", options: ["A. 愿不愿意去上海工作", "B. 北京的天气怎么样", "C. 什么时候休假"], answer: "A", explain: "Hỏi có sẵn lòng sang Thượng Hải làm việc không (问我愿意不愿意也去上海)." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：说话人认为去上海工作可能有什么好处？", options: ["A. 房子更便宜", "B. 可能会有更好的机会", "C. 离家更近"], answer: "B", explain: "Có thể có cơ hội tốt hơn (可能会有更好的机会)." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：对说话人来说，什么也很重要，她不愿意离开家人？", options: ["A. 比赛", "B. 生活", "C. 运动"], answer: "B", explain: "Cuộc sống cũng rất quan trọng (对我来说，生活也很重要)." }
        ],
        readingP1A: {
            pool: [
                "A. 会议室的电脑或者自己的笔记本电脑都可以。",
                "B. 看来我没办法解决这个问题，只能找别人来帮忙了。",
                "C. 老张没来，他说家里有点儿事，请假了。",
                "D. 后天上午十点，地点换到第一会议室。",
                "E. 经理还没回来呢，下周才能开会。"
            ],
            questions: [
                { num: 31, q: "那什么时候开会？在哪儿开？", answer: "D", explain: "10 giờ sáng ngày kia, đổi địa điểm sang phòng họp số 1." },
                { num: 32, q: "开会时我们用会议室的电脑还是自己的电脑？", answer: "A", explain: "Dùng máy phòng họp hoặc máy cá nhân đều được." },
                { num: 33, q: "声音还是有点儿小，听不清楚，怎么办？", answer: "B", explain: "Xem ra không giải quyết được, chỉ còn cách nhờ người khác." },
                { num: 34, q: "同乐，你看见老张了吗？他今天怎么没来？", answer: "C", explain: "Lão Trương không đến, nhà có việc nên xin nghỉ phép." },
                { num: 35, q: "这些材料明天开会前必须发吗？", answer: "E", explain: "Giám đốc chưa về, tuần sau mới họp được." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 吃完饭，我跟您一起把这些工作做完。",
                "B. 没问题，你可以坐地铁或者打车去。",
                "C. 对我来说，生活也很重要，我不愿意离开家人。",
                "D. 这么晚了，看来他今天不会来了。",
                "E. 在老师的帮助下，我的成绩提高得很快。"
            ],
            questions: [
                { num: 36, q: "开会前这么多工作，我一个人怕干不完。", answer: "A", explain: "Ăn cơm xong tôi sẽ cùng cô làm xong số việc này." },
                { num: 37, q: "去上海有更好的机会，你为什么不愿意去？", answer: "C", explain: "Với tôi cuộc sống cũng quan trọng, không muốn xa gia đình." },
                { num: 38, q: "已经晚上十一点了，他怎么还没到？", answer: "D", explain: "Muộn thế này rồi, xem ra hôm nay anh ấy không tới đâu." },
                { num: 39, q: "去学校怎么走比较方便？", answer: "B", explain: "Không sao, bạn có thể đi tàu điện ngầm hoặc bắt taxi." },
                { num: 40, q: "你的数学成绩怎么提高得这么快？", answer: "E", explain: "Dưới sự giúp đỡ của thầy cô, thành tích tăng rất nhanh." }
            ]
        },
        readingP2A: {
            pool: ["A. 经理", "B. 笔记本电脑", "C. 休假", "D. 办法", "E. 解决"],
            questions: [
                { num: 41, q: "今天下午（ ）不在，所以会议改到后天上午。", answer: "A", explain: "Giám đốc: 经理." },
                { num: 42, q: "我每天上班都带着自己的（ ），用起来很方便。", answer: "B", explain: "Máy tính xách tay: 笔记本电脑." },
                { num: 43, q: "这个电脑问题太难了，我实在想不出什么好（ ）。", answer: "D", explain: "Cách giải quyết: 好办法." },
                { num: 44, q: "大家一起商量商量，一定能（ ）这个问题。", answer: "E", explain: "Giải quyết vấn đề: 解决这个问题." },
                { num: 45, q: "他工作了一年多，下个星期打算（ ）一周去旅游。", answer: "C", explain: "Nghỉ phép: 休假一周." }
            ]
        },
        readingP2B: {
            pool: ["A. 看来", "B. 或者", "C. 只能", "D. 怕", "E. 邮箱"],
            questions: [
                { num: 46, q: "A: 咱们什么时候去？<br>B: 明天（ ）后天都可以，看你的时间。", answer: "B", explain: "Câu trần thuật dùng 或者: 明天或者后天都可以." },
                { num: 47, q: "A: 天气预报说明天有大雨。<br>B: （ ）明天的运动会不能按时开始了。", answer: "A", explain: "Suy đoán dùng 看来: 看来明天的运动会……" },
                { num: 48, q: "A: 今天晚上这么多人，还有别的座位吗？<br>B: 没座位了，我们（ ）站着等一会儿了。", answer: "C", explain: "Chỉ có thể: 只能站着." },
                { num: 49, q: "A: 你怎么还没把材料发出去？<br>B: 我昨天晚上太累了，（ ）发错了人，正在重新检查。", answer: "D", explain: "Sợ rằng: 怕发错了人." },
                { num: 50, q: "A: 这份文件发到哪儿？<br>B: 你发到公司的（ ）里吧，大家都能看到。", answer: "E", explain: "Hộp thư điện tử: 公司的邮箱里." }
            ]
        },
        readingP3: [
            { num: 51, text: "今天下午经理不在，不开会了。会议改到后天上午十点，地点换到第一会议室，杨同乐正准备给大家发邮件通知。", q: "会议改到什么时候开？", options: ["A. 今天下午", "B. 后天上午十点", "C. 明天下午"], answer: "B", explain: "Đổi sang 10 giờ sáng ngày kia (后天上午十点)." },
            { num: 52, text: "电脑接好以后，王一雪开机发现什么都看不见。杨同乐检查后让她再试一下，这次看见了，但声音有点儿小，听不清楚。", q: "第二次开机后，电脑有什么情况？", options: ["A. 什么都看不见", "B. 看见了，但声音有点儿小，听不清楚", "C. 声音太大"], answer: "B", explain: "Nhìn thấy nhưng tiếng hơi nhỏ, nghe không rõ." },
            { num: 53, text: "老张因为家里有点儿事请假没来，还有好几个同事也休假了。王一雪怕工作干不完，杨同乐说吃完饭帮她一起把工作做完。", q: "老张为什么没来上班？", options: ["A. 因为家里有事请假了", "B. 因为去上海出差了", "C. 因为不想开会"], answer: "A", explain: "Vì việc gia đình nên xin nghỉ phép (家里有点儿事，所以请假了)." },
            { num: 54, text: "外面天阴得很，风也越来越大了，看来一会儿要下雨，大家出门记得带伞。", q: "说话人推测接下来可能会发生什么？", options: ["A. 要出太阳", "B. 一会儿要下雨", "C. 要刮大风雪"], answer: "B", explain: "Xem ra lát nữa trời sẽ mưa (看来一会儿要下雨)." },
            { num: 55, text: "对王一雪来说，生活和家人非常重要。虽然去别的城市工作可能有更好的机会，但她不愿意为工作离开丈夫和孩子。", q: "王一雪为什么不愿意去别的城市工作？", options: ["A. 因为薪水太低", "B. 因为她不愿意离开家人", "C. 因为她不会用电脑"], answer: "B", explain: "Vì không muốn rời xa gia đình (她不愿意离开家人)." },
            { num: 56, text: "在工作上，遇到不会的问题不要一个人闷头想，可以请教同事，或者上网查一查，这样往往能很快找到解决办法。", q: "遇到不会的工作问题时，可以怎么办？", options: ["A. 放弃工作", "B. 请教同事或上网查一查", "C. 每天请假"], answer: "B", explain: "Hỏi đồng nghiệp hoặc tra mạng (请教同事或上网查一查)." },
            { num: 57, text: "现在很多人喜欢用笔记本电脑工作，因为它方便带着走，不管在办公室、家里还是开会的时候都可以用。不过用久了要注意休息眼睛，也要经常保存文件。", q: "人们为什么喜欢用笔记本电脑工作？", options: ["A. 因为最便宜", "B. 因为方便带着走，随时随地可以用", "C. 因为不用充电"], answer: "B", explain: "Tiện mang theo và dùng được ở nhiều nơi." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "用笔记本电脑工作时，说话人提醒要注意什么？", options: ["A. 休息眼睛和经常保存文件", "B. 每天换新电脑", "C. 别发邮件"], answer: "A", explain: "Cho mắt nghỉ ngơi và thường xuyên lưu tệp." },
            { num: 59, text: "小李最近接到一个去上海工作的机会，那里的公司规模更大，发展机会也很多。但是对小李来说，父母年纪大了，需要他在身边照顾，所以他决定留在现在的城市工作。", q: "小李最后决定去哪儿工作？", options: ["A. 去上海", "B. 留在现在的城市", "C. 去国外"], answer: "B", explain: "Quyết định ở lại thành phố hiện tại (留在现在的城市工作)." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "小李做出这个决定的主要原因是什么？", options: ["A. 父母年纪大了，需要在身边照顾", "B. 上海的交通不好", "C. 现在的公司给的钱最多"], answer: "A", explain: "Bố mẹ lớn tuổi, cần ở bên chăm sóc." }
        ],
        writingP1: [
            { num: 61, before: "后天上午十点，大家去第一会（", py: "yì", after: "）室开会。", answer: "议", explain: "会议 (huìyì)." },
            { num: 62, before: "会议时用会议室的电脑（", py: "huò", after: "）自己的电脑都可以。", answer: "或", explain: "或者 (huòzhě)." },
            { num: 63, before: "这个问题太难了，我实在没有解（", py: "jué", after: "）的办法。", answer: "决", explain: "解决 (jiějué)." },
            { num: 64, before: "他家里有点儿事，今天向经理请（", py: "jià", after: "）了。", answer: "假", explain: "请假 (qǐngjià)." },
            { num: 65, before: "对年轻人（", py: "lái", after: "）说，多学习、多积累经验很重要。", answer: "来", explain: "对……来说 (duì... láishuō)." }
        ],
        writingP2: [
            { num: 66, word: "开会", py: "kāihuì", icon: "mock3_11_1", sample: "后天上午十点，大家在第一会议室开会。" },
            { num: 67, word: "发邮件", py: "fā yóujiàn", icon: "mock3_11_2", sample: "会议地点换了，我正要给大家发邮件。" },
            { num: 68, word: "看来", py: "kànlái", icon: "mock3_11_5", sample: "看来我没办法解决这个问题，只能找别人帮忙了。" },
            { num: 69, word: "请假", py: "qǐngjià", icon: "mock3_11_6", sample: "老张家里有点儿事，所以今天请假没来。" },
            { num: 70, word: "离开", py: "líkāi", icon: "mock3_11_10", sample: "对我来说，生活也很重要，我不愿意离开家人。" }
        ]
    },
    {
        id: "exam_3_11_2",
        title: "Đề số 02: 看来我没办法解决这个问题 (Luyện tập mở rộng - 70 câu)",
        desc: "Đề luyện tập tổng hợp củng cố 还是/或者, 看来, 把字句(3) và 对……来说 Bài 11.",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_11_11", caption: "把衣服洗干净" },
                { label: "B", icon: "mock3_11_12", caption: "把作业本放好" },
                { label: "C", icon: "mock3_11_13", caption: "天阴要下雨" },
                { label: "D", icon: "mock3_11_14", caption: "在办公室讨论工作" },
                { label: "E", icon: "mock3_11_15", caption: "坐地铁或打车" }
            ],
            questions: [
                { num: 1, audio: "女：周末了，妈妈把全家的衣服都洗干净了。 男：衣服洗得真干净，还有阳光的味道。", answer: "A", explain: "Câu chữ 把 (3): 把衣服洗干净了 (giặt sạch quần áo)." },
                { num: 2, audio: "男：会议开始前，咱们得把材料和作业本都放好。 女：好的，我来摆整齐。", answer: "B", explain: "Câu chữ 把 (3): 把作业本放好 (đặt gọn vở bài tập)." },
                { num: 3, audio: "女：你看外面天阴得很，看来一会儿要下雨了。 男：快把窗户关上吧。", answer: "C", explain: "Cấu trúc 看来: xem ra trời sắp mưa." },
                { num: 4, audio: "男：王一雪和杨同乐正在办公室里讨论下午的工作安排。 女：他们配合得很好。", answer: "D", explain: "Từ khóa: 在办公室讨论工作 (thảo luận công việc ở văn phòng)." },
                { num: 5, audio: "女：去那儿不远，你可以坐地铁或者打车去。 男：坐地铁挺快的，我就坐地铁吧。", answer: "E", explain: "Từ khóa: 坐地铁或者打车 (đi tàu điện ngầm hoặc taxi)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_11_16", caption: "看手机邮件" },
                { label: "B", icon: "mock3_11_17", caption: "同事一起合作" },
                { label: "C", icon: "mock3_11_18", caption: "去大城市找机会" },
                { label: "D", icon: "mock3_11_19", caption: "在电脑前加班" },
                { label: "E", icon: "mock3_11_20", caption: "和家人一起吃饭" }
            ],
            questions: [
                { num: 6, audio: "男：经理发邮件通知改时间了吗？ 女：我打开手机邮箱看看。", answer: "A", explain: "Từ khóa: 看手机邮件 (xem email trên điện thoại)." },
                { num: 7, audio: "女：遇到难的问题，同事们一起讨论、互相帮忙，很快就能解决。 男：团队合作很重要。", answer: "B", explain: "Từ khóa: 同事一起合作 (đồng nghiệp cùng hợp tác)." },
                { num: 8, audio: "男：很多年轻人愿意去大城市工作，寻找更好的发展机会。 女：大城市机会确实多。", answer: "C", explain: "Từ khóa: 去大城市找机会 (tìm cơ hội ở thành phố lớn)." },
                { num: 9, audio: "女：开会前还有几份文件没改好，他正在电脑前抓紧时间做。 男：辛苦了！", answer: "D", explain: "Từ khóa: 在电脑前赶工作 (làm việc gấp trước máy tính)." },
                { num: 10, audio: "男：晚上回家和家人一起吃顿饭，对很多人来说是最开心的事。 女：我也这么觉得。", answer: "E", explain: "Từ khóa: 和家人一起吃饭 (ăn cơm cùng gia đình)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：你觉得工作和家人哪个更重要？ 男：对我来说，家人比工作更重要。 问：对男的来说，什么更重要？", options: ["A. 家人比工作更重要", "B. 工作最重要", "C. 旅游最重要"], answer: "A", explain: "Cấu trúc 对……来说: 家人比工作更重要." },
            { num: 12, audio: "男：这几封邮件发到公司邮箱里了吗？ 女：发好了，经理和同事们都能看见。 问：女的把邮件发到哪儿了？", options: ["A. 公司邮箱里", "B. 家里", "C. 手机相册里"], answer: "A", explain: "Gửi vào hộp thư công ty (发到公司邮箱里了)." },
            { num: 13, audio: "女：他一直没接电话，发微信也不回。 男：看来他现在正在开会，不方便接电话。 问：男的推测对方可能在做什么？", options: ["A. 正在开会", "B. 正在睡觉", "C. 在公园散步"], answer: "A", explain: "Cấu trúc 看来: xem ra đang họp." },
            { num: 14, audio: "男：明天下午两点在第一会议室开会，你能来吗？ 女：能来，我明天下午没有别的安排。 问：会议什么时候开始？", options: ["A. 明天上午十点", "B. 明天下午两点", "C. 后天下午两点"], answer: "B", explain: "2 giờ chiều mai (明天下午两点)." },
            { num: 15, audio: "女：老张休假去了，小王请假了，今天办公室里人真少。 男：是啊，咱们得多帮着分担一点儿工作。 问：今天办公室里为什么人少？", options: ["A. 有人休假，有人请假", "B. 今天放假一天", "C. 大家去运动会了"], answer: "A", explain: "Có người nghỉ phép dài (休假), có người xin nghỉ (请假)." },
            { num: 16, audio: "男：这台笔记本电脑怎么连不上网？ 女：我也看不出哪里有问题，看来得找别人来帮忙看看了。 问：女的打算怎么办？", options: ["A. 找别人来帮忙看看", "B. 把电脑扔了", "C. 明天再修"], answer: "A", explain: "Xem ra phải nhờ người khác giúp xem (看来得找别人来帮忙看看了)." },
            { num: 17, audio: "女：周末你想去爬山还是去海边？ 男：去爬山或者去海边我都行，听你的。 问：男的意思是什么？", options: ["A. 只想去爬山", "B. 爬山或海边都可以", "C. 哪儿都不想去"], answer: "B", explain: "Đi leo núi hoặc ra biển đều được." },
            { num: 18, audio: "男：你把昨天的会议记录写完了吗？ 女：写完了，一会儿就发给你。 问：女的把会议记录写完了吗？", options: ["A. 写完了", "B. 还没写", "C. 写错了一半"], answer: "A", explain: "Câu chữ 把 (3): 把会议记录写完了 (viết xong biên bản họp)." },
            { num: 19, audio: "女：对年轻人来说，找工作的时候什么最重要？ 男：我觉得学习和发展的机会最重要。 问：男的认为找工作时什么最重要？", options: ["A. 学习和发展的机会", "B. 离家很近", "C. 每天只工作两小时"], answer: "A", explain: "Cơ hội học tập và phát triển (学习和发展的机会)." },
            { num: 20, audio: "男：经理今天下午不在，咱们的工作怎么办？ 女：先把手头的工作做好，等经理回来再决定。 问：女的建议先做什么？", options: ["A. 先做好手头的工作", "B. 马上回家", "C. 取消所有工作"], answer: "A", explain: "Làm tốt công việc hiện tại trước (先把手头的工作做好)." }
        ],
        listeningP3: [
            { num: 21, audio: "女：一雪，同乐今天怎么没来？ 男：他昨天晚上发邮件说，今天上午要去医院看病，请半天假，下午就来。 女：那下午开会前他能赶回来吗？ 男：他说应该来得及，如果赶不回来，会提前发消息告诉我们。 问：同乐今天上午去哪儿了？", options: ["A. 去医院看病", "B. 去上海出差", "C. 去体育馆"], answer: "A", explain: "Sáng nay đi bệnh viện khám bệnh (今天上午要去医院看病)." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：如果下午开会前赶不回来，同乐会怎么做？", options: ["A. 提前发消息告诉大家", "B. 让经理等他", "C. 不来上班了"], answer: "A", explain: "Sẽ nhắn tin báo trước cho mọi người (提前发消息告诉大家)." },
            { num: 23, audio: "女：会议室的电脑接好了，但是投影仪连不上，屏幕上一片黑。 男：我再看看线是不是没接好……还是不行。 女：看来今天只能用笔记本电脑给大家看了。 男：好，我把文件传到我的电脑上。 问：投影仪出现了什么问题？", options: ["A. 连不上，屏幕上一片黑", "B. 声音太大", "C. 颜色不对"], answer: "A", explain: "Không kết nối được, màn hình tối đen." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：最后他们决定怎么办？", options: ["A. 用笔记本电脑给大家看", "B. 取消会议", "C. 去买新投影仪"], answer: "A", explain: "Dùng laptop để chiếu cho mọi người xem." },
            { num: 25, audio: "小李最近收到一家上海公司的邀请，那里的工作条件很好，工资也比现在高。不过小李觉得，对她来说，能每天下班回家陪家人吃饭、照顾孩子更重要。她和家人商量以后，决定不离开现在的城市。 问：上海的公司给小李提供了什么？", options: ["A. 很好的工作条件和更高的工资", "B. 免费房子", "C. 每年三个月假期"], answer: "A", explain: "Điều kiện làm việc tốt và lương cao hơn hiện tại." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：对小李来说，什么更重要？", options: ["A. 每天下班回家陪家人、照顾孩子", "B. 赚更多的钱", "C. 经常出差"], answer: "A", explain: "Về nhà ăn cơm cùng gia đình và chăm sóc con quan trọng hơn." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：小李最后决定去上海吗？", options: ["A. 决定去", "B. 决定不离开现在的城市", "C. 还没想好"], answer: "B", explain: "Quyết định không rời thành phố hiện tại (决定不离开现在的城市)." },
            { num: 28, audio: "在公司里，大家经常会遇到各种各样的问题。有时候是电脑连不上，有时候是工作太多干不完。遇到问题时，不要害怕，也不要一个人硬撑。你可以请同事帮忙，或者跟经理沟通，大家一起想办法，问题往往很快就能解决。 问：在公司里，人们常遇到哪些问题？", options: ["A. 电脑连不上或工作太多干不完", "B. 食堂没有饭", "C. 办公室没有椅子"], answer: "A", explain: "Máy tính không kết nối được hoặc nhiều việc làm không xuể." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：遇到问题时，说话人建议怎么做？", options: ["A. 一个人硬撑", "B. 请同事帮忙或跟经理沟通，一起想办法", "C. 马上辞职"], answer: "B", explain: "Nhờ đồng nghiệp giúp hoặc trao đổi với quản lý, cùng tìm cách." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：这段话主要想告诉我们什么？", options: ["A. 遇到工作问题要积极想办法、互相帮助", "B. 千万不要跟同事说话", "C. 电脑越贵越好"], answer: "A", explain: "Gặp vấn đề công việc cần tích cực tìm cách và giúp đỡ lẫn nhau." }
        ],
        readingP1A: {
            pool: [
                "A. 看来他今天有事，咱们先开始吧。",
                "B. 没问题，吃完饭我帮你把这些文件整理好。",
                "C. 对我来说，家人比工作更重要。",
                "D. 你可以坐地铁或者打车去，都很方便。",
                "E. 经理还没回来呢，会议改到下周了。"
            ],
            questions: [
                { num: 31, q: "都九点十分了，小王怎么还没来？", answer: "A", explain: "Xem ra hôm nay cậu ấy có việc, chúng ta bắt đầu trước nhé." },
                { num: 32, q: "开会前这么多材料，我怕整理不完。", answer: "B", explain: "Không vấn đề gì, ăn cơm xong tôi giúp bạn sắp xếp xong." },
                { num: 33, q: "去第一会议室怎么走最快？", answer: "D", explain: "Đi tàu điện ngầm hoặc bắt taxi đều tiện." },
                { num: 34, q: "你为什么不愿意去别的城市工作？", answer: "C", explain: "Với tôi gia đình quan trọng hơn công việc." },
                { num: 35, q: "今天下午的会议几点开始？", answer: "E", explain: "Giám đốc chưa về, cuộc họp đổi sang tuần sau." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 听得见，但是声音有点儿小，听不清楚。",
                "B. 没办法，电脑坏了，只能找别人来帮忙了。",
                "C. 他家里有点儿事，今天请假了。",
                "D. 写好了，我正要发到你的邮箱里。",
                "E. 每天下班后能和家人在一起，我觉得很幸福。"
            ],
            questions: [
                { num: 36, q: "老张今天怎么没来上班？", answer: "C", explain: "Nhà anh ấy có việc, hôm nay xin nghỉ phép." },
                { num: 37, q: "现在听得见声音了吗？", answer: "A", explain: "Nghe thấy nhưng tiếng hơi nhỏ, nghe không rõ." },
                { num: 38, q: "会议通知写好了吗？什么时候发？", answer: "D", explain: "Viết xong rồi, tôi đang chuẩn bị gửi vào email của bạn." },
                { num: 39, q: "这个问题你解决了吗？", answer: "B", explain: "Hết cách rồi, máy hỏng, chỉ có thể nhờ người khác giúp." },
                { num: 40, q: "对你来说，什么样的生活最开心？", answer: "E", explain: "Mỗi ngày tan làm được ở bên gia đình thấy rất hạnh phúc." }
            ]
        },
        readingP2A: {
            pool: ["A. 会议", "B. 还是", "C. 别人", "D. 城市", "E. 生活"],
            questions: [
                { num: 41, q: "后天上午的（ ），大家都要准时参加。", answer: "A", explain: "Cuộc họp: 会议." },
                { num: 42, q: "你周末喜欢待在家里（ ）喜欢出去旅游？", answer: "B", explain: "Câu hỏi lựa chọn dùng 还是: 喜欢待在家里还是喜欢出去旅游." },
                { num: 43, q: "我自己解决不了，只能找（ ）来帮忙了。", answer: "C", explain: "Người khác: 找别人来帮忙." },
                { num: 44, q: "北京和上海都是中国非常大的（ ）。", answer: "D", explain: "Thành phố: 城市." },
                { num: 45, q: "对她来说，工作和（ ）同样重要。", answer: "E", explain: "Cuộc sống: 生活." }
            ]
        },
        readingP2B: {
            pool: ["A. 看来", "B. 愿意", "C. 机会", "D. 只能", "E. 为"],
            questions: [
                { num: 46, q: "A: 桌子上的灯怎么不亮了？<br>B: （ ）是没电了，我换一块电池试试。", answer: "A", explain: "Suy đoán: 看来是没电了." },
                { num: 47, q: "A: 这次去上海开会是个很好的（ ）。<br>B: 对，我一定要好好准备。", answer: "C", explain: "Cơ hội tốt: 很好的机会." },
                { num: 48, q: "A: 下个星期公司有去外地工作的安排，你（ ）去吗？<br>B: 我得先跟家人商量一下。", answer: "B", explain: "Sẵn lòng/muốn: 愿意去吗." },
                { num: 49, q: "A: 这份礼物是谁买的？<br>B: 这是同事们（ ）你准备的生日礼物。", answer: "E", explain: "Cho/vì ai: 同事们为你准备的." },
                { num: 50, q: "A: 今天的票都卖完了吗？<br>B: 卖完了，我们（ ）买明天的票了。", answer: "D", explain: "Chỉ còn cách: 只能买明天的票了." }
            ]
        },
        readingP3: [
            { num: 51, text: "今天下午经理不在，所以不开会了。会议改到后天上午十点，在第一会议室开，杨同乐正要给大家发邮件。", q: "今天下午有没有会？", options: ["A. 有", "B. 没有，经理不在", "C. 改到今天晚上"], answer: "B", explain: "Không có họp, chiều nay giám đốc không có mặt." },
            { num: 52, text: "电脑接好后，王一雪开机发现什么都看不见。杨同乐检查了一下，让她再试，这次看见了，但声音有点儿小，听不清楚。", q: "第一次开机时，电脑怎么样？", options: ["A. 什么都看不见", "B. 声音太大", "C. 一切正常"], answer: "A", explain: "Lần đầu bật máy không nhìn thấy gì cả (现在什么都看不见)." },
            { num: 53, text: "老张因为家里有点儿事请假了，还有好几个同事休假。王一雪怕工作干不完，杨同乐说吃完饭帮她一起把工作做完。", q: "谁说吃完饭帮王一雪一起把工作做完？", options: ["A. 老张", "B. 杨同乐", "C. 经理"], answer: "B", explain: "Dương Đồng Lạc nói ăn cơm xong cùng làm xong việc." },
            { num: 54, text: "这么晚了，路上几乎没有人，看来今天的大雨让大家都早早回家了。", q: "说话人推测路上没人的原因是什么？", options: ["A. 今天放假", "B. 看来今天的大雨让大家都早早回家了", "C. 商店关门了"], answer: "B", explain: "Xem ra do mưa to hôm nay nên mọi người về nhà sớm." },
            { num: 55, text: "对王一雪来说，生活也很重要，虽然去上海可能有更好的机会，但她不愿意为工作离开家人。", q: "这句话说明王一雪更看重什么？", options: ["A. 家人和生活", "B. 去别的城市", "C. 买新电脑"], answer: "A", explain: "Coi trọng gia đình và cuộc sống (生活也很重要，不愿意离开家人)." },
            { num: 56, text: "开会前，大家可以把自己的笔记本电脑连上会议室的屏幕，也可以直接用会议室里的电脑，两种办法都可以。", q: "开会前有几种用电脑的办法？", options: ["A. 两种", "B. 一种", "C. 三种"], answer: "A", explain: "Có hai cách (nối laptop cá nhân hoặc dùng máy của phòng họp)." },
            { num: 57, text: "对不同的人来说，好工作的标准不一样。有的人觉得工资高最重要，有的人觉得离家近、能照顾家人最重要，还有的人觉得能学到新东西、有发展机会最重要。", q: "根据这段话，对不同的人来说，什么是不一样的？", options: ["A. 好工作的标准", "B. 每天吃饭的时间", "C. 汉语水平"], answer: "A", explain: "Tiêu chuẩn về một công việc tốt là khác nhau." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "有的认为好工作最重要的是什么？", options: ["A. 工资高、离家近能照顾家人或有发展机会", "B. 每天不用工作", "C. 必须去国外"], answer: "A", explain: "Lương cao, gần nhà tiện chăm sóc gia đình hoặc có cơ hội phát triển." },
            { num: 59, text: "小王在公司工作时遇到一个难题，自己想了半天也没解决。后来他请教了经验丰富的同事，在同事的帮助下，他们一起把问题解决了。小王觉得，遇到自己解决不了的问题时，及时向别人请教是非常好的办法。", q: "小王遇到难题后是怎么解决的？", options: ["A. 自己硬想了一星期", "B. 请教有经验的同事，一起解决了", "C. 把工作交给了别人"], answer: "B", explain: "Hỏi đồng nghiệp có kinh nghiệm và cùng giải quyết." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "小王认为遇到自己解决不了的问题时，什么是好办法？", options: ["A. 及时向别人请教", "B. 马上请假休息", "C. 不告诉任何人"], answer: "A", explain: "Kịp thời hỏi người khác (及时向别人请教)." }
        ],
        writingP1: [
            { num: 61, before: "今天下午经（", py: "lǐ", after: "）不在，不开会了。", answer: "理", explain: "经理 (jīnglǐ)." },
            { num: 62, before: "会议地点换到第一会议（", py: "shì", after: "）了。", answer: "室", explain: "会议室 (huìyìshì)." },
            { num: 63, before: "我正要给同事们（", py: "fā", after: "）邮件通知改时间。", answer: "发", explain: "发邮件 (fā yóujiàn)." },
            { num: 64, before: "好几个同事都（", py: "xiū", after: "）假去了，工作有点儿多。", answer: "休", explain: "休假 (xiūjià)." },
            { num: 65, before: "他不愿意为了工作（", py: "lí", after: "）开家人。", answer: "离", explain: "离开 (líkāi)." }
        ],
        writingP2: [
            { num: 66, word: "笔记本电脑", py: "bǐjìběn diànnǎo", icon: "mock3_11_3", sample: "你帮我把笔记本电脑接好吧，咱们早点儿过去。" },
            { num: 67, word: "或者", py: "huòzhě", icon: "mock3_11_15", sample: "去那儿不远，你可以坐地铁或者打车去。" },
            { num: 68, word: "做完", py: "zuòwán", icon: "mock3_11_12", sample: "吃完饭，我跟您一起把这些工作做完。" },
            { num: 69, word: "城市", py: "chéngshì", icon: "mock3_11_18", sample: "虽然去别的城市可能有更好的机会，但她不想离开家人。" },
            { num: 70, word: "对……来说", py: "duì... láishuō", icon: "mock3_11_20", sample: "对我来说，家人和生活也很重要。" }
        ]
    }
];