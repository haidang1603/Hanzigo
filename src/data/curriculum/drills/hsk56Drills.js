// Lazy-loaded Skill Drills for HSK 5 (80字短文 x20) & HSK 6 (病句 + 缩写 x20).
// Dynamically imported only when a learner opens LessonPage for HSK 5 or HSK 6.

export const HSK5_ESSAY_80_DRILLS = {
  'l-501': {
    id: 'ess-501',
    promptVi: 'Viết đoạn văn khoảng 80 chữ giới thiệu sự đa dạng của ẩm thực Trung Hoa hoặc trải nghiệm một món ăn địa phương.',
    keywords: ['菜系', '烹饪', '风味', '所谓', '潜移默化'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Giới thiệu khái quát bát đại 菜系 và nghệ thuật 烹饪 lâu đời.',
      'Thân: Miêu tả đặc trưng 风味 từng miền và ý nghĩa văn hóa (所谓).',
      'Kết: Khẳng định ẩm thực ảnh hưởng 潜移默化 đến đời sống tinh thần.',
    ],
    modelAnswerHanzi: '中国地域辽阔，形成了著名的八大菜系。各地烹饪手法丰富多彩，风味截然不同，正所谓“一方水土养一方人”。这些特色美食不仅满足味蕾，更在漫长岁月中潜移默化地传递着地方文化与待客温情。',
    modelAnswerVi: 'Trung Quốc lãnh thổ rộng lớn, hình thành Tám trường phái ẩm thực nổi tiếng. Cách nấu nướng từng vùng đa dạng phong phú, hương vị hoàn toàn khác biệt, đúng như câu nói “một phương thủy thổ dưỡng một phương người”. Những món đặc sản ấy không chỉ làm hài lòng vị giác mà còn âm thầm lan tỏa văn hóa địa phương và tấm lòng hiếu khách qua năm tháng.',
  },
  'l-502': {
    id: 'ess-502',
    promptVi: 'So sánh ngắn (~80 chữ) nét đặc sắc giữa vị cay tê Tứ Xuyên và nét thanh đạm của món Quảng Đông.',
    keywords: ['麻辣', '清淡', '鲜美', '调料', '胸有成竹'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Nêu hai phong cách đối lập 麻辣 và 清淡.',
      'Thân: Nhắc tới vai trò của 调料 và độ tươi ngon 鲜美.',
      'Kết: Bày tỏ sự tự tin (胸有成竹) khi chọn món cho bạn bè.',
    ],
    modelAnswerHanzi: '川菜讲究麻辣鲜香，厨师擅长用丰富调料激发食材滋味；粤菜则偏向清淡爽口，最大程度保留海鲜和汤品的鲜美原味。了解了这两种风格后，以后带外国朋友去中餐厅点菜时，我就能做到胸有成竹了。',
    modelAnswerVi: 'Ẩm thực Tứ Xuyên chú trọng cay tê thơm nồng, đầu bếp khéo dùng gia vị phong phú đánh thức hương vị; ẩm thực Quảng Đông lại thiên về thanh đạm, giữ trọn độ tươi ngon nguyên bản của hải sản và canh hầm. Hiểu hai phong cách này rồi, sau này đưa bạn nước ngoài đi nhà hàng Trung tôi sẽ vô cùng tự tin.',
  },
  'l-503': {
    id: 'ess-503',
    promptVi: 'Viết đoạn văn (~80 chữ) chia sẻ về thú vui thưởng trà và sự tỉ mỉ trong văn hóa trà đạo.',
    keywords: ['品茶', '龙井', '普洱', '讲究', '往往'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Nêu thói quen 品茶 giúp thư giãn cuối tuần.',
      'Thân: Nhắc tới hai loại trà danh tiếng 龙井 và 普洱 cùng sự 讲究 khi pha.',
      'Kết: Cảm nhận chung thường có (往往) khi ngồi nhâm nhi tách trà.',
    ],
    modelAnswerHanzi: '中国人自古爱茶，品茶不仅是为了解渴，更是修养身心的方式。西湖龙井清香淡雅，云南普洱醇厚回甘，泡法都非常讲究水温与时间。繁忙工作之后泡上一壶好茶，人们的心情往往会立刻平静下来。',
    modelAnswerVi: 'Người Trung Quốc yêu trà từ xưa, thưởng trà không chỉ để giải khát mà còn là cách tu dưỡng thân tâm. Long Tỉnh Tây Hồ thanh tao dịu nhẹ, Phổ Nhĩ Vân Nam đậm đà hậu ngọt, cách pha đều rất cầu kỳ nhiệt độ và thời gian. Sau giờ làm việc bận rộn pha một ấm trà ngon, tâm trạng con người thường lập tức lắng dịu.',
  },
  'l-504': {
    id: 'ess-504',
    promptVi: 'Trình bày (~80 chữ) những lễ nghi quan trọng cần chú ý khi dự bàn tiệc chính thức kiểu Trung.',
    keywords: ['座次', '敬酒', '规矩', '难免', '礼貌'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Tham dự tiệc chiêu đãi cần nắm rõ phép tắc (规矩).',
      'Thân: Chú ý cách sắp xếp chỗ ngồi (座次) và chúc rượu (敬酒) lịch sự.',
      'Kết: Nếu không chú ý trước sẽ khó tránh khỏi (难免) lúng túng.',
    ],
    modelAnswerHanzi: '出席中餐正式宴席，了解基本规矩和礼貌十分必要。入座前要分清主宾座次，把面对大门的尊贵位置留给长辈或重要客人；敬酒时晚辈的酒杯应略低于对方。提前掌握这些细节，初次做客才不至于难免尴尬。',
    modelAnswerVi: 'Tham dự tiệc Trung trang trọng, nắm rõ quy tắc và lễ nghĩa cơ bản rất cần thiết. Trước khi ngồi phải phân biệt vị trí chủ khách, nhường chỗ đối diện cửa cho bậc trưởng bối hoặc khách quý; khi nâng ly kính rượu, ly người nhỏ hơn nên thấp hơn một chút. Nắm trước các chi tiết này giúp lần đầu dự tiệc tránh khỏi bỡ ngỡ.',
  },
  'l-505': {
    id: 'ess-505',
    promptVi: 'Viết đoạn văn (~80 chữ) nói về sự giao lưu và tiếp biến văn hóa ẩm thực giữa các quốc gia.',
    keywords: ['融合', '传承', '体验', '赞不绝口', '经典'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Sự 融合 ẩm thực ngày càng rõ nét tại các đô thị lớn.',
      'Thân: Vừa kế thừa (传承) hương vị 经典 vừa tạo trải nghiệm (体验) mới.',
      'Kết: Thực khách bốn phương khen ngợi không dứt (赞不绝口).',
    ],
    modelAnswerHanzi: '如今各国餐饮文化交流频繁，不少新派餐厅把传统工艺与现代口感巧妙融合。大厨既努力传承百年经典老味道，又为年轻食客设计了全新的互动体验。很多海外游客品尝后都赞不绝口，纷纷拍照推荐给亲友。',
    modelAnswerVi: 'Ngày nay giao lưu ẩm thực giữa các nước diễn ra sôi nổi, nhiều nhà hàng mới kết hợp khéo léo tay nghề truyền thống và khẩu vị hiện đại. Đầu bếp vừa nỗ lực kế thừa hương vị kinh điển trăm năm, vừa tạo ra trải nghiệm mới cho thực khách trẻ. Nhiều du khách quốc tế nếm thử xong đều khen không ngớt lời.',
  },
  'l-506': {
    id: 'ess-506',
    promptVi: 'Viết đoạn văn (~80 chữ) nhận xét hiện tượng lan truyền thông tin và ngôn ngữ mạng hiện đại.',
    keywords: ['点赞', '转发', '刷屏', '甚至', '深刻'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Giới thiệu thói quen bấm like (点赞) và chia sẻ (转发) tin bài.',
      'Thân: Hiện tượng phủ sóng toàn màn hình (刷屏), thậm chí (甚至) lan ra đời thực.',
      'Kết: Đánh giá sự thay đổi sâu sắc (深刻) trong giao tiếp trẻ.',
    ],
    modelAnswerHanzi: '每天打开社交软件，只要看见有趣或感人的短视频，年轻人就习惯顺手点赞并转发。热门新词常常在朋友圈里迅速刷屏，甚至连长辈聊天时也会偶尔使用。数字时代的传播方式已经深刻改变了日常语言习惯。',
    modelAnswerVi: 'Mỗi ngày mở mạng xã hội, hễ thấy video ngắn thú vị hay cảm động, giới trẻ đều quen tay bấm thích và chia sẻ lại. Từ lóng thịnh hành thường nhanh chóng phủ kín bảng tin, thậm chí ngay cả người lớn tuổi đôi lúc cũng dùng khi trò chuyện. Phương thức truyền thông thời số hóa đã làm thay đổi sâu sắc thói quen ngôn ngữ hằng ngày.',
  },
  'l-507': {
    id: 'ess-507',
    promptVi: 'Nêu góc nhìn cân bằng (~80 chữ) về áp lực cạnh tranh và xu hướng “nằm phẳng” ở người trẻ.',
    keywords: ['内卷', '躺平', '竞争', '焦虑', '缓解'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Áp lực 竞争 gay gắt tạo ra khái niệm 内卷.',
      'Thân: Một bộ phận chọn 躺平 tạm thời để giảm 焦虑.',
      'Kết: Khuyên điều chỉnh nhịp độ tích cực để xoa dịu (缓解) căng thẳng.',
    ],
    modelAnswerHanzi: '面对激烈的职场与学业竞争，不少青年陷入过度“内卷”，长期紧绷让人产生严重焦虑。于是有人提出“躺平”来主动降温，但一味消极逃避未必能真正缓解压力。找到热爱的方向并保持合理作息，才是长期平衡之道。',
    modelAnswerVi: 'Đối mặt cạnh tranh gay gắt trong công việc và học tập, không ít người trẻ rơi vào “nội quyển” quá mức, căng thẳng kéo dài gây lo âu nghiêm trọng. Có người chọn “nằm phẳng” để giảm nhiệt, nhưng né tránh tiêu cực chưa chắc giải tỏa được áp lực. Tìm đúng đam mê và nghỉ ngơi hợp lý mới là cách cân bằng bền vững.',
  },
  'l-508': {
    id: 'ess-508',
    promptVi: 'Chia sẻ kinh nghiệm (~80 chữ) tiêu dùng thông minh trên mạng để tránh mua nhầm hàng kém chất lượng.',
    keywords: ['种草', '拔草', '踩雷', '反而', '谨慎'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Thường bị hấp dẫn giới thiệu (种草) qua video đánh giá.',
      'Thân: Nhưng nếu vội tin dễ mua hớ (踩雷), ngược lại (反而) tốn tiền.',
      'Kết: Cần chọn lọc bình luận thật cẩn trọng (谨慎) trước khi chốt đơn (拔草).',
    ],
    modelAnswerHanzi: '刷视频时我们很容易被博主种草各种精美商品，恨不得立刻下单拔草。然而如果盲目跟风，不仅容易踩雷买到华而不实的东西，反而还会造成不必要的经济浪费。网购前多看真实图文评价、谨慎对比才更靠谱。',
    modelAnswerVi: 'Lướt video chúng ta rất dễ bị KOL giới thiệu thu hút bởi đủ loại hàng đẹp mắt, chỉ muốn đặt mua ngay. Tuy nhiên nếu chạy theo đám đông mù quáng thì không chỉ dễ mua phải đồ kém thực tế mà ngược lại còn gây lãng phí tiền bạc. Trước khi mua online nên đọc kỹ đánh giá thực tế và cân nhắc thận trọng.',
  },
  'l-509': {
    id: 'ess-509',
    promptVi: 'Phân tích ngắn (~80 chữ) sức hút của video ngắn và mô hình bán hàng livestream hiện nay.',
    keywords: ['短视频', '直播', '粉丝', '互动', '导致'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Xu hướng xem 短视频 giải trí mọi lúc rảnh.',
      'Thân: Livestream bán hàng (直播) trực tiếp 互动 cùng người hâm mộ (粉丝).',
      'Kết: Lưu ý xem quá lâu có thể dẫn tới (导致) ảnh hưởng giấc ngủ.',
    ],
    modelAnswerHanzi: '如今短视频内容丰富有趣，许多商家也通过直播带货实时解答粉丝疑问，这种高效率互动让线上购物更具临场感。不过睡前刷直播时间过长，容易导致睡眠不足和冲动消费，合理控制屏幕时间同样不可忽视。',
    modelAnswerVi: 'Hiện nay nội dung video ngắn vô cùng phong phú, nhiều cửa hàng còn bán hàng qua livestream giải đáp thắc mắc của người theo dõi ngay lập tức, tương tác hiệu quả giúp việc mua sắm trực tuyến chân thực hơn. Tuy nhiên xem livestream quá khuya dễ dẫn tới thiếu ngủ và mua sắm bốc đồng, nên việc kiểm soát thời gian dùng màn hình cũng rất đáng lưu tâm.',
  },
  'l-510': {
    id: 'ess-510',
    promptVi: 'Đánh giá (~80 chữ) ảnh hưởng hai mặt của văn hóa mạng đối với tiếng Trung hiện đại.',
    keywords: ['演变', '丰富', '规范', '显而易见', '围绕'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Ngôn ngữ không ngừng biến đổi (演变) theo đời sống mạng.',
      'Thân: Làm giàu kho từ (丰富) song cần chú ý tính chuẩn mực (规范).',
      'Kết: Tác động rõ rệt (显而易见) trong giao tiếp trẻ.',
    ],
    modelAnswerHanzi: '围绕网络文化对汉语的影响，大家看法各有不同。网络流行语确实让日常表达更加生动丰富，拉近了沟通距离，这种积极变化显而易见；但语言演变也须守住规范底线，正式写作和考试中仍应优先选用标准书面语。',
    modelAnswerVi: 'Xung quanh tác động của văn hóa mạng đối với Hán ngữ, mọi người có nhiều góc nhìn khác nhau. Từ ngữ mạng quả thực giúp cách diễn đạt sinh động phong phú và gần gũi hơn; song sự biến chuyển ngôn ngữ vẫn cần giữ chuẩn mực, trong văn viết trang trọng và thi cử vẫn nên ưu tiên dùng văn viết chuẩn.',
  },
  'l-511': {
    id: 'ess-511',
    promptVi: 'Miêu tả (~80 chữ) không khí sum vầy đêm Giao thừa và bữa cơm Tất niên Tết Nguyên Đán.',
    keywords: ['除夕', '团圆', '年夜饭', '意味着', '适应'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Ý nghĩa thiêng liêng của đêm 除夕 đối với gia đình Á Đông.',
      'Thân: Mọi người trở về ăn 年夜饭 tượng trưng cho sum họp (团圆).',
      'Kết: Cuộc sống hiện đại giúp đón Tết nhẹ nhàng thích nghi (适应) hơn.',
    ],
    modelAnswerHanzi: '不管离家多远，除夕夜赶回家吃顿热腾腾的年夜饭，对中国人来说总是意味深长。这顿饭不仅意味着全家团圆和平安祝福，更是亲情最温暖的寄托。如今不少家庭也逐渐适应在餐厅预订年夜饭，既省心又同样温馨。',
    modelAnswerVi: 'Dù đi xa đến đâu, đêm Giao thừa trở về ăn bữa cơm tất niên nóng hổi đối với người Trung Quốc luôn mang ý nghĩa sâu sắc. Bữa cơm này không chỉ đồng nghĩa với sự đoàn viên và lời chúc bình an, mà còn là điểm tựa ấm áp của tình thân. Ngày nay nhiều gia đình cũng dần quen đặt cơm tất niên tại nhà hàng, vừa nhàn vừa vẫn trọn vẹn ấm cúng.',
  },
  'l-512': {
    id: 'ess-512',
    promptVi: 'Viết đoạn văn (~80 chữ) về phong tục ngắm trăng, ăn bánh nướng và nỗi nhớ người thân dịp Trung Thu.',
    keywords: ['中秋', '赏月', '月饼', '寄托', '团圆'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Ngày rằm tháng Tám 农历 là dịp lễ lớn 中秋.',
      'Thân: Gia đình cùng 赏月, chia nhau chiếc 月饼 ngọt lành.',
      'Kết: Vầng trăng tròn gửi gắm (寄托) ước vọng 团圆 của người xa quê.',
    ],
    modelAnswerHanzi: '每年农历八月十五的中秋节，秋高气爽，月亮又圆又亮。全家人坐在院子里一边赏月，一边品尝香甜的月饼和清茶。对于在外求学或工作的游子而言，圆月更寄托着对故乡亲人的思念与早日团圆的美好祝愿。',
    modelAnswerVi: 'Mỗi năm rằm tháng Tám âm lịch dịp Tết Trung Thu, trời thu mát mẻ, vầng trăng tròn và sáng vằng vặc. Cả nhà ngồi ngoài sân vừa ngắm trăng vừa thưởng thức bánh trung thu ngọt ngào và trà thanh. Với những người con đi học hay làm xa, vầng trăng tròn còn gửi gắm nỗi nhớ gia đình và ước mong sớm ngày đoàn viên.',
  },
  'l-513': {
    id: 'ess-513',
    promptVi: 'Giới thiệu ngắn (~80 chữ) nguồn gốc lịch sử và hoạt động đặc trưng của Tết Đoan Ngọ.',
    keywords: ['端午', '龙舟', '粽子', '源于', '积累'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Nhắc tới thời điểm tháng 5 âm lịch và lễ 端午.',
      'Thân: Bắt nguồn (源于) từ truyền thống tưởng nhớ Khuất Nguyên, ăn 粽子 và đua 龙舟.',
      'Kết: Nét đẹp tích lũy (积累) qua hàng nghìn năm lịch sử.',
    ],
    modelAnswerHanzi: '农历五月初五是传统的端午节，民间习惯吃香软可口的粽子，并举行热闹的赛龙舟活动。这一节日习俗多源于纪念古代爱国诗人屈原。历经上千年的文化积累，端午节至今依然凝聚着人们对家国情怀的敬意。',
    modelAnswerVi: 'Mồng 5 tháng 5 âm lịch là Tết Đoan Ngọ truyền thống, dân gian có tập tục ăn bánh ú thơm mềm và tổ chức đua thuyền rồng náo nhiệt. Phong tục lễ hội này chủ yếu bắt nguồn từ việc tưởng nhớ nhà thơ yêu nước Khuất Nguyên thời xưa. Trải qua hàng nghìn năm tích lũy văn hóa, Tết Đoan Ngọ đến nay vẫn hội tụ lòng kính trọng với tình cảm quê hương đất nước.',
  },
  'l-514': {
    id: 'ess-514',
    promptVi: 'Giải thích (~80 chữ) ý nghĩa của phong bao lì xì đỏ và văn hóa 12 con giáp trong năm mới.',
    keywords: ['红包', '压岁钱', '生肖', '象征', '祝福'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Sắc đỏ may mắn của 红包 và tiền mừng tuổi 压岁钱.',
      'Thân: Người lớn tặng lì xì kèm lời chúc 祝福, gắn biểu tượng (象征) con giáp 生肖.',
      'Kết: Niềm vui háo hức đầu xuân cho cả trẻ nhỏ và gia đình.',
    ],
    modelAnswerHanzi: '过春节时，长辈给孩子们发红包里的压岁钱是最受欢迎的传统环节。喜庆的红色不仅象征红火与吉祥，更承载着希望晚辈平安长大的真挚祝福。大街小巷装饰着当年生肖的吉祥图案，处处洋溢着欢快的新年气氛。',
    modelAnswerVi: 'Dịp Tết đến, việc người lớn lì xì tiền mừng tuổi cho con cháu là nghi thức truyền thống được yêu thích nhất. Sắc đỏ rộn ràng không chỉ tượng trưng cho may mắn cát tường mà còn chứa đựng lời chúc chân thành mong con trẻ bình an khôn lớn. Khắp phố phường trang trí hình tượng con giáp của năm mới tạo nên không khí đầu xuân tưng bừng.',
  },
  'l-515': {
    id: 'ess-515',
    promptVi: 'So sánh (~80 chữ) điểm giống và khác thú vị giữa phong tục Tết cổ truyền Việt Nam và Trung Quốc.',
    keywords: ['异同', '习俗', '悠久', '亲切', '趁'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Hai nền văn hóa đều có lịch sử lễ hội lâu đời (悠久).',
      'Thân: Nêu điểm tương đồng và nét riêng (异同) trong phong tục (习俗) mâm cỗ.',
      'Kết: Nhân dịp (趁) ngày lễ giao lưu để thêm phần gắn kết 亲切.',
    ],
    modelAnswerHanzi: '越南与中国都拥有悠久而丰富的新春习俗，比如大扫除、贴对联和家庭团圆，其中也有微妙异同：北方除夕常吃饺子，越南家庭则讲究包粽子与摆五果盘。趁节日互相分享文化故事，总让人觉得格外亲切温暖。',
    modelAnswerVi: 'Việt Nam và Trung Quốc đều sở hữu phong tục ngày xuân lâu đời và phong phú như dọn nhà, dán câu đối và sum họp gia đình, trong đó cũng có những điểm giống và khác tinh tế: miền Bắc Trung Quốc hay ăn sủi cảo đêm giao thừa, còn nhà Việt chuộng gói bánh chưng và bày mâm ngũ quả. Nhân dịp lễ chia sẻ chuyện văn hóa cùng nhau luôn đem lại cảm giác thân thương ấm áp.',
  },
  'l-516': {
    id: 'ess-516',
    promptVi: 'Hướng dẫn ngắn (~80 chữ) quy trình đăng ký khám bệnh tại bệnh viện ở Trung Quốc cho người mới.',
    keywords: ['挂号', '门诊', '急诊', '凭', '手续'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Khi có nhu cầu khám bệnh thông thường cần tới khoa ngoại trú 门诊 để 挂号.',
      'Thân: Trình bày việc dùng hộ chiếu (凭) làm thủ tục (手续) và phân biệt với 急诊.',
      'Kết: Lưu ý có thể đặt số trước qua điện thoại cho đỡ chờ lâu.',
    ],
    modelAnswerHanzi: '在国外去医院看病时，一般普通病情先到门诊大厅挂号；如果遇到高烧或外伤等突发危急情况，应立刻走急诊通道。外国患者可以凭护照在窗口或自助机完成建档手续，建议提前在手机上预约以节省排队时间。',
    modelAnswerVi: 'Khi đi khám bệnh ở nước ngoài, bệnh thông thường cần ra sảnh ngoại trú lấy số; nếu gặp sốt cao hay chấn thương khẩn cấp thì phải vào ngay khoa cấp cứu. Bệnh nhân nước ngoài có thể dựa vào hộ chiếu để làm thủ tục lập hồ sơ tại quầy hoặc máy tự động, nên đặt lịch trước trên điện thoại để tiết kiệm thời gian xếp hàng.',
  },
  'l-517': {
    id: 'ess-517',
    promptVi: 'Viết đoạn (~80 chữ) thực hành mô tả rõ ràng triệu chứng cơ thể và tiền sử dị ứng cho bác sĩ.',
    keywords: ['头晕', '恶心', '过敏', '隐隐', '检查'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Bắt đầu nêu các triệu chứng ban đầu như chóng mặt (头晕), buồn nôn (恶心).',
      'Thân: Mô tả thêm vị trí đau âm ỉ (隐隐) và khai rõ cơ địa dị ứng (过敏).',
      'Kết: Giúp bác sĩ nhanh chóng chỉ định kiểm tra (检查) chính xác.',
    ],
    modelAnswerHanzi: '就诊时要把身体不适讲清楚。今天早上我感到一阵阵头晕，还伴随轻微恶心，右腹部也总是隐隐作痛。同时我主动告诉医生自己对部分青霉素类药物过敏，以便医生安排更安全的检查并准确开具对症药方。',
    modelAnswerVi: 'Khi đi khám cần trình bày rõ các triệu chứng khó chịu. Sáng nay tôi cảm thấy từng cơn chóng mặt kèm buồn nôn nhẹ, bụng dưới bên phải cũng cứ đau âm ỉ. Đồng thời tôi chủ động báo với bác sĩ mình bị dị ứng một số thuốc nhóm penicillin để bác sĩ sắp xếp kiểm tra an toàn và kê đơn chuẩn xác hơn.',
  },
  'l-518': {
    id: 'ess-518',
    promptVi: 'Kể lại (~80 chữ) quá trình đi lấy máu xét nghiệm và cảm giác nhẹ nhõm khi nhận kết quả chẩn đoán.',
    keywords: ['化验', '抽血', '诊断', '幸亏', '检查'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Bác sĩ yêu cầu đi 抽血 và làm xét nghiệm 化验.',
      'Thân: Nhận bảng kết quả chẩn đoán (诊断) chi tiết.',
      'Kết: May mà (幸亏) đi kiểm tra (检查) sớm nên điều trị rất nhẹ nhàng.',
    ],
    modelAnswerHanzi: '医生听完症状后，让我空腹去检验科抽血做进一步化验。半小时后拿着结果回去复诊，好在最终诊断只是轻微肠胃炎。幸亏我发现不舒服后及时过来检查，没有自己乱吃药耽误病情，按时休息几天就能康复。',
    modelAnswerVi: 'Sau khi nghe triệu chứng, bác sĩ bảo tôi lúc bụng đói sang khoa xét nghiệm lấy máu kiểm tra thêm. Nửa tiếng sau cầm kết quả quay lại khám, may mắn chẩn đoán cuối cùng chỉ là viêm dạ dày ruột nhẹ. May mà thấy khó chịu tôi đã đi kiểm tra kịp thời chứ không tự uống thuốc bừa gây chậm trễ.',
  },
  'l-519': {
    id: 'ess-519',
    promptVi: 'Tóm tắt (~80 chữ) những lưu ý an toàn khi lấy thuốc theo đơn và uống thuốc đúng liều lượng.',
    keywords: ['处方', '服用', '剂量', '遵照', '仔细'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Cầm đơn thuốc (处方) ra quầy dược phẩm đối chiếu cẩn thận (仔细).',
      'Thân: Đọc kỹ cách dùng (服用) trước hay sau ăn và đúng liều (剂量).',
      'Kết: Tuyệt đối tuân thủ (遵照) chỉ dẫn bác sĩ để nhanh khỏi bệnh.',
    ],
    modelAnswerHanzi: '在药房窗口取药时，请仔细核对医生开具的处方与药盒数量。服用前务必看清楚每日几次、每次几片的规定剂量，分清饭前还是饭后吃药。严格遵照医嘱按时按量完成疗程，才能确保安全有效地恢复健康。',
    modelAnswerVi: 'Khi nhận thuốc ở quầy dược, vui lòng kiểm tra kỹ đơn thuốc bác sĩ kê và số lượng hộp thuốc. Trước khi uống nhất thiết phải xem rõ liều lượng quy định mỗi ngày mấy lần, mỗi lần mấy viên, phân biệt uống trước hay sau bữa ăn. Tuân thủ nghiêm túc chỉ dẫn của bác sĩ hết liệu trình mới bảo đảm hồi phục an toàn và hiệu quả.',
  },
  'l-520': {
    id: 'ess-520',
    promptVi: 'Viết đoạn văn (~80 chữ) tổng kết hành trình ôn tập và bí quyết vượt qua kỳ thi HSK 5.',
    keywords: ['突破', '巩固', '冲刺', '循序渐进', '启发'],
    targetChars: 80,
    outlinePoints: [
      'Mở: Học lên HSK 5 đòi hỏi bứt phá (突破) lượng từ vựng và đọc hiểu dài.',
      'Thân: Cần củng cố (巩固) nền tảng từng bước (循序渐进) trước giai đoạn nước rút (冲刺).',
      'Kết: Những bài đọc văn hóa xã hội mang lại nhiều gợi mở sâu sắc (启发).',
    ],
    modelAnswerHanzi: '备战HSK五级是一次宝贵的自我突破。我们既要循序渐进地巩固海量高频词汇和书面语法，又要在考前冲刺阶段认真计时刷真题。读懂一篇篇社会文化短文不仅帮我提升了语感，更在思维层面带来很多新启发。',
    modelAnswerVi: 'Ôn thi HSK 5 là một cơ hội bứt phá quý giá của bản thân. Chúng ta vừa phải củng cố từng bước kho từ vựng tần suất cao và ngữ pháp văn viết, vừa cần bấm giờ luyện đề thật trong giai đoạn nước rút. Đọc hiểu từng đoạn văn văn hóa xã hội không chỉ giúp tôi nâng cao cảm giác ngôn ngữ mà còn mở ra nhiều suy ngẫm mới mẻ.',
  },
};

export const HSK6_DRILLS = {
  'l-601': {
    faultySentence: {
      id: 'yb-601',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '通过三个月聚精会神地训练，使他的听力理解能力显著增强了。',
        '为了在考试前突破自我，他常常废寝忘食地钻研历年真题。',
        '只要坚持不懈地每天积累生词，阅读水平就会稳步提高。',
        '学习高级汉语最忌半途而废，每天哪怕只学十分钟也要保持习惯。',
      ],
      correctIndex: 0,
      errorType: '成分残缺 (Thiếu chủ ngữ)',
      explanationVi: 'Câu A dùng cả giới từ "通过..." lẫn động từ sai khiến "使..." khiến câu mất chủ ngữ chính (cần bỏ "通过" hoặc bỏ "使").',
    },
    summaryDrill: {
      id: 'sum-601',
      titleZh: '铁杵磨针的现代启示',
      titleVi: 'Bài học hiện đại từ câu chuyện mài sắt thành kim',
      sourcePassageZh:
        '少年李白读书遇到晦涩难懂的典籍便想放弃，于是偷偷离开书院往山下走去。走到小溪边时，他看见一位头发花白的老奶奶正蹲在石头旁，手里握着一根粗壮的大铁棒，神情专注地在青石上来回打磨。李白感到十分好奇，上前行礼问道：“老人家，您费这么大功夫磨这根大铁棒做什么呀？”老奶奶抬起头微笑着回答：“我要把它磨成一根精细的绣花针。”李白惊讶地说：“这么粗的铁棒，得磨到什么时候才能变成细小的绣花针呢？”老奶奶平静地说道：“只要功夫深，铁杵磨成针。每天少不了那点工夫，日子久了自然能成功。”李白听后恍然大悟，立刻转身返回书院。从此以后，他废寝忘食、坚持不懈地潜心攻读，终于成了名垂千古的大诗人。今天我们学习语言也是同样的道理，唯有持之以恒地积累，才不至于半途而废。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Lý Bạch thuở nhỏ gặp sách khó định bỏ học dở dang xuống núi.',
        'Bên suối gặp bà lão đang chăm chú mài thanh sắt to trên đá.',
        'Bà lão giải thích chỉ cần bền bỉ từng ngày sắt sẽ thành kim thêu.',
        'Lý Bạch giác ngộ quay lại khổ luyện; việc học cũng cần kiên trì không bỏ cuộc.',
      ],
      modelSummaryZh:
        '少年李白读书遇难想放弃，下山途经溪边时看见一位白发老奶奶正专注磨大铁棒。老奶奶解释说要把铁棒磨成精细的绣花针，并表示只要功夫深终能成功。李白恍然大悟，立刻重返书院发奋苦读，终于成为大诗人。故事说明学习必须坚持不懈，切忌半途而废。',
      modelSummaryVi:
        'Thuở nhỏ Lý Bạch đọc sách gặp khó định bỏ cuộc, trên đường xuống núi thấy bà lão mài thanh sắt to thành kim thêu bên suối. Bà bảo chỉ cần đủ công phu ắt thành công. Lý Bạch ngộ ra, quay về khổ luyện thành đại thi nhân, nhắc ta học tập phải kiên trì.',
    },
  },
  'l-602': {
    faultySentence: {
      id: 'yb-602',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '在团队协作中，成员之间应当设身处地为他人着想，才能和睦相处。',
        '这位年轻代表言行一致、彬彬有礼的表现，给对方公司留下了深刻的好印象非常。',
        '只要双方本着坦诚相待的原则进行沟通，很多误会都能及时化解。',
        '管理者既要防范微小的疏漏以防微杜渐，也要营造包容和谐的氛围。',
      ],
      correctIndex: 1,
      errorType: '语序不当 (Sai trật tự phó từ mức độ)',
      explanationVi: 'Câu B đặt phó từ mức độ "非常" ở cuối sau danh từ "好印象" là sai trật tự (phải sửa thành "非常深刻的好印象").',
    },
    summaryDrill: {
      id: 'sum-602',
      titleZh: '将心比心的职场智慧',
      titleVi: 'Trí tuệ đặt mình vào vị trí người khác nơi công sở',
      sourcePassageZh:
        '跨国公司新来的项目经理林远做事能力极强，却总爱在例会上直接指出下属的失误，时间一长，团队气氛变得紧张，成员遇到难题也不敢主动汇报。一次重要客户突然临时提出修改方案，几个小组长因为害怕挨批而互相推诿，导致进度整整拖延了一天。资深顾问周女士了解情况后，带林远去喝茶并提醒他：“管理不只是下达命令，更重要的是设身处地替对方着想，维护每个人的尊严。”从那以后，林远调整了沟通方式，批评之前先肯定贡献，有争议时心平气和地一起商量解决方案。短短两个月，团队不仅和睦相处，遇到突发挑战也能齐心协力高效解决。林远由此深刻体会到，言行一致与真诚尊重往往比严厉催促更有凝聚力。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Quản lý Lâm Viễn giỏi nhưng hay phê bình gay gắt khiến nhóm ngại báo cáo.',
        'Khi khách đổi phương án, nhóm trưởng đùn đẩy nhau làm chậm tiến độ.',
        'Cố vấn Chu khuyên hãy đặt mình vào vị trí người khác và giữ thể diện cho đồng đội.',
        'Lâm Viễn đổi cách giao tiếp tích cực hơn, giúp tập thể hòa thuận và đạt hiệu suất cao.',
      ],
      modelSummaryZh:
        '跨国公司项目经理林远因在例会上经常严厉批评下属，导致团队气氛紧张并在突发状况时互相推诿、延误进度。经资深顾问提醒要设身处地维护他人尊严后，他改善沟通方式，批评前先肯定并共商对策。此后团队变得和睦高效，他也明白真诚尊重远胜严厉催促。',
      modelSummaryVi:
        'Quản lý Lâm Viễn hay chỉ trích gắt khiến đội ngũ căng thẳng và đùn đẩy nhau khi có sự cố. Nhờ cố vấn khuyên biết đặt mình vào vị trí người khác, anh thay đổi cách trao đổi tích cực hơn, giúp cả nhóm gắn kết và làm việc hiệu quả.',
    },
  },
  'l-603': {
    faultySentence: {
      id: 'yb-603',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '面对千载难逢的市场机遇，创业团队争分夺秒地完成了产品上线准备。',
        '有些机会稍纵即逝，倘若犹豫不决就很容易错失发展良机。',
        '能否迅速抓住新一轮技术迭代的契机，是企业脱颖而出的重要关键因素之一所在。',
        '当前推进环保改革已是刻不容缓，各部门应当立即拿出具体行动方案。',
      ],
      correctIndex: 2,
      errorType: '句式杂糅 / 重复啰嗦 (Lẫn cấu trúc & thừa chữ)',
      explanationVi: 'Câu C chồng chéo "重要关键因素之一所在" vừa lặp vừa sai câu trúc hai mặt ("能否..." chỉ đi với "关键在于..." hoặc bỏ "重要/之一所在").',
    },
    summaryDrill: {
      id: 'sum-603',
      titleZh: '把握瞬间的黄金五分钟',
      titleVi: 'Nắm bắt năm phút vàng mang lại bước ngoặt sự nghiệp',
      sourcePassageZh:
        '大学毕业前夕，主修工业设计的陈晨参加了一场国际创新展览，展厅里人山人海。临近闭馆时，他偶然发现一位知名科技公司的首席设计师正在一个不起眼的角落仔细端详自己的毕业模型。陈晨知道这种千载难逢的机会稍纵即逝，来不及多想，立刻带着整理好的设计手稿上前大方介绍。他用短短五分钟清晰说明了作品如何解决老年人出行难题，还坦诚指出了目前材料的局限与改进方向。首席设计师被他言简意赅的表达和充分的准备深深打动，当场留下了名片，一周后正式邀请他进入研发中心实习。事后同学们羡慕地感叹他运气极佳，陈晨却清楚：机会只留给平时争分夺秒打磨作品、敢于主动开口的有准备之人。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Trần Thần gặp kiến trúc sư trưởng nổi tiếng đang xem mô hình của mình lúc sắp đóng cửa triển lãm.',
        'Nhận thấy cơ hội ngàn vàng thoáng qua, anh lập tức cầm bản thảo lên tự tin trình bày.',
        'Trong 5 phút anh nêu rõ công dụng thực tế lẫn hướng cải tiến trung thực.',
        'Nhà thiết kế ấn tượng mời anh thực tập, chứng tỏ cơ hội chỉ thuộc về người chuẩn bị kỹ.',
      ],
      modelSummaryZh:
        '工业设计毕业生陈晨在创新展览临闭馆时，发现著名首席设计师正关注自己的作品模型，便抓住这稍纵即逝的良机上前，在五分钟内清晰展示设计手稿并坦诚说明改进方向。设计师深受打动，一周后邀其前往研发中心实习。这表明机会总是青睐平时争分夺秒做好准备的人。',
      modelSummaryVi:
        'Sinh viên Trần Thần thấy nhà thiết kế nổi tiếng chú ý mô hình của mình lúc sắp đóng triển lãm liền chớp thời cơ trình bày súc tích ý tưởng và hướng cải tiến trong 5 phút. Nhà thiết kế ấn tượng mời anh thực tập, cho thấy cơ hội luôn ưu ái người chuẩn bị kỹ.',
    },
  },
  'l-604': {
    faultySentence: {
      id: 'yb-604',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '创业者既要敢于破釜沉舟地改革创新，也要脚踏实地控制财务风险。',
        '写文章讲究精炼传神，过多无关紧要的修饰反而如同画蛇添足。',
        '只有经过反复实践检验，才不会陷入纸上谈兵的窘境。',
        '塞翁失马的故事告诉我们，切忌不要因眼前的短期挫折而丧失长远信心。',
      ],
      correctIndex: 3,
      errorType: '否定不当 (Phủ định hai lần sai nghĩa)',
      explanationVi: 'Câu D dùng "切忌不要..." (tuyệt đối kỵ KHÔNG được...) tạo thành phủ định kép ngược nghĩa! Chỉ dùng "切忌..." hoặc "千万不要...".',
    },
    summaryDrill: {
      id: 'sum-604',
      titleZh: '拒绝纸上谈兵的田间实验',
      titleVi: 'Thử nghiệm ngoài ruộng đồng để tránh sáo rỗng trên giấy',
      sourcePassageZh:
        '农业大学研究生苏晴为了完成灌溉节水课题，在实验室里建立了非常漂亮的数学模型，论文初稿几乎获得了一致好评。然而导师却没有急着批准，而是要求她背上仪器到旱区农田驻点一个月。刚到村里第一天，苏晴就傻了眼：田埂高低不平，水管接头频繁堵塞，实验室里精准的数据到真实泥地里完全用不上，几次险些画蛇添足地改坏原有水渠。一开始她非常沮丧，甚至怀疑科研毫无价值。当地老农安慰她说：“种地哪有不踩泥巴的，坏的经验照样值钱。”受此启发，她每天清晨跟着村民测土壤湿度、记录水压波动，最终将理论与实际融合，设计出便宜耐用的滴灌阀门，使当地用水量降低近四成。这次经历让她明白：纸上谈兵永远代替不了深入现场的实干。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Tô Tình làm mô hình toán học đẹp nhưng giảng viên bắt ra ruộng thử nghiệm thực tế.',
        'Ngày đầu ở thôn, thông số phòng thí nghiệm không khớp điều kiện thực địa khiến cô chán nản.',
        'Được lão nông khích lệ, cô cùng dân đo đạc sửa thiết kế phù hợp.',
        'Cô chế tạo thành công van tưới tiết kiệm gần 40% nước, hiểu ra lý thuyết suông không thay được thực hành.',
      ],
      modelSummaryZh:
        '农业大学研究生苏晴在实验室建立的节水模型最初无法适应农田复杂泥地环境，几次险些改坏水渠，一度令她十分沮丧。在当地老农的安慰和鼓励下，她每天清晨深入田间实地测量记录，最终结合实际研发出便宜耐用的滴灌阀门，使当地节水近四成，体会到实践远胜纸上谈兵。',
      modelSummaryVi:
        'Nghiên cứu sinh Tô Tình ban đầu thất vọng vì mô hình phòng thí nghiệm không áp dụng được ngoài ruộng. Được nông dân khích lệ, cô bám ruộng đo đạc mỗi ngày và cải tiến thành công van tưới tiết kiệm gần 40% nước, rút ra bài học thực tiễn thắng lý thuyết suông.',
    },
  },
  'l-605': {
    faultySentence: {
      id: 'yb-605',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '老教授用三个生动的生活比喻，把抽象难懂的语法规则深入浅出地讲清楚十分。',
        '结尾处引用这句恰如其分的成语，让整篇议论文显得更加凝练有力。',
        '精美的图表配合简明的数据分析，为季度工作汇报起到了锦上添花的作用。',
        '如果我们只靠死记硬背而不总结规律，往往就像守株待兔一样事倍功半。',
      ],
      correctIndex: 0,
      errorType: '语序不当 (Vị trí từ chỉ mức độ sai)',
      explanationVi: 'Câu A đặt "十分" ở cuối "讲清楚十分" là sai ngữ pháp tiếng Trung (phó từ mức độ đứng trước tính từ/trạng ngữ: "十分清楚地讲明白" hoặc "讲得十分清楚").',
    },
    summaryDrill: {
      id: 'sum-605',
      titleZh: '好演讲的画龙点睛之笔',
      titleVi: 'Nét chấm phá đắt giá làm nên bài diễn thuyết hay',
      sourcePassageZh:
        '青年学者周明受邀参加一场面向非专业观众的科普论坛，主题是复杂的人工智能算法。起初他准备了一整套堆满专业术语和公式的讲稿，预演时，坐在台下的朋友听得昏昏欲睡，直言“完全不知所云”。周明猛然意识到自己犯了脱离听众的毛病，于是连夜重写讲稿。他果断删掉冗长的推导过程，改用快递分拣员、下棋学徒等生活例子深入浅出地解释原理，并在最后引用“千里之行，始于足下”激励年轻人拥抱变化。为了增强互动效果，他还精心设计了两个现场小问答来拉近与听众的距离。论坛当天，台下掌声不断，提问环节气氛格外热烈。周明事后总结说，高深的知识更需要平易的表达，恰如其分的例证就像画龙点睛，能让枯燥概念焕发生机；相反，一味追求辞藻华丽只会适得其反。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Học giả Châu Minh viết bài diễn thuyết AI đầy thuật ngữ khiến bạn nghe thử buồn ngủ.',
        'Anh thức đêm viết lại, bỏ công thức rườm rà và thay bằng ví dụ đời thường.',
        'Cuối bài anh trích dẫn danh ngôn đúng lúc tạo điểm nhấn giàu cảm hứng.',
        'Buổi diễn thuyết thành công vang dội, chứng minh ví dụ xác đáng giúp tri thức sâu sắc dễ hiểu.',
      ],
      modelSummaryZh:
        '青年学者周明在面向大众的科普论坛前原本准备了满是专业术语和公式的演讲稿，试讲效果很差。察觉问题后，他连夜删去繁琐推导，改用快递分拣员等生活例子深入浅出地讲解原理，并以恰当名言激励听众。正式演讲现场掌声不断、反响热烈，说明平易例证与画龙点睛远胜晦涩炫技。',
      modelSummaryVi:
        'Học giả Châu Minh ban đầu soạn bài giảng đầy thuật ngữ khó hiểu khiến người nghe thử buồn ngủ. Anh liền viết lại, dùng ví dụ đời sống mộc mạc giải thích sâu sắc kèm câu kết đắt giá, giúp buổi diễn thuyết thành công rực rỡ.',
    },
  },
  'l-606': {
    faultySentence: {
      id: 'yb-606',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '撰写中文个人简历时，应把求职意向和核心优势放在最醒目的位置。',
        '能否在众多应聘者中展现出过硬的胜任能力，关键在于用量化成果说话而不是空话。',
        'HR每天都要浏览上百份招聘简历，因此版面简洁清晰比花哨排版更受欢迎。',
        '这位候选人具备两年跨境客服经验，完全能够胜任双语商务对接工作。',
      ],
      correctIndex: 1,
      errorType: 'Một mặt / Hai mặt (照应不当)',
      explanationVi: 'Câu B vế đầu dùng hai mặt "能否..." ("có thể hay không thể") nhưng vế sau chỉ chốt một chiều ("关键在于用量化成果...")! Khi dùng "key is..." chỉ cần bỏ "能否" -> "要在众多应聘者中展现出...". (Hoặc giữ cân xứng hai mặt).',
    },
    summaryDrill: {
      id: 'sum-606',
      titleZh: '一份打动总监的量化简历',
      titleVi: 'Bản CV định lượng bằng con số chạm tới nhà tuyển dụng',
      sourcePassageZh:
        '应届毕业生王琳往几十家名企投递了个人简历，却接连石沉大海，令她十分困惑。后来她请教在人力资源部工作的表姐帮忙诊断。表姐只花了二十秒浏览她的简历便一针见血地指出问题：“你写了自己参与社团活动、认真配合工作，却没有一条写清楚具体做了多少、带来什么改进，HR根本看不出你的核心优势。”听完建议后，王琳彻底重构了简历内容：她不再堆砌空洞的形容词，而是把社团拉赞助的经历写为“独立拓展八家合作方，使活动预算提高三成”，并将汉语六级和双语翻译实践精准对齐岗位要求。新简历发出不到一周，她就接连收到了三家心仪公司的面试邀请。这段求职经历让她真切明白：用具体事实与量化结果证明自己能否胜任岗位，比千篇一律的自我表扬有效得多。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Vương Lâm rải hàng chục bản CV nhưng đều không có hồi âm.',
        'Chị họ làm nhân sự chỉ ra CV viết chung chung, thiếu số liệu chứng minh năng lực.',
        'Cô viết lại CV theo kết quả định lượng và bám sát yêu cầu vị trí.',
        'Chưa đầy một tuần sau cô nhận liên tiếp 3 thư mời phỏng vấn.',
      ],
      modelSummaryZh:
        '应届毕业生王琳往名企投递简历屡屡石沉大海，经在人力资源部工作的表姐一针见血地指出其内容空洞、缺乏量化亮点后，她重构简历，改用具体数据成果和精准匹配岗位的能力展示自己。调整简历不到一周她便接连收到三份面试邀约，由此体会到用实绩说话远胜空泛自夸。',
      modelSummaryVi:
        'Sinh viên Vương Lâm rải CV mãi không được phản hồi, nhờ chị họ làm nhân sự chỉ lỗi viết chung chung. Cô sửa lại CV theo kết quả định lượng khớp vị trí ứng tuyển và lập tức nhận 3 lời mời phỏng vấn trong một tuần.',
    },
  },
  'l-607': {
    faultySentence: {
      id: 'yb-607',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '在上一季度的项目里，我带领五人小组协调跨部门资源完成了系统升级。',
        '团队通过反复预习与复盘技术难点，最终实现了产品响应速度翻倍的突破。',
        '这位年轻主管不仅善于统筹全局任务，同时还能够亲自参与并指导核心技术开发方案和推动工作。',
        '向面试官介绍成果时，最好按照背景、行动与量化结果三个层次条理叙述。',
      ],
      correctIndex: 2,
      errorType: '搭配不当 (Động từ và tân ngữ kết hợp sai)',
      explanationVi: 'Câu C ở cụm "亲自参与并指导核心技术开发方案和推动工作": "参与...方案" và "指导...推动工作" ghép chồng chéo không tự nhiên ("指导...开发", "推动...落地").',
    },
    summaryDrill: {
      id: 'sum-607',
      titleZh: '老城改造项目的协同破局',
      titleVi: 'Bước đột phá nhờ điều phối nhịp nhàng ở dự án cải tạo phố cổ',
      sourcePassageZh:
        '去年春天，城市建筑公司承接了老城区商业街翻新工程，工期只有短短四个月。由于地下管线老化严重，施工团队、电力公司和周边商户起初意见冲突不断，工程几乎陷入停滞。项目负责人赵勇临危受命后，并没有关在办公室里写汇报，而是每天带着安全帽在现场统筹进度，每周五晚上邀请商户代表与技术骨干坐下来面对面沟通。他协调施工方把噪音较大的作业调整到白天商户休息时段，同时为受影响店铺设计了醒目的临时导流指示牌。两个多月后，街区不仅按期恢复通行，客流量反而比改造前增长了百分之二十五。复盘项目成果时，大家一致认为真正的领导力不在于命令下达多严厉，而在于协调多方利益并激发共同突破的动力。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Dự án cải tạo khu phố cổ ban đầu đình trệ do mâu thuẫn giữa thợ, điện lực và tiểu thương.',
        'Trưởng dự án Triệu Dũng bám hiện trường lắng nghe và họp trực tiếp hàng tuần.',
        'Anh điều chỉnh giờ thi công ồn và làm biển dẫn khách giúp các cửa hàng.',
        'Công trình xong đúng hạn mà lượng khách còn tăng 25%, khẳng định giá trị của điều phối hài hòa.',
      ],
      modelSummaryZh:
        '老城区商业街改造项目因管线复杂与施工方、商户分歧不断而险些停滞，新任负责人赵勇深入现场统筹进度，每周面对面协调，既将噪声作业调至商户休息时段，又增设临时导流牌化解矛盾。最终项目按期完工且客流反增两成五，印证协调多方利益并激发共同突破才是领导力关键。',
      modelSummaryVi:
        'Dự án cải tạo phố cổ suýt đình trệ do mâu thuẫn lợi ích giữa đội thi công và hộ kinh doanh. Trưởng dự án Triệu Dũng bám sát thực tế điều phối giờ làm hợp lý và đặt biển dẫn khách, giúp dự án xong đúng hạn mà lượng khách còn tăng 25%.',
    },
  },
  'l-608': {
    faultySentence: {
      id: 'yb-608',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '面对面试官关于职业规划的提问，他结合自身经历从容不迫地作出了回答。',
        '谈到个人缺点时，应聘者应当坦诚说明并重点强调自己如何克服和改进。',
        '真正的成长往往源于把每一次工作挑战都转化为提升专业素养的机会。',
        '经过半年严格训练，他在应对突发提问方面的反应能力大约提升了将近一半多左右。',
      ],
      correctIndex: 3,
      errorType: '重复啰嗦 (Lặp từ ước lượng)',
      explanationVi: 'Câu D dồn liền cả "大约", "将近", "多", "左右" cùng lúc gây lặp nghĩa nặng nề (chỉ giữ một cách: "提升了将近一半").',
    },
    summaryDrill: {
      id: 'sum-608',
      titleZh: '坦然面对缺点的完美答卷',
      titleVi: 'Câu trả lời thuyết phục khi thẳng thắn nhìn nhận khuyết điểm',
      sourcePassageZh:
        '在一家跨国软件企业的终面现场，主考官微笑着向候选人张宇提出了一个经典难题：“能说说你最明显的缺点是什么吗？”不少应聘者为了讨好面试官，往往喜欢变相自夸，回答“我太追求完美”或者“我工作起来太拼命”。张宇沉思三秒后没有照搬套路，而是坦诚分享：“我早期的缺点是同时处理多份邮件时容易过度关注细节，反而耽误整体汇报节点。”随后他立刻补充说明自己过去半年如何克服这一问题：他引入了任务优先级清单，给每份常规文件设定严格处理上限时间，把更多精力转化到核心方案打磨上。主考官听完满意地点头微笑，认为一个敢于客观审视短板并已采取有效行动的求职者，进入团队后才能真正应对自如地迎接更大挑战。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Khi phỏng vấn cuối, Trương Vũ được hỏi về khuyết điểm lớn nhất của bản thân.',
        'Thay vì tự khen khéo như nhiều người, anh thẳng thắn nhận mình từng sa đà tiểu tiết.',
        'Anh nêu rõ giải pháp thực tế đã áp dụng nửa năm qua bằng danh sách ưu tiên và giới hạn giờ.',
        'Giám khảo đánh giá cao sự trung thực và năng lực tự điều chỉnh để ứng phó thử thách.',
      ],
      modelSummaryZh:
        '跨国软件企业终面中被问及最明显缺点时，候选人张宇没有照搬套路变相自夸，而是坦承自己早期曾因处理邮件时过度扣细节而耽误整体节点，并详细说明半年来已通过优先级清单与严格限时成功克服。主考官十分认可这种客观审视短板并积极行动的态度，认为他进入团队后定能从容应对挑战。',
      modelSummaryVi:
        'Khi bị hỏi điểm yếu ở vòng phỏng vấn cuối, Trương Vũ không tự tâng bốc khéo mà thẳng thắn nhận từng sa vào tiểu tiết, đồng thời nêu rõ giải pháp giới hạn thời gian đã giúp anh khắc phục hiệu quả, ghi điểm tuyệt đối với nhà tuyển dụng.',
    },
  },
  'l-609': {
    faultySentence: {
      id: 'yb-609',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '谈及薪酬与五险一金等福利待遇时，双方应当基于行业行情，才容易不至于发生严重分歧而不愉快。',
        '完善的社保体系和合理的年终奖激励机制，有助于留住优秀骨干人才。',
        '签字前请核对录用通知上写的试用期工资、转正日期及各项补贴标准。',
        '求职者除了关注每月基本工资外，也应统筹考量职业发展空间与培训机会。',
      ],
      correctIndex: 0,
      errorType: '句式杂糅 (Lẫn "容易发生..." và "不至于发生...")',
      explanationVi: 'Câu A ghép sai hai cấu trúc "才容易达成共识" và "才不至于发生严重分歧", lại đặt ngược nghĩa với "不愉快".',
    },
    summaryDrill: {
      id: 'sum-609',
      titleZh: '不止于数字的入职选择',
      titleVi: 'Lựa chọn nhận việc không chỉ nhìn vào con số lương thưởng',
      sourcePassageZh:
        '去年硕士毕业的方晓同时收到了两份令人羡慕的录用通知。第一家大型贸易公司开出的月薪比第二家初创科技企业高出百分之十五，但岗位内容重复且晋升通道较为单一；第二家公司不仅按照国家标准足额缴纳五险一金，还设有清晰的导师培养体系和绩效年终奖机制。起初方晓有些犹豫，担心起步工资较低影响日常开销。他的指导老师帮他算了一笔长远账：“头三年的职业成长速度，决定了你五年后的核心竞争力与市场期望价值，不能只盯住眼前的几百块钱差距。”经过慎重对比，方晓选择了发展空间更大的第二家企业。一年后，他在实战中快速挑起了跨境项目大梁，年底不仅拿到丰厚奖金，综合薪酬也远远反超了当初另外一家给出的起薪。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Thạc sĩ Phương Hiểu nhận 2 thư mời làm việc: công ty lớn lương khởi điểm cao hơn 15% nhưng ít cơ hội thăng tiến.',
        'Công ty công nghệ thứ hai đủ bảo hiểm, có người hướng dẫn và thưởng cuối năm theo hiệu suất.',
        'Nhờ thầy giáo khuyên nhìn tầm xa 3–5 năm thay vì vài trăm tệ trước mắt, anh chọn công ty thứ hai.',
        'Sau một năm gánh vác dự án thực tế, thu nhập tổng thể của anh vượt xa mức khởi điểm kia.',
      ],
      modelSummaryZh:
        '硕士毕业生方晓在两份录用通知间犹豫时，听取导师算的一笔长远职业成长账，放弃了起步月薪高出一成五但晋升单一的岗位，转而选择有完善导师培养体系与绩效激励机制的公司。一年后他凭借在跨境实战中积累的扎实能力挑起大梁，年底综合薪酬反而远远超越了当初高薪选择。',
      modelSummaryVi:
        'Tốt nghiệp thạc sĩ, Phương Hiểu nghe lời thầy bỏ qua mức lương đầu nhỉnh hơn nhưng ít phát triển để chọn môi trường đào tạo bài bản và thưởng hiệu suất tốt. Một năm sau năng lực bứt phá giúp tổng thu nhập của anh vượt xa lựa chọn còn lại.',
    },
  },
  'l-610': {
    faultySentence: {
      id: 'yb-610',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '收到心仪公司的正式聘书后，他开始提前整理专业资料，为顺利入职做好充分准备。',
        '职场新人融入全新团队的过程中，是否谦虚好学并积极请教老员工，决定着他能更快站稳脚跟。',
        '这位主讲人在商务座谈会上的谈吐得体且逻辑严密，赢得了在场合作伙伴的赞赏。',
        '千里之行，始于足下，任何宏伟目标都要靠每一天竭尽全力的扎实积累实现。',
      ],
      correctIndex: 1,
      errorType: '两面对一面 (Vế điều kiện hai mặt, kết luận một mặt)',
      explanationVi: 'Câu B vế đầu dùng "是否..." (hai khả năng có/không), nhưng vế sau chỉ dùng một chiều "决定着他能更快站稳脚跟" (thiếu "能否...").',
    },
    summaryDrill: {
      id: 'sum-610',
      titleZh: '入职第一周的融入密码',
      titleVi: 'Bí quyết hòa nhập trong tuần đầu tiên nhận việc mới',
      sourcePassageZh:
        '名校毕业的小刘收到著名外企聘书那天兴奋异常，心想凭自己流利的英语和优秀成绩单，一定能很快融入新环境。然而入职第一周，他却遇到了意想不到的碰壁：他自顾自按大学做题的方式闭门写方案，既不主动向老同事了解公司惯例，开会发言时又谈吐过于急切，结果提交的报告因为格式和需求不符被直接打回重做。部门前辈看到他失落的样子，友善地拉着他复盘：“拿到聘书只是千里之行的第一步，职场和考场最大的不同在于协同共事。”前辈还进一步提醒他，认真倾听客户诉求与尊重团队现有节奏，往往比急于表现个人才华更加重要。小刘虚心接受建议，每天主动记下团队沟通细节，有疑问先请教再动手。一个月后，他不仅彻底融入团队，还与前辈配合完成了一次重要的海外客户汇报。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Tiểu Lưu tự tin thành tích xuất sắc nhưng tuần đầu đi làm bị trả báo cáo vì làm việc khép kín.',
        'Tiền bối nhắc nhở nhận thư mời mới là bước đầu, công sở đòi hỏi sự thấu hiểu và phối hợp.',
        'Anh khiêm tốn lắng nghe, chịu khó quan sát thói quen nhóm và hỏi trước khi làm.',
        'Sau một tháng anh hòa nhập hoàn toàn và cùng đồng nghiệp báo cáo thành công cho khách hàng.',
      ],
      modelSummaryZh:
        '名校毕业的小刘入职外企初期自恃成绩优异，却因沿用独自闭门做事习惯、未了解公司惯例且发言急切，导致首份报告被打回。经部门前辈友善复盘并点拨职场重在倾听与协同后，他每天虚心请教并留意团队沟通细节。一个月后他不仅顺利融入团队，还与前辈协同完成了海外客户汇报。',
      modelSummaryVi:
        'Tiểu Lưu mới đi làm vấp lỗi làm việc khép kín khiến báo cáo bị trả lại. Nhờ đàn anh nhắc nhở tầm quan trọng của phối hợp công sở, anh khiêm tốn học hỏi và hòa nhập trọn vẹn sau một tháng.',
    },
  },
  'l-611': {
    faultySentence: {
      id: 'yb-611',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '鉴于近期原材料价格波动，我公司将在下周重新核定最新产品报价表。',
        '买方在询价邮件中明确列出了每项产品的包装规格及预期采购数量。',
        '外贸业务员及时把经过技术团队确认过的新款样品报价单寄送并通知到对方采购经理手里。',
        '面对海外客户的多元需求，我们应当学会举一反三地提供更灵活的定制方案。',
      ],
      correctIndex: 2,
      errorType: '搭配不当 (Động từ và giới từ không hợp)',
      explanationVi: 'Câu C ghép hai động từ cùng hướng "寄送并通知到...手里": ta có thể nói "寄送到...手里", chứ không thể nói "通知到...手里".',
    },
    summaryDrill: {
      id: 'sum-611',
      titleZh: '一份打动欧洲买家的规范报价单',
      titleVi: 'Bảng báo giá chuẩn mực chinh phục nhà mua hàng châu Âu',
      sourcePassageZh:
        '一家越南家居制造厂今年初收到德国采购商的询价邮件，要求在四十八小时内提交三十种竹木厨具的正式报价。以前外贸部只把单价写进正文直接发过去，结果常常因信息不全失去订单。新任业务主管孙婷接手后，借鉴国际贸易标准，设计了一套结构清晰的专业报价单：表格不仅按产品型号详细标注了尺寸规格、环保认证、起订量与不同批量梯度价格，还附上高清实物细节图和包装装箱参数，并把有效期限和样品寄送说明列在最下方。德国买家收到后惊叹效率与专业度远超其他供应商，当天便确认先订购两万件试销批次。孙婷告诉年轻同事，严谨细致的标准报价单本身就是企业最好的无声推销员。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Xưởng gia dụng nhận thư hỏi giá từ đối tác Đức yêu cầu báo giá trong 48 giờ.',
        'Trước đây gửi giá sơ sài hay trượt đơn; trưởng nhóm Tôn Đình lập bảng báo giá chuẩn quốc tế.',
        'Bảng báo giá ghi rõ quy cách, chứng nhận, bậc số lượng, hình ảnh và thời hạn hiệu lực.',
        'Đối tác Đức ấn tượng và đặt ngay lô thử nghiệm 20.000 sản phẩm.',
      ],
      modelSummaryZh:
        '家居制造厂接到德国买家的紧急询价后，新任业务主管孙婷一改以往只写单价的简陋模式，按国际贸易标准制作了涵盖尺寸规格、环保认证、分级批量报价、实拍图与有效期限的规范报价单。德国买家对这种专业高效极为赞赏，当天便确认下单两万件试销，证实标准报价单更具竞争力。',
      modelSummaryVi:
        'Nhận được yêu cầu hỏi giá gấp từ khách Đức, trưởng nhóm Tôn Đình thiết kế bảng báo giá chuẩn mực kèm đủ quy cách, giá theo bậc và ảnh thật. Khách hàng khen ngợi sự chuyên nghiệp và đặt ngay đơn thử 20.000 chiếc.',
    },
  },
  'l-612': {
    faultySentence: {
      id: 'yb-612',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '面对买方的反复还价，我方代表始终本着互惠原则耐心解释成本构成。',
        '经过两轮坦诚友好的价格磋商，双方终于就批量采购折扣达成共识。',
        '在商务谈判桌上一味固执不肯让步，往往容易错失长期稳定的大客户订单。',
        '是否同意将这批货物的优惠折扣扩大到百分之十，这得取决于公司成本核算与高层会议的批准能否通过才行。',
      ],
      correctIndex: 3,
      errorType: '句式杂糅 (Lẫn "取决于..." và "...才能决定")',
      explanationVi: 'Câu D mắc lỗi hỗn hợp cấu trúc: dùng "取决于..." lại chêm thêm "...能否通过才行" ở cuối (nên viết gọn thành "...取决于公司成本核算以及高层会议是否批准").',
    },
    summaryDrill: {
      id: 'sum-612',
      titleZh: '以增值服务取代降价的谈判',
      titleVi: 'Đàm phán dùng dịch vụ giá trị gia tăng thay cho giảm giá thẳng',
      sourcePassageZh:
        '季度采购谈判桌前，老客户远东集团提出要求：今年所有商品必须在去年基础上再给予百分之八的额外折扣，否则就转向其他竞争对手采购。面对对方的强硬还价，销售总监林涛算了一笔账：如果直接照此让步，工厂几乎毫无利润可言。经过一夜思考，林涛没有简单生硬地拒绝，而是带着一份坦诚的成本透明清单走进会议室。他先用数据证明原材料和物流确实限制了降价空间，随后主动提出替代方案：价格保持原有折扣不变，但本厂愿意免费提供专属包装设计、优先排产绿色通道及两年破损免费补发服务。采购方经理盘算后发现，增值服务省下的隐性运营成本甚至超过百分之八的差价，双方最终微笑签下全年战略合同。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Khách hàng cũ đòi giảm giá thêm 8%, nếu nhượng bộ thẳng xưởng sẽ hết lợi nhuận.',
        'Giám đốc Lâm Đào đưa bảng chi phí minh bạch chứng minh không còn dư địa giảm giá trực tiếp.',
        'Anh đề xuất giữ giá nhưng tặng thiết kế bao bì, ưu tiên sản xuất và bảo hành hỏng miễn phí 2 năm.',
        'Khách hàng thấy tiết kiệm chi phí ẩn lớn hơn mức chiết khấu và vui vẻ ký hợp đồng năm.',
      ],
      modelSummaryZh:
        '面对老客户远东集团要求额外降价八个点的强硬还价，销售总监林涛没有硬性拒绝，而是坦诚展示原材料与物流成本清单，证明利润已无让步空间，转而以免费专属包装设计、优先排产通道及两年破损免费补发作为增值服务方案。客户核算后发现更省运营成本，双方微笑签署了全年合同。',
      modelSummaryVi:
        'Khi khách đòi giảm thêm 8%, giám đốc Lâm Đào không từ chối cứng nhắc mà minh bạch chi phí, rồi đề xuất tặng thiết kế bao bì, ưu tiên sản xuất và bảo hành đổi bù 2 năm. Khách thấy có lợi hơn nhiều và vui vẻ ký hợp đồng cả năm.',
    },
  },
  'l-613': {
    faultySentence: {
      id: 'yb-613',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '双方约定了货款采用百分之三十预付款加百分之七十电汇余款支付，由买卖共同确认。',
        '为了保障跨国贸易货款结算安全，大型订单普遍优先采用不可撤销的信用证方式。',
        '请在信用证开立之前，务必仔细核对交货期、港口名称和收货人信息等关键细节。',
        '尽职尽责地跟踪海运船期和清关动态，是避免交货期延误的可靠保障。',
      ],
      correctIndex: 0,
      errorType: '成分残缺 (Thiếu danh từ sau từ 买卖)',
      explanationVi: 'Câu A ở cuối viết "由买卖共同确认" bị thiếu từ "双方" ("买卖双方" — hai bên mua bán).',
    },
    summaryDrill: {
      id: 'sum-613',
      titleZh: '一个英文字母险些耽误的信用证',
      titleVi: 'Chữ cái sai trong thư tín dụng suýt làm chậm kỳ giao hàng',
      sourcePassageZh:
        '一家机械出口公司拿到了一笔价值三十万美元的海外订单，约定采用银行不可撤销信用证方式结算货款，交货期定于十月十五日。十月初货物已经装上货轮准备启航时，细心的单证员小周在复核信用证正本和提单文件时，突然发现收货公司英文名称漏掉了一个字母。按照国际银行严格审单规则，哪怕只是一处微小拼写偏差，银行也有权拒付全部货款。小周深知事关重大，立刻顶着时差连夜联系买方银行修改信用证条文，并协调船务公司同步更正提单单据。在距离开船仅剩六小时的时候，所有一致的合规凭证终于全部确认无误。公司总经理对她尽职尽责的严谨态度赞不绝口，保住了三十万美元货款的安全到账。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Đơn hàng xuất khẩu 300.000 USD chuẩn bị lên tàu theo hình thức thanh toán thư tín dụng L/C.',
        'Nhân viên chứng từ Tiểu Chu phát hiện tên công ty nhận hàng thiếu mất một chữ cái tiếng Anh.',
        'Nếu không sửa, ngân hàng nước ngoài có quyền từ chối thanh toán toàn bộ tiền hàng.',
        'Cô thức đêm liên hệ sửa L/C và vận đơn trước giờ tàu chạy 6 tiếng, bảo vệ an toàn khoản tiền.',
      ],
      modelSummaryZh:
        '机械出口公司一笔三十万美元的信用证订单临开船前，单证员小周复核正本与提单文件时敏锐发现收货方英文名称少了一个字母，极易遭银行严格审单拒付。她立刻顶着时差连夜联系买方修改信用证条文并同步更正提单，终于在开船前六小时确保单证完全合规，保住了全部货款。',
      modelSummaryVi:
        'Trước giờ tàu chạy, nhân viên chứng từ Tiểu Chu phát hiện tên bên nhận trên L/C 300.000 USD thiếu một chữ cái có nguy cơ bị ngân hàng từ chối thanh toán. Cô thức đêm phối hợp sửa khớp L/C và vận đơn trước 6 tiếng, bảo toàn tiền hàng.',
    },
  },
  'l-614': {
    faultySentence: {
      id: 'yb-614',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '法务部在审核大型商业合同时向来任劳任怨，逐字逐句打磨以做到精益求精。',
        '只要双方把违约责任写得十分具体明确，即使出现争议时就不怕找不到法律依据。',
        '双方签署任何合同条款之前，均须明确写清各自违约责任以及未来争议仲裁机构。',
        '倘若发生自然灾害等不可抗力事件，违约方应当在规定期限内出具官方证明并及时通报对方。',
      ],
      correctIndex: 1,
      errorType: '关联词搭配不当 (Sai cặp liên từ)',
      explanationVi: 'Câu B kết hợp sai cặp liên từ "即使...就..."! "即使..." (cho dù) phải đi với "...也...", còn để đi với "...就..." phải dùng "只要...就...".',
    },
    summaryDrill: {
      id: 'sum-614',
      titleZh: '不可抗力条款的温度与尺度',
      titleVi: 'Độ chuẩn xác và nhân văn của điều khoản Bất khả kháng',
      sourcePassageZh:
        '年初的一场罕见特大暴风雪封锁了北方多条高速公路，导致一家食品供应商连续四天无法按合同条款把冷冻原料送到南方某连锁餐厅。餐厅因备货中断损失惨重，一怒之下依据违约责任条款要求索赔二十万元，甚至准备提请商事仲裁。双方一度剑拔弩张，日常配送合作也差点被迫全面终止。所幸供应商在签订合同时提前听取了法务建议，把极端气象封路明确列为不可抗力免责范围，且保留了气象局停运通知及交警高速封闭证明。调解过程中，供应商不仅依约出示了完整证据，还主动承担了部分加急空运费用协助餐厅尽快恢复营业。最终餐厅被这份既守法规又重情义的担当打动，撤回了索赔并续签了三年供货协议。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Trận bão tuyết lớn làm tắc cao tốc khiến nhà cung cấp giao nguyên liệu muộn 4 ngày.',
        'Nhà hàng tổn thất nên đòi bồi thường 200.000 tệ hoặc đưa ra trọng tài.',
        'Nhờ hợp đồng quy định rõ thiên tai bất khả kháng kèm đủ giấy xác nhận chính thức, nhà cung cấp được miễn trách nhiệm.',
        'Nhà cung cấp còn chủ động hỗ trợ chi phí hàng không khẩn, giữ trọn đối tác ký tiếp 3 năm.',
      ],
      modelSummaryZh:
        '暴雪封路导致一家食品供应商延误交货四天，受损餐厅依据条款索赔二十万元并拟提请商事仲裁。幸运的是供应商此前听取法务建议在合同中明确了不可抗力免责范围，调解时及时出示气象与交警官方证明，并主动分担加急空运助力复工，最终既守法规又重情义地化解争端并续约三年。',
      modelSummaryVi:
        'Bão tuyết làm nhà cung cấp giao chậm 4 ngày, nhà hàng đòi bồi thường ra trọng tài. Nhờ hợp đồng quy định rõ điều khoản bất khả kháng kèm giấy xác nhận chính quyền và thiện chí hỗ trợ giao hàng không khẩn cấp, hai bên hóa giải và ký tiếp 3 năm.',
    },
  },
  'l-615': {
    faultySentence: {
      id: 'yb-615',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '在正式签署合作备忘录的仪式上，两国企业代表共同描绘了未来产业协同的蓝图。',
        '这家研究机构长期致力于绿色新能源技术研发，推动区域经济低碳转型。',
        '新签署的框架协议围绕着互惠互利原则展开，为企业拓展海外市场开辟新了道路。',
        '商业伙伴只有学会推己及人地考虑彼此难处，互惠合作才能行稳致远。',
      ],
      correctIndex: 2,
      errorType: '语序不当 (Từ 了 đặt sai sau chữ 新)',
      explanationVi: 'Câu C viết "开辟新了道路" đặt trợ từ "了" giữa "新" và danh từ là sai vị trí (phải viết "开辟了新道路" hoặc "开辟了新的道路").',
    },
    summaryDrill: {
      id: 'sum-615',
      titleZh: '把对手变成伙伴的备忘录',
      titleVi: 'Biên bản ghi nhớ biến đối thủ thành đối tác đồng hành',
      sourcePassageZh:
        '几年前，同处一片工业园区的两家包装企业一直为了争夺本地饮料大厂的订单而互相压价，结果利润越来越薄，谁也没有多余资金研发环保材料。眼看设备更新缓慢、技术落后，两家企业甚至都面临着客户流失的生存压力。后来在行业协会组织的座谈会上，两位总经理坐在一起推己及人地深入交流，意外发现彼此其实正好优势互补：甲厂擅长高速彩印技术，乙厂则拥有稳定低耗的纸浆成型生产线。经过两个月详细探讨，两家决定不再内耗，共同签署了战略合作备忘录，明确约定围绕互惠互利原则联合投标大型国际订单，各自分担最擅长的工序。半年之内，合体后的产能和品质立刻获得了多家跨国企业的青睐，利润率不仅翻了一番，双方还共建了一座绿色循环实验室。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Hai xưởng bao bì cạnh tranh ép giá lẫn nhau khiến lợi nhuận ngày càng mỏng.',
        'Tại tọa đàm, hai giám đốc trao đổi thẳng thắn phát hiện hai bên có thế mạnh bổ trợ nhau.',
        'Họ ký biên bản hợp tác chiến lược cùng đấu thầu đơn lớn, chia đúng khâu sở trường.',
        'Sau nửa năm lợi nhuận tăng gấp đôi và hai bên cùng xây dựng phòng thí nghiệm xanh.',
      ],
      modelSummaryZh:
        '同工业园区的两家包装企业长期为争夺订单而互相压价内耗，导致利润微薄且无力研发。经座谈深入交流发现彼此恰好拥有高速彩印与纸浆成型互补优势后，两厂共同签署战略合作备忘录，联合投标大型国际订单并各展所长。半年后合体产能赢得跨国客户青睐，利润翻番并共建绿色实验室。',
      modelSummaryVi:
        'Hai nhà máy bao bì từng phá giá lẫn nhau khiến lợi nhuận suy giảm. Sau khi nhận ra thế mạnh in ấn và tạo hình bổ trợ nhau, họ ký biên bản ghi nhớ hợp tác chia khâu sản xuất, giúp lợi nhuận tăng gấp đôi sau nửa năm.',
    },
  },
  'l-616': {
    faultySentence: {
      id: 'yb-616',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '各主要央行针对持续通货膨胀采取了审慎的利率调控措施，以稳定物价预期。',
        '分析季度国内生产总值数据时，既要看增速也要看居民消费结构的改善质量。',
        '面对消费市场的理性回归趋势，商家更应当聚焦产品创新而不是盲目烧钱补贴。',
        '由于央行有效调控了物价波动，使本季度消费市场的整体通胀预期明显降温了许多。',
      ],
      correctIndex: 3,
      errorType: '成分残缺 (Cặp 由于...使... làm thiếu chủ ngữ)',
      explanationVi: 'Câu D mở đầu bằng giới từ "由于..." lại kết hợp "使..." ở vế hai khiến câu không còn chủ ngữ (bỏ "由于" hoặc bỏ "使").',
    },
    summaryDrill: {
      id: 'sum-616',
      titleZh: '菜篮子里的宏观经济学',
      titleVi: 'Kinh tế học vĩ mô nhìn từ giỏ rau chợ sớm',
      sourcePassageZh:
        '许多普通人看到新闻里讨论国内生产总值、通货膨胀与货币调控，总觉得那只是金融专家书斋里深奥冰冷的数字，离自己的生活很远。其实宏观经济的每一次微小脉动，都实实在在映照在每日菜篮子的价格变化里。当央行适度收紧市场货币投放以遏制过度通胀时，街头小店贷款扩张的步伐会略微放缓，食品和日用品的涨价预期也随之稳住，老百姓存款的真实购买力得以保值；反之，当经济消费偏冷、企业开工不足时，政府又往往会通过减税降费与稳健刺激政策让工厂重现活力，确保毕业生更容易找到理想工作。读懂这些基础规律，不仅能让我们客观判断新闻趋势，更能帮普通家庭在理财与消费决策上少走弯路。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Nhiều người tưởng GDP hay lạm phát xa vời, nhưng chúng phản ánh ngay trong giá cả hằng ngày.',
        'Khi ngân hàng trung ương kiểm soát lạm phát, sức mua tiền gửi của dân được bảo vệ.',
        'Khi kinh tế chậm lại, chính sách giảm thuế kích cầu giúp doanh nghiệp tạo thêm việc làm.',
        'Hiểu quy luật vĩ mô giúp mỗi gia đình đọc tin tức chuẩn xác và quản lý tài chính sáng suốt.',
      ],
      modelSummaryZh:
        '人们常觉得国内生产总值与货币调控等宏观指标十分遥远，其实它们直接映照在每日菜篮子的物价与就业机会中。适度调控通胀能稳住物价、保护储蓄真实购买力，减税降费与刺激政策则帮助企业恢复活力并增加岗位。读懂这些基础规律，有助于普通家庭理性判断经济趋势与理财决策。',
      modelSummaryVi:
        'Nhiều người tưởng kinh tế vĩ mô xa xôi, song nó gắn thẳng với giá cả hằng ngày và việc làm. Kiểm soát lạm phát bảo vệ sức mua tiền gửi, còn giảm thuế kích thích kinh tế tạo việc làm, giúp gia đình ra quyết định tài chính đúng đắn.',
    },
  },
  'l-617': {
    faultySentence: {
      id: 'yb-617',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '人工智能和大数据分析技术的广泛应用，正在彻底改变并推动传统产业升级着数字经济转型。',
        '面对颠覆性技术浪潮，企业唯有保持持续研发投入才能跟上时代趋势。',
        '即便系统在高峰期遇到意外冲击，技术人员也要临危不惧地快速启动容灾预案。',
        '数字经济赋能制造业之后，生产线上的每一道损耗指标都能通过后台传感器实时监控。',
      ],
      correctIndex: 0,
      errorType: '搭配不当 / 语序混乱 (Động từ và trợ từ 着 sai chỗ)',
      explanationVi: 'Câu A ghép hai động từ cùng lúc rồi gắn "着" trước danh từ "数字经济转型" khiến cụm vị ngữ bị gãy ngữ pháp hoàn toàn ("推动传统产业向数字经济升级转型").',
    },
    summaryDrill: {
      id: 'sum-617',
      titleZh: '纺织老厂的算法“老师傅”',
      titleVi: '“Người thầy thuật toán” trong nhà máy dệt truyền thống',
      sourcePassageZh:
        '位于江南水乡的一家老牌纺织厂曾面临订单萎缩与人工质检效率低的双重困境，老师傅们每天盯着飞快运转的织布机肉眼查瑕疵，不仅眼睛酸痛，难免还会有几处微小的断纱漏网。三年前，年轻一代接班人顶住质疑，联合科技团队在每台老机器上方安装了高清工业视觉摄像头，引入人工智能识别系统与大数据分析。起初，老工人们担心新系统要抢走自己的饭碗；但短短半年后大家欣喜地发现，人工智能只是扮演了“火眼金睛”的助手角色：算法零点一秒就能精准标记布面异常并自动停机提示，老师傅则从枯燥重复劳动中解放出来，专注处理工艺调优与复杂故障维护。升级完成后，该厂次品率降低了七成，还成功拿下了海外高端运动品牌的大单。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Nhà máy dệt truyền thống gặp khó khăn vì kiểm tra lỗi vải bằng mắt thường hay sót và mỏi mệt.',
        'Thế hệ kế nghiệp lắp camera nhận diện AI và phân tích dữ liệu lên dây chuyền cũ.',
        'Thợ lâu năm ban đầu lo mất việc, nhưng thực tế được giải phóng khỏi việc lặp lại để chỉnh máy chuyên sâu.',
        'Tỷ lệ hàng lỗi giảm 70% và nhà máy giành được đơn hàng thể thao cao cấp nước ngoài.',
      ],
      modelSummaryZh:
        '江南一家老牌纺织厂面对订单萎缩与人工目测质检易疲劳漏检的双重困境，打破质疑在老织布机上引入人工智能视觉识别与大数据分析系统。算法零点一秒即可精准标出瑕疵并自动停机提示，老师傅得以解放出来专注工艺调优，彻底打消失业顾虑。最终该厂次品率大降七成并赢得海外大单。',
      modelSummaryVi:
        'Một nhà máy dệt cũ khắc phục lỗi kiểm tra thủ công bằng cách tích hợp camera AI và dữ liệu lớn. AI phát hiện lỗi trong tích tắc giúp thợ lành nghề tập trung chỉnh quy trình chuyên sâu, kéo giảm 70% phế phẩm và thắng đơn hàng lớn.',
    },
  },
  'l-618': {
    faultySentence: {
      id: 'yb-618',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '修修改改的过程中，编辑严谨地纠正了译稿里多处隐蔽的语序颠倒问题。',
        '为了避免不再发生类似的语法搭配不当错误，我把错题全部摘录到了笔记本上。',
        '诊断长难句病句时，最稳妥的方法就是先抽出句子主干看看主谓宾是否齐全。',
        '写完初稿后反复朗读修改，往往能立刻听出哪些表达还不够严谨流畅。',
      ],
      correctIndex: 1,
      errorType: '否定不当 (Lặp phủ định 避免 + 不再)',
      explanationVi: 'Câu B dùng "避免不再发生..." ("tránh để không còn xảy ra nữa" = để nó tiếp tục xảy ra!) tạo lỗi phủ định ngược nghĩa. Sửa: bỏ "不再" -> "为了避免再发生...".',
    },
    summaryDrill: {
      id: 'sum-618',
      titleZh: '标点与主干救活的一份公文',
      titleVi: 'Cách nắm xương sống chủ-vị giúp cứu sống bản công văn rối',
      sourcePassageZh:
        '刚刚进入市政府办公厅实习的研究生小赵接到了第一项独立任务：协助修改一份长达三页的社区养老设施改善方案汇报。初稿由多个科室汇总而成，里面塞满了动辄七八十字的超长复合句，不仅修饰语层层叠叠，还夹杂着多处“通过……使……”导致的主语残缺和动宾搭配不当。起初小赵从第一字逐行往后顺，改了半天反而越看越糊涂。指导老师看到后传授了他三招病句诊断法：先去掉所有修饰定状语，把剩下的主语、谓语、宾语主干拉出来念一遍；接着检查否定词是否重叠弄反原意；最后排查“能否、是否”一类两面词语有没有在下半句失去照应。小赵依此方法逐段拆分长句并严谨润色，两小时后交出的定稿连向来挑剔的厅长也夸赞“简练明白、无懈可击”。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Thực tập sinh Tiểu Triệu được giao sửa bản báo cáo tổng hợp đầy câu dài lủng củng và lỗi thiếu chủ ngữ.',
        'Đọc sửa từng chữ từ đầu khiến cậu càng sửa càng rối.',
        'Thầy hướng dẫn dạy 3 bước: tách xương sống chủ-vị-tân, rà lặp phủ định và kiểm tra đối ứng hai mặt.',
        'Áp dụng đúng phương pháp, sau 2 tiếng cậu hoàn thành bản thảo súc tích chuẩn xác.',
      ],
      modelSummaryZh:
        '实习生小赵在修改一份由多部门汇总的长报告初稿时，因句式冗长和语病频出而越改越乱。指导老师传授他“先抽句子主干、再查重复否定、最后核两面照应”的三步诊断法后，他逐段拆分长句并严谨润色，两小时便顺利提交了简明流畅、无懈可击的定稿，获得领导高度称赞。',
      modelSummaryVi:
        'Thực tập sinh Tiểu Triệu sửa bản báo cáo rối rắm càng làm càng rối cho đến khi được hướng dẫn 3 bước: rút gọn tìm nòng cốt, rà từ phủ định và đối chiếu hai mặt. Chỉ sau 2 giờ áp dụng, anh hoàn tất văn bản gọn sáng chuẩn xác.',
    },
  },
  'l-619': {
    faultySentence: {
      id: 'yb-619',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '缩写练习考验的不只是记忆力，更是快速提炼叙事主线与主旨的概括能力。',
        '重写一千字的叙事长文时，必须忠实于原作的核心因果与人物最终命运。',
        '写好缩写的关键步骤首先是在阅读阶段用记号笔画出时间和人物线索，其次下笔时要用凝练的第三人称转述概括全篇大意才好写得完整精炼。',
        '光明磊落的人物形象往往不需要过多空洞评论，只要忠实交代关键抉择就能立住。',
      ],
      correctIndex: 2,
      errorType: '句式杂糅 / 啰嗦失衡 (Cuối câu ghép thừa "才好写得...")',
      explanationVi: 'Câu C ở vế sau nhồi quá dài và vướng hỗn hợp "...要用凝练的...转述...才好写得完整精炼" (chỉ cần ngắt thành "...再用凝练的第三人称概括全篇大意。").',
    },
    summaryDrill: {
      id: 'sum-619',
      titleZh: '画家的最后一块调色板',
      titleVi: 'Bảng màu cuối cùng của người họa sĩ già',
      sourcePassageZh:
        '老画家顾先生年轻时创作颇丰，暮年却因为视力急剧下降被迫停笔，搬进安静的郊外养老院居住。每天清晨，他依然习惯搬一把木椅坐在花园老槐树下晒太阳，闭着眼睛细听小鸟鸣叫和风吹树叶的沙沙声。院里新来的年轻护工小唐发现顾先生常常对着空白素描本出神，便抽空坐下来，把每天院子里发生的趣事、四季花朵开谢的细致色彩，一一用生动明亮的语言细致地念给老人听。有时讲到精彩处，老人仿佛又重新看见了阳光下明媚的红墙绿瓦。两年后的秋季画展上，在众人惊叹的目光中，顾先生和助手共同推出了一组以“声音的色彩”为主题的新作——他凭回忆口述构图与光影层次，由小唐等年轻爱好者在画布上精准落笔。这组跨越眼疾限制的作品让顾先生重拾创作喜悦，也让人们看到陪伴与热爱创造的奇迹。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Họa sĩ già Cố tiên sinh phải ngừng vẽ khi về viện dưỡng lão vì thị lực suy giảm.',
        'Hộ lý trẻ Tiểu Đường kiên nhẫn dùng lời văn sinh động miêu tả màu sắc thiên nhiên và chuyện vui mỗi ngày cho ông nghe.',
        'Hai năm sau, ông khẩu thuật bố cục màu sắc còn các bạn trẻ chắp bút thành bộ tranh "Sắc màu của âm thanh".',
        'Tác phẩm giúp ông tìm lại niềm vui sáng tác và cho thấy sức mạnh của tình bạn, đam mê.',
      ],
      modelSummaryZh:
        '老画家顾先生暮年因视力急剧下降被迫停笔住进养老院，年轻护工小唐便每天抽空用生动明亮的语言为他细致描绘园中趣事和四季花木色彩。两年后，顾先生凭回忆口述构图与光影层次，与年轻助手合力在秋季画展推出新作，重拾创作喜悦，展现出真诚陪伴与热爱跨越身体局限的奇迹。',
      modelSummaryVi:
        'Họa sĩ già họ Cố mất thị lực phải bỏ bút, được hộ lý Tiểu Đường ngày ngày miêu tả sắc màu thiên nhiên cho nghe. Hai năm sau ông đọc ý tưởng để nhóm bạn trẻ vẽ hộ nên bộ tranh mới, giúp ông tìm lại niềm vui nghệ thuật.',
    },
  },
  'l-620': {
    faultySentence: {
      id: 'yb-620',
      promptVi: 'Chọn câu CÓ LỖI SAI NGỮ PHÁP (病句) trong 4 lựa chọn sau:',
      options: [
        '唯有经过千日以上的厚积薄发，语言运用才能真正接近登峰造极的从容境界。',
        '通过系统复习六级全真题库，我们不仅领略了当代汉语之美，也巩固了学术思辨能力。',
        '把前五级积累的词汇语法融会贯通之后，阅读长篇报刊文章就会变得轻松许多。',
        '无论遇到多么晦涩的生词，只要善于结合上下文线索推理和咨询，就能很快破解大概含义。',
      ],
      correctIndex: 3,
      errorType: '搭配不当 ("咨询" không nhận "大概含义" làm tân ngữ trừu tượng kiểu này)',
      explanationVi: 'Câu D dùng "...推理和咨询" rồi đi với "破解大概含义": "咨询" (tham vấn/hỏi chuyên gia) không thể trực tiếp làm hành động tự đoán khi đọc bài thi với nghĩa chung chung như "分析/推测".',
    },
    summaryDrill: {
      id: 'sum-620',
      titleZh: '藏在错题本里的“金钥匙”',
      titleVi: '“Chìa khóa vàng” nằm trong cuốn sổ ghi lỗi sai',
      sourcePassageZh:
        '备考汉语最高级别那一年，越南留学生黎明买来市面上几乎所有模拟试卷，每天起早贪黑刷题，结果三次模拟测试分数始终停在及格线边缘，令他既疲惫又焦虑。一天晚自习，他向高分通过考核的学姐林芳求助。林芳没有急着送他新资料，而是借来他那几本画满红叉的卷子翻了半小时，随后指着一叠厚纸说：“你做了两千道题，却从不归类为什么错——同一类搭配不当的病句，你在不同卷子里连续错了四次！”听完点拨，黎明果断暂停盲目题海战术，每天拿出半小时认真整理专属错题本，按词汇辨析、语病类型、缩写丢失要点分别归档并每周重测。三个月后走上正式考场，那些曾经绕来绕去的难题一眼望去便清晰通透。发榜那天，黎明如愿取得高分，深刻领悟到厚积薄发与精准反思的真谛。',
      readTimeSec: 120,
      targetMinChars: 100,
      targetMaxChars: 150,
      keyPoints: [
        'Du học sinh Lê Minh luyện rất nhiều đề thi thử nhưng điểm mãi dậm chân tại chỗ.',
        'Đàn chị Lâm Phương xem bài làm và chỉ ra lỗi do làm ồ ạt mà không phân loại lỗi lặp lại.',
        'Anh dừng luyện đề mù quáng, lập sổ tay phân loại lỗi ngữ pháp và tóm tắt để kiểm tra hàng tuần.',
        'Ba tháng sau anh thi chính thức đạt điểm cao, hiểu ra giá trị của tích lũy sâu và tự soi lỗi.',
      ],
      modelSummaryZh:
        '留学生黎明备考汉语最高级别时每天起早贪黑盲目刷题，模拟分却始终停留在及格线边缘，令他焦虑不已。经高分学姐查看卷子并指出病根在于从不归类反复犯错的同类型题目后，他暂停题海战术，改建专属错题本按类归档并每周重测。三个月后他顺利考取高分，领悟到厚积薄发与精准反思的重要性。',
      modelSummaryVi:
        'Lê Minh luyện ồ ạt nhiều đề nhưng điểm vẫn giậm chân vì không hệ thống lỗi lặp lại. Nghe đàn chị khuyên, anh chuyển sang lập sổ phân loại lỗi sai và ôn định kỳ hàng tuần, ba tháng sau bứt phá đạt điểm cao.',
    },
  },
};

export default { HSK5_ESSAY_80_DRILLS, HSK6_DRILLS };

