/**
 * =========================================================================
 * HANZIGO — GÓI MỞ RỘNG NGỮ PHÁP HSK 1 CHUẨN GF 0025-2021 (28 ĐIỂM)
 * =========================================================================
 * Bổ sung từ 20 điểm lõi lên trọn bộ 48 điểm ngữ pháp bậc 1 chuẩn HSK 3.0.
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
];
