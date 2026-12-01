// ============================================================================
// DỮ LIỆU ĐỀ THI MÔ PHỎNG HSK 3 - QUYỂN 3 BÀI 13 (3_13)
// Đường dẫn: data/mock_3_13.js
// ============================================================================

window.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};

window.HSK_MOCK_EXAMS["3_13"] = [
    {
        id: "exam_3_13_1",
        title: "Đề số 01: 我的新邻居来自英国 (Chuẩn HSK 3 - 70 câu)",
        desc: "Kiểm tra từ vựng & ngữ pháp Bài 13: ……的话，就……, 把字句(4), 一边……，一边……, 前缀/后缀",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_13_1", caption: "请同事吃南方菜" },
                { label: "B", icon: "mock3_13_2", caption: "给客人做北京菜" },
                { label: "C", icon: "mock3_13_3", caption: "把饮料和酒放进冰箱" },
                { label: "D", icon: "mock3_13_4", caption: "把音乐声音开得太大" },
                { label: "E", icon: "mock3_13_5", caption: "送生日礼物画板画笔" }
            ],
            questions: [
                { num: 1, audio: "男：今天我请客，你们想吃什么就点什么！ 女：那我就不客气了，听说这家饭馆的南方菜做得很特别。", answer: "A", explain: "Từ khóa: 请客、南方菜 (mời khách, món miền Nam)." },
                { num: 2, audio: "女：下周我儿子过生日，你们有时间的话，就来我家做客。 男：太好了，早就听说你做的北京菜特别好吃。", answer: "B", explain: "Từ khóa: 来我家做客、北京菜 (đến nhà làm khách, món Bắc Kinh)." },
                { num: 3, audio: "男：我记得刚才已经把饮料拿出来了，怎么不见了？ 女：我把饮料和酒都放进冰箱里了，客人来了再拿出来。", answer: "C", explain: "Từ khóa: 把饮料和酒放进冰箱里 (để đồ uống và rượu vào tủ lạnh)." },
                { num: 4, audio: "女：音乐的声音合适吗？ 男：你把声音开得太大了，我去关小一点儿。", answer: "D", explain: "Từ khóa: 把声音开得太大了 (mở âm thanh to quá)." },
                { num: 5, audio: "男：小明，生日快乐！我准备了一个小礼物。 女：啊！画板和画笔，这正是我需要的，我太喜欢了。", answer: "E", explain: "Từ khóa: 生日礼物、画板和画笔 (quà sinh nhật, bảng vẽ và bút vẽ)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_13_6", caption: "一边吃蛋糕一边聊天儿" },
                { label: "B", icon: "mock3_13_7", caption: "一边喝红茶一边聊天儿" },
                { label: "C", icon: "mock3_13_8", caption: "世界地图上的红点" },
                { label: "D", icon: "mock3_13_9", caption: "来自英国的夫妻" },
                { label: "E", icon: "mock3_13_10", caption: "画家在画画" }
            ],
            questions: [
                { num: 6, audio: "女：我去把盘子拿过来，咱们一边吃蛋糕，一边聊天儿吧。 男：好，今天的生日晚会真热闹。", answer: "A", explain: "Cấu trúc 一边……，一边……: 一边吃蛋糕，一边聊天儿." },
                { num: 7, audio: "男：上周我去邻居家做客，他们准备了英国的红茶。 女：那天我跟他们一边喝红茶，一边聊天儿，直到十二点多才回家。", answer: "B", explain: "Từ khóa: 一边喝红茶，一边聊天儿 (vừa uống hồng trà vừa trò chuyện)." },
                { num: 8, audio: "女：他家有一张世界地图，上面每一个红点都是他们去过的地方。 男：他们年轻的时候一定很喜欢旅游。", answer: "C", explain: "Từ khóa: 世界地图、红点 (bản đồ thế giới, chấm đỏ)." },
                { num: 9, audio: "男：听说你家搬来新邻居了？ 女：对，我的新邻居是来自英国的夫妻。", answer: "D", explain: "Từ khóa: 来自英国的夫妻 (cặp vợ chồng đến từ Anh)." },
                { num: 10, audio: "女：小明长大以后想做什么？ 男：他说他想做一名画家，画很多漂亮的画。", answer: "E", explain: "Từ khóa: 画家 (họa sĩ)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "男：南方菜跟你们北方菜的做法不同，除了鱼，你们还想吃什么？ 女：我不常吃南方菜，还是你决定吧。 问：关于这家饭馆的菜，可以知道什么？", options: ["A. 做法和北方菜不同", "B. 只有面条", "C. 特别辣"], answer: "A", explain: "Cách làm khác món miền Bắc (做法不同)." },
            { num: 12, audio: "女：咱们就三个人，别点那么多菜了。 男：好，那再加一个鸡肉，先来这几个菜吧。 问：他们一共有几个人吃饭？", options: ["A. 两个人", "B. 三个人", "C. 五个人"], answer: "B", explain: "Họ có 3 người (咱们就三个人)." },
            { num: 13, audio: "男：下周我儿子过生日，你们有时间的话，就来我家做客。 女：好的，有时间一定去。 问：下周谁过生日？", options: ["A. 男的的儿子", "B. 女的的女儿", "C. 邻居"], answer: "A", explain: "Con trai của người nam tuần sau sinh nhật (下周我儿子过生日)." },
            { num: 14, audio: "女：第一次请新邻居来做客，我总是担心有什么没准备好。 男：放心吧，我帮你看了，都已经准备好了。 问：女的为什么担心？", options: ["A. 第一次请新邻居来做客，怕没准备好", "B. 忘记买蛋糕了", "C. 客人不来"], answer: "A", explain: "Lần đầu mời hàng xóm mới đến chơi nên lo chưa chuẩn bị đủ." },
            { num: 15, audio: "男：我把饮料和酒都放进冰箱里了，客人来了再拿出来。 女：好，这样饮料喝起来更凉快。 问：饮料和酒现在在哪儿？", options: ["A. 在桌子上", "B. 在冰箱里", "C. 在书包里"], answer: "B", explain: "Để trong tủ lạnh (放进冰箱里了)." },
            { num: 16, audio: "女：你把音乐的声音开得太大了，我去关小一点儿。 男：行，别影响邻居休息。 问：男的准备对音乐做什么？", options: ["A. 关小一点儿声音", "B. 换一首歌", "C. 关掉电脑"], answer: "A", explain: "Vặn nhỏ âm thanh lại một chút (关小一点儿)." },
            { num: 17, audio: "男：小明，这是送你的生日礼物，我可以打开吗？ 女：当然可以，谢谢您！ 问：小明问可不可以做什么？", options: ["A. 吃蛋糕", "B. 打开礼物", "C. 关电视"], answer: "B", explain: "Hỏi có thể mở quà không (我可以打开吗)." },
            { num: 18, audio: "女：你妈妈说你跟姐姐一样，都喜欢画画，对吗？ 男：对，我想做一名画家。 问：男的以后想做什么？", options: ["A. 做一名画家", "B. 当老师", "C. 开饭馆"], answer: "A", explain: "Muốn làm một họa sĩ (想做一名画家)." },
            { num: 19, audio: "男：那天我跟英国邻居一边喝红茶，一边聊天儿，直到十二点多才回家。 女：你们聊得一定很开心。 问：那天他们几点多才回家？", options: ["A. 十点多", "B. 十一点多", "C. 十二点多"], answer: "C", explain: "Đến hơn 12 giờ mới về nhà (直到十二点多才回家)." },
            { num: 20, audio: "女：邻居后来为什么开始学习中文？ 男：因为他们感到东方的文化很特别。 问：邻居为什么学中文？", options: ["A. 感到东方文化很特别", "B. 为了去英国工作", "C. 喜欢吃鱼"], answer: "A", explain: "Vì thấy văn hóa phương Đông rất đặc biệt (感到东方的文化很特别)." }
        ],
        listeningP3: [
            { num: 21, audio: "男：今天我请客，你们想吃什么就点什么！ 女：那我就不客气了。听说这家饭馆的鱼做得很特别？ 男：对，南方菜跟你们北方菜的做法不同。除了鱼，你们还想吃什么？ 女：我不常吃南方菜，还是你决定吧。 男：好，那再加一个鸡肉，咱们就三个人，别点那么多。 问：今天是谁请客？", options: ["A. 男的", "B. 女的", "C. 饭馆老板"], answer: "A", explain: "Hôm nay người nam mời khách (今天我请客)." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：除了鱼，男的决定再加什么菜？", options: ["A. 鸡肉", "B. 羊肉", "C. 饺子"], answer: "A", explain: "Thêm một món thịt gà (再加一个鸡肉)." },
            { num: 23, audio: "女：第一次请新邻居来做客，总是担心有什么没准备好。 男：放心吧，我帮你看了，都已经准备好了。 女：我记得刚才已经把饮料拿出来了，怎么不见了？ 男：我把饮料和酒都放进冰箱里了，客人来了再拿出来。 女：音乐的声音合适吗？ 男：你把声音开得太大了，我去关小一点儿。 问：是谁把饮料和酒放进冰箱里的？", options: ["A. 男的", "B. 女的", "C. 新邻居"], answer: "A", explain: "Người nam đã cất đồ uống và rượu vào tủ lạnh." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：男的觉得音乐的声音怎么样？", options: ["A. 太大了", "B. 太小了", "C. 很好听"], answer: "A", explain: "Mở to quá (开得太大了)." },
            { num: 25, audio: "女：谢谢你们来参加我儿子的生日晚会，希望大家今晚玩得开心。 男：小明，生日快乐！我准备了一个小礼物，希望你喜欢！ 小孩：谢谢您，我可以打开吗？ 男：当然可以，你妈妈说你跟姐姐一样，都喜欢画画，对吗？ 小孩：对，我想做一名画家。啊！画板和画笔，这正是我需要的，我太喜欢了。 女：我去把盘子拿过来，咱们一边吃蛋糕，一边聊天儿吧。 问：今晚是什么晚会？", options: ["A. 儿子的生日晚会", "B. 音乐晚会", "C. 欢迎晚会"], answer: "A", explain: "Tiệc sinh nhật của con trai (生日晚会)." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：礼物里有什么东西？", options: ["A. 画板和画笔", "B. 足球和网球", "C. 地图和护照"], answer: "A", explain: "Bảng vẽ và bút vẽ (画板和画笔)." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：女的拿来盘子以后，大家准备做什么？", options: ["A. 一边吃蛋糕，一边聊天儿", "B. 去公园坐船", "C. 打扫房间"], answer: "A", explain: "Vừa ăn bánh ngọt vừa trò chuyện (一边吃蛋糕，一边聊天儿)." },
            { num: 28, audio: "我的新邻居是来自英国的夫妻。上周我去他们家做客了。他们做了很多好吃的，还准备了英国的红茶。那天我跟他们一边喝红茶，一边聊天儿，直到十二点多才回家。他们年轻的时候喜欢旅游，他家有一张世界地图，上面每一个红点都是他们去过的地方。后来，他们感到东方的文化很特别，就开始学习中文。 问：新邻居来自哪个国家？", options: ["A. 英国", "B. 法国", "C. 日本"], answer: "A", explain: "Đến từ Anh (来自英国)." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：邻居家的世界地图上，红点表示什么？", options: ["A. 他们去过的地方", "B. 书店的位置", "C. 飞机场"], answer: "A", explain: "Những nơi họ đã từng đi qua (他们去过的地方)." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：关于邻居，哪句话是对的？", options: ["A. 正在学习中文", "B. 不会喝红茶", "C. 不喜欢旅游"], answer: "A", explain: "Họ bắt đầu học tiếng Trung (开始学习中文)." }
        ],
        readingP1A: {
            pool: [
                "A. 放心吧，我都已经准备好了。",
                "B. 你们有时间的话，就来我家做客。",
                "C. 我把饮料和酒都放进冰箱里了。",
                "D. 咱们一边吃蛋糕，一边聊天儿吧。",
                "E. 啊！画板和画笔，这正是我需要的。"
            ],
            questions: [
                { num: 31, q: "下周我儿子过生日，欢迎大家去玩。", answer: "B", explain: "Nếu các bạn có thời gian thì đến nhà tôi làm khách." },
                { num: 32, q: "第一次请新邻居来做客，我总是担心没准备好。", answer: "A", explain: "Yên tâm đi, tôi đều đã chuẩn bị xong hết rồi." },
                { num: 33, q: "刚才拿出来的饮料怎么不见了？", answer: "C", explain: "Tôi để đồ uống và rượu vào tủ lạnh rồi." },
                { num: 34, q: "生日礼物打开了，里面是什么？", answer: "E", explain: "A! Bảng vẽ và bút vẽ, đúng là thứ tôi cần." },
                { num: 35, q: "我去把盘子拿过来，然后呢？", answer: "D", explain: "Chúng ta vừa ăn bánh ngọt vừa trò chuyện nhé." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 南方菜跟你们北方菜的做法不同。",
                "B. 你把声音开得太大了，我去关小一点儿。",
                "C. 直到十二点多才回家。",
                "D. 因为他们感到东方的文化很特别。",
                "E. 她想做一名画家。"
            ],
            questions: [
                { num: 36, q: "这家饭馆的菜有什么特点？", answer: "A", explain: "Cách làm món miền Nam khác món miền Bắc các bạn." },
                { num: 37, q: "音乐的声音合适吗？", answer: "B", explain: "Bạn mở âm thanh to quá rồi, tôi đi vặn nhỏ lại một chút." },
                { num: 38, q: "小明长大以后想做什么？", answer: "E", explain: "Cháu muốn làm một họa sĩ." },
                { num: 39, q: "那天你们跟邻居聊到几点？", answer: "C", explain: "Đến hơn 12 giờ mới về nhà." },
                { num: 40, q: "他们为什么开始学习中文？", answer: "D", explain: "Vì họ cảm thấy văn hóa phương Đông rất đặc biệt." }
            ]
        },
        readingP2A: {
            pool: ["A. 请客", "B. 不同", "C. 加", "D. 做客", "E. 放心"],
            questions: [
                { num: 41, q: "周末有时间的话，欢迎你来我家（ ）。", answer: "D", explain: "Đến nhà làm khách: 来我家做客." },
                { num: 42, q: "今天我（ ），你想吃什么就点什么吧！", answer: "A", explain: "Mời khách: 今天我请客." },
                { num: 43, q: "南方和北方的生活习惯有很多（ ）的地方。", answer: "B", explain: "Khác nhau: 不同的地方." },
                { num: 44, q: "汤有点儿咸了，咱们再（ ）点儿水吧。", answer: "C", explain: "Thêm vào: 再加点儿水." },
                { num: 45, q: "东西我都检查过了，你（ ）吧，不会忘带。", answer: "E", explain: "Yên tâm: 放心." }
            ]
        },
        readingP2B: {
            pool: ["A. 放", "B. 礼物", "C. 聊天儿", "D. 来自", "E. 直到"],
            questions: [
                { num: 46, q: "A: 你的新邻居是哪国人？<br>B: 他们是（ ）英国的夫妻。", answer: "D", explain: "Đến từ: 来自英国." },
                { num: 47, q: "A: 昨天晚上你们玩到几点？<br>B: 大家聊得很开心，（ ）十一点才各自回家。", answer: "E", explain: "Cho đến tận: 直到十一点才回家." },
                { num: 48, q: "A: 生日那天你收到了什么（ ）？<br>B: 朋友送了我一套画板和画笔。", answer: "B", explain: "Quà tặng: 生日礼物." },
                { num: 49, q: "A: 饮料和水果在哪儿？<br>B: 我都（ ）在桌子上了，你们自己拿吧。", answer: "A", explain: "Đặt/để: 放在桌子上了." },
                { num: 50, q: "A: 下午你们在茶馆做什么了？<br>B: 一边喝红茶，一边（ ），特别放松。", answer: "C", explain: "Trò chuyện: 一边喝红茶，一边聊天儿." }
            ]
        },
        readingP3: [
            { num: 51, text: "今天杨同乐请同事吃饭，南方菜跟北方菜的做法不同，除了鱼，他又加了一个鸡肉，一共三个人吃。", q: "今天是谁请客？", options: ["A. 杨同乐", "B. 王一雪", "C. 新邻居"], answer: "A", explain: "Hôm nay Dương Đồng Lạc mời đồng nghiệp ăn cơm." },
            { num: 52, text: "下周王一雪的儿子过生日，她请同事们有时间的话就来家里做客，她打算给大家做北京菜。", q: "王一雪打算给大家做什么菜？", options: ["A. 北京菜", "B. 日本菜", "C. 泰国菜"], answer: "A", explain: "Dự định làm món Bắc Kinh (做北京菜)." },
            { num: 53, text: "王一雪第一次请新邻居来做客，担心没准备好。刘明把饮料和酒放进冰箱里，还把太大的音乐声音关小了一点儿。", q: "刘明把饮料和酒放在哪儿了？", options: ["A. 冰箱里", "B. 书包里", "C. 阳台上"], answer: "A", explain: "Để trong tủ lạnh (放进冰箱里)." },
            { num: 54, text: "小明过生日，朋友送给他画板和画笔作为礼物。小明很喜欢画画，他以后想做一名画家。", q: "小明以后想做什么？", options: ["A. 画家", "B. 医生", "C. 司机"], answer: "A", explain: "Muốn làm một họa sĩ (做一名画家)." },
            { num: 55, text: "王一雪拿来盘子，大家一边吃蛋糕，一边聊天儿，生日晚会非常热闹。", q: "大家一边吃蛋糕，一边做什么？", options: ["A. 聊天儿", "B. 写作业", "C. 跑步"], answer: "A", explain: "Vừa ăn bánh ngọt vừa trò chuyện (一边吃蛋糕，一边聊天儿)." },
            { num: 56, text: "王一雪的新邻居是来自英国的夫妻。上周她去邻居家做客，喝了英国红茶，还聊到十二点多才回家。", q: "新邻居来自哪里？", options: ["A. 英国", "B. 韩国", "C. 澳大利亚"], answer: "A", explain: "Đến từ Anh (来自英国)." },
            { num: 57, text: "英国邻居年轻时喜欢旅游，家里有一张世界地图，上面每一个红点都是他们去过的地方。后来他们觉得东方文化很特别，就开始学中文。", q: "邻居家的世界地图上，红点代表什么？", options: ["A. 他们去过的地方", "B. 饭店的名称", "C. 天气情况"], answer: "A", explain: "Mỗi chấm đỏ là nơi họ đã từng đi qua." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "邻居为什么开始学习中文？", options: ["A. 感到东方文化很特别", "B. 喜欢吃蛋糕", "C. 家离学校近"], answer: "A", explain: "Vì cảm thấy văn hóa phương Đông rất đặc biệt." },
            { num: 59, text: "不同地方的人有不同的生活习惯。有的地方去别人家做客会带礼物，有的地方主人会提前准备很多好吃的菜和茶，大家聚在一起吃饭、聊天儿，增进感情。", q: "去别人家做客，大家通常会做什么？", options: ["A. 吃饭、聊天儿", "B. 考试", "C. 搬家"], answer: "A", explain: "Ăn cơm, trò chuyện, tăng cường tình cảm." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "这段话主要谈论什么？", options: ["A. 不同地方的生活习惯和做客文化", "B. 怎么买房子", "C. 怎么坐高铁"], answer: "A", explain: "Thói quen sinh hoạt và văn hóa làm khách ở các nơi khác nhau." }
        ],
        writingP1: [
            { num: 61, before: "下周我儿子过生日，欢迎大家来我家做（", py: "kè", after: "）。", answer: "客", explain: "做客 (zuòkè)." },
            { num: 62, before: "第一次请新邻（", py: "jū", after: "）来做客，我有点儿担心。", answer: "居", explain: "邻居 (línjū)." },
            { num: 63, before: "我把饮料和酒都放进冰（", py: "xiāng", after: "）里了。", answer: "箱", explain: "冰箱 (bīngxiāng)." },
            { num: 64, before: "小明收到生日礼（", py: "wù", after: "）后特别开心。", answer: "物", explain: "礼物 (lǐwù)." },
            { num: 65, before: "我的新邻居是来（", py: "zì", after: "）英国的夫妻。", answer: "自", explain: "来自 (láizì)." }
        ],
        writingP2: [
            { num: 66, word: "做法", py: "zuòfǎ", icon: "mock3_13_1", sample: "南方菜跟北方菜的做法不同。" },
            { num: 67, word: "……的话，就……", py: "...dehuà, jiù...", icon: "mock3_13_2", sample: "你们有时间的话，就来我家做客。" },
            { num: 68, word: "放进", py: "fàngjìn", icon: "mock3_13_3", sample: "我把饮料和酒都放进冰箱里了。" },
            { num: 69, word: "一边……，一边……", py: "yìbiān... yìbiān...", icon: "mock3_13_6", sample: "咱们一边吃蛋糕，一边聊天儿吧。" },
            { num: 70, word: "红茶", py: "hóngchá", icon: "mock3_13_7", sample: "他们准备了英国的红茶，我们一边喝一边聊天儿。" }
        ]
    },
    {
        id: "exam_3_13_2",
        title: "Đề số 02: 我的新邻居来自英国 (Luyện tập mở rộng - 70 câu)",
        desc: "Đề luyện tập tổng hợp củng cố ……的话，就……, 把字句(4) và 一边……，一边…… Bài 13.",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_13_11", caption: "敲门去邻居家做客" },
                { label: "B", icon: "mock3_13_12", caption: "一边看菜谱一边做菜" },
                { label: "C", icon: "mock3_13_13", caption: "带水果蛋糕做客" },
                { label: "D", icon: "mock3_13_14", caption: "尝尝中国菜" },
                { label: "E", icon: "mock3_13_15", caption: "把房间打扫干净" }
            ],
            questions: [
                { num: 1, audio: "女：今天我去新邻居家做客，先敲门问问他们在不在家。 男：祝你玩得开心！", answer: "A", explain: "Từ khóa: 去新邻居家做客敲门 (gõ cửa đến nhà hàng xóm mới làm khách)." },
                { num: 2, audio: "男：为了请客人吃好，他一边看平板上的菜谱，一边切菜做饭。 女：看起来真认真！", answer: "B", explain: "Cấu trúc 一边……，一边……: 一边看菜谱，一边做菜." },
                { num: 3, audio: "女：你去朋友家做客，一般会带什么礼物？ 男：我们会带水果、蛋糕，也可以带自己做的菜。", answer: "C", explain: "Từ khóa: 带水果、蛋糕做客 (mang hoa quả, bánh ngọt đi làm khách)." },
                { num: 4, audio: "男：今天是小明的生日，我请英国邻居来尝尝中国菜。 女：他们一定很喜欢。", answer: "D", explain: "Từ khóa: 尝尝中国菜 (nếm thử món Trung Quốc)." },
                { num: 5, audio: "女：客人快来了，你快把房间打扫干净吧。 男：没问题，十分钟就能打扫好。", answer: "E", explain: "Từ khóa: 把房间打扫干净 (dọn dẹp phòng sạch sẽ)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_13_16", caption: "把大衣拿过来" },
                { label: "B", icon: "mock3_13_17", caption: "一边走路一边听音乐" },
                { label: "C", icon: "mock3_13_18", caption: "把字写得太小" },
                { label: "D", icon: "mock3_13_19", caption: "用盘子端菜" },
                { label: "E", icon: "mock3_13_20", caption: "东方文化交流" }
            ],
            questions: [
                { num: 6, audio: "男：外面有点儿冷，你去把大衣拿过来穿上吧。 女：好的，我马上就拿。", answer: "A", explain: "Từ khóa: 把大衣拿过来 (mang áo khoác qua)." },
                { num: 7, audio: "女：我喜欢一边在公园散步，一边听音乐。 男：这样很放松。", answer: "B", explain: "Cấu trúc 一边……，一边……: 一边散步，一边听音乐." },
                { num: 8, audio: "男：你把字写得太小了，我坐在后面看不清楚。 女：对不起，我写大一点儿。", answer: "C", explain: "Từ khóa: 把字写得太小了 (viết chữ nhỏ quá)." },
                { num: 9, audio: "女：菜做好了，快用盘子拿出来吧。 男：好的，这就端上桌。", answer: "D", explain: "Từ khóa: 盘子 (đĩa)." },
                { num: 10, audio: "男：他们很喜欢东方文化，所以开始学习中文。 女：文化交流真有意思。", answer: "E", explain: "Từ khóa: 东方文化、学习中文 (văn hóa phương Đông, học tiếng Trung)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：明天你没事的话，咱们一起去给小明买生日礼物吧？ 男：好啊，明天下午两点在商场门口见。 问：她们打算什么时候一起去买礼物？", options: ["A. 明天下午", "B. 今天晚上", "C. 下个星期"], answer: "A", explain: "Cấu trúc ……的话，就……: ngày mai rảnh thì cùng đi mua quà." },
            { num: 12, audio: "男：在中国去别人家做客，一般不会带自己做的菜，主人会准备吃的东西。 女：原来每个国家的习惯不一样。 问：在中国去别人家做客，一般什么情况？", options: ["A. 一般不会带自己做的菜，主人会准备吃的", "B. 必须带红茶", "C. 自己带盘子"], answer: "A", explain: "Ở Trung Quốc đi làm khách thường không mang món tự nấu, chủ nhà sẽ chuẩn bị." },
            { num: 13, audio: "女：新同学是哪儿人？ 男：她告诉我她来自英国，对中国文化很感兴趣。 问：新同学来自哪儿？", options: ["A. 英国", "B. 美国", "C. 加拿大"], answer: "A", explain: "Đến từ Anh (来自英国)." },
            { num: 14, audio: "男：你有时间的话，就来我家尝尝我做的菜吧。 女：太好了，我最喜欢吃中国菜了。 问：男的邀请女的做什么？", options: ["A. 来家里尝尝他做的菜", "B. 一起去爬山", "C. 借他的地图"], answer: "A", explain: "Mời đến nhà nếm thử món ăn mình nấu." },
            { num: 15, audio: "女：你把这些水果放进冰箱里吧，天气热容易坏。 男：好的，我马上放进去。 问：女的让男的把水果放哪儿？", options: ["A. 冰箱里", "B. 书包里", "C. 车里"], answer: "A", explain: "Để vào tủ lạnh (放进冰箱里)." },
            { num: 16, audio: "男：昨天晚会你玩得开心吗？ 女：太开心了，我们一边吃东西一边聊天儿，直到很晚才走。 问：她们晚会上做什么了？", options: ["A. 一边吃东西一边聊天儿", "B. 只看电视不说话", "C. 一直在写作业"], answer: "A", explain: "Vừa ăn vừa trò chuyện (一边吃东西一边聊天儿)." },
            { num: 17, audio: "女：我怕他们吃不习惯我做的南方菜。 男：放心吧，南方菜味道很好，他们会喜欢的。 问：男的让女的怎么办？", options: ["A. 放心，他们会喜欢的", "B. 别做饭了", "C. 去饭馆买"], answer: "A", explain: "Yên tâm đi, họ sẽ thích (放心吧)." },
            { num: 18, audio: "男：这家饭馆的鱼跟北方做法不同，你要不要加一个？ 女：好，再加一个鱼吧。 问：她们决定再加什么？", options: ["A. 鱼", "B. 面条", "C. 西瓜"], answer: "A", explain: "Thêm một món cá (再加一个鱼)." },
            { num: 19, audio: "女：你觉得英国红茶好喝吗？ 男：很好喝，跟朋友一边喝红茶一边聊天儿特别舒服。 问：说话人觉得喝红茶聊天儿怎么样？", options: ["A. 特别舒服", "B. 很无聊", "C. 太累了"], answer: "A", explain: "Đặc biệt thoải mái (特别舒服)." },
            { num: 20, audio: "男：你把球踢进去了吗？ 女：踢进去了！我们队今天赢了。 问：球踢进去了吗？", options: ["A. 踢进去了", "B. 没踢进去", "C. 比赛取消了"], answer: "A", explain: "Bổ ngữ xu hướng trong 把字句: 把球踢进去了 (đá bóng vào rồi)." }
        ],
        listeningP3: [
            { num: 21, audio: "女：你去朋友家做客，一般会带什么礼物？ 男：我们会带水果、蛋糕，也可以带自己做的菜。 女：在中国，一般不会带自己做的菜，主人会准备吃的东西。 男：你们的文化跟我们的文化有点儿不同。 问：男的一般会带什么礼物去朋友家做客？", options: ["A. 水果、蛋糕或自己做的菜", "B. 电视和电脑", "C. 自行车"], answer: "A", explain: "Mang hoa quả, bánh ngọt hoặc món tự nấu." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：在中国去别人家做客，一般是谁准备吃的东西？", options: ["A. 主人", "B. 客人", "C. 邻居"], answer: "A", explain: "Chủ nhà sẽ chuẩn bị đồ ăn (主人会准备吃的东西)." },
            { num: 23, audio: "男：今天我看见你和新同学聊天儿了。 女：她告诉我她来自英国，对中国文化很感兴趣。 男：你有时间的话，请她来我家做客，让她尝尝中国菜，我还可以教她做中国菜。 女：那太好了！她可以一边吃中国菜，一边了解中国文化。 问：新同学来自哪个国家？", options: ["A. 英国", "B. 德国", "C. 泰国"], answer: "A", explain: "Đến từ Anh (来自英国)." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：男的想请新同学来家里做什么？", options: ["A. 尝尝中国菜，还可以教她做中国菜", "B. 帮他打扫房间", "C. 一起去买衣服"], answer: "A", explain: "Mời nếm món Trung Quốc và có thể dạy cô ấy nấu món Trung Quốc." },
            { num: 25, audio: "上个周末，小李去朋友家做客，玩得很开心，朋友的妈妈做的中国菜也特别好吃。朋友说，以后有时间的话，就常来家里玩。今天小李已经把喜欢吃的菜买回来了，打算一边看菜谱，一边试着自己做一做。 问：上个周末小李在哪儿玩得很开心？", options: ["A. 在朋友家", "B. 在火车站", "C. 在银行"], answer: "A", explain: "Cuối tuần trước đi làm khách ở nhà bạn (去朋友家做客)." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：朋友对小李说了什么？", options: ["A. 有时间的话，就常来家里玩", "B. 别来我家了", "C. 明天去旅游"], answer: "A", explain: "Nếu có thời gian thì hãy thường xuyên đến nhà chơi." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：今天小李打算怎么试着做菜？", options: ["A. 一边看菜谱，一边做菜", "B. 出去买外卖", "C. 只喝水不吃饭"], answer: "A", explain: "Vừa xem công thức/thực đơn vừa thử tự làm." },
            { num: 28, audio: "我家新搬来一对来自英国的夫妻。上周我带了一盒蛋糕去他们家做客。他们请我喝了英国红茶，还给我看了墙上的世界地图，上面有很多红点。我们一边喝茶，一边聊旅游的故事，直到晚上十一点多我才回家。 问：说话人去英国邻居家做客带了什么礼物？", options: ["A. 一盒蛋糕", "B. 一把雨伞", "C. 一件大衣"], answer: "A", explain: "Mang một hộp bánh ngọt (带了一盒蛋糕)." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：她们一边喝茶，一边聊什么？", options: ["A. 聊旅游的故事", "B. 聊买房子", "C. 聊考试成绩"], answer: "A", explain: "Vừa uống trà vừa trò chuyện về chuyện du lịch." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：说话人那天晚上什么时候才回家？", options: ["A. 十一点多", "B. 八点", "C. 九点半"], answer: "A", explain: "Hơn 11 giờ tối mới về nhà (晚上十一点多才回家)." }
        ],
        readingP1A: {
            pool: [
                "A. 没问题，我已经把房间打扫干净了。",
                "B. 你们的文化跟我们的文化有点儿不同。",
                "C. 她告诉我她来自英国，对中国文化很感兴趣。",
                "D. 你可以一边看菜谱，一边试着做一做。",
                "E. 放心吧，我做的菜味道不错。"
            ],
            questions: [
                { num: 31, q: "在中国去别人家做客，一般不会带自己做的菜。", answer: "B", explain: "Văn hóa các bạn có chút khác với văn hóa chúng tôi." },
                { num: 32, q: "今天我看见你和新同学聊天儿了，她是哪国人？", answer: "C", explain: "Cô ấy bảo đến từ Anh, rất quan tâm văn hóa Trung Quốc." },
                { num: 33, q: "客人快来了，东西都准备好了吗？", answer: "A", explain: "Không vấn đề, tôi đã dọn phòng sạch sẽ rồi." },
                { num: 34, q: "我怕他们吃不习惯我做的菜。", answer: "E", explain: "Yên tâm đi, món tôi nấu vị khá ngon." },
                { num: 35, q: "我想试着自己做中国菜，可是不太会。", answer: "D", explain: "Bạn có thể vừa xem công thức vừa thử làm." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 有时间的话，就来我家尝尝吧。",
                "B. 你把字写得太小了，我看不清楚。",
                "C. 直到晚上十二点才回家。",
                "D. 咱们一边吃蛋糕，一边聊天儿吧。",
                "E. 我把饮料放进冰箱里了。"
            ],
            questions: [
                { num: 36, q: "你做的北京菜一定很好吃！", answer: "A", explain: "Nếu có thời gian thì đến nhà tôi nếm thử nhé." },
                { num: 37, q: "饮料在哪儿？天气热我想喝点儿凉的。", answer: "E", explain: "Tôi để đồ uống vào tủ lạnh rồi." },
                { num: 38, q: "蛋糕切好了，盘子也拿过来了。", answer: "D", explain: "Chúng ta vừa ăn bánh ngọt vừa trò chuyện nhé." },
                { num: 39, q: "老师，我写的字怎么样？", answer: "B", explain: "Bạn viết chữ nhỏ quá rồi, tôi nhìn không rõ." },
                { num: 40, q: "昨天你们跟邻居聊到几点？", answer: "C", explain: "Đến tận 12 giờ đêm mới về nhà." }
            ]
        },
        readingP2A: {
            pool: ["A. 请客", "B. 不同", "C. 放", "D. 礼物", "E. 邻居"],
            questions: [
                { num: 41, q: "我的新（ ）是来自英国的夫妻，人特别友好。", answer: "E", explain: "Hàng xóm mới: 新邻居." },
                { num: 42, q: "去朋友家做客的时候，带一点儿小（ ）很有礼貌。", answer: "D", explain: "Quà nhỏ: 小礼物." },
                { num: 43, q: "南方菜和北方菜的口味和做法都有（ ）之处。", answer: "B", explain: "Điểm khác nhau: 不同的地方." },
                { num: 44, q: "今天我发工资了，晚上我（ ）请大家吃好吃的！", answer: "A", explain: "Mời khách: 请客." },
                { num: 45, q: "把红茶和杯子（ ）在桌子上，客人来了就可以喝。", answer: "C", explain: "Đặt/để: 放在桌子上." }
            ]
        },
        readingP2B: {
            pool: ["A. 的话", "B. 一边", "C. 直到", "D. 来自", "E. 感到"],
            questions: [
                { num: 46, q: "A: 明天天气好的（ ），咱们去公园坐船吧？<br>B: 好啊，我早就想去坐船了。", answer: "A", explain: "Cấu trúc ……的话，就……." },
                { num: 47, q: "A: 邻居为什么喜欢学中文？<br>B: 他们（ ）东方文化很有意思，就决定学了。", answer: "E", explain: "Cảm thấy: 感到." },
                { num: 48, q: "A: 你平时怎么练习口语？<br>B: 我喜欢（ ）听音乐，（ ）跟朋友聊天儿。", answer: "B", explain: "Cấu trúc 一边……，一边……." },
                { num: 49, q: "A: 你的新朋友是哪国人？<br>B: 她是（ ）英国的留学生。", answer: "D", explain: "Đến từ: 来自英国." },
                { num: 50, q: "A: 昨天生日晚会什么时候结束的？<br>B: 大家唱歌唱得很开心，（ ）晚上十一点多才结束。", answer: "C", explain: "Cho đến tận: 直到……才……." }
            ]
        },
        readingP3: [
            { num: 51, text: "去朋友家做客时，有的人会带水果或蛋糕，也有人带自己做的菜；不过在中国，一般不会带自己做的菜，主人会准备吃的东西。", q: "在中国去别人家做客，一般吃的东西由谁准备？", options: ["A. 主人", "B. 客人", "C. 司机"], answer: "A", explain: "Chủ nhà chuẩn bị đồ ăn (主人会准备吃的东西)." },
            { num: 52, text: "新同学来自英国，她对中国文化很感兴趣。王一雪请她有时间来家里做客，尝尝中国菜。", q: "新同学对什么感兴趣？", options: ["A. 中国文化", "B. 踢足球", "C. 买房子"], answer: "A", explain: "Quan tâm văn hóa Trung Quốc (对中国文化很感兴趣)." },
            { num: 53, text: "小李买回喜欢吃的菜，打算一边看菜谱，一边试着做一做。朋友说以后有时间就常来家里玩。", q: "小李打算怎么试着做菜？", options: ["A. 一边看菜谱，一边做", "B. 买外卖吃", "C. 让别人做"], answer: "A", explain: "Vừa xem công thức vừa thử làm." },
            { num: 54, text: "英国邻居家里有一张世界地图，上面每一个红点都是他们去过的地方。他们喝着英国红茶，聊着旅游的事。", q: "地图上的红点表示什么？", options: ["A. 他们去过的地方", "B. 公园的名字", "C. 商店的位置"], answer: "A", explain: "Những nơi họ đã từng đi qua." },
            { num: 55, text: "王一雪把饮料放进冰箱里，又把音乐声音关小了一点儿，准备等客人来。", q: "王一雪把音乐声音怎么了？", options: ["A. 关小了一点儿", "B. 开得更大了", "C. 换了一台电视"], answer: "A", explain: "Vặn nhỏ âm thanh lại một chút (关小了一点儿)." },
            { num: 56, text: "小明喜欢画画，他以后想做一名画家。生日那天收到画板和画笔，他高兴极了。", q: "小明以后想做什么？", options: ["A. 画家", "B. 警察", "C. 老师"], answer: "A", explain: "Muốn làm một họa sĩ (做一名画家)." },
            { num: 57, text: "不同地方的人有不同的饮食习惯。南方人喜欢吃米饭和鱼，北方人常吃面食，做法也不一样。去别人家做客时，了解对方的习惯会让交流更愉快。", q: "南方人和北方人在饮食上有什么不一样？", options: ["A. 喜欢吃的和做法都不一样", "B. 都不爱吃菜", "C. 每天吃一样的饭"], answer: "A", explain: "Món yêu thích và cách làm đều khác nhau." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "去别人家做客时，了解对方的习惯有什么好处？", options: ["A. 让交流更愉快", "B. 不用带礼物", "C. 可以早点回家"], answer: "A", explain: "Làm cho việc giao lưu vui vẻ hơn (让交流更愉快)." },
            { num: 59, text: "很多外国人来到中国后，发现东方文化非常特别。他们一边学习中文，一边了解中国人的生活习惯，交到了很多中国朋友。", q: "很多外国人来中国后做什么？", options: ["A. 一边学中文一边了解生活习惯", "B. 天天在家睡觉", "C. 只看电视不说话"], answer: "A", explain: "Vừa học tiếng Trung vừa tìm hiểu thói quen sinh hoạt." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "这段话主要想告诉我们什么？", options: ["A. 了解文化与习惯有助于交朋友", "B. 中文很难学", "C. 冬天不要来中国"], answer: "A", explain: "Hiểu văn hóa và thói quen giúp kết bạn." }
        ],
        writingP1: [
            { num: 61, before: "今天我请（", py: "kè", after: "），你们想吃什么就点什么！", answer: "客", explain: "请客 (qǐngkè)." },
            { num: 62, before: "南方菜跟北方菜的做法不（", py: "tóng", after: "）。", answer: "同", explain: "不同 (bùtóng)." },
            { num: 63, before: "咱们一（", py: "biān", after: "）吃蛋糕，一边聊天儿吧。", answer: "边", explain: "一边……，一边…… (yìbiān... yìbiān...)." },
            { num: 64, before: "他们感到东方的文（", py: "huà", after: "）很特别。", answer: "化", explain: "文化 (wénhuà)." },
            { num: 65, before: "客人们坐下来以后，我们一边喝茶一边聊（", py: "tiānr", after: "）。", answer: "天儿", explain: "聊天儿 (liáotiānr)." }
        ],
        writingP2: [
            { num: 66, word: "做客", py: "zuòkè", icon: "mock3_13_11", sample: "今天我去新邻居家做客，玩得很开心。" },
            { num: 67, word: "一边……，一边……", py: "yìbiān... yìbiān...", icon: "mock3_13_12", sample: "他一边看菜谱，一边试着做中国菜。" },
            { num: 68, word: "礼物", py: "lǐwù", icon: "mock3_13_13", sample: "去朋友家做客，我们常常带水果或蛋糕做礼物。" },
            { num: 69, word: "干净", py: "gānjìng", icon: "mock3_13_15", sample: "客人快来了，快把房间打扫干净吧。" },
            { num: 70, word: "东方文化", py: "dōngfāng wénhuà", icon: "mock3_13_20", sample: "他们觉得东方文化很特别，就开始学习中文。" }
        ]
    }
];