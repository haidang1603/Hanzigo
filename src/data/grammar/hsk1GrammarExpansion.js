/**
 * =========================================================================
 * HANZIGO — GÓI MỞ RỘNG NGỮ PHÁP HSK 1 CHUẨN GF 0025-2021 (50 ĐIỂM)
 * =========================================================================
 * Bổ sung từ 20 điểm lõi lên trọn bộ 70 điểm ngữ pháp bậc 1 chuẩn HSK 3.0.
 * Không trùng công thức với 20 bài lõi HSK 1; 100% ví dụ dùng từ vựng HSK 1–2.
 * =========================================================================
 */

export const HSK1_GRAMMAR_EXPANSION = [
  {
    id: 'gf-h1-021',
    code: 'GF-1-021',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Hậu tố số nhiều 们 cho đại từ nhân xưng và danh từ chỉ người',
    pattern: '我 / 你 / 他 / 她 / 老师 / 学生 + 们',
    explanationVi:
      'Thêm hậu tố 们 (men - thanh nhẹ) sau đại từ nhân xưng hoặc danh từ chỉ người để chuyển thành số nhiều. Cấu trúc này không dùng sau danh từ chỉ đồ vật hoặc khi phía trước đã có số từ cụ thể.',
    vietnamesePitfallVi:
      'Người Việt hay dịch sát "ba người bạn của tôi" thành 我三个朋友们, nhưng khi đã có số từ cụ thể (三个) thì tuyệt đối không thêm 们 phía sau.',
    examples: [
      {
        hanzi: '我们都是学生，非常喜欢学习汉语。',
        pinyin: 'Wǒmen dōu shì xuésheng, fēicháng xǐhuan xuéxí Hànyǔ.',
        vi: 'Chúng tôi đều là học sinh, rất thích học tiếng Trung.',
      },
      {
        hanzi: '老师们，谢谢你们的帮助！',
        pinyin: 'Lǎoshīmen, xièxie nǐmen de bāngzhù!',
        vi: 'Các thầy cô ơi, cảm ơn sự giúp đỡ của mọi người!',
      },
    ],
    relatedLessonId: 'l-106',
  },
  {
    id: 'gf-h1-022',
    code: 'GF-1-022',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Đại từ chỉ thị gần và xa: 这 (này) và 那 (kia)',
    pattern: '这 / 那 + (Số từ) + Lượng từ + Danh từ',
    explanationVi:
      '这 (zhè) dùng để trỏ người hoặc vật ở gần người nói, còn 那 (nà) trỏ đối tượng ở xa hơn. Khi đứng trước danh từ đếm được, giữa 这/那 và danh từ bắt buộc phải có lượng từ đi kèm.',
    vietnamesePitfallVi:
      'Người Việt thường quên lượng từ và nói nhầm 这书 hoặc 那人; chuẩn tiếng Trung phải nói 这本书 hoặc 那个人.',
    examples: [
      {
        hanzi: '这是我的汉语书，那本是我朋友的。',
        pinyin: 'Zhè shì wǒ de Hànyǔ shū, nà běn shì wǒ péngyou de.',
        vi: 'Đây là sách tiếng Trung của tôi, quyển kia là của bạn tôi.',
      },
      {
        hanzi: '那个苹果很大，多少钱一斤？',
        pinyin: 'Nàge píngguǒ hěn dà, duōshao qián yì jīn?',
        vi: 'Quả táo kia rất to, bao nhiêu tiền một cân ạ?',
      },
    ],
    relatedLessonId: 'l-107',
  },
  {
    id: 'gf-h1-023',
    code: 'GF-1-023',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Đại từ nghi vấn chỉ địa điểm 哪儿 (nǎr - ở đâu)',
    pattern: 'Chủ ngữ + 在 + 哪儿？ / Chủ ngữ + 去 + 哪儿？',
    explanationVi:
      '哪儿 (nǎr) dùng để hỏi vị trí hoặc đích đến, giữ nguyên trật tự tại vị trí thành phần cần hỏi mà không đảo lên đầu câu. Ở khẩu ngữ miền Nam Trung Quốc có thể dùng 哪里 (nǎlǐ) thay thế tương đương.',
    vietnamesePitfallVi:
      'Người học hay nhầm thanh 3 của 哪 (nǎr) với thanh 4 của 那 (nàr - ở kia), làm câu hỏi bị biến thành câu khẳng định.',
    examples: [
      {
        hanzi: '请问，学校图书馆在哪儿？',
        pinyin: 'Qǐngwèn, xuéxiào túshūguǎn zài nǎr?',
        vi: 'Xin hỏi, thư viện trường học ở đâu ạ?',
      },
      {
        hanzi: '明天星期六，你想去哪儿玩儿？',
        pinyin: 'Míngtiān xīngqīliù, nǐ xiǎng qù nǎr wánr?',
        vi: 'Ngày mai là thứ Bảy, bạn muốn đi đâu chơi?',
      },
    ],
    relatedLessonId: 'l-114',
  },
  {
    id: 'gf-h1-024',
    code: 'GF-1-024',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Đại từ nghi vấn chỉ người 谁 (shéi - ai)',
    pattern: '谁 + Động từ + Tân ngữ？ / Chủ ngữ + 是 + 谁？ / 谁的 + Danh từ？',
    explanationVi:
      '谁 (shéi) dùng để hỏi về danh tính một người, có thể làm chủ ngữ, tân ngữ hoặc kết hợp với 的 thành 谁的 để hỏi chủ sở hữu. Khi trả lời, chỉ cần thay thế đúng vị trí của chữ 谁 bằng tên hoặc danh từ chỉ người.',
    vietnamesePitfallVi:
      'Không dịch câu "Cái cốc này của ai?" theo kiểu đặt 谁 ở cuối câu như 这杯子谁; phải đặt 谁的 ở vị trí định ngữ hoặc sau 是.',
    examples: [
      {
        hanzi: '前面那位老师是谁？',
        pinyin: 'Qiánmiàn nà wèi lǎoshī shì shéi?',
        vi: 'Vị giáo viên ở phía trước kia là ai thế?',
      },
      {
        hanzi: '桌子上的茶杯是谁的？',
        pinyin: 'Zhuōzi shang de chábēi shì shéi de?',
        vi: 'Cái cốc trà trên bàn là của ai vậy?',
      },
    ],
    relatedLessonId: 'l-108',
  },
  {
    id: 'gf-h1-025',
    code: 'GF-1-025',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Phân biệt từ hỏi số lượng 几 (jǐ) và 多少 (duōshao)',
    pattern: '几 + Lượng từ + Danh từ？ vs 多少 + (Lượng từ) + Danh từ？',
    explanationVi:
      '几 (jǐ) dùng khi người hỏi đoán số lượng nhỏ hơn 10 và bắt buộc đi kèm lượng từ ở giữa. 多少 (duōshao) dùng cho số lượng từ 10 trở lên hoặc chưa rõ mức độ, lượng từ phía sau có thể lược bỏ.',
    vietnamesePitfallVi:
      'Người mới hay quên lượng từ khi dùng 几 (nói nhầm 你家有几人), đúng phải có lượng từ 口/个 thành 你家有几口人.',
    examples: [
      {
        hanzi: '你们班有多少个学生？',
        pinyin: 'Nǐmen bān yǒu duōshao ge xuésheng?',
        vi: 'Lớp của các bạn có bao nhiêu học sinh?',
      },
      {
        hanzi: '今天上午你有几节课？',
        pinyin: 'Jīntiān shàngwǔ nǐ yǒu jǐ jié kè?',
        vi: 'Sáng hôm nay bạn có mấy tiết học?',
      },
    ],
    relatedLessonId: 'l-109',
  },
  {
    id: 'gf-h1-026',
    code: 'GF-1-026',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Đại từ nghi vấn hỏi cách thức 怎么 (zěnme + Động từ)',
    pattern: 'Chủ ngữ + 怎么 + Động từ + (Tân ngữ)？',
    explanationVi:
      '怎么 (zěnme) đặt trực tiếp trước động từ để hỏi phương pháp, cách thức thực hiện một hành động nào đó ("làm thế nào / bằng cách nào"). Ngoài ra 怎么 còn đứng trước động từ/tính từ để hỏi nguyên nhân "sao lại...".',
    vietnamesePitfallVi:
      'Người Việt hay đặt "như thế nào" ở cuối câu kiểu 去学校怎么; trong tiếng Trung 怎么 phải đứng ngay trước động từ 去 thành 怎么去学校.',
    examples: [
      {
        hanzi: '请问，这个汉字怎么写？',
        pinyin: 'Qǐngwèn, zhège Hànzì zěnme xiě?',
        vi: 'Xin hỏi, chữ Hán này viết như thế nào ạ?',
      },
      {
        hanzi: '从这儿到医院怎么走？',
        pinyin: 'Cóng zhèr dào yīyuàn zěnme zǒu?',
        vi: 'Từ đây đến bệnh viện đi như thế nào?',
      },
    ],
    relatedLessonId: 'l-118',
  },
  {
    id: 'gf-h1-027',
    code: 'GF-1-027',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Đại từ chỉ vị trí 这儿 (đây) và 那儿 (kia)',
    pattern: '这儿 / 那儿 + 有...  HOẶC  Chủ ngữ + 在 + 这儿 / 那儿',
    explanationVi:
      'Thêm 儿 vào sau 这 hoặc 那 tạo thành đại từ chỉ vị trí mang nghĩa "chỗ này / ở đây" và "chỗ kia / ở kia". Không dùng 这/那 đứng một mình sau giới từ 在 hoặc động từ 来/去 để chỉ nơi chốn.',
    vietnamesePitfallVi:
      'Người học hay nói thiếu âm uốn lưỡi thành 我在这 hoặc 来我这; cần dùng 我在这儿 hoặc 来我这儿 để chỉ đúng vị trí.',
    examples: [
      {
        hanzi: '我朋友现在不在这儿，他在房间里。',
        pinyin: 'Wǒ péngyou xiànzài bú zài zhèr, tā zài fángjiān lǐ.',
        vi: 'Bạn tôi hiện không ở đây, cậu ấy đang ở trong phòng.',
      },
      {
        hanzi: '请坐这儿吧，那儿有点儿冷。',
        pinyin: 'Qǐng zuò zhèr ba, nàr yǒudiǎnr lěng.',
        vi: 'Mời ngồi chỗ này đi, chỗ kia hơi lạnh một chút.',
      },
    ],
    relatedLessonId: 'l-114',
  },
  {
    id: 'gf-h1-028',
    code: 'GF-1-028',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Cụm từ',
    title: 'Cách nói giờ giấc chính xác với 点, 分 và 半',
    pattern: 'Số giờ + 点 + (Số phút + 分) / 半',
    explanationVi:
      'Giờ dùng 点 (diǎn), phút dùng 分 (fēn), tròn 30 phút dùng 半 (bàn - rưỡi) đặt ngay sau 点. Khi phút nhỏ hơn 10 thường đọc thêm 零 (líng), còn nếu là phút chẵn 15 hoặc 45 có thể dùng 一刻 / 三刻.',
    vietnamesePitfallVi:
      'Không nói "2 giờ" bằng 二点; đứng trước lượng từ/danh từ đơn vị 点 phải đổi 二 thành 两 thành 两点 (tương tự 两点半).',
    examples: [
      {
        hanzi: '现在早上七点半，我们快出发吧。',
        pinyin: 'Xiànzài zǎoshang qī diǎn bàn, wǒmen kuài chūfā ba.',
        vi: 'Bây giờ là bảy giờ rưỡi sáng, chúng ta mau xuất phát thôi.',
      },
      {
        hanzi: '我每天八点零五分到公司上班。',
        pinyin: 'Wǒ měitiān bā diǎn líng wǔ fēn dào gōngsī shàngbān.',
        vi: 'Mỗi ngày tôi đến công ty làm việc lúc tám giờ năm phút.',
      },
    ],
    relatedLessonId: 'l-112',
  },
  {
    id: 'gf-h1-029',
    code: 'GF-1-029',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Cụm từ',
    title: 'Cách đọc ngày tháng (月 / 号) và đơn vị tiền tệ (块)',
    pattern: 'Số + 月 + Số + 号 (口语) / 日 (书面)  |  Số + 块 + (钱)',
    explanationVi:
      'Trong giao tiếp hàng ngày, ngày trong tháng dùng 号 (hào), tháng dùng 月 (yuè) đặt sau con số theo thứ tự từ lớn đến nhỏ. Đơn vị tiền tệ khẩu ngữ là 块 (kuài - đồng nhân dân tệ), tương ứng văn viết là 元 (yuán).',
    vietnamesePitfallVi:
      'Tiếng Việt nói "ngày 5 tháng 10", nhưng tiếng Trung luôn xếp tháng trước ngày sau là 十月五号; nói 2 đồng phải dùng 两块 chứ không nói 二块.',
    examples: [
      {
        hanzi: '今天是十月十八号，明天是星期天。',
        pinyin: 'Jīntiān shì shí yuè shíbā hào, míngtiān shì xīngqītiān.',
        vi: 'Hôm nay là ngày 18 tháng 10, ngày mai là Chủ nhật.',
      },
      {
        hanzi: '这杯热茶十二块钱。',
        pinyin: 'Zhè bēi rè chá shí’èr kuài qián.',
        vi: 'Cốc trà nóng này mười hai đồng.',
      },
    ],
    relatedLessonId: 'l-112',
  },
  {
    id: 'gf-h1-030',
    code: 'GF-1-030',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Lượng từ phổ thông 个 (gè) kết nối số từ và danh từ',
    pattern: 'Số từ / 这 / 那 + 个 + Danh từ',
    explanationVi:
      '个 (gè) là lượng từ thông dụng nhất trong tiếng Trung, dùng cho người, ngày tháng ước lượng, quả tròn và nhiều danh từ chung chưa có lượng từ chuyên biệt. Trong ngữ điệu tự nhiên của khẩu ngữ, 个 thường được đọc nhẹ thành ge.',
    vietnamesePitfallVi:
      'Khi biểu đạt số lượng "hai cái", không dùng 二个 mà bắt buộc đổi thành 两个; còn "mười hai cái" giữ nguyên thành 十二个.',
    examples: [
      {
        hanzi: '我有两个好朋友，都在中国学习。',
        pinyin: 'Wǒ yǒu liǎng ge hǎo péngyou, dōu zài Zhōngguó xuéxí.',
        vi: 'Tôi có hai người bạn thân, đều đang học tập tại Trung Quốc.',
      },
      {
        hanzi: '下个月我要去北京工作一个月。',
        pinyin: 'Xià ge yuè wǒ yào qù Běijīng gōngzuò yí ge yuè.',
        vi: 'Tháng sau tôi sẽ đi Bắc Kinh làm việc một tháng.',
      },
    ],
    relatedLessonId: 'l-109',
  },
  {
    id: 'gf-h1-031',
    code: 'GF-1-031',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Lượng từ chuyên biệt 本 (sách vở) và 口 (thành viên gia đình)',
    pattern: 'Số từ + 本 + 书 / 词典  |  几 / Số từ + 口 + 人',
    explanationVi:
      '本 (běn) dùng riêng cho vật đóng thành quyển như sách, vở, từ điển, tạp chí. 口 (kǒu) là lượng từ truyền thống dùng khi hỏi hoặc đếm số thành viên trong một gia đình.',
    vietnamesePitfallVi:
      'Khi hỏi số người trong lớp học hoặc công ty dùng 个 người (多少个人), chỉ khi đếm người trong một hộ gia đình mới dùng 口 (几口人).',
    examples: [
      {
        hanzi: '我桌子上放着三本新买的小说。',
        pinyin: 'Wǒ zhuōzi shang fàngzhe sān běn xīn mǎi de xiǎoshuō.',
        vi: 'Trên bàn của tôi đang đặt ba quyển tiểu thuyết mới mua.',
      },
      {
        hanzi: '你家有几口人？我家里有四口人。',
        pinyin: 'Nǐ jiā yǒu jǐ kǒu rén? Wǒ jiālǐ yǒu sì kǒu rén.',
        vi: 'Nhà bạn có mấy người? Nhà tôi có bốn người.',
      },
    ],
    relatedLessonId: 'l-109',
  },
  {
    id: 'gf-h1-032',
    code: 'GF-1-032',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Cụm từ',
    title: 'Lượng từ không xác định 些 (vài / những) và 一点儿 (một chút)',
    pattern: '一 / 这 / 那 + 些 + Danh từ  |  Động từ + 一点儿 + Danh từ',
    explanationVi:
      '些 (xiē) đi với 一/这/那 tạo thành 一些 (một vài), 这些 (những cái này), 那些 (những cái kia) dùng cho số nhiều. 一点儿 (yìdiǎnr) đặt sau động từ và trước danh từ không đếm được để chỉ số lượng ít, khiến lời mời/đề nghị thêm tự nhiên.',
    vietnamesePitfallVi:
      '一点儿 chỉ lượng nhỏ của danh từ (喝一点儿水), còn 有点儿 đứng trước tính từ mang sắc thái hơi phàn nàn (有点儿贵 - hơi đắt); cần tránh dùng lẫn hai cụm này.',
    examples: [
      {
        hanzi: '桌子上有些水果，你吃一点儿吧。',
        pinyin: 'Zhuōzi shang yǒu xiē shuǐguǒ, nǐ chī yìdiǎnr ba.',
        vi: 'Trên bàn có ít hoa quả, bạn ăn một chút đi.',
      },
      {
        hanzi: '这些衣服都很漂亮，我想买两件。',
        pinyin: 'Zhèxiē yīfu dōu hěn piàoliang, wǒ xiǎng mǎi liǎng jiàn.',
        vi: 'Những bộ quần áo này đều rất đẹp, tôi muốn mua hai chiếc.',
      },
    ],
    relatedLessonId: 'l-109',
  },
  {
    id: 'gf-h1-033',
    code: 'GF-1-033',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Câu vị ngữ tính từ với 很 (Tuyệt đối không thêm 是)',
    pattern: 'Chủ ngữ + 很 + Tính từ  (Phủ định: Chủ ngữ + 不 + Tính từ)',
    explanationVi:
      'Khi tính từ trực tiếp làm vị ngữ trong câu trần thuật, tiếng Trung dùng phó từ 很 (hěn) làm từ đệm ngữ pháp đứng trước tính từ mà không dùng động từ 是. Khi ở dạng phủ định dùng 不, lúc đó bỏ chữ 很.',
    vietnamesePitfallVi:
      'Lỗi sai phổ biến nhất của người Việt là dịch word-by-word chữ "là/thì" thành 今天是很冷 hoặc 我是很高兴; phải bỏ hoàn toàn chữ 是.',
    examples: [
      {
        hanzi: '今天天气很好，不冷也不热。',
        pinyin: 'Jīntiān tiānqì hěn hǎo, bù lěng yě bú rè.',
        vi: 'Hôm nay thời tiết rất đẹp, không lạnh cũng chẳng nóng.',
      },
      {
        hanzi: '这家饭馆的菜很有名，味道不错。',
        pinyin: 'Zhè jiā fànguǎn de cài hěn yǒumíng, wèidào búcuò.',
        vi: 'Món ăn của nhà hàng này rất nổi tiếng, hương vị khá ngon.',
      },
    ],
    relatedLessonId: 'l-101',
  },
  {
    id: 'gf-h1-034',
    code: 'GF-1-034',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu vị ngữ danh từ nói tuổi tác, thời gian và giá cả',
    pattern: 'Chủ ngữ + Cụm số lượng / Thời gian / Giá tiền (không dùng 是)',
    explanationVi:
      'Trong khẩu ngữ nói về tuổi tác, ngày tháng, giờ giấc, thời tiết hoặc giá tiền, cụm danh từ hoặc số lượng có thể đứng trực tiếp làm vị ngữ mà không cần động từ 是. Dạng phủ định của kiểu câu này mới thêm 不是.',
    vietnamesePitfallVi:
      'Người mới thường thêm 是 vào trước tuổi tác như 我是二十岁; tự nhiên nhất trong khẩu ngữ là nói thẳng 我二十岁.',
    examples: [
      {
        hanzi: '我妹妹今年十五岁，上中学了。',
        pinyin: 'Wǒ mèimei jīnnián shíwǔ suì, shàng zhōngxué le.',
        vi: 'Em gái tôi năm nay mười lăm tuổi, học trung học rồi.',
      },
      {
        hanzi: '明天星期日，我们一家人在家休息。',
        pinyin: 'Míngtiān xīngqīrì, wǒmen yì jiā rén zài jiā xiūxi.',
        vi: 'Ngày mai là Chủ nhật, cả nhà tôi nghỉ ngơi ở nhà.',
      },
    ],
    relatedLessonId: 'l-112',
  },
  {
    id: 'gf-h1-035',
    code: 'GF-1-035',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Đối chiếu phủ định 不 (ý chí/thói quen) và 没/没有 (quá khứ)',
    pattern: 'Chủ ngữ + 不 + Động từ (Hiện tại/Tương lai) vs 没(有) + Động từ (Quá khứ)',
    explanationVi:
      'Phó từ 不 phủ định hành động ở hiện tại, tương lai, thói quen hoặc sự không đồng ý chủ quan của chủ ngữ. Phó từ 没 (hoặc 没有) phủ định hành động đã không xảy ra trong quá khứ và bỏ chữ 了 nếu không cần nhấn mạnh trạng thái.',
    vietnamesePitfallVi:
      'Không được ghép cả 没有 và 了 ở cuối sự việc như 昨天我没去了; khi phủ định bằng 没 thì phải lược bỏ trợ từ động thái 了.',
    examples: [
      {
        hanzi: '昨天他没来上课，今天他也不来。',
        pinyin: 'Zuótiān tā méi lái shàngkè, jīntiān tā yě bù lái.',
        vi: 'Hôm qua cậu ấy không đến học, hôm nay cậu ấy cũng không đến.',
      },
      {
        hanzi: '我平时不喝咖啡，早上没吃早饭。',
        pinyin: 'Wǒ píngshí bù hē kāfēi, zǎoshang méi chī zǎofàn.',
        vi: 'Bình thường tôi không uống cà phê, sáng nay tôi chưa ăn sáng.',
      },
    ],
    relatedLessonId: 'l-111',
  },
  {
    id: 'gf-h1-036',
    code: 'GF-1-036',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Cụm từ',
    title: 'Trợ từ kết cấu 的: Sở hữu và rút gọn cụm danh từ ("cái của...")',
    pattern: 'Định ngữ (Danh từ / Đại từ / Tính từ) + 的 + (Danh từ trung tâm)',
    explanationVi:
      'Định ngữ luôn đứng trước 的 và danh từ trung tâm đứng sau 的. Khi danh từ trung tâm đã rõ ràng trong ngữ cảnh, có thể lược bỏ danh từ phía sau chỉ giữ lại cụm "...的" mang nghĩa "cái của...".',
    vietnamesePitfallVi:
      'Với quan hệ thân thiết gần gũi (nhà, bố mẹ, trường học) như 我爸爸, 我家, 我朋友 nên lược bớt 的; không cần nói máy móc 我的爸爸.',
    examples: [
      {
        hanzi: '这件黑色的外套是我姐姐的。',
        pinyin: 'Zhè jiàn hēisè de wàitào shì wǒ jiějie de.',
        vi: 'Chiếc áo khoác màu đen này là của chị gái tôi.',
      },
      {
        hanzi: '桌子上新的杯子是妹妹的，旧的是我的。',
        pinyin: 'Zhuōzi shang xīn de bēizi shì mèimei de, jiù de shì wǒ de.',
        vi: 'Cái cốc mới trên bàn là của em gái, cái cũ là của tôi.',
      },
    ],
    relatedLessonId: 'l-119',
  },
  {
    id: 'gf-h1-037',
    code: 'GF-1-037',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ liên kết 也 (yě - cũng) đứng trước vị ngữ',
    pattern: 'Chủ ngữ + 也 + (不 / 没) + Động từ / Tính từ',
    explanationVi:
      'Phó từ 也 biểu thị sự tương đồng về hành động hoặc trạng thái giữa hai đối tượng, luôn phải đặt trước động từ hoặc tính từ và đứng sau chủ ngữ. Khi câu có phủ định 不/没 hoặc năng nguyện động từ, 也 đứng ngay trước chúng.',
    vietnamesePitfallVi:
      'Tuyệt đối không đặt 也 ở cuối câu như tiếng Anh hoặc ở trước chủ ngữ (sai: 我喜欢喝茶，也他喜欢).',
    examples: [
      {
        hanzi: '我喜欢看电影，我哥哥也喜欢看电影。',
        pinyin: 'Wǒ xǐhuan kàn diànyǐng, wǒ gēge yě xǐhuan kàn diànyǐng.',
        vi: 'Tôi thích xem phim, anh trai tôi cũng thích xem phim.',
      },
      {
        hanzi: '他今天没去图书馆，我也没去。',
        pinyin: 'Tā jīntiān méi qù túshūguǎn, wǒ yě méi qù.',
        vi: 'Hôm nay anh ấy không đi thư viện, tôi cũng không đi.',
      },
    ],
    relatedLessonId: 'l-110',
  },
  {
    id: 'gf-h1-038',
    code: 'GF-1-038',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ phạm vi 都 (dōu - đều) quy nạp toàn bộ chủ ngữ số nhiều',
    pattern: 'Chủ ngữ số nhiều + 都 + (不 / 没) + Động từ / Tính từ',
    explanationVi:
      'Phó từ 都 (dōu) chỉ phạm vi bao gồm toàn bộ các đối tượng đứng trước nó, nên chủ ngữ đi kèm bắt buộc mang nghĩa số nhiều hoặc đi với 每 (mỗi). Phủ định 都不 (tất cả đều không) khác nghĩa với 不都 (không phải tất cả đều).',
    vietnamesePitfallVi:
      'Người học hay viết sai vị trí thành 我和朋友去都 hoặc 都我们去; chữ 都 luôn phải đứng sau toàn bộ cụm chủ ngữ và ngay trước động từ.',
    examples: [
      {
        hanzi: '我们班的同学都很友好，也很努力。',
        pinyin: 'Wǒmen bān de tóngxué dōu hěn yǒuhǎo, yě hěn nǔlì.',
        vi: 'Các bạn học trong lớp chúng tôi đều rất thân thiện và cũng rất chăm chỉ.',
      },
      {
        hanzi: '桌上的水果我都不太想吃。',
        pinyin: 'Zhuō shang de shuǐguǒ wǒ dōu bú tài xiǎng chī.',
        vi: 'Hoa quả trên bàn tôi đều không muốn ăn lắm.',
      },
    ],
    relatedLessonId: 'l-110',
  },
  {
    id: 'gf-h1-039',
    code: 'GF-1-039',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ mức độ 非常 (rất, vô cùng) và 真 (thật là)',
    pattern: 'Chủ ngữ + 非常 / 真 + Tính từ / Động từ tâm lý',
    explanationVi:
      '非常 (fēicháng) chỉ mức độ rất cao, dùng được cho cả tính từ và động từ tâm lý (如: 喜欢, 高兴). 真 (zhēn) thường mang sắc thái cảm thán trực tiếp của người nói về tính chất sự vật.',
    vietnamesePitfallVi:
      'Câu dùng 真 để cảm thán không dùng kèm 吗 ở cuối và thường kết hợp thêm trợ từ ngữ khí 啊 hoặc đi một mình như 今天真冷!',
    examples: [
      {
        hanzi: '认识你们大家，我非常高兴！',
        pinyin: 'Rènshi nǐmen dàjiā, wǒ fēicháng gāoxìng!',
        vi: 'Quen biết tất cả mọi người, tôi vô cùng vui mừng!',
      },
      {
        hanzi: '外面的雪真大，你多穿一件衣服吧。',
        pinyin: 'Wàimiàn de xuě zhēn dà, nǐ duō chuān yí jiàn yīfu ba.',
        vi: 'Tuyết bên ngoài rơi thật lớn, bạn mặc thêm một chiếc áo đi.',
      },
    ],
    relatedLessonId: 'l-115',
  },
  {
    id: 'gf-h1-040',
    code: 'GF-1-040',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Động từ năng nguyện 能 (có thể / được phép) và 要 (muốn / cần)',
    pattern: 'Chủ ngữ + 能 / 不能 + Động từ  |  Chủ ngữ + 要 / 不想 + Động từ / Danh từ',
    explanationVi:
      '能 (néng) biểu thị năng lực hoặc điều kiện khách quan cho phép, thường dùng để xin phép hay hỏi khả năng thực hiện ngay lúc đó. 要 (yào) diễn đạt ý định quyết tâm làm việc gì ("sẽ/cần/muốn"), nhưng khi phủ định ý muốn nhẹ nhàng người ta dùng 不想 thay cho 不要 (vì 不要 mang nghĩa khuyên can/cấm đoán "đừng").',
    vietnamesePitfallVi:
      'Rất nhiều học viên trả lời "Tôi không muốn uống" bằng 我不要喝; câu này nghe như đang gắt "Đừng uống", cần nói lịch sự là 我不想喝.',
    examples: [
      {
        hanzi: '请问，我能坐在这个位置上吗？',
        pinyin: 'Qǐngwèn, wǒ néng zuò zài zhège wèizhi shang ma?',
        vi: 'Xin hỏi, tôi có thể ngồi ở chỗ này được không ạ?',
      },
      {
        hanzi: '明天上午我要去医院看朋友。',
        pinyin: 'Míngtiān shàngwǔ wǒ yào qù yīyuàn kàn péngyou.',
        vi: 'Sáng mai tôi cần đi bệnh viện thăm bạn.',
      },
    ],
    relatedLessonId: 'l-117',
  },
  {
    id: 'gf-h1-041',
    code: 'GF-1-041',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Giới từ chỉ điểm khởi đầu 从 (cóng - từ mốc thời gian/nơi chốn)',
    pattern: '从 + Địa điểm / Thời gian + (到 + Điểm cuối) + Động từ',
    explanationVi:
      'Giới từ 从 dẫn ra điểm xuất phát về không gian hoặc thời gian của hành động và thường kết hợp thành cặp 从...到... (từ... đến...). Cả cụm giới từ 从 luôn đứng trước động từ chính trong câu.',
    vietnamesePitfallVi:
      'Tiếng Việt hay đặt "từ nhà đến trường" sau động từ (Tôi đi học từ nhà); tiếng Trung phải đưa cụm giới từ ra trước động từ thành 我从家去学校.',
    examples: [
      {
        hanzi: '我每天从上午八点到十二点学习中文。',
        pinyin: 'Wǒ měitiān cóng shàngwǔ bā diǎn dào shí’èr diǎn xuéxí Zhōngwén.',
        vi: 'Mỗi ngày tôi học tiếng Trung từ 8 giờ đến 12 giờ sáng.',
      },
      {
        hanzi: '他刚刚从北京坐火车回来。',
        pinyin: 'Tā gānggāng cóng Běijīng zuò huǒchē huílai.',
        vi: 'Cậu ấy vừa mới ngồi tàu hỏa từ Bắc Kinh trở về.',
      },
    ],
    relatedLessonId: 'l-113',
  },
  {
    id: 'gf-h1-042',
    code: 'GF-1-042',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Giới từ tiếp nhận và phục vụ 给 (gěi - cho / làm giúp ai)',
    pattern: 'Chủ ngữ + 给 + Đối tượng + Động từ + (Tân ngữ)',
    explanationVi:
      'Khi đứng trước một động từ khác, 给 đóng vai trò giới từ chỉ đối tượng tiếp nhận hành động hoặc người được làm giúp ("gọi điện cho...", "mua giúp cho..."). Cụm 给 + Đối tượng luôn đứng trước động từ chính.',
    vietnamesePitfallVi:
      'Không dịch câu "Tôi gọi điện thoại cho bạn" theo thứ tự Việt thành 我打电话给你; tiếng Trung chuẩn là 我给你打电话.',
    examples: [
      {
        hanzi: '晚上回家以后，我给你打电话。',
        pinyin: 'Wǎnshang huí jiā yǐhòu, wǒ gěi nǐ dǎ diànhuà.',
        vi: 'Buổi tối sau khi về nhà, tôi gọi điện thoại cho bạn nhé.',
      },
      {
        hanzi: '妈妈今天给我买了一件新毛衣。',
        pinyin: 'Māma jīntiān gěi wǒ mǎi le yí jiàn xīn máoyī.',
        vi: 'Hôm nay mẹ đã mua cho tôi một chiếc áo len mới.',
      },
    ],
    relatedLessonId: 'l-116',
  },
  {
    id: 'gf-h1-043',
    code: 'GF-1-043',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Giới từ kết nối hành động 跟 và 和 (cùng với ai làm gì)',
    pattern: 'Chủ ngữ + 跟 / 和 + Đối tượng + (一起) + Động từ + Tân ngữ',
    explanationVi:
      '跟 (gēn) và 和 (hé) đều có thể làm giới từ nối chủ ngữ với đối tượng cùng tham gia hành động, thường đi kèm 一起 (cùng nhau) ngay trước động từ. Ở khẩu ngữ, người bản xứ dùng 跟 nhiều hơn để nhấn mạnh sự đồng hành.',
    vietnamesePitfallVi:
      'Người Việt hay xếp sai vị trí "cùng bạn" ra cuối câu thành 我去看电影和朋友; phải đặt lên trước động từ thành 我和朋友一起去看电影.',
    examples: [
      {
        hanzi: '星期天我常和妹妹一起去商店买东西。',
        pinyin: 'Xīngqītiān wǒ cháng hé mèimei yìqǐ qù shāngdiàn mǎi dōngxi.',
        vi: 'Chủ nhật tôi thường cùng em gái đi cửa hàng mua đồ.',
      },
      {
        hanzi: '你下午跟谁去打篮球？',
        pinyin: 'Nǐ xiàwǔ gēn shéi qù dǎ lánqiú?',
        vi: 'Buổi chiều bạn đi chơi bóng rổ cùng với ai thế?',
      },
    ],
    relatedLessonId: 'l-116',
  },
  {
    id: 'gf-h1-044',
    code: 'GF-1-044',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu tồn hiện sơ cấp với 有 (Tại nơi chốn có vật gì)',
    pattern: 'Từ chỉ phương vị / Nơi chốn + 有 + Số lượng + Danh từ',
    explanationVi:
      'Kiểu câu này đặt danh từ chỉ địa điểm làm chủ ngữ mở đầu, sau đó dùng 有 (yǒu) để giới thiệu sự tồn tại của người hay vật ở nơi đó. Khác với câu Dùng 在 (Vật A ở nơi B), câu 用 有 nêu vật chưa xác định nằm tại một vị trí xác định.',
    vietnamesePitfallVi:
      'Đừng dùng lẫn 在 và 有: "Trên bàn có một quyển sách" là 桌子上有一本书, không nói 在桌子上有... và không thêm chữ 在 trước 桌子上.',
    examples: [
      {
        hanzi: '我的房间里有一张桌子和两把椅子。',
        pinyin: 'Wǒ de fángjiān lǐ yǒu yì zhāng zhuōzi hé liǎng bǎ yǐzi.',
        vi: 'Trong phòng của tôi có một cái bàn và hai cái ghế.',
      },
      {
        hanzi: '学校前面没有大商店，只有一家小咖啡店。',
        pinyin: 'Xuéxiào qiánmiàn méiyǒu dà shāngdiàn, zhǐ yǒu yì jiā xiǎo kāfēidiàn.',
        vi: 'Phía trước trường học không có cửa hàng lớn, chỉ có một quán cà phê nhỏ.',
      },
    ],
    relatedLessonId: 'l-114',
  },
  {
    id: 'gf-h1-045',
    code: 'GF-1-045',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu liên động chỉ mục đích (来 / 去 + Nơi chốn + Động từ 2)',
    pattern: 'Chủ ngữ + 来 / 去 + (Địa điểm) + Động từ 2 + Tân ngữ',
    explanationVi:
      'Câu liên động ghép hai hành động liên tiếp của cùng một chủ ngữ, trong đó động từ đầu tiên (去/来) chỉ hướng di chuyển và động từ thứ hai chỉ mục đích cần làm tại nơi đó. Trợ từ phủ định 不 hoặc 没 đặt trước động từ đầu tiên.',
    vietnamesePitfallVi:
      'Không chèn liên từ "để" hoặc từ và (和) vào giữa hai động từ; chỉ cần ghép trực tiếp theo trình tự xảy ra là 我去商店买水.',
    examples: [
      {
        hanzi: '爸爸每天早上都去公园跑步。',
        pinyin: 'Bàba měitiān zǎoshang dōu qù gōngyuán pǎobù.',
        vi: 'Sáng nào bố cũng ra công viên chạy bộ.',
      },
      {
        hanzi: '我想来你家喝茶，顺便一起写作业。',
        pinyin: 'Wǒ xiǎng lái nǐ jiā hē chá, shùnbiàn yìqǐ xiě zuòyè.',
        vi: 'Tôi muốn đến nhà bạn uống trà, tiện thể cùng làm bài tập.',
      },
    ],
    relatedLessonId: 'l-114',
  },
  {
    id: 'gf-h1-046',
    code: 'GF-1-046',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Trợ từ ngữ khí 呢 (ne): Hỏi lại rút gọn và hỏi vị trí',
    pattern: 'Danh từ / Đại từ + 呢？ (Hỏi ngược lại hoặc hỏi "ở đâu rồi?")',
    explanationVi:
      'Đặt 呢 (ne) ở cuối câu tỉnh lược giúp hỏi tiếp nội dung vừa nhắc ở vế trước ("còn bạn thì sao?"). Khi đứng sau một danh từ đơn lẻ không có câu dẫn phía trước, A呢？ dùng để hỏi "A đâu rồi?".',
    vietnamesePitfallVi:
      'Không ghép cả 吗 và 呢 trong cùng một câu hỏi, hoặc dùng 呢 thay 吗 cho câu hỏi Có/Không (sai: 你是学生呢？).',
    examples: [
      {
        hanzi: '我身体很好，你爸爸妈妈呢？',
        pinyin: 'Wǒ shēntǐ hěn hǎo, nǐ bàba māma ne?',
        vi: 'Sức khỏe tôi rất tốt, còn bố mẹ bạn thì sao?',
      },
      {
        hanzi: '请问，我的手机呢？我找不到了。',
        pinyin: 'Qǐngwèn, wǒ de shǒujī ne? Wǒ zhǎobúdào le.',
        vi: 'Xin hỏi, điện thoại của tôi đâu rồi? Tôi không tìm thấy nữa.',
      },
    ],
    relatedLessonId: 'l-110',
  },
  {
    id: 'gf-h1-047',
    code: 'GF-1-047',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Trợ từ ngữ khí 吧 (ba) và 了 cuối câu báo biến đổi trạng thái',
    pattern: 'Câu đề nghị + 吧！  |  Chủ ngữ + Động từ / Tính từ + 了 (tình huống mới)',
    explanationVi:
      'Trợ từ 吧 (ba) cuối câu làm dịu giọng điệu khi rủ rê, đề nghị hoặc phỏng đoán nhẹ nhàng ("nhé / đi thôi"). Trợ từ ngữ khí 了 cuối câu biểu thị một sự thay đổi mới xuất hiện (ví dụ trời bắt đầu mưa, tuổi đã tăng lên, giờ chuyển sang thích).',
    vietnamesePitfallVi:
      'Nhiều học viên tưởng 了 chỉ dùng cho thì quá khứ; thực tế câu 明天我回越南了 hoặc 下雨了 đều chỉ trạng thái mới sắp/vừa chuyển biến.',
    examples: [
      {
        hanzi: '外面的雨停了，我们现在回家吧。',
        pinyin: 'Wàimiàn de yǔ tíng le, wǒmen xiànzài huí jiā ba.',
        vi: 'Mưa bên ngoài tạnh rồi, chúng ta về nhà bây giờ nhé.',
      },
      {
        hanzi: '时间不早了，你快休息吧！',
        pinyin: 'Shíjiān bù zǎo le, nǐ kuài xiūxi ba!',
        vi: 'Không còn sớm nữa rồi, bạn mau nghỉ ngơi đi thôi!',
      },
    ],
    relatedLessonId: 'l-117',
  },
  {
    id: 'gf-h1-048',
    code: 'GF-1-048',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Câu hỏi chính phản (V 不 V / Adj 不 Adj) và 是不是',
    pattern: 'Chủ ngữ + Động từ / Tính từ + 不 + Động từ / Tính từ？ | 是不是...？',
    explanationVi:
      'Ghép khẳng định và phủ định cạnh nhau (như 买不买, 好不好, 是不是) để hỏi Có/Không mà không cần dùng thêm 吗 ở cuối. Với động từ hai âm tiết như 喜欢 có thể rút gọn chữ sau ở vế đầu thành 喜不喜欢.',
    vietnamesePitfallVi:
      'Tuyệt đối không thêm chữ 吗 vào cuối câu hỏi chính phản (sai: 你去不去吗？); đã dùng dạng A不A hoặc 吗 thì chỉ chọn một trong hai.',
    examples: [
      {
        hanzi: '明天下午你去不去医院看奶奶？',
        pinyin: 'Míngtiān xiàwǔ nǐ qù bú qù yīyuàn kàn nǎinai?',
        vi: 'Chiều mai bạn có đi bệnh viện thăm bà nội không?',
      },
      {
        hanzi: '你是不是新来的汉语老师？',
        pinyin: 'Nǐ shì bú shì xīn lái de Hànyǔ lǎoshī?',
        vi: 'Có phải bạn là giáo viên tiếng Trung mới đến không?',
      },
    ],
    relatedLessonId: 'l-107',
  },
  {
    id: 'gf-h1-049',
    code: 'GF-1-049',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Câu ngắn hỏi đáp thứ trong tuần và ngày tháng',
    pattern: '今天 / 明天 + 星期几？ | 今天 + 几月几号？',
    explanationVi:
      'Trong giao tiếp hàng ngày, dùng 星期几 để hỏi thứ mấy và 几月几号 để hỏi ngày bao nhiêu tháng mấy. Khi trả lời có thể lược bỏ động từ 是, chỉ cần thay chữ 几 bằng con số tương ứng; riêng Chủ nhật nói là 星期天 hoặc 星期日.',
    vietnamesePitfallVi:
      'Người Việt hay dịch "Thứ Hai" thành 星期二 vì quen đếm từ số 2, nhưng tiếng Trung đếm từ số 1 nên Thứ Hai là 星期一 và Chủ nhật không nói 星期七.',
    examples: [
      {
        hanzi: '今天星期几？今天星期三。',
        pinyin: 'Jīntiān xīngqī jǐ? Jīntiān xīngqīsān.',
        vi: 'Hôm nay thứ mấy? Hôm nay thứ Tư.',
      },
      {
        hanzi: '明天几月几号？明天五月八号。',
        pinyin: 'Míngtiān jǐ yuè jǐ hào? Míngtiān wǔ yuè bā hào.',
        vi: 'Ngày mai ngày mấy tháng mấy? Ngày mai ngày 8 tháng 5.',
      },
    ],
    relatedLessonId: 'l-112',
  },
  {
    id: 'gf-h1-050',
    code: 'GF-1-050',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Cụm từ',
    title: 'Cách đọc số điện thoại, số phòng và quy tắc 一 đọc yāo',
    pattern: 'Dãy mã số (điện thoại / số phòng): đọc từng chữ số riêng lẻ, 一 đọc yāo',
    explanationVi:
      'Khi đọc số điện thoại, số phòng hoặc số nhà, tiếng Trung đọc lần lượt từng chữ số thay vì gộp hàng chục, hàng trăm. Chữ số 一 được đổi sang âm yāo (thanh 1) để tránh nghe nhầm với số 七 (qī) khi trao đổi qua điện thoại.',
    vietnamesePitfallVi:
      'Người mới hay đọc phòng 301 thành 三百零一 hoặc đọc số điện thoại 一 là yī; chuẩn giao tiếp phải đọc từng số là 三零一 (sān líng yāo).',
    examples: [
      {
        hanzi: '我住在一零二号房间。',
        pinyin: 'Wǒ zhù zài yāo líng èr hào fángjiān.',
        vi: 'Tôi sống ở phòng số 102.',
      },
      {
        hanzi: '他的电话是六一五二零八。',
        pinyin: 'Tā de diànhuà shì liù yāo wǔ èr líng bā.',
        vi: 'Số điện thoại của anh ấy là 615208.',
      },
    ],
    relatedLessonId: 'l-103',
  },
  {
    id: 'gf-h1-051',
    code: 'GF-1-051',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phân biệt số từ 二 và 两 trong đếm số và định lượng',
    pattern: '二 (đếm số / số ghép / số thứ tự)  vs  两 + Lượng từ / 千 / 万',
    explanationVi:
      '二 (èr) dùng khi đếm số tự nhiên, đọc số điện thoại, số thứ tự (第二) hoặc ghép trong số lớn hơn 10 (十二, 二十). 两 (liǎng) dùng khi nói số lượng "hai" đứng trước lượng từ hoặc các đơn vị lớn như 百, 千, 万.',
    vietnamesePitfallVi:
      'Không nói 二个人 hay 二本书; đứng trước lượng từ bắt buộc đổi thành 两个人, 两本书, nhưng "mười hai người" vẫn giữ nguyên là 十二个人.',
    examples: [
      {
        hanzi: '我买了两杯茶和十二个包子。',
        pinyin: 'Wǒ mǎi le liǎng bēi chá hé shí’èr gè bāozi.',
        vi: 'Tôi đã mua hai cốc trà và mười hai chiếc bánh bao.',
      },
      {
        hanzi: '我们两点在学校见面。',
        pinyin: 'Wǒmen liǎng diǎn zài xuéxiào jiànmiàn.',
        vi: 'Chúng ta gặp nhau ở trường lúc hai giờ.',
      },
    ],
    relatedLessonId: 'l-109',
  },
  {
    id: 'gf-h1-052',
    code: 'GF-1-052',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Cụm từ',
    title: 'Cách nói số ước lượng bằng hai số tự nhiên liên tiếp',
    pattern: 'Số thứ nhất + Số liền sau + (Lượng từ) + Danh từ',
    explanationVi:
      'Đặt hai số tự nhiên liên tiếp cạnh nhau (từ nhỏ đến lớn, thường trong phạm vi 1 đến 9) để biểu đạt số lượng ước chừng "khoảng...". Không chèn chữ 或 hoặc dấu nối ở giữa hai con số.',
    vietnamesePitfallVi:
      'Đừng dịch "một hai ngày" thành 一或者两天 hoặc nói đảo 二一天; phải ghép trực tiếp theo thứ tự tăng dần thành 一两天, 五六个人.',
    examples: [
      {
        hanzi: '我在北京住两三天。',
        pinyin: 'Wǒ zài Běijīng zhù liǎng sān tiān.',
        vi: 'Tôi ở Bắc Kinh khoảng hai ba ngày.',
      },
      {
        hanzi: '明天有五六个朋友来我家。',
        pinyin: 'Míngtiān yǒu wǔ liù gè péngyou lái wǒ jiā.',
        vi: 'Ngày mai có khoảng năm sáu người bạn đến nhà tôi.',
      },
    ],
    relatedLessonId: 'l-109',
  },
  {
    id: 'gf-h1-053',
    code: 'GF-1-053',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Danh từ thời gian tự làm lượng từ (年 và 天 không kèm 个)',
    pattern: 'Số từ + 年 / 天   vs   Số từ + 个 + 月 / 星期',
    explanationVi:
      'Các đơn vị thời gian 年 (năm) và 天 (ngày) tự mang chức năng lượng từ nên đi thẳng sau số từ mà không cần chèn 个. Ngược lại, khi nói độ dài theo tháng hoặc tuần thì bắt buộc thêm 个 ở giữa như 一个月, 两个星期.',
    vietnamesePitfallVi:
      'Nhiều học viên thêm thừa 个 thành 一年个 hoặc 三个天; hãy ghi nhớ cặp đối chiếu đúng là 一年, 三天 nhưng 一个月, 两个星期.',
    examples: [
      {
        hanzi: '我学汉语学了两年。',
        pinyin: 'Wǒ xué Hànyǔ xué le liǎng nián.',
        vi: 'Tôi học tiếng Trung được hai năm rồi.',
      },
      {
        hanzi: '下个月我要去上海住五天。',
        pinyin: 'Xià ge yuè wǒ yào qù Shànghǎi zhù wǔ tiān.',
        vi: 'Tháng sau tôi sẽ đi Thượng Hải ở năm ngày.',
      },
    ],
    relatedLessonId: 'l-112',
  },
  {
    id: 'gf-h1-054',
    code: 'GF-1-054',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Cụm từ',
    title: 'Cách tạo số thứ tự cơ bản bằng tiền tố 第',
    pattern: '第 + 一 / 二 / 三…… (không dùng 两)',
    explanationVi:
      'Thêm tiền tố 第 (dì) ngay trước số từ để biến số đếm thành số thứ tự như 第一 (thứ nhất), 第二 (thứ hai). Sau 第 có thể kết hợp với lượng từ và danh từ (第一本书) hoặc đứng trước danh từ thời gian không cần 个 (第一天).',
    vietnamesePitfallVi:
      'Trong số thứ tự luôn dùng 二 (第二) chứ tuyệt đối không dùng 两 (sai: 第两); đồng thời nhớ không nói 第一天 thành 第一个天.',
    examples: [
      {
        hanzi: '这是我第一次来中国。',
        pinyin: 'Zhè shì wǒ dì-yī cì lái Zhōngguó.',
        vi: 'Đây là lần đầu tiên tôi đến Trung Quốc.',
      },
      {
        hanzi: '第二个杯子是爸爸的。',
        pinyin: 'Dì-èr gè bēizi shì bàba de.',
        vi: 'Cái cốc thứ hai là của bố.',
      },
    ],
    relatedLessonId: 'l-109',
  },
  {
    id: 'gf-h1-055',
    code: 'GF-1-055',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Đại từ nghi vấn lựa chọn 哪 (哪 + Lượng từ + Danh từ)',
    pattern: '哪 + Lượng từ + Danh từ？',
    explanationVi:
      '哪 (nǎ - thanh 3) dùng để hỏi lựa chọn một đối tượng cụ thể trong một nhóm người hoặc đồ vật ("cái nào / người nào / quyển nào"). Giữa 哪 và danh từ thông thường cần có lượng từ phù hợp đi kèm.',
    vietnamesePitfallVi:
      'Người Việt hay lược bỏ lượng từ và nói nhầm 哪书 hoặc nhầm thanh điệu thành 那本书 (quyển sách kia); đúng phải đọc thanh 3 là 哪本书.',
    examples: [
      {
        hanzi: '你想买哪本书？',
        pinyin: 'Nǐ xiǎng mǎi nǎ běn shū?',
        vi: 'Bạn muốn mua quyển sách nào?',
      },
      {
        hanzi: '哪个人是你哥哥？',
        pinyin: 'Nǎge rén shì nǐ gēge?',
        vi: 'Người nào là anh trai của bạn?',
      },
    ],
    relatedLessonId: 'l-108',
  },
  {
    id: 'gf-h1-056',
    code: 'GF-1-056',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Đại từ nghi vấn 怎么了 hỏi tình huống bất thường',
    pattern: 'Chủ ngữ + 怎么了？',
    explanationVi:
      'Cụm 怎么了 (zěnme le) đặt ở cuối câu để hỏi thăm khi thấy đối phương có biểu hiện khác thường, khó chịu hoặc xảy ra sự cố ("làm sao thế? / có chuyện gì vậy?"). Cách nói này thân mật và rất phổ biến trong khẩu ngữ.',
    vietnamesePitfallVi:
      'Khác với 怎么 + Động từ (hỏi cách làm), 怎么了 không đứng trước động từ chính và không cần thêm 吗 ở cuối câu.',
    examples: [
      {
        hanzi: '你怎么了？不舒服吗？',
        pinyin: 'Nǐ zěnme le? Bù shūfu ma?',
        vi: 'Bạn làm sao thế? Trong người không khỏe à?',
      },
      {
        hanzi: '外面怎么了？人这么多。',
        pinyin: 'Wàimiàn zěnme le? Rén zhème duō.',
        vi: 'Bên ngoài có chuyện gì thế? Sao đông người vậy.',
      },
    ],
    relatedLessonId: 'l-118',
  },
  {
    id: 'gf-h1-057',
    code: 'GF-1-057',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Động từ 姓 (họ) và 叫 (tên) khi tự giới thiệu',
    pattern: 'Chủ ngữ + 姓 + Họ   |   Chủ ngữ + 叫 + Họ tên hoặc Tên',
    explanationVi:
      'Động từ 姓 (xìng) chỉ mang tân ngữ là họ (ví dụ: 姓王, 姓李). Động từ 叫 (jiào) dùng để nêu tên riêng hoặc đầy đủ họ và tên; khi giới thiệu trang trọng, người nói thường nêu họ bằng 姓 trước rồi nói tên bằng 叫.',
    vietnamesePitfallVi:
      'Không được đặt cả họ lẫn tên sau 姓 (sai: 我姓王明) và khi hỏi họ lịch sự dùng 您贵姓？ chứ không nói 你叫什么姓？.',
    examples: [
      {
        hanzi: '我姓王，叫王明。',
        pinyin: 'Wǒ xìng Wáng, jiào Wáng Míng.',
        vi: 'Tôi họ Vương, tên là Vương Minh.',
      },
      {
        hanzi: '我们的老师姓李，她是北京人。',
        pinyin: 'Wǒmen de lǎoshī xìng Lǐ, tā shì Běijīng rén.',
        vi: 'Cô giáo của chúng tôi họ Lý, cô ấy là người Bắc Kinh.',
      },
    ],
    relatedLessonId: 'l-108',
  },
  {
    id: 'gf-h1-058',
    code: 'GF-1-058',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu cầu khiến lịch sự với động từ 请',
    pattern: '请 + Động từ + (Tân ngữ)   |   请 + Đại từ + Động từ + (Tân ngữ)',
    explanationVi:
      'Đặt 请 (qǐng) ở đầu câu hoặc trước người nghe để biến mệnh lệnh thành lời mời, đề nghị lịch sự ("xin mời / vui lòng"). Khi muốn nhờ ai làm gì cụ thể, chèn đại từ hoặc tên người ngay giữa 请 và động từ.',
    vietnamesePitfallVi:
      'Không đặt 请 ở cuối câu như "坐下，请"; luôn đặt 请 trước động từ hoặc trước đối tượng tiếp nhận lời mời.',
    examples: [
      {
        hanzi: '请坐，你想喝茶还是喝水？',
        pinyin: 'Qǐng zuò, nǐ xiǎng hē chá háishi hē shuǐ?',
        vi: 'Mời ngồi, bạn muốn uống trà hay uống nước?',
      },
      {
        hanzi: '请大家听老师读。',
        pinyin: 'Qǐng dàjiā tīng lǎoshī dú.',
        vi: 'Mời mọi người nghe giáo viên đọc.',
      },
    ],
    relatedLessonId: 'l-106',
  },
  {
    id: 'gf-h1-059',
    code: 'GF-1-059',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phân biệt phạm vi phủ định 都不 và 不都',
    pattern: 'Chủ ngữ số nhiều + 都不 + Động từ / Tính từ  vs  Chủ ngữ số nhiều + 不都 + Động từ / Tính từ',
    explanationVi:
      'Vị trí của 都 và 不 quyết định hoàn toàn phạm vi phủ định. 都不 nghĩa là phủ định toàn bộ ("tất cả đều không"), còn 不都 nghĩa là phủ định bộ phận ("không phải tất cả đều", có cái có và có cái không).',
    vietnamesePitfallVi:
      'Rất nhiều người học dùng nhầm 都不 khi muốn nói "Chúng tôi không phải ai cũng thích"; trường hợp phủ định một phần phải đổi thứ tự thành 我们不都喜欢.',
    examples: [
      {
        hanzi: '这些书我都不喜欢。',
        pinyin: 'Zhèxiē shū wǒ dōu bù xǐhuan.',
        vi: 'Những quyển sách này tôi đều không thích.',
      },
      {
        hanzi: '他们不都是中国人。',
        pinyin: 'Tāmen bù dōu shì Zhōngguórén.',
        vi: 'Họ không phải tất cả đều là người Trung Quốc.',
      },
    ],
    relatedLessonId: 'l-110',
  },
  {
    id: 'gf-h1-060',
    code: 'GF-1-060',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ mức độ 有(一)点儿 trước tính từ không như ý',
    pattern: 'Chủ ngữ + 有(一)点儿 + Tính từ / Động từ tâm lý',
    explanationVi:
      '有点儿 (hoặc đầy đủ là 有一点儿) đứng trước tính từ để diễn tả mức độ nhẹ ("hơi...") và thường mang sắc thái chưa hài lòng, phàn nàn nhẹ của người nói. Từ 一 có thể lược bỏ trong khẩu ngữ tự nhiên.',
    vietnamesePitfallVi:
      'Tránh ghép 有点儿 với nghĩa khen ngợi thuần túy như 今天有点儿高兴; khi khen nhẹ nên dùng 挺 hoặc 比较.',
    examples: [
      {
        hanzi: '这件衣服有点儿贵。',
        pinyin: 'Zhè jiàn yīfu yǒudiǎnr guì.',
        vi: 'Chiếc áo này hơi đắt một chút.',
      },
      {
        hanzi: '今天有一点儿冷，我不想出去。',
        pinyin: 'Jīntiān yǒu yìdiǎnr lěng, wǒ bù xiǎng chūqù.',
        vi: 'Hôm nay hơi lạnh một chút, tôi không muốn ra ngoài.',
      },
    ],
    relatedLessonId: 'l-115',
  },
  {
    id: 'gf-h1-061',
    code: 'GF-1-061',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ 不太 phủ định nhẹ tính từ và động từ tâm lý',
    pattern: 'Chủ ngữ + 不太 + Tính từ / Động từ tâm lý',
    explanationVi:
      '不太 (bú tài) mang nghĩa "không... lắm", giúp giảm nhẹ sắc thái phủ định để lời nhận xét hoặc từ chối nghe khách quan và lịch sự hơn so với dùng 不 trực tiếp. Không thêm 了 ở cuối câu như mẫu cảm thán 太……了.',
    vietnamesePitfallVi:
      'Người mới hay thêm nhầm 了 vào cuối câu thành 不太好了; nếu muốn nói "không tốt lắm" thì chỉ nói 不太好 (còn 不太好了 lại mang nghĩa "không ổn rồi!").',
    examples: [
      {
        hanzi: '这家商店的东西不太贵。',
        pinyin: 'Zhè jiā shāngdiàn de dōngxi bú tài guì.',
        vi: 'Đồ của cửa hàng này không đắt lắm.',
      },
      {
        hanzi: '我不太喜欢喝咖啡。',
        pinyin: 'Wǒ bú tài xǐhuan hē kāfēi.',
        vi: 'Tôi không thích uống cà phê lắm.',
      },
    ],
    relatedLessonId: 'l-115',
  },
  {
    id: 'gf-h1-062',
    code: 'GF-1-062',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phân biệt động từ năng nguyện 想 (mong muốn) và 要 (cần, ý định)',
    pattern: 'Chủ ngữ + 想 + Động từ   vs   Chủ ngữ + 要 + Động từ / Danh từ',
    explanationVi:
      '想 (xiǎng) biểu thị ước muốn nhẹ nhàng, ý nghĩ trong đầu chưa chắc sẽ thực hiện ngay ("muốn, nghĩ đến"). 要 (yào) thể hiện ý định rõ ràng, nhu cầu cấp thiết hoặc gọi món trực tiếp; khi đi thẳng với danh từ thì dùng 要 chứ không dùng 想.',
    vietnamesePitfallVi:
      'Khi gọi món ở quán, không nói 我想一杯水 mà nói 我要一杯水; khi từ chối lịch sự lại ưu tiên 我不想喝 thay vì 我不要喝.',
    examples: [
      {
        hanzi: '我想买一本汉语书，明天要去书店。',
        pinyin: 'Wǒ xiǎng mǎi yì běn Hànyǔ shū, míngtiān yào qù shūdiàn.',
        vi: 'Tôi muốn mua một quyển sách tiếng Trung, ngày mai tôi sẽ đi hiệu sách.',
      },
      {
        hanzi: '你好，我要一杯热茶。',
        pinyin: 'Nǐ hǎo, wǒ yào yì bēi rè chá.',
        vi: 'Chào bạn, cho tôi một cốc trà nóng.',
      },
    ],
    relatedLessonId: 'l-117',
  },
  {
    id: 'gf-h1-063',
    code: 'GF-1-063',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Động từ năng nguyện 会 dự đoán khả năng xảy ra',
    pattern: 'Chủ ngữ + 会 / 不会 + Động từ / Tính từ + (吗？)',
    explanationVi:
      'Ngoài nghĩa kỹ năng đã học, 会 (huì) còn dùng để phỏng đoán một sự việc có khả năng xảy ra trong tương lai ("sẽ..."). Dạng phủ định là 不会, thể hiện sự tin chắc rằng điều đó sẽ không xảy ra.',
    vietnamesePitfallVi:
      'Khi dự đoán thời tiết như "Ngày mai có mưa không?", phải dùng 会 thành 明天会下雨吗？ thay vì 明天能下雨吗？.',
    examples: [
      {
        hanzi: '明天会下雨吗？我觉得不会。',
        pinyin: 'Míngtiān huì xiàyǔ ma? Wǒ juéde bú huì.',
        vi: 'Ngày mai trời có mưa không? Tôi thấy sẽ không đâu.',
      },
      {
        hanzi: '他明天会来学校吗？',
        pinyin: 'Tā míngtiān huì lái xuéxiào ma?',
        vi: 'Ngày mai cậu ấy có đến trường không?',
      },
    ],
    relatedLessonId: 'l-117',
  },
  {
    id: 'gf-h1-064',
    code: 'GF-1-064',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Trợ từ động thái 了 ngay sau động từ chỉ hành động hoàn thành',
    pattern: 'Chủ ngữ + Động từ + 了 + Số lượng / Định ngữ + Tân ngữ',
    explanationVi:
      'Khác với 了 cuối câu báo biến đổi trạng thái, trợ từ động thái 了 đặt ngay sát sau động từ để khẳng định hành động đã thực hiện xong. Khi phía sau có tân ngữ cụ thể (kèm số lượng hoặc định ngữ), câu thường kết thúc tự nhiên và không bắt buộc lặp lại 了 cuối câu.',
    vietnamesePitfallVi:
      'Không đặt 了 sau cả cụm động tân khi có số lượng (sai: 我买三本书了 thay vì muốn nhấn mạnh hoàn thành: 我买了三本书); và tuyệt đối bỏ 了 khi phủ định bằng 没.',
    examples: [
      {
        hanzi: '我昨天买了两件新衣服。',
        pinyin: 'Wǒ zuótiān mǎi le liǎng jiàn xīn yīfu.',
        vi: 'Hôm qua tôi đã mua hai chiếc áo mới.',
      },
      {
        hanzi: '爸爸早上喝了一杯牛奶。',
        pinyin: 'Bàba zǎoshang hē le yì bēi niúnǎi.',
        vi: 'Sáng nay bố đã uống một cốc sữa.',
      },
    ],
    relatedLessonId: 'l-111',
  },
  {
    id: 'gf-h1-065',
    code: 'GF-1-065',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Liên từ 和 chỉ nối danh từ hoặc đại từ (không nối mệnh đề)',
    pattern: 'Danh từ / Đại từ thứ nhất + 和 + Danh từ / Đại từ thứ hai',
    explanationVi:
      '和 (hé) đóng vai trò liên từ chỉ dùng để nối các thành phần đồng loại là danh từ, đại từ hoặc cụm danh từ. Khi có ba đối tượng trở lên, 和 chỉ đặt trước đối tượng cuối cùng, giữa các đối tượng trước dùng dấu phẩy ngược (、).',
    vietnamesePitfallVi:
      'Tuyệt đối không dùng 和 để nối hai động từ rời hoặc hai vế câu như 我吃饭和我睡觉; tiếng Trung chỉ cần dùng dấu phẩy ngắt câu hoặc liên từ phù hợp.',
    examples: [
      {
        hanzi: '我喜欢苹果、香蕉和西瓜。',
        pinyin: 'Wǒ xǐhuan píngguǒ, xiāngjiāo hé xīguā.',
        vi: 'Tôi thích táo, chuối và dưa hấu.',
      },
      {
        hanzi: '他和她都是我的好朋友。',
        pinyin: 'Tā hé tā dōu shì wǒ de hǎo péngyou.',
        vi: 'Anh ấy và cô ấy đều là bạn thân của tôi.',
      },
    ],
    relatedLessonId: 'l-116',
  },
  {
    id: 'gf-h1-066',
    code: 'GF-1-066',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Cụm từ',
    title: 'Cụm từ chỉ vị trí với phương vị từ (上面, 下面, 里面, 外面, 前面, 后面)',
    pattern: 'Danh từ + 上面 / 下面 / 里面 / 外面 / 前面 / 后面',
    explanationVi:
      'Phương vị từ luôn đứng ngay sau danh từ làm mốc để tạo thành cụm danh từ chỉ vị trí tương đối (ví dụ: trên bàn = 桌子上/上面, trong phòng = 房间里面). Cụm này có thể đứng sau 在 hoặc làm chủ ngữ trong câu có 有.',
    vietnamesePitfallVi:
      'Người Việt hay nói theo trật tự "trên bàn" thành 上面桌子; tiếng Trung bắt buộc đảo danh từ làm mốc lên trước thành 桌子上面.',
    examples: [
      {
        hanzi: '小猫在椅子下面睡觉。',
        pinyin: 'Xiǎo māo zài yǐzi xiàmiàn shuìjiào.',
        vi: 'Con mèo nhỏ đang ngủ ở dưới ghế.',
      },
      {
        hanzi: '商店前面有一家医院。',
        pinyin: 'Shāngdiàn qiánmiàn yǒu yì jiā yīyuàn.',
        vi: 'Phía trước cửa hàng có một bệnh viện.',
      },
    ],
    relatedLessonId: 'l-114',
  },
  {
    id: 'gf-h1-067',
    code: 'GF-1-067',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Động từ 在 độc lập biểu thị vị trí tồn tại của người và vật',
    pattern: 'Chủ ngữ (người / vật xác định) + 在 / 不在 + Địa điểm / Phương vị',
    explanationVi:
      'Khi không đi kèm động từ hành động phía sau, 在 (zài) đóng vai trò động từ chính mang nghĩa "ở tại". Dạng phủ định dùng 不在 và câu hỏi vị trí dùng 在哪儿？.',
    vietnamesePitfallVi:
      'Đừng ghép cả 在 và 有 như 我的书在有桌子上; chủ ngữ đã xác định (我的书, 妈妈) luôn dùng 在 đi thẳng đến địa điểm.',
    examples: [
      {
        hanzi: '妈妈现在在家，爸爸不在家。',
        pinyin: 'Māma xiànzài zài jiā, bàba bú zài jiā.',
        vi: 'Mẹ hiện đang ở nhà, bố không ở nhà.',
      },
      {
        hanzi: '你的手机在桌子上面。',
        pinyin: 'Nǐ de shǒujī zài zhuōzi shàngmiàn.',
        vi: 'Điện thoại của bạn ở trên mặt bàn.',
      },
    ],
    relatedLessonId: 'l-114',
  },
  {
    id: 'gf-h1-068',
    code: 'GF-1-068',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ 在 kết hợp 呢 biểu thị hành động đang tiếp diễn',
    pattern: 'Chủ ngữ + 在 + Động từ + (Tân ngữ) + (呢)',
    explanationVi:
      'Đặt phó từ 在 trước động từ (có thể thêm trợ từ ngữ khí 呢 cuối câu) để nhấn mạnh hành động đang diễn ra ngay tại thời điểm nói. Dạng phủ định dùng 没(有) chứ không dùng 不在.',
    vietnamesePitfallVi:
      'Khi muốn nói "Tôi không đang xem tivi", không nói 我不在看电视 mà phải nói 我没在看电视 hoặc 我没看电视.',
    examples: [
      {
        hanzi: '你在做什么呢？我在看书呢。',
        pinyin: 'Nǐ zài zuò shénme ne? Wǒ zài kànshū ne.',
        vi: 'Bạn đang làm gì thế? Tôi đang đọc sách đây.',
      },
      {
        hanzi: '姐姐在给朋友打电话呢。',
        pinyin: 'Jiějie zài gěi péngyou dǎ diànhuà ne.',
        vi: 'Chị gái đang gọi điện thoại cho bạn.',
      },
    ],
    relatedLessonId: 'l-114',
  },
  {
    id: 'gf-h1-069',
    code: 'GF-1-069',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Lặp lại động từ đơn âm tiết để làm dịu giọng điệu',
    pattern: 'Chủ ngữ + Động từ lặp lại (看看 / 听一听) + (Tân ngữ)',
    explanationVi:
      'Lặp lại động từ đơn âm tiết theo dạng AA (看看) hoặc A一A (看一看) giúp diễn tả hành động diễn ra nhanh, thử làm một chút hoặc làm lời mời nghe nhẹ nhàng, thân mật hơn. Trong dạng A一A, chữ 一 đọc thanh nhẹ.',
    vietnamesePitfallVi:
      'Động từ đã lặp lại không đi kèm phó từ mức độ như 很 hoặc 非常, và cũng không mang tân ngữ số lượng cụ thể dài phía sau.',
    examples: [
      {
        hanzi: '我想看看你的新手机。',
        pinyin: 'Wǒ xiǎng kànkan nǐ de xīn shǒujī.',
        vi: 'Tôi muốn xem thử điện thoại mới của bạn một chút.',
      },
      {
        hanzi: '请大家听一听这个句子。',
        pinyin: 'Qǐng dàjiā tīng yi tīng zhège jùzi.',
        vi: 'Mời mọi người nghe thử câu này một chút.',
      },
    ],
    relatedLessonId: 'l-116',
  },
  {
    id: 'gf-h1-070',
    code: 'GF-1-070',
    level: 1,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Cấu trúc toàn thể 每 + (Lượng từ) + Danh từ + 都',
    pattern: '每 + (Lượng từ) + Danh từ + 都 + Động từ / Tính từ',
    explanationVi:
      '每 (měi - mỗi) chỉ từng cá thể trong một tập hợp và thường đi thành cặp cố định với phó từ 都 (đều) đặt ngay trước động từ hoặc tính từ. Với 天 và 年 thì không thêm 个 (每天, 每年), còn với danh từ thông thường cần lượng từ đi kèm.',
    vietnamesePitfallVi:
      'Người Việt hay quên chữ 都 phía sau và nói nhầm 每天我学汉语; trong tiếng Trung chuẩn nên bổ sung 都 thành 我每天都学汉语 để câu trọn ý.',
    examples: [
      {
        hanzi: '我每天都喝两杯水。',
        pinyin: 'Wǒ měitiān dōu hē liǎng bēi shuǐ.',
        vi: 'Mỗi ngày tôi đều uống hai cốc nước.',
      },
      {
        hanzi: '每个学生今天都很高兴。',
        pinyin: 'Měi gè xuésheng jīntiān dōu hěn gāoxìng.',
        vi: 'Hôm nay học sinh nào cũng đều rất vui.',
      },
    ],
    relatedLessonId: 'l-110',
  },
];
