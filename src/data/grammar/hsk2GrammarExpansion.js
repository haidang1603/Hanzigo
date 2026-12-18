/**
 * =========================================================================
 * HANZIGO — GÓI MỞ RỘNG NGỮ PHÁP HSK 2 CHUẨN GF 0025-2021 (61 ĐIỂM)
 * =========================================================================
 * Bổ sung từ 20 điểm lõi lên trọn bộ 81 điểm ngữ pháp bậc 2 chuẩn HSK 3.0
 * (lũy tiến 129 điểm HSK 1–2).
 * Không trùng công thức với 20 bài lõi HSK 2; ví dụ dùng từ vựng HSK 1–3.
 * =========================================================================
 */

export const HSK2_GRAMMAR_EXPANSION = [
  {
    id: 'gf-h2-021',
    code: 'GF-2-021',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Thể tiếp diễn đầy đủ với 正在 / 正 / 在...呢',
    pattern: 'Chủ ngữ + 正在 / 正 / 在 + Động từ + (Tân ngữ) + (呢)',
    explanationVi:
      'Đặt 正在, 正 hoặc 在 trước động từ và thường thêm trợ từ 呢 ở cuối câu để nhấn mạnh hành động đang diễn ra ngay tại thời điểm nói. Dạng phủ định của cấu trúc này là 没(在) + Động từ, không dùng 不正在.',
    vietnamesePitfallVi:
      'Người Việt hay phủ định nhầm thành 他不正在看书; thực tế tiếng Trung phải nói 他没在看书 hoặc 他不是在看书.',
    examples: [
      {
        hanzi: '我给弟弟打电话的时候，他正在做作业呢。',
        pinyin: 'Wǒ gěi dìdi dǎ diànhuà de shíhou, tā zhèngzài zuò zuòyè ne.',
        vi: 'Lúc tôi gọi điện cho em trai, em ấy đang làm bài tập.',
      },
      {
        hanzi: '老师正在教室里准备明天的汉语课。',
        pinyin: 'Lǎoshī zhèngzài jiàoshì lǐ zhǔnbèi míngtiān de Hànyǔ kè.',
        vi: 'Thầy giáo đang chuẩn bị bài giảng tiếng Trung cho ngày mai ở trong lớp.',
      },
    ],
    relatedLessonId: 'l-216',
  },
  {
    id: 'gf-h2-022',
    code: 'GF-2-022',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Phủ định và nghi vấn với trợ từ động thái 着 (zhe)',
    pattern: 'Chủ ngữ + 没(有) + Động từ + 着 + Tân ngữ  |  Chủ ngữ + Động từ + 着 + Tân ngữ + 吗 / 没有？',
    explanationVi:
      'Khi muốn phủ định một trạng thái duy trì (ví dụ cửa chưa mở, không mặc áo khoác, không cầm dù), dùng 没(有) đặt trước động từ vẫn giữ nguyên chữ 着. Câu hỏi dùng 吗 hoặc 没有 ở cuối câu.',
    vietnamesePitfallVi:
      'Không bỏ chữ 着 khi phủ định trạng thái đang duy trì; ví dụ "Cửa không mở" nói 门没开着 chứ không ghép 不开着.',
    examples: [
      {
        hanzi: '外面的门没开着，你从旁边的路走吧。',
        pinyin: 'Wàimiàn de mén méi kāizhe, nǐ cóng pángbiān de lù zǒu ba.',
        vi: 'Cánh cửa bên ngoài không mở đâu, bạn đi đường bên cạnh nhé.',
      },
      {
        hanzi: '他今天没穿着黑色的皮鞋，穿了一双运动鞋。',
        pinyin: 'Tā jīntiān méi chuānzhe hēisè de píxié, chuān le yì shuāng yùndòngxié.',
        vi: 'Hôm nay anh ấy không đi giày da đen mà đi một đôi giày thể thao.',
      },
    ],
    relatedLessonId: 'l-216',
  },
  {
    id: 'gf-h2-023',
    code: 'GF-2-023',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu tồn hiện với Động từ + 着 (Vật gì đang nằm/treo ở đâu)',
    pattern: 'Nơi chốn + Động từ (放 / 坐 / 写 / 站) + 着 + (Số lượng) + Danh từ',
    explanationVi:
      'Cấu trúc đặt danh từ chỉ nơi chốn làm chủ ngữ, theo sau là động từ gắn 着 để miêu tả người hoặc vật đang tồn tại ở một tư thế hay trạng thái tĩnh tại nơi đó. Danh từ phía sau thường là đối tượng chưa xác định kèm số lượng.',
    vietnamesePitfallVi:
      'Người học hay đảo sai vị trí như 一只猫在椅子上坐着 khi muốn giới thiệu cảnh vật tự nhiên; chuẩn tồn hiện là 椅子上坐着一只猫.',
    examples: [
      {
        hanzi: '黑板上写着今天要学的三个生词。',
        pinyin: 'Hēibǎn shang xiězhe jīntiān yào xué de sān ge shēngcí.',
        vi: 'Trên bảng đen có viết ba từ mới cần học hôm nay.',
      },
      {
        hanzi: '房间中间放着一张很大的木头桌子。',
        pinyin: 'Fángjiān zhōngjiān fàngzhe yì zhāng hěn dà de mùtou zhuōzi.',
        vi: 'Giữa phòng có đặt một chiếc bàn gỗ rất lớn.',
      },
    ],
    relatedLessonId: 'l-216',
  },
  {
    id: 'gf-h2-024',
    code: 'GF-2-024',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Trợ từ động thái 了 kèm tân ngữ có số lượng hoặc định ngữ',
    pattern: 'Chủ ngữ + Động từ + 了 + Số lượng / Định ngữ + Danh từ',
    explanationVi:
      'Khi dùng 了 ngay sau động từ để báo hành động đã hoàn thành, tân ngữ phía sau cần có số lượng từ (一本书), đại từ chỉ thị (这杯茶) hoặc định ngữ (新买的外套) để câu trọn nghĩa. Nếu tân ngữ là danh từ trần, câu thường chưa kết thúc mà chờ thêm vế sau.',
    vietnamesePitfallVi:
      'Nói cộc lốc 我买了书 dễ bị cảm giác câu nói bị bỏ lửng; cần bổ sung thành 我买了一本书 hoặc thêm ngữ khí 我买了书就回家.',
    examples: [
      {
        hanzi: '上午我在超市买了很多新鲜水果。',
        pinyin: 'Shàngwǔ wǒ zài chāoshì mǎi le hěn duō xīnxiān shuǐguǒ.',
        vi: 'Buổi sáng tôi đã mua rất nhiều hoa quả tươi ở siêu thị.',
      },
      {
        hanzi: '昨天晚上他写了两篇汉语日记。',
        pinyin: 'Zuótiān wǎnshang tā xiě le liǎng piān Hànyǔ rìjì.',
        vi: 'Tối hôm qua anh ấy đã viết hai bài nhật ký tiếng Trung.',
      },
    ],
    relatedLessonId: 'l-219',
  },
  {
    id: 'gf-h2-025',
    code: 'GF-2-025',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Trình tự hai hành động nối tiếp nhau: V1 + 了 + 就 + V2',
    pattern: 'Chủ ngữ + Động từ 1 + 了 + (Tân ngữ) + 就 + Động từ 2',
    explanationVi:
      'Đặt 了 sau động từ 1 và 就 trước động từ 2 diễn tả hành động 2 xảy ra ngay sau khi hành động 1 vừa kết thúc. Cấu trúc này dùng được cho cả sự việc đã diễn ra (quá khứ) lẫn kế hoạch sắp thực hiện (tương lai).',
    vietnamesePitfallVi:
      'Người Việt hay bỏ sót chữ 了 sau động từ 1 (chỉ nói 我吃早饭就去学校); thêm 了 thành 我吃了早饭就去学校 mới rõ nghĩa "hễ ăn xong là đi ngay".',
    examples: [
      {
        hanzi: '我下班了就去医院看看爷爷。',
        pinyin: 'Wǒ xiàbān le jiù qù yīyuàn kànkan yéye.',
        vi: 'Tôi tan làm xong là đi bệnh viện thăm ông nội ngay.',
      },
      {
        hanzi: '昨天他喝了咖啡就觉得精神好多了。',
        pinyin: 'Zuótiān tā hē le kāfēi jiù juéde jīngshen hǎo duō le.',
        vi: 'Hôm qua anh ấy vừa uống cà phê xong là thấy tinh thần tỉnh táo hơn hẳn.',
      },
    ],
    relatedLessonId: 'l-219',
  },
  {
    id: 'gf-h2-026',
    code: 'GF-2-026',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Phủ định kinh nghiệm tuyệt đối: 从来没(有) + Động từ + 过',
    pattern: 'Chủ ngữ + 从来 + 没(有) + Động từ + 过 + Tân ngữ',
    explanationVi:
      'Kết hợp phó từ 从来 (từ trước tới nay) với 没(有)...过 để nhấn mạnh chưa từng có trải nghiệm đó dù chỉ một lần từ trước đến hiện tại. Cũng có thể dùng 从来不 + V để nói thói quen xưa nay không làm.',
    vietnamesePitfallVi:
      'Phủ định kinh nghiệm quá khứ bắt buộc đi với 没...过 (从来没去过); không được thay 没 bằng 不 để nói 从来不去过.',
    examples: [
      {
        hanzi: '我从来没有去过上海，今年想去看看。',
        pinyin: 'Wǒ cónglái méiyǒu qùguo Shànghǎi, jīnnián xiǎng qù kànkan.',
        vi: 'Từ trước đến nay tôi chưa từng đi Thượng Hải, năm nay muốn đi xem thử.',
      },
      {
        hanzi: '这种北方菜我以前从来没吃过，味道挺香的。',
        pinyin: 'Zhè zhǒng běifāng cài wǒ yǐqián cónglái méi chīguo, wèidào tǐng xiāng de.',
        vi: 'Món ăn miền Bắc này trước đây tôi chưa từng ăn qua, mùi vị khá thơm ngon.',
      },
    ],
    relatedLessonId: 'l-217',
  },
  {
    id: 'gf-h2-027',
    code: 'GF-2-027',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ kết quả tri giác 见 (看见, 听见)',
    pattern: 'Chủ ngữ + 看 / 听 + 见 + (了) + Tân ngữ',
    explanationVi:
      '见 (jiàn) gắn sau các động từ giác quan như 看 (nhìn) và 听 (nghe) để nhấn mạnh kết quả đã thu nhận được hình ảnh hoặc âm thanh vào mắt, tai. Khác với 看 chỉ việc hướng mắt nhìn (chưa chắc thấy), 看见 khẳng định đã thấy rõ đối tượng.',
    vietnamesePitfallVi:
      'Khi kể "Tôi nhìn thấy thầy giáo rồi", phải dùng 我看见老师了 chứ không nói 我看老师了 (câu sau chỉ là "tôi đã nhìn thầy").',
    examples: [
      {
        hanzi: '你听见外面的风声了吗？好像要下雨了。',
        pinyin: 'Nǐ tīngjiàn wàimiàn de fēngshēng le ma? Hǎoxiàng yào xiàyǔ le.',
        vi: 'Bạn có nghe thấy tiếng gió bên ngoài không? Hình như sắp mưa rồi.',
      },
      {
        hanzi: '刚才我在门口看见王老师了。',
        pinyin: 'Gāngcái wǒ zài ménkǒu kànjiàn Wáng lǎoshī le.',
        vi: 'Vừa nãy tôi nhìn thấy thầy Vương ở ngoài cổng.',
      },
    ],
    relatedLessonId: 'l-219',
  },
  {
    id: 'gf-h2-028',
    code: 'GF-2-028',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ kết quả tiếp thu thông tin 懂 (听懂, 看懂)',
    pattern: 'Chủ ngữ + 听 / 看 / 读 + 懂 + (了) + Tân ngữ',
    explanationVi:
      '懂 (dǒng - hiểu) đóng vai trò bổ ngữ kết quả sau 听, 看, 读 biểu thị sau khi nghe hoặc đọc thì đã hiểu được nội dung. Dạng phủ định dùng 没听懂 / 没看懂 (chưa hiểu), còn không đủ khả năng hiểu dùng 听不懂 / 看不懂.',
    vietnamesePitfallVi:
      'Không tách đôi động từ và tân ngữ trước bổ ngữ kết quả kiểu 听汉语懂; tân ngữ luôn đặt sau cả cụm động từ + bổ ngữ thành 听懂汉语了.',
    examples: [
      {
        hanzi: '老师讲得很慢，大家都听懂了。',
        pinyin: 'Lǎoshī jiǎng de hěn màn, dàjiā dōu tīngdǒng le.',
        vi: 'Thầy giáo giảng rất chậm, mọi người đều nghe hiểu rồi.',
      },
      {
        hanzi: '这篇短文有点儿难，我没太看懂意思。',
        pinyin: 'Zhè piān duǎnwén yǒudiǎnr nán, wǒ méi tài kàndǒng yìsi.',
        vi: 'Bài văn ngắn này hơi khó một chút, tôi chưa đọc hiểu rõ ý lắm.',
      },
    ],
    relatedLessonId: 'l-219',
  },
  {
    id: 'gf-h2-029',
    code: 'GF-2-029',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ kết quả hoàn tất 完 (做完, 写完, 吃完, 看完)',
    pattern: 'Chủ ngữ + Động từ + 完 + (了) + Tân ngữ',
    explanationVi:
      '完 (wán) đứng ngay sau động từ hành động để chỉ việc đã thực hiện hết toàn bộ khối lượng, không còn phần nào dang dở. Trạng thái phủ định luôn dùng 没 + V + 完, không dùng 不完.',
    vietnamesePitfallVi:
      'Người Việt hay nhầm đặt chữ 完 sau tân ngữ (做作业完); quy tắc cứng là bổ ngữ 完 dính sát động từ trước tân ngữ thành 做完作业.',
    examples: [
      {
        hanzi: '我还没写完今天的汉字作业，不能出去玩。',
        pinyin: 'Wǒ hái méi xiěwán jīntiān de Hànzì zuòyè, bù néng chūqù wán.',
        vi: 'Tôi vẫn chưa viết xong bài tập chữ Hán hôm nay, chưa thể ra ngoài chơi.',
      },
      {
        hanzi: '这本书我一个星期就看完了。',
        pinyin: 'Zhè běn shū wǒ yí ge xīngqī jiù kànwán le.',
        vi: 'Quyển sách này tôi chỉ đọc một tuần là xong hết rồi.',
      },
    ],
    relatedLessonId: 'l-219',
  },
  {
    id: 'gf-h2-030',
    code: 'GF-2-030',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ kết quả đạt mục tiêu 到 (找到, 买到, 接到, 看到)',
    pattern: 'Chủ ngữ + Động từ + 到 + (了) + Tân ngữ / Thời điểm / Địa điểm',
    explanationVi:
      '到 (dào) là bổ ngữ kết quả chỉ hành động đã chạm tới mục đích (买到 - mua được, 找到 - tìm thấy) hoặc kéo dài đến một mốc thời gian hay địa điểm. Đây là cấu trúc phân biệt rất rõ hành động cố gắng (找) và kết quả tìm ra (找到).',
    vietnamesePitfallVi:
      'Nếu nói 我找钥匙了 thì mới là "tôi đã đi tìm chìa khóa" (chưa biết có thấy không); muốn báo đã thấy phải dùng 我找到钥匙了.',
    examples: [
      {
        hanzi: '找了半天，我终于在沙发下面找到手表了。',
        pinyin: 'Zhǎo le bàntiān, wǒ zhōngyú zài shāfā xiàmiàn zhǎodào shǒubiǎo le.',
        vi: 'Tìm nửa ngày trời, cuối cùng tôi cũng tìm thấy đồng hồ ở dưới ghế sofa.',
      },
      {
        hanzi: '明天那家店打折，我们早点儿去一定能买到。',
        pinyin: 'Míngtiān nà jiā diàn dǎzhé, wǒmen zǎodiǎnr qù yídìng néng mǎidào.',
        vi: 'Ngày mai cửa hàng kia giảm giá, chúng ta đi sớm một chút chắc chắn mua được.',
      },
    ],
    relatedLessonId: 'l-209',
  },
  {
    id: 'gf-h2-031',
    code: 'GF-2-031',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ kết quả hoàn thiện mỹ mãn 好 (做好, 准备好, 学好)',
    pattern: 'Chủ ngữ + Động từ + 好 + (了) + Tân ngữ',
    explanationVi:
      '好 (hǎo) đứng sau động từ để nhấn mạnh hành động không chỉ làm xong mà đã đạt trạng thái hoàn chỉnh, sẵn sàng đưa vào sử dụng (như 做好饭 - nấu cơm xong, 准备好 - chuẩn bị sẵn sàng).',
    vietnamesePitfallVi:
      'Lưu ý phân biệt 做好 (nấu/làm hoàn chỉnh xong xuôi) với 好好做 (làm cho đàng hoàng cẩn thận); vị trí trước hay sau động từ quyết định hoàn toàn ý nghĩa.',
    examples: [
      {
        hanzi: '晚饭已经做好了，大家快洗手吃饭吧！',
        pinyin: 'Wǎnfàn yǐjīng zuòhǎo le, dàjiā kuài xǐshǒu chīfàn ba!',
        vi: 'Cơm tối đã nấu xong rồi, mọi người mau rửa tay ăn cơm thôi!',
      },
      {
        hanzi: '去旅游前，我们要把护照和机票准备好。',
        pinyin: 'Qù lǚyóu qián, wǒmen yào bǎ hùzhào hé jīpiào zhǔnbèihǎo.',
        vi: 'Trước khi đi du lịch, chúng ta cần chuẩn bị sẵn hộ chiếu và vé máy bay.',
      },
    ],
    relatedLessonId: 'l-206',
  },
  {
    id: 'gf-h2-032',
    code: 'GF-2-032',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ kết quả đánh giá đúng sai 错 và 清楚 (写错, 说清楚)',
    pattern: 'Chủ ngữ + Động từ + 对 / 错 / 清楚 + Tân ngữ',
    explanationVi:
      'Tính từ 对 (đúng), 错 (sai) và 清楚 (rõ ràng) gắn trực tiếp sau động từ như 写, 听, 说, 算 để nêu kết quả chính xác hay nhầm lẫn của hành động.',
    vietnamesePitfallVi:
      'Khi động từ mang bổ ngữ 错/清楚 không có từ 把 đứng trước, tân ngữ phải đẩy ra cuối cụm (như 写错字 rồi), tuyệt đối không chen chữ vào giữa.',
    examples: [
      {
        hanzi: '真对不起，我刚才看错了时间。',
        pinyin: 'Zhēn duìbuqǐ, wǒ gāngcái kàncuò le shíjiān.',
        vi: 'Thật xin lỗi, vừa nãy tôi nhìn nhầm giờ mất rồi.',
      },
      {
        hanzi: '这件事她解释得很清楚，大家都明白了。',
        pinyin: 'Zhè jiàn shì tā jiěshì de hěn qīngchu, dàjiā dōu míngbai le.',
        vi: 'Việc này cô ấy giải thích rất rõ ràng, mọi người đều hiểu cả rồi.',
      },
    ],
    relatedLessonId: 'l-204',
  },
  {
    id: 'gf-h2-033',
    code: 'GF-2-033',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ trạng thái cơ bản với trợ từ 得 (V + 得 + 很 + Adj)',
    pattern: 'Chủ ngữ + Động từ + 得 + 很 / 非常 / 不错 / 真 + Tính từ',
    explanationVi:
      'Dùng trợ từ kết cấu 得 (de) nối sau động từ để miêu tả, đánh giá trạng thái hay trình độ thực hiện hành động ("nói rất lưu loát", "viết khá đẹp"). Phía sau 得 thường có phó từ mức độ đi kèm tính từ.',
    vietnamesePitfallVi:
      'Nhiều bạn viết nhầm thành 他说汉语得很好; tân ngữ không được đứng trước 得 mà phải lặp lại động từ hoặc đưa tân ngữ lên trước động từ.',
    examples: [
      {
        hanzi: '妹妹今天起得很早，已经在楼下跑步了。',
        pinyin: 'Mèimei jīntiān qǐ de hěn zǎo, yǐjīng zài lóuxià pǎobù le.',
        vi: 'Hôm nay em gái dậy rất sớm, đã chạy bộ dưới lầu rồi.',
      },
      {
        hanzi: '他唱得非常好听，跟歌手一样。',
        pinyin: 'Tā chàng de fēicháng hǎotīng, gēn gēshǒu yíyàng.',
        vi: 'Cậu ấy hát hay vô cùng, giống như ca sĩ vậy.',
      },
    ],
    relatedLessonId: 'l-216',
  },
  {
    id: 'gf-h2-034',
    code: 'GF-2-034',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Lặp lại động từ mang tân ngữ và phủ định bổ ngữ trạng thái',
    pattern: 'S + V + O + V + 得 + Adj  |  Phủ định: S + (V + O) + V + 得 + 不 + Adj',
    explanationVi:
      'Khi động từ trước 得 có mang tân ngữ (如 说汉语, 做菜), phải lặp lại động từ ngay trước 得 (说汉语说得...) hoặc đảo tân ngữ lên đầu câu. Phủ định không đặt 不 trước động từ mà đặt ngay sau chữ 得 (得不好, 得不快).',
    vietnamesePitfallVi:
      'Tránh đặt 不 trước động từ như 他不说得很好; câu đúng chuẩn phải đặt 不 trước tính từ đánh giá là 他说得不太好.',
    examples: [
      {
        hanzi: '他写汉字写得又快又好看。',
        pinyin: 'Tā xiě Hànzì xiě de yòu kuài yòu hǎokàn.',
        vi: 'Bạn ấy viết chữ Hán vừa nhanh lại vừa đẹp.',
      },
      {
        hanzi: '我游泳游得不太好，只能游一会儿。',
        pinyin: 'Wǒ yóuyǒng yóu de bú tài hǎo, zhǐ néng yóu yíhuìr.',
        vi: 'Tôi bơi không giỏi lắm, chỉ bơi được một lúc thôi.',
      },
    ],
    relatedLessonId: 'l-216',
  },
  {
    id: 'gf-h2-035',
    code: 'GF-2-035',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ thời lượng cho biết hành động kéo dài bao lâu',
    pattern: 'Chủ ngữ + Động từ + (了) + Khoảng thời gian + (了)',
    explanationVi:
      'Khoảng thời gian (như 半个小时, 三天, 两年) đặt ngay sau động từ làm bổ ngữ chỉ thời lượng của hành động. Nếu cuối câu có thêm chữ 了, câu cho biết hành động đã kéo dài đến tận hiện tại và vẫn đang tiếp tục.',
    vietnamesePitfallVi:
      'Phân biệt 我在北京住了一年 (đã ở 1 năm, nay rời đi) và 我在北京住了一年了 (đã ở được 1 năm và hiện vẫn đang ở Bắc Kinh).',
    examples: [
      {
        hanzi: '昨天晚上我睡了八个小时，今天很有精神。',
        pinyin: 'Zuótiān wǎnshang wǒ shuì le bā ge xiǎoshí, jīntiān hěn yǒu jīngshen.',
        vi: 'Tối qua tôi ngủ đủ tám tiếng, hôm nay tinh thần rất phấn chấn.',
      },
      {
        hanzi: '他在车站等了半天了，怎么还没看到朋友？',
        pinyin: 'Tā zài chēzhàn děng le bàntiān le, zěnme hái méi kàndào péngyou?',
        vi: 'Anh ấy đợi ở bến xe nửa ngày trời rồi mà sao vẫn chưa thấy bạn đâu?',
      },
    ],
    relatedLessonId: 'l-201',
  },
  {
    id: 'gf-h2-036',
    code: 'GF-2-036',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ thời lượng khi động từ có tân ngữ hoặc động từ ly hợp',
    pattern: 'S + V + (了) + Thời lượng + (的) + O  |  S + V + O + V + (了) + Thời lượng',
    explanationVi:
      'Với động từ kèm tân ngữ như 学汉语 hoặc động từ ly hợp (看书, 游泳), khoảng thời gian được chèn vào trước danh từ (chèn chữ 的 ở giữa như 学了一年汉语 / 游了一个小时泳) hoặc lặp lại động từ trước thời lượng.',
    vietnamesePitfallVi:
      'Không nói 我学汉语一年了 hoặc 我游泳了两个小时 (tuy nhiên nói 我学了一年汉语 và 我游了两个小时泳 mới đúng chuẩn cú pháp bổ ngữ thời lượng).',
    examples: [
      {
        hanzi: '我姐姐已经学了两年汉语了。',
        pinyin: 'Wǒ jiějie yǐjīng xué le liǎng nián Hànyǔ le.',
        vi: 'Chị gái tôi đã học tiếng Trung được hai năm rồi.',
      },
      {
        hanzi: '早上我跑步跑了三十分钟，出了一身汗。',
        pinyin: 'Zǎoshang wǒ pǎobù pǎo le sānshí fēnzhōng, chū le yì shēn hàn.',
        vi: 'Buổi sáng tôi chạy bộ ba mươi phút, ra mồ hôi khắp người.',
      },
    ],
    relatedLessonId: 'l-202',
  },
  {
    id: 'gf-h2-037',
    code: 'GF-2-037',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Thành phần câu',
    title: 'Bổ ngữ động lượng 次 (lần), 遍 (lượt từ đầu đến cuối) và 下 (cái/chốc lát)',
    pattern: 'Chủ ngữ + Động từ + (了 / 过) + Số từ + 次 / 遍 / 下 + Danh từ',
    explanationVi:
      '次 (cì) đếm số lần xảy ra hành động nói chung, 遍 (biàn) nhấn mạnh quá trình làm trọn vẹn từ đầu tới cuối (thường dùng với đọc, viết, nghe), còn 下 (xià) chỉ động tác ngắn gọn một cái (一下). Nếu tân ngữ là đại từ nhân xưng (如 他, 你), đại từ đặt trước bổ ngữ động lượng.',
    vietnamesePitfallVi:
      'Chú ý thứ tự với đại từ nhân xưng: nói 我见过他一次 (gặp anh ấy một lần) chứ không nói 我见过一次他.',
    examples: [
      {
        hanzi: '这个故事非常有趣，我已经看过两遍了。',
        pinyin: 'Zhège gùshi fēicháng yǒuqù, wǒ yǐjīng kànguo liǎng biàn le.',
        vi: 'Câu chuyện này vô cùng thú vị, tôi đã đọc trọn hai lượt rồi.',
      },
      {
        hanzi: '去年冬天我去过一次哈尔滨看雪。',
        pinyin: 'Qùnián dōngtiān wǒ qùguo yí cì Hā’ěrbīn kàn xuě.',
        vi: 'Mùa đông năm ngoái tôi đã đến Cáp Nhĩ Tân ngắm tuyết một lần.',
      },
    ],
    relatedLessonId: 'l-217',
  },
  {
    id: 'gf-h2-038',
    code: 'GF-2-038',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu so sánh hơn kèm mức độ chênh lệch cụ thể (一点儿 / 得多 / Cụm số lượng)',
    pattern: 'A + 比 + B + Tính từ + 一点儿 / 一些 / 得多 / 多了 / Cụm số lượng',
    explanationVi:
      'Để nêu rõ chênh lệch trong câu chữ 比, đặt từ chỉ mức độ (一点儿 - một chút, 得多 / 多了 - hơn nhiều) hoặc con số cụ thể (两岁, 五块) vào NGAY SAU tính từ. Không dùng phó từ 很 trước tính từ.',
    vietnamesePitfallVi:
      'Người Việt hay nói "cao hơn một chút" là A 比 B 一点儿高 hoặc "rất cao hơn" là A 比 B 很高; lượng chênh lệch luôn phải đứng sau tính từ thành A 比 B 高一点儿.',
    examples: [
      {
        hanzi: '今天的天气比昨天暖和多了。',
        pinyin: 'Jīntiān de tiānqì bǐ zuótiān nuǎnhuo duō le.',
        vi: 'Thời tiết hôm nay ấm áp hơn hôm qua nhiều rồi.',
      },
      {
        hanzi: '哥哥比我高十厘米，也比我重一点儿。',
        pinyin: 'Gēge bǐ wǒ gāo shí límǐ, yě bǐ wǒ zhòng yìdiǎnr.',
        vi: 'Anh trai cao hơn tôi mười xăng-ti-mét, cũng nặng hơn tôi một chút.',
      },
    ],
    relatedLessonId: 'l-212',
  },
  {
    id: 'gf-h2-039',
    code: 'GF-2-039',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'So sánh không bằng với 没有 (A 没有 B 那么 + Tính từ)',
    pattern: 'A + 没有 + B + (这么 / 那么) + Tính từ / Động từ tâm lý',
    explanationVi:
      'Dùng để diễn đạt A không đạt bằng B ở một tính chất hoặc mức độ nào đó, tương đương dạng phủ định của câu chữ 比. Có thể thêm 这么 hoặc 那么 trước tính từ để làm rõ sắc thái "đến mức như thế".',
    vietnamesePitfallVi:
      'Thường có học viên dùng sai thành A 不比 B 好 khi muốn nói "A không tốt bằng B"; trong tiếng Trung, ý "không bằng" chuẩn phải dùng A 没有 B 好 (vì 不比 mang nghĩa "không hề hơn").',
    examples: [
      {
        hanzi: '这里冬天没有我老家那么冷。',
        pinyin: 'Zhèlǐ dōngtiān méiyǒu wǒ lǎojiā nàme lěng.',
        vi: 'Mùa đông ở đây không lạnh bằng quê hương của tôi.',
      },
      {
        hanzi: '我画画儿没有我妹妹画得好。',
        pinyin: 'Wǒ huà huàr méiyǒu wǒ mèimei huà de hǎo.',
        vi: 'Tôi vẽ tranh không đẹp bằng em gái tôi vẽ.',
      },
    ],
    relatedLessonId: 'l-212',
  },
  {
    id: 'gf-h2-040',
    code: 'GF-2-040',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'So sánh tương đồng và khác biệt: 跟 / 和...一样 / 不一样',
    pattern: 'A + 跟 / 和 + B + 一样 / 不一样  |  A + 跟 / 和 + B + 一样 + Tính từ',
    explanationVi:
      'Cấu trúc A 跟 B 一样 diễn đạt hai đối tượng giống nhau, có thể gắn thêm tính từ hoặc cụm động từ phía sau để chỉ rõ phương diện giống nhau. Dạng phủ định là 跟...不一样.',
    vietnamesePitfallVi:
      'Không dịch cứng theo tiếng Việt thành A 和 B 一样高吗 bỏ mất chữ 跟 hoặc đặt sai chữ 一样 sau tính từ (nói nhầm A 跟 B 高一样).',
    examples: [
      {
        hanzi: '我的手机颜色跟你的一模一样。',
        pinyin: 'Wǒ de shǒujī yánsè gēn nǐ de yìmóyíyàng.',
        vi: 'Màu điện thoại của tôi giống hệt của bạn.',
      },
      {
        hanzi: '这次考试的题跟上次不一样，简单多了。',
        pinyin: 'Zhè cì kǎoshì de tí gēn shàng cì bù yíyàng, jiǎndān duō le.',
        vi: 'Đề thi lần này không giống lần trước, đơn giản hơn nhiều.',
      },
    ],
    relatedLessonId: 'l-212',
  },
  {
    id: 'gf-h2-041',
    code: 'GF-2-041',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Diễn tả sự biến đổi tăng tiến: 越来越 + Tính từ / Động từ tâm lý',
    pattern: 'Chủ ngữ + 越来越 + Tính từ / Động từ tâm lý (喜欢, 了解) + (了)',
    explanationVi:
      '越来越 (yuè lái yuè) biểu thị mức độ của trạng thái hay tình cảm ngày càng tăng lên theo thời gian. Lưu ý phía sau 越来越 không được thêm các phó từ chỉ mức độ như 很, 非常 hay 极了.',
    vietnamesePitfallVi:
      'Không nói 天气越来越很热 hoặc 我越来越非常喜欢; bản thân 越来越 đã biểu thị xu hướng mức độ cao dần.',
    examples: [
      {
        hanzi: '春天来了，公园里的花越来越多了。',
        pinyin: 'Chūntiān lái le, gōngyuán lǐ de huā yuè lái yuè duō le.',
        vi: 'Mùa xuân đến rồi, hoa trong công viên ngày càng nhiều.',
      },
      {
        hanzi: '住了半年以后，我越来越喜欢这座城市了。',
        pinyin: 'Zhù le bàn nián yǐhòu, wǒ yuè lái yuè xǐhuan zhè zuò chéngshì le.',
        vi: 'Sau khi sống nửa năm, tôi ngày càng yêu thích thành phố này.',
      },
    ],
    relatedLessonId: 'l-213',
  },
  {
    id: 'gf-h2-042',
    code: 'GF-2-042',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Cụm từ',
    title: 'Cấu trúc cực cấp với 最...的 và câu nhận định 不如 (không bằng)',
    pattern: '最 + Tính từ / Động từ tâm lý + 的 + (Danh từ)  |  A + 不如 + B + (Tính từ)',
    explanationVi:
      '最 + Adj + 的 dùng để chọn ra đối tượng nổi trội nhất trong một tập hợp. Trong khi đó A 不如 B mang nghĩa so sánh trực tiếp rằng A không tốt hoặc không bằng B.',
    vietnamesePitfallVi:
      'Khi dùng 最... của HSK 2, không đặt 很 bên cạnh 最 (không nói 最很好); dùng trực tiếp 最好的 hoặc 最喜欢的.',
    examples: [
      {
        hanzi: '这是我今年看过的最有意思的一部电影。',
        pinyin: 'Zhè shì wǒ jīnnián kànguo de zuì yǒuyìsi de yí bù diànyǐng.',
        vi: 'Đây là bộ phim thú vị nhất mà tôi từng xem trong năm nay.',
      },
      {
        hanzi: '坐公共汽车去机场不如坐地铁方便。',
        pinyin: 'Zuò gōnggòng qìchē qù jīchǎng bùrú zuò dìtiě fāngbiàn.',
        vi: 'Đi xe buýt ra sân bay không tiện bằng đi tàu điện ngầm.',
      },
    ],
    relatedLessonId: 'l-213',
  },
  {
    id: 'gf-h2-043',
    code: 'GF-2-043',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Trùng điệp động từ đơn âm tiết (VV / V一V) giảm nhẹ ngữ khí',
    pattern: 'Chủ ngữ + Động từ + (一) + Động từ  (Ví dụ: 看看, 听一听, 想想)',
    explanationVi:
      'Lặp lại động từ 1 âm tiết thành VV hoặc chèn 一 vào giữa thành V一V để biểu thị hành động diễn ra trong thời gian ngắn, thử nghiệm hoặc làm cho lời đề nghị nghe thân thiện, tự nhiên hơn. Âm tiết lặp lại đọc thanh nhẹ.',
    vietnamesePitfallVi:
      'Động từ đã trùng điệp rồi thì không gắn thêm từ chỉ thời lượng dài hoặc số lần lớn phía sau (không nói 看看一个小时).',
    examples: [
      {
        hanzi: '你休息的时候可以听听音乐，放松一下。',
        pinyin: 'Nǐ xiūxi de shíhou kěyǐ tīngting yīnyuè, fàngsōng yíxià.',
        vi: 'Lúc nghỉ ngơi bạn có thể nghe chút nhạc, thư giãn một chút.',
      },
      {
        hanzi: '让我算一算一共要花多少钱。',
        pinyin: 'Ràng wǒ suàn yí suàn yígòng yào huā duōshao qián.',
        vi: 'Để tôi tính thử xem tổng cộng cần tốn bao nhiêu tiền.',
      },
    ],
    relatedLessonId: 'l-208',
  },
  {
    id: 'gf-h2-044',
    code: 'GF-2-044',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Trùng điệp động từ hai âm tiết (ABAB) và dạng quá khứ (V了V)',
    pattern: 'AB + AB (休息休息 / 介绍介绍)  |  V + 了 + V (看了看 / 想了想)',
    explanationVi:
      'Động từ hai âm tiết khi trùng điệp phải lặp cả cụm thành ABAB (không lặp từng chữ kiểu AABB của tính từ). Nếu sự việc đã xảy ra ở quá khứ, chèn 了 giữa hai động từ đơn âm tiết thành V了V.',
    vietnamesePitfallVi:
      'Rất hay nhầm lẫn với tính từ để nói sai thành 休休息息 hoặc 介介绍绍; động từ bắt buộc lặp nguyên cụm thành 休息休息, 介绍介绍.',
    examples: [
      {
        hanzi: '请你先坐下休息休息，我去给你倒杯茶。',
        pinyin: 'Qǐng nǐ xiān zuòxia xiūxi xiūxi, wǒ qù gěi nǐ dào bēi chá.',
        vi: 'Mời bạn ngồi xuống nghỉ ngơi một lát trước đã, tôi đi rót cho bạn chén trà.',
      },
      {
        hanzi: '他看了看手表，发现已经快九点了。',
        pinyin: 'Tā kàn le kàn shǒubiǎo, fāxiàn yǐjīng kuài jiǔ diǎn le.',
        vi: 'Anh ấy nhìn đồng hồ một cái thì phát hiện đã sắp 9 giờ rồi.',
      },
    ],
    relatedLessonId: 'l-208',
  },
  {
    id: 'gf-h2-045',
    code: 'GF-2-045',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Trùng điệp tính từ miêu tả sống động (AA的 / AABB)',
    pattern: 'Tính từ 1 âm tiết: AA + 的  |  Tính từ 2 âm tiết: AABB + (的)',
    explanationVi:
      'Trùng điệp tính từ thành AA的 (hồng hồng, to to) hoặc AABB (sạch sẽ, vui vẻ, thong thả) nhằm tăng mức độ miêu tả gợi hình và sắc thái yêu mến. Khi tính từ đã trùng điệp thì tuyệt đối không thêm 很 hay 非常 ở trước nữa.',
    vietnamesePitfallVi:
      'Không viết 很干干净净 hoặc 非常红红的; dạng trùng điệp AABB và AA的 tự thân đã mang mức độ miêu tả cao.',
    examples: [
      {
        hanzi: '桌子上放着一盘红红的苹果。',
        pinyin: 'Zhuōzi shang fàngzhe yì pán hónghóng de píngguǒ.',
        vi: 'Trên bàn đang bày một đĩa táo đỏ au.',
      },
      {
        hanzi: '每天妈妈都把家里打扫得干干净净的。',
        pinyin: 'Měitiān māma dōu bǎ jiālǐ dǎsǎo de gāngānjìngjìng de.',
        vi: 'Hằng ngày mẹ đều dọn dẹp nhà cửa sạch sẽ tinh tươm.',
      },
    ],
    relatedLessonId: 'l-215',
  },
  {
    id: 'gf-h2-046',
    code: 'GF-2-046',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Cụm từ',
    title: 'Cụm chữ 的 danh từ hóa ("cái mà / người mà...")',
    pattern: 'Định ngữ (Cụm động từ / Tính từ / Đại từ) + 的 (thay thế danh từ)',
    explanationVi:
      'Khi trung tâm ngữ phía sau đã rõ từ ngữ cảnh hoặc chỉ chung chung (đồ ăn, người làm nghề đó, thứ đã mua), cụm "Định ngữ + 的" đứng độc lập đóng vai trò như một danh từ trong câu (chủ ngữ hoặc tân ngữ).',
    vietnamesePitfallVi:
      'Người Việt hay thiếu chữ 的 ở các cụm định ngữ động từ như 我买书很贵 khi muốn nói "Quyển sách tôi mua rất đắt"; phải viết 我买的书 hoặc 我买的.',
    examples: [
      {
        hanzi: '桌子上吃的和喝的都是她准备的。',
        pinyin: 'Zhuōzi shang chī de hé hē de dōu shì tā zhǔnbèi de.',
        vi: 'Đồ ăn và thức uống trên bàn đều do cô ấy chuẩn bị cả.',
      },
      {
        hanzi: '这辆车是我新买的，开起来很舒服。',
        pinyin: 'Zhè liàng chē shì wǒ xīn mǎi de, kāi qǐlai hěn shūfu.',
        vi: 'Chiếc xe này là tôi mới mua đấy, lái lên rất thoải mái.',
      },
    ],
    relatedLessonId: 'l-209',
  },
  {
    id: 'gf-h2-047',
    code: 'GF-2-047',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Cụm từ',
    title: 'Trợ từ kết cấu 地 (de) đặt trước động từ miêu tả cách thức',
    pattern: 'Tính từ / Phó từ + 地 + Động từ + (Tân ngữ)',
    explanationVi:
      '地 (de) đứng sau tính từ hoặc cụm miêu tả làm trạng ngữ để bổ nghĩa cho động từ theo sau, cho biết hành động diễn ra với thái độ hay cách thức nào ("vui vẻ nói", "chăm chỉ học").',
    vietnamesePitfallVi:
      'Nhớ rõ ranh giới: đứng trước danh từ là 的 (nâu đỏ), đứng trước động từ là 地 (vui vẻ chạy), đứng sau động từ là 得 (chạy nhanh).',
    examples: [
      {
        hanzi: '同学们都在安静地听老师讲课。',
        pinyin: 'Tóngxuémen dōu zài ānjìng de tīng lǎoshī jiǎngkè.',
        vi: 'Các bạn học đều đang chăm chú giữ yên lặng nghe thầy giảng bài.',
      },
      {
        hanzi: '小狗高兴地跑过来欢迎我们。',
        pinyin: 'Xiǎogǒu gāoxìng de pǎo guòlai huānyíng wǒmen.',
        vi: 'Chú cún con vui vẻ chạy lại chào đón chúng tôi.',
      },
    ],
    relatedLessonId: 'l-216',
  },
  {
    id: 'gf-h2-048',
    code: 'GF-2-048',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ tần suất phổ biến: 常 / 经常 / 总是 / 有时候',
    pattern: 'Chủ ngữ + 经常 / 总是 / 有时候 + Động từ  (Phủ định: 不常 / 不总是)',
    explanationVi:
      '经常 (thường xuyên), 常 (thường), 总是 (lúc nào cũng / luôn luôn) và 有时候 (thỉnh thoảng / có lúc) đặt trước động từ để chỉ tần suất lặp lại. Khác với 经常 luôn đứng sau chủ ngữ, 有时候 có thể đứng cả ở đầu câu trước chủ ngữ.',
    vietnamesePitfallVi:
      'Không dùng chữ 常 trong câu hỏi hoặc phủ định kiểu rất常 (phải dùng 很常 nói tự nhiên là 经常 hoặc 不常); chú ý 总是 dễ mang sắc thái phàn nàn nhẹ nếu dùng với chuyện tiêu cực.',
    examples: [
      {
        hanzi: '她总是很准时到办公室，从来不迟到。',
        pinyin: 'Tā zǒngshì hěn zhǔnshí dào bàngōngshì, cónglái bù chídào.',
        vi: 'Cô ấy lúc nào cũng đến văn phòng rất đúng giờ, chưa bao giờ đi muộn.',
      },
      {
        hanzi: '周末我经常去公园散步，有时候也看电影。',
        pinyin: 'Zhōumò wǒ jīngcháng qù gōngyuán sàn bù, yǒushíhou yě kàn diànyǐng.',
        vi: 'Cuối tuần tôi thường xuyên đi dạo công viên, thỉnh thoảng cũng đi xem phim.',
      },
    ],
    relatedLessonId: 'l-202',
  },
  {
    id: 'gf-h2-049',
    code: 'GF-2-049',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ chỉ hành động vừa xảy ra: 刚 (gāng - mới vừa)',
    pattern: 'Chủ ngữ + 刚 + Động từ + (Tân ngữ / Thời lượng)',
    explanationVi:
      '刚 là phó từ chỉ thời gian, đặt ngay sau chủ ngữ và trước động từ để báo sự việc mới xảy ra cách đó rất ngắn theo cảm nhận của người nói. Không gắn từ thời gian sau 刚 ở đầu câu.',
    vietnamesePitfallVi:
      'Người học hay viết 刚我回家 đứng trước chủ ngữ như trạng ngữ; từ đứng trước chủ ngữ được là danh từ 刚才 (vừa nãy), còn phó từ 刚 bắt buộc sau chủ ngữ thành 我刚回家.',
    examples: [
      {
        hanzi: '他刚去北京两天，下个星期才回来。',
        pinyin: 'Tā gāng qù Běijīng liǎng tiān, xià ge xīngqī cái huílai.',
        vi: 'Anh ấy mới đi Bắc Kinh có hai ngày, tuần sau mới quay về.',
      },
      {
        hanzi: '电影刚演完，人们正在往外走。',
        pinyin: 'Diànyǐng gāng yǎnwán, rénmen zhèngzài wǎng wài zǒu.',
        vi: 'Phim vừa chiếu xong, mọi người đang đi ra ngoài.',
      },
    ],
    relatedLessonId: 'l-201',
  },
  {
    id: 'gf-h2-050',
    code: 'GF-2-050',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Danh từ chỉ thời gian 刚才 (gāngcái - vừa nãy)',
    pattern: '刚才 + Chủ ngữ + Động từ...  HOẶC  Chủ ngữ + 刚才 + Động từ...',
    explanationVi:
      '刚才 chỉ khoảng thời gian vài phút ngay trước lúc nói. Vì là danh từ thời gian, 刚才 có thể đứng trước hoặc sau chủ ngữ và dùng được trong câu phủ định có 没.',
    vietnamesePitfallVi:
      'Không nối thời lượng phía sau 刚才 (như 刚才五分钟) như làm với 刚; muốn nói "vừa 5 phút trước" dùng 五分钟前 hoặc với 刚.',
    examples: [
      {
        hanzi: '刚才谁给你打电话了？听起来很着急。',
        pinyin: 'Gāngcái shéi gěi nǐ dǎ diànhuà le? Tīng qǐlai hěn zháojí.',
        vi: 'Vừa nãy ai gọi điện cho bạn thế? Nghe có vẻ rất gấp.',
      },
      {
        hanzi: '我刚才不在房间里，没听到敲门声。',
        pinyin: 'Wǒ gāngcái bú zài fángjiān lǐ, méi tīngdào qiāomén shēng.',
        vi: 'Vừa nãy tôi không ở trong phòng nên không nghe thấy tiếng gõ cửa.',
      },
    ],
    relatedLessonId: 'l-201',
  },
  {
    id: 'gf-h2-051',
    code: 'GF-2-051',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ hoàn tất 已经 (yǐjīng...了 - đã rồi)',
    pattern: 'Chủ ngữ + 已经 + Động từ / Tính từ + (了)',
    explanationVi:
      '已经 (đã) kết hợp cùng 了 ở cuối động từ hoặc cuối câu để khẳng định hành động hay trạng thái đã hoàn thành hoặc đạt mốc từ trước thời điểm hiện tại. Phủ định tương ứng dùng 还没(有)...呢.',
    vietnamesePitfallVi:
      'Không dịch "tôi đã ăn sáng" xong thiếu mất chữ 了 thành 我已经吃早饭; nên giữ cặp 已经...了 là 我已经吃早饭了 cho tự nhiên.',
    examples: [
      {
        hanzi: '我已经准备好了，现在可以出门了。',
        pinyin: 'Wǒ yǐjīng zhǔnbèihǎo le, xiànzài kěyǐ chūmén le.',
        vi: 'Tôi đã chuẩn bị xong hết rồi, bây giờ có thể ra khỏi nhà rồi.',
      },
      {
        hanzi: '时间已经不早了，咱们明天再讨论吧。',
        pinyin: 'Shíjiān yǐjīng bù zǎo le, zánmen míngtiān zài tǎolùn ba.',
        vi: 'Thời gian cũng đã muộn rồi, chúng ta để ngày mai bàn tiếp nhé.',
      },
    ],
    relatedLessonId: 'l-219',
  },
  {
    id: 'gf-h2-052',
    code: 'GF-2-052',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Diễn tả hành động sắp xảy ra: 快 / 快要 / 就要...了',
    pattern: 'Chủ ngữ + 快(要) + Động từ / Tính từ + 了  |  (Thời gian) + 就要 + Động từ + 了',
    explanationVi:
      'Cả 快要...了 và 就要...了 đều mang nghĩa "sắp sửa ... rồi". Tuy nhiên, nếu trong câu có nhắc tới mốc thời gian cụ thể đứng trước (như 下个月, 八点) thì bắt buộc phải dùng 就要...了, không dùng 快要...了.',
    vietnamesePitfallVi:
      'Lỗi rất hay gặp trong đề HSK 2 là đặt mốc thời gian phía trước rồi chọn nhầm 快要: phải viết 下周我们就要考试了 chứ không dùng 快要.',
    examples: [
      {
        hanzi: '天阴下来了，快要下雨了，快收衣服吧！',
        pinyin: 'Tiān yīn xiàlai le, kuàiyào xiàyǔ le, kuài shōu yīfu ba!',
        vi: 'Trời âm u rồi, sắp mưa rồi đấy, mau thu quần áo thôi!',
      },
      {
        hanzi: '下个月我姐姐就要去上海工作了。',
        pinyin: 'Xià ge yuè wǒ jiějie jiùyào qù Shànghǎi gōngzuò le.',
        vi: 'Tháng sau chị gái tôi sắp sang Thượng Hải làm việc rồi.',
      },
    ],
    relatedLessonId: 'l-211',
  },
  {
    id: 'gf-h2-053',
    code: 'GF-2-053',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Sắc thái sớm/muộn giữa phó từ 就 (sớm/dễ) và 才 (muộn/khó)',
    pattern: 'Thời gian + Chủ ngữ + 就 / 才 + Động từ',
    explanationVi:
      'Cùng đứng trước động từ sau mốc thời gian, 就 biểu thị hành động diễn ra sớm, nhanh hoặc thuận lợi hơn dự kiến (câu thường có 了). Ngược lại, 才 nhấn mạnh hành động diễn ra muộn, lâu hoặc trắc trở (không dùng kèm 了 ở cuối câu).',
    vietnamesePitfallVi:
      'Khi dùng phó từ 才 diễn đạt việc đến muộn, tuyệt đối không gắn thêm 了 ở cuối câu (sai: 他十点才来了 -> đúng: 他十点才来).',
    examples: [
      {
        hanzi: '平时我七点起床，今天六点就醒了。',
        pinyin: 'Píngshí wǒ qī diǎn qǐchuáng, jīntiān liù diǎn jiù xǐng le.',
        vi: 'Bình thường tôi 7 giờ dậy, hôm nay 6 giờ đã tỉnh rồi.',
      },
      {
        hanzi: '昨天他加班到晚上十一点才回家。',
        pinyin: 'Zuótiān tā jiābān dào wǎnshang shíyī diǎn cái huí jiā.',
        vi: 'Hôm qua anh ấy tăng ca đến 11 giờ tối mới về đến nhà.',
      },
    ],
    relatedLessonId: 'l-201',
  },
  {
    id: 'gf-h2-054',
    code: 'GF-2-054',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phân biệt tái diễn 又 (quá khứ đã lặp) và 再 (tương lai sẽ lặp)',
    pattern: 'Đã lặp lại: Chủ ngữ + 又 + Động từ + 了  |  Sẽ lặp lại: Chủ ngữ + 再 + Động từ',
    explanationVi:
      '又 (yòu) chỉ hành động hoặc tình huống đã thực sự lặp lại lần nữa ở quá khứ hoặc hiện tại. 再 (zài) dùng cho sự việc dự định lặp lại trong tương lai hoặc mang ý đề nghị thực hiện lại.',
    vietnamesePitfallVi:
      'Không dùng 又 cho lời hẹn tương lai kiểu 明天我又来 (đúng: 明天我再来); tương tự với quá khứ hôm qua hôm nay lại đến phải dùng 今天他又来了.',
    examples: [
      {
        hanzi: '今天早上怎么又下雨了？真讨厌。',
        pinyin: 'Jīntiān zǎoshang zěnme yòu xiàyǔ le? Zhēn tǎoyàn.',
        vi: 'Sao sáng nay trời lại mưa nữa rồi? Thật là chán quá.',
      },
      {
        hanzi: '刚才没听清楚，请您再说一遍好吗？',
        pinyin: 'Gāngcái méi tīng qīngchu, qǐng nín zài shuō yí biàn hǎo ma?',
        vi: 'Vừa nãy nghe chưa rõ, phiền thầy nói lại một lượt được không ạ?',
      },
    ],
    relatedLessonId: 'l-211',
  },
  {
    id: 'gf-h2-055',
    code: 'GF-2-055',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ 还 (hái - vẫn còn / thêm nữa / hơn nữa)',
    pattern: 'Chủ ngữ + 还 + (没) + Động từ  |  Chủ ngữ + 还 + Tính từ (khá/tạm ổn)',
    explanationVi:
      '还 đặt trước động từ hoặc tính từ với ba nghĩa thông dụng bậc HSK 2: trạng thái vẫn tiếp tục (还在睡), bổ sung thêm phần khác (还买了书), và sắc thái tạm ổn ở mức khá (还可以 / 还好).',
    vietnamesePitfallVi:
      'Phân biệt 还 chưa (还没来 - vẫn chưa đến) với 不 nữa (不来了 - không đến nữa); đừng nhầm dấu hiệu thời gian tiếp diễn của chữ 还.',
    examples: [
      {
        hanzi: '都八点了，小王怎么还在睡觉？',
        pinyin: 'Dōu bā diǎn le, Xiǎo Wáng zěnme hái zài shuìjiào?',
        vi: 'Đã tám giờ rồi, sao Tiểu Vương vẫn còn đang ngủ thế?',
      },
      {
        hanzi: '我买了一斤香蕉，还买了一瓶牛奶。',
        pinyin: 'Wǒ mǎi le yì jīn xiāngjiāo, hái mǎi le yì píng niúnǎi.',
        vi: 'Tôi đã mua một cân chuối, còn mua thêm một chai sữa bò.',
      },
    ],
    relatedLessonId: 'l-206',
  },
  {
    id: 'gf-h2-056',
    code: 'GF-2-056',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Phó từ khuyên ngăn mệnh lệnh 别 (bié) và 不要',
    pattern: '别 / 不要 + Động từ / Tính từ + (了)',
    explanationVi:
      '别 (bié) và 不要 dùng để khuyên nhủ, đề nghị hoặc cấm ai không làm một hành động gì ("đừng..."). Khi muốn yêu cầu chấm dứt hành động đang diễn ra, thêm 了 ở cuối câu (别说了 - Đừng nói nữa).',
    vietnamesePitfallVi:
      'Trong câu giao tiếp không dùng 不 đứng trực tiếp làm mệnh lệnh cấm đoán (sai: 你不去 chơi!); bắt buộc phải dùng 别 hoặc 不要.',
    examples: [
      {
        hanzi: '太晚了，别看手机了，早点儿睡觉吧。',
        pinyin: 'Tài wǎn le, bié kàn shǒujī le, zǎodiǎnr shuìjiào ba.',
        vi: 'Muộn quá rồi, đừng xem điện thoại nữa, đi ngủ sớm đi nhé.',
      },
      {
        hanzi: '路上车很多，过马路的时候不要跑。',
        pinyin: 'Lù shang chē hěn duō, guò mǎlù de shíhou búyào pǎo.',
        vi: 'Trên đường nhiều xe cộ lắm, lúc sang đường đừng chạy nhảy.',
      },
    ],
    relatedLessonId: 'l-215',
  },
  {
    id: 'gf-h2-057',
    code: 'GF-2-057',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Cụm từ',
    title: 'Cấu trúc đánh giá tự nhiên trong khẩu ngữ: 挺 + Tính từ + 的',
    pattern: 'Chủ ngữ + 挺 + Tính từ / Động từ tâm lý + 的',
    explanationVi:
      '挺...的 (tǐng...de) tương đương nghĩa "khá là / rất ..." dùng rất phổ biến trong giao tiếp khẩu ngữ, mang sắc thái nhẹ nhàng, khen ngợi thật lòng hơn 很. Chữ 的 ở cuối giúp câu giữ cân bằng âm tiết.',
    vietnamesePitfallVi:
      'Khi đã dùng 挺 ở đầu cụm tính từ thì cuối câu nên giữ nguyên trợ từ ngữ khí 的 (挺好吃的) để câu không bị cụt lủn.',
    examples: [
      {
        hanzi: '这双运动鞋穿起来挺舒服的，价格也不贵。',
        pinyin: 'Zhè shuāng yùndòngxié chuān qǐlai tǐng shūfu de, jiàgé yě bú guì.',
        vi: 'Đôi giày thể thao này đi lên khá thoải mái, giá cả cũng không đắt.',
      },
      {
        hanzi: '我觉得今天的小组讨论挺有意思的。',
        pinyin: 'Wǒ juéde jīntiān de xiǎozǔ tǎolùn tǐng yǒuyìsi de.',
        vi: 'Tôi thấy buổi thảo luận nhóm hôm nay khá là thú vị.',
      },
    ],
    relatedLessonId: 'l-208',
  },
  {
    id: 'gf-h2-058',
    code: 'GF-2-058',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ nhấn mạnh thái độ 真 (thật) và 都...了 (đã...rồi mà)',
    pattern: '都 + Thời gian / Số lượng + 了！ (Nhấn mạnh sự đã muộn / nhiều)',
    explanationVi:
      'Ngoài nghĩa "đều", phó từ 都 còn đứng trước thời gian hoặc số lượng trong mẫu 都...了 để nhấn mạnh "đã tới mức ... rồi đấy" (thể hiện sự ngạc nhiên hay thúc giục).',
    vietnamesePitfallVi:
      'Không dịch chữ 都 trong 都十二点了 là "đều 12 giờ"; trong mẫu này nó tương đương tiếng Việt "Đã 12 giờ rồi mà...".',
    examples: [
      {
        hanzi: '都十一点半了，你怎么还没吃午饭？',
        pinyin: 'Dōu shíyī diǎn bàn le, nǐ zěnme hái méi chī wǔfàn?',
        vi: 'Đã mười một giờ rưỡi rồi, sao bạn vẫn chưa ăn cơm trưa?',
      },
      {
        hanzi: '小狗都十岁了，跑起来还是那么快。',
        pinyin: 'Xiǎogǒu dōu shí suì le, pǎo qǐlai háishì nàme kuài.',
        vi: 'Chú cún đã mười tuổi rồi mà chạy vẫn nhanh như thế.',
      },
    ],
    relatedLessonId: 'l-201',
  },
  {
    id: 'gf-h2-059',
    code: 'GF-2-059',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phó từ ước lượng cũng như xác nhận ngữ khí: 一共 và 大概',
    pattern: 'Chủ ngữ + 大概 + Số lượng / Thời gian  |  一共 + Động từ / Số lượng',
    explanationVi:
      '大概 (dàgài) diễn tả sự ước đoán tương đối chắc chắn ("khoảng chừng / đại khái"), đặt trước động từ hoặc số lượng. 一共 (yígòng) tổng kết toàn bộ số lượng, đặt trước cụm động từ hoặc số lượng.',
    vietnamesePitfallVi:
      'Đặt 大概 trước cụm danh từ số lượng (大概二十个人), không đặt cuối câu sau danh từ như tiếng Việt ("hai mươi người khoảng chừng").',
    examples: [
      {
        hanzi: '从我家到公司坐地铁大概要四十分钟。',
        pinyin: 'Cóng wǒ jiā dào gōngsī zuò dìtiě dàgài yào sìshí fēnzhōng.',
        vi: 'Từ nhà tôi đến công ty đi tàu điện ngầm mất khoảng bốn mươi phút.',
      },
      {
        hanzi: '我们班一共来了二十五位新同学。',
        pinyin: 'Wǒmen bān yígòng lái le èrshíwǔ wèi xīn tóngxué.',
        vi: 'Lớp chúng tôi tổng cộng có hai mươi lăm bạn học mới đến.',
      },
    ],
    relatedLessonId: 'l-210',
  },
  {
    id: 'gf-h2-060',
    code: 'GF-2-060',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Giới từ chỉ hướng hành động 向 (xiàng - hướng về, hỏi thăm ai)',
    pattern: 'Chủ ngữ + 向 + Đối tượng / Phương hướng + Động từ',
    explanationVi:
      '向 dẫn ra hướng vận động về mặt không gian (向前走 - đi về phía trước) hoặc đối tượng tiếp nhận hành động trừu tượng như hỏi, học hỏi, xin lỗi (向老师问好, 向朋友学习).',
    vietnamesePitfallVi:
      'Khi dùng 问 (hỏi ai đó), không ghép 向问 kiểu tiếng Việt "hỏi về phía anh ấy" mà thiếu tân ngữ; cụm đúng là 向他问路 hoặc 问他.',
    examples: [
      {
        hanzi: '前面路口向右拐，就能看到银行了。',
        pinyin: 'Qiánmiàn lùkǒu xiàng yòu guǎi, jiù néng kàndào yínháng le.',
        vi: 'Ở ngã tư phía trước rẽ về bên phải là có thể nhìn thấy ngân hàng rồi.',
      },
      {
        hanzi: '遇到不懂的问题，我经常向老师请教。',
        pinyin: 'Yùdào bù dǒng de wèntí, wǒ jīngcháng xiàng lǎoshī qǐngjiào.',
        vi: 'Gặp câu hỏi chưa hiểu, tôi thường xuyên thỉnh giáo thầy cô.',
      },
    ],
    relatedLessonId: 'l-204',
  },
  {
    id: 'gf-h2-061',
    code: 'GF-2-061',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Giới từ chỉ đối tượng thái độ 对 (duì - đối với)',
    pattern: 'Chủ ngữ + 对 + Đối tượng + Tính từ / 感兴趣 / 有帮助',
    explanationVi:
      '对 nối chủ thể với đối tượng chịu tác động hay nhận thái độ tình cảm ("tốt với", "hứng thú với", "nói với"). Cụm 对 + Đối tượng đặt trước tính từ hoặc động từ chính.',
    vietnamesePitfallVi:
      'Người Việt hay nói "Tôi rất có hứng thú đối với văn hóa Trung Quốc" theo trật tự 我感兴趣对中国文化; đúng chuẩn phải đảo lên thành 我对中国文化很感兴趣.',
    examples: [
      {
        hanzi: '多喝水、多吃水果对身体健康很有帮助。',
        pinyin: 'Duō hē shuǐ, duō chī shuǐguǒ duì shēntǐ jiànkāng hěn yǒu bāngzhù.',
        vi: 'Uống nhiều nước và ăn nhiều hoa quả rất có ích cho sức khỏe cơ thể.',
      },
      {
        hanzi: '王老师对每一位学生都非常热情。',
        pinyin: 'Wáng lǎoshī duì měi yí wèi xuésheng dōu fēicháng rèqíng.',
        vi: 'Cô Vương đối với từng bạn học sinh đều vô cùng nhiệt tình.',
      },
    ],
    relatedLessonId: 'l-215',
  },
  {
    id: 'gf-h2-062',
    code: 'GF-2-062',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Giới từ chỉ mục đích phục vụ 为 (wèi - vì / cho ai)',
    pattern: 'Chủ ngữ + 为 + Đối tượng + Động từ / Chuẩn bị / Lo lắng',
    explanationVi:
      '为 (wèi - thanh 4) biểu thị mục đích hành động là phục vụ hoặc vì lợi ích của đối tượng đứng sau nó. Khác với 给 thiên về hành động trao/làm giúp trực tiếp, 为 mang sắc thái trang trọng và lý tưởng rộng hơn.',
    vietnamesePitfallVi:
      'Không nhầm âm đọc wèi (vì, cho) với wéi (làm, trở thành) khi đứng trước danh từ chỉ người hoặc sự việc.',
    examples: [
      {
        hanzi: '爸爸每天早起为我们全家准备早饭。',
        pinyin: 'Bàba měitiān zǎoqǐ wèi wǒmen quánjiā zhǔnbèi zǎofàn.',
        vi: 'Bố mỗi ngày dậy sớm chuẩn bị bữa sáng cho cả nhà chúng tôi.',
      },
      {
        hanzi: '大家都很为明天的比赛高兴和激动。',
        pinyin: 'Dàjiā dōu hěn wèi míngtiān de bǐsài gāoxìng hé jīdòng.',
        vi: 'Mọi người đều rất vui mừng và hào hứng cho trận thi đấu ngày mai.',
      },
    ],
    relatedLessonId: 'l-206',
  },
  {
    id: 'gf-h2-063',
    code: 'GF-2-063',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Giới từ chỉ công cụ và phương tiện 用 (yòng - dùng bằng cái gì)',
    pattern: 'Chủ ngữ + 用 + Công cụ / Ngôn ngữ + Động từ + (Tân ngữ)',
    explanationVi:
      '用 đứng trước danh từ chỉ dụng cụ (bút, đũa, điện thoại) hoặc ngôn ngữ (tiếng Trung) để nêu công cụ thực hiện hành động phía sau. Toàn bộ cụm 用 + Công cụ nằm ở vị trí trạng ngữ trước động từ.',
    vietnamesePitfallVi:
      'Tiếng Việt nói "Viết chữ Hán bằng bút chì" đặt "bằng bút chì" ở cuối, còn tiếng Trung phải đưa lên trước thành 用铅笔写汉字.',
    examples: [
      {
        hanzi: '请大家用中文回答下面这三个问题。',
        pinyin: 'Qǐng dàjiā yòng Zhōngwén huídá xiàmiàn zhè sān ge wèntí.',
        vi: 'Mời mọi người dùng tiếng Trung trả lời ba câu hỏi dưới đây.',
      },
      {
        hanzi: '第一次用筷子吃面条的时候，他觉得有点儿难。',
        pinyin: 'Dì-yī cì yòng kuàizi chī miàntiáo de shíhou, tā juéde yǒudiǎnr nán.',
        vi: 'Lần đầu tiên dùng đũa ăn mì sợi, anh ấy cảm thấy hơi khó một chút.',
      },
    ],
    relatedLessonId: 'l-207',
  },
  {
    id: 'gf-h2-064',
    code: 'GF-2-064',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Cụm từ',
    title: 'Giới từ kép chỉ quãng không gian và thời gian 从...到...',
    pattern: '从 + Điểm đầu (Nơi chốn / Thời gian) + 到 + Điểm cuối + (都有 / Động từ)',
    explanationVi:
      'Cặp 从...到... đánh dấu rõ điểm xuất phát và điểm kết thúc cả về khoảng cách địa lý lẫn khung giờ giấc hoặc thứ bậc. Có thể làm trạng ngữ cho động từ hoặc làm chủ ngữ cho cả câu.',
    vietnamesePitfallVi:
      'Không chèn động từ đi giữa hai điểm mốc kiểu 从这儿去到那儿 cần thiết nếu dùng mẫu quãng đường tiêu chuẩn 从这儿到那儿 rất gần.',
    examples: [
      {
        hanzi: '从图书馆到体育馆走路只要十分钟。',
        pinyin: 'Cóng túshūguǎn dào tǐyùguǎn zǒulù zhǐ yào shí fēnzhōng.',
        vi: 'Đi bộ từ thư viện đến nhà thi đấu chỉ mất mười phút thôi.',
      },
      {
        hanzi: '这家商店从早上九点到晚上十点都开门。',
        pinyin: 'Zhè jiā shāngdiàn cóng zǎoshang jiǔ diǎn dào wǎnshang shí diǎn dōu kāimén.',
        vi: 'Cửa hàng này mở cửa từ chín giờ sáng đến mười giờ tối mỗi ngày.',
      },
    ],
    relatedLessonId: 'l-203',
  },
  {
    id: 'gf-h2-065',
    code: 'GF-2-065',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Phương vị từ làm định ngữ và cấu trúc 在...的 + Phương hướng',
    pattern: 'Danh từ + 旁边 / 前面 / 后面 / 左边 / 右边 / 里面 / 外面',
    explanationVi:
      'Phương vị từ đứng sau danh từ mốc để xác định không gian tương đối ("bên cạnh trường", "phía trước bàn"). Khi phương vị từ hai âm tiết đứng trước để bổ nghĩa cho danh từ, cần nối bằng trợ từ 的 (如 左边的房间).',
    vietnamesePitfallVi:
      'Người Việt hay nói "trước cửa hàng" theo trật tự 前面商店; trong tiếng Trung bắt buộc đảo danh từ mốc lên trước thành 商店前面.',
    examples: [
      {
        hanzi: '邮局就在银行左边，很容易找到。',
        pinyin: 'Yóujú jiù zài yínháng zuǒbiān, hěn róngyì zhǎodào.',
        vi: 'Bưu điện nằm ngay bên trái ngân hàng, rất dễ tìm thấy.',
      },
      {
        hanzi: '外面的风很大，你别站在门口了。',
        pinyin: 'Wàimiàn de fēng hěn dà, nǐ bié zhàn zài ménkǒu le.',
        vi: 'Gió bên ngoài rất lớn, bạn đừng đứng ở cửa nữa.',
      },
    ],
    relatedLessonId: 'l-204',
  },
  {
    id: 'gf-h2-066',
    code: 'GF-2-066',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu kiêm ngữ với động từ sai khiến lịch sự 请 / 让 / 叫',
    pattern: 'Chủ ngữ 1 + 请 / 让 / 叫 + Đối tượng (Kiêm ngữ) + Động từ 2',
    explanationVi:
      'Danh từ ở giữa vừa làm tân ngữ cho động từ 1 (mời, bảo, cho phép) vừa làm chủ ngữ thực hiện động từ 2 phía sau. 请 mang sắc thái mời trang trọng, 让 dùng cho cho phép/khiến ai đó làm, 叫 mang sắc thái gọi bảo thân mật.',
    vietnamesePitfallVi:
      'Khi phủ định động từ 2 hoặc cấm người nhận làm việc đó, dùng 别 hoặc 不要 đặt trước động từ 2 (让弟弟别玩手机了).',
    examples: [
      {
        hanzi: '下课以后，老师请我们去办公室喝茶。',
        pinyin: 'Xiàkè yǐhòu, lǎoshī qǐng wǒmen qù bàngōngshì hē chá.',
        vi: 'Sau giờ học, cô giáo mời chúng tôi lên văn phòng uống trà.',
      },
      {
        hanzi: '妈妈叫我买两斤鸡蛋和一袋牛奶回家。',
        pinyin: 'Māma jiào wǒ mǎi liǎng jīn jīdàn hé yí dài niúnǎi huí jiā.',
        vi: 'Mẹ bảo tôi mua hai cân trứng gà và một túi sữa về nhà.',
      },
    ],
    relatedLessonId: 'l-205',
  },
  {
    id: 'gf-h2-067',
    code: 'GF-2-067',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Câu kiêm ngữ giúp đỡ: 帮助 / 帮 + Ai đó + Làm việc gì',
    pattern: 'Chủ ngữ + 帮(助) + Đối tượng + Động từ + (Tân ngữ)',
    explanationVi:
      '帮 hoặc 帮助 dẫn ra người được hỗ trợ rồi nối trực tiếp với hành động cụ thể phía sau. Nếu hành động giúp cần đối tượng hưởng lợi ngay, 帮 cũng thường ghép chung với 给 như 帮我拿一下.',
    vietnamesePitfallVi:
      'Không dùng chữ 给 làm động từ thừa kiểu 帮助给我 làm gì; nói thẳng 帮我 tìm hoặc 帮助朋友 học tiếng Trung.',
    examples: [
      {
        hanzi: '谢谢你经常帮助我练习汉语发音。',
        pinyin: 'Xièxie nǐ jīngcháng bāngzhù wǒ liànxí Hànyǔ fāyīn.',
        vi: 'Cảm ơn bạn đã thường xuyên giúp tôi luyện phát âm tiếng Trung.',
      },
      {
        hanzi: '箱子太重了，你能帮我搬上楼吗？',
        pinyin: 'Xiāngzi tài zhòng le, nǐ néng bāng wǒ bān shàng lóu ma?',
        vi: 'Chiếc rương nặng quá, bạn có thể giúp tôi khiêng lên lầu không?',
      },
    ],
    relatedLessonId: 'l-205',
  },
  {
    id: 'gf-h2-068',
    code: 'GF-2-068',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Câu đặc biệt',
    title: 'Cấu trúc nhấn mạnh 是...的 (Nhấn mạnh thời gian, địa điểm, phương thức)',
    pattern: 'Chủ ngữ + 是 + [Thời gian / Địa điểm / Cách thức / Tác nhân] + Động từ + 的',
    explanationVi:
      'Dùng 是...的 cho hành động ĐÃ xảy ra trong quá khứ nhằm nhấn mạnh chi tiết xung quanh sự việc (khi nào, ở đâu, đi bằng gì, cùng ai). Khẳng định có thể lược bỏ chữ 是 nhưng phủ định bắt buộc dùng 不是...的.',
    vietnamesePitfallVi:
      'Khi động từ có tân ngữ danh từ (như 来中国, 买书), chữ 的 có thể đặt ở cuối câu (我坐飞机来中国的) hoặc ngay sau động từ (我是去年买的书).',
    examples: [
      {
        hanzi: '我是坐火车从北京来上海出差的。',
        pinyin: 'Wǒ shì zuò huǒchē cóng Běijīng lái Shànghǎi chūchāi de.',
        vi: 'Tôi đi tàu hỏa từ Bắc Kinh đến Thượng Hải công tác đấy.',
      },
      {
        hanzi: '这件礼物不是在商场买的，是我自己做的。',
        pinyin: 'Zhè jiàn lǐwù bú shì zài shāngchǎng mǎi de, shì wǒ zìjǐ zuò de.',
        vi: 'Món quà này không phải mua ở trung tâm thương mại đâu, là tự tay tôi làm đấy.',
      },
    ],
    relatedLessonId: 'l-202',
  },
  {
    id: 'gf-h2-069',
    code: 'GF-2-069',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Câu điều kiện giả thiết sơ cấp: 如果...就... (Nếu... thì...)',
    pattern: '如果 + (Chủ ngữ) + Vế giả thiết + (的话)，主语 + 就 + Kết quả',
    explanationVi:
      '如果 (nếu như) đặt ở đầu vế điều kiện và phối hợp với 就 (thì) ở vế kết quả (tùy ngữ cảnh vế 1 có thể kết thúc bằng 的话). Lưu ý chủ ngữ vế 2 đứng trước chữ 就.',
    vietnamesePitfallVi:
      'Người Việt hay xếp sai vị trí chữ 就 ở đầu vế hai trước chủ ngữ thành 如果明天不下雨，就我去公园; vị trí đúng phải là 我就去公园.',
    examples: [
      {
        hanzi: '如果明天下雪的话，我们就待在家里看书。',
        pinyin: 'Rúguǒ míngtiān xiàxuě dehuà, wǒmen jiù dāi zài jiālǐ kànshū.',
        vi: 'Nếu ngày mai trời có tuyết rơi thì chúng ta ở nhà đọc sách.',
      },
      {
        hanzi: '如果你有什么困难，就立刻告诉我。',
        pinyin: 'Rúguǒ nǐ yǒu shénme kùnnan, jiù lìkè gàosu wǒ.',
        vi: 'Nếu bạn gặp khó khăn gì thì hãy báo cho tôi ngay lập tức.',
      },
    ],
    relatedLessonId: 'l-218',
  },
  {
    id: 'gf-h2-070',
    code: 'GF-2-070',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Câu phức tăng tiến: 不但...而且... (Không những... mà còn...)',
    pattern: 'Chủ ngữ + 不但 + Vế 1，而且 + (也 / 还) + Vế 2',
    explanationVi:
      'Khi hai vế có CÙNG chủ ngữ, 不但 phải đứng SAU chủ ngữ. Khi hai vế có hai chủ ngữ KHÁC nhau, 不但 phải đặt TRƯỚC chủ ngữ thứ nhất để bao trùm cả hai đối tượng.',
    vietnamesePitfallVi:
      'Rất nhiều thí sinh đặt 不但 lên trước chủ ngữ dù cả câu chỉ có một chủ ngữ (sai: 不但他会说汉语，而且会写汉字 -> đúng: 他不但会说汉语，而且还会写汉字).',
    examples: [
      {
        hanzi: '这家咖啡店不但环境安静，而且服务也很好。',
        pinyin: 'Zhè jiā kāfēidiàn búdàn huánjìng ānjìng, érqiě fúwù yě hěn hǎo.',
        vi: 'Quán cà phê này không những không gian yên tĩnh mà phục vụ cũng rất tốt.',
      },
      {
        hanzi: '不但我喜欢中国历史，而且我弟弟也很感兴趣。',
        pinyin: 'Búdàn wǒ xǐhuan Zhōngguó lìshǐ, érqiě wǒ dìdi yě hěn gǎn xìngqù.',
        vi: 'Không chỉ tôi thích lịch sử Trung Quốc mà em trai tôi cũng rất hứng thú.',
      },
    ],
    relatedLessonId: 'l-218',
  },
  {
    id: 'gf-h2-071',
    code: 'GF-2-071',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Hai hành động diễn ra đồng thời: 一边...一边... (Vừa... vừa...)',
    pattern: 'Chủ ngữ + 一边 + Động từ 1，一边 + Động từ 2',
    explanationVi:
      '一边...一边... (văn khẩu ngữ có thể lược gọn còn 边...边...) diễn tả cùng một người đang làm song song hai việc tại một thời điểm (như vừa ăn vừa trò chuyện). Không dùng cho tính từ hay kết quả cố định.',
    vietnamesePitfallVi:
      'Phân biệt với 又...又...: hai hành động diễn ra song song dùng 一边...一边..., còn hai tính chất song song dùng 又...又... (又便宜又好吃).',
    examples: [
      {
        hanzi: '我们一边喝茶，一边聊聊近来的工作吧。',
        pinyin: 'Wǒmen yìbiān hē chá, yìbiān liáoliao jìnlái de gōngzuò ba.',
        vi: 'Chúng ta vừa uống trà vừa trò chuyện về công việc gần đây đi.',
      },
      {
        hanzi: '弟弟喜欢一边听音乐，一边写作业。',
        pinyin: 'Dìdi xǐhuan yìbiān tīng yīnyuè, yìbiān xiě zuòyè.',
        vi: 'Em trai thích vừa nghe nhạc vừa làm bài tập.',
      },
    ],
    relatedLessonId: 'l-216',
  },
  {
    id: 'gf-h2-072',
    code: 'GF-2-072',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Trình tự thực hiện từng bước: 先...再 / 然后... (Trước tiên... sau đó...)',
    pattern: '先 + Hành động 1，再 / 然后 + Hành động 2，(最后 + Hành động 3)',
    explanationVi:
      '先 (trước tiên) mở đầu chuỗi động tác cần làm trước, kế tiếp dùng 再 (cho kế hoạch tương lai hoặc mệnh lệnh) hoặc 然后 (dùng được cho cả quá khứ kể lại và tương lai) để nối hành động theo sau.',
    vietnamesePitfallVi:
      'Khi kể lại chuyện đã qua hôm qua, dùng 然后 để nối (昨天我先去买菜，然后回家做饭), không dùng 再 vì 再 chỉ việc chưa xảy ra.',
    examples: [
      {
        hanzi: '你先洗洗手，然后再过来吃水果吧。',
        pinyin: 'Nǐ xiān xǐxi shǒu, ránhòu zài guòlai chī shuǐguǒ ba.',
        vi: 'Bạn rửa tay trước đi rồi sau đó lại đây ăn hoa quả nhé.',
      },
      {
        hanzi: '我们打算先坐飞机去西安，再去成都看大熊猫。',
        pinyin: 'Wǒmen dǎsuàn xiān zuò fēijī qù Xī’ān, zài qù Chéngdū kàn dàxióngmāo.',
        vi: 'Chúng tôi dự định trước tiên bay đến Tây An, sau đó đi Thành Đô xem gấu trúc.',
      },
    ],
    relatedLessonId: 'l-202',
  },
  {
    id: 'gf-h2-073',
    code: 'GF-2-073',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Phản xạ hoặc sự việc liên tiếp ngay lập tức: 一...就... (Hễ... là...)',
    pattern: 'Chủ ngữ + 一 + Động từ 1，(Chủ ngữ 2) + 就 + Động từ 2',
    explanationVi:
      'Cặp 一...就... diễn tả hai nghĩa chính: (1) hễ hành động 1 vừa dứt là hành động 2 lập tức xảy ra ngay sau đó; (2) hễ gặp điều kiện 1 là kéo theo hệ quả quen thuộc 2 ("hễ uống cà phê là mất ngủ").',
    vietnamesePitfallVi:
      'Chủ ngữ của vế 2 nếu có mặt luôn đứng trước chữ 就; nếu động từ 1 là một cụm hành động ngắn không cần tách cả câu quá dài trước chữ 一.',
    examples: [
      {
        hanzi: '他一回到家就开始做晚饭。',
        pinyin: 'Tā yì huí dào jiā jiù kāishǐ zuò wǎnfàn.',
        vi: 'Anh ấy vừa về đến nhà là bắt đầu nấu bữa tối ngay.',
      },
      {
        hanzi: '我一喝冰水，嗓子就不太舒服。',
        pinyin: 'Wǒ yì hē bīngshuǐ, sǎngzi jiù bú tài shūfu.',
        vi: 'Tôi hễ uống nước đá là cổ họng lại thấy hơi khó chịu ngay.',
      },
    ],
    relatedLessonId: 'l-218',
  },
  {
    id: 'gf-h2-074',
    code: 'GF-2-074',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Phân biệt từ nối lựa chọn 还是 (câu hỏi) và 或者 (câu trần thuật)',
    pattern: 'Nghi vấn: A + 还是 + B？  |  Trần thuật: A + 或者 + B',
    explanationVi:
      'Cả hai đều có nghĩa "hoặc / hay là", nhưng 还是 bắt buộc dùng trong câu hỏi lựa chọn (kể cả câu hỏi gián tiếp đi sau 问, 知道), còn 或者 dùng trong câu trần thuật nêu các khả năng mở.',
    vietnamesePitfallVi:
      'Không dịch "Bạn uống trà hay cà phê?" thành 你喝茶或者咖啡吗？; trong câu hỏi trực tiếp bỏ 吗 và dùng 还是 thành 你喝茶还是咖啡？.',
    examples: [
      {
        hanzi: '上午你打算坐地铁去，还是打车去？',
        pinyin: 'Shàngwǔ nǐ dǎsuàn zuò dìtiě qù, háishì dǎchē qù?',
        vi: 'Buổi sáng bạn định đi bằng tàu điện ngầm hay đi taxi?',
      },
      {
        hanzi: '周末我通常打扫房间，或者去书店看书。',
        pinyin: 'Zhōumò wǒ tōngcháng dǎsǎo fángjiān, huòzhě qù shūdiàn kànshū.',
        vi: 'Cuối tuần tôi thường dọn dẹp phòng hoặc đi hiệu sách đọc sách.',
      },
    ],
    relatedLessonId: 'l-205',
  },
  {
    id: 'gf-h2-075',
    code: 'GF-2-075',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Câu phức',
    title: 'Lựa chọn giới hạn trong hai khả năng: 不是...就是... (Không... thì là...)',
    pattern: 'Chủ ngữ + 不是 + A，就是 + B',
    explanationVi:
      'Mẫu 不是...就是... cho biết trong hai khả năng hoặc hai hành động thường xuyên chỉ rơi vào một trong hai chứ không có lựa chọn thứ ba.',
    vietnamesePitfallVi:
      'Phân biệt kỹ cấu trúc này với 不是...而是... (ở cấp cao hơn mang nghĩa phủ nhận vế trước để khẳng định vế sau); 不是...就是... là luân phiên chọn một trong hai.',
    examples: [
      {
        hanzi: '最近每天不是刮风，就是下雨，真冷啊。',
        pinyin: 'Zuìjìn měitiān bú shì guāfēng, jiùshì xiàyǔ, zhēn lěng a.',
        vi: 'Dạo này ngày nào không gió to thì cũng mưa, lạnh thật đấy.',
      },
      {
        hanzi: '王经理现在不在办公室，不是开会了，就是出去了。',
        pinyin: 'Wáng jīnglǐ xiànzài bú zài bàngōngshì, bú shì kāihuì le, jiùshì chūqù le.',
        vi: 'Giám đốc Vương giờ không ở văn phòng, không họp hành thì cũng đi ra ngoài rồi.',
      },
    ],
    relatedLessonId: 'l-218',
  },
  {
    id: 'gf-h2-076',
    code: 'GF-2-076',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Động từ xu hướng cơ bản làm bổ ngữ đơn giản (进来 / 出去 / 回家来)',
    pattern: 'Chủ ngữ + Động từ + 来 (hướng về người nói) / 去 (ra xa người nói)',
    explanationVi:
      'Đặt 来 hoặc 去 sau các động từ chuyển động như 进, 出, 上, 下, 回, 过, 起 để xác định phương hướng so với vị trí người nói. Nếu có tân ngữ chỉ địa điểm, tân ngữ phải đứng trước 来/去 (如 进教室去, 回北京来).',
    vietnamesePitfallVi:
      'Tân ngữ chỉ nơi chốn KHÔNG được đứng sau 来/去 (sai: 回来北京 -> đúng: 回北京来 hoặc 回北京去 tùy chỗ người nói đứng).',
    examples: [
      {
        hanzi: '外面有点儿冷，大家快进屋里来吧。',
        pinyin: 'Wàimiàn yǒudiǎnr lěng, dàjiā kuài jìn wū lǐ lái ba.',
        vi: 'Bên ngoài hơi lạnh đấy, mọi người mau vào trong nhà đi nào.',
      },
      {
        hanzi: '爸爸刚从超市买菜回来了。',
        pinyin: 'Bàba gāng cóng chāoshì mǎi cài huílai le.',
        vi: 'Bố vừa mới đi chợ siêu thị mua thức ăn về rồi.',
      },
    ],
    relatedLessonId: 'l-204',
  },
  {
    id: 'gf-h2-077',
    code: 'GF-2-077',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Thứ tự và cách hỏi câu hỏi có từ nghi vấn (多 + Tính từ: Bao lâu / Bao xa)',
    pattern: '多 + 高 / 大 / 长 / 远 / 重 / 久？',
    explanationVi:
      'Đặt phó từ nghi vấn 多 (duō) trước các tính từ mang nghĩa tích cực như 大 (to/tuổi), 高 (cao), 远 (xa), 长 (dài), 久 (lâu) để hỏi mức độ kích thước, thời gian hay khoảng cách.',
    vietnamesePitfallVi:
      'Không hỏi tuổi hoặc khoảng cách bằng các tính từ chiều âm như 多矮 (thấp bao nhiêu) hay 多近 (gần bao nhiêu); luôn dùng chiều dương 多高, 多远, 多大.',
    examples: [
      {
        hanzi: '请问，从学校到火车站有多远？',
        pinyin: 'Qǐngwèn, cóng xuéxiào dào huǒchēzhàn yǒu duō yuǎn?',
        vi: 'Xin hỏi, từ trường học đến ga tàu hỏa bao xa ạ?',
      },
      {
        hanzi: '你在越南生活了多久了？',
        pinyin: 'Nǐ zài Yuènán shēnghuó le duō jiǔ le?',
        vi: 'Bạn đã sinh sống ở Việt Nam được bao lâu rồi?',
      },
    ],
    relatedLessonId: 'l-203',
  },
  {
    id: 'gf-h2-078',
    code: 'GF-2-078',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Từ chỉ thứ tự 第 (dì - thứ nhất, thứ hai) và số thứ tự ngày/lớp',
    pattern: '第 + Số từ + (Lượng từ) + Danh từ',
    explanationVi:
      'Thêm tiền tố 第 (dì) trước số từ để tạo số thứ tự ("lần thứ hai", "người đầu tiên"). Với các từ quen thuộc như thứ hai tháng hoặc tầng một (一楼) hay năm nhất (一年级), người Trung Quốc thường lược bỏ chữ 第.',
    vietnamesePitfallVi:
      'Không đặt 第 sau danh từ hoặc quên lượng từ khi nói "quyển sách thứ ba" (sai: 第三书 -> đúng: 第三本书).',
    examples: [
      {
        hanzi: '这是我第一次用汉语写这么长的文章。',
        pinyin: 'Zhè shì wǒ dì-yī cì yòng Hànyǔ xiě zhème cháng de wénzhāng.',
        vi: 'Đây là lần đầu tiên tôi viết một bài văn dài như thế bằng tiếng Trung.',
      },
      {
        hanzi: '在这次比赛中，我们班得了第二名。',
        pinyin: 'Zài zhè cì bǐsài zhōng, wǒmen bān dé le dì-èr míng.',
        vi: 'Trong cuộc thi lần này, lớp chúng tôi đã giành được giải nhì.',
      },
    ],
    relatedLessonId: 'l-220',
  },
  {
    id: 'gf-h2-079',
    code: 'GF-2-079',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Lượng từ quy ước cấp HSK 2: 件, 张, 条, 辆, 斤, 块, 双',
    pattern: 'Số từ + 件 (áo/việc) / 张 (bàn/vé/ảnh) / 条 (quần/cá/đường) / 辆 (xe)',
    explanationVi:
      'Mỗi nhóm danh từ đi kèm một lượng từ đặc trưng theo hình dáng: bề mặt phẳng mỏng dùng 张, vật dài uốn lượn dùng 条, xe có bánh dùng 辆, đồ có đôi cặp dùng 双.',
    vietnamesePitfallVi:
      'Người Việt hay lạm dụng 个 thay hết lượng từ (如 一个衣服, 一个鱼); chuẩn HSK 2 phải dùng đúng 一件衣服, 一条鱼, 一张票.',
    examples: [
      {
        hanzi: '我买了一张去北京的高铁票和两条新裤子。',
        pinyin: 'Wǒ mǎi le yì zhāng qù Běijīng de gāotiě piào hé liǎng tiáo xīn kùzi.',
        vi: 'Tôi đã mua một tấm vé tàu cao tốc đi Bắc Kinh và hai chiếc quần mới.',
      },
      {
        hanzi: '门口停着一辆红色的公共汽车。',
        pinyin: 'Ménkǒu tíngzhe yí liàng hóngsè de gōnggòng qìchē.',
        vi: 'Ngoài cổng đang đỗ một chiếc xe buýt màu đỏ.',
      },
    ],
    relatedLessonId: 'l-209',
  },
  {
    id: 'gf-h2-080',
    code: 'GF-2-080',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Từ loại',
    title: 'Động từ năng nguyện biểu thị điều kiện và quy tắc: 可以 vs 能 vs 应该',
    pattern: 'Chủ ngữ + 可以 / 能 / 应该 + Động từ + Tân ngữ',
    explanationVi:
      '可以 xin phép lịch sự hoặc cho phép hợp lệ; phủ định mạnh cấm đoán dùng 不能 (không được phép), còn 不可以 mang sắc thái từ chối nhẹ nhàng. 应该 (nên) đưa ra lời khuyên hợp lý hoặc trách nhiệm.',
    vietnamesePitfallVi:
      'Khi từ chối phép lịch sự "Ở đây không được hút thuốc", dùng 这里不能抽烟 chứ hiếm khi nói không tự nhiên là 这里不可以.',
    examples: [
      {
        hanzi: '图书馆里应该保持安静，不能大声说话。',
        pinyin: 'Túshūguǎn lǐ yīnggāi bǎochí ānjìng, bù néng dàshēng shuōhuà.',
        vi: 'Trong thư viện nên giữ yên lặng, không được nói chuyện to tiếng.',
      },
      {
        hanzi: '你感冒还没好，可以多休息两天。',
        pinyin: 'Nǐ gǎnmào hái méi hǎo, kěyǐ duō xiūxi liǎng tiān.',
        vi: 'Bạn bị cảm vẫn chưa khỏi hẳn, có thể nghỉ ngơi thêm hai ngày.',
      },
    ],
    relatedLessonId: 'l-214',
  },
  {
    id: 'gf-h2-081',
    code: 'GF-2-081',
    level: 2,
    examSystem: 'hsk_3_0',
    category: 'Ngữ khí & Nghi vấn',
    title: 'Cách dùng 从...到... kết hợp biểu đạt phần trăm và ngữ khí câu hỏi 得...吗',
    pattern: 'A + 觉得 / 希望 + [Cụm câu làm tân ngữ]  |  Số + % (百分之 + Số)',
    explanationVi:
      'Khi các động từ tri giác hoặc ý muốn như 觉得, 希望, 知道, 发现 mang một mệnh đề làm tân ngữ, cả mệnh đề đó giữ nguyên trật tự Chủ ngữ + Vị ngữ nối thẳng sau động từ mà không cần từ nối "rằng" như tiếng Việt.',
    vietnamesePitfallVi:
      'Tiếng Việt nói "Tôi nghĩ RẰNG hôm nay trời mưa", người học dễ chèn chữ 是 thừa (我觉得是今天下雨); chỉ cần ghép thẳng 我觉得今天会下雨.',
    examples: [
      {
        hanzi: '我希望下个月能和朋友一起去旅游。',
        pinyin: 'Wǒ xīwàng xià ge yuè néng gēn péngyou yìqǐ qù lǚyóu.',
        vi: 'Tôi hy vọng tháng sau có thể cùng bạn đi du lịch.',
      },
      {
        hanzi: '老师发现今年大家汉语说得比去年好了。',
        pinyin: 'Lǎoshī fāxiàn jīnnián dàjiā Hànyǔ shuō de bǐ qùnián hǎo le.',
        vi: 'Cô giáo phát hiện năm nay mọi người nói tiếng Trung tốt hơn năm ngoái rồi.',
      },
    ],
    relatedLessonId: 'l-220',
  },
];
