// ============================================================================
// DỮ LIỆU ĐỀ THI MÔ PHỎNG HSK 3 - QUYỂN 3 BÀI 12 (3_12)
// Đường dẫn: data/mock_3_12.js
// ============================================================================

window.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};

window.HSK_MOCK_EXAMS["3_12"] = [
    {
        id: "exam_3_12_1",
        title: "Đề số 01: 这个季节天气变化很快 (Chuẩn HSK 3 - 70 câu)",
        desc: "Kiểm tra từ vựng & ngữ pháp Bài 12: 或者……，或者……, 起来(2), 范围副词“就”, 下来(3)",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_12_1", caption: "街上的树开花" },
                { label: "B", icon: "mock3_12_2", caption: "在公园坐船" },
                { label: "C", icon: "mock3_12_3", caption: "突然刮起风来" },
                { label: "D", icon: "mock3_12_4", caption: "书包里放着雨伞" },
                { label: "E", icon: "mock3_12_5", caption: "车里有一把伞和一件雨衣" }
            ],
            questions: [
                { num: 1, audio: "女：王老师，您看，这条街上的树都开花了，真好看！ 男：是啊，春天来了，街上特别漂亮。", answer: "A", explain: "Từ khóa: 街上的树都开花了 (cây trên phố đều nở hoa)." },
                { num: 2, audio: "男：上周我去公园坐船了，公园里的花也开了。 女：天气这么好，下午我也想去公园坐船。", answer: "B", explain: "Từ khóa: 去公园坐船 (đi thuyền ở công viên)." },
                { num: 3, audio: "女：刚才还是大晴天呢，怎么突然就刮起风来了？ 男：好像新闻里说今天有雨。", answer: "C", explain: "Từ khóa: 突然刮起风来 (đột nhiên nổi gió)." },
                { num: 4, audio: "男：你怎么没带伞？ 女：我每天书包里都放着雨伞，就今天没带。", answer: "D", explain: "Từ khóa: 书包里放着雨伞 (trong cặp luôn để ô)." },
                { num: 5, audio: "女：现在下雨了，我没有带伞怎么办？ 男：我可以借给你，我车里有一把伞和一件雨衣。", answer: "E", explain: "Từ khóa: 车里有一把伞和一件雨衣 (trong xe có một chiếc ô và một chiếc áo mưa)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_12_6", caption: "雨已经下起来了" },
                { label: "B", icon: "mock3_12_7", caption: "冬天虽然冷但下雪很漂亮" },
                { label: "C", icon: "mock3_12_8", caption: "北京的春天不冷不热" },
                { label: "D", icon: "mock3_12_9", caption: "秋天树叶变红变黄" },
                { label: "E", icon: "mock3_12_10", caption: "冬天冷而且风很大" }
            ],
            questions: [
                { num: 6, audio: "男：快点儿吧，雨已经下起来了！ 女：好，咱们赶快走吧。", answer: "A", explain: "Bổ ngữ xu hướng 起来: 雨已经下起来了 (mưa bắt đầu rơi rồi)." },
                { num: 7, audio: "女：冬天虽然冷，但是下雪的时候特别漂亮。 男：我也喜欢看雪。", answer: "B", explain: "Từ khóa: 冬天冷但下雪漂亮 (mùa đông tuy lạnh nhưng tuyết rơi rất đẹp)." },
                { num: 8, audio: "男：我觉得北京的春天最舒服，天气不冷不热。 女：春天适合出去散步。", answer: "C", explain: "Từ khóa: 北京的春天不冷不热 (mùa xuân Bắc Kinh không lạnh không nóng)." },
                { num: 9, audio: "女：秋天树上的叶子都变成了红色、黄色，非常漂亮。 男：秋天的景色真美。", answer: "D", explain: "Từ khóa: 秋天树叶变红变黄 (mùa thu lá cây chuyển đỏ, vàng)." },
                { num: 10, audio: "男：北京的冬天不但冷，而且风很大，我最不喜欢冬天。 女：冬天的风确实挺大的。", answer: "E", explain: "Từ khóa: 冬天不但冷而且风很大 (mùa đông không chỉ lạnh mà gió còn rất lớn)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：王老师，今天下午您有时间吗？我想跟您一起去公园。 男：我今天下午有课，不能去太远的地方。 问：王老师今天下午为什么不能去太远的地方？", options: ["A. 因为今天下午有课", "B. 因为下雨了", "C. 因为车坏了"], answer: "A", explain: "Thầy Vương chiều nay có tiết dạy nên không đi xa được (今天下午有课)." },
            { num: 12, audio: "男：那咱们换一天去公园吧。 女：行。或者明天去，或者后天去，我给你打电话。 问：她们可能什么时候去公园？", options: ["A. 今天下午", "B. 明天或者后天", "C. 下个星期"], answer: "B", explain: "Cấu trúc 或者……，或者……: ngày mai hoặc ngày kia." },
            { num: 13, audio: "女：刚才还是大晴天呢，怎么突然就刮起风来了？ 男：好像新闻里说今天有雨。 问：新闻里说今天会是什么天气？", options: ["A. 晴天", "B. 下雪", "C. 有雨"], answer: "C", explain: "Bản tin nói hôm nay có mưa (新闻里说今天有雨)." },
            { num: 14, audio: "男：这个季节天气变化很快，刚才有风，现在雨下起来了。 女：希望下午天气能变好。 问：这个季节的天气怎么样？", options: ["A. 变化很快", "B. 每天都下雪", "C. 一年四季都很热"], answer: "A", explain: "Thời tiết mùa này thay đổi rất nhanh (这个季节天气变化很快)." },
            { num: 15, audio: "女：王老师，您来这里已经一年多了，习惯了吧？ 男：别的早就习惯了，就是天气我还不太习惯。 问：王老师对什么还不太习惯？", options: ["A. 这里的食物", "B. 这里的天气", "C. 这里的学校"], answer: "B", explain: "Thầy Vương chưa quen lắm với thời tiết ở đây (天气我还不太习惯)." },
            { num: 16, audio: "男：北京常常下雪，但听说今年就下了一次。 女：新闻里说过，今年冬天很多地方雪下得都少了。 问：听说今年北京下了几次雪？", options: ["A. 一次", "B. 很多次", "C. 一次也没下"], answer: "A", explain: "Phó từ 就 nhấn mạnh số lượng ít: 今年就下了一次 (năm nay chỉ rơi một lần)." },
            { num: 17, audio: "女：白家月是怎么知道今年很多地方下雪少的？ 男：她是看新闻知道的。 问：白家月从哪儿知道下雪少的消息？", options: ["A. 问老师", "B. 看新闻", "C. 听同学说"], answer: "B", explain: "Biết qua bản tin thời sự (看新闻)." },
            { num: 18, audio: "男：这一年多住下来，我还是更喜欢北京的四季。 女：北京的四季确实各有特点。 问：男的更喜欢哪个地方的四季？", options: ["A. 北京", "B. 上海", "C. 广州"], answer: "A", explain: "Vẫn thích bốn mùa ở Bắc Kinh hơn (更喜欢北京的四季)." },
            { num: 19, audio: "女：夏天白天很热，但是晚上比较凉快。 男：晚上出去走走挺舒服的。 问：北京夏天的晚上怎么样？", options: ["A. 很冷", "B. 比较凉快", "C. 经常刮大风"], answer: "B", explain: "Buổi tối mùa hè khá mát mẻ (晚上比较凉快)." },
            { num: 20, audio: "男：我每天书包里都放着雨伞，就今天没带。 女：那你用我的伞吧。 问：女的今天带雨伞了吗？", options: ["A. 带了", "B. 没带", "C. 借给别人了"], answer: "B", explain: "Phó từ 就 chỉ trường hợp ngoại lệ: 就今天没带 (chỉ hôm nay không mang)." }
        ],
        listeningP3: [
            { num: 21, audio: "女：王老师，您看，这条街上的树都开花了。 男：上周我去公园坐船了，公园里的花也开了。 女：天气这么好，下午我也想去公园坐船。您有时间吗？我想跟您一起去。 男：我今天下午有课，不能去太远的地方。 女：那咱们换一天去？ 男：行。或者明天去，或者后天去，我给你打电话。 问：上周王老师去公园做什么了？", options: ["A. 坐船", "B. 跑步", "C. 买雨伞"], answer: "A", explain: "Tuần trước đi thuyền ở công viên (上周我去公园坐船了)." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：王老师今天下午为什么不能跟白家月一起去？", options: ["A. 因为今天下午有课", "B. 因为在公园里", "C. 因为下雨了"], answer: "A", explain: "Chiều nay có tiết dạy (今天下午有课)." },
            { num: 23, audio: "女：刚才还是大晴天呢，怎么突然就刮起风来了？ 男：好像新闻里说今天有雨。 女：啊？我每天书包里都放着雨伞，就今天没带。 男：我可以借给你，我车里有一把伞和一件雨衣。 女：谢谢，希望下午天气能变好。 男：这个季节天气变化很快。 女：雨已经下起来了，咱们快点儿走吧。 问：女的今天为什么没带雨伞？", options: ["A. 伞丢了", "B. 每天都放书包里，就今天没带", "C. 借给同学了"], answer: "B", explain: "Hôm nay là ngoại lệ không mang ô (就今天没带)." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：男的车里有什么？", options: ["A. 一把伞和一件雨衣", "B. 两把伞", "C. 一件大衣"], answer: "A", explain: "Trong xe có một chiếc ô và một chiếc áo mưa (一把伞和一件雨衣)." },
            { num: 25, audio: "(Nghe lại đoạn 23-24) 问：最后她们为什么快点儿走？", options: ["A. 因为要上课了", "B. 因为雨已经下起来了", "C. 因为商店要关门了"], answer: "B", explain: "Vì mưa bắt đầu rơi rồi (雨已经下起来了)." },
            { num: 26, audio: "女：您来这里已经一年多了，习惯了吧？ 男：别的早就习惯了，就是天气我还不太习惯。 女：为什么？您不喜欢这里的天气吗？ 男：我觉得冬天太冷了。 女：冬天虽然冷，但是下雪的时候特别漂亮。 男：我也喜欢雪。北京常常下雪，但听说今年就下了一次。 女：我没关注过北京的天气，但是新闻里说过，今年冬天很多地方雪下得都少了。 问：男的来这里多长时间了？", options: ["A. 一年多了", "B. 半年", "C. 三个月"], answer: "A", explain: "Đến đây được hơn một năm rồi (已经一年多了)." },
            { num: 27, audio: "(Nghe lại đoạn 26-28) 问：女的觉得冬天什么时候特别漂亮？", options: ["A. 刮风的时候", "B. 下雪的时候", "C. 很热的时候"], answer: "B", explain: "Lúc có tuyết rơi đặc biệt đẹp (下雪的时候特别漂亮)." },
            { num: 28, audio: "我离开北京到这里工作一年多了。这一年多住下来，我还是更喜欢北京的四季。北京的春天最舒服，天气不冷不热。夏天白天很热，但是晚上比较凉快。秋天树上的叶子都变成了红色、黄色，非常漂亮。冬天不但冷，而且风很大，我最不喜欢冬天。 问：说话人觉得北京哪个季节最舒服？", options: ["A. 春天", "B. 夏天", "C. 秋天"], answer: "A", explain: "Mùa xuân thoải mái nhất (北京的春天最舒服)." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：北京的秋天是什么样的？", options: ["A. 树叶变成红色、黄色，非常漂亮", "B. 天天都在下雪", "C. 晚上很热"], answer: "A", explain: "Lá cây chuyển đỏ, vàng, rất đẹp (叶子都变成了红色、黄色，非常漂亮)." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：说话人最不喜欢哪个季节？为什么？", options: ["A. 夏天，因为太热", "B. 冬天，因为不但冷而且风很大", "C. 春天，因为下雨多"], answer: "B", explain: "Không thích mùa đông nhất vì vừa lạnh vừa nhiều gió." }
        ],
        readingP1A: {
            pool: [
                "A. 或者明天去，或者后天去，我给你打电话。",
                "B. 好像新闻里说今天有雨。",
                "C. 我可以借给你，我车里有一把伞和一件雨衣。",
                "D. 别的早就习惯了，就是天气我还不太习惯。",
                "E. 冬天虽然冷，但是下雪的时候特别漂亮。"
            ],
            questions: [
                { num: 31, q: "刚才还是大晴天呢，怎么突然就刮起风来了？", answer: "B", explain: "Hình như bản tin nói hôm nay có mưa." },
                { num: 32, q: "那咱们换一天去公园坐船吧？", answer: "A", explain: "Hoặc ngày mai đi, hoặc ngày kia đi." },
                { num: 33, q: "啊？我每天书包里都放着雨伞，就今天没带。", answer: "C", explain: "Tôi có thể cho bạn mượn, trong xe có ô và áo mưa." },
                { num: 34, q: "王老师，您来这里已经一年多了，习惯了吧？", answer: "D", explain: "Những thứ khác quen từ lâu rồi, chỉ có thời tiết là chưa quen lắm." },
                { num: 35, q: "我觉得冬天太冷了，不太喜欢。", answer: "E", explain: "Mùa đông tuy lạnh nhưng lúc tuyết rơi rất đẹp." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 雨已经下起来了，咱们快点儿走吧。",
                "B. 北京的春天最舒服，天气不冷不热。",
                "C. 听说今年就下了一次，雪下得比以前少了。",
                "D. 秋天树上的叶子都变成了红色、黄色，非常漂亮。",
                "E. 每天都能这么凉快就好了。"
            ],
            questions: [
                { num: 36, q: "这个季节天气变化很快，希望下午能变好。", answer: "A", explain: "Mưa đã bắt đầu rơi rồi, chúng ta đi nhanh thôi." },
                { num: 37, q: "你最喜欢北京的哪个季节？", answer: "B", explain: "Mùa xuân Bắc Kinh thoải mái nhất, không lạnh không nóng." },
                { num: 38, q: "北京冬天常常下雪吗？", answer: "C", explain: "Nghe nói năm nay chỉ rơi một lần." },
                { num: 39, q: "你觉得北京的秋天怎么样？", answer: "D", explain: "Mùa thu lá cây chuyển sang đỏ, vàng rất đẹp." },
                { num: 40, q: "刚才下完雨，现在天气凉快多了。", answer: "E", explain: "Ước gì ngày nào cũng mát mẻ như thế này." }
            ]
        },
        readingP2A: {
            pool: ["A. 季节", "B. 变化", "C. 刮", "D. 借", "E. 常常"],
            questions: [
                { num: 41, q: "外面突然（ ）起风来了，天也阴了，可能要下雨。", answer: "C", explain: "Gió thổi: 刮起风来." },
                { num: 42, q: "这个（ ）天气变化很快，早上还很热，下午就凉快了。", answer: "A", explain: "Mùa này: 这个季节." },
                { num: 43, q: "没带雨伞的话，我可以把这把伞（ ）给你。", answer: "D", explain: "Cho mượn: 借给你." },
                { num: 44, q: "这几年我们家乡的（ ）很大，到处都是新房子。", answer: "B", explain: "Sự thay đổi: 变化." },
                { num: 45, q: "他喜欢运动，（ ）去公园跑步或者打球。", answer: "E", explain: "Thường xuyên: 常常." }
            ]
        },
        readingP2B: {
            pool: ["A. 就", "B. 或者", "C. 起来", "D. 下来", "E. 关注"],
            questions: [
                { num: 46, q: "A: 周末咱们去哪儿玩？<br>B: （ ）去公园坐船，（ ）去山上看红叶，都可以。", answer: "B", explain: "Cấu trúc 或者……，或者……." },
                { num: 47, q: "A: 大家昨天晚上几点睡的？<br>B: 别人都十一点睡了，（ ）我看到十二点多。", answer: "A", explain: "Phó từ 就 chỉ ngoại lệ: 就我看到……." },
                { num: 48, q: "A: 听天气预报说一会儿有雨，咱们快走吧。<br>B: 啊，雨已经下（ ）了！", answer: "C", explain: "Bổ ngữ 起来 chỉ bắt đầu: 下起来了." },
                { num: 49, q: "A: 你来中国多久了？<br>B: 这一年多住（ ），我越来越喜欢这里的气候了。", answer: "D", explain: "Bổ ngữ 下来 chỉ trải qua/duy trì một khoảng thời gian: 住下来." },
                { num: 50, q: "A: 你怎么知道今天下午有大风？<br>B: 我一直在（ ）天气新闻。", answer: "E", explain: "Quan tâm/theo dõi: 关注天气新闻." }
            ]
        },
        readingP3: [
            { num: 51, text: "这条街上的树都开花了，上周我去公园坐船时，看到公园里的花也开了。今天是工作日，人应该不多。", q: "今天去公园，人多不多？", options: ["A. 应该不多", "B. 特别多", "C. 公园关门了"], answer: "A", explain: "Hôm nay là ngày làm việc nên người hẳn không đông (人应该不多)." },
            { num: 52, text: "刚才还是大晴天，突然就刮起风来了。白家月每天书包里都放着雨伞，就今天没带，王老师把车里的伞和雨衣借给她。", q: "白家月今天没带雨伞的原因是什么？", options: ["A. 忘记放进书包了，平时都带着", "B. 伞坏了", "C. 觉得不会下雨"], answer: "A", explain: "Bình thường ngày nào cũng để trong cặp, chỉ hôm nay không mang (就今天没带)." },
            { num: 53, text: "王老师来这里一年多了，别的早就习惯了，就是天气还不太习惯。他觉得冬天太冷，而且风很大。", q: "王老师对什么还不太习惯？", options: ["A. 这里的天气", "B. 这里的交通", "C. 这里的饭菜"], answer: "A", explain: "Chưa quen lắm với thời tiết ở đây (就是天气我还不太习惯)." },
            { num: 54, text: "北京冬天常常下雪，但新闻里说今年冬天很多地方雪下得都少了，北京今年就下了一次。", q: "今年北京下了几次雪？", options: ["A. 一次", "B. 两次", "C. 很多次"], answer: "A", explain: "Năm nay chỉ rơi một lần (今年就下了一次)." },
            { num: 55, text: "北京的春天天气不冷不热，最舒服；夏天白天很热，晚上比较凉快；秋天树叶变成红色和黄色，非常漂亮。", q: "北京夏天的晚上怎么样？", options: ["A. 比较凉快", "B. 非常冷", "C. 一直下雨"], answer: "A", explain: "Buổi tối mùa hè khá mát mẻ (晚上比较凉快)." },
            { num: 56, text: "这个季节天气变化很快，上午还出着太阳，下午突然刮风下雨。大家出门前最好看看天气，也别忘了带雨伞。", q: "说话人建议大家出门前做什么？", options: ["A. 看看天气并带雨伞", "B. 买一辆新车", "C. 去公园坐船"], answer: "A", explain: "Nên xem thời tiết trước khi ra ngoài và mang ô." },
            { num: 57, text: "在北京生活了一年多，我越来越喜欢这里的四季。春天花开了，天气不冷不热；秋天树上的叶子变红、变黄，像一幅漂亮的画。虽然冬天冷而且风大，但我还是喜欢北京的四季。", q: "说话人在北京住了多长时间？", options: ["A. 一年多", "B. 两个月", "C. 十年"], answer: "A", explain: "Sống ở Bắc Kinh được hơn một năm (一年多)." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "关于北京的冬天，这段话提到了什么？", options: ["A. 冷而且风大", "B. 每天都下大雪", "C. 一点儿也不冷"], answer: "A", explain: "Lạnh và gió lớn (虽然冬天冷而且风大)." },
            { num: 59, text: "很多南方城市一年四季都比较暖和，冬天很少下雪；而北方城市四季分明，春天有花，夏天有绿树，秋天有红叶，冬天有雪。不同地方的天气和季节各有各的美。", q: "北方城市的秋天有什么特点？", options: ["A. 有红叶", "B. 一年四季都很热", "C. 不会刮风"], answer: "A", explain: "Các thành phố miền Bắc mùa thu có lá đỏ (秋天有红叶)." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "这段话主要想说明什么？", options: ["A. 不同地方的天气和季节各有特点", "B. 南方不能种树", "C. 北方没有夏天"], answer: "A", explain: "Thời tiết và các mùa ở những nơi khác nhau có nét đẹp riêng." }
        ],
        writingP1: [
            { num: 61, before: "这条街上的树都开（", py: "huā", after: "）了，春天真美。", answer: "花", explain: "开花 (kāihuā)." },
            { num: 62, before: "刚才还是晴天，怎么突然就（", py: "guā", after: "）起风来了？", answer: "刮", explain: "刮风 (guāfēng)." },
            { num: 63, before: "我每天书包里都放着雨（", py: "sǎn", after: "），就今天没带。", answer: "伞", explain: "雨伞 (yǔsǎn)." },
            { num: 64, before: "这个季（", py: "jié", after: "）天气变化很快，要注意身体。", answer: "节", explain: "季节 (jìjié)." },
            { num: 65, before: "北京的春天不冷不热，最（", py: "shū", after: "）服。", answer: "舒", explain: "舒服 (shūfu)." }
        ],
        writingP2: [
            { num: 66, word: "坐船", py: "zuò chuán", icon: "mock3_12_2", sample: "上周我去公园坐船了，公园里的花也开了。" },
            { num: 67, word: "雨衣", py: "yǔyī", icon: "mock3_12_5", sample: "我车里有一把伞和一件雨衣，可以借给你。" },
            { num: 68, word: "下起来", py: "xiàqilai", icon: "mock3_12_6", sample: "雨已经下起来了，咱们快点儿走吧。" },
            { num: 69, word: "冬天", py: "dōngtiān", icon: "mock3_12_7", sample: "冬天虽然冷，但是下雪的时候特别漂亮。" },
            { num: 70, word: "秋天", py: "qiūtiān", icon: "mock3_12_9", sample: "秋天树上的叶子都变成了红色、黄色，非常漂亮。" }
        ]
    },
    {
        id: "exam_3_12_2",
        title: "Đề số 02: 这个季节天气变化很快 (Luyện tập mở rộng - 70 câu)",
        desc: "Đề luyện tập tổng hợp củng cố 或者……，或者……, 起来(2), 范围副词“就” và 下来(3) Bài 12.",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_12_11", caption: "看天气新闻" },
                { label: "B", icon: "mock3_12_12", caption: "天气变凉快" },
                { label: "C", icon: "mock3_12_13", caption: "公园花开拍照" },
                { label: "D", icon: "mock3_12_14", caption: "每天都带伞" },
                { label: "E", icon: "mock3_12_15", caption: "雪后一片白" }
            ],
            questions: [
                { num: 1, audio: "女：每次出门前我都会看一下天气新闻。 男：看天气预报是个好习惯。", answer: "A", explain: "Từ khóa: 看天气新闻 (xem tin thời tiết)." },
                { num: 2, audio: "男：今天早上还很热，刚才下完雨天气凉快多了。 女：是啊，现在很舒服。", answer: "B", explain: "Từ khóa: 下完雨天气凉快多了 (mưa xong thời tiết mát mẻ hơn nhiều)." },
                { num: 3, audio: "女：听说百花公园的花都开了，很多人都去拍照。 男：咱们周末也去看看吧。", answer: "C", explain: "Từ khóa: 公园花开拍照 (hoa công viên nở chụp ảnh)." },
                { num: 4, audio: "男：你书包里怎么总是放着雨伞？ 女：因为这个季节天气变化很快，随时可能下雨。", answer: "D", explain: "Từ khóa: 书包里放着雨伞." },
                { num: 5, audio: "女：下了一晚上的雪，外面全都变白了！ 男：真漂亮，咱们出去看看吧。", answer: "E", explain: "Từ khóa: 下雪后外面变白了 (tuyết rơi bên ngoài chuyển trắng)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_12_16", caption: "坚持练下来" },
                { label: "B", icon: "mock3_12_17", caption: "春天踏青" },
                { label: "C", icon: "mock3_12_18", caption: "夏天吃冰西瓜" },
                { label: "D", icon: "mock3_12_19", caption: "秋天赏红叶" },
                { label: "E", icon: "mock3_12_20", caption: "冬天穿厚衣服" }
            ],
            questions: [
                { num: 6, audio: "男：这半年坚持练下来，你的汉语进步真大！ 女：谢谢，多亏了大家的帮助。", answer: "A", explain: "Bổ ngữ 下来: 坚持练下来 (kiên trì luyện tập suốt nửa năm)." },
                { num: 7, audio: "女：春天天气不冷不热，大家喜欢去公园散步。 男：春天的空气真好。", answer: "B", explain: "Từ khóa: 春天去公园 (mùa xuân đi công viên)." },
                { num: 8, audio: "男：夏天白天很热，吃一块冰西瓜真凉快！ 女：夏天吃冰西瓜最舒服。", answer: "C", explain: "Từ khóa: 夏天吃冰西瓜 (mùa hè ăn dưa hấu lạnh)." },
                { num: 9, audio: "女：秋天到了，山上的树叶红了，很多人去拍照。 男：秋天的风景太美了。", answer: "D", explain: "Từ khóa: 秋天看红叶 (mùa thu ngắm lá đỏ)." },
                { num: 10, audio: "男：北京的冬天不但冷，而且风很大，出门要穿厚衣服。 女：对，保暖很重要。", answer: "E", explain: "Từ khóa: 冬天冷穿厚衣服 (mùa đông lạnh mặc áo dày)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：今天下午去公园，咱们坐公交车还是坐地铁？ 男：或者坐公交车，或者坐地铁，对咱们来说都可以。 问：男的意思是什么？", options: ["A. 坐公交车或地铁都可以", "B. 必须打车去", "C. 今天不去公园"], answer: "A", explain: "Cấu trúc 或者……，或者……: đi xe buýt hoặc tàu điện ngầm đều được." },
            { num: 12, audio: "男：刚才还是大晴天，怎么突然热起来了？ 女：夏天快到了，中午气温升得很快。 问：刚才天气怎么样？", options: ["A. 正在下雨", "B. 是大晴天", "C. 刮大风"], answer: "B", explain: "Vừa nãy vẫn là ngày nắng đẹp (刚才还是大晴天)." },
            { num: 13, audio: "女：你们班谁会说汉语？ 男：我们班同学几乎都会说，就小王刚来，还不太会。 问：谁还不太会说汉语？", options: ["A. 小王", "B. 班长", "C. 老师"], answer: "A", explain: "Phó từ 就 chỉ ngoại lệ: 就小王刚来 (chỉ có Tiểu Vương mới tới)." },
            { num: 14, audio: "男：这个公园太大了，走完要五个多小时，咱们还是周末再去吧。 女：行，周末天气好的话再去。 问：他们打算什么时候去公园？", options: ["A. 今天下午", "B. 周末", "C. 明天早上"], answer: "B", explain: "Quyết định cuối tuần mới đi (周末再去吧)." },
            { num: 15, audio: "女：那部中文电影有三个多小时，你看下来了吗？ 男：看下来了，虽然有点儿长，但是非常有意思。 问：男的看完整部电影了吗？", options: ["A. 看下来了", "B. 一半没看", "C. 睡着了"], answer: "A", explain: "Bổ ngữ 下来 chỉ hoàn thành việc tốn thời gian: 看下来了." },
            { num: 16, audio: "男：这里的冬天常常下雪吗？ 女：不是，每年就二月雪最多。 问：这里每年什么时候雪最多？", options: ["A. 十二月", "B. 二月", "C. 一月"], answer: "B", explain: "Phó từ 就 nhấn mạnh: 每年就二月雪最多 (hàng năm chỉ có tháng 2 nhiều tuyết nhất)." },
            { num: 17, audio: "女：外面风越来越大了，看来一会儿要下雨。 男：快把雨伞拿出来吧。 问：男的让女的拿什么？", options: ["A. 雨伞", "B. 书本", "C. 护照"], answer: "A", explain: "Lấy ô ra (把雨伞拿出来吧)." },
            { num: 18, audio: "男：你在这里住下来以后，习惯这里的天气了吗？ 女：刚来的时候不习惯，现在已经习惯了。 问：女的现在习惯这里的天气了吗？", options: ["A. 已经习惯了", "B. 还是不习惯", "C. 搬走了"], answer: "A", explain: "Bây giờ đã quen rồi (现在已经习惯了)." },
            { num: 19, audio: "女：你最喜欢哪个季节？ 男：我最喜欢秋天，天气凉快，树叶也好看。 问：男的为什么喜欢秋天？", options: ["A. 因为可以游泳", "B. 因为天气凉快，树叶好看", "C. 因为可以吃冰西瓜"], answer: "B", explain: "Thời tiết mát mẻ, lá cây đẹp." },
            { num: 20, audio: "男：我车里有一件雨衣，你拿去穿吧。 女：谢谢，我开车不需要穿，借给你正合适。 问：谁穿这件雨衣？", options: ["A. 女的", "B. 男的", "C. 司机"], answer: "A", explain: "Nam cho nữ mượn áo mưa (借给你)." }
        ],
        listeningP3: [
            { num: 21, audio: "女：每次出门前我都会看一下天气，今天忘了看。 男：不用看也知道，现在天阴得很，可能要下雨。 女：对，咱们还有很多时间，或者坐地铁，或者打车去那里，对咱们来说都可以。 男：好，咱们现在就出发吧。 问：女的今天出门前忘了做什么？", options: ["A. 关窗户", "B. 看天气", "C. 拿手机"], answer: "B", explain: "Quên xem thời tiết trước khi ra ngoài (今天忘了看)." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：她们去那里可以选择什么交通工具？", options: ["A. 坐地铁或者打车", "B. 坐船", "C. 骑自行车"], answer: "A", explain: "Hoặc đi tàu điện ngầm hoặc bắt taxi (或者坐地铁，或者打车)." },
            { num: 23, audio: "男：今天早上还很热，刚才下完雨天气凉快多了。 女：是啊，现在很舒服。 男：下午可以出去拍照了吧？ 女：不一定，现在刮起风来了，一会儿可能越刮越大。 问：刚才下完雨以后，天气怎么样？", options: ["A. 凉快多了", "B. 更热了", "C. 下雪了"], answer: "A", explain: "Mát mẻ hơn nhiều (凉快多了)." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：女的为什么说下午不一定能出去拍照？", options: ["A. 因为没相机", "B. 因为现在刮起风来了，一会儿可能越刮越大", "C. 因为公园关门"], answer: "B", explain: "Bây giờ nổi gió, lát nữa có thể thổi càng mạnh." },
            { num: 25, audio: "小李刚来北京工作一年多。刚开始的时候，他觉得北京的冬天太冷、风又大，不太习惯。后来他在这个城市住下来，慢慢发现北京的四季各有特点：春天不冷不热，夏天晚上凉快，秋天树叶变红变黄很漂亮，冬天雪景也很美。现在他已经很喜欢北京了。 问：小李刚来北京时，觉得北京的冬天怎么样？", options: ["A. 太冷、风又大，不太习惯", "B. 非常暖和", "C. 天天晴天"], answer: "A", explain: "Quá lạnh và gió lớn, chưa quen lắm." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：北京的秋天树叶变成什么颜色？", options: ["A. 红色和黄色", "B. 黑色和白色", "C. 蓝色和绿色"], answer: "A", explain: "Chuyển sang màu đỏ và vàng (变成红色、黄色)." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：住下来以后，小李对北京的态度有什么变化？", options: ["A. 已经很喜欢北京了", "B. 决定离开北京", "C. 还是讨厌这里"], answer: "A", explain: "Bây giờ đã rất thích Bắc Kinh rồi." },
            { num: 28, audio: "春天和秋天是很多人最喜欢的季节。这两个季节天气不冷不热，很适合出去散步、拍照或者跟朋友一起去公园玩。不过，春天和秋天的天气有时候变化很快，早上还出着太阳，下午可能就刮风下雨了。所以出门前最好关注一下天气，带好雨伞或外套。 问：春天和秋天为什么受很多人喜欢？", options: ["A. 天气不冷不热，适合出去玩", "B. 每天都下大雪", "C. 不用上班"], answer: "A", explain: "Thời tiết không lạnh không nóng, thích hợp đi chơi." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：春天和秋天的天气有什么特点？", options: ["A. 有时候变化很快", "B. 一年到头都不变", "C. 只有晚上才下雨"], answer: "A", explain: "Đôi khi thay đổi rất nhanh (有时候变化很快)." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：出门前说话人建议带什么？", options: ["A. 雨伞或外套", "B. 护照和机票", "C. 自行车"], answer: "A", explain: "Mang ô hoặc áo khoác (带好雨伞或外套)." }
        ],
        readingP1A: {
            pool: [
                "A. 咱们周末再去吧，现在时间来不及了。",
                "B. 不用看也知道，现在天阴得很，可能要下雨。",
                "C. 别担心，我已经坚持练下来了，现在好多了。",
                "D. 是啊，现在刮起风来了，一会儿可能越刮越大。",
                "E. 没错，每天都能这么凉快就好了。"
            ],
            questions: [
                { num: 31, q: "每次出门前我都会看一下天气，今天忘了看。", answer: "B", explain: "Không cần xem cũng biết, trời âm u lắm, có thể sắp mưa." },
                { num: 32, q: "刚才下完雨，现在天气凉快多了。", answer: "E", explain: "Đúng vậy, ngày nào cũng mát mẻ như thế này thì tốt." },
                { num: 33, q: "下午可以出去拍照了吧？", answer: "D", explain: "Chưa chắc, giờ nổi gió rồi, lát nữa có thể thổi càng mạnh." },
                { num: 34, q: "这个公园太大了，走完要五个多小时。", answer: "A", explain: "Cuối tuần hẵng đi, giờ không kịp thời gian nữa." },
                { num: 35, q: "这么难的运动，你坚持得下来吗？", answer: "C", explain: "Đừng lo, tôi đã kiên trì tập được rồi, giờ tốt hơn nhiều." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 或者坐地铁，或者打车，对咱们来说都可以。",
                "B. 每年就二月雪最多，其他时候比较少。",
                "C. 冬天虽然冷，但是下雪的时候特别漂亮。",
                "D. 这一年多住下来，我越来越喜欢这里的四季了。",
                "E. 刚才还是大晴天，怎么突然就刮起风来了？"
            ],
            questions: [
                { num: 36, q: "咱们怎么去公园？坐地铁还是打车？", answer: "A", explain: "Hoặc đi tàu điện ngầm hoặc bắt taxi đều được." },
                { num: 37, q: "外面怎么突然这么大风？", answer: "E", explain: "Vừa nãy còn nắng to, sao đột nhiên nổi gió thế?" },
                { num: 38, q: "这里每年什么时候下雪最多？", answer: "B", explain: "Hàng năm chỉ tháng 2 nhiều tuyết nhất." },
                { num: 39, q: "你在这里住了一年多，喜欢这里的季节吗？", answer: "D", explain: "Ở đây hơn một năm, càng ngày càng thích bốn mùa." },
                { num: 40, q: "你觉得冬天好玩吗？", answer: "C", explain: "Mùa đông tuy lạnh nhưng lúc tuyết rơi rất đẹp." }
            ]
        },
        readingP2A: {
            pool: ["A. 季节", "B. 变化", "C. 刮", "D. 借", "E. 常常"],
            questions: [
                { num: 41, q: "我最喜欢春天和秋天，这两个（ ）天气最舒服。", answer: "A", explain: "Hai mùa này: 这两个季节." },
                { num: 42, q: "今天下午突然（ ）起大风来了，大家快关窗户。", answer: "C", explain: "Nổi gió lớn: 刮起大风来." },
                { num: 43, q: "你忘带雨伞了吗？我这儿有一把，可以（ ）给你。", answer: "D", explain: "Cho mượn: 借给你." },
                { num: 44, q: "最近天气（ ）很大，昨天还很热，今天就很冷了。", answer: "B", explain: "Thay đổi lớn: 变化很大." },
                { num: 45, q: "北京的冬天（ ）刮风，出门要穿厚衣服。", answer: "E", explain: "Thường xuyên: 常常." }
            ]
        },
        readingP2B: {
            pool: ["A. 就", "B. 或者", "C. 起来", "D. 下来", "E. 关注"],
            questions: [
                { num: 46, q: "A: 晚饭你想吃什么？<br>B: （ ）吃米饭，（ ）吃面条，我都行。", answer: "B", explain: "Cấu trúc 或者……，或者……." },
                { num: 47, q: "A: 你们家人都喜欢喝茶吗？<br>B: 大家都喜欢喝茶，（ ）我喜欢喝咖啡。", answer: "A", explain: "Phó từ 就 chỉ ngoại lệ: 就我喜欢喝咖啡." },
                { num: 48, q: "A: 天阴得很厉害，一会儿要下雨了吧？<br>B: 已经下（ ）了，咱们快跑吧！", answer: "C", explain: "Bổ ngữ 起来 chỉ bắt đầu: 下起来了." },
                { num: 49, q: "A: 这么长的跑比赛，你坚持（ ）了吗？<br>B: 坚持下来了，虽然很累，但是很高兴。", answer: "D", explain: "Bổ ngữ 下来 chỉ hoàn thành việc vất vả: 坚持下来了." },
                { num: 50, q: "A: 你怎么知道今天有雨？<br>B: 我每天都会（ ）天气预报。", answer: "E", explain: "Quan tâm/theo dõi: 关注天气预报." }
            ]
        },
        readingP3: [
            { num: 51, text: "每次出门前我都会看一下天气新闻，今天忘了看。现在天阴得很，可能要下雨，咱们可以坐地铁或者打车去。", q: "说话人今天出门前忘了做什么？", options: ["A. 看天气新闻", "B. 穿鞋", "C. 锁门"], answer: "A", explain: "Quên xem tin thời tiết (今天忘了看)." },
            { num: 52, text: "刚才下完雨，天气凉快多了，但是现在又刮起风来了，一会儿可能越刮越大，下午不一定适合出去拍照。", q: "现在天气有什么新变化？", options: ["A. 刮起风来了", "B. 下雪了", "C. 变得非常热"], answer: "A", explain: "Giờ lại nổi gió (现在又刮起风来了)." },
            { num: 53, text: "百花公园的花都开了，很多人都去拍照。不过公园太大了，走完要五个多小时，他们决定周末再去。", q: "他们为什么决定周末再去公园？", options: ["A. 因为公园太大，走完要五个多小时", "B. 因为今天公园不开放", "C. 因为周末免费"], answer: "A", explain: "Công viên quá lớn, đi hết mất hơn 5 tiếng." },
            { num: 54, text: "我每天书包里都放着雨伞，就今天没带。好在朋友车里有一把伞和一件雨衣，可以借给我。", q: "朋友车里有什么？", options: ["A. 一把伞和一件雨衣", "B. 两个行李箱", "C. 一台电脑"], answer: "A", explain: "Trong xe bạn có một chiếc ô và một chiếc áo mưa." },
            { num: 55, text: "在北京住了一年多，我越来越喜欢这里的四季。春天不冷不热，秋天树叶变成红色和黄色，非常漂亮。", q: "北京的秋天怎么样？", options: ["A. 树叶变红变黄，非常漂亮", "B. 天天刮大风", "C. 很热"], answer: "A", explain: "Lá cây chuyển đỏ và vàng, rất đẹp." },
            { num: 56, text: "下了一晚上的雪，外面全都变白了。虽然冬天冷，但是下雪的时候特别漂亮，很多人喜欢出去看雪。", q: "雪下了一晚上以后，外面怎么样？", options: ["A. 全都变白了", "B. 树叶都绿了", "C. 下大雨了"], answer: "A", explain: "Bên ngoài đều chuyển thành màu trắng (外面全都变白了)." },
            { num: 57, text: "不同季节的天气和人们的活动也不一样。春天天气暖和，花开了，大家喜欢去公园走走；夏天天气热，很多人喜欢吃冰西瓜、吹空调；秋天天气凉快，适合出去旅游；冬天冷，大家要注意保暖。", q: "春天人们喜欢做什么？", options: ["A. 去公园走走", "B. 吃冰西瓜", "C. 滑冰"], answer: "A", explain: "Mùa xuân ấm áp, hoa nở, mọi người thích đi dạo công viên." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "夏天很多人喜欢做什么？", options: ["A. 吃冰西瓜、吹空调", "B. 穿厚外套", "C. 看红叶"], answer: "A", explain: "Ăn dưa hấu lạnh, bật điều hòa." },
            { num: 59, text: "天气变化对我们的生活有一定影响。在天气变化快的季节，早上可能还很热，下午就刮风下雨了。如果出门前能看一看天气，并且带上雨伞或雨衣，遇到突然下雨的时候就不会太麻烦了。", q: "天气变化快的季节，下午可能发生什么？", options: ["A. 刮风下雨", "B. 永远是晴天", "C. 树叶不会变色"], answer: "A", explain: "Chiều có thể nổi gió và mưa (下午可能就刮风下雨了)." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "带上雨伞或雨衣有什么好处？", options: ["A. 突然下雨时不会太麻烦", "B. 可以不用走路", "C. 饭菜会变热"], answer: "A", explain: "Khi đột nhiên mưa sẽ không quá phiền phức." }
        ],
        writingP1: [
            { num: 61, before: "出门前我习惯先看一眼天（", py: "qì", after: "）预报。", answer: "气", explain: "天气 (tiānqì)." },
            { num: 62, before: "刚才下完雨，现在天气凉（", py: "kuài", after: "）多了。", answer: "快", explain: "凉快 (liángkuai)." },
            { num: 63, before: "下了一晚上的雪，外面全都变（", py: "bái", after: "）了。", answer: "白", explain: "变白 (biànbái)." },
            { num: 64, before: "这个公园太（", py: "dà", after: "）了，走完要五个多小时。", answer: "大", explain: "太大 (tàidà)." },
            { num: 65, before: "这半年坚持练（", py: "xià", after: "）来，他的水平提高不少。", answer: "下", explain: "练下来 (liànxialai)." }
        ],
        writingP2: [
            { num: 66, word: "天气新闻", py: "tiānqì xīnwén", icon: "mock3_12_11", sample: "每次出门前我都会看一下天气新闻。" },
            { num: 67, word: "或者……，或者……", py: "huòzhě... huòzhě...", icon: "mock3_12_14", sample: "或者坐地铁，或者打车去那里，对咱们来说都可以。" },
            { num: 68, word: "凉快", py: "liángkuai", icon: "mock3_12_12", sample: "刚才下完雨，现在天气凉快多了。" },
            { num: 69, word: "变白", py: "biànbái", icon: "mock3_12_15", sample: "下了一晚上的雪，外面全都变白了。" },
            { num: 70, word: "练下来", py: "liànxialai", icon: "mock3_12_16", sample: "这半年坚持练下来，他的水平提高得很快。" }
        ]
    }
];