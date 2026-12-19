/**
 * =========================================================================
 * HANZIGO — GÓI MỞ RỘNG NGỮ PHÁP HSK 3 CHUẨN GF 0025-2021 (61 ĐIỂM)
 * =========================================================================
 * Bổ sung từ 20 điểm lõi lên trọn bộ 81 điểm ngữ pháp bậc 3 chuẩn HSK 3.0
 * (lũy tiến 210 điểm Sơ cấp HSK 1–3).
 * Không trùng công thức với 20 bài lõi HSK 3.
 * =========================================================================
 */

export const HSK3_GRAMMAR_EXPANSION = [
  {
    id: 'gf-h3-021',
    code: 'GF-3-021',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu chữ 把 với trợ từ động thái 了 / 着 hoặc lặp động từ',
    pattern: 'Chủ ngữ + 把 + Tân ngữ + Động từ + 了 / 着 / 一下 / VV',
    explanationVi:
      'Trong câu chữ 把, khi hành động chỉ kết quả hoàn tất nhanh, duy trì trạng thái tạm thời hoặc tác động nhẹ, sau động từ gắn trợ từ 了, 着, 一下 hoặc lặp lại động từ (như 洗一洗). Tân ngữ sau 把 bắt buộc phải xác định rõ.',
    vietnamesePitfallVi:
      'Người Việt hay để động từ đứng trơ một mình cuối câu (sai: 请你把窗户关); phải thêm hậu tố như 把窗户关上 hoặc 把窗户关一下.',
    examples: [
      {
        hanzi: '麻烦你帮我把门口那盏灯关一下。',
        pinyin: 'Máfan nǐ bāng wǒ bǎ ménkǒu nà zhǎn dēng guān yíxià.',
        vi: 'Phiền bạn giúp tôi tắt chiếc đèn ở ngoài cửa một chút.',
      },
      {
        hanzi: '他把刚买的苹果全洗了洗，放在盘子里。',
        pinyin: 'Tā bǎ gāng mǎi de píngguǒ quán xǐ le xǐ, fàng zài pánzi lǐ.',
        vi: 'Cậu ấy rửa qua toàn bộ số táo mới mua rồi đặt vào trong đĩa.',
      },
    ],
    relatedLessonId: 'l-308',
  },
  {
    id: 'gf-h3-022',
    code: 'GF-3-022',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu chữ 把 biến đổi vị trí hoặc chuyển hóa với 在 / 到 / 成',
    pattern: 'Chủ ngữ + 把 + Tân ngữ + Động từ + 在 / 到 / 成 + Địa điểm / Kết quả mới',
    explanationVi:
      'Mẫu này diễn tả tác động làm cho sự vật di chuyển tới một vị trí mới (放在桌子上, 搬到楼上) hoặc biến đổi thành hình thái, ngôn ngữ, đơn vị khác (翻译成越南语). Trong đó 在, 到, 成 dính liền sau động từ.',
    vietnamesePitfallVi:
      'Lỗi hay mắc là xếp tân ngữ ra sau cụm động từ thành 放书在桌子上; khi nêu kết quả cố định của hành động đặt để, bắt buộc dùng 把书放在桌子上.',
    examples: [
      {
        hanzi: '请把您的行李箱放到车后面的空间里。',
        pinyin: 'Qǐng bǎ nín de xínglixiāng fàngdào chē hòumiàn de kōngjiān lǐ.',
        vi: 'Xin quý khách đặt vali hành lý của mình vào khoang phía sau xe.',
      },
      {
        hanzi: '我打算把这篇中文新闻翻译成越南语。',
        pinyin: 'Wǒ dǎsuàn bǎ zhè piān Zhōngwén xīnwén fānyì chéng Yuènányǔ.',
        vi: 'Tôi dự định dịch bài tin tức tiếng Trung này sang tiếng Việt.',
      },
    ],
    relatedLessonId: 'l-309',
  },
  {
    id: 'gf-h3-023',
    code: 'GF-3-023',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu chữ 把 kết hợp Bổ ngữ kết quả (好 / 完 / 干净 / 清楚)',
    pattern: 'Chủ ngữ + 把 + Tân ngữ + Động từ + Bổ ngữ kết quả + (了)',
    explanationVi:
      'Đặt bổ ngữ kết quả ngay sau động từ trong câu chữ 把 nhằm nhấn mạnh đối tượng bị tác động đã đạt đúng trạng thái mong muốn hay ngoài ý muốn (làm sạch sẽ, làm hỏng, viết nhầm).',
    vietnamesePitfallVi:
      'Lưu ý không được tách rời bổ ngữ kết quả với động từ; các thành phần khác không được xen giữa V và bổ ngữ kết quả.',
    examples: [
      {
        hanzi: '出发前请把房间打扫干净，别留下垃圾。',
        pinyin: 'Chūfā qián qǐng bǎ fángjiān dǎsǎo gānjìng, bié liúxià lājī.',
        vi: 'Trước khi xuất phát xin hãy dọn dẹp phòng sạch sẽ, đừng để lại rác.',
      },
      {
        hanzi: '糟糕，我不小心把重要文件弄丢了。',
        pinyin: 'Zāogāo, wǒ bù xiǎoxīn bǎ zhòngyào wénjiàn nòngdiū le.',
        vi: 'Chết rồi, tôi vô ý làm mất tài liệu quan trọng rồi.',
      },
    ],
    relatedLessonId: 'l-308',
  },
  {
    id: 'gf-h3-024',
    code: 'GF-3-024',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu chữ 把 kết hợp Bổ ngữ xu hướng (拿出来 / 挂上去 / 寄回去)',
    pattern: 'Chủ ngữ + 把 + Tân ngữ + Động từ + Bổ ngữ xu hướng + (了)',
    explanationVi:
      'Kết hợp 把 với bổ ngữ xu hướng đơn hoặc kép diễn đạt hành động di chuyển vật gì đó theo hướng cụ thể (đưa ra ngoài, treo lên trên, gửi về nhà).',
    vietnamesePitfallVi:
      'Nếu đã dùng 把 thì tân ngữ đứng TRƯỚC động từ nên bổ ngữ xu hướng kép đứng liền mạch ở cuối cụm (把书拿出来), không được chèn tân ngữ vào giữa 拿 và 出来.',
    examples: [
      {
        hanzi: '请大家把课本拿出来，翻到第三十二页。',
        pinyin: 'Qǐng dàjiā bǎ kèběn ná chūlai, fāndào dì-sānshí’èr yè.',
        vi: 'Mời mọi người lấy sách giáo khoa ra, mở đến trang thứ ba mươi hai.',
      },
      {
        hanzi: '天黑了，快把外面的衣服收进来吧。',
        pinyin: 'Tiān hēi le, kuài bǎ wàimiàn de yīfu shōu jìnlai ba.',
        vi: 'Trời tối rồi, mau thu quần áo bên ngoài mang vào nhà đi.',
      },
    ],
    relatedLessonId: 'l-304',
  },
  {
    id: 'gf-h3-025',
    code: 'GF-3-025',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Phủ định và vị trí năng nguyện trong câu chữ 把 (没把 / 别把 / 想把)',
    pattern: 'Chủ ngữ + 没(有) / 别 / 想 / 要 / 应该 + 把 + Tân ngữ + Động từ + Thành phần khác',
    explanationVi:
      'Trong câu chữ 把, từ phủ định (没, 别, 不要) cũng như động từ năng nguyện (想, 要, 能, 应该) và trạng ngữ thời gian BẮT BUỘC đứng trước chữ 把 chứ không đặt trước động từ chính.',
    vietnamesePitfallVi:
      'Lỗi sai rất phổ biến là đặt 没 hoặc 别 sau 把 thành 我把作业没做完; dạng chuẩn duy nhất là 我没把作业做完.',
    examples: [
      {
        hanzi: '真不好意思，我昨天没把你的信带到公司。',
        pinyin: 'Zhēn bù hǎoyìsi, wǒ zuótiān méi bǎ nǐ de xìn dài dào gōngsī.',
        vi: 'Thật ngại quá, hôm qua tôi đã không mang lá thư của bạn đến công ty.',
      },
      {
        hanzi: '你应该先把今天的问题解决好，别把工作留到明天。',
        pinyin: 'Nǐ yīnggāi xiān bǎ jīntiān de wèntí jiějué hǎo, bié bǎ gōngzuò liú dào míngtiān.',
        vi: 'Bạn nên giải quyết tốt vấn đề hôm nay trước đi, đừng để việc dồn sang ngày mai.',
      },
    ],
    relatedLessonId: 'l-308',
  },
  {
    id: 'gf-h3-026',
    code: 'GF-3-026',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu chữ 被 lược bỏ chủ thể gây ra hành động',
    pattern: 'Đối tượng chịu tác động + 被 + Động từ + Thành phần khác (了 / Bổ ngữ)',
    explanationVi:
      'Khi không biết, không muốn nêu rõ hoặc không cần thiết nhắc tên người/vật gây ra hành động, ta có thể lược bỏ tân ngữ sau 被 và nối thẳng với động từ kèm thành phần bổ sung phía sau.',
    vietnamesePitfallVi:
      'Tương tự câu chữ 把, động từ sau 被 không được đứng trơ trọi một chữ (sai: 我的手机被偷); phải thêm 了 hoặc bổ ngữ thành 我的手机被偷了.',
    examples: [
      {
        hanzi: '桌上的那块蛋糕已经被吃完了。',
        pinyin: 'Zhuō shang de nà kuài dàngāo yǐjīng bèi chīwán le.',
        vi: 'Miếng bánh ngọt trên bàn đã bị ăn hết rồi.',
      },
      {
        hanzi: '因为下雨，今天的足球比赛被推迟到下周了。',
        pinyin: 'Yīnwèi xiàyǔ, jīntiān de zúqiú bǐsài bèi tuīchí dào xià zhōu le.',
        vi: 'Vì trời mưa nên trận đấu bóng đá hôm nay đã bị hoãn sang tuần sau rồi.',
      },
    ],
    relatedLessonId: 'l-310',
  },
  {
    id: 'gf-h3-027',
    code: 'GF-3-027',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu bị động khẩu ngữ dùng 叫 (jiào) hoặc 让 (ràng) thay cho 被',
    pattern: 'Đối tượng chịu tác động + 叫 / 让 + Tác nhân (BẮT BUỘC có) + Động từ + Thành phần khác',
    explanationVi:
      'Trong giao tiếp đời thường, người bản xứ thường thay 被 bằng 叫 hoặc 让 để nghe nhẹ nhàng, tự nhiên hơn. Điểm khác biệt quan trọng là phía sau 叫 và 让 BẮT BUỘC phải có danh từ/đại từ chỉ tác nhân gây ra hành động.',
    vietnamesePitfallVi:
      'Không được bỏ trống tác nhân sau 叫 hay 让 (không thể nói 自行车叫偷了); nếu lược tác nhân thì chỉ được dùng 被.',
    examples: [
      {
        hanzi: '我刚洗好的白衬衫叫小猫弄脏了。',
        pinyin: 'Wǒ gāng xǐhǎo de bái chènshān jiào xiǎomāo nòngzāng le.',
        vi: 'Chiếc áo sơ mi trắng tôi vừa giặt sạch bị chú mèo con làm bẩn mất rồi.',
      },
      {
        hanzi: '桌子上的那杯茶让我弟弟不小心喝掉了。',
        pinyin: 'Zhuōzi shang de nà bēi chá ràng wǒ dìdi bù xiǎoxīn hēdiào le.',
        vi: 'Chén trà trên bàn bị em trai tôi vô ý uống mất rồi.',
      },
    ],
    relatedLessonId: 'l-310',
  },
  {
    id: 'gf-h3-028',
    code: 'GF-3-028',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Phủ định và năng nguyện trong câu bị động (没被 / 可能被 / 容易被)',
    pattern: 'Chủ ngữ + 没(有) / 不 / 容易 / 可能 + 被 + (Tác nhân) + Động từ + Thành phần khác',
    explanationVi:
      'Các phó từ thời gian, phủ định (没, 不) hoặc từ chỉ mức độ khả năng (容易, 差点儿, 可能) luôn phải đứng TRƯỚC chữ 被 chứ không đặt chen vào trước động từ phía sau.',
    vietnamesePitfallVi:
      'Nhiều bạn viết sai thành 这个问题被大家没发现; trật tự chuẩn phải đưa 没 ra trước 被 là 这个问题没被大家发现.',
    examples: [
      {
        hanzi: '幸好我带了伞，衣服才没被雨水淋湿。',
        pinyin: 'Xìnghǎo wǒ dài le sǎn, yīfu cái méi bèi yǔshuǐ línshī.',
        vi: 'May mà tôi mang theo ô nên quần áo mới không bị nước mưa làm ướt.',
      },
      {
        hanzi: '这种玻璃杯很薄，运输的时候容易被碰坏。',
        pinyin: 'Zhè zhǒng bōlibēi hěn báo, yùnshū de shíhou róngyì bèi pènghuài.',
        vi: 'Loại cốc thủy tinh này rất mỏng, khi vận chuyển rất dễ bị va vỡ.',
      },
    ],
    relatedLessonId: 'l-310',
  },
  {
    id: 'gf-h3-029',
    code: 'GF-3-029',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ xu hướng đơn với tâm lý/trạng thái (静下来 / 慢下来 / 走过去)',
    pattern: 'Động từ / Tính từ + 下来 / 上去 / 过来 / 过去',
    explanationVi:
      'Ngoài chỉ chuyển động vật lý (上楼去 - lên lầu), bổ ngữ xu hướng đơn như 下来, 过去 còn gắn sau tính từ/động từ để diễn tả sự chuyển tiếp ổn định hoặc tách rời ("chậm lại", "yên tĩnh lại", "ghi chép lại").',
    vietnamesePitfallVi:
      'Khi dùng với nghĩa giữ lại hay ổn định (như 记下来 - ghi chép lại, 停下来 - dừng lại), luôn dùng 下来 chứ không dùng 上来.',
    examples: [
      {
        hanzi: '请大家先静下来，认真听我说几句话。',
        pinyin: 'Qǐng dàjiā xiān jìng xiàlai, rènzhēn tīng wǒ shuō jǐ jù huà.',
        vi: 'Mời mọi người bình tĩnh lắng xuống trước đã, chăm chú nghe tôi nói vài câu.',
      },
      {
        hanzi: '我把老师讲的重要例句都记下来了。',
        pinyin: 'Wǒ bǎ lǎoshī jiǎng de zhòngyào lìjù dōu jì xiàlai le.',
        vi: 'Tôi đã ghi chép lại toàn bộ những câu ví dụ quan trọng mà thầy giáo giảng.',
      },
    ],
    relatedLessonId: 'l-303',
  },
  {
    id: 'gf-h3-030',
    code: 'GF-3-030',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ xu hướng kép 起来 (nghĩa gốc: đứng dậy, nhấc lên)',
    pattern: 'Chủ ngữ + Động từ (站 / 拿 / 举 / 捡) + 起来 + (Tân ngữ)',
    explanationVi:
      '起来 diễn đạt hướng vận động từ dưới lên trên hoặc từ trạng thái nằm/ngồi chuyển sang đứng thẳng. Nếu có tân ngữ chỉ vật thông thường, có thể đặt giữa 起 và 来 hoặc đặt sau cụm 起来.',
    vietnamesePitfallVi:
      'Nếu tân ngữ là một danh từ chỉ người hoặc bản thân hành động đứng dậy thì không nói 站起来椅子 mà đặt nơi chốn ở trước (从椅子上站起来).',
    examples: [
      {
        hanzi: '老奶奶从椅子上慢慢地站起来了。',
        pinyin: 'Lǎonǎinai cóng yǐzi shang mànmàn de zhàn qǐlai le.',
        vi: 'Bà cụ từ trên ghế từ từ đứng dậy rồi.',
      },
      {
        hanzi: '地上掉了一张照片，你快捡起来吧。',
        pinyin: 'Dì shang diào le yì zhāng zhàopiàn, nǐ kuài jiǎn qǐlai ba.',
        vi: 'Dưới đất rơi một tấm ảnh kìa, bạn mau nhặt lên đi.',
      },
    ],
    relatedLessonId: 'l-304',
  },
  {
    id: 'gf-h3-031',
    code: 'GF-3-031',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Nghĩa mở rộng của 起来: Bắt đầu hành động và nhận xét cảm quan',
    pattern: 'Động từ / Tính từ + 起来 (bắt đầu/dần lên)  |  看 / 听 / 吃 + 起来 + Tính từ',
    explanationVi:
      '起来 có hai nghĩa bóng rất hay dùng ở HSK 3: (1) hành động hay trạng thái bắt đầu khởi phát và tiếp diễn (笑起来 - bật cười, 热起来 - nóng lên); (2) đánh giá qua giác quan "nghe có vẻ / trông có vẻ" (看起来很好吃).',
    vietnamesePitfallVi:
      'Khi dùng "nhớ ra" trong HSK 3 (想起来) có tân ngữ đi kèm, thường đặt tân ngữ giữa 起 và 来 là 想起来了 hoặc 想起这件事来了.',
    examples: [
      {
        hanzi: '听了这个有趣的笑话，大家都笑起来了。',
        pinyin: 'Tīng le zhège yǒuqù de xiàohua, dàjiā dōu xiào qǐlai le.',
        vi: 'Nghe xong câu chuyện cười thú vị này, mọi người đều bật cười lên.',
      },
      {
        hanzi: '这道菜看起来颜色很漂亮，吃起来也特别香。',
        pinyin: 'Zhè dào cài kàn qǐlai yánsè hěn piàoliang, chī qǐlai yě tèbié xiāng.',
        vi: 'Món ăn này trông màu sắc rất đẹp, ăn vào cũng đặc biệt thơm ngon.',
      },
    ],
    relatedLessonId: 'l-304',
  },
  {
    id: 'gf-h3-032',
    code: 'GF-3-032',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ xu hướng kép 下去: Đi xuống và tiếp tục duy trì hành động',
    pattern: 'Động từ + 下去 (tiếp tục làm một việc đã bắt đầu)',
    explanationVi:
      'Bên cạnh nghĩa gốc chuyển động từ trên xuống dưới rời xa người nói (走下去), 下去 còn mang nghĩa bóng rất quan trọng là tiếp tục duy trì hành động đang thực hiện đến sau này (说下去 - nói tiếp đi, 坚持下去 - kiên trì tiếp).',
    vietnamesePitfallVi:
      'Phân biệt điểm thời gian: 起来 là "bắt đầu làm", còn 下去 là "làm tiếp cái đang làm dở" (không thể nói 哭下去 nếu người đó còn chưa khóc).',
    examples: [
      {
        hanzi: '你的想法很有意思，请继续说下去吧！',
        pinyin: 'Nǐ de xiǎngfǎ hěn yǒuyìsi, qǐng jìxù shuō xiàqù ba!',
        vi: 'Ý tưởng của bạn rất hay đấy, xin hãy tiếp tục nói đi!',
      },
      {
        hanzi: '学习外语最重要的是坚持下去，不要半途而废。',
        pinyin: 'Xuéxí wàiyǔ zuì zhòngyào de shì jiānchí xiàqù, búyào bàntú-érfèi.',
        vi: 'Học ngoại ngữ điều quan trọng nhất là kiên trì tiếp tục, đừng bỏ dở giữa chừng.',
      },
    ],
    relatedLessonId: 'l-316',
  },
  {
    id: 'gf-h3-033',
    code: 'GF-3-033',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ xu hướng kép 出来: Phát hiện ra, lộ rõ hoặc sáng tạo thành',
    pattern: 'Động từ (看 / 听 / 想 / 写 / 画) + 出来',
    explanationVi:
      'Ngoài hướng từ trong ra ngoài (拿出来), 出来 biểu thị kết quả ẩn bên trong nay hiện rõ ra, nhận diện được hoặc nghĩ/làm ra sản phẩm mới (như 看出来 - nhìn ra/nhận ra, 想出来 - nghĩ ra, 洗出来 - rửa ảnh xong).',
    vietnamesePitfallVi:
      'Khi nói "Tôi không nhận ra bạn" trong lần gặp lại, tiếng Trung nói là 我差点儿没认出你来 hoặc 我没看出来.',
    examples: [
      {
        hanzi: '你声音有点儿哑，我差点儿没听出来是你。',
        pinyin: 'Nǐ shēngyīn yǒudiǎnr yǎ, wǒ chàdiǎnr méi tīng chūlai shì nǐ.',
        vi: 'Giọng bạn hơi khàn, tôi suýt chút nữa không nhận ra là bạn.',
      },
      {
        hanzi: '经过一个小时的讨论，大家终于想出好办法来了。',
        pinyin: 'Jīngguò yí ge xiǎoshí de tǎolùn, dàjiā zhōngyú xiǎng chū hǎo bànfǎ lai le.',
        vi: 'Sau một tiếng thảo luận, mọi người cuối cùng cũng nghĩ ra cách hay rồi.',
      },
    ],
    relatedLessonId: 'l-305',
  },
  {
    id: 'gf-h3-034',
    code: 'GF-3-034',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ xu hướng kép 进来 / 进去 (Di chuyển vào trong không gian)',
    pattern: 'Động từ (走 / 搬 / 跑 / 放) + 进来 / 进去',
    explanationVi:
      '进来 diễn tả chuyển động từ ngoài vào trong và tiến lại gần người nói (người nói đang ở trong phòng). 进去 diễn tả chuyển động vào trong và rời xa người nói (người nói đang đứng bên ngoài).',
    vietnamesePitfallVi:
      'Luôn xác định vị trí của người nói: đang ở trong lớp gọi bạn vào phải dùng 走进来, đang đứng ngoài sân nhìn bạn vào lớp dùng 走进去.',
    examples: [
      {
        hanzi: '外面下大雨了，请大家快把自行车推进来吧。',
        pinyin: 'Wàimiàn xià dàyǔ le, qǐng dàjiā kuài bǎ zìxíngchē tuī jìnlai ba.',
        vi: 'Bên ngoài mưa to rồi, mọi người mau dắt xe đạp vào trong đi.',
      },
      {
        hanzi: '前面那家博物馆已经开门了，我们走进去参观吧。',
        pinyin: 'Qiánmiàn nà jiā bówùguǎn yǐjīng kāimén le, wǒmen zǒu jìnqù cānguān ba.',
        vi: 'Bảo tàng phía trước mở cửa rồi kìa, chúng ta đi vào trong tham quan đi.',
      },
    ],
    relatedLessonId: 'l-303',
  },
  {
    id: 'gf-h3-035',
    code: 'GF-3-035',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ xu hướng kép 过来 / 过去 (Tiến lại, vượt qua và hồi phục)',
    pattern: 'Động từ + 过来 (lại gần / hồi tỉnh / đổi chiều) / 过去 (bên kia / ngất đi)',
    explanationVi:
      '过来/过去 ngoài nghĩa đi ngang từ điểm A sang B còn mang nghĩa chuyển trạng thái rõ nét: 过来 là hồi phục lại bình thường (醒过来 - tỉnh lại, 改过来 - sửa lại cho đúng), trong khi 过去 có thể chỉ trạng thái lịm đi (晕过去 - ngất đi).',
    vietnamesePitfallVi:
      'Để nói "Tôi quay người lại" dùng 转过身来 hoặc 转过来; khi sửa sai dùng 改过来 chứ không dùng 改过去.',
    examples: [
      {
        hanzi: '请把那张报纸递过来给我看一下。',
        pinyin: 'Qǐng bǎ nà zhāng bàozhǐ dì guòlai gěi wǒ kàn yíxià.',
        vi: 'Làm ơn đưa giúp tờ báo kia lại đây cho tôi xem một chút.',
      },
      {
        hanzi: '喝了一杯温水后，她的脸色才慢慢恢复过来。',
        pinyin: 'Hē le yì bēi wēnshuǐ hòu, tā de liǎnsè cái mànmàn huīfù guòlai.',
        vi: 'Sau khi uống một cốc nước ấm, sắc mặt cô ấy mới dần hồi phục lại.',
      },
    ],
    relatedLessonId: 'l-304',
  },
  {
    id: 'gf-h3-036',
    code: 'GF-3-036',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ xu hướng kép 回来 / 回去 và 上来 / 上去',
    pattern: 'Động từ (带 / 寄 / 跑 / 爬) + 回来 / 回去 / 上来 / 上去',
    explanationVi:
      '回来/回去 nhấn mạnh việc quay trở về vị trí cũ hoặc quê hương ban đầu, trong khi 上来/上去 nhấn mạnh chuyển động từ thấp lên cao so với điểm đứng của người nói.',
    vietnamesePitfallVi:
      'Khi mang tân ngữ là đồ vật kèm 回去/回来 (如 mang về nhà quà), đặt đồ vật trước 去/来 thành 带回礼物来 hoặc tách bằng 把.',
    examples: [
      {
        hanzi: '这本杂志我看完了，明天一定给你还回去。',
        pinyin: 'Zhè běn zázhì wǒ kànwán le, míngtiān yídìng gěi nǐ huán huíqù.',
        vi: 'Quyển tạp chí này tôi đọc xong rồi, ngày mai nhất định trả lại cho bạn.',
      },
      {
        hanzi: '山顶上的风景真美，我们再加把劲爬上去吧！',
        pinyin: 'Shāndǐng shang de fēngjǐng zhēn měi, wǒmen zài jiā bǎ jìn pá shàngqù ba!',
        vi: 'Phong cảnh trên đỉnh núi đẹp thật đấy, chúng ta cố gắng thêm chút nữa leo lên đi!',
      },
    ],
    relatedLessonId: 'l-303',
  },
  {
    id: 'gf-h3-037',
    code: 'GF-3-037',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ khả năng kết hợp xu hướng (V 得 / 不 + 出来 / 过去 / 上去)',
    pattern: 'Động từ + 得 (khả năng đạt) / 不 (không đạt) + Bổ ngữ xu hướng',
    explanationVi:
      'Chèn 得 (có thể) hoặc 不 (không thể) vào giữa động từ và bổ ngữ xu hướng kép (hoặc kết quả) để đánh giá chủ quan/khách quan xem hành động có khả năng thực hiện tới hướng đích đó hay không.',
    vietnamesePitfallVi:
      'Với cụm bổ ngữ khả năng V 得/不 + 出来, không được đưa thêm chữ 能 vào trước động từ (sai: 我能拿得出来 -> đúng: 我拿得出来).',
    examples: [
      {
        hanzi: '这道数学题太复杂了，我实在算不出来。',
        pinyin: 'Zhè dào shùxué tí tài fùzá le, wǒ shízài suàn bù chūlai.',
        vi: 'Bài toán này phức tạp quá, tôi thực sự không tính ra nổi.',
      },
      {
        hanzi: '前面堵车太严重了，咱们的车开不过去。',
        pinyin: 'Qiánmiàn dǔchē tài yánzhòng le, zánmen de chē kāi bú guòqù.',
        vi: 'Phía trước tắc đường nghiêm trọng quá, xe của chúng ta không lái qua được đâu.',
      },
    ],
    relatedLessonId: 'l-307',
  },
  {
    id: 'gf-h3-038',
    code: 'GF-3-038',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ khả năng phổ biến: V + 得 / 不 + 了 (liǎo)',
    pattern: 'Chủ ngữ + Động từ + 得了 (liǎo - làm được) / 不了 (bùliǎo - không làm nổi)',
    explanationVi:
      'Chữ 了 trong mẫu này đọc là liǎo (thanh 3), đóng vai trò bổ ngữ khả năng chỉ mức độ có giải quyết nổi hay chịu đựng được hành động đó hay không (吃不了 - ăn không hết, 去不了 - không đi được vì kẹt việc).',
    vietnamesePitfallVi:
      'Tuyệt đối không đọc chữ 了 này là le thanh nhẹ; nó là liǎo nghĩa "hoàn tất" và phủ định là bùliǎo chứ không dùng 没得了.',
    examples: [
      {
        hanzi: '今天下午我有重要会议，可能去不了机场接你了。',
        pinyin: 'Jīntiān xiàwǔ wǒ yǒu zhòngyào huìyì, kěnéng qù bù liǎo jīchǎng jiē nǐ le.',
        vi: 'Chiều nay tôi có cuộc họp quan trọng, có lẽ không đi sân bay đón bạn được rồi.',
      },
      {
        hanzi: '别点那么多菜，咱们两个人根本吃不了。',
        pinyin: 'Bié diǎn nàme duō cài, zánmen liǎng ge rén gēnběn chī bù liǎo.',
        vi: 'Đừng gọi nhiều món như thế, hai người chúng ta căn bản ăn không hết đâu.',
      },
    ],
    relatedLessonId: 'l-307',
  },
  {
    id: 'gf-h3-039',
    code: 'GF-3-039',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ khả năng chỉ không gian sức chứa: V + 得 / 不 + 下',
    pattern: 'Chủ ngữ (Địa điểm / Vật chứa) + Động từ (坐 / 放 / 装) + 得下 / 不下 + Tân ngữ',
    explanationVi:
      '下 kết hợp với 得 hoặc 不 sau các động từ như 坐 (ngồi), 站 (đứng), 装 (đựng), 放 (đặt) để nói về sức chứa không gian có đủ chỗ vừa cho số người hay đồ vật nào đó không.',
    vietnamesePitfallVi:
      'Phân biệt 坐不下 (chỗ chật không ngồi vừa thêm nữa) với 坐不上 (không bắt/lên kịp chuyến xe).',
    examples: [
      {
        hanzi: '这间会议室很大，坐得下五十个人。',
        pinyin: 'Zhè jiān huìyìshì hěn dà, zuò de xià wǔshí ge rén.',
        vi: 'Phòng họp này rất rộng, ngồi vừa được năm mươi người.',
      },
      {
        hanzi: '我吃得太饱了，一点儿甜点也吃不下了。',
        pinyin: 'Wǒ chī de tài bǎo le, yìdiǎnr tiándiǎn yě chī bú xià le.',
        vi: 'Tôi ăn no quá rồi, một chút đồ tráng miệng cũng không ăn nổi thêm nữa.',
      },
    ],
    relatedLessonId: 'l-307',
  },
  {
    id: 'gf-h3-040',
    code: 'GF-3-040',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ khả năng chỉ điều kiện chi trả / xứng đáng: V + 得 / 不 + 起',
    pattern: 'Chủ ngữ + 买 / 住 / 看 / 对 + 得起 / 不起 + Tân ngữ',
    explanationVi:
      '起 gắn cùng 得/不 mang nghĩa "có đủ năng lực tài chính để chi trả" (买得起 - mua nổi) hoặc "có xứng đáng/có lỗi về mặt tình cảm đạo lý" (对得起 - xứng đáng với, 看得起 - coi trọng).',
    vietnamesePitfallVi:
      'Tránh dịch sát từng chữ tiếng Việt "Không đủ tiền mua" thành 买不能; chuẩn tự nhiên chỉ cần nói 买不起.',
    examples: [
      {
        hanzi: '市中心的房价太贵了，一般人根本买不起。',
        pinyin: 'Shìzhōngxīn de fángjià tài guì le, yìbān rén gēnběn mǎi bù qǐ.',
        vi: 'Giá nhà khu trung tâm thành phố đắt quá, người bình thường căn bản không mua nổi.',
      },
      {
        hanzi: '我们只有努力工作，才对得起父母的关心。',
        pinyin: 'Wǒmen zhǐyǒu nǔlì gōngzuò, cái duì de qǐ fùmǔ de guānxīn.',
        vi: 'Chúng ta chỉ có chăm chỉ làm việc thì mới xứng đáng với sự quan tâm của bố mẹ.',
      },
    ],
    relatedLessonId: 'l-307',
  },
  {
    id: 'gf-h3-041',
    code: 'GF-3-041',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ khả năng chỉ thể lực di chuyển: V + 得 / 不 + 动',
    pattern: 'Chủ ngữ + 拿 / 搬 / 走 / 爬 + 得动 / 不动 + (Tân ngữ)',
    explanationVi:
      '动 đứng sau 得/不 biểu thị bản thân có đủ sức khỏe thể chất để nhấc, di chuyển vật nặng (搬得动) hay tiếp tục bước đi (走不动) hay không.',
    vietnamesePitfallVi:
      'Khi mang nghĩa mệt quá không đi tiếp nổi, người Trung Quốc dùng 走不动了 chứ không nói 走不了了 (走不了 mang nghĩa vướng việc không thể rời đi).',
    examples: [
      {
        hanzi: '那个大箱子太沉了，我一个人肯定搬不动。',
        pinyin: 'Nàge dà xiāngzi tài chén le, wǒ yí ge rén kěndìng bān bú dòng.',
        vi: 'Cái rương lớn kia nặng quá, một mình tôi chắc chắn không khiêng nổi.',
      },
      {
        hanzi: '爬了三个小时的山，大家累得都走不动了。',
        pinyin: 'Pá le sān ge xiǎoshí de shān, dàjiā lèi de dōu zǒu bú dòng le.',
        vi: 'Leo núi ba tiếng liền, mọi người mệt đến mức đều không bước đi nổi nữa.',
      },
    ],
    relatedLessonId: 'l-306',
  },
  {
    id: 'gf-h3-042',
    code: 'GF-3-042',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Câu hỏi chính phản của Bổ ngữ khả năng (V得R V不R)',
    pattern: 'Chủ ngữ + V 得 R + V 不 R？  HOẶC  Chủ ngữ + V 得 R + 吗？',
    explanationVi:
      'Để hỏi khả năng có thực hiện được kết quả hay không, người nói ghép dạng khẳng định và phủ định lại (如 听得懂听不懂 hoặc rút gọn còn 听得懂吗). Cách ghép đầy đủ rất hay gặp trong hội thoại và bài nghe HSK 3.',
    vietnamesePitfallVi:
      'Nếu dùng dạng ghép chính phản (去得了去不了) thì tuyệt đối không gắn thêm chữ 吗 ở cuối câu.',
    examples: [
      {
        hanzi: '这么多中文生词，你今天记得住记不住？',
        pinyin: 'Zhème duō Zhōngwén shēngcí, nǐ jīntiān jì de zhù jì bú zhù?',
        vi: 'Nhiều từ mới tiếng Trung như vậy, hôm nay bạn có nhớ nổi không?',
      },
      {
        hanzi: '这么大的行李箱，电梯里放得下吗？',
        pinyin: 'Zhème dà de xínglixiāng, diàntī lǐ fàng de xià ma?',
        vi: 'Vali lớn như vậy có đặt vừa vào trong thang máy không?',
      },
    ],
    relatedLessonId: 'l-307',
  },
  {
    id: 'gf-h3-043',
    code: 'GF-3-043',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu tồn hiện nâng cao diễn tả sự xuất hiện hoặc biến mất bất ngờ',
    pattern: 'Nơi chốn + Động từ + 来 / 出来 / 走 / 掉 + 了 + (Số lượng) + Danh từ',
    explanationVi:
      'Khác với câu dùng 着 mô tả trạng thái tĩnh, khi kết hợp nơi chốn làm chủ ngữ với động từ chuyển động + 来/出来/了, câu miêu tả có người/vật mới xuất hiện hoặc biến mất tại địa điểm đó.',
    vietnamesePitfallVi:
      'Chủ thể ở cuối câu tồn hiện này luôn là đối tượng mới xuất hiện chưa xác định (一辆车, 一位客人); không dùng tên riêng hay đại từ xác định như 他 tại cuối câu.',
    examples: [
      {
        hanzi: '昨天我们班新来了一位非常有经验的老师。',
        pinyin: 'Zuótiān wǒmen bān xīn lái le yí wèi fēicháng yǒu jīngyàn de lǎoshī.',
        vi: 'Hôm qua lớp chúng tôi mới có một vị giáo viên rất giàu kinh nghiệm đến dạy.',
      },
      {
        hanzi: '突然从树后面跳出来一只可爱的小花猫。',
        pinyin: 'Tūrán cóng shù hòumiàn tiào chūlai yì zhī kě’ài de xiǎo huāmāo.',
        vi: 'Bất chợt từ phía sau cái cây nhảy ra một chú mèo tam thể rất đáng yêu.',
      },
    ],
    relatedLessonId: 'l-305',
  },
  {
    id: 'gf-h3-044',
    code: 'GF-3-044',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Đại từ nghi vấn phiếm chỉ bao quát hoàn toàn với 都 / 也',
    pattern: '什么 / 谁 / 哪儿 / 怎么 / 什么时候 + 都 / 也 + (不 / 没) + Động từ / Tính từ',
    explanationVi:
      'Các từ nghi vấn như 什么, 谁, 哪儿 khi đứng trước 都 hoặc 也 không còn dùng để hỏi nữa mà mang nghĩa bao quát tuyệt đối ("bất cứ cái gì cũng...", "không ai cả", "đi đâu cũng được").',
    vietnamesePitfallVi:
      'Phải luôn nhớ đưa thành phần phiếm chỉ ra TRƯỚC 都/也; không đặt 谁 hoặc 什么 ở vị trí tân ngữ sau động từ kiểu 我不认识谁.',
    examples: [
      {
        hanzi: '我对中国菜很熟悉，什么菜都爱吃。',
        pinyin: 'Wǒ duì Zhōngguó cài hěn shúxī, shénme cài dōu ài chī.',
        vi: 'Tôi rất quen thuộc với món ăn Trung Quốc, món gì cũng thích ăn cả.',
      },
      {
        hanzi: '今天太累了，我周末哪儿也不想去，只想在家休息。',
        pinyin: 'Jīntiān tài lèi le, wǒ zhōumò nǎr yě bù xiǎng qù, zhǐ xiǎng zài jiā xiūxi.',
        vi: 'Hôm nay mệt quá, cuối tuần tôi chẳng muốn đi đâu cả, chỉ muốn ở nhà nghỉ ngơi.',
      },
    ],
    relatedLessonId: 'l-305',
  },
  {
    id: 'gf-h3-045',
    code: 'GF-3-045',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Đại từ nghi vấn hô ứng: 谁...谁... / 哪儿...哪儿... (Hễ ai... người đó...)',
    pattern: 'Từ nghi vấn (谁 / 什么 / 哪儿) + Vế 1，(就) + Từ nghi vấn giống vậy + Vế 2',
    explanationVi:
      'Hai đại từ nghi vấn giống hệt nhau lặp lại ở hai vế câu mang chức năng chỉ sự tương ứng linh hoạt ("ai thích gì thì mua cái ấy", "đi đâu tiện thì đến đó"). Phía trước vế 2 có thể thêm 就.',
    vietnamesePitfallVi:
      'Hai vế phải dùng cùng một loại đại từ nghi vấn tương xứng (谁...谁..., 哪儿...哪儿...), không ghép chéo 谁...什么... mất tự nhiên.',
    examples: [
      {
        hanzi: '大家别客气，想吃什么就点什么吧！',
        pinyin: 'Dàjiā bié kèqi, xiǎng chī shénme jiù diǎn shénme ba!',
        vi: 'Mọi người đừng khách sáo, muốn ăn món gì thì cứ gọi món đó nhé!',
      },
      {
        hanzi: '谁先完成今天的任务，谁就可以先下班回家。',
        pinyin: 'Shéi xiān wánchéng jīntiān de rènwu, shéi jiù kěyǐ xiān xiàbān huí jiā.',
        vi: 'Ai hoàn thành nhiệm vụ hôm nay trước thì người đó được tan làm về nhà trước.',
      },
    ],
    relatedLessonId: 'l-305',
  },
  {
    id: 'gf-h3-046',
    code: 'GF-3-046',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Trùng điệp lượng từ biểu thị toàn thể (个个 / 天天 / 人人 / 次次)',
    pattern: 'Lượng từ lặp (个个 / 本本 / 件件 / 天天 / 年年) + 都 + Vị ngữ',
    explanationVi:
      'Lặp lại lượng từ một chữ (hoặc danh từ đo lường thời gian như 天, 年) mang nghĩa "mỗi một / từng cái / tất cả mọi..." đều có chung tính chất giống nhau. Thường kết hợp với phó từ 都 phía sau.',
    vietnamesePitfallVi:
      'Khi đã lặp lại lượng từ (như 天天, 人人), không được gắn thêm số từ như 一 hoặc 每 ở đằng trước nữa (sai: 每天天).',
    examples: [
      {
        hanzi: '他们班的同学个个都很聪明，而且非常努力。',
        pinyin: 'Tāmen bān de tóngxué gègè dōu hěn cōngming, érqiě fēicháng nǔlì.',
        vi: 'Các bạn học trong lớp họ bạn nào cũng đều rất thông minh, lại còn vô cùng chăm chỉ.',
      },
      {
        hanzi: '这家小店的饺子皮薄馅大，我们每次来都吃得干干净净。',
        pinyin: 'Zhè jiā xiǎodiàn de jiǎozi pí báo xiàn dà, wǒmen měi cì lái dōu chī de gāngānjìngjìng.',
        vi: 'Sủi cảo quán nhỏ này vỏ mỏng nhân đầy, lần nào bọn tôi đến cũng ăn sạch bách.',
      },
    ],
    relatedLessonId: 'l-316',
  },
  {
    id: 'gf-h3-047',
    code: 'GF-3-047',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phân biệt sắc thái chủ quan giữa phó từ 才 và 就 ở cấp độ trung cấp',
    pattern: 'Số lượng / Điều kiện + 才 (ít / đòi hỏi cao) vs 就 (nhiều / dễ dàng)',
    explanationVi:
      'Ngoài nhanh chậm thời gian, ở HSK 3, 就 và 才 biểu lộ cảm nhận về số lượng và điều kiện: 才 dùng khi người nói thấy số lượng ít, giá rẻ hoặc điều kiện đòi hỏi khắt khe; 就 dùng khi thấy số lượng nhiều, dễ đạt.',
    vietnamesePitfallVi:
      'Đứng trước một vế điều kiện 只有, bắt buộc đi với 才; đứng trước một vế điều kiện 只要, bắt buộc đi với 就 — tuyệt đối không đảo ngược.',
    examples: [
      {
        hanzi: '你才喝了一小杯水，再多喝一点儿吧。',
        pinyin: 'Nǐ cái hē le yì xiǎo bēi shuǐ, zài duō hē yìdiǎnr ba.',
        vi: 'Bạn mới uống có một cốc nước nhỏ xíu thôi, uống thêm chút nữa đi.',
      },
      {
        hanzi: '这么短的文章，我十分钟就写完了。',
        pinyin: 'Zhème duǎn de wénzhāng, wǒ shí fēnzhōng jiù xiěwán le.',
        vi: 'Bài văn ngắn thế này, tôi chỉ mười phút là viết xong ngay rồi.',
      },
    ],
    relatedLessonId: 'l-313',
  },
  {
    id: 'gf-h3-048',
    code: 'GF-3-048',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Mở rộng sắc thái của 又 (nhấn mạnh trái ý / liên tiếp) và 再 (hoãn lại 再说)',
    pattern: 'Chủ ngữ + 又 + V/Adj (kèm 呢/了)  |  Chờ việc A + 再 + V (hãy tính sau)',
    explanationVi:
      'Ở bậc trung cấp, 又 dùng trong câu phản vấn hoặc biểu đạt tâm trạng bất lực ("lại nữa rồi", "cũng chẳng..."), còn 再 đặt sau điều kiện thời gian/hành động mang nghĩa "đợi làm xong bước này rồi HÃY..." (như 以后再说 - để sau rồi tính).',
    vietnamesePitfallVi:
      'Chú ý cụm 再说 đứng đầu một vế nối câu như 况且...再说... còn mang nghĩa liên từ "với lại / hơn nữa...".',
    examples: [
      {
        hanzi: '我现在还有点儿事要忙，其他的问题明天再说吧。',
        pinyin: 'Wǒ xiànzài hái yǒudiǎnr shì yào máng, qítā de wèntí míngtiān zài shuō ba.',
        vi: 'Giờ tôi còn chút việc phải bận, mấy vấn đề khác để ngày mai rồi tính nhé.',
      },
      {
        hanzi: '又不是你的错，为什么一定要由你来道歉？',
        pinyin: 'Yòu bú shì nǐ de cuò, wèishénme yídìng yào yóu nǐ lái dàoqiàn?',
        vi: 'Có phải lỗi của bạn đâu, tại sao nhất thiết phải do bạn ra xin lỗi chứ?',
      },
    ],
    relatedLessonId: 'l-314',
  },
  {
    id: 'gf-h3-049',
    code: 'GF-3-049',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'So sánh chuẩn xác 刚 (phó từ trước động từ) và 刚才 (danh từ thời gian)',
    pattern: 'Chủ ngữ + 刚 + V + (Khoảng thời gian sau đó)  |  刚才 + (Chủ ngữ) + 没 + V',
    explanationVi:
      'Điểm phân biệt cốt lõi trong đề HSK 3 là 刚才 có thể đứng trước chủ ngữ và kết hợp được với phủ định 没 (刚才没看见), trong khi 刚 là phó từ chỉ đứng ngay trước động từ và có thể đi kèm khoảng thời gian phía sau (刚来五分钟).',
    vietnamesePitfallVi:
      'Thí sinh hay dùng sai 刚才来五分钟; chỉ khi dùng 刚 mới nối được mốc thời lượng ở phía sau động từ như 刚走半个小时.',
    examples: [
      {
        hanzi: '火车刚开走五分钟，你还是再等下一班吧。',
        pinyin: 'Huǒchē gāng kāizǒu wǔ fēnzhōng, nǐ háishì zài děng xià yì bān ba.',
        vi: 'Tàu hỏa vừa chạy mất năm phút rồi, bạn hãy đợi chuyến kế tiếp đi.',
      },
      {
        hanzi: '刚才我还没看清楚呢，你怎么就翻过去了？',
        pinyin: 'Gāngcái wǒ hái méi kàn qīngchu ne, nǐ zěnme jiù fān guòqù le?',
        vi: 'Vừa nãy tôi vẫn chưa kịp nhìn rõ mà sao bạn đã lật trang qua rồi?',
      },
    ],
    relatedLessonId: 'l-302',
  },
  {
    id: 'gf-h3-050',
    code: 'GF-3-050',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ chỉ kết quả sau thời gian chờ đợi: 终于 (zhōngyú - cuối cùng cũng)',
    pattern: 'Chủ ngữ + 终于 + Động từ / Tính từ + 了',
    explanationVi:
      '终于 diễn đạt sự việc đạt được kết quả mong đợi sau một quá trình dài nỗ lực hoặc chờ đợi hồi hộp. Không dùng 终于 cho kế hoạch chưa thực hiện ở tương lai.',
    vietnamesePitfallVi:
      'Phân biệt 终于 (cuối cùng thì cũng đạt cái mong muốn) với 最后 (cuối cùng theo thứ tự thời gian/trình tự kể chuyện trung tính).',
    examples: [
      {
        hanzi: '经过三个月的努力准备，她终于通过了考试。',
        pinyin: 'Jīngguò sān ge yuè de nǔlì zhǔnbèi, tā zhōngyú tōngguò le kǎoshì.',
        vi: 'Trải qua ba tháng nỗ lực chuẩn bị, cuối cùng cô ấy cũng đã vượt qua kỳ thi.',
      },
      {
        hanzi: '下了一整天的雨终于停了，天空出现了一道彩虹。',
        pinyin: 'Xià le yì zhěng tiān de yǔ zhōngyú tíng le, tiānkōng chūxiàn le yí dào cǎihóng.',
        vi: 'Cơn mưa kéo dài suốt cả ngày trời cuối cùng cũng tạnh, bầu trời hiện lên cầu vồng.',
      },
    ],
    relatedLessonId: 'l-317',
  },
  {
    id: 'gf-h3-051',
    code: 'GF-3-051',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ ngạc nhiên ngoài dự liệu: 居然 (jūrán - không ngờ lại)',
    pattern: 'Chủ ngữ + 居然 + Động từ / Tính từ + (了)',
    explanationVi:
      '居然 diễn đạt sự kinh ngạc khi kết quả xảy ra hoàn toàn trái ngược với suy đoán hoặc lẽ thường thông thường ("không ngờ lại có thể như vậy"). Vị trí có thể đặt trước hoặc sau chủ ngữ.',
    vietnamesePitfallVi:
      'Không dùng 居然 cho điều hiển nhiên ai cũng đoán trước; câu dùng 居然 luôn có tiền đề tương phản bất ngờ ở vế trước.',
    examples: [
      {
        hanzi: '他平时那么懒，这次比赛居然拿了第一名！',
        pinyin: 'Tā píngshí nàme lǎn, zhè cì bǐsài jūrán ná le dì-yī míng!',
        vi: 'Bình thường cậu ấy lười thế mà cuộc thi lần này không ngờ lại giành giải nhất!',
      },
      {
        hanzi: '才学了半年中文，他居然能看懂中文报纸了。',
        pinyin: 'Cái xué le bàn nián Zhōngwén, tā jūrán néng kàndǒng Zhōngwén bàozhǐ le.',
        vi: 'Mới học tiếng Trung có nửa năm mà không ngờ anh ấy đã đọc hiểu được báo tiếng Trung rồi.',
      },
    ],
    relatedLessonId: 'l-318',
  },
  {
    id: 'gf-h3-052',
    code: 'GF-3-052',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ đối chiếu trạng thái cũ: 本来 (běnlái - vốn dĩ / ban đầu)',
    pattern: '(Chủ ngữ) + 本来 + Vế 1 (tình huống trước), 但是 / 后来 + Vế 2 (thay đổi)',
    explanationVi:
      '本来 chỉ kế hoạch, tình huống hoặc bản chất vốn có ngay từ đầu, thường kéo theo vế chuyển ngoặt ở sau để báo rằng thực tế hiện tại đã đổi khác. Có thể đứng trước hoặc sau chủ ngữ.',
    vietnamesePitfallVi:
      'Phân biệt với 原来: 原来 nhấn mạnh việc "hóa ra sự thật là vậy" khi vừa mới vỡ lẽ; 本来 nhấn mạnh "lẽ ra/ban đầu vốn là vậy, nhưng giờ đổi rồi".',
    examples: [
      {
        hanzi: '我们本来打算周末去爬山，可是突然下大雨了。',
        pinyin: 'Wǒmen běnlái dǎsuàn zhōumò qù páshān, kěshì tūrán xià dàyǔ le.',
        vi: 'Chúng tôi ban đầu vốn định cuối tuần đi leo núi, nhưng bất ngờ trời đổ mưa to.',
      },
      {
        hanzi: '这件事本来就很简单，是你自己想得太复杂了。',
        pinyin: 'Zhè jiàn shì běnlái jiù hěn jiǎndān, shì nǐ zìjǐ xiǎng de tài fùzá le.',
        vi: 'Việc này vốn dĩ rất đơn giản thôi, do tự bạn nghĩ quá phức tạp lên đấy.',
      },
    ],
    relatedLessonId: 'l-318',
  },
  {
    id: 'gf-h3-053',
    code: 'GF-3-053',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ mức độ tiệm cận: 几乎 (jīhū - gần như / hầu như / suýt nữa)',
    pattern: 'Chủ ngữ + 几乎 + Động từ / 都 / 每天 / 没有',
    explanationVi:
      '几乎 biểu thị mức độ tiến sát 100% ("hầu như toàn bộ") hoặc nguy cơ sát nút suýt xảy ra ("suýt chút nữa"). Đặt trước các phó từ 都, 每天 hoặc cụm phủ định 没有.',
    vietnamesePitfallVi:
      '几乎 có thể đứng trước chủ ngữ trong văn viết như 几乎所有人都来了, còn 差点儿 chủ yếu dùng trước động từ cho sự việc ngoài ý muốn suýt xảy ra.',
    examples: [
      {
        hanzi: '他非常热爱运动，几乎每天早上都要跑五公里。',
        pinyin: 'Tā fēicháng rè’ài yùndòng, jīhū měitiān zǎoshang dōu yào pǎo wǔ gōnglǐ.',
        vi: 'Anh ấy vô cùng yêu thích thể thao, hầu như sáng nào cũng chạy năm ki-lô-mét.',
      },
      {
        hanzi: '昨天工作太忙了，我几乎忘了吃晚饭。',
        pinyin: 'Zuótiān gōngzuò tài máng le, wǒ jīhū wàng le chī wǎnfàn.',
        vi: 'Hôm qua công việc bận quá, tôi suýt chút nữa quên mất cả ăn tối.',
      },
    ],
    relatedLessonId: 'l-312',
  },
  {
    id: 'gf-h3-054',
    code: 'GF-3-054',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ điều chỉnh nhẹ: 稍微 (shāowēi - hơi / một chút)',
    pattern: 'Chủ ngữ + 稍微 + Động từ / Tính từ + (一下 / 一点儿)',
    explanationVi:
      '稍微 (shāowēi) mang nghĩa "hơi, một chút xíu", đặt TRƯỚC động từ hoặc tính từ và thường phối hợp với 一下 hoặc 一点儿 ở phía sau để tạo yêu cầu lịch sự, nhẹ nhàng.',
    vietnamesePitfallVi:
      'Đừng nhầm vị trí giữa 稍微 và 一点儿: 稍微 luôn đứng TRƯỚC động từ/tính từ (稍微等一下), trong khi 一点儿 đứng SAU động từ/tính từ (慢一点儿).',
    examples: [
      {
        hanzi: '房间里有点儿暗，请稍微把窗帘拉开一点儿。',
        pinyin: 'Fángjiān lǐ yǒudiǎnr àn, qǐng shāowēi bǎ chuānglián lākāi yìdiǎnr.',
        vi: 'Trong phòng hơi tối một chút, phiền bạn kéo rèm cửa ra một chút nhé.',
      },
      {
        hanzi: '你刚才走得太快了，请稍微休息一下再走吧。',
        pinyin: 'Nǐ gāngcái zǒu de tài kuài le, qǐng shāowēi xiūxi yíxià zài zǒu ba.',
        vi: 'Vừa nãy bạn đi nhanh quá rồi, hãy nghỉ ngơi một lát rồi đi tiếp nhé.',
      },
    ],
    relatedLessonId: 'l-312',
  },
  {
    id: 'gf-h3-055',
    code: 'GF-3-055',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ cường điệu cảm xúc: 简直 (jiǎnzhí - thực sự là / cứ như thể)',
    pattern: 'Chủ ngữ + 简直 + Động từ / Tính từ / Không thể tin nổi',
    explanationVi:
      '简直 dùng để phóng đại mức độ cực điểm, thể hiện sự kinh ngạc hoặc cảm thán mạnh mẽ ("quả thực là", "đến mức không thể tin nổi"). Thường đứng trước các cụm phủ định như 简直不敢相信, 简直太好了.',
    vietnamesePitfallVi:
      '简直 mang sắc thái cảm xúc cá nhân phóng đại rõ rệt, không dùng trong số liệu thống kê khách quan (khi đó phải dùng 几乎).',
    examples: [
      {
        hanzi: '外面的风景美极了，简直就像一幅画一样！',
        pinyin: 'Wàimiàn de fēngjǐng měi jíle, jiǎnzhí jiù xiàng yì fú huà yíyàng!',
        vi: 'Phong cảnh bên ngoài đẹp tuyệt vời, thực sự cứ giống như một bức tranh vậy!',
      },
      {
        hanzi: '他工作起来简直忘了时间，连午饭都没吃。',
        pinyin: 'Tā gōngzuò qǐlai jiǎnzhí wàng le shíjiān, lián wǔfàn dōu méi chī.',
        vi: 'Anh ấy hễ làm việc vào là quên hết cả thời gian, đến cơm trưa cũng chẳng ăn.',
      },
    ],
    relatedLessonId: 'l-316',
  },
  {
    id: 'gf-h3-056',
    code: 'GF-3-056',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ nhấn mạnh bất ngờ: 竟然 (jìngrán - vậy mà lại / không ngờ)',
    pattern: 'Chủ ngữ + 竟然 + Động từ / Tính từ',
    explanationVi:
      'Cùng nghĩa "không ngờ lại" như 居然, nhưng 竟然 có sắc thái trang trọng và nhấn mạnh sự phi lý hoặc ngạc nhiên sâu sắc hơn (hàm ý đáng lẽ không nên hoặc khó có thể như thế).',
    vietnamesePitfallVi:
      'Lưu ý vị trí: 竟然 chỉ đứng SAU chủ ngữ, không đứng trước chủ ngữ như đôi khi thấy ở văn khẩu ngữ với 居然.',
    examples: [
      {
        hanzi: '这么简单的一道题，他竟然也做错了。',
        pinyin: 'Zhème jiǎndān de yí dào tí, tā jìngrán yě zuòcuò le.',
        vi: 'Một câu hỏi đơn giản đến thế mà cậu ấy vậy mà lại làm sai được.',
      },
      {
        hanzi: '我找了一周的钥匙，竟然就在我的上衣口袋里。',
        pinyin: 'Wǒ zhǎo le yì zhōu de yàoshi, jìngrán jiù zài wǒ de shàngyī kǒudài lǐ.',
        vi: 'Chiếc chìa khóa tôi tìm cả tuần trời, không ngờ lại nằm ngay trong túi áo khoác của tôi.',
      },
    ],
    relatedLessonId: 'l-318',
  },
  {
    id: 'gf-h3-057',
    code: 'GF-3-057',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Phó từ truy hỏi quyết liệt: 到底 (dàodǐ - rốt cuộc là...)',
    pattern: 'Chủ ngữ + 到底 + Từ nghi vấn / V不V？  |  到底 + Chủ ngữ + Hỏi？',
    explanationVi:
      '到底 đặt trong câu hỏi có từ nghi vấn hoặc câu chính phản để truy tìm câu trả lời cuối cùng, thể hiện sự sốt ruột hoặc muốn làm cho ra nhẽ ("rốt cuộc là sao?"). Không dùng trong câu trần thuật kể bình thường nếu là nghĩa nghi vấn.',
    vietnamesePitfallVi:
      'Khi dùng trong câu hỏi, 到底 phải kết hợp với hình thức nghi vấn đi kèm (去不去, 怎么了, 什么), tuyệt đối không đặt trong câu chỉ có dấu hỏi trơn.',
    examples: [
      {
        hanzi: '时间快到了，你到底去不去参加这次活动？',
        pinyin: 'Shíjiān kuài dào le, nǐ dàodǐ qù bú qù cānjiā zhè cì huódòng?',
        vi: 'Sắp đến giờ rồi, rốt cuộc bạn có đi tham gia hoạt động lần này không?',
      },
      {
        hanzi: '请告诉我，你们到底发生了什么事情？',
        pinyin: 'Qǐng gàosu wǒ, nǐmen dàodǐ fāshēng le shénme shìqing?',
        vi: 'Hãy nói cho tôi biết, rốt cuộc giữa các bạn đã xảy ra chuyện gì vậy?',
      },
    ],
    relatedLessonId: 'l-311',
  },
  {
    id: 'gf-h3-058',
    code: 'GF-3-058',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ xác nhận dự đoán chính xác: 果然 (guǒrán - quả nhiên)',
    pattern: 'Vế dự báo trước + ，Chủ ngữ + 果然 + Kết quả đúng như vậy',
    explanationVi:
      '果然 biểu thị sự việc thực tế đã diễn ra trùng khớp hoàn toàn với lời đoán trước, dự báo thời tiết hoặc kinh nghiệm từng nhắc tới trước đó.',
    vietnamesePitfallVi:
      'Khác hoàn toàn với 居然 (trái dự đoán) và 竟然 (khó tin): chỉ dùng 果然 khi kết quả ĐÚNG VỚI dự đoán trước đó.',
    examples: [
      {
        hanzi: '天气预报说今天有雪，早上起来果然下雪了。',
        pinyin: 'Tiānqì yùbào shuō jīntiān yǒu xuě, zǎoshang qǐlai guǒrán xiàxuě le.',
        vi: 'Dự báo thời tiết nói hôm nay có tuyết, sáng dậy quả nhiên trời đang rơi tuyết rồi.',
      },
      {
        hanzi: '大家都说那家店的烤鸭很好吃，今天尝了果然名不虚传。',
        pinyin: 'Dàjiā dōu shuō nà jiā diàn de kǎoyā hěn hǎochī, jīntiān cháng le guǒrán míngbùxūchuán.',
        vi: 'Mọi người đều khen vịt quay quán kia ngon lắm, hôm nay nếm thử quả nhiên danh bất hư truyền.',
      },
    ],
    relatedLessonId: 'l-318',
  },
  {
    id: 'gf-h3-059',
    code: 'GF-3-059',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Phó từ dặn dò nhấn mạnh: 千万 (qiānwàn - nhất định phải / tuyệt đối đừng)',
    pattern: '(Chủ ngữ) + 千万 + 要 / 别 / 不要 + Động từ',
    explanationVi:
      '千万 luôn xuất hiện trong câu cầu khiến mang tính nhắc nhở khẩn thiết ("vạn lần đừng quên", "nhất thiết phải chú ý"), theo sau bởi 要 hoặc phủ định 别 / 不要.',
    vietnamesePitfallVi:
      '千万 KHÔNG đi với động từ bình thường dạng khẳng định không có ý cầu khiến hay quá khứ (như 昨天千万去了 là sai hoàn toàn).',
    examples: [
      {
        hanzi: '明天考试非常重要，你今晚千万别睡得太晚。',
        pinyin: 'Míngtiān kǎoshì fēicháng zhòngyào, nǐ jīnwǎn qiānwàn bié shuì de tài wǎn.',
        vi: 'Kỳ thi ngày mai rất quan trọng, tối nay bạn tuyệt đối đừng đi ngủ quá muộn.',
      },
      {
        hanzi: '出门前千万要记得带上护照和身份证。',
        pinyin: 'Chūmén qián qiānwàn yào jìde dài shàng hùzhào hé shēnfènzhèng.',
        vi: 'Trước khi ra cửa nhất định phải nhớ mang theo hộ chiếu và thẻ căn cước đấy.',
      },
    ],
    relatedLessonId: 'l-301',
  },
  {
    id: 'gf-h3-060',
    code: 'GF-3-060',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ chấp nhận lựa chọn bất đắc dĩ: 只好 (zhǐhǎo - đành phải)',
    pattern: 'Tình huống khó khăn + ，Chủ ngữ + 只好 + Hành động thay thế',
    explanationVi:
      '只好 diễn tả việc không còn lựa chọn nào khác trước tình huống khách quan nên đành phải chấp nhận một giải pháp thay thế tạm thời.',
    vietnamesePitfallVi:
      'Phân biệt sắc thái với 必须 (bắt buộc theo quy định/lý trí) và 一定 (chắc chắn); 只好 luôn ẩn chứa sự bất đắc dĩ trước hoàn cảnh.',
    examples: [
      {
        hanzi: '因为最后班次的公交车已经走了，我们只好打车回去。',
        pinyin: 'Yīnwèi zuìhòu bāncì de gōngjiāochē yǐjīng zǒu le, wǒmen zhǐhǎo dǎchē huíqù.',
        vi: 'Vì chuyến xe buýt cuối cùng đã chạy mất rồi, chúng tôi đành phải bắt taxi về.',
      },
      {
        hanzi: '图书馆今天关门休息，我只好回家复习功课。',
        pinyin: 'Túshūguǎn jīntiān guānmén xiūxi, wǒ zhǐhǎo huí jiā fùxí gōngkè.',
        vi: 'Hôm nay thư viện đóng cửa nghỉ, tôi đành về nhà tự ôn tập bài vở.',
      },
    ],
    relatedLessonId: 'l-305',
  },
  {
    id: 'gf-h3-061',
    code: 'GF-3-061',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Phó từ bừng tỉnh nhận ra nguyên nhân: 难怪 (nánguài - thảo nào)',
    pattern: 'Nguyên nhân + ，难怪 + (Chủ ngữ) + Kết quả / Tình huống',
    explanationVi:
      '难怪 đứng đầu vế kết quả hoặc tách riêng đầu câu để thể hiện sự thông hiểu tức thì sau khi mới nghe nguyên nhân phía trước ("thảo nào mà...", "chẳng trách...").',
    vietnamesePitfallVi:
      '难怪 đặt trước cụm kết quả chứ không đặt trước vế nguyên nhân; nếu câu nêu lý do ở sau dùng cấu trúc 难怪...，原来是...',
    examples: [
      {
        hanzi: '他每天都坚持练习听力，难怪汉语进步这么快！',
        pinyin: 'Tā měitiān dōu jiānchí liànxí tīnglì, nánguài Hànyǔ jìnbù zhème kuài!',
        vi: 'Ngày nào anh ấy cũng kiên trì luyện nghe, thảo nào tiếng Trung tiến bộ nhanh đến vậy!',
      },
      {
        hanzi: '难怪今天这么冷，原来昨晚下了一场大雪。',
        pinyin: 'Nánguài jīntiān zhème lěng, yuánlái zuówǎn xià le yì chǎng dàxuě.',
        vi: 'Chẳng trách hôm nay lạnh thế, hóa ra đêm qua đã rơi một trận tuyết lớn.',
      },
    ],
    relatedLessonId: 'l-318',
  },
  {
    id: 'gf-h3-062',
    code: 'GF-3-062',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Cấu trúc loại trừ và bổ sung: 除了...(以外)，都 / 还...',
    pattern: '除了 + Thành phần + (以外)，Chủ ngữ + 都 (ngoại trừ) / 还 / 也 (ngoài ra còn)',
    explanationVi:
      'Cặp 除了...以外 mang hai nghĩa hoàn toàn đối lập phụ thuộc phó từ ở vế sau: đi cùng 都 biểu thị LOẠI TRỪ phần đó ra (tất cả những cái khác đều...); đi cùng 还 hoặc 也 biểu thị BỔ SUNG thêm (ngoài cái này ra còn biết/làm thêm cái kia).',
    vietnamesePitfallVi:
      'Đừng bỏ sót chữ 都 hoặc 还 ở vế sau, vì chính 都 hay 还 mới quyết định câu là "loại trừ" hay "bao gồm thêm".',
    examples: [
      {
        hanzi: '除了小李以外，我们班其他同学都去过长城了。',
        pinyin: 'Chúle Xiǎo Lǐ yǐwài, wǒmen bān qítā tóngxué dōu qùguo Chángchéng le.',
        vi: 'Ngoại trừ Tiểu Lý ra, các bạn học khác trong lớp tôi đều từng đi Vạn Lý Trường Thành rồi.',
      },
      {
        hanzi: '除了汉语以外，她还会说英语和日语。',
        pinyin: 'Chúle Hànyǔ yǐwài, tā hái huì shuō Yīngyǔ hé Rìyǔ.',
        vi: 'Ngoài tiếng Trung ra, cô ấy còn biết nói cả tiếng Anh và tiếng Nhật nữa.',
      },
    ],
    relatedLessonId: 'l-313',
  },
  {
    id: 'gf-h3-063',
    code: 'GF-3-063',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Điều kiện cần duy nhất: 只有...才... (Chỉ có... mới...)',
    pattern: '只有 + Điều kiện duy nhất，Chủ ngữ + 才 + Kết quả',
    explanationVi:
      'Nhấn mạnh điều kiện duy nhất bắt buộc phải đạt được ở vế 1 thì kết quả ở vế 2 mới có thể xảy ra ("chỉ có cách này mới..."). Khác với 只要...就... chỉ điều kiện dễ thỏa mãn ("chỉ cần là đủ").',
    vietnamesePitfallVi:
      'Lỗi hay gặp là ghép cặp nhầm thành 只有...就...; phải luôn giữ cặp cứng 只有 + 才 và 只要 + 就.',
    examples: [
      {
        hanzi: '只有多说多练，你的口语水平才能很快提高。',
        pinyin: 'Zhǐyǒu duō shuō duō liàn, nǐ de kǒuyǔ shuǐpíng cái néng hěn kuài tígāo.',
        vi: 'Chỉ có nói nhiều luyện nhiều thì trình độ khẩu ngữ của bạn mới có thể nâng cao nhanh được.',
      },
      {
        hanzi: '只有经过大家的认真讨论，我们才能做出最终决定。',
        pinyin: 'Zhǐyǒu jīngguò dàjiā de rènzhēn tǎolùn, wǒmen cái néng zuòchū zuìzhōng juédìng.',
        vi: 'Chỉ khi trải qua sự thảo luận nghiêm túc của mọi người thì chúng ta mới có thể đưa ra quyết định cuối cùng.',
      },
    ],
    relatedLessonId: 'l-313',
  },
  {
    id: 'gf-h3-064',
    code: 'GF-3-064',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Điều kiện vô điều kiện: 不管 / 无论...都 / 也... (Bất kể... đều...)',
    pattern: '不管 / 无论 + [Từ nghi vấn / A还是B]，Chủ ngữ + 都 / 也 + Kết quả không đổi',
    explanationVi:
      '不管 (thiên về khẩu ngữ) và 无论 (trang trọng hơn) diễn đạt dù hoàn cảnh hay lựa chọn đứng sau có biến đổi thế nào thì kết quả phía sau vẫn không thay đổi. Vế 1 bắt buộc phải chứa chọn lựa (A还是B hoặc đại từ nghi vấn như 怎么, 多么).',
    vietnamesePitfallVi:
      'Tuyệt đối không đặt sau 无论 một mệnh đề trần thuật đơn thuần (sai: 无论下雨); phải có hình thức mở lựa chọn như 无论下不下雨 hoặc 无论天气怎么样.',
    examples: [
      {
        hanzi: '不管刮风还是下雨，他每天都坚持骑车上班。',
        pinyin: 'Bùguǎn guāfēng háishì xiàyǔ, tā měitiān dōu jiānchí qíchē shàngbān.',
        vi: 'Bất kể gió to hay mưa lớn, ngày nào anh ấy cũng kiên trì đạp xe đi làm.',
      },
      {
        hanzi: '无论遇到什么困难，我们都要保持积极的态度。',
        pinyin: 'Wúlùn yùdào shénme kùnnan, wǒmen dōu yào bǎochí jījí de tàidù.',
        vi: 'Cho dù gặp phải khó khăn gì đi nữa, chúng ta đều cần giữ thái độ tích cực.',
      },
    ],
    relatedLessonId: 'l-314',
  },
  {
    id: 'gf-h3-065',
    code: 'GF-3-065',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Nhượng bộ giả định: 即使...也... (Cho dù giả sử... cũng vẫn...)',
    pattern: '即使 + Giả thiết cực đoan，Chủ ngữ + 也 + Kết quả vẫn giữ nguyên',
    explanationVi:
      '即使 nêu một giả thiết chưa xảy ra (thường là trường hợp xấu hoặc khó nhất) rồi khẳng định ở vế sau dùng 也 rằng kết quả vẫn không đổi. Phân biệt với 虽然 (sự thật đã/đang có thật).',
    vietnamesePitfallVi:
      'Vế sau 即使 phải đi kèm 也 (cũng vẫn), không đi với 但是 như 虽然...但是...; cũng không dùng cho việc đã xảy ra chắc chắn rồi.',
    examples: [
      {
        hanzi: '即使这次没有成功，我也不会轻易放弃理想。',
        pinyin: 'Jíshǐ zhè cì méiyǒu chénggōng, wǒ yě bú huì qīngyì fàngqì lǐxiǎng.',
        vi: 'Cho dù lần này không thành công, tôi cũng sẽ không dễ dàng từ bỏ lý tưởng.',
      },
      {
        hanzi: '即使路程再远，只要有时间，我也要回家看看父母。',
        pinyin: 'Jíshǐ lùchéng zài yuǎn, zhǐyào yǒu shíjiān, wǒ yě yào huí jiā kànkan fùmǔ.',
        vi: 'Cho dù đường sá có xa đến đâu, chỉ cần có thời gian thì tôi cũng phải về nhà thăm bố mẹ.',
      },
    ],
    relatedLessonId: 'l-313',
  },
  {
    id: 'gf-h3-066',
    code: 'GF-3-066',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Cấu trúc song hành cân đối: 既...又 / 也... (Vừa... vừa...)',
    pattern: 'Chủ ngữ + 既 + Vế A，又 / 也 + Vế B',
    explanationVi:
      '既...又/也... kết nối hai tính chất, hai trạng thái hoặc hai tác dụng cùng tồn tại đồng thời trên một đối tượng theo sắc thái văn viết lịch sự hơn 又...又.... Nếu vế trước và vế sau là câu có nghĩa phủ định, thường dùng 既不...也不....',
    vietnamesePitfallVi:
      'Cụm A và B sau 既 và 又 phải cân xứng về mặt từ loại (cùng cụm động từ hoặc cùng tính từ) và cùng hướng tích cực hoặc tiêu cực.',
    examples: [
      {
        hanzi: '这种学习方法既省时间，又能收到很好的效果。',
        pinyin: 'Zhè zhǒng xuéxí fāngfǎ jì shěng shíjiān, yòu néng shōudào hěn hǎo de xiàoguǒ.',
        vi: 'Phương pháp học này vừa tiết kiệm thời gian lại vừa có thể thu được hiệu quả rất tốt.',
      },
      {
        hanzi: '这家新开的餐厅环境既优雅，菜的味道也不错。',
        pinyin: 'Zhè jiā xīn kāi de cāntīng huánjìng jì yōuyǎ, cài de wèidào yě búcuò.',
        vi: 'Nhà hàng mới mở này không gian vừa thanh lịch mà hương vị món ăn cũng khá ngon.',
      },
    ],
    relatedLessonId: 'l-314',
  },
  {
    id: 'gf-h3-067',
    code: 'GF-3-067',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'So sánh lựa chọn tối ưu: 与其...不如... (Thà... chi bằng...)',
    pattern: '与其 + Phương án bỏ qua，不如 + Phương án tốt hơn',
    explanationVi:
      'Dùng khi đứng trước hai sự lựa chọn không mấy hoàn hảo hoặc đối lập nhau để khuyên/chọn cách thứ hai ở vế 不如 hợp lý hơn ("thà làm A chi bằng làm B").',
    vietnamesePitfallVi:
      'Nhớ rõ phương án được CHỌN luôn nằm ở sau chữ 不如, còn phương án BỊ LOẠI bỏ nằm ngay sau 与其.',
    examples: [
      {
        hanzi: '与其坐在家里干着急，不如现在就开始行动起来。',
        pinyin: 'Yǔqí zuò zài jiālǐ gān zháojí, bùrú xiànzài jiù kāishǐ xíngdòng qǐlai.',
        vi: 'Thà ngồi ở nhà sốt ruột suông, chi bằng ngay bây giờ bắt tay vào hành động đi.',
      },
      {
        hanzi: '周末与其去拥挤的商场逛街，不如去安静的公园散步。',
        pinyin: 'Zhōumò yǔqí qù yōngjǐ de shāngchǎng guàngjiē, bùrú qù ānjìng de gōngyuán sànbù.',
        vi: 'Cuối tuần thà đi trung tâm thương mại đông đúc dạo phố, chi bằng ra công viên yên tĩnh tản bộ.',
      },
    ],
    relatedLessonId: 'l-317',
  },
  {
    id: 'gf-h3-068',
    code: 'GF-3-068',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Trình bày hai khía cạnh song song: 一方面...另一方面...',
    pattern: '一方面 + Khía cạnh 1，另一方面 + Khía cạnh 2',
    explanationVi:
      'Cấu trúc lập luận logic cực kỳ hữu ích khi viết bài luận hoặc nói trình bày quan điểm hai mặt hay hai nguyên nhân bổ sung cho cùng một sự việc.',
    vietnamesePitfallVi:
      'Đảm bảo hai vế sau 一方面 và 另一方面 đứng ngang hàng về mặt ý nghĩa hỗ trợ hoặc soi chiếu đa chiều chứ không mang nghĩa đối nghịch phủ định hoàn toàn.',
    examples: [
      {
        hanzi: '骑自行车上班一方面能锻炼身体，另一方面还能保护环境。',
        pinyin: 'Qí zìxíngchē shàngbān yì fāngmiàn néng duànliàn shēntǐ, lìng yì fāngmiàn hái néng bǎohù huánjìng.',
        vi: 'Đạp xe đi làm một mặt có thể rèn luyện sức khỏe, mặt khác còn góp phần bảo vệ môi trường.',
      },
      {
        hanzi: '他学中文一方面是出于个人兴趣，另一方面也是工作需要。',
        pinyin: 'Tā xué Zhōngwén yì fāngmiàn shì chūyú gèrén xìngqù, lìng yì fāngmiàn yě shì gōngzuò xūyào.',
        vi: 'Anh ấy học tiếng Trung một mặt xuất phát từ sở thích cá nhân, mặt khác cũng là nhu cầu công việc.',
      },
    ],
    relatedLessonId: 'l-317',
  },
  {
    id: 'gf-h3-069',
    code: 'GF-3-069',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Tương quan tỷ lệ biến đổi: 越...越... (Càng... càng...)',
    pattern: 'Chủ ngữ + 越 + Động từ / Tính từ 1 + 越 + Động từ / Tính từ 2',
    explanationVi:
      'Biểu thị mức độ của sự việc hay tính chất thứ hai thay đổi tỷ lệ thuận theo sự biến đổi của vế thứ nhất. Nếu hai vế cùng một chủ ngữ, chủ ngữ đứng trước 越 đầu tiên; nếu khác chủ ngữ, đặt mỗi chủ ngữ ngay trước chữ 越 của vế đó.',
    vietnamesePitfallVi:
      'Tuyệt đối không chèn phó từ mức độ như 很, 非常 vào phía sau chữ 越 (sai: 越学越很难 -> đúng: 越学越难 hoặc 越学越有意思).',
    examples: [
      {
        hanzi: '外面的雨越下越大，我们等会儿再出门吧。',
        pinyin: 'Wàimiàn de yǔ yuè xià yuè dà, wǒmen děnghuìr zài chūmén ba.',
        vi: 'Mưa bên ngoài càng rơi càng to, chúng ta đợi lát nữa hãy ra ngoài nhé.',
      },
      {
        hanzi: '这道题目我越想越觉得有点儿奇怪。',
        pinyin: 'Zhè dào tímù wǒ yuè xiǎng yuè juéde yǒudiǎnr qíguài.',
        vi: 'Đề bài này tôi càng nghĩ càng thấy hơi kỳ lạ.',
      },
    ],
    relatedLessonId: 'l-314',
  },
  {
    id: 'gf-h3-070',
    code: 'GF-3-070',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Cấu trúc cải chính khẳng định lại: 不是...而是... (Không phải... mà là...)',
    pattern: 'Chủ ngữ + 不是 + A，而是 + B',
    explanationVi:
      'Phủ định phán đoán hay nguyên nhân A ở vế trước để đính chính lại đúng bản chất sự việc B ở vế sau. Có thể đứng nối giữa danh từ, động từ hoặc cả hai vế nguyên nhân.',
    vietnamesePitfallVi:
      'Đừng nhầm lẫn với 不是...就是... (một trong hai luân phiên); 不是...而是... dứt khoát bác bỏ vế đầu và xác nhận duy nhất vế sau.',
    examples: [
      {
        hanzi: '我不是不想去，而是因为公司临时要加班。',
        pinyin: 'Wǒ bú shì bù xiǎng qù, érshì yīnwèi gōngsī línshí yào jiābān.',
        vi: 'Không phải tôi không muốn đi, mà là vì công ty đột xuất phải tăng ca.',
      },
      {
        hanzi: '那位站在门口的不是王经理，而是新来的张秘书。',
        pinyin: 'Nà wèi zhàn zài ménkǒu de bú shì Wáng jīnglǐ, érshì xīn lái de Zhāng mìshū.',
        vi: 'Vị đứng ở cửa kia không phải Giám đốc Vương, mà là thư ký Trương mới đến.',
      },
    ],
    relatedLessonId: 'l-318',
  },
  {
    id: 'gf-h3-071',
    code: 'GF-3-071',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Suy luận dựa trên thực tế đã rõ: 既然...就... (Đã... thì...)',
    pattern: '既然 + Sự thật đã xác nhận，Chủ ngữ + 就 + Kết luận / Đề nghị hợp lý',
    explanationVi:
      '既然 đưa ra tiền đề là một sự thật đã xảy ra hoặc đã chắc chắn, rồi từ đó suy ra quyết định, đề nghị hay kết luận hợp logic ở vế 就.',
    vietnamesePitfallVi:
      'Phân biệt sắc thái với 因为...所以...: 因为 nêu nguyên nhân khách quan thuần túy, còn 既然 thường mang giọng điệu thuyết phục, khuyên bảo người nghe ("đã lỡ... thì hãy...").',
    examples: [
      {
        hanzi: '你既然已经决定报名参加，就应该认真复习。',
        pinyin: 'Nǐ jìrán yǐjīng juédìng bàomíng cānjiā, jiù yīnggāi rènzhēn fùxí.',
        vi: 'Bạn đã quyết định đăng ký tham gia rồi thì nên nghiêm túc ôn tập.',
      },
      {
        hanzi: '既然大家都同意这个方案，咱们就按计划执行吧。',
        pinyin: 'Jìrán dàjiā dōu tóngyì zhège fāng’àn, zánmen jiù àn jìhuà zhíxíng ba.',
        vi: 'Đã mọi người đều đồng ý phương án này rồi thì chúng ta cứ triển khai theo kế hoạch đi.',
      },
    ],
    relatedLessonId: 'l-313',
  },
  {
    id: 'gf-h3-072',
    code: 'GF-3-072',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Chọn lựa dứt khoát theo nguyên tắc: 宁可...也... (Thà... cũng quyết...)',
    pattern: 'Chủ ngữ + 宁可 + Chấp nhận bất lợi A，也 + Không làm / Quyết tâm làm B',
    explanationVi:
      '宁可 biểu thị sự lựa chọn có chủ ý của chủ ngữ sau khi cân nhắc hai bên thiệt hơn: thà chấp nhận chịu vế trước còn hơn đánh mất nguyên tắc hoặc giữ kết quả ở vế sau.',
    vietnamesePitfallVi:
      'Cặp đi sau 宁可 luôn có chữ 也 (thường dạng 也不要, 也不愿意) để chốt thái độ dứt khoát ở vế hai.',
    examples: [
      {
        hanzi: '他宁可自己多跑几趟，也不愿意让同事为难。',
        pinyin: 'Tā nìngkě zìjǐ duō pǎo jǐ tàng, yě bú yuànyì ràng tóngshì wéinán.',
        vi: 'Anh ấy thà tự mình chạy thêm vài chuyến chứ cũng không muốn làm đồng nghiệp khó xử.',
      },
      {
        hanzi: '我宁可早起半个小时坐地铁，也不想在路上堵车。',
        pinyin: 'Wǒ nìngkě zǎoqǐ bàn ge xiǎoshí zuò dìtiě, yě bù xiǎng zài lù shang dǔchē.',
        vi: 'Tôi thà dậy sớm nửa tiếng đi tàu điện ngầm chứ không muốn bị tắc đường.',
      },
    ],
    relatedLessonId: 'l-317',
  },
  {
    id: 'gf-h3-073',
    code: 'GF-3-073',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Câu phản vấn nhắc nhở tự nhiên: 不是...吗？ (Chẳng phải là... sao?)',
    pattern: 'Chủ ngữ + 不是 + Sự việc đã biết + 吗？',
    explanationVi:
      'Mẫu 不是...吗？ không dùng để hỏi lấy thông tin mới mà nhằm nhắc nhở nhẹ nhàng hoặc bộc lộ ngạc nhiên về điều lẽ ra cả hai đã biết rồi.',
    vietnamesePitfallVi:
      'Trong mẫu này 不是...吗 mang ý khẳng định sự thật ở bên trong; ví dụ 你不是说明天不来吗？ nghĩa là "Chẳng phải bạn bảo mai không tới sao (sao giờ lại tới)?".',
    examples: [
      {
        hanzi: '你不是说今天下午要回老家吗？怎么还在这里？',
        pinyin: 'Nǐ bú shì shuō jīntiān xiàwǔ yào huí lǎojiā ma? Zěnme hái zài zhèlǐ?',
        vi: 'Chẳng phải bạn nói chiều nay về quê sao? Sao vẫn còn ở đây thế?',
      },
      {
        hanzi: '这件事我们昨天不是已经商量好了吗？',
        pinyin: 'Zhè jiàn shì wǒmen zuótiān bú shì yǐjīng shāngliang hǎo le ma?',
        vi: 'Việc này chẳng phải hôm qua chúng ta đã bàn bạc thống nhất xong rồi sao?',
      },
    ],
    relatedLessonId: 'l-311',
  },
  {
    id: 'gf-h3-074',
    code: 'GF-3-074',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Câu phản vấn nhấn mạnh cảm xúc: 难道...吗？ (Chẳng lẽ... sao?)',
    pattern: '(Chủ ngữ) + 难道 + (Chủ ngữ) + Lẽ phi lý + 吗？',
    explanationVi:
      '难道 tăng cường giọng điệu phản vấn lên mức cao nhất: nếu nội dung bên trong ở dạng khẳng định thì ý thật muốn bác bỏ (Không đời nào!), ngược lại nếu bên trong dùng phủ định thì ý thật là khẳng định mạnh mẽ.',
    vietnamesePitfallVi:
      'Nhớ chú ý cực khẳng định/phủ định ngược chiều của câu phản vấn khi làm bài Đọc hiểu HSK 3 để tránh chọn nhầm ý tác giả.',
    examples: [
      {
        hanzi: '大家都在认真复习，难道你一点儿也不着急吗？',
        pinyin: 'Dàjiā dōu zài rènzhēn fùxí, nándào nǐ yìdiǎnr yě bù zháojí ma?',
        vi: 'Mọi người đều đang nghiêm túc ôn tập, chẳng lẽ bạn không sốt ruột chút nào sao?',
      },
      {
        hanzi: '这么显而易见的道理，难道他会不明白吗？',
        pinyin: 'Zhème xiǎn’éryìjiàn de dàolǐ, nándào tā huì bù míngbai ma?',
        vi: 'Đạo lý hiển nhiên đến thế, chẳng lẽ anh ấy lại không hiểu hay sao?',
      },
    ],
    relatedLessonId: 'l-311',
  },
  {
    id: 'gf-h3-075',
    code: 'GF-3-075',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Cụm từ',
    title: 'Cấu trúc nêu góc nhìn chủ thể: 对...来说 (Đối với... mà nói)',
    pattern: '对 + Danh từ / Đại từ + 来说，Nhận định / Ý kiến',
    explanationVi:
      'Đứng đầu câu (hoặc ngay sau chủ ngữ khác) để giới hạn góc độ đánh giá, cảm nhận vấn đề xuất phát từ trải nghiệm hay điều kiện riêng của đối tượng được nhắc đến.',
    vietnamesePitfallVi:
      'Người học hay dịch thiếu 来说 thành chỉ nói 对我，汉语很难; đủ và tự nhiên nhất trong tiếng Trung là 对我来说，汉语发音并不算难.',
    examples: [
      {
        hanzi: '对我来说，每天早睡早起是一个好习惯。',
        pinyin: 'Duì wǒ láishuō, měitiān zǎoshuì zǎoqǐ shì yí ge hǎo xíguàn.',
        vi: 'Đối với tôi mà nói, mỗi ngày ngủ sớm dậy sớm là một thói quen tốt.',
      },
      {
        hanzi: '这次锻炼机会对年轻员工来说非常宝贵。',
        pinyin: 'Zhè cì duànliàn jīhuì duì niánqīng yuángōng láishuō fēicháng bǎoguì.',
        vi: 'Cơ hội rèn luyện lần này đối với nhân viên trẻ mà nói vô cùng quý giá.',
      },
    ],
    relatedLessonId: 'l-315',
  },
  {
    id: 'gf-h3-076',
    code: 'GF-3-076',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phân biệt giới từ văn viết 关于 (chủ đề liên quan) và 对于 (đối tượng)',
    pattern: '关于 + Chủ đề / Tài liệu (làm định ngữ với 的 hoặc đầu câu)  |  对于 + Đối tượng + Thái độ',
    explanationVi:
      '关于 (guānyú) nêu phạm vi chủ đề chung ("về vấn đề...") và thường đứng đầu câu hoặc trước 的 làm định ngữ. 对于 (duìyú) chỉ thái độ/tác động nhắm vào một đối tượng cụ thể, có thể đứng trước hoặc sau chủ ngữ.',
    vietnamesePitfallVi:
      'Khi muốn đặt làm định ngữ cho danh từ như "tin tức về Trung Quốc", dùng 关于中国的消息; không nói 对于中国的消息.',
    examples: [
      {
        hanzi: '关于这次旅游的具体安排，我们下午开会讨论。',
        pinyin: 'Guānyú zhè cì lǚyóu de jùtǐ ānpái, wǒmen xiàwǔ kāihuì tǎolùn.',
        vi: 'Về lịch trình cụ thể của chuyến du lịch lần này, chiều nay chúng ta họp bàn nhé.',
      },
      {
        hanzi: '对于老师的善意批评，我们都应该虚心接受。',
        pinyin: 'Duìyú lǎoshī de shànyì pīpíng, wǒmen dōu yīnggāi xūxīn jiēshòu.',
        vi: 'Đối với những lời phê bình thiện chí của thầy cô, chúng ta đều nên khiêm tốn tiếp thu.',
      },
    ],
    relatedLessonId: 'l-301',
  },
  {
    id: 'gf-h3-077',
    code: 'GF-3-077',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Giới từ nêu căn cứ tiêu chuẩn: 根据 và 按照 (Dựa theo / Tuân theo)',
    pattern: '根据 / 按照 + Quy định / Tình hình / Kế hoạch + Động từ',
    explanationVi:
      '根据 (căn cứ vào sự thật, tài liệu, thống kê) vừa làm giới từ vừa làm danh từ ("có căn cứ"). 按照 (làm đúng theo quy trình, yêu cầu, tiêu chuẩn sẵn có) nhấn mạnh tính tuân thủ theo đúng trình tự đã định.',
    vietnamesePitfallVi:
      'Khi nói "dựa theo điều tra" dùng 根据调查 (chỉ dữ liệu có sẵn), còn "làm theo yêu cầu của thầy" dùng 按照老师的要求.',
    examples: [
      {
        hanzi: '根据最新调查结果，越来越多的年轻人喜欢网购。',
        pinyin: 'Gēnjù zuìxīn diàochá jiéguǒ, yuè lái yuè duō de niánqīng rén xǐhuan wǎnggòu.',
        vi: 'Căn cứ theo kết quả khảo sát mới nhất, ngày càng nhiều bạn trẻ thích mua sắm trực tuyến.',
      },
      {
        hanzi: '请大家按照表格上的顺序依次排队登记。',
        pinyin: 'Qǐng dàjiā ànzhào biǎogé shang de shùnxù yīcì páiduì dēngjì.',
        vi: 'Mời mọi người làm theo đúng thứ tự trên biểu mẫu, lần lượt xếp hàng đăng ký.',
      },
    ],
    relatedLessonId: 'l-301',
  },
  {
    id: 'gf-h3-078',
    code: 'GF-3-078',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Cấu trúc nhấn mạnh cực đoan: 连...都 / 也... (Ngay cả... cũng...)',
    pattern: '(Chủ ngữ) + 连 + Thành phần cực đoan + 都 / 也 + Động từ / Tính từ',
    explanationVi:
      '连...都/也... đẩy ví dụ tiêu biểu nhất (thường là điều đơn giản nhất hay khó tin nhất) ra sau chữ 连 để nhấn mạnh cả những trường hợp khác hiển nhiên còn hơn thế nữa.',
    vietnamesePitfallVi:
      'Phó từ 都 hoặc 也 ở giữa là BẮT BUỘC phải có; thiếu chúng câu sẽ gãy nhịp hoàn toàn (sai: 他连汉字写不好 -> đúng: 他连这么简单的汉字都写不好).',
    examples: [
      {
        hanzi: '他忙得连午饭都顾不上吃，一直在写报告。',
        pinyin: 'Tā máng de lián wǔfàn dōu gùbushàng chī, yìzhí zài xiě bàogào.',
        vi: 'Anh ấy bận đến mức ngay cả bữa trưa cũng không kịp ăn, cứ mải miết viết báo cáo.',
      },
      {
        hanzi: '这个问题连小学生也知道答案，怎么能难住你？',
        pinyin: 'Zhège wèntí lián xiǎoxuéshēng yě zhīdào dá’àn, zěnme néng nánzhù nǐ?',
        vi: 'Câu hỏi này ngay cả học sinh tiểu học cũng biết đáp án, sao lại làm khó được bạn?',
      },
    ],
    relatedLessonId: 'l-316',
  },
  {
    id: 'gf-h3-079',
    code: 'GF-3-079',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Phủ định tuyệt đối cấp độ tối thiểu: 一 + Lượng từ + 也 / 都 + 不 / 没',
    pattern: 'Chủ ngữ + 一点儿 / 一个 / 一句 + (Danh từ) + 也 / 都 + 不 / 没 + Động từ / Tính từ',
    explanationVi:
      'Đưa một lượng nhỏ nhất (一点儿, 一遍, 句话, 个人) kết hợp với 也/都 + 不/没 nhằm nhấn mạnh sự phủ định sạch trơn "chẳng có dù chỉ một chút nào".',
    vietnamesePitfallVi:
      'Nếu phủ định tính từ không đếm được dùng 一点儿 cũng/đều không (一点儿也不累), còn phủ định danh từ đếm được giữ đúng lượng từ đi kèm (一个苹果也没买).',
    examples: [
      {
        hanzi: '他讲的笑话太冷了，我一点儿也笑不出来。',
        pinyin: 'Tā jiǎng de xiàohua tài lěng le, wǒ yìdiǎnr yě xiào bù chūlai.',
        vi: 'Câu chuyện cười anh ấy kể nhạt quá, tôi chẳng cười nổi chút nào.',
      },
      {
        hanzi: '昨天去超市的时候太晚了，一斤苹果也没买到。',
        pinyin: 'Zuótiān qù chāoshì de shíhou tài wǎn le, yì jīn píngguǒ yě méi mǎidào.',
        vi: 'Hôm qua lúc đi siêu thị muộn quá rồi, một cân táo cũng không mua được.',
      },
    ],
    relatedLessonId: 'l-306',
  },
  {
    id: 'gf-h3-080',
    code: 'GF-3-080',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Giới từ phân công trách nhiệm: 由 (yóu - do ai đảm nhận / phụ trách)',
    pattern: 'Việc / Trách nhiệm + 由 + Chủ thể thực hiện + Động từ (负责 / 决定 / 主持)',
    explanationVi:
      '由 dẫn ra người, cơ quan hay bộ phận đảm nhiệm thực hiện một công việc, quyết định hay chủ trì sự kiện. Cấu trúc rất phổ biến trong thông báo công sở và văn bản hành chính HSK 3.',
    vietnamesePitfallVi:
      'Khác với câu bị động 被 (nhấn mạnh chịu tác động không mong muốn), 由 nêu sự phân công chủ động và trang trọng.',
    examples: [
      {
        hanzi: '这次迎新晚会将由学生会负责组织安排。',
        pinyin: 'Zhè cì yíngxīn wǎnhuì jiāng yóu xuéshēnghuì fùzé zǔzhī ānpái.',
        vi: 'Đêm hội chào đón tân sinh viên lần này sẽ do Hội sinh viên phụ trách tổ chức sắp xếp.',
      },
      {
        hanzi: '具体的时间和地点由大家投票决定。',
        pinyin: 'Jùtǐ de shíjiān hé dìdiǎn yóu dàjiā tóupiào juédìng.',
        vi: 'Thời gian và địa điểm cụ thể sẽ do mọi người bỏ phiếu quyết định.',
      },
    ],
    relatedLessonId: 'l-311',
  },
  {
    id: 'gf-h3-081',
    code: 'GF-3-081',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Bối cảnh biến chuyển đồng bộ: 随着 (suízhe) và coi như (把 A 当作 B)',
    pattern: '随着 + Quá trình biến đổi，Vế kết quả  |  Chủ ngữ + 把 + A + 当作 / 看作 + B',
    explanationVi:
      '随着 mở đầu vế câu nêu sự phát triển liên tục theo thời gian ("cùng với sự phát triển của..."), dẫn ra hệ quả biến chuyển tương ứng ở vế sau. Trong khi đó 把 A 当作/看作 B nghĩa là "xem A như là B".',
    vietnamesePitfallVi:
      'Sau 随着 cần là danh từ hoặc cụm động danh từ chỉ sự chuyển động/thay đổi (随着经济的发展, 随着年龄的增长), không đặt danh từ tĩnh đơn lẻ kiểu 随着我.',
    examples: [
      {
        hanzi: '随着科技的发展，人们的交流方式发生了很大变化。',
        pinyin: 'Suízhe kējì de fāzhǎn, rénmen de jiāoliú fāngshì fāshēng le hěn dà biànhuà.',
        vi: 'Cùng với sự phát triển của khoa học công nghệ, cách thức giao tiếp của con người đã có nhiều thay đổi lớn.',
      },
      {
        hanzi: '王阿姨一直把我当作她自己的亲女儿一样看待。',
        pinyin: 'Wáng āyí yìzhí bǎ wǒ dàngzuò tā zìjǐ de qīn nǚ’ér yíyàng kàndài.',
        vi: 'Cô Vương luôn đối xử coi tôi như con gái ruột của chính cô ấy vậy.',
      },
    ],
    relatedLessonId: 'l-319',
  },
  {
    id: 'gf-h3-082',
    code: 'GF-3-082',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu chữ 被 với bổ ngữ kết quả và tân ngữ giữ lại',
    pattern: 'Đối tượng chịu tác động + 被 + Tác nhân + Động từ + Bổ ngữ kết quả / xu hướng + Tân ngữ giữ lại',
    explanationVi:
      'Trong câu bị động nâng cao ở bậc HSK 3, phía sau động từ kèm bổ ngữ kết quả hoặc xu hướng vẫn có thể giữ lại một tân ngữ thuộc quyền sở hữu hoặc một phần của chủ ngữ (như số lượng, bộ phận, vật bị lấy mất).',
    vietnamesePitfallVi:
      'Người Việt hay dịch máy móc thành câu không có tác nhân hoặc đặt tân ngữ giữ lại lên trước 被; nhớ đặt phần còn sót/bị tác động cụ thể ở cuối sau động từ và bổ ngữ.',
    examples: [
      {
        hanzi: '昨天我被同学借走了一把雨伞，今天还没还。',
        pinyin: 'Zuótiān wǒ bèi tóngxué jièzǒu le yì bǎ yǔsǎn, jīntiān hái méi huán.',
        vi: 'Hôm qua tôi bị bạn học mượn mất một chiếc ô, hôm nay vẫn chưa trả.',
      },
      {
        hanzi: '桌子上的苹果被弟弟吃掉了两个。',
        pinyin: 'Zhuōzi shang de píngguǒ bèi dìdi chīdiào le liǎng ge.',
        vi: 'Số táo trên bàn đã bị em trai ăn mất hai quả rồi.',
      },
    ],
    relatedLessonId: 'l-310',
  },
  {
    id: 'gf-h3-083',
    code: 'GF-3-083',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'So sánh phủ định với 不比 (không hơn / bằng hoặc kém)',
    pattern: 'Chủ thể A + 不比 + Chủ thể B + Tính từ',
    explanationVi:
      'Cấu trúc 不比 dùng để phủ nhận một nhận định so sánh hơn, mang nghĩa "A không hơn B" (có thể ngang bằng hoặc kém hơn B). Thường dùng khi phản bác lại lời nhận xét hay lo lắng quá mức của người nghe.',
    vietnamesePitfallVi:
      'Đừng đánh đồng 不比 với 没有: 没有 khẳng định rõ A kém hơn B (A < B), còn 不比 chỉ bác bỏ ý A vượt trội hơn B (A ≤ B).',
    examples: [
      {
        hanzi: '今天的天气不比昨天冷，你不用穿太多衣服。',
        pinyin: 'Jīntiān de tiānqì bù bǐ zuótiān lěng, nǐ bú yòng chuān tài duō yīfu.',
        vi: 'Thời tiết hôm nay không lạnh hơn hôm qua đâu, bạn không cần mặc quá nhiều áo.',
      },
      {
        hanzi: '坐地铁去机场不比打车慢，而且还省钱。',
        pinyin: 'Zuò dìtiě qù jīchǎng bù bǐ dǎchē màn, érqiě hái shěngqián.',
        vi: 'Đi tàu điện ngầm ra sân bay không chậm hơn đi taxi, mà lại còn tiết kiệm tiền.',
      },
    ],
    relatedLessonId: 'l-319',
  },
  {
    id: 'gf-h3-084',
    code: 'GF-3-084',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'So sánh bằng với 跟 / 和……(不)一样',
    pattern: 'Chủ thể A + 跟 / 和 + Chủ thể B + (不)一样 + (Tính từ)',
    explanationVi:
      'Dùng để đối chiếu sự giống nhau hoặc khác biệt giữa hai đối tượng A và B. Sau 一样 có thể thêm tính từ để nêu rõ phương diện so sánh (一样高, 一样便宜), không chèn 很 hay 非常 vào trước tính từ đó.',
    vietnamesePitfallVi:
      'Không được thêm phó từ mức độ vào trước tính từ sau 一样 (sai: 跟他一样很高); nếu muốn nhấn mạnh giống hoàn toàn có thể thêm 完全 trước 一样.',
    examples: [
      {
        hanzi: '这件外套的颜色跟我昨天买的那件一样。',
        pinyin: 'Zhè jiàn wàitào de yánsè gēn wǒ zuótiān mǎi de nà jiàn yíyàng.',
        vi: 'Màu sắc của chiếc áo khoác này giống hệt chiếc tôi mua hôm qua.',
      },
      {
        hanzi: '南方的冬天和北方的冬天不一样，没有那么冷。',
        pinyin: 'Nánfāng de dōngtiān hé běifāng de dōngtiān bù yíyàng, méiyǒu nàme lěng.',
        vi: 'Mùa đông miền Nam không giống mùa đông miền Bắc, không lạnh đến thế.',
      },
    ],
    relatedLessonId: 'l-319',
  },
  {
    id: 'gf-h3-085',
    code: 'GF-3-085',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ mức độ cao với 得很 và 极了',
    pattern: 'Chủ ngữ + Tính từ / Động từ tâm lý + 得很 / 极了',
    explanationVi:
      'Cả 得很 và 极了 đều đặt ngay sau tính từ hoặc động từ chỉ tâm lý để biểu đạt mức độ rất cao, tự nhiên trong khẩu ngữ tiếng Trung. 极了 mang sắc thái cảm thán mạnh hơn ("vô cùng", "hết sức"), còn 得很 gần với "rất / lắm".',
    vietnamesePitfallVi:
      'Tuyệt đối không dùng đồng thời 很 phía trước và 得很 / 极了 phía sau (sai: 很高兴极了 hoặc 很热得很); chỉ giữ lại bổ ngữ mức độ ở cuối.',
    examples: [
      {
        hanzi: '听说明天不用加班，同事们都高兴极了。',
        pinyin: 'Tīngshuō míngtiān bú yòng jiābān, tóngshìmen dōu gāoxìng jíle.',
        vi: 'Nghe nói ngày mai không phải tăng ca, các đồng nghiệp đều vui hết sức.',
      },
      {
        hanzi: '今天外面的太阳太大了，街上热得很。',
        pinyin: 'Jīntiān wàimiàn de tàiyáng tài dà le, jiē shang rè de hěn.',
        vi: 'Hôm nay nắng bên ngoài gắt quá, ngoài phố nóng lắm.',
      },
    ],
    relatedLessonId: 'l-315',
  },
  {
    id: 'gf-h3-086',
    code: 'GF-3-086',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ số lượng biểu thị mức chênh lệch trong câu so sánh',
    pattern: 'Chủ thể A + 比 + Chủ thể B + Tính từ + Số lượng cụ thể / 一点儿 / 得多',
    explanationVi:
      'Trong câu so sánh chữ 比, để nói rõ hơn kém bao nhiêu, ta đặt số lượng cụ thể (五厘米, 两岁) hoặc cụm ước lượng (一点儿, 一些, 得多, 多了) ngay phía sau tính từ.',
    vietnamesePitfallVi:
      'Không được đặt phó từ mức độ như 很, 非常 trước tính từ trong câu 比; thay vào đó hãy dùng 得多 hoặc 多了 ở cuối câu để biểu thị chênh lệch lớn.',
    examples: [
      {
        hanzi: '我哥哥比我高五厘米，也比我瘦一点儿。',
        pinyin: 'Wǒ gēge bǐ wǒ gāo wǔ límǐ, yě bǐ wǒ shòu yìdiǎnr.',
        vi: 'Anh trai tôi cao hơn tôi năm xăng-ti-mét, và cũng gầy hơn tôi một chút.',
      },
      {
        hanzi: '坐高铁比坐普通火车快得多，只要两个小时。',
        pinyin: 'Zuò gāotiě bǐ zuò pǔtōng huǒchē kuài de duō, zhǐ yào liǎng ge xiǎoshí.',
        vi: 'Đi tàu cao tốc nhanh hơn đi tàu hỏa thường nhiều, chỉ mất có hai tiếng.',
      },
    ],
    relatedLessonId: 'l-319',
  },
  {
    id: 'gf-h3-087',
    code: 'GF-3-087',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Động từ ly hợp tách đôi chèn trợ từ, thời lượng hoặc số lần',
    pattern: 'Động từ thành phần 1 + 了 / 过 + Thời lượng / Số lượng + Danh từ thành phần 2',
    explanationVi:
      'Động từ ly hợp hai âm tiết (như 见面, 洗澡, 睡觉, 唱歌, 帮忙) thực chất có cấu tạo động–tân bên trong. Khi cần thêm 了, 过, lượng thời gian hay số lần, ta phải tách đôi và chèn thành phần đó vào giữa.',
    vietnamesePitfallVi:
      'Không gắn tân ngữ trực tiếp sau động từ ly hợp (sai: 见面他, 帮忙你); phải đưa đối tượng lên trước bằng giới từ 跟 / 给 (跟他见面, 给你帮忙).',
    examples: [
      {
        hanzi: '我们好久没联系了，上周才见了一次面。',
        pinyin: 'Wǒmen hǎojiǔ méi liánxì le, shàng zhōu cái jiàn le yí cì miàn.',
        vi: 'Chúng tôi lâu lắm không liên lạc rồi, tuần trước mới gặp nhau một lần.',
      },
      {
        hanzi: '他打完球回来很累，洗了个澡就去睡觉了。',
        pinyin: 'Tā dǎwán qiú huílai hěn lèi, xǐ le ge zǎo jiù qù shuìjiào le.',
        vi: 'Cậu ấy đánh bóng về rất mệt, tắm một cái rồi đi ngủ ngay.',
      },
    ],
    relatedLessonId: 'l-306',
  },
  {
    id: 'gf-h3-088',
    code: 'GF-3-088',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Lặp lại tính từ song âm tiết dạng AABB làm định ngữ hoặc trạng ngữ',
    pattern: 'Tính từ lặp (AABB) + (的 + Danh từ)  |  Tính từ lặp (AABB) + 地 + Động từ',
    explanationVi:
      'Tính từ song âm tiết khi lặp theo khuôn AABB (như 干干净净, 高高兴兴, 认认真真) giúp tăng tính miêu tả sinh động và mức độ rõ rệt của trạng thái, thường làm định ngữ, trạng ngữ hoặc bổ ngữ trạng thái.',
    vietnamesePitfallVi:
      'Không lặp thành ABAB với tính từ miêu tả (sai: 干净干净 -> đúng: 干干净净), và không thêm 很 hay 非常 phía trước dạng AABB.',
    examples: [
      {
        hanzi: '妈妈把整个房间都收拾得干干净净的。',
        pinyin: 'Māma bǎ zhěnggè fángjiān dōu shōushi de gāngānjìngjìng de.',
        vi: 'Mẹ dọn dẹp cả căn phòng sạch sẽ tinh tươm.',
      },
      {
        hanzi: '孩子们高高兴兴地背着书包走进了教室。',
        pinyin: 'Háizimen gāogāoxìngxìng de bēi zhe shūbāo zǒujìn le jiàoshì.',
        vi: 'Lũ trẻ vui vẻ đeo cặp sách bước vào trong lớp học.',
      },
    ],
    relatedLessonId: 'l-315',
  },
  {
    id: 'gf-h3-089',
    code: 'GF-3-089',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Cấu trúc chuyển biến tự nhiên: Động từ + 着 + Động từ + 着 + 就……',
    pattern: 'Chủ ngữ + Động từ 1 + 着 + Động từ 1 + 着 + 就 + Động từ 2',
    explanationVi:
      'Lặp lại cụm động từ kèm 着 ở đầu câu để diễn tả khi đang duy trì hành động thứ nhất một cách liên tục thì hành động hoặc trạng thái thứ hai tự nhiên diễn ra mà không chủ ý.',
    vietnamesePitfallVi:
      'Hai động từ được lặp trước chữ 就 phải là cùng một động từ đơn âm tiết hoặc song âm tiết mang tính kéo dài; không dùng với động từ tức thời như 死, 忘.',
    examples: [
      {
        hanzi: '她坐在沙发上看书，看着看着就睡着了。',
        pinyin: 'Tā zuò zài shāfā shang kànshū, kànzhe kànzhe jiù shuìzháo le.',
        vi: 'Cô ấy ngồi trên ghế xô-pha đọc sách, đang đọc thì ngủ thiếp đi mất.',
      },
      {
        hanzi: '大家一起聊天，说着说着就忘了时间。',
        pinyin: 'Dàjiā yìqǐ liáotiān, shuōzhe shuōzhe jiù wàng le shíjiān.',
        vi: 'Mọi người trò chuyện cùng nhau, đang nói chuyện thì quên mất cả thời gian.',
      },
    ],
    relatedLessonId: 'l-317',
  },
  {
    id: 'gf-h3-090',
    code: 'GF-3-090',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ biểu thị suýt xảy ra: 差点儿 (没) + Động từ',
    pattern: 'Chủ ngữ + 差点儿 (没) + Sự việc không mong muốn  |  Chủ ngữ + 差点儿没 + Sự việc mong muốn',
    explanationVi:
      'Với sự việc KHÔNG mong muốn (摔倒, 迟到, 忘了), cả 差点儿 + Động từ và 差点儿没 + Động từ đều cùng nghĩa "suýt nữa thì xảy ra (nhưng thực tế không xảy ra)". Với sự việc mong muốn (赶上, 买到), 差点儿没 mới nghĩa là "suýt nữa không làm được (may mà kịp)".',
    vietnamesePitfallVi:
      'Đây là bẫy đọc hiểu kinh điển ở HSK 3: thấy 我差点儿没迟到 không được dịch máy móc thành "tôi đến muộn", mà nghĩa đúng là "tôi suýt nữa đã đi muộn (cuối cùng vẫn kịp giờ)".',
    examples: [
      {
        hanzi: '路上太滑了，我早上差点儿摔倒。',
        pinyin: 'Lù shang tài huá le, wǒ zǎoshang chàdiǎnr shuāidǎo.',
        vi: 'Đường trơn quá, sáng nay tôi suýt nữa thì bị ngã.',
      },
      {
        hanzi: '幸好跑得快，我差点儿没赶上最后一班地铁。',
        pinyin: 'Xìnghǎo pǎo de kuài, wǒ chàdiǎnr méi gǎnshàng zuìhòu yì bān dìtiě.',
        vi: 'May mà chạy nhanh, tôi suýt nữa thì không kịp chuyến tàu điện ngầm cuối cùng.',
      },
    ],
    relatedLessonId: 'l-305',
  },
  {
    id: 'gf-h3-091',
    code: 'GF-3-091',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Cách dùng 原来 (hóa ra / trước đây)',
    pattern: '原来 + Sự thật vừa nhận ra  |  Chủ ngữ + 原来 + Tình huống cũ trước đây',
    explanationVi:
      '原来 có hai nghĩa cốt lõi: làm phó từ bộc lộ sự vỡ lẽ khi vừa phát hiện ra sự thật trước đó chưa biết ("hóa ra là..."), và làm tính từ/phó từ chỉ trạng thái ban đầu trước khi đổi khác ("trước đây / lúc đầu").',
    vietnamesePitfallVi:
      'Phân biệt với 本来: 原来 nhấn mạnh cảm giác bất ngờ vừa nhận ra nguyên do hay sự thật, còn 本来 nhấn mạnh dự định hay bản chất vốn có từ ban đầu.',
    examples: [
      {
        hanzi: '怪不得你汉语这么好，原来你在北京住过三年。',
        pinyin: 'Guàibude nǐ Hànyǔ zhème hǎo, yuánlái nǐ zài Běijīng zhùguo sān nián.',
        vi: 'Thảo nào tiếng Trung của bạn giỏi thế, hóa ra bạn từng sống ở Bắc Kinh ba năm.',
      },
      {
        hanzi: '这里原来是一所小学，现在改成了社区图书馆。',
        pinyin: 'Zhèlǐ yuánlái shì yì suǒ xiǎoxué, xiànzài gǎichéng le shèqū túshūguǎn.',
        vi: 'Nơi này trước đây là một trường tiểu học, giờ đã sửa thành thư viện khu dân cư.',
      },
    ],
    relatedLessonId: 'l-318',
  },
  {
    id: 'gf-h3-092',
    code: 'GF-3-092',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ kết quả mở rộng: Động từ + 成 và Động từ + 错',
    pattern: 'Động từ + 成 + Kết quả mới  |  Động từ + 错 + (Tân ngữ)',
    explanationVi:
      'Bổ ngữ kết quả 成 đứng sau động từ biểu thị việc chuyển hóa sang trạng thái mới, hình thức mới hoặc hoàn tất thành công (变成, 改成, 办成). Bổ ngữ 错 biểu thị làm nhầm hoặc sai lệch so với đúng thực tế (听错, 看错, 写错).',
    vietnamesePitfallVi:
      'Khi phủ định kết quả đã diễn ra, bắt buộc dùng 没(有) + Động từ + 成 / 错 (như 没听错, 没办成) và bỏ 了 ở cuối câu.',
    examples: [
      {
        hanzi: '不好意思，我刚才听错了，以为会议改到下午了。',
        pinyin: 'Bù hǎoyìsi, wǒ gāngcái tīngcuò le, yǐwéi huìyì gǎidào xiàwǔ le.',
        vi: 'Xin lỗi nhé, vừa nãy tôi nghe nhầm, cứ tưởng cuộc họp đổi sang buổi chiều rồi.',
      },
      {
        hanzi: '这条小路修了半年，现在已经变成了宽阔的马路。',
        pinyin: 'Zhè tiáo xiǎolù xiū le bàn nián, xiànzài yǐjīng biànchéng le kuānkuò de mǎlù.',
        vi: 'Con đường nhỏ này sửa mất nửa năm, nay đã biến thành đường cái rộng rãi rồi.',
      },
    ],
    relatedLessonId: 'l-306',
  },
  {
    id: 'gf-h3-093',
    code: 'GF-3-093',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Cặp liên từ tăng tiến: 不仅……而且…… (không những… mà còn…)',
    pattern: 'Chủ ngữ + 不仅 + Vế 1，而且 + Vế 2  |  不仅 + Chủ ngữ 1 + Vế 1，而且 + Chủ ngữ 2 + Vế 2',
    explanationVi:
      'Dùng để nối hai vế có quan hệ tăng tiến về mức độ hoặc phạm vi, nhấn mạnh vế sau mạnh hơn, đáng chú ý hơn vế trước. Vị trí chủ ngữ thay đổi linh hoạt tùy hai vế có cùng chủ ngữ hay không.',
    vietnamesePitfallVi:
      'Nếu hai vế CÙNG chủ ngữ thì chủ ngữ đặt TRƯỚC 不仅 (他不仅聪明，而且很努力); nếu KHÁC chủ ngữ thì đặt 不仅 trước chủ ngữ 1 và 而且 trước chủ ngữ 2.',
    examples: [
      {
        hanzi: '这家书店不仅书很全，而且环境非常安静。',
        pinyin: 'Zhè jiā shūdiàn bùjǐn shū hěn quán, érqiě huánjìng fēicháng ānjìng.',
        vi: 'Hiệu sách này không những sách rất đầy đủ, mà không gian còn vô cùng yên tĩnh.',
      },
      {
        hanzi: '不仅大人喜欢看这部电影，而且很多孩子也爱看。',
        pinyin: 'Bùjǐn dàrén xǐhuan kàn zhè bù diànyǐng, érqiě hěn duō háizi yě ài kàn.',
        vi: 'Không những người lớn thích xem bộ phim này, mà rất nhiều trẻ em cũng yêu thích.',
      },
    ],
    relatedLessonId: 'l-314',
  },
  {
    id: 'gf-h3-094',
    code: 'GF-3-094',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ động lượng chỉ số lần: Động từ + Số lần (次 / 遍 / 趟)',
    pattern: 'Chủ ngữ + Động từ + 了 / 过 + Số lượng + 次 / 遍 / 趟 + (Tân ngữ)',
    explanationVi:
      'Biểu thị số lần hành động đã hoặc từng thực hiện: 次 dùng chung cho số lần lặp lại, 遍 nhấn mạnh hoàn thành trọn vẹn từ đầu tới cuối (đọc, xem, viết lại), còn 趟 chuyên dùng cho hành động đi rồi quay về.',
    vietnamesePitfallVi:
      'Lưu ý vị trí tân ngữ: nếu tân ngữ là đại từ nhân xưng phải đặt TRƯỚC số lần (找过他两次), còn nếu là địa điểm/sự vật có thể đặt trước hoặc sau (去了两趟上海 / 去上海两趟).',
    examples: [
      {
        hanzi: '这篇文章很有意思，我前前后后读了三遍。',
        pinyin: 'Zhè piān wénzhāng hěn yǒu yìsi, wǒ qiánqiánhòuhòu dú le sān biàn.',
        vi: 'Bài văn này rất thú vị, tôi đã đọc đi đọc lại trọn ba lượt.',
      },
      {
        hanzi: '昨天下午我去了他办公室一趟，可是他不在。',
        pinyin: 'Zuótiān xiàwǔ wǒ qù le tā bàngōngshì yí tàng, kěshì tā bú zài.',
        vi: 'Chiều hôm qua tôi có ghé qua văn phòng anh ấy một chuyến, nhưng anh ấy không có ở đó.',
      },
    ],
    relatedLessonId: 'l-307',
  },
  {
    id: 'gf-h3-095',
    code: 'GF-3-095',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu tồn hiện trạng thái tĩnh: Nơi chốn + Động từ + 着 + Danh từ',
    pattern: 'Từ chỉ nơi chốn + Động từ + 着 + (Số lượng) + Danh từ không xác định',
    explanationVi:
      'Miêu tả trạng thái tĩnh của người hoặc vật đang tồn tại, bày biện hay giữ nguyên tại một vị trí cụ thể (挂着, 放着, 写着, 站着, 坐着). Khác với câu tồn hiện động có 来/走/掉 chỉ sự xuất hiện hay biến mất.',
    vietnamesePitfallVi:
      'Danh từ ở cuối câu thường KHÔNG xác định (phải kèm số lượng từ như 一幅画, 两个人), không đặt tên riêng xác định vào vị trí này (sai: 门口站着王老师).',
    examples: [
      {
        hanzi: '教室的墙上挂着一幅中国山水画。',
        pinyin: 'Jiàoshì de qiáng shang guà zhe yì fú Zhōngguó shānshuǐhuà.',
        vi: 'Trên tường lớp học đang treo một bức tranh sơn thủy Trung Quốc.',
      },
      {
        hanzi: '办公楼门口站着两位正在聊天的同事。',
        pinyin: 'Bàngōnglóu ménkǒu zhàn zhe liǎng wèi zhèngzài liáotiān de tóngshì.',
        vi: 'Trước cửa tòa nhà văn phòng đang có hai đồng nghiệp đứng trò chuyện.',
      },
    ],
    relatedLessonId: 'l-303',
  },
  {
    id: 'gf-h3-096',
    code: 'GF-3-096',
    level: 3,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Hành động song song và phương thức kèm theo: 一边……一边…… và Động từ 1 + 着 + Động từ 2',
    pattern: 'Chủ ngữ + 一边 + Động từ 1，一边 + Động từ 2  |  Chủ ngữ + Động từ 1 + 着 + Động từ 2',
    explanationVi:
      'Cả hai đều diễn tả hai hành động diễn ra đồng thời của cùng một chủ ngữ: 一边……一边…… nhấn mạnh hai hành động ngang hàng nhau (vừa nghe nhạc vừa chạy bộ), còn Động từ 1 + 着 + Động từ 2 lấy hành động đầu làm tư thế hoặc cách thức kèm theo hành động chính phía sau (cười mà nói, đứng chờ).',
    vietnamesePitfallVi:
      'Không đưa động từ chỉ kết quả tức thời (như 进, 到, 死) vào sau 一边 hoặc trước 着 trong mẫu câu song song này.',
    examples: [
      {
        hanzi: '他喜欢一边听轻音乐，一边在公园里散步。',
        pinyin: 'Tā xǐhuan yìbiān tīng qīngyīnyuè, yìbiān zài gōngyuán lǐ sànbù.',
        vi: 'Anh ấy thích vừa nghe nhạc nhẹ, vừa đi dạo trong công viên.',
      },
      {
        hanzi: '王老师笑着对大家说：“这次考试大家都进步了。”',
        pinyin: 'Wáng lǎoshī xiào zhe duì dàjiā shuō: “Zhè cì kǎoshì dàjiā dōu jìnbù le.”',
        vi: 'Cô giáo Vương mỉm cười nói với mọi người: “Kỳ thi lần này ai cũng tiến bộ rồi.”',
      },
    ],
    relatedLessonId: 'l-317',
  },
];
