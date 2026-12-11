// ---------- Hộp thư nhỏ (Lời nhắn thời gian thực, Mở khi vợ cần, Thư tay & Niêm phong ngày cưới) ----------
const MAIL_SLOTS = {
  morning: [
    { t: 'Chào buổi sáng vợ yêu ♥', b: 'Hôm nay trời đẹp hay nắng gắt thì vợ vẫn cứ là người xinh nhất nha. Nhớ ăn sáng đầy đủ, uống một cốc nước ấm rồi bắt đầu ngày mới thật nhẹ nhàng nhé!' },
    { t: 'Nạp năng lượng đầu ngày nào!', b: 'Đừng bỏ bữa sáng đâu đấy vợ ơi, giữ sức khỏe để còn thật rạng rỡ đi thử váy cưới cùng chồng nữa. Chúc vợ một buổi sáng thật nhiều niềm vui ♥' },
    { t: 'Gửi vợ một cái ôm buổi sáng', b: 'Hôm nay có chuyện gì vui hay hơi bận một chút thì cứ nhắn chồng kể nghe nha. Chỉ cần nhớ là luôn có chồng ở bên đồng hành cùng vợ.' },
    { t: 'Chúc cô dâu tương lai ngày mới rực rỡ', b: 'Mỗi sáng thức dậy lại gần thêm một ngày nữa đến lúc mình về chung một nhà rồi. Cười thật tươi lên nhé vợ yêu ♥' },
    { t: 'Nhắc nhẹ buổi sáng nè', b: 'Hôm nay vợ nhớ mang theo chai nước, bôi kem chống nắng kỹ vào rồi đi làm cho thật thoải mái nhé. Yêu vợ nhiều!' },
    { t: 'Buổi sáng bình yên nhé vợ', b: 'Chuyện chuẩn bị cưới mình cứ thong thả làm từng chút một, không phải vội đâu. Hôm nay vợ chỉ cần thật vui và khỏe thôi ♥' },
  ],
  noon: [
    { t: 'Đến giờ nghỉ trưa rồi vợ ơi!', b: 'Tạm gác việc sang một bên đi ăn cơm thật ngon nhé. Đừng mải làm mà bỏ bữa hay ăn qua loa, chiều dễ mệt lắm đó vợ yêu ♥' },
    { t: 'Chợp mắt một xíu cho khỏe nha', b: 'Ăn trưa xong vợ nhớ nghỉ mắt 15–20 phút cho đỡ mỏi nhé. Cô dâu xinh đẹp là không được để mắt thâm quầng đâu nha ♥' },
    { t: 'Trưa nay vợ ăn món gì ngon thế?', b: 'Nhớ ăn thêm rau và uống đủ nước nha vợ. Nếu trưa nay hơi ngán cơm thì chiều nói chồng mua món gì ngon ngon bồi bổ nhé!' },
    { t: 'Nghỉ giữa hiệp thôi nào vợ yêu', b: 'Nửa ngày đã trôi qua rất giỏi rồi! Thả lỏng vai, hít thở sâu và ăn một bữa trưa thật ấm bụng đi nhé ♥' },
    { t: 'Điểm danh giờ trưa ♥', b: 'Chồng nhắn nhỏ nhắc vợ: nhớ ăn đúng giờ, nghỉ đúng giấc. Có mệt một xíu thì tối về chồng bù cho một cái ôm thật chặt nha.' },
    { t: 'Cơm trưa ngon miệng nhé vợ', b: 'Giữa trưa mở sổ cưới xem chắc vợ lại đang nghĩ đến chuyện lễ tiệc hả? Ăn no bụng trước đã rồi tối hai vợ chồng bàn tiếp nhé ♥' },
  ],
  afternoon: [
    { t: 'Cố lên nốt buổi chiều nhé vợ ♥', b: 'Tầm này hay hơi buồn ngủ hoặc tụt năng lượng lắm đúng không? Vợ đứng dậy vươn vai uống ngụm nước đi, thèm trà sữa thì cứ mạnh dạn nhắn chồng nha!' },
    { t: 'Nhắc vợ uống thêm nước nào', b: 'Chiều rồi đó, vợ uống đủ nước chưa? Da đẹp mịn màng đến ngày cưới là nhờ mấy thói quen nhỏ mỗi chiều như vậy đấy ♥' },
    { t: 'Một chút ngọt ngào buổi chiều', b: 'Nếu chiều nay công việc hơi nhiều thì đừng căng thẳng quá nhé. Xong giờ làm là mình về với nhau, mọi chuyện có chồng chia sẻ cùng vợ rồi.' },
    { t: 'Chiều nay vợ muốn ăn gì nào?', b: 'Cố nốt vài tiếng nữa là hết giờ làm rồi! Chồng đang nghĩ xem tối nay ăn gì cho vợ thích đây — có món nào đang thèm thì nhắn chồng liền nha ♥' },
    { t: 'Gửi gió mát buổi chiều cho vợ', b: 'Vợ ơi, nghỉ mắt khỏi màn hình một phút đi nhé. Cảm ơn vợ mỗi ngày đều cố gắng cùng chồng vun vén cho tổ ấm nhỏ sắp tới ♥' },
    { t: 'Sắp hết giờ làm rồi cố lên!', b: 'Đếm ngược nốt buổi chiều thôi nè. Lúc rảnh vợ mở thử mục Bảng màu hoặc Nhạc cưới xem cho thư giãn đầu óc nha ♥' },
  ],
  evening: [
    { t: 'Chào buổi tối vợ yêu ♥', b: 'Hôm nay một ngày của vợ thế nào? Ăn tối thật ngon miệng, tắm nước ấm cho thư giãn rồi kể chồng nghe chuyện hôm nay nhé.' },
    { t: 'Buổi tối nhẹ nhàng bên nhau', b: 'Tối nay nếu rảnh, hai vợ chồng mình mở kho Vendor thả tim vài mẫu váy cưới hay chọn thêm một bài nhạc bước vào lễ đường nhé vợ ♥' },
    { t: 'Thưởng cho vợ một buổi tối thảnh thơi', b: 'Cả ngày làm việc vất vả rồi, tối nay cứ thả lỏng hết mức có thể nhé. Chuyện cưới xin còn nhiều thời gian, mình cứ vừa làm vừa tận hưởng thôi ♥' },
    { t: 'Chồng nhớ vợ rồi nè', b: 'Tối nay vợ đã ăn no chưa? Dù gần hay xa thì tối nào chồng cũng thấy thật may mắn vì sắp được gọi em là vợ cả đời ♥' },
    { t: 'Góc nhỏ buổi tối của hai đứa', b: 'Nếu hôm nay hai đứa mình có kỷ niệm gì vui, vợ ghé góc Nhật ký lưu lại một tấm ảnh nhé — sau này nhìn lại chắc chắn sẽ mỉm cười thật lâu.' },
    { t: 'Buổi tối ấm áp nhé vợ yêu', b: 'Nhớ dưỡng da, uống ngụm nước ấm và đừng ôm việc về tối muộn nha. Mọi việc lớn nhỏ đều có hai vợ chồng mình cùng lo ♥' },
  ],
  night: [
    { t: 'Muộn rồi, đi ngủ sớm thôi vợ yêu ♥', b: 'Tắt điện thoại ngủ sớm giữ da đẹp làm cô dâu rạng rỡ nhất nào! Mọi việc chưa xong cứ để ngày mai hai vợ chồng cùng lo tiếp nhé. Chúc vợ ngủ thật ngon ♥' },
    { t: 'Chúc cô dâu của anh ngủ ngon', b: 'Đừng thức khuya suy nghĩ linh tinh chuyện cưới xin nữa nhé. Mọi thứ rồi sẽ đâu vào đấy hết thôi, nhắm mắt ngủ một giấc thật sâu nào vợ ♥' },
    { t: 'Gửi vợ cái ôm chúc ngủ ngon', b: 'Trời khuya rồi, đắp chăn cẩn thận đừng để lạnh nhé vợ yêu. Hẹn gặp vợ trong giấc mơ thật ngọt và sáng mai thật tươi tỉnh ♥' },
    { t: 'Đêm yên bình nhé vợ ơi', b: 'Cảm ơn vợ vì hôm nay lại cùng chồng đi thêm một bước gần hơn tới ngày chung đôi. Ngủ thật ngon, sáng mai chồng lại thương vợ nhiều hơn hôm nay ♥' },
    { t: 'Báo động giờ đi ngủ nè!', b: 'Bé Hoa Hồng nhắc nhỏ: cô dâu thức khuya là mai dậy sẽ bị chồng phạt ôm bù đó nha! Đi ngủ sớm thôi vợ yêu ♥' },
    { t: 'Khép lại một ngày thật dịu êm', b: 'Đặt hết lo toan xuống gối thôi vợ. Dù có chuyện gì thì sáng mai mở mắt ra vẫn luôn có chồng ở đây với vợ. Ngủ ngon nhé ♥' },
  ],
};
const MAIL_DOW = {
  mon: { t: 'Đầu tuần thật nhẹ nhàng nhé vợ ♥', b: 'Thứ Hai thường hơi uể oải một chút, nhưng không sao — có chồng gửi vợ một tách năng lượng thật ngọt đây. Cứ thong thả mà đi, cả tuần này rồi sẽ trôi qua thật êm thôi!' },
  fri: { t: 'Thứ Sáu rồi, sắp cuối tuần vợ ơi!', b: 'Cố nốt hôm nay là được xả hơi cuối tuần rồi nè! Hai vợ chồng mình tính xem cuối tuần này đi ăn món gì ngon hay đi dạo chơi cho khuây khỏa nhé ♥' },
  wknd: { t: 'Cuối tuần thảnh thơi của hai đứa ♥', b: 'Cuối tuần rồi, vợ cứ ngủ nướng thêm một chút cho đã nhé! Hôm nay mình đi ăn ngon, hẹn hò hoặc thong thả xem thêm vài mẫu chuẩn bị cho ngày vui thôi nào.' },
};
const MAIL_MILESTONES = {
  365: { t: 'Tròn 1 năm đến ngày chung đôi ♥', b: 'Đúng 365 ngày nữa là tụi mình chính thức về chung một nhà rồi vợ ơi! Một năm chuẩn bị phía trước sẽ đầy kỷ niệm đáng nhớ — cùng nhau tận hưởng từng ngày nhé.' },
  300: { t: 'Cột mốc 300 ngày nữa thôi ♥', b: 'Thoắt cái đã bước sang mốc 300 ngày rồi! Mọi thứ cứ từ từ mình chuẩn bị cho thật chu đáo, quan trọng nhất là hai đứa mình luôn vui và thương nhau mỗi ngày.' },
  200: { t: 'Chỉ còn 200 ngày nữa là cưới rồi!', b: '200 ngày nghe có vẻ dài mà chớp mắt cái là tới liền đó vợ yêu. Hôm nay hai vợ chồng mình tự thưởng một bữa ngon ăn mừng cột mốc này nhé ♥' },
  150: { t: 'Còn 150 ngày — gần nửa chặng đường!', b: 'Mình đã đi được một quãng đường chuẩn bị rất giỏi rồi vợ ơi. Thấy vợ cùng chồng chăm chút từng chi tiết nhỏ mà chồng thương lắm luôn ♥' },
  100: { t: 'Đếm ngược 2 chữ số: Tròn 100 ngày ♥', b: 'Chỉ còn đúng 100 ngày nữa thôi là anh được rước em về chung một nhà rồi! Hồi hộp mà hạnh phúc quá vợ ơi — từ giờ mỗi ngày trôi qua đều thật đặc biệt.' },
  60: { t: 'Còn 2 tháng nữa thôi cô dâu ơi!', b: '60 ngày nữa là đến ngày trọng đại của tụi mình rồi. Nhớ giữ sức khỏe, ăn uống đầy đủ và chăm da đều đặn để tỏa sáng nhất trong ngày cưới nhé ♥' },
  50: { t: '50 ngày nữa về chung một nhà ♥', b: 'Nửa trăm ngày nữa thôi! Mọi thứ lớn nhỏ có bận rộn một chút thì vợ cứ tựa vào chồng nhé — mình cùng nhau hoàn thiện nốt chặng cuối thật đẹp.' },
  30: { t: 'Đúng 1 tháng nữa là ngày cưới ♥', b: 'Chỉ còn 30 ngày nữa thôi vợ yêu ơi! Cảm ơn em vì suốt chặng đường qua luôn dịu dàng và kiên nhẫn cùng anh. Tháng cuối này mình giữ tinh thần thật thoải mái nhé!' },
  14: { t: 'Còn đúng 2 tuần nữa thôi ♥', b: '14 ngày nữa là tụi mình đứng cạnh nhau trong ngày vui lớn nhất đời rồi! Mọi thứ cơ bản đã vào guồng, giờ vợ nhớ ngủ sớm, uống đủ nước và giữ tâm trạng thật vui nha.' },
  7: { t: 'Tuần lễ trọng đại bắt đầu rồi ♥', b: 'Chỉ còn 7 ngày nữa thôi cô dâu xinh đẹp nhất của anh! Đừng lo lắng điều gì cả — có anh, có gia đình hai bên Hải Phòng & Hà Giang cùng lo hết rồi. Em chỉ việc thật rạng rỡ thôi ♥' },
  3: { t: 'Còn 3 ngày nữa thôi vợ yêu ♥', b: 'Ba ngày nữa là hành trình mới của hai vợ chồng mình chính thức bắt đầu rồi! Nhớ ăn ngon, ngủ thật sâu và giữ sức khỏe nhé — anh nóng lòng đón em lắm rồi.' },
};
const OPEN_WHEN = [
  {
    id: 'tired', img: 'mascot/wave', tone: '', title: 'Khi vợ thấy mệt', sub: 'Nghỉ một chút nhé',
    notes: [
      { t: 'Tạm dừng lại một chút thôi vợ ơi', b: 'Vợ không cần lúc nào cũng phải cố làm hết mọi thứ đâu. Hôm nay mệt quá thì cứ gác lại hết, uống một ly nước ấm rồi nghỉ ngơi đi — phần còn lại để chồng lo cùng vợ nhé.' },
      { t: 'Vợ đã cố gắng rất nhiều rồi', b: 'Chồng biết có những ngày vừa đi làm vừa lo chuyện cưới xin khiến vợ oải lắm. Thương vợ nhiều. Tối nay không nghĩ việc gì nữa, để chồng bóp vai cho vợ đỡ mỏi nhé.' },
      { t: 'Cho phép mình lười một hôm nhé', b: 'Hôm nay cứ ăn món vợ thích, xem bộ phim vợ mê rồi ngủ một giấc thật đã — mọi việc cứ để mai tính nhé vợ yêu.' },
      { t: 'Tựa vào chồng một lát nào', b: 'Mệt thì cứ dựa vào anh nhé. Anh không làm thế giới bớt bận rộn được, nhưng lúc nào cũng ở đây để em nghỉ chân.' },
    ],
  },
  {
    id: 'worry', img: 'bouquet', tone: 'gold', title: 'Khi lo chuyện cưới', sub: 'Có chồng ở đây rồi',
    notes: [
      { t: 'Cưới là để vui, đừng tự tạo áp lực nhé', b: 'Đám cưới không cần phải hoàn hảo theo mắt người khác đâu vợ ơi — chỉ cần hôm đó có anh, có em, có hai bên gia đình ấm cúng và nụ cười thật tươi là trọn vẹn nhất rồi.' },
      { t: 'Đường xa Hải Phòng – Hà Giang cũng không ngại', b: 'Chuyện xe cộ, khách sạn, lễ nghi hai nhà có hơi nhiều đầu việc một chút, nhưng tụi mình đã sắp xếp rõ ràng từng bước rồi. Cứ gỡ từ từ từng việc một cùng chồng, không gì phải rối đâu em.' },
      { t: 'Mọi thứ rồi sẽ đâu vào đấy hết', b: 'Hít một hơi thật sâu nào cô dâu. Từ giờ tới ngày cưới còn đủ thời gian để chuẩn bị thật chỉn chu. Có khúc mắc gì em cứ nói với anh, hai đứa mình bàn nhẹ nhàng là xong hết.' },
      { t: 'Điều quan trọng nhất vẫn là hai đứa mình', b: 'Hoa tươi, váy áo hay mâm cỗ đều chỉ là phông nền thôi — điều đẹp nhất vẫn là tụi mình được nắm tay nhau bước sang chương mới. Thở phào nhẹ nhõm lên nhé vợ.' },
    ],
  },
  {
    id: 'miss', img: 'partner', tone: '', title: 'Khi vợ nhớ chồng', sub: 'Ôm vợ từ xa một cái',
    notes: [
      { t: 'Anh cũng đang nhớ em nhiều lắm', b: 'Mỗi lần mở lá thư này là coi như anh vừa gửi cho em một cái ôm thật chặt đấy. Nhắn tin hoặc gọi cho anh liền đi, chỉ cần nghe giọng em là anh vui cả ngày rồi.' },
      { t: 'Sắp không phải nhớ từ xa nữa rồi', b: 'Đếm ngược thêm một thời gian nữa thôi là sáng nào mở mắt ra cũng thấy nhau, tối nào cũng được ôm nhau đi ngủ rồi em ơi.' },
      { t: 'Gọi cho chồng ngay đi nào', b: 'Nếu em đang nhớ anh thì chắc chắn lúc này anh cũng đang nghĩ tới em đấy. Hẹn buổi gần nhất hai đứa gặp nhau, anh ôm bù thật lâu nhé.' },
      { t: 'Gửi thật nhiều thương nhớ tới em', b: 'Những lúc ở xa chỉ làm tụi mình thêm trân trọng lúc được ngồi cạnh nhau thôi. Giữ gìn sức khỏe nhé, anh lúc nào cũng hướng về em.' },
    ],
  },
  {
    id: 'praise', img: 'crown', tone: 'gold', title: 'Khi muốn được khen', sub: 'Vợ của anh là nhất',
    notes: [
      { t: 'Cô dâu xinh nhất trong mắt anh', b: 'Nói thật lòng không nịnh một câu nào: em mặc váy cưới kiểu gì, buộc tóc hay thả tóc thì trong mắt anh vẫn luôn là người xinh đẹp và duyên dáng nhất.' },
      { t: 'Anh thật sự may mắn khi có em', b: 'Em vừa khéo léo, vừa chu đáo, lại có gu thẩm mỹ rất tinh tế — anh vẫn hay nghĩ mình may mắn thế nào mới gặp và cưới được em đấy.' },
      { t: 'Lúc nào nhìn em cũng thấy thương', b: 'Dù lúc em cười tít mắt hay lúc em hơi cau mày suy nghĩ chọn mẫu hoa cưới, anh nhìn vẫn thấy đáng yêu hết sức luôn.' },
      { t: 'Vợ của anh giỏi lắm rồi', b: 'Từ công việc hằng ngày đến từng việc nhỏ chuẩn bị cho tổ ấm, em làm gì cũng thật có tâm. Anh tự hào về em nhiều lắm.' },
    ],
  },
  {
    id: 'hungry', img: 'meal', tone: '', title: 'Khi thèm món ngon', sub: 'Đi ăn ngon thôi nào',
    notes: [
      { t: 'Chồng mời một ly trà sữa nhé', b: 'Chụp màn hình gửi anh ngay đi — anh tài trợ liền một ly trà sữa full topping hoặc món ăn vặt em đang thèm, không cần lý do gì hết nha.' },
      { t: 'Đói bụng là dễ tụt tâm trạng lắm', b: 'Tối nay hoặc cuối tuần này em cứ chỉ đích danh món em muốn ăn, anh đưa đi ăn liền chứ không hỏi câu "ăn gì cũng được" đâu.' },
      { t: 'Cứ ăn một chút cho vui vẻ nhé', b: 'Giữ dáng thì giữ dáng, nhưng lúc thèm quá thì cứ thưởng cho mình một miếng bánh ngọt hay ly nước mát đi em — cô dâu vui vẻ mới là cô dâu xinh nhất.' },
      { t: 'Hôm nay vợ muốn ăn gì nào?', b: 'Lẩu, nướng, ốc hay trà sữa? Em thích món nào cứ nhắn anh một tiếng, xong việc anh qua đón hoặc đặt mang tới liền nhé.' },
    ],
  },
  {
    id: 'sleep', img: 'mascot/sleep', tone: 'gold', title: 'Khi đêm khó ngủ', sub: 'Ngủ một giấc thật sâu',
    notes: [
      { t: 'Thả lỏng rồi nhắm mắt nhé em', b: 'Đặt điện thoại xuống cạnh gối, hít vào nhẹ nhàng rồi thở ra thật chậm nhé. Cứ yên tâm ngủ một giấc thật sâu, có anh ở đây với em rồi.' },
      { t: 'Đừng nghĩ chuyện ngày mai nữa nha', b: 'Đêm khuya đầu óc hay nghĩ linh tinh đủ thứ lo lắng lắm, nhưng sáng mai thức dậy mọi thứ lại nhẹ tênh thôi. Nhắm mắt ngủ ngoan nhé vợ yêu.' },
      { t: 'Chúc cô dâu của anh mơ thật đẹp', b: 'Mơ thấy hai đứa mình tay trong tay trong ngày nắng đẹp, có hoa và tiếng cười đầy ắp nhé. Anh thương em rất nhiều, ngủ ngon nào.' },
      { t: 'Khép lại một ngày thật êm ái', b: 'Cả thế giới đi ngủ hết rồi, em cũng cho đôi mắt nghỉ ngơi đi nhé. Sáng mai thức dậy anh lại ở đây thương em thêm một ngày nữa.' },
    ],
  },
];
const MAIL_MOODS = ['Ngọt ngào', 'Cổ vũ', 'Hẹn hò', 'Cảm ơn', 'Nhắc nhỏ'];
const ML_FLAP_SVG = '<svg class="ml-env-flap" viewBox="0 0 200 38" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 L100 32 L200 0 Z" fill="rgba(235,221,203,.32)"/><path d="M0 0 L100 32 L200 0" fill="none" stroke="#e2d2be" stroke-width="1.2"/></svg>';
const ML_STAMP_SVG = '<svg class="ml-stamp" viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="28" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 2.5"/><circle cx="32" cy="32" r="22" stroke="currentColor" stroke-width=".9"/><path d="M32 42.5C28.2 39.2 21.5 34.4 21.5 28.4C21.5 24.9 24.1 22.5 27.3 22.5C29.4 22.5 31.1 23.6 32 25.3C32.9 23.6 34.6 22.5 36.7 22.5C39.9 22.5 42.5 24.9 42.5 28.4C42.5 34.4 35.8 39.2 32 42.5Z" fill="currentColor" fill-opacity=".22" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><circle cx="15.5" cy="32" r="1.2" fill="currentColor"/><circle cx="48.5" cy="32" r="1.2" fill="currentColor"/></svg>';
const ML_SPRIG_SVG = '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" aria-hidden="true"><path d="M8 90 C 20 62, 42 36, 82 14"/><path d="M24 64 C 14 54, 16 42, 28 40 C 31 50, 30 58, 24 64 Z"/><path d="M41 46 C 48 34, 60 32, 66 40 C 56 46, 48 48, 41 46 Z"/><path d="M56 30 C 52 18, 60 11, 70 14 C 68 23, 62 28, 56 30 Z"/></svg>';
let mailSlotOffset = 0;
let owCursor = {};

