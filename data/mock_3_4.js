// ============================================================================
// DỮ LIỆU ĐỀ THI MÔ PHỎNG HSK 3 - QUYỂN 3 BÀI 4 (3_4)
// Đường dẫn: data/mock_3_4.js
// Chủ đề: 这家宾馆跟别的都不一样 (Khách sạn này không giống bất kỳ nơi nào khác)
// ============================================================================

window.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};

window.HSK_MOCK_EXAMS["3_4"] = [
    {
        id: "exam_3_4_1",
        title: "Đề số 01: 这家宾馆跟别的都不一样 (Chuẩn HSK 3 - 70 câu)",
        desc: "Kiểm tra từ vựng & 3 điểm ngữ pháp Bài 4: ……也/都+不/没……, A跟B(不)一样, 除了……(以外)……都/还/也……",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_4_1", caption: "在草原骑马" },
                { label: "B", icon: "mock3_4_2", caption: "看月亮吃羊肉" },
                { label: "C", icon: "mock3_4_3", caption: "宾馆外有牛和羊" },
                { label: "D", icon: "mock3_4_4", caption: "带新买的相机" },
                { label: "E", icon: "mock3_4_5", caption: "司机在机场等" }
            ],
            questions: [
                { num: 1, audio: "女：去草原吧，草原一点儿也不冷。 男：这个主意好！我好久没骑马了。", answer: "A", explain: "Từ khóa: 骑马 (cưỡi ngựa trên thảo nguyên)." },
                { num: 2, audio: "男：在草原上骑马、吃羊肉、看月亮，一定很有意思。 女：是啊，我也很想去。", answer: "B", explain: "Từ khóa: 吃羊肉、看月亮 (ăn thịt cừu, ngắm trăng)." },
                { num: 3, audio: "女：宾馆也选好了吗？ 男：是的，这家宾馆很特别，跟别的都不一样，一出门就能看见牛和羊！", answer: "C", explain: "Từ khóa: 一出门就能看见牛和羊 (ra khỏi cửa là thấy bò và cừu)." },
                { num: 4, audio: "男：我们不用带太多东西，别忘了拿上新买的相机。 女：一定不会忘带的。", answer: "D", explain: "Từ khóa: 拿上新买的相机 (mang theo máy ảnh mới mua)." },
                { num: 5, audio: "女：欢迎你们！我是你们的司机，我姓李，叫我小李就可以。 男：不好意思，飞机晚点了，让您久等了。", answer: "E", explain: "Từ khóa: 司机在机场等 (tài xế đón ở sân bay)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_4_6", caption: "十点一刻起飞" },
                { label: "B", icon: "mock3_4_7", caption: "准备行李箱和包" },
                { label: "C", icon: "mock3_4_8", caption: "先在宾馆休息" },
                { label: "D", icon: "mock3_4_9", caption: "司机准备了水果" },
                { label: "E", icon: "mock3_4_10", caption: "房间又大又干净" }
            ],
            questions: [
                { num: 6, audio: "女：出去玩的机票买好了吗？ 男：买好了。星期六上午十点一刻起飞。", answer: "A", explain: "Từ khóa: 上午十点一刻起飞 (10 giờ 15 sáng cất cánh)." },
                { num: 7, audio: "男：除了这个行李箱以外，还有别的东西吗？ 女：还有一个包，我自己拿就可以。", answer: "B", explain: "Từ khóa: 行李箱和包 (vali và túi xách)." },
                { num: 8, audio: "男：宾馆离机场不远，三十分钟就能到。两位到了可以先休息休息，晚饭的时候我叫你们。 女：好的，谢谢。", answer: "C", explain: "Từ khóa: 到了可以先休息休息 (tới nơi có thể nghỉ ngơi trước)." },
                { num: 9, audio: "女：司机小李特别热情，路上给我们介绍了很多东西，还准备了水果。 男：真不错！", answer: "D", explain: "Từ khóa: 还准备了水果 (còn chuẩn bị trái cây)." },
                { num: 10, audio: "女：宾馆的房间跟我想的一样漂亮，又大又干净，我非常满意。 男：太好了。", answer: "E", explain: "Từ khóa: 房间又大又干净 (phòng vừa rộng vừa sạch)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "男：你喜欢海，找个海边住几天，怎么样？ 女：现在去海边有点儿冷。 问：女的为什么不想去海边？", options: ["A. 现在去海边有点儿冷", "B. 海边宾馆太贵了", "C. 飞机票卖完了"], answer: "A", explain: "Bây giờ đi biển hơi lạnh (现在去海边有点儿冷)." },
            { num: 12, audio: "男：那去草原吧？草原一点儿也不冷。 女：这个主意好！我好久没骑马了。 问：女的觉得去草原的主意怎么样？", options: ["A. 很好，她好久没骑马了", "B. 草原太冷了", "C. 她不喜欢草原"], answer: "A", explain: "Ý kiến hay, lâu rồi cô ấy chưa cưỡi ngựa." },
            { num: 13, audio: "女：出去玩的机票买好了吗？ 男：买好了。星期六上午十点一刻起飞。 问：飞机星期六几点起飞？", options: ["A. 上午十点十五分", "B. 上午十点四十五分", "C. 下午两点一刻"], answer: "A", explain: "十点一刻 là 10 giờ 15 phút." },
            { num: 14, audio: "男：这家宾馆很特别，跟别的都不一样，一出门就能看见牛和羊！ 女：太好了！ 问：这家宾馆有什么特别的地方？", options: ["A. 一出门就能看见牛和羊", "B. 在海边上", "C. 离飞机场只有一分钟"], answer: "A", explain: "Ra khỏi cửa là thấy bò và cừu." },
            { num: 15, audio: "男：我们不用带太多东西，别忘了拿上新买的相机。 女：一定不会忘带的。 问：男的提醒女的别忘了带什么？", options: ["A. 新买的相机", "B. 笔记本电脑", "C. 很多衣服"], answer: "A", explain: "Đừng quên mang máy ảnh mới mua (新买的相机)." },
            { num: 16, audio: "男：欢迎你们！我是你们的司机，我姓李，叫我小李就可以。 女：您好！不好意思，飞机晚点了，让您久等了。 问：他们为什么到晚了？", options: ["A. 飞机晚点了", "B. 路上堵车", "C. 忘带护照了"], answer: "A", explain: "Máy bay bị trễ chuyến (飞机晚点了)." },
            { num: 17, audio: "男：除了这个行李箱以外，还有别的东西吗？ 女：还有一个包，我自己拿就可以。 问：除了行李箱以外，他们还有什么？", options: ["A. 一个包", "B. 两辆自行车", "C. 很多纸箱"], answer: "A", explain: "Còn có một cái túi (还有一个包)." },
            { num: 18, audio: "女：我们住的宾馆离机场远吗？ 男：不远，三十分钟就能到。 问：从机场开车到宾馆要多长时间？", options: ["A. 三十分钟", "B. 三个小时", "C. 五分钟"], answer: "A", explain: "30 phút là tới (三十分钟就能到)." },
            { num: 19, audio: "女：我们到的时候，天已经黑了，但是司机小李一直在机场等我们，一点儿也没着急。 问：他们到机场的时候是什么时候？", options: ["A. 晚上，天已经黑了", "B. 早上六点", "C. 中午十二点"], answer: "A", explain: "Trời đã tối rồi (天已经黑了)." },
            { num: 20, audio: "男：宾馆的房间怎么样？ 女：跟我想的一样漂亮，又大又干净，我非常满意。 问：女的对宾馆的房间满意吗？", options: ["A. 非常满意", "B. 一点儿也不满意", "C. 觉得太小了"], answer: "A", explain: "Rất hài lòng (我非常满意)." }
        ],
        listeningP3: [
            { num: 21, audio: "在王一飞家客厅，杨同乐和王一飞商量假期去哪儿玩。杨同乐提议去海边，王一飞觉得现在去海边有点儿冷。杨同乐又建议去草原，说草原一点儿也不冷，还能骑马、吃羊肉、看月亮。王一飞觉得这个主意好，因为他好久没骑马了。 问：他们最后决定假期去哪儿玩？", options: ["A. 草原", "B. 海边", "C. 动物园"], answer: "A", explain: "Cuối cùng quyết định đi thảo nguyên (去草原)." },
            { num: 22, audio: "在王一飞家客厅，杨同乐和王一飞商量假期去哪儿玩。杨同乐提议去海边，王一飞觉得现在去海边有点儿冷。杨同乐又建议去草原，说草原一点儿也不冷，还能骑马、吃羊肉、看月亮。王一飞觉得这个主意好，因为他好久没骑马了。 问：在草原上不可以做什么？", options: ["A. 游泳", "B. 骑马", "C. 吃羊肉、看月亮"], answer: "A", explain: "Trong bài nhắc đến cưỡi ngựa, ăn thịt cừu, ngắm trăng." },
            { num: 23, audio: "出去玩的机票已经买好了，星期六上午十点一刻起飞。王一飞选的宾馆很特别，跟别的都不一样，一出门就能看见牛和羊。王一飞提醒杨同乐不用带太多东西，别忘了拿上新买的相机，杨同乐现在就去准备行李。 问：他们选的宾馆一出门就能看见什么？", options: ["A. 牛和羊", "B. 大海", "C. 地铁站"], answer: "A", explain: "Ra khỏi cửa là thấy bò và cừu (一出门就能看见牛和羊)." },
            { num: 24, audio: "出去玩的机票已经买好了，星期六上午十点一刻起飞。王一飞选的宾馆很特别，跟别的都不一样，一出门就能看见牛和羊。王一飞提醒杨同乐不用带太多东西，别忘了拿上新买的相机，杨同乐现在就去准备行李。 问：杨同乐接下来要去做什么？", options: ["A. 准备行李", "B. 去买机票", "C. 去银行"], answer: "A", explain: "Bây giờ đi chuẩn bị hành lý (我现在就去准备行李)." },
            { num: 25, audio: "在机场，杨同乐和王一飞见到了预约的司机小李。因为飞机晚点了，小李等了很久。除了一个行李箱以外，杨同乐还有一个包自己拿。车在一层，宾馆离机场不远，三十分钟就能到，到了可以先休息休息，晚饭时小李叫他们。 问：小李的车停在几层？", options: ["A. 一层", "B. 二层", "C. 地下三层"], answer: "A", explain: "Xe ở tầng 1 (车在一层)." },
            { num: 26, audio: "在机场，杨同乐和王一飞见到了预约的司机小李。因为飞机晚点了，小李等了很久。除了一个行李箱以外，杨同乐还有一个包自己拿。车在一层，宾馆离机场不远，三十分钟就能到，到了可以先休息休息，晚饭时小李叫他们。 问：小李让他们到宾馆后先做什么？", options: ["A. 先休息休息", "B. 马上去骑马", "C. 自己做晚饭"], answer: "A", explain: "Đến nơi có thể nghỉ ngơi trước (到了可以先休息休息)." },
            { num: 27, audio: "在机场，杨同乐和王一飞见到了预约的司机小李。因为飞机晚点了，小李等了很久。除了一个行李箱以外，杨同乐还有一个包自己拿。车在一层，宾馆离机场不远，三十分钟就能到，到了可以先休息休息，晚饭时小李叫他们。 问：小李是什么时候叫他们？", options: ["A. 晚饭的时候", "B. 明天早上", "C. 半夜十二点"], answer: "A", explain: "Đến giờ ăn tối sẽ gọi họ (晚饭的时候我叫你们)." },
            { num: 28, audio: "今天是他们旅游的第一天。虽然很早起床去机场，但飞机晚点了，到的时候天已经黑了。司机小李一直在机场等，一点儿也没着急，还很热情地介绍了很多东西、准备了水果。宾馆的房间跟想的一样漂亮，又大又干净，王一飞非常满意。 问：飞机晚点后，司机小李是怎么做的？", options: ["A. 一直在机场等，一点儿也没着急", "B. 自己先回宾馆了", "C. 生气地走了"], answer: "A", explain: "Luôn đợi ở sân bay, không hề sốt ruột." },
            { num: 29, audio: "今天是他们旅游的第一天。虽然很早起床去机场，但飞机晚点了，到的时候天已经黑了。司机小李一直在机场等，一点儿也没着急，还很热情地介绍了很多东西、准备了水果。宾馆的房间跟想的一样漂亮，又大又干净，王一飞非常满意。 问：小李在路上除了介绍东西以外，还做了什么？", options: ["A. 准备了水果", "B. 买了相机", "C. 唱了歌"], answer: "A", explain: "Còn chuẩn bị trái cây (还准备了水果)." },
            { num: 30, audio: "今天是他们旅游的第一天。虽然很早起床去机场，但飞机晚点了，到的时候天已经黑了。司机小李一直在机场等，一点儿也没着急，还很热情地介绍了很多东西、准备了水果。宾馆的房间跟想的一样漂亮，又大又干净，王一飞非常满意。 问：宾馆的房间怎么样？", options: ["A. 又大又干净，跟想的一样漂亮", "B. 有点儿小", "C. 空调坏了"], answer: "A", explain: "Vừa rộng vừa sạch, đẹp như tưởng tượng." }
        ],
        readingP1A: {
            pool: [
                "A. 好啊，你想去哪儿，咱们就去哪儿。",
                "B. 买好了。星期六上午十点一刻起飞。",
                "C. 还有一个包，我自己拿就可以。",
                "D. 不远，三十分钟就能到。",
                "E. 宾馆的房间跟我想的一样漂亮，又大又干净，我非常满意。"
            ],
            questions: [
                { num: 31, q: "这个假期咱们去哪儿玩玩吧。", answer: "A", explain: "Được thôi, bạn muốn đi đâu thì chúng ta đi đó." },
                { num: 32, q: "出去玩的机票买好了吗？", answer: "B", explain: "Mua xong rồi, sáng thứ Bảy 10 giờ 15 cất cánh." },
                { num: 33, q: "除了这个行李箱以外，还有别的东西吗？", answer: "C", explain: "Còn một cái túi, tôi tự xách được rồi." },
                { num: 34, q: "我们住的宾馆离机场远吗？", answer: "D", explain: "Không xa, 30 phút là tới." },
                { num: 35, q: "你觉得这家宾馆的房间怎么样？", answer: "E", explain: "Phòng đẹp như tôi nghĩ, vừa rộng vừa sạch, tôi rất hài lòng." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 现在去海边有点儿冷。",
                "B. 这个主意好！我好久没骑马了。",
                "C. 是的，这家宾馆很特别，跟别的都不一样，一出门就能看见牛和羊！",
                "D. 一定不会忘带的。我现在就去准备行李。",
                "E. 没关系，我们一直在机场等您。"
            ],
            questions: [
                { num: 36, q: "找个海边住几天，怎么样？", answer: "A", explain: "Bây giờ đi biển hơi lạnh." },
                { num: 37, q: "那去草原吧？草原一点儿也不冷。", answer: "B", explain: "Ý kiến hay, lâu rồi tôi chưa cưỡi ngựa." },
                { num: 38, q: "宾馆也选好了吗？", answer: "C", explain: "Rồi, khách sạn này rất đặc biệt, ra cửa là thấy bò và cừu." },
                { num: 39, q: "别忘了拿上新买的相机。", answer: "D", explain: "Nhất định không quên, giờ tôi đi chuẩn bị hành lý ngay." },
                { num: 40, q: "不好意思，飞机晚点了，让您久等了。", answer: "E", explain: "Không sao, chúng tôi vẫn luôn đợi ở sân bay." }
            ]
        },
        readingP2A: {
            pool: ["A. 主意", "B. 特别", "C. 晚点", "D. 一直", "E. 满意"],
            questions: [
                { num: 41, q: "去草原骑马、看月亮，这个（ ）真好！", answer: "A", explain: "Ý kiến/chủ ý: 主意." },
                { num: 42, q: "这家宾馆很（ ），跟别的都不一样。", answer: "B", explain: "Đặc biệt: 特别." },
                { num: 43, q: "不好意思，飞机（ ）了，让您久等了。", answer: "C", explain: "Trễ chuyến: 晚点." },
                { num: 44, q: "天已经黑了，但是司机小李（ ）在机场等我们。", answer: "D", explain: "Suốt/luôn: 一直." },
                { num: 45, q: "房间又大又干净，我对这里非常（ ）。", answer: "E", explain: "Hài lòng: 满意." }
            ]
        },
        readingP2B: {
            pool: ["A. 一点儿", "B. 一样", "C. 除了", "D. 先", "E. 一定"],
            questions: [
                { num: 46, q: "A: 草原冷不冷？ / B: 草原（ ）也不冷。", answer: "A", explain: "Phủ định hoàn toàn: 一点儿也不冷." },
                { num: 47, q: "A: 草原漂亮吗？ / B: 太漂亮了，跟我想的（ ）漂亮。", answer: "B", explain: "So sánh ngang bằng: 跟……一样." },
                { num: 48, q: "A: （ ）这个行李箱以外，还有别的东西吗？ / B: 还有一个包。", answer: "C", explain: "Ngoài ra: 除了……以外." },
                { num: 49, q: "A: 到宾馆后我们做什么？ / B: 两位到了可以（ ）休息休息。", answer: "D", explain: "Trước tiên: 先." },
                { num: 50, q: "A: 别忘了带护照和相机。 / B: 放心吧，（ ）不会忘带的。", answer: "E", explain: "Nhất định: 一定." }
            ]
        },
        readingP3: [
            { num: 51, text: "杨同乐和王一飞商量假期去哪儿玩。因为现在去海边有点儿冷，他们决定去草原，在草原上骑马、吃羊肉、看月亮。", q: "他们为什么不去海边？", options: ["A. 现在去海边有点儿冷", "B. 海边没有宾馆", "C. 机票太贵了"], answer: "A", explain: "Bây giờ đi biển hơi lạnh (现在去海边有点儿冷)." },
            { num: 52, text: "出去玩的机票已经买好了，星期六上午十点一刻起飞。宾馆也选好了，一出门就能看见牛和羊。", q: "他们什么时候坐飞机？", options: ["A. 星期六上午十点一刻", "B. 星期天下午", "C. 星期五晚上"], answer: "A", explain: "Sáng thứ Bảy 10 giờ 15 phút." },
            { num: 53, text: "王一飞说这次出去玩不用带太多东西，但是别忘了拿上新买的相机，杨同乐说一定不会忘带的。", q: "他们一定不会忘带什么？", options: ["A. 新买的相机", "B. 很多书", "C. 电脑"], answer: "A", explain: "Máy ảnh mới mua (新买的相机)." },
            { num: 54, text: "在机场，司机小李来接他们。因为飞机晚点了，小李等了很久，但他一点儿也没着急。", q: "司机小李姓什么？", options: ["A. 姓李", "B. 姓王", "C. 姓杨"], answer: "A", explain: "Họ Lý, gọi là Tiểu Lý (我姓李，叫我小李就可以)." },
            { num: 55, text: "除了这个行李箱以外，杨同乐还有一个包，他自己拿就可以。车在一层，他们一起去坐车。", q: "他们有几件行李？", options: ["A. 一个行李箱和一个包", "B. 两个大箱子", "C. 三个包"], answer: "A", explain: "Một chiếc vali và một chiếc túi." },
            { num: 56, text: "宾馆离机场不远，开车三十分钟就能到。小李说两位到了可以先休息休息，晚饭的时候他再叫他们。", q: "宾馆离机场远吗？", options: ["A. 不远，三十分钟就能到", "B. 很远，要两个小时", "C. 就在机场里面"], answer: "A", explain: "Không xa, 30 phút là tới." },
            { num: 57, text: "今天是我们旅游的第一天。我们很早就起床去机场了，没想到飞机晚点了，到的时候天已经黑了。", q: "他们今天为什么起得很早？", options: ["A. 要去机场", "B. 要去上班", "C. 要去银行"], answer: "A", explain: "Dậy sớm để ra sân bay (很早就起床去机场了)." },
            { num: 58, text: "司机小李一直在机场等我们，一点儿也没着急。他特别热情，路上给我们介绍了很多东西，还准备了水果。", q: "王一飞觉得小李怎么样？", options: ["A. 特别热情", "B. 很着急", "C. 不爱说话"], answer: "A", explain: "Vô cùng nhiệt tình (他特别热情)." },
            { num: 59, text: "宾馆的房间跟我想的一样漂亮，又大又干净，我非常满意。", q: "房间是什么样的？", options: ["A. 又大又干净", "B. 又小又旧", "C. 很暗"], answer: "A", explain: "Vừa rộng vừa sạch (又大又干净)." },
            { num: 60, text: "这几个月累坏了，每天除了工作，就是学习。假期马上就要到了，我想出去休息休息。", q: "说话人这几个月每天做什么？", options: ["A. 除了工作就是学习", "B. 每天在草原骑马", "C. 每天在海边游泳"], answer: "A", explain: "Ngoài làm việc ra thì là học tập." }
        ],
        writingP1: [
            { num: 61, before: "在草原上骑马、吃羊肉、看月（", py: "liàng", after: "）。", answer: "亮", explain: "月亮 (yuèliang): mặt trăng." },
            { num: 62, before: "这家（", py: "bīnguǎn", after: "）很特别，跟别的都不一样。", answer: "宾馆", explain: "宾馆 (bīnguǎn): khách sạn." },
            { num: 63, before: "别忘了拿上新买的相（", py: "jī", after: "）。", answer: "机", explain: "相机 (xiàngjī): máy ảnh." },
            { num: 64, before: "（", py: "chúle", after: "）这个行李箱以外，还有别的东西吗？", answer: "除了", explain: "除了 (chúle): ngoài... ra." },
            { num: 65, before: "房间又大又（", py: "gānjìng", after: "），我非常满意。", answer: "干净", explain: "干净 (gānjìng): sạch sẽ." }
        ],
        writingP2: [
            { num: 66, word: "骑", py: "qí", icon: "mock3_4_1", sample: "我在草原上骑马。" },
            { num: 67, word: "羊", py: "yáng", icon: "mock3_4_3", sample: "一出门就能看见牛和羊。" },
            { num: 68, word: "相机", py: "xiàngjī", icon: "mock3_4_4", sample: "别忘了拿上新买的相机。" },
            { num: 69, word: "司机", py: "sījī", icon: "mock3_4_5", sample: "司机小李一直在机场等我们。" },
            { num: 70, word: "干净", py: "gānjìng", icon: "mock3_4_10", sample: "宾馆的房间又大又干净。" }
        ]
    },
    {
        id: "exam_3_4_2",
        title: "Đề số 02: 这家宾馆跟别的都不一样 (Luyện tập mở rộng - 70 câu)",
        desc: "Đề luyện tập mở rộng củng cố từ vựng & 3 điểm ngữ pháp Bài 4: 完全否定, 一样, 除了.",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_4_11", caption: "去海边旅游" },
                { label: "B", icon: "mock3_4_12", caption: "吃烤羊肉" },
                { label: "C", icon: "mock3_4_13", caption: "天黑了到宾馆" },
                { label: "D", icon: "mock3_4_14", caption: "司机介绍风景" },
                { label: "E", icon: "mock3_4_15", caption: "拿行李箱和包" }
            ],
            questions: [
                { num: 1, audio: "女：你喜欢海，找个海边住几天，怎么样？ 男：夏天去海边最舒服了。", answer: "A", explain: "Từ khóa: 去海边 (đi biển)." },
                { num: 2, audio: "男：草原上的羊肉真好吃！ 女：是啊，我最喜欢吃羊肉了。", answer: "B", explain: "Từ khóa: 吃羊肉 (ăn thịt cừu)." },
                { num: 3, audio: "女：我们到的时候，天已经黑了。 男：快进房间休息吧。", answer: "C", explain: "Từ khóa: 天已经黑了 (trời đã tối rồi)." },
                { num: 4, audio: "男：司机小李特别热情，路上给我们介绍了很多东西。 女：他人真好。", answer: "D", explain: "Từ khóa: 路上给我们介绍了很多东西." },
                { num: 5, audio: "女：除了这个行李箱以外，还有一个包，我自己拿就可以。 男：好的，请跟我来。", answer: "E", explain: "Từ khóa: 行李箱和包." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_4_16", caption: "一点儿也不贵" },
                { label: "B", icon: "mock3_4_17", caption: "唱歌和跳舞" },
                { label: "C", icon: "mock3_4_18", caption: "喝咖啡和喝茶" },
                { label: "D", icon: "mock3_4_19", caption: "早上很早起床" },
                { label: "E", icon: "mock3_4_20", caption: "加班累坏了" }
            ],
            questions: [
                { num: 6, audio: "女：这件衣服一点儿也不贵，你买吧。 男：好，颜色也挺好看的。", answer: "A", explain: "Từ khóa: 一点儿也不贵 (chẳng đắt chút nào)." },
                { num: 7, audio: "男：除了唱歌以外，她也喜欢跳舞。 女：她真多才多艺！", answer: "B", explain: "Từ khóa: 除了唱歌以外，也喜欢跳舞." },
                { num: 8, audio: "女：妈妈除了喜欢喝咖啡以外，也喜欢喝茶。 男：中国茶很香。", answer: "C", explain: "Từ khóa: 喜欢喝咖啡，也喜欢喝茶." },
                { num: 9, audio: "男：我们很早就起床去机场了。 女：起得真早！", answer: "D", explain: "Từ khóa: 很早就起床去机场." },
                { num: 10, audio: "女：这几个月累坏了，每天除了工作，就是学习。 男：假期好好休息休息吧。", answer: "E", explain: "Từ khóa: 累坏了，每天工作学习." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：你想去哪儿玩？ 男：你想去哪儿，咱们就去哪儿。 问：男的意思是什么？", options: ["A. 听女的，女的想去哪儿就去哪儿", "B. 他哪儿也不想去", "C. 他只想待在家里"], answer: "A", explain: "Bạn muốn đi đâu thì chúng ta đi đó." },
            { num: 12, audio: "男：这件衣服一点儿也不贵，你买吧。 女：好，我很喜欢。 问：这件衣服贵吗？", options: ["A. 一点儿也不贵", "B. 非常贵", "C. 有点儿贵"], answer: "A", explain: "Không đắt chút nào (一点儿也不贵)." },
            { num: 13, audio: "女：我们上个月搬家了，这里的邻居我一个也不认识。 问：女的认识这里的邻居吗？", options: ["A. 一个也不认识", "B. 都认识", "C. 认识几个"], answer: "A", explain: "Phủ định hoàn toàn: 一个也不认识." },
            { num: 14, audio: "男：这个星期我太忙了，一点儿时间也没有。 问：男的这个星期有时间吗？", options: ["A. 一点儿时间也没有", "B. 每天都很闲", "C. 周末有空"], answer: "A", explain: "Chẳng có chút thời gian nào (一点儿时间也没有)." },
            { num: 15, audio: "女：他买的新手机跟我的一样。 问：他们的手机怎么样？", options: ["A. 一样", "B. 完全不一样", "C. 颜色不同"], answer: "A", explain: "Giống nhau (跟我的一样)." },
            { num: 16, audio: "男：这个房间跟那个房间一样大。 问：这两个房间哪一个更大？", options: ["A. 一样大", "B. 这个更大", "C. 那个更大"], answer: "A", explain: "To bằng nhau (一样大)." },
            { num: 17, audio: "女：除了我以外，大家都在玩手机。 问：谁没在玩手机？", options: ["A. 说话人自己", "B. 大家", "C. 司机小李"], answer: "A", explain: "Trừ tôi ra mọi người đều đang chơi điện thoại." },
            { num: 18, audio: "男：除了这个汉字，别的汉字我都会写。 问：这个汉字他会写吗？", options: ["A. 不会写", "B. 写得很好", "C. 早就会写了"], answer: "A", explain: "Ngoại trừ chữ này ra các chữ khác đều biết viết." },
            { num: 19, audio: "女：除了唱歌以外，她也喜欢跳舞。 问：她有什么爱好？", options: ["A. 唱歌和跳舞", "B. 只喜欢唱歌", "C. 只喜欢跳舞"], answer: "A", explain: "Ngoài hát ra còn thích nhảy múa." },
            { num: 20, audio: "男：王老师是中国人，除了王老师以外，别的老师都是外国人。 问：王老师是哪国人？", options: ["A. 中国人", "B. 外国人", "C. 韩国人"], answer: "A", explain: "Cô Vương là người Trung Quốc." }
        ],
        listeningP3: [
            { num: 21, audio: "杨同乐和王一飞打算假期去草原玩，因为现在去海边有点儿冷，而草原一点儿也不冷。他们可以在草原上骑马、吃羊肉、看月亮。 问：现在去海边怎么样？", options: ["A. 有点儿冷", "B. 太热了", "C. 一点儿也不冷"], answer: "A", explain: "Bây giờ đi biển hơi lạnh (有点儿冷)." },
            { num: 22, audio: "杨同乐和王一飞打算假期去草原玩，因为现在去海边有点儿冷，而草原一点儿也不冷。他们可以在草原上骑马、吃羊肉、看月亮。 问：王一飞好久没做什么了？", options: ["A. 骑马", "B. 游泳", "C. 开车"], answer: "A", explain: "Lâu rồi chưa cưỡi ngựa (好久没骑马了)." },
            { num: 23, audio: "他们的飞机星期六上午十点一刻起飞。王一飞订的宾馆很特别，一出门就能看见牛和羊。他让杨同乐别忘了带新买的相机。 问：他们订的宾馆怎么样？", options: ["A. 很特别，跟别的都不一样", "B. 很旧", "C. 离海边很近"], answer: "A", explain: "Rất đặc biệt, không giống những nơi khác." },
            { num: 24, audio: "他们的飞机星期六上午十点一刻起飞。王一飞订的宾馆很特别，一出门就能看见牛和羊。他让杨同乐别忘了带新买的相机。 问：他们要带很多东西吗？", options: ["A. 不用带太多东西", "B. 要带十个箱子", "C. 什么都不带"], answer: "A", explain: "Không cần mang quá nhiều đồ (不用带太多东西)." },
            { num: 25, audio: "司机小李在机场接他们，车停在一层。宾馆离机场三十分钟车程。因为飞机晚点了，他们到宾馆时天已经黑了。 问：从机场到宾馆开车要多久？", options: ["A. 三十分钟", "B. 一个半小时", "C. 十分钟"], answer: "A", explain: "30 phút là tới (三十分钟就能到)." },
            { num: 26, audio: "司机小李在机场接他们，车停在一层。宾馆离机场三十分钟车程。因为飞机晚点了，他们到宾馆时天已经黑了。 问：为什么到的时候天已经黑了？", options: ["A. 因为飞机晚点了", "B. 因为司机迷路了", "C. 因为下午才出发"], answer: "A", explain: "Do máy bay bị trễ chuyến (没想到飞机晚点了)." },
            { num: 27, audio: "司机小李在机场接他们，车停在一层。宾馆离机场三十分钟车程。因为飞机晚点了，他们到宾馆时天已经黑了。 问：小李在机场等得着急吗？", options: ["A. 一点儿也没着急", "B. 非常着急", "C. 等了五分钟就走了"], answer: "A", explain: "Không hề sốt ruột chút nào (一点儿也没着急)." },
            { num: 28, audio: "小李特别热情，路上介绍了很多当地的东西，还准备了水果。到了宾馆后，王一飞发现房间跟想的一样漂亮，又大又干净，非常满意。 问：王一飞觉得房间漂亮吗？", options: ["A. 跟想的一样漂亮", "B. 没有照片漂亮", "C. 不太漂亮"], answer: "A", explain: "Đẹp như tôi nghĩ (跟我想的一样漂亮)." },
            { num: 29, audio: "小李特别热情，路上介绍了很多当地的东西，还准备了水果。到了宾馆后，王一飞发现房间跟想的一样漂亮，又大又干净，非常满意。 问：谁在宾馆房间写日记？", options: ["A. 王一飞", "B. 司机小李", "C. 服务员"], answer: "A", explain: "Vương Nhất Phi viết nhật ký trong phòng khách sạn." },
            { num: 30, audio: "小李特别热情，路上介绍了很多当地的东西，还准备了水果。到了宾馆后，王一飞发现房间跟想的一样漂亮，又大又干净，非常满意。 问：王一飞对这次旅行的第一天满意吗？", options: ["A. 非常满意", "B. 不满意", "C. 很后悔"], answer: "A", explain: "Rất hài lòng (我非常满意)." }
        ],
        readingP1A: {
            pool: [
                "A. 好啊，有时间我一定去。",
                "B. 没有了，谢谢你帮我买。",
                "C. 没关系，我会一直在机场等您。",
                "D. 一定别忘了带护照。",
                "E. 我觉得草原比我想的更漂亮。"
            ],
            questions: [
                { num: 31, q: "我们搬家了，欢迎你来我们的新家玩。", answer: "A", explain: "Được thôi, có thời gian nhất định tôi sẽ tới." },
                { num: 32, q: "除了要买几个纸箱，还买别的东西吗？", answer: "B", explain: "Không còn nữa, cảm ơn bạn giúp tôi mua." },
                { num: 33, q: "喂，小李，这边天气不好，我们还没起飞呢。", answer: "C", explain: "Không sao, tôi sẽ luôn đợi ở sân bay." },
                { num: 34, q: "行李准备好了，你看看还需要带什么东西？", answer: "D", explain: "Nhất định đừng quên mang hộ chiếu." },
                { num: 35, q: "草原真是太漂亮了，跟我想的一样！", answer: "E", explain: "Tôi thấy thảo nguyên còn đẹp hơn tôi nghĩ." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 我对这里的服务非常满意，下次还会再来。",
                "B. 已经八点一刻了，快起床吧。",
                "C. 我先打车过去，你们可以慢慢走过去。",
                "D. 我们的飞机晚点了三个多小时。",
                "E. 除了我以外，大家都在玩手机。"
            ],
            questions: [
                { num: 36, q: "你觉得这家宾馆的服务怎么样？", answer: "A", explain: "Rất hài lòng với dịch vụ ở đây, lần sau sẽ lại đến." },
                { num: 37, q: "现在几点了？怎么还不起来？", answer: "B", explain: "Đã 8 giờ 15 rồi, mau dậy đi." },
                { num: 38, q: "离饭馆还有点儿远，我们怎么去？", answer: "C", explain: "Tôi bắt taxi qua trước, mọi người cứ đi bộ từ từ." },
                { num: 39, q: "你们怎么这么晚才到宾馆？", answer: "D", explain: "Máy bay của chúng tôi bị trễ hơn 3 tiếng." },
                { num: 40, q: "大家都在做什么呢？", answer: "E", explain: "Trừ tôi ra mọi người đều đang chơi điện thoại." }
            ]
        },
        readingP2A: {
            pool: ["A. 假期", "B. 刻", "C. 欢迎", "D. 久", "E. 干净"],
            questions: [
                { num: 41, q: "这个（ ）咱们去草原骑马吧！", answer: "A", explain: "Kỳ nghỉ: 假期." },
                { num: 42, q: "飞机星期六上午十点一（ ）起飞。", answer: "B", explain: "Khắc (15 phút): 刻." },
                { num: 43, q: "（ ）你们来北京旅游！", answer: "C", explain: "Hoan nghênh/chào đón: 欢迎." },
                { num: 44, q: "飞机晚点了，让司机小李等了很（ ）。", answer: "D", explain: "Lâu: 久." },
                { num: 45, q: "宾馆的房间又大又（ ），非常舒服。", answer: "E", explain: "Sạch sẽ: 干净." }
            ]
        },
        readingP2B: {
            pool: ["A. 也", "B. 跟", "C. 以外", "D. 一直", "E. 特别"],
            questions: [
                { num: 46, q: "A: 我今天没带钱，一点儿东西（ ）不想买。 / B: 没关系，我请你。", answer: "A", explain: "Phủ định hoàn toàn: 一点儿……也……" },
                { num: 47, q: "A: 这家宾馆怎么样？ / B: （ ）别的都不一样，很有意思。", answer: "B", explain: "So sánh: A跟B不一样." },
                { num: 48, q: "A: 除了水果（ ），你还买了什么？ / B: 我还买了蛋糕。", answer: "C", explain: "除了……以外." },
                { num: 49, q: "A: 小李还在机场吗？ / B: 是的，他（ ）在等我们。", answer: "D", explain: "Luôn/suốt: 一直." },
                { num: 50, q: "A: 你们的司机热情吗？ / B: （ ）热情，还给我们准备了水果。", answer: "E", explain: "Vô cùng/đặc biệt: 特别." }
            ]
        },
        readingP3: [
            { num: 51, text: "草原一点儿也不冷，在草原上骑马、吃羊肉、看月亮，一定很有意思。", q: "草原冷吗？", options: ["A. 一点儿也不冷", "B. 非常冷", "C. 有点儿冷"], answer: "A", explain: "Không lạnh chút nào (一点儿也不冷)." },
            { num: 52, text: "这家宾馆很特别，跟别的都不一样，一出门就能看见牛和羊。", q: "一出门能看见什么？", options: ["A. 牛和羊", "B. 大海和船", "C. 地铁站"], answer: "A", explain: "Bò và cừu (牛和羊)." },
            { num: 53, text: "除了这个行李箱以外，还有别的东西吗？只有一个包，我自己拿就可以。", q: "那个包谁拿？", options: ["A. 自己拿", "B. 司机拿", "C. 服务员拿"], answer: "A", explain: "Tự xách (我自己拿就可以)." },
            { num: 54, text: "宾馆离机场不远，三十分钟就能到。两位到了可以先休息休息。", q: "到了宾馆可以先做什么？", options: ["A. 休息休息", "B. 洗衣服", "C. 买机票"], answer: "A", explain: "Nghỉ ngơi một chút (可以先休息休息)." },
            { num: 55, text: "我们到的时候，天已经黑了，但是司机小李一直在机场等我们，一点儿也没着急。", q: "小李着急吗？", options: ["A. 一点儿也没着急", "B. 很着急", "C. 有点儿生气"], answer: "A", explain: "Không hề sốt ruột chút nào." },
            { num: 56, text: "宾馆的房间跟我想的一样漂亮，又大又干净，我非常满意。", q: "说话人对房间满意吗？", options: ["A. 非常满意", "B. 不太满意", "C. 觉得一般"], answer: "A", explain: "Rất hài lòng (非常满意)." },
            { num: 57, text: "除了唱歌以外，她也喜欢跳舞。", q: "她喜欢做什么？", options: ["A. 唱歌和跳舞", "B. 骑马和游泳", "C. 做饭"], answer: "A", explain: "Hát và nhảy múa." },
            { num: 58, text: "王老师是中国人，别的老师都是外国人。", q: "别的老师是哪国人？", options: ["A. 外国人", "B. 中国人", "C. 日本人"], answer: "A", explain: "Người nước ngoài (别的老师都是外国人)." },
            { num: 59, text: "这个房间跟那个房间一样大。", q: "两个房间大小怎么样？", options: ["A. 一样大", "B. 这个大", "C. 那个大"], answer: "A", explain: "To bằng nhau (一样大)." },
            { num: 60, text: "我们的飞机晚点了三个多小时，所以这么晚才到宾馆。", q: "飞机晚点了多长时间？", options: ["A. 三个多小时", "B. 三十分钟", "C. 一刻钟"], answer: "A", explain: "Trễ hơn 3 tiếng (晚点了三个多小时)." }
        ],
        writingP1: [
            { num: 61, before: "这个假（", py: "qī", after: "）咱们去草原玩吧。", answer: "期", explain: "假期 (jiàqī): kỳ nghỉ." },
            { num: 62, before: "这个主（", py: "yì", after: "）真好！", answer: "意", explain: "主意 (zhǔyi): ý kiến." },
            { num: 63, before: "这家宾馆很（", py: "tèbié", after: "），跟别的都不一样。", answer: "特别", explain: "特别 (tèbié): đặc biệt." },
            { num: 64, before: "（", py: "huānyíng", after: "）你们来北京！", answer: "欢迎", explain: "欢迎 (huānyíng): hoan nghênh." },
            { num: 65, before: "我对这里的服务非常（", py: "mǎnyì", after: "）。", answer: "满意", explain: "满意 (mǎnyì): hài lòng." }
        ],
        writingP2: [
            { num: 66, word: "海", py: "hǎi", icon: "mock3_4_11", sample: "夏天去海边旅游很舒服。" },
            { num: 67, word: "羊肉", py: "yángròu", icon: "mock3_4_12", sample: "草原上的羊肉非常好吃。" },
            { num: 68, word: "一样", py: "yíyàng", icon: "mock3_4_16", sample: "这件衣服跟那件一样便宜。" },
            { num: 69, word: "除了", py: "chúle", icon: "mock3_4_17", sample: "除了唱歌以外，她也喜欢跳舞。" },
            { num: 70, word: "一直", py: "yìzhí", icon: "mock3_4_20", sample: "他这几个月一直在努力工作。" }
        ]
    }
];