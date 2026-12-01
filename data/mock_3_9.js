// ============================================================================
// DỮ LIỆU ĐỀ THI MÔ PHỎNG HSK 3 - QUYỂN 3 BÀI 9 (3_9)
// Đường dẫn: data/mock_3_9.js
// ============================================================================

window.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};

window.HSK_MOCK_EXAMS["3_9"] = [
    {
        id: "exam_3_9_1",
        title: "Đề số 01: 打不好没关系 (Chuẩn HSK 3 - 70 câu)",
        desc: "Kiểm tra từ vựng & 3 điểm ngữ pháp Bài 9: 目的复句“为了……”, 可能补语, 固定格式“越A越B”",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_9_1", caption: "还校园卡" },
                { label: "B", icon: "mock3_9_2", caption: "练习网球" },
                { label: "C", icon: "mock3_9_3", caption: "一起打羽毛球" },
                { label: "D", icon: "mock3_9_4", caption: "看足球比赛" },
                { label: "E", icon: "mock3_9_5", caption: "拿啤酒和饮料" }
            ],
            questions: [
                { num: 1, audio: "男：家月，对不起，我昨天忘了还你校园卡了。 女：没关系，你现在拿过来就行。", answer: "A", explain: "Từ khóa: 还校园卡 (trả thẻ sinh viên)." },
                { num: 2, audio: "女：我想参加运动会的网球比赛，最近一直在球场练习。 男：好，到时候我一定去看你的比赛。", answer: "B", explain: "Từ khóa: 练习网球 (luyện tập quần vợt)." },
                { num: 3, audio: "男：家月，你跟我们一起打羽毛球吧？打不好没关系。 女：好吧，那我先跟你们一起练练。", answer: "C", explain: "Từ khóa: 一起打羽毛球 (cùng đánh cầu lông)." },
                { num: 4, audio: "女：李文、陈天中和白家月正坐在客厅里一起看足球比赛呢。 男：是啊，他们看得很认真。", answer: "D", explain: "Từ khóa: 看足球比赛 (xem trận bóng đá)." },
                { num: 5, audio: "男：你们先看比赛，冰箱里有啤酒和饮料，我去拿一下。 女：谢谢，帮我拿一瓶饮料吧。", answer: "E", explain: "Từ khóa: 冰箱里拿啤酒和饮料 (lấy bia và đồ uống)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_9_6", caption: "准备演讲稿" },
                { label: "B", icon: "mock3_9_7", caption: "短跑运动员" },
                { label: "C", icon: "mock3_9_8", caption: "打篮球" },
                { label: "D", icon: "mock3_9_9", caption: "足球得分" },
                { label: "E", icon: "mock3_9_10", caption: "看得懂汉语书" }
            ],
            questions: [
                { num: 6, audio: "男：为了参加明天的汉语演讲比赛，李文正在家里认真准备演讲稿呢。 女：他准备得怎么样了？", answer: "A", explain: "Từ khóa: 在家里准备演讲稿 (chuẩn bị bài diễn thuyết)." },
                { num: 7, audio: "女：1932年，中国第一位参加奥运会的运动员刘长春参加了短跑比赛。 男：他让世界认识了中国。", answer: "B", explain: "Từ khóa: 短跑运动员 (vận động viên chạy nước rút)." },
                { num: 8, audio: "男：踢了半天终于得分了！大家开心极了。 女：太好了，我还以为踢不进去呢。", answer: "D", explain: "Từ khóa: 足球得分 (bóng đá ghi bàn)." },
                { num: 9, audio: "女：为了准备学校的运动会，这几个男生每天下课后都去球场打篮球。 男：他们今年一定能拿好成绩。", answer: "C", explain: "Từ khóa: 打篮球 (chơi bóng rổ)." },
                { num: 10, audio: "男：这本中文书你看得懂看不懂？ 女：没问题，里边的生词不多，我几乎都看得懂。", answer: "E", explain: "Từ khóa: 看得懂汉语书 (đọc hiểu sách tiếng Trung)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：李文，你怎么这么快就跑到图书馆门口了？ 男：我正在球场打球呢，接了你的电话就跑过来了。 问：李文刚才在哪儿？", options: ["A. 在教室", "B. 在球场", "C. 在家里"], answer: "B", explain: "Lý Văn đang chơi bóng ở sân bóng (正在球场打球呢)." },
            { num: 12, audio: "男：家月，你打算参加学校的运动会吗？ 女：我想参加网球比赛，最近一直在练习。 问：白家月想参加什么比赛？", options: ["A. 羽毛球比赛", "B. 足球比赛", "C. 网球比赛"], answer: "C", explain: "Bạch Gia Nguyệt muốn tham gia thi đấu quần vợt (参加网球比赛)." },
            { num: 13, audio: "女：我好多年没打羽毛球了，如果总是接不住球，就太不好意思了。 男：你想得太多了！大家打球只是为了锻炼身体。 问：男的觉得大家打羽毛球是为了什么？", options: ["A. 为了拿第一名", "B. 只是为了锻炼身体", "C. 为了参加奥运会"], answer: "B", explain: "Mọi người đánh cầu chỉ để rèn luyện sức khỏe (只是为了锻炼身体)." },
            { num: 14, audio: "男：今天怎么回事？足球比赛开始了这么久，球总是踢不进去！ 女：几个老球员生病了，新球员第一次参加这么重要的比赛，太紧张了。 问：为什么新球员踢不进去球？", options: ["A. 太紧张了", "B. 腿疼", "C. 没吃晚饭"], answer: "A", explain: "Cầu thủ mới lần đầu tham gia giải quan trọng nên quá căng thẳng (太紧张了)." },
            { num: 15, audio: "女：今天的足球比赛我越看越着急，我不看了，你们告诉我得分吧。 男：别着急，还有二十分钟呢，一定能踢进去的。 问：女的现在心情怎么样？", options: ["A. 越看越开心", "B. 越看越着急", "C. 一点儿也不关心"], answer: "B", explain: "Cấu trúc 越A越B: càng xem càng sốt ruột (越看越着急)." },
            { num: 16, audio: "男：你最爱看什么体育比赛？ 女：奥运会，奥运会是世界上影响最大的体育比赛。 问：女的认为哪个体育比赛影响最大？", options: ["A. 世界杯", "B. 奥运会", "C. 学校运动会"], answer: "B", explain: "Thế vận hội Olympic có tầm ảnh hưởng lớn nhất thế giới (世界上影响最大的体育比赛)." },
            { num: 17, audio: "女：喂？喂？机场人太多了，我说话你听得见听不见？ 男：没问题，我听得见，我和你妈妈就在出口等着你呢。 问：男的听得见女的说话吗？", options: ["A. 听不见", "B. 听得见", "C. 手机没电了"], answer: "B", explain: "Bổ ngữ khả năng: 听得见 (nghe thấy)." },
            { num: 18, audio: "男：咱们还没做今天的作业呢，半个小时做得完吗？ 女：没问题，今天的作业一点儿也不多，二十分钟就能做完。 问：他们半个小时做得完作业吗？", options: ["A. 做得完", "B. 做不完", "C. 明天再做"], answer: "A", explain: "20 phút là xong nên nửa tiếng chắc chắn làm xong (做得完)." },
            { num: 19, audio: "女：为了考上大学，她每天都学习到晚上十一点多。 男：她这么努力，一定能得到好成绩。 问：她为什么每天学习那么晚？", options: ["A. 为了找工作", "B. 为了考上大学", "C. 为了去旅游"], answer: "B", explain: "Câu phức mục đích: 为了考上大学 (để thi đỗ đại học)." },
            { num: 20, audio: "男：你的腿怎么了？今天不能参加网球比赛了吧？ 女：昨天跑步不小心摔了一下，不过不严重，还能参加。 问：男的今天能参加网球比赛吗？", options: ["A. 不能参加", "B. 还能参加", "C. 改踢足球了"], answer: "B", explain: "Không nghiêm trọng nên vẫn tham gia được (还能参加)." }
        ],
        listeningP3: [
            { num: 21, audio: "男：家月，对不起，我昨天忘了还你校园卡了。 女：没关系。你怎么这么快就过来了？ 男：我正在球场打球呢，接了你的电话就跑过来了。 女：听说为了准备运动会，你们几个男生每天都练球。 男：是啊！你打算参加运动会吗？ 女：我想参加网球比赛，最近一直在练习。 问：李文昨天忘了做什么？", options: ["A. 给白家月打电话", "B. 还白家月校园卡", "C. 去球场练球"], answer: "B", explain: "Hôm qua quên trả thẻ sinh viên cho Bạch Gia Nguyệt (忘了还你校园卡了)." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：这几个男生为什么每天都练球？", options: ["A. 为了准备运动会", "B. 为了减肥", "C. 为了教白家月"], answer: "A", explain: "Để chuẩn bị cho đại hội thể thao (为了准备运动会)." },
            { num: 23, audio: "男：家月，你跟我们一起打羽毛球吧？不是比赛，打不好没关系。 女：我好多年没打羽毛球了，几乎忘了怎么打了。这么多同学一起打，如果总是接不住球，就太不好意思了。 男：你想得太多了！大家打球只是为了锻炼身体。 女：那我先自己练练吧，下周再跟你们一起打。 问：白家月为什么一开始不想一起打羽毛球？", options: ["A. 她没有羽毛球拍", "B. 好多年没打，怕接不住球不好意思", "C. 她腿疼不能运动"], answer: "B", explain: "Nhiều năm không đánh, sợ không đỡ được cầu thì ngại (怕接不住球)." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：白家月决定什么时候跟大家一起打？", options: ["A. 今天下午", "B. 明天", "C. 下周"], answer: "C", explain: "Tuần sau mới đánh cùng mọi người (下周再跟你们一起打)." },
            { num: 25, audio: "今天李文、白家月和陈天中一起在家里看足球比赛。比赛开始了很长时间，可是球总是踢不进去。陈天中说，几个老球员生病了，新球员第一次参加这么重要的比赛，太紧张了，大家也都受到影响了。白家月越看越着急，决定不看了，让李文和天中看到得分再告诉她。 问：今天的足球比赛为什么一直没有得分？", options: ["A. 天气太热了", "B. 老球员生病，新球员太紧张", "C. 裁判不公平"], answer: "B", explain: "Cầu thủ cũ ốm, cầu thủ mới căng thẳng nên bị ảnh hưởng." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：白家月后来为什么不看比赛了？", options: ["A. 她要去写作业", "B. 她越看越着急", "C. 电视坏了"], answer: "B", explain: "Cô ấy càng xem càng sốt ruột (越看越着急)." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：白家月让李文和天中做什么？", options: ["A. 去买啤酒", "B. 得分以后告诉她", "C. 陪她去打网球"], answer: "B", explain: "Bảo hai người khi nào ghi bàn thì báo cho cô ấy (告诉我得分吧)." },
            { num: 28, audio: "我喜欢看体育比赛，最爱看的就是奥运会。奥运会是世界上影响最大的体育比赛。从1896年到2024年，每次奥运会都有非常多的运动员参加。第一位参加奥运会的中国运动员是刘长春，他1932年参加了100米和200米短跑比赛。虽然他没有得到好成绩，但是他让世界认识了中国。 问：第一位参加奥运会的中国运动员是谁？", options: ["A. 李文", "B. 刘长春", "C. 陈天中"], answer: "B", explain: "Vận động viên Trung Quốc đầu tiên dự Olympic là Lưu Trường Xuân (刘长春)." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：刘长春1932年参加了什么比赛？", options: ["A. 100米和200米短跑", "B. 游泳比赛", "C. 网球比赛"], answer: "A", explain: "Chạy cự ly ngắn 100m và 200m (100米和200米短跑比赛)." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：刘长春参加奥运会有什么重要意义？", options: ["A. 拿到了很多金牌", "B. 让世界认识了中国", "C. 打破了世界纪录"], answer: "B", explain: "Tuy chưa đạt thành tích cao nhưng đã giúp thế giới biết đến Trung Quốc." }
        ],
        readingP1A: {
            pool: [
                "A. 没关系，不是比赛，打不好也没关系。",
                "B. 几个老球员生病了，新球员太紧张了。",
                "C. 没问题，我还以为今天的作业很多呢。",
                "D. 我正在球场打球呢，接了你的电话就跑过来了。",
                "E. 没关系，你现在拿过来给我就行。"
            ],
            questions: [
                { num: 31, q: "对不起，我昨天忘了还你校园卡了。", answer: "E", explain: "Không sao, bây giờ mang qua đưa tôi là được." },
                { num: 32, q: "你怎么这么快就跑到图书馆门口了？", answer: "D", explain: "Đang chơi bóng ở sân, nhận điện thoại là chạy qua ngay." },
                { num: 33, q: "我好多年没打羽毛球了，怕接不住球。", answer: "A", explain: "Không phải thi đấu, đánh không tốt cũng không sao." },
                { num: 34, q: "今天足球比赛怎么回事？总是踢不进去！", answer: "B", explain: "Cầu thủ cũ ốm, cầu thủ mới quá căng thẳng." },
                { num: 35, q: "咱们还没做今天的作业，半个小时做得完吗？", answer: "C", explain: "Không vấn đề gì, bài tập hôm nay không nhiều." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 听得见，我和你妈妈就在机场出口等着你呢。",
                "B. 是啊，受爸爸的影响，我从小就喜欢打网球。",
                "C. 是的，虽然没有得到好成绩，但是认识了很多新朋友。",
                "D. 冰箱里有啤酒和饮料，我去拿几瓶过来。",
                "E. 每天都在球场练习，为了下个月的运动会做准备。"
            ],
            questions: [
                { num: 36, q: "听说你们几个男生最近每天都去球场练球？", answer: "E", explain: "Tập luyện mỗi ngày để chuẩn bị cho đại hội thể thao tháng sau." },
                { num: 37, q: "比赛马上就要开始了，咱们喝点儿什么？", answer: "D", explain: "Trong tủ lạnh có bia và đồ uống, tôi đi lấy." },
                { num: 38, q: "喂？机场人太多了，我说话你听得见听不见？", answer: "A", explain: "Nghe thấy, bố mẹ đang đợi ở cổng ra sân bay." },
                { num: 39, q: "我听说你参加了学校的网球比赛？", answer: "C", explain: "Đúng vậy, tuy chưa đạt thành tích cao nhưng quen thêm nhiều bạn." },
                { num: 40, q: "你的网球打得这么好，是跟谁学的？", answer: "B", explain: "Chịu ảnh hưởng từ bố nên thích đánh tennis từ nhỏ." }
            ]
        },
        readingP2A: {
            pool: ["A. 参加", "B. 影响", "C. 成绩", "D. 紧张", "E. 世界"],
            questions: [
                { num: 41, q: "奥运会是（ ）上影响最大的体育比赛。", answer: "E", explain: "Trên thế giới: 世界上." },
                { num: 42, q: "运动员们为了得到好（ ），每天要练习十多个小时。", answer: "C", explain: "Thành tích tốt: 好成绩." },
                { num: 43, q: "受到大雨的（ ），今天的足球比赛要晚两个小时开始。", answer: "B", explain: "Chịu ảnh hưởng: 受到……的影响." },
                { num: 44, q: "我的腿前几天摔伤了，所以没能（ ）这次网球比赛。", answer: "A", explain: "Tham gia thi đấu: 参加比赛." },
                { num: 45, q: "这是他第一次参加这么重要的比赛，心里有点儿（ ）。", answer: "D", explain: "Căng thẳng/hồi hộp: 紧张." }
            ]
        },
        readingP2B: {
            pool: ["A. 几乎", "B. 得到", "C. 主要", "D. 只是", "E. 回"],
            questions: [
                { num: 46, q: "A: 你打羽毛球打得这么好，是专业运动员吗？<br>B: 不是，打羽毛球（ ）我的一个兴趣。", answer: "D", explain: "Chỉ là sở thích: 只是我的一个兴趣." },
                { num: 47, q: "A: 她游泳游得快吗？<br>B: 她（ ）每天都去游泳馆练习，现在游得特别快。", answer: "A", explain: "Hầu như ngày nào cũng đi: 几乎每天都去." },
                { num: 48, q: "A: 为什么他们队今年踢得这么不好？<br>B: 我觉得是因为好多（ ）球员都生病了。", answer: "C", explain: "Cầu thủ chủ chốt/chính: 主要球员." },
                { num: 49, q: "A: 球场上怎么这么吵？发生什么（ ）事了？<br>B: 刚才我们班的足球队得分了！", answer: "E", explain: "Lượng từ cho sự việc: 怎么回事." },
                { num: 50, q: "A: 刘长春在1932年奥运会上拿金牌了吗？<br>B: 虽然他没有（ ）好成绩，但是他让世界认识了中国。", answer: "B", explain: "Đạt được thành tích tốt: 得到好成绩." }
            ]
        },
        readingP3: [
            { num: 51, text: "为了准备下个月的学校运动会，李文和几个男生每天下课以后都去球场练球。白家月也想参加网球比赛，最近一直在认真练习。", q: "白家月最近为什么一直在练习网球？", options: ["A. 为了教李文打球", "B. 想参加运动会的网球比赛", "C. 医生让她多运动"], answer: "B", explain: "Muốn tham gia giải quần vợt ở đại hội thể thao." },
            { num: 52, text: "白家月好多年没打羽毛球了，几乎忘了怎么打。她怕和同学们一起打时总是接不住球，觉得太不好意思，所以决定先自己练练。", q: "关于白家月，哪句话是对的？", options: ["A. 她经常打羽毛球", "B. 她怕接不住球，想先自己练习", "C. 她不喜欢运动"], answer: "B", explain: "Cô ấy sợ không đỡ được cầu nên muốn tự tập trước." },
            { num: 53, text: "今天的足球比赛，几个老球员因为生病没能上场，新球员第一次参加这么重要的比赛，太紧张了，总是踢不进去，大家越看越着急。", q: "大家看比赛时为什么越看越着急？", options: ["A. 电视没有声音", "B. 球队总是踢不进去，没有得分", "C. 冰箱里没有啤酒了"], answer: "B", explain: "Đội bóng mãi không sút vào được (总是踢不进去)." },
            { num: 54, text: "这本中文小说非常有意思，虽然里边有一些生词，但是我几乎都看得懂，所以越看越喜欢，昨天晚上一直看到十二点。", q: "说话人对这本中文小说的看法是什么？", options: ["A. 生词太多看不懂", "B. 越看越喜欢", "C. 一点儿也没意思"], answer: "B", explain: "Càng đọc càng thích (越看越喜欢)." },
            { num: 55, text: "为了早点儿回到老家看望父母，王明决定不坐火车了，他今天早上买了明天上午去上海的飞机票。", q: "王明为什么决定坐飞机回老家？", options: ["A. 飞机票更便宜", "B. 为了早点儿到家", "C. 火车票卖完了"], answer: "B", explain: "Để về nhà sớm hơn (为了早点儿回到老家)." },
            { num: 56, text: "受爸爸的影响，大卫十几岁就开始打网球了。现在他不但自己打得很好，而且还经常教身边的中国朋友打网球。", q: "大卫是怎么喜欢上打网球的？", options: ["A. 受爸爸的影响", "B. 看了奥运会比赛", "C. 老师要求他学的"], answer: "A", explain: "Chịu ảnh hưởng từ bố (受爸爸的影响)." },
            { num: 57, text: "奥运会是世界上影响最大的体育比赛。从1896年第一届现代奥运会开始，每次都有来自世界各地的运动员参加。1932年，刘长春作为第一位参加奥运会的中国运动员，参加了100米和200米短跑比赛。虽然当时他没有得到好成绩，但是他的出现让世界认识了中国。", q: "刘长春是在哪一年参加奥运会的？", options: ["A. 1896年", "B. 1932年", "C. 2024年"], answer: "B", explain: "Năm 1932 (1932年)." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "关于奥运会，从这段话中可以知道什么？", options: ["A. 只有短跑比赛", "B. 是世界上影响最大的体育比赛", "C. 每年举办一次"], answer: "B", explain: "Olympic là giải thi đấu thể thao có ảnh hưởng lớn nhất thế giới." },
            { num: 59, text: "很多人在刚开始学打网球或者羽毛球的时候，因为总是接不住球，练习几天就不想练了。其实，运动最重要的不是比赛得分，而是为了锻炼身体、让心情更开心。刚开始打不好没关系，只要坚持练习，你就会发现自己越打越好。", q: "很多人刚开始学打球时为什么不想练了？", options: ["A. 因为总是接不住球", "B. 因为球场太远", "C. 因为球拍太贵"], answer: "A", explain: "Vì mới học hay không đỡ được bóng nên nản (总是接不住球)." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "这段话主要想告诉我们什么？", options: ["A. 运动必须拿到第一名", "B. 刚开始打不好没关系，坚持练习就会越打越好", "C. 羽毛球比网球更容易"], answer: "B", explain: "Mới đầu đánh chưa tốt không sao, kiên trì tập sẽ càng đánh càng giỏi." }
        ],
        writingP1: [
            { num: 61, before: "我们学校的体（", py: "yù", after: "）比赛下个月就要开始了。", answer: "育", explain: "体育 (tǐyù)." },
            { num: 62, before: "为了准备运动会，男生们每天都去球（", py: "chǎng", after: "）练球。", answer: "场", explain: "球场 (qiúchǎng)." },
            { num: 63, before: "第一次参加这么重要的比赛，他心里非常（", py: "jǐn", after: "）张。", answer: "紧", explain: "紧张 (jǐnzhāng)." },
            { num: 64, before: "受爸爸的影（", py: "xiǎng", after: "），我也喜欢上了打网球。", answer: "响", explain: "影响 (yǐngxiǎng)." },
            { num: 65, before: "只要每天坚持练习，你一定会得到好成（", py: "jì", after: "）。", answer: "绩", explain: "成绩 (chéngjì)." }
        ],
        writingP2: [
            { num: 66, word: "网球", py: "wǎngqiú", icon: "mock3_9_2", sample: "为了参加运动会的网球比赛，她每天都在练习。" },
            { num: 67, word: "啤酒", py: "píjiǔ", icon: "mock3_9_5", sample: "冰箱里有啤酒和饮料，我去拿几瓶过来。" },
            { num: 68, word: "得分", py: "défēn", icon: "mock3_9_9", sample: "踢了半天终于得分了，大家开心极了。" },
            { num: 69, word: "运动员", py: "yùndòngyuán", icon: "mock3_9_7", sample: "刘长春是第一位参加奥运会的中国运动员。" },
            { num: 70, word: "看得懂", py: "kàndedǒng", icon: "mock3_9_10", sample: "这本中文书不难，我几乎都看得懂。" }
        ]
    },
    {
        id: "exam_3_9_2",
        title: "Đề số 02: 打不好没关系 (Luyện tập mở rộng - 70 câu)",
        desc: "Đề luyện tập tổng hợp củng cố câu phức mục đích, bổ ngữ khả năng và cấu trúc 越A越B Bài 9.",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_9_11", caption: "学得会游泳" },
                { label: "B", icon: "mock3_9_12", caption: "买不起新房子" },
                { label: "C", icon: "mock3_9_13", caption: "坐高铁去上海" },
                { label: "D", icon: "mock3_9_14", caption: "雨越下越大" },
                { label: "E", icon: "mock3_9_15", caption: "接得住羽毛球" }
            ],
            questions: [
                { num: 1, audio: "女：你只有一个星期的时间，学得会游泳吗？ 男：放心吧，我每天都去游泳馆练习，一定学得会。", answer: "A", explain: "Bổ ngữ khả năng: 学得会游泳 (học được bơi)." },
                { num: 2, audio: "男：市中心的房子太贵了，我现在还买不起。 女：没关系，咱们可以先在离地铁近的地方租房住。", answer: "B", explain: "Bổ ngữ khả năng: 买不起房子 (không mua nổi nhà)." },
                { num: 3, audio: "女：为了早点儿到上海参加会议，他们决定坐高铁去。 男：坐高铁又快又舒服。", answer: "C", explain: "Từ khóa: 坐高铁去上海 (đi tàu cao tốc tới Thượng Hải)." },
                { num: 4, audio: "男：外面的雨越下越大，今天的足球比赛可能要改期了。 女：是啊，受天气影响，没法踢了。", answer: "D", explain: "Cấu trúc 越A越B: 雨越下越大 (mưa càng rơi càng lớn)." },
                { num: 5, audio: "女：你看，家月练了一个星期以后，现在几乎每个球都接得住了！ 男：她进步真快！", answer: "E", explain: "Bổ ngữ khả năng: 接得住球 (đỡ được cầu)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_9_16", caption: "做不完作业" },
                { label: "B", icon: "mock3_9_17", caption: "听得见声音" },
                { label: "C", icon: "mock3_9_18", caption: "奥运会金牌" },
                { label: "D", icon: "mock3_9_19", caption: "越吃越胖" },
                { label: "E", icon: "mock3_9_20", caption: "学校运动会跑步" }
            ],
            questions: [
                { num: 6, audio: "男：今天的作业太多了，我晚上十一点前肯定做不完。 女：别着急，我帮你一起看看。", answer: "A", explain: "Bổ ngữ khả năng: 做不完作业 (không làm xong bài tập)." },
                { num: 7, audio: "女：奥运会运动员为了得到好成绩，付出了很多努力。 男：他们真棒！", answer: "C", explain: "Từ khóa: 奥运会成绩 (thành tích Olympic)." },
                { num: 8, audio: "男：每天吃这么多甜食又不运动，难怪越吃越胖。 女：从明天起我一定少吃点儿。", answer: "D", explain: "Cấu trúc 越A越B: 越吃越胖 (càng ăn càng béo)." },
                { num: 9, audio: "女：学校的运动会真热闹，大家都在为短跑运动员加油呢。 男：加油！快到终点了！", answer: "E", explain: "Từ khóa: 学校运动会跑步 (chạy thi đại hội thể thao)." },
                { num: 10, audio: "男：你站在操场那边大声喊，我在这边听得见。 女：太好了，声音很清楚！", answer: "B", explain: "Bổ ngữ khả năng: 听得见 (nghe thấy)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：为了搬到离公司近一点儿的地方，你们找到新房子了吗？ 男：找到了，下个周末我们就搬家。 问：他们为什么要搬家？", options: ["A. 为了住得离公司近一点儿", "B. 旧房子太贵了", "C. 为了养小狗"], answer: "A", explain: "Để ở gần công ty hơn (为了搬到离公司近一点儿的地方)." },
            { num: 12, audio: "男：这么多人一起打羽毛球，我怕自己打不好。 女：大家只是为了锻炼身体，打不好没关系。 问：女的是什么意思？", options: ["A. 打不好就别来了", "B. 主要是锻炼身体，打不好不用担心", "C. 必须参加比赛"], answer: "B", explain: "Chủ yếu là rèn luyện sức khỏe, đánh không tốt không sao." },
            { num: 13, audio: "女：昨天的足球比赛你们班赢了吗？ 男：赢了！最后五分钟我们踢进了一个球，得了三分。 问：他们班昨天足球比赛得了多少分？", options: ["A. 一分", "B. 两分", "C. 三分"], answer: "C", explain: "Ghi được 3 điểm (得了三分)." },
            { num: 14, audio: "男：你最近怎么每天晚上都去图书馆？ 女：为了准备下个月的汉语考试，我得好好复习。 问：女的最近去图书馆做什么？", options: ["A. 准备汉语考试", "B. 还校园卡", "C. 看体育比赛"], answer: "A", explain: "Để chuẩn bị cho kỳ thi tiếng Trung tháng sau." },
            { num: 15, audio: "女：妈妈越说他，他越不高兴，你别再批评他了。 男：好吧，让他自己安静一会儿。 问：男的应该怎么做？", options: ["A. 继续批评他", "B. 别再说了，让他安静一会儿", "C. 带他去球场"], answer: "B", explain: "Cấu trúc 越A越B: mẹ càng nói cậu ấy càng không vui." },
            { num: 16, audio: "男：黑板上的字太小了，我坐最后一排几乎看不见。 女：那你坐到前面来吧，第一排还有空座位。 问：男的为什么想坐到前面去？", options: ["A. 前面更凉快", "B. 坐后面看不见黑板上的字", "C. 想和老师聊天"], answer: "B", explain: "Bổ ngữ khả năng: 看不见 (không nhìn thấy chữ trên bảng)." },
            { num: 17, audio: "女：受李文的影响，陈天中也开始每天下午去体育馆锻炼了。 男：好朋友之间互相影响真好！ 问：陈天中是受到谁的影响开始锻炼的？", options: ["A. 白家月", "B. 李文", "C. 王老师"], answer: "B", explain: "Chịu ảnh hưởng từ Lý Văn (受李文的影响)." },
            { num: 18, audio: "男：你平时喜欢喝啤酒还是喝饮料？ 女：我几乎不喝啤酒，看比赛的时候一般只喝果汁或水。 问：女的看比赛时一般喝什么？", options: ["A. 啤酒", "B. 果汁或水", "C. 咖啡"], answer: "B", explain: "Hầu như không uống bia, chỉ uống nước ép hoặc nước lọc." },
            { num: 19, audio: "女：这件大衣三千多块钱，我这个月可买不起。 男：等下个月商场打折的时候再买吧。 问：女的为什么现在不买这件大衣？", options: ["A. 颜色不好看", "B. 太贵了，买不起", "C. 大小不合适"], answer: "B", explain: "Bổ ngữ khả năng: 买不起 (không mua nổi)." },
            { num: 20, audio: "男：我们越说，她越担心，还是先别告诉她这件事了。 女：好，等事情解决以后再说吧。 问：他们决定什么时候告诉她？", options: ["A. 马上告诉她", "B. 事情解决以后再说", "C. 永远不告诉她"], answer: "B", explain: "Càng nói cô ấy càng lo nên đợi giải quyết xong mới nói." }
        ],
        listeningP3: [
            { num: 21, audio: "女：大卫，听说你们学校下个星期要开运动会了，你报名参加了吗？ 男：报名了！我参加了400米短跑和篮球比赛。 女：太厉害了！你每天都去球场练习吗？ 男：是啊，为了在运动会上得到好成绩，我们几个男生每天下午都练两个小时。 问：大卫报名参加了哪两项比赛？", options: ["A. 网球和羽毛球", "B. 400米短跑和篮球", "C. 游泳和足球"], answer: "B", explain: "Đăng ký chạy 400m và bóng rổ (400米短跑和篮球比赛)." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：他们每天下午练习多长时间？", options: ["A. 一个小时", "B. 两个小时", "C. 三个小时"], answer: "B", explain: "Mỗi chiều luyện tập 2 tiếng (每天下午都练两个小时)." },
            { num: 23, audio: "男：家月，这本中文历史书你看得懂看不懂？ 女：里面有很多生词，我一个人几乎看不懂。 男：没关系，你买一本词典，不会的词查一下，越看就会越容易。 女：好主意，我今天下午就去书店买词典。 问：白家月一个人看得懂这本历史书吗？", options: ["A. 完全看得懂", "B. 几乎看不懂", "C. 已经看完了"], answer: "B", explain: "Nhiều từ mới nên hầu như không đọc hiểu (几乎看不懂)." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：男的建议白家月怎么办？", options: ["A. 别看这本书了", "B. 买本词典查生词", "C. 请老师帮忙读"], answer: "B", explain: "Mua cuốn từ điển để tra từ mới." },
            { num: 25, audio: "昨天晚上电视里直播了一场重要的足球比赛。李文和几个好朋友一起在家里边喝啤酒边看比赛。上半场两队都没有得分，大家越看越着急。到了下半场最后十分钟，主队终于踢进了一个球，赢得了比赛，大家高兴得跳了起来！ 问：上半场足球比赛的得分情况怎么样？", options: ["A. 两队都没有得分", "B. 主队得了三分", "C. 客队赢了"], answer: "A", explain: "Hiệp 1 cả hai đội đều chưa ghi bàn (两队都没有得分)." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：主队是什么时候踢进球的？", options: ["A. 比赛刚开始时", "B. 下半场最后十分钟", "C. 上半场结束前"], answer: "B", explain: "10 phút cuối hiệp 2 (下半场最后十分钟)." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：看到进球后，李文和朋友们怎么样？", options: ["A. 越看越着急", "B. 高兴得跳了起来", "C. 关掉电视睡觉了"], answer: "B", explain: "Vui mừng nhảy cẫng lên (高兴得跳了起来)." },
            { num: 28, audio: "学习汉语跟练习体育运动其实有很多相似的地方。刚开始学说汉语或者打网球的时候，我们可能会觉得很难，说不流利、接不住球。但是千万不要紧张，也不要怕出错。只要你每天坚持练习，就会发现汉语越说越好，球也越打越好。 问：刚开始学说汉语或打网球时，人们常遇到什么问题？", options: ["A. 说不流利、接不住球", "B. 找不到老师", "C. 没有时间睡觉"], answer: "A", explain: "Nói chưa lưu loát, không đỡ được bóng." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：说话人建议我们遇到困难时应该怎么做？", options: ["A. 马上放弃", "B. 不要紧张，每天坚持练习", "C. 只看书不练习"], answer: "B", explain: "Đừng căng thẳng, hãy kiên trì luyện tập mỗi ngày." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：这段话主要想告诉我们什么？", options: ["A. 学汉语 và 运动都需要坚持练习", "B. 打网球比学汉语难", "C. 体育比赛非常重要"], answer: "A", explain: "Học tiếng Trung và tập thể thao đều cần kiên trì luyện tập." }
        ],
        readingP1A: {
            pool: [
                "A. 放心吧，我每天都在练习，一定学得会。",
                "B. 是啊，受天气的影响，今天的比赛要推迟了。",
                "C. 别着急，还有十五分钟，一定能得分的。",
                "D. 只是我的业余爱好，我不是专业运动员。",
                "E. 为了早点儿到北京，我买了明天早上的飞机票。"
            ],
            questions: [
                { num: 31, q: "你只有一个星期的时间，学得会游泳吗？", answer: "A", explain: "Yên tâm, ngày nào tôi cũng tập nên chắc chắn học được." },
                { num: 32, q: "外面的雨越下越大，足球比赛还能按时开始吗？", answer: "B", explain: "Chịu ảnh hưởng thời tiết nên trận đấu phải hoãn lại." },
                { num: 33, q: "球一直踢不进去，我真是越看越着急！", answer: "C", explain: "Đừng sốt ruột, còn 15 phút nữa chắc chắn ghi bàn." },
                { num: 34, q: "你网球打得这么好，是国家队的运动员吗？", answer: "D", explain: "Chỉ là sở thích nghiệp dư thôi." },
                { num: 35, q: "你明天怎么去北京参加会议？", answer: "E", explain: "Để đến Bắc Kinh sớm nên đã mua vé máy bay sáng mai." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 我也是，几乎每天都要练一个小时。",
                "B. 没关系，打不好也没关系，重在参与。",
                "C. 太多了，我今天晚上肯定做不完。",
                "D. 冰箱里还有几瓶啤酒，我再去拿两瓶。",
                "E. 越吃越胖，看来我得开始锻炼身体了。"
            ],
            questions: [
                { num: 36, q: "今天的作业多不多？十点以前做得完吗？", answer: "C", explain: "Nhiều quá, tối nay chắc chắn không làm xong." },
                { num: 37, q: "为了准备下个月的运动会，我最近天天去球场。", answer: "A", explain: "Tôi cũng vậy, hầu như ngày nào cũng tập 1 tiếng." },
                { num: 38, q: "你最近怎么胖了这么多？", answer: "E", explain: "Càng ăn càng béo, xem ra phải bắt đầu tập thể dục rồi." },
                { num: 39, q: "我好多年没打羽毛球了，怕在大家面前出丑。", answer: "B", explain: "Không sao, đánh không tốt cũng không sao, tham gia là chính." },
                { num: 40, q: "桌子上的饮料都喝完了，还有吗？", answer: "D", explain: "Trong tủ lạnh còn mấy chai bia, để tôi đi lấy." }
            ]
        },
        readingP2A: {
            pool: ["A. 为了", "B. 越", "C. 几乎", "D. 卡", "E. 男生"],
            questions: [
                { num: 41, q: "（ ）考上理想的大学，他每天都在图书馆认真复习。", answer: "A", explain: "Để thi đỗ đại học: 为了考上大学." },
                { num: 42, q: "天气（ ）来越冷了，出门记得多穿点儿衣服。", answer: "B", explain: "Càng ngày càng lạnh: 越来越冷." },
                { num: 43, q: "进学校图书馆借书的时候，必须带上自己的校园（ ）。", answer: "D", explain: "Thẻ sinh viên: 校园卡." },
                { num: 44, q: "我们班的（ ）都很喜欢踢足球和打篮球。", answer: "E", explain: "Các bạn nam: 男生." },
                { num: 45, q: "他来中国五年了，（ ）去过中国所有的主要城市。", answer: "C", explain: "Hầu như đã đi qua: 几乎去过." }
            ]
        },
        readingP2B: {
            pool: ["A. 练习", "B. 得分", "C. 比赛", "D. 只是", "E. 体育"],
            questions: [
                { num: 46, q: "A: 你平时喜欢看什么电视节目？<br>B: 我最喜欢看（ ）节目，特别是足球和网球。", answer: "E", explain: "Chương trình thể thao: 体育节目." },
                { num: 47, q: "A: 昨天的篮球（ ）最后谁赢了？<br>B: 我们班赢了，最后以85比80拿到了第一名。", answer: "C", explain: "Trận đấu bóng rổ: 篮球比赛." },
                { num: 48, q: "A: 我总是接不住别人打过来的网球，怎么办？<br>B: 别着急，多（ ）一段时间就能接住了。", answer: "A", explain: "Luyện tập nhiều: 多练习." },
                { num: 49, q: "A: 上半场两队踢得怎么样？<br>B: 两队防守都很好，上半场谁也没有（ ）。", answer: "B", explain: "Chưa đội nào ghi điểm: 谁也没有得分." },
                { num: 50, q: "A: 你参加运动会是为了拿金牌吗？<br>B: 不是，我（ ）想锻炼一下自己，认识更多朋友。", answer: "D", explain: "Chỉ là muốn rèn luyện bản thân: 只是想锻炼一下." }
            ]
        },
        readingP3: [
            { num: 51, text: "昨天李文忘了还白家月的校园卡，今天白家月给他打电话，李文正在球场打球，接了电话就立刻跑去图书馆门口把卡还给了她。", q: "李文是在哪儿把校园卡还给白家月的？", options: ["A. 球场", "B. 图书馆门口", "C. 教室里"], answer: "B", explain: "Trả thẻ ở cổng thư viện (图书馆门口)." },
            { num: 52, text: "这本英文书虽然很厚，但是里面用的词都很简单，我几乎都看得懂，所以越看越有意思，一个周末就看了一大半。", q: "说话人觉得这本英文书怎么样？", options: ["A. 太难了看不懂", "B. 词很简单，越看越有意思", "C. 一点儿也不好看"], answer: "B", explain: "Từ ngữ đơn giản, đọc hiểu hầu hết và càng đọc càng hay." },
            { num: 53, text: "因为几个主要的老球员生病没能参加今天的比赛，新球员第一次上场太紧张了，结果上半场一个球也没踢进去，教练越看越着急。", q: "教练为什么越看越着急？", options: ["A. 新球员太紧张，上半场没得分", "B. 天气突然下雨了", "C. 老球员不想上场"], answer: "A", explain: "Cầu thủ mới căng thẳng nên hiệp 1 không ghi được bàn nào." },
            { num: 54, text: "为了准备下个月的全国大学生网球比赛，白家月每天早上六点就起床去球场练球。她说虽然每天都很累，但是看到自己的水平越来越高，心里开心极了。", q: "白家月每天早上六点起床去做什么？", options: ["A. 去图书馆看书", "B. 去球场练网球", "C. 去体育馆游泳"], answer: "B", explain: "Đi ra sân tập quần vợt (去球场练球)." },
            { num: 55, text: "受到哥哥的影响，弟弟从小就特别喜欢踢足球。现在哥哥上大学了，弟弟也成了学校足球队的主要运动员，经常代表学校参加各种比赛。", q: "关于弟弟，可以知道什么？", options: ["A. 不喜欢运动", "B. 受哥哥影响喜欢踢足球，现在是校队主力", "C. 已经上大学了"], answer: "B", explain: "Chịu ảnh hưởng từ anh trai nên thích đá bóng và là cầu thủ chủ chốt đội trường." },
            { num: 56, text: "今天晚上的作业太多了，又是写汉字又是准备明天的演讲稿，我到晚上十二点肯定做不完。看来明天早上我得早点儿起床继续写了。", q: "说话人今天晚上做得完作业吗？", options: ["A. 做得完", "B. 做不完", "C. 没有作业"], answer: "B", explain: "Bổ ngữ khả năng: 肯定做不完 (chắc chắn không làm xong)." },
            { num: 57, text: "现代奥运会每四年举办一次，是世界上影响最大的体育比赛。每次奥运会，各国的优秀运动员都会聚在一起参加比赛。对运动员来说，参加奥运会不仅是为了得到好成绩，更重要的是通过体育比赛让世界各国人民互相了解、增进友谊。", q: "现代奥运会多长时间举办一次？", options: ["A. 每年一次", "B. 每两年一次", "C. 每四年一次"], answer: "C", explain: "Tổ chức 4 năm một lần (每四年举办一次)." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "根据这段话，参加奥运会除了得到好成绩，还有什么重要意义？", options: ["A. 可以免费旅游", "B. 让各国人民互相了解、增进友谊", "C. 可以买很多东西"], answer: "B", explain: "Giúp nhân dân các nước hiểu nhau hơn và tăng cường tình hữu nghị." },
            { num: 59, text: "很多人觉得自己没有运动天赋，打不好球就不敢去球场。其实，大家平时一起打羽毛球、打篮球，主要只是为了锻炼身体和放松心情，并不是为了参加专业比赛。所以，打不好没关系，只要你愿意走上球场，就已经很棒了。", q: "平时大家一起打球主要是为了什么？", options: ["A. 锻炼身体和放松心情", "B. 赚很多钱", "C. 成为奥运会运动员"], answer: "A", explain: "Chủ yếu để rèn luyện sức khỏe và thư giãn tinh thần." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "说话人对“打不好球”的态度是什么？", options: ["A. 打不好就别去球场", "B. 打不好没关系，愿意运动就很棒", "C. 必须每天练十个小时"], answer: "B", explain: "Đánh không tốt không sao, sẵn sàng ra sân vận động là tuyệt rồi." }
        ],
        writingP1: [
            { num: 61, before: "我们班很多男（", py: "shēng", after: "）都报名参加了学校运动会。", answer: "生", explain: "男生 (nánshēng)." },
            { num: 62, before: "她已经（", py: "jī", after: "）乎忘了怎么打羽毛球了。", answer: "几", explain: "几乎 (jīhū)." },
            { num: 63, before: "大家一起打球（", py: "zhǐ", after: "）是为了锻炼身体。", answer: "只", explain: "只是 (zhǐshì)." },
            { num: 64, before: "今天怎么（", py: "huí", after: "）事？球总是踢不进去！", answer: "回", explain: "回事 (huíshì)." },
            { num: 65, before: "他在1932年参加了100米短跑比（", py: "sài", after: "）。", answer: "赛", explain: "比赛 (bǐsài)." }
        ],
        writingP2: [
            { num: 66, word: "为了", py: "wèile", icon: "mock3_9_13", sample: "为了早点儿到上海，他们决定坐高铁去。" },
            { num: 67, word: "做不完", py: "zuòbuwán", icon: "mock3_9_16", sample: "今天的作业太多了，我晚上肯定做不完。" },
            { num: 68, word: "越……越……", py: "yuè...yuè...", icon: "mock3_9_14", sample: "外面的雨越下越大，我们还是别出门了。" },
            { num: 69, word: "成绩", py: "chéngjì", icon: "mock3_9_18", sample: "运动员们为了得到好成绩，每天都在努力练习。" },
            { num: 70, word: "运动会", py: "yùndònghuì", icon: "mock3_9_20", sample: "学校运动会上，同学们都在为短跑运动员加油。" }
        ]
    }
];