function getReadMail() {
  try { return JSON.parse(localStorage.wd_mail_read || '{}') || {}; } catch { return {}; }
}
function isMailRead(id) { return Boolean(id && getReadMail()[String(id)]); }
function markMailRead(id) {
  if (!id) return;
  const r = getReadMail();
  if (r[String(id)]) return;
  r[String(id)] = Date.now();
  const keys = Object.keys(r);
  if (keys.length > 180) {
    keys.sort((a, b) => (r[a] || 0) - (r[b] || 0)).slice(0, keys.length - 180).forEach(k => delete r[k]);
  }
  localStorage.wd_mail_read = JSON.stringify(r);
}
function getLoveNotes() {
  const arr = getJsonCfg('love_notes', []);
  return Array.isArray(arr) ? arr : [];
}
function saveLoveNote(note) {
  const arr = getLoveNotes();
  const i = arr.findIndex(x => String(x.id) === String(note.id));
  if (i >= 0) arr[i] = note; else arr.unshift(note);
  arr.sort((a, b) => String(b.created || '').localeCompare(String(a.created || '')));
  saveJsonCfg('love_notes', arr);
}
function delLoveNote(id) {
  saveJsonCfg('love_notes', getLoveNotes().filter(x => String(x.id) !== String(id)));
}
function getCapsules() {
  const arr = getJsonCfg('time_capsules', []);
  return Array.isArray(arr) ? arr : [];
}
function saveCapsule(cap) {
  const arr = getCapsules();
  const i = arr.findIndex(x => String(x.id) === String(cap.id));
  if (i >= 0) arr[i] = cap; else arr.unshift(cap);
  saveJsonCfg('time_capsules', arr);
}
function delCapsule(id) {
  saveJsonCfg('time_capsules', getCapsules().filter(x => String(x.id) !== String(id)));
}
function capsuleStatus(cap, now = new Date()) {
  const mode = cap.unlockMode || 'wedding';
  let unlockIso = '';
  if (mode === 'custom') unlockIso = isoOf(cap.unlockDate);
  else {
    const wd = parseDate(cfg('ngay_cuoi'));
    if (wd) {
      if (mode === 'eve') wd.setDate(wd.getDate() - 1);
      unlockIso = iso(wd);
    }
  }
  if (!unlockIso) return { locked: true, noDate: true, unlockIso: '', daysLeft: null, label: 'Đợi chọn ngày cưới' };
  const target = new Date(unlockIso + 'T00:00');
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const daysLeft = Math.ceil((target - today) / 864e5);
  if (daysLeft > 0) return { locked: true, noDate: false, unlockIso, daysLeft, label: `Niêm phong đến ${dmy(target)} · còn ${daysLeft} ngày` };
  return { locked: false, noDate: false, unlockIso, daysLeft: 0, label: 'Đã đến ngày mở thư ♥' };
}
function getSpecialOccasionLetter(now = new Date()) {
  const y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
  const today = new Date(y, m - 1, d);
  const L = lunar(now);
  const nextL = lunar(new Date(y, m - 1, d + 1));
  const wdDate = parseDate(cfg('ngay_cuoi'));
  const days = wdDate ? Math.ceil((wdDate - today) / 864e5) : null;
  const bd = parseDate(cfg('sinh_co_dau'));
  const an = parseDate(cfg('ngay_ky_niem'));

  if (days === 0) return { id: 'rt-wd-0', kicker: 'Ngày trọng đại', t: 'Hôm nay mình chính thức về chung một nhà ♥', b: 'Chúc mừng ngày cưới của hai vợ chồng mình! Cảm ơn em đã chọn nắm tay anh đi tiếp quãng đời thật dài phía trước. Hôm nay em cứ cười thật rạng rỡ nhé — cô dâu đẹp nhất đời anh.', special: true };
  if (days === 1) return { id: 'rt-wd-1', kicker: 'Đêm trước ngày cưới', t: 'Ngày mai anh đón em về nhà rồi ♥', b: 'Đêm cuối trước ngày trọng đại, nhớ đặt mọi lo lắng xuống và ngủ một giấc thật sâu nhé vợ yêu. Ngày mai anh sẽ đến đón em với tất cả niềm hạnh phúc lớn nhất đời mình.', special: true };
  if (bd && bd.getMonth() + 1 === m && bd.getDate() === d) {
    const extra = days !== null && days > 0 && days <= 365
      ? 'Sinh nhật thật đặc biệt trước khi chính thức về chung một nhà — '
      : days !== null && days < 0 ? 'Thêm một tuổi mới bên nhau với tư cách vợ chồng — ' : '';
    return { id: 'rt-bd-' + y, kicker: 'Sinh nhật vợ yêu', t: 'Chúc mừng sinh nhật cô dâu xinh đẹp nhất ♥', b: `${extra}chúc vợ yêu tuổi mới luôn rạng rỡ, bình an, khỏe mạnh và lúc nào cũng được chồng chiều chuộng thật nhiều. Cảm ơn em đã đến bên đời anh.`, special: true };
  }
  if (an && an.getMonth() + 1 === m && an.getDate() === d) {
    const yrs = y - an.getFullYear();
    const yrTxt = yrs > 0 ? `tròn ${yrs} năm bên nhau` : 'ngày kỷ niệm ngọt ngào của hai đứa';
    return { id: 'rt-an-' + y, kicker: 'Ngày kỷ niệm', t: `Chúc mừng ${yrTxt} ♥`, b: 'Cảm ơn vợ vì đã cùng anh đi qua biết bao kỷ niệm vui buồn để hôm nay tụi mình cùng nhau chuẩn bị cho ngày chung đôi. Yêu vợ hôm nay nhiều hơn hôm qua rất nhiều.', special: true };
  }
  if (days !== null && MAIL_MILESTONES[days]) {
    const ms = MAIL_MILESTONES[days];
    return { id: 'rt-ms-' + days, kicker: `Còn ${days} ngày đến ngày cưới`, t: ms.t, b: ms.b, special: true };
  }
  if (!L.leap && L.m === 1 && L.d >= 1 && L.d <= 3) {
    return { id: `rt-tet-${L.y}-${L.d}`, kicker: `Mùng ${L.d} Tết ${yearName(L.y)}`, t: 'Chúc mừng năm mới vợ yêu ♥', b: 'Chúc vợ một năm mới thật nhiều sức khỏe, bình an, mọi dự định cho đám cưới và tổ ấm nhỏ của hai đứa mình đều suôn sẻ, viên mãn và ngập tràn tiếng cười nhé.' , special: true };
  }
  if (!L.leap && L.m === 12 && nextL.m === 1 && nextL.d === 1) {
    return { id: 'rt-eve-' + L.y, kicker: 'Đêm Giao thừa', t: 'Cùng nhau đón năm mới thật đẹp nhé vợ ♥', b: 'Khép lại một năm cũ thật nhiều kỷ niệm bên nhau. Cảm ơn em đã luôn đồng hành cùng anh — bước sang năm mới, mình cùng nhau xây tổ ấm thật hạnh phúc nhé.' , special: true };
  }
  if (m === 2 && d === 14) return { id: 'rt-val-' + y, kicker: 'Valentine · 14/02', t: 'Happy Valentine’s Day, vợ yêu', b: 'Không chỉ hôm nay mà mọi ngày trong năm anh đều muốn cưng chiều và thương em thật nhiều. Hôm nay mình hẹn hò thật ngọt nhé cô dâu của anh.', special: true };
  if (m === 3 && d === 8) return { id: 'rt-83-' + y, kicker: 'Quốc tế Phụ nữ · 08/03', t: 'Chúc mừng ngày 8/3 vợ yêu ♥', b: 'Chúc cô gái xinh đẹp nhất đời anh luôn rạng rỡ như hoa, ít mệt mỏi, nhiều niềm vui và mãi được nâng niu như công chúa — hôm nay và cả sau này khi về chung một nhà.', special: true };
  if (!L.leap && L.m === 7 && L.d === 7) return { id: 'rt-77-' + L.y, kicker: 'Thất Tịch · 7/7 ÂL', t: 'Không cần ăn chè cầu duyên nữa rồi', b: 'Người ta ăn chè đậu đỏ cầu duyên, còn tụi mình thì đã tìm thấy nhau và sắp về chung một nhà rồi. Cơ mà nếu em thèm thì tối nay anh vẫn mua chè đậu đỏ ăn chung cho vui nha.', special: true };
  if (!L.leap && L.m === 8 && L.d === 15) return { id: 'rt-tt-' + L.y, kicker: 'Trung thu · 15/8 ÂL', t: 'Trung thu ấm áp nhé vợ yêu ♥', b: 'Chúc vợ một mùa Trung thu thật vui, thưởng thức miếng bánh ngon bên tách trà ấm. Mong mọi mùa trăng tròn về sau tụi mình đều được ngắm cùng nhau dưới một mái nhà.' , special: true };
  if (m === 10 && d === 20) return { id: 'rt-2010-' + y, kicker: 'Phụ nữ Việt Nam · 20/10', t: 'Chúc mừng 20/10 cô dâu của anh ♥', b: 'Cảm ơn vợ vì sự dịu dàng, chu đáo và tình yêu em dành cho anh mỗi ngày. Chúc em luôn xinh đẹp, vui vẻ và hạnh phúc ngập tràn nhé.', special: true };
  if (m === 12 && (d === 24 || d === 25)) return { id: 'rt-xmas-' + y, kicker: 'Giáng sinh an lành', t: 'Merry Christmas vợ yêu ♥', b: 'Trời cuối năm se lạnh rồi, nhớ mặc ấm giữ gìn sức khỏe nhé em. Món quà Giáng sinh tuyệt vời nhất của anh chính là có em đồng hành trên chặng đường sắp tới.', special: true };
  if (m === 12 && d === 31) return { id: 'rt-nye-' + y, kicker: 'Ngày cuối năm', t: 'Cảm ơn vợ vì một năm tuyệt vời ♥', b: 'Ngày cuối cùng của năm rồi — cảm ơn em vì đã luôn ở bên anh qua mọi niềm vui nỗi buồn. Chào đón năm mới thật rực rỡ cùng nhau nhé vợ yêu.', special: true };
  if (m === 1 && d === 1) return { id: 'rt-ny-' + y, kicker: `Năm mới ${y}`, t: `Chào năm ${y} thật rực rỡ nhé vợ ♥`, b: 'Chúc hai vợ chồng mình một năm mới bình an, nhiều sức khỏe, công việc thuận lợi và mọi kế hoạch cho ngày trọng đại đều thật trọn vẹn.' , special: true };
  return null;
}
function getTimeSlotLetter(now = new Date(), offset = 0) {
  const y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate(), h = now.getHours(), wd = now.getDay();
  const slot = h >= 5 && h < 11 ? 'morning'
    : h >= 11 && h < 14 ? 'noon'
    : h >= 14 && h < 18 ? 'afternoon'
    : h >= 18 && h < 22 ? 'evening' : 'night';
  const slotMeta = {
    morning: { label: 'Gửi vợ buổi sáng', seed: 1 },
    noon: { label: 'Nhắn nhỏ giờ trưa', seed: 2 },
    afternoon: { label: 'Gửi vợ buổi chiều', seed: 3 },
    evening: { label: 'Lời nhắn buổi tối', seed: 4 },
    night: { label: 'Chúc vợ ngủ ngon', seed: 5 },
  }[slot];
  const pool = [...MAIL_SLOTS[slot]];
  if (wd === 1 && slot === 'morning') pool.unshift(MAIL_DOW.mon);
  if (wd === 5 && (slot === 'afternoon' || slot === 'evening')) pool.unshift(MAIL_DOW.fri);
  if ((wd === 0 || wd === 6) && (slot === 'morning' || slot === 'afternoon')) pool.unshift(MAIL_DOW.wknd);
  const dayOfYear = Math.floor((new Date(y, m - 1, d) - new Date(y, 0, 0)) / 864e5);
  const idx = ((dayOfYear + slotMeta.seed * 7 + offset) % pool.length + pool.length) % pool.length;
  const pick = pool[idx];
  return {
    id: `rt-${iso(now)}-${slot}`,
    slot,
    kicker: slotMeta.label,
    shortKicker: slotMeta.label,
    t: pick.t,
    b: pick.b,
    special: false,
    poolLen: pool.length,
  };
}
function getRealtimeLetter(now = new Date(), offset = 0) {
  const datePretty = `${wdLong(now)}, ${pad(now.getDate())} tháng ${pad(now.getMonth() + 1)}`;
  if (offset === 0) {
    const sp = getSpecialOccasionLetter(now);
    if (sp) return { ...sp, timeText: datePretty };
  }
  const tl = getTimeSlotLetter(now, offset);
  return { ...tl, timeText: datePretty };
}
function getRole() {
  const r = localStorage.wd_role;
  return r === 'vo' || r === 'chong' ? r : '';
}
function roleFromStr(r = getRole()) {
  return r === 'vo' ? 'Vợ gửi chồng' : 'Chồng gửi vợ';
}
function isMyRole(fromStr) {
  const r = getRole();
  if (!r) return false;
  return (fromStr || 'Chồng gửi vợ') === roleFromStr(r);
}
function rolePickerCardHtml() {
  return `<div class="rg-card" role="dialog" aria-modal="true">
    <div class="dlg-ic gold"><img src="${IMG('partner')}" alt=""></div>
    <h3 class="dlg-t">Ai đang mở sổ cưới đó?</h3>
    <p class="dlg-m">Chọn đúng bên của mình để nhận trọn những lá thư gửi riêng cho nhau nhé ♥</p>
    <div class="rg-grid">
      <button type="button" class="rg-opt bride" data-rg-pick="vo">
        <span class="rg-opt-ic"><img src="${IMG('dress')}" alt=""></span>
        <b>Cô dâu</b>
        <small>Là vợ nè</small>
      </button>
      <button type="button" class="rg-opt groom" data-rg-pick="chong">
        <span class="rg-opt-ic"><img src="${IMG('suit')}" alt=""></span>
        <b>Chú rể</b>
        <small>Là chồng nè</small>
      </button>
    </div>
    <p class="rg-note">Chỉ cần chọn một lần duy nhất trên máy này thôi nhé.</p>
  </div>`;
}
function renderRoleWelcome() {
  stopGateFx();
  $('#insDock')?.remove();
  document.body.classList.remove('ins-pad');
  document.body.classList.add('gate');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#f8f2e9');
  const sprigSvg = `<svg viewBox="0 0 180 180" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M10 166 C 46 128, 84 82, 146 28"/>
    <path d="M40 132 C 26 116, 28 96, 46 92 C 50 108, 48 122, 40 132 Z"/>
    <path d="M68 100 C 84 84, 106 84, 114 96 C 98 106, 82 106, 68 100 Z"/>
    <path d="M88 76 C 78 58, 86 42, 102 42 C 102 58, 96 68, 88 76 Z"/>
    <path d="M112 56 C 128 48, 144 52, 148 64 C 134 68, 122 64, 112 56 Z"/>
  </svg>`;
  $('#app').innerHTML = `<div class="gt-grain" aria-hidden="true"></div>
  <canvas class="gt-canvas" id="gtCanvas" aria-hidden="true"></canvas>
  <div class="gt-botanical tl" aria-hidden="true">${sprigSvg}</div>
  <div class="gt-botanical br" aria-hidden="true">${sprigSvg}</div>
  <div class="gt-wrap" style="gap:0">
    <div class="gt-anim" style="--d:40ms;width:100%;display:flex;justify-content:center">${rolePickerCardHtml()}</div>
  </div>`;
  startGateFx($('#gtCanvas'));
}
function openRoleGate() {
  const el = $('#roleGate');
  if (!el || !el.hidden) return;
  el.innerHTML = rolePickerCardHtml();
  el.hidden = false;
  syncBodyLock();
}
function _hk(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(36);
}
function finishRolePick(role) {
  localStorage.wd_role = role;
  S.ben = defaultBen(); S.mungBen = defaultBen();
  const el = $('#roleGate');
  if (el) { el.hidden = true; el.innerHTML = ''; }
  syncBodyLock();
  spawnGateHearts();
  if (role === 'vo') {
    if (localStorage.wd_key) {
      if (D) render();
      load();
      toast('Chào cô dâu xinh đẹp ♥');
    } else {
      setup();
    }
    return;
  }
  if (D) render();
  load();
  toast('Chào chú rể ♥');
}
function openGroomCodePrompt(initErr = '') {
  if (dlgResolver) closeConfirm(false);
  const el = $('#dlg');
  if (!el) return;
  const needKey = !localStorage.wd_key;
  cancelCloseSmooth(el);
  el.innerHTML = `<form class="dlg-card" id="groomCodeForm" role="dialog" aria-modal="true">
    <div class="dlg-ic gold"><img src="${IMG('suit')}" alt=""></div>
    <h3 class="dlg-t">Nhập mã của chú rể</h3>
    <p class="dlg-m">Để chắc chắn là chồng mở máy chứ không phải vợ nghịch sang xem trộm thư nha ♥</p>
    <input class="dlg-in" name="code" type="password" autocomplete="off" autocapitalize="none" placeholder="Nhập mã bí mật của chồng…">
    ${needKey ? `<input class="dlg-in" name="sheetKey" type="password" inputmode="numeric" autocomplete="off" placeholder="Mã sổ cưới (8 số kết nối dữ liệu)…">` : ''}
    <p class="dlg-err" id="groomCodeErr" ${initErr ? '' : 'hidden'}>${initErr ? esc(initErr) : ''}</p>
    <div class="dlg-acts">
      <button type="button" class="btn o" data-dlg-no>Chọn lại</button>
      <button type="submit" class="btn" id="groomCodeSubmit">Vào sổ cưới ♥</button>
    </div>
  </form>`;
  el.hidden = false;
  syncBodyLock();
  const form = $('#groomCodeForm'), inp = form?.elements.code, keyInp = form?.elements.sheetKey, err = $('#groomCodeErr'), btn = $('#groomCodeSubmit');
  setTimeout(() => inp?.focus(), 60);
  if (form) form.onsubmit = async e => {
    e.preventDefault();
    const v = String(inp?.value || '').trim().toLowerCase();
    if (_hk(v) !== 'zv5z5v') {
      if (inp) { inp.classList.remove('err'); void inp.offsetWidth; inp.classList.add('err'); inp.select(); }
      if (err) {
        err.textContent = v ? 'Ơ kìa, sai mã rồi! Bắt quả tang vợ định trốn sang máy chồng nha ♥' : 'Nhập mã bí mật của chú rể trước đã nhé';
        err.hidden = false;
      }
      if (navigator.vibrate) try { navigator.vibrate([20, 40, 20]); } catch {}
      return;
    }
    if (!needKey) {
      closeConfirm(false);
      finishRolePick('chong');
      return;
    }
    const sk = String(keyInp?.value || '').trim();
    if (!sk) {
      if (keyInp) { keyInp.classList.remove('err'); void keyInp.offsetWidth; keyInp.classList.add('err'); keyInp.focus(); }
      if (err) { err.textContent = 'Nhập thêm mã sổ cưới (8 số) để tải dữ liệu nhé'; err.hidden = false; }
      return;
    }
    if (btn) { btn.disabled = true; btn.textContent = 'Đang mở…'; }
    if (err) err.hidden = true;
    localStorage.wd_key = sk;
    try {
      const data = await api({ action: 'all' });
      D = normD(data); persist();
      closeConfirm(false);
      localStorage.wd_role = 'chong';
      S.ben = defaultBen(); S.mungBen = defaultBen();
      const rg = $('#roleGate');
      if (rg) { rg.hidden = true; rg.innerHTML = ''; }
      syncBodyLock();
      spawnGateHearts();
      render();
      toast('Chào chú rể ♥');
    } catch (ex) {
      localStorage.removeItem('wd_key');
      if (btn) { btn.disabled = false; btn.textContent = 'Vào sổ cưới ♥'; }
      if (keyInp) { keyInp.classList.remove('err'); void keyInp.offsetWidth; keyInp.classList.add('err'); keyInp.select(); }
      if (err) { err.textContent = /Sai mã/i.test(ex.message) ? 'Mã sổ cưới chưa đúng, thử lại nhé' : ex.message; err.hidden = false; }
    }
  };
}
function chooseRole(role) {
  if (role === 'chong') { openGroomCodePrompt(); return; }
  if (role !== 'vo') return;
  openConfirm({
    title: 'Là cô dâu của anh phải không?',
    msg: 'Chọn xong sẽ lưu luôn trên máy này để giữ bí mật cho những lá thư riêng của hai đứa nha ♥',
    okText: 'Đúng rồi ♥',
    cancelText: 'Chọn lại',
    img: 'dress',
    tone: 'gold',
  }).then(ok => { if (ok) finishRolePick('vo'); });
}
function bootApp() {
  if (PWA.needsInstall()) { renderInstallGate(); return; }
  if (!getRole() && !location.search.includes('test')) { renderRoleWelcome(); return; }
  if (getRole() === 'chong' && !localStorage.wd_key && !location.search.includes('test')) {
    renderRoleWelcome();
    openGroomCodePrompt();
    return;
  }
  render();
  load();
}

function getHeroMail(now = new Date()) {
  const caps = getCapsules();
  const readyCap = caps.find(c => !isMyRole(c.from) && !capsuleStatus(c, now).locked && !isMailRead('cap-' + c.id));
  if (readyCap) return { kind: 'capsule', id: 'cap-' + readyCap.id, rawId: readyCap.id, unread: true, special: true, kicker: 'Thư hẹn ngày chung đôi đã mở', title: readyCap.title || 'Mở lá thư niêm phong ♥', item: readyCap };
  const notes = getLoveNotes();
  const unreadNote = notes.find(n => !isMyRole(n.from) && !isMailRead('note-' + n.id));
  if (unreadNote) return { kind: 'note', id: 'note-' + unreadNote.id, rawId: unreadNote.id, unread: true, special: true, kicker: `Thư mới · ${unreadNote.from || 'Chồng gửi vợ'}`, title: unreadNote.title || unreadNote.body, item: unreadNote };
  const rt = getRealtimeLetter(now, 0);
  return { kind: 'rt', id: rt.id, unread: !isMailRead(rt.id), special: Boolean(rt.special), kicker: rt.kicker, title: rt.t, item: rt };
}
function hasUnreadMail(now = new Date()) {
  const hm = getHeroMail(now);
  return Boolean(hm && hm.unread);
}
const MAIL_REACTS_BRIDE = [
  ['hug', '♥', 'Ôm chồng cái'],
  ['smile', '☺', 'Cười tít mắt rồi'],
  ['tea', '🧋', 'Mua trà sữa nha'],
  ['miss', '💌', 'Nhớ chồng quá'],
];
const MAIL_REACTS_GROOM = [
  ['hug', '♥', 'Thương vợ lắm'],
  ['smile', '☺', 'Nghe lời vợ liền'],
  ['tea', '🧋', 'Chốt đơn trà sữa'],
  ['miss', '💌', 'Nhớ vợ quá'],
];
function getMailReactions() {
  const o = getJsonCfg('mail_reactions', {});
  return o && typeof o === 'object' && !Array.isArray(o) ? o : {};
}
function reactOf(id) {
  return id ? (getMailReactions()[String(id)] || null) : null;
}
function reactMail(mailId, code, e, btn) {
  if (!mailId) return;
  const isGroom = getRole() === 'chong';
  const list = isGroom ? MAIL_REACTS_GROOM : MAIL_REACTS_BRIDE;
  const pick = list.find(x => x[0] === code);
  if (!pick) return;
  const map = getMailReactions();
  const prev = map[String(mailId)];
  const same = prev && prev.code === code && prev.by === (isGroom ? 'Chồng' : 'Vợ');
  if (same) delete map[String(mailId)];
  else map[String(mailId)] = { code: pick[0], emoji: pick[1], label: pick[2], by: isGroom ? 'Chồng' : 'Vợ', at: iso(new Date()) };
  const keys = Object.keys(map);
  if (keys.length > 120) keys.slice(0, keys.length - 120).forEach(k => delete map[k]);
  saveJsonCfg('mail_reactions', map);
  const wrap = btn?.closest('.ml-reacts');
  if (wrap) {
    wrap.querySelectorAll('.ml-rbtn').forEach(b => b.classList.toggle('on', !same && b.dataset.mlReact === `${mailId}|${code}`));
  }
  if (!same) {
    const pt = pointFromEvt(e, btn);
    spawnSparkBurst(pt.x, pt.y, 'heart');
    playSfx('heart'); haptic([10, 24, 14]);
    toast(`Đã gửi "${pick[2]}" cho ${isGroom ? 'vợ' : 'chồng'} ♥`);
  }
}
function cancelCloseSmooth(el) {
  if (!el) return;
  if (el._closeT) { clearTimeout(el._closeT); el._closeT = 0; }
  el.classList.remove('closing');
  el.style.background = '';
}
function closeOverlaySmooth(el, onDone) {
  if (!el || el.hidden) { cancelCloseSmooth(el); if (onDone) onDone(); return; }
  if (prefersReduced()) { cancelCloseSmooth(el); el.hidden = true; if (onDone) onDone(); return; }
  if (el._closeT) return;
  el.classList.add('closing');
  el._closeT = setTimeout(() => {
    el._closeT = 0;
    el.hidden = true;
    el.classList.remove('closing');
    if (onDone) onDone();
  }, 190);
}
function closeMailModal(instant = false) {
  const el = $('#mailModal');
  if (!el) return;
  const wasOpen = !el.hidden;
  const finish = () => {
    el.innerHTML = '';
    syncBodyLock();
    if (wasOpen && D && (S.tab === 'home' || (S.tab === 'kyniem' && S.msub === 'Hộp thư'))) render();
  };
  if (instant) { el.hidden = true; el.classList.remove('closing'); finish(); return; }
  closeOverlaySmooth(el, finish);
}
function openMailModal({ kicker, title, body, sign = '— Thương vợ nhiều ♥', meta = 'Dành riêng cho vợ', sealImg = 'invitation', sealTone = '', actionsHtml = '', celebrate = false, readId = '', reactId = '', mine = false }) {
  if (readId) markMailRead(readId);
  const el = $('#mailModal');
  if (!el) return;
  cancelCloseSmooth(el);
  if (celebrate) { spawnGateHearts(); playSfx('chime'); }
  else playSfx('paper');
  haptic(14);
  const rid = reactId || readId;
  const curReact = reactOf(rid);
  const isGroom = getRole() === 'chong';
  const reactList = isGroom ? MAIL_REACTS_GROOM : MAIL_REACTS_BRIDE;
  let reactHtml = '';
  if (rid) {
    if (mine) {
      if (curReact) {
        reactHtml = `<div class="ml-reacts-wrap" style="text-align:center"><span class="ml-react-badge">${esc(curReact.emoji)} ${esc(curReact.by)} đã phản hồi: ${esc(curReact.label)}</span></div>`;
      }
    } else {
      reactHtml = `<div class="ml-reacts-wrap">
        <div class="ml-reacts-lbl">Gửi lại một chút thương cho ${isGroom ? 'vợ' : 'chồng'}</div>
        <div class="ml-reacts">${reactList.map(([c, em, lbl]) => {
          const on = curReact && curReact.code === c && curReact.by === (isGroom ? 'Chồng' : 'Vợ');
          return `<button type="button" class="ml-rbtn ${on ? 'on' : ''}" data-ml-react="${esc(rid)}|${c}">${em} ${esc(lbl)}</button>`;
        }).join('')}</div>
      </div>`;
    }
  }
  el.innerHTML = `<div class="ml-paper">
    <div class="ml-paper-sprig tl">${ML_SPRIG_SVG}</div>
    <div class="ml-paper-sprig br">${ML_SPRIG_SVG}</div>
    <div class="ml-paper-seal ${sealTone}"><img src="${IMG(sealImg)}" alt=""></div>
    <div class="ml-paper-k">${esc(kicker)}</div>
    <h3 class="ml-paper-t">${esc(title)}</h3>
    <div class="ml-paper-rule"><i></i><span>♥</span><i></i></div>
    <div class="ml-paper-body">${esc(body)}</div>
    <div class="ml-paper-meta"><span>${esc(meta)}</span><em>${esc(sign)}</em></div>
    ${reactHtml}
    <div class="ml-paper-acts">${actionsHtml}<button type="button" class="btn" data-ml-close>Gấp thư lại</button></div>
  </div>`;
  el.hidden = false;
  document.body.classList.add('lock');
  const dot = $('#hdrHeartDot');
  if (dot) dot.hidden = !hasUnreadMail();
  const hdot = $('.hd-mail-dot');
  if (hdot && !hasUnreadMail()) { hdot.remove(); $('.hd-mail')?.classList.remove('unread'); }
}
function openHeroMailbox() {
  const hm = getHeroMail();
  if (hm.kind === 'capsule') return openCapsuleReader(hm.rawId);
  if (hm.kind === 'note') return openNoteReader(hm.rawId);
  const rt = hm.item;
  openMailModal({
    kicker: rt.kicker,
    title: rt.t,
    body: rt.b,
    meta: rt.timeText || dmy(new Date()),
    sign: '— Từ chồng yêu ♥',
    sealImg: rt.special ? 'bouquet' : 'invitation',
    sealTone: rt.special ? '' : 'gold',
    celebrate: Boolean(rt.special),
    readId: rt.id,
    reactId: rt.id,
    actionsHtml: `<button type="button" class="btn o" data-ml-inbox>Vào Hộp thư</button>`,
  });
}
function openOpenWhen(owId, srcEl = null) {
  const grp = OPEN_WHEN.find(x => x.id === owId);
  if (!grp) return;
  const idx = owCursor[owId] || 0;
  const pick = grp.notes[idx % grp.notes.length];
  owCursor[owId] = idx + 1;
  const show = () => openMailModal({
    kicker: grp.title,
    title: pick.t,
    body: pick.b,
    meta: 'Dành riêng cho vợ',
    sign: '— Luôn ở bên em ♥',
    sealImg: grp.img,
    sealTone: grp.tone || '',
    celebrate: true,
    reactId: `ow-${owId}`,
    actionsHtml: `<button type="button" class="btn o" data-ml-ow="${esc(owId)}">Đọc thêm một lá nữa</button>`,
  });
  if (srcEl && srcEl.classList?.contains('ml-env') && !prefersReduced()) {
    srcEl.classList.add('opening');
    playSfx('paper'); haptic(10);
    setTimeout(() => { srcEl.classList.remove('opening'); show(); }, 190);
    return;
  }
  show();
}
function openNoteReader(id) {
  const n = getLoveNotes().find(x => String(x.id) === String(id));
  if (!n) return;
  const dt = parseDate(n.created);
  const mine = isMyRole(n.from);
  openMailModal({
    kicker: `${n.from || 'Chồng gửi vợ'}${n.mood ? ' · ' + n.mood : ''}`,
    title: n.title || 'Lời nhắn nhỏ cho người thương',
    body: n.body || '',
    meta: dt ? dmy(dt) : 'Thư tay của hai đứa',
    sign: n.from === 'Vợ gửi chồng' ? '— Từ vợ yêu ♥' : '— Từ chồng yêu ♥',
    sealImg: 'heart',
    celebrate: !mine && !isMailRead('note-' + n.id),
    readId: 'note-' + n.id,
    reactId: 'note-' + n.id,
    mine,
    actionsHtml: mine ? `<button type="button" class="btn o" data-ml-nedit="${esc(n.id)}">Sửa thư</button>` : '',
  });
}
function openCapsuleUnseal(c, onOpen) {
  const el = $('#mailModal');
  if (!el) return onOpen();
  cancelCloseSmooth(el);
  el.innerHTML = `<div class="ml-paper ml-unseal">
    <div class="ml-paper-sprig tl">${ML_SPRIG_SVG}</div>
    <div class="ml-paper-sprig br">${ML_SPRIG_SVG}</div>
    <div class="ml-paper-k">${esc(c.from || 'Chồng gửi vợ')} · Đã đến ngày mở</div>
    <h3 class="ml-paper-t">${esc(c.title || 'Thư hẹn ngày chung đôi')}</h3>
    <div class="ml-wax-wrap" id="waxWrap">
      <svg class="ml-wax-svg" viewBox="0 0 120 120" aria-hidden="true">
        <defs><linearGradient id="waxGoldGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f3d4a0"/><stop offset="100%" stop-color="#be2646"/></linearGradient></defs>
        <circle class="trk" cx="60" cy="60" r="54"/>
        <circle class="prg" id="waxPrg" cx="60" cy="60" r="54"/>
      </svg>
      <button type="button" class="ml-wax-btn" id="waxBtn" aria-label="Nhấn giữ dấu sáp để bóc thư"><img src="${IMG('ring')}" alt=""></button>
    </div>
    <p class="ml-unseal-hint" id="waxHint">Nhấn giữ dấu sáp để bóc niêm phong lá thư ♥</p>
    <div class="ml-paper-acts"><button type="button" class="btn o" data-ml-close>Để lát nữa</button></div>
  </div>`;
  el.hidden = false;
  document.body.classList.add('lock');
  const wrap = $('#waxWrap'), btn = $('#waxBtn'), prg = $('#waxPrg'), hint = $('#waxHint');
  const C = 339.3, HOLD_MS = 820;
  let raf = 0, t0 = 0, done = false, tick1 = false, tick2 = false;
  const reset = () => {
    if (done) return;
    cancelAnimationFrame(raf); raf = 0; t0 = 0; tick1 = false; tick2 = false;
    wrap?.classList.remove('holding');
    if (prg) prg.style.strokeDashoffset = String(C);
    if (hint) hint.textContent = 'Nhấn giữ dấu sáp để bóc niêm phong lá thư ♥';
  };
  const step = now => {
    if (!t0 || done) return;
    const p = Math.min(1, (now - t0) / HOLD_MS);
    if (prg) prg.style.strokeDashoffset = String((C * (1 - p)).toFixed(1));
    if (p > 0.38 && !tick1) { tick1 = true; haptic(10); }
    if (p > 0.72 && !tick2) { tick2 = true; haptic(14); }
    if (p >= 1) {
      done = true;
      wrap?.classList.remove('holding');
      wrap?.classList.add('broken');
      const pt = pointFromEvt(null, btn);
      spawnSparkBurst(pt.x, pt.y, 'gold');
      spawnGateHearts();
      playSfx('chime'); haptic([18, 35, 28]);
      setTimeout(() => onOpen(), 260);
      return;
    }
    raf = requestAnimationFrame(step);
  };
  const start = e => {
    if (done) return;
    e.preventDefault();
    t0 = performance.now();
    wrap?.classList.add('holding');
    if (hint) hint.textContent = 'Đang bóc dấu sáp niêm phong…';
    haptic(8); playSfx('tap');
    raf = requestAnimationFrame(step);
  };
  btn?.addEventListener('pointerdown', start);
  btn?.addEventListener('pointerup', reset);
  btn?.addEventListener('pointerleave', reset);
  btn?.addEventListener('pointercancel', reset);
}
function openCapsuleReader(id) {
  const c = getCapsules().find(x => String(x.id) === String(id));
  if (!c) return;
  const st = capsuleStatus(c);
  const mine = isMyRole(c.from);
  if (st.locked) {
    const card = $(`[data-ml-cap="${CSS.escape(String(id))}"]`);
    if (card) { card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); }
    haptic([20, 40, 20]);
    if (st.noDate) return toast('Hãy chọn ngày cưới trong Cài đặt trước nhé');
    const sender = (c.from || 'Chồng gửi vợ') === 'Vợ gửi chồng' ? 'vợ' : 'chồng';
    toast(mine
      ? `Thư bạn niêm phong sẽ mở sau ${st.daysLeft} ngày nữa — bấm Sửa nếu muốn chỉnh lại nhé`
      : `Chưa đến ngày mở đâu — đợi thêm ${st.daysLeft} ngày nữa mới đọc được thư của ${sender} nhé ♥`);
    return;
  }
  const dt = parseDate(c.created);
  const showLetter = () => openMailModal({
    kicker: 'Thư hẹn ngày chung đôi',
    title: c.title || 'Gửi người thương ngày chung đôi',
    body: c.body || '',
    meta: dt ? `Viết từ ${dmy(dt)}` : 'Kỷ vật của hai đứa',
    sign: c.from === 'Vợ gửi chồng' ? '— Vợ yêu của anh ♥' : '— Chồng yêu của em ♥',
    sealImg: 'ring',
    sealTone: 'gold',
    celebrate: true,
    readId: 'cap-' + c.id,
    reactId: 'cap-' + c.id,
    mine,
    actionsHtml: mine ? `<button type="button" class="btn o" data-ml-cedit="${esc(c.id)}">Sửa / Xoá</button>` : '',
  });
  if (!isMailRead('cap-' + c.id) && !prefersReduced()) {
    openCapsuleUnseal(c, showLetter);
    return;
  }
  showLetter();
}
function openLoveNoteForm(item = {}, isNew = true) {
  if (!getRole()) { openRoleGate(); return; }
  if (!isNew && !isMyRole(item.from)) return toast('Lá thư này của người thương viết, để nguyên vậy nhé ♥', 'err');
  const fixedFrom = isNew ? roleFromStr() : (item.from || roleFromStr());
  const r = { id: uid(), from: fixedFrom, mood: 'Ngọt ngào', title: '', body: '', created: iso(new Date()), ...item, from: fixedFrom };
  const sh = openSheet(`<form><div class="hdl"></div><div class="row"><b class="sp sh-t">${isNew ? 'Viết cho nhau' : 'Sửa thư tay'}</b><button type="button" class="ib" data-close aria-label="Đóng">${icon('x')}</button></div>
    <div class="role-chip"><img src="${IMG(getRole() === 'vo' ? 'dress' : 'suit')}" alt=""><div class="sp"><b>${esc(fixedFrom)}</b><small>Gửi riêng đến người thương</small></div></div>
    <label>Chủ đề</label>
    <div class="opts">${MAIL_MOODS.map(o => `<label><input type="radio" name="mood" value="${o}" ${r.mood === o ? 'checked' : ''}><span>${o}</span></label>`).join('')}</div>
    <label>Tiêu đề (tuỳ chọn)</label>
    <input name="title" value="${esc(r.title)}" placeholder="${getRole() === 'vo' ? 'VD: Hẹn chồng tối nay đi ăn ngon nha' : 'VD: Hẹn vợ tối nay đi ăn ngon nha'}">
    <label>Lời nhắn</label>
    <textarea name="body" required rows="4" placeholder="Viết vài dòng để gửi cho người thương…">${esc(r.body)}</textarea>
    <div class="ft"><button class="btn w">${isNew ? 'Gửi thư ♥' : 'Lưu lại'}</button>${isNew ? '' : '<button type="button" class="btn d" data-ml-ndel>Xoá</button>'}</div></form>`);
  const form = sh.querySelector('form');
  form.onsubmit = e => {
    e.preventDefault();
    const body = form.elements.body.value.trim();
    if (!body) return toast('Nhập lời nhắn trước đã nhé', 'err');
    const saved = {
      id: r.id,
      from: fixedFrom,
      mood: form.elements.mood.value || 'Ngọt ngào',
      title: form.elements.title.value.trim(),
      body,
      created: r.created || iso(new Date()),
    };
    markMailRead('note-' + saved.id);
    saveLoveNote(saved);
    closeSheet();
    spawnGateHearts();
    toast(isNew ? 'Đã cất thư vào hộp ♥' : 'Đã cập nhật thư');
  };
  sh.querySelector('[data-ml-ndel]')?.addEventListener('click', () => {
    openConfirm({ title: 'Xoá lá thư này?', msg: 'Lá thư sẽ bị xoá khỏi hộp thư của hai đứa.', okText: 'Xoá thư', cancelText: 'Giữ lại', danger: true, img: 'mascot/think' }).then(ok => {
      if (!ok) return;
      delLoveNote(r.id); closeSheet(); toast('Đã xoá thư');
    });
  });
}
function openCapsuleForm(item = {}, isNew = true) {
  if (!getRole()) { openRoleGate(); return; }
  if (!isNew && !isMyRole(item.from)) return toast('Lá thư này của người thương viết, để nguyên vậy nhé ♥', 'err');
  const fixedFrom = isNew ? roleFromStr() : (item.from || roleFromStr());
  const r = { id: uid(), from: fixedFrom, unlockMode: 'wedding', unlockDate: '', title: '', body: '', created: iso(new Date()), ...item, from: fixedFrom };
  const sh = openSheet(`<form><div class="hdl"></div><div class="row"><b class="sp sh-t">${isNew ? 'Niêm phong thư hẹn ngày cưới' : 'Sửa thư niêm phong'}</b><button type="button" class="ib" data-close aria-label="Đóng">${icon('x')}</button></div>
    <p style="margin:6px 0 4px;font-size:12.5px;color:var(--mute);line-height:1.5">Lá thư sẽ được niêm phong kín, đến đúng ngày hẹn người thương mới có thể mở ra đọc.</p>
    <div class="role-chip"><img src="${IMG(getRole() === 'vo' ? 'dress' : 'suit')}" alt=""><div class="sp"><b>${esc(fixedFrom)}</b><small>Chỉ riêng bạn mới sửa được lá thư này</small></div></div>
    <label>Ngày mở thư</label>
    <div class="opts">${[['wedding', 'Đúng ngày cưới'], ['eve', 'Đêm trước ngày cưới'], ['custom', 'Chọn ngày riêng']].map(([v, l]) => `<label><input type="radio" name="unlockMode" value="${v}" ${r.unlockMode === v ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>
    <div id="capDateWrap" ${r.unlockMode === 'custom' ? '' : 'hidden'}>${dateField('unlockDate', 'Chọn ngày mở thư', r.unlockDate, 'dateiso')}</div>
    <label>Tiêu đề ngoài phong bì</label>
    <input name="title" required value="${esc(r.title)}" placeholder="${getRole() === 'vo' ? 'VD: Gửi anh ngày em về làm dâu' : 'VD: Gửi em ngày anh đón em về nhà'}">
    <label>Những điều muốn gửi gắm</label>
    <textarea name="body" required rows="5" placeholder="Viết lời tâm sự để dành cho ngày trọng đại…">${esc(r.body)}</textarea>
    <div class="ft"><button class="btn w">${isNew ? 'Đóng dấu sáp niêm phong' : 'Lưu lại'}</button>${isNew ? '' : '<button type="button" class="btn d" data-ml-cdel>Xoá</button>'}</div></form>`);
  const form = sh.querySelector('form');
  form.querySelectorAll('[name="unlockMode"]').forEach(inp => inp.addEventListener('change', () => {
    const w = $('#capDateWrap');
    if (w) w.hidden = form.elements.unlockMode.value !== 'custom';
  }));
  form.onsubmit = e => {
    e.preventDefault();
    const title = form.elements.title.value.trim(), body = form.elements.body.value.trim();
    const unlockMode = form.elements.unlockMode.value || 'wedding';
    const unlockDate = unlockMode === 'custom' ? form.elements.unlockDate.value.trim() : '';
    if (!title || !body) return toast('Nhập đủ tiêu đề và nội dung thư nhé', 'err');
    if (unlockMode === 'custom' && !unlockDate) return toast('Chọn ngày mở thư nhé', 'err');
    saveCapsule({ id: r.id, from: fixedFrom, unlockMode, unlockDate, title, body, created: r.created || iso(new Date()) });
    closeSheet();
    spawnGateHearts();
    toast(isNew ? 'Đã niêm phong lá thư ♥' : 'Đã lưu thư niêm phong');
  };
  sh.querySelector('[data-ml-cdel]')?.addEventListener('click', () => {
    openConfirm({ title: 'Xoá thư niêm phong?', msg: 'Lá thư sẽ bị xoá khỏi mục Thư hẹn ngày chung đôi.', okText: 'Xoá thư', cancelText: 'Giữ lại', danger: true, img: 'invitation' }).then(ok => {
      if (!ok) return;
      delCapsule(r.id); closeSheet(); toast('Đã xoá thư');
    });
  });
}
function mailboxView() {
  const now = new Date();
  const rt = getRealtimeLetter(now, mailSlotOffset);
  const notes = getLoveNotes();
  const caps = getCapsules();

  const rtReact = reactOf(rt.id);
  const rtCard = `<div class="ml-hero ${rt.special ? 'is-special' : ''}">
    ${ML_STAMP_SVG}
    <div class="ml-head">
      <div class="ml-kicker">${esc(rt.kicker)}</div>
      <div class="ml-date">${esc(rt.timeText)}</div>
    </div>
    <div class="ml-title">${esc(rt.t)}</div>
    <p class="ml-body">${esc(rt.b)}</p>
    <div class="ml-sign">— Thương vợ nhiều ♥</div>
    ${rtReact ? `<div><span class="ml-react-badge">${esc(rtReact.emoji)} ${esc(rtReact.by)}: ${esc(rtReact.label)}</span></div>` : ''}
    <div class="ml-foot">
      <button type="button" class="ml-link" data-ml-shuffle>${icon('refresh')} Lời nhắn khác</button>
      <button type="button" class="ml-link primary" data-ml-rtread>Mở trọn lá thư ${icon('next')}</button>
    </div>
  </div>`;

  const owGrid = `<div class="ml-sec-h"><h2>Mở khi vợ cần</h2></div>
  <div class="ml-ow-grid">${OPEN_WHEN.map(g => `<button type="button" class="ml-env ${g.tone}" data-ml-ow="${g.id}">
    ${ML_FLAP_SVG}
    <span class="ml-seal"><img src="${IMG(g.img)}" alt="" loading="lazy"></span>
    <b>${esc(g.title)}</b>
    <small>${esc(g.sub)}</small>
  </button>`).join('')}</div>`;

  const notesHtml = `<div class="ml-sec-h"><h2>Thư tay của hai đứa</h2><span class="go" data-ml-nnew>+ Viết cho nhau</span></div>
  ${notes.length ? notes.map(n => {
    const unread = !isMyRole(n.from) && !isMailRead('note-' + n.id), dt = parseDate(n.created), nr = reactOf('note-' + n.id);
    return `<div class="ml-note-card ${unread ? 'unread' : ''}" data-ml-nopen="${esc(n.id)}">
      <div class="ml-note-top">
        ${unread ? '<span class="ml-note-new"></span>' : ''}
        <span class="ml-note-from">${esc(n.from || 'Chồng gửi vợ')}</span>
        ${n.mood ? `<span>· ${esc(n.mood)}</span>` : ''}
        <span class="sp"></span>
        ${dt ? `<span>${dmy(dt)}</span>` : ''}
      </div>
      ${n.title ? `<div class="ml-note-title">${esc(n.title)}</div>` : ''}
      <div class="ck-note vnote" style="font-style:normal;color:#4a3f3a">${esc(n.body)}</div>
      ${nr ? `<span class="ml-react-badge">${esc(nr.emoji)} ${esc(nr.by)}: ${esc(nr.label)}</span>` : ''}
    </div>`;
  }).join('') : `<div class="ml-empty-box">
    Góc nhỏ để hai vợ chồng để lại vài dòng nhắn nhủ hay hẹn hò riêng cho nhau.
    <div style="margin-top:11px"><button type="button" class="btn o sm" data-ml-nnew>Viết lời nhắn đầu tiên</button></div>
  </div>`}`;

  const capsHtml = `<div class="ml-sec-h"><h2>Thư hẹn ngày chung đôi</h2><span class="go" data-ml-cnew>+ Niêm phong</span></div>
  ${caps.length ? caps.map(c => {
    const st = capsuleStatus(c, now);
    const mine = isMyRole(c.from), cr = !st.locked ? reactOf('cap-' + c.id) : null;
    const modeTxt = c.unlockMode === 'eve' ? 'Đêm trước ngày cưới' : c.unlockMode === 'custom' ? 'Mở đúng ngày hẹn' : 'Đúng ngày cưới';
    return `<div class="ml-cap ${st.locked ? '' : 'unlocked'}" data-ml-cap="${esc(c.id)}">
      <div class="ml-cap-row">
        <div class="ml-wax"><img src="${IMG(st.locked ? 'invitation' : 'ring')}" alt="" loading="lazy">${st.locked ? `<span class="ml-wax-lock">${icon('lock')}</span>` : ''}</div>
        <div class="sp" style="min-width:0">
          <div class="ml-cap-k">${esc(c.from || 'Chồng gửi vợ')} · ${esc(modeTxt)}</div>
          <div class="ml-cap-t">${esc(c.title || 'Thư hẹn ngày chung đôi')}</div>
          <div class="ml-cap-st">${esc(st.label)}</div>
          ${cr ? `<span class="ml-react-badge">${esc(cr.emoji)} ${esc(cr.by)}: ${esc(cr.label)}</span>` : ''}
        </div>
        ${mine ? `<button type="button" class="pill sm" data-ml-cmanage="${esc(c.id)}">Sửa</button>` : ''}
      </div>
    </div>`;
  }).join('') : `<div class="ml-empty-box">
    Viết một lá thư gửi cho nhau từ bây giờ, đóng dấu sáp kín và giữ bí mật đến đúng ngày cưới mới mở ra đọc.
    <div style="margin-top:11px"><button type="button" class="btn o sm" data-ml-cnew>Niêm phong lá thư đầu tiên</button></div>
  </div>`}`;

  return rtCard + owGrid + notesHtml + capsHtml;
}
function kyniem() {
  const nav = seg('msub', ['Nhật ký', 'Hộp thư', 'Hỏi đáp', 'Bảng màu', 'Nhạc cưới']);
  if (S.msub === 'Hộp thư') return nav + mailboxView();
  if (S.msub === 'Hỏi đáp') return nav + qaView();
  if (S.msub === 'Bảng màu') return nav + paletteView();
  if (S.msub === 'Nhạc cưới') return nav + musicView();
  return nav + diaryView();
}

