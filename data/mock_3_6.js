// ============================================================================
// DỮ LIỆU ĐỀ THI MÔ PHỎNG HSK 3 - QUYỂN 3 BÀI 6 (3_6)
// Đường dẫn: data/mock_3_6.js
// ============================================================================

window.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};

window.HSK_MOCK_EXAMS["3_6"] = [
    {
        id: "exam_3_6_1",
        title: "Đề số 01: 高铁上还可以点外卖 (Chuẩn HSK 3 - 70 câu)",
        desc: "Kiểm tra từ vựng & 3 điểm ngữ pháp Bài 6: 该……了, 如果……，就……, 越来越",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_6_1", caption: "高铁" },
                { label: "B", icon: "mock3_6_2", caption: "红绿灯" },
                { label: "C", icon: "mock3_6_3", caption: "戴耳机听音乐" },
                { label: "D", icon: "mock3_6_4", caption: "充电宝" },
                { label: "E", icon: "mock3_6_5", caption: "坐电梯" }
            ],
            questions: [
                { num: 1, audio: "女：我的耳机没电了，你有充电宝吗？ 男：有，我放在包里了，马上给你拿。", answer: "D", explain: "Từ khóa: 充电宝 (pin sạc dự phòng)." },
                { num: 2, audio: "男：这次放假我们坐高铁去上海怎么样？ 女：太好了，高铁又快又舒服，我还没坐过呢。", answer: "A", explain: "Từ khóa: 坐高铁 (đi tàu cao tốc)." },
                { num: 3, audio: "女：检票口在二层，咱们坐电梯上去吧。 男：行，咱们一起走，别分开。", answer: "E", explain: "Từ khóa: 坐电梯上去 (đi thang máy lên)." },
                { num: 4, audio: "男：前面就是路口了，过马路的时候一定要看红绿灯。 女：我知道，我会小心点儿的。", answer: "B", explain: "Từ khóa: 红绿灯 (đèn giao thông)." },
                { num: 5, audio: "女：你戴着耳机在听什么呢？这么开心。 男：我在听中国音乐呢，声音可好听了。", answer: "C", explain: "Từ khóa: 戴着耳机听音乐 (đeo tai nghe nghe nhạc)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_6_6", caption: "坐在沙发上" },
                { label: "B", icon: "mock3_6_7", caption: "刷护照检票" },
                { label: "C", icon: "mock3_6_8", caption: "检查包里的东西" },
                { label: "D", icon: "mock3_6_9", caption: "路上车越来越多" },
                { label: "E", icon: "mock3_6_10", caption: "图书馆很安静" }
            ],
            questions: [
                { num: 6, audio: "男：快要出门了，你再检查一下，护照和手机都带好了吗？ 女：都检查好了，放在这个小包里了。", answer: "C", explain: "Từ khóa: 检查一下 (kiểm tra một chút)." },
                { num: 7, audio: "女：现在路上的车越来越多，咱们开慢一点儿，别急。 男：放心吧，离开车还有一个小时，不会迟到的。", answer: "D", explain: "Cụm từ '越来越': 路上的车越来越多." },
                { num: 8, audio: "男：进高铁站不需要拿票，直接刷护照就能检票进站。 女：现在坐车真是越来越方便了！", answer: "B", explain: "Từ khóa: 刷护照就能检票进站." },
                { num: 9, audio: "女：你喜欢在家里的沙发上看书吗？ 男：喜欢，坐在沙发上跟坐在高铁上一样舒服。", answer: "A", explain: "Từ khóa: 坐在沙发上 (ngồi trên ghế sofa)." },
                { num: 10, audio: "男：你为什么喜欢来图书馆学习？ 女：因为这里非常安静，大家都在认真看书。", answer: "E", explain: "Từ khóa: 非常安静 (vô cùng yên tĩnh)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "男：时间不早了，已经十一点多了，你该睡觉了。 女：好，我看完这几页书就睡。 问：男的意思是什么？", options: ["A. 现在应该睡觉了", "B. 应该继续看书", "C. 明天早上再看书"], answer: "A", explain: "Kết cấu '该……了': 你该睡觉了 (bạn nên đi ngủ rồi)." },
            { num: 12, audio: "女：你以前坐过高铁吗？觉得怎么样？ 男：坐过好几次了，高铁又安静又舒服，比坐飞机方便多了。 问：男的觉得高铁怎么样？", options: ["A. 票价太贵", "B. 安静又舒服", "C. 速度太慢"], answer: "B", explain: "Nam khen tàu cao tốc '又安静又舒服'." },
            { num: 13, audio: "男：明天的飞机九点起飞，你打算几点出发？ 女：如果路上不堵车，我七点半从家里出发就来得及。 问：女的打算几点出发？", options: ["A. 九点", "B. 七点半", "C. 八点半"], answer: "B", explain: "Nữ dự định 7 rưỡi xuất phát (七点半出发)." },
            { num: 14, audio: "女：刘明，这条路怎么这么多红绿灯啊？ 男：刚才我一急就走错了。如果没走错，二十分钟以前就到了。 问：他们为什么还没到？", options: ["A. 车坏了", "B. 走错路了", "C. 出门太晚了"], answer: "B", explain: "Lưu Minh vội nên đi nhầm đường (走错了)." },
            { num: 15, audio: "男：火车站里人越来越多，咱们拉着手一起走，别分开。 女：好的，你拿着行李，我来拿护照。 问：男的提醒女的注意什么？", options: ["A. 别迟到", "B. 别分开", "C. 别忘带充电宝"], answer: "B", explain: "Nam nhắc nhở '一起走，别分开' (đi cùng nhau, đừng tách ra)." },
            { num: 16, audio: "女：高铁上可以点外卖吗？我以前怎么不知道？ 男：可以啊，只要在手机上选择好车站和想吃的东西就行了。 问：在高铁上点外卖需要选择什么？", options: ["A. 座位和车票", "B. 车站和食物", "C. 餐厅和服务员"], answer: "B", explain: "Cần chọn ga tàu và đồ muốn ăn (选择好车站和想吃的东西)." },
            { num: 17, audio: "男：你买到下周去北京南站的高铁票了吗？ 女：还没呢，如果明天有票，我就买下午三点的那一趟。 问：关于女的，可以知道什么？", options: ["A. 已经买好票了", "B. 打算买下午三点的票", "C. 不想去北京了"], answer: "B", explain: "Nếu ngày mai có vé sẽ mua chuyến 3 giờ chiều." },
            { num: 18, audio: "女：王老师，这次国庆节我们学校放几天假？ 男：从十月一日开始放假，一共放七天。 问：他们放几天假？", options: ["A. 三天", "B. 五天", "C. 七天"], answer: "C", explain: "Nghỉ tổng cộng 7 ngày (一共放七天)." },
            { num: 19, audio: "男：我没带现金，这里可以刷信用卡吗？ 女：没问题，刷卡或者用手机付钱都行。 问：男的想怎么付钱？", options: ["A. 刷信用卡", "B. 用现金", "C. 让朋友帮忙付"], answer: "A", explain: "Nam muốn quẹt thẻ tín dụng (刷信用卡)." },
            { num: 20, audio: "女：你最近汉语说得越来越好了，是怎么练习的？ 男：我每天都听汉语录音，而且经常和中国朋友聊天儿。 问：男的汉语水平怎么样？", options: ["A. 跟以前一样", "B. 越来越好", "C. 听不懂中国人说话"], answer: "B", explain: "Tiếng Hán của nam ngày càng tốt hơn (越来越好)." }
        ],
        listeningP3: [
            { num: 21, audio: "在飞机上，白家月和李文在聊天儿。白家月说自己可以在中国过年，真开心。李文说第一次请外国朋友来家里过春节，他也很高兴。白家月问中国人怎样过节，李文说春节是中国最重要的节日，一般会回家跟家人一起过，还会一边包饺子一边看春节联欢晚会，一直到十二点以后才睡觉，大概放七八天假。 问：他们打算从哪个车站出发？", options: ["A. 上海站", "B. 北京南站", "C. 北京西站"], answer: "B", explain: "Xuất phát từ ga Bắc Kinh Nam (北京南站)." },
            { num: 22, audio: "男：家月，咱们该买去上海的票了。你打算怎么去？ 女：我还没坐过高铁呢，咱们坐高铁去，行不行？ 男：行啊！从北京南站出发的高铁很多，又快又舒服。 女：那太好了，你用手机App帮我买一张吧，这是我的护照。 问：白家月以前坐过高铁吗？", options: ["A. 坐过一次", "B. 经常坐", "C. 没坐过"], answer: "C", explain: "Bạch Giai Nguyệt chưa từng đi tàu cao tốc (还没坐过)." },
            { num: 23, audio: "女：前面路口人太多了，你开车小心点儿，别急。 男：我知道，今天这条路车特别多，红绿灯也多。 女：如果咱们坐地铁去机场，可能比开车还快呢。 男：是啊，后来咱们再去机场，一定不自己开车了。 问：女的觉得怎么去机场可能更快？", options: ["A. 开车", "B. 坐地铁", "C. 坐出租车"], answer: "B", explain: "Nữ nói đi tàu điện ngầm có thể nhanh hơn lái xe." },
            { num: 24, audio: "女：前面路口人太多了，你开车小心点儿，别急。 男：我知道，今天这条路车特别多，红绿灯也多。 女：如果咱们坐地铁去机场，可能比开车还快呢。 男：是啊，后来咱们再去机场，一定不自己开车了。 问：男的以后去机场打算怎么办？", options: ["A. 早点儿开车出门", "B. 不再自己开车去了", "C. 走另一条路"], answer: "B", explain: "Sau này nhất định không tự lái xe đi sân bay nữa." },
            { num: 25, audio: "现在中国的高铁发展得越来越快，喜欢坐高铁的人也越来越多。坐在高铁上跟坐在家里的沙发上一样，既安静又舒服。而且在高铁上还可以点外卖，你只需要在手机上选择好车站和想吃的东西，火车到站的时候，服务员就会把饭送到你的座位上，真是太方便了！ 问：说话人觉得坐在高铁上像坐在哪里一样？", options: ["A. 咖啡厅的椅子上", "B. 家里的沙发上", "C. 飞机的座位上"], answer: "B", explain: "Giống như ngồi trên ghế sofa ở nhà (家里的沙发上)." },
            { num: 26, audio: "现在中国的高铁发展得越来越快，喜欢坐高铁的人也越来越多。坐在高铁上跟坐在家里的沙发上一样，既安静又舒服。而且在高铁上还可以点外卖，你只需要在手机上选择好车站和想吃的东西，火车到站的时候，服务员就会把饭送到你的座位上，真是太方便了！ 问：在高铁上点外卖，谁会把饭送过来？", options: ["A. 司机", "B. 服务员", "C. 朋友"], answer: "B", explain: "Nhân viên phục vụ sẽ mang đồ ăn tới (服务员)." },
            { num: 27, audio: "现在中国的高铁发展得越来越快，喜欢坐高铁的人也越来越多。坐在高铁上跟坐在家里的沙发上一样，既安静又舒服。而且在高铁上还可以点外卖，你只需要在手机上选择好车站和想吃的东西，火车到站的时候，服务员就会把饭送到你的座位上，真是太方便了！ 问：关于坐高铁，可以知道什么？", options: ["A. 喜欢坐高铁的人越来越多", "B. 高铁上不能吃东西", "C. 到站必须下车拿外卖"], answer: "A", explain: "Người thích đi tàu cao tốc ngày càng nhiều." },
            { num: 28, audio: "明天学校开始放假，李文打算坐高铁去旅游。今天晚上他认真检查了自己的行李箱，把耳机、充电宝、护照这些常用的东西都放在了随身的小包里。明天早上他必须七点起床，因为八点就要到高铁站检票进站，如果起晚了就会迟到。 问：李文把常用东西放在哪里了？", options: ["A. 行李箱里", "B. 随身的小包里", "C. 沙发上"], answer: "B", explain: "Để vào chiếc túi nhỏ mang theo bên người (随身的小包里)." },
            { num: 29, audio: "明天学校开始放假，李文打算坐高铁去旅游。今天晚上他认真检查了自己的行李箱，把耳机、充电宝、护照这些常用的东西都放在了随身的小包里。明天早上他必须七点起床，因为八点就要到高铁站检票进站，如果起晚了就会迟到。 问：李文明天早上为什么必须七点起床？", options: ["A. 要去学校上课", "B. 八点要到车站检票", "C. 要送朋友去机场"], answer: "B", explain: "8 giờ phải có mặt ở ga để soát vé (八点就要到高铁站检票进站)." },
            { num: 30, audio: "明天学校开始放假，李文打算坐高铁去旅游。今天晚上他认真检查了自己的行李箱，把耳机、充电宝、护照这些常用的东西都放在了随身的小包里。明天早上他必须七点起床，因为八点就要到高铁站检票进站，如果起晚了就会迟到。 问：如果李文明天起晚了，会怎么样？", options: ["A. 会迟到", "B. 买不到票", "C. 找不到包"], answer: "A", explain: "Nếu dậy muộn sẽ bị muộn giờ (如果起晚了就会迟到)." }
        ],
        readingP1A: {
            pool: [
                "A. 行啊，用手机App就能买，把你的护照给我吧。",
                "B. 别急，离开车还有一个小时，应该不会迟到的。",
                "C. 不用拿票，现在直接刷护照就能检票进站。",
                "D. 检票口在二层，咱们坐电梯上去吧。",
                "E. 没问题，你只需要在手机上选择好车站和想吃的东西就行了。"
            ],
            questions: [
                { num: 31, q: "前面路上的车越来越多，咱们会不会迟到啊？", answer: "B", explain: "Đừng vội (别急), còn một tiếng nữa mới chạy, sẽ không muộn." },
                { num: 32, q: "咱们该买去上海的高铁票了，你帮我买一张，行吗？", answer: "A", explain: "Được thôi (行啊), dùng App điện thoại là mua được." },
                { num: 33, q: "在高铁上真的可以点外卖吗？怎么点呢？", answer: "E", explain: "Chỉ cần chọn ga và món ăn trên điện thoại." },
                { num: 34, q: "马上就要进站了，你检查一下高铁票都拿好了吗？", answer: "C", explain: "Không cần lấy vé giấy, quẹt hộ chiếu là vào ga được." },
                { num: 35, q: "前面人太多了，咱们去哪里检票进站？", answer: "D", explain: "Cổng soát vé ở tầng 2, đi thang máy lên." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 有，这些常用的东西我都放在包里了，我给你拿。",
                "B. 是啊，现在天气越来越冷，你出门必须多穿点儿衣服。",
                "C. 过马路的时候一定要小心，看清楚红绿灯再走。",
                "D. 行，但是咱们的票是分开的，不能坐在一起。",
                "E. 放假我打算带爸爸妈妈去北京南站坐一次高铁。"
            ],
            questions: [
                { num: 36, q: "我的耳机和手机都没电了，你带充电宝了吗？", answer: "A", explain: "Có mang sạc dự phòng để trong túi." },
                { num: 37, q: "下个星期就要放假了，你有什么打算？", answer: "E", explain: "Nghỉ lễ dự định đưa bố mẹ đi tàu cao tốc." },
                { num: 38, q: "前面那个路口车特别多，咱们怎么过去？", answer: "C", explain: "Qua đường phải cẩn thận nhìn đèn giao thông." },
                { num: 39, q: "已经十一月了，怎么每天风都这么大？", answer: "B", explain: "Thời tiết ngày càng lạnh (天气越来越冷)." },
                { num: 40, q: "我也买到这趟高铁的票了，一会儿咱们一起上车吧。", answer: "D", explain: "Vé của chúng ta bị tách rời (票是分开的)." }
            ]
        },
        readingP2A: {
            pool: ["A. 选择", "B. 后来", "C. 安静", "D. 必须", "E. 以前"],
            questions: [
                { num: 41, q: "图书馆里非常（ ），大家都在认真地看书学习。", answer: "C", explain: "Thư viện rất yên tĩnh (非常安静)." },
                { num: 42, q: "起初我不喜欢喝茶，（ ）慢慢习惯了，现在每天都要喝。", answer: "B", explain: "Về sau dần quen (后来慢慢习惯了)." },
                { num: 43, q: "明天早上八点开会，每个人都（ ）准时参加，不能迟到。", answer: "D", explain: "Bắt buộc phải tham gia đúng giờ (必须准时参加)." },
                { num: 44, q: "去上海有很多种交通方式可以（ ），比如飞机、高铁或者开车。", answer: "A", explain: "Có thể lựa chọn nhiều phương tiện (可以选择)." },
                { num: 45, q: "我（ ）在北京工作过三年，对那里的交通非常熟悉。", answer: "E", explain: "Trước đây từng làm việc ở Bắc Kinh (以前)." }
            ]
        },
        readingP2B: {
            pool: ["A. 刷", "B. 急", "C. 越来越", "D. 该", "E. 检查"],
            questions: [
                { num: 46, q: "A: 已经晚上十一点半了，你怎么还不睡？ / B: 知道了，我（ ）睡觉了，明天还要早起呢。", answer: "D", explain: "Đến lúc đi ngủ rồi: 该睡觉了." },
                { num: 47, q: "A: 喂，你到高铁站了吗？ / B: 别（ ），我已经在二层检票口排队了。", answer: "B", explain: "Đừng vội: 别急." },
                { num: 48, q: "A: 你的汉语说得真流利！ / B: 谢谢，我觉得汉语（ ）有意思了。", answer: "C", explain: "Ngày càng thú vị: 越来越有意思." },
                { num: 49, q: "A: 我没带现金，这里怎么付钱？ / B: 可以（ ）卡，也可以用手机扫一扫。", answer: "A", explain: "Quẹt thẻ: 刷卡." },
                { num: 50, q: "A: 作业写完了吗？ / B: 写完了，我正在认真（ ）有没有写错的字。", answer: "E", explain: "Kiểm tra: 检查." }
            ]
        },
        readingP3: [
            { num: 51, text: "这条路车多，红绿灯也多。我以前走过一次，后来再也不走了。今天因为太急，一不小心又走错了。如果没走错，二十分钟以前就到了。", q: "说话人今天为什么走错了路？", options: ["A. 因为太急了", "B. 因为没看地图", "C. 因为天太黑了"], answer: "A", explain: "Hôm nay vì quá vội nên đi nhầm đường (因为太急)." },
            { num: 52, text: "进高铁站的时候，人越来越多，大家一定要排好队，照顾好自己的行李，跟家人或朋友一起走，千万别分开。", q: "进高铁站时应该注意什么？", options: ["A. 别跟朋友分开", "B. 必须买纸质车票", "C. 不能带充电宝"], answer: "A", explain: "Đi cùng bạn bè/người thân, đừng tách ra (别分开)." },
            { num: 53, text: "现在出门旅行越来越方便了。买高铁票不用去车站排队，直接用手机App就能买；进站的时候也不用取票，刷一下护照或者身份证就能检票进站。", q: "现在怎么检票进高铁站？", options: ["A. 必须先去窗口取票", "B. 直接刷护照或身份证", "C. 给服务员看手机短信"], answer: "B", explain: "Quẹt hộ chiếu hoặc căn cước để soát vé vào ga." },
            { num: 54, text: "如果你第一次坐高铁，一定要提前半个小时到车站。因为大城市的高铁站非常大，比如北京南站，从进站安检到坐电梯去二层检票口都需要时间。", q: "为什么第一次坐高铁要提前半小时到车站？", options: ["A. 车站很大，安检检票需要时间", "B. 高铁经常提前开车", "C. 需要在车站买外卖"], answer: "A", explain: "Ga lớn, kiểm tra an ninh và soát vé cần thời gian." },
            { num: 55, text: "我觉得坐在高铁上跟坐在家里的沙发上一样，又安静又舒服。看书、听音乐或者休息都可以，一点儿也不觉得累。", q: "说话人觉得坐高铁怎么样？", options: ["A. 很吵很累", "B. 安静又舒服", "C. 跟坐出租车一样"], answer: "B", explain: "Yên tĩnh và thoải mái (又安静又舒服)." },
            { num: 56, text: "白家月打算放假的时候带爸爸妈妈来中国旅游。她说，爸妈以前没坐过中国的高铁，这次来中国，必须带他们也体验一次，让他们看看中国高铁有多快。", q: "白家月打算带爸爸妈妈做什么？", options: ["A. 坐一次高铁", "B. 去上海工作", "C. 买新沙发"], answer: "A", explain: "Nhất định đưa bố mẹ đi thử tàu cao tốc một lần." },
            { num: 57, text: "现在在高铁上还可以点外卖，这让旅行变得越来越开心。你只需要在手机上选择好经过的车站和自己想吃的菜，火车到站的时候不用下车，服务员就会把热腾腾的饭菜送到你面前。不过要注意，必须提前一个小时左右下单，如果太晚了就点不了了。", q: "在高铁上点外卖，火车到站时需要下车拿吗？", options: ["A. 必须下车拿", "B. 不用下车，服务员会送过来", "C. 只能去餐车拿"], answer: "B", explain: "Không cần xuống tàu, nhân viên sẽ mang tới." },
            { num: 58, text: "现在在高铁上还可以点外卖，这让旅行变得越来越开心。你只需要在手机上选择好经过的车站和自己想吃的菜，火车到站的时候不用下车，服务员就会把热腾腾的饭菜送到你面前。不过要注意，必须提前一个小时左右下单，如果太晚了就点不了了。", q: "在高铁上点外卖有什么要求？", options: ["A. 必须提前一小时左右点", "B. 只能点中国菜", "C. 必须用现金付钱"], answer: "A", explain: "Phải đặt trước khoảng 1 tiếng (必须提前一个小时左右下单)." },
            { num: 59, text: "明天就是国庆节了，学校放假七天。李文打算坐早上八点的高铁去上海看朋友。今天晚上，他把护照、手机、耳机和充电宝这些常用的东西都放进了小包里，还仔细检查了两遍。他决定明天六点就起床，这样时间很充足，肯定不会迟到。", q: "李文明天打算怎么去上海？", options: ["A. 坐飞机", "B. 开车", "C. 坐高铁"], answer: "C", explain: "Lý Văn dự định đi tàu cao tốc lúc 8h sáng." },
            { num: 60, text: "明天就是国庆节了，学校放假七天。李文打算坐早上八点的高铁去上海看朋友。今天晚上，他把护照、手机、耳机和充电宝这些常用的东西都放进了小包里，还仔细检查了两遍。他决定明天六点就起床，这样时间很充足，肯定不会迟到。", q: "关于李文，下列哪项是正确的？", options: ["A. 他明天六点起床", "B. 他忘了带充电宝", "C. 他明天八点起床"], answer: "A", explain: "Anh ấy quyết định ngày mai 6 giờ dậy (明天六点就起床)." }
        ],
        writingP1: [
            { num: 61, before: "前面就是路口了，过马路要（", py: "xiǎo", after: "）心。", answer: "小", explain: "小心 (xiǎoxīn)." },
            { num: 62, before: "这个星期五我们学校就开始放（", py: "jià", after: "）了。", answer: "假", explain: "放假 (fàngjià)." },
            { num: 63, before: "进站的时候，直接（", py: "shuā", after: "）护照就能检票。", answer: "刷", explain: "刷 (shuā)." },
            { num: 64, before: "图书馆里很安（", py: "jìng", after: "），适合看书学习。", answer: "静", explain: "安静 (ānjìng)." },
            { num: 65, before: "（", py: "rú", after: "）果明天下雨，我们就不去爬山了。", answer: "如", explain: "如果 (rúguǒ)." }
        ],
        writingP2: [
            { num: 66, word: "高铁", py: "gāotiě", icon: "mock3_6_1", sample: "我们打算坐高铁去上海旅游。" },
            { num: 67, word: "红绿灯", py: "hónglǜdēng", icon: "mock3_6_2", sample: "过路口的时候一定要看红绿灯。" },
            { num: 68, word: "充电宝", py: "chōngdiànbǎo", icon: "mock3_6_4", sample: "我的手机没电了，借我用一下充电宝吧。" },
            { num: 69, word: "沙发", py: "shāfā", icon: "mock3_6_6", sample: "坐在高铁上跟坐在家里的沙发上一样舒服。" },
            { num: 70, word: "检查", py: "jiǎnchá", icon: "mock3_6_8", sample: "出门以前，你再仔细检查一下护照带了没有。" }
        ]
    },
    {
        id: "exam_3_6_2",
        title: "Đề số 02: 高铁上还可以点外卖 (Luyện tập mở rộng - 70 câu)",
        desc: "Đề luyện tập nâng cao giúp củng cố phản xạ nghe - đọc - viết từ vựng & ngữ pháp Bài 6.",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_6_11", caption: "上课迟到了" },
                { label: "B", icon: "mock3_6_12", caption: "高铁上点外卖" },
                { label: "C", icon: "mock3_6_13", caption: "两张分开的车票" },
                { label: "D", icon: "mock3_6_14", caption: "十字路口" },
                { label: "E", icon: "mock3_6_15", caption: "放假去旅游" }
            ],
            questions: [
                { num: 1, audio: "男：对不起老师，今天路上车太多，我迟到了。 女：没关系，快进来坐吧，下次早点儿出门。", answer: "A", explain: "Từ khóa: 迟到了 (đến muộn)." },
                { num: 2, audio: "女：往前走，在前面那个路口向左拐就到车站了。 男：好的，谢谢您！", answer: "D", explain: "Từ khóa: 前面那个路口 (ngã tư phía trước)." },
                { num: 3, audio: "男：咱们买的两张高铁票是分开的，不在一起。 女：没关系，几个小时就到了。", answer: "C", explain: "Từ khóa: 票是分开的 (vé tách rời nhau)." },
                { num: 4, audio: "女：在高铁上点外卖真方便，到站服务员就送过来了。 男：是啊，想吃什么就能点什么。", answer: "B", explain: "Từ khóa: 在高铁上点外卖." },
                { num: 5, audio: "男：下周就要放假了，你打算去哪儿玩？ 女：我打算和家人一起去北京旅游。", answer: "E", explain: "Từ khóa: 放假去旅游." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_6_16", caption: "北京南站" },
                { label: "B", icon: "mock3_6_17", caption: "刷信用卡" },
                { label: "C", icon: "mock3_6_18", caption: "开车太急" },
                { label: "D", icon: "mock3_6_19", caption: "检票口排队" },
                { label: "E", icon: "mock3_6_20", caption: "常用的东西" }
            ],
            questions: [
                { num: 6, audio: "女：开车的时候千万别急，安全最重要。 男：我知道，我会慢慢开的。", answer: "C", explain: "Từ khóa: 别急 (đừng vội)." },
                { num: 7, audio: "男：这里可以刷信用卡吗？我没带现金。 女：可以，请在这里刷卡。", answer: "B", explain: "Từ khóa: 刷信用卡 (quẹt thẻ tín dụng)." },
                { num: 8, audio: "女：咱们已经到北京南站了，快拿好行李下车吧。 男：好的，你慢点儿走。", answer: "A", explain: "Từ khóa: 北京南站 (ga Bắc Kinh Nam)." },
                { num: 9, audio: "男：火车马上就要开了，大家快去二号检票口排队吧。 女：走，咱们过去吧。", answer: "D", explain: "Từ khóa: 检票口排队 (xếp hàng ở cổng soát vé)." },
                { num: 10, audio: "女：我把护照、耳机和充电宝这些常用的东西都放包里了。 男：那就好，咱们该出发了。", answer: "E", explain: "Từ khóa: 常用的东西 (đồ thường dùng)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：电影还有五分钟就要开始了，咱们该进去了。 男：好，我买完这两瓶水就进去。 问：他们现在应该做什么？", options: ["A. 进电影院", "B. 回家休息", "C. 去吃饭"], answer: "A", explain: "Kết cấu '该……了': 咱们该进去了." },
            { num: 12, audio: "男：如果你明天下班早，就来我家吃饭吧，我做了你爱吃的鱼。 女：太好了，如果我不加班，六点半就能到你家。 问：女的什么时候能去男的家？", options: ["A. 如果不加班的话", "B. 明天中午", "C. 加完班以后"], answer: "A", explain: "Câu giả định: 如果我不加班，六点半就能到." },
            { num: 13, audio: "女：你觉得这几年咱们城市变化大吗？ 男：太大了！地铁线路越来越多，出行比以前方便多了。 问：男的觉得城市有什么变化？", options: ["A. 地铁越来越多", "B. 人越来越少", "C. 交通越来越不方便"], answer: "A", explain: "Cụm từ '越来越': 地铁线路越来越多." },
            { num: 14, audio: "男：家月，我的耳机好像忘在家里了，你看见了吗？ 女：没有啊，你再仔细检查一下你的小包吧。 问：男的在找什么？", options: ["A. 护照", "B. 耳机", "C. 充电宝"], answer: "B", explain: "Nam đang tìm tai nghe (耳机)." },
            { num: 15, audio: "女：这条路以前人很少，怎么现在这么热闹？ 男：因为附近新开了一家大超市，来买东西的人自然就多了。 问：这条路以前怎么样？", options: ["A. 人很多", "B. 很热闹", "C. 人很少"], answer: "C", explain: "Trước đây con đường này rất ít người (以前人很少)." },
            { num: 16, audio: "男：坐高铁去广州要八个小时，坐飞机只要三个小时，你选择哪个？ 女：我还是选择高铁吧，高铁站离我家近，而且不用担心晚点。 问：女的为什么选择坐高铁？", options: ["A. 票价便宜", "B. 离家近且准时", "C. 速度比飞机快"], answer: "B", explain: "Ga gần nhà và không lo trễ chuyến." },
            { num: 17, audio: "女：电梯坏了，正在修理，咱们只能走楼梯上五楼了。 男：没关系，就当锻炼身体了。 问：他们怎么上五楼？", options: ["A. 坐电梯", "B. 走楼梯", "C. 不上去了"], answer: "B", explain: "Thang máy hỏng nên đi cầu thang bộ (走楼梯)." },
            { num: 18, audio: "男：你为什么非要买这个大容量的充电宝？ 女：因为我经常出差，坐高铁的时候手机没电了可不行，必须带着它。 问：男的为什么觉得充电宝很重要？", options: ["A. 经常出差需要给手机充电", "B. 充电宝很漂亮", "C. 朋友送的礼物"], answer: "A", explain: "Thường xuyên đi công tác cần sạc điện thoại." },
            { num: 19, audio: "女：以前我很怕一个人去外地旅游，后来去过几次，就越来越喜欢了。 男：是啊，多出去走走能认识很多新朋友。 问：女的现在对旅游的态度怎么样？", options: ["A. 还是很害怕", "B. 越来越喜欢", "C. 一点儿也不喜欢"], answer: "B", explain: "Càng ngày càng thích (越来越喜欢了)." },
            { num: 20, audio: "男：请问，去北京南站的地铁往哪边走？ 女：往前走到第一个红绿灯路口，向右拐就能看见地铁站了。 问：地铁站在哪儿？", options: ["A. 路口左边", "B. 路口右边", "C. 路口对面"], answer: "B", explain: "Đi thẳng đến ngã tư đèn đỏ đầu tiên rồi rẽ phải (向右拐)." }
        ],
        listeningP3: [
            { num: 21, audio: "女：刘明，快到北京南站了吧？我有点儿担心会迟到。 男：别急，过了前面那个红绿灯路口就到了，还有四十多分钟呢。 女：那就好。一会儿进站人肯定很多，咱们拿好行李一起走，别分开。 男：没问题，你们先检查一下护照都放在哪儿了，别到时候找不到。 问：他们现在要去哪里？", options: ["A. 机场", "B. 北京南站", "C. 地铁站"], answer: "B", explain: "Họ đang trên đường tới ga Bắc Kinh Nam (北京南站)." },
            { num: 22, audio: "女：刘明，快到北京南站了吧？我有点儿担心会迟到。 男：别急，过了前面那个红绿灯路口就到了，还有四十多分钟呢。 女：那就好。一会儿进站人肯定很多，咱们拿好行李一起走，别分开。 男：没问题，你们先检查一下护照都放在哪儿了，别到时候找不到。 问：男的提醒大家先做什么？", options: ["A. 点外卖", "B. 检查护照放哪儿了", "C. 坐电梯上二层"], answer: "B", explain: "Kiểm tra xem hộ chiếu để ở đâu (检查一下护照都放在哪儿了)." },
            { num: 23, audio: "男：下个星期五公司开始放假，你有什么打算？ 女：我打算坐高铁去上海看姐姐，她今年刚去上海工作。 男：你买好票了吗？放假的时候坐高铁的人可多了。 女：我昨天已经在手机App上买好了，不过因为买得有点儿晚，我和朋友的票是分开的。 问：女的什么时候去上海？", options: ["A. 这周五", "B. 下周五放假时", "C. 明天早上"], answer: "B", explain: "Thứ sáu tuần sau khi bắt đầu nghỉ lễ." },
            { num: 24, audio: "男：下个星期五公司开始放假，你有什么打算？ 女：我打算坐高铁去上海看姐姐，她今年刚去上海工作。 男：你买好票了吗？放假的时候坐高铁的人可多了。 女：我昨天已经在手机App上买好了，不过因为买得有点儿晚，我和朋友的票是分开的。 问：关于女的买的高铁票，可以知道什么？", options: ["A. 还没买到", "B. 和朋友的票是分开的", "C. 是去车站窗口买的"], answer: "B", explain: "Vé của cô ấy và bạn bị tách rời (票是分开的)." },
            { num: 25, audio: "以前我去外地出差，总是选择坐飞机，觉得飞机速度最快。后来有一次，因为天气不好，飞机晚点了四个多小时，我只好改坐高铁。那是我第一次坐高铁，没想到高铁这么舒服，座位跟家里的沙发一样软，车厢里也很安静。从那以后，如果距离不是特别远，我就一定选择坐高铁。 问：说话人以前出差总是选择什么交通工具？", options: ["A. 高铁", "B. 飞机", "C. 出租车"], answer: "B", explain: "Trước đây luôn chọn đi máy bay (总是选择坐飞机)." },
            { num: 26, audio: "以前我去外地出差，总是选择坐飞机，觉得飞机速度最快。后来有一次，因为天气不好，飞机晚点了四个多小时，我只好改坐高铁。那是我第一次坐高铁，没想到高铁这么舒服，座位跟家里的沙发一样软，车厢里也很安静。从那以后，如果距离不是特别远，我就一定选择坐高铁。 问：那次他为什么改坐高铁了？", options: ["A. 飞机票太贵", "B. 天气不好飞机晚点了", "C. 想在高铁上点外卖"], answer: "B", explain: "Thời tiết xấu máy bay bị trễ hơn 4 tiếng." },
            { num: 27, audio: "以前我去外地出差，总是选择坐飞机，觉得飞机速度最快。后来有一次，因为天气不好，飞机晚点了四个多小时，我只好改坐高铁。那是我第一次坐高铁，没想到高铁这么舒服，座位跟家里的沙发一样软，车厢里也很安静。从那以后，如果距离不是特别远，我就一定选择坐高铁。 问：现在说话人出差怎么选择交通工具？", options: ["A. 距离不远就选高铁", "B. 还是只坐飞机", "C. 自己开车去"], answer: "A", explain: "Nếu khoảng cách không quá xa nhất định chọn tàu cao tốc." },
            { num: 28, audio: "出门旅行的时候，把东西收拾好非常重要。一些常用的东西，比如手机、充电宝、耳机和护照，必须放在随身背的小包里，这样用起来很方便，过安检和检票的时候也不容易忘。至于衣服、鞋子这些不常用的东西，放在大行李箱里就可以了。 问：根据这段话，哪种东西应该放在随身小包里？", options: ["A. 衣服和鞋子", "B. 手机、充电宝和护照", "C. 书和食物"], answer: "B", explain: "Điện thoại, sạc dự phòng, tai nghe và hộ chiếu." },
            { num: 29, audio: "出门旅行的时候，把东西收拾好非常重要。一些常用的东西，比如手机、充电宝、耳机和护照，必须放在随身背的小包里，这样用起来很方便，过安检和检票的时候也不容易忘。至于衣服、鞋子这些不常用的东西，放在大行李箱里就可以了。 问：把常用东西放小包里有什么好处？", options: ["A. 用起来方便且不容易忘", "B. 行李箱会变轻", "C. 看起来更漂亮"], answer: "A", explain: "Dùng tiện lợi và không dễ bị quên." },
            { num: 30, audio: "出门旅行的时候，把东西收拾好非常重要。一些常用的东西，比如手机、充电宝、耳机和护照，必须放在随身背的小包里，这样用起来很方便，过安检和检票的时候也不容易忘。至于衣服、鞋子这些不常用的东西，放在大行李箱里就可以了。 问：不常用的东西应该放在哪里？", options: ["A. 沙发上", "B. 大行李箱里", "C. 口袋里"], answer: "B", explain: "Để trong vali lớn (大行李箱里)." }
        ],
        readingP1A: {
            pool: [
                "A. 别急，离检票还有半个小时，咱们先去喝杯水吧。",
                "B. 以前不会，后来跟着中国朋友学了半年，现在越来越好了。",
                "C. 对，这几年中国的高铁发展得非常快，出行方便多了。",
                "D. 没关系，如果你们都不想去，那我自己在家看电影。",
                "E. 电梯在那边，咱们坐电梯上二层吧，提着行李走楼梯太累了。"
            ],
            questions: [
                { num: 31, q: "听说现在从北京坐高铁去上海只需要四个多小时？", answer: "C", explain: "Đúng vậy, mấy năm nay tàu cao tốc Trung Quốc phát triển rất nhanh." },
                { num: 32, q: "快走吧！我真怕赶不上这趟火车。", answer: "A", explain: "Đừng vội, còn nửa tiếng nữa mới soát vé." },
                { num: 33, q: "你的行李箱这么重，咱们怎么上二楼候车室？", answer: "E", explain: "Thang máy ở đằng kia, đi thang máy lên tầng 2." },
                { num: 34, q: "你什么时候学会用手机软件点外卖的？", answer: "B", explain: "Trước đây không biết, sau đó học nửa năm giờ ngày càng giỏi." },
                { num: 35, q: "周末天气预报说有大雨，咱们可能去不了公园了。", answer: "D", explain: "Nếu các bạn đều không muốn đi thì tôi ở nhà xem phim." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 已经十点了，你该去睡觉了，明天还要上班呢。",
                "B. 是啊，现在养宠物的人越来越多了。",
                "C. 过路口一定要注意看红绿灯，千万别闯红灯。",
                "D. 行，你把常用东西放进小包，检查好就出发。",
                "E. 图书馆非常安静，你进去以后必须把手机调成静音。"
            ],
            questions: [
                { num: 36, q: "我把护照、耳机和充电宝都收拾好了，咱们现在走吗？", answer: "D", explain: "Được, kiểm tra kỹ rồi xuất phát." },
                { num: 37, q: "你看，公园里每天晚上都有好多人带着小狗散步。", answer: "B", explain: "Người nuôi thú cưng ngày càng nhiều (越来越多了)." },
                { num: 38, q: "爸爸，我想把这本书看完再睡，行不行？", answer: "A", explain: "10 giờ rồi, con nên đi ngủ rồi (该去睡觉了)." },
                { num: 39, q: "我第一次去那家大图书馆看书，有什么需要注意的吗？", answer: "E", explain: "Thư viện rất yên tĩnh, vào trong phải tắt chuông điện thoại." },
                { num: 40, q: "这条马路车流很大，骑自行车的时候要小心什么？", answer: "C", explain: "Qua ngã tư nhất định chú ý nhìn đèn giao thông." }
            ]
        },
        readingP2A: {
            pool: ["A. 分开", "B. 放假", "C. 打算", "D. 电梯", "E. 小心"],
            questions: [
                { num: 41, q: "刚下过雨，路上很滑，你走路的时候（ ）点儿。", answer: "E", explain: "Cẩn thận một chút (小心点儿)." },
                { num: 42, q: "下个月我们学校（ ）十天，我想回老家看望爷爷奶奶。", answer: "B", explain: "Nghỉ lễ 10 ngày (放假十天)." },
                { num: 43, q: "车站里人太多了，大家拉好手，千万别（ ）。", answer: "A", explain: "Đừng tách nhau ra (别分开)." },
                { num: 44, q: "商场里人多，坐（ ）上下楼的时候要注意安全。", answer: "D", explain: "Đi thang máy (坐电梯)." },
                { num: 45, q: "毕业以后，你（ ）留在北京工作还是回国？", answer: "C", explain: "Dự định ở lại Bắc Kinh hay về nước (打算)." }
            ]
        },
        readingP2B: {
            pool: ["A. 常用", "B. 检票", "C. 后来", "D. 必须", "E. 如果"],
            questions: [
                { num: 46, q: "A: 请问，去上海的G15次列车在哪里（ ）？ / B: 请到二层第8检票口。", answer: "B", explain: "Soát vé ở đâu: 在哪里检票." },
                { num: 47, q: "A: 这本词典怎么样？ / B: 非常好，里面收了很多日常生活中最（ ）的词语。", answer: "A", explain: "Từ ngữ thường dùng nhất: 最常用的词语." },
                { num: 48, q: "A: （ ）明天天气晴朗，咱们就去爬山吧！ / B: 好主意，一言为定！", answer: "E", explain: "Nếu ngày mai trời nắng: 如果明天天气晴朗." },
                { num: 49, q: "A: 他以前不是在银行工作吗？ / B: 是啊，不过（ ）他辞职开了一家咖啡厅。", answer: "C", explain: "Về sau: 后来." },
                { num: 50, q: "A: 坐高铁能带小刀吗？ / B: 不能，过安检时这些东西是（ ）拿出来的。", answer: "D", explain: "Bắt buộc phải lấy ra: 必须拿出来的." }
            ]
        },
        readingP3: [
            { num: 51, text: "以前我总觉得坐火车时间太长，非常不方便。后来中国有了高铁，从北京到上海只需要四个多小时，我越来越喜欢坐高铁出去旅游了。", q: "说话人现在对坐高铁有什么看法？", options: ["A. 觉得太慢了", "B. 越来越喜欢坐高铁", "C. 觉得跟以前一样"], answer: "B", explain: "Ngày càng thích đi tàu cao tốc (越来越喜欢)." },
            { num: 52, text: "刚才开车经过那个十字路口的时候，因为前面有辆车突然停下来，差点儿撞上。以后开车真得再小心一点儿，绝对不能太急。", q: "说话人刚才遇到了什么情况？", options: ["A. 闯了红绿灯", "B. 前车突然停车差点儿撞上", "C. 走错了路口"], answer: "B", explain: "Xe phía trước đột nhiên dừng lại suýt đâm phải." },
            { num: 53, text: "如果你想买便宜一点儿的机票或者高铁票，最好提前两个星期在网上预订。如果等到出发前一天再买，不仅价格贵，而且很可能买不到票。", q: "怎样才能买到便宜的车票？", options: ["A. 出发前一天去车站买", "B. 提前两周在网上买", "C. 找朋友帮忙刷卡"], answer: "B", explain: "Đặt trước 2 tuần trên mạng (提前两个星期在网上预订)." },
            { num: 54, text: "家月买了一套新沙发，放在客厅里特别漂亮。每天下班回家，她最喜欢坐在沙发上戴着耳机听音乐，觉得一天的疲劳都没有了。", q: "家月下班后最喜欢做什么？", options: ["A. 坐在沙发上听音乐", "B. 去公园锻炼身体", "C. 在网上点外卖"], answer: "A", explain: "Ngồi trên ghế sofa đeo tai nghe nghe nhạc." },
            { num: 55, text: "现在很多年轻人都喜欢用手机付钱，出门的时候连钱包都不用带。不过，如果手机突然没电了，就会很麻烦，所以随身带个充电宝非常有必要。", q: "为什么说带充电宝很有必要？", options: ["A. 手机没电了会很麻烦", "B. 充电宝可以当钱包用", "C. 车站里没有充电的地方"], answer: "A", explain: "Nếu điện thoại hết pin sẽ rất phiền phức." },
            { num: 56, text: "已经晚上九点了，孩子还在玩游戏。妈妈走过来说：“时间不早了，明天还要上学，你该关电脑睡觉了。”", q: "妈妈让孩子做什么？", options: ["A. 继续玩游戏", "B. 关电脑睡觉", "C. 检查作业"], answer: "B", explain: "Tắt máy tính đi ngủ (关电脑睡觉)." },
            { num: 57, text: "北京南站是中国非常有名的高铁站，每天都有很多趟高铁从这里开往上海、南京、杭州等城市。车站里面很大，一共有好几层。乘客进站后，需要先进行安全检查，然后根据大屏幕上的信息，坐电梯去对应的检票口排队。因为现在都是电子客票，所以大家不需要取纸质车票，直接刷身份证或者护照就能顺利进站。", q: "乘客进北京南站后，第一步需要做什么？", options: ["A. 去窗口取纸质车票", "B. 进行安全检查", "C. 坐电梯上二层"], answer: "B", explain: "Đầu tiên cần kiểm tra an ninh (需要先进行安全检查)." },
            { num: 58, text: "北京南站是中国非常有名的高铁站，每天都有很多趟高铁从这里开往上海、南京、杭州等城市。车站里面很大，一共有好几层。乘客进站后，需要先进行安全检查，然后根据大屏幕上的信息，坐电梯去对应的检票口排队。因为现在都是电子客票，所以大家不需要取纸质车票，直接刷身份证或者护照就能顺利进站。", q: "现在乘客怎么进检票口？", options: ["A. 刷身份证或护照", "B. 出示纸质车票", "C. 给工作人员看手机"], answer: "A", explain: "Quẹt thẻ căn cước hoặc hộ chiếu (直接刷身份证或者护照)." },
            { num: 59, text: "学好汉语并没有什么特别的秘密，最重要的就是坚持。以前我记生词总是记不住，后来老师告诉我，把最常用的词写在小卡片上，每天坐地铁或者等电梯的时候拿出来看几遍。用这个方法练习了几个月，我记住的生词越来越多，现在看中文报纸也没什么问题了。", q: "说话人以前学习汉语遇到什么困难？", options: ["A. 听力听不懂", "B. 记不住生词", "C. 不敢开口说"], answer: "B", explain: "Trước đây không nhớ được từ mới (记生词总是记不住)." },
            { num: 60, text: "学好汉语并没有什么特别的秘密，最重要的就是坚持。以前我记生词总是记不住，后来老师告诉我，把最常用的词写在小卡片上，每天坐地铁或者等电梯的时候拿出来看几遍。用这个方法练习了几个月，我记住的生词越来越多，现在看中文报纸也没什么问题了。", q: "说话人是什么时候看生词卡片的？", options: ["A. 晚上睡觉前", "B. 坐地铁或等电梯时", "C. 吃饭的时候"], answer: "B", explain: "Lúc đi tàu điện ngầm hoặc đợi thang máy (坐地铁或者等电梯的时候)." }
        ],
        writingP1: [
            { num: 61, before: "我们打算坐高（", py: "tiě", after: "）去上海旅游。", answer: "铁", explain: "高铁 (gāotiě)." },
            { num: 62, before: "已经八点了，咱们（", py: "gāi", after: "）出发去车站了。", answer: "该", explain: "该 (gāi)." },
            { num: 63, before: "你的汉语说得越（", py: "lái", after: "）越流利了。", answer: "来", explain: "越来越 (yuèláiyuè)." },
            { num: 64, before: "过马路的时候，你（", py: "bì", after: "）须看红绿灯。", answer: "必", explain: "必须 (bìxū)." },
            { num: 65, before: "请你再仔（", py: "xì", after: "）检查一下护照带了没有。", answer: "细", explain: "仔细 (zǐxì)." }
        ],
        writingP2: [
            { num: 66, word: "打算", py: "dǎsuàn", icon: "mock3_6_15", sample: "这次放假我打算带家人去北京旅游。" },
            { num: 67, word: "迟到", py: "chídào", icon: "mock3_6_11", sample: "因为路上车太多，他今天上班迟到了。" },
            { num: 68, word: "耳机", py: "ěrjī", icon: "mock3_6_3", sample: "他喜欢在高铁上戴着耳机听音乐。" },
            { num: 69, word: "电梯", py: "diàntī", icon: "mock3_6_5", sample: "检票口在二层，我们坐电梯上去吧。" },
            { num: 70, word: "选择", py: "xuǎnzé", icon: "mock3_6_12", sample: "在高铁上点外卖，只需要选择好车站和想吃的东西就行了。" }
        ]
    }
];