/**
 * =========================================================================
 * HANZIGO — GÓI MỞ RỘNG NGỮ PHÁP HSK 7–9 CHUẨN GF 0025-2021 (PHẦN A — 44 ĐIỂM)
 * =========================================================================
 * Mở rộng cấu trúc diễn ngôn, liên từ học thuật, giới từ chính luận và
 * phó từ văn ngôn trình độ C1–C2 (mã GF-79-061 đến GF-79-104).
 * Không trùng với các cấu trúc lõi HSK 7–9.
 * =========================================================================
 */

export const HSK79_GRAMMAR_EXPANSION_PART_A = [
  {
    id: 'gf-h79-061',
    code: 'GF-79-061',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Liên từ học thuật',
    title: 'Chuyển ý nhượng bộ trang trọng với 尽管如此……依然……',
    pattern: 'Mệnh đề / Đoạn văn nêu trở ngại。尽管如此，Chủ ngữ + 依然 + Vị ngữ',
    explanationVi:
      '尽管如此 nghĩa là "mặc dù như vậy", đứng đầu câu hoặc đoạn sau để thừa nhận trọn vẹn tình huống bất lợi đã nêu ở trước; kết hợp với phó từ 依然 ("vẫn như trước") để nhấn mạnh sự kiên định, tính bền vững của kết quả hoặc lập trường trong văn nghị luận và báo cáo nghiên cứu.',
    vietnamesePitfallVi:
      'Người Việt hay lặp lại cả hai vế kiểu 尽管如此，但是依然…; trong văn viết học thuật chuẩn, sau 尽管如此 nên dùng trực tiếp 依然 hoặc 仍然, hạn chế ghép thêm 但是 khiến câu bị nặng và trùng nghĩa.',
    examples: [
      {
        hanzi: '过去五年间全球供应链屡次遭遇冲击。尽管如此，该地区的制造业出口依然保持了稳健增长。',
        pinyin: 'Guòqù wǔ nián jiān quánqiú gōngyìngliàn lǚcì zāoyù chōngjī. Jǐnguǎn rúcǐ, gāi dìqū de zhìzàoyè chūkǒu yīrán bǎochí le wěnjiàn zēngzhǎng.',
        vi: 'Trong năm năm qua, chuỗi cung ứng toàn cầu nhiều lần gặp biến động mạnh. Mặc dù vậy, xuất khẩu ngành sản xuất của khu vực này vẫn duy trì mức tăng trưởng ổn định.',
      },
      {
        hanzi: '这项实验前期耗时远超预期，经费也几度紧张。尽管如此，研究团队依然按计划完成了全部数据分析。',
        pinyin: 'Zhè xiàng shíyàn qiánqī hàoshí yuǎn chāo yùqī, jīngfèi yě jǐdù jǐnzhāng. Jǐnguǎn rúcǐ, yánjiū tuánduì yīrán àn jìhuà wánchéng le quánbù shùjù fēnxī.',
        vi: 'Giai đoạn đầu của thí nghiệm này tốn thời gian vượt xa dự kiến, kinh phí cũng nhiều lần eo hẹp. Dù vậy, nhóm nghiên cứu vẫn hoàn tất toàn bộ khâu phân tích dữ liệu theo đúng kế hoạch.',
      },
    ],
    relatedLessonId: 'hsk79-121',
  },
  {
    id: 'gf-h79-062',
    code: 'GF-79-062',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cấu trúc đối ngẫu',
    title: 'Nhượng bộ giả định cực hạn với 哪怕……亦……',
    pattern: '哪怕 + Điều kiện giả định cực đoan，Chủ ngữ + 亦 + Vị ngữ',
    explanationVi:
      '哪怕 đưa ra tình huống giả định khó khăn hoặc cực đoan nhất ("cho dù, dẫu rằng"), phối hợp với phó từ văn ngôn 亦 (tương đương 也 nhưng trang trọng, cô đọng hơn) để khẳng định kết luận ở vế sau hoàn toàn không thay đổi.',
    vietnamesePitfallVi:
      'Tránh trộn lẫn sắc thái khẩu ngữ trong cùng một vế kiểu 哪怕……亦得…… rồi đi kèm từ quá suồng sã; 亦 phù hợp nhất khi kết hợp với từ ngữ hai âm tiết mang sắc thái viết như 难以, 不容, 绝不, 难以动摇.',
    examples: [
      {
        hanzi: '在核心技术受制于人的情况下，哪怕短期内利润有所下滑，企业亦须持续加大基础研发投入。',
        pinyin: 'Zài héxīn jìshù shòuzhìyúrén de qíngkuàng xià, nǎpà duǎnqī nèi lìrùn yǒusuǒ xiàhuá, qǐyè yì xū chíxù jiādà jīchǔ yánfā tóurù.',
        vi: 'Trong bối cảnh công nghệ lõi còn phụ thuộc vào bên ngoài, cho dù lợi nhuận ngắn hạn có phần sụt giảm, doanh nghiệp vẫn phải tiếp tục gia tăng đầu tư cho nghiên cứu và phát triển nền tảng.',
      },
      {
        hanzi: '法治社会强调程序正义，哪怕案件事实看似清晰，审判机关亦不可省略法定举证环节。',
        pinyin: 'Fǎzhì shèhuì qiángdiào chéngxù zhèngyì, nǎpà ànjiàn shìshí kànsì qīngxī, shěnpàn jīguān yì bùkě shěnglüè fǎdìng jǔzhèng huánjié.',
        vi: 'Xã hội pháp quyền đề cao công lý thủ tục, cho dù tình tiết vụ án trông có vẻ rõ ràng, cơ quan xét xử cũng không thể lược bỏ khâu đưa ra chứng cứ theo quy định pháp luật.',
      },
    ],
    relatedLessonId: 'hsk79-121',
  },
  {
    id: 'gf-h79-063',
    code: 'GF-79-063',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Liên từ học thuật',
    title: 'Giả thiết trang trọng dẫn ra hệ quả tự nhiên với 假使……便……',
    pattern: '假使 + Mệnh đề giả thiết，(Chủ ngữ) + 便 + Kết quả',
    explanationVi:
      '假使 là liên từ giả thiết mang sắc thái văn viết ("giả sử, nếu như"), thường dùng trong lập luận phản chứng hoặc phân tích kịch bản. Vế sau dùng phó từ 便 (trang trọng hơn 就) để nối liền với hệ quả tất yếu nếu giả thiết ấy xảy ra.',
    vietnamesePitfallVi:
      'Nếu chủ ngữ hai vế khác nhau, bắt buộc đặt chủ ngữ vế sau trước 便 (ví dụ 假使政策滞后，市场便会出现紊乱), không đặt sau 便. Ngoài ra đừng nhầm 假使 với 即使 (nhượng bộ).',
    examples: [
      {
        hanzi: '假使地方财政长期过度依赖土地出让收入，一旦市场周期逆转，公共服务供给便会陷入困境。',
        pinyin: 'Jiǎshǐ dìfāng cáizhèng chángqī guòdù yīlài tǔdì chūràng shōurù, yídàn shìchǎng zhōuqī nìzhuǎn, gōnggòng fúwù gōngjǐ biàn huì xiànrù kùnjìng.',
        vi: 'Giả sử tài chính địa phương phụ thuộc quá mức vào nguồn thu từ chuyển nhượng quyền sử dụng đất trong thời gian dài, hễ chu kỳ thị trường đảo chiều thì việc cung ứng dịch vụ công sẽ rơi vào thế khó.',
      },
      {
        hanzi: '假使我们在文献综述阶段忽略了早期田野调查记录，后续理论建构便容易失去现实依托。',
        pinyin: 'Jiǎshǐ wǒmen zài wénxiàn zōngshù jiēduàn hūlüè le zǎoqī tiányě diàochá jìlù, hòuxù lǐlùn jiàngòu biàn róngyì shīqù xiànshí yītuō.',
        vi: 'Giả sử ở giai đoạn tổng quan tài liệu chúng ta bỏ sót các ghi chép khảo sát điền dã thời kỳ đầu, việc xây dựng lý thuyết về sau sẽ dễ mất đi chỗ dựa thực tiễn.',
      },
    ],
    relatedLessonId: 'hsk79-122',
  },
  {
    id: 'gf-h79-064',
    code: 'GF-79-064',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cấu trúc đối ngẫu',
    title: 'Giả thiết cảnh báo kết cục tất yếu với 如若……必将……',
    pattern: '如若 + Tình huống giả định，Chủ ngữ + 必将 + Động từ / Cụm động từ',
    explanationVi:
      '如若 là liên từ điều kiện đậm sắc thái chính luận và văn bản chỉ đạo ("nếu như"). Khi ghép với phó từ 必将 ("ắt sẽ, nhất định sẽ"), toàn câu mang giọng điệu trang nghiêm, nhấn mạnh dự báo mạnh mẽ về hậu quả hoặc thành quả không thể tránh khỏi.',
    vietnamesePitfallVi:
      '必将 luôn hướng về tương lai nên không đi cùng trợ từ hoàn thành 了; nếu muốn nói về hệ quả chắc chắn trong quá khứ thì phải đổi sang 必然 hoặc 势必.',
    examples: [
      {
        hanzi: '如若各方在气候谈判中继续固守短期本位利益，全球减排目标必将难以如期兑现。',
        pinyin: 'Rúruò gèfāng zài qìhòu tánpàn zhōng jìxù gùshǒu duǎnqī běnwèi lìyì, quánqiú jiǎnpái mùbiāo bìjiāng nányǐ rúqī duìxiàn.',
        vi: 'Nếu như các bên tiếp tục khăng khăng bảo vệ lợi ích cục bộ ngắn hạn trong đàm phán khí hậu, mục tiêu cắt giảm phát thải toàn cầu ắt sẽ khó lòng thực hiện đúng hạn.',
      },
      {
        hanzi: '如若制度改革能够与人才培养机制协同推进，区域创新生态必将迎来质的跃升。',
        pinyin: 'Rúruò zhìdù gǎigé nénggòu yǔ réncái péiyǎng jīzhì xiétóng tuījìn, qūyù chuàngxīn shēngtài bìjiāng yínglái zhì de yuèshēng.',
        vi: 'Nếu như cải cách thể chế có thể tiến hành đồng bộ với cơ chế bồi dưỡng nhân tài, hệ sinh thái đổi mới sáng tạo của khu vực nhất định sẽ đón nhận bước nhảy vọt về chất.',
      },
    ],
    relatedLessonId: 'hsk79-122',
  },
  {
    id: 'gf-h79-065',
    code: 'GF-79-065',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Phó từ văn ngôn',
    title: 'Giả thiết kết hợp phản vấn sắc bén với 倘使……莫非……',
    pattern: '倘使 + Mệnh đề giả định，(Chủ ngữ) + 莫非 + Câu hỏi tu từ？',
    explanationVi:
      '倘使 mở ra một giả thiết để lập luận ("nếu như, giả sử"). Kết hợp với phó từ phản vấn văn ngôn 莫非 ("lẽ nào, chả lẽ") nhằm bác bỏ ngầm một quan điểm phi lý hoặc chất vấn đối phương bằng sức thuyết phục tu từ cao.',
    vietnamesePitfallVi:
      'Tránh dịch cơ học 莫非 thành "không phải" bình thường; nó luôn mang sắc thái hoài nghi xen lẫn phản bác, thường đứng cuối với dấu chấm hỏi và hay đi cùng 要……不成 hoặc 就……了吗.',
    examples: [
      {
        hanzi: '倘使连最基本的统计口径都无法统一，我们莫非要凭主观臆断去评估改革成效吗？',
        pinyin: 'Tǎngshǐ lián zuì jīběn de tǒngjì kǒujìng dōu wúfǎ tǒngyī, wǒmen mòfēi yào píng zhǔguān yìduàn qù pínggū gǎigé chéngxiào ma?',
        vi: 'Giả sử ngay cả tiêu chuẩn thống kê cơ bản nhất cũng không thể thống nhất, lẽ nào chúng ta phải dựa vào phỏng đoán chủ quan để đánh giá hiệu quả cải cách sao?',
      },
      {
        hanzi: '倘使算法推荐长期把受众困在同类信息之中，社会公共讨论莫非只剩下回声与对立？',
        pinyin: 'Tǎngshǐ suànfǎ tuījiàn chángqī bǎ shòuzhòng kùn zài tónglèi xìnxī zhīzhōng, shèhuì gōnggòng tǎolùn mòfēi zhǐ shèngxià huíshēng yǔ duìlì?',
        vi: 'Nếu như thuật toán đề xuất cứ giam giữ công chúng trong cùng một loại thông tin lâu dài, lẽ nào thảo luận công cộng trong xã hội chỉ còn lại tiếng vọng lặp lại và sự đối lập?',
      },
    ],
    relatedLessonId: 'hsk79-123',
  },
  {
    id: 'gf-h79-066',
    code: 'GF-79-066',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Liên từ học thuật',
    title: 'Diễn đạt nỗi lo dẫn đến hậu quả ngoài ý muốn với 唯恐……以致……',
    pattern: 'Chủ ngữ + 唯恐 + Điều lo ngại，以致 + Kết quả tiêu cực',
    explanationVi:
      '唯恐 nghĩa là "chỉ e rằng, nơm nớp lo sợ" (cao cấp và giàu tính tự sự/bình luận hơn 害怕). Khi phối hợp với liên từ kết quả 以致 ("đến nỗi mà"), cấu trúc chỉ rõ chính sự dè chừng thái quá hoặc sai lệch vì lo sợ đã kéo theo hậu quả bất lợi ở vế sau.',
    vietnamesePitfallVi:
      'Phân biệt kỹ 以致 (chỉ hậu quả không mong muốn, tiêu cực) với 以至 (chỉ mức độ mở rộng về phạm vi, số lượng hoặc thời gian). Không dùng 以致 cho kết quả tích cực.',
    examples: [
      {
        hanzi: '部分基层干部唯恐承担试错责任，在推进新政时层层加码审核，以致项目落地周期被严重拉长。',
        pinyin: 'Bùfèn jīcéng gànbù wéikǒng chéngdān shìcuò zérèn, zài tuījìn xīnzhèng shí céngcéng jiāmǎ shěnhé, yǐzhì xiàngmù luòdì zhōuqī bèi yánzhòng lācháng.',
        vi: 'Một bộ phận cán bộ cơ sở chỉ e phải gánh trách nhiệm khi thử nghiệm sai sót nên cứ siết thêm khâu thẩm duyệt ở từng cấp khi triển khai chính sách mới, đến nỗi chu kỳ đưa dự án vào thực tế bị kéo dài nghiêm trọng.',
      },
      {
        hanzi: '初稿修订时他唯恐遗漏任何细节，将大量次要史料一并塞入正文，以致核心论点反被淹没。',
        pinyin: 'Chūgǎo xiūdìng shí tā wéikǒng yílòu rènhé xìjié, jiāng dàliàng cìyào shǐliào yíbìng sāirù zhèngwén, yǐzhì héxīn lùndiǎn fǎn bèi yānmò.',
        vi: 'Khi chỉnh sửa bản thảo đầu, anh ấy chỉ sợ bỏ sót bất kỳ chi tiết nào nên nhét hàng loạt tư liệu lịch sử thứ yếu vào chính văn, đến nỗi luận điểm cốt lõi trái lại bị nhấn chìm.',
      },
    ],
    relatedLessonId: 'hsk79-123',
  },
  {
    id: 'gf-h79-067',
    code: 'GF-79-067',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Liên từ học thuật',
    title: 'Phòng ngừa rủi ro chủ động với 生怕……免得……',
    pattern: 'Chủ ngữ + 生怕 + Nguy cơ，(biện pháp phòng ngừa)，免得 + Tình huống xấu',
    explanationVi:
      '生怕 biểu thị tâm lý e ngại sát thực ("chỉ sợ rằng"); khi kết nối với 免得 ("để khỏi, tránh cho"), câu vừa làm rõ động cơ phòng vệ của chủ thể vừa nêu rõ hậu quả muốn ngăn chặn. Trong văn viết báo chí và phê bình, mẫu này tạo nhịp liên kết tâm lý — hành vi rất chặt chẽ.',
    vietnamesePitfallVi:
      'Sau 免得 là tình huống tiêu cực muốn tránh, tuyệt đối không thêm 不 vào trước điều mình không muốn xảy ra (nói 免得引发误解, không nói 免得不引发误解).',
    examples: [
      {
        hanzi: '起草合同条款时法务部门生怕表述留有歧义，反复核对了多处界定，免得日后履约产生纠纷。',
        pinyin: 'Qǐcǎo hétong tiáokuǎn shí fǎwù bùmén shēngpà biǎoshù liú yǒu qíyì, fǎnfù héduì le duō chù jièdìng, miǎnde rìhòu lǚyuē chǎnshēng jiūfēn.',
        vi: 'Khi soạn thảo điều khoản hợp đồng, bộ phận pháp chế chỉ sợ cách diễn đạt còn kẽ hở đa nghĩa nên đã đối chiếu nhiều lần các định nghĩa, tránh cho về sau nảy sinh tranh chấp khi thực hiện.',
      },
      {
        hanzi: '她在公开演讲中生怕引用数据不够严谨，特意附上原始出处，免得被同行质疑论证依据。',
        pinyin: 'Tā zài gōngkāi yǎnjiǎng zhōng shēngpà yǐnyòng shùjù búgòu yánjǐn, tèyì fùshàng yuánshǐ chūchù, miǎnde bèi tóngháng zhìyí lùnzhèng yījù.',
        vi: 'Trong bài diễn thuyết công khai, cô ấy chỉ e dữ liệu trích dẫn chưa đủ chặt chẽ nên đã cố ý đính kèm nguồn gốc ban đầu để khỏi bị đồng nghiệp chất vấn về căn cứ lập luận.',
      },
    ],
    relatedLessonId: 'hsk79-124',
  },
  {
    id: 'gf-h79-068',
    code: 'GF-79-068',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cấu trúc đối ngẫu',
    title: 'Lựa chọn ưu tiên giữa hai phương án bất lợi với 与其……宁可……',
    pattern: '与其 + Phương án bị bác bỏ，宁可 + Phương án được chọn (dù có đánh đổi)',
    explanationVi:
      'Mẫu câu so sánh lựa chọn nhấn mạnh thái độ dứt khoát: sau 与其 nêu phương án tệ hơn hoặc không chấp nhận được, sau 宁可 nêu phương án tuy có tổn thất nhất định nhưng vẫn đáng chọn hơn về mặt nguyên tắc hoặc dài hạn.',
    vietnamesePitfallVi:
      'Đảo ngược hai vế sẽ làm sai hoàn toàn ý nghĩa lựa chọn; hãy nhớ nguyên tắc: 与其 đi với thứ "bỏ", 宁可 đi với thứ "chọn" (dù phải chịu thiệt trước mắt).',
    examples: [
      {
        hanzi: '与其在低附加值赛道上陷入无休止的价格战，企业宁可暂缓扩产，集中资源打磨差异化产品。',
        pinyin: 'Yǔqí zài dī fùjiāzhí sàidào shàng xiànrù wú xiūzhǐ de jiàgézhàn, qǐyè nìngkě zànhuǎn kuòchǎn, jízhōng zīyuán dǎmó chāyìhuà chǎnpǐn.',
        vi: 'Thay vì sa vào cuộc chiến giá cả không hồi kết trên phân khúc giá trị gia tăng thấp, doanh nghiệp thà tạm hoãn mở rộng sản xuất để tập trung nguồn lực trau chuốt sản phẩm khác biệt.',
      },
      {
        hanzi: '学者在撰写专著时，与其仓促拼凑观点以求早日出版，宁可多花两年沉潜史料、反复打磨论证。',
        pinyin: 'Xuézhě zài zhuànxiě zhuānzhù shí, yǔqí cāngcù pīncòu guāndiǎn yǐ qiú zǎorì chūbǎn, nìngkě duō huā liǎng nián chénqián shǐliào, fǎnfù dǎmó lùnzhèng.',
        vi: 'Khi viết chuyên khảo, học giả thà bỏ thêm hai năm đào sâu tư liệu lịch sử và trau chuốt lập luận còn hơn vội vàng chắp vá quan điểm để mong sớm xuất bản.',
      },
    ],
    relatedLessonId: 'hsk79-124',
  },
  {
    id: 'gf-h79-069',
    code: 'GF-79-069',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cấu trúc đối ngẫu',
    title: 'Khẳng định lập trường cứng rắn với 宁可……亦不……',
    pattern: 'Chủ ngữ + 宁可 + Sự đánh đổi chấp nhận được，亦不 + Hành vi tuyệt đối từ chối',
    explanationVi:
      'Đây là biến thể trang trọng và giàu khí phách hơn của 宁可……也不……. Việc thay 也 bằng phó từ văn ngôn 亦 nâng cao sắc thái chính luận, diễn đạt quyết tâm giữ vững ranh giới đạo đức, học thuật hoặc pháp lý bất chấp cái giá phải trả.',
    vietnamesePitfallVi:
      'Sau 亦不 thường là động từ chỉ hành vi bị lên án hoặc đi ngược nguyên tắc; không nên ghép với cụm khẩu ngữ quá nhẹ như 亦不去玩 khiến giọng văn bị lệch thanh điệu tu từ.',
    examples: [
      {
        hanzi: '在数据隐私保护问题上，平台宁可牺牲部分精准营销效率，亦不应越过用户知情同意的底线。',
        pinyin: 'Zài shùjù yǐnsī bǎohù wèntí shàng, píngtái nìngkě xīshēng bùfèn jīngzhǔn yíngxiāo xiàolǜ, yì bù yīng yuèguò yònghù zhīqíng tóngyì de dǐxiàn.',
        vi: 'Trong vấn đề bảo vệ quyền riêng tư dữ liệu, nền tảng thà hy sinh một phần hiệu suất tiếp thị chính xác chứ tuyệt đối không được vượt qua giới hạn đồng thuận dựa trên sự nắm rõ thông tin của người dùng.',
      },
      {
        hanzi: '一位坚守操守的评论家，宁可承受来自既得利益群体的批评，亦不愿为失实报道背书。',
        pinyin: 'Yí wèi jiānshǒu cāoshǒu de pínglùnjiā, nìngkě chéngshòu láizì jìdé lìyì qúntǐ de pīpíng, yì bú yuàn wèi shīshí bàodào bèishū.',
        vi: 'Một nhà bình luận giữ vững liêm chính thà chịu sự chỉ trích từ nhóm lợi ích cố hữu chứ không bao giờ chịu bảo chứng cho những bản tin sai sự thật.',
      },
    ],
    relatedLessonId: 'hsk79-125',
  },
  {
    id: 'gf-h79-070',
    code: 'GF-79-070',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Liên từ học thuật',
    title: 'Đề xuất giải pháp mềm mỏng dựa trên thực tế với 既然如此……不妨……',
    pattern: '……(tình huống đã xác định)。既然如此，Chủ ngữ + 不妨 + Đề xuất',
    explanationVi:
      '既然如此 ("đã như vậy rồi") thừa nhận thực trạng khách quan đã ngã ngũ ở câu trước; nối với phó từ 不妨 ("chi bằng cứ, có thể thử") để đưa ra gợi ý mang tính xây dựng, uyển chuyển nhưng hợp lý mà không áp đặt.',
    vietnamesePitfallVi:
      '不妨 mang nghĩa "thử làm xem, không hại gì" nên chỉ dùng cho câu đề nghị tích cực, ôn hòa; không dùng khi ra mệnh lệnh nghiêm ngặt hay cảnh báo khẩn cấp.',
    examples: [
      {
        hanzi: '现有评估体系已难以反映跨学科研究的真实贡献。既然如此，高校不妨先行试点同行代表作评议制度。',
        pinyin: 'Xiànyǒu pínggū tǐxì yǐ nányǐ fǎnyìng kuà xuékē yánjiū de zhēnshí gòngxiàn. Jìrán rúcǐ, gāoxiào bùfáng xiānxíng shìdiǎn tóngháng dàibiǎozuò píngyì zhìdù.',
        vi: 'Hệ thống đánh giá hiện hành đã khó phản ánh đóng góp thực sự của nghiên cứu liên ngành. Đã như vậy, các trường đại học chi bằng triển khai thí điểm cơ chế bình duyệt tác phẩm tiêu biểu bởi giới đồng nghiệp.',
      },
      {
        hanzi: '双方在核心条款上的分歧短期内难以弥合。既然如此，不妨先就共识部分签署阶段性备忘录。',
        pinyin: 'Shuāngfāng zài héxīn tiáokuǎn shàng de fēnqí duǎnqī nèi nányǐ míhé. Jìrán rúcǐ, bùfáng xiān jiù gòngshí bùfèn qiānshǔ jiēduànxìng bèiwànglù.',
        vi: 'Bất đồng giữa hai bên ở các điều khoản cốt lõi khó có thể khép lại trong ngắn hạn. Đã thế thì có thể ký trước biên bản ghi nhớ theo giai đoạn đối với những phần đã đạt đồng thuận.',
      },
    ],
    relatedLessonId: 'hsk79-125',
  },
  {
    id: 'gf-h79-071',
    code: 'GF-79-071',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Phó từ văn ngôn',
    title: 'Rút ra nhận định từ luận cứ vừa nêu với 由此观之……',
    pattern: '……(dẫn chứng/phân tích)。由此观之，Nhận định tổng kết',
    explanationVi:
      '由此观之 ("nhìn từ đó mà xét, xét theo đây") là ngữ thức chuyển đoạn cổ điển được bảo lưu rộng rãi trong tiểu luận, bài báo học thuật và bình luận xã hội. Nó đóng vai trò chiếc cầu nối logic giữa dữ kiện vừa trình bày và kết luận khái quát của tác giả.',
    vietnamesePitfallVi:
      'Tránh đặt 由此观之 ở ngay đầu bài viết khi chưa có luận cứ nào trước đó; 之 ở đây là đại từ chỉ chính phần phân tích vừa rồi.',
    examples: [
      {
        hanzi: '近十年间，中小城市在数字政务与医疗互联方面的满意度显著攀升。由此观之，公共服务均等化正取得实质性进展。',
        pinyin: 'Jìn shí nián jiān, zhōngxiǎo chéngshì zài shùzì zhèngwù yǔ yīliáo hùlián fāngmiàn de mǎnyìdù xiǎnzhù pānshēng. Yóucǐ guānzhī, gōnggòng fúwù jūnděnghuà zhèng qǔdé shízhìxìng jìnzhǎn.',
        vi: 'Trong mười năm gần đây, mức độ hài lòng ở các thành phố vừa và nhỏ về hành chính số và kết nối y tế tăng lên rõ rệt. Nhìn từ đó có thể thấy việc bình đẳng hóa dịch vụ công đang đạt được tiến triển thực chất.',
      },
      {
        hanzi: '即便处于经济下行周期，高研发密度企业的专利产出依然逆势增长。由此观之，内生创新力才是抵御风险的关键护城河。',
        pinyin: 'Jíbiàn chǔyú jīngjì xiàxíng zhōuqī, gāo yánfā mìdù qǐyè de zhuānlì chǎnchū yīrán nìshì zēngzhǎng. Yóucǐ guānzhī, nèishēng chuàngxīnlì cái shì dǐyù fēngxiǎn de guānjiàn hùchénghé.',
        vi: 'Ngay cả khi bước vào chu kỳ kinh tế đi xuống, số lượng bằng sáng chế của các doanh nghiệp có mật độ nghiên cứu phát triển cao vẫn tăng ngược xu hướng. Xét từ góc độ đó, năng lực đổi mới nội sinh mới là hào lũy then chốt chống đỡ rủi ro.',
      },
    ],
    relatedLessonId: 'hsk79-126',
  },
  {
    id: 'gf-h79-072',
    code: 'GF-79-072',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Liên từ học thuật',
    title: 'Khép lại lập luận toàn diện với 综上所述……',
    pattern: '综上所述，Kết luận tổng quát của toàn bài / toàn đoạn',
    explanationVi:
      '综上所述 ("tổng hợp những điều đã trình bày ở trên") là cụm từ mở đoạn kết kinh điển trong luận văn, báo cáo chính sách và bài phát biểu chính thức, báo hiệu người viết sắp đúc rút luận điểm trung tâm sau khi đã triển khai nhiều góc độ phân tích.',
    vietnamesePitfallVi:
      'Không lạm dụng 综上所述 sau mỗi một câu ngắn hoặc hai ý rời rạc; cụm từ này chỉ nên xuất hiện khi phía trước đã có ít nhất một chuỗi lập luận hoặc các mặt phân tích tương đối đầy đủ.',
    examples: [
      {
        hanzi: '综上所述，人口老龄化既带来劳动力结构收缩的挑战，也孕育着银发经济与健康科技的新机遇。',
        pinyin: 'Zōngshàng suǒshù, rénkǒu lǎolínghuà jì dàilái láodònglì jiégòu shōusuō de tiǎozhàn, yě yùnyù zhe yínfà jīngjì yǔ jiànkāng kējì de xīn jīyù.',
        vi: 'Tóm lại những điều đã trình bày ở trên, già hóa dân số vừa mang lại thách thức thu hẹp cơ cấu lao động, vừa ươm mầm cơ hội mới cho kinh tế tóc bạc và công nghệ y tế.',
      },
      {
        hanzi: '综上所述，要提升国际传播效能，必须在内容精准度、叙事共情力以及渠道多元性三方面协同发力。',
        pinyin: 'Zōngshàng suǒshù, yào tíshēng guójì chuánbō xiàonéng, bìxū zài nèiróng jīngzhǔndù, xùshì gòngqínglì yǐjí qúdào duōyuánxìng sān fāngmiàn xiétóng fālì.',
        vi: 'Tổng hợp những điều nêu trên, để nâng cao hiệu quả truyền thông quốc tế, cần phối hợp đồng bộ lực lượng trên ba phương diện: độ chuẩn xác của nội dung, khả năng khơi gợi đồng cảm trong cách kể chuyện và tính đa dạng của kênh truyền tải.',
      },
    ],
    relatedLessonId: 'hsk79-126',
  },
  {
    id: 'gf-h79-073',
    code: 'GF-79-073',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Liên từ học thuật',
    title: 'Chỉ ra bản chất sâu xa cuối cùng với 归根到底……',
    pattern: '……(phân tích biểu hiện)，归根到底，(là do / nằm ở) + Bản chất cốt lõi',
    explanationVi:
      '归根到底 (gần nghĩa với 归根结底) nghĩa là "xét cho đến tận cùng, quy về bản chất". Cụm từ giúp gạt bỏ các lớp hiện tượng bề mặt để chỉ thẳng nguyên nhân gốc rễ hoặc nhân tố quyết định phía sau một vấn đề phức tạp.',
    vietnamesePitfallVi:
      'Sau 归根到底 thường đi kèm cấu trúc phán đoán hoặc quy kết rõ ràng như 还是在于……, 取决于……, 是……的问题; tránh dùng nó như từ nối thời gian kiểu "cuối cùng thì".',
    examples: [
      {
        hanzi: '城市交通拥堵表面上是道路供给不足，归根到底却反映出职住分离与公共交通吸引力的结构性失衡。',
        pinyin: 'Chéngshì jiāotōng yōngdǔ biǎomiàn shàng shì dàolù gōngjǐ bùzú, guīgēn dàodǐ què fǎnyìng chū zhí zhù fēnlí yǔ gōnggòng jiāotōng xīyǐnlì de jiégòuxìng shīhéng.',
        vi: 'Ùn tắc giao thông đô thị bề ngoài là do thiếu hạ tầng đường sá, nhưng xét cho đến cùng lại phản ánh sự mất cân đối mang tính cơ cấu giữa việc tách rời nơi ở — nơi làm việc và sức hút của giao thông công cộng.',
      },
      {
        hanzi: '一项公共政策能否行稳致远，归根到底取决于它是否回应了多数民众最关切的现实诉求。',
        pinyin: 'Yí xiàng gōnggòng zhèngcè néngfǒu xíng wěn zhì yuǎn, guīgēn dàodǐ qǔjué yú tā shìfǒu huíyìng le duōshù mínzhòng zuì guānqiè de xiànshí sùqiú.',
        vi: 'Một chính sách công có thể đi vững và đi xa hay không, xét đến cùng phụ thuộc vào việc nó có đáp ứng được nguyện vọng thiết thực mà đa số người dân quan tâm nhất hay không.',
      },
    ],
    relatedLessonId: 'hsk79-127',
  },
  {
    id: 'gf-h79-074',
    code: 'GF-79-074',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cú pháp chuyên sâu',
    title: 'Phân biệt sắc thái tổng kết 总的来说 và 概而言之',
    pattern: '总的来说，…… / 概而言之，……',
    explanationVi:
      'Cả hai đều có nghĩa "nói chung lại, khái quát lại", song 总的来说 mang phong cách thuyết minh trung tính, phổ thông và xuất hiện được cả trong văn nói trang trọng; còn 概而言之 cô đọng, giàu chất văn ngôn, thường dùng trong tiểu luận hàn lâm hoặc bài điểm bình tinh gọn.',
    vietnamesePitfallVi:
      'Đừng chèn 概而言之 vào hội thoại đời thường vì sẽ nghe gượng gạo; ngược lại, trong bài luận học thuật cấp C2 có thể dùng luân phiên nhưng ưu tiên 概而言之 để tạo độ súc tích.',
    examples: [
      {
        hanzi: '总的来说，过去一年的货币政策兼顾了流动性充裕与物价基本稳定两大目标。',
        pinyin: 'Zǒng de lái shuō, guòqù yì nián de huòbì zhèngcè jiāngù le liúdòngxìng chōngyù yǔ wùjià jīběn wěndìng liǎng dà mùbiāo.',
        vi: 'Nói chung lại, chính sách tiền tệ trong năm qua đã dung hòa cả hai mục tiêu lớn là thanh khoản dồi dào và ổn định cơ bản mặt bằng giá cả.',
      },
      {
        hanzi: '概而言之，这一学派的核心主张在于重新界定个体自由与社会契约之间的张力。',
        pinyin: 'Gài ér yán zhī, zhè yì xuépài de héxīn zhǔzhāng zàiyú chóngxīn jièdìng gètǐ zìyóu yǔ shèhuì qìyuē zhījiān de zhānglì.',
        vi: 'Khái quát lại, chủ trương cốt lõi của trường phái này nằm ở việc xác định lại sức căng giữa tự do cá nhân và khế ước xã hội.',
      },
    ],
    relatedLessonId: 'hsk79-127',
  },
  {
    id: 'gf-h79-075',
    code: 'GF-79-075',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Phó từ văn ngôn',
    title: 'Điều tiết mức độ triển khai ý với 详而言之 / 简言之',
    pattern: '详而言之，…… / 简言之，……',
    explanationVi:
      'Đây là cặp ngữ thức điều hướng mật độ thông tin: 详而言之 ("nói chi tiết hơn") dùng khi tác giả sắp bung rộng luận điểm thành nhiều khía cạnh cụ thể; 简言之 ("nói ngắn gọn lại") dùng khi thu gọn một chuỗi giải thích dài thành một câu sắc bén.',
    vietnamesePitfallVi:
      'Cả hai đều là quán ngữ văn viết nên theo sau bắt buộc có dấu phẩy và một nhận định tương ứng với độ dài đã báo hiệu (sau 简言之 không nên viết lại một đoạn lê thê).',
    examples: [
      {
        hanzi: '数字化转型并非单纯购置软件系统。详而言之，它涵盖组织架构重组、业务流程再造以及员工数字素养重塑三个层面。',
        pinyin: 'Shùzìhuà zhuǎnxíng bìngfēi dānchún gòuzhì ruǎnjiàn xìtǒng. Xiáng ér yán zhī, tā hángài zǔzhī jiàgòu chóngzǔ, yèwù liúchéng zàizào yǐjí yuángōng shùzì sùyǎng chóngsù sān gè céngmiàn.',
        vi: 'Chuyển đổi số không phải chỉ đơn thuần là mua sắm hệ thống phần mềm. Nói cụ thể hơn, nó bao trùm ba tầng nấc: tái cơ cấu tổ chức, thiết kế lại quy trình nghiệp vụ và bồi đắp lại năng lực số cho nhân sự.',
      },
      {
        hanzi: '经过长达六个月的跨部门磋商，各方终于就数据跨境流通的安全边界达成共识。简言之，合规前提下的有序流动已成为新原则。',
        pinyin: 'Jīngguò chángdá liù gè yuè de kuà bùmén cuōshāng, gèfāng zhōngyú jiù shùjù kuàjìng liútōng de ānquán biānjiè dáchéng gòngshí. Jiǎn yán zhī, héguī qiántí xià de yǒuxù liúdòng yǐ chéngwéi xīn yuánzé.',
        vi: 'Sau sáu tháng tham vấn liên ngành, các bên cuối cùng đã đạt được đồng thuận về ranh giới an toàn cho việc lưu chuyển dữ liệu xuyên biên giới. Nói ngắn gọn lại, lưu thông có trật tự trên tiền đề tuân thủ quy định đã trở thành nguyên tắc mới.',
      },
    ],
    relatedLessonId: 'hsk79-128',
  },
  {
    id: 'gf-h79-076',
    code: 'GF-79-076',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cú pháp chuyên sâu',
    title: 'Diễn giải lại luận điểm với 换句话说 và 质言之',
    pattern: '……，换句话说，…… / ……，质言之，……',
    explanationVi:
      '换句话说 ("nói cách khác") giúp diễn đạt lại một ý khó hiểu theo lối gần gũi hơn; trong khi 质言之 ("nói thẳng về bản chất") là ngữ thức học thuật cao cấp mang sắc thái cắt bỏ lớp vỏ hoa mỹ để chạm thẳng vào thực chất.',
    vietnamesePitfallVi:
      'Khi dùng 质言之, vế sau phải thực sự sắc gọn và đi thẳng vào lõi vấn đề, chứ không chỉ thay từ đồng nghĩa thuần túy như cách dùng phổ biến của 换句话说.',
    examples: [
      {
        hanzi: '该模型的泛化能力在样本外测试中显著下降，换句话说，它过度拟合了训练集中的偶然噪声。',
        pinyin: 'Gāi móxíng de fànhuà nénglì zài yàngběn wài cèshì zhōng xiǎnzhù xiàjiàng, huàn jù huà shuō, tā guòdù nǐhé le xùnliànjí zhōng de ǒurán zàoshēng.',
        vi: 'Khả năng tổng quát hóa của mô hình này sụt giảm rõ rệt khi kiểm thử ngoài mẫu; nói cách khác, nó đã khớp quá mức với nhiễu ngẫu nhiên trong tập huấn luyện.',
      },
      {
        hanzi: '所谓“柔性拖延”看似给了各方缓冲余地，质言之，往往是以牺牲决策效率为代价来回避实质矛盾。',
        pinyin: 'Suǒwèi "róuxìng tuōyán" kànsì gěi le gèfāng huǎnchōng yúdì, zhì yán zhī, wǎngwǎng shì yǐ xīshēng juécè xiàolǜ wéi dàijià lái huíbì shízhì máodùn.',
        vi: 'Cái gọi là "trì hoãn mềm dẻo" trông như tạo khoảng đệm cho các bên, nhưng nói thẳng ra bản chất thì thường là lấy việc hy sinh hiệu quả quyết sách làm cái giá để né tránh mâu thuẫn thực chất.',
      },
    ],
    relatedLessonId: 'hsk79-128',
  },
  {
    id: 'gf-h79-077',
    code: 'GF-79-077',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Phó từ văn ngôn',
    title: 'Định nghĩa tương đương súc tích với 亦即……',
    pattern: 'Khái niệm / Mệnh đề A，亦即 + Khái niệm / Mệnh đề giải thích B',
    explanationVi:
      '亦即 ("tức là, hay nói chính xác là") tương đương 也就是说 nhưng gọn gàng và trang trọng hơn hẳn, thường dùng trong định nghĩa học thuật, văn bản pháp quy hoặc trích dẫn giải thích trực tiếp ngay trong cùng một câu.',
    vietnamesePitfallVi:
      'Tránh viết trùng kiểu 亦即是…… hoặc 亦即就是…… (thực tế 亦即 đã hàm chứa nghĩa tương đương "tức là"), theo sau chỉ cần đưa trực tiếp cụm định nghĩa hoặc mệnh đề giải thích.',
    examples: [
      {
        hanzi: '可持续发展的核心理念在于代际公平，亦即满足当代需求的同时不损害后代人满足其需求的能力。',
        pinyin: 'Kě chíxù fāzhǎn de héxīn lǐniàn zàiyú dàijì gōngpíng, yìjí mǎnzú dāngdài xūqiú de tóngshí bù sǔnhài hòudàirén mǎnzú qí xūqiú de nénglì.',
        vi: 'Tư tưởng cốt lõi của phát triển bền vững nằm ở công bằng liên thế hệ, tức là đáp ứng nhu cầu của thế hệ hiện tại đồng thời không làm tổn hại năng lực đáp ứng nhu cầu của các thế hệ mai sau.',
      },
      {
        hanzi: '本报告采用实质重于形式原则，亦即依据交易的经济实质而非单纯法律外观进行会计确认。',
        pinyin: 'Běn bàogào cǎiyòng shízhì zhòng yú xíngshì yuánzé, yìjí yījù jiāoyì de jīngjì shízhì érfēi dānchún fǎlǜ wàiguān jìnxíng kuàijì quèrèn.',
        vi: 'Báo cáo này áp dụng nguyên tắc bản chất quan trọng hơn hình thức, tức là ghi nhận kế toán căn cứ vào bản chất kinh tế của giao dịch chứ không chỉ dựa vào hình thức pháp lý bề ngoài.',
      },
    ],
    relatedLessonId: 'hsk79-129',
  },
  {
    id: 'gf-h79-078',
    code: 'GF-79-078',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Liên từ học thuật',
    title: 'Đẩy sâu lập luận thêm một tầng nấc với 进而言之……',
    pattern: '……(tầng lập luận 1)。进而言之，(tầng lập luận sâu hơn)',
    explanationVi:
      '进而言之 ("tiến thêm một bước mà nói") dùng khi muốn nâng cấp luận điểm từ hiện tượng bề nổi sang hệ lụy sâu sắc hơn, hoặc từ phạm vi cục bộ sang ý nghĩa vĩ mô mang tính quy luật.',
    vietnamesePitfallVi:
      'Không dùng 进而言之 để bổ sung một ví dụ ngang hàng (khi đó nên dùng 此外 hoặc 再者); ý sau 进而言之 phải mang chiều sâu hoặc mức độ khái quát cao hơn ý trước.',
    examples: [
      {
        hanzi: '绿色金融能够引导资本流向低碳产业。进而言之，它正在重塑全球资产定价逻辑与长期风险评估框架。',
        pinyin: 'Lǜsè jīnróng nénggòu yǐndǎo zīběn liúxiàng dītàn chǎnyè. Jìn ér yán zhī, tā zhèngzài chóngsù quánqiú zīchǎn dìngjià luójí yǔ chángqī fēngxiǎn pínggū kuàngjià.',
        vi: 'Tài chính xanh có thể định hướng dòng vốn chảy vào ngành công nghiệp phát thải thấp. Tiến thêm một bước mà nói, nó đang định hình lại logic định giá tài sản toàn cầu và khung đánh giá rủi ro dài hạn.',
      },
      {
        hanzi: '语言规范化有助于降低社会沟通成本。进而言之，它维系着文化记忆的连续性与公共知识体系的清晰边界。',
        pinyin: 'Yǔyán guīfànhuà yǒuzhù yú jiàngdī shèhuì gōutōng chéngběn. Jìn ér yán zhī, tā wéixì zhe wénhuà jìyì de liánxùxìng yǔ gōnggòng zhīshi tǐxì de qīngxī biānjiè.',
        vi: 'Chuẩn hóa ngôn ngữ góp phần giảm chi phí giao tiếp xã hội. Xét sâu hơn nữa, nó duy trì tính liên tục của ký ức văn hóa và ranh giới rõ ràng cho hệ thống tri thức công cộng.',
      },
    ],
    relatedLessonId: 'hsk79-129',
  },
  {
    id: 'gf-h79-079',
    code: 'GF-79-079',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Liên từ học thuật',
    title: 'Nhượng bộ chiến lược để củng cố luận điểm với 退一步讲……',
    pattern: '退一步讲，即使 / 就算 + Giả thiết nhượng bộ，(Chủ ngữ) + 也……',
    explanationVi:
      '退一步讲 ("lùi một bước mà nói") là thủ pháp phản biện linh hoạt: người viết chủ động chấp nhận tạm thời giả thiết có lợi cho phía đối lập, sau đó chứng minh ngay cả trong kịch bản đó thì kết luận của mình vẫn đứng vững.',
    vietnamesePitfallVi:
      'Sau 退一步讲 nhất thiết phải có mệnh đề kéo theo bác bỏ hoặc giữ vững lập trường (thường dùng 也, 仍然, 依然), tránh bỏ lửng khiến người đọc hiểu nhầm rằng bạn đã đồng tình hoàn toàn với đối phương.',
    examples: [
      {
        hanzi: '这项新技术的商业化前景仍存争议。退一步讲，即便短期内难以实现大规模盈利，其衍生的专利储备也具备长期战略价值。',
        pinyin: 'Zhè xiàng xīn jìshù de shāngyèhuà qiánjǐng réng cún zhēngyì. Tuì yíbù jiǎng, jíbiàn duǎnqī nèi nányǐ shíxiàn dà guīmó yínglì, qí yǎnshēng de zhuānlì chǔbèi yě jùbèi chángqī zhànlüè jiàzhí.',
        vi: 'Triển vọng thương mại hóa của công nghệ mới này vẫn còn gây tranh cãi. Lùi một bước mà nói, cho dù trong ngắn hạn khó có thể đạt lợi nhuận quy mô lớn, kho bằng sáng chế phái sinh từ nó vẫn có giá trị chiến lược dài hạn.',
      },
      {
        hanzi: '退一步讲，就算此次调研样本量尚不足以支撑全国性推论，其揭示的局部痛点也值得决策层高度重视。',
        pinyin: 'Tuì yíbù jiǎng, jiùsuàn cǐcì diàoyán yàngběnliàng shàng bùzú yǐ zhīchēng quánguóxìng tuīlùn, qí jiēshì de júbù tòngdiǎn yě zhídé juécècéng gāodù zhòngshì.',
        vi: 'Lùi một bước mà xét, giả sử quy mô mẫu khảo sát lần này chưa đủ để suy rộng ra phạm vi cả nước, những điểm nghẽn cục bộ mà nó phơi bày cũng rất đáng để tầng lớp hoạch định chính sách lưu tâm cao độ.',
      },
    ],
    relatedLessonId: 'hsk79-130',
  },
  {
    id: 'gf-h79-080',
    code: 'GF-79-080',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Phó từ văn ngôn',
    title: 'Khẳng định tính hiển nhiên tuyệt đối với 毋庸置疑……',
    pattern: '毋庸置疑，Mệnh đề khẳng định / ……是毋庸置疑的',
    explanationVi:
      '毋庸置疑 nghĩa là "không cần phải nghi ngờ gì nữa" (毋庸: không cần; 置疑: đặt nghi vấn). Thường đứng đầu câu làm thành phần chêm xen hoặc đứng sau 是 để làm vị ngữ nhấn mạnh mức độ chắc chắn cao của một nhận định thực tế.',
    vietnamesePitfallVi:
      'Người Việt hay viết nhầm 毋庸 (wúyōng) thành 无用 (vô dụng) do đồng âm gần; cũng không nên dùng cụm này cho các giả thuyết còn đang tranh luận chưa có bằng chứng.',
    examples: [
      {
        hanzi: '毋庸置疑，教育公平是阻断贫困代际传递、提升社会流动性的根本途径。',
        pinyin: 'Wúyōng zhìyí, jiàoyù gōngpíng shì zǔduàn pínkùn dàijì chuándì, tíshēng shèhuì liúdòngxìng de gēnběn tújìng.',
        vi: 'Không còn nghi ngờ gì nữa, công bằng giáo dục là con đường căn bản để cắt đứt vòng truyền đời của đói nghèo và nâng cao tính dịch chuyển xã hội.',
      },
      {
        hanzi: '跨国企业在推动技术标准互认方面所发挥的桥梁作用，在过去二十年间是毋庸置疑的。',
        pinyin: 'Kuàguó qǐyè zài tuīdòng jìshù biāozhǔn hùrèn fāngmiàn suǒ fāhuī de qiáoliáng zuòyòng, zài guòqù èrshí nián jiān shì wúyōng zhìyí de.',
        vi: 'Vai trò cầu nối mà các doanh nghiệp đa quốc gia phát huy trong việc thúc đẩy công nhận lẫn nhau về tiêu chuẩn kỹ thuật suốt hai mươi năm qua là điều không thể nghi ngờ.',
      },
    ],
    relatedLessonId: 'hsk79-130',
  },
  {
    id: 'gf-h79-081',
    code: 'GF-79-081',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Phó từ văn ngôn',
    title: 'Thẳng thắn thừa nhận mặt hạn chế với 毋庸讳言……',
    pattern: '毋庸讳言，Mệnh đề nêu thẳng thực trạng nhạy cảm / hạn chế',
    explanationVi:
      '毋庸讳言 ("không cần phải né tránh mà nói thẳng") mở đầu câu khi tác giả chuẩn bị thừa nhận một khuyết điểm, nghịch lý hoặc vấn đề tế nhị một cách khách quan, trung thực và dũng cảm trong bài phân tích.',
    vietnamesePitfallVi:
      'Khác với 毋庸置疑 (khẳng định sự thật hiển nhiên nói chung), 毋庸讳言 hầu như luôn đi trước thông tin bất lợi, thiếu sót hoặc nhạy cảm mà người ta thường ngại nhắc tới.',
    examples: [
      {
        hanzi: '毋庸讳言，快速城镇化在释放巨大经济红利的同时，也加剧了部分大城市的生态承载压力。',
        pinyin: 'Wúyōng huìyán, kuàisù chéngzhènhuà zài shìfàng jùdà jīngjì hónglì de tóngshí, yě jiājù le bùfèn dà chéngshì de shēngtài chéngzài yālì.',
        vi: 'Không cần phải né tránh, đô thị hóa nhanh chóng tuy giải phóng nguồn lợi kinh tế khổng lồ nhưng cũng làm gia tăng áp lực chịu tải sinh thái ở một số đô thị lớn.',
      },
      {
        hanzi: '毋庸讳言，当前学术评价机制仍存在重数量轻质量的倾向，亟待通过制度改革予以纠偏。',
        pinyin: 'Wúyōng huìyán, dāngqián xuéshù píngjià jīzhì réng cúnzài zhòng shùliàng qīng zhìliàng de qīngxiàng, jídài tōngguò zhìdù gǎigé yǔyǐ jiūpiān.',
        vi: 'Phải thẳng thắn thừa nhận rằng cơ chế đánh giá học thuật hiện nay vẫn tồn tại khuynh hướng trọng số lượng nhẹ chất lượng, rất cần được uốn nắn thông qua cải cách thể chế.',
      },
    ],
    relatedLessonId: 'hsk79-131',
  },
  {
    id: 'gf-h79-082',
    code: 'GF-79-082',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cú pháp chuyên sâu',
    title: 'Phân biệt sắc thái biểu cảm giữa 显而易见 và 昭然若揭',
    pattern: '显而易见，…… / (âm mưu / bản chất xấu) + 昭然若揭',
    explanationVi:
      '显而易见 là thành ngữ trung tính ("rõ ràng dễ thấy"), dùng được cho mọi sự thật khách quan hoặc quy luật logic. Trong khi đó 昭然若揭 mang sắc thái phê phán, tố cáo mạnh mẽ ("phơi bày rành rành như vén màn"), chỉ dùng khi chỉ trích bản chất xấu, động cơ vụ lợi hay hành vi gian dối bị lộ rõ.',
    vietnamesePitfallVi:
      'Tuyệt đối không dùng 昭然若揭 cho thành tựu tốt đẹp hay sự kiện trung tính (sai: 他的善意昭然若揭); nó là thành ngữ mang hàm ý tiêu cực.',
    examples: [
      {
        hanzi: '显而易见，将清洁能源纳入电网调度体系需要配套推进储能设施建设与跨省输电改造。',
        pinyin: 'Xiǎn\'ér yìjiàn, jiāng qīngjié néngyuán nàrù diànwǎng diàodù tǐxì xūyào pèitào tuījìn chǔnéng shèshī jiànshè yǔ kuàshěng shūdiàn gǎizào.',
        vi: 'Rõ ràng dễ thấy rằng việc đưa năng lượng sạch vào hệ thống điều độ lưới điện cần đồng bộ thúc đẩy xây dựng cơ sở lưu trữ năng lượng và cải tạo truyền tải điện liên tỉnh.',
      },
      {
        hanzi: '在连续披露的多份内部邮件面前，该机构操纵评级结果以牟取暴利的企图已昭然若揭。',
        pinyin: 'Zài liánxù pīlù de duō fèn nèibù yóujiàn miànqián, gāi jīgòu cāozòng píngjí jiéguǒ yǐ móuqǔ bàolì de qǐtú yǐ zhāorán ruò jiē.',
        vi: 'Trước hàng loạt thư điện tử nội bộ liên tiếp bị tiết lộ, mưu đồ thao túng kết quả xếp hạng để trục lợi phi pháp của tổ chức này đã phơi bày rành rành.',
      },
    ],
    relatedLessonId: 'hsk79-131',
  },
  {
    id: 'gf-h79-083',
    code: 'GF-79-083',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cú pháp chuyên sâu',
    title: 'Nhấn mạnh thành tựu hay thực tế ai cũng chứng kiến với 有目共睹……',
    pattern: '……(sự thật / thành quả)，这是有目共睹的 / 有目共睹，……',
    explanationVi:
      '有目共睹 nghĩa đen là "có mắt cùng nhìn thấy", nhấn mạnh một thành quả, sự chuyển biến hay thực trạng rõ rệt đến mức công chúng rộng rãi đều công nhận. Trong văn chính luận và ngoại giao, cụm từ này tạo cảm giác khách quan nhờ viện dẫn sự chứng kiến chung của xã hội.',
    vietnamesePitfallVi:
      'Không dùng 有目共睹 để nói về sự việc chỉ có một vài người biết hoặc còn nằm trong phạm vi suy đoán nội bộ.',
    examples: [
      {
        hanzi: '该流域生态修复工程启动十年来，水质改善与生物多样性恢复的成效有目共睹。',
        pinyin: 'Gāi liúyù shēngtài xiūfù gōngchéng qǐdòng shí nián lái, shuǐzhì gǎishàn yǔ shēngwù duōyàngxìng huīfù de chéngxiào yǒumù gòngdǔ.',
        vi: 'Mười năm kể từ khi dự án phục hồi sinh thái lưu vực này khởi động, hiệu quả cải thiện chất lượng nước và khôi phục đa dạng sinh học là điều mọi người đều tận mắt chứng kiến.',
      },
      {
        hanzi: '双方在人文交流与青年学者互访领域取得的积极进展有目共睹，为后续深化合作奠定了民意基础。',
        pinyin: 'Shuāngfāng zài rénwén jiāoliú yǔ qīngnián xuézhě hùfǎng lǐngyù qǔdé de jījí jìnzhǎn yǒumù gòngdǔ, wèi hòuxù shēnhuà hézuò diàndìng le mínyì jīchǔ.',
        vi: 'Những bước tiến tích cực mà hai bên đạt được trong lĩnh vực giao lưu nhân văn và trao đổi học giả trẻ ai nấy đều thấy rõ, đặt nền tảng dư luận cho việc làm sâu sắc thêm hợp tác về sau.',
      },
    ],
    relatedLessonId: 'hsk79-132',
  },
  {
    id: 'gf-h79-084',
    code: 'GF-79-084',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Liên từ học thuật',
    title: 'Dẫn nhập tri thức nền tảng phổ quát với 众所周知……',
    pattern: '众所周知，Mệnh đề nêu sự thật / quy luật đã được thừa nhận rộng rãi',
    explanationVi:
      '众所周知 ("như mọi người đều biết") giúp thiết lập nhanh tiền đề chung trước khi tác giả triển khai bước ngoặt phân tích hoặc luận điểm mới (thường nối tiếp bằng 然而, 但, 却 ở câu kế tiếp).',
    vietnamesePitfallVi:
      'Không gắn 众所周知 trước những số liệu chuyên sâu ít người nhớ hoặc kết luận riêng của tác giả; lạm dụng cụm này ở đầu mỗi đoạn sẽ khiến bài viết thiếu sắc sảo.',
    examples: [
      {
        hanzi: '众所周知，半导体产业具有投资周期长、技术迭代快且高度依赖全球分工的鲜明特征。',
        pinyin: 'Zhòngsuǒ zhōuzhī, bàndǎotǐ chǎnyè jùyǒu tóuzī zhōuqī cháng, jìshù diédài kuài qiě gāodù yīlài quánqiú fēngōng de xiānmíng tèzhēng.',
        vi: 'Như mọi người đều biết, ngành công nghiệp bán dẫn mang đặc trưng rõ rệt là chu kỳ đầu tư dài, tốc độ nâng cấp công nghệ nhanh và phụ thuộc cao vào phân công lao động toàn cầu.',
      },
      {
        hanzi: '众所周知，语言演变是一个渐进的过程；然而，互联网新媒体的兴起显著加快了新词扩散的速度。',
        pinyin: 'Zhòngsuǒ zhōuzhī, yǔyán yǎnbiàn shì yí gè jiànjìn de guòchéng; rán\'ér, hùliánwǎng xīn méitǐ de xīngqǐ xiǎnzhù jiākuài le xīncí kuòsàn de sùdù.',
        vi: 'Mọi người đều biết sự biến đổi ngôn ngữ là một quá trình tiệm tiến; tuy nhiên, sự trỗi dậy của truyền thông mới trên mạng đã đẩy nhanh đáng kể tốc độ lan truyền từ mới.',
      },
    ],
    relatedLessonId: 'hsk79-132',
  },
  {
    id: 'gf-h79-085',
    code: 'GF-79-085',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cú pháp chuyên sâu',
    title: 'Điều phối mạch liên kết với 顺便一提 và 顺理成章',
    pattern: '顺便一提，(thông tin bổ trợ) / ……，(Kết quả) + 顺理成章(地) + ……',
    explanationVi:
      '顺便一提 ("nhân tiện xin nêu thêm") chèn một chi tiết thú vị hoặc lưu ý phụ có liên quan vào mạch văn mà không phá vỡ kết cấu chính; còn 顺理成章 ("thuận lý thành chương, hoàn toàn hợp lẽ tự nhiên") mô tả kết quả nảy sinh một cách tự nhiên, tất yếu từ tiền đề đã có.',
    vietnamesePitfallVi:
      'Phân biệt chức năng: 顺便一提 mang tính chêm xen ngoài lề, còn 顺理成章 nhấn mạnh tính mạch lạc logic tất yếu (có thể làm định ngữ 顺理成章的结果 hoặc trạng ngữ 顺理成章地成为).',
    examples: [
      {
        hanzi: '本研究重点考察东部沿海五市的数据。顺便一提，中西部内陆城市的相关样本将在后续论文中单独探讨。',
        pinyin: 'Běn yánjiū zhòngdiǎn kǎochá dōngbù yánhǎi wǔ shì de shùjù. Shùnbiàn yì tí, zhōngxībù nèilù chéngshì de xiāngguān yàngběn jiāng zài hòuxù lùnwén zhōng dāndú tàntǎo.',
        vi: 'Nghiên cứu này tập trung khảo sát dữ liệu của năm thành phố ven biển miền Đông. Nhân tiện xin lưu ý thêm, các mẫu liên quan tại đô thị nội địa miền Trung và miền Tây sẽ được bàn riêng trong bài viết tiếp theo.',
      },
      {
        hanzi: '在连续三年保持研发投入行业领先之后，该公司今年跃居市场份额首位可谓顺理成章。',
        pinyin: 'Zài liánxù sān nián bǎochí yánfā tóurù hángyè lǐngxiān zhīhòu, gāi gōngsī jīnnián yuèjū shìchǎng fèn\'é shǒuwèi kěwèi shùnlǐ chéngzhāng.',
        vi: 'Sau ba năm liên tiếp giữ vị trí dẫn đầu ngành về đầu tư nghiên cứu và phát triển, việc công ty này vươn lên ngôi đầu thị phần năm nay có thể coi là thuận lý thành chương.',
      },
    ],
    relatedLessonId: 'hsk79-133',
  },
  {
    id: 'gf-h79-086',
    code: 'GF-79-086',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Liên từ học thuật',
    title: 'Mở đầu phân tích căn nguyên với 究其原因……',
    pattern: '……(hiện tượng / nghịch lý)。究其原因，在于 / 主要是因为……',
    explanationVi:
      '究其原因 ("truy tìm nguyên nhân của nó", trong đó 究 nghĩa là tra xét đến cùng) là cụm chuyển đoạn sắc sảo thường đặt ngay sau câu mô tả một nghịch lý, thành công vượt trội hoặc thất bại bất ngờ để chuyển sang tầng giải thích sâu.',
    vietnamesePitfallVi:
      'Không lặp nghĩa với 因为 ngay sát cạnh kiểu 究其原因，因为……; cách ghép tự nhiên và chuẩn mực nhất là 究其原因，在于…… hoặc 究其原因，不外乎…….',
    examples: [
      {
        hanzi: '尽管在线教育平台的用户注册量激增，但课程完课率却始终徘徊在低位。究其原因，在于缺乏有效的学习监督与即时反馈。',
        pinyin: 'Jǐnguǎn zàixiàn jiàoyù píngtái de yònghù zhùcèliàng jīzēng, dàn kèchéng wánkèlǜ què shǐzhōng páihuái zài dīwèi. Jiū qí yuányīn, zàiyú quēfá yǒuxiào de xuéxí jiāndū yǔ jíshí fǎnkuì.',
        vi: 'Mặc dù lượng người dùng đăng ký trên các nền tảng giáo dục trực tuyến tăng vọt, tỷ lệ hoàn thành khóa học vẫn luôn giậm chân ở mức thấp. Truy tìm nguyên nhân thì cốt nằm ở chỗ thiếu sự giám sát học tập hiệu quả và phản hồi kịp thời.',
      },
      {
        hanzi: '部分百年老字号在年轻消费群体中重新焕发活力。究其原因，在于它们既守住了工艺内核，又勇于重塑品牌表达。',
        pinyin: 'Bùfèn bǎinián lǎozìhào zài niánqīng xiāofèi qúntǐ zhōng chóngxīn huànfā huólì. Jiū qí yuányīn, zàiyú tāmen jì shǒuzhù le gōngyì nèihé, yòu yǒngyú chóngsù pǐnpái biǎodá.',
        vi: 'Một số thương hiệu lâu đời trăm năm đang lấy lại sức sống nơi nhóm người tiêu dùng trẻ. Xét nguyên nhân sâu xa, họ vừa giữ được tinh túy nghề thủ công vừa mạnh dạn làm mới cách thể hiện thương hiệu.',
      },
    ],
    relatedLessonId: 'hsk79-133',
  },
  {
    id: 'gf-h79-087',
    code: 'GF-79-087',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cú pháp chuyên sâu',
    title: 'Truy nguyên lịch sử và bản chất vấn đề với 追根溯源……',
    pattern: '追根溯源，…… / 唯有追根溯源，方能……',
    explanationVi:
      '追根溯源 ("lần theo gốc rễ, ngược về nguồn suối") nhấn mạnh thao tác khảo cứu xuyên thời gian hoặc xuyên qua nhiều lớp cấu trúc để tìm lại khởi nguồn lịch sử, thể chế hoặc nhận thức của một vấn đề.',
    vietnamesePitfallVi:
      'So với 究其原因 (tập trung trực tiếp vào quan hệ nhân quả hiện tại), 追根溯源 có chiều sâu lịch sử — tiến trình rõ hơn; tránh dùng nó cho những lý do đời thường vụn vặt.',
    examples: [
      {
        hanzi: '追根溯源，这场跨区域贸易摩擦并非突发事件，而是多重产业政策长期博弈积累的结果。',
        pinyin: 'Zhuīgēn sùyuán, zhè chǎng kuà qūyù màoyì mócā bìngfēi tūfā shìjiàn, érshì duōchóng chǎnyè zhèngcè chángqī bóyì jīlěi de jiéguǒ.',
        vi: 'Lần ngược về nguồn gốc, cuộc cọ xát thương mại liên khu vực này không phải sự kiện đột phát mà là kết quả tích tụ từ sự cạnh tranh dài hạn của nhiều chính sách công nghiệp đan xen.',
      },
      {
        hanzi: '治理基层形式主义不能止于表面整改，唯有追根溯源，从考核导向与权责划分入手方能标本兼治。',
        pinyin: 'Zhìlǐ jīcéng xíngshì zhǔyì bùnéng zhǐ yú biǎomiàn zhěnggǎi, wéiyǒu zhuīgēn sùyuán, cóng kǎohé dǎoxiàng yǔ quánzé huàfēn rùshǒu fāngnéng biāoběn jiānzhì.',
        vi: 'Khắc phục bệnh hình thức ở cơ sở không thể dừng lại ở chấn chỉnh bề mặt; chỉ khi truy tận gốc rễ, bắt tay từ định hướng đánh giá và phân định quyền trách thì mới giải quyết được cả ngọn lẫn gốc.',
      },
    ],
    relatedLessonId: 'hsk79-134',
  },
  {
    id: 'gf-h79-088',
    code: 'GF-79-088',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Giới từ chính luận',
    title: 'Khoanh vùng góc nhìn bình luận với 就此而言……',
    pattern: '……(mệnh đề trước)。就此而言，(nhận định dựa đúng trên khía cạnh đó)',
    explanationVi:
      '就此而言 ("xét riêng về điểm này, nói từ góc độ đó") là cấu trúc thu hẹp phạm vi lập luận. Nó nhắc người đọc rằng đánh giá sắp tới chỉ đặt trên khía cạnh vừa được nêu, tránh khái quát quá đà và tăng tính chặt chẽ học thuật.',
    vietnamesePitfallVi:
      'Lưu ý 此 luôn quy chiếu về ý ngay trước đó; nếu muốn chuyển sang một đối tượng hoàn toàn mới, phải dùng 就……而言 (ví dụ 就能源安全而言) thay vì 就此而言.',
    examples: [
      {
        hanzi: '新版教材增加了大量真实语料与跨文化对比案例。就此而言，它确实比旧版更贴合高阶学习者的需求。',
        pinyin: 'Xīnbǎn jiàocái zēngjiā le dàliàng zhēnshí yǔliào yǔ kuà wénhuà duìbǐ ànlì. Jiùcǐ ér yán, tā quèshí bǐ jiùbǎn gèng tiēhé gāojiē xuéxízhě de xūqiú.',
        vi: 'Bộ giáo trình phiên bản mới đã bổ sung lượng lớn ngữ liệu thực tế và ví dụ đối chiếu liên văn hóa. Xét về điểm này, nó thực sự sát với nhu cầu của người học trình độ cao hơn bản cũ.',
      },
      {
        hanzi: '尽管改革仍面临执行阻力，但透明化审批流程已大幅压缩寻租空间。就此而言，前期举措取得了明显成效。',
        pinyin: 'Jǐnguǎn gǎigé réng miànlín zhíxíng zǔlì, dàn tòumínghuà shěnpī liúchéng yǐ dàfú yāsuō xúnzū kōngjiān. Jiùcǐ ér yán, qiánqī jǔcuò qǔdé le míngxiǎn chéngxiào.',
        vi: 'Dù cải cách vẫn gặp lực cản khi thực thi, quy trình thẩm duyệt minh bạch hóa đã thu hẹp đáng kể không gian trục lợi. Xét từ khía cạnh ấy, các biện pháp giai đoạn đầu đã đạt hiệu quả rõ rệt.',
      },
    ],
    relatedLessonId: 'hsk79-134',
  },
  {
    id: 'gf-h79-089',
    code: 'GF-79-089',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Giới từ chính luận',
    title: 'Đối chiếu học thuật với 相比之下 và 较之……',
    pattern: '……；相比之下，…… / 较之 + Đối tượng so sánh，Chủ ngữ + ……',
    explanationVi:
      '相比之下 ("so sánh lại thì") thường đứng đầu vế sau để đối chiếu hai bức tranh đã trình bày ở hai câu kế nhau. Còn 较之 ("so với") là giới từ văn ngôn súc tích hơn 比, rất được ưa chuộng trong báo cáo phân tích số liệu và bình luận học thuật.',
    vietnamesePitfallVi:
      'Sau 较之 không đặt thêm 相比 hoặc 来说 (tránh viết 较之去年相比); chỉ cần viết gọn 较之去年 hoặc 较之以往.',
    examples: [
      {
        hanzi: '传统能源企业转型初期面临沉重的资产折旧包袱；相比之下，新兴科技企业则凭借轻资产模式迅速抢占先机。',
        pinyin: 'Chuántǒng néngyuán qǐyè zhuǎnxíng chūqī miànlín chénzhòng de zīchǎn zhéjiù bāofu; xiāngbǐ zhīxià, xīnxīng kējì qǐyè zé píngjiè qīng zīchǎn móshì xùnsù qiǎngzhàn xiānjī.',
        vi: 'Các doanh nghiệp năng lượng truyền thống ở giai đoạn đầu chuyển đổi phải gánh áp lực khấu hao tài sản nặng nề; so sánh lại, doanh nghiệp công nghệ mới lại dựa vào mô hình tài sản nhẹ để nhanh chóng chiếm lợi thế đi trước.',
      },
      {
        hanzi: '较之五年前，本年度科研成果的产业转化率提升了近十二个百分点。',
        pinyin: 'Jiào zhī wǔ nián qián, běn niándù kēyán chéngguǒ de chǎnyè zhuǎnhuàlǜ tíshēng le jìn shí\'èr gè bǎifēndiǎn.',
        vi: 'So với năm năm trước, tỷ lệ chuyển hóa thành quả nghiên cứu khoa học sang sản xuất công nghiệp trong năm nay đã tăng gần mười hai điểm phần trăm.',
      },
    ],
    relatedLessonId: 'hsk79-135',
  },
  {
    id: 'gf-h79-090',
    code: 'GF-79-090',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Liên từ học thuật',
    title: 'Đưa ra đối sách căn cứ thực trạng trước đó với 有鉴于此……',
    pattern: '……(tình huống rủi ro / thực tế nghiêm trọng)。有鉴于此，Chủ ngữ + Quyết định / Đề xuất',
    explanationVi:
      '有鉴于此 ("rút kinh nghiệm / xét thấy rõ tình hình này") là cụm từ mở đầu biện pháp mang tính chính luận rất cao. 此 quy chiếu thẳng vào chuỗi bất cập, cảnh báo hoặc bài học vừa nêu ở câu trước để biện minh cho quyết sách hành động ở câu sau.',
    vietnamesePitfallVi:
      'Tránh ghép thêm 所以 sau 有鉴于此 vì cụm này đã hàm chứa quan hệ nhân quả suy luận chặt chẽ rồi.',
    examples: [
      {
        hanzi: '近年来多起跨境网络安全事件暴露出关键基础设施防护存在明显短板。有鉴于此，相关部门已着手修订数据安全应急预案。',
        pinyin: 'Jìnniánlái duō qǐ kuàjìng wǎngluò ānquán shìjiàn bàolù chū guānjiàn jīchǔ shèshī fánghù cúnzài míngxiǎn duǎnbǎn. Yǒu jiànyú cǐ, xiāngguān bùmén yǐ zhuóshǒu xiūdìng shùjù ānquán yìngjí yù\'àn.',
        vi: 'Nhiều sự cố an ninh mạng xuyên biên giới trong những năm gần đây đã phơi bày lỗ hổng rõ rệt trong bảo vệ hạ tầng trọng yếu. Xét thấy tình hình đó, cơ quan liên quan đã bắt tay sửa đổi phương án ứng phó khẩn cấp về an toàn dữ liệu.',
      },
      {
        hanzi: '单一出口市场波动往往牵一发而动全身。有鉴于此，该商会积极鼓励会员企业拓展多元贸易伙伴网络。',
        pinyin: 'Dānyī chūkǒu shìchǎng bōdòng wǎngwǎng qiān yī fà ér dòng quánshēn. Yǒu jiànyú cǐ, gāi shānghuì jījí gǔlì huìyuán qǐyè tuòzhǎn duōyuán màoyì huǒbàn wǎngluò.',
        vi: 'Biến động ở một thị trường xuất khẩu đơn lẻ thường kéo theo tác động dây chuyền đến toàn bộ hệ thống. Trước thực tế này, hiệp hội thương mại đã tích cực khuyến khích doanh nghiệp hội viên mở rộng mạng lưới đối tác thương mại đa dạng.',
      },
    ],
    relatedLessonId: 'hsk79-135',
  },
  {
    id: 'gf-h79-091',
    code: 'GF-79-091',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Giới từ chính luận',
    title: 'Nắm bắt cơ hội chiến lược với 趁此契机……',
    pattern: '……(bối cảnh thuận lợi)。趁此契机，Chủ ngữ + Hành động đột phá',
    explanationVi:
      '趁此契机 ("nhân cơ hội / thời cơ bước ngoặt này") kết hợp giới từ 趁 và danh từ văn viết 契机 ("thời cơ mang tính bản lề"). So với 趁这个机会, nó trang trọng hơn hẳn và thường xuất hiện trong thông cáo báo chí, văn bản hợp tác quốc tế hoặc chiến lược phát triển.',
    vietnamesePitfallVi:
      '契机 mang hàm ý thời cơ quan trọng để mở ra chuyển biến mới, không dùng cho việc vặt hằng ngày như đi siêu thị hay mua cà phê.',
    examples: [
      {
        hanzi: '区域全面经济伙伴关系协定生效后关税壁垒大幅削减。趁此契机，多家制造企业加速布局海外研发与服务网络。',
        pinyin: 'Qūyù quánmiàn jīngjì huǒbàn guānxì xiédìng shēngxiào hòu guānshuì bìlěi dàfú xuējiǎn. Chèn cǐ qìjī, duō jiā zhìzào qǐyè jiāsù bùjú hǎiwài yánfā yǔ fúwù wǎngluò.',
        vi: 'Sau khi hiệp định đối tác kinh tế toàn diện khu vực có hiệu lực, hàng rào thuế quan giảm mạnh. Nhân thời cơ bước ngoặt này, nhiều doanh nghiệp sản xuất đã đẩy nhanh việc bố trí mạng lưới nghiên cứu phát triển và dịch vụ ở nước ngoài.',
      },
      {
        hanzi: '两国即将迎来建交五十周年纪念。趁此契机，双方学界计划联合举办一系列文化遗产保护论坛。',
        pinyin: 'Liǎngguó jíjiāng yínglái jiànjiāo wǔshí zhōunián jìniàn. Chèn cǐ qìjī, shuāngfāng xuéjiè jìhuà liánhé jǔbàn yí xìliè wénhuà yíchǎn bǎohù lùntán.',
        vi: 'Hai nước sắp đón kỷ niệm năm mươi năm thiết lập quan hệ ngoại giao. Nhân dịp then chốt này, giới học thuật hai bên dự kiến đồng tổ chức loạt diễn đàn bảo tồn di sản văn hóa.',
      },
    ],
    relatedLessonId: 'hsk79-136',
  },
  {
    id: 'gf-h79-092',
    code: 'GF-79-092',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Giới từ chính luận',
    title: 'Diễn đạt tiến trình vận động quy luật với 循着……轨迹',
    pattern: 'Chủ ngữ + 循着 + Định ngữ + (的) 轨迹 + Động từ (演进 / 前行 / 发展)',
    explanationVi:
      '循着 nghĩa là "lần theo, đi dọc theo" và thường kết hợp giàu hình ảnh với 轨迹 ("quỹ đạo"). Cấu trúc này tạo giọng văn mạch lạc, trí tuệ khi khái quát xu thế lịch sử, tiến trình chuyển đổi tư tưởng hoặc lộ trình tăng trưởng của một ngành.',
    vietnamesePitfallVi:
      'Tránh ghép 循着 với danh từ quá cụ thể tầm thường; các kết hợp chuẩn bậc C1–C2 gồm 循着历史轨迹, 循着制度演进轨迹, 循着由浅入深的轨迹.',
    examples: [
      {
        hanzi: '现代汉语语法研究正循着从描写结构到解释认知功能的轨迹不断向纵深推进。',
        pinyin: 'Xiàndài Hànyǔ yǔfǎ yánjiū zhèng xúnzhe cóng miáoxiě jiégòu dào jiěshì rènzhī gōngnéng de guǐjì búduàn xiàng zòngshēn tuījìn.',
        vi: 'Nghiên cứu ngữ pháp tiếng Hán hiện đại đang lần theo quỹ đạo từ miêu tả cấu trúc sang lý giải chức năng nhận thức để không ngừng đi vào chiều sâu.',
      },
      {
        hanzi: '回顾过去三十年的城市更新史，该街区正是循着“功能修复—文化激活—生态融合”的轨迹实现重生。',
        pinyin: 'Huígù guòqù sānshí nián de chéngshì gēngxīnshǐ, gāi jiēqū zhèngshì xúnzhe "gōngnéng xiūfù—wénhuà jīhuó—shēngtài rónghé" de guǐjì shíxiàn chóngshēng.',
        vi: 'Nhìn lại lịch sử chỉnh trang đô thị ba mươi năm qua, khu phố này đã tái sinh theo đúng quỹ đạo "khôi phục công năng — khơi dậy văn hóa — hòa hợp sinh thái".',
      },
    ],
    relatedLessonId: 'hsk79-136',
  },
  {
    id: 'gf-h79-093',
    code: 'GF-79-093',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cú pháp chuyên sâu',
    title: 'Diễn đạt định hướng giá trị nhất quán với 秉持……理念',
    pattern: 'Chủ ngữ + 秉持 + (định ngữ) + 理念，+ Hành động cụ thể',
    explanationVi:
      '秉持 ("kiên định giữ vững, ôm giữ xuyên suốt") là động từ trang trọng chuyên đi cùng các tân ngữ trừu tượng giàu giá trị như 理念, 宗旨, 态度, 立场. Cấu trúc thường mở đầu cho tuyên bố sứ mệnh, chiến lược tổ chức hoặc phát biểu chính sách.',
    vietnamesePitfallVi:
      'Chú ý không đọc/viết nhầm 秉持 (bǐngchí) với 保持 (giữ nguyên trạng thái); 秉持 hàm chứa sắc thái tự giác gắn bó với một giá trị tinh thần hay tư tưởng dẫn đường.',
    examples: [
      {
        hanzi: '该研究院始终秉持开放共享、交叉融合的理念，向全球高校开放多模态语言语料库。',
        pinyin: 'Gāi yánjiūyuàn shǐzhōng bǐngchí kāifàng gòngxiǎng, jiāochā rónghé de lǐniàn, xiàng quánqiú gāoxiào kāifàng duō mótài yǔyán yǔliàokù.',
        vi: 'Viện nghiên cứu này luôn kiên định giữ vững triết lý mở cửa chia sẻ và dung hợp liên ngành, mở rộng kho ngữ liệu ngôn ngữ đa phương thức cho các trường đại học trên toàn thế giới.',
      },
      {
        hanzi: '在跨国并购整合中，管理层秉持尊重本土文化差异的理念，有效降低了核心团队的流失率。',
        pinyin: 'Zài kuàguó bìnggòu zhěnghé zhōng, guǎnlǐcéng bǐngchí zūnzhòng běntǔ wénhuà chāyì de lǐniàn, yǒuxiào jiàngdī le héxīn tuánduì de liúshīlǜ.',
        vi: 'Trong quá trình sáp nhập và tích hợp xuyên quốc gia, ban lãnh đạo kiên trì quan niệm tôn trọng khác biệt văn hóa bản địa, nhờ đó giảm hiệu quả tỷ lệ rời bỏ của đội ngũ nòng cốt.',
      },
    ],
    relatedLessonId: 'hsk79-137',
  },
  {
    id: 'gf-h79-094',
    code: 'GF-79-094',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cú pháp chuyên sâu',
    title: 'Nêu rõ đường lối thực thi dài hạn với 奉行……原则',
    pattern: 'Chủ ngữ + 奉行 + (định ngữ) + 原则',
    explanationVi:
      '奉行 ("tôn sùng và thực thi nhất quán") thường đi với 原则, 政策, 主义 để miêu tả đường lối ngoại giao, triết lý quản trị hoặc nguyên tắc hành xử mang tính hệ thống của một quốc gia, tổ chức hay trường phái.',
    vietnamesePitfallVi:
      '奉行 có sắc thái vĩ mô, trang trọng và đôi khi cũng dùng trung tính hoặc phê phán (ví dụ 奉行单边主义); không dùng cho quy tắc sinh hoạt cá nhân nhỏ lẻ.',
    examples: [
      {
        hanzi: '该国际仲裁机构长期奉行独立公正、不偏不倚的原则，赢得了全球商事主体的广泛信任。',
        pinyin: 'Gāi guójì zhòngcái jīgòu chángqī fèngxíng dúlì gōngzhèng, bùpiān bùyǐ de yuánzé, yíngdé le quánqiú shāngshì zhǔtǐ de guǎngfàn xìnrèn.',
        vi: 'Tổ chức trọng tài quốc tế này lâu nay thực thi nhất quán nguyên tắc độc lập công minh, không thiên lệch, qua đó giành được sự tín nhiệm rộng rãi từ các chủ thể thương mại toàn cầu.',
      },
      {
        hanzi: '若主要经济体持续奉行贸易保护主义原则，全球产业链重构成本必将由各方共同承担。',
        pinyin: 'Ruò zhǔyào jīngjìtǐ chíxù fèngxíng màoyì bǎohù zhǔyì yuánzé, quánqiú chǎnyèliàn chónggòu chéngběn bìjiāng yóu gèfāng gòngtóng chéngdān.',
        vi: 'Nếu các nền kinh tế lớn tiếp tục theo đuổi nguyên tắc bảo hộ thương mại, chi phí tái cấu trúc chuỗi cung ứng toàn cầu chắc chắn sẽ do tất cả các bên cùng gánh chịu.',
      },
    ],
    relatedLessonId: 'hsk79-137',
  },
  {
    id: 'gf-h79-095',
    code: 'GF-79-095',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cú pháp chuyên sâu',
    title: 'Diễn đạt việc triển khai triệt để chủ trương với 贯彻……方针',
    pattern: 'Chủ ngữ + (深入 / 切实 / 全面) + 贯彻 + …… + 方针',
    explanationVi:
      '贯彻 ("thấu suốt và thực hiện đến nơi đến chốn") kết hợp tự nhiên nhất với các danh từ chỉ đường lối cấp cao như 方针, 路线, 精神, 战略. Trong văn bản quản lý công, nó nhấn mạnh hành động chuyển hóa chỉ đạo từ văn bản xuống thực tiễn đồng bộ.',
    vietnamesePitfallVi:
      'Không ghép 贯彻 với các tân ngữ cụ thể kiểu 贯彻任务 hoặc 贯彻工作 (nên dùng 完成任务, 落实工作); tân ngữ của 贯彻 phải là đường lối, phương châm hoặc tinh thần chỉ đạo.',
    examples: [
      {
        hanzi: '各地水利部门正全面贯彻预防为主、防治结合的方针，抓紧完成汛期堤坝隐患排查工作。',
        pinyin: 'Gèdì shuǐlì bùmén zhèng quánmiàn guànchè yùfáng wéi zhǔ, fángzhì jiéhé de fāngzhēn, zhuājǐn wánchéng xùnqī dībà yǐnhuàn páichá gōngzuò.',
        vi: 'Ngành thủy lợi các địa phương đang quán triệt toàn diện phương châm lấy phòng ngừa làm chính, kết hợp phòng và chống, khẩn trương hoàn tất việc rà soát nguy cơ mất an toàn đê điều mùa mưa lũ.',
      },
      {
        hanzi: '企业在海外扩张过程中，唯有切实贯彻本地化经营方针，方能化解监管与文化摩擦。',
        pinyin: 'Qǐyè zài hǎiwài kuòzhāng guòchéng zhōng, wéiyǒu qièshí guànchè běndìhuà jīngyíng fāngzhēn, fāngnéng huàjiě jiānguǎn yǔ wénhuà mócā.',
        vi: 'Trong quá trình mở rộng ra nước ngoài, chỉ khi doanh nghiệp thực hiện triệt để phương châm vận hành bản địa hóa mới có thể hóa giải những ma sát về quản lý và văn hóa.',
      },
    ],
    relatedLessonId: 'hsk79-138',
  },
  {
    id: 'gf-h79-096',
    code: 'GF-79-096',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Giới từ chính luận',
    title: 'Viện dẫn cơ sở pháp lý với 依据……条例',
    pattern: '依据 + Tên / Định ngữ + 条例 (相关规定 / 办法), Chủ ngữ + Quyết định / Xử lý',
    explanationVi:
      '依据 ("căn cứ vào") khi đi cùng 条例 ("quy chế, điều lệ pháp quy") tạo thành cấu trúc chuẩn mực trong văn bản pháp luật, báo cáo kiểm toán và hành chính công. Cụm từ cho phép viện dẫn minh bạch cơ sở pháp chế đứng sau mọi phán quyết hoặc chế tài.',
    vietnamesePitfallVi:
      'Phân biệt sắc thái: 依据 mang tính pháp lý, chứng cứ chuẩn xác cao hơn 根据 một bậc; tránh dùng cụm 依据……看来 (nếu nói về góc nhìn cảm nhận thì dùng 在……看来).',
    examples: [
      {
        hanzi: '依据现行环境保护条例，对逾期未完成超低排放改造的企业将依法实施按日连续处罚。',
        pinyin: 'Yījù xiànxíng huánjìng bǎohù tiáolì, duì yúqī wèi wánchéng chāo dī páifàng gǎizào de qǐyè jiāng yīfǎ shíshī àn rì liánxù chǔfá.',
        vi: 'Căn cứ vào điều lệ bảo vệ môi trường hiện hành, các doanh nghiệp quá hạn chưa hoàn thành cải tạo giảm phát thải cực thấp sẽ bị xử phạt liên tiếp theo từng ngày theo đúng pháp luật.',
      },
      {
        hanzi: '监管机构依据信息披露管理条例，责令该上市公司在规定期限内补充说明关联交易详情。',
        pinyin: 'Jiānguǎn jīgòu yījù xìnxī pīlù guǎnlǐ tiáolì, zélìng gāi shàngshì gōngsī zài guīdìng qīxiàn nèi bǔchōng shuōmíng guānlián jiāoyì xiángqíng.',
        vi: 'Cơ quan giám sát căn cứ vào quy chế quản lý công bố thông tin đã yêu cầu công ty niêm yết đó giải trình bổ sung chi tiết giao dịch liên kết trong thời hạn quy định.',
      },
    ],
    relatedLessonId: 'hsk79-138',
  },
  {
    id: 'gf-h79-097',
    code: 'GF-79-097',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cú pháp chuyên sâu',
    title: 'Tuân thủ nghiêm ngặt chuẩn mực nghề nghiệp với 恪守……准则',
    pattern: 'Chủ ngữ + 恪守 + (định ngữ) + 准则',
    explanationVi:
      '恪守 ("kính cẩn tuân giữ nghiêm ngặt", chữ 恪 đọc là kè) biểu đạt thái độ tôn trọng tuyệt đối đối với các chuẩn mực đạo đức, học thuật hay nghề nghiệp. Ghép với 准则 ("chuẩn tắc, quy tắc chuẩn mực") tạo nên văn phong rất mực nghiêm túc và đáng tin cậy.',
    vietnamesePitfallVi:
      'Lưu ý phát âm 恪 là kè, không đọc thành gé hay lù; tránh dùng 恪守 cho các mẹo vặt đời sống (nó chỉ hợp với những chuẩn mực có giá trị ràng buộc cao như 职业道德, 学术准则, 国际法准则).',
    examples: [
      {
        hanzi: '临床试验研究者必须恪守医学伦理准则，将受试者的生命健康与知情权置于首位。',
        pinyin: 'Línchuáng shìyàn yánjiūzhě bìxū kèshǒu yīxué lúnlǐ zhǔnzé, jiāng shòushìzhě de shēngmìng jiànkāng yǔ zhīqíngquán zhìyú shǒuwèi.',
        vi: 'Người nghiên cứu thử nghiệm lâm sàng bắt buộc phải tuân thủ nghiêm ngặt chuẩn mực đạo đức y học, đặt sức khỏe tính mạng và quyền được biết thông tin của người tham gia thử nghiệm lên hàng đầu.',
      },
      {
        hanzi: '唯有各参与方共同恪守非歧视、透明化的市场准则，跨境数字贸易才能实现健康长远发展。',
        pinyin: 'Wéiyǒu gè cānyùfāng gòngtóng kèshǒu fēi qíshì, tòumínghuà de shìchǎng zhǔnzé, kuàjìng shùzì màoyì cáinéng shíxiàn jiànkāng chángyuǎn fāzhǎn.',
        vi: 'Chỉ khi các bên tham gia cùng tuân giữ nghiêm ngặt chuẩn mực thị trường không phân biệt đối xử và minh bạch hóa, thương mại số xuyên biên giới mới có thể phát triển lành mạnh và lâu dài.',
      },
    ],
    relatedLessonId: 'hsk79-139',
  },
  {
    id: 'gf-h79-098',
    code: 'GF-79-098',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cú pháp chuyên sâu',
    title: 'Dùng đến biện pháp giải quyết tranh chấp với 诉诸……手段',
    pattern: 'Chủ ngữ + 诉诸 + (法律 / 行政 / 外交 / 武力等) + 手段',
    explanationVi:
      '诉诸 (sùzhū, "cầu viện đến, dùng đến") có chữ 诸 là hình thái hợp âm văn ngôn của 之于. Khi kết hợp với 手段 ("phương thức, biện pháp"), cấu trúc diễn tả việc một chủ thể phải viện tới một kênh can thiệp cụ thể — thường sau khi đối thoại thông thường đã bế tắc.',
    vietnamesePitfallVi:
      'Vì 诸 đã chứa nghĩa giới từ 于 nên tuyệt đối không viết thừa thành 诉诸于法律手段; chỉ viết đúng 诉诸法律手段.',
    examples: [
      {
        hanzi: '在多轮友好协商无果后，原告最终决定诉诸法律手段以维护自身的知识产权权益。',
        pinyin: 'Zài duō lún yǒuhǎo xiéshāng wúguǒ hòu, yuángào zuìzhōng juédìng sùzhū fǎlǜ shǒuduàn yǐ wéihù zìshēn de zhīshi chǎnquán quányì.',
        vi: 'Sau nhiều vòng thương lượng thiện chí không có kết quả, nguyên đơn cuối cùng quyết định viện đến biện pháp pháp lý để bảo vệ quyền lợi sở hữu trí tuệ của mình.',
      },
      {
        hanzi: '历史经验表明，任何试图通过诉诸单边制裁手段解决结构性矛盾的做法，往往只会加剧地区紧张。',
        pinyin: 'Lìshǐ jīngyàn biǎomíng, rènhé shìtú tōngguò sùzhū dānbiān zhìcái shǒuduàn jiějué jiégòuxìng máodùn de zuòfǎ, wǎngwǎng zhǐ huì jiājù dìqū jǐnzhāng.',
        vi: 'Kinh nghiệm lịch sử cho thấy bất kỳ cách làm nào mưu toan dùng đến biện pháp trừng phạt đơn phương để giải quyết mâu thuẫn mang tính cơ cấu đều thường chỉ làm leo thang căng thẳng khu vực.',
      },
    ],
    relatedLessonId: 'hsk79-139',
  },
  {
    id: 'gf-h79-099',
    code: 'GF-79-099',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cú pháp chuyên sâu',
    title: 'Phân biệt danh từ chính luận 诉求 và cấu trúc 着眼于……',
    pattern: '满足 / 回应 + …… + 诉求 / 着眼于 + Mục tiêu dài hạn hoặc toàn cục',
    explanationVi:
      '诉求 là danh từ chính luận chỉ nguyện vọng, yêu cầu chính đáng cần được lắng nghe và giải quyết (sắc thái sâu hơn 要求). Còn 着眼于 (đọc là zhuóyǎn yú, "hướng tầm nhìn vào") nêu góc độ chiến lược hay mục tiêu trọng tâm mà chủ thể đặt làm điểm xuất phát cho hành động.',
    vietnamesePitfallVi:
      'Lưu ý đọc chính xác chữ 着 trong 着眼于 là zhuó (không phải zháo hay zhe); ngoài ra 诉求 thường đi với động từ 表达, 回应, 满足, 兼顾 chứ không dùng thay thế đại trà cho yêu cầu kỹ thuật.',
    examples: [
      {
        hanzi: '新版无障碍改造方案充分吸纳了老年群体与残障人士的合理诉求，体现了城市治理的温度。',
        pinyin: 'Xīnbǎn wú zhàng\'ài gǎizào fāng\'àn chōngfèn xīnà le lǎonián qúntǐ yǔ cánzhàng rénshì de hélǐ sùqiú, tǐxiàn le chéngshì zhìlǐ de wēndù.',
        vi: 'Phương án cải tạo không rào cản phiên bản mới đã tiếp thu đầy đủ các nguyện vọng chính đáng của nhóm người cao tuổi và người khuyết tật, thể hiện tính nhân văn trong quản trị đô thị.',
      },
      {
        hanzi: '此次课程体系修订着眼于培养学习者在复杂真实语境中的跨文化思辨与学术写作能力。',
        pinyin: 'Cǐcì kèchéng tǐxì xiūdìng zhuóyǎn yú péiyǎng xuéxízhě zài fùzá zhēnshí yǔjìng zhōng de kuà wénhuà sìbiàn yǔ xuéshù xiězuò nénglì.',
        vi: 'Đợt điều chỉnh hệ thống chương trình học lần này hướng tới việc bồi dưỡng cho người học năng lực tư duy phản biện liên văn hóa và viết học thuật trong ngữ cảnh thực tế phức tạp.',
      },
    ],
    relatedLessonId: 'hsk79-140',
  },
  {
    id: 'gf-h79-100',
    code: 'GF-79-100',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cấu trúc đối ngẫu',
    title: 'Kết hợp điểm tựa thực tế và tầm nhìn xa với 立足于……着眼于……',
    pattern: 'Chủ ngữ + 立足于 + Thực tiễn / Hiện tại，着眼于 + Tương lai / Toàn cục',
    explanationVi:
      'Cặp động từ đối ngẫu 立足于 ("đứng vững trên nền tảng") — 着眼于 ("phóng tầm mắt tới") phác họa phương pháp luận toàn diện: vừa bám chắc điều kiện thực tại làm bệ đỡ, vừa định hướng hành động theo viễn cảnh dài hạn.',
    vietnamesePitfallVi:
      'Hai vế phải có tính tương phản bổ sung rõ rệt (thực tại / tương lai, cục bộ / toàn cục, bản địa / quốc tế); đừng nhồi hai khái niệm hoàn toàn giống nhau khiến câu mất lực đối ngẫu.',
    examples: [
      {
        hanzi: '高校智库建设应当立足于本土重大现实问题，着眼于提供具有国际视野与前瞻性的政策建议。',
        pinyin: 'Gāoxiào zhìkù jiànshè yīngdāng lìzú yú běntǔ zhòngdà xiànshí wèntí, zhuóyǎn yú tígōng jùyǒu guójì shìyě yǔ qiánzhānxìng de zhèngcè jiànyì.',
        vi: 'Xây dựng viện nghiên cứu chính sách trong trường đại học cần đứng vững trên những vấn đề thực tiễn trọng đại của bản địa, đồng thời hướng tới việc đưa ra kiến nghị chính sách có tầm nhìn quốc tế và tính đi trước.',
      },
      {
        hanzi: '可持续的城市更新项目必须立足于现有社区肌理与居民需求，着眼于未来数十年的生态与经济韧性。',
        pinyin: 'Kě chíxù de chéngshì gēngxīn xiàngmù bìxū lìzú yú xiànyǒu shèqū jīlǐ yǔ jūmín xūqiú, zhuóyǎn yú wèilái shùshí nián de shēngtài yǔ jīngjì rènxìng.',
        vi: 'Một dự án chỉnh trang đô thị bền vững phải đặt nền tảng trên cấu trúc cộng đồng hiện có cùng nhu cầu cư dân, đồng thời hướng đến sức chống chịu sinh thái và kinh tế trong nhiều thập niên tới.',
      },
    ],
    relatedLessonId: 'hsk79-141',
  },
  {
    id: 'gf-h79-101',
    code: 'GF-79-101',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cấu trúc đối ngẫu',
    title: 'Mở rộng nhận thức vượt khỏi ranh giới hẹp với 局限于……而非……',
    pattern: '……(不应 / 不能) 局限于 + Phạm vi hẹp，而应…… / 局限于 + A，而非 + B (hoặc ngược lại)',
    explanationVi:
      '局限于 ("bị bó hẹp, đóng khung trong") kết hợp với liên từ phủ định trang trọng 而非 ("chứ không phải") giúp phê phán góc nhìn phiến diện và vạch rõ ranh giới khái niệm một cách dứt khoát.',
    vietnamesePitfallVi:
      'Khi dùng 而非, hai thành phần trước và sau nó bắt buộc phải tương xứng về từ loại và cấu trúc cú pháp (cùng là danh ngữ hoặc cùng là động ngữ).',
    examples: [
      {
        hanzi: '衡量一国创新实力的标尺不应局限于专利申请总数，而应看重高价值专利的转化效率；后者而非前者更能体现真实竞争力。',
        pinyin: 'Héngliáng yì guó chuàngxīn shílì de biāochǐ bù yīng júxiàn yú zhuānlì shēnqǐng zǒngshù, ér yīng kànzhòng gāo jiàzhí zhuānlì de zhuǎnhuà xiàolǜ; hòuzhě érfēi qiánzhě gèng néng tǐxiàn zhēnshí jìngzhēnglì.',
        vi: 'Thước đo năng lực đổi mới của một quốc gia không nên bó hẹp ở tổng số đơn xin cấp bằng sáng chế mà cần chú trọng hiệu suất chuyển hóa các sáng chế giá trị cao; chính yếu tố sau chứ không phải yếu tố trước mới phản ánh rõ hơn sức cạnh tranh thực chất.',
      },
      {
        hanzi: '不少早期研究仍局限于单一文本的字词考据，而非将其置于更广阔的历史社会语境中进行互证。',
        pinyin: 'Bùshǎo zǎoqī yánjiū réng júxiàn yú dānyī wénběn de zìcí kǎojù, érfēi jiāng qí zhìyú gèng guǎngkuò de lìshǐ shèhuì yǔjìng zhōng jìnxíng hùzhèng.',
        vi: 'Không ít nghiên cứu thời kỳ đầu vẫn bị đóng khung trong việc khảo cứu từ ngữ ở một văn bản đơn lẻ, chứ không đặt nó vào ngữ cảnh lịch sử — xã hội rộng lớn hơn để đối chiếu kiểm chứng.',
      },
    ],
    relatedLessonId: 'hsk79-143',
  },
  {
    id: 'gf-h79-102',
    code: 'GF-79-102',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cú pháp chuyên sâu',
    title: 'Diễn đạt xu hướng lựa chọn hoặc phán đoán khách quan với 倾向于……',
    pattern: 'Chủ ngữ + (更 / 往往 / 普遍) + 倾向于 + Động từ / Mệnh đề',
    explanationVi:
      '倾向于 ("có xu hướng, nghiêng về") biểu thị nhận định cẩn trọng, khách quan dựa trên thống kê hoặc lập luận trong khoa học xã hội và phân tích chính sách, tránh lối khẳng định cực đoan.',
    vietnamesePitfallVi:
      'Sau 倾向于 đi kèm động từ hoặc cụm động từ/mệnh đề (ví dụ 倾向于采用保守策略); nếu muốn dùng danh từ chỉ thái độ thì chuyển sang 有……倾向 (như 有保守倾向).',
    examples: [
      {
        hanzi: '面对高度不确定的宏观环境，多数机构投资者更倾向于增持流动性强且收益稳定的防御性资产。',
        pinyin: 'Miànduì gāodù bù quèdìng de hóngguān huánjìng, duōshù jīgòu tóuzīzhě gèng qīngxiàng yú zēngchí liúdòngxìng qiáng qiě shōuyì wěndìng de fángyùxìng zīchǎn.',
        vi: 'Trước môi trường vĩ mô bất định cao, đa số nhà đầu tư tổ chức có xu hướng tăng nắm giữ các tài sản phòng thủ có tính thanh khoản mạnh và lợi suất ổn định.',
      },
      {
        hanzi: '问卷结果显示，年轻受访者普遍倾向于通过短视频与互动图解获取深度财经资讯。',
        pinyin: 'Wènjuàn jiéguǒ xiǎnshì, niánqīng shòufǎngzhě pǔbiàn qīngxiàng yú tōngguò duǎn shìpín yǔ hùdòng tújiě huòqǔ shēndù cáijīng zīxùn.',
        vi: 'Kết quả bảng hỏi cho thấy người được khảo sát trẻ tuổi phổ biến nghiêng về việc tiếp nhận thông tin tài chính chuyên sâu qua video ngắn và đồ họa tương tác.',
      },
    ],
    relatedLessonId: 'hsk79-145',
  },
  {
    id: 'gf-h79-103',
    code: 'GF-79-103',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cú pháp chuyên sâu',
    title: 'Quy trách nhiệm cho nguyên nhân tiêu cực với 归咎于……',
    pattern: '将 + (thất bại / vấn đề tiêu cực) + 归咎于 + Nguyên nhân / Đối tượng',
    explanationVi:
      '归咎于 (guījiù yú, "đổ lỗi cho, quy trách nhiệm về") chỉ dùng cho kết quả bất lợi, sai lầm hoặc khủng hoảng. Cấu trúc thường xuất hiện dưới dạng 把 / 将……归咎于…… để phân tích hoặc phản bác lối đổ lỗi một chiều.',
    vietnamesePitfallVi:
      'Tuyệt đối không dùng 归咎于 cho thành tựu hay kết quả tốt (sai: 把成功归咎于团队努力); trường hợp tích cực bắt buộc dùng 归功于.',
    examples: [
      {
        hanzi: '将全球通胀压力简单归咎于单一供应链中断，忽视了此前多轮扩张性财政政策的累积效应。',
        pinyin: 'Jiāng quánqiú tōngzhàng yālì jiǎndān guījiù yú dānyī gōngyìngliàn zhōngduàn, hūshì le cǐqián duō lún kuòzhāngxìng cáizhèng zhèngcè de lěijī xiàoyìng.',
        vi: 'Việc quy kết đơn giản áp lực lạm phát toàn cầu cho một lần đứt gãy chuỗi cung ứng đơn lẻ đã bỏ qua hiệu ứng cộng dồn của nhiều đợt chính sách tài khóa mở rộng trước đó.',
      },
      {
        hanzi: '报告指出，此次项目延期不能仅仅归咎于外部审批繁琐，内部协同机制缺失同样难辞其咎。',
        pinyin: 'Bàogào zhǐchū, cǐcì xiàngmù yánqī bùnéng jǐnjǐn guījiù yú wàibù shěnpī fánsuǒ, nèibù xiétóng jīzhì quēshī tóngyàng nán cí qí jiù.',
        vi: 'Báo cáo chỉ ra rằng sự chậm trễ dự án lần này không thể chỉ đổ lỗi cho thủ tục thẩm duyệt bên ngoài rườm rà; việc thiếu cơ chế phối hợp nội bộ cũng khó chối bỏ trách nhiệm.',
      },
    ],
    relatedLessonId: 'hsk79-147',
  },
  {
    id: 'gf-h79-104',
    code: 'GF-79-104',
    level: 7,
    examSystem: 'hsk_3_0',
    category: 'Cú pháp chuyên sâu',
    title: 'Ghi nhận nguồn gốc thành quả tích cực với 得益于…… và 归功于……',
    pattern: '……(thành quả tích cực)，得益于 + Điều kiện thuận lợi / 将……归功于 + Công lao / Nhân tố quyết định',
    explanationVi:
      'Cả hai đều chỉ dành cho kết quả tích cực: 得益于 ("hưởng lợi nhờ vào") nhấn mạnh khách quan rằng thành tựu phát sinh nhờ một điều kiện hay chính sách thuận lợi; còn 归功于 ("quy công về") nhấn mạnh việc ghi nhận công lao, đóng góp quyết định của một cá nhân, tập thể hay yếu tố cốt lõi.',
    vietnamesePitfallVi:
      'Đừng dùng 得益于 hay 归功于 cho kết cục xấu; nếu muốn quy nguyên nhân tiêu cực phải đổi sang 归咎于 hoặc 源于.',
    examples: [
      {
        hanzi: '近年来跨境电商交易额连续攀升，很大程度上得益于智慧物流网络的完善与通关便利化改革。',
        pinyin: 'Jìnniánlái kuàjìng diànshāng jiāoyì\'é liánxù pānshēng, hěn dà chéngdù shàng déyì yú zhìhuì wùliú wǎngluò de wánshàn yǔ tōngguān biànlìhuà gǎigé.',
        vi: 'Kim ngạch thương mại điện tử xuyên biên giới liên tục tăng vọt trong những năm gần đây phần lớn nhờ vào sự hoàn thiện của mạng lưới hậu cần thông minh và cải cách thuận lợi hóa thông quan.',
      },
      {
        hanzi: '负责人将这次高难度科考任务的圆满成功，归功于一线技术人员在极端环境下的协作坚守。',
        pinyin: 'Fùzérén jiāng zhè cì gāo nándù kēkǎo rènwù de yuánmǎn chénggōng, guīgōng yú yīxiàn jìshù rényuán zài jíduān huánjìng xià de xiézuò jiānshǒu.',
        vi: 'Người phụ trách quy công cho sự thành công mỹ mãn của nhiệm vụ khảo sát khoa học đầy cam go này thuộc về sự phối hợp bền bỉ của đội ngũ kỹ thuật tuyến đầu trong môi trường khắc nghiệt.',
      },
    ],
    relatedLessonId: 'hsk79-150',
  },
];
