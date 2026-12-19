/**
 * =========================================================================
 * HANZIGO — GÓI MỞ RỘNG NGỮ PHÁP HSK 4 CHUẨN GF 0025-2021 (56 ĐIỂM)
 * =========================================================================
 * Bổ sung từ 20 điểm lõi lên trọn bộ 76 điểm ngữ pháp bậc 4 chuẩn HSK 3.0.
 * Không trùng công thức với 20 bài lõi HSK 4.
 * =========================================================================
 */

export const HSK4_GRAMMAR_EXPANSION = [
  {
    id: 'gf-h4-021',
    code: 'GF-4-021',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Câu phức nhượng bộ giả định với 即使……也……',
    pattern: '即使 + Giả thiết cực đoan， + Chủ ngữ + 也 + Kết quả không đổi',
    explanationVi:
      'Dùng để nêu một tình huống giả định (chưa xảy ra hoặc có tính cực đoan), sau đó khẳng định kết quả ở vế sau vẫn không thay đổi. Tương đương "cho dù... cũng...".',
    vietnamesePitfallVi:
      'Người Việt hay nhầm 即使 với 虽然 hoặc 尽管. Dùng 虽然 / 尽管 cho sự việc có thật đã hoặc đang xảy ra; dùng 即使 cho điều kiện giả định và vế sau bắt buộc đi với 也 (không dùng 但是).',
    examples: [
      {
        hanzi: '即使明天下大雨，我们也要按时出发。',
        pinyin: 'Jíshǐ míngtiān xià dàyǔ, wǒmen yě yào ànshí chūfā.',
        vi: 'Cho dù ngày mai trời mưa to, chúng tôi cũng sẽ xuất phát đúng giờ.',
      },
      {
        hanzi: '这个问题即使再难，他也会想办法解决。',
        pinyin: 'Zhège wèntí jíshǐ zài nán, tā yě huì xiǎng bànfǎ jiějué.',
        vi: 'Vấn đề này cho dù khó hơn nữa, anh ấy cũng sẽ tìm cách giải quyết.',
      },
    ],
    relatedLessonId: 'l-401',
  },
  {
    id: 'gf-h4-022',
    code: 'GF-4-022',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Câu phức nhượng bộ thực tế với 尽管……还是……',
    pattern: '尽管 + Sự thật nhượng bộ， + Chủ ngữ + 还是 / 但是 / 可是 + Kết quả',
    explanationVi:
      'Thừa nhận một sự việc hoặc tình huống là có thật ở vế trước, nhưng nhấn mạnh vế sau vẫn đi ngược lại hoặc không chịu ảnh hưởng bởi tình huống đó. Tương đương "mặc dù... nhưng vẫn...".',
    vietnamesePitfallVi:
      'Khác với 即使 mang nghĩa giả định, 尽管 dùng cho sự việc đã xác thực. Tránh ghép 尽管 với 也; hãy ghép với 还是, 但是, 可是 hoặc 仍然.',
    examples: [
      {
        hanzi: '尽管工作很忙，她还是每天坚持锻炼身体。',
        pinyin: 'Jǐnguǎn gōngzuò hěn máng, tā háishì měitiān jiānchí duànliàn shēntǐ.',
        vi: 'Mặc dù công việc rất bận, cô ấy vẫn kiên trì rèn luyện sức khỏe mỗi ngày.',
      },
      {
        hanzi: '尽管天气已经很冷了，公园里还是有不少人散步。',
        pinyin: 'Jǐnguǎn tiānqì yǐjīng hěn lěng le, gōngyuán lǐ háishì yǒu bùshǎo rén sànbù.',
        vi: 'Mặc dù thời tiết đã rất lạnh rồi, trong công viên vẫn có không ít người đi dạo.',
      },
    ],
    relatedLessonId: 'l-401',
  },
  {
    id: 'gf-h4-023',
    code: 'GF-4-023',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Liên từ chuyển ngoặt nhẹ 不过',
    pattern: 'Mệnh đề 1， + 不过 + Mệnh đề 2 (bổ sung hoặc chuyển ý nhẹ)',
    explanationVi:
      'Dùng trong văn nói và giao tiếp hằng ngày để chuyển ý nhẹ nhàng, bổ sung thêm một chi tiết hoặc điều kiện hạn chế cho vế trước. Sắc thái nhẹ và tự nhiên hơn 但是.',
    vietnamesePitfallVi:
      '不过 còn có thể là phó từ đứng sau tính từ hoặc động từ chỉ mức độ ("...quá/lắm" như 清楚不过). Khi làm liên từ chuyển ý, 不过 luôn đứng ở đầu vế sau và thường đi sau dấu phẩy.',
    examples: [
      {
        hanzi: '这件衣服样式不错，不过价格稍微贵了一点儿。',
        pinyin: 'Zhè jiàn yīfu yàngshì búcuò, búguò jiàgé shāowēi guì le yìdiǎnr.',
        vi: 'Bộ quần áo này kiểu dáng khá đẹp, có điều giá hơi đắt một chút.',
      },
      {
        hanzi: '我可以帮你修改报告，不过你得先发给我。',
        pinyin: 'Wǒ kěyǐ bāng nǐ xiūgǎi bàogào, búguò nǐ děi xiān fā gěi wǒ.',
        vi: 'Tôi có thể giúp bạn sửa báo cáo, nhưng bạn phải gửi cho tôi trước đã.',
      },
    ],
    relatedLessonId: 'l-402',
  },
  {
    id: 'gf-h4-024',
    code: 'GF-4-024',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Liên từ chuyển ngoặt trang trọng 然而',
    pattern: 'Mệnh đề / Câu 1， + 然而（，） + Mệnh đề / Câu 2',
    explanationVi:
      'Biểu thị sự tương phản hoặc chuyển ngoặt rõ rệt giữa hai ý, thường dùng trong văn viết, bài nghị luận, báo chí hoặc thuyết trình trang trọng. Tương đương "tuy nhiên / song".',
    vietnamesePitfallVi:
      'Tránh dùng 然而 trong câu trò chuyện thân mật như hỏi mua đồ hay rủ bạn đi ăn (nên dùng 可是 hoặc 不过). Ngoài ra, không đặt 虽然 cùng 然而 theo thói quen quá cứng trong hội thoại.',
    examples: [
      {
        hanzi: '大家都以为比赛会轻松获胜，然而结果却出乎意料。',
        pinyin: 'Dàjiā dōu yǐwéi bǐsài huì qīngsōng huòshèng, ránér jiéguǒ què chūhū yìliào.',
        vi: 'Mọi người đều tưởng trận đấu sẽ thắng dễ dàng, tuy nhiên kết quả lại ngoài dự đoán.',
      },
      {
        hanzi: '他制定了详细的计划，然而在执行过程中遇到了很多困难。',
        pinyin: 'Tā zhìdìng le xiángxì de jìhuà, ránér zài zhíxíng guòchéng zhōng yùdào le hěn duō kùnnan.',
        vi: 'Anh ấy đã lập kế hoạch chi tiết, tuy nhiên trong quá trình thực hiện lại gặp rất nhiều khó khăn.',
      },
    ],
    relatedLessonId: 'l-402',
  },
  {
    id: 'gf-h4-025',
    code: 'GF-4-025',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Liên từ giả định ngược lại 否则',
    pattern: 'Hành động / Yêu cầu， + 否则 + Hậu quả xấu nếu không làm',
    explanationVi:
      'Có nghĩa là "nếu không thì / bằng không", đứng đầu vế sau để nêu ra kết quả hoặc hậu quả sẽ xảy ra nếu không thực hiện điều đã nói ở vế trước.',
    vietnamesePitfallVi:
      'Không dịch cứng rồi ghép thêm 如果不 vào ngay sau 否则 (sai: 否则如果你不快点), vì bản thân 否则 đã bao hàm nghĩa "nếu không làm như vậy".',
    examples: [
      {
        hanzi: '你必须提前预约，否则今天可能排不上号。',
        pinyin: 'Nǐ bìxū tíqián yùyuē, fǒuzé jīntiān kěnéng pái bú shàng hào.',
        vi: 'Bạn bắt buộc phải đặt lịch trước, nếu không thì hôm nay có thể không lấy được số.',
      },
      {
        hanzi: '平时要多复习，否则考试的时候容易紧张。',
        pinyin: 'Píngshí yào duō fùxí, fǒuzé kǎoshì de shíhou róngyì jǐnzhāng.',
        vi: 'Bình thường cần ôn tập nhiều, bằng không lúc thi rất dễ căng thẳng.',
      },
    ],
    relatedLessonId: 'l-403',
  },
  {
    id: 'gf-h4-026',
    code: 'GF-4-026',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Liên từ nối tăng tiến song song 并且',
    pattern: 'Động từ / Mệnh đề 1 + （，）并且 + Động từ / Mệnh đề 2',
    explanationVi:
      'Nối hai hành động, tính chất hoặc mệnh đề có cùng chủ ngữ nhằm bổ sung thêm ý ("và / hơn nữa / đồng thời"). Mức độ trang trọng hơn 并 và rõ ý tăng tiến hơn 和.',
    vietnamesePitfallVi:
      'Người Việt hay dùng 和 để nối hai câu dài (sai: 他会说中文和他会写汉字). Khi nối hai cụm động từ hoặc hai vế câu mang ý bổ sung, phải dùng 并且 hoặc 而且.',
    examples: [
      {
        hanzi: '这位设计师经验丰富，并且工作态度非常认真。',
        pinyin: 'Zhè wèi shèjìshī jīngyàn fēngfù, bìngqiě gōngzuò tàidù fēicháng rènzhēn.',
        vi: 'Nhà thiết kế này giàu kinh nghiệm, hơn nữa thái độ làm việc vô cùng nghiêm túc.',
      },
      {
        hanzi: '他认真听取了大家的意见，并且及时修改了方案。',
        pinyin: 'Tā rènzhēn tīngqǔ le dàjiā de yìjiàn, bìngqiě jíshí xiūgǎi le fāngàn.',
        vi: 'Anh ấy lắng nghe kỹ ý kiến của mọi người và kịp thời sửa đổi phương án.',
      },
    ],
    relatedLessonId: 'l-403',
  },
  {
    id: 'gf-h4-027',
    code: 'GF-4-027',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Liên từ bổ sung lý do mạnh 况且',
    pattern: 'Lý do 1， + 况且 + Lý do 2（+ 也 / 还）',
    explanationVi:
      'Dùng để đưa thêm một lý do thuyết phục nữa cho kết luận đã nêu, mang nghĩa "huống chi / vả lại / hơn nữa". Thường đi kèm phó từ 也 hoặc 还 ở vế sau.',
    vietnamesePitfallVi:
      '况且 chỉ bổ sung thêm lý do cùng chiều để củng cố lập luận, không dùng để nối hai hành động xảy ra nối tiếp nhau theo thời gian (khác với 然后 hay 并且).',
    examples: [
      {
        hanzi: '现在时间不早了，况且外面还在下雨，你就别出门了。',
        pinyin: 'Xiànzài shíjiān bù zǎo le, kuàngqiě wàimiàn hái zài xiàyǔ, nǐ jiù bié chūmén le.',
        vi: 'Giờ cũng không còn sớm nữa, vả lại bên ngoài vẫn đang mưa, bạn đừng ra ngoài nữa.',
      },
      {
        hanzi: '这份工作离家很近，况且工资待遇也不错。',
        pinyin: 'Zhè fèn gōngzuò lí jiā hěn jìn, kuàngqiě gōngzī dàiyù yě búcuò.',
        vi: 'Công việc này rất gần nhà, huống chi lương thưởng đãi ngộ cũng khá tốt.',
      },
    ],
    relatedLessonId: 'l-404',
  },
  {
    id: 'gf-h4-028',
    code: 'GF-4-028',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Tăng tiến cực đoan với 甚至（连）',
    pattern: 'Trường hợp thông thường， + 甚至（连） + Đối tượng nổi bật nhất + 也 / 都 + Vị ngữ',
    explanationVi:
      'Đặt một ví dụ cực đoan, khó ngờ nhất ở vế sau để nhấn mạnh mức độ cao của sự việc ("thậm chí ngay cả... cũng..."). Thường phối hợp cùng 连 và 也 / 都.',
    vietnamesePitfallVi:
      'Khi có danh từ nằm sau 甚至, nên chèn thêm 连 và cuối cụm phải giữ 也 hoặc 都 để câu tròn nghĩa. Tránh bỏ sót 也 / 都 khiến câu thiếu liên kết.',
    examples: [
      {
        hanzi: '他忙起来经常忘记吃饭，甚至连周末都在加班。',
        pinyin: 'Tā máng qǐlái jīngcháng wàngjì chīfàn, shènzhì lián zhōumò dōu zài jiābān.',
        vi: 'Anh ấy bận lên là hay quên ăn cơm, thậm chí ngay cả cuối tuần cũng tăng ca.',
      },
      {
        hanzi: '这家老店特别有名，甚至很多外国游客都专门来品尝。',
        pinyin: 'Zhè jiā lǎodiàn tèbié yǒumíng, shènzhì hěn duō wàiguó yóukè dōu zhuānmén lái pǐncháng.',
        vi: 'Quán lâu năm này cực kỳ nổi tiếng, thậm chí rất nhiều du khách nước ngoài cũng đặc biệt tìm đến thưởng thức.',
      },
    ],
    relatedLessonId: 'l-404',
  },
  {
    id: 'gf-h4-029',
    code: 'GF-4-029',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ biểu thị trái ngược dự kiến 反而',
    pattern: 'Tình huống / Hành động ban đầu， + （Chủ ngữ）+ 反而 + Kết quả trái ngược',
    explanationVi:
      'Chỉ kết quả xảy ra hoàn toàn ngược lại với điều mong đợi hoặc lẽ thường. Tương đương "trái lại / ngược lại / lại còn".',
    vietnamesePitfallVi:
      'Lưu ý vị trí: nếu có chủ ngữ ở vế sau, 反而 thường đứng ngay sau chủ ngữ hoặc đứng đầu vế sau; nhưng không dùng 反而 khi chỉ nêu sự đối chiếu tĩnh giữa hai sự vật (khi đó dùng 而 hoặc 相反).',
    examples: [
      {
        hanzi: '吃了药以后，他的头不但没好，反而更疼了。',
        pinyin: 'Chī le yào yǐhòu, tā de tóu búdàn méi hǎo, fǎnér gèng téng le.',
        vi: 'Sau khi uống thuốc, đầu cậu ấy không những chẳng đỡ mà trái lại còn đau hơn.',
      },
      {
        hanzi: '批评没有让他放弃，反而激发了他学习的动力。',
        pinyin: 'Pīpíng méiyǒu ràng tā fàngqì, fǎnér jīfā le tā xuéxí de dònglì.',
        vi: 'Lời phê bình không khiến anh ấy bỏ cuộc, ngược lại còn khơi dậy động lực học tập.',
      },
    ],
    relatedLessonId: 'l-405',
  },
  {
    id: 'gf-h4-030',
    code: 'GF-4-030',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ xác nhận đúng như dự đoán 果然',
    pattern: 'Dự đoán / Lời nói trước， + Chủ ngữ + 果然 + Kết quả trùng khớp',
    explanationVi:
      'Biểu thị sự việc thực tế xảy ra đúng hệt như điều người nói hoặc người khác đã dự đoán, nghe nói hoặc suy đoán trước đó. Tương đương "quả nhiên / đúng như dự đoán".',
    vietnamesePitfallVi:
      'Nhiều người nhầm 果然 với 竟然. Nhớ rằng 果然 dùng khi kết quả ĐÚNG như dự đoán, còn 竟然 dùng khi kết quả bất ngờ TRÁI ngược suy nghĩ.',
    examples: [
      {
        hanzi: '天气预报说下午会下雪，下午果然飘起了雪花。',
        pinyin: 'Tiānqì yùbào shuō xiàwǔ huì xiàxuě, xiàwǔ guǒrán piāo qǐ le xuěhuā.',
        vi: 'Dự báo thời tiết nói chiều sẽ có tuyết, buổi chiều quả nhiên tuyết bắt đầu rơi.',
      },
      {
        hanzi: '大家说这家餐厅菜很好吃，来尝了一下果然名不虚传。',
        pinyin: 'Dàjiā shuō zhè jiā cāntīng cài hěn hǎochī, lái cháng le yíxià guǒrán míngbùxūchuán.',
        vi: 'Mọi người nói quán ăn này món rất ngon, đến nếm thử quả nhiên danh bất hư truyền.',
      },
    ],
    relatedLessonId: 'l-405',
  },
  {
    id: 'gf-h4-031',
    code: 'GF-4-031',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ bày tỏ bất ngờ 竟然',
    pattern: 'Chủ ngữ + 竟然 + Động từ / Tính từ + （了）',
    explanationVi:
      'Nhấn mạnh sự ngạc nhiên, khó tin trước một sự việc đã xảy ra hoàn toàn ngoài dự liệu. Tương đương "không ngờ / lại dám / vậy mà lại".',
    vietnamesePitfallVi:
      '竟然 chủ yếu dùng cho sự việc đã hoặc đang diễn ra, không dùng cho câu cầu khiến hay giả định tương lai. Trong văn nói có thể gặp 居然 với sắc thái tương tự.',
    examples: [
      {
        hanzi: '平时最守时的他，今天竟然迟到了半个小时。',
        pinyin: 'Píngshí zuì shǒushí de tā, jīntiān jìngrán chídào le bàn ge xiǎoshí.',
        vi: 'Người bình thường đúng giờ nhất như anh ấy, hôm nay không ngờ lại đi muộn nửa tiếng.',
      },
      {
        hanzi: '这么复杂的问题，你竟然十分钟就解决了！',
        pinyin: 'Zhème fùzá de wèntí, nǐ jìngrán shí fēnzhōng jiù jiějué le!',
        vi: 'Vấn đề phức tạp thế này mà bạn không ngờ chỉ mười phút đã giải quyết xong rồi!',
      },
    ],
    relatedLessonId: 'l-406',
  },
  {
    id: 'gf-h4-032',
    code: 'GF-4-032',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ truy hỏi và khẳng định kết quả 到底',
    pattern: 'Chủ ngữ + 到底 + Đại từ nghi vấn / Câu hỏi? ｜ Chủ ngữ + 到底 + Kết quả cuối cùng',
    explanationVi:
      'Có hai cách dùng chính: (1) trong câu hỏi để truy vấn rốt cuộc sự thật thế nào ("rốt cuộc / suy cho cùng"); (2) trong câu trần thuật để nhấn mạnh kết quả cuối cùng sau quá trình dài ("cuối cùng cũng").',
    vietnamesePitfallVi:
      'Trong câu hỏi có từ nghi vấn (谁, 什么, 怎么), 到底 đứng trước động từ hoặc trước chủ ngữ; không dùng 到底 cho câu hỏi đơn thuần không có sắc thái truy hỏi, gặng hỏi.',
    examples: [
      {
        hanzi: '你今天到底去不去参加同学聚会？快告诉我吧。',
        pinyin: 'Nǐ jīntiān dàodǐ qù bu qù cānjiā tóngxué jùhuì? Kuài gàosu wǒ ba.',
        vi: 'Hôm nay rốt cuộc bạn có đi dự buổi họp lớp không? Mau nói cho tôi biết đi.',
      },
      {
        hanzi: '经过三个月的努力，这个项目到底成功完成了。',
        pinyin: 'Jīngguò sān ge yuè de nǔlì, zhège xiàngmù dàodǐ chénggōng wánchéng le.',
        vi: 'Sau ba tháng nỗ lực, dự án này cuối cùng cũng đã hoàn thành thành công.',
      },
    ],
    relatedLessonId: 'l-406',
  },
  {
    id: 'gf-h4-033',
    code: 'GF-4-033',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ nhấn mạnh mức độ khoa trương 简直',
    pattern: 'Chủ ngữ + 简直 + Tính từ / Cụm động từ / Cách nói ví von',
    explanationVi:
      'Diễn tả mức độ cao đến mức gần như hoàn toàn hoặc tưởng chừng khó tin, mang sắc thái phóng đại biểu cảm ("thật sự đúng là / cứ như / gần như").',
    vietnamesePitfallVi:
      'Khi đi trước tính từ, thường đi cùng cụm nhấn mạnh (như 简直太棒了, 简直不敢相信). Tránh ghép 简直 với các phó từ chỉ mức độ nhẹ như 有点儿 hay 稍微.',
    examples: [
      {
        hanzi: '今天的风大得简直让人站不稳。',
        pinyin: 'Jīntiān de fēng dà de jiǎnzhí ràng rén zhàn bù wěn.',
        vi: 'Gió hôm nay lớn đến mức gần như khiến người ta đứng không vững.',
      },
      {
        hanzi: '他的普通话说得这么标准，简直跟中国人一样。',
        pinyin: 'Tā de pǔtōnghuà shuō de zhème biāozhǔn, jiǎnzhí gēn Zhōngguórén yíyàng.',
        vi: 'Tiếng phổ thông của cậu ấy nói chuẩn đến mức cứ như người Trung Quốc vậy.',
      },
    ],
    relatedLessonId: 'l-407',
  },
  {
    id: 'gf-h4-034',
    code: 'GF-4-034',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ biểu thị sự chân thực, mức độ cao 实在',
    pattern: 'Chủ ngữ + 实在 + Tính từ / Động từ tâm lý (+ 了)',
    explanationVi:
      'Khi làm phó từ, 实在 mang nghĩa "quả thật / thật sự quá", thường bộc lộ cảm xúc chân thực hoặc bất lực. Ngoài ra 实在 còn là tính từ nghĩa là "chân thật, thực tế".',
    vietnamesePitfallVi:
      'Khác với 确实 thiên về xác nhận sự thật khách quan, 实在 giàu cảm xúc cá nhân hơn và hay đi kèm với 太 hoặc 是 để tăng độ cảm thán (实在不好意思, 实在是太累了).',
    examples: [
      {
        hanzi: '不好意思，我今天实在太忙了，没法陪你去机场。',
        pinyin: 'Bù hǎoyìsi, wǒ jīntiān shízài tài máng le, méifǎ péi nǐ qù jīchǎng.',
        vi: 'Ngại quá, hôm nay tôi thật sự bận quá, không thể đi cùng bạn ra sân bay được.',
      },
      {
        hanzi: '这本小说的内容实在太精彩了，我一口气看完了。',
        pinyin: 'Zhè běn xiǎoshuō de nèiróng shízài tài jīngcǎi le, wǒ yìkǒuqì kànwán le.',
        vi: 'Nội dung cuốn tiểu thuyết này thật sự quá hấp dẫn, tôi đọc một mạch hết luôn.',
      },
    ],
    relatedLessonId: 'l-407',
  },
  {
    id: 'gf-h4-035',
    code: 'GF-4-035',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ xác nhận khách quan 确实',
    pattern: 'Chủ ngữ + 确实 + Động từ / Tính từ / 是……',
    explanationVi:
      'Dùng để thừa nhận hoặc xác nhận một nhận định, tình huống nào đó là đúng sự thật một cách khách quan và chắc chắn. Tương đương "đúng là / quả thật là".',
    vietnamesePitfallVi:
      'Tránh dùng 确实 trong câu cảm thán mạnh kiểu 确实太……了 (nghe kém tự nhiên hơn 实在太……了). Dùng 确实 khi phản hồi ý kiến hoặc chứng thực bằng trải nghiệm.',
    examples: [
      {
        hanzi: '多练习口语确实能很快提高中文表达能力。',
        pinyin: 'Duō liànxí kǒuyǔ quèshí néng hěn kuài tígāo Zhōngwén biǎodá nénglì.',
        vi: 'Luyện nói nhiều quả thật có thể nâng cao nhanh khả năng diễn đạt tiếng Trung.',
      },
      {
        hanzi: '你说得没错，这个方案确实存在一些漏洞。',
        pinyin: 'Nǐ shuō de méicuò, zhège fāngàn quèshí cúnzài yìxiē lòudòng.',
        vi: 'Bạn nói không sai, phương án này đúng là tồn tại một số lỗ hổng.',
      },
    ],
    relatedLessonId: 'l-408',
  },
  {
    id: 'gf-h4-036',
    code: 'GF-4-036',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ chỉ mức độ nhẹ 稍微',
    pattern: 'Chủ ngữ + 稍微 + Động từ / Tính từ + 一点儿 / 一下',
    explanationVi:
      'Biểu thị số lượng không nhiều hoặc mức độ thay đổi rất nhẹ ("một chút / hơi"). Thường xuất hiện cùng 一点儿, 一些 hoặc 一下 ở cuối cụm vị ngữ.',
    vietnamesePitfallVi:
      'Đừng dùng 稍微 giống 有点儿 cho phàn nàn tiêu cực trơ trọi (ví dụ 稍微贵 nghe cụt). Nên thêm 一点儿 hoặc 一些 ở sau (稍微贵一点儿) để câu tự nhiên.',
    examples: [
      {
        hanzi: '请大家稍微安静一下，会议马上就要开始了。',
        pinyin: 'Qǐng dàjiā shāowēi ānjìng yíxià, huìyì mǎshàng jiù yào kāishǐ le.',
        vi: 'Xin mọi người giữ yên lặng một chút, cuộc họp sắp bắt đầu ngay rồi.',
      },
      {
        hanzi: '这道菜如果稍微放少一点儿盐，味道会更好。',
        pinyin: 'Zhè dào cài rúguǒ shāowēi fàng shǎo yìdiǎnr yán, wèidào huì gèng hǎo.',
        vi: 'Món này nếu cho ít muối hơn một chút thì vị sẽ ngon hơn.',
      },
    ],
    relatedLessonId: 'l-408',
  },
  {
    id: 'gf-h4-037',
    code: 'GF-4-037',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ chỉ mức độ tiệm cận 几乎',
    pattern: 'Chủ ngữ + 几乎 + Động từ / Tính từ / Tất cả / Phủ định',
    explanationVi:
      'Chỉ sự việc gần như đạt tới toàn bộ, hoặc suýt nữa thì xảy ra ("gần như / hầu như / suýt nữa"). Thường đi với 全, 都, 所有, 没有 hoặc 忘了.',
    vietnamesePitfallVi:
      '几乎 có thể đứng trước phó từ 都 hoặc 不 / 没, nhưng không đi kèm với số lượng cụ thể chính xác theo nghĩa phỏng đoán (lúc đó dùng 大约).',
    examples: [
      {
        hanzi: '为了准备这场演出，她最近几乎每天都练到半夜。',
        pinyin: 'Wèile zhǔnbèi zhè chǎng yǎnchū, tā zuìjìn jīhū měitiān dōu liàn dào bànyè.',
        vi: 'Để chuẩn bị cho buổi biểu diễn này, gần đây cô ấy hầu như ngày nào cũng tập đến nửa đêm.',
      },
      {
        hanzi: '幸好你提醒了我，我几乎忘了今天要交申请表。',
        pinyin: 'Xìnghǎo nǐ tíxǐng le wǒ, wǒ jīhū wàng le jīntiān yào jiāo shēnqǐngbiǎo.',
        vi: 'May mà bạn nhắc tôi, tôi suýt nữa quên hôm nay phải nộp đơn đăng ký.',
      },
    ],
    relatedLessonId: 'l-409',
  },
  {
    id: 'gf-h4-038',
    code: 'GF-4-038',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ ước lượng số lượng và thời gian 大约',
    pattern: '大约 + Số lượng / Khoảng thời gian / Mốc thời gian',
    explanationVi:
      'Dùng trước từ chỉ số lượng hoặc thời gian để đưa ra con số ước chừng, không tuyệt đối chính xác ("khoảng / chừng / độ").',
    vietnamesePitfallVi:
      'Không ghép 大约 chung với 左右 trong cùng một cụm vì trùng nghĩa ước lượng (sai: 大约十个人左右). Hãy chỉ chọn một trong hai: 大约十个人 hoặc 十个人左右.',
    examples: [
      {
        hanzi: '从这里坐高铁去上海，大约需要四个半小时。',
        pinyin: 'Cóng zhèlǐ zuò gāotiě qù Shànghǎi, dàyuē xūyào sì ge bàn xiǎoshí.',
        vi: 'Từ đây đi tàu cao tốc tới Thượng Hải mất khoảng bốn tiếng rưỡi.',
      },
      {
        hanzi: '昨天参加讲座的学生大约有两百名。',
        pinyin: 'Zuótiān cānjiā jiǎngzuò de xuésheng dàyuē yǒu liǎngbǎi míng.',
        vi: 'Học sinh tham gia buổi tọa đàm hôm qua có khoảng hai trăm em.',
      },
    ],
    relatedLessonId: 'l-409',
  },
  {
    id: 'gf-h4-039',
    code: 'GF-4-039',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ cố gắng hết mức 尽量',
    pattern: 'Chủ ngữ + 尽量 + Động từ (+ Mục tiêu)',
    explanationVi:
      'Biểu thị nỗ lực đạt đến giới hạn tốt nhất trong điều kiện cho phép ("cố gắng hết sức / hết mức có thể"). Thường dùng trong lời hứa hoặc lời khuyên.',
    vietnamesePitfallVi:
      'Lưu ý cách đọc: phó từ cố gắng đọc thanh 4 (jìnliàng), còn động từ/phó từ nghĩa "cố hết sức" cũng cần phân biệt với 尽力 (jìnlì thường đi sau chủ ngữ như 我会尽力 mà không bắt buộc mang tân ngữ động từ phức tạp phía sau).',
    examples: [
      {
        hanzi: '为了保持身体健康，平时要尽量少熬夜。',
        pinyin: 'Wèile bǎochí shēntǐ jiànkāng, píngshí yào jìnliàng shǎo áoyè.',
        vi: 'Để giữ gìn sức khỏe cơ thể, bình thường cần cố gắng hạn chế thức khuya.',
      },
      {
        hanzi: '我今天尽量早点儿回家，陪家人一起吃晚饭。',
        pinyin: 'Wǒ jīntiān jìnliàng zǎodiǎnr huíjiā, péi jiārén yìqǐ chī wǎnfàn.',
        vi: 'Hôm nay tôi cố gắng về nhà sớm chút để ăn tối cùng gia đình.',
      },
    ],
    relatedLessonId: 'l-410',
  },
  {
    id: 'gf-h4-040',
    code: 'GF-4-040',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ chỉ mục đích riêng biệt 专门',
    pattern: 'Chủ ngữ + 专门 + （为 / 给……） + Động từ',
    explanationVi:
      'Nhấn mạnh một hành động, đồ vật hoặc sự sắp xếp được thực hiện riêng cho một người, một mục đích hay một đối tượng cụ thể ("chuyên / đặc biệt để").',
    vietnamesePitfallVi:
      'Tránh dịch "đặc biệt" thành 特别 rồi đặt vào ngữ cảnh chỉ mục đích riêng (sai: 我特别来找你 nghe lệch ý "đặc biệt tìm"); phải dùng 专门来找你.',
    examples: [
      {
        hanzi: '我今天来北京，就是专门来看望大学老师的。',
        pinyin: 'Wǒ jīntiān lái Běijīng, jiùshì zhuānmén lái kànwàng dàxué lǎoshī de.',
        vi: 'Hôm nay tôi đến Bắc Kinh chính là để đặc biệt tới thăm thầy giáo đại học.',
      },
      {
        hanzi: '公司专门安排了一位同事负责接待外国客户。',
        pinyin: 'Gōngsī zhuānmén ānpái le yí wèi tóngshì fùzé jiēdài wàiguó kèhù.',
        vi: 'Công ty đã bố trí riêng một đồng nghiệp phụ trách tiếp đón khách hàng nước ngoài.',
      },
    ],
    relatedLessonId: 'l-410',
  },
  {
    id: 'gf-h4-041',
    code: 'GF-4-041',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ chỉ sự tác động qua lại 互相',
    pattern: 'Chủ ngữ số nhiều + 互相 + Động từ hai âm tiết',
    explanationVi:
      'Biểu thị hai bên hoặc nhiều bên cùng tác động qua lại lẫn nhau ("lẫn nhau / qua lại"). Chủ ngữ thường là số nhiều hoặc kết hợp với 和 / 跟.',
    vietnamesePitfallVi:
      'Động từ theo sau 互相 thường là động từ hai âm tiết (như 帮助, 理解, 尊重, 学习). Với động từ một âm tiết, nên đổi sang 彼此 hoặc thêm thành phần bổ sung.',
    examples: [
      {
        hanzi: '在团队合作中，大家应该互相理解、互相支持。',
        pinyin: 'Zài tuánduì hézuò zhōng, dàjiā yīnggāi hùxiāng lǐjiě, hùxiāng zhīchí.',
        vi: 'Trong hợp tác nhóm, mọi người nên thấu hiểu lẫn nhau và ủng hộ lẫn nhau.',
      },
      {
        hanzi: '好朋友之间最重要的是互相信任。',
        pinyin: 'Hǎo péngyou zhījiān zuì zhòngyào de shì hùxiāng xìnrèn.',
        vi: 'Điều quan trọng nhất giữa những người bạn tốt là tin tưởng lẫn nhau.',
      },
    ],
    relatedLessonId: 'l-411',
  },
  {
    id: 'gf-h4-042',
    code: 'GF-4-042',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ biến đổi tự nhiên 渐渐',
    pattern: 'Chủ ngữ + 渐渐（地） + Động từ / Tính từ + 了 / 起来',
    explanationVi:
      'Miêu tả trạng thái, cảm xúc hoặc cảnh vật thay đổi từng chút một theo thời gian một cách tự nhiên, chậm rãi ("dần dần / từ từ").',
    vietnamesePitfallVi:
      '渐渐 thiên về cảm nhận tự nhiên và văn chương, trong khi 逐渐 thiên về tiến trình có từng bước hoặc giai đoạn rõ ràng (thường dùng trong báo cáo, học thuật).',
    examples: [
      {
        hanzi: '天渐渐黑了下来，街上的路灯陆续亮了起来。',
        pinyin: 'Tiān jiànjiàn hēi le xiàlái, jiē shàng de lùdēng lùxù liàng le qǐlái.',
        vi: 'Trời dần dần tối xuống, đèn đường trên phố lần lượt sáng lên.',
      },
      {
        hanzi: '适应了这里的生活以后，她渐渐喜欢上了这座城市。',
        pinyin: 'Shìyìng le zhèlǐ de shēnghuó yǐhòu, tā jiànjiàn xǐhuan shàng le zhè zuò chéngshì.',
        vi: 'Sau khi thích nghi với cuộc sống nơi đây, cô ấy dần dần yêu mến thành phố này.',
      },
    ],
    relatedLessonId: 'l-411',
  },
  {
    id: 'gf-h4-043',
    code: 'GF-4-043',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ diễn tiến từng bước 逐渐',
    pattern: 'Chủ ngữ + 逐渐 + Động từ / Tính từ biến đổi',
    explanationVi:
      'Biểu thị sự vật phát triển, tăng giảm hoặc chuyển biến theo từng giai đoạn, thường có tính quy luật hoặc xu hướng rõ rệt ("từng bước / dần dần").',
    vietnamesePitfallVi:
      '逐渐 không thể làm định ngữ trực tiếp trước danh từ và ít dùng ở cấu trúc láy âm. Khi nói về thời tiết hay cảm xúc cá nhân dịu lại, 渐渐 nghe mềm mại hơn.',
    examples: [
      {
        hanzi: '随着科技的发展，人们的支付方式逐渐发生了改变。',
        pinyin: 'Suízhe kējì de fāzhǎn, rénmen de zhīfù fāngshì zhújiàn fāshēng le gǎibiàn.',
        vi: 'Cùng với sự phát triển của công nghệ, phương thức thanh toán của mọi người dần thay đổi.',
      },
      {
        hanzi: '经过系统的训练，他的游泳水平逐渐提高了。',
        pinyin: 'Jīngguò xìtǒng de xùnliàn, tā de yóuyǒng shuǐpíng zhújiàn tígāo le.',
        vi: 'Qua quá trình tập luyện bài bản, trình độ bơi lội của cậu ấy từng bước nâng cao.',
      },
    ],
    relatedLessonId: 'l-412',
  },
  {
    id: 'gf-h4-044',
    code: 'GF-4-044',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ chỉ sự liên tục không ngừng 不断',
    pattern: 'Chủ ngữ + 不断（地） + Động từ / Cụm động từ',
    explanationVi:
      'Biểu thị một hành động hoặc sự thay đổi diễn ra liên tiếp, không gián đoạn ("không ngừng / liên tục"). Cũng có thể dùng dạng 不断地 đứng trước động từ.',
    vietnamesePitfallVi:
      '不断 nhấn mạnh tần suất lặp đi lặp lại hoặc xu hướng duy trì lâu dài (như 不断提高, 不断努力), khác với 一直 chỉ một trạng thái liền mạch không ngắt quãng ở cùng thời điểm (như 一直在下雨).',
    examples: [
      {
        hanzi: '在老师和同学的鼓励下，她的成绩不断进步。',
        pinyin: 'Zài lǎoshī hé tóngxué de gǔlì xià, tā de chéngjì búduàn jìnbù.',
        vi: 'Dưới sự khích lệ của thầy cô và bạn bè, thành tích của cô ấy không ngừng tiến bộ.',
      },
      {
        hanzi: '面对激烈的竞争，公司必须不断推出新产品。',
        pinyin: 'Miànduì jīliè de jìngzhēng, gōngsī bìxū búduàn tuīchū xīn chǎnpǐn.',
        vi: 'Đối mặt với sự cạnh tranh gay gắt, công ty bắt buộc phải liên tục ra mắt sản phẩm mới.',
      },
    ],
    relatedLessonId: 'l-412',
  },
  {
    id: 'gf-h4-045',
    code: 'GF-4-045',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ chỉ quy luật thường thấy 往往',
    pattern: 'Điều kiện / Bối cảnh， + Chủ ngữ + 往往 + Kết quả có tính quy luật',
    explanationVi:
      'Dùng để tổng kết một tình huống thường xuyên xảy ra trong những điều kiện nhất định ("thường / thường hay"). Mang tính đúc kết kinh nghiệm từ quá khứ.',
    vietnamesePitfallVi:
      '往往 không dùng cho kế hoạch tương lai hay câu cầu khiến (sai: 我明天往往去图书馆). Nó chỉ tổng kết quy luật đã quan sát được, thường đi sau mệnh đề nêu điều kiện.',
    examples: [
      {
        hanzi: '每到周末，这家商场里往往挤满了购物的人。',
        pinyin: 'Měi dào zhōumò, zhè jiā shāngchǎng lǐ wǎngwǎng jǐmǎn le gòuwù de rén.',
        vi: 'Cứ đến cuối tuần, trung tâm thương mại này thường chật kín người mua sắm.',
      },
      {
        hanzi: '越容易忽略的小细节，往往越容易导致失误。',
        pinyin: 'Yuè róngyì hūlüè de xiǎo xìjié, wǎngwǎng yuè róngyì dǎozhì shīwù.',
        vi: 'Những chi tiết nhỏ càng dễ bỏ qua thì thường lại càng dễ dẫn đến sai sót.',
      },
    ],
    relatedLessonId: 'l-413',
  },
  {
    id: 'gf-h4-046',
    code: 'GF-4-046',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phân biệt tần suất: 经常 và 总是',
    pattern: 'Chủ ngữ + 经常 / 总是 + Động từ / Cụm động từ',
    explanationVi:
      '经常 chỉ hành động lặp lại nhiều lần với tần suất cao nhưng vẫn có ngoại lệ ("thường xuyên"), còn 总是 nhấn mạnh lần nào cũng vậy hoặc gần như không đổi ("luôn luôn / cứ"), đôi khi mang hàm ý phàn nàn.',
    vietnamesePitfallVi:
      'Người Việt hay dịch cả hai là "luôn" hoặc "hay". Nhớ rằng 总是 mức độ cao hơn 经常 và phủ định khác nhau: 不经常 (không thường xuyên) so với 不总是 (không phải lúc nào cũng).',
    examples: [
      {
        hanzi: '我经常在晚饭后去公园跑步，不过下雨天就不去了。',
        pinyin: 'Wǒ jīngcháng zài wǎnfàn hòu qù gōngyuán pǎobù, búguò xiàyǔtiān jiù bú qù le.',
        vi: 'Tôi thường xuyên đi chạy bộ ở công viên sau bữa tối, có điều ngày mưa thì nghỉ.',
      },
      {
        hanzi: '你怎么总是忘记带钥匙呢？下次记得放在包里。',
        pinyin: 'Nǐ zěnme zǒngshì wàngjì dài yàoshi ne? Xiàcì jìde fàng zài bāo lǐ.',
        vi: 'Sao bạn lúc nào cũng quên mang chìa khóa thế? Lần sau nhớ bỏ vào túi nhé.',
      },
    ],
    relatedLessonId: 'l-413',
  },
  {
    id: 'gf-h4-047',
    code: 'GF-4-047',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phân biệt tần suất thấp: 偶尔 và 有时候',
    pattern: 'Chủ ngữ + 偶尔 / 有时候 + Động từ / Cụm động từ',
    explanationVi:
      '偶尔 nhấn mạnh tần suất rất ít, lâu lâu mới xảy ra một lần ("thỉnh thoảng / hiếm khi"), còn 有时候 chỉ sự việc xảy ra vào một vài thời điểm không cố định ("có lúc / đôi khi"), tần suất có thể cao hơn 偶尔.',
    vietnamesePitfallVi:
      '偶尔 chỉ đứng sau chủ ngữ hoặc ngay trước động từ (tránh nói 偶尔我... với câu văn cứng), còn 有时候 có thể đứng cả trước hoặc sau chủ ngữ linh hoạt hơn (有时候我会…… / 我有时候会……).',
    examples: [
      {
        hanzi: '她平时很少喝咖啡，只是熬夜时偶尔喝一杯。',
        pinyin: 'Tā píngshí hěn shǎo hē kāfēi, zhǐshì áoyè shí ǒuěr hē yì bēi.',
        vi: 'Bình thường cô ấy ít uống cà phê, chỉ lúc thức khuya thỉnh thoảng mới uống một cốc.',
      },
      {
        hanzi: '有时候工作压力大，我会听听轻音乐放松心情。',
        pinyin: 'Yǒushíhou gōngzuò yālì dà, wǒ huì tīngting qīngyīnyuè fàngsōng xīnqíng.',
        vi: 'Đôi khi áp lực công việc lớn, tôi sẽ nghe chút nhạc nhẹ để thư giãn tâm trạng.',
      },
    ],
    relatedLessonId: 'l-414',
  },
  {
    id: 'gf-h4-048',
    code: 'GF-4-048',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Cấu trúc cố định',
    title: 'Quyết tâm chấm dứt hoàn toàn với 再也不',
    pattern: 'Chủ ngữ + 再也不 + Động từ + （了）',
    explanationVi:
      'Dùng để nhấn mạnh từ nay về sau sẽ không lặp lại một hành động nào nữa ("không bao giờ... nữa"). Thường kết thúc câu với trợ từ 了 để chốt thái độ dứt khoát.',
    vietnamesePitfallVi:
      'Không đặt 没 vào mẫu này (sai: 再也没去 nếu nói về quyết tâm tương lai). 再也不 dùng cho ý định hoặc cam kết hướng về tương lai, trong khi 再也没 thường kể lại sự việc đã dứt trong quá khứ.',
    examples: [
      {
        hanzi: '吃了那次亏以后，我再也不随便相信陌生人了。',
        pinyin: 'Chī le nà cì kuī yǐhòu, wǒ zài yě bù suíbiàn xiāngxìn mòshēngrén le.',
        vi: 'Sau lần chịu thiệt đó, tôi không bao giờ tùy tiện tin người lạ nữa.',
      },
      {
        hanzi: '这家店的卫生太差，我们以后再也不来了。',
        pinyin: 'Zhè jiā diàn de wèishēng tài chà, wǒmen yǐhòu zài yě bù lái le.',
        vi: 'Vệ sinh quán này kém quá, sau này chúng tôi không bao giờ quay lại nữa.',
      },
    ],
    relatedLessonId: 'l-414',
  },
  {
    id: 'gf-h4-049',
    code: 'GF-4-049',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Cấu trúc cố định',
    title: 'Phủ định tuyệt đối từ trước đến nay với 从来不 / 从来没',
    pattern: 'Chủ ngữ + 从来不 + Động từ (thói quen) ｜ Chủ ngữ + 从来没（有） + Động từ + （过） (kinh nghiệm)',
    explanationVi:
      'Biểu thị từ quá khứ cho đến hiện tại chưa bao giờ xảy ra. 从来不 phủ định thói quen, tính chất bền vững; 从来没（有） phủ định trải nghiệm đã xảy ra, hay đi cùng trợ từ 过.',
    vietnamesePitfallVi:
      'Không dùng 从来不 để hỏi hoặc phủ định một trải nghiệm quá khứ (sai: 我从来不去过北京); phải dùng 我从来没去过北京.',
    examples: [
      {
        hanzi: '他是一个很有原则的人，从来不迟到。',
        pinyin: 'Tā shì yí ge hěn yǒu yuánzé de rén, cónglái bù chídào.',
        vi: 'Anh ấy là người rất có nguyên tắc, trước giờ chưa bao giờ đi muộn.',
      },
      {
        hanzi: '长这么大，我从来没见过这么大的雪。',
        pinyin: 'Zhǎng zhème dà, wǒ cónglái méi jiànguo zhème dà de xuě.',
        vi: 'Lớn từng này rồi, tôi chưa từng thấy trận tuyết nào lớn như thế.',
      },
    ],
    relatedLessonId: 'l-415',
  },
  {
    id: 'gf-h4-050',
    code: 'GF-4-050',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Cách diễn đạt',
    title: 'Biểu thị vỡ lẽ nguyên nhân với 难怪',
    pattern: 'Lý do mới biết， + 难怪 + Hiện tượng vừa thấy',
    explanationVi:
      'Dùng khi người nói chợt hiểu ra nguyên nhân của một hiện tượng trước đó cảm thấy thắc mắc ("chẳng trách / hèn gì"). Có thể đặt trước hoặc sau chủ ngữ ở vế kết quả.',
    vietnamesePitfallVi:
      '难怪 không dùng để đưa ra lời khuyên hay mệnh lệnh, và không phải từ nối thuần túy đặt giữa nguyên nhân chưa rõ. Trước 难怪 thường có câu nêu nguyên nhân vừa được giải đáp.',
    examples: [
      {
        hanzi: '原来你昨天熬夜加班了，难怪今天看起来这么累。',
        pinyin: 'Yuánlái nǐ zuótiān áoyè jiābān le, nánguài jīntiān kàn qǐlái zhème lèi.',
        vi: 'Hóa ra hôm qua bạn thức khuya tăng ca, chẳng trách hôm nay trông mệt thế.',
      },
      {
        hanzi: '这间办公室的空调坏了，难怪里面这么闷热。',
        pinyin: 'Zhè jiān bàngōngshì de kōngtiáo huài le, nánguài lǐmiàn zhème mēnrè.',
        vi: 'Điều hòa văn phòng này bị hỏng rồi, chẳng trách bên trong oi bức như vậy.',
      },
    ],
    relatedLessonId: 'l-415',
  },
  {
    id: 'gf-h4-051',
    code: 'GF-4-051',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Cách diễn đạt',
    title: 'Biểu thị hết thắc mắc trong giao tiếp với 怪不得',
    pattern: '怪不得 + （Chủ ngữ） + Hiện tượng！（+ Lý do）',
    explanationVi:
      'Nghĩa gần giống 难怪 ("bảo sao / hèn chi / thảo nào") nhưng giàu màu sắc khẩu ngữ tự nhiên hơn. Có thể nói ngắn gọn đứng trước cả mệnh đề để thốt lên sự đồng tình, vỡ lẽ.',
    vietnamesePitfallVi:
      '怪不得 có thể đứng một mình làm câu đáp lại lời giải thích của người khác, trong khi 难怪 thường mang hơi hướng viết hoặc trang trọng hơn chút.',
    examples: [
      {
        hanzi: '怪不得最近总见他背着网球拍，原来他报了网球班。',
        pinyin: 'Guàibude zuìjìn zǒng jiàn tā bēizhe wǎngqiúpāi, yuánlái tā bào le wǎngqiúbān.',
        vi: 'Thảo nào dạo này cứ thấy cậu ấy đeo vợt quần vợt, hóa ra cậu ấy đăng ký lớp học.',
      },
      {
        hanzi: '—— 今天是节假日。—— 怪不得地铁上人这么少。',
        pinyin: '—— Jīntiān shì jiéjiàrì. —— Guàibude dìtiě shàng rén zhème shǎo.',
        vi: '—— Hôm nay là ngày lễ nghỉ. —— Bảo sao trên tàu điện ngầm ít người đến thế.',
      },
    ],
    relatedLessonId: 'l-416',
  },
  {
    id: 'gf-h4-052',
    code: 'GF-4-052',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Liên từ rút ra nhận định với 可见',
    pattern: 'Dẫn chứng / Sự việc thực tế， + 可见 + Kết luận suy ra',
    explanationVi:
      'Đứng đầu mệnh đề kết luận để tổng kết từ những dẫn chứng đã nêu ở vế trước ("có thể thấy / từ đó cho thấy / rõ ràng là").',
    vietnamesePitfallVi:
      'Không nhầm liên từ 可见 với động từ năng nguyện 可以看见 (có thể nhìn thấy bằng mắt). 可见 chỉ dùng để suy luận logic từ thông tin vừa trình bày.',
    examples: [
      {
        hanzi: '他每天早上六点就起床读书，可见他对学习多么认真。',
        pinyin: 'Tā měitiān zǎoshang liù diǎn jiù qǐchuáng dúshū, kějiàn tā duì xuéxí duōme rènzhēn.',
        vi: 'Mỗi sáng sáu giờ cậu ấy đã dậy đọc sách, có thể thấy cậu ấy chăm chỉ học hành đến mức nào.',
      },
      {
        hanzi: '产品一上市就卖光了，可见很受消费者欢迎。',
        pinyin: 'Chǎnpǐn yí shàngshì jiù màiguāng le, kějiàn hěn shòu xiāofèizhě huānyíng.',
        vi: 'Sản phẩm vừa ra mắt đã bán hết sạch, rõ ràng là rất được người tiêu dùng ưa chuộng.',
      },
    ],
    relatedLessonId: 'l-416',
  },
  {
    id: 'gf-h4-053',
    code: 'GF-4-053',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Liên từ dẫn kết quả nối tiếp với 于是',
    pattern: 'Sự việc / Tình huống trước， + 于是 + Hành động / Kết quả tiếp theo',
    explanationVi:
      'Biểu thị hành động hoặc sự việc ở vế sau nảy sinh ngay sau và do chịu tác động trực tiếp từ vế trước ("thế là / do đó / bèn"). Thường dùng trong kể chuyện và tường thuật.',
    vietnamesePitfallVi:
      '于是 mang tính kể lại chuỗi sự việc đã xảy ra (không dùng để suy luận khoa học cứng nhắc hay đặt câu hỏi kết quả). Tránh lạm dụng 于是 thay cho 所以 trong câu giải thích lý do.',
    examples: [
      {
        hanzi: '外面开始下大雨了，于是我们决定改天再爬山。',
        pinyin: 'Wàimiàn kāishǐ xià dàyǔ le, yúshì wǒmen juédìng gǎitiān zài páshān.',
        vi: 'Bên ngoài bắt đầu mưa to rồi, thế là chúng tôi quyết định hôm khác mới đi leo núi.',
      },
      {
        hanzi: '她一直想提高中文水平，于是报名参加了暑期强化班。',
        pinyin: 'Tā yìzhí xiǎng tígāo Zhōngwén shuǐpíng, yúshì bàomíng cānjiā le shǔqī qiánghuàbān.',
        vi: 'Cô ấy luôn muốn nâng cao trình độ tiếng Trung, thế là đăng ký tham gia lớp tăng cường hè.',
      },
    ],
    relatedLessonId: 'l-417',
  },
  {
    id: 'gf-h4-054',
    code: 'GF-4-054',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Liên từ kết luận trang trọng 因此',
    pattern: 'Mệnh đề nguyên nhân。 + 因此（，） + Mệnh đề kết quả',
    explanationVi:
      'Nối hai câu hoặc hai vế độc lập để rút ra kết quả tất yếu từ nguyên nhân trước đó ("vì thế / do đó / bởi vậy"). Văn phong chặt chẽ hơn 所以.',
    vietnamesePitfallVi:
      'Khác với 所以 có thể đứng thoải mái trong khẩu ngữ sau 因为, 因此 thường đứng sau dấu phẩy hoặc dấu chấm để nối câu trong văn viết và không cần lặp thêm các từ thừa cùng nghĩa.',
    examples: [
      {
        hanzi: '这次展会吸引了大量外商，因此酒店房间非常紧张。',
        pinyin: 'Zhè cì zhǎnhuì xīyǐn le dàliàng wàishāng, yīncǐ jiǔdiàn fángjiān fēicháng jǐnzhāng.',
        vi: 'Hội chợ lần này thu hút đông đảo thương nhân nước ngoài, do đó phòng khách sạn rất khan hiếm.',
      },
      {
        hanzi: '他对细节要求很高，因此作品质量一直非常稳定。',
        pinyin: 'Tā duì xìjié yāoqiú hěn gāo, yīncǐ zuòpǐn zhìliàng yìzhí fēicháng wěndìng.',
        vi: 'Anh ấy yêu cầu rất cao về chi tiết, bởi vậy chất lượng tác phẩm luôn rất ổn định.',
      },
    ],
    relatedLessonId: 'l-417',
  },
  {
    id: 'gf-h4-055',
    code: 'GF-4-055',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Liên từ nhân quả văn viết 因而',
    pattern: 'Nguyên nhân khách quan， + 因而 + Kết quả suy diễn / Hệ quả',
    explanationVi:
      'Chỉ mối quan hệ nhân quả chặt chẽ, nhấn mạnh kết quả nảy sinh trực tiếp từ nguyên nhân đã phân tích ("do đó mà / nhờ vậy mà / vì thế mà"). Phổ biến trong văn nghị luận và báo chí.',
    vietnamesePitfallVi:
      '因而 có sắc thái trang trọng hơn 因此 và tuyệt đối không ghép cùng 因为 ở đầu câu (sai: 因为……因而……). Chỉ đứng ngay đầu vế kết quả sau dấu phẩy.',
    examples: [
      {
        hanzi: '这款手机电池续航时间长，因而深受上班族喜爱。',
        pinyin: 'Zhè kuǎn shǒujī diànchí xùháng shíjiān cháng, yīnér shēn shòu shàngbānzú xǐài.',
        vi: 'Mẫu điện thoại này thời lượng pin lâu, vì thế mà rất được dân văn phòng yêu thích.',
      },
      {
        hanzi: '当地交通十分便利，因而吸引了不少投资项目。',
        pinyin: 'Dāngdì jiāotōng shífēn biànlì, yīnér xīyǐn le bùshǎo tóuzī xiàngmù.',
        vi: 'Giao thông địa phương vô cùng thuận tiện, nhờ vậy mà thu hút không ít dự án đầu tư.',
      },
    ],
    relatedLessonId: 'l-418',
  },
  {
    id: 'gf-h4-056',
    code: 'GF-4-056',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Giới từ',
    title: 'Giới từ chỉ sự biến đổi đồng thời 随着……',
    pattern: '随着 + Danh từ / Cụm danh từ biến đổi， + Chủ ngữ + Biến đổi tương ứng',
    explanationVi:
      'Đặt ở đầu câu để nêu một yếu tố đang phát triển hoặc thay đổi làm điều kiện dẫn tới sự thay đổi tương ứng ở vế sau ("cùng với / theo đà...").',
    vietnamesePitfallVi:
      'Sau 随着 thường là cụm danh từ mang nghĩa động hoặc biến đổi (như 时间的变化, 经济的发展, 年龄的增长), tránh đặt danh từ tĩnh không có sự chuyển biến (sai: 随着桌子).',
    examples: [
      {
        hanzi: '随着年龄的增长，我越来越理解父母的辛苦了。',
        pinyin: 'Suízhe niánlíng de zēngzhǎng, wǒ yuèláiyuè lǐjiě fùmǔ de xīnkǔ le.',
        vi: 'Theo thời gian lớn lên, tôi ngày càng thấu hiểu nỗi vất vả của cha mẹ.',
      },
      {
        hanzi: '随着互联网的普及，在线学习变得越来越方便。',
        pinyin: 'Suízhe hùliánwǎng de pǔjí, zàixiàn xuéxí biànde yuèláiyuè fāngbiàn.',
        vi: 'Cùng với sự phổ cập của mạng toàn cầu, việc học trực tuyến ngày càng trở nên tiện lợi.',
      },
    ],
    relatedLessonId: 'l-418',
  },
  {
    id: 'gf-h4-057',
    code: 'GF-4-057',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Giới từ',
    title: 'Phân biệt giới từ: 关于 và 对于',
    pattern: '关于 + Phạm vi chủ đề， + Câu bình luận ｜ （Chủ ngữ）+ 对于 + Đối tượng chịu tác động + Thái độ / Đánh giá',
    explanationVi:
      '关于 giới thiệu phạm vi, chủ đề đề cập ("về việc / liên quan đến"), thường đứng trước chủ ngữ hoặc làm định ngữ với 的. 对于 nhấn mạnh thái độ, phản ứng hoặc góc nhìn hướng tới một đối tượng cụ thể ("đối với").',
    vietnamesePitfallVi:
      'Khi đặt sau chủ ngữ, chỉ được dùng 对于 (không đặt 关于 sau chủ ngữ); ngược lại, khi làm định ngữ trước danh từ như "sách về lịch sử", phải dùng 关于历史的书 thay vì 对于.',
    examples: [
      {
        hanzi: '关于下周的出差安排，我们明天开会再仔细讨论。',
        pinyin: 'Guānyú xiàzhōu de chūchāi ānpái, wǒmen míngtiān kāihuì zài zǐxì tǎolùn.',
        vi: 'Về sự sắp xếp chuyến công tác tuần sau, ngày mai họp chúng ta sẽ thảo luận kỹ hơn.',
      },
      {
        hanzi: '她对于学习语言非常有天赋，很快就掌握了发音规则。',
        pinyin: 'Tā duìyú xuéxí yǔyán fēicháng yǒu tiānfù, hěn kuài jiù zhǎngwò le fāyīn guīzé.',
        vi: 'Cô ấy đối với việc học ngôn ngữ rất có năng khiếu, nhanh chóng nắm vững quy tắc phát âm.',
      },
    ],
    relatedLessonId: 'l-419',
  },
  {
    id: 'gf-h4-058',
    code: 'GF-4-058',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Giới từ',
    title: 'Giới từ nêu căn cứ với 根据……',
    pattern: '根据 + Tiêu chuẩn / Số liệu / Quy định / Tình hình， + Kết luận / Hành động',
    explanationVi:
      'Chỉ ra cơ sở, căn cứ hoặc bằng chứng làm nền tảng cho một phán đoán hay quyết định ("căn cứ vào / dựa theo"). Cũng có thể dùng như danh từ nghĩa là "bằng chứng / căn cứ".',
    vietnamesePitfallVi:
      'Phân biệt với 按照: 按照 thiên về "tuân theo trình tự, mệnh lệnh" (按照规定 làm theo quy định), còn 根据 rộng hơn, nhấn mạnh "dựa trên dữ kiện để kết luận hoặc điều chỉnh" (根据最新调查).',
    examples: [
      {
        hanzi: '根据最新调查显示，越来越多年轻人喜欢环保产品。',
        pinyin: 'Gēnjù zuìxīn diàochá xiǎnshì, yuèláiyuè duō niánqīngrén xǐhuan huánbǎo chǎnpǐn.',
        vi: 'Căn cứ theo kết quả khảo sát mới nhất, ngày càng nhiều người trẻ thích sản phẩm bảo vệ môi trường.',
      },
      {
        hanzi: '我们要根据实际情况及时调整学习计划。',
        pinyin: 'Wǒmen yào gēnjù shíjì qíngkuàng jíshí tiáozhěng xuéxí jìhuà.',
        vi: 'Chúng ta cần căn cứ vào tình hình thực tế để kịp thời điều chỉnh kế hoạch học tập.',
      },
    ],
    relatedLessonId: 'l-419',
  },
  {
    id: 'gf-h4-059',
    code: 'GF-4-059',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Giới từ',
    title: 'Giới từ chỉ phương thức, kênh trung gian 通过……',
    pattern: 'Chủ ngữ + 通过 + Phương thức / Con người / Biện pháp + Động từ',
    explanationVi:
      'Biểu thị dùng một phương tiện, công cụ, nỗ lực hoặc trung gian nào đó để đạt được kết quả ("thông qua / qua / bằng cách"). Cũng có thể đứng trước chủ ngữ ở đầu câu.',
    vietnamesePitfallVi:
      'Phân biệt với 经过: 经过 nhấn mạnh "trải qua quá trình thời gian hoặc địa điểm", còn 通过 nhấn mạnh "phương thức hoặc người/vật trung gian giúp đạt được mục tiêu" (như 通过考试, 通过朋友介绍).',
    examples: [
      {
        hanzi: '他是经过面试，通过正规渠道进入这家公司的。',
        pinyin: 'Tā shì jīngguò miànshì, tōngguò zhèngguī qúdào jìnrù zhè jiā gōngsī de.',
        vi: 'Anh ấy trải qua phỏng vấn và thông qua kênh chính thức để vào làm ở công ty này.',
      },
      {
        hanzi: '通过阅读中文报纸，我的词汇量增加了不少。',
        pinyin: 'Tōngguò yuèdú Zhōngwén bàozhǐ, wǒ de cíhuìliàng zēngjiā le bùshǎo.',
        vi: 'Thông qua việc đọc báo tiếng Trung, vốn từ vựng của tôi đã tăng lên không ít.',
      },
    ],
    relatedLessonId: 'l-420',
  },
  {
    id: 'gf-h4-060',
    code: 'GF-4-060',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Giới từ',
    title: 'Cấu trúc lấy làm chuẩn mực / mục tiêu 以……为……',
    pattern: 'Chủ ngữ + 以 + Đối tượng + 为 + Tiêu chuẩn / Trung tâm / Mục tiêu',
    explanationVi:
      'Cấu trúc trang trọng dùng để nêu rõ lấy một yếu tố nào đó làm tiêu chí, trọng tâm, nguyên tắc hoặc ví dụ ("lấy... làm..."). Rất phổ biến trong văn viết HSK 4.',
    vietnamesePitfallVi:
      'Người Việt hay dịch máy móc rồi viết 用……做…… cho mọi câu; với các danh từ trừu tượng (mục tiêu, trung tâm, trọng điểm, tấm gương), bắt buộc dùng 以……为…… (như 以安全为重, 以他为榜样).',
    examples: [
      {
        hanzi: '这家医院一直以患者的需求为中心提供服务。',
        pinyin: 'Zhè jiā yīyuàn yìzhí yǐ huànzhě de xūqiú wéi zhōngxīn tígōng fúwù.',
        vi: 'Bệnh viện này luôn lấy nhu cầu của bệnh nhân làm trung tâm để cung cấp dịch vụ.',
      },
      {
        hanzi: '我们应该以这次比赛为机会，认真总结自己的不足。',
        pinyin: 'Wǒmen yīnggāi yǐ zhè cì bǐsài wéi jīhuì, rènzhēn zǒngjié zìjǐ de bùzú.',
        vi: 'Chúng ta nên lấy cuộc thi lần này làm cơ hội để tổng kết nghiêm túc thiếu sót của bản thân.',
      },
    ],
    relatedLessonId: 'l-420',
  },
  {
    id: 'gf-h4-061',
    code: 'GF-4-061',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Giới thiệu cấu thành và người đảm nhận với 由……组成 / 负责',
    pattern: 'Tổng thể + 由 + Thành phần + 组成 ｜ Sự việc + 由 + Người đảm nhận + 负责',
    explanationVi:
      'Giới từ 由 nêu rõ chủ thể tạo nên cấu trúc hoặc người trực tiếp phụ trách công việc. Thường ghép cố định thành 由……组成 (được cấu thành bởi) và 由……负责 (do... phụ trách).',
    vietnamesePitfallVi:
      'Chủ ngữ đặt trước 由 luôn là "tổng thể / công việc", còn thành phần sau 由 là "bộ phận / người thực hiện". Tránh đảo ngược vị trí hai vế.',
    examples: [
      {
        hanzi: '这个研究小组由六名工程师和两名设计师组成。',
        pinyin: 'Zhège yánjiū xiǎozǔ yóu liù míng gōngchéngshī hé liǎng míng shèjìshī zǔchéng.',
        vi: 'Nhóm nghiên cứu này được cấu thành bởi sáu kỹ sư và hai nhà thiết kế.',
      },
      {
        hanzi: '明天的接待工作由行政部门统一负责。',
        pinyin: 'Míngtiān de jiēdài gōngzuò yóu xíngzhèng bùmén tǒngyī fùzé.',
        vi: 'Công tác tiếp đón ngày mai do phòng hành chính phụ trách thống nhất.',
      },
    ],
    relatedLessonId: 'l-401',
  },
  {
    id: 'gf-h4-062',
    code: 'GF-4-062',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Cấu trúc cố định',
    title: 'Mốc thời gian trọn vẹn với 当……的时候',
    pattern: '当 + Mệnh đề / Thời điểm + 的时候， + Mệnh đề chính',
    explanationVi:
      'Xác định rõ khung thời gian hoặc tình huống bối cảnh đang diễn ra khi hành động chính xuất hiện ("khi / vào lúc..."). Trong văn viết có thể rút gọn thành 当……时.',
    vietnamesePitfallVi:
      'Đừng bỏ mất 的时候 hoặc 时 sau 当 (sai: 当我回到家，他睡觉了); bắt buộc có cặp khung 当……的时候 hoặc 当……时 để câu hoàn chỉnh.',
    examples: [
      {
        hanzi: '当你遇到困难的时候，别忘了家人一直支持你。',
        pinyin: 'Dāng nǐ yùdào kùnnan de shíhou, bié wàng le jiārén yìzhí zhīchí nǐ.',
        vi: 'Khi bạn gặp khó khăn, đừng quên gia đình luôn ủng hộ bạn.',
      },
      {
        hanzi: '当阳光照进房间时，整个屋子都显得格外温暖。',
        pinyin: 'Dāng yángguāng zhào jìn fángjiān shí, zhěnggè wūzi dōu xiǎnde géwài wēnnuǎn.',
        vi: 'Khi ánh nắng chiếu vào phòng, cả căn nhà đều trở nên ấm áp lạ thường.',
      },
    ],
    relatedLessonId: 'l-402',
  },
  {
    id: 'gf-h4-063',
    code: 'GF-4-063',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Hai hành động nối tiếp ngay lập tức với 一……就……',
    pattern: 'Chủ ngữ + 一 + Hành động 1， + （Chủ ngữ）+ 就 + Hành động / Phản ứng 2',
    explanationVi:
      'Diễn tả (1) hai hành động xảy ra sát nhau, vừa xong việc này lập tức làm việc kia ("vừa... liền/ngay"); hoặc (2) cứ xuất hiện điều kiện 1 là dẫn tới kết quả 2 ("cứ... là").',
    vietnamesePitfallVi:
      'Khi hai vế cùng chủ ngữ, đặt 一 sau chủ ngữ; khi hai vế khác chủ ngữ, đặt 一 trước chủ ngữ 1 (ví dụ 我一进门，小狗就跑过来了). Ngoài ra tránh để 了 ngay sau hành động 1.',
    examples: [
      {
        hanzi: '她一回到家，就把空调打开开始收拾房间。',
        pinyin: 'Tā yì huídào jiā, jiù bǎ kōngtiáo dǎkāi kāishǐ shōushi fángjiān.',
        vi: 'Cô ấy vừa về tới nhà là bật điều hòa rồi bắt đầu dọn dẹp phòng.',
      },
      {
        hanzi: '我一紧张，说话的语速就会不知不觉变快。',
        pinyin: 'Wǒ yì jǐnzhāng, shuōhuà de yǔsù jiù huì bùzhībùjué biàn kuài.',
        vi: 'Tôi cứ căng thẳng là tốc độ nói chuyện sẽ bất giác nhanh hơn.',
      },
    ],
    relatedLessonId: 'l-403',
  },
  {
    id: 'gf-h4-064',
    code: 'GF-4-064',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Biến đổi tỷ lệ thuận với 越……越……',
    pattern: 'Chủ ngữ + 越 + Động từ / Tính từ 1， + （Chủ ngữ）+ 越 + Động từ / Tính từ 2',
    explanationVi:
      'Biểu thị mức độ của vế sau thay đổi tăng hoặc giảm tỷ lệ thuận theo sự biến đổi của vế trước ("càng... càng..."). Cũng có thể dùng dạng 越来越 + tính từ / động từ tâm lý.',
    vietnamesePitfallVi:
      'Tránh chèn thêm các phó từ mức độ như 很, 非常, 太 ngay sau 越 (sai: 越很忙越累); bản thân 越 đã mang ý tăng cấp.',
    examples: [
      {
        hanzi: '雨下得越大，路上的交通就越容易拥堵。',
        pinyin: 'Yǔ xià de yuè dà, lù shàng de jiāotōng jiù yuè róngyì yōngdǔ.',
        vi: 'Mưa rơi càng to thì giao thông trên đường lại càng dễ ùn tắc.',
      },
      {
        hanzi: '这个故事越读越有意思，值得好好品味。',
        pinyin: 'Zhège gùshi yuè dú yuè yǒuyìsi, zhíde hǎohāo pǐnwèi.',
        vi: 'Câu chuyện này càng đọc càng thú vị, đáng để nghiền ngẫm kỹ.',
      },
    ],
    relatedLessonId: 'l-404',
  },
  {
    id: 'gf-h4-065',
    code: 'GF-4-065',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Cấu trúc cố định',
    title: 'Hai hành động diễn ra đồng thời với 一边……一边……',
    pattern: 'Chủ ngữ + 一边 + Hành động 1， + 一边 + Hành động 2',
    explanationVi:
      'Diễn tả cùng một chủ ngữ thực hiện song song hai hành động tại cùng một thời điểm ("vừa... vừa..."). Trong khẩu ngữ nhanh có thể rút gọn 一 thành 边……边…….',
    vietnamesePitfallVi:
      'Động từ sau 一边 thường là hành động có thể duy trì đồng thời; không dùng tính từ tĩnh hay từ chỉ kết quả thoáng qua sau 一边 (khi kết hợp hai tính từ, phải dùng 又……又……).',
    examples: [
      {
        hanzi: '她喜欢一边听音乐，一边在笔记本上记下灵感。',
        pinyin: 'Tā xǐhuan yìbiān tīng yīnyuè, yìbiān zài bǐjìběn shàng jìxià línggǎn.',
        vi: 'Cô ấy thích vừa nghe nhạc vừa ghi lại cảm hứng vào sổ tay.',
      },
      {
        hanzi: '大家一边吃着晚饭，一边聊起各自最近的计划。',
        pinyin: 'Dàjiā yìbiān chīzhe wǎnfàn, yìbiān liáoqǐ gèzì zuìjìn de jìhuà.',
        vi: 'Mọi người vừa ăn tối vừa trò chuyện về kế hoạch gần đây của mỗi người.',
      },
    ],
    relatedLessonId: 'l-405',
  },
  {
    id: 'gf-h4-066',
    code: 'GF-4-066',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Phân tích hai mặt với 一方面……另一方面……',
    pattern: '一方面 + Mặt thứ nhất， + （另一方面 / 再一方面）+ Mặt thứ hai',
    explanationVi:
      'Dùng khi phân tích hai khía cạnh song song hoặc hai lý do cùng tồn tại của một sự việc, một quyết định ("một mặt... mặt khác...").',
    vietnamesePitfallVi:
      'Hai vế có thể cùng chiều hoặc đối lập nhẹ, nhưng cùng xét về một vấn đề trung tâm. Nên giữ cấu trúc cân xứng giữa hai vế và tránh dùng 一方面 đơn lẻ không có vế đối ứng.',
    examples: [
      {
        hanzi: '他这样做，一方面是为了节省开支，另一方面也是为了提高效率。',
        pinyin: 'Tā zhèyàng zuò, yì fāngmiàn shì wèile jiéshěng kāizhī, lìng yì fāngmiàn yě shì wèile tígāo xiàolǜ.',
        vi: 'Anh ấy làm như vậy một mặt là để tiết kiệm chi phí, mặt khác cũng là để nâng cao hiệu suất.',
      },
      {
        hanzi: '学好外语，一方面能拓宽视野，另一方面也有助于职业发展。',
        pinyin: 'Xuéhǎo wàiyǔ, yì fāngmiàn néng tuòkuān shìyě, lìng yì fāngmiàn yě yǒuzhùyú zhíyè fāzhǎn.',
        vi: 'Học tốt ngoại ngữ một mặt có thể mở rộng tầm mắt, mặt khác cũng giúp ích cho phát triển nghề nghiệp.',
      },
    ],
    relatedLessonId: 'l-406',
  },
  {
    id: 'gf-h4-067',
    code: 'GF-4-067',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Phủ định và đính chính bằng 不是……而是……',
    pattern: 'Chủ ngữ + 不是 + A， + 而是 + B',
    explanationVi:
      'Dùng để bác bỏ một cách hiểu sai (A) ở vế trước rồi khẳng định lại sự thật chính xác (B) ở vế sau ("không phải... mà là...").',
    vietnamesePitfallVi:
      'Người Việt hay nói 不是……但是…… do quen ghép với "nhưng". Để đính chính chọn lọc giữa hai vế, tiếng Trung bắt buộc dùng 而是 (không dùng 但是 hay 可是).',
    examples: [
      {
        hanzi: '成功不是靠运气，而是靠长期坚持不懈的努力。',
        pinyin: 'Chénggōng bú shì kào yùnqì, érshì kào chángqī jiānchí bùxiè de nǔlì.',
        vi: 'Thành công không phải nhờ may mắn, mà là nhờ sự nỗ lực kiên trì bền bỉ lâu dài.',
      },
      {
        hanzi: '我不是不愿意帮忙，而是实在抽不出时间来。',
        pinyin: 'Wǒ bú shì bú yuànyì bāngmáng, érshì shízài chōu bù chū shíjiān lái.',
        vi: 'Tôi không phải không muốn giúp, mà là thật sự không sắp xếp nổi thời gian.',
      },
    ],
    relatedLessonId: 'l-407',
  },
  {
    id: 'gf-h4-068',
    code: 'GF-4-068',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Cấu trúc nhấn mạnh 是……的',
    pattern: 'Chủ ngữ + （是） + Thời gian / Địa điểm / Phương thức / Tác nhân + Động từ + 的',
    explanationVi:
      'Dùng cho sự việc ĐÃ xảy ra trong quá khứ khi người nói muốn nhấn mạnh vào thời gian, địa điểm, cách thức, mục đích hoặc người thực hiện (chứ không nhấn mạnh việc đó có xảy ra hay không).',
    vietnamesePitfallVi:
      'Trong câu phủ định, tuyệt đối không lược bỏ 是 (sai: 我不坐飞机来的; đúng: 我不是坐飞机来的). Ngoài ra khi động từ mang tân ngữ danh từ, 的 có thể đứng cuối câu hoặc ngay trước tân ngữ.',
    examples: [
      {
        hanzi: '我们是在大学的一次志愿者活动中认识的。',
        pinyin: 'Wǒmen shì zài dàxué de yí cì zhìyuànzhě huódòng zhōng rènshi de.',
        vi: 'Chúng tôi quen nhau trong một hoạt động tình nguyện hồi đại học.',
      },
      {
        hanzi: '这幅画不是买的，而是我妹妹亲手画的。',
        pinyin: 'Zhè fú huà bú shì mǎi de, érshì wǒ mèimei qīnshǒu huà de.',
        vi: 'Bức tranh này không phải mua đâu, mà là do em gái tôi tự tay vẽ đấy.',
      },
    ],
    relatedLessonId: 'l-408',
  },
  {
    id: 'gf-h4-069',
    code: 'GF-4-069',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Bổ ngữ',
    title: 'Bổ ngữ xu hướng mở rộng: Động từ + 起来（đánh giá / bắt đầu）',
    pattern: 'Động từ + 起来（bắt đầu tiếp diễn） ｜ Động từ giác quan + 起来 + Đánh giá',
    explanationVi:
      'Ngoài nghĩa hướng lên trên, 起来 còn diễn tả: (1) hành động hay trạng thái bắt đầu xuất hiện và tiếp diễn (笑起来, 暖和起来); (2) đưa ra nhận xét từ góc độ giác quan hay thực tế (听起来, 看起来, 做起来).',
    vietnamesePitfallVi:
      'Khi mang tân ngữ chỉ sự vật ở nghĩa bắt đầu, tân ngữ đặt vào GIỮA 起 và 来 (ví dụ 唱起歌来, chứ không nói 唱起来歌).',
    examples: [
      {
        hanzi: '这个提议听起来很有道理，我们可以尝试一下。',
        pinyin: 'Zhège tíyì tīng qǐlái hěn yǒu dàolǐ, wǒmen kěyǐ chángshì yíxià.',
        vi: 'Đề xuất này nghe có vẻ rất có lý, chúng ta có thể thử xem sao.',
      },
      {
        hanzi: '听到这个好消息，全班同学都兴奋地欢呼起来。',
        pinyin: 'Tīngdào zhège hǎo xiāoxi, quánbān tóngxué dōu xīngfèn de huānhū qǐlái.',
        vi: 'Nghe thấy tin vui này, cả lớp đều phấn khích reo hò lên.',
      },
    ],
    relatedLessonId: 'l-409',
  },
  {
    id: 'gf-h4-070',
    code: 'GF-4-070',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Bổ ngữ',
    title: 'Bổ ngữ xu hướng mở rộng: Động từ + 下去（tiếp tục）',
    pattern: 'Động từ + 下去 ｜ Động từ + 不 / 得 + 下去',
    explanationVi:
      'Biểu thị một hành động hoặc trạng thái vốn đang diễn ra nay được tiếp tục duy trì về sau ("tiếp tục... nữa"). Thường kết hợp thêm khả năng 坚持下去, 说下去 hoặc phủ định 听不下去.',
    vietnamesePitfallVi:
      'Khác với 起来 (bắt đầu), 下去 chỉ dùng khi hành động đã diễn ra sẵn và tiếp nối. Tránh ghép 下去 với động từ chỉ hành động hoàn tất tức thì không kéo dài được.',
    examples: [
      {
        hanzi: '既然选择了这个方向，就一定要坚持下去。',
        pinyin: 'Jìrán xuǎnzé le zhège fāngxiàng, jiù yídìng yào jiānchí xiàqù.',
        vi: 'Đã lựa chọn hướng đi này rồi thì nhất định phải kiên trì đi tiếp.',
      },
      {
        hanzi: '这段演讲太啰嗦了，台下的观众都快听不下去了。',
        pinyin: 'Zhè duàn yǎnjiǎng tài luōsuo le, táixià de guānzhòng dōu kuài tīng bú xiàqù le.',
        vi: 'Đoạn diễn thuyết này dài dòng quá, khán giả dưới khán đài sắp không nghe nổi nữa rồi.',
      },
    ],
    relatedLessonId: 'l-410',
  },
  {
    id: 'gf-h4-071',
    code: 'GF-4-071',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Bổ ngữ',
    title: 'Bổ ngữ xu hướng mở rộng: Động từ + 出来（nhận ra / tạo ra）',
    pattern: 'Động từ + 出来 ｜ Động từ + 得 / 不 + 出来',
    explanationVi:
      'Diễn tả hai nghĩa mở rộng quan trọng: (1) nhận biết, phân biệt rõ qua quan sát/cảm nhận (看出来, 听出来, 认出来); (2) tạo ra, nghĩ ra hoặc bộc lộ điều mới từ trong ra (想出来, 做出来, 表达出来).',
    vietnamesePitfallVi:
      'Nếu có tân ngữ đơn giản chỉ người/vật ở câu chưa chốt trạng thái, có thể tách giữa 出 và 来 (ví dụ 想出一个好办法来); nhưng với dạng khả năng, tân ngữ thường đặt sau (như 看不出区别).',
    examples: [
      {
        hanzi: '几年不见，他变化太大了，我差点儿没认出来。',
        pinyin: 'Jǐ nián bú jiàn, tā biànhuà tài dà le, wǒ chàdiǎnr méi rèn chūlái.',
        vi: 'Mấy năm không gặp, cậu ấy thay đổi lớn quá, tôi suýt nữa không nhận ra.',
      },
      {
        hanzi: '大家讨论了一下午，终于想出来一个解决问题的办法。',
        pinyin: 'Dàjiā tǎolùn le yí xiàwǔ, zhōngyú xiǎng chūlái yí ge jiějué wèntí de bànfǎ.',
        vi: 'Mọi người thảo luận suốt một buổi chiều, cuối cùng cũng nghĩ ra một cách giải quyết vấn đề.',
      },
    ],
    relatedLessonId: 'l-411',
  },
  {
    id: 'gf-h4-072',
    code: 'GF-4-072',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Bổ ngữ',
    title: 'Bổ ngữ xu hướng mở rộng: Động từ + 过来 / 过去',
    pattern: 'Động từ + 过来（hồi phục / xoay chuyển hướng về） ｜ Động từ + 过去（lịm đi / vượt qua）',
    explanationVi:
      '过来 diễn tả sự khôi phục trạng thái bình thường (醒过来, 恢复过来) hoặc xoay chuyển lại (转过来, 翻译过来). 过去 diễn tả mất ý thức (晕过去, 睡过去) hoặc chuyển sang phía khác/mốc thời gian trước.',
    vietnamesePitfallVi:
      'Đừng dùng lẫn hướng người nói: 过来 luôn mang sắc thái "từ bất thường về bình thường" hoặc "hướng lại gần", trong khi 过去 ngược lại là "rời khỏi trạng thái tỉnh táo/hướng ra xa".',
    examples: [
      {
        hanzi: '经过一段时间的休养，她的身体已经慢慢恢复过来了。',
        pinyin: 'Jīngguò yí duàn shíjiān de xiūyǎng, tā de shēntǐ yǐjīng mànmàn huīfù guòlái le.',
        vi: 'Sau một thời gian nghỉ dưỡng, sức khỏe của cô ấy đã dần dần hồi phục trở lại rồi.',
      },
      {
        hanzi: '他昨晚太累了，刚躺到沙发上就睡过去了。',
        pinyin: 'Tā zuówǎn tài lèi le, gāng tǎngdào shāfā shàng jiù shuì guòqù le.',
        vi: 'Tối qua anh ấy mệt quá, vừa ngả lưng xuống ghế sô pha là ngủ thiếp đi mất.',
      },
    ],
    relatedLessonId: 'l-412',
  },
  {
    id: 'gf-h4-073',
    code: 'GF-4-073',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Bổ ngữ',
    title: 'Bổ ngữ khả năng mở rộng: Động từ + 得 / 不了',
    pattern: 'Động từ + 得了（làm nổi / có thể） ｜ Động từ + 不了（không thể / không xong）',
    explanationVi:
      'Ở đây 了 đọc là liǎo, nghĩa là "hoàn thành / chịu nổi". Mẫu này diễn tả có đủ khả năng, thời gian, sức lực hay điều kiện khách quan để thực hiện (hoặc không thể thực hiện) hành động.',
    vietnamesePitfallVi:
      'Phân biệt cách đọc: trợ từ đọc le, bổ ngữ khả năng 得了 / 不了 bắt buộc đọc là deliǎo / bùliǎo. Không ghép 能 với 不了 trong cùng một động từ (sai: 不能去不了).',
    examples: [
      {
        hanzi: '这么多任务，我一个人今天肯定完成不了。',
        pinyin: 'Zhème duō rènwu, wǒ yí ge rén jīntiān kěndìng wánchéng bùliǎo.',
        vi: 'Nhiều nhiệm vụ thế này, một mình tôi hôm nay chắc chắn không hoàn thành nổi.',
      },
      {
        hanzi: '路有点儿堵，不过只要坐地铁去，应该迟到不了。',
        pinyin: 'Lù yǒudiǎnr dǔ, búguò zhǐyào zuò dìtiě qù, yīnggāi chídào bùliǎo.',
        vi: 'Đường hơi tắc chút, nhưng chỉ cần đi tàu điện ngầm thì chắc sẽ không bị muộn đâu.',
      },
    ],
    relatedLessonId: 'l-413',
  },
  {
    id: 'gf-h4-074',
    code: 'GF-4-074',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Từ loại & Trợ từ',
    title: 'Đại từ nghi vấn chỉ mọi đối tượng (phiếm chỉ)',
    pattern: '谁 / 什么 / 哪儿 / 怎么 / 多少 + 都 / 也 + Vị ngữ',
    explanationVi:
      'Các đại từ nghi vấn (ai, gì, đâu, sao...) khi kết hợp với phó từ 都 hoặc 也 không còn dùng để hỏi, mà mang nghĩa bao quát toàn bộ ("ai cũng / gì cũng / đâu cũng / bao nhiêu cũng").',
    vietnamesePitfallVi:
      'Bắt buộc phải có 都 hoặc 也 đi kèm phía sau để chuyển nghĩa câu hỏi thành phiếm chỉ. Ngoài ra, câu cuối dùng dấu chấm thay vì dấu hỏi chấm.',
    examples: [
      {
        hanzi: '无论是谁，只要努力学习，什么难题都能解决。',
        pinyin: 'Wúlùn shì shéi, zhǐyào nǔlì xuéxí, shénme nántí dōu néng jiějué.',
        vi: 'Bất kể là ai, chỉ cần chăm chỉ học tập thì bài toán khó nào cũng giải quyết được.',
      },
      {
        hanzi: '他心情不好的时候，哪儿也不想去，只想待在家里。',
        pinyin: 'Tā xīnqíng bù hǎo de shíhou, nǎr yě bù xiǎng qù, zhǐ xiǎng dāi zài jiālǐ.',
        vi: 'Lúc tâm trạng anh ấy không vui thì chẳng muốn đi đâu cả, chỉ muốn ở nhà.',
      },
    ],
    relatedLessonId: 'l-414',
  },
  {
    id: 'gf-h4-075',
    code: 'GF-4-075',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Cấu trúc cố định',
    title: 'Tổ hợp động từ mang sắc thái bị động và cảm nhận: 受到 / 得到 / 感到',
    pattern: '受到 + Đánh giá / Ảnh hưởng ｜ 得到 + Kết quả / Sự ủng hộ ｜ 感到 + Tính từ cảm xúc',
    explanationVi:
      'Ba động từ mang tân ngữ trừu tượng rất hay gặp ở HSK 4: 受到 biểu thị chịu tác động hoặc nhận sự đối đãi (受到欢迎, 受到批评); 得到 biểu thị nhận được thứ tích cực, cụ thể hoặc trừu tượng (得到支持, 得到机会); 感到 biểu thị cảm nhận nội tâm (感到满意, 感到压力).',
    vietnamesePitfallVi:
      'Không dùng 感到 với danh từ sự vật không mang nghĩa cảm xúc (sai: 感到帮助); và tránh dùng 得到 cho các tác động bị động tiêu cực như phê bình hay trừng phạt (phải dùng 受到批评 / 受到处罚).',
    examples: [
      {
        hanzi: '他的真诚态度受到了全体同事的一致好评。',
        pinyin: 'Tā de zhēnchéng tàidù shòudào le quántǐ tóngshì de yízhì hǎopíng.',
        vi: 'Thái độ chân thành của anh ấy đã nhận được lời khen ngợi nhất trí của toàn thể đồng nghiệp.',
      },
      {
        hanzi: '通过这段时间的合作，我们都感到非常愉快。',
        pinyin: 'Tōngguò zhè duàn shíjiān de hézuò, wǒmen dōu gǎndào fēicháng yúkuài.',
        vi: 'Qua khoảng thời gian hợp tác vừa rồi, chúng tôi đều cảm thấy vô cùng vui vẻ.',
      },
    ],
    relatedLessonId: 'l-415',
  },
  {
    id: 'gf-h4-076',
    code: 'GF-4-076',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu chữ 把 biểu thị xem như, coi là với 把……当作 / 看作……',
    pattern: 'Chủ ngữ + 把 + A + 当作 / 看作 / 当成 + B',
    explanationVi:
      'Biểu thị chủ thể đánh giá, nhìn nhận hoặc đối xử với đối tượng A như thể đó là B ("coi A là B / xem A như B"). Đôi khi cũng gặp dạng rút gọn 把 A 当 B trong văn nói.',
    vietnamesePitfallVi:
      'Tránh dịch sát nghĩa sang tiếng Trung thành 把 A 作为 B khi muốn nói về cách đối xử tình cảm (ví dụ "coi tôi như bạn thân" nên nói 把我当作好朋友). 作为 chủ yếu đi với vai trò thực tế.',
    examples: [
      {
        hanzi: '老师一直把每一位学生都当作自己的孩子一样关心。',
        pinyin: 'Lǎoshī yìzhí bǎ měi yí wèi xuésheng dōu dàngzuò zìjǐ de háizi yíyàng guānxīn.',
        vi: 'Thầy cô luôn coi mỗi một học sinh như con của chính mình mà quan tâm chăm sóc.',
      },
      {
        hanzi: '不要把一次失败看作终点，它其实是一次宝贵的经验。',
        pinyin: 'Búyào bǎ yí cì shībài kànzuò zhōngdiǎn, tā qíshí shì yí cì bǎoguì de jīngyàn.',
        vi: 'Đừng coi một lần thất bại là điểm kết thúc, nó thực ra là một kinh nghiệm quý báu.',
      },
    ],
    relatedLessonId: 'l-416',
  },
  {
    id: 'gf-h4-077',
    code: 'GF-4-077',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Cách diễn đạt',
    title: 'Biểu thị buộc phải làm trong tình thế bất đắc dĩ với 不得不',
    pattern: 'Chủ ngữ + 不得不 + Động từ / Cụm động từ',
    explanationVi:
      'Biểu thị do điều kiện khách quan ép buộc nên chủ thể không có lựa chọn khác, đành buộc phải làm việc gì đó ("buộc phải / không thể không"). Có sắc thái trang trọng và nhấn mạnh sự bất đắc dĩ hơn 必须.',
    vietnamesePitfallVi:
      'Khác với 必须 (nghĩa vụ chủ quan hoặc quy định chung), 不得不 luôn hàm ý "vốn không muốn nhưng hoàn cảnh bắt buộc". Không dùng 不得不 để ra lệnh cho người khác (sai: 你不得不按时交作业).',
    examples: [
      {
        hanzi: '因为家里突然有急事，他不得不提前请假回家。',
        pinyin: 'Yīnwèi jiālǐ tūrán yǒu jíshì, tā bùdébù tíqián qǐngjià huíjiā.',
        vi: 'Vì ở nhà đột nhiên có việc gấp, anh ấy buộc phải xin nghỉ phép về nhà sớm.',
      },
      {
        hanzi: '航班由于大雾延误了，我们不得不改变原来的行程。',
        pinyin: 'Hángbān yóuyú dàwù yánwù le, wǒmen bùdébù gǎibiàn yuánlái de xíngchéng.',
        vi: 'Chuyến bay bị hoãn do sương mù dày đặc, chúng tôi bất đắc dĩ phải thay đổi lịch trình ban đầu.',
      },
    ],
    relatedLessonId: 'l-414',
  },
  {
    id: 'gf-h4-078',
    code: 'GF-4-078',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Bổ ngữ',
    title: 'Bổ ngữ chỉ sự kịp giờ với 来得及 / 来不及',
    pattern: '（Chủ ngữ）+ 来得及 / 来不及 + （Động từ / Tân ngữ）',
    explanationVi:
      'Biểu thị còn đủ thời gian hay không đủ thời gian để làm một việc gì đó ("kịp / không kịp"). Có thể đứng độc lập làm vị ngữ hoặc theo sau là cụm động từ chỉ hành động cần hoàn thành.',
    vietnamesePitfallVi:
      'Tránh dịch trực tiếp "không kịp giờ" thành 不及时 (đây là phó từ nghĩa là "không đúng lúc/chậm trễ"). Muốn nói thời gian không đủ để làm gì, phải dùng 来不及 (ví dụ: 快点儿，要不然来不及赶高铁了).',
    examples: [
      {
        hanzi: '现在出发还来得及赶上八点的早班飞机。',
        pinyin: 'Xiànzài chūfā hái láidejí gǎnshàng bā diǎn de zǎobān fēijī.',
        vi: 'Bây giờ xuất phát vẫn còn kịp bắt chuyến bay sáng lúc tám giờ.',
      },
      {
        hanzi: '路上堵车太严重了，我们恐怕来不及参加会议了。',
        pinyin: 'Lùshàng dǔchē tài yánzhòng le, wǒmen kǒngpà láibùjí cānjiā huìyì le.',
        vi: 'Trên đường kẹt xe nghiêm trọng quá, chúng tôi e rằng không kịp tham dự cuộc họp rồi.',
      },
    ],
    relatedLessonId: 'l-412',
  },
  {
    id: 'gf-h4-079',
    code: 'GF-4-079',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ biểu thị mong mỏi thiết tha với 巴不得',
    pattern: 'Chủ ngữ + 巴不得 + Động từ / Mệnh đề',
    explanationVi:
      'Diễn tả tâm trạng rất mong muốn, nóng lòng chờ đợi một việc nào đó sớm xảy ra ("rất mong / chỉ mong sao / nóng lòng muốn"). Thường dùng trong văn nói tự nhiên và chỉ điều bản thân thực sự ước ao.',
    vietnamesePitfallVi:
      '巴不得 không dùng dạng phủ định (sai: 我不巴不得去) và không kết hợp trực tiếp với danh từ. Sau 巴不得 phải là động từ hoặc một mệnh đề đầy đủ (ví dụ: 他巴不得立刻放假).',
    examples: [
      {
        hanzi: '期末考试快结束了，大家巴不得马上放暑假。',
        pinyin: 'Qīmò kǎoshì kuài jiéshù le, dàjiā bābude mǎshàng fàng shǔjià.',
        vi: 'Kỳ thi cuối kỳ sắp kết thúc rồi, mọi người nóng lòng mong được nghỉ hè ngay lập tức.',
      },
      {
        hanzi: '他听说新电影今晚首映，巴不得下班就冲去电影院。',
        pinyin: 'Tā tīngshuō xīn diànyǐng jīnwǎn shǒuyìng, bābude xiàbān jiù chōng qù diànyǐngyuàn.',
        vi: 'Cậu ấy nghe nói phim mới công chiếu tối nay, chỉ mong tan làm là lao ngay tới rạp chiếu phim.',
      },
    ],
    relatedLessonId: 'l-402',
  },
  {
    id: 'gf-h4-080',
    code: 'GF-4-080',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ biểu thị mong muốn cực độ mang sắc thái khoa trương với 恨不得',
    pattern: 'Chủ ngữ + 恨不得 + Động từ / Cụm động từ',
    explanationVi:
      'Biểu thị sự nôn nóng, khát khao mãnh liệt đến mức mong làm được một việc khó hoặc không có thật ("ước gì / nóng ruột muốn"). Thường kèm theo cách nói khoa trương để làm nổi bật cảm xúc.',
    vietnamesePitfallVi:
      'Đừng nhầm chữ 恨 (hận) khiến tưởng câu mang nghĩa ghét bỏ. 恨不得 hoàn toàn diễn tả ý mong ước cháy bỏng; còn 巴不得 thiên về mong mỏi có thể thành sự thật hơn.',
    examples: [
      {
        hanzi: '离开家乡这么多年，我恨不得立刻飞回去看看父母。',
        pinyin: 'Líkāi jiāxiāng zhème duō nián, wǒ hènbude lìkè fēi huíqù kànkan fùmǔ.',
        vi: 'Xa quê hương bao nhiêu năm rồi, tôi ước gì có thể bay về ngay lập tức để thăm cha mẹ.',
      },
      {
        hanzi: '这道菜太香了，他恨不得连汤也全部喝光。',
        pinyin: 'Zhè dào cài tài xiāng le, tā hènbude lián tāng yě quánbù hēguāng.',
        vi: 'Món này thơm quá mức, cậu ấy nóng ruột chỉ muốn húp sạch cả nước dùng.',
      },
    ],
    relatedLessonId: 'l-404',
  },
  {
    id: 'gf-h4-081',
    code: 'GF-4-081',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Cấu trúc cố định',
    title: 'Nêu góc độ người hoặc đối tượng đánh giá với 对……来说',
    pattern: '对 + Người / Đối tượng + 来说， + Nhận định / Ý kiến',
    explanationVi:
      'Dùng để giới hạn phạm vi hoặc nêu rõ góc độ nhìn nhận của một cá nhân, tập thể hay đối tượng cụ thể ("đối với ... mà nói"). Thường đặt ở đầu câu làm trạng ngữ đánh giá.',
    vietnamesePitfallVi:
      'Tránh dịch thừa chữ thành 对……来说说 hoặc bỏ sót 来说 khi diễn đạt ý "xét từ góc độ của". Trong câu không dùng 对……来说 để biểu thị hành động tác động trực tiếp lên ai đó.',
    examples: [
      {
        hanzi: '对我来说，每天保持半小时运动非常重要。',
        pinyin: 'Duì wǒ láishuō, měitiān bǎochí bàn xiǎoshí yùndòng fēicháng zhòngyào.',
        vi: 'Đối với tôi mà nói, mỗi ngày duy trì nửa tiếng vận động rất quan trọng.',
      },
      {
        hanzi: '这项新政策对刚毕业的大学生来说是个好机会。',
        pinyin: 'Zhè xiàng xīn zhèngcè duì gāng bìyè de dàxuéshēng láishuō shì ge hǎo jīhuì.',
        vi: 'Chính sách mới này đối với sinh viên mới tốt nghiệp là một cơ hội tốt.',
      },
    ],
    relatedLessonId: 'l-401',
  },
  {
    id: 'gf-h4-082',
    code: 'GF-4-082',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Cấu trúc cố định',
    title: 'Trình bày quan điểm cá nhân với 在……看来',
    pattern: '在 + Người / Nhóm người + 看来， + Quan điểm / Đánh giá',
    explanationVi:
      'Dùng để dẫn dắt nhận định, góc nhìn chủ quan của một người hoặc một nhóm người cụ thể ("theo tôi thấy / trong mắt ai đó / theo quan điểm của..."). Rất phổ biến trong văn nói lẫn bài viết nghị luận HSK 4.',
    vietnamesePitfallVi:
      'Giữa 在 và 看来 bắt buộc phải là danh từ chỉ người, tổ chức hoặc đại từ nhân xưng (như 在我看来, 在专家看来); không đặt danh từ vật vô tri (sai: 在天气看来).',
    examples: [
      {
        hanzi: '在我看来，学习外语最重要的是坚持练习口语。',
        pinyin: 'Zài wǒ kànlái, xuéxí wàiyǔ zuì zhòngyào de shì jiānchí liànxí kǒuyǔ.',
        vi: 'Theo tôi thấy, điều quan trọng nhất khi học ngoại ngữ là kiên trì luyện nói.',
      },
      {
        hanzi: '在很多家长看来，培养孩子的阅读习惯比考高分更有价值。',
        pinyin: 'Zài hěn duō jiāzhǎng kànlái, péiyǎng háizi de yuèdú xíguàn bǐ kǎo gāofēn gèng yǒu jiàzhí.',
        vi: 'Theo quan điểm của nhiều phụ huynh, rèn thói quen đọc sách cho con giá trị hơn việc thi điểm cao.',
      },
    ],
    relatedLessonId: 'l-403',
  },
  {
    id: 'gf-h4-083',
    code: 'GF-4-083',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Cấu trúc cố định',
    title: 'Nêu dẫn chứng, ví dụ minh họa với 拿……来说',
    pattern: '拿 + Ví dụ cụ thể + 来说， + Minh họa / Kết luận',
    explanationVi:
      'Dùng để đưa ra một trường hợp tiêu biểu làm dẫn chứng giải thích cho ý kiến đã nêu trước đó ("lấy ... làm ví dụ / đơn cử như ..."). Thường đứng ở đầu câu sau câu nêu luận điểm.',
    vietnamesePitfallVi:
      'Không dùng 拿……来说 để nói về việc cầm nắm đồ vật thật. Lưu ý đối tượng kẹp giữa 拿 và 来说 phải là một ví dụ cụ thể có tính đại diện cho nhận xét chung.',
    examples: [
      {
        hanzi: '现在网购越来越方便，拿买书来说，一天之内就能送到家。',
        pinyin: 'Xiànzài wǎnggòu yuèláiyuè fāngbiàn, ná mǎishū láishuō, yì tiān zhīnèi jiù néng sòngdào jiā.',
        vi: 'Hiện nay mua sắm trực tuyến ngày càng tiện lợi, lấy việc mua sách làm ví dụ, trong một ngày là giao tới nhà.',
      },
      {
        hanzi: '每个季节都有自己的魅力，拿秋天来说，天气凉爽又适合旅游。',
        pinyin: 'Měi ge jìjié dōu yǒu zìjǐ de mèilì, ná qiūtiān láishuō, tiānqì liángshuǎng yòu shìhé lǚyóu.',
        vi: 'Mỗi mùa đều có nét hấp dẫn riêng, đơn cử như mùa thu, thời tiết mát mẻ lại thích hợp đi du lịch.',
      },
    ],
    relatedLessonId: 'l-405',
  },
  {
    id: 'gf-h4-084',
    code: 'GF-4-084',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Cấu trúc chỉ mục đích trang trọng với 为了……而……',
    pattern: 'Chủ ngữ + 为了 + Mục đích / Lý tưởng + 而 + Hành động / Phấn đấu',
    explanationVi:
      'Biểu thị mục tiêu cao đẹp, lý tưởng hoặc mục đích rõ ràng dẫn tới một hành động có nỗ lực ("vì ... mà ..."). So với 为了 đơn lẻ, thêm 而 giúp câu văn chặt chẽ, giàu nhịp điệu và trang trọng hơn.',
    vietnamesePitfallVi:
      'Sau 而 chỉ dùng động từ hoặc cụm động từ biểu thị hành động hướng tới mục đích đó (như 而努力, 而奋斗, 而工作); không dùng danh từ hay mệnh đề nguyên nhân khác chủ ngữ.',
    examples: [
      {
        hanzi: '他们为了实现共同的目标而每天加班努力。',
        pinyin: 'Tāmen wèile shíxiàn gòngtóng de mùbiāo ér měitiān jiābān nǔlì.',
        vi: 'Họ vì thực hiện mục tiêu chung mà ngày nào cũng tăng ca nỗ lực.',
      },
      {
        hanzi: '许多年轻人为了追求自己的梦想而来到大城市发展。',
        pinyin: 'Xǔduō niánqīngrén wèile zhuīqiú zìjǐ de mèngxiǎng ér láidào dà chéngshì fāzhǎn.',
        vi: 'Nhiều bạn trẻ vì theo đuổi ước mơ của mình mà tìm đến thành phố lớn lập nghiệp.',
      },
    ],
    relatedLessonId: 'l-404',
  },
  {
    id: 'gf-h4-085',
    code: 'GF-4-085',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu so sánh kém hơn với A 不如 B + （Tính từ）',
    pattern: 'A + 不如 + B + （Tính từ / Cụm động từ）',
    explanationVi:
      'Dùng để biểu thị đối tượng A không tốt bằng hoặc kém hơn đối tượng B ở một phương diện nào đó ("A không bằng B"). Khi nói giản lược không cần tính từ, nghĩa mặc định là A kém hơn B.',
    vietnamesePitfallVi:
      'Không thêm phó từ mức độ như 很, 非常 trước tính từ sau B (sai: 他不如我很高). Cũng không kết hợp với 没有 trong cùng vế so sánh (sai: A 不如没有 B 高).',
    examples: [
      {
        hanzi: '这家店的咖啡味道不错，不过服务不如以前周到。',
        pinyin: 'Zhè jiā diàn de kāfēi wèidào búcuò, búguò fúwù bùrú yǐqián zhōudào.',
        vi: 'Hương vị cà phê của quán này khá ổn, nhưng phục vụ không chu đáo bằng trước kia.',
      },
      {
        hanzi: '光看语法书不如多跟中国朋友聊天提高得快。',
        pinyin: 'Guāng kàn yǔfǎshū bùrú duō gēn Zhōngguó péngyou liáotiān tígāo de kuài.',
        vi: 'Chỉ đọc sách ngữ pháp không giúp tiến bộ nhanh bằng việc trò chuyện nhiều với bạn Trung Quốc.',
      },
    ],
    relatedLessonId: 'l-416',
  },
  {
    id: 'gf-h4-086',
    code: 'GF-4-086',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Cách diễn đạt',
    title: 'Đánh giá ấn tượng bề ngoài với 看起来 / 看上去',
    pattern: 'Chủ ngữ + 看起来 / 看上去 + Tính từ / Mệnh đề nhận xét',
    explanationVi:
      'Dùng để đưa ra phỏng đoán hoặc cảm nhận bước đầu thông qua quan sát bằng mắt ("trông có vẻ / nhìn qua thì"). Cả hai từ đều tự nhiên trong giao tiếp, trong đó 看上去 hơi thiên về nhận xét bề ngoài hơn.',
    vietnamesePitfallVi:
      'Đây là cụm cố định diễn tả nhận xét, không dùng để miêu tả hành động nhìn lên trên hay nhìn hướng lên. Nếu muốn nói "đứng dưới nhìn lên", không dùng 看上去.',
    examples: [
      {
        hanzi: '你今天看起来精神很好，是不是睡了个好觉？',
        pinyin: 'Nǐ jīntiān kànqǐlái jīngshén hěn hǎo, shì bu shì shuì le ge hǎojiào?',
        vi: 'Hôm nay trông tinh thần bạn rất tốt, có phải ngủ một giấc rất ngon không?',
      },
      {
        hanzi: '这道题目看上去很简单，其实做起来容易出错。',
        pinyin: 'Zhè dào tímù kànshàngqù hěn jiǎndān, qíshí zuòqǐlái róngyì chūcuò.',
        vi: 'Câu hỏi này nhìn qua thì rất đơn giản, thực ra khi làm lại rất dễ sai.',
      },
    ],
    relatedLessonId: 'l-406',
  },
  {
    id: 'gf-h4-087',
    code: 'GF-4-087',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phó từ biểu thị sự lựa chọn bất đắc dĩ với 只好',
    pattern: 'Tình huống bất khả kháng， + Chủ ngữ + 只好 + Hành động thay thế',
    explanationVi:
      'Biểu thị khi gặp hoàn cảnh không còn cách nào khác, chủ thể buộc chọn phương án thay thế khả dĩ nhất ("đành phải / chỉ còn cách"). Thường đứng sau vế nêu nguyên nhân hay trở ngại.',
    vietnamesePitfallVi:
      'Tránh nhầm với phó từ chỉ mức độ 最好 (tốt nhất là — dùng để khuyên bảo). 只好 diễn tả việc bản thân hoặc ai đó đành chấp nhận một hành động vì hết lựa chọn.',
    examples: [
      {
        hanzi: '最后一场电影的票已经卖光了，我们只好改天再看。',
        pinyin: 'Zuìhòu yì chǎng diànyǐng de piào yǐjīng màiguāng le, wǒmen zhǐhǎo gǎitiān zài kàn.',
        vi: 'Vé suất phim cuối cùng đã bán hết rồi, chúng tôi đành để hôm khác xem lại.',
      },
      {
        hanzi: '手机突然没电关机了，我只好借同事的电话联系你。',
        pinyin: 'Shǒujī tūrán méidiàn guānjī le, wǒ zhǐhǎo jiè tóngshì de diànhuà liánxì nǐ.',
        vi: 'Điện thoại đột nhiên hết pin tắt nguồn, tôi đành phải mượn điện thoại đồng nghiệp để liên hệ với bạn.',
      },
    ],
    relatedLessonId: 'l-410',
  },
  {
    id: 'gf-h4-088',
    code: 'GF-4-088',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu phản vấn nhấn mạnh với 难道……吗？',
    pattern: '（Chủ ngữ）+ 难道 + （Chủ ngữ）+ Mệnh đề phản vấn + 吗？',
    explanationVi:
      'Dùng trong câu hỏi tu từ nhằm nhấn mạnh sự ngạc nhiên, chất vấn hoặc khẳng định điều ngược lại ("chẳng lẽ ... sao? / lẽ nào ... ư?"). Câu dùng 难道 dạng khẳng định mang nghĩa phủ định và ngược lại.',
    vietnamesePitfallVi:
      'Cuối câu thường có trợ từ nghi vấn 吗 (hoặc để dấu chấm hỏi ngầm hiểu ngữ khí phản vấn), tránh ghép thêm đại từ nghi vấn như 什么 hoặc 为什么 cùng lúc với 吗.',
    examples: [
      {
        hanzi: '明天的会议这么重要，难道你忘记准备资料了吗？',
        pinyin: 'Míngtiān de huìyì zhème zhòngyào, nándào nǐ wàngjì zhǔnbèi zīliào le ma?',
        vi: 'Cuộc họp ngày mai quan trọng như vậy, chẳng lẽ bạn quên chuẩn bị tài liệu rồi sao?',
      },
      {
        hanzi: '他每天都去游泳，难道你不觉得他身体变得更好了吗？',
        pinyin: 'Tā měitiān dōu qù yóuyǒng, nándào nǐ bù juéde tā shēntǐ biànde gèng hǎo le ma?',
        vi: 'Ngày nào anh ấy cũng đi bơi, lẽ nào bạn không thấy sức khỏe anh ấy tốt hơn trước sao?',
      },
    ],
    relatedLessonId: 'l-419',
  },
  {
    id: 'gf-h4-089',
    code: 'GF-4-089',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Phó từ',
    title: 'Phủ định nhẹ và đính chính hiểu nhầm với 并不',
    pattern: 'Chủ ngữ + 并不 + Động từ tâm lý / Tính từ / 是……',
    explanationVi:
      'Đặt trước 不 để làm tăng sắc thái phủ định khách quan, thường dùng nhằm bác bỏ một suy đoán, định kiến hoặc nhận xét chưa chính xác ("thực ra không hề / vốn không").',
    vietnamesePitfallVi:
      '并 chỉ có tác dụng nhấn mạnh phủ định khi đi kèm 不 hoặc 没/没有 (并不, 并没有). Tuyệt đối không dùng 并 đơn lẻ trước động từ khẳng định khi mang nghĩa đính chính này.',
    examples: [
      {
        hanzi: '这件外套看起来很贵，其实价格并不高。',
        pinyin: 'Zhè jiàn wàitào kànqǐlái hěn guì, qíshí jiàgé bìng bù gāo.',
        vi: 'Chiếc áo khoác này trông rất đắt, thực ra giá cả không hề cao.',
      },
      {
        hanzi: '我并不是不愿意帮忙，只是最近工作实在太忙了。',
        pinyin: 'Wǒ bìng bú shì bú yuànyì bāngmáng, zhǐshì zuìjìn gōngzuò shízài tài máng le.',
        vi: 'Tôi không phải không muốn giúp đâu, chỉ là dạo này công việc thực sự quá bận.',
      },
    ],
    relatedLessonId: 'l-411',
  },
  {
    id: 'gf-h4-090',
    code: 'GF-4-090',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu sai khiến gây biến đổi trạng thái với 使 / 让',
    pattern: 'Chủ thể / Sự việc + 使 / 让 + Đối tượng + Thay đổi trạng thái / Cảm xúc',
    explanationVi:
      'Biểu thị một nguyên nhân, sự việc hoặc hành động khiến cho người hay vật nảy sinh thay đổi về cảm xúc, thái độ hoặc trạng thái ("khiến / làm cho"). 让 phổ biến trong văn nói, còn 使 trang trọng và hay gặp trong văn viết.',
    vietnamesePitfallVi:
      'Người Việt hay dịch thừa thành 使……变得 rất lặp khi tính từ sau đó đã đủ nghĩa (tuy nhiên 使人感到…… thì tự nhiên). Ngoài ra, 使 không dùng cho nghĩa "cho phép ai làm gì" (khi đó phải dùng 让 hoặc 允许).',
    examples: [
      {
        hanzi: '这段时间的培训使大家的业务水平有了明显提高。',
        pinyin: 'Zhè duàn shíjiān de péixùn shǐ dàjiā de yèwù shuǐpíng yǒu le míngxiǎn tígāo.',
        vi: 'Đợt tập huấn thời gian qua đã khiến trình độ nghiệp vụ của mọi người nâng cao rõ rệt.',
      },
      {
        hanzi: '客服耐心细致的解释让顾客感到非常满意。',
        pinyin: 'Kèfú nàixīn xìzhì de jiěshì ràng gùkè gǎndào fēicháng mǎnyì.',
        vi: 'Lời giải thích kiên nhẫn và tỉ mỉ của bộ phận chăm sóc khách hàng khiến khách rất hài lòng.',
      },
    ],
    relatedLessonId: 'l-415',
  },
  {
    id: 'gf-h4-091',
    code: 'GF-4-091',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Cấu trúc phủ định kép nhấn mạnh khẳng định với 不能不 / 没有不',
    pattern: 'Chủ ngữ + 不能不 + Động từ ｜ Mọi đối tượng + 没有不 + Động từ / Tính từ',
    explanationVi:
      'Dùng hai yếu tố phủ định liên tiếp để tạo ra ý nghĩa khẳng định rất mạnh mẽ ("không thể không / ai mà chẳng / chẳng có ai không"). Giúp lời nhận xét trở nên dứt khoát và thuyết phục hơn hẳn câu khẳng định thông thường.',
    vietnamesePitfallVi:
      'Khi đọc câu phủ định kép phải đếm đủ số từ phủ định để không hiểu ngược nghĩa câu. Tránh nhồi thêm 不 thừa lần thứ ba khiến câu trở nên khó hiểu.',
    examples: [
      {
        hanzi: '面对这么完整的方案，我们不能不表示赞同。',
        pinyin: 'Miànduì zhème wánzhěng de fāng’àn, wǒmen bùnéng bù biǎoshì zàntóng.',
        vi: 'Trước một phương án hoàn chỉnh đến vậy, chúng tôi không thể không bày tỏ sự tán đồng.',
      },
      {
        hanzi: '只要认真准备，参加这次考试的同学没有不通过的。',
        pinyin: 'Zhǐyào rènzhēn zhǔnbèi, cānjiā zhè cì kǎoshì de tóngxué méiyǒu bù tōngguò de.',
        vi: 'Chỉ cần chuẩn bị nghiêm túc, các bạn tham gia kỳ thi lần này chẳng có ai không đỗ cả.',
      },
    ],
    relatedLessonId: 'l-420',
  },
  {
    id: 'gf-h4-092',
    code: 'GF-4-092',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Giới từ',
    title: 'Cấu trúc đối chiếu hai đối tượng với A 跟 B 相比',
    pattern: 'A + 跟 / 和 + B + 相比， + Nhận xét / Khác biệt',
    explanationVi:
      'Đặt hai sự vật, thời kỳ hoặc đối tượng cạnh nhau để làm rõ điểm khác biệt hoặc sự thay đổi ("so với ... / đem so với ..."). Cụm này có thể đứng đầu câu để dẫn vào kết luận so sánh ở vế sau.',
    vietnamesePitfallVi:
      'Tránh dịch thô "so sánh với B" thành 相比 B mà thiếu giới từ 跟 hoặc 和 ở trước B (phải nói 跟 B 相比 hoặc 和 B 相比).',
    examples: [
      {
        hanzi: '这个月跟上个月相比，快递派送速度明显快了不少。',
        pinyin: 'Zhè ge yuè gēn shàng ge yuè xiāngbǐ, kuàidì pàisòng sùdù míngxiǎn kuài le bùshǎo.',
        vi: 'Tháng này so với tháng trước, tốc độ giao chuyển phát nhanh rõ rệt hơn không ít.',
      },
      {
        hanzi: '和坐公交车相比，骑自行车上班既环保又锻炼身体。',
        pinyin: 'Hé zuò gōngjiāochē xiāngbǐ, qí zìxíngchē shàngbān jì huánbǎo yòu duànliàn shēntǐ.',
        vi: 'So với đi xe buýt, đạp xe đi làm vừa bảo vệ môi trường vừa rèn luyện sức khỏe.',
      },
    ],
    relatedLessonId: 'l-417',
  },
  {
    id: 'gf-h4-093',
    code: 'GF-4-093',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Liên từ & Câu phức',
    title: 'Câu điều kiện giả thiết khẩu ngữ với 要是……就……',
    pattern: '要是 + Giả thiết khẩu ngữ（的话）， + （Chủ ngữ）+ 就 + Kết quả',
    explanationVi:
      'Tương đương với 如果……就…… ("nếu như ... thì ...") nhưng mang sắc thái thân mật, tự nhiên hơn trong giao tiếp hàng ngày. Cuối vế đầu thường có thể thêm 的话 để câu uyển chuyển hơn.',
    vietnamesePitfallVi:
      'Không dùng 要是 để kể lại sự việc đã thực sự xảy ra (khi đó phải dùng 因为 hoặc 既然). Ngoài ra, tránh ghép chung 如果 và 要是 trong cùng một vế câu.',
    examples: [
      {
        hanzi: '要是明天不下雨的话，我们就按原计划去郊外野餐。',
        pinyin: 'Yàoshi míngtiān bú xiàyǔ dehuà, wǒmen jiù àn yuán jìhuà qù jiāowài yěcān.',
        vi: 'Nếu ngày mai trời không mưa thì chúng ta cứ theo kế hoạch ban đầu đi dã ngoại ngoại ô.',
      },
      {
        hanzi: '你要是觉得累，就先停下来休息一会儿再继续。',
        pinyin: 'Nǐ yàoshi juéde lèi, jiù xiān tíng xiàlái xiūxi yíhuìr zài jìxù.',
        vi: 'Nếu bạn thấy mệt thì cứ tạm dừng nghỉ một lát rồi hãy làm tiếp.',
      },
    ],
    relatedLessonId: 'l-409',
  },
  {
    id: 'gf-h4-094',
    code: 'GF-4-094',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Cấu trúc cố định',
    title: 'Hành động kéo dài rồi đột ngột chuyển biến với Động từ + 着 + Động từ + 着',
    pattern: 'Chủ ngữ + Động từ + 着 + Động từ + 着， + 就 + Biến đổi / Sự việc mới',
    explanationVi:
      'Lặp lại cấu trúc động từ kèm 着 nhằm diễn tả một hành động hoặc trạng thái đang diễn ra liên tục thì bất ngờ xảy ra sự việc hoặc biến đổi mới ngay trong quá trình đó ("đang ... thì bỗng nhiên ...").',
    vietnamesePitfallVi:
      'Cấu trúc này chỉ dùng với động từ đơn âm tiết lặp lại cùng một chữ (như 走着走着, 说着说着, 听着听着), không kẹp thêm tân ngữ vào giữa hai động từ lặp lại.',
    examples: [
      {
        hanzi: '他们聊着聊着，就忘了看时间，差点儿错过最后一班地铁。',
        pinyin: 'Tāmen liáozhe liáozhe, jiù wàng le kàn shíjiān, chàdiǎnr cuòguò zuìhòu yì bān dìtiě.',
        vi: 'Họ đang mải trò chuyện thì quên mất xem giờ, suýt nữa lỡ chuyến tàu điện ngầm cuối cùng.',
      },
      {
        hanzi: '外面下着小雨，她看着看着，就在沙发上睡着了。',
        pinyin: 'Wàimiàn xiàzhe xiǎoyǔ, tā kànzhe kànzhe, jiù zài shāfā shàng shuìzháo le.',
        vi: 'Bên ngoài đang mưa lất phất, cô ấy cứ nhìn mãi rồi ngủ thiếp đi trên ghế sô pha lúc nào không hay.',
      },
    ],
    relatedLessonId: 'l-407',
  },
  {
    id: 'gf-h4-095',
    code: 'GF-4-095',
    level: 4,
    examSystem: 'hsk_3_0',
    category: 'Cấu trúc cố định',
    title: 'Cụm định ngữ đề tài với 关于……的问题',
    pattern: '关于 + Đối tượng / Chủ đề + 的 + 问题 / 建议 / 通知',
    explanationVi:
      'Dùng giới từ 关于 ghép với trợ từ 的 để tạo cụm định ngữ đứng trước các danh từ trừu tượng như 问题 (vấn đề), 建议 (đề xuất), 通知 (thông báo), giúp khoanh vùng rõ phạm vi đề tài ngay đầu câu hoặc trong câu chữ 把 / 讨论.',
    vietnamesePitfallVi:
      'Cần đặt đúng trợ từ 的 trước danh từ trung tâm (关于环保的问题); khi cả cụm làm chủ ngữ có thể đứng ngay đầu câu nhưng tránh lặp thừa từ 关于 hai lần trong cùng một mệnh đề.',
    examples: [
      {
        hanzi: '关于这次出差的报销问题，请大家直接联系财务部门。',
        pinyin: 'Guānyú zhè cì chūchāi de bàoxiāo wèntí, qǐng dàjiā zhíjiē liánxì cáiwù bùmén.',
        vi: 'Về vấn đề thanh toán công tác phí lần này, xin mọi người liên hệ trực tiếp bộ phận tài chính.',
      },
      {
        hanzi: '会议上我们重点讨论了关于提高工作效率的问题。',
        pinyin: 'Huìyì shàng wǒmen zhòngdiǎn tǎolùn le guānyú tígāo gōngzuò xiàolǜ de wèntí.',
        vi: 'Trong cuộc họp, chúng tôi đã thảo luận trọng tâm về vấn đề nâng cao hiệu suất công việc.',
      },
    ],
    relatedLessonId: 'l-418',
  },
];
