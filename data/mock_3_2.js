// ============================================================================
// DỮ LIỆU ĐỀ THI MÔ PHỎNG HSK 3 - QUYỂN 3 BÀI 2 (3_2)
// Đường dẫn: data/mock_3_2.js
// Chủ đề: 你们想吃什么就点什么 (Các bạn muốn ăn gì thì gọi món đó)
// ============================================================================

window.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};

window.HSK_MOCK_EXAMS["3_2"] = [
    {
        id: "exam_3_2_1",
        title: "Đề số 01: 你们想吃什么就点什么 (Chuẩn HSK 3 - 70 câu)",
        desc: "Kiểm tra từ vựng & ngữ pháp Bài 2: 又……又……, 疑问代词非疑问用法(2)(3)",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_2_1", caption: "在饭馆看菜单" },
                { label: "B", icon: "mock3_2_2", caption: "又饿又渴" },
                { label: "C", icon: "mock3_2_3", caption: "喝绿茶吃饺子" },
                { label: "D", icon: "mock3_2_4", caption: "拿筷子勺子和碗" },
                { label: "E", icon: "mock3_2_5", caption: "服务很热情" }
            ],
            questions: [
                { num: 1, audio: "女：家月、李文，你们看看菜单，想吃点儿什么？ 男：谢谢一雪姐，我都可以，你们点吧。", answer: "A", explain: "Từ khóa: 看看菜单 (xem thực đơn)." },
                { num: 2, audio: "女：飞了这么远，现在还真是又饿又渴。 男：那多点点儿，别客气。", answer: "B", explain: "Kết cấu '又……又……': 又饿又渴 (vừa đói vừa khát)." },
                { num: 3, audio: "女：好久没喝中国茶，也好久没吃饺子了。我想喝绿茶、吃饺子，可以吗？ 男：没问题！", answer: "C", explain: "Từ khóa: 喝绿茶、吃饺子 (uống trà xanh, ăn há cảo)." },
                { num: 4, audio: "女：服务员，再给我们拿一双筷子、一个勺子和一个碗。 男：好的，请等一下，我马上就去拿。", answer: "D", explain: "Từ khóa: 一双筷子、一个勺子和一个碗." },
                { num: 5, audio: "女：这家饭馆的服务很热情，菜也都做得很好吃。 男：你们尝尝，看喜不喜欢这些菜。", answer: "E", explain: "Từ khóa: 服务很热情 (phục vụ rất nhiệt tình)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_2_6", caption: "饭菜又便宜又好吃" },
                { label: "B", icon: "mock3_2_7", caption: "送水果请慢用" },
                { label: "C", icon: "mock3_2_8", caption: "吃鸡肉饭" },
                { label: "D", icon: "mock3_2_9", caption: "手机点外卖" },
                { label: "E", icon: "mock3_2_10", caption: "吃妈妈做的饭" }
            ],
            questions: [
                { num: 6, audio: "女：这里的饭菜又便宜又好吃，我们经常来。 男：服务员都记住我们爱吃的菜了。", answer: "A", explain: "Từ khóa: 饭菜又便宜又好吃." },
                { num: 7, audio: "女：王姐，您经常来吃饭，今天送您一些水果，请慢用。 男：谢谢，太客气了！", answer: "B", explain: "Từ khóa: 送您一些水果，请慢用." },
                { num: 8, audio: "女：这个鸡肉饭太好吃了，我要再来吃一次。 男：我也觉得很好吃。", answer: "C", explain: "Từ khóa: 鸡肉饭 (cơm thịt gà)." },
                { num: 9, audio: "男：不用拿菜单，在手机上就能看到，也可以选好了让他们给你送。 女：现在很多饭馆都能送外卖，真方便！", answer: "D", explain: "Từ khóa: 在手机上就能看到 / 送外卖." },
                { num: 10, audio: "女：现在回到中国了，每天能吃到妈妈做的饭，我真是太高兴了！ 男：妈妈做的菜最好吃了。", answer: "E", explain: "Từ khóa: 每天能吃到妈妈做的饭." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：家月、李文，你们看看菜单，想吃点儿什么？ 男：谢谢一雪姐，我都可以，你们点吧。 问：男的意思是什么？", options: ["A. 他什么都可以，让一雪他们点", "B. 他只想吃面条儿", "C. 他不想吃饭"], answer: "A", explain: "Nam nói '我都可以，你们点吧'." },
            { num: 12, audio: "男：飞了这么远，现在还真是又饿又渴。 女：那多点点儿，别客气。 问：男的现在觉得怎么样？", options: ["A. 又累又困", "B. 又饿又渴", "C. 很冷"], answer: "B", explain: "Vừa đói vừa khát (又饿又渴)." },
            { num: 13, audio: "女：好久没喝中国茶，也好久没吃饺子了。我想喝绿茶、吃饺子，可以吗？ 男：没问题。 问：女的想喝什么？", options: ["A. 咖啡", "B. 绿茶", "C. 奶茶"], answer: "B", explain: "Muốn uống trà xanh (想喝绿茶)." },
            { num: 14, audio: "男：服务员，再给我们拿一双筷子、一个勺子和一个碗。 女：好的，请等一下，我马上就去拿。 问：服务员什么时候去拿？", options: ["A. 马上", "B. 明天", "C. 晚上"], answer: "A", explain: "Ngay lập tức (我马上就去拿)." },
            { num: 15, audio: "女：你们尝尝，看喜不喜欢这些菜。 男：哪个菜都好吃。您点的这些菜真不错。 问：男的觉得这些菜怎么样？", options: ["A. 哪个菜都好吃", "B. 太咸了", "C. 很少"], answer: "A", explain: "Món nào cũng ngon (哪个菜都好吃)." },
            { num: 16, audio: "男：这里的饭菜又便宜又好吃，我们经常来。 女：服务员都记住我们爱吃的菜了。 问：关于这家饭馆，可以知道什么？", options: ["A. 饭菜又便宜又好吃", "B. 离机场很远", "C. 没有水果"], answer: "A", explain: "Cơm canh vừa rẻ vừa ngon (饭菜又便宜又好吃)." },
            { num: 17, audio: "女：王姐，您经常来吃饭，今天送您一些水果，请慢用。 男：谢谢！ 问：服务员为什么送水果？", options: ["A. 因为王姐经常来吃饭", "B. 因为今天是生日", "C. 因为菜卖完了"], answer: "A", explain: "Vì chị Vương thường xuyên đến ăn (您经常来吃饭)." },
            { num: 18, audio: "男：这个鸡肉饭太好吃了，我要再来吃一次。 女：你可以拿走这张菜单，看看下次还吃点儿什么。 问：女的想再来吃什么？", options: ["A. 鸡肉饭", "B. 包子", "C. 冰激凌"], answer: "A", explain: "Muốn ăn lại cơm thịt gà (这个鸡肉饭太好吃了)." },
            { num: 19, audio: "女：他们家还能送外卖？ 男：对，现在很多饭馆都能送外卖，想吃什么就点什么。 问：男的意思是什么？", options: ["A. 很多饭馆都能送外卖", "B. 不能点外卖", "C. 只能去店里吃"], answer: "A", explain: "Nhiều quán ăn có thể giao đồ ăn mang về." },
            { num: 20, audio: "男：快要考试的时候又忙又累，没时间出去吃饭，我可能好几天只吃方便面。 问：快要考试的时候，说话人经常吃什么？", options: ["A. 方便面", "B. 蛋糕", "C. 饺子"], answer: "A", explain: "Có thể nhiều ngày chỉ ăn mì ăn liền (只吃方便面)." }
        ],
        listeningP3: [
            { num: 21, audio: "在饭馆，王一雪、刘明、白家月和李文在点菜。王一雪让他们看菜单点菜，李文说自己都可以，飞了这么远现在又饿又渴。王一雪让他们多点点儿，别客气。白家月说好久没喝中国茶、没吃饺子了，想喝绿茶、吃饺子，王一雪说没问题。 问：他们在饭馆做什么？", options: ["A. 点菜", "B. 买衣服", "C. 写日记"], answer: "A", explain: "Họ đang gọi món ở quán ăn (在饭馆点菜)." },
            { num: 22, audio: "在饭馆，王一雪、刘明、白家月和李文在点菜。王一雪让他们看菜单点菜，李文说自己都可以，飞了这么远现在又饿又渴。王一雪让他们多点点儿，别客气。白家月说好久没喝中国茶、没吃饺子了，想喝绿茶、吃饺子，王一雪说没问题。 问：白家月想吃什么？", options: ["A. 饺子", "B. 包子", "C. 面条儿"], answer: "A", explain: "Muốn uống trà xanh, ăn há cảo (想喝绿茶、吃饺子)." },
            { num: 23, audio: "在饭馆，王一雪让服务员再拿一双筷子、一个勺子和一个碗，服务员说马上就去拿。王一雪说这家饭馆服务很热情，菜也好吃，饭菜又便宜又好吃，他们经常来，服务员都记住他们爱吃的菜了，今天还送了一些水果。 问：王一雪让服务员拿什么？", options: ["A. 一双筷子、一个勺子和一个碗", "B. 菜单", "C. 咖啡"], answer: "A", explain: "Một đôi đũa, một cái thìa và một cái bát." },
            { num: 24, audio: "在饭馆，王一雪让服务员再拿一双筷子、一个勺子和一个碗，服务员说马上就去拿。王一雪说这家饭馆服务很热情，菜也好吃，饭菜又便宜又好吃，他们经常来，服务员都记住他们爱吃的菜了，今天还送了一些水果。 问：这家饭馆的服务怎么样？", options: ["A. 很热情", "B. 很慢", "C. 不好"], answer: "A", explain: "Phục vụ rất nhiệt tình (服务很热情)." },
            { num: 25, audio: "白家月觉得鸡肉饭太好吃了，要再来吃一次。王一雪说不用拿菜单，在手机上就能看到，也可以选好了送外卖。白家月听说现在很多饭馆都能送外卖，想吃什么就点什么，觉得太方便了。 问：白家月觉得什么菜太好吃了？", options: ["A. 鸡肉饭", "B. 鱼肉", "C. 羊肉"], answer: "A", explain: "Cơm thịt gà rất ngon (鸡肉饭太好吃了)." },
            { num: 26, audio: "白家月觉得鸡肉饭太好吃了，要再来吃一次。王一雪说不用拿菜单，在手机上就能看到，也可以选好了送外卖。白家月听说现在很多饭馆都能送外卖，想吃什么就点什么，觉得太方便了。 问：为什么说不用拿菜单？", options: ["A. 手机上就能看到", "B. 菜单丢了", "C. 饭馆没有菜单"], answer: "A", explain: "Trên điện thoại là có thể xem được (在手机上就能看到)." },
            { num: 27, audio: "白家月觉得鸡肉饭太好吃了，要再来吃一次。王一雪说不用拿菜单，在手机上就能看到，也可以选好了送外卖。白家月听说现在很多饭馆都能送外卖，想吃什么就点什么，觉得太方便了。 问：白家月觉得送外卖怎么样？", options: ["A. 很方便", "B. 很贵", "C. 很慢"], answer: "A", explain: "Rất tiện lợi (太方便了)." },
            { num: 28, audio: "在李文家，李文写日记说，这些年在国外很少自己做饭，早饭吃面包或蛋糕、喝咖啡，午饭晚饭在外面吃。快要考试时又忙又累，没时间出去吃饭，可能好几天只吃方便面。现在回到中国，每天能吃到妈妈做的饭，他非常高兴。 问：李文在国外经常自己做饭吗？", options: ["A. 很少自己做饭", "B. 每天都做饭", "C. 经常做中国菜"], answer: "A", explain: "Ở nước ngoài ít khi tự nấu ăn (很少自己做饭)." },
            { num: 29, audio: "在李文家，李文写日记说，这些年在国外很少自己做饭，早饭吃面包或蛋糕、喝咖啡，午饭晚饭在外面吃。快要考试时又忙又累，没时间出去吃饭，可能好几天只吃方便面。现在回到中国，每天能吃到妈妈做的饭，他非常高兴。 问：快要考试的时候，李文为什么可能只吃方便面？", options: ["A. 又忙又累，没时间出去吃饭", "B. 妈妈不在家", "C. 喜欢吃方便面"], answer: "A", explain: "Vừa bận vừa mệt, không có thời gian ra ngoài ăn." },
            { num: 30, audio: "在李文家，李文写日记说，这些年在国外很少自己做饭，早饭吃面包或蛋糕、喝咖啡，午饭晚饭在外面吃。快要考试时又忙又累，没时间出去吃饭，可能好几天只吃方便面。现在回到中国，每天能吃到妈妈做的饭，他非常高兴。 问：回到中国后，李文为什么很高兴？", options: ["A. 每天能吃到妈妈做的饭", "B. 不用考试了", "C. 买了很多新衣服"], answer: "A", explain: "Mỗi ngày được ăn cơm mẹ nấu (每天能吃到妈妈做的饭)." }
        ],
        readingP1A: {
            pool: [
                "A. 谢谢一雪姐，我都可以，你们点吧。",
                "B. 好久没喝中国茶，也好久没吃饺子了。我想喝绿茶、吃饺子，可以吗？",
                "C. 好的，请等一下，我马上就去拿。",
                "D. 哪个菜都好吃。您点的这些菜真不错。",
                "E. 没问题，你们看看还想吃什么。"
            ],
            questions: [
                { num: 31, q: "家月、李文，你们看看菜单，想吃点儿什么？", answer: "A", explain: "Lý Văn nói mình sao cũng được, mọi người gọi món đi." },
                { num: 32, q: "你们喝什么饮料？", answer: "B", explain: "Bạch Giai Nguyệt muốn uống trà xanh và ăn há cảo." },
                { num: 33, q: "服务员，再给我们拿一双筷子、一个勺子和一个碗。", answer: "C", explain: "Nhân viên phục vụ đáp đi lấy ngay." },
                { num: 34, q: "你们尝尝，看喜不喜欢这些菜。", answer: "D", explain: "Khen món nào cũng ngon." },
                { num: 35, q: "我想喝绿茶、吃饺子，可以吗？", answer: "E", explain: "Vương Nhất Tuyết nói không vấn đề gì." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 这里的饭菜又便宜又好吃，我们经常来。",
                "B. 王姐，您经常来吃饭，今天送您一些水果，请慢用。",
                "C. 不用拿菜单，在手机上就能看到，也可以选好了让他们给你送。",
                "D. 现在回到中国了，每天能吃到妈妈做的饭，我真是太高兴了！",
                "E. 快要考试的时候又忙又累，没时间出去吃饭，我可能好几天只吃方便面。"
            ],
            questions: [
                { num: 36, q: "这家饭馆怎么样？", answer: "A", explain: "Cơm canh vừa rẻ vừa ngon, thường xuyên đến." },
                { num: 37, q: "服务员跟王一雪说什么了？", answer: "B", explain: "Tặng chị Vương ít trái cây, chúc dùng ngon miệng." },
                { num: 38, q: "我想拿走这张菜单，看看下次还吃点儿什么。", answer: "C", explain: "Không cần lấy thực đơn, xem trên điện thoại được." },
                { num: 39, q: "快要考试的时候，你经常吃什么？", answer: "E", explain: "Có thể nhiều ngày chỉ ăn mì ăn liền." },
                { num: 40, q: "回到中国以后，你觉得怎么样？", answer: "D", explain: "Mỗi ngày ăn được cơm mẹ nấu nên rất vui." }
            ]
        },
        readingP2A: {
            pool: ["A. 菜单", "B. 客气", "C. 热情", "D. 方便", "E. 简单"],
            questions: [
                { num: 41, q: "你们看看（ ），想吃点儿什么？", answer: "A", explain: "Thực đơn: 菜单." },
                { num: 42, q: "那多点点儿，别（ ）。", answer: "B", explain: "Khách sáo: 别客气." },
                { num: 43, q: "这家饭馆的服务很（ ）。", answer: "C", explain: "Nhiệt tình: 热情." },
                { num: 44, q: "现在很多饭馆都能送外卖，真是太（ ）了！", answer: "D", explain: "Tiện lợi: 方便." },
                { num: 45, q: "有时候妈妈只做几个（ ）的菜，我也非常爱吃。", answer: "E", explain: "Đơn giản: 简单." }
            ]
        },
        readingP2B: {
            pool: ["A. 饿", "B. 渴", "C. 尝", "D. 记", "E. 只"],
            questions: [
                { num: 46, q: "A: 飞了这么远，你现在觉得怎么样？ / B: 真是又（ ）又渴。", answer: "A", explain: "Đói: 饿." },
                { num: 47, q: "A: 想喝点儿什么吗？ / B: 我现在有点儿（ ），想喝绿茶。", answer: "B", explain: "Khát: 渴." },
                { num: 48, q: "A: 这些菜看起来很好吃！ / B: 你（ ）尝，看喜欢不喜欢。", answer: "C", explain: "Nếm: 尝尝." },
                { num: 49, q: "A: 服务员怎么知道我们爱吃什么？ / B: 因为服务员都（ ）住我们爱吃的菜了。", answer: "D", explain: "Nhớ: 记住." },
                { num: 50, q: "A: 没时间出去吃饭，你吃什么？ / B: 我可能好几天（ ）吃方便面。", answer: "E", explain: "Chỉ: 只." }
            ]
        },
        readingP3: [
            { num: 51, text: "飞了这么远，现在还真是又饿又渴。白家月说好久没喝中国茶，也好久没吃饺子了，想喝绿茶、吃饺子。", q: "白家月想喝什么？", options: ["A. 绿茶", "B. 咖啡", "C. 奶茶"], answer: "A", explain: "Muốn uống trà xanh (想喝绿茶)." },
            { num: 52, text: "王一雪让服务员再拿一双筷子、一个勺子和一个碗，服务员说马上就去拿。", q: "服务员拿什么？", options: ["A. 筷子、勺子和碗", "B. 菜单和茶", "C. 蛋糕和水果"], answer: "A", explain: "Đũa, thìa và bát." },
            { num: 53, text: "这里的饭菜又便宜又好吃，我们经常来，服务员都记住我们爱吃的菜了。", q: "这里的饭菜怎么样？", options: ["A. 又便宜又好吃", "B. 又贵又辣", "C. 很难吃"], answer: "A", explain: "Vừa rẻ vừa ngon." },
            { num: 54, text: "王姐，您经常来吃饭，今天送您一些水果，请慢用。", q: "今天送什么？", options: ["A. 水果", "B. 蛋糕", "C. 饮料"], answer: "A", explain: "Tặng trái cây (送您一些水果)." },
            { num: 55, text: "这个鸡肉饭太好吃了，我要再来吃一次。", q: "说话人想再来吃什么？", options: ["A. 鸡肉饭", "B. 饺子", "C. 面包"], answer: "A", explain: "Cơm thịt gà (鸡肉饭)." },
            { num: 56, text: "现在很多饭馆都能送外卖，想吃什么就点什么，真方便！", q: "现在很多饭馆都能做什么？", options: ["A. 送外卖", "B. 免费送车", "C. 教做饭"], answer: "A", explain: "Giao đồ ăn mang về (送外卖)." },
            { num: 57, text: "这些年在国外，我很少自己做饭。早饭吃一个面包，有时候吃一块蛋糕，再喝一杯咖啡。", q: "李文在国外早饭经常吃什么？", options: ["A. 面包", "B. 饺子", "C. 方便面"], answer: "A", explain: "Bánh mì (吃一个面包)." },
            { num: 58, text: "快要考试的时候又忙又累，没时间出去吃饭，我可能好几天只吃方便面。", q: "快要考试时为什么没时间出去吃饭？", options: ["A. 又忙又累", "B. 下大雨", "C. 饭馆关门了"], answer: "A", explain: "Vừa bận vừa mệt (又忙又累)." },
            { num: 59, text: "现在回到中国了，每天能吃到妈妈做的饭，我真是太高兴了！", q: "回到中国后，每天能吃到谁做的饭？", options: ["A. 妈妈", "B. 朋友", "C. 老师"], answer: "A", explain: "Mẹ nấu (妈妈做的饭)." },
            { num: 60, text: "有时候妈妈只做几个简单的菜，我也非常爱吃，因为什么都没有妈妈做的饭好吃。", q: "为什么妈妈做的简单菜他也非常爱吃？", options: ["A. 什么都没有妈妈做的饭好吃", "B. 菜里有很多肉", "C. 饭馆太远"], answer: "A", explain: "Không gì ngon bằng cơm mẹ nấu." }
        ],
        writingP1: [
            { num: 61, before: "飞了这么远，现在真是又（", py: "è", after: "）又渴。", answer: "饿", explain: "饿 (è): đói." },
            { num: 62, before: "那多点点儿，别（", py: "kèqi", after: "）。", answer: "客气", explain: "客气 (kèqi): khách sáo." },
            { num: 63, before: "请等一下，我（", py: "mǎshàng", after: "）就去拿。", answer: "马上", explain: "马上 (mǎshàng): ngay lập tức." },
            { num: 64, before: "想吃什么就点什么，真（", py: "fāngbiàn", after: "）！", answer: "方便", explain: "方便 (fāngbiàn): tiện lợi." },
            { num: 65, before: "早饭吃一个面包，有时候吃一块（", py: "dàngāo", after: "）。", answer: "蛋糕", explain: "蛋糕 (dàngāo): bánh kem/bánh ngọt." }
        ],
        writingP2: [
            { num: 66, word: "菜单", py: "càidān", icon: "mock3_2_1", sample: "你们看看菜单，想吃点儿什么？" },
            { num: 67, word: "筷子", py: "kuàizi", icon: "mock3_2_4", sample: "再给我们拿一双筷子、一个勺子和一个碗。" },
            { num: 68, word: "热情", py: "rèqíng", icon: "mock3_2_5", sample: "这家饭馆的服务很热情。" },
            { num: 69, word: "外卖", py: "wàimài", icon: "mock3_2_9", sample: "现在很多饭馆都能送外卖。" },
            { num: 70, word: "方便面", py: "fāngbiànmiàn", icon: "mock3_2_10", sample: "快要考试的时候，我可能好几天只吃方便面。" }
        ]
    },
    {
        id: "exam_3_2_2",
        title: "Đề số 02: 你们想吃什么就点什么 (Luyện tập mở rộng - 70 câu)",
        desc: "Đề luyện tập mở rộng củng cố từ vựng & điểm ngữ pháp Bài 2.",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_2_11", caption: "喝绿茶" },
                { label: "B", icon: "mock3_2_12", caption: "吃饺子" },
                { label: "C", icon: "mock3_2_13", caption: "拿勺子" },
                { label: "D", icon: "mock3_2_14", caption: "尝尝菜" },
                { label: "E", icon: "mock3_2_15", caption: "吃蛋糕喝咖啡" }
            ],
            questions: [
                { num: 1, audio: "女：好久没喝中国茶了，我想喝绿茶，可以吗？ 男：没问题！", answer: "A", explain: "Từ khóa: 喝绿茶 (uống trà xanh)." },
                { num: 2, audio: "男：好久没吃饺子了，今天我们点饺子吧。 女：好啊，我也喜欢吃饺子。", answer: "B", explain: "Từ khóa: 吃饺子 (ăn há cảo)." },
                { num: 3, audio: "女：请帮我拿一个勺子，我想喝汤。 男：好的，马上拿来。", answer: "C", explain: "Từ khóa: 拿一个勺子 (lấy một cái thìa)." },
                { num: 4, audio: "男：这些菜都做好了，你们尝尝，看喜不喜欢。 女：真好吃！", answer: "D", explain: "Từ khóa: 你们尝尝 (các bạn nếm thử)." },
                { num: 5, audio: "女：早饭我吃一个面包，有时候吃一块蛋糕，再喝一杯咖啡。 男：很简单的早饭。", answer: "E", explain: "Từ khóa: 吃一块蛋糕，再喝一杯咖啡." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_2_16", caption: "吃方便面" },
                { label: "B", icon: "mock3_2_17", caption: "用筷子吃饭" },
                { label: "C", icon: "mock3_2_18", caption: "选好外卖" },
                { label: "D", icon: "mock3_2_19", caption: "吃简单的菜" },
                { label: "E", icon: "mock3_2_20", caption: "饭馆人很多" }
            ],
            questions: [
                { num: 6, audio: "男：快要考试的时候没时间出去吃饭，我好几天只吃方便面。 女：太辛苦了。", answer: "A", explain: "Từ khóa: 只吃方便面 (chỉ ăn mì ăn liền)." },
                { num: 7, audio: "女：你用筷子用得越来越好了！ 男：谢谢，刚开始觉得有点儿难。", answer: "B", explain: "Từ khóa: 用筷子 (dùng đũa)." },
                { num: 8, audio: "男：在手机上选好了就可以让他们给你送外卖。 女：真方便。", answer: "C", explain: "Từ khóa: 选好了让他们给你送." },
                { num: 9, audio: "女：有时候妈妈只做几个简单的菜，我也非常爱吃。 男：家常菜最香。", answer: "D", explain: "Từ khóa: 只做几个简单的菜." },
                { num: 10, audio: "男：这家饭馆的饭菜又便宜又好吃，每天来吃饭的人很多。 女：是啊。", answer: "E", explain: "Từ khóa: 又便宜又好吃 / 每天来吃饭的人很多." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：你们看看菜单，想吃点儿什么？ 男：我都可以，你们点吧。 问：男的想吃什么？", options: ["A. 什么都可以", "B. 只吃鱼肉", "C. 不吃肉"], answer: "A", explain: "Nam nói 我都可以." },
            { num: 12, audio: "男：飞了这么远，现在还真是又饿又渴。 问：男的为什么又饿又渴？", options: ["A. 飞了这么远", "B. 刚起床", "C. 跑了五公里"], answer: "A", explain: "Vì bay xa như vậy (飞了这么远)." },
            { num: 13, audio: "女：好久没喝中国茶，也好久没吃饺子了。 问：女的好久没吃什么？", options: ["A. 饺子", "B. 蛋糕", "C. 方便面"], answer: "A", explain: "Há cảo (也好久没吃饺子了)." },
            { num: 14, audio: "男：再给我们拿一双筷子、一个勺子和一个碗。 问：男的要拿几双筷子？", options: ["A. 一双", "B. 两双", "C. 三双"], answer: "A", explain: "Một đôi đũa (一双筷子)." },
            { num: 15, audio: "女：这家饭馆的服务很热情，菜也都做得很好吃。 问：这家饭馆的菜怎么样？", options: ["A. 很好吃", "B. 很贵", "C. 很少"], answer: "A", explain: "Rất ngon (菜也都做得很好吃)." },
            { num: 16, audio: "男：哪个菜都好吃。您点的这些菜真不错。 问：男的意思是什么？", options: ["A. 点的所有菜都好吃", "B. 只有一个菜好吃", "C. 菜不好吃"], answer: "A", explain: "Món nào cũng ngon (哪个菜都好吃)." },
            { num: 17, audio: "女：这里的饭菜又便宜又好吃，我们经常来。 问：他们经常来这家饭馆吗？", options: ["A. 经常来", "B. 从来不来", "C. 只来过一次"], answer: "A", explain: "Thường xuyên đến (我们经常来)." },
            { num: 18, audio: "男：王姐，您经常来吃饭，今天送您一些水果，请慢用。 问：今天送了什么？", options: ["A. 一些水果", "B. 一张菜单", "C. 一杯茶"], answer: "A", explain: "Ít trái cây (送您一些水果)." },
            { num: 19, audio: "女：这个鸡肉饭太好吃了，我要再来吃一次。 问：女的觉得鸡肉饭怎么样？", options: ["A. 太好吃了", "B. 太咸了", "C. 太凉了"], answer: "A", explain: "Ngon lắm (太好吃了)." },
            { num: 20, audio: "男：现在很多饭馆都能送外卖，想吃什么就点什么。 问：现在点外卖方便吗？", options: ["A. 很方便", "B. 不方便", "C. 没法点"], answer: "A", explain: "Rất tiện lợi (真方便)." }
        ],
        listeningP3: [
            { num: 21, audio: "王一雪、刘明、白家月和李文在饭馆点菜。李文说自己都可以，现在又饿又渴。白家月说好久没喝中国茶、没吃饺子，想喝绿茶、吃饺子。 问：白家月想喝什么茶？", options: ["A. 绿茶", "B. 红茶", "C. 奶茶"], answer: "A", explain: "Trà xanh (绿茶)." },
            { num: 22, audio: "王一雪、刘明、白家月和李文在饭馆点菜。李文说自己都可以，现在又饿又渴。白家月说好久没喝中国茶、没吃饺子，想喝绿茶、吃饺子。 问：谁说自己都可以？", options: ["A. 李文", "B. 服务员", "C. 老板"], answer: "A", explain: "Lý Văn (李文)." },
            { num: 23, audio: "王一雪让服务员拿一双筷子、一个勺子和一个碗，服务员说马上就去拿。王一雪说这家饭馆服务热情，饭菜又便宜又好吃，他们经常来，今天还送了水果。 问：服务员说什么时候拿？", options: ["A. 马上", "B. 明天", "C. 下午"], answer: "A", explain: "Ngay lập tức (马上)." },
            { num: 24, audio: "王一雪让服务员拿一双筷子、一个勺子和一个碗，服务员说马上就去拿。王一雪说这家饭馆服务热情，饭菜又便宜又好吃，他们经常来，今天还送了水果。 问：为什么送水果？", options: ["A. 因为经常来吃饭", "B. 因为买了很多", "C. 因为过节"], answer: "A", explain: "Vì thường xuyên đến ăn." },
            { num: 25, audio: "白家月觉得鸡肉饭太好吃了，要再来吃一次。王一雪说不用拿菜单，手机上能看到，也可以选好了送外卖。白家月觉得太方便了。 问：白家月想再来吃什么？", options: ["A. 鸡肉饭", "B. 羊肉", "C. 面包"], answer: "A", explain: "Cơm thịt gà (鸡肉饭)." },
            { num: 26, audio: "白家月觉得鸡肉饭太好吃了，要再来吃一次。王一雪说不用拿菜单，手机上能看到，也可以选好了送外卖。白家月觉得太方便了。 问：在哪儿能看到菜单？", options: ["A. 手机上", "B. 报纸上", "C. 电视上"], answer: "A", explain: "Trên điện thoại (在手机上)." },
            { num: 27, audio: "白家月觉得鸡肉饭太好吃了，要再来吃一次。王一雪说不用拿菜单，手机上能看到，也可以选好了送外卖。白家月觉得太方便了。 问：现在很多饭馆能做什么？", options: ["A. 送外卖", "B. 免费停车", "C. 唱卡拉OK"], answer: "A", explain: "Giao đồ ăn mang về (送外卖)." },
            { num: 28, audio: "李文在国外很少自己做饭，早饭吃面包或蛋糕、喝咖啡，午饭晚饭在外面吃。快要考试时又忙又累，可能好几天只吃方便面。回到中国后，每天能吃到妈妈做的饭，他非常高兴。 问：李文在国外早饭喝什么？", options: ["A. 咖啡", "B. 绿茶", "C. 牛奶"], answer: "A", explain: "Cà phê (喝一杯咖啡)." },
            { num: 29, audio: "李文在国外很少自己做饭，早饭吃面包或蛋糕、喝咖啡，午饭晚饭在外面吃。快要考试时又忙又累，可能好几天只吃方便面。回到中国后，每天能吃到妈妈做的饭，他非常高兴。 问：快要考试时他吃什么？", options: ["A. 可能只吃方便面", "B. 每天吃大餐", "C. 不吃饭"], answer: "A", explain: "Có thể chỉ ăn mì ăn liền." },
            { num: 30, audio: "李文在国外很少自己做饭，早饭吃面包或蛋糕、喝咖啡，午饭晚饭在外面吃。快要考试时又忙又累，可能好几天只吃方便面。回到中国后，每天能吃到妈妈做的饭，他非常高兴。 问：回到中国后他怎么样？", options: ["A. 非常高兴", "B. 很伤心", "C. 很生病"], answer: "A", explain: "Rất vui (真是太高兴了)." }
        ],
        readingP1A: {
            pool: [
                "A. 谢谢一雪姐，我都可以，你们点吧。",
                "B. 我想喝绿茶、吃饺子，可以吗？",
                "C. 好的，请等一下，我马上就去拿。",
                "D. 哪个菜都好吃。您点的这些菜真不错。",
                "E. 没问题，你们看看还想吃什么。"
            ],
            questions: [
                { num: 31, q: "你们看看菜单，想吃点儿什么？", answer: "A", explain: "我都可以，你们点吧." },
                { num: 32, q: "你们喝什么饮料？吃什么？", answer: "B", explain: "我想喝绿茶、吃饺子，可以吗？" },
                { num: 33, q: "再给我们拿一双筷子、一个勺子和一个碗。", answer: "C", explain: "好的，请等一下，我马上就去拿。" },
                { num: 34, q: "你们尝尝这些菜怎么样？", answer: "D", explain: "哪个菜都好吃。" },
                { num: 35, q: "我想喝绿茶、吃饺子，行吗？", answer: "E", explain: "没问题。" }
            ]
        },
        readingP1B: {
            pool: [
                "A. 这里的饭菜又便宜又好吃，我们经常来。",
                "B. 今天送您一些水果，请慢用。",
                "C. 不用拿菜单，在手机上就能看到，也可以选好了让他们给你送。",
                "D. 现在回到中国了，每天能吃到妈妈做的饭，我真是太高兴了！",
                "E. 快要考试的时候又忙又累，没时间出去吃饭，我可能好几天只吃方便面。"
            ],
            questions: [
                { num: 36, q: "你们为什么经常来这家饭馆？", answer: "A", explain: "饭菜又便宜又好吃." },
                { num: 37, q: "服务员为什么送水果？", answer: "B", explain: "您经常来吃饭，今天送您一些水果。" },
                { num: 38, q: "怎么点外卖？", answer: "C", explain: "在手机上就能看到，也可以选好了送。" },
                { num: 39, q: "快要考试时你吃什么？", answer: "E", explain: "可能好几天只吃方便面。" },
                { num: 40, q: "回到中国你高兴吗？", answer: "D", explain: "每天能吃到妈妈做的饭，太高兴了！" }
            ]
        },
        readingP2A: {
            pool: ["A. 又", "B. 客气", "C. 热情", "D. 选", "E. 简单"],
            questions: [
                { num: 41, q: "现在还真是（ ）饿又渴。", answer: "A", explain: "又……又……: 又饿又渴." },
                { num: 42, q: "别（ ），多点点儿。", answer: "B", explain: "别客气." },
                { num: 43, q: "这家饭馆的服务很（ ）。", answer: "C", explain: "服务很热情." },
                { num: 44, q: "可以在手机上（ ）好了让他们送。", answer: "D", explain: "选好: 选好了." },
                { num: 45, q: "有时候妈妈只做几个（ ）的菜。", answer: "E", explain: "简单的菜." }
            ]
        },
        readingP2B: {
            pool: ["A. 饿", "B. 渴", "C. 尝", "D. 记", "E. 只"],
            questions: [
                { num: 46, q: "A: 你现在很（ ）吗？ / B: 是啊，午饭还没吃呢。", answer: "A", explain: "饿." },
                { num: 47, q: "A: 想喝点儿什么？ / B: 有点儿（ ），想喝茶。", answer: "B", explain: "渴." },
                { num: 48, q: "A: 菜做好了！ / B: 快（ ）尝吧。", answer: "C", explain: "尝尝." },
                { num: 49, q: "A: 服务员怎么知道我们爱吃什么？ / B: 都（ ）住了。", answer: "D", explain: "记住." },
                { num: 50, q: "A: 忙的时候你吃什么？ / B: （ ）吃方便面。", answer: "E", explain: "只吃方便面." }
            ]
        },
        readingP3: [
            { num: 51, text: "飞了这么远，现在还真是又饿又渴。我想喝绿茶、吃饺子。", q: "说话人想吃什么？", options: ["A. 饺子", "B. 面包", "C. 蛋糕"], answer: "A", explain: "Há cảo (吃饺子)." },
            { num: 52, text: "再给我们拿一双筷子、一个勺子和一个碗。", q: "要拿一个什么？", options: ["A. 一个勺子和一个碗", "B. 一张菜单", "C. 一杯咖啡"], answer: "A", explain: "Một thìa và một bát." },
            { num: 53, text: "这里的饭菜又便宜又好吃，我们经常来。", q: "饭菜怎么样？", options: ["A. 又便宜又好吃", "B. 又贵又难吃", "C. 很辣"], answer: "A", explain: "Vừa rẻ vừa ngon." },
            { num: 54, text: "今天送您一些水果，请慢用。", q: "送了什么？", options: ["A. 水果", "B. 饮料", "C. 米饭"], answer: "A", explain: "Trái cây." },
            { num: 55, text: "这个鸡肉饭太好吃了，我要再来吃一次。", q: "哪个菜太好吃了？", options: ["A. 鸡肉饭", "B. 鱼肉", "C. 绿茶"], answer: "A", explain: "Cơm thịt gà." },
            { num: 56, text: "现在很多饭馆都能送外卖，想吃什么就点什么。", q: "很多饭馆都能做什么？", options: ["A. 送外卖", "B. 免费送水果", "C. 开车接送"], answer: "A", explain: "Giao đồ ăn mang về." },
            { num: 57, text: "早饭吃一个面包，有时候吃一块蛋糕，再喝一杯咖啡。", q: "有时候早饭吃什么？", options: ["A. 蛋糕", "B. 饺子", "C. 鸡肉饭"], answer: "A", explain: "Bánh ngọt/bánh kem." },
            { num: 58, text: "快要考试的时候又忙又累，我可能好几天只吃方便面。", q: "快要考试时可能只吃什么？", options: ["A. 方便面", "B. 水果", "C. 蛋糕"], answer: "A", explain: "Mì ăn liền." },
            { num: 59, text: "现在回到中国了，每天能吃到妈妈做的饭，我真是太高兴了！", q: "回到中国后为什么高兴？", options: ["A. 每天能吃到妈妈做的饭", "B. 放假了", "C. 买到便宜机票"], answer: "A", explain: "Mỗi ngày ăn được cơm mẹ nấu." },
            { num: 60, text: "什么都没有妈妈做的饭好吃。", q: "说话人觉得谁做的饭最好吃？", options: ["A. 妈妈", "B. 饭馆厨师", "C. 朋友"], answer: "A", explain: "Mẹ (妈妈)." }
        ],
        writingP1: [
            { num: 61, before: "你们看看（", py: "càidān", after: "），想吃点儿什么？", answer: "菜单", explain: "菜单 (càidān): thực đơn." },
            { num: 62, before: "好久没喝中国（", py: "chá", after: "）了。", answer: "茶", explain: "茶 (chá): trà." },
            { num: 63, before: "这家饭馆的服务很（", py: "rèqíng", after: "）。", answer: "热情", explain: "热情 (rèqíng): nhiệt tình." },
            { num: 64, before: "现在很多饭馆都能送（", py: "wàimài", after: "）。", answer: "外卖", explain: "外卖 (wàimài): đồ ăn mang về." },
            { num: 65, before: "有时候妈妈只做几个（", py: "jiǎndān", after: "）的菜。", answer: "简单", explain: "简单 (jiǎndān): đơn giản." }
        ],
        writingP2: [
            { num: 66, word: "绿茶", py: "lǜchá", icon: "mock3_2_11", sample: "我想喝绿茶，可以吗？" },
            { num: 67, word: "饺子", py: "jiǎozi", icon: "mock3_2_12", sample: "好久没吃饺子了。" },
            { num: 68, word: "勺子", py: "sháozi", icon: "mock3_2_13", sample: "再给我们拿一个勺子。" },
            { num: 69, word: "尝", py: "cháng", icon: "mock3_2_14", sample: "你们尝尝，看喜不喜欢这些菜。" },
            { num: 70, word: "蛋糕", py: "dàngāo", icon: "mock3_2_15", sample: "有时候早饭吃一块蛋糕。" }
        ]
    }
];