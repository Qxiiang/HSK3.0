// ============================================================================
// DỮ LIỆU ĐỀ THI MÔ PHỎNG HSK 3 - QUYỂN 3 BÀI 18 (3_18)
// Đường dẫn: data/mock_3_18.js
// ============================================================================

window.HSK_MOCK_EXAMS = window.HSK_MOCK_EXAMS || {};

window.HSK_MOCK_EXAMS["3_18"] = [
    {
        id: "exam_3_18_1",
        title: "Đề số 01: 我学会了包饺子 (Chuẩn HSK 3 - 70 câu)",
        desc: "Kiểm tra từ vựng & ngữ pháp Bài 18: 概数表达法, “刚才”与“刚刚”, 条件复句“只要……，就……”, 固定格式“从……起”",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_18_1", caption: "过春节包饺子" },
                { label: "B", icon: "mock3_18_2", caption: "看春节联欢晚会" },
                { label: "C", icon: "mock3_18_3", caption: "放七八天假" },
                { label: "D", icon: "mock3_18_4", caption: "给叔叔阿姨拜年" },
                { label: "E", icon: "mock3_18_5", caption: "喝饮料和矿泉水" }
            ],
            questions: [
                { num: 1, audio: "男：你们家过春节的时候会做什么？ 女：我们家会一边包饺子，一边聊天儿，特别热闹。", answer: "A", explain: "Từ khóa: 过春节包饺子 (gói sủi cảo đón Tết)." },
                { num: 2, audio: "女：除夕晚上你们一般几点睡觉？ 男：我们看春节联欢晚会，一直到十二点以后才睡觉。", answer: "B", explain: "Từ khóa: 看春节联欢晚会 (xem Gala Chào Xuân)." },
                { num: 3, audio: "男：春节大概放几天假？ 女：大概放七八天假，大家可以回家跟家人团聚。", answer: "C", explain: "Từ khóa: 大概放七八天假 (nghỉ khoảng 7-8 ngày)." },
                { num: 4, audio: "女：家月，这是我准备的礼物，祝张阿姨和李叔叔过年好！ 男：谢谢你，快请进。", answer: "D", explain: "Từ khóa: 过年好 / 送礼物 (chúc Tết / tặng quà)." },
                { num: 5, audio: "男：桌上有饮料，还有矿泉水，你想喝什么就自己拿。 女：谢谢阿姨，我喝一瓶矿泉水。", answer: "E", explain: "Từ khóa: 饮料和矿泉水 (đồ uống và nước khoáng)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_18_6", caption: "刚学会包饺子" },
                { label: "B", icon: "mock3_18_7", caption: "从机场出发留学" },
                { label: "C", icon: "mock3_18_8", caption: "跟家人视频聊天" },
                { label: "D", icon: "mock3_18_9", caption: "出生时的照片" },
                { label: "E", icon: "mock3_18_10", caption: "努力实现目标" }
            ],
            questions: [
                { num: 6, audio: "男：饺子很快就包好了，你先坐着看会儿电视吧。 女：我刚刚看视频学会了包饺子，我跟你们一起包吧。", answer: "A", explain: "Từ khóa: 刚刚学会包饺子 (vừa mới học được cách gói sủi cảo)." },
                { num: 7, audio: "女：这张照片是李文出国前照的吗？ 男：对，这是他从北京出发时，我们在机场照的。", answer: "B", explain: "Từ khóa: 从北京出发 / 机场照的 (xuất phát từ Bắc Kinh / chụp ở sân bay)." },
                { num: 8, audio: "男：李文刚离开家时，你是不是很想他？ 女：是啊，我只要几天不跟他视频，就很想他。", answer: "C", explain: "Từ khóa: 几天不跟他视频，就很想他 (mấy ngày không gọi video là nhớ)." },
                { num: 9, audio: "女：这是李文小时候的照片吗？ 男：对，这是他刚出生时照的，还讲了很多他过去的故事。", answer: "D", explain: "Từ khóa: 出生时的照片 (ảnh lúc mới sinh)." },
                { num: 10, audio: "男：李文从高中起就努力学习，最后得到了出国留学的机会。 女：只要一直坚持，就能完成自己的目标。", answer: "E", explain: "Từ khóa: 努力学习 / 完成目标 (chăm chỉ học / hoàn thành mục tiêu)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：在中国，你们一般怎样过春节？ 男：春节是中国最重要的节日，我们一般会回家，跟家人一起过。 问：中国人一般怎么过春节？", options: ["A. 跟家人一起过", "B. 一个人去旅游", "C. 在学校上课"], answer: "A", explain: "Thường về nhà đón Tết cùng gia đình (跟家人一起过)." },
            { num: 12, audio: "男：你们家过春节的时候会一起做什么？ 女：我们会一边包饺子，一边看春节联欢晚会，一直到十二点以后才睡觉。 问：女的家过春节时什么时候才睡觉？", options: ["A. 九点以前", "B. 十点半", "C. 十二点以后"], answer: "C", explain: "Đến sau 12 giờ đêm mới đi ngủ (一直到十二点以后才睡觉)." },
            { num: 13, audio: "女：听起来很有意思。春节放几天假？ 男：大概七八天。 问：春节大概放几天假？", options: ["A. 三四天", "B. 七八天", "C. 十多天"], answer: "B", explain: "Số ước lượng: 大概七八天 (khoảng 7-8 ngày)." },
            { num: 14, audio: "男：家月，这是我准备的礼物，请收下。 女：谢谢家月，你太客气了！ 问：男的给了女的什么？", options: ["A. 矿泉水", "B. 礼物", "C. 照片"], answer: "B", explain: "Tặng quà cho dì/cô (这是我准备的礼物)." },
            { num: 15, audio: "女：你先坐着看会儿电视，饺子很快就包好了。 男：我刚刚看视频学会了包饺子，我跟你们一起包吧。 问：男的怎么学会包饺子的？", options: ["A. 刚刚看视频学会的", "B. 妈妈教他的", "C. 在饭店学的"], answer: "A", explain: "Vừa xem video đã học được (刚刚看视频学会了包饺子)." },
            { num: 16, audio: "男：这张照片是李文出国前照的吗？ 女：对，这是他从北京出发时，我们全家在机场照的。 问：这张照片是在哪儿照的？", options: ["A. 在家里", "B. 在机场", "C. 在学校"], answer: "B", explain: "Chụp ở sân bay khi xuất phát từ Bắc Kinh (在机场照的)." },
            { num: 17, audio: "女：那是三四年前的事了吧？ 男：是啊，时间过得真快，好像是不久前发生的一样。 问：女的觉得时间怎么样？", options: ["A. 过得真快", "B. 过得很慢", "C. 才过去几天"], answer: "A", explain: "Thời gian trôi thật nhanh (时间过得真快)." },
            { num: 18, audio: "男：李文什么时候毕业？ 女：还有最后一个学期就要毕业了，他很快就会回来了。 问：李文还有多久毕业？", options: ["A. 已经毕业了", "B. 还有最后一个学期", "C. 还要三年"], answer: "B", explain: "Còn học kỳ cuối cùng là tốt nghiệp (还有最后一个学期就要毕业了)." },
            { num: 19, audio: "女：这次来中国，你最高兴的事是什么？ 男：我最高兴的是认识了李文的父母，还听到了很多他过去的故事。 问：男的最高兴的事是什么？", options: ["A. 认识了李文的父母", "B. 买到了新手机", "C. 去了很多旅游景点"], answer: "A", explain: "Vui nhất là làm quen với bố mẹ Lý Văn (认识了李文的父母)." },
            { num: 20, audio: "男：在李文身上，你懂得了什么？ 女：我懂得了，只要一直坚持，就能完成自己的目标。 问：女的懂得了什么道理？", options: ["A. 只要一直坚持，就能完成目标", "B. 只有出国才能成功", "C. 过节不能睡觉"], answer: "A", explain: "Cấu trúc “只要……，就……”: chỉ cần kiên trì sẽ hoàn thành mục tiêu." }
        ],
        listeningP3: [
            { num: 21, audio: "在飞机上，白家月和李文在聊天儿。白家月说自己可以在中国过年，真开心。李文说第一次请外国朋友来家里过春节，他也很高兴。白家月问中国人怎样过节，李文说春节是中国最重要的节日，一般会回家跟家人一起过，还会一边包饺子一边看春节联欢晚会，一直到十二点以后才睡觉，大概放七八天假。 问：白家月为什么很开心？", options: ["A. 可以在中国过春节", "B. 买到了便宜机票", "C. 学会了开飞机"], answer: "A", explain: "Có thể đón Tết ở Trung Quốc (可以在中国过年)." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：李文家过春节的时候会做什么？", options: ["A. 出去旅游", "B. 一边包饺子一边看春节联欢晚会", "C. 去图书馆学习"], answer: "B", explain: "Vừa gói sủi cảo vừa xem Gala Chào Xuân (一边包饺子，一边看春节联欢晚会)." },
            { num: 23, audio: "在李文家，白家月给张阿姨和李叔叔拜年，送了礼物。张阿姨说谢谢家月，让她先坐着看会儿电视，饺子很快就包好了，桌上有饮料和矿泉水。白家月说自己刚刚看视频学会了包饺子，想跟他们一起包。 问：白家月去李文家做什么？", options: ["A. 拜年、送礼物、一起过年", "B. 借书", "C. 帮忙打扫卫生"], answer: "A", explain: "Chúc Tết, tặng quà và đón năm mới cùng (拜年 / 礼物)." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：张阿姨让白家月喝什么？", options: ["A. 咖啡和茶", "B. 饮料和矿泉水", "C. 牛奶"], answer: "B", explain: "Đồ uống và nước khoáng trên bàn (饮料，还有矿泉水)." },
            { num: 25, audio: "李文妈妈给白家月看了一张全家在机场照的照片，那是李文三四年前从北京出发去留学时照的。李文妈妈说时间过得真快，好像是不久前发生的一样。她还说李文刚离开家时很不习惯，只要几天不跟李文视频就很想他，现在还有最后一个学期就要毕业了。 问：这张全家照是什么时候照的？", options: ["A. 李文三四年前从北京出发留学时", "B. 昨天晚上", "C. 李文出生那天"], answer: "A", explain: "Chụp cách đây 3-4 năm khi Lý Văn xuất phát từ Bắc Kinh đi du học." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：李文刚离开家时，李文妈妈怎么样？", options: ["A. 很不习惯，几天不视频就很想他", "B. 一点儿也不想他", "C. 一起去国外了"], answer: "A", explain: "Rất không quen, mấy ngày không gọi video là rất nhớ." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：李文很快就能回来了，因为他怎么样？", options: ["A. 还有最后一个学期就要毕业了", "B. 买好了明天的机票", "C. 不想留学了"], answer: "A", explain: "Còn học kỳ cuối cùng là tốt nghiệp (还有最后一个学期就要毕业了)." },
            { num: 28, audio: "白家月在日记里写到，这次来中国最高兴的是认识了李文的父母。他们看了李文出生时的照片，还讲了很多他过去的故事。李文高中时想学医，从那时起就努力学习，高三成绩特别好，得到了出国留学的机会。白家月觉得只要一直坚持，就能完成目标，相信李文以后会发展得更好。 问：李文是从什么时候起努力学习想学医的？", options: ["A. 高中的时候", "B. 大学毕业以后", "C. 昨天"], answer: "A", explain: "Bắt đầu từ thời cấp 3 khi muốn học y (李文高中的时候想学医，从那时起就努力学习)." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：李文高三时为什么得到出国留学的机会？", options: ["A. 因为成绩特别好", "B. 因为会包饺子", "C. 因为住在机场附近"], answer: "A", explain: "Vì thành tích đặc biệt tốt (因为成绩特别好)." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：白家月相信李文以后会怎么样？", options: ["A. 发展得更好", "B. 放弃学医", "C. 回老家种地"], answer: "A", explain: "Tin rằng sau này sẽ phát triển tốt hơn (以后一定会发展得更好)." }
        ],
        readingP1A: {
            pool: [
                "A. 我们一般会回家，跟家人一起过。",
                "B. 大概放七八天假。",
                "C. 我刚刚看视频学会了包饺子，我跟你们一起包吧。",
                "D. 桌上有饮料，还有矿泉水，你想喝什么就自己拿。",
                "E. 只要一直坚持，就能完成自己的目标。"
            ],
            questions: [
                { num: 31, q: "春节的时候，你们一般怎样过节？", answer: "A", explain: "Thường về nhà đón cùng gia đình." },
                { num: 32, q: "春节大概放几天假？", answer: "B", explain: "Nghỉ khoảng 7-8 ngày." },
                { num: 33, q: "你想喝点儿什么吗？", answer: "D", explain: "Trên bàn có đồ uống và nước khoáng." },
                { num: 34, q: "你先坐着看会儿电视，饺子很快就包好了。", answer: "C", explain: "Tớ vừa xem video học được cách gói sủi cảo, để tớ gói cùng." },
                { num: 35, q: "在李文身上，你学到了什么？", answer: "E", explain: "Chỉ cần luôn kiên trì là có thể hoàn thành mục tiêu." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 对，这是他从北京出发时，我们全家在机场照的。",
                "B. 是啊，时间过得真快，好像是不久前发生的一样。",
                "C. 我只要几天不跟他视频，就很想他。",
                "D. 还有最后一个学期就要毕业了，他很快就会回来了。",
                "E. 谢谢家月，你太客气了！"
            ],
            questions: [
                { num: 36, q: "这是我准备的小礼物，祝张阿姨过年好！", answer: "E", explain: "Cảm ơn Gia Nguyệt, khách sáo quá!" },
                { num: 37, q: "这张照片是李文出国前照的吗？", answer: "A", explain: "Đúng, chụp ở sân bay khi xuất phát từ Bắc Kinh." },
                { num: 38, q: "那是三四年前的事了吧？", answer: "B", explain: "Đúng vậy, thời gian trôi nhanh như mới xảy ra không lâu." },
                { num: 39, q: "李文刚离开家时，您一定特别想他吧？", answer: "C", explain: "Mấy ngày không gọi video là rất nhớ." },
                { num: 40, q: "李文什么时候能回来？", answer: "D", explain: "Còn học kỳ cuối cùng là tốt nghiệp, sẽ sớm về." }
            ]
        },
        readingP2A: {
            pool: ["A. 大概", "B. 刚刚", "C. 只要", "D. 毕业", "E. 完成"],
            questions: [
                { num: 41, q: "春节（ ）放七八天假。", answer: "A", explain: "Khoảng chừng: 大概." },
                { num: 42, q: "我（ ）看视频学会了包饺子。", answer: "B", explain: "Vừa mới: 刚刚." },
                { num: 43, q: "（ ）一直坚持，就能完成自己的目标。", answer: "C", explain: "Chỉ cần: 只要……，就……." },
                { num: 44, q: "还有最后一个学期就要（ ）了。", answer: "D", explain: "Tốt nghiệp: 毕业." },
                { num: 45, q: "努力坚持，就一定能（ ）自己的目标。", answer: "E", explain: "Hoàn thành mục tiêu: 完成目标." }
            ]
        },
        readingP2B: {
            pool: ["A. 过节", "B. 见面", "C. 出发", "D. 过去", "E. 发展"],
            questions: [
                { num: 46, q: "A: 春节的时候，你们一般怎么（ ）？<br>B: 我们一般会回家，跟家人一起过。", answer: "A", explain: "Đón lễ/Tết: 过节." },
                { num: 47, q: "A: 听李文说起你很多次了，今天终于有机会（ ）了。<br>B: 很高兴见到叔叔！", answer: "B", explain: "Gặp mặt: 见面." },
                { num: 48, q: "A: 这张照片是什么时候照的？<br>B: 这是他从北京（ ）去留学时照的。", answer: "C", explain: "Xuất phát: 出发." },
                { num: 49, q: "A: 李文的父母给你讲了什么？<br>B: 讲了很多他（ ）的故事。", answer: "D", explain: "Quá khứ: 过去的故事." },
                { num: 50, q: "A: 你觉得李文以后会怎么样？<br>B: 我相信他以后一定会（ ）得更好。", answer: "E", explain: "Phát triển: 发展得更好." }
            ]
        },
        readingP3: [
            { num: 51, text: "春节是中国最重要的传统节日。过春节的时候，人们一般会回家跟家人一起过，还会一边包饺子一边看春节联欢晚会，一直到十二点以后才睡觉。", q: "春节是中国什么样子的节日？", options: ["A. 最重要的传统节日", "B. 只有小孩儿过的节", "C. 只有夏天才有的节"], answer: "A", explain: "Lễ hội truyền thống quan trọng nhất của Trung Quốc." },
            { num: 52, text: "白家月去李文家拜年，送了礼物。张阿姨让她喝点儿饮料或矿泉水，还说饺子很快就包好了。", q: "白家月去李文家做了什么？", options: ["A. 拜年、送礼物", "B. 借钱", "C. 买房子"], answer: "A", explain: "Chúc Tết và tặng quà (拜年，送了礼物)." },
            { num: 53, text: "白家月说自己刚刚看视频学会了包饺子，想跟李文的家人一起包饺子。", q: "白家月是怎么学会包饺子的？", options: ["A. 刚刚看视频学会的", "B. 在学校学的", "C. 天生就会"], answer: "A", explain: "Vừa xem video đã học được (刚刚看视频学会了包饺子)." },
            { num: 54, text: "这是李文三四年前从北京出发去留学时，全家人一起在机场照的照片。时间过得真快，好像是不久前发生的一样。", q: "照片中的李文要去哪儿？", options: ["A. 出国留学", "B. 去旅游", "C. 去上班"], answer: "A", explain: "Đi du học nước ngoài (出国去留学)." },
            { num: 55, text: "李文刚离开家时，妈妈很不习惯，只要几天不跟李文视频，就会很想他。", q: "李文刚离开家时，妈妈有什么感受？", options: ["A. 很不习惯，几天不视频就很想他", "B. 特别开心", "C. 忘了他"], answer: "A", explain: "Rất không quen, mấy ngày không video là nhớ." },
            { num: 56, text: "李文还有最后一个学期就要毕业了，妈妈说他很快就会回来了。", q: "李文什么时候能回来？", options: ["A. 最后一个学期毕业后很快回来", "B. 还要好几年", "C. 不回来了"], answer: "A", explain: "Còn học kỳ cuối là tốt nghiệp nên sẽ sớm về." },
            { num: 57, text: "李文高中的时候想学医，从那时起他就努力学习。到了高三，因为成绩特别好，他得到了出国留学的机会。白家月在日记里写道，在李文身上她懂得了：只要一直坚持，就能完成自己的目标。", q: "李文什么时候开始努力学习想学医？", options: ["A. 高中的时候", "B. 刚出生时", "C. 工作以后"], answer: "A", explain: "Bắt đầu từ thời cấp 3 (高中的时候)." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "白家月从李文身上懂得了什么？", options: ["A. 只要一直坚持，就能完成目标", "B. 只有去大城市才能学医", "C. 过年要熬夜"], answer: "A", explain: "Chỉ cần kiên trì mãi sẽ hoàn thành mục tiêu." },
            { num: 59, text: "在学习和生活中，每个人都有自己的目标。有的人刚开始觉得很难，就想放弃；其实，只要制定好目标并坚持努力，遇到困难不害怕，慢慢就能看到自己的进步和发展。", q: "面对困难和目标，说话人认为应该怎么做？", options: ["A. 制定目标并坚持努力，不轻易放弃", "B. 觉得难就放弃", "C. 不定任何目标"], answer: "A", explain: "Đặt mục tiêu và kiên trì nỗ lực, không bỏ cuộc." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "这段话主要想告诉我们什么？", options: ["A. 坚持努力就能看到进步和发展", "B. 饺子很好吃", "C. 机场人很多"], answer: "A", explain: "Kiên trì nỗ lực sẽ thấy được tiến bộ và phát triển." }
        ],
        writingP1: [
            { num: 61, before: "春节的时候，我们一般会回家跟家人一起过（", py: "jié", after: "）。", answer: "节", explain: "过节 (guòjié)." },
            { num: 62, before: "桌上有饮料，还有矿（", py: "quán", after: "）水。", answer: "泉", explain: "矿泉水 (kuàngquánshuǐ)." },
            { num: 63, before: "我（", py: "gāng", after: "）刚看视频学会了包饺子。", answer: "刚", explain: "刚刚 (gānggāng)." },
            { num: 64, before: "只要一直坚（", py: "chí", after: "），就能完成目标。", answer: "持", explain: "坚持 (jiānchí)." },
            { num: 65, before: "相信他以后一定会发（", py: "zhǎn", after: "）得更好。", answer: "展", explain: "发展 (fāzhǎn)." }
        ],
        writingP2: [
            { num: 66, word: "春节", py: "Chūnjié", icon: "mock3_18_1", sample: "春节的时候，我们家会一起包饺子、过年。" },
            { num: 67, word: "大概", py: "dàgài", icon: "mock3_18_3", sample: "春节大概放七八天假。" },
            { num: 68, word: "刚刚", py: "gānggāng", icon: "mock3_18_6", sample: "我刚刚看视频学会了包饺子。" },
            { num: 69, word: "出发", py: "chūfā", icon: "mock3_18_7", sample: "这是他从北京出发去留学时照的照片。" },
            { num: 70, word: "目标", py: "mùbiāo", icon: "mock3_18_10", sample: "只要一直坚持，就能完成自己的目标。" }
        ]
    },
    {
        id: "exam_3_18_2",
        title: "Đề số 02: 我学会了包饺子 (Luyện tập mở rộng - 70 câu)",
        desc: "Đề luyện tập tổng hợp củng cố số ước lượng, 刚才/刚刚, 只要……就…… và 从……起 Bài 18.",
        listeningP1A: {
            pictures: [
                { label: "A", icon: "mock3_18_11", caption: "来了五六个学生" },
                { label: "B", icon: "mock3_18_12", caption: "三四年前的照片" },
                { label: "C", icon: "mock3_18_13", caption: "刚才接电话" },
                { label: "D", icon: "mock3_18_14", caption: "刚来北京两个月" },
                { label: "E", icon: "mock3_18_15", caption: "每天锻炼二三十分钟" }
            ],
            questions: [
                { num: 1, audio: "男：今天下午来参加活动的同学多吗？ 女：不多，教室里来了五六个学生。", answer: "A", explain: "Số ước lượng: 五六个学生 (5-6 học sinh)." },
                { num: 2, audio: "女：这张老照片是什么时候照的？ 男：这些照片是三四年前照的吧，那时候我们还在读大学。", answer: "B", explain: "Số ước lượng: 三四年前 (3-4 năm trước)." },
                { num: 3, audio: "男：刚才谁给你打的电话？ 女：刚才的电话是我妈妈打来的，问我什么时候回家。", answer: "C", explain: "Từ khóa: 刚才的电话 (cuộc điện thoại lúc nãy)." },
                { num: 4, audio: "女：你的汉语说得越来越流利了，来中国很久了吧？ 男：没有，我刚刚来北京两个月。", answer: "D", explain: "Từ khóa: 刚刚来北京两个月 (vừa mới đến Bắc Kinh 2 tháng)." },
                { num: 5, audio: "男：你每天都去操场跑步吗？ 女：是的，我每天都锻炼二三十分钟，身体好多了。", answer: "E", explain: "Số ước lượng: 二三十分钟 (20-30 phút)." }
            ]
        },
        listeningP1B: {
            pictures: [
                { label: "A", icon: "mock3_18_16", caption: "只要不下雨就散步" },
                { label: "B", icon: "mock3_18_17", caption: "从那天起成好朋友" },
                { label: "C", icon: "mock3_18_18", caption: "过去的事情" },
                { label: "D", icon: "mock3_18_19", caption: "懂得尊重别人" },
                { label: "E", icon: "mock3_18_20", caption: "按时完成作业" }
            ],
            questions: [
                { num: 6, audio: "男：今天晚饭后我们去公园散步吧？ 女：只要不下雨，我们就去公园散步。", answer: "A", explain: "Từ khóa: 只要不下雨，我们就去公园散步." },
                { num: 7, audio: "女：你们俩是什么时候认识的？ 男：从那天起，我们就变成了好朋友，一直联系到现在。", answer: "B", explain: "Từ khóa: 从那天起，我们就变成了好朋友." },
                { num: 8, audio: "男：别再想以前不高兴的事了。 女：对，过去的事情就让它过去吧，向前看。", answer: "C", explain: "Từ khóa: 过去的事情 (chuyện quá khứ)." },
                { num: 9, audio: "女：小王为什么这么受大家喜欢？ 男：因为他很懂得尊重别人的选择和想法。", answer: "D", explain: "Từ khóa: 懂得尊重别人 (biết tôn trọng người khác)." },
                { num: 10, audio: "男：今天的汉语练习你做完了吗？ 女：做完了，我每天都按时完成学习任务。", answer: "E", explain: "Từ khóa: 按时完成任务 (hoàn thành nhiệm vụ đúng giờ)." }
            ]
        },
        listeningP2: [
            { num: 11, audio: "女：你们国家新年一般放几天假？ 男：一般放五六天假，有的地方放一个星期。 问：他们国家新年一般放几天假？", options: ["A. 五六天", "B. 一两天", "C. 半个月"], answer: "A", explain: "Số ước lượng: 五六天 (5-6 ngày)." },
            { num: 12, audio: "男：请你再说一遍刚才的问题，我没听清楚。 女：好的，我问你今年春节打算去哪儿？ 问：男的让女的再说什么？", options: ["A. 刚才的问题", "B. 明天的天气", "C. 昨天的电影"], answer: "A", explain: "Hỏi lại câu hỏi lúc nãy (刚才的问题)." },
            { num: 13, audio: "女：你不是刚刚开始学习中文吗？怎么写得这么好？ 男：我不是刚刚开始学习的，我已经学了一年多了。 问：男的学中文多久了？", options: ["A. 刚刚开始", "B. 已经学了一年多", "C. 还没开始"], answer: "B", explain: "Đã học hơn 1 năm (已经学了一年多了)." },
            { num: 14, audio: "男：你对大家都这么好啊？ 女：我相信只要我对别人好，别人也会对我好。 问：女的相信什么？", options: ["A. 只要我对别人好，别人也会对我好", "B. 别人不会帮忙", "C. 过节不用送礼"], answer: "A", explain: "Cấu trúc “只要……，就……”. " },
            { num: 15, audio: "女：张阿姨，谢谢您做了这么多菜，一定累得很。 男：不累，只要你们吃得开心，我就不觉得累。 问：为什么张阿姨不觉得累？", options: ["A. 只要大家吃得开心", "B. 菜很少", "C. 有人帮忙洗碗"], answer: "A", explain: "Chỉ cần mọi người ăn vui vẻ là không thấy mệt." },
            { num: 16, audio: "男：从搬到北京起，我的生活发生了很大的变化。 女：是啊，大城市的机会更多。 问：男的什么时候开始生活发生变化？", options: ["A. 从搬到北京起", "B. 大学毕业后", "C. 昨天晚上"], answer: "A", explain: "Bắt đầu từ khi chuyển đến Bắc Kinh (从搬到北京起)." },
            { num: 17, audio: "女：你从什么时候起每天锻炼二三十分钟？ 男：从上个月起，我就坚持每天锻炼了。 问：男的每天锻炼多长时间？", options: ["A. 二三十分钟", "B. 五六个小时", "C. 十分钟"], answer: "A", explain: "20-30 phút mỗi ngày (每天锻炼二三十分钟)." },
            { num: 18, audio: "男：昨天下午你们班发生什么事了？ 女：我们班举行了一个春节联欢晚会，大家玩得很开心。 问：昨天下午发生了什么事？", options: ["A. 举行了春节联欢晚会", "B. 停电了", "C. 放假一个月"], answer: "A", explain: "Tổ chức Gala Chào Xuân (举行了一个春节联欢晚会)." },
            { num: 19, audio: "女：今年的目标你完成得怎么样？ 男：大部分都完成了，还剩一个小目标，这个学期一定完成。 问：女的今年的目标完成了吗？", options: ["A. 大部分完成了", "B. 一点儿没完成", "C. 放弃目标了"], answer: "A", explain: "Đã hoàn thành phần lớn (大部分都完成了)." },
            { num: 20, audio: "男：只要你坚持每天早睡，身体就一定会好起来。 女：好的，我今晚十一点就睡。 问：怎样身体才会好起来？", options: ["A. 只要坚持每天早睡", "B. 每天喝很多饮料", "C. 不吃晚饭"], answer: "A", explain: "Chỉ cần kiên trì ngủ sớm mỗi ngày." }
        ],
        listeningP3: [
            { num: 21, audio: "小美刚刚来中国两个月，这是她第一次在中国过春节。前几天，中国朋友邀请她去家里过节。小美准备了一份礼物，还提前查了怎么给长辈拜年。朋友的妈妈很热情，让她喝饮料或矿泉水，还教她包饺子。 问：小美来中国多久了？", options: ["A. 刚刚来两个月", "B. 已经住了五年", "C. 才来两天"], answer: "A", explain: "Vừa mới đến 2 tháng (刚刚来中国两个月)." },
            { num: 22, audio: "(Nghe lại đoạn 21-22) 问：朋友的妈妈怎么欢迎小美？", options: ["A. 很热情，让她喝水、教她包饺子", "B. 让她自己回酒店", "C. 没在家"], answer: "A", explain: "Rất nhiệt tình, mời uống nước và dạy gói sủi cảo." },
            { num: 23, audio: "大卫和李明是大学同学，三四年前他们一起去北京旅游，从那次起就成了好朋友。后来大卫去国外留学，虽然相隔很远，但只要有空他们就会视频聊天，分享各自的生活和学习情况。 问：大卫和李明是怎么成为好朋友的？", options: ["A. 三四年前一起去北京旅游，从那次起成了好朋友", "B. 在同一个公司工作", "C. 住在同一个小区"], answer: "A", explain: "Cùng đi du lịch Bắc Kinh 3-4 năm trước và làm bạn từ lúc đó." },
            { num: 24, audio: "(Nghe lại đoạn 23-24) 问：大卫出国后，他们怎么联系？", options: ["A. 只要有空就视频聊天", "B. 从不联系", "C. 只写信"], answer: "A", explain: "Chỉ cần rảnh là gọi video trò chuyện." },
            { num: 25, audio: "刚才上课时，老师问了一个关于春节习俗的问题。张华举手回答得很好，同学们都为他鼓掌。下课后，张华说自己不是刚刚才开始了解中国文化的，从上个学期起他就一直很喜欢看这方面的书。 问：刚才上课时发生了什么事？", options: ["A. 张华回答了关于春节习俗的问题，大家鼓掌", "B. 下雨停课了", "C. 老师发了新书"], answer: "A", explain: "Trương Hoa trả lời câu hỏi về phong tục Tết và được vỗ tay." },
            { num: 26, audio: "(Nghe lại đoạn 25-27) 问：张华从什么时候起喜欢看中国文化方面的书？", options: ["A. 从上个学期起", "B. 昨天晚上", "C. 毕业以后"], answer: "A", explain: "Bắt đầu từ học kỳ trước (从上个学期起)." },
            { num: 27, audio: "(Nghe lại đoạn 25-27) 问：张华是刚刚才开始了解中国文化的吗？", options: ["A. 不是，他已经关注很久了", "B. 是，今天才开始", "C. 他不感兴趣"], answer: "A", explain: "Không phải, cậu ấy đã tìm hiểu từ lâu." },
            { num: 28, audio: "成长的过程中，我们都会经历过去，也会面向未来。过去的事情让我们学到了很多道理，懂得了珍惜和感恩。只要我们清楚自己的目标，从现在起认真去做、坚持不懈，就一定能完成目标，迎来更好的发展。 问：过去的事情能给我们带来什么？", options: ["A. 学到很多道理，懂得珍惜和感恩", "B. 只能让人难过", "C. 没有用处"], answer: "A", explain: "Học được nhiều đạo lý, biết trân trọng và biết ơn." },
            { num: 29, audio: "(Nghe lại đoạn 28-30) 问：说话人建议我们从什么时候起认真去做？", options: ["A. 从现在起", "B. 等以后再说", "C. 放假以后"], answer: "A", explain: "Bắt đầu nghiêm túc làm từ bây giờ (从现在起)." },
            { num: 30, audio: "(Nghe lại đoạn 28-30) 问：这段话主要想告诉我们什么？", options: ["A. 懂得过去，明确目标，从现在起坚持就能发展更好", "B. 每天只能睡两三个小时", "C. 不要定目标"], answer: "A", explain: "Trân trọng quá khứ, xác định mục tiêu và kiên trì từ bây giờ." }
        ],
        readingP1A: {
            pool: [
                "A. 教室里来了五六个学生。",
                "B. 刚才的电话是我妈妈打来的。",
                "C. 我刚刚来北京两个月。",
                "D. 只要不下雨，我们就去公园散步。",
                "E. 从那天起，我们就变成了好朋友。"
            ],
            questions: [
                { num: 31, q: "今天下午来上课的学生多吗？", answer: "A", explain: "Đến 5-6 học sinh." },
                { num: 32, q: "刚才谁给你打电话了？", answer: "B", explain: "Điện thoại lúc nãy là mẹ gọi." },
                { num: 33, q: "你来北京很久了吧？汉语说得这么好！", answer: "C", explain: "Tớ vừa mới đến Bắc Kinh 2 tháng." },
                { num: 34, q: "晚上我们去散步，好吗？", answer: "D", explain: "Chỉ cần không mưa thì mình đi dạo công viên." },
                { num: 35, q: "你们俩是什么时候成为好朋友的？", answer: "E", explain: "Bắt đầu từ ngày hôm đó bọn tớ thành bạn tốt." }
            ]
        },
        readingP1B: {
            pool: [
                "A. 过去的事情就让它过去吧。",
                "B. 每天锻炼二三十分钟。",
                "C. 我不是刚刚开始学习的，已经学了一年了。",
                "D. 只要你们吃得开心，我就不觉得累。",
                "E. 还有最后一个学期就要毕业了。"
            ],
            questions: [
                { num: 36, q: "你每天锻炼多长时间？", answer: "B", explain: "Tập thể dục 20-30 phút mỗi ngày." },
                { num: 37, q: "你不是刚刚开始学中文吗？", answer: "C", explain: "Tớ không phải mới bắt đầu học, đã học 1 năm rồi." },
                { num: 38, q: "张阿姨，做了这么多菜，您一定累了吧？", answer: "D", explain: "Chỉ cần các con ăn vui vẻ thì cô không thấy mệt." },
                { num: 39, q: "以前的事我还是觉得有点儿难过。", answer: "A", explain: "Chuyện quá khứ thì hãy để nó qua đi." },
                { num: 40, q: "李文什么时候毕业回来？", answer: "E", explain: "Còn học kỳ cuối cùng là tốt nghiệp." }
            ]
        },
        readingP2A: {
            pool: ["A. 刚才", "B. 刚刚", "C. 只要", "D. 从", "E. 过去"],
            questions: [
                { num: 41, q: "请你再说一遍（ ）的问题，我没听清楚。", answer: "A", explain: "Câu hỏi lúc nãy: 刚才的问题." },
                { num: 42, q: "他（ ）来北京两个月，还在熟悉环境。", answer: "B", explain: "Vừa mới đến: 刚刚来." },
                { num: 43, q: "（ ）坚持每天早睡，身体就一定会好起来。", answer: "C", explain: "Chỉ cần: 只要……，就……." },
                { num: 44, q: "（ ）搬到北京起，我的生活发生了很大变化。", answer: "D", explain: "Bắt đầu từ: 从……起." },
                { num: 45, q: "（ ）的事情就让它过去吧，我们要向前看。", answer: "E", explain: "Quá khứ: 过去的事情." }
            ]
        },
        readingP2B: {
            pool: ["A. 节日", "B. 照顾", "C. 懂得", "D. 坚持", "E. 目标"],
            questions: [
                { num: 46, q: "A: 春节是中国最重要的传统（ ）吗？<br>B: 是的，大家都很重视。", answer: "A", explain: "Ngày lễ/lễ hội: 传统节日." },
                { num: 47, q: "A: 自己在外国生活，要学会（ ）自己。<br>B: 好的，我会的。", answer: "B", explain: "Chăm sóc bản thân: 照顾自己." },
                { num: 48, q: "A: 经历了这么多事，他越来越（ ）珍惜生活了。<br>B: 是啊，他长大了。", answer: "C", explain: "Biết trân trọng: 懂得珍惜." },
                { num: 49, q: "A: 学外语怎么才能进步快？<br>B: 每天都要（ ）听、说、读、写。", answer: "D", explain: "Kiên trì: 坚持." },
                { num: 50, q: "A: 这个学期你的学习（ ）是什么？<br>B: 我想顺利通过HSK三级考试。", answer: "E", explain: "Mục tiêu học tập: 学习目标." }
            ]
        },
        readingP3: [
            { num: 51, text: "这些照片是三四年前照的吧？那时候我们还在学校里一起学习，时间过得真快。", q: "这些照片大概是什么时候照的？", options: ["A. 三四年前", "B. 昨天", "C. 十年前"], answer: "A", explain: "Khoảng 3-4 năm trước (三四年前)." },
            { num: 52, text: "我不是刚刚开始学习中文的，我已经学了一年多了，现在能听懂很多日常对话。", q: "说话人学中文多长时间了？", options: ["A. 一年多", "B. 刚刚开始", "C. 两个星期"], answer: "A", explain: "Đã học hơn 1 năm (已经学了一年多了)." },
            { num: 53, text: "从上个月起，小王每天都去公园锻炼二三十分钟，现在身体比以前好多了。", q: "小王从什么时候起每天锻炼？", options: ["A. 从上个月起", "B. 从明天起", "C. 去年"], answer: "A", explain: "Bắt đầu từ tháng trước (从上个月起)." },
            { num: 54, text: "只要不下雨，我们晚上就一起去公园散步；如果下雨，就在家看书或看电影。", q: "如果晚上不下雨，他们会做什么？", options: ["A. 一起去公园散步", "B. 在家看电影", "C. 去超市买东西"], answer: "A", explain: "Cùng đi dạo công viên (一起去公园散步)." },
            { num: 55, text: "在国外生活，刚开始可能会觉得不习惯，但只要慢慢适应，学会照顾自己，就会越来越好。", q: "在国外生活，怎样才能越来越好？", options: ["A. 慢慢适应，学会照顾自己", "B. 每天不出门", "C. 什么都不做"], answer: "A", explain: "Thích nghi dần và học cách tự chăm sóc bản thân." },
            { num: 56, text: "春节联欢晚会是很多中国人过年时喜欢看的节目，全家人坐在一起看，气氛非常热闹。", q: "春节联欢晚会有什么特点？", options: ["A. 全家人一起看，气氛很热闹", "B. 只有冬天早上播", "C. 只能在外面看"], answer: "A", explain: "Cả nhà cùng xem, không khí rất náo nhiệt." },
            { num: 57, text: "每个人都有自己的梦想和目标。有的人有了目标却不行动，结果什么也没完成；有的人虽然遇到困难，但只要坚持努力，一步一步往前走，最后总能实现目标，迎来新的发展。", q: "为什么有的人什么也没完成？", options: ["A. 有了目标却不行动", "B. 每天都在学习", "C. 得到了别人的帮助"], answer: "A", explain: "Có mục tiêu nhưng không hành động (有了目标却不行动)." },
            { num: 58, text: "(Dựa vào đoạn văn câu 57)", q: "根据这段话，怎样才能实现目标？", options: ["A. 只要坚持努力，一步一步往前走", "B. 等别人帮自己完成", "C. 放弃目标"], answer: "A", explain: "Chỉ cần kiên trì nỗ lực, từng bước tiến lên." },
            { num: 59, text: "过传统节日不仅是为了吃好吃的、放假休息，更重要的是跟家人朋友在一起，分享过去一年的变化和收获，带着新的希望开始新的一年。", q: "过传统节日除了吃好吃的和休息，还有什么意义？", options: ["A. 跟家人朋友在一起，分享变化和收获，迎接新一年", "B. 只能一个人待着", "C. 不用工作"], answer: "A", explain: "Ở bên gia đình bạn bè, chia sẻ thay đổi/thu hoạch và đón năm mới." },
            { num: 60, text: "(Dựa vào đoạn văn câu 59)", q: "这段话主要想告诉我们什么？", options: ["A. 传统节日的意义在于团聚、分享与新希望", "B. 节日一定要去旅游", "C. 饺子必须自己包"], answer: "A", explain: "Ý nghĩa lễ hội truyền thống nằm ở đoàn tụ, chia sẻ và hy vọng mới." }
        ],
        writingP1: [
            { num: 61, before: "春节大（", py: "gài", after: "）放七八天假。", answer: "概", explain: "大概 (dàgài)." },
            { num: 62, before: "今天终于有机会见（", py: "miàn", after: "）了。", answer: "面", explain: "见面 (jiànmiàn)." },
            { num: 63, before: "他刚离开家时，我很不习（", py: "guàn", after: "）。", answer: "惯", explain: "习惯 (xíguàn)." },
            { num: 64, before: "他讲了很多他过（", py: "qù", after: "）的故事。", answer: "去", explain: "过去 (guòqù)." },
            { num: 65, before: "我（", py: "dǒng", after: "）得了坚持的意义。", answer: "懂", explain: "懂得 (dǒngde)." }
        ],
        writingP2: [
            { num: 66, word: "五六个", py: "wǔ liù gè", icon: "mock3_18_11", sample: "教室里来了五六个学生。" },
            { num: 67, word: "刚才", py: "gāngcái", icon: "mock3_18_13", sample: "刚才的电话是我妈妈打来的。" },
            { num: 68, word: "只要……就……", py: "zhǐyào...jiù...", icon: "mock3_18_16", sample: "只要不下雨，我们就去公园散步。" },
            { num: 69, word: "从……起", py: "cóng...qǐ", icon: "mock3_18_17", sample: "从那天起，我们就变成了好朋友。" },
            { num: 70, word: "完成", py: "wánchéng", icon: "mock3_18_20", sample: "我每天都按时完成学习任务。" }
        ]
    }
];