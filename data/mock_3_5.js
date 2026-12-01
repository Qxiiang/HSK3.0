// ============================================================================
// DỮ LIỆU ĐỀ THI MÔ PHỎNG HSK 3 - QUYỂN 3 BÀI 5 (3_5)
// Đường dẫn: data/mock_3_5.js
// ============================================================================

window.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};

window.HSK_MOCK_EXAMS["3_5"] = [
    {
        id: "exam_3_5_1",
        title: "Đề số 01: 这样的照片才好看 (Chuẩn HSK 3 - 70 câu)",
        desc: "Kiểm tra từ vựng & 4 điểm ngữ pháp Bài 5: 得很, lặp lượng từ, câu tồn hiện (3), ...了就...",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "shoe", caption: "运动鞋" },
                { label: "B", icon: "climb", caption: "爬山" },
                { label: "C", icon: "photoTree", caption: "在树中间拍照" },
                { label: "D", icon: "noBattery", caption: "手机没电" },
                { label: "E", icon: "coat", caption: "大衣" }
            ],
            questions: [
                { num: 1, audio: "女：外面风有点儿大，你把大衣穿上再出去吧。 男：好的，我知道了。", answer: "E", explain: "Từ khóa: 大衣 (áo khoác dài)." },
                { num: 2, audio: "男：周末天气好得很，咱们一起去爬山怎么样？ 女：太好了，又能锻炼身体，又能拍照。", answer: "B", explain: "Từ khóa: 爬山 (leo núi)." },
                { num: 3, audio: "女：这双运动鞋穿起来真舒服，爬山的时候穿正合适。 男：那你就买这双吧。", answer: "A", explain: "Từ khóa: 运动鞋 (giày thể thao)." },
                { num: 4, audio: "男：我站在这些树中间，你帮我照一张相吧。 女：没问题，准备好了吗？", answer: "C", explain: "Từ khóa: 站在这些树中间照相." },
                { num: 5, audio: "女：啊，真不好意思，我的手机没电了，不能给你拍照了。 男：没关系，用我的手机吧。", answer: "D", explain: "Từ khóa: 手机没电了." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "birds", caption: "树上飞来小鸟" },
                { label: "B", icon: "email", caption: "收到邮件" },
                { label: "C", icon: "concert", caption: "音乐会" },
                { label: "D", icon: "sun", caption: "太阳出来了" },
                { label: "E", icon: "passers", caption: "走过去两个人" }
            ],
            questions: [
                { num: 6, audio: "男：这个星期总是阴天，今天太阳终于出来了！ 女：是啊，天气真不错。", answer: "D", explain: "Từ khóa: 太阳终于出来了." },
                { num: 7, audio: "女：快看，树上飞来了几只小鸟，真可爱！ 男：别说话，我把它们照下来。", answer: "A", explain: "Câu tồn hiện: 树上飞来了几只小鸟." },
                { num: 8, audio: "男：等一下再照，后边走过去两个人。 女：好，等他们过去了你再拍。", answer: "E", explain: "Câu tồn hiện: 后边走过去两个人." },
                { num: 9, audio: "女：我刚刚收到一封邮件，朋友送了我一张音乐会的门票。 男：你对音乐感兴趣吗？", answer: "B", explain: "Từ khóa: 收到一封邮件." },
                { num: 10, audio: "男：昨天的音乐会怎么样？ 女：精彩得很，晚上九点多才结束。", answer: "C", explain: "Từ khóa: 音乐会." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "男：你觉得我新买的这件大衣怎么样？ 女：颜色不错，就是有点儿长，穿起来不太好看。 问：女的觉得那件大衣怎么样？", options: ["A. 颜色难看", "B. 有点儿难看", "C. 价格太贵"], answer: "B", explain: "Nữ nói '穿起来不太好看' = '有点儿难看'." },
            { num: 12, audio: "女：你对拍照一直这么感兴趣吗？ 男：是啊，我一有时间就出去照相，现在水平比以前高多了。 问：男的喜欢做什么？", options: ["A. 拍照", "B. 爬山", "C. 听音乐"], answer: "A", explain: "Nam thích chụp ảnh (对拍照感兴趣)." },
            { num: 13, audio: "男：一飞，你听完了音乐会就来我家吃饭吧，我做了你爱吃的菜。 女：好啊，音乐会七点半结束，我八点前就能到。 问：女的听完音乐会要干什么？", options: ["A. 回家休息", "B. 去男的家吃饭", "C. 去买门票"], answer: "B", explain: "Cấu trúc '听完了音乐会就来我家吃饭'." },
            { num: 14, audio: "女：这些照片是谁给你照的？张张都非常漂亮！ 男：是我妹妹照的，她经常给我拍照。 问：关于这些照片，可以知道什么？", options: ["A. 每张都很好看", "B. 是男的自己照的", "C. 只有几张好看"], answer: "A", explain: "Lặp lượng từ: 张张都非常漂亮 = 每张都很好看." },
            { num: 15, audio: "男：快点儿，我们要迟到了，你怎么还没准备好？ 女：我找不到我的运动鞋了，你看见了吗？ 问：女的在找什么？", options: ["A. 手机", "B. 大衣", "C. 鞋"], answer: "C", explain: "Nữ đang tìm giày thể thao (运动鞋)." },
            { num: 16, audio: "女：你哥哥去北京出差了吗？怎么好几天没看见他？ 男：他昨天刚回来，一下了飞机就回公司工作了。 问：哥哥昨天怎么了？", options: ["A. 去北京了", "B. 下飞机就去工作了", "C. 在家休息"], answer: "B", explain: "Cấu trúc '...了就...': 一下了飞机就回公司工作了." },
            { num: 17, audio: "男：教室里怎么这么安静？同学们呢？ 女：下课了，刚才从教室里走出去十几个人，都去操场锻炼了。 问：同学们去哪儿了？", options: ["A. 回宿舍了", "B. 去操场锻炼了", "C. 去听音乐会了"], answer: "B", explain: "Các bạn học đã ra sân vận động tập thể dục (去操场锻炼了)." },
            { num: 18, audio: "女：你为什么不选这张照片？我觉得你笑得很开心啊。 男：这张有点儿难看，那时候我不知道她在给我照相。 问：男的为什么不喜欢这张照片？", options: ["A. 笑得不好看", "B. 拍的时候没准备好", "C. 手机没电了"], answer: "B", explain: "Lúc chụp nam không biết đang bị chụp nên chưa chuẩn bị." },
            { num: 19, audio: "男：假期你想去哪儿玩？去上海还是去广州？ 女：我还没想好，你帮我比较一下这两个地方吧。 问：女的想让男的做什么？", options: ["A. 一起去旅游", "B. 帮她买票", "C. 比较两个城市"], answer: "C", explain: "Nữ nhờ nam so sánh hai thành phố." },
            { num: 20, audio: "女：都等了两个多小时了，雨怎么还没停？ 男：别着急，你看，前边太阳出来了，雨终于停了！ 问：现在天气怎么样？", options: ["A. 晴了", "B. 总是下雨", "C. 阴天"], answer: "A", explain: "Mặt trời ló rạng, mưa tạnh -> trời nắng (晴了)." }
        ],
        listeningP3: [
            { num: 21, audio: "男：家月，我收到了你的那封邮件，也看到了你给我照的照片。 女：你觉得怎么样？我拍照的水平还可以吧？ 男：张张都很漂亮！我已经告诉了一飞，你的水平比她高，她难过得很，哈哈。 女：你别这么说，一飞照得也很好。 问：男的怎么看到照片的？", options: ["A. 家月发邮件给他的", "B. 他们在手机上看的", "C. 一飞拿给他的"], answer: "A", explain: "Nam nhận được email của Gia Nguyệt." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：一飞为什么难过？", options: ["A. 没收到邮件", "B. 拍照水平不如家月高", "C. 照片很难看"], answer: "B", explain: "Trình độ chụp ảnh của Gia Nguyệt cao hơn Nhất Phi." },
            { num: 23, audio: "女：天气这么好，咱们去爬山吧！又能锻炼身体，又能照好看的照片。 男：好主意！那我带点儿水和吃的，咱们现在就去？ 女：等我一下，我回去穿上运动鞋，拿上大衣。山上风大，冷得很。 问：他们去爬山可以做什么？", options: ["A. 听音乐和吃饭", "B. 锻炼身体和拍照", "C. 看小鸟和看书"], answer: "B", explain: "Vừa rèn luyện sức khỏe vừa chụp ảnh đẹp." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：女的为什么要拿大衣？", options: ["A. 拍照好看", "B. 山上很冷", "C. 要下雨了"], answer: "B", explain: "Trên núi gió lớn, rất lạnh (山上风大，冷得很)." },
            { num: 25, audio: "我以前对拍照一点儿兴趣也没有，觉得照相很麻烦。去年生日，朋友送了我一个相机，我开始试着每天出去拍几张。慢慢地，我发现拍照很有意思。现在，我一到周末就去公园或者山上照相，认识了很多喜欢拍照的朋友，我的拍照水平也提高得很快。 问：说话人以前觉得拍照怎么样？", options: ["A. 很有意思", "B. 很麻烦", "C. 很简单"], answer: "B", explain: "Trước đây cảm thấy chụp ảnh rất phiền phức." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：说话人现在周末经常干什么？", options: ["A. 在家看电影", "B. 出去拍照", "C. 去买相机"], answer: "B", explain: "Cuối tuần ra công viên hoặc lên núi chụp ảnh." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：关于说话人，可以知道什么？", options: ["A. 水平提高得很快", "B. 自己买了个相机", "C. 每天都去爬山"], answer: "A", explain: "Trình độ chụp ảnh tiến bộ rất nhanh." },
            { num: 28, audio: "昨天下午，我和王一雪去公园散步。公园里人多得很，树上飞来飞去很多小鸟。王一雪想站在大树中间照几张相，她说：“你不用看着我，我想干什么就干什么，这样的照片才好看。”可是我刚拿出手机，发现手机没电了，我们只好下次再拍了。 问：昨天下午他们去哪儿了？", options: ["A. 音乐会", "B. 公园", "C. 咖啡厅"], answer: "B", explain: "Họ đi dạo ở công viên." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：王一雪喜欢什么样的照片？", options: ["A. 看着镜头的", "B. 自然、想干什么就干什么的", "C. 站在花中间的"], answer: "B", explain: "Thích kiểu tự nhiên, muốn làm gì thì làm." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：为什么最后没拍成照片？", options: ["A. 天黑了", "B. 手机没电了", "C. 树上没有鸟了"], answer: "B", explain: "Điện thoại hết pin (手机没电了)." }
        ],
        readingP1A: {
            pool: [
                "A. 谢谢，我也觉得这双鞋穿起来舒服得很。",
                "B. 挺好的，不过等一下，后边走过去两个人。",
                "C. 我对音乐不感兴趣，你问问别人吧。",
                "D. 已经结束了，刚才从里面走出来很多人。",
                "E. 好啊，我吃了早饭就过去找你。"
            ],
            questions: [
                { num: 31, q: "音乐会结束了吗？我们现在能进去吗？", answer: "D", explain: "Đã kết thúc, vừa có nhiều người đi ra." },
                { num: 32, q: "你觉得我站在这儿拍照怎么样？", answer: "B", explain: "Đợi chút vì phía sau có 2 người đi qua." },
                { num: 33, q: "我有两张今天晚上的音乐会门票，咱们一起去吧。", answer: "C", explain: "Không có hứng thú với âm nhạc." },
                { num: 34, q: "明天天气不错，咱们一起去爬山锻炼身体吧！", answer: "E", explain: "Ăn sáng xong sẽ qua tìm bạn." },
                { num: 35, q: "你这双运动鞋真好看，很适合爬山的时候穿。", answer: "A", explain: "Cảm ơn và khen giày đi rất thoải mái." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 真的吗？那我明天就去那家超市买。",
                "B. 别提了，等了三个多小时，飞机终于到了。",
                "C. 因为那时候我不知道她在给我照相，笑得有点儿难看。",
                "D. 他对中国的历史和文化一直很感兴趣。",
                "E. 收到了一封，是老师发来的，让我们明天带大衣。"
            ],
            questions: [
                { num: 36, q: "你为什么不喜欢这张照片？我觉得挺好的啊。", answer: "C", explain: "Cười hơi xấu vì không biết đang bị chụp." },
                { num: 37, q: "你的邮箱里今天收到新邮件了吗？", answer: "E", explain: "Nhận được 1 bức (一封) của thầy giáo." },
                { num: 38, q: "这家超市的水果个个都很甜，而且价格也不贵。", answer: "A", explain: "Mai sẽ đi siêu thị đó mua." },
                { num: 39, q: "弟弟为什么这么喜欢看中国电影？", answer: "D", explain: "Hứng thú với lịch sử và văn hóa Trung Quốc." },
                { num: 40, q: "你们昨天去机场接朋友顺利吗？", answer: "B", explain: "Đợi hơn 3 tiếng máy bay cuối cùng mới tới." }
            ]
        },
        readingP2A: {
            pool: ["A. 水平", "B. 封", "C. 终于", "D. 难过", "E. 比较"],
            questions: [
                { num: 41, q: "昨天我收到了一（ ）老同学从北京寄来的信。", answer: "B", explain: "Lượng từ của thư/email là 封." },
                { num: 42, q: "考试没考好，妹妹心里（ ）得很，晚饭都没吃。", answer: "D", explain: "Trong lòng rất buồn (难过得很)." },
                { num: 43, q: "他的汉语（ ）很高，听和说都没有问题。", answer: "A", explain: "Trình độ tiếng Hán cao (汉语水平很高)." },
                { num: 44, q: "阴了好几天，今天太阳（ ）出来了！", answer: "C", explain: "Cuối cùng mặt trời cũng ló rạng (终于)." },
                { num: 45, q: "这两件大衣都不错，你（ ）一下，看看哪件更适合你。", answer: "E", explain: "So sánh một chút (比较一下)." }
            ]
        },
        readingP2B: {
            pool: ["A. 总是", "B. 照相", "C. 干", "D. 电", "E. 结束"],
            questions: [
                { num: 46, q: "A: 喂，你在哪儿呢？怎么一直不接电话？<br>B: 对不起，我的手机没（ ）了，刚回家充上。", answer: "D", explain: "Điện thoại hết pin: 手机没电了." },
                { num: 47, q: "A: 明天又是星期天，你打算（ ）什么？<br>B: 我想在家休息，哪儿也不想去。", answer: "C", explain: "Dự định làm gì: 打算干什么." },
                { num: 48, q: "A: 为什么你（ ）迟到？以后要早点儿起床。<br>B: 知道了，明天我一定不会迟到了。", answer: "A", explain: "Luôn đi muộn: 总是迟到." },
                { num: 49, q: "A: 电影还有多长时间（ ）？<br>B: 还有十分钟，你再等一会儿吧。", answer: "E", explain: "Kết thúc: 结束." },
                { num: 50, q: "A: 姐姐，你站在这儿，我给你（ ）吧。<br>B: 好，帮我拍得漂亮一点儿！", answer: "B", explain: "Chụp ảnh: 照相." }
            ]
        },
        readingP3: [
            { num: 51, text: "这个星期总是阴天，今天终于晴了。现在天气好得很，太阳也出来了，我们去爬山吧，又能锻炼身体，又能照好看的照片。", q: "关于今天的天气，可以知道什么？", options: ["A. 阴天", "B. 晴天", "C. 下雨了"], answer: "B", explain: "Hôm nay trời nắng (今天终于晴了)." },
            { num: 52, text: "这些照片张张都非常漂亮，是一飞给我照的。她对拍照一直很感兴趣，经常练习，所以现在她的拍照水平比我高多了。", q: "谁的拍照水平比较高？", options: ["A. “我”", "B. 一飞", "C. 不知道"], answer: "B", explain: "Trình độ của Nhất Phi cao hơn tôi nhiều." },
            { num: 53, text: "妈妈每天早上六点就起床，吃了早饭就去公园锻炼身体。她说，这样一天都会觉得很舒服，工作起来也更有精神。", q: "妈妈每天吃完早饭做什么？", options: ["A. 去上班", "B. 去公园锻炼", "C. 回家睡觉"], answer: "B", explain: "Ăn sáng xong liền ra công viên tập thể dục." },
            { num: 54, text: "刚才我在咖啡厅喝咖啡，突然看见外边跑过去一只小黄狗，后边还有一个小男孩儿在追它，看起来有意思极了。", q: "说话人刚才看见了什么？", options: ["A. 树上飞来一只鸟", "B. 外边跑过去一只狗", "C. 教室里走进来一个人"], answer: "B", explain: "Bên ngoài chạy qua một chú chó vàng nhỏ." },
            { num: 55, text: "很多人喜欢在拍照的时候看着镜头笑，但是我觉得，在别人不知道的时候照出来的照片才最自然、最好看。", q: "说话人觉得什么样的照片最好看？", options: ["A. 看着镜头笑的", "B. 站在太阳下的", "C. 自然的"], answer: "C", explain: "Tự nhiên nhất là đẹp nhất." },
            { num: 56, text: "明天下午学校里有一场中国音乐会，七点多结束。我送你一张门票，你听完了音乐会就来我家吃饭，尝尝我做的中国菜。", q: "音乐会什么时候结束？", options: ["A. 下午", "B. 七点多", "C. 明天早上"], answer: "B", explain: "Kết thúc lúc hơn 7 giờ (七点多结束)." },
            { num: 57, text: "周末去爬山是个很好的休闲活动。爬山的时候，最好穿一双舒服的运动鞋，还要带上一件大衣，因为山上的天气总是变化得很快，太阳落山以后会冷得很。另外，别忘了带点儿水和吃的，当然，还要把手机充满电，这样才能多照几张好看的照片！", q: "爬山的时候为什么要带大衣？", options: ["A. 拍照好看", "B. 山上可能会冷", "C. 习惯了"], answer: "B", explain: "Trên núi trời lạnh sau khi mặt trời lặn." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "根据这段话，去爬山应该带什么？", options: ["A. 相机和书", "B. 水、吃的和大衣", "C. 音乐会门票"], answer: "B", explain: "Nước, đồ ăn và áo khoác dài." },
            { num: 59, text: "我对中国的文化一直很感兴趣，特别是中国音乐。上周，我在网上收到了一封邮件，朋友邀请我去听一场音乐会。音乐会精彩得很，我听完了音乐会就去买了几张中国音乐的光盘，现在我天天在家听，觉得开心极了。", q: "说话人对什么最感兴趣？", options: ["A. 拍照", "B. 爬山", "C. 中国音乐"], answer: "C", explain: "Đặc biệt hứng thú với âm nhạc Trung Quốc." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "听完音乐会后，说话人做了什么？", options: ["A. 买了音乐光盘", "B. 给朋友发了邮件", "C. 去朋友家吃饭了"], answer: "A", explain: "Mua mấy đĩa nhạc Trung Quốc." }
        ],
        writingP1: [
            { num: 61, before: "天气冷了，你出门的时候记得穿上（", py: "dà", after: "）衣。", answer: "大", explain: "大衣 (dàyī)." },
            { num: 62, before: "今天是周末，你想（", py: "gàn", after: "）什么都可以。", answer: "干", explain: "干 (gàn)." },
            { num: 63, before: "这些苹果个（", py: "gè", after: "）都很大，看起来很甜。", answer: "个", explain: "个个 (gègè)." },
            { num: 64, before: "我今天（", py: "shōu", after: "）到了姐姐寄来的一封邮件。", answer: "收", explain: "收到 (shōudào)." },
            { num: 65, before: "你对中国的音乐感（", py: "xìng", after: "）趣吗？", answer: "兴", explain: "感兴趣 (gǎn xìngqù)." }
        ],
        writingP2: [
            { num: 66, word: "爬山", py: "pá shān", icon: "climb", sample: "他们觉得爬山累得很，但是都很开心。" },
            { num: 67, word: "水平", py: "shuǐpíng", icon: "photoTree", sample: "她的拍照水平比我高多了。" },
            { num: 68, word: "终于", py: "zhōngyú", icon: "sun", sample: "下了几天雨，太阳终于出来了。" },
            { num: 69, word: "难看", py: "nánkàn", icon: "uglyPhoto", sample: "他觉得这张照片有点儿难看。" },
            { num: 70, word: "结束", py: "jiéshù", icon: "concert", sample: "音乐会七点多结束，我们听完了就去吃饭。" }
        ]
    },
    {
        id: "exam_3_5_2",
        title: "Đề số 02: 这样的照片才好看 (Luyện tập mở rộng - 70 câu)",
        desc: "Đề luyện tập nâng cao giúp củng cố phản xạ nghe - đọc - viết từ vựng & ngữ pháp Bài 5.",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "cafeText", caption: "在咖啡厅发短信" },
                { label: "B", icon: "exercise", caption: "锻炼身体" },
                { label: "C", icon: "cars", caption: "前边开过来很多车" },
                { label: "D", icon: "classroom", caption: "教室里走进来老师" },
                { label: "E", icon: "email", caption: "一封信/邮件" }
            ],
            questions: [
                { num: 1, audio: "女：你每天早上都这么早起床吗？ 男：是啊，我每天早上都去公园锻炼身体。", answer: "B", explain: "Từ khóa: 锻炼身体." },
                { num: 2, audio: "男：小心！前边开过来很多车，过马路的时候慢一点儿。 女：谢谢提醒，我会注意的。", answer: "C", explain: "Câu tồn hiện: 前边开过来很多车." },
                { num: 3, audio: "女：刚才教室里走进来一位新老师，你认识吗？ 男：认识，他是教我们汉语的王老师。", answer: "D", explain: "Câu tồn hiện: 教室里走进来一位新老师." },
                { num: 4, audio: "男：一雪在咖啡厅干什么呢？ 女：她正在给家月发短信，想送她一张门票。", answer: "A", explain: "Ở quán cà phê nhắn tin." },
                { num: 5, audio: "女：桌子上放着一封信，是谁的？ 男：是我刚才从楼下拿上来的，好像是给你的。", answer: "E", explain: "Từ khóa: 一封信." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "cloudy", caption: "阴天" },
                { label: "B", icon: "laughing", caption: "大笑的照片" },
                { label: "C", icon: "wardrobe", caption: "衣服件件漂亮" },
                { label: "D", icon: "viewingPhotos", caption: "看照片" },
                { label: "E", icon: "shoe", caption: "旧鞋" }
            ],
            questions: [
                { num: 6, audio: "男：这几天怎么总是阴天？衣服都干不了。 女：天气预报说明天就晴了。", answer: "A", explain: "Từ khóa: 总是阴天." },
                { num: 7, audio: "女：你看看这些照片，哪张最好看？ 男：我觉得你大笑的这张最漂亮！", answer: "B", explain: "Từ khóa: 大笑的这张." },
                { num: 8, audio: "男：这双鞋太旧了，有点儿难看，别穿了。 女：好吧，我去换一双新的。", answer: "E", explain: "Từ khóa: 这双鞋有点儿难看." },
                { num: 9, audio: "女：你衣柜里的衣服真多啊！ 男：是啊，而且件件都很漂亮，都是我妈妈买的。", answer: "C", explain: "Lặp lượng từ: 件件都很漂亮." },
                { num: 10, audio: "男：你们在看什么呢，这么开心？ 女：我们在看昨天去山上拍的照片呢。", answer: "D", explain: "Từ khóa: 看照片." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：房间里面热得很，咱们把空调打开吧。 男：好，你等一下，我去找遥控器。 问：房间里面怎么样？", options: ["A. 冷得很", "B. 热得很", "C. 干净得很"], answer: "B", explain: "Bổ ngữ trình độ: 热得很." },
            { num: 12, audio: "男：爸爸每次上了飞机就睡觉，真厉害。 女：因为他工作太累了，正好可以在飞机上休息一下。 问：爸爸上了飞机以后做什么？", options: ["A. 看书", "B. 睡觉", "C. 听音乐"], answer: "B", explain: "Cấu trúc '上了飞机就睡觉'." },
            { num: 13, audio: "女：你今年回老家过年吗？ 男：回啊，我年年都回去看爷爷奶奶。 问：男的什么时候回老家？", options: ["A. 每年过年都回", "B. 今年不回", "C. 去年没回"], answer: "A", explain: "Lặp lượng từ: 年年都回去." },
            { num: 14, audio: "男：家月，那边没有太阳，咱们去那边拍照吧。 女：好啊，这边的太阳太晒了，照出来的照片不好看。 问：他们为什么要去那边拍照？", options: ["A. 那边有树", "B. 那边没有太阳", "C. 那边人少"], answer: "B", explain: "Bên kia không có nắng." },
            { num: 15, audio: "女：你昨天看的那部中国电影怎么样？ 男：好极了！我看了电影就上网买了那本书。 问：男的看完电影后做了什么？", options: ["A. 去睡觉了", "B. 在网上买了书", "C. 给朋友发了邮件"], answer: "B", explain: "Cấu trúc '看了电影就上网买了那本书'." },
            { num: 16, audio: "男：楼上怎么这么吵？发生什么事了？ 女：刚才楼上下来了几个人，好像在搬家。 问：楼上怎么了？", options: ["A. 有人在搬家", "B. 有人在唱歌", "C. 有人在锻炼"], answer: "A", explain: "Có người đang chuyển nhà." },
            { num: 17, audio: "女：假期过得真快，还有两天就要结束了。 男：是啊，我真想天天都休息，不想去上班。 问：男的现在最想做什么？", options: ["A. 去上班", "B. 天天休息", "C. 去旅游"], answer: "B", explain: "Lặp lượng từ: 天天都休息." },
            { num: 18, audio: "男：你昨天给我发邮件了吗？我怎么没看到？ 女：发了啊，你再看看你的邮箱，是不是没收到？ 问：女的昨天做了什么？", options: ["A. 打了电话", "B. 发了邮件", "C. 寄了信"], answer: "B", explain: "Hôm qua đã gửi email." },
            { num: 19, audio: "女：你觉得王一飞和白家月谁的拍照水平高？ 男：她们两个都照得不错，不过我觉得白家月照得更自然。 问：男的觉得谁拍照更自然？", options: ["A. 王一飞", "B. 白家月", "C. 王一雪"], answer: "B", explain: "Bạch Gia Nguyệt chụp tự nhiên hơn." },
            { num: 20, audio: "男：我今天有点儿不舒服，下了课就回家休息了，没去打球。 女：那你多喝点儿热水，好好休息吧。 问：男的今天下午去打球了吗？", options: ["A. 去了", "B. 没去，回家休息了", "C. 和女的一起去了"], answer: "B", explain: "Tan học liền về nhà nghỉ ngơi." }
        ],
        listeningP3: [
            { num: 21, audio: "男：你喜欢听什么样的音乐？ 女：我喜欢听中国音乐，特别是传统音乐。你呢？ 男：我对音乐不太感兴趣，我更喜欢运动，比如爬山、跑步什么的。 女：运动也很好，可以锻炼身体。 问：女的喜欢听什么音乐？", options: ["A. 外国音乐", "B. 中国传统音乐", "C. 流行音乐"], answer: "B", explain: "Nhạc truyền thống Trung Quốc." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：男的更喜欢做什么？", options: ["A. 听音乐", "B. 拍照", "C. 运动"], answer: "C", explain: "Nam thích vận động (更喜欢运动)." },
            { num: 23, audio: "女：邮箱里来了一封新邮件，我看看是谁发的。 男：别看了，现在是假期，不应该工作，咱们出去散散步吧。 女：不行，万一是公司有急事呢？我看完了邮件就跟你出去。 问：他们在争论什么？", options: ["A. 要不要在假期看工作邮件", "B. 去哪儿散步", "C. 什么时候结束假期"], answer: "A", explain: "Tranh luận có nên xem email công việc trong kỳ nghỉ không." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：女的打算怎么做？", options: ["A. 不看邮件了", "B. 看完邮件再出去散步", "C. 马上回公司"], answer: "B", explain: "Xem xong email rồi đi dạo cùng nam." },
            { num: 25, audio: "昨天我们一家人去动物园玩。动物园里的动物真多，而且个个都很可爱。我们走着走着，看见前边走过来一群小矮马，弟弟开心极了，非要站在它们中间照相。爸爸拿出相机，帮弟弟照了好多张，弟弟笑得可开心了。 问：昨天他们去哪儿玩了？", options: ["A. 爬山", "B. 动物园", "C. 音乐会"], answer: "B", explain: "Đi sở thú chơi." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：弟弟想和什么动物一起照相？", options: ["A. 小鸟", "B. 小矮马", "C. 大象"], answer: "B", explain: "Ngựa lùn (小矮马)." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：谁帮弟弟照的相？", options: ["A. 妈妈", "B. 说话人", "C. 爸爸"], answer: "C", explain: "Bố chụp cho em trai." },
            { num: 28, audio: "李文和白家月是好朋友，他们都喜欢运动。这个星期天气总是阴天，今天终于晴了，太阳也出来了。他们决定一起去爬山，李文准备了水和吃的，白家月回家换了运动鞋、拿了大衣，他们还给王一雪打了电话，叫她一起去。 问：这几天的天气怎么样？", options: ["A. 总是阴天，今天才晴", "B. 天天都是晴天", "C. 一直在下雪"], answer: "A", explain: "Tuần này luôn âm u, hôm nay mới nắng." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：李文为爬山准备了什么？", options: ["A. 运动鞋和大衣", "B. 水和吃的", "C. 相机和门票"], answer: "B", explain: "Nước và đồ ăn." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：他们还叫了谁一起去爬山？", options: ["A. 王一飞", "B. 王一雪", "C. 张老师"], answer: "B", explain: "Vương Nhất Tuyết (王一雪)." }
        ],
        readingP1A: {
            pool: [
                "A. 别看了，现在是假期，你不应该工作。",
                "B. 树上飞来了几只鸟，我就看它们吧！",
                "C. 真的吗？那我也去买一本看看。",
                "D. 没问题，你站好，我马上给你照。",
                "E. 是啊，这里的水果个个都很新鲜，想吃什么有什么。"
            ],
            questions: [
                { num: 31, q: "超市里的水果特别多，而且价格也很便宜。", answer: "E", explain: "Lặp lượng từ: 水果个个都很新鲜." },
                { num: 32, q: "拍照的时候，你不用看着我，想干什么都可以。", answer: "B", explain: "Câu tồn hiện: 树上飞来了几只鸟." },
                { num: 33, q: "我昨天看了一个电影，特别好看，所以我看了电影就上网买了这本书。", answer: "C", explain: "Khớp ý mua sách." },
                { num: 34, q: "我的邮箱里来了一封新邮件，可能是经理发来的。", answer: "A", explain: "Khuyên kỳ nghỉ không nên làm việc." },
                { num: 35, q: "我准备好了，你照的时候告诉我。", answer: "D", explain: "Đồng ý chụp ngay." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 对，我昨天刚买的，穿起来舒服得很。",
                "B. 我也是，我今天没吃早饭，所以下了课就去食堂了。",
                "C. 还可以吧，不过我觉得还是没有你照得好。",
                "D. 没关系，我带着充电宝呢，充一会儿电就好了。",
                "E. 真的吗？太好了，我一直想去听呢！"
            ],
            questions: [
                { num: 36, q: "啊，真糟糕，我的手机没电了！", answer: "D", explain: "Có sạc dự phòng." },
                { num: 37, q: "我送你一张明天下午音乐会的门票，怎么样？", answer: "E", explain: "Vui mừng nhận vé." },
                { num: 38, q: "你看我新买的这双运动鞋好看吗？", answer: "A", explain: "Bổ ngữ trình độ: 穿起来舒服得很." },
                { num: 39, q: "我昨天饿极了，一放学就跑去买吃的了。", answer: "B", explain: "Cấu trúc '下了课就去食堂了'." },
                { num: 40, q: "你觉得我这次照的照片水平怎么样？", answer: "C", explain: "Đánh giá trình độ chụp ảnh." }
            ]
        },
        readingP2A: {
            pool: ["A. 锻炼", "B. 树", "C. 收到", "D. 太阳", "E. 难看"],
            questions: [
                { num: 41, q: "外边（ ）太大了，咱们去大树下边休息一会儿吧。", answer: "D", explain: "太阳太大了." },
                { num: 42, q: "每天坚持（ ）身体，对我们的健康非常有好处。", answer: "A", explain: "锻炼身体." },
                { num: 43, q: "春天到了，公园里的（ ）都绿了，漂亮得很。", answer: "B", explain: "树." },
                { num: 44, q: "我今天上午（ ）了妈妈寄来的大衣，穿起来正合适。", answer: "C", explain: "收到了." },
                { num: 45, q: "这件衣服的颜色太（ ）了，我一点儿也不喜欢。", answer: "E", explain: "太难看了." }
            ]
        },
        readingP2B: {
            pool: ["A. 兴趣", "B. 比较", "C. 终于", "D. 总是", "E. 结束"],
            questions: [
                { num: 46, q: "A: 你的汉语说得真好，是怎么学的？<br>B: 因为我对中国文化很有（ ），所以每天都练习。", answer: "A", explain: "很有兴趣." },
                { num: 47, q: "A: 作业写完了没有？怎么写了这么久？<br>B: 别急，还有最后两道题就（ ）了。", answer: "E", explain: "结束了." },
                { num: 48, q: "A: 为什么你（ ）喜欢在晚上看书？<br>B: 因为晚上安静得很，看书很舒服。", answer: "D", explain: "总是." },
                { num: 49, q: "A: 这两家饭店的菜哪个更好吃？<br>B: 我去过几次，（ ）起来，还是左边那家更好吃。", answer: "B", explain: "比较起来." },
                { num: 50, q: "A: 哥哥的火车到了吗？<br>B: （ ）到了，晚点了两个多小时呢！", answer: "C", explain: "终于到了." }
            ]
        },
        readingP3: [
            { num: 51, text: "教室里飞进来一只小蝴蝶，同学们都觉得很有意思，大家停下来看了好一会儿，老师笑着说：“好了，它也想来听课呢，我们继续上课吧。”", q: "教室里飞进来了什么？", options: ["A. 一只小鸟", "B. 一只蝴蝶", "C. 一只小猫"], answer: "B", explain: "一只小蝴蝶 (một con bướm nhỏ)." },
            { num: 52, text: "姐姐对拍照非常感兴趣，她买了很多关于摄影的书，周末也常常出去练习。现在，她照的照片张张都非常漂亮，朋友们都喜欢找她帮忙拍照。", q: "朋友们为什么找姐姐拍照？", options: ["A. 她有最好的相机", "B. 她照得非常漂亮", "C. 她不收钱"], answer: "B", explain: "Ảnh chụp tấm nào cũng rất đẹp." },
            { num: 53, text: "昨天我们下了课就去商店买东西了。因为今天是妈妈的生日，我买了一件漂亮的大衣送给她，妈妈开心得很。", q: "昨天他们下课后去干什么了？", options: ["A. 回家吃饭", "B. 去商店买东西", "C. 去爬山"], answer: "B", explain: "Đi cửa hàng mua đồ." },
            { num: 54, text: "这几天总是下雨，我天天都只能待在家里，哪儿也去不了，心里难过得很。希望明天太阳能出来，让我出去走走。", q: "说话人为什么难过？", options: ["A. 总是下雨不能出门", "B. 生病了", "C. 没买到门票"], answer: "A", explain: "Luôn mưa không ra ngoài được." },
            { num: 55, text: "很多人觉得爬山累得很，但是我特别喜欢爬山。站在山顶上，看着下边的树和房子，我觉得所有的烦恼都没有了。", q: "说话人觉得爬山怎么样？", options: ["A. 太累了不想去", "B. 很有意思，能让人心情变好", "C. 很危险"], answer: "B", explain: "Giúp tâm trạng thoải mái." },
            { num: 56, text: "爷爷年纪大了，但是身体好得很。他每天早上六点起床，喝了一杯水就去公园打太极拳，风雨无阻，年年如此。", q: "关于爷爷，可以知道什么？", options: ["A. 身体不太好", "B. 每天早上都去公园锻炼", "C. 不喜欢喝水"], answer: "B", explain: "Sáng nào cũng ra công viên tập Thái Cực Quyền." },
            { num: 57, text: "王一雪很喜欢听音乐，她觉得听音乐是最好的休息方式。每次工作累了，她就会戴上耳机听几首歌。上周，她收到了一封邮件，是音乐厅发来的，告诉她周末有一场精彩的音乐会，她看了邮件就立刻上网买了两张门票，打算和好朋友一起去。", q: "王一雪累了的时候喜欢做什么？", options: ["A. 睡觉", "B. 听音乐", "C. 爬山"], answer: "B", explain: "Nghe nhạc (听音乐)." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "王一雪怎么知道周末有音乐会的？", options: ["A. 朋友告诉她的", "B. 收到了一封邮件", "C. 在电视上看到的"], answer: "B", explain: "Nhận được một bức email." },
            { num: 59, text: "拍照的时候，很多人习惯看着相机笑，其实有时候这样照出来的照片并不好看。如果你不看相机，而是看看旁边的花、看看树上的小鸟，或者和朋友聊聊天儿，让别人帮你拍下来，这样的照片往往更自然、更漂亮。", q: "根据这段话，怎样拍照会更漂亮？", options: ["A. 一直看着相机", "B. 自然地看花、看鸟或聊天", "C. 站在太阳下边"], answer: "B", explain: "Tự nhiên ngắm hoa, ngắm chim hoặc trò chuyện." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "这段话主要想告诉我们什么？", options: ["A. 怎么拍出好看的照片", "B. 怎么买好相机", "C. 为什么要去公园"], answer: "A", explain: "Cách chụp được ảnh đẹp." }
        ],
        writingP1: [
            { num: 61, before: "我昨天买了一双新的运动（", py: "xié", after: "）。", answer: "鞋", explain: "运动鞋." },
            { num: 62, before: "树上飞来了几只小（", py: "niǎo", after: "），真可爱。", answer: "鸟", explain: "小鸟." },
            { num: 63, before: "我的手机没（", py: "diàn", after: "）了，不能给你打电话了。", answer: "电", explain: "没电." },
            { num: 64, before: "这次考试没考好，弟弟心里（", py: "nán", after: "）过极了。", answer: "难", explain: "难过." },
            { num: 65, before: "他一（", py: "xià", after: "）了课就跑去操场踢足球了。", answer: "下", explain: "下了课." }
        ],
        writingP2: [
            { num: 66, word: "照相", py: "zhàoxiàng", icon: "photoTree", sample: "她喜欢站在这些树中间照相。" },
            { num: 67, word: "感兴趣", py: "gǎn xìngqù", icon: "concert", sample: "弟弟对中国音乐非常感兴趣。" },
            { num: 68, word: "比较", py: "bǐjiào", icon: "compareCoats", sample: "你可以比较一下这两件大衣哪件更好看。" },
            { num: 69, word: "邮件", py: "yóujiàn", icon: "email", sample: "他刚刚收到了一封新邮件。" },
            { num: 70, word: "太阳", py: "tàiyáng", icon: "sun", sample: "今天太阳出来了，天气好得很。" }
        ]
    }
];