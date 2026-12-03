// ============================================================================
// DỮ LIỆU ĐỀ THI MÔ PHỎNG HSK 3 - QUYỂN 3 BÀI 3 (3_3)
// Đường dẫn: data/mock_3_3.js
// Chủ đề: 这个小区挺好的 (Khu chung cư này khá tốt)
// ============================================================================

window.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};

window.HSK_MOCK_EXAMS["3_3"] = [
    {
        id: "exam_3_3_1",
        title: "Đề số 01: 这个小区挺好的 (Chuẩn HSK 3 - 70 câu)",
        desc: "Kiểm tra từ vựng & 3 điểm ngữ pháp Bài 3: 挺……的, 程度补语“坏了”, “就”和“才”",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_3_1", caption: "一层带小花园" },
                { label: "B", icon: "mock3_3_2", caption: "新买的冰箱" },
                { label: "C", icon: "mock3_3_3", caption: "打扫卫生间" },
                { label: "D", icon: "mock3_3_4", caption: "去银行办信用卡" },
                { label: "E", icon: "mock3_3_5", caption: "买纸箱准备搬家" }
            ],
            questions: [
                { num: 1, audio: "女：我不喜欢住一层。 男：这个一层带一个小花园，我觉得咱们可以去看看。", answer: "A", explain: "Từ khóa: 一层带一个小花园 (tầng 1 kèm một vườn hoa nhỏ)." },
                { num: 2, audio: "女：冰箱不能用，这些吃的东西放在哪儿？ 男：不可能吧？冰箱是新买的，我来看看。", answer: "B", explain: "Từ khóa: 冰箱是新买的 (tủ lạnh mới mua)." },
                { num: 3, audio: "女：洗衣机也坏了吗？ 男：没坏，但是卫生间没打扫好，还不能洗衣服。", answer: "C", explain: "Từ khóa: 卫生间没打扫好 (nhà vệ sinh chưa dọn sạch)." },
                { num: 4, audio: "女：咱们办张信用卡吧，花的钱可以慢慢还。 男：好啊！中国银行很近，走路几分钟就能到。", answer: "D", explain: "Từ khóa: 办张信用卡 / 中国银行 (làm thẻ tín dụng ở ngân hàng)." },
                { num: 5, audio: "男：我觉得这个星期就能搬家。我明天去买一些纸箱，很快就能准备好。 女：需要准备的东西挺多的。", answer: "E", explain: "Từ khóa: 买一些纸箱 (mua thùng giấy chuyển nhà)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_3_6", caption: "走的时候忘关灯" },
                { label: "B", icon: "mock3_3_7", caption: "新空调和洗衣机" },
                { label: "C", icon: "mock3_3_8", caption: "这几天忙坏了" },
                { label: "D", icon: "mock3_3_9", caption: "请朋友帮忙搬家" },
                { label: "E", icon: "mock3_3_10", caption: "找搬家公司" }
            ],
            questions: [
                { num: 6, audio: "女：我今天早上来的时候，灯还开着。 男：我这几天忙坏了，可能走的时候忘关了。", answer: "A", explain: "Từ khóa: 走的时候忘关灯 (lúc đi quên tắt đèn)." },
                { num: 7, audio: "男：房子里面也不错，空调和洗衣机都是新的。 女：那挺好的。", answer: "B", explain: "Từ khóa: 空调和洗衣机都是新的 (điều hòa và máy giặt đều mới)." },
                { num: 8, audio: "男：这几天又是收拾房间又是买东西，我真是忙坏了！ 女：别太累了，休息一下吧。", answer: "C", explain: "Từ khóa: 忙坏了 (bận chết đi được)." },
                { num: 9, audio: "男：搬家那天，我想请几位朋友来帮忙，最多一天就能搬完。 女：太好了，谢谢大家。", answer: "D", explain: "Từ khóa: 请几位朋友来帮忙 (nhờ vài người bạn đến giúp)." },
                { num: 10, audio: "女：搬家那天，我们应该找一家搬家公司，这样省力气。 男：行，听你的。", answer: "E", explain: "Từ khóa: 找一家搬家公司 (tìm một công ty chuyển nhà)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：小雪的初中离家有点儿远，咱们换一个近点儿的房子吧。 男：好啊，我上网看看。 问：他们为什么要换房子？", options: ["A. 小雪的初中离家有点儿远", "B. 现在的房子太小了", "C. 空调坏了"], answer: "A", explain: "Trường cấp 2 của Tiểu Tuyết cách nhà hơi xa (小雪的初中离家有点儿远)." },
            { num: 12, audio: "男：你觉得这个小区怎么样？ 女：环境挺好的，离地铁站还不远。 问：女的觉得这个小区怎么样？", options: ["A. 环境挺好的，离地铁站不远", "B. 环境不太好", "C. 离地铁站太远"], answer: "A", explain: "Môi trường khá tốt, lại không xa ga tàu điện ngầm." },
            { num: 13, audio: "女：我不喜欢住一层。 男：这个一层带一个小花园，我觉得咱们可以去看看。 问：这个一层的房子有什么特点？", options: ["A. 带一个小花园", "B. 有两个卫生间", "C. 很大很便宜"], answer: "A", explain: "Tầng 1 có kèm một khu vườn nhỏ (带一个小花园)." },
            { num: 14, audio: "女：我今天早上来的时候，灯还开着。 男：我这几天忙坏了，可能走的时候忘关了。 问：灯为什么还开着？", options: ["A. 刘明走的时候忘关了", "B. 灯坏了关不上", "C. 王一雪刚打开"], answer: "A", explain: "Lưu Minh lúc đi quên tắt (走的时候忘关了)." },
            { num: 15, audio: "女：洗衣机也坏了吗？ 男：没坏，但是卫生间没打扫好，还不能洗衣服。 问：现在为什么不能洗衣服？", options: ["A. 卫生间没打扫好", "B. 洗衣机坏了", "C. 没买洗衣机"], answer: "A", explain: "Nhà vệ sinh chưa dọn xong nên chưa giặt đồ được." },
            { num: 16, audio: "女：这个月花了不少钱。 男：是的，我们买了很多搬家时要用的东西。 问：他们为什么花了不少钱？", options: ["A. 买了很多搬家要用的东西", "B. 去外面旅游了", "C. 买了新车"], answer: "A", explain: "Mua nhiều đồ cần dùng khi chuyển nhà." },
            { num: 17, audio: "女：咱们办张信用卡吧，花的钱可以慢慢还。 男：好啊！中国银行很近，走路几分钟就能到。 问：中国银行离他们家远吗？", options: ["A. 很近，走路几分钟就能到", "B. 很远，要坐地铁", "C. 走路要一个小时"], answer: "A", explain: "Rất gần, đi bộ vài phút là tới (走路几分钟就能到)." },
            { num: 18, audio: "女：今天下午去银行办信用卡？ 男：我下午要去医院，很晚才能回来。 问：男的下午要去哪儿？", options: ["A. 去医院", "B. 去银行", "C. 去超市"], answer: "A", explain: "Chiều nay anh ấy phải đi bệnh viện (下午要去医院)." },
            { num: 19, audio: "男：我觉得这个星期就能搬家，最多一天就能搬完。 女：我觉得下个月才能搬家，最少需要两个星期才能做完。 问：男的觉得什么时候能搬家？", options: ["A. 这个星期", "B. 下个月", "C. 明天"], answer: "A", explain: "Nam thấy tuần này là có thể chuyển nhà rồi." },
            { num: 20, audio: "女：这周开始准备，下周去打扫新家，搬家那天，我们应该找一家搬家公司。 问：女的打算下周做什么？", options: ["A. 去打扫新家", "B. 去买纸箱", "C. 去办信用卡"], answer: "A", explain: "Tuần sau đi dọn dẹp nhà mới (下周去打扫新家)." }
        ],
        listeningP3: [
            { num: 21, audio: "在家里，刘明和王一雪在聊天儿。王一雪说小雪的初中离家有点儿远，想换一个近点儿的房子。刘明在网上看了一个小区，王一雪觉得环境挺好的，离地铁站还不远。房子里空调和洗衣机都是新的，虽然在一层，但带一个小花园，刘明觉得可以去看看。 问：王一雪觉得这个小区的环境怎么样？", options: ["A. 环境挺好的", "B. 有点儿吵", "C. 不太好"], answer: "A", explain: "Môi trường khá tốt (环境挺好的)." },
            { num: 22, audio: "在家里，刘明和王一雪在聊天儿。王一雪说小雪的初中离家有点儿远，想换一个近点儿的房子。刘明在网上看了一个小区，王一雪觉得环境挺好的，离地铁站还不远。房子里空调和洗衣机都是新的，虽然在一层，但带一个小花园，刘明觉得可以去看看。 问：房子里的空调和洗衣机怎么样？", options: ["A. 都是新的", "B. 都是旧的", "C. 坏了"], answer: "A", explain: "Điều hòa và máy giặt đều mới (空调和洗衣机都是新的)." },
            { num: 23, audio: "在新家，王一雪在收拾房间。她说早上来的时候灯还开着，刘明说这几天忙坏了，可能走的时候忘关了。王一雪发现冰箱不能用，刘明说冰箱是新买的，过去看看。至于洗衣机，没坏，只是卫生间没打扫好，还不能洗衣服。 问：新家的冰箱是什么时候买的？", options: ["A. 新买的", "B. 去年买的", "C. 朋友送的"], answer: "A", explain: "Tủ lạnh mới mua (冰箱是新买的)." },
            { num: 24, audio: "在新家，王一雪在收拾房间。她说早上来的时候灯还开着，刘明说这几天忙坏了，可能走的时候忘关了。王一雪发现冰箱不能用，刘明说冰箱是新买的，过去看看。至于洗衣机，没坏，只是卫生间没打扫好，还不能洗衣服。 问：关于洗衣机，下列哪项正确？", options: ["A. 没坏，但卫生间没打扫好不能洗", "B. 已经坏了", "C. 还没买"], answer: "A", explain: "Máy giặt không hỏng nhưng nhà vệ sinh chưa dọn xong." },
            { num: 25, audio: "刘明和王一雪在客厅聊天儿。这个月因为买了很多搬家要用的东西，花了不少钱。王一雪提议办张信用卡，花的钱可以慢慢还，听说中国银行服务不错，办卡买东西还能便宜。中国银行走路几分钟就能到，不过刘明下午要去医院，很晚才能回来，所以王一雪决定下午自己去。 问：听说在中国银行办了信用卡有什么好处？", options: ["A. 买东西还能便宜", "B. 不用还钱", "C. 送纸箱"], answer: "A", explain: "Nghe nói dịch vụ tốt, làm thẻ mua đồ còn được giảm giá." },
            { num: 26, audio: "刘明和王一雪在客厅聊天儿。这个月因为买了很多搬家要用的东西，花了不少钱。王一雪提议办张信用卡，花的钱可以慢慢还，听说中国银行服务不错，办卡买东西还能便宜。中国银行走路几分钟就能到，不过刘明下午要去医院，很晚才能回来，所以王一雪决定下午自己去。 问：今天下午谁去银行办信用卡？", options: ["A. 王一雪自己去", "B. 刘明自己去", "C. 他们一起去"], answer: "A", explain: "Chiều nay Vương Nhất Tuyết tự đi (那我下午自己去吧)." },
            { num: 27, audio: "刘明和王一雪在客厅聊天儿。这个月因为买了很多搬家要用的东西，花了不少钱。王一雪提议办张信用卡，花的钱可以慢慢还，听说中国银行服务不错，办卡买东西还能便宜。中国银行走路几分钟就能到，不过刘明下午要去医院，很晚才能回来，所以王一雪决定下午自己去。 问：刘明今天下午什么时候能回来？", options: ["A. 很晚才能回来", "B. 三点就回来", "C. 马上回来"], answer: "A", explain: "Rất muộn mới về được (很晚才能回来)." },
            { num: 28, audio: "刘明和王一雪讨论搬家计划。刘明觉得这个星期就能搬家，明天去买纸箱，搬家那天请几位朋友来帮忙，最多一天就能搬完。王一雪觉得下个月才能搬家，这周准备，下周打扫新家，最少需要两个星期才能做完，搬家那天应该找一家搬家公司。 问：刘明觉得搬完家最多需要多长时间？", options: ["A. 一天", "B. 两个星期", "C. 一个月"], answer: "A", explain: "Nhiều nhất một ngày là chuyển xong (最多一天就能搬完)." },
            { num: 29, audio: "刘明和王一雪讨论搬家计划。刘明觉得这个星期就能搬家，明天去买纸箱，搬家那天请几位朋友来帮忙，最多一天就能搬完。王一雪觉得下个月才能搬家，这周准备，下周打扫新家，最少需要两个星期才能做完，搬家那天应该找一家搬家公司。 问：王一雪觉得准备工作最少需要多长时间？", options: ["A. 两个星期", "B. 一天", "C. 几天"], answer: "A", explain: "Ít nhất cần hai tuần mới làm xong (最少需要两个星期才能做完)." },
            { num: 30, audio: "刘明和王一雪讨论搬家计划。刘明觉得这个星期就能搬家，明天去买纸箱，搬家那天请几位朋友来帮忙，最多一天就能搬完。王一雪觉得下个月才能搬家，这周准备，下周打扫新家，最少需要两个星期才能做完，搬家那天应该找一家搬家公司。 问：王一雪建议搬家那天找谁？", options: ["A. 搬家公司", "B. 几位朋友", "C. 银行工作人员"], answer: "A", explain: "Tìm một công ty chuyển nhà (找一家搬家公司)." }
        ],
        readingP1A: {
            pool: [
                "A. 环境挺好的，离地铁站还不远。",
                "B. 我这几天忙坏了，可能走的时候忘关了。",
                "C. 没坏，但是卫生间没打扫好，还不能洗衣服。",
                "D. 好啊！中国银行很近，走路几分钟就能到。",
                "E. 我下午要去医院，很晚才能回来。"
            ],
            questions: [
                { num: 31, q: "你觉得这个小区怎么样？", answer: "A", explain: "Môi trường khá tốt, không xa ga tàu điện ngầm." },
                { num: 32, q: "我今天早上来的时候，灯还开着。", answer: "B", explain: "Mấy hôm nay bận quá, có lẽ lúc đi quên tắt." },
                { num: 33, q: "洗衣机也坏了吗？", answer: "C", explain: "Không hỏng, nhưng nhà vệ sinh chưa dọn xong nên chưa giặt được." },
                { num: 34, q: "咱们办张信用卡吧，花的钱可以慢慢还。", answer: "D", explain: "Được thôi, ngân hàng Trung Quốc rất gần, đi bộ vài phút là tới." },
                { num: 35, q: "咱们今天下午去银行办卡，怎么样？", answer: "E", explain: "Chiều nay tôi phải đi bệnh viện, rất muộn mới về được." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 是不错，但是我不喜欢住一层。",
                "B. 不可能吧？冰箱是新买的，我来看看。",
                "C. 是的，我们买了很多搬家时要用的东西。",
                "D. 搬家那天，我想请几位朋友来帮忙，最多一天就能搬完。",
                "E. 这周开始准备，下周去打扫新家，搬家那天应该找一家搬家公司。"
            ],
            questions: [
                { num: 36, q: "房子里面也不错，空调和洗衣机都是新的。", answer: "A", explain: "Đúng là không tệ, nhưng tôi không thích ở tầng 1." },
                { num: 37, q: "冰箱不能用，这些吃的东西放在哪儿？", answer: "B", explain: "Không thể nào, tủ lạnh mới mua mà, để tôi xem." },
                { num: 38, q: "这个月怎么花了不少钱？", answer: "C", explain: "Đúng vậy, chúng ta đã mua nhiều đồ dùng để chuyển nhà." },
                { num: 39, q: "刘明，你打算怎么搬家？", answer: "D", explain: "Nhờ vài người bạn đến giúp, nhiều nhất một ngày là xong." },
                { num: 40, q: "王一雪，你觉得什么时候才能搬家？", answer: "E", explain: "Tuần này chuẩn bị, tuần sau dọn nhà mới, ngày chuyển nên tìm công ty chuyển nhà." }
            ]
        },
        readingP2A: {
            pool: ["A. 环境", "B. 挺", "C. 打扫", "D. 信用卡", "E. 需要"],
            questions: [
                { num: 41, q: "这个小区的（ ）挺好的，有很多树和花。", answer: "A", explain: "Môi trường: 环境." },
                { num: 42, q: "这家饭馆的菜（ ）好吃的，我们经常来。", answer: "B", explain: "Khá/rất: 挺……的." },
                { num: 43, q: "卫生间还没（ ）好，现在不能洗衣服。", answer: "C", explain: "Dọn dẹp: 打扫." },
                { num: 44, q: "听说办了（ ）买东西还能便宜。", answer: "D", explain: "Thẻ tín dụng: 信用卡." },
                { num: 45, q: "这么多事情最少（ ）两个星期才能做完。", answer: "E", explain: "Cần: 需要." }
            ]
        },
        readingP2B: {
            pool: ["A. 换", "B. 关", "C. 还", "D. 才", "E. 搬"],
            questions: [
                { num: 46, q: "A: 小雪的初中离家有点儿远。 / B: 咱们（ ）一个近点儿的房子吧。", answer: "A", explain: "Đổi: 换." },
                { num: 47, q: "A: 离开房间的时候要注意什么？ / B: 一定要记得（ ）灯。", answer: "B", explain: "Tắt: 关." },
                { num: 48, q: "A: 这个月花了不少钱，怎么办？ / B: 办张信用卡，花的钱可以慢慢（ ）。", answer: "C", explain: "Trả: 还." },
                { num: 49, q: "A: 你下午能去银行吗？ / B: 不行，我要去医院，很晚（ ）能回来。", answer: "D", explain: "Mới: 才." },
                { num: 50, q: "A: 你们什么时候（ ）新家？ / B: 下个月。", answer: "E", explain: "Chuyển: 搬." }
            ]
        },
        readingP3: [
            { num: 51, text: "小雪的初中离家有点儿远，王一雪和刘明打算换一个近点儿的房子。他们在网上看了一个小区，环境挺好的，离地铁站还不远。", q: "他们为什么要换房子？", options: ["A. 小雪的初中离家有点儿远", "B. 家里没有空调", "C. 离银行太远"], answer: "A", explain: "Trường cấp 2 của Tiểu Tuyết cách nhà hơi xa." },
            { num: 52, text: "这个房子在一层，王一雪本来不喜欢住一层，但是刘明说这个一层带一个小花园，建议去看看。", q: "王一雪本来不喜欢住几层？", options: ["A. 一层", "B. 二层", "C. 三层"], answer: "A", explain: "Không thích ở tầng 1 (不喜欢住一层)." },
            { num: 53, text: "今天早上王一雪去新家收拾房间时，发现灯还开着。刘明说这几天忙坏了，可能是走的时候忘关了。", q: "灯为什么开着？", options: ["A. 刘明走的时候忘关了", "B. 王一雪刚打开", "C. 灯坏了"], answer: "A", explain: "Lưu Minh bận quá nên lúc đi quên tắt." },
            { num: 54, text: "新家里的冰箱是新买的，洗衣机也没有坏，只是因为卫生间还没打扫好，所以现在还不能洗衣服。", q: "新家现在为什么不能洗衣服？", options: ["A. 卫生间还没打扫好", "B. 洗衣机是旧的", "C. 还没有买洗衣机"], answer: "A", explain: "Nhà vệ sinh chưa dọn xong (卫生间还没打扫好)." },
            { num: 55, text: "这个月他们买了很多搬家时要用的东西，花了不少钱。王一雪想办张信用卡，这样花的钱可以慢慢还。", q: "王一雪为什么想办信用卡？", options: ["A. 花的钱可以慢慢还", "B. 信用卡很好看", "C. 银行送花园"], answer: "A", explain: "Tiền tiêu có thể trả từ từ (花的钱可以慢慢还)." },
            { num: 56, text: "中国银行离他们家很近，走路几分钟就能到。因为刘明下午要去医院，很晚才能回来，所以王一雪决定下午自己去银行办卡。", q: "怎么去中国银行最方便？", options: ["A. 走路几分钟就能到", "B. 必须坐飞机", "C. 坐火车两个小时"], answer: "A", explain: "Đi bộ vài phút là tới (走路几分钟就能到)." },
            { num: 57, text: "关于什么时候搬家，刘明和王一雪的想法不一样。刘明觉得这个星期就能搬家，他明天去买一些纸箱，很快就能准备好。搬家那天请几位朋友来帮忙，最多一天就能搬完。", q: "刘明明天要去买什么？", options: ["A. 纸箱", "B. 冰箱", "C. 空调"], answer: "A", explain: "Ngày mai đi mua thùng giấy (明天去买一些纸箱)." },
            { num: 58, text: "关于什么时候搬家，刘明和王一雪的想法不一样。刘明觉得这个星期就能搬家，他明天去买一些纸箱，很快就能准备好。搬家那天请几位朋友来帮忙，最多一天就能搬完。", q: "刘明想请谁帮忙搬家？", options: ["A. 几位朋友", "B. 搬家公司", "C. 银行服务员"], answer: "A", explain: "Nhờ vài người bạn đến giúp (请几位朋友来帮忙)." },
            { num: 59, text: "王一雪觉得下个月才能搬家。她打算这周开始准备，下周去打扫新家，这么多事情最少需要两个星期才能做完。搬家那天，她觉得应该找一家搬家公司。", q: "王一雪觉得什么时候才能搬家？", options: ["A. 下个月", "B. 明天", "C. 这个星期"], answer: "A", explain: "Tháng sau mới chuyển nhà được (下个月才能搬家)." },
            { num: 60, text: "王一雪觉得下个月才能搬家。她打算这周开始准备，下周去打扫新家，这么多事情最少需要两个星期才能做完。搬家那天，她觉得应该找一家搬家公司。", q: "王一雪觉得搬家那天应该找谁？", options: ["A. 搬家公司", "B. 同学", "C. 邻居"], answer: "A", explain: "Nên tìm một công ty chuyển nhà (应该找一家搬家公司)." }
        ],
        writingP1: [
            { num: 61, before: "这个小区的环（", py: "jìng", after: "）挺好的。", answer: "境", explain: "环境 (huánjìng): môi trường." },
            { num: 62, before: "你走的时候要记得（", py: "guān", after: "）灯。", answer: "关", explain: "关 (guān): tắt/đóng." },
            { num: 63, before: "卫生间还没打（", py: "sǎo", after: "）好。", answer: "扫", explain: "打扫 (dǎsǎo): dọn dẹp." },
            { num: 64, before: "中国银行很近，走路几分钟（", py: "jiù", after: "）能到。", answer: "就", explain: "就 (jiù): diễn tả sự việc xảy ra nhanh, thuận lợi." },
            { num: 65, before: "这么多事情最少需（", py: "yào", after: "）两个星期。", answer: "要", explain: "需要 (xūyào): cần." }
        ],
        writingP2: [
            { num: 66, word: "花园", py: "huāyuán", icon: "mock3_3_1", sample: "这个一层带一个小花园。" },
            { num: 67, word: "冰箱", py: "bīngxiāng", icon: "mock3_3_2", sample: "这个冰箱是新买的。" },
            { num: 68, word: "打扫", py: "dǎsǎo", icon: "mock3_3_3", sample: "她正在打扫卫生间。" },
            { num: 69, word: "信用卡", py: "xìnyòngkǎ", icon: "mock3_3_4", sample: "我想去银行办一张信用卡。" },
            { num: 70, word: "纸", py: "zhǐ", icon: "mock3_3_5", sample: "他明天去买一些纸箱准备搬家。" }
        ]
    },
    {
        id: "exam_3_3_2",
        title: "Đề số 02: 这个小区挺好的 (Luyện tập mở rộng - 70 câu)",
        desc: "Đề luyện tập mở rộng củng cố từ vựng & 3 điểm ngữ pháp Bài 3: 挺……的, 坏了, 就/才.",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_3_11", caption: "初中离家有点儿远" },
                { label: "B", icon: "mock3_3_12", caption: "小区环境挺好的" },
                { label: "C", icon: "mock3_3_13", caption: "冰箱里放吃的" },
                { label: "D", icon: "mock3_3_14", caption: "走几分钟到银行" },
                { label: "E", icon: "mock3_3_15", caption: "很晚才回家" }
            ],
            questions: [
                { num: 1, audio: "女：小雪的初中离家有点儿远，咱们换一个近点儿的房子吧。 男：好啊。", answer: "A", explain: "Từ khóa: 初中离家有点儿远." },
                { num: 2, audio: "男：你觉得这个小区怎么样？ 女：环境挺好的，离地铁站还不远。", answer: "B", explain: "Từ khóa: 小区环境挺好的." },
                { num: 3, audio: "女：买回来的蔬菜和水果都放进冰箱里吧。 男：好的，马上放进去。", answer: "C", explain: "Từ khóa: 放进冰箱里." },
                { num: 4, audio: "男：中国银行很近，走路几分钟就能到。 女：那太方便了。", answer: "D", explain: "Từ khóa: 走路几分钟就能到." },
                { num: 5, audio: "男：我下午要去医院，很晚才能回来。 女：没关系，你注意安全。", answer: "E", explain: "Từ khóa: 很晚才能回来." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_3_16", caption: "早上五点就起床" },
                { label: "B", icon: "mock3_3_17", caption: "天热得热坏了" },
                { label: "C", icon: "mock3_3_18", caption: "打扫新家累坏了" },
                { label: "D", icon: "mock3_3_19", caption: "还书给朋友" },
                { label: "E", icon: "mock3_3_20", caption: "开车去搬家" }
            ],
            questions: [
                { num: 6, audio: "男：今天要搬家，我早上五点就起床了。 女：起得真早！", answer: "A", explain: "Từ khóa: 早上五点就起床了." },
                { num: 7, audio: "女：房间里没有空调，我们都热坏了！ 男：快把窗户打开吧。", answer: "B", explain: "Từ khóa: 没有空调，热坏了." },
                { num: 8, audio: "女：我一直在打扫新家，今天真是累坏了。 男：快坐下喝杯水休息吧。", answer: "C", explain: "Từ khóa: 打扫新家，累坏了." },
                { num: 9, audio: "男：这本书不是我的，明天我要还给朋友。 女：别忘了带。", answer: "D", explain: "Từ khóa: 还给朋友." },
                { num: 10, audio: "男：搬家公司的车已经到楼下了，咱们开始搬吧。 女：太好了。", answer: "E", explain: "Từ khóa: 搬家公司的车." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：你爱游泳吗？ 男：挺爱游泳的，每个星期都去两次。 问：男的爱游泳吗？", options: ["A. 挺爱游泳的", "B. 一点儿也不爱", "C. 不会游泳"], answer: "A", explain: "Khá thích bơi (挺爱游泳的)." },
            { num: 12, audio: "男：你的新床舒服吗？ 女：挺舒服的，晚上睡得很好。 问：女的觉得新床怎么样？", options: ["A. 挺舒服的", "B. 太硬了", "C. 太小了"], answer: "A", explain: "Khá thoải mái (挺舒服的)." },
            { num: 13, audio: "女：你今天怎么没吃午饭？ 男：今天搬家太忙了，我现在饿坏了！ 问：男的现在怎么样？", options: ["A. 饿坏了", "B. 饱了", "C. 困坏了"], answer: "A", explain: "Đói chết đi được (饿坏了)." },
            { num: 14, audio: "男：你昨天几点回的家？ 女：昨天加班，晚上十一点才回家。 问：女的昨天几点回家的？", options: ["A. 晚上十一点", "B. 下午五点", "C. 晚上七点"], answer: "A", explain: "11 giờ tối mới về nhà (晚上十一点才回家)." },
            { num: 15, audio: "女：这本书你是什么时候看完的？ 男：这本书很有意思，我两天就看完了。 问：男的用了多长时间看完这本书？", options: ["A. 两天", "B. 两个月", "C. 两年"], answer: "A", explain: "Hai ngày là đọc xong (两天就看完了)." },
            { num: 16, audio: "男：坐火车去北京要多长时间？ 女：坐普通火车五个小时才能到，坐高铁两个小时就到了。 问：坐高铁去北京要多长时间？", options: ["A. 两个小时", "B. 五个小时", "C. 十个小时"], answer: "A", explain: "Đi tàu cao tốc 2 tiếng là tới (两个小时就到了)." },
            { num: 17, audio: "女：你知道她为什么不喜欢这个房子吗？ 男：我听说她不喜欢住一层。 问：她为什么不喜欢这个房子？", options: ["A. 不喜欢住一层", "B. 房子太贵", "C. 周围没有超市"], answer: "A", explain: "Nghe nói cô ấy không thích ở tầng 1." },
            { num: 18, audio: "男：这个小区明天不能搬家，你知道吗？ 女：我知道，我已经告诉搬家公司的人了，他们下周一再来。 问：搬家公司什么时候再来？", options: ["A. 下周一", "B. 明天", "C. 今天下午"], answer: "A", explain: "Thứ hai tuần sau lại đến (下周一再来)." },
            { num: 19, audio: "女：她家真大，还有个大花园。 男：因为她家人多，需要一个大房子。 问：她家为什么需要大房子？", options: ["A. 因为家人多", "B. 因为喜欢开party", "C. 因为有很多宠物"], answer: "A", explain: "Vì nhà đông người (因为她家人多)." },
            { num: 20, audio: "男：后面的房子有两层，咱们上去看看吧。 女：好啊，我也喜欢两层的房子。 问：后面的房子有几层？", options: ["A. 两层", "B. 一层", "C. 三层"], answer: "A", explain: "Có hai tầng (有两层)." }
        ],
        listeningP3: [
            { num: 21, audio: "王一雪和刘明想换一个离小雪初中近点儿的房子。他们在网上看了一个小区，环境挺好的，离地铁站不远，屋里的空调和洗衣机都是新的。虽然在一层，但带一个小花园，两人决定去看看。 问：这个小区离哪里不远？", options: ["A. 地铁站", "B. 飞机场", "C. 火车站"], answer: "A", explain: "Không xa ga tàu điện ngầm (离地铁站还不远)." },
            { num: 22, audio: "王一雪和刘明想换一个离小雪初中近点儿的房子。他们在网上看了一个小区，环境挺好的，离地铁站不远，屋里的空调和洗衣机都是新的。虽然在一层，但带一个小花园，两人决定去看看。 问：房子带有什么？", options: ["A. 小花园", "B. 游泳池", "C. 停车场"], answer: "A", explain: "Có một vườn hoa nhỏ (带一个小花园)." },
            { num: 23, audio: "王一雪早上到新家发现灯还开着，刘明说这几天忙坏了，走的时候忘关了。新买的冰箱不能用，刘明过去检查；洗衣机没坏，只是卫生间没打扫好，还不能洗衣服。 问：刘明这几天怎么样？", options: ["A. 忙坏了", "B. 很闲", "C. 生病了"], answer: "A", explain: "Bận rộn vô cùng (这几天忙坏了)." },
            { num: 24, audio: "王一雪早上到新家发现灯还开着，刘明说这几天忙坏了，走的时候忘关了。新买的冰箱不能用，刘明过去检查；洗衣机没坏，只是卫生间没打扫好，还不能洗衣服。 问：谁去检查冰箱了？", options: ["A. 刘明", "B. 王一雪", "C. 小雪"], answer: "A", explain: "Lưu Minh tới xem tủ lạnh (我来看看)." },
            { num: 25, audio: "王一雪和刘明买了很多搬家用的东西，花了不少钱。王一雪想去中国银行办张信用卡，因为中国银行走路几分钟就能到，办卡买东西还能便宜。不过刘明下午要去医院，很晚才能回来。 问：去中国银行怎么去？", options: ["A. 走路", "B. 坐地铁", "C. 开车"], answer: "A", explain: "Đi bộ vài phút là tới (走路几分钟就能到)." },
            { num: 26, audio: "王一雪和刘明买了很多搬家用的东西，花了不少钱。王一雪想去中国银行办张信用卡，因为中国银行走路几分钟就能到，办卡买东西还能便宜。不过刘明下午要去医院，很晚才能回来。 问：刘明下午去哪里？", options: ["A. 医院", "B. 银行", "C. 机场"], answer: "A", explain: "Đi bệnh viện (下午要去医院)." },
            { num: 27, audio: "王一雪和刘明买了很多搬家用的东西，花了不少钱。王一雪想去中国银行办张信用卡，因为中国银行走路几分钟就能到，办卡买东西还能便宜。不过刘明下午要去医院，很晚才能回来。 问：他们为什么这个月花了不少钱？", options: ["A. 买了很多搬家要用的东西", "B. 买了新手机", "C. 去旅游了"], answer: "A", explain: "Mua nhiều đồ dùng cho việc chuyển nhà." },
            { num: 28, audio: "刘明想这个星期就搬家，请朋友帮忙，最多一天搬完；王一雪觉得下个月才能搬，这周准备，下周打扫新家，最少需要两个星期，搬家那天找搬家公司。 问：谁想这个星期就搬家？", options: ["A. 刘明", "B. 王一雪", "C. 小雪"], answer: "A", explain: "Lưu Minh nghĩ tuần này có thể chuyển nhà." },
            { num: 29, audio: "刘明想这个星期就搬家，请朋友帮忙，最多一天搬完；王一雪觉得下个月才能搬，这周准备，下周打扫新家，最少需要两个星期，搬家那天找搬家公司。 问：王一雪打算这周做什么？", options: ["A. 开始准备", "B. 搬进新家", "C. 买空调"], answer: "A", explain: "Tuần này bắt đầu chuẩn bị (这周开始准备)." },
            { num: 30, audio: "刘明想这个星期就搬家，请朋友帮忙，最多一天搬完；王一雪觉得下个月才能搬，这周准备，下周打扫新家，最少需要两个星期，搬家那天找搬家公司。 问：两人对搬家时间的看法一样吗？", options: ["A. 不一样", "B. 一样", "C. 没讨论"], answer: "A", explain: "Không giống nhau: Lưu Minh muốn tuần này, Vương Nhất Tuyết muốn tháng sau." }
        ],
        readingP1A: {
            pool: [
                "A. 挺好吃的，我每个星期都去吃。",
                "B. 昨天加班，晚上十点才回家。",
                "C. 坐高铁很快，两个小时就能到。",
                "D. 好的，我走的时候一定记得关灯。",
                "E. 买这个吧，我挺喜欢这个颜色的。"
            ],
            questions: [
                { num: 31, q: "你觉得这家饭馆的菜怎么样？", answer: "A", explain: "Khá ngon (挺好吃的)." },
                { num: 32, q: "你昨天几点回的家？", answer: "B", explain: "10 giờ tối mới về nhà (晚上十点才回家)." },
                { num: 33, q: "坐高铁去那儿要多长时间？", answer: "C", explain: "2 tiếng là tới (两个小时就能到)." },
                { num: 34, q: "离开房间的时候别忘了关灯。", answer: "D", explain: "Lúc đi nhất định nhớ tắt đèn." },
                { num: 35, q: "这两件衣服你喜欢哪件？", answer: "E", explain: "Tôi khá thích màu này (挺喜欢这个颜色的)." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 我渴坏了，哪里能买水？",
                "B. 今天搬家，我和刘明都累坏了。",
                "C. 我听说她不喜欢住一层。",
                "D. 因为她家人多，需要一个大房子。",
                "E. 明天我要还给朋友。"
            ],
            questions: [
                { num: 36, q: "走了这么远的路，你是不是很渴？", answer: "A", explain: "Khát chết đi được (我渴坏了)." },
                { num: 37, q: "收拾了一天房间，你们累不累？", answer: "B", explain: "Mệt chết đi được (累坏了)." },
                { num: 38, q: "你知道她为什么不喜欢这个房子吗？", answer: "C", explain: "Nghe nói cô ấy không thích ở tầng 1." },
                { num: 39, q: "她家为什么买这么大的房子？", answer: "D", explain: "Vì nhà đông người, cần nhà to." },
                { num: 40, q: "这本书你什么时候还？", answer: "E", explain: "Ngày mai trả cho bạn (明天我要还给朋友)." }
            ]
        },
        readingP2A: {
            pool: ["A. 初中", "B. 小区", "C. 卫生间", "D. 银行", "E. 搬家"],
            questions: [
                { num: 41, q: "小雪的（ ）离家有点儿远，我们想换个近点儿的房子。", answer: "A", explain: "Trường THCS: 初中." },
                { num: 42, q: "这个（ ）的环境挺好的，离地铁站也很近。", answer: "B", explain: "Khu chung cư: 小区." },
                { num: 43, q: "（ ）还没打扫好，暂时不能洗衣服。", answer: "C", explain: "Nhà vệ sinh: 卫生间." },
                { num: 44, q: "我要去中国（ ）办一张信用卡。", answer: "D", explain: "Ngân hàng: 银行." },
                { num: 45, q: "下个月（ ）的时候，我们找一家搬家公司吧。", answer: "E", explain: "Chuyển nhà: 搬家." }
            ]
        },
        readingP2B: {
            pool: ["A. 挺", "B. 坏了", "C. 就", "D. 才", "E. 听说"],
            questions: [
                { num: 46, q: "A: 你觉得现在的天气怎么样？ / B: （ ）凉快的，很舒服。", answer: "A", explain: "Khá: 挺." },
                { num: 47, q: "A: 怎么这么晚才吃饭？ / B: 今天太忙了，我饿（ ）。", answer: "B", explain: "Bổ ngữ mức độ: 饿坏了." },
                { num: 48, q: "A: 你今天起得真早！ / B: 是啊，我早上五点（ ）起床了。", answer: "C", explain: "Đã (sớm): 五点就起床了." },
                { num: 49, q: "A: 坐普通火车去北京要多久？ / B: 五个小时（ ）能到。", answer: "D", explain: "Mới (lâu): 五个小时才能到." },
                { num: 50, q: "A: 这家银行服务好吗？ / B: 我（ ）服务很热情。", answer: "E", explain: "Nghe nói: 听说." }
            ]
        },
        readingP3: [
            { num: 51, text: "这个小区环境挺好的，离地铁站还不远，房子里的空调和洗衣机都是新的。", q: "房子里的空调和洗衣机怎么样？", options: ["A. 都是新的", "B. 都是旧的", "C. 坏了"], answer: "A", explain: "Đều là đồ mới (都是新的)." },
            { num: 52, text: "我这几天忙坏了，可能走的时候忘关灯了。", q: "说话人为什么忘关灯了？", options: ["A. 这几天忙坏了", "B. 灯坏了", "C. 看不见灯"], answer: "A", explain: "Mấy hôm nay bận quá." },
            { num: 53, text: "卫生间没打扫好，还不能洗衣服。", q: "哪里没打扫好？", options: ["A. 卫生间", "B. 客厅", "C. 花园"], answer: "A", explain: "Nhà vệ sinh (卫生间)." },
            { num: 54, text: "中国银行很近，走路几分钟就能到。", q: "去中国银行要多久？", options: ["A. 走路几分钟", "B. 开车一小时", "C. 坐地铁半天"], answer: "A", explain: "Đi bộ vài phút." },
            { num: 55, text: "我下午要去医院，很晚才能回来。", q: "说话人下午去哪儿？", options: ["A. 医院", "B. 学校", "C. 银行"], answer: "A", explain: "Bệnh viện (医院)." },
            { num: 56, text: "搬家那天，我想请几位朋友来帮忙，最多一天就能搬完。", q: "最多几天能搬完？", options: ["A. 一天", "B. 七天", "C. 十天"], answer: "A", explain: "Nhiều nhất một ngày." },
            { num: 57, text: "这么多事情最少需要两个星期才能做完。", q: "最少需要多久做完？", options: ["A. 两个星期", "B. 两天", "C. 两个小时"], answer: "A", explain: "Ít nhất hai tuần." },
            { num: 58, text: "房间里没有空调，我们都热坏了。", q: "为什么热坏了？", options: ["A. 房间里没有空调", "B. 外面下雪了", "C. 刚跑完步"], answer: "A", explain: "Trong phòng không có điều hòa." },
            { num: 59, text: "这本书不是我的，明天我要还给朋友。", q: "书是谁的？", options: ["A. 朋友的", "B. 老师的", "C. 弟弟的"], answer: "A", explain: "Của bạn (不是我的，要还给朋友)." },
            { num: 60, text: "因为她家人多，需要一个大房子。", q: "她家为什么需要大房子？", options: ["A. 家人多", "B. 东西少", "C. 喜欢小房子"], answer: "A", explain: "Nhà đông người (家人多)." }
        ],
        writingP1: [
            { num: 61, before: "咱们（", py: "huàn", after: "）一个近点儿的房子吧。", answer: "换", explain: "换 (huàn): đổi/chuyển." },
            { num: 62, before: "空调和洗（", py: "yī", after: "）机都是新的。", answer: "衣", explain: "洗衣机 (xǐyījī): máy giặt." },
            { num: 63, before: "我这几天忙（", py: "huài", after: "）了。", answer: "坏", explain: "忙坏了 (máng huài le): bận chết đi được." },
            { num: 64, before: "中国（", py: "yínháng", after: "）很近，走路几分钟就能到。", answer: "银行", explain: "银行 (yínháng): ngân hàng." },
            { num: 65, before: "我们应该找一家（", py: "bānjiā", after: "）公司。", answer: "搬家", explain: "搬家 (bānjiā): chuyển nhà." }
        ],
        writingP2: [
            { num: 66, word: "初中", py: "chūzhōng", icon: "mock3_3_11", sample: "小雪的初中离家有点儿远。" },
            { num: 67, word: "小区", py: "xiǎoqū", icon: "mock3_3_12", sample: "这个小区的环境挺好的。" },
            { num: 68, word: "才", py: "cái", icon: "mock3_3_15", sample: "他很晚才能回来。" },
            { num: 69, word: "就", py: "jiù", icon: "mock3_3_16", sample: "我早上五点就起床了。" },
            { num: 70, word: "还", py: "huán", icon: "mock3_3_19", sample: "明天我要把这本书还给朋友。" }
        ]
    }
];