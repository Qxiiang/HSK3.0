// ============================================================================
// DỮ LIỆU ĐỀ THI MÔ PHỎNG HSK 3 - QUYỂN 3 BÀI 1 (3_1)
// Đường dẫn: data/mock_3_1.js
// Chủ đề: 我们去机场接你们 (Chúng tôi ra sân bay đón các bạn)
// ============================================================================

window.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};

window.HSK_MOCK_EXAMS["3_1"] = [
    {
        id: "exam_3_1_1",
        title: "Đề số 01: 我们去机场接你们 (Chuẩn HSK 3 - 70 câu)",
        desc: "Kiểm tra từ vựng & ngữ pháp Bài 1: 看上去/看起来, 疑问代词非疑问用法, 多项定语",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_1_1", caption: "去机场接人" },
                { label: "B", icon: "mock3_1_2", caption: "行李箱丢了" },
                { label: "C", icon: "mock3_1_3", caption: "去服务台问问" },
                { label: "D", icon: "mock3_1_4", caption: "高个子短头发" },
                { label: "E", icon: "mock3_1_5", caption: "看起来很年轻" }
            ],
            questions: [
                { num: 1, audio: "女：下个星期家月和李文要来北京，我去机场接他们。 男：他们哪天到北京？我跟你一起去机场接他们吧。", answer: "A", explain: "Từ khóa: 去机场接他们 (ra sân bay đón họ)." },
                { num: 2, audio: "男：你的行李箱是什么样的？ 女：是一个黑色的箱子，上面写着我的名字和电话号码。我好像在哪儿看到过这个箱子，是不是有人拿错了？", answer: "B", explain: "Từ khóa: 黑色箱子 / 拿错了 / 行李丢了." },
                { num: 3, audio: "女：我们快找谁问一下吧，箱子里有不少重要的东西。 男：别着急，我们拿着护照和机票，去服务台问问吧。", answer: "C", explain: "Từ khóa: 去服务台问问 (ra quầy dịch vụ hỏi thử)." },
                { num: 4, audio: "女：你看那个高个子的人是李文吗？ 男：你说的是哪个？那个穿着黑衣服的短头发的年轻人？", answer: "D", explain: "Từ khóa: 高个子 / 穿着黑衣服的短头发的年轻人." },
                { num: 5, audio: "女：走出机场的时候，已经八点多了，我们一出来就看见了王老师的姐姐。 男：她看起来怎么样？ 女：她看起来比照片上年轻。", answer: "E", explain: "Từ khóa: 看起来比照片上年轻 (trông trẻ hơn trên ảnh)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_1_6", caption: "身高一米八" },
                { label: "B", icon: "mock3_1_7", caption: "带护照和机票" },
                { label: "C", icon: "mock3_1_8", caption: "站在中间等" },
                { label: "D", icon: "mock3_1_9", caption: "在宾馆写日记" },
                { label: "E", icon: "mock3_1_10", caption: "吃好吃的中国菜" }
            ],
            questions: [
                { num: 6, audio: "女：李文长得跟杨同乐有点儿像，但是他比同乐高。 男：他多高？ 女：身高有一米八，看起来也比同乐瘦一点儿。", answer: "A", explain: "Từ khóa: 身高有一米八 (cao 1m8)." },
                { num: 7, audio: "男：行李箱找不到了，我们现在怎么办？ 女：别着急，我们拿着护照和机票，去服务台问问吧。", answer: "B", explain: "Từ khóa: 拿着护照和机票 (cầm hộ chiếu và vé máy bay)." },
                { num: 8, audio: "女：飞机早就到了，你看见白家月他们了吗？ 男：没有，他们应该快出来了。我们站到中间去吧，这样他们好找一些。", answer: "C", explain: "Từ khóa: 站到中间去 (đứng ra giữa)." },
                { num: 9, audio: "男：昨天我到北京了，晚上在宾馆房间里写日记。 女：你在日记里写了什么？", answer: "D", explain: "Từ khóa: 在宾馆写日记 (viết nhật ký ở khách sạn)." },
                { num: 10, audio: "女：晚上，一雪姐带我们去吃了一家很好吃的中国菜。 男：一定很好吃吧？", answer: "E", explain: "Từ khóa: 吃了一家很好吃的中国菜." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：这是杨同乐吗？他怎么跟白家月在一起？ 男：他不是杨同乐，他叫李文，是白家月的好朋友。 问：这个人是谁？", options: ["A. 杨同乐", "B. 李文", "C. 刘明"], answer: "B", explain: "Anh ấy tên là Lý Văn (他叫李文)." },
            { num: 12, audio: "男：我还以为是同乐呢，他们看上去有点儿像。 女：是长得有点儿像，但是他比同乐高，身高有一米八。 问：李文比杨同乐怎么样？", options: ["A. 高", "B. 胖", "C. 矮"], answer: "A", explain: "Lý Văn cao hơn Đồng Nhạc (他比同乐高)." },
            { num: 13, audio: "女：李文看起来也比同乐瘦一点儿。 男：是吗？那他多高？ 女：一米八。 问：李文看起来怎么样？", options: ["A. 比同乐胖一点儿", "B. 比同乐瘦一点儿", "C. 跟同乐一样高"], answer: "B", explain: "Trông gầy hơn Đồng Nhạc một chút (看起来也比同乐瘦一点儿)." },
            { num: 14, audio: "男：下个星期家月和李文要来北京，我去机场接他们。 女：他们哪天到北京？我跟你一起去机场接他们吧。 问：他们打算去哪儿？", options: ["A. 去机场接人", "B. 去学校上课", "C. 去宾馆住"], answer: "A", explain: "Đi ra sân bay đón họ (去机场接他们)." },
            { num: 15, audio: "女：我的行李怎么还没出来？是不是丢了？ 男：你的行李箱是什么样的？ 问：女的在担心什么？", options: ["A. 护照丢了", "B. 行李可能丢了", "C. 飞机晚点了"], answer: "B", explain: "Nữ lo hành lý có thể bị mất (是不是丢了)." },
            { num: 16, audio: "男：你的行李箱是什么样的？ 女：是一个黑色的箱子，上面写着我的名字和电话号码。 问：女的行李箱是什么颜色的？", options: ["A. 白色的", "B. 黑色的", "C. 红色的"], answer: "B", explain: "Vali màu đen (是一个黑色的箱子)." },
            { num: 17, audio: "女：我好像在哪儿看到过这个箱子，是不是有人拿错了？ 男：我们快找谁问一下吧。 问：女的意思是什么？", options: ["A. 她肯定见过这个箱子", "B. 她好像在某处见过这个箱子", "C. 她不想找箱子了"], answer: "B", explain: "疑问代词非疑问用法: 在哪儿 (ở đâu đó không xác định)." },
            { num: 18, audio: "男：箱子里有不少重要的东西。 女：别着急，我们拿着护照和机票，去服务台问问吧。 问：他们去哪儿问？", options: ["A. 去服务台", "B. 去商店", "C. 去宾馆"], answer: "A", explain: "Đi ra quầy dịch vụ hỏi (去服务台问问吧)." },
            { num: 19, audio: "女：我们站到中间去吧，这样他们好找一些。 男：你看那个高个子的人是李文吗？ 问：为什么要站到中间去？", options: ["A. 因为中间有椅子", "B. 这样他们好找一些", "C. 因为旁边太冷了"], answer: "B", explain: "Như vậy họ dễ tìm hơn (这样他们好找一些)." },
            { num: 20, audio: "男：那个穿着黑衣服的短头发的年轻人是李文吗？ 女：对，那个人就是李文！你看，家月在他后面呢。 问：白家月在哪儿？", options: ["A. 在李文前面", "B. 在李文后面", "C. 在飞机上"], answer: "B", explain: "Giai Nguyệt ở phía sau Lý Văn (家月在他后面呢)." }
        ],
        listeningP3: [
            { num: 21, audio: "在家里，刘明和王一雪在沙发上聊天儿。刘明看到照片上一个人，以为是杨同乐，王一雪说那是李文，是白家月的好朋友。李文身高一米八，比杨同乐高，看起来也比同乐瘦一点儿。下个星期白家月和李文要来北京，王一雪要去机场接他们，刘明说要一起去。 问：刘明和王一雪在哪儿聊天儿？", options: ["A. 在沙发上", "B. 在机场", "C. 在学校"], answer: "A", explain: "Ngồi trò chuyện trên ghế sofa (在沙发上聊天儿)." },
            { num: 22, audio: "在家里，刘明和王一雪在沙发上聊天儿。刘明看到照片上一个人，以为是杨同乐，王一雪说那是李文，是白家月的好朋友。李文身高一米八，比杨同乐高，看起来也比同乐瘦一点儿。下个星期白家月和李文要来北京，王一雪要去机场接他们，刘明说要一起去。 问：李文身高多少？", options: ["A. 一米七", "B. 一米八", "C. 一米九"], answer: "B", explain: "Chiều cao 1m8 (身高有一米八)." },
            { num: 23, audio: "在机场，李文和白家月在行李领取处等行李。白家月的行李还没出来，她很着急，怕丢了。她的箱子是黑色的，上面写着名字和电话号码。白家月说好像在哪儿看到过，是不是有人拿错了。李文让她别着急，拿着护照和机票去服务台问问。 问：李文和白家月在哪儿？", options: ["A. 在行李领取处", "B. 在宾馆", "C. 在家里"], answer: "A", explain: "Ở khu nhận hành lý (在行李领取处)." },
            { num: 24, audio: "在机场，李文和白家月在行李领取处等行李。白家月的行李还没出来，她很着急，怕丢了。她的箱子是黑色的，上面写着名字和电话号码。白家月说好像在哪儿看到过，是不是有人拿错了。李文让她别着急，拿着护照和机票去服务台问问。 问：白家月的箱子上写着什么？", options: ["A. 名字和电话号码", "B. 飞机时间", "C. 宾馆地址"], answer: "A", explain: "Viết tên và số điện thoại (写着我的名字和电话号码)." },
            { num: 25, audio: "在机场大厅，刘明和王一雪接机。飞机早就到了，王一雪说白家月他们应该快出来了。刘明建议站到中间去，这样好找一些。王一雪看到一个高个子的、穿着黑衣服的短头发的年轻人，说那就是李文，白家月就在他后面。 问：刘明和王一雪在机场做什么？", options: ["A. 接机", "B. 买机票", "C. 找护照"], answer: "A", explain: "Đón máy bay / đón người (在机场大厅，刘明和王一雪接机)." },
            { num: 26, audio: "在机场大厅，刘明和王一雪接机。飞机早就到了，王一雪说白家月他们应该快出来了。刘明建议站到中间去，这样好找一些。王一雪看到一个高个子的、穿着黑衣服的短头发的年轻人，说那就是李文，白家月就在他后面。 问：李文是什么样子的？", options: ["A. 高个子、穿黑衣服、短头发", "B. 矮个子、穿红衣服、长头发", "C. 戴眼镜、穿白衣服"], answer: "A", explain: "Cao, mặc đồ đen, tóc ngắn (高个子 / 穿着黑衣服的短头发)." },
            { num: 27, audio: "在机场大厅，刘明和王一雪接机。飞机早就到了，王一雪说白家月他们应该快出来了。刘明建议站到中间去，这样好找一些。王一雪看到一个高个子的、穿着黑衣服的短头发的年轻人，说那就是李文，白家月就在他后面。 问：白家月在谁的后面？", options: ["A. 李文后面", "B. 刘明后面", "C. 王一雪后面"], answer: "A", explain: "Ở phía sau Lý Văn (家月在他后面呢)." },
            { num: 28, audio: "在宾馆房间，李文在写日记。昨天他到北京，虽然路上花了十几个小时，但是跟家月坐在一起，觉得时间过得很快。到机场时家月发现行李箱不见了，李文带她去服务台找到了。晚上八点多走出机场见到王老师的姐姐，她看起来比照片上年轻。后来一雪姐带他们吃了很好吃的中国菜。 问：路上花了多长时间？", options: ["A. 几个小时", "B. 十几个小时", "C. 几十个小时"], answer: "B", explain: "Mất mười mấy tiếng (路上花了十几个小时)." },
            { num: 29, audio: "在宾馆房间，李文在写日记。昨天他到北京，虽然路上花了十几个小时，但是跟家月坐在一起，觉得时间过得很快。到机场时家月发现行李箱不见了，李文带她去服务台找到了。晚上八点多走出机场见到王老师的姐姐，她看起来比照片上年轻。后来一雪姐带他们吃了很好吃的中国菜。 问：王老师的姐姐看起来怎么样？", options: ["A. 比照片上年轻", "B. 很累", "C. 很老"], answer: "A", explain: "Trông trẻ hơn trên ảnh (看起来比照片上年轻)." },
            { num: 30, audio: "在宾馆房间，李文在写日记。昨天他到北京，虽然路上花了十几个小时，但是跟家月坐在一起，觉得时间过得很快。到机场时家月发现行李箱不见了，李文带她去服务台找到了。晚上八点多走出机场见到王老师的姐姐，她看起来比照片上年轻。后来一雪姐带他们吃了很好吃的中国菜。 问：晚上他们去做什么了？", options: ["A. 吃中国菜", "B. 去买衣服", "C. 去坐火车"], answer: "A", explain: "Đi ăn món Trung Quốc rất ngon (吃了一家很好吃的中国菜)." }
        ],
        readingP1A: {
            pool: [
                "A. 他不是杨同乐，他叫李文，是白家月的好朋友。",
                "B. 别着急，我们拿着护照和机票，去服务台问问吧。",
                "C. 我们站到中间去吧，这样他们好找一些。",
                "D. 她看起来比照片上年轻。",
                "E. 晚上，一雪姐带我们去吃了一家很好吃的中国菜。"
            ],
            questions: [
                { num: 31, q: "这是杨同乐吗？他怎么跟白家月在一起？", answer: "A", explain: "Giải thích người đó là Lý Văn, bạn tốt của Giai Nguyệt." },
                { num: 32, q: "我们快找谁问一下吧，箱子里有不少重要的东西。", answer: "B", explain: "Đề nghị cầm hộ chiếu và vé máy bay ra quầy dịch vụ hỏi." },
                { num: 33, q: "飞机早就到了，他们应该快出来了。", answer: "C", explain: "Đề nghị đứng ra giữa để dễ tìm hơn." },
                { num: 34, q: "走出机场的时候，王老师的姐姐看起来怎么样？", answer: "D", explain: "Trông trẻ hơn trên ảnh (看起来比照片上年轻)." },
                { num: 35, q: "昨天晚上你们去哪儿吃饭了？", answer: "E", explain: "Chị Nhất Tuyết đưa đi ăn món Trung Quốc ngon." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 他们看上去有点儿像。",
                "B. 是一个黑色的箱子，上面写着我的名字和电话号码。",
                "C. 对，那个人就是李文！你看，家月在他后面呢。",
                "D. 虽然路上花了十几个小时，但是跟家月坐在一起，我觉得时间过得很快。",
                "E. 身高有一米八，看起来也比同乐瘦一点儿。"
            ],
            questions: [
                { num: 36, q: "你觉得李文和杨同乐像吗？", answer: "A", explain: "Họ trông hơi giống nhau (他们看上去有点儿像)." },
                { num: 37, q: "你的行李箱是什么样的？", answer: "B", explain: "Mô tả chiếc vali màu đen có ghi tên và số điện thoại." },
                { num: 38, q: "李文多高？看起来怎么样？", answer: "E", explain: "Cao 1m8, trông cũng gầy hơn Đồng Nhạc một chút." },
                { num: 39, q: "那个穿着黑衣服的短头发的年轻人是李文吗？", answer: "C", explain: "Xác nhận người đó là Lý Văn và Giai Nguyệt ở sau." },
                { num: 40, q: "坐这么长时间的车，你觉得累吗？", answer: "D", explain: "Ngồi cùng Giai Nguyệt nên thấy thời gian trôi nhanh." }
            ]
        },
        readingP2A: {
            pool: ["A. 以为", "B. 身高", "C. 着急", "D. 服务台", "E. 帮助"],
            questions: [
                { num: 41, q: "我还（ ）是杨同乐呢，他们看上去有点儿像。", answer: "A", explain: "Tưởng nhầm: 以为." },
                { num: 42, q: "他比同乐高，（ ）有一米八。", answer: "B", explain: "Chiều cao: 身高." },
                { num: 43, q: "行李还没出来，白家月非常（ ）。", answer: "C", explain: "Lo lắng, vội vàng: 着急." },
                { num: 44, q: "行李丢了，我们去（ ）问问吧。", answer: "D", explain: "Quầy dịch vụ: 服务台." },
                { num: 45, q: "李文带她去服务台，（ ）她找到了行李箱。", answer: "E", explain: "Giúp đỡ: 帮助." }
            ]
        },
        readingP2B: {
            pool: ["A. 像", "B. 号码", "C. 应该", "D. 发现", "E. 重要"],
            questions: [
                { num: 46, q: "A: 你们俩长得真（ ）啊！ / B: 是吗？大家都这么说。", answer: "A", explain: "Giống: 像." },
                { num: 47, q: "A: 上面写着什么？ / B: 写着我的名字和电话（ ）。", answer: "B", explain: "Số điện thoại: 电话号码." },
                { num: 48, q: "A: 飞机早就到了，他们现在在哪儿？ / B: 他们（ ）快出来了。", answer: "C", explain: "Chắc là / nên: 应该." },
                { num: 49, q: "A: 箱子里有什么东西？ / B: 有不少（ ）的东西。", answer: "E", explain: "Quan trọng: 重要." },
                { num: 50, q: "A: 后来怎么样了？ / B: 到机场的时候，家月（ ）行李箱不见了。", answer: "D", explain: "Phát hiện: 发现." }
            ]
        },
        readingP3: [
            { num: 51, text: "刘明看到照片上的人，以为是杨同乐。其实他叫李文，是白家月的好朋友，身高一米八，比同乐高，看起来也比同乐瘦一点儿。", q: "关于李文，可以知道什么？", options: ["A. 他是杨同乐", "B. 他比杨同乐高，看起来瘦一点儿", "C. 他身高一米六"], answer: "B", explain: "Cao hơn Đồng Nhạc và trông gầy hơn một chút." },
            { num: 52, text: "白家月的行李还没出来，她很着急。她的箱子是黑色的，上面写着名字和电话号码，里面有不少重要的东西。", q: "白家月的箱子里有什么？", options: ["A. 不少重要的东西", "B. 只有衣服", "C. 很多书"], answer: "A", explain: "Có không ít đồ quan trọng (有不少重要的东西)." },
            { num: 53, text: "李文让白家月别着急，拿着护照和机票去服务台问问，看看是不是有人拿错了。", q: "他们拿着什么去服务台？", options: ["A. 护照和机票", "B. 照片和钱", "C. 手机和书"], answer: "A", explain: "Cầm hộ chiếu và vé máy bay (拿着护照和机票)." },
            { num: 54, text: "飞机早就到了，刘明和王一雪在机场大厅接机。他们站到中间去，这样好找一些。", q: "刘明和王一雪在哪儿接机？", options: ["A. 在机场大厅", "B. 在学校门口", "C. 在火车站"], answer: "A", explain: "Ở sảnh sân bay (在机场大厅)." },
            { num: 55, text: "王一雪指着那个穿着黑衣服的短头发的年轻人说，那就是李文，白家月就在他后面。", q: "李文穿什么颜色的衣服？", options: ["A. 黑衣服", "B. 白衣服", "C. 红衣服"], answer: "A", explain: "Mặc đồ đen (穿着黑衣服)." },
            { num: 56, text: "昨天李文到北京，虽然路上花了十几个小时，但是跟家月坐在一起，觉得时间过得很快。", q: "李文为什么觉得时间过得很快？", options: ["A. 因为跟家月坐在一起", "B. 因为一直在睡觉", "C. 因为飞机很快"], answer: "A", explain: "Vì ngồi cùng Giai Nguyệt (跟家月坐在一起)." },
            { num: 57, text: "到机场的时候，家月发现行李箱不见了，李文带她去服务台，帮助她找到了行李箱。走出机场时已经八点多了，他们见到了王老师的姐姐。", q: "谁帮助白家月找到了行李箱？", options: ["A. 李文", "B. 刘明", "C. 杨同乐"], answer: "A", explain: "Lý Văn đưa cô ấy ra quầy dịch vụ và giúp tìm thấy." },
            { num: 58, text: "到机场的时候，家月发现行李箱不见了，李文带她去服务台，帮助她找到了行李箱。走出机场时已经八点多了，他们见到了王老师的姐姐。", q: "走出机场的时候几点多了？", options: ["A. 八点多", "B. 六点多", "C. 十点多"], answer: "A", explain: "Đã hơn 8 giờ (已经八点多了)." },
            { num: 59, text: "王老师的姐姐看起来比照片上年轻。晚上，一雪姐带他们去吃了一家很好吃的中国菜，大家都很开心。", q: "王老师的姐姐和照片比怎么样？", options: ["A. 看起来更年轻", "B. 看起来更老", "C. 一模一样"], answer: "A", explain: "Trông trẻ hơn trên ảnh (看起来比照片上年轻)." },
            { num: 60, text: "王老师的姐姐看起来比照片上年轻。晚上，一雪姐带他们去吃了一家很好吃的中国菜，大家都很开心。", q: "晚上谁带他们去吃中国菜？", options: ["A. 一雪姐", "B. 李文", "C. 杨同乐"], answer: "A", explain: "Chị Nhất Tuyết (一雪姐带他们去吃了一家很好吃的中国菜)." }
        ],
        writingP1: [
            { num: 61, before: "我还（", py: "yǐwéi", after: "）是杨同乐呢。", answer: "以为", explain: "以为 (yǐwéi): tưởng là." },
            { num: 62, before: "他比同乐高，（", py: "shēngāo", after: "）有一米八。", answer: "身高", explain: "身高 (shēngāo): chiều cao." },
            { num: 63, before: "别着急，我们拿着（", py: "hùzhào", after: "）和机票去问问。", answer: "护照", explain: "护照 (hùzhào): hộ chiếu." },
            { num: 64, before: "我们站到（", py: "zhōngjiān", after: "）去吧。", answer: "中间", explain: "中间 (zhōngjiān): ở giữa." },
            { num: 65, before: "晚上，一雪姐带我们去吃了一家很好吃的中国（", py: "cài", after: "）。", answer: "菜", explain: "菜 (cài): món ăn." }
        ],
        writingP2: [
            { num: 66, word: "接", py: "jiē", icon: "mock3_1_1", sample: "下个星期我去机场接他们。" },
            { num: 67, word: "行李箱", py: "xínglixiāng", icon: "mock3_1_2", sample: "她的行李箱是黑色的。" },
            { num: 68, word: "服务台", py: "fúwùtái", icon: "mock3_1_3", sample: "我们去服务台问问吧。" },
            { num: 69, word: "头发", py: "tóufa", icon: "mock3_1_4", sample: "那个短头发的年轻人是李文。" },
            { num: 70, word: "年轻", py: "niánqīng", icon: "mock3_1_5", sample: "她看起来比照片上年轻。" }
        ]
    },
    {
        id: "exam_3_1_2",
        title: "Đề số 02: 我们去机场接你们 (Luyện tập mở rộng - 70 câu)",
        desc: "Đề luyện tập mở rộng củng cố từ vựng & ngữ pháp Bài 1: 外观描述, 疑问代词, 多项定语.",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_1_11", caption: "坐在沙发上聊天" },
                { label: "B", icon: "mock3_1_12", caption: "黑色的箱子" },
                { label: "C", icon: "mock3_1_13", caption: "写名字和电话" },
                { label: "D", icon: "mock3_1_14", caption: "在机场大厅接机" },
                { label: "E", icon: "mock3_1_15", caption: "穿着黑衣服的人" }
            ],
            questions: [
                { num: 1, audio: "女：在家里，刘明和王一雪在沙发上聊天儿。 男：他们在聊什么呢？", answer: "A", explain: "Từ khóa: 在沙发上聊天儿." },
                { num: 2, audio: "男：你的行李箱是什么样的？ 女：是一个黑色的箱子。", answer: "B", explain: "Từ khóa: 黑色的箱子 (chiếc vali màu đen)." },
                { num: 3, audio: "女：箱子上面写着什么？ 男：上面写着我的名字和电话号码。", answer: "C", explain: "Từ khóa: 写着我的名字和电话号码." },
                { num: 4, audio: "男：在机场大厅，刘明和王一雪接机。 女：飞机到了吗？", answer: "D", explain: "Từ khóa: 在机场大厅接机." },
                { num: 5, audio: "女：你看那个穿着黑衣服的年轻人是李文吗？ 男：对，那个人就是李文！", answer: "E", explain: "Từ khóa: 穿着黑衣服的年轻人." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_1_16", caption: "行李箱不见了" },
                { label: "B", icon: "mock3_1_17", caption: "去服务台找箱子" },
                { label: "C", icon: "mock3_1_18", caption: "在白家月后面" },
                { label: "D", icon: "mock3_1_19", caption: "路上花十几个小时" },
                { label: "E", icon: "mock3_1_20", caption: "比照片上年轻" }
            ],
            questions: [
                { num: 6, audio: "女：到机场的时候，家月发现行李箱不见了。 男：她一定很着急吧？", answer: "A", explain: "Từ khóa: 发现行李箱不见了." },
                { num: 7, audio: "男：李文带她去服务台，帮助她找到了行李箱。 女：太好了！", answer: "B", explain: "Từ khóa: 去服务台，帮助她找到了行李箱." },
                { num: 8, audio: "女：白家月在哪儿？ 男：你看，家月在他后面呢。", answer: "C", explain: "Từ khóa: 家月在他后面呢." },
                { num: 9, audio: "男：昨天我到北京了，虽然路上花了十几个小时。 女：累不累？", answer: "D", explain: "Từ khóa: 路上花了十几个小时." },
                { num: 10, audio: "女：我们一出来就看见了王老师的姐姐，她看起来比照片上年轻。 男：真的吗？", answer: "E", explain: "Từ khóa: 看起来比照片上年轻." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "男：这是杨同乐吗？ 女：他不是杨同乐，他叫李文，是白家月的好朋友。 问：李文和白家月是什么关系？", options: ["A. 好朋友", "B. 老师和学生", "C. 医生和病人"], answer: "A", explain: "Là bạn tốt của Bạch Giai Nguyệt (是白家月的好朋友)." },
            { num: 12, audio: "女：他们看上去有点儿像。 男：是长得有点儿像，但是他比同乐高。 问：谁长得有点儿像？", options: ["A. 李文和杨同乐", "B. 王一雪和白家月", "C. 刘明和李文"], answer: "A", explain: "Lý Văn và Dương Đồng Nhạc trông hơi giống nhau." },
            { num: 13, audio: "男：李文身高有一米八，看起来也比同乐瘦一点儿。 问：李文看起来怎么样？", options: ["A. 比同乐瘦一点儿", "B. 比同乐胖很多", "C. 很矮"], answer: "A", explain: "Trông gầy hơn Đồng Nhạc một chút." },
            { num: 14, audio: "女：下个星期家月和李文要来北京，我去机场接他们。 男：我跟你一起去吧。 问：什么时候来北京？", options: ["A. 下个星期", "B. 明天", "C. 昨天"], answer: "A", explain: "Tuần sau tới Bắc Kinh (下个星期)." },
            { num: 15, audio: "男：我的行李怎么还没出来？是不是丢了？ 问：说话人为什么这么问？", options: ["A. 行李还没出来", "B. 护照丢了", "C. 没带钱"], answer: "A", explain: "Hành lý vẫn chưa ra (我的行李怎么还没出来)." },
            { num: 16, audio: "女：我好像在哪儿看到过这个箱子，是不是有人拿错了？ 问：女的怀疑什么？", options: ["A. 有人拿错了", "B. 箱子坏了", "C. 找不到机场"], answer: "A", explain: "Nghi ngờ có người cầm nhầm (是不是有人拿错了)." },
            { num: 17, audio: "男：我们快找谁问一下吧，箱子里有不少重要的东西。 女：去服务台问问吧。 问：箱子里有什么？", options: ["A. 不少重要的东西", "B. 只有衣服", "C. 什么都没有"], answer: "A", explain: "Có không ít đồ quan trọng (有不少重要的东西)." },
            { num: 18, audio: "女：我们拿着护照和机票，去服务台问问吧。 问：他们去哪儿？", options: ["A. 服务台", "B. 电影院", "C. 银行"], answer: "A", explain: "Đi quầy dịch vụ (去服务台问问吧)." },
            { num: 19, audio: "男：我们站到中间去吧，这样他们好找一些。 问：男的意思是什么？", options: ["A. 站到中间方便被找到", "B. 中间没有其他人", "C. 喜欢站在中间"], answer: "A", explain: "Đứng ở giữa để dễ được tìm thấy hơn." },
            { num: 20, audio: "女：那个穿着黑衣服的短头发的年轻人是李文吗？ 男：对，那个人就是李文！ 问：李文留什么头发？", options: ["A. 短头发", "B. 长头发", "C. 没有头发"], answer: "A", explain: "Tóc ngắn (短头发的年轻人)." }
        ],
        listeningP3: [
            { num: 21, audio: "刘明和王一雪在家里沙发上聊天儿。刘明以为照片里的人是杨同乐，王一雪说是李文，白家月的好朋友。李文比杨同乐高，身高一米八，也比同乐瘦一点儿。下周白家月和李文要来北京，王一雪要去接机，刘明说一起去。 问：谁要去机场接白家月和李文？", options: ["A. 王一雪和刘明", "B. 只有杨同乐", "C. 只有李文"], answer: "A", explain: "Vương Nhất Tuyết và Lưu Minh cùng đi đón." },
            { num: 22, audio: "刘明和王一雪在家里沙发上聊天儿。刘明以为照片里的人是杨同乐，王一雪说是李文，白家月的好朋友。李文比杨同乐高，身高一米八，也比同乐瘦一点儿。下周白家月和李文要来北京，王一雪要去接机，刘明说一起去。 问：李文和杨同乐谁高？", options: ["A. 李文高", "B. 杨同乐高", "C. 一样高"], answer: "A", explain: "Lý Văn cao hơn Đồng Nhạc (他比同乐高)." },
            { num: 23, audio: "在机场行李领取处，白家月的行李还没出来，她很着急。她的箱子是黑色的，上面写着名字和电话号码，里面有不少重要的东西。白家月说好像在哪儿见过，是不是有人拿错了。李文让她拿着护照和机票去服务台问问。 问：白家月为什么着急？", options: ["A. 行李还没出来，怕丢了", "B. 飞机晚点了", "C. 找不到朋友"], answer: "A", explain: "Hành lý chưa ra, sợ bị mất (行李还没出来，怕丢了)." },
            { num: 24, audio: "在机场行李领取处，白家月的行李还没出来，她很着急。她的箱子是黑色的，上面写着名字和电话号码，里面有不少重要的东西。白家月说好像在哪儿见过，是不是有人拿错了。李文让她拿着护照和机票去服务台问问。 问：李文建议带什么去服务台？", options: ["A. 护照和机票", "B. 照片和地图", "C. 书和笔"], answer: "A", explain: "Mang hộ chiếu và vé máy bay (拿着护照和机票)." },
            { num: 25, audio: "在机场大厅，刘明和王一雪接机。飞机早就到了，王一雪说他们应该快出来了。刘明建议站到中间去，好找一些。王一雪看到一个高个子的、穿着黑衣服的短头发的年轻人，说那就是李文，白家月在他后面。 问：飞机到了吗？", options: ["A. 早就到了", "B. 还没起飞", "C. 晚点两天"], answer: "A", explain: "Máy bay đến từ lâu rồi (飞机早就到了)." },
            { num: 26, audio: "在机场大厅，刘明和王一雪接机。飞机早就到了，王一雪说他们应该快出来了。刘明建议站到中间去，好找一些。王一雪看到一个高个子的、穿着黑衣服的短头发的年轻人，说那就是李文，白家月就在他后面。 问：白家月在谁后面？", options: ["A. 李文后面", "B. 门后面", "C. 椅子后面"], answer: "A", explain: "Ở phía sau Lý Văn (家月在他后面呢)." },
            { num: 27, audio: "在机场大厅，刘明和王一雪接机。飞机早就到了，王一雪说他们应该快出来了。刘明建议站到中间去，好找一些。王一雪看到一个高个子的、穿着黑衣服的短头发的年轻人，说那就是李文，白家月就在他后面。 问：刘明建议站到哪儿？", options: ["A. 中间", "B. 角落", "C. 外面"], answer: "A", explain: "Đứng ra giữa (站到中间去吧)." },
            { num: 28, audio: "昨天李文到北京，路上花了十几个小时，但跟家月坐在一起，觉得时间过得很快。到机场时家月发现行李箱不见了，李文带她去服务台找到了。晚上八点多走出机场见到王老师的姐姐，她看起来比照片上年轻。后来一雪姐带他们吃了很好吃的中国菜。 问：李文什么时候到的北京？", options: ["A. 昨天", "B. 明天", "C. 下个月"], answer: "A", explain: "Đến Bắc Kinh hôm qua (昨天我到北京了)." },
            { num: 29, audio: "昨天李文到北京，路上花了十几个小时，但跟家月坐在一起，觉得时间过得很快。到机场时家月发现行李箱不见了，李文带她去服务台找到了。晚上八点多走出机场见到王老师的姐姐，她看起来比照片上年轻。后来一雪姐带他们吃了很好吃的中国菜。 问：李文怎么帮白家月找行李箱？", options: ["A. 带她去服务台找到了", "B. 自己去买了新的", "C. 让警察找"], answer: "A", explain: "Đưa cô ấy đi quầy dịch vụ và giúp tìm thấy." },
            { num: 30, audio: "昨天李文到北京，路上花了十几个小时，但跟家月坐在一起，觉得时间过得很快。到机场时家月发现行李箱不见了，李文带她去服务台找到了。晚上八点多走出机场见到王老师的姐姐，她看起来比照片上年轻。后来一雪姐带他们吃了很好吃的中国菜。 问：他们在机场外见到了谁？", options: ["A. 王老师的姐姐", "B. 校长", "C. 司机"], answer: "A", explain: "Gặp chị gái của cô Vương (见到了王老师的姐姐)." }
        ],
        readingP1A: {
            pool: [
                "A. 他叫李文，是白家月的好朋友。",
                "B. 是一个黑色的箱子，上面写着我的名字和电话号码。",
                "C. 别着急，我们拿着护照和机票，去服务台问问吧。",
                "D. 那个穿着黑衣服的短头发的年轻人就是李文。",
                "E. 她看起来比照片上年轻。"
            ],
            questions: [
                { num: 31, q: "照片上这个人不是杨同乐，他是谁？", answer: "A", explain: "Tên là Lý Văn, bạn tốt của Giai Nguyệt." },
                { num: 32, q: "你的行李箱是什么样的？", answer: "B", explain: "Vali đen có ghi tên và số điện thoại." },
                { num: 33, q: "行李箱找不到了，怎么办？", answer: "C", explain: "Cầm hộ chiếu và vé máy bay ra quầy dịch vụ hỏi." },
                { num: 34, q: "哪个人是李文？", answer: "D", explain: "Người thanh niên mặc đồ đen, tóc ngắn." },
                { num: 35, q: "王老师的姐姐看起来怎么样？", answer: "E", explain: "Trông trẻ hơn trên ảnh." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 他们看上去有点儿像。",
                "B. 我好像在哪儿看到过这个箱子，是不是有人拿错了？",
                "C. 我们站到中间去吧，这样他们好找一些。",
                "D. 虽然路上花了十几个小时，但是跟家月坐在一起，我觉得时间过得很快。",
                "E. 晚上，一雪姐带我们去吃了一家很好吃的中国菜。"
            ],
            questions: [
                { num: 36, q: "你觉得他们像吗？", answer: "A", explain: "Trông hơi giống nhau." },
                { num: 37, q: "行李怎么还没出来？", answer: "B", explain: "Hình như đã thấy ở đâu đó, không biết có ai cầm nhầm không." },
                { num: 38, q: "飞机早就到了，我们站哪儿等？", answer: "C", explain: "Đứng ra giữa để họ dễ tìm." },
                { num: 39, q: "路上花了十几个小时，累不累？", answer: "D", explain: "Ngồi cùng Giai Nguyệt nên thấy thời gian trôi nhanh." },
                { num: 40, q: "走出机场以后，你们去做什么了？", answer: "E", explain: "Chị Nhất Tuyết đưa đi ăn món Trung Quốc ngon." }
            ]
        },
        readingP2A: {
            pool: ["A. 像", "B. 箱子", "C. 哪儿", "D. 站", "E. 不见"],
            questions: [
                { num: 41, q: "他们看上去有点儿（ ）。", answer: "A", explain: "Giống: 像." },
                { num: 42, q: "是一个黑色的（ ）。", answer: "B", explain: "Vali/thùng: 箱子." },
                { num: 43, q: "我好像在（ ）看到过这个箱子。", answer: "C", explain: "Ở đâu đó: 哪儿." },
                { num: 44, q: "我们（ ）到中间去吧。", answer: "D", explain: "Đứng: 站." },
                { num: 45, q: "到机场的时候，家月发现行李箱（ ）了。", answer: "E", explain: "Biến mất/không thấy: 不见." }
            ]
        },
        readingP2B: {
            pool: ["A. 瘦", "B. 丢", "C. 头发", "D. 宾馆", "E. 照片"],
            questions: [
                { num: 46, q: "A: 他看起来怎么样？ / B: 看起来也比同乐（ ）一点儿。", answer: "A", explain: "Gầy: 瘦." },
                { num: 47, q: "A: 我的行李怎么还没出来？ / B: 是不是（ ）了？", answer: "B", explain: "Mất: 丢." },
                { num: 48, q: "A: 哪个是李文？ / B: 那个穿着黑衣服的短（ ）的年轻人。", answer: "C", explain: "Tóc: 头发." },
                { num: 49, q: "A: 你们住在哪儿？ / B: 在（ ）房间里。", answer: "D", explain: "Khách sạn: 宾馆." },
                { num: 50, q: "A: 她看起来年轻吗？ / B: 她看起来比（ ）上年轻。", answer: "E", explain: "Ảnh: 照片." }
            ]
        },
        readingP3: [
            { num: 51, text: "刘明以为照片上的人是杨同乐，其实他是李文，身高一米八，比同乐高，看起来也比同乐瘦一点儿。", q: "李文身高多少？", options: ["A. 一米八", "B. 一米七", "C. 一米六"], answer: "A", explain: "Chiều cao 1m8." },
            { num: 52, text: "白家月的箱子是黑色的，上面写着名字和电话号码，里面有不少重要的东西。", q: "箱子是什么颜色的？", options: ["A. 黑色", "B. 白色", "C. 蓝色"], answer: "A", explain: "Màu đen." },
            { num: 53, text: "李文让白家月别着急，拿着护照和机票去服务台问问。", q: "去哪儿问？", options: ["A. 服务台", "B. 医院", "C. 学校"], answer: "A", explain: "Quầy dịch vụ." },
            { num: 54, text: "刘明和王一雪在机场大厅接机，站到中间去，这样好找一些。", q: "他们在哪儿接机？", options: ["A. 机场大厅", "B. 家里", "C. 饭店"], answer: "A", explain: "Sảnh sân bay." },
            { num: 55, text: "那个穿着黑衣服的短头发的年轻人就是李文，家月在他后面。", q: "谁在李文后面？", options: ["A. 白家月", "B. 刘明", "C. 王一雪"], answer: "A", explain: "Bạch Giai Nguyệt." },
            { num: 56, text: "虽然路上花了十几个小时，但是跟家月坐在一起，觉得时间过得很快。", q: "路上花了多久？", options: ["A. 十几个小时", "B. 一两个小时", "C. 几天"], answer: "A", explain: "Mười mấy tiếng." },
            { num: 57, text: "家月发现行李箱不见了，李文带她去服务台，帮助她找到了行李箱。", q: "行李箱找到了吗？", options: ["A. 找到了", "B. 没找到", "C. 坏了"], answer: "A", explain: "Đã tìm thấy." },
            { num: 58, text: "走出机场的时候，已经八点多了，我们一出来就看见了王老师的姐姐。", q: "什么时候走出机场？", options: ["A. 晚上八点多", "B. 早上六点", "C. 中午十二点"], answer: "A", explain: "Hơn 8 giờ tối." },
            { num: 59, text: "王老师的姐姐看起来比照片上年轻。", q: "她看起来怎么样？", options: ["A. 比照片上年轻", "B. 很老", "C. 很生病"], answer: "A", explain: "Trông trẻ hơn trên ảnh." },
            { num: 60, text: "晚上，一雪姐带他们去吃了一家很好吃的中国菜。", q: "他们吃了什么？", options: ["A. 很好吃的中国菜", "B. 汉堡", "C. 披萨"], answer: "A", explain: "Món Trung Quốc rất ngon." }
        ],
        writingP1: [
            { num: 61, before: "他们看上去有（", py: "diǎnr", after: "）像。", answer: "点儿", explain: "有点儿 (yǒudiǎnr): hơi một chút." },
            { num: 62, before: "箱子里有不少重（", py: "yào", after: "）的东西。", answer: "要", explain: "重要 (zhòngyào): quan trọng." },
            { num: 63, before: "别（", py: "zháojí", after: "），我们去服务台问问吧。", answer: "着急", explain: "着急 (zháojí): lo lắng/vội vàng." },
            { num: 64, before: "李文帮她（", py: "zhǎo", after: "）到了行李箱。", answer: "找", explain: "找到 (zhǎodào): tìm thấy." },
            { num: 65, before: "她看起来比照片上（", py: "niánqīng", after: "）。", answer: "年轻", explain: "年轻 (niánqīng): trẻ." }
        ],
        writingP2: [
            { num: 66, word: "以为", py: "yǐwéi", icon: "mock3_1_11", sample: "我还以为是杨同乐呢。" },
            { num: 67, word: "箱子", py: "xiāngzi", icon: "mock3_1_12", sample: "是一个黑色的箱子。" },
            { num: 68, word: "号码", py: "hàomǎ", icon: "mock3_1_13", sample: "上面写着我的名字和电话号码。" },
            { num: 69, word: "中间", py: "zhōngjiān", icon: "mock3_1_14", sample: "我们站到中间去吧。" },
            { num: 70, word: "帮助", py: "bāngzhù", icon: "mock3_1_15", sample: "他帮助她找到了行李箱。" }
        ]
    }
];