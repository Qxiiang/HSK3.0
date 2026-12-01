// ============================================================================
// DỮ LIỆU ĐỀ THI MÔ PHỎNG HSK 3 - QUYỂN 3 BÀI 7 (3_7)
// Đường dẫn: data/mock_3_7.js
// ============================================================================
window.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};
window.HSK_MOCK_EXAMS["3_7"] = [
    {
        id: "exam_3_7_1",
        title: "Đề số 01: 那条裙子比短裤更好看 (Chuẩn HSK 3 - 70 câu)",
        desc: "Kiểm tra từ vựng & 4 điểm ngữ pháp Bài 7: 动词+着+动词, A不比B+形容词, 极了, 不但……而且……",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_7_1", caption: "买自行车" },
                { label: "B", icon: "mock3_7_2", caption: "试穿短裤" },
                { label: "C", icon: "mock3_7_3", caption: "那条裙子" },
                { label: "D", icon: "mock3_7_4", caption: "吃冰西瓜" },
                { label: "E", icon: "mock3_7_5", caption: "买香蕉" }
            ],
            questions: [
                { num: 1, audio: "女：这辆自行车太旧了，咱们给孩子买辆新的吧。 男：好，今天下午就带她去试试。", answer: "A", explain: "Từ khóa: 买辆新的自行车 (mua xe đạp mới)." },
                { num: 2, audio: "男：来，您先尝尝这块冰西瓜，甜极了！ 女：是挺甜的，帮我选个大点儿的吧。", answer: "D", explain: "Từ khóa: 冰西瓜 (dưa hấu ướp lạnh)." },
                { num: 3, audio: "女：你看我穿这条黄色的短裤好看吗？ 男：大小合适，不过我觉得裙子更好看。", answer: "B", explain: "Từ khóa: 黄色的短裤 (quần đùi màu vàng)." },
                { num: 4, audio: "男：那条裙子比短裤贵一点儿，但是穿起来真漂亮。 女：我多看看再决定吧。", answer: "C", explain: "Từ khóa: 那条裙子 (chiếc váy kia)." },
                { num: 5, audio: "女：除了西瓜，我还想再来两斤香蕉。 男：没问题，今天的香蕉也很新鲜。", answer: "E", explain: "Từ khóa: 两斤香蕉 (hai cân chuối)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_7_6", caption: "走着去商场" },
                { label: "B", icon: "mock3_7_7", caption: "坐着看电视" },
                { label: "C", icon: "mock3_7_8", caption: "网上选电视" },
                { label: "D", icon: "mock3_7_9", caption: "叫一声开机" },
                { label: "E", icon: "mock3_7_10", caption: "商店打折买二送一" }
            ],
            questions: [
                { num: 6, audio: "男：商场离这儿不远，咱们怎么去？ 女：天气不错，咱们走着去吧。", answer: "A", explain: "Câu liên động: 走着去 (đi bộ tới)." },
                { num: 7, audio: "女：新家太大了，咱们坐着看电视的时候，总觉得原来的电视有点儿小。 男：那换个大的吧。", answer: "B", explain: "Câu liên động: 坐着看电视 (ngồi xem tivi)." },
                { num: 8, audio: "男：现在的电视用着非常方便，叫它一声就能开机。 女：真的吗？太厉害了！", answer: "D", explain: "Từ khóa: 叫它一声就能开机 (gọi một tiếng là bật máy)." },
                { num: 9, audio: "女：你看，那边商店正在打折，买二送一呢！ 男：太划算了，咱们过去看看吧。", answer: "E", explain: "Từ khóa: 买二送一 (mua hai tặng một)." },
                { num: 10, audio: "男：今天我一直在网上选新电视，看了好几个都很满意。 女：晚上咱们一起决定买哪一个。", answer: "C", explain: "Từ khóa: 在网上选电视 (chọn tivi trên mạng)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "男：小雪的自行车还能骑吗？ 女：那辆车是她八岁的时候买的，现在长高了，车已经太矮了。 问：为什么要给小雪买新自行车？", options: ["A. 旧车坏了", "B. 小雪长高了，车太矮了", "C. 颜色不好看"], answer: "B", explain: "Tiểu Tuyết cao lên, xe cũ quá thấp (车已经太矮了)." },
            { num: 12, audio: "女：那条裙子多少钱？比短裤贵很多吗？ 男：裙子四百八，短裤四百，裙子不比短裤贵多少。 问：裙子比短裤贵多少钱？", options: ["A. 四百块", "B. 八十块", "C. 四百八十块"], answer: "B", explain: "480 - 400 = 80 tệ (八十块)." },
            { num: 13, audio: "男：西瓜怎么卖？ 女：五块钱一公斤，又大又新鲜，不甜不要钱！ 问：西瓜多少钱一公斤？", options: ["A. 五块钱", "B. 两块五", "C. 十五块钱"], answer: "A", explain: "Năm tệ một kilôgam (五块钱一公斤)." },
            { num: 14, audio: "女：这些西瓜和香蕉一共多少钱？ 男：一共五十八块五毛，您给我五十五吧。 问：女的最后要付多少钱？", options: ["A. 五十八块五毛", "B. 五十五块", "C. 五十块"], answer: "B", explain: "Người bán bớt giá còn 55 tệ (您给我五十五吧)." },
            { num: 15, audio: "男：你们家的电视用了多长时间了？ 女：这个电视是我们结婚时买的，现在房子大了，看起来有点儿小。 问：他们家的电视是什么时候买的？", options: ["A. 搬新家时", "B. 结婚时", "C. 去年生日时"], answer: "B", explain: "Mua lúc kết hôn (结婚时买的)." },
            { num: 16, audio: "女：你为什么喜欢在网上买东西？ 男：网上的东西不但便宜，而且送货上门，非常方便。 问：男的觉得网上买东西怎么样？", options: ["A. 又便宜又方便", "B. 大小不合适", "C. 不能试穿"], answer: "A", explain: "Cấu trúc 不但……而且……: vừa rẻ vừa tiện." },
            { num: 17, audio: "男：弟弟在房间里干什么呢？ 女：他正吃着苹果写作业呢，一点儿也不认真。 问：弟弟现在在干什么？", options: ["A. 吃着苹果写作业", "B. 坐着看电视", "C. 站着打电话"], answer: "A", explain: "Câu liên động với 着: 吃着苹果写作业." },
            { num: 18, audio: "女：你觉得家月和天中谁的汉语水平更高？ 男：天中虽然学的时间长，但他的水平不比家月高。 问：男的是什么意思？", options: ["A. 天中的水平高得多", "B. 两个人的水平差不多", "C. 家月不会说汉语"], answer: "B", explain: "A不比B+形容词: trình độ hai người ngang nhau." },
            { num: 19, audio: "男：今年夏天的天气怎么样？ 女：热极了！我每天都想吃冰西瓜。 问：女的觉得今年夏天怎么样？", options: ["A. 凉快极了", "B. 非常热", "C. 总是下雨"], answer: "B", explain: "Bổ ngữ trình độ: 热极了 = 非常热." },
            { num: 20, audio: "女：这双黄色的鞋你穿起来大小合适吗？ 男：大小正合适，而且舒服极了，我就买这双了。 问：男的决定买这双鞋吗？", options: ["A. 决定买了", "B. 多看看再决定", "C. 不买了，太贵了"], answer: "A", explain: "Nam nói '我就买这双了' (quyết định mua)." }
        ],
        listeningP3: [
            { num: 21, audio: "女：刘明，小雪的自行车是八岁时买的，现在有点儿旧了，而且太矮了。 男：是啊，商场里新开了一家自行车店，咱们带小雪一起去试一下，买辆新的吧。 女：太好了！我也想顺便去看看衣服。商场不远，咱们走着去怎么样？ 男：好主意！ 问：他们去商场除了买自行车，女的还想干什么？", options: ["A. 买西瓜", "B. 看看衣服", "C. 选电视"], answer: "B", explain: "Nữ nói '我也想再看看衣服'." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：他们打算怎么去商场？", options: ["A. 骑自行车", "B. 打车", "C. 走着去"], answer: "C", explain: "Đi bộ tới trung tâm thương mại (走着去)." },
            { num: 23, audio: "女：你看我穿这条黄色的短裤怎么样？ 男：大小合适，但我觉得那条裙子比短裤更好看。 女：裙子四百八，短裤四百，裙子贵一点儿。 男：裙子不比短裤贵多少，还是买裙子吧。 女：我多看看再决定，你看那边还有买二送一的活动呢！ 问：男的建议买什么？", options: ["A. 黄色的短裤", "B. 那条裙子", "C. 两件都买"], answer: "B", explain: "Nam khuyên mua váy (还是买裙子吧)." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：女的最后怎么决定的？", options: ["A. 马上买裙子", "B. 买了短裤", "C. 多看看再决定"], answer: "C", explain: "Nữ nói '我多看看再决定'." },
            { num: 25, audio: "今天王一雪去商店买水果。店员热情地说：“西瓜五块钱一公斤，又大又新鲜，不甜不要钱！”王一雪尝了一块冰西瓜，觉得甜极了，就挑了一个大点儿的，又要了两斤香蕉。店员算了一下，一共五十八块五毛，最后便宜了三块五，只收了她五十五块钱。 问：王一雪买的水果原价一共多少钱？", options: ["A. 五十五块", "B. 五十八块五毛", "C. 五十块"], answer: "B", explain: "Tổng giá ban đầu là 58 tệ 5 hào (五十八块五毛)." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：王一雪觉得冰西瓜味道怎么样？", options: ["A. 不太甜", "B. 甜极了", "C. 有点儿酸"], answer: "B", explain: "Dưa hấu lạnh ngọt cực kỳ (甜极了)." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：店员给王一雪便宜了多少钱？", options: ["A. 三块五毛", "B. 五块钱", "C. 八块五毛"], answer: "A", explain: "58.5 - 55 = 3.5 tệ (三块五毛)." },
            { num: 28, audio: "刘明和王一雪搬了新家，客厅比以前大了很多。这几天他们坐着看电视的时候，觉得原来的电视有点儿小，那是他们结婚时买的，也是时候换个新的了。今天刘明一直在网上选电视，他发现现在的电视不但便宜，而且用着非常方便，叫它一声就能开机。 问：刘明为什么要换新电视？", options: ["A. 旧电视不能开机了", "B. 新家大了，原来的电视显得小", "C. 网上的电视免费送"], answer: "B", explain: "Nhà mới rộng nên tivi cũ trông hơi nhỏ." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：刘明是在哪儿选新电视的？", options: ["A. 商场里", "B. 网上", "C. 朋友家"], answer: "B", explain: "Chọn tivi trên mạng (在网上选电视)." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：新电视有什么特别方便的功能？", options: ["A. 叫它一声就能开机", "B. 可以自己买东西", "C. 不用插电"], answer: "A", explain: "Gọi một tiếng là có thể bật máy (叫它一声就能开机)." }
        ],
        readingP1A: {
            pool: [
                "A. 大小合适，但我觉得那条裙子比短裤更好看。",
                "B. 商场不远，咱们可以走着去。",
                "C. 五块钱一公斤，您先尝尝这块冰西瓜，甜极了！",
                "D. 现在的电视不但便宜，而且用着非常方便。",
                "E. 谢谢，我买了这么多，您给我便宜点儿吧。"
            ],
            questions: [
                { num: 31, q: "商场里开了一家新店，咱们怎么去比较方便？", answer: "B", explain: "Không xa nên đi bộ tới (走着去)." },
                { num: 32, q: "你看我穿这条黄色的短裤好看吗？", answer: "A", explain: "Vừa vặn nhưng váy đẹp hơn quần đùi." },
                { num: 33, q: "这些西瓜看起来又大又新鲜，怎么卖？", answer: "C", explain: "Năm tệ một kg, mời nếm thử." },
                { num: 34, q: "西瓜和香蕉一共五十八块五毛。", answer: "E", explain: "Mua nhiều nên xin giảm giá một chút." },
                { num: 35, q: "你为什么决定在网上买这台新电视？", answer: "D", explain: "Không những rẻ mà dùng còn rất tiện." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 我多看看再决定，那边还有买二送一呢。",
                "B. 没问题，你站在这儿，试着叫它一声就能开机。",
                "C. 不比你高多少，你多练习一定能超过他。",
                "D. 是啊，她现在长高了，这辆车已经太矮了。",
                "E. 太好了，不但家月会去，而且天中也会去。"
            ],
            questions: [
                { num: 36, q: "这辆自行车是小雪八岁时买的，现在看起来有点儿旧了。", answer: "D", explain: "Tiểu Tuyết cao lên nên xe đã quá thấp." },
                { num: 37, q: "裙子不比短裤贵多少，你就买这条裙子吧。", answer: "A", explain: "Xem thêm chút rồi mới quyết định." },
                { num: 38, q: "天中学中文的时间更长，他的水平比我高很多吧？", answer: "C", explain: "Không cao hơn bạn bao nhiêu (不比你高多少)." },
                { num: 39, q: "这个智能电视怎么打开？我找不到遥控器。", answer: "B", explain: "Gọi một tiếng là bật máy." },
                { num: 40, q: "周末咱们班组织去爬山，大家都参加吗？", answer: "E", explain: "Không những Gia Nguyệt mà Thiên Trung cũng đi." }
            ]
        },
        readingP2A: {
            pool: ["A. 合适", "B. 决定", "C. 新鲜", "D. 矮", "E. 辆"],
            questions: [
                { num: 41, q: "弟弟今年长高了很多，这（ ）自行车已经不能骑了。", answer: "E", explain: "Lượng từ của xe đạp là 辆." },
                { num: 42, q: "这双运动鞋大小正（ ），穿起来舒服极了。", answer: "A", explain: "Kích cỡ vừa vặn: 大小正合适." },
                { num: 43, q: "超市里的水果刚到，个个都很（ ），快来买吧。", answer: "C", explain: "Trái cây tươi ngon: 新鲜." },
                { num: 44, q: "他虽然比我大两岁，但是个子比我还（ ）一点儿。", answer: "D", explain: "Thấp hơn một chút: 矮一点儿." },
                { num: 45, q: "这几件大衣都不错，我还没（ ）买哪一件呢。", answer: "B", explain: "Chưa quyết định: 还没决定." }
            ]
        },
        readingP2B: {
            pool: ["A. 极了", "B. 一共", "C. 试", "D. 声", "E. 旧"],
            questions: [
                { num: 46, q: "A: 这件黄色的裙子真漂亮！<br>B: 那你快去（ ）一下，看看大小合适不合适。", answer: "C", explain: "Thử đồ: 试一下." },
                { num: 47, q: "A: 请问，苹果和香蕉（ ）多少钱？<br>B: 苹果八块，香蕉十二块，加起来二十块。", answer: "B", explain: "Tổng cộng: 一共." },
                { num: 48, q: "A: 你的手机太（ ）了，用着很慢吧？<br>B: 是啊，我打算这个周末去买个新的。", answer: "E", explain: "Cũ: 旧." },
                { num: 49, q: "A: 昨天的音乐会怎么样？<br>B: 精彩（ ），大家都听得不想回家。", answer: "A", explain: "Bổ ngữ trình độ: 精彩极了." },
                { num: 50, q: "A: 这个电视真的不用遥控器吗？<br>B: 对，你叫它一（ ）“小天”，它就自动开机了。", answer: "D", explain: "Lượng từ âm thanh: 叫它一声." }
            ]
        },
        readingP3: [
            { num: 51, text: "这辆自行车是小雪八岁的时候买的，现在她长高了，这辆车不但有点儿旧，而且已经太矮了，所以爸爸妈妈决定今天带她去商场买辆新的。", q: "小雪的旧自行车怎么了？", options: ["A. 丢了", "B. 又旧又矮", "C. 颜色难看"], answer: "B", explain: "Xe vừa cũ vừa thấp (不但有点儿旧，而且已经太矮了)." },
            { num: 52, text: "王一雪试了一条黄色的短裤，大小很合适。不过刘明觉得旁边的那条裙子比短裤更好看，而且裙子四百八，短裤四百，裙子不比短裤贵多少。", q: "刘明为什么让王一雪买裙子？", options: ["A. 裙子比短裤便宜", "B. 裙子更好看，且不比短裤贵多少", "C. 裙子买二送一"], answer: "B", explain: "Váy đẹp hơn và không đắt hơn quần đùi bao nhiêu." },
            { num: 53, text: "夏天到了，水果店里的冰西瓜卖得特别好。这里的西瓜五块钱一公斤，又大又新鲜，店员还说“不甜不要钱”，所以每天来买西瓜的人多极了。", q: "关于这家店的西瓜，可以知道什么？", options: ["A. 五块钱一斤", "B. 卖得非常好，又大又新鲜", "C. 一点儿也不甜"], answer: "B", explain: "Bán rất chạy, vừa to vừa tươi (5 tệ/kg, không phải 1 cân)." },
            { num: 54, text: "很多人觉得妹妹比姐姐更会做饭，其实妹妹做饭的水平不比姐姐高，只是因为妹妹更喜欢在网上学做新菜罢了。", q: "说话人认为妹妹和姐姐谁更会做饭？", options: ["A. 妹妹比姐姐厉害得多", "B. 两个人水平差不多", "C. 姐姐不会做饭"], answer: "B", explain: "不比...高 = trình độ hai người ngang nhau." },
            { num: 55, text: "妹妹每天放学回家，总是喜欢吃着水果看电视，写作业的时候也不认真。妈妈告诉她，应该先写完作业再看电视。", q: "妹妹放学回家后经常怎么看电视？", options: ["A. 站着看", "B. 吃着水果看", "C. 写完作业再看"], answer: "B", explain: "Câu liên động: 吃着水果看电视." },
            { num: 56, text: "这个周末商场搞活动，很多衣服都“买二送一”。王一雪和朋友一起去逛街，她们买了两件大衣，店员免费送了她们一条漂亮的黄色短裤。", q: "她们买两件大衣后得到了什么？", options: ["A. 便宜了一百块", "B. 一条免费的黄色短裤", "C. 一张电影票"], answer: "B", explain: "Khuyến mãi mua 2 tặng 1 được tặng chiếc quần đùi vàng." },
            { num: 57, text: "随着科技的发展，中国人的购物方式发生了很大的变化。以前大家买衣服、买水果都要走着去或者骑车去商店，现在越来越多的人喜欢在网上买东西。网上的商品不但种类多、价格便宜，而且送货上门，用着非常方便。就连买电视、买自行车这样的大件东西，大家也愿意先在网上比较一下再决定。", q: "现在中国人喜欢在哪里买东西？", options: ["A. 只去大商场", "B. 越来越多的人在网上买", "C. 必须去国外买"], answer: "B", explain: "Ngày càng nhiều người thích mua sắm trên mạng." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "网上买东西有什么好处？", options: ["A. 种类多、便宜又方便", "B. 可以当场试穿", "C. 不用花钱"], answer: "A", explain: "Không những nhiều loại, giá rẻ mà còn rất tiện." },
            { num: 59, text: "刘明和王一雪搬进新家后，发现客厅太大，结婚时买的旧电视看起来有点儿小。刘明在网上选了好几个新电视，现在的智能电视功能真多，叫它一声就能开机，还能上网看电影。刘明对这几个电视都很满意，打算晚上和王一雪一起商量，最后决定买哪一台。", q: "谁来最后决定买哪台新电视？", options: ["A. 刘明一个人", "B. 刘明和王一雪商量后决定", "C. 小雪决定"], answer: "B", explain: "Tối hai vợ chồng cùng bàn bạc rồi quyết định." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "根据这段话，旧电视有什么问题？", options: ["A. 坏了不能开机", "B. 在新客厅里显得有点儿小", "C. 声音太小"], answer: "B", explain: "Phòng khách mới lớn nên tivi cũ trông hơi nhỏ." }
        ],
        writingP1: [
            { num: 61, before: "这双运动鞋的大小正（", py: "hé", after: "）适，你就买这双吧。", answer: "合", explain: "合适 (héshì)." },
            { num: 62, before: "西瓜五块钱一公（", py: "jīn", after: "），又大又新鲜。", answer: "斤", explain: "公斤 (gōngjīn)." },
            { num: 63, before: "今天的冰西瓜甜（", py: "jí", after: "）了，我吃了好几块。", answer: "极", explain: "极了 (jíle)." },
            { num: 64, before: "现在的电视用着很方便，叫它一声就能开（", py: "jī", after: "）。", answer: "机", explain: "开机 (kāijī)." },
            { num: 65, before: "网上的东西不（", py: "dàn", after: "）便宜，而且送货上门。", answer: "但", explain: "不但 (búdàn)." }
        ],
        writingP2: [
            { num: 66, word: "自行车", py: "zìxíngchē", icon: "mock3_7_1", sample: "这辆自行车太矮了，爸爸决定给她买辆新的。" },
            { num: 67, word: "裙子", py: "qúnzi", icon: "mock3_7_3", sample: "我觉得那条裙子比这条短裤更好看。" },
            { num: 68, word: "新鲜", py: "xīnxiān", icon: "mock3_7_4", sample: "商店里的西瓜又大又新鲜，甜极了。" },
            { num: 69, word: "决定", py: "juédìng", icon: "mock3_7_10", sample: "网上的东西太多了，我还没决定买哪一个。" },
            { num: 70, word: "结婚", py: "jiéhūn", icon: "mock3_7_7", sample: "这个电视是我们结婚时买的，现在有点儿旧了。" }
        ]
    },
    {
        id: "exam_3_7_2",
        title: "Đề số 02: 那条裙子比短裤更好看 (Luyện tập mở rộng - 70 câu)",
        desc: "Đề luyện tập tổng hợp giúp phản xạ nhanh các cấu trúc so sánh, bổ ngữ trình độ và câu liên động Bài 7.",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_7_11", caption: "试穿新鞋" },
                { label: "B", icon: "mock3_7_12", caption: "吃着苹果写作业" },
                { label: "C", icon: "mock3_7_13", caption: "踢足球" },
                { label: "D", icon: "mock3_7_14", caption: "做中国菜" },
                { label: "E", icon: "mock3_7_15", caption: "坐高铁旅游" }
            ],
            questions: [
                { num: 1, audio: "女：这几个颜色的鞋都很漂亮，你都试着穿一下吧。 男：好的，我先试试这双白色的。", answer: "A", explain: "Từ khóa: 试着穿一下鞋 (thử giày)." },
                { num: 2, audio: "男：弟弟写作业的时候总是不认真，经常吃着苹果写作业。 女：这样可不好。", answer: "B", explain: "Từ khóa: 吃着苹果写作业 (vừa ăn táo vừa làm bài tập)." },
                { num: 3, audio: "女：很多人喜欢坐高铁去旅游，因为它不但快，而且非常舒服。 男：我也这么觉得。", answer: "E", explain: "Từ khóa: 坐高铁去旅游 (đi tàu cao tốc du lịch)." },
                { num: 4, audio: "男：家月做的中国菜好吃极了，比饭店做的还好吃！ 女：真的吗？下次我也去尝尝。", answer: "D", explain: "Từ khóa: 做中国菜 (nấu món Trung Quốc)." },
                { num: 5, audio: "女：我觉得篮球比足球更有意思。 男：足球不比篮球差，你多跟我去踢一踢就知道了。", answer: "C", explain: "Từ khóa: 踢足球 (đá bóng)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_7_16", caption: "手机开不了机" },
                { label: "B", icon: "mock3_7_17", caption: "听见笑声" },
                { label: "C", icon: "mock3_7_18", caption: "网上看房子" },
                { label: "D", icon: "mock3_7_19", caption: "去海边旅游" },
                { label: "E", icon: "mock3_7_20", caption: "买苹果和香蕉" }
            ],
            questions: [
                { num: 6, audio: "男：你帮我看看，我的新手机为什么不能开机了？ 女：是不是没电了？先充一会儿电吧。", answer: "A", explain: "Từ khóa: 手机不能开机 (điện thoại không bật được)." },
                { num: 7, audio: "女：我们在教室里上课的时候，听见了他在外面的笑声。 男：发生什么开心的事了？", answer: "B", explain: "Từ khóa: 外面的笑声 (tiếng cười bên ngoài)." },
                { num: 8, audio: "男：苹果两斤八块，香蕉四斤十二块，一共二十块钱。 女：给你二十，不用找了。", answer: "E", explain: "Từ khóa: 苹果和香蕉 (táo và chuối)." },
                { num: 9, audio: "女：假期的时候你们决定去哪儿旅游了吗？ 男：我想去看海，不知道现在去海边合适不合适。", answer: "D", explain: "Từ khóa: 去海边旅游 (đi du lịch biển)." },
                { num: 10, audio: "男：网上的房子太多了，我还没决定去看哪一个。 女：你可以先在网上比较一下价格和大小。", answer: "C", explain: "Từ khóa: 网上看房子 (xem nhà trên mạng)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：你们两个准备什么时候结婚？ 男：可能今年十月，到时候一定请你们来喝喜酒。 问：他们打算什么时候结婚？", options: ["A. 今年五月", "B. 今年十月", "C. 明年十月"], answer: "B", explain: "Dự định kết hôn vào tháng 10 năm nay (今年十月)." },
            { num: 12, audio: "男：你们班谁会打篮球？ 女：不但天中会打篮球，而且家月打得也非常好。 问：关于他们班的同学，可以知道什么？", options: ["A. 只有天中会打球", "B. 天中和家月都会打篮球", "C. 家月不喜欢运动"], answer: "B", explain: "Cấu trúc 不但……而且…… nối hai chủ ngữ." },
            { num: 13, audio: "女：你昨天晚上睡得怎么样？ 男：因为白天爬山太累了，昨天晚上我睡得舒服极了！ 问：男的昨天晚上睡得怎么样？", options: ["A. 睡得很好", "B. 没睡着", "C. 睡得很晚"], answer: "A", explain: "Ngủ thoải mái cực kỳ (睡得舒服极了)." },
            { num: 14, audio: "男：你姐姐一个人住，她一定比你更会做饭吧？ 女：她做的菜不比我好吃多少，我们两个差不多。 问：女的是什么意思？", options: ["A. 姐姐是厨师", "B. 姐姐做饭水平和她差不多", "C. 她不会做饭"], answer: "B", explain: "A不比B+形容词: trình độ nấu ăn ngang nhau." },
            { num: 15, audio: "女：这些水果五块钱一斤，你觉得贵不贵？ 男：太便宜了，真是划算极了，给我来五斤吧！ 问：男的觉得水果的价格怎么样？", options: ["A. 太贵了", "B. 非常便宜", "C. 不太新鲜"], answer: "B", explain: "Rẻ và hời cực kỳ (划算极了)." },
            { num: 16, audio: "男：外面下着雨呢，你怎么走着回来了？ 女：我带着伞呢，而且我家离公司不远。 问：女的是怎么回家的？", options: ["A. 坐公交车", "B. 打着伞走着回来的", "C. 骑自行车"], answer: "B", explain: "Cầm ô đi bộ về (走着回来了)." },
            { num: 17, audio: "女：你看我穿这件大衣怎么样？ 男：颜色很好看，就是大小有点儿长，不太合适。 问：男的觉得这件大衣哪里不好？", options: ["A. 颜色难看", "B. 大小不合适，有点儿长", "C. 价格太贵"], answer: "B", explain: "Kích cỡ không hợp, hơi dài (大小有点儿长，不太合适)." },
            { num: 18, audio: "男：老板，这两个西瓜一共多重？ 女：一共十公斤，两块钱一斤，您给我四十块钱吧。 问：西瓜多少钱一公斤？", options: ["A. 两块钱", "B. 四块钱", "C. 十块钱"], answer: "B", explain: "10 kg = 20 cân Trung Quốc = 40 tệ -> 4 tệ/kg (两块钱一斤 = 四块钱一公斤)." },
            { num: 19, audio: "女：你站在这儿，试着说一声“小天，我要看电视”。 男：小天，我要看电视。哇，它真的开机了！ 问：他们正在试什么东西？", options: ["A. 新手机", "B. 新电视", "C. 新电脑"], answer: "B", explain: "Đang thử tính năng bật giọng nói của tivi mới." },
            { num: 20, audio: "男：你为什么不买那条黄色的裙子？我觉得你穿很好看啊。 女：是很好看，但是比短裤贵了两百多，还是买短裤吧。 问：女的为什么没买裙子？", options: ["A. 大小不合适", "B. 觉得太贵了", "C. 颜色太旧了"], answer: "B", explain: "Váy đắt hơn quần đùi hơn 200 tệ nên thấy đắt." }
        ],
        listeningP3: [
            { num: 21, audio: "女：天中，你每天都骑自行车去上班吗？ 男：以前是，但是我那辆自行车太旧了，前几天坏了，这两天我都是走着去公司的。 女：走着去上班也不错，不但省钱，而且还能锻炼身体。 男：是啊，我打算先走一段时间，过几天再决定要不要买新车。 问：男的这两天怎么去上班？", options: ["A. 骑自行车", "B. 走着去", "C. 坐地铁"], answer: "B", explain: "Mấy hôm nay đi bộ đi làm (走着去公司的)." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：女的觉得走着上班有什么好处？", options: ["A. 速度更快", "B. 不但省钱，而且能锻炼身体", "C. 不会迟到"], answer: "B", explain: "Không những tiết kiệm tiền mà còn rèn luyện sức khỏe." },
            { num: 23, audio: "男：家月，今天超市里的水果特别新鲜，苹果两斤八块，香蕉四斤十二块，西瓜五块钱一公斤。 女：真的吗？那咱们多买点儿吧！我最爱吃冰西瓜了，夏天吃起来甜极了。 男：好，我再去挑两斤香蕉，一共花不了多少钱。 问：今天超市里的香蕉多少钱一斤？", options: ["A. 三块钱", "B. 四块钱", "C. 五块钱"], answer: "A", explain: "4 cân 12 tệ -> 3 tệ một cân (三块钱)." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：女的最喜欢吃什么水果？", options: ["A. 苹果", "B. 香蕉", "C. 冰西瓜"], answer: "C", explain: "Thích ăn dưa hấu lạnh nhất (最爱吃冰西瓜)." },
            { num: 25, audio: "周末王一雪和朋友去逛服装店。店里正在搞“买二送一”的活动，人多极了。王一雪试了一条黄色的短裤，又试了一条白色的裙子。朋友觉得裙子比短裤更好看，而且裙子不比短裤贵多少。最后王一雪决定买下那条裙子，还用活动优惠免费拿了一双运动鞋。 问：服装店今天有什么打折活动？", options: ["A. 不甜不要钱", "B. 买二送一", "C. 全部半价"], answer: "B", explain: "Hoạt động khuyến mãi mua hai tặng một (买二送一)." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：王一雪最后决定买什么？", options: ["A. 黄色的短裤", "B. 白色的裙子", "C. 没买衣服"], answer: "B", explain: "Quyết định mua chiếc váy trắng (白色的裙子)." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：她免费得到了什么东西？", options: ["A. 一条短裤", "B. 一双运动鞋", "C. 一件大衣"], answer: "B", explain: "Được tặng miễn phí một đôi giày thể thao." },
            { num: 28, audio: "以前人们买东西总喜欢去大商场，因为可以亲眼看一看、试一试大小合适不合适。现在中国人的购物方式发生了很大的转变，很多人更喜欢在网上购物。网上的商品不但价格便宜，而且选择多，足不出户就能买到全国各地的新鲜水果和漂亮衣服。 问：以前人们为什么喜欢去大商场买东西？", options: ["A. 价格更便宜", "B. 可以亲眼看和试穿", "C. 离家很近"], answer: "B", explain: "Có thể tận mắt xem và thử kích cỡ." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：现在中国人的购物方式有什么变化？", options: ["A. 越来越多人喜欢网上购物", "B. 大家都不买衣服了", "C. 只去超市买水果"], answer: "A", explain: "Ngày càng nhiều người thích mua sắm trực tuyến." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：这段话主要讲的是什么？", options: ["A. 怎么在网上选电视", "B. 中国人购物方式的转变", "C. 商场打折的时间"], answer: "B", explain: "Sự thay đổi phương thức mua sắm của người Trung Quốc." }
        ],
        readingP1A: {
            pool: [
                "A. 真的吗？那我也去尝尝，看看是不是这么甜。",
                "B. 不会吧，她的水平不比你高，你别太担心。",
                "C. 咱们站着说话太累了，坐着聊吧。",
                "D. 不仅便宜，而且叫它一声就能开机，方便极了！",
                "E. 既然已经旧了，咱们就去商场买辆新的吧。"
            ],
            questions: [
                { num: 31, q: "这辆自行车骑了好几年，现在又旧又矮。", answer: "E", explain: "Đã cũ thì đi mua chiếc mới." },
                { num: 32, q: "店员说今天的冰西瓜甜极了，不甜不要钱。", answer: "A", explain: "Đi nếm thử xem có ngọt như vậy không." },
                { num: 33, q: "明天的汉语比赛，我怕自己说得没有家月好。", answer: "B", explain: "Trình độ cô ấy không cao hơn bạn đâu." },
                { num: 34, q: "你刚在网上买的这台智能电视用着怎么样？", answer: "D", explain: "Không những rẻ mà gọi một tiếng là bật máy." },
                { num: 35, q: "咱们已经在这儿等了半个多小时了。", answer: "C", explain: "Đứng nói chuyện mệt rồi, ngồi xuống nói đi." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 可能今年十月，到时候一定请你们吃饭。",
                "B. 苹果和香蕉一共二十五块五毛。",
                "C. 不但家月会，而且我们班很多同学都会。",
                "D. 大小正合适，就是颜色有点儿太黄了。",
                "E. 你可以先在网上看看，多比较几家再决定。"
            ],
            questions: [
                { num: 36, q: "你穿这条短裤大小合适吗？", answer: "D", explain: "Kích cỡ vừa vặn nhưng màu hơi vàng quá." },
                { num: 37, q: "请问，这些水果一共多少钱？", answer: "B", explain: "Táo và chuối tổng cộng 25 tệ 5 hào." },
                { num: 38, q: "你们两个打算什么时候结婚？", answer: "A", explain: "Khoảng tháng 10 năm nay." },
                { num: 39, q: "我想换个新手机，但是不知道买哪个好。", answer: "E", explain: "Xem trên mạng và so sánh vài nơi rồi quyết định." },
                { num: 40, q: "你们班谁会做中国菜？", answer: "C", explain: "Không những Gia Nguyệt mà nhiều bạn trong lớp đều biết." }
            ]
        },
        readingP2A: {
            pool: ["A. 而且", "B. 试", "C. 矮", "D. 决定", "E. 极了"],
            questions: [
                { num: 41, q: "这件衣服好看是好看，你先去（ ）穿一下再买吧。", answer: "B", explain: "Thử mặc: 试穿一下." },
                { num: 42, q: "今天的天气冷（ ），出门一定要多穿点儿衣服。", answer: "E", explain: "Lạnh cực kỳ: 冷极了." },
                { num: 43, q: "坐高铁不但速度快，（ ）非常准时、舒服。", answer: "A", explain: "Không những... mà còn...: 不但……而且……." },
                { num: 44, q: "弟弟今年长高了，原来的床已经太（ ）、太小了。", answer: "C", explain: "Thấp: 矮." },
                { num: 45, q: "我已经（ ）下个月去北京旅游了，机票都买好了。", answer: "D", explain: "Đã quyết định: 已经决定." }
            ]
        },
        readingP2B: {
            pool: ["A. 声", "B. 合适", "C. 更", "D. 新鲜", "E. 开机"],
            questions: [
                { num: 46, q: "A: 这两条裙子你觉得哪条更好看？<br>B: 我觉得白色的那条比黄色的（ ）漂亮。", answer: "C", explain: "So sánh nhấn mạnh: 更漂亮." },
                { num: 47, q: "A: 为什么我的电脑按了半天不能（ ）？<br>B: 你看看是不是插头没有插好。", answer: "E", explain: "Khởi động/bật máy: 开机." },
                { num: 48, q: "A: 超市里的牛奶都是今天刚到的吗？<br>B: 是的，每一瓶都非常（ ），您放心买吧。", answer: "D", explain: "Tươi mới: 新鲜." },
                { num: 49, q: "A: 你们听见外面的笑（ ）了吗？<br>B: 听见了，好像是孩子们在操场上玩呢。", answer: "A", explain: "Tiếng cười: 笑声." },
                { num: 50, q: "A: 周末咱们去海边游泳怎么样？<br>B: 现在天气还冷，去海边不太（ ），过两个月再去吧。", answer: "B", explain: "Thích hợp: 合适." }
            ]
        },
        readingP3: [
            { num: 51, text: "王一雪和刘明去商店买水果，店员说西瓜五块钱一公斤，又大又新鲜。他们先尝了一块冰西瓜，觉得甜极了，就买了一个大西瓜和两斤香蕉。", q: "他们一共买了几种水果？", options: ["A. 一种", "B. 两种", "C. 三种"], answer: "B", explain: "Mua 2 loại trái cây là dưa hấu và chuối." },
            { num: 52, text: "很多年轻人喜欢边听音乐边跑步，或者吃着零食看电视。其实，做事情的时候专心一点儿，不但效率更高，而且对身体也更好。", q: "说话人建议我们做事的时候应该怎样？", options: ["A. 吃着东西做", "B. 专心一点儿", "C. 边看电视边做"], answer: "B", explain: "Khuyên nên tập trung hơn khi làm việc." },
            { num: 53, text: "这条黄色的裙子四百八十块，那条短裤四百块。虽然裙子贵了八十块钱，但是它不比短裤贵多少，而且穿起来比短裤好看多了。", q: "关于这两件衣服，哪句话是对的？", options: ["A. 短裤比裙子贵", "B. 裙子比短裤贵八十块", "C. 裙子不好看"], answer: "B", explain: "Váy đắt hơn quần đùi 80 tệ (480 - 400 = 80)." },
            { num: 54, text: "我哥哥和嫂子准备今年十月结婚。这几天他们一直在网上选新家的电视和沙发，网上的东西不但便宜，而且还能直接送到家里，省了不少麻烦。", q: "哥哥和嫂子这几天在忙什么？", options: ["A. 准备去旅游", "B. 在网上为新家选东西", "C. 卖旧自行车"], answer: "B", explain: "Đang chọn đồ trên mạng cho nhà mới chuẩn bị kết hôn." },
            { num: 55, text: "以前大家总觉得男孩子比女孩子更喜欢运动，其实在很多学校里，女孩子运动的积极性一点儿也不比男孩子低，她们跑步、打球样样都很厉害。", q: "说话人对女孩子运动的看法是什么？", options: ["A. 女孩子不喜欢运动", "B. 女孩子运动积极性不比男孩子低", "C. 只有男孩子会打球"], answer: "B", explain: "Tính tích cực vận động của con gái không hề thấp hơn con trai." },
            { num: 56, text: "今天的手机和电视越来越聪明了。比如我家新买的电视，不用找遥控器，只要叫它一声就能自动开机，老人和孩子用起来都方便极了。", q: "家里新买的电视有什么优点？", options: ["A. 不用花电费", "B. 叫一声就能开机，老少用着都方便", "C. 屏幕特别小"], answer: "B", explain: "Gọi một tiếng là bật máy, người già và trẻ em dùng đều tiện." },
            { num: 57, text: "商店打折的时候经常能看到“买二送一”或者“买一送一”的牌子。很多人看到打折就忍不住买很多东西，结果买回家才发现，有的衣服大小不合适，有的水果吃不完放坏了。所以，买东西的时候一定要先想清楚自己是不是真的需要，然后再决定。", q: "为什么有些人打折买回家的东西用不上？", options: ["A. 东西都是旧的", "B. 没想清楚需要就买，结果大小不合适或吃不完", "C. 商店不让退换"], answer: "B", explain: "Thấy giảm giá là mua mà không nghĩ kỹ nhu cầu." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "这段话主要想告诉我们什么？", options: ["A. 买东西要想清楚再决定", "B. 见到打折一定要多买", "C. 不要去商店买水果"], answer: "A", explain: "Mua đồ cần suy nghĩ kỹ xem có thật sự cần không rồi mới quyết định." },
            { num: 59, text: "小雪今年十岁了，个子长高了不少。她八岁时买的那辆粉色自行车现在已经太矮了，骑起来很不舒服。周末爸爸妈妈带她走着去附近的商场，在一家新开的自行车店里，小雪试骑了好几辆车，最后选了一辆既漂亮又合适的新自行车，开心极了。", q: "小雪的新自行车是怎么来的？", options: ["A. 朋友送的", "B. 爸爸妈妈带她去商场试骑后买的", "C. 在网上买的"], answer: "B", explain: "Bố mẹ dẫn đi trung tâm thương mại chạy thử rồi mua." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "小雪试完新车后心情怎么样？", options: ["A. 有点儿难过", "B. 开心极了", "C. 觉得太贵了"], answer: "B", explain: "Vui cực kỳ (开心极了)." }
        ],
        writingP1: [
            { num: 61, before: "这（", py: "liàng", after: "）自行车太旧了，咱们买辆新的吧。", answer: "辆", explain: "一辆自行车 (yī liàng zìxíngchē)." },
            { num: 62, before: "这条（", py: "huáng", after: "）色的短裤穿起来挺好看的。", answer: "黄", explain: "黄色 (huángsè)." },
            { num: 63, before: "我想多看看再（", py: "jué", after: "）定买哪一件。", answer: "决", explain: "决定 (juédìng)." },
            { num: 64, before: "这些水果（", py: "yī", after: "）共五十八块五毛。", answer: "一", explain: "一共 (yīgòng)." },
            { num: 65, before: "他（", py: "ér", after: "）且还会说一口流利的汉语。", answer: "而", explain: "而且 (érqiě)." }
        ],
        writingP2: [
            { num: 66, word: "合适", py: "héshì", icon: "mock3_7_11", sample: "这双鞋的大小正合适，穿起来舒服极了。" },
            { num: 67, word: "吃着", py: "chīzhe", icon: "mock3_7_12", sample: "弟弟总是喜欢吃着苹果写作业。" },
            { num: 68, word: "不但", py: "búdàn", icon: "mock3_7_15", sample: "坐高铁不但速度很快，而且非常舒服。" },
            { num: 69, word: "极了", py: "jíle", icon: "mock3_7_14", sample: "姐姐做的中国菜好吃极了。" },
            { num: 70, word: "开机", py: "kāijī", icon: "mock3_7_16", sample: "我的手机没电了，现在不能开机。" }
        ]
    }
];
