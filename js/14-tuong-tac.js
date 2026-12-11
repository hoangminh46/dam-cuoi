// ---------- Tương tác hằng ngày: Chăm Bé Hoa Hồng (Streak) & Câu hỏi đôi mỗi ngày ----------

// ===== 1. NGÂN HÀNG 120 CÂU HỎI ĐÔI (5 chủ đề xoay vòng — anh có thể duyệt & chỉnh sửa trực tiếp tại đây) =====
// Cấu trúc mỗi mục: [id, chủ_đề, nội_dung_câu_hỏi]
const QA_THEMES = ['Ngày cưới', 'Tổ ấm', 'Hiểu nhau', 'Ký ức', 'Vui vui'];
const QA_MOODS = ['Ngọt ngào', 'Háo hức', 'Cười xỉu', 'Suy tư'];
const QA_REACTS = [['❤️', 'Thương quá'], ['😂', 'Cười xỉu'], ['🥺', 'Cảm động'], ['🔥', 'Trùng ý ghê']];

const COUPLE_QUESTIONS = [
  // Đợt 1
  [1, 'Ngày cưới', 'Nếu chỉ được giữ lại đúng một khoảnh khắc trong ngày cưới để nhớ suốt đời, người ấy muốn đó là khoảnh khắc nào?'],
  [2, 'Tổ ấm', 'Sáng Chủ nhật đầu tiên sau khi về chung một nhà, mình muốn hai vợ chồng làm gì cùng nhau?'],
  [3, 'Hiểu nhau', 'Lúc mệt mỏi nhất trong ngày, hành động nhỏ nào của đối phương khiến lòng mình dịu lại ngay lập tức?'],
  [4, 'Ký ức', 'Lần đầu gặp nhau, ấn tượng thật lòng nhất của mình về người kia là gì?'],
  [5, 'Vui vui', 'Nếu cuối tuần này được dịch chuyển tức thời đi đâu đó 24 giờ không lo chi phí, mình sẽ rủ người kia đi đâu?'],
  // Đợt 2
  [6, 'Ngày cưới', 'Bài hát nào vừa vang lên là mình tưởng tượng ngay cảnh hai đứa tay trong tay bước vào lễ đường?'],
  [7, 'Tổ ấm', 'Món ăn đầu tiên mình muốn hai vợ chồng tự tay nấu trong căn bếp nhỏ của hai đứa là gì?'],
  [8, 'Hiểu nhau', 'Một thói quen nhỏ xíu của người kia mà mình thấy cực kỳ đáng yêu là gì?'],
  [9, 'Ký ức', 'Khoảnh khắc nào khiến mình chợt nghĩ: "Đúng là người mình muốn cưới đây rồi"?'],
  [10, 'Vui vui', 'Nếu hai đứa mở một quán nhỏ cùng nhau vào năm 40 tuổi, mình muốn bán món gì?'],
  // Đợt 3
  [11, 'Ngày cưới', 'Điều gì ở đám cưới sắp tới khiến mình háo hức nhất — và điều gì làm mình hơi hồi hộp một chút?'],
  [12, 'Tổ ấm', 'Nếu được đặt một "nội quy dễ thương" trong nhà của tụi mình, mình sẽ đặt luật gì đầu tiên?'],
  [13, 'Hiểu nhau', 'Khi hai đứa lỡ giận dỗi nhau, mình thích được đối phương làm hòa theo cách nào nhất?'],
  [14, 'Ký ức', 'Buổi hẹn hò hay chuyến đi nào của tụi mình khiến mình cười nhiều nhất cho tới giờ?'],
  [15, 'Vui vui', 'Giữa việc đi biển ngắm hoàng hôn và lên núi uống trà đón sương sớm, mình chọn bên nào cho chuyến trăng mật?'],
  // Đợt 4
  [16, 'Ngày cưới', 'Khi tưởng tượng cảnh hai bên gia đình quây quần trong ngày vui, hình ảnh nào hiện lên đầu tiên trong đầu mình?'],
  [17, 'Tổ ấm', 'Một góc nhỏ trong nhà mà mình nhất định muốn hai đứa tự tay trang trí thật ấm cúng là góc nào?'],
  [18, 'Hiểu nhau', 'Điều gì ở người kia khiến mình cảm thấy yên tâm nhất mỗi khi nghĩ về chặng đường dài phía trước?'],
  [19, 'Ký ức', 'Món quà hay bất ngờ nhỏ nào của người kia từng làm mình nhớ mãi không quên?'],
  [20, 'Vui vui', 'Nếu 10 năm sau hai đứa mở lại cuốn sổ cưới này đọc, mình muốn nhắn gì cho phiên bản của hai đứa lúc đó?'],
  // Đợt 5
  [21, 'Ngày cưới', 'Mình thích không khí tiệc cưới nghiêng về kiểu ấm cúng thân mật hay rộn ràng tưng bừng tiếng cười?'],
  [22, 'Tổ ấm', 'Buổi tối bình thường sau giờ làm, khung cảnh lý tưởng nhất của hai vợ chồng ở nhà là gì?'],
  [23, 'Hiểu nhau', 'Có điều gì nhỏ thôi nhưng mình luôn thầm cảm ơn người kia suốt thời gian qua không?'],
  [24, 'Ký ức', 'Một câu nói của đối phương từng làm mình cười tủm tỉm cả ngày là câu nào?'],
  [25, 'Vui vui', 'Trong hai đứa, ai sẽ là "bếp trưởng" và ai sẽ là "trợ lý nhặt rau kiêm rửa bát"?'],
  // Đợt 6
  [26, 'Ngày cưới', 'Nếu được tự viết một câu ngắn in lên thiệp cưới của hai đứa, mình sẽ viết câu gì?'],
  [27, 'Tổ ấm', 'Mình muốn tụi mình duy trì một truyền thống nhỏ nào vào mỗi dịp kỷ niệm ngày cưới hằng năm?'],
  [28, 'Hiểu nhau', 'Khi mình đang áp lực chuyện công việc, mình muốn đối phương lắng nghe im lặng hay đưa ra lời khuyên hơn?'],
  [29, 'Ký ức', 'Lần đầu tiên mình cảm thấy thật sự rung động trước người kia là trong hoàn cảnh nào?'],
  [30, 'Vui vui', 'Nếu được chọn một biệt danh mới thật dễ thương để gọi nhau sau khi cưới, mình chọn tên gì?'],
  // Đợt 7
  [31, 'Ngày cưới', 'Giây phút chạm mắt nhau khi cô dâu mặc váy cưới và chú rể mặc vest, mình đoán ai sẽ xúc động trước?'],
  [32, 'Tổ ấm', 'Tủ lạnh nhà mình lúc nào cũng nên có sẵn món ăn vặt hay thức uống nào?'],
  [33, 'Hiểu nhau', 'Lời khen nào từ đối phương dễ làm mình vui và có thêm năng lượng nhất?'],
  [34, 'Ký ức', 'Một kỷ niệm "dở khóc dở cười" của hai đứa mà giờ nhắc lại vẫn thấy buồn cười?'],
  [35, 'Vui vui', 'Nếu sáng mai thức dậy hai đứa hoán đổi cơ thể cho nhau một ngày, việc đầu tiên mình làm là gì?'],
  // Đợt 8
  [36, 'Ngày cưới', 'Loại hoa hay mùi hương nào khiến mình nghĩ ngay tới một đám cưới thật lãng mạn?'],
  [37, 'Tổ ấm', 'Cuối tuần rảnh rỗi ở nhà, mình thích hai đứa cùng xem phim, nấu nướng, dọn dẹp hay ra quán cà phê hơn?'],
  [38, 'Hiểu nhau', 'Theo mình, điểm giống nhau thú vị nhất giữa hai vợ chồng mình là gì?'],
  [39, 'Ký ức', 'Bức ảnh chụp chung nào của hai đứa mà mình thích nhất cho đến tận bây giờ?'],
  [40, 'Vui vui', 'Nếu hai đứa có một ngày không điện thoại, không mạng xã hội, mình muốn cùng nhau làm những gì?'],
  // Đợt 9
  [41, 'Ngày cưới', 'Mình mong cảm giác đầu tiên khi thức dậy vào đúng sáng ngày cưới sẽ như thế nào?'],
  [42, 'Tổ ấm', 'Trong ngôi nhà mơ ước, mình muốn có một ban công nhiều cây xanh hay một phòng khách thật rộng rãi?'],
  [43, 'Hiểu nhau', 'Điểm khác biệt nào giữa hai đứa mà mình thấy lại bổ sung cho nhau rất khéo?'],
  [44, 'Ký ức', 'Món ăn nào gắn liền với những buổi hẹn hò đầu tiên của tụi mình?'],
  [45, 'Vui vui', 'Ai trong hai đứa là người hay nói câu "Ăn gì cũng được" nhiều hơn?'],
  // Đợt 10
  [46, 'Ngày cưới', 'Nếu đêm trước ngày cưới hơi hồi hộp khó ngủ, mình muốn hai đứa nhắn cho nhau điều gì?'],
  [47, 'Tổ ấm', 'Mình muốn mỗi tháng hai vợ chồng dành riêng ít nhất một buổi "hẹn hò như hồi mới yêu" theo kiểu nào?'],
  [48, 'Hiểu nhau', 'Cách thể hiện tình cảm nào khiến mình cảm nhận rõ nhất là người kia đang thương mình?'],
  [49, 'Ký ức', 'Có bài hát nào cứ nghe lại là mình nhớ ngay tới giai đoạn hai đứa mới quen không?'],
  [50, 'Vui vui', 'Nếu được thưởng ngay 10 triệu chỉ để tiêu cho một buổi đi chơi của hai đứa hôm nay, mình sẽ tiêu vào gì?'],
  // Đợt 11
  [51, 'Ngày cưới', 'Trong bộ ảnh cưới, mình thích phong cách tự nhiên đời thường hay cổ điển sang trọng hơn?'],
  [52, 'Tổ ấm', 'Sáng thức dậy mình thích không khí nhẹ nhàng yên tĩnh hay bật một bản nhạc vui vui cho tỉnh táo?'],
  [53, 'Hiểu nhau', 'Điều gì ở bản thân mà mình muốn đối phương hiểu và bao dung thêm một chút khi về sống chung?'],
  [54, 'Ký ức', 'Lần nào mình thấy đối phương chăm sóc mình chu đáo đến mức tan chảy?'],
  [55, 'Vui vui', 'Nếu hai đứa nuôi một bé thú cưng sau khi cưới, mình chọn mèo lười, cún con hay chỉ trồng cây thôi?'],
  // Đợt 12
  [56, 'Ngày cưới', 'Mình có mong muốn đặc biệt nào cho tiết mục hoặc phần giao lưu trong tiệc cưới không?'],
  [57, 'Tổ ấm', 'Khi có thêm thời gian rảnh cùng nhau, mình muốn hai đứa cùng học một kỹ năng hay sở thích mới nào?'],
  [58, 'Hiểu nhau', 'Mình thấy tụi mình hợp cạ nhất là lúc làm việc gì cùng nhau?'],
  [59, 'Ký ức', 'Có nơi nào hai đứa từng đi qua mà mình rất muốn quay lại chụp thêm một tấm ảnh sau khi cưới không?'],
  [60, 'Vui vui', 'Nếu đặt tên cho "bộ phim tình cảm" kể về chuyện của hai đứa, mình sẽ đặt tựa phim là gì?'],
  // Đợt 13
  [61, 'Ngày cưới', 'Hết tiệc cưới, khi khách khứa đã về hết và chỉ còn hai đứa, điều đầu tiên mình muốn làm là gì?'],
  [62, 'Tổ ấm', 'Ngày mưa gió ở nhà, combo đồ ăn và hoạt động nào khiến mình thấy hạnh phúc nhất?'],
  [63, 'Hiểu nhau', 'Điều gì nhỏ nhặt trong cuộc sống hằng ngày có thể làm tâm trạng mình vui lên ngay lập tức?'],
  [64, 'Ký ức', 'Điều gì ở người kia thay đổi nhiều nhất (theo hướng dễ thương hơn) từ lúc mới quen tới giờ?'],
  [65, 'Vui vui', 'Trong hai đứa, ai sẽ là người dễ ngủ quên trước khi xem phim cùng nhau hơn?'],
  // Đợt 14
  [66, 'Ngày cưới', 'Nếu được gửi một lời cảm ơn ngắn tới bố mẹ hai bên trong ngày cưới, mình muốn nhấn mạnh điều gì nhất?'],
  [67, 'Tổ ấm', 'Mình thích đi siêu thị cuối tuần cùng nhau lựa từng món đồ hay đặt giao hàng cho nhanh gọn?'],
  [68, 'Hiểu nhau', 'Nếu chấm điểm độ hiểu ý nhau của hai đứa hiện tại trên thang 10, mình chấm mấy điểm và vì sao?'],
  [69, 'Ký ức', 'Lần đầu tiên mình giới thiệu người kia với gia đình hoặc bạn thân, cảm giác lúc đó ra sao?'],
  [70, 'Vui vui', 'Nếu mỗi tuần có một ngày "Vợ/Chồng được quyền quyết định 100% lịch trình", mình sẽ lên lịch gì?'],
  // Đợt 15
  [71, 'Ngày cưới', 'Trong các khâu chuẩn bị cưới đến giờ, khâu nào làm mình thấy thú vị hơn mình tưởng?'],
  [72, 'Tổ ấm', 'Mình hình dung bữa cơm tối ấm cúng nhất của hai vợ chồng sẽ có những món gì trên bàn?'],
  [73, 'Hiểu nhau', 'Mình thích được ôm bất ngờ từ phía sau, nắm tay khi đi dạo hay nghe một lời nhắn ngọt giữa ngày hơn?'],
  [74, 'Ký ức', 'Một lần hai đứa vượt qua chuyện hơi căng thẳng hoặc mệt mỏi cùng nhau mà mình thấy rất tự hào?'],
  [75, 'Vui vui', 'Nếu hai đứa đi du lịch bụi cùng nhau, ai sẽ là người lên kế hoạch chi tiết và ai là người "đi theo là vui"?'],
  // Đợt 16
  [76, 'Ngày cưới', 'Khoảnh khắc trao nhẫn cưới, mình nghĩ trong đầu mình lúc đó sẽ hiện lên suy nghĩ gì?'],
  [77, 'Tổ ấm', 'Một chuyến du lịch trong nước hoặc nước ngoài mà mình nhất định muốn hai vợ chồng cùng đi trong 2 năm tới?'],
  [78, 'Hiểu nhau', 'Có điều gì mình luôn ngưỡng mộ ở cách sống hoặc cách đối xử với mọi người của đối phương không?'],
  [79, 'Ký ức', 'Món ăn ngon nhất mà hai đứa từng ăn cùng nhau ở đâu, mình còn nhớ không?'],
  [80, 'Vui vui', 'Nếu được giữ nguyên một khoảnh khắc trong tuần này để lặp lại mãi, mình chọn lúc nào?'],
  // Đợt 17
  [81, 'Ngày cưới', 'Mình thích chụp nhiều ảnh gia đình truyền thống hay nhiều ảnh bắt khoảnh khắc tự nhiên cùng bạn bè hơn?'],
  [82, 'Tổ ấm', 'Trước khi đi ngủ mỗi tối, mình muốn hai vợ chồng giữ thói quen nhỏ nào cùng nhau?'],
  [83, 'Hiểu nhau', 'Khi mình thấy buồn vu vơ không rõ lý do, người kia làm gì sẽ khiến mình thấy được vỗ về nhất?'],
  [84, 'Ký ức', 'Tin nhắn cũ hoặc câu chuyện ngày xưa nào của tụi mình mà thi thoảng nhớ lại vẫn thấy tim ấm áp?'],
  [85, 'Vui vui', 'Giữa trà sữa full topping, cà phê sữa đá và sinh tố mát lạnh, mình đoán đối phương sẽ chọn ly nào hôm nay?'],
  // Đợt 18
  [86, 'Ngày cưới', 'Giữa sắc đỏ truyền thống rực rỡ và tông trắng kem dịu nhẹ, gu đám cưới trong lòng mình nghiêng về bên nào hơn?'],
  [87, 'Tổ ấm', 'Khi nghĩ về cái Tết đầu tiên hai đứa chính thức là vợ chồng, mình háo hức điều gì nhất?'],
  [88, 'Hiểu nhau', 'Điều gì khiến mình thấy tự tin nhất rằng hai đứa sẽ đồng hành thật bền lâu cùng nhau?'],
  [89, 'Ký ức', 'Lần nào mình thấy bất ngờ nhất về một tài lẻ hoặc sự khéo léo của người kia?'],
  [90, 'Vui vui', 'Nếu hai đứa cùng tham gia một gameshow cho các cặp đôi, mình tự tin hai đứa sẽ thắng vòng nào nhất?'],
  // Đợt 19
  [91, 'Ngày cưới', 'Nếu được quay một đoạn video ngắn 15 giây trong ngày cưới để sau này xem lại mỗi năm, mình muốn quay cảnh gì?'],
  [92, 'Tổ ấm', 'Mình muốn không gian phòng ngủ của hai vợ chồng mang cảm giác như thế nào (ấm áp, tối giản, nhiều ánh sáng...)?'],
  [93, 'Hiểu nhau', 'Một điều nhỏ mình muốn hứa sẽ luôn giữ gìn cho người kia dù sau này bận rộn đến đâu?'],
  [94, 'Ký ức', 'Buổi tối nào của hai đứa tuy rất bình thường thôi nhưng lại khiến mình thấy bình yên lạ lùng?'],
  [95, 'Vui vui', 'Khi đi xem phim rạp cùng nhau, mình thuộc team "tập trung xem im phăng phắc" hay "quay sang thì thầm bình luận"?'],
  // Đợt 20
  [96, 'Ngày cưới', 'Mình thích ý tưởng viết một lời thề ngắn tự nghĩ cho nhau hay chỉ cần nhìn nhau mỉm cười thật lâu?'],
  [97, 'Tổ ấm', 'Mình thích cuối tuần ngủ nướng thật đã rồi ăn sáng muộn hay dậy sớm đi ăn phở uống cà phê?'],
  [98, 'Hiểu nhau', 'Nếu dùng đúng 3 từ để miêu tả người bạn đời tương lai của mình, mình chọn 3 từ nào?'],
  [99, 'Ký ức', 'Có thói quen tốt nào mà mình học được hoặc bị "lây" từ đối phương từ khi yêu nhau không?'],
  [100, 'Vui vui', 'Nếu được chọn một siêu năng lực nhỏ chỉ để giúp chuẩn bị đám cưới nhàn hơn, mình chọn năng lực gì?'],
  // Đợt 21
  [101, 'Ngày cưới', 'Ai là người bạn hoặc người thân mà mình mong được ôm thật chặt trong ngày cưới nhất?'],
  [102, 'Tổ ấm', 'Mình muốn trong nhà hai đứa lúc nào cũng có mùi hương gì (tinh dầu dịu, hoa tươi, mùi cà phê hay mùi đồ ăn ngon)?'],
  [103, 'Hiểu nhau', 'Khoảnh khắc nào gần đây nhất khiến mình thấy "có người ấy bên cạnh thật là may mắn"?'],
  [104, 'Ký ức', 'Lần đầu tiên mình nắm tay hoặc ôm người kia, cảm giác lúc đó còn rõ trong trí nhớ không?'],
  [105, 'Vui vui', 'Nếu tụi mình có hẳn một hộp "Quỹ vui vẻ" nhỏ mỗi tháng, mình muốn dùng quỹ đó cho chuyện gì?'],
  // Đợt 22
  [106, 'Ngày cưới', 'Nếu hôm cưới trời bất chợt đổ một cơn mưa nhỏ, mình sẽ nghĩ ra cách gì để ngày đó vẫn thật lãng mạn?'],
  [107, 'Tổ ấm', 'Mình mong 5 năm nữa cuộc sống thường ngày của hai vợ chồng mình sẽ có nhịp điệu như thế nào?'],
  [108, 'Hiểu nhau', 'Điều gì nhỏ xíu đối phương làm hằng ngày mà mình mong người ấy đừng bao giờ thay đổi?'],
  [109, 'Ký ức', 'Một lần đi chơi xa hoặc đi đường dài cùng nhau mà mình nhớ nhất là chuyến nào?'],
  [110, 'Vui vui', 'Trong hai đứa, ai là người chụp ảnh có tâm hơn và ai là người hay tạo dáng buồn cười hơn?'],
  // Đợt 23
  [111, 'Ngày cưới', 'Sau ngày cưới bận rộn, món ăn "giải ngấy" đầu tiên mình muốn hai đứa đi ăn cùng nhau là gì?'],
  [112, 'Tổ ấm', 'Khi hai vợ chồng có tin vui nhỏ trong công việc, mình thích ăn mừng bằng cách nào?'],
  [113, 'Hiểu nhau', 'Mình muốn người kia luôn nhớ điều gì nhất mỗi khi cả hai đang hơi bận rộn hoặc mệt mỏi?'],
  [114, 'Ký ức', 'Điều gì ở giai đoạn yêu nhau tới giờ khiến mình thấy tụi mình đã trưởng thành cùng nhau rất nhiều?'],
  [115, 'Vui vui', 'Nếu có một cuốn lịch ghi "Ngày đặc biệt của riêng hai đứa", mình muốn thêm ngày nào ngoài sinh nhật và ngày cưới?'],
  // Đợt 24
  [116, 'Ngày cưới', 'Nếu chỉ nói một câu với người kia ngay trước khi bước ra sân khấu ngày cưới, mình sẽ nói gì?'],
  [117, 'Tổ ấm', 'Một điều giản dị thôi nhưng mình tin sẽ làm tổ ấm nhỏ của hai đứa luôn đầy tiếng cười là gì?'],
  [118, 'Hiểu nhau', 'Hôm nay có chuyện gì vui hoặc hơi mệt một chút mà mình muốn kể cho người kia nghe không?'],
  [119, 'Ký ức', 'Nếu được sống lại trọn vẹn một ngày đẹp nhất từ lúc tụi mình quen nhau đến nay, mình chọn ngày nào?'],
  [120, 'Vui vui', 'Chấm điểm độ đáng yêu của người kia trong tuần vừa rồi từ 10 đến 100 điểm — và kèm lý do nhé!'],
];

// ===== 2. CẤU HÌNH HÀNH TRÌNH TRƯỞNG THÀNH BÉ HOA HỒNG & STREAK =====
// Dấu tích nét (Lucide, ISC) cho trạng thái đã chăm; còn lại dùng ảnh đất sét 3D & icon 3D trong img/
IC.check = '<path d="M20 6 9 17l-5-5"/>';
IC.spark = '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2Z"/>';
IC.wardrobe = '<path d="M12 3a4 4 0 0 1 4 4c0 1.4-.7 2.6-1.8 3.3L20 14.5a1.5 1.5 0 0 1-.9 2.7H4.9a1.5 1.5 0 0 1-.9-2.7l5.8-4.2A4 4 0 0 1 12 3Z"/>';
IC.shield = '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>';

const ROSE_RESTORE_LIMIT = 3;     // 3 lượt phục hồi miễn phí / tháng
const ROSE_GRACE_HOURS = 72;      // Thời hạn ân hạn 72 giờ (lỡ tối đa 1 ngày liên tiếp)
const ROSE_RESTORE_BONUS_AT = 30; // Đạt kỷ lục 30 ngày thì mỗi tháng có thêm 1 lượt phục hồi (tổng 4)
const ROSE_EXTRA_SAYS_AT = 7;     // Đạt kỷ lục 7 ngày thì mở thêm 5 câu thoại ngọt

const ROSE_EXTRA_SAYS = [
  'Hai đứa vẫn nhớ ghé thăm, bé cảm động lắm ♥',
  'Sắp thành vợ chồng rồi, bé mừng ghê!',
  'Hai người cùng chăm, bé lớn nhanh lắm ♥',
  'Hôm nay bé thơm hơn hôm qua nè!',
  'Ghé mỗi ngày là nhà mình thêm ngọt ♥',
];
// Sau ngày cưới: thay câu "Sắp thành vợ chồng" bằng các câu của tổ ấm
const ROSE_EXTRA_SAYS_WED = [
  'Hai đứa vẫn nhớ ghé thăm, bé cảm động lắm ♥',
  'Về chung một nhà rồi, bé vui ghê!',
  'Vợ chồng cùng chăm, tổ ấm thơm mùi hoa ♥',
  'Hôm nay bé thơm hơn hôm qua nè!',
  'Ghé mỗi ngày là nhà mình thêm ngọt ♥',
];

// 5 Chương trưởng thành — Bé Hoa Hồng thực sự lớn lên bằng bộ ảnh 3D đất sét đồng bộ
const ROSE_CHAPTERS = [
  {
    ch: 1, roman: 'Chương I', unlockDays: 0, img: 'mascot/stage1', scene: 'window',
    name: 'Hạt Mầm Đầu Tiên',
    story: 'Hạt mầm nhỏ bên bậu cửa phòng mới.',
  },
  {
    ch: 2, roman: 'Chương II', unlockDays: 7, img: 'mascot/stage2', scene: 'balcony',
    name: 'Nụ Hồng E Ấp',
    story: 'Nụ hồng hé cánh trong góc bếp thơm trà.',
  },
  {
    ch: 3, roman: 'Chương III', unlockDays: 30, img: 'mascot/stage3', scene: 'sunset',
    name: 'Bông Hồng Rực Rỡ',
    story: 'Một tháng bên nhau, hồng nở đội vương miện.',
  },
  {
    ch: 4, roman: 'Chương IV', unlockDays: 75, img: 'mascot/stage4', scene: 'starlight',
    name: 'Lời Hẹn Chung Đôi',
    story: 'Khăn voan bay, nhẫn hẹn ước trên hiên nhà.',
  },
  {
    ch: 5, roman: 'Chương V', unlockDays: 150, img: 'mascot/stage5', scene: 'arch', isCouple: true,
    name: 'Đôi Hồng Lễ Đường',
    story: 'Cổng nhà thành lễ đường, hai bé nắm tay.',
  },
  // Chương VI mở từ ngày sau ngày cưới (mốc sau cưới: days = 365 + số ngày đã cưới).
  {
    ch: 6, roman: 'Chương VI', unlockDays: 366, img: 'mascot/stage6', scene: 'home', isCouple: true,
    name: 'Tổ Ấm Chung Đôi',
    story: 'Cưới xong, hai bé dọn về tổ ấm nhỏ của riêng mình.',
  },
];

// 5 Bối cảnh Sân khấu Diorama — khớp 1-1 với 5 Chương trưởng thành, chia nhỏ thành 16 bậc hình ảnh & hiệu ứng suốt 365 ngày
const ROSE_SCENES = [
  // id giữ nguyên để tương thích lựa chọn đã lưu; mỗi chương có 3–4 bậc nâng cấp rõ rệt
  {
    id: 'window', n: 1, unlockDays: 0, name: 'Căn phòng đầu tiên', dark: false,
    swatch: `center/cover url(${IMG('scene/scene1-base')})`,
    stages: [
      { days: 0, img: 'scene/scene1-base', label: 'Phòng mới nhận' },
      { days: 3, img: 'scene/scene1-up',   label: 'Mầm xanh nhú lá' },
      { days: 5, img: 'scene/scene1-lv3',  label: 'Mở thùng & trải thảm' },
    ],
  },
  {
    id: 'balcony', n: 2, unlockDays: 7, name: 'Góc bếp nhỏ', dark: false,
    swatch: `center/cover url(${IMG('scene/scene2-base')})`,
    stages: [
      { days: 7,  img: 'scene/scene2-base', label: 'Góc bếp mới dọn' },
      { days: 14, img: 'scene/scene2-up',   label: 'Bữa sáng ngọt ngào' },
      { days: 21, img: 'scene/scene2-lv3',  label: 'Tiệc trà nắng mật' },
    ],
  },
  {
    id: 'sunset', n: 3, unlockDays: 30, name: 'Phòng khách ấm cúng', dark: false,
    swatch: `center/cover url(${IMG('scene/scene3-base')})`,
    stages: [
      { days: 30, img: 'scene/scene3-base', label: 'Phòng khách mới kê' },
      { days: 50, img: 'scene/scene3-up',   label: 'Tranh đôi & dây đèn' },
      { days: 60, img: 'scene/scene3-lv3',  label: 'Hoàng hôn ngập hoa' },
    ],
  },
  {
    id: 'starlight', n: 4, unlockDays: 75, name: 'Hiên nhà nắng chiều', dark: false,
    swatch: `center/cover url(${IMG('scene/scene4-base')})`,
    stages: [
      { days: 75,  img: 'scene/scene4-base', label: 'Hiên gỗ xích đu đôi' },
      { days: 100, img: 'scene/scene4-up',   label: 'Giăng đèn & lồng đèn' },
      { days: 125, img: 'scene/scene4-lv3',  label: 'Góc cầu hôn hoa hồng' },
    ],
  },
  {
    id: 'arch', n: 5, unlockDays: 150, name: 'Cổng nhà thành lễ đường', dark: false,
    swatch: `center/cover url(${IMG('scene/scene5-base')})`,
    stages: [
      { days: 150, img: 'scene/scene5-base', label: 'Cổng hoa ban mai' },
      { days: 200, img: 'scene/scene5-up',   label: 'Rèm lụa & đèn nến' },
      { days: 275, img: 'scene/scene5-lv3',  label: 'Vườn cưới bồ câu bay' },
      { days: 365, img: 'scene/scene5-lv4',  label: 'Lễ đường Hoàng Kim' },
    ],
  },
  {
    id: 'home', n: 6, unlockDays: 366, name: 'Tổ ấm chung đôi', dark: false,
    swatch: `center/cover url(${IMG('scene/scene6-base')})`,
    stages: [
      { days: 366, img: 'scene/scene6-base', label: 'Ngày đầu chung nhà' },
      { days: 372, img: 'scene/scene6-up',   label: 'Tuần trăng mật' },
      { days: 465, img: 'scene/scene6-lv3',  label: 'Trăm ngày chung nhà' },
      { days: 547, img: 'scene/scene6-lv4',  label: 'Tổ ấm ngập nắng' },
      { days: 730, img: 'scene/scene6-lv5',  label: 'Tròn một năm' },
    ],
  },
];

const ROSE_ACTIONS = [
  {
    id: 'water', img: 'droplet', icon: '💧', label: 'Tưới nước', sub: 'Cho bé tươi tắn', sfx: 'tick', fx: 'check',
    saysVo: [
      'Mát quá! Cảm ơn cô dâu xinh đẹp ♥',
      'Vợ cũng nhớ uống đủ nước nha!',
      'Cô dâu chăm là bé tươi liền ♥',
      'Bé no nước rồi, chờ chú rể nữa nè!',
    ],
    saysChong: [
      'Mát quá chú rể ơi! Cảm ơn anh ♥',
      'Chăm hoa khéo thế, chắc chăm vợ còn khéo hơn!',
      'Bé tràn đầy năng lượng rồi ♥',
      'Chồng điểm danh xong rồi nè!',
    ],
  },
  {
    id: 'sun', img: 'sun', icon: '☀️', label: 'Bón nắng', sub: 'Sưởi ấm cho bé', sfx: 'chime', fx: 'gold',
    saysVo: [
      'Ấm như nụ cười cô dâu vậy ♥',
      'Tắm nắng cho hồng hào nào vợ yêu!',
      'Nắng của vợ làm bé lớn nhanh ghê ✦',
      'Chúc vợ hôm nay thật nhiều năng lượng ♥',
    ],
    saysChong: [
      'Ấm quá chú rể ơi! Bé vui ghê ✦',
      'Gửi nắng cho bé, nhớ ôm vợ nữa nha ♥',
      'Đủ nắng hoa nở, đủ thương về chung nhà ♥',
      'Chú rể chu đáo số một luôn!',
    ],
  },
  {
    id: 'candy', img: 'candy', icon: '🍬', label: 'Cho kẹo', sub: 'Chiều bé một xíu', sfx: 'heart', fx: 'mascot',
    saysVo: [
      'Ngọt lịm! Bé thương cô dâu nhất ♥',
      'Thưởng cho vợ một ngày thật vui nha!',
      'Ngọt mấy cũng thua hai vợ chồng mình ♥',
      'Ăn kẹo xong bé đỏ mặt luôn rồi nè!',
    ],
    saysChong: [
      'Anh cưng bé thế, vợ ghen đó nha ♥',
      'Kẹo ngon xỉu! Tối nhớ mua quà cho vợ nhé!',
      'Măm măm! Nạp đầy đường cho chuỗi ngày ♥',
      'Bé gửi lại trăm nghìn trái tim nè ♥',
    ],
  },
];

// 15 mốc nâng cấp chi tiết (16 bậc hình ảnh & hiệu ứng từ ngày 0 đến 365)
const ROSE_MILESTONES = [
  { days: 3,   ch: 1, img: 'seedling', icon: '🌱', name: 'Mầm Nhỏ Chớm Nở',        tier: 1, reward: 'Mầm xanh nhú lá bên bậu cửa' },
  { days: 5,   ch: 1, img: 'sparkles', icon: '✨', name: 'Mở Thùng Dọn Nhà',        tier: 2, reward: 'Mở thùng đồ, trải thảm cho phòng mới' },
  { days: 7,   ch: 2, img: 'tulip',    icon: '🌷', name: 'Một Tuần Đồng Nhịp',     tier: 2, evo: 2, sceneUnlock: 'balcony', reward: 'Bé thành Nụ Hồng, dọn vào góc bếp + 5 câu thoại mới' },
  { days: 14,  ch: 2, img: 'bouquet',  icon: '💐', name: 'Bữa Sáng Ngọt Ngào',     tier: 3, reward: 'Góc bếp thêm cờ tim và bánh ngọt' },
  { days: 21,  ch: 2, img: 'candy',    icon: '🍰', name: 'Ba Tuần Ấm Nồng',        tier: 3, reward: 'Nắng mật tràn qua ô cửa bếp' },
  { days: 30,  ch: 3, img: 'rose',     icon: '🌹', name: 'Trăng Tròn Gắn Kết',     tier: 4, evo: 3, sceneUnlock: 'sunset', reward: 'Bé đội vương miện, ra phòng khách + 1 lượt cứu chuỗi/tháng' },
  { days: 50,  ch: 3, img: 'crown',    icon: '👑', name: 'Nửa Trăm Ngày Thương',   tier: 5, reward: 'Phòng khách treo tranh đôi, dây đèn ấm' },
  { days: 60,  ch: 3, img: 'sun',      icon: '🌅', name: 'Hai Tháng Rực Rỡ',       tier: 5, reward: 'Phòng khách ngập nắng hoàng hôn' },
  { days: 75,  ch: 4, img: 'sparkles', icon: '✨', name: 'Bền Bỉ Song Hành',       tier: 5, evo: 4, sceneUnlock: 'starlight', reward: 'Bé đội khăn voan, ra hiên nhà nắng chiều' },
  { days: 100, ch: 4, img: 'gem',      icon: '💎', name: 'Bông Hồng Trăm Ngày',    tier: 6, reward: 'Hiên nhà giăng đèn + hào quang cho bé ở Trang chủ' },
  { days: 125, ch: 4, img: 'heart',    icon: '💐', name: 'Góc Cầu Hôn Hoa Hồng',   tier: 6, reward: 'Vòm hoa hồng nở kín mái hiên' },
  { days: 150, ch: 5, img: 'ring',     icon: '💍', name: 'Gần Kề Ngày Chung Đôi',  tier: 6, evo: 5, sceneUnlock: 'arch', reward: 'Hai bé sánh bước ở lễ đường' },
  { days: 200, ch: 5, img: 'heart',    icon: '🏰', name: 'Khu Vườn Hạnh Phúc',     tier: 6, reward: 'Lễ đường thêm rèm lụa và đèn nến' },
  { days: 275, ch: 5, img: 'bouquet',  icon: '🕊️', name: 'Vườn Cưới Bồ Câu Bay',  tier: 6, reward: 'Bồ câu trắng bay qua vòm hoa' },
  { days: 365, ch: 5, img: 'fire',     icon: '❤️‍🔥', name: 'Một Năm Trọn Vẹn',      tier: 6, reward: 'Lễ đường vàng kim + Lá thư một năm' },
];

const ROSE_BONUS_BADGES = [
  { id: 'early',  img: 'sunrise', icon: '🌅', name: 'Chăm sớm nhất',     desc: 'Chăm Bé Hoa Hồng trước 07:00 sáng' },
  { id: 'clutch', img: 'moon',    icon: '🌙', name: 'Cứu chuỗi phút chót', desc: 'Cùng nối chuỗi sau 23:00 đêm' },
  { id: 'candy',  img: 'candy',   icon: '🍬', name: 'Siêu cưng chiều',   desc: 'Hai vợ chồng cùng Cho kẹo đủ 20 lần' },
];

// Thang mốc theo ngày cưới: mốc gốc T (0–365) cần chuỗi bao nhiêu ngày thật; null = chỉ mở vào ngày cưới.
// W = số ngày từ ngày bắt đầu chăm tới ngày cưới (null = chưa đặt ngày cưới, giữ thang 365 cũ)
const ROSE_RUSH_AT = { 7: 0.15, 30: 0.35, 75: 0.6, 150: 0.85 }; // cưới gấp (7–29 ngày): chỉ 4 mốc lên chương
function roseNeed(T, W) {
  if (W == null) return T;
  if (T >= 365) return null;
  if (T <= 0) return 0;
  if (W >= 30) return Math.max(1, Math.round(T * Math.min(1, W / 365)));
  if (W < 7) return null;
  const chT = [7, 30, 75, 150].find(c => c >= T); // mốc phụ mở cùng mốc lên chương kế tiếp
  return chT ? Math.max(1, Math.round(W * ROSE_RUSH_AT[chT])) : null;
}
// Cộng tháng theo lịch dương, ngày lẻ cuối tháng thì lùi về ngày cuối (31/1 + 1 tháng = 28/2)
function addMonthsIso(isoStr, n) {
  const [y, m, d] = isoStr.split('-').map(Number);
  const last = new Date(Date.UTC(y, m + n, 0)).getUTCDate();
  return calendarIso(new Date(Date.UTC(y, m - 1 + n, Math.min(d, last))));
}
// Mốc kỷ niệm sau cưới: đến ngày là mở, không cần chuỗi
function roseAfterWedding(wd, today) {
  const at = (date, o) => ({ ch: 6, ...o, date, days: 365 + diffDaysIso(wd, date) });
  const list = [
    at(shiftDay(wd, 1), { img: 'heart', name: 'Ngày Đầu Chung Nhà', tier: 5, evo: 6, lbl: '1 ngày sau cưới', reward: 'Hai bé dọn về Tổ Ấm chung đôi' }),
    at(shiftDay(wd, 7), { img: 'sparkles', name: 'Tuần Trăng Mật', tier: 5, lbl: '7 ngày sau cưới', reward: 'Tổ ấm lên đèn buổi tối', msg: 'Tròn một tuần về chung một nhà ♥' }),
    at(addMonthsIso(wd, 1), { img: 'bouquet', name: 'Tháng Đầu Làm Vợ Chồng', tier: 5, lbl: '1 tháng sau cưới', reward: 'Bé tặng hai đứa một bó hồng', msg: 'Tròn một tháng làm vợ chồng ♥' }),
    at(shiftDay(wd, 100), { img: 'gem', name: 'Trăm Ngày Chung Nhà', tier: 6, lbl: '100 ngày sau cưới', reward: 'Tổ ấm thêm góc kỷ niệm', msg: 'Tròn 100 ngày về chung nhà ♥' }),
    at(addMonthsIso(wd, 6), { img: 'sun', name: 'Nửa Năm Mái Ấm', tier: 6, lbl: '6 tháng sau cưới', reward: 'Tổ ấm ngập nắng', msg: 'Tròn nửa năm chung mái ấm ♥' }),
  ];
  // Luôn có sẵn kỷ niệm năm kế tiếp để thẻ "Mốc tiếp theo" không bao giờ trống
  const years = Math.max(1, Number(today.slice(0, 4)) - Number(wd.slice(0, 4)) + 1);
  for (let n = 1; n <= years; n++) {
    list.push(at(addMonthsIso(wd, 12 * n), {
      img: 'ring', name: n === 1 ? 'Kỷ Niệm Ngày Cưới' : `Kỷ Niệm ${n} Năm Ngày Cưới`, tier: 6,
      lbl: `${n} năm sau cưới`, reward: `Lá thư kỷ niệm ${n} năm`, msg: `Tròn ${n} năm ngày cưới ♥`, letter: 'year', year: n,
    }));
  }
  return list;
}

// ===== 3. TIỆN ÍCH NGÀY & DỮ LIỆU TÁCH VAI (KHÔNG BAO GIỜ GHI ĐÈ NHAU) =====
function shiftDay(isoStr, deltaDays) {
  const [y, m, d] = String(isoStr).split('-').map(Number);
  // Ngày ISO là ngày lịch VN; dịch ngày bằng UTC để không phụ thuộc timezone máy.
  return calendarIso(new Date(Date.UTC(y, m - 1, d + deltaDays)));
}
function calendarIso(d) {
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}
function diffDaysIso(a, b) {
  const [y1, m1, d1] = String(a).split('-').map(Number);
  const [y2, m2, d2] = String(b).split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 864e5);
}
function vnParts(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now);
  return Object.fromEntries(parts.filter(p => p.type !== 'literal').map(p => [p.type, p.value]));
}
function vnIso(now = new Date()) {
  const p = vnParts(now);
  return `${p.year}-${p.month}-${p.day}`;
}
function hhmm(now = new Date()) {
  const p = vnParts(now);
  return `${p.hour}:${p.minute}`;
}
function vnLocalMidnightMs(dayIso) {
  const [y, m, d] = String(dayIso).split('-').map(Number);
  // Nửa đêm Việt Nam là 17:00 UTC ngày trước đó.
  return Date.UTC(y, m - 1, d) - 7 * 36e5;
}
function shortDm(isoStr) {
  const [, m, d] = String(isoStr || '').split('-');
  return d && m ? `${Number(d)}/${Number(m)}` : '';
}
function roleKey(prefix, role = getRole()) {
  return `${prefix}_${role === 'chong' ? 'chong' : 'vo'}`;
}
function normRoseRoleData(raw) {
  const o = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const days = o.days && typeof o.days === 'object' && !Array.isArray(o.days) ? o.days : {};
  const restores = o.restores && typeof o.restores === 'object' && !Array.isArray(o.restores) ? o.restores : {};
  const notes = o.notes && typeof o.notes === 'object' && !Array.isArray(o.notes) ? o.notes : {};
  const peak = Number(o.peak) || 0; // mốc gốc cao nhất từng đạt trước ngày cưới (dời ngày cưới không khóa lại)
  return { days, restores, notes, peak };
}
// Chế độ DEV (chỉ hiện khi chạy local / mạng LAN): dữ liệu giả lập nằm trong RAM, KHÔNG ghi lên Google Sheet
let ROSE_DEV = null;
let roseDevOpen = false;
// Lưu theo năm: mỗi năm 1 ô CaiDat riêng (rose_vo_2026, rose_vo_2027…) để không chạm giới hạn 50.000 ký tự/ô.
// Ô cũ rose_vo / rose_chong không bị ghi đè hay xoá nữa, chỉ đọc rồi gộp chung (máy chưa cập nhật vẫn ghi vào đó được).
const ROSE_ISO_RE = /^\d{4}-\d{2}-\d{2}$/;
function roseYearKeys(role, list = D?.CaiDat || []) {
  const re = new RegExp(`^rose_${role}_\\d{4}$`);
  return list.map(r => String(r.key)).filter(k => re.test(k)).sort();
}
// Cùng 1 ngày có ở cả ô cũ và ô năm: gộp các lượt chăm, lấy giờ chăm sớm nhất
function mergeRoseDay(a, b) {
  if (!a?.acts) return b;
  if (!b?.acts) return a;
  const at = [a.at, b.at].filter(Boolean).sort()[0] || '';
  return { acts: [...new Set([...a.acts, ...b.acts])], at };
}
function mergeRoseRoleData(parts) {
  const out = { days: {}, restores: {}, notes: {}, peak: 0 };
  for (const p of parts.map(normRoseRoleData)) {
    out.peak = Math.max(out.peak, p.peak);
    for (const [d, v] of Object.entries(p.days)) out.days[d] = mergeRoseDay(out.days[d], v);
    for (const [d, v] of Object.entries(p.restores)) if (!out.restores[d]) out.restores[d] = v;
    Object.assign(out.notes, p.notes);
  }
  return out;
}
function splitRoseByYear(data) {
  const byYear = {};
  const bucket = y => byYear[y] || (byYear[y] = { days: {}, restores: {} });
  for (const d of Object.keys(data.days).sort()) if (ROSE_ISO_RE.test(d)) bucket(d.slice(0, 4)).days[d] = data.days[d];
  for (const d of Object.keys(data.restores).sort()) if (ROSE_ISO_RE.test(d)) bucket(d.slice(0, 4)).restores[d] = data.restores[d];
  const last = Object.keys(byYear).sort().pop();
  if (data.peak && last) byYear[last].peak = data.peak;
  return byYear;
}
// So nội dung không phụ thuộc thứ tự key, chỉ để bỏ qua lần ghi thừa
function roseCanon(o) {
  const n = normRoseRoleData(o);
  const s = obj => Object.keys(obj).sort().map(k => [k, obj[k]]);
  return JSON.stringify([s(n.days), s(n.restores), n.peak]);
}
function getRoseRoleData(role) {
  if (ROSE_DEV) return normRoseRoleData(ROSE_DEV.data[role === 'chong' ? 'chong' : 'vo']);
  const r = role === 'chong' ? 'chong' : 'vo';
  return mergeRoseRoleData([getJsonCfg(`rose_${r}`, null), ...roseYearKeys(r).map(k => getJsonCfg(k, null))]);
}
function saveRoseMyData(data) {
  if (ROSE_DEV) { ROSE_DEV.data[getRole() === 'chong' ? 'chong' : 'vo'] = data; return; }
  const r = getRole() === 'chong' ? 'chong' : 'vo';
  // Chỉ ghi những năm có thay đổi (lần đầu sẽ tự chép dữ liệu từ ô cũ sang ô năm)
  for (const [y, b] of Object.entries(splitRoseByYear(normRoseRoleData(data)))) {
    const k = `rose_${r}_${y}`;
    if (roseCanon(getJsonCfg(k, null)) !== roseCanon(b)) saveJsonCfg(k, b);
  }
}
function getRoseLookPrefs() {
  try {
    const o = JSON.parse(localStorage.wd_rose_look || '{}');
    return o && typeof o === 'object' ? o : {};
  } catch { return {}; }
}
function setRoseLookPrefs(patch) {
  const cur = { ...getRoseLookPrefs(), ...patch };
  localStorage.wd_rose_look = JSON.stringify(cur);
  return cur;
}
function normQaRoleData(raw) {
  const o = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const ans = o.ans && typeof o.ans === 'object' && !Array.isArray(o.ans) ? o.ans : {};
  const reacts = o.reacts && typeof o.reacts === 'object' && !Array.isArray(o.reacts) ? o.reacts : {};
  const custom = Array.isArray(o.custom) ? o.custom : [];
  return { ans, reacts, custom };
}
function getQaRoleData(role) {
  return normQaRoleData(getJsonCfg(`qa_${role}`, null));
}
function saveQaMyData(data) {
  saveJsonCfg(roleKey('qa'), data);
}
function getSeenRoseMilestones() {
  try {
    const a = JSON.parse(localStorage.wd_rose_seen_ms || '[]');
    return Array.isArray(a) ? a : [];
  } catch { return []; }
}
function markAllRoseMilestonesSeen(rs) {
  const all = new Set([...getSeenRoseMilestones(), ...rs.unlockedMilestones.map(m => m.days)]);
  localStorage.wd_rose_seen_ms = JSON.stringify([...all]);
}
function roseWeddingSeenKey(wd) { return `wd_rose_wedding_seen_${wd}`; }
function hasSeenRoseWedding(wd) { return localStorage.getItem(roseWeddingSeenKey(wd)) === '1'; }
function markRoseWeddingSeen(wd) { if (wd) localStorage.setItem(roseWeddingSeenKey(wd), '1'); }
function roseMilestoneToCelebrate(rs, seen, weddingSeen = false) {
  if (rs.wd && rs.today >= rs.wd && !weddingSeen) {
    const wedding = rs.unlockedMilestones.find(m => m.letter === 'wedding');
    if (wedding) return wedding;
  }
  return rs.unlockedMilestones.filter(m => !seen.includes(m.days)).pop() || null;
}
// Máy chăm trước không bấm lúc chạm mốc: sau khi đồng bộ thấy mốc mới chưa xem thì bật popup mốc cao nhất (mỗi máy 1 lần)
function checkUnseenRoseMilestone() {
  if (ROSE_DEV || !getRole()) return;
  const rs = getRoseState();
  // Ưu tiên kỷ niệm ngày cưới, kể cả người dùng chỉ mở app sau vài ngày/tháng.
  // Cờ riêng theo ngày cưới tránh bị các mốc sau cưới đánh dấu "đã xem" thay mất.
  const seen = getSeenRoseMilestones();
  const celebration = roseMilestoneToCelebrate(rs, seen, rs.wd ? hasSeenRoseWedding(rs.wd) : false);
  if (!celebration) return;
  if (celebration.letter === 'wedding') markRoseWeddingSeen(rs.wd);
  markAllRoseMilestonesSeen(rs);
  celebrateRoseMilestone(celebration, rs, false);
}

// ===== 4. LOGIC TÍNH STREAK, PHỤC HỒI 48H & HÀNH TRÌNH TRƯỞNG THÀNH =====
function hasCareOn(roleData, dayStr) {
  const e = roleData?.days?.[dayStr];
  return Boolean(e && Array.isArray(e.acts) && e.acts.length > 0);
}
function roseChapterOf(bestDays) {
  let out = ROSE_CHAPTERS[0];
  for (const ch of ROSE_CHAPTERS) {
    if (bestDays >= ch.unlockDays) out = ch;
  }
  return out;
}
function roseSceneOf(bestDays) {
  let out = ROSE_SCENES[0];
  for (const sc of ROSE_SCENES) {
    if (bestDays >= sc.unlockDays) out = sc;
  }
  return out;
}
function roseSceneLevel(sceneId, bestDays) {
  const sc = ROSE_SCENES.find(s => s.id === sceneId) || ROSE_SCENES[0];
  let lv = 1;
  for (let i = 0; i < sc.stages.length; i++) {
    if (bestDays >= sc.stages[i].days) lv = i + 1;
  }
  return lv;
}
function roseSceneStage(sceneId, sceneLv = 1) {
  const sc = ROSE_SCENES.find(s => s.id === sceneId) || ROSE_SCENES[0];
  return sc.stages[Math.max(0, Math.min(sc.stages.length - 1, sceneLv - 1))] || sc.stages[0];
}
function getActiveRoseLook(rs) {
  const prefs = getRoseLookPrefs();
  const unlockedChs = ROSE_CHAPTERS.filter(c => rs.prog >= c.unlockDays);
  const unlockedScs = ROSE_SCENES.filter(s => rs.prog >= s.unlockDays);
  const pickedCh = prefs.ch && prefs.ch !== 'auto'
    ? unlockedChs.find(c => c.ch === Number(prefs.ch))
    : null;
  const pickedSc = prefs.scene && prefs.scene !== 'auto'
    ? unlockedScs.find(s => s.id === prefs.scene)
    : null;
  const chapter = pickedCh || roseChapterOf(rs.prog);
  const scene = pickedSc || roseSceneOf(rs.prog);
  const sceneLv = roseSceneLevel(scene.id, rs.prog);
  return {
    chapter,
    scene,
    sceneLv,
    sceneMaxLv: scene.stages.length,
    sceneStage: roseSceneStage(scene.id, sceneLv),
    isAutoCh: !pickedCh,
    isAutoSc: !pickedSc,
    unlockedChs,
    unlockedScs,
  };
}
function roseGrowthStage(bestDays) {
  const ch = roseChapterOf(bestDays);
  const nextCh = ROSE_CHAPTERS.find(c => c.unlockDays > bestDays) || null;
  const span = nextCh ? Math.max(1, nextCh.unlockDays - ch.unlockDays) : 1;
  const pct = nextCh ? Math.min(100, Math.round(((bestDays - ch.unlockDays) / span) * 100)) : 100;
  return { level: ch.ch, roman: ch.roman, name: ch.name, img: ch.img, next: nextCh ? nextCh.unlockDays : null, pct };
}
function flameTierOf(streak) {
  if (streak >= 100) return 6;
  if (streak >= 50) return 5;
  if (streak >= 30) return 4;
  if (streak >= 14) return 3;
  if (streak >= 7) return 2;
  if (streak >= 3) return 1;
  return 0;
}

function computeRoseState(voRaw, chongRaw, now = new Date(), wd = null) {
  const vo = normRoseRoleData(voRaw);
  const chong = normRoseRoleData(chongRaw);
  const today = vnIso(now);
  const yesterday = shiftDay(today, -1);
  const curMonth = today.slice(0, 7);

  // Step 1: Gộp lượt phục hồi của cả 2 vai theo từng ngày bị lỡ (tránh đếm trùng nếu 2 máy cùng bấm)
  const mergedRestores = {};
  for (const [roleName, rd] of [['vo', vo], ['chong', chong]]) {
    for (const [d, info] of Object.entries(rd.restores)) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) continue;
      if (!mergedRestores[d]) {
        mergedRestores[d] = {
          by: roleName,
          at: info?.at || '',
          month: info?.month || String(info?.at || d).slice(0, 7),
        };
      }
    }
  }

  let restoresUsed = 0;
  for (const r of Object.values(mergedRestores)) {
    if (r.month === curMonth) restoresUsed++;
  }

  const bothCared = d => hasCareOn(vo, d) && hasCareOn(chong, d);
  const isRestored = d => Boolean(mergedRestores[d]);
  const isComplete = d => bothCared(d) || isRestored(d);

  // Step 2: Tính chuỗi hiện tại
  let pastStreak = 0;
  let cur = yesterday;
  while (isComplete(cur) && pastStreak < 2000) {
    pastStreak++;
    cur = shiftDay(cur, -1);
  }
  const todayVo = hasCareOn(vo, today);
  const todayChong = hasCareOn(chong, today);
  const todayBoth = todayVo && todayChong;
  const currentStreak = pastStreak + (todayBoth ? 1 : 0);

  // Step 3: Duyệt toàn bộ ngày hoàn thành để tính kỷ lục dài nhất & ngày chạm từng mốc lần đầu
  const allDates = new Set([
    ...Object.keys(vo.days),
    ...Object.keys(chong.days),
    ...Object.keys(mergedRestores),
  ]);
  const completeDates = [...allDates].filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d) && d <= today && isComplete(d)).sort();

  // Thang mốc: trước cưới co giãn theo quãng từ ngày bắt đầu chăm tới ngày cưới; sau cưới theo lịch kỷ niệm
  const startDay = [...allDates].filter(d => ROSE_ISO_RE.test(d)).sort()[0] || today;
  const W = wd ? diffDaysIso(startDay, wd) : null;
  const married = Boolean(wd && today >= wd);
  const lblOf = T => { const n = roseNeed(T, W); return n != null ? `${n} ngày` : T <= 365 ? 'Ngày cưới' : 'Sau ngày cưới'; };
  const milestones = [
    ...ROSE_MILESTONES.map(m => {
      const need = roseNeed(m.days, W);
      const o = { ...m, need, lbl: lblOf(m.days) };
      if (need == null) o.date = wd;
      if (m.days === 365) {
        Object.assign(o, wd
          ? { name: 'Ngày Chung Đôi', reward: 'Lễ đường Hoàng Kim + Lá thư ngày cưới', msg: 'Hôm nay hai bé chính thức về chung một nhà ♥', letter: 'wedding' }
          : { letter: '365' });
      }
      return o;
    }),
    ...(wd ? roseAfterWedding(wd, today) : []),
  ].sort((a, b) => a.days - b.days);

  let longestStreak = 0, run = 0, prevD = '';
  const reachedDates = {};
  for (const d of completeDates) {
    if (prevD && diffDaysIso(prevD, d) === 1) run++;
    else run = 1;
    if (run > longestStreak) longestStreak = run;
    for (const m of milestones) {
      if (m.need != null && run >= m.need && !reachedDates[m.days]) reachedDates[m.days] = d;
    }
    prevD = d;
  }
  if (currentStreak > longestStreak) longestStreak = currentStreak;
  for (const m of milestones) if (m.date && m.date <= today && !reachedDates[m.days]) reachedDates[m.days] = m.date;

  // prog = vị trí trên thang gốc: trước cưới là mốc gốc cao nhất đã đạt; từ ngày cưới = 365 + số ngày đã cưới (mở tất cả)
  let prog = married ? 365 + diffDaysIso(wd, today) : Math.max(vo.peak, chong.peak);
  if (!married) {
    for (const m of ROSE_MILESTONES) {
      const n = roseNeed(m.days, W);
      if (n != null && longestStreak >= n && m.days > prog) prog = m.days;
    }
  }

  // Step 4: Lượt phục hồi mỗi tháng phụ thuộc mốc 30 (được 4 lượt) nên tính sau prog
  const restoreLimit = ROSE_RESTORE_LIMIT + (prog >= ROSE_RESTORE_BONUS_AT ? 1 : 0);
  const restoresLeft = Math.max(0, restoreLimit - restoresUsed);

  let restorable = null;
  const checkMissedDay = missedDay => {
    const dayAfterMissed = shiftDay(missedDay, 1);
    const missedEndMs = vnLocalMidnightMs(dayAfterMissed);
    const deadlineMs = missedEndMs + ROSE_GRACE_HOURS * 36e5;
    const msLeft = deadlineMs - now.getTime();
    if (msLeft <= 0) return null;
    let prev = 0;
    let p = shiftDay(missedDay, -1);
    while (isComplete(p) && prev < 2000) {
      prev++;
      p = shiftDay(p, -1);
    }
    if (prev < 2) return null;
    // các ngày từ sau ngày lỡ tới hôm qua đều đã đủ (ngày lỡ là ngày chưa đủ gần nhất)
    let after = prev + 1 + diffDaysIso(missedDay, yesterday);
    if (todayBoth) after += 1;
    return {
      missedDay,
      prevStreak: prev,
      afterStreak: after,
      hoursLeft: Math.max(1, Math.ceil(msLeft / 36e5)),
      canUseNow: restoresLeft > 0,
    };
  };

  // 72h: ngày lỡ có thể là hôm qua, hôm kia hoặc 3 hôm trước; quá hạn thì checkMissedDay trả null
  const lastMiss = [1, 2, 3].map(i => shiftDay(today, -i)).find(d => !isComplete(d));
  if (lastMiss) restorable = checkMissedDay(lastMiss);

  // Step 5: Thống kê phụ & thành tựu bonus
  let totalCandy = 0, hasEarly = false, hasClutch = false;
  for (const rd of [vo, chong]) {
    for (const [d, info] of Object.entries(rd.days)) {
      if (!info || !Array.isArray(info.acts)) continue;
      if (info.acts.includes('candy')) totalCandy++;
      if (info.at && info.at >= '04:00' && info.at < '07:00') hasEarly = true; // 0h–4h là thức khuya, không phải dậy sớm
      if (bothCared(d)) {
        const a1 = vo.days[d]?.at || '', a2 = chong.days[d]?.at || '';
        const latest = a1 > a2 ? a1 : a2;
        if (latest >= '23:00') hasClutch = true;
      }
    }
  }

  const unlockedMilestones = milestones.filter(m => prog >= m.days);
  // Nhiều mốc mở cùng lúc (gộp do co giãn, hoặc cùng chờ ngày cưới): báo mốc lớn nhất của nhóm
  const firstNext = milestones.find(m => prog < m.days);
  const nextMilestone = firstNext
    ? milestones.filter(m => m.days >= firstNext.days && m.need === firstNext.need && m.date === firstNext.date).pop()
    : null;
  // Còn bao nhiêu ngày & % tới mốc kế: mốc theo chuỗi đếm bằng chuỗi, mốc theo lịch đếm bằng ngày
  let nextLeft = 0, nextPct = 100;
  if (nextMilestone) {
    const prevMs = unlockedMilestones[unlockedMilestones.length - 1];
    if (nextMilestone.need != null) {
      const from = prevMs?.need ?? 0;
      nextLeft = Math.max(0, nextMilestone.need - longestStreak);
      nextPct = (longestStreak - from) / Math.max(1, nextMilestone.need - from);
    } else {
      const from = (prevMs && reachedDates[prevMs.days]) || startDay;
      nextLeft = Math.max(0, diffDaysIso(today, nextMilestone.date));
      nextPct = diffDaysIso(from, today) / Math.max(1, diffDaysIso(from, nextMilestone.date));
    }
    nextPct = Math.max(4, Math.min(100, Math.round(nextPct * 100)));
  }
  const bonusUnlocked = {
    early: hasEarly,
    clutch: hasClutch,
    candy: totalCandy >= 20,
  };

  return {
    today,
    yesterday,
    currentStreak,
    longestStreak,
    totalDays: completeDates.length,
    todayVo,
    todayChong,
    todayBoth,
    voEntry: vo.days[today] || null,
    chongEntry: chong.days[today] || null,
    restoresUsed,
    restoresLeft,
    restoreLimit,
    restorable,
    mergedRestores,
    reachedDates,
    flameTier: flameTierOf(currentStreak),
    chapter: roseChapterOf(prog),
    stage: roseGrowthStage(prog),
    prog,
    wd,
    married,
    startDay,
    milestones,
    lblOf,
    unlockedMilestones,
    nextMilestone,
    nextLeft,
    nextPct,
    bonusUnlocked,
    totalCandy,
  };
}

// Dev mode có thể giả lập ngày cưới (ROSE_DEV.wd: chuỗi ngày, null = chưa đặt, undefined = dùng ngày thật)
function roseWeddingIso() {
  return ROSE_DEV && ROSE_DEV.wd !== undefined ? ROSE_DEV.wd : (isoOf(cfg('ngay_cuoi')) || null);
}
function getRoseState(now = new Date()) {
  return computeRoseState(getRoseRoleData('vo'), getRoseRoleData('chong'), now, roseWeddingIso());
}
// Trạng thái nếu dữ liệu của mình là myData (để tính trước khi lưu)
function roseStateWith(role, myData, now = new Date()) {
  const other = getRoseRoleData(role === 'chong' ? 'vo' : 'chong');
  return role === 'chong'
    ? computeRoseState(other, myData, now, roseWeddingIso())
    : computeRoseState(myData, other, now, roseWeddingIso());
}

// ===== 5. LOGIC CÂU HỎI ĐÔI MỖI NGÀY =====
const QA_EPOCH = '2026-01-01';
function getQuestionForDate(isoStr) {
  const diff = diffDaysIso(QA_EPOCH, isoStr);
  const len = COUPLE_QUESTIONS.length;
  const idx = ((diff % len) + len) % len;
  const [id, theme, text] = COUPLE_QUESTIONS[idx];
  return { key: isoStr, id, theme, text, isCustom: false, date: isoStr };
}

function getAllCustomQuestions() {
  const vo = getQaRoleData('vo'), chong = getQaRoleData('chong');
  const map = new Map();
  for (const item of [...vo.custom, ...chong.custom]) {
    if (item && item.id && item.q && !map.has(item.id)) map.set(item.id, item);
  }
  return [...map.values()].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
}

function getQaEntryState(key, questionMeta, role = getRole(), voRaw = null, chongRaw = null) {
  const vo = voRaw ? normQaRoleData(voRaw) : getQaRoleData('vo');
  const chong = chongRaw ? normQaRoleData(chongRaw) : getQaRoleData('chong');
  const voAns = vo.ans[key] || null;
  const chongAns = chong.ans[key] || null;
  const isGroom = role === 'chong';
  const myAns = isGroom ? chongAns : voAns;
  const partnerAns = isGroom ? voAns : chongAns;
  const myReact = (isGroom ? chong.reacts : vo.reacts)[key] || '';
  const partnerReact = (isGroom ? vo.reacts : chong.reacts)[key] || '';

  let status = 'none';
  if (voAns && chongAns) status = 'both';
  else if (myAns) status = 'mine';
  else if (partnerAns) status = 'partner';

  return {
    key,
    q: questionMeta,
    status,
    voAns,
    chongAns,
    myAns,
    partnerAns,
    myReact,
    partnerReact,
  };
}

function getTodayQaState(now = new Date()) {
  const today = vnIso(now);
  return getQaEntryState(today, getQuestionForDate(today));
}

function getAllQaHistory(now = new Date()) {
  const vo = getQaRoleData('vo'), chong = getQaRoleData('chong');
  const customList = getAllCustomQuestions();
  const customMap = new Map(customList.map(c => [c.id, c]));
  const keys = new Set([
    ...Object.keys(vo.ans),
    ...Object.keys(chong.ans),
    ...customList.map(c => c.id),
  ]);
  const out = [];
  for (const k of keys) {
    let meta = null;
    if (customMap.has(k)) {
      const c = customMap.get(k);
      meta = { key: k, id: k, theme: 'Tự đặt', text: c.q, isCustom: true, by: c.by, date: c.date || vnIso(now) };
    } else if (/^\d{4}-\d{2}-\d{2}$/.test(k)) {
      meta = getQuestionForDate(k);
    }
    if (!meta) continue;
    const st = getQaEntryState(k, meta, getRole(), vo, chong);
    out.push(st);
  }
  return out.sort((a, b) => {
    const da = a.q.date || '', db = b.q.date || '';
    if (da !== db) return db.localeCompare(da);
    return String(b.key).localeCompare(String(a.key));
  });
}

// Báo chấm đỏ trên icon trái tim Header khi có tương tác cần chú ý
function hasCoupleAttention(now = new Date()) {
  if (!D) return false;
  const role = getRole();
  const rs = getRoseState(now);
  const myDone = role === 'chong' ? rs.todayChong : rs.todayVo;
  const partnerDone = role === 'chong' ? rs.todayVo : rs.todayChong;
  if (partnerDone && !myDone) return true;
  if (rs.restorable && rs.restorable.canUseNow) return true;
  const qa = getTodayQaState(now);
  if (qa.status === 'partner') return true;
  // Hoặc có câu hỏi tự đặt mà người kia đã trả lời / vừa gửi mà mình chưa trả lời
  const customs = getAllCustomQuestions();
  for (const c of customs) {
    const st = getQaEntryState(c.id, { key: c.id, text: c.q });
    if (st.status === 'partner' || (st.status === 'none' && c.by && c.by !== role)) return true;
  }
  return false;
}

// ===== 6. GIAO DIỆN TRANG CHỦ: BÉ HOA HỒNG STREAK GÓC HERO & THẺ CÂU HỎI HÔM NAY =====
const FLAME_IMG = `<img class="fl" src="${IMG('fire')}" alt="">`;
// Nhớ số chuỗi đã hiện ở từng màn: số tăng (mình chăm thứ 2, hoặc đồng bộ thấy người kia vừa nối) thì trả về số cũ để chạy hiệu ứng 1 lần
function roseStreakBump(where, n) {
  const k = `wd_rose_shown_${where}${ROSE_DEV ? '_dev' : ''}`;
  const prev = Number(localStorage[k] ?? n);
  localStorage[k] = n;
  return n > prev ? prev : null;
}
const roseNumHtml = (n, from) => from == null ? `<b>${n}</b>` : `<b class="rs-num"><i>${from}</i><i>${n}</i></b>`;

function homeRoseMascotHtml(mMood = 'wave', now = new Date()) {
  const rs = getRoseState(now);
  const look = getActiveRoseLook(rs);
  const isGroom = getRole() === 'chong';
  const myDone = isGroom ? rs.todayChong : rs.todayVo;
  const partnerDone = isGroom ? rs.todayVo : rs.todayChong;
  const needAttn = Boolean((partnerDone && !myDone) || (rs.restorable && rs.restorable.canUseNow));
  const pillCls = rs.restorable
    ? 'is-broken'
    : rs.todayBoth
      ? `is-lit tier-${rs.flameTier}`
      : (myDone || partnerDone)
        ? `is-half tier-${rs.flameTier}`
        : `tier-${rs.flameTier}`;
  const numShow = rs.restorable ? rs.restorable.prevStreak : rs.currentStreak;
  const bumpFrom = roseStreakBump('home', numShow);
  // Bé Hoa Hồng trên Hero luôn khớp diện mạo đang chọn trong Tủ; mốc 100 ngày thêm hào quang
  const heroEvolved = rs.prog >= 100;
  const imgName = look.chapter.img;
  const isCouple = heroEvolved && look.chapter.isCouple;
  const isRoyal = rs.prog >= 365;
  return `<button type="button" class="hd-mbtn ${heroEvolved ? 'is-evolved' : ''}" data-rose-open aria-label="Chăm Bé Hoa Hồng · Chuỗi ${numShow} ngày">
    <span class="hd-mbody ${isCouple ? 'is-couple' : ''}">
      ${heroEvolved ? '<span class="hd-mhalo" aria-hidden="true"></span>' : ''}
      <img class="hd-mimg mood-${esc(mMood)} ${isCouple ? 'is-couple' : ''}" src="${IMG(imgName)}" alt="Bé Hoa Hồng">
      <span class="hd-mpill ${pillCls} ${isRoyal ? 'is-royal' : ''} ${bumpFrom != null ? 'is-bump' : ''}">${FLAME_IMG}${roseNumHtml(numShow, bumpFrom)}${isRoyal ? '<span class="hd-mcrown" aria-hidden="true">✦</span>' : ''}${needAttn ? '<i class="hd-mdot"></i>' : ''}</span>
    </span>
  </button>`;
}

// Chạm bé trong màn chăm: bé kể về hành trình của hai đứa (số liệu lấy từ trạng thái hiện tại)
function roseJourneySays(rs = getRoseState()) {
  const says = [];
  const nx = rs.nextMilestone;
  if (nx && rs.nextLeft > 0) says.push(`Còn ${rs.nextLeft} ngày nữa là tới "${nx.name}" nè ♥`);
  if (rs.currentStreak >= 3 && rs.currentStreak >= rs.longestStreak) says.push(`Đang ở đỉnh kỷ lục ${rs.currentStreak} ngày, giữ lửa nha 🔥`);
  else if (rs.longestStreak >= 2) says.push(`Kỷ lục của hai đứa là ${rs.longestStreak} ngày đó!`);
  if (rs.totalDays >= 2) says.push(`Hai đứa đã cùng chăm bé ${rs.totalDays} ngày rồi ♥`);
  says.push(`Bé đang ở ${rs.chapter.roman}: ${rs.chapter.name} ✦`);
  if (rs.married) {
    const n = diffDaysIso(rs.wd, rs.today);
    if (n > 0) says.push(`Về chung nhà được ${n} ngày rồi, bé vui ghê ♥`);
  } else if (rs.wd) {
    const n = diffDaysIso(rs.today, rs.wd);
    if (n > 0) says.push(`Còn ${n} ngày nữa là hai đứa cưới rồi!`);
  }
  says.push(`Bé quen hai đứa từ ngày ${dmy(parseDate(rs.startDay))} đó ♥`);
  return says;
}

function homeQaCardHtml(now = new Date()) {
  const qa = getTodayQaState(now);
  const allHist = getAllQaHistory(now);
  const unlockedCount = allHist.filter(x => x.status === 'both').length;
  const isGroom = getRole() === 'chong';
  const partnerLbl = isGroom ? 'Vợ' : 'Chồng';

  let badge = '';
  let body = '';
  let cta = 'Trả lời ›';
  let cardCls = '';

  if (qa.status === 'both') {
    badge = `<span class="qa-pill ok">Đã mở</span>`;
    cardCls = 'is-open';
    body = `<div class="qa-mini-pair">
      <div class="qa-mini-a"><b>Cô dâu:</b> ${esc(qa.voAns.text)}</div>
      <div class="qa-mini-a"><b>Chú rể:</b> ${esc(qa.chongAns.text)}</div>
    </div>`;
    cta = 'Xem ›';
  } else if (qa.status === 'partner') {
    badge = `<span class="qa-pill hot">${partnerLbl} đã trả lời</span>`;
    cardCls = 'is-hot';
    body = `<div class="qa-teaser-lock">${icon('lock', 'i xs')}<span>Trả lời để cùng mở khóa</span></div>`;
    cta = 'Mở khóa ›';
  } else if (qa.status === 'mine') {
    badge = `<span class="qa-pill wait">Chờ ${partnerLbl.toLowerCase()}</span>`;
    body = `<div class="qa-mini-self">${esc(qa.myAns.text)}</div>`;
    cta = 'Sửa ›';
  }

  return `<h2 class="hm-sec hm-in" style="--d:95ms;cursor:pointer" data-go="kyniem|msub|Hỏi đáp">${tile('heart')} Câu hỏi hôm nay <span class="go">${unlockedCount ? `Sổ hỏi đáp (${unlockedCount})` : 'Sổ hỏi đáp'} ›</span></h2>
  <div class="hm-card qa-home-card ${cardCls} hm-in" style="--d:105ms" data-qa-open="${esc(qa.key)}">
    <div class="qa-h-top">
      <span class="qa-theme">${esc(qa.q.theme)}</span>
      ${badge}
    </div>
    <div class="qa-h-q">${esc(qa.q.text)}</div>
    ${body}
    <div class="qa-h-ft">
      <span class="qa-h-date">${shortDm(qa.key)}</span>
      <span class="qa-h-cta">${cta}</span>
    </div>
  </div>`;
}

// ===== 7. SÂN KHẤU DIORAMA BÉ HOA HỒNG, HOẠT CẢNH CHĂM BÉ & HÀNH TRÌNH TRƯỞNG THÀNH =====
let roseLastSay = '';
let roseLastFx = '';
let roseWardrobeOpen = false;
let roseDioramaRaf = 0;
let roseFxCtl = null; // canvas đang chạy + khóa cảnh + hàm phát hoạt cảnh

function stopRoseDioramaFx() {
  roseFxCtl = null;
  if (roseDioramaRaf) {
    cancelAnimationFrame(roseDioramaRaf);
    roseDioramaRaf = 0;
  }
}

// Mạch "Ngôi nhà nhỏ lớn dần": 16 bậc hình ảnh & ánh sáng nhiều lớp theo từng mốc
function roseSceneHtml(sceneId, sceneLv = 1) {
  const sc = ROSE_SCENES.find(s => s.id === sceneId) || ROSE_SCENES[0];
  const st = roseSceneStage(sc.id, sceneLv);
  return `<div class="rs-sc-img sc-${esc(sc.id)} lv-${sceneLv}" style="background-image:url(${IMG(st.img)})" aria-hidden="true"></div>
    <div class="rs-sc-light" aria-hidden="true"></div>
    <div class="rs-sc-rays" aria-hidden="true"></div>`;
}
// Ảnh nhỏ dùng cho hoạt cảnh (kẹo, mặt trời): nạp một lần rồi tái dùng
const roseFxSprites = {};
function roseFxSprite(name) {
  if (!roseFxSprites[name]) {
    const img = new Image();
    img.src = IMG(name);
    roseFxSprites[name] = img;
  }
  return roseFxSprites[name];
}
// Đốm sáng lấp lánh: lõi sáng + quầng mềm + 2 tia chéo, vẽ sẵn 1 lần cho mỗi màu
const roseGlowSprites = {};
function roseGlowSprite(col) {
  if (roseGlowSprites[col]) return roseGlowSprites[col];
  const S = 64, c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d'), m = S / 2;
  const [r, gg, b] = [1, 3, 5].map(i => parseInt(col.slice(i, i + 2), 16));
  const halo = g.createRadialGradient(m, m, 0, m, m, m);
  halo.addColorStop(0, 'rgba(255,255,255,1)');
  halo.addColorStop(0.12, `rgba(${r},${gg},${b},.85)`);
  halo.addColorStop(0.4, `rgba(${r},${gg},${b},.18)`);
  halo.addColorStop(1, `rgba(${r},${gg},${b},0)`);
  g.fillStyle = halo; g.fillRect(0, 0, S, S);
  g.globalCompositeOperation = 'lighter';
  for (const [len, th] of [[m, 1.6], [m * 0.55, 1.1]]) {
    g.save(); g.translate(m, m); if (th < 1.5) g.rotate(Math.PI / 4);
    for (let i = 0; i < 2; i++) {
      const fl = g.createLinearGradient(-len, 0, len, 0);
      fl.addColorStop(0, 'rgba(255,255,255,0)'); fl.addColorStop(0.5, 'rgba(255,252,236,.95)'); fl.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = fl; g.beginPath(); g.ellipse(0, 0, len, th, 0, 0, Math.PI * 2); g.fill();
      g.rotate(Math.PI / 2);
    }
    g.restore();
  }
  return (roseGlowSprites[col] = c);
}
const rsClamp = u => Math.max(0, Math.min(1, u));
const rsEaseOut = u => 1 - Math.pow(1 - u, 3);

// Canvas hiệu ứng sống động: thời tiết nâng cấp theo từng chương/mốc + hoạt cảnh tương tác trực tiếp (Tưới nước / Bón nắng / Cho kẹo)
function startRoseDioramaFx(cv, sceneId, actionFx = '', sceneLv = 1) {
  stopRoseDioramaFx();
  if (!cv || prefersReduced()) return;
  const ctx = cv.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = cv.clientWidth || 340;
  const h = cv.clientHeight || 260;
  cv.width = Math.round(w * dpr);
  cv.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Step 1: lấy vị trí thật của Bé Hoa Hồng trên sân khấu để hoạt cảnh & hạt nền luôn đúng chỗ, không phụ thuộc bố cục
  const host = cv.parentElement;
  const hr = host.getBoundingClientRect();
  const mr = host.querySelector('.rs-mascot-hero')?.getBoundingClientRect();
  const mw = mr ? mr.width : 128;
  const mh = mr ? mr.height : 128;
  const cx = mr ? mr.left - hr.left + mw / 2 : w / 2;
  const cy = mr ? mr.top - hr.top + mh / 2 : h / 2;
  const mouthX = cx, mouthY = cy + mh * 0.06;
  const onFace = (x, y) => Math.abs(x - cx) < mw * 0.5 && Math.abs(y - cy) < mh * 0.42;

  // Step 2: 16 bậc hiệu ứng khí quyển sống động theo từng không gian & cấp nâng cấp (sceneLv)
  const amb = [];
  const U = Math.max(0.9, Math.min(1.8, w / 380));  // cỡ hạt theo bề rộng sân khấu (điện thoại ~380px)
  const sprPetal = roseFxSprite('fx/petals');      // atlas 4x3 ô 128px: 6 màu x 2 dáng
  const sprFly = roseFxSprite('fx/butterfly');     // 3 cánh phải (3 màu) + 1 thân
  const placeSpark = p => {
    for (let i = 0; i < 8; i++) {
      p.x = 16 + Math.random() * (w - 32); p.y = 14 + Math.random() * (h * 0.8);
      if (!onFace(p.x, p.y)) break;
    }
  };
  const addMotes = (n, col) => {
    for (let i = 0; i < n; i++) {
      amb.push({ k: 'mote', x: Math.random() * w, y: Math.random() * h, r: 1.4 + Math.random() * 2.4, vx: (Math.random() - .5) * 0.24, vy: -0.14 - Math.random() * 0.26, ph: Math.random() * 6.28, col });
    }
  };
  const addSparks = (n, col = '#f3cc78') => {
    for (let i = 0; i < n; i++) {
      const p = { k: 'spark', s: (14 + Math.random() * 14) * U, life: Math.random(), dur: 1.6 + Math.random() * 1.8, rot: Math.random() * 6.28, col };
      placeSpark(p); amb.push(p);
    }
  };
  // Cánh hoa 3 lớp sâu: xa (nhỏ, mờ, chậm) · giữa · gần (to, nhanh, hiếm)
  const addPetals = (n, cols) => {
    for (let i = 0; i < n; i++) {
      const z = i % 9 === 8 ? 1.7 : i % 3 === 0 ? 0.6 : 1;
      amb.push({ k: 'petal', z, x: Math.random() * w, y: Math.random() * h, s: (12 + Math.random() * 6) * z * U, vx: 0.1 + Math.random() * 0.25, vy: (0.35 + Math.random() * 0.35) * (0.6 + 0.4 * z), rot: Math.random() * 6.28, vr: (Math.random() - .5) * 0.03, ph: Math.random() * 6.28, fs: 1.2 + Math.random() * 1.6, cell: cols[i % cols.length] * 2 + (i % 2), ground: h * (0.84 + Math.random() * 0.12), land: 0 });
    }
  };
  const addHearts = (n, col) => {
    for (let i = 0; i < n; i++) {
      amb.push({ k: 'goldheart', x: 28 + Math.random() * (w - 56), y: h * (0.25 + Math.random() * 0.65), vy: -0.26 - Math.random() * 0.3, s: 5.5 + Math.random() * 4.5, ph: Math.random() * 6.28, c: col });
    }
  };
  const addBokeh = (n, col) => {
    for (let i = 0; i < n; i++) {
      amb.push({ k: 'bokeh', x: 18 + Math.random() * (w - 36), y: 18 + Math.random() * (h * 0.72), r: 7 + Math.random() * 13, vx: (Math.random() - .5) * 0.14, vy: -0.06 - Math.random() * 0.12, ph: Math.random() * 6.28, col });
    }
  };
  const addSteam = n => {
    for (let i = 0; i < n; i++) {
      const leftSide = i % 2 === 0;
      amb.push({ k: 'steam', x: leftSide ? w * (0.14 + Math.random() * 0.14) : w * (0.72 + Math.random() * 0.14), y: h * (0.58 + Math.random() * 0.22), vy: -0.22 - Math.random() * 0.18, r: 6 + Math.random() * 7, ph: Math.random() * 6.28 });
    }
  };
  const addFireflies = n => {
    for (let i = 0; i < n; i++) {
      amb.push({ k: 'firefly', x: Math.random() * w, y: 20 + Math.random() * (h - 44), r: 2 + Math.random() * 2.8, vx: (Math.random() - .5) * 0.38, vy: -0.12 - Math.random() * 0.24, ph: Math.random() * 6.28, sp: 0.036 + Math.random() * 0.034 });
    }
  };
  // Bướm bay theo điểm đến ngẫu nhiên, thỉnh thoảng đậu lên đầu bé / bụi hoa hai bên
  const perches = [[cx - mw * 0.2, cy - mh * 0.44], [cx + mw * 0.22, cy - mh * 0.42], [w * 0.08, h * 0.6], [w * 0.92, h * 0.58]];
  const pickTarget = b => {
    b.perch = Math.random() < 0.3 ? perches[(Math.random() * perches.length) | 0] : null;
    b.tx = b.perch ? b.perch[0] : 24 + Math.random() * (w - 48);
    b.ty = b.perch ? b.perch[1] : h * (0.12 + Math.random() * 0.5);
  };
  const addButterflies = n => {
    for (let i = 0; i < n; i++) {
      const b = { k: 'butterfly', x: w * (0.15 + (i % 3) * 0.33), y: h * (0.22 + (i % 2) * 0.2), vx: 0, vy: 0, ph: i * 2.4, cell: i % 3, sz: (15 + (i % 2) * 3) * U, rest: 0, glide: 0 };
      pickTarget(b); amb.push(b);
    }
  };
  const addGoldConfetti = n => {
    const gcols = ['#f7d274', '#fff0b8', '#f5a9bc', '#e8b95c'];
    for (let i = 0; i < n; i++) {
      amb.push({ k: 'gconf', x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * 0.32, vy: 0.36 + Math.random() * 0.45, w: 3.5 + Math.random() * 3.5, hh: 2 + Math.random() * 2, rot: Math.random() * 6.28, vr: (Math.random() - .5) * 0.08, ph: Math.random() * 6.28, c: gcols[i % gcols.length] });
    }
  };
  // Chỉ số màu trong atlas cánh hoa: 0 hồng phấn · 1 hồng · 2 đỏ nhung · 3 kem · 4 vàng · 5 đào
  const PINK = [0, 1, 3, 0, 5, 2];
  const GOLD_PETAL = [0, 4, 1, 3, 4, 2];

  if (sceneId === 'window') {            // Chương I: 0d (lv1) -> 3d (lv2) -> 5d (lv3)
    addMotes(sceneLv >= 3 ? 28 : sceneLv >= 2 ? 20 : 12, '248,224,158');
    if (sceneLv >= 2) addSparks(sceneLv >= 3 ? 12 : 6, '#f6d27a');
    if (sceneLv >= 3) addBokeh(7, '255,232,170');
  } else if (sceneId === 'balcony') {    // Chương II: 7d (lv1) -> 14d (lv2) -> 21d (lv3)
    addSteam(sceneLv >= 2 ? 6 : 4);
    addMotes(sceneLv >= 3 ? 20 : 12, '255,236,204');
    if (sceneLv >= 2) { addHearts(sceneLv >= 3 ? 8 : 5, '#ee8ca6'); addSparks(sceneLv >= 3 ? 10 : 5, '#f7c288'); }
    if (sceneLv >= 3) { addPetals(10, PINK); addButterflies(2); addBokeh(6, '255,214,196'); }
  } else if (sceneId === 'sunset') {     // Chương III: 30d (lv1) -> 50d (lv2) -> 60d (lv3)
    addMotes(sceneLv >= 2 ? 22 : 14, '252,212,132');
    if (sceneLv >= 2) { addPetals(sceneLv >= 3 ? 16 : 8, PINK); addBokeh(sceneLv >= 3 ? 11 : 6, '255,210,140'); addSparks(sceneLv >= 3 ? 12 : 6); }
    if (sceneLv >= 3) addButterflies(2);
  } else if (sceneId === 'starlight') {  // Chương IV: 75d (lv1) -> 100d (lv2) -> 125d (lv3)
    addMotes(sceneLv >= 2 ? 12 : 16, '255,224,154');
    if (sceneLv >= 2) { addFireflies(sceneLv >= 3 ? 26 : 18); addSparks(sceneLv >= 3 ? 14 : 8, '#ffe094'); }
    if (sceneLv >= 3) { addPetals(14, PINK); addBokeh(10, '255,214,146'); }
  } else if (sceneId === 'arch') {       // Chương V: 150d (lv1) -> 200d (lv2) -> 275d (lv3) -> 365d (lv4)
    addPetals(sceneLv >= 4 ? 26 : sceneLv >= 3 ? 20 : sceneLv >= 2 ? 15 : 10, sceneLv >= 4 ? GOLD_PETAL : PINK);
    addSparks(sceneLv >= 4 ? 24 : sceneLv >= 3 ? 16 : sceneLv >= 2 ? 11 : 7, sceneLv >= 4 ? '#ffe28a' : '#f2c872');
    if (sceneLv >= 2) addBokeh(sceneLv >= 4 ? 12 : 7, sceneLv >= 4 ? '255,226,144' : '255,228,184');
    if (sceneLv >= 3) addButterflies(sceneLv >= 4 ? 3 : 2); // ảnh nền Cổng hoa đã có bồ câu 3D nên không vẽ thêm
    if (sceneLv >= 4) { addHearts(9, '#e9be66'); addGoldConfetti(16); }
  } else if (sceneId === 'home') {       // Chương VI Tổ Ấm: 366d (lv1) -> 372d (lv2) -> 465d (lv3) -> 547d (lv4) -> 730d (lv5)
    if (sceneLv === 1) {
      addMotes(14, '255,236,196');
      addSparks(6, '#f6d27a');
    } else if (sceneLv === 2) {
      addSteam(5);
      addBokeh(7, '255,214,148');
      addSparks(10, '#ffe094');
    } else if (sceneLv === 3) {
      addMotes(18, '255,232,188');
      addPetals(8, PINK);
      addSparks(12, '#f7d274');
      addBokeh(6, '255,228,184');
    } else if (sceneLv === 4) {
      addMotes(24, '255,224,148');
      addPetals(12, PINK);
      addSparks(16, '#ffe28a');
      addBokeh(10, '255,224,144');
    } else {
      addPetals(24, GOLD_PETAL);
      addSparks(22, '#ffe28a');
      addBokeh(12, '255,226,144');
      addHearts(9, '#e9be66');
      addGoldConfetti(16);
    }
  }
  const sprCandy = roseFxSprite('candy');
  const sprSun = roseFxSprite('sun');
  const parts = [];
  let fxStart, act, CANDY_FLIGHTS;
  // Phát hoạt cảnh chăm bé chồng lên canvas đang chạy: hạt nền giữ nguyên, không khởi động lại
  const play = fx => {
    actionFx = fx;
    fxStart = performance.now();
    act = { lastGlint: 0, lastHeart: 0, candyHits: 0, pollenInit: false };
    CANDY_FLIGHTS = [
      { at: 0,   sx: w + 24, sy: h * 0.78 },
      { at: 280, sx: -24,    sy: h * 0.62 },
      { at: 560, sx: w * 0.78, sy: h + 24 },
    ];
  };
  play(actionFx);
  roseFxCtl = { cv, key: `${sceneId}|${sceneLv}`, play };
  const CANDY_FLIGHT_MS = 560;
  const CONFETTI = ['#f7a8bd', '#ffd37a', '#9fd8f2', '#c9b6f2', '#a6e0b4'];

  const drawHeart = (x, y, s, col, a) => {
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a; ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(-s * 0.6, -s * 0.35, -s, s * 0.25, 0, s);
    ctx.bezierCurveTo(s, s * 0.25, s * 0.6, -s * 0.35, 0, s * 0.3);
    ctx.fill(); ctx.restore();
  };
  const drawFourStar = (x, y, s, col, a) => {
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a; ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, -s); ctx.quadraticCurveTo(0, 0, s, 0);
    ctx.quadraticCurveTo(0, 0, 0, s); ctx.quadraticCurveTo(0, 0, -s, 0);
    ctx.quadraticCurveTo(0, 0, 0, -s);
    ctx.fill(); ctx.restore();
  };
  const addBurst = (x, y) => {
    for (let i = 0; i < 9; i++) {
      parts.push({ k: 'heart', x, y, vx: (Math.random() - .5) * 3.2, vy: -1.4 - Math.random() * 2.2, g: 0.022, s: 7 + Math.random() * 8, c: i % 3 === 0 ? '#be2646' : i % 3 === 1 ? '#e8627f' : '#f5a3b8', life: 1, decay: 0.011 + Math.random() * 0.006, sway: Math.random() * 6.28 });
    }
    for (let i = 0; i < 14; i++) {
      parts.push({ k: 'conf', x, y, vx: (Math.random() - .5) * 5.2, vy: -2 - Math.random() * 3, g: 0.11, w: 4 + Math.random() * 3, hh: 2 + Math.random() * 2, rot: Math.random() * 6.28, vr: (Math.random() - .5) * 0.4, c: CONFETTI[i % CONFETTI.length], life: 1, decay: 0.012 + Math.random() * 0.006 });
    }
    parts.push({ k: 'ring', x, y, r: 6, life: 1, decay: 0.028, c: '236,98,130' });
  };

  // Chiếc bình tưới vẽ bằng canvas: thân xanh nhạt, vòi dài, quai cong, đầu sen
  const drawWateringCan = (x, y, tilt, alpha) => {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(tilt); ctx.globalAlpha = alpha;
    const body = ctx.createLinearGradient(0, -14, 0, 14);
    body.addColorStop(0, '#b6e0f4'); body.addColorStop(1, '#6fb8dd');
    ctx.fillStyle = body; ctx.strokeStyle = '#4a93bd'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-15, -12); ctx.lineTo(17, -12); ctx.quadraticCurveTo(21, -12, 21, -8);
    ctx.lineTo(21, 10); ctx.quadraticCurveTo(21, 14, 17, 14); ctx.lineTo(-15, 14); ctx.quadraticCurveTo(-19, 14, -19, 10);
    ctx.lineTo(-19, -8); ctx.quadraticCurveTo(-19, -12, -15, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#4a93bd'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-17, 6); ctx.lineTo(-31, -13); ctx.stroke();
    ctx.fillStyle = '#8fcbe8'; ctx.strokeStyle = '#4a93bd'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.ellipse(-32, -14, 3.4, 6.2, 0.7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(18, -9); ctx.bezierCurveTo(36, -22, 38, 10, 20, 9); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(-8, -6, 8, 2.6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };

  let last = performance.now();
  let gust = 0, nextGust = last + 4000 + Math.random() * 4000;
  const tick = now => {
    if (!cv.isConnected || $('#sheet')?.hidden) { stopRoseDioramaFx(); return; }
    const k = Math.min(2.5, (now - last) / 16.67);
    last = now;
    ctx.clearRect(0, 0, w, h);
    const t = now * 0.001;
    const el = Math.max(0, now - fxStart);
    // Gió nền đổi chậm + thỉnh thoảng một cơn gió giật cuốn cánh hoa
    if (now > nextGust) { gust = 1.4; nextGust = now + 6000 + Math.random() * 6000; }
    gust *= Math.pow(0.985, k);
    const wind = 0.15 * Math.sin(t * 0.27) + gust;

    // Step 3: hạt thời tiết nền
    for (const p of amb) {
      if (p.k === 'mote') {
        p.x += p.vx + Math.sin(t + p.ph) * 0.12; p.y += p.vy;
        if (p.y < -6) { p.y = h + 6; p.x = Math.random() * w; }
        ctx.fillStyle = `rgba(${p.col || '246,216,154'},${(0.28 + 0.34 * Math.sin(t * 1.6 + p.ph)).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      } else if (p.k === 'petal') {
        let la = 1;
        if (p.land) {
          // Cánh đã đáp đất: nằm yên rồi mờ dần, sau đó rơi lại từ trên
          la = 1 - (now - p.land) / 2600;
          if (la <= 0) { p.land = 0; p.y = -16; p.x = -w * 0.15 + Math.random() * w * 1.1; }
        } else {
          p.x += (p.vx + wind * p.z + Math.sin(t * 1.1 + p.ph) * 0.5) * k;
          p.y += Math.max(0.12, p.vy - gust * 0.25) * k;
          p.rot += (p.vr + gust * 0.03 * Math.sign(p.vr)) * k;
          // ~1/3 cánh lớp giữa đáp xuống đất
          if (p.z === 1 && p.y > p.ground && p.ph < 2.2) { p.land = now; p.flat = Math.max(0.35, Math.abs(Math.cos(t * p.fs + p.ph))); }
          if (p.y > h + 20 || p.x > w + 24) { p.y = -16; p.x = -w * 0.15 + Math.random() * w * 1.1; p.ph = Math.random() * 6.28; }
        }
        if (sprPetal.complete && sprPetal.naturalWidth) {
          const flip = p.land ? p.flat : Math.cos(t * p.fs + p.ph);   // lật 3D quanh trục dọc
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.scale(Math.max(0.08, Math.abs(flip)), 1);
          ctx.globalAlpha = (p.z < 1 ? 0.55 : p.z > 1 ? 0.85 : 0.95) * (flip < 0 ? 0.82 : 1) * Math.min(1, la * 1.5);
          ctx.drawImage(sprPetal, (p.cell % 4) * 128, (p.cell >> 2) * 128, 128, 128, -p.s / 2, -p.s / 2, p.s, p.s);
          ctx.restore();
        }
      } else if (p.k === 'firefly') {
        p.x += p.vx + Math.sin(t * 1.2 + p.ph) * 0.3; p.y += p.vy;
        if (p.y < 14) { p.y = h - 18; p.x = Math.random() * w; }
        if (p.x < 6) p.x = w - 6;
        if (p.x > w - 6) p.x = 6;
        const glow = 0.35 + 0.6 * (0.5 + 0.5 * Math.sin(now * p.sp * 0.05 + p.ph));
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.8);
        g.addColorStop(0, `rgba(255,244,196,${glow.toFixed(2)})`);
        g.addColorStop(1, 'rgba(255,212,132,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3.8, 0, Math.PI * 2); ctx.fill();
      } else if (p.k === 'spark') {
        // Vòng đời: hiện - lóe - tắt rồi sang chỗ khác (tránh mặt bé), cộng sáng 'lighter' để thật sự phát sáng
        p.life += k * 0.01667 / p.dur;
        if (p.life >= 1) { p.life = 0; p.rot = Math.random() * 6.28; placeSpark(p); }
        const pulse = Math.sin(Math.PI * p.life);
        const sz = p.s * (0.45 + 0.55 * pulse);
        ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = pulse * pulse * 0.9;
        ctx.translate(p.x, p.y); ctx.rotate(p.rot + p.life * 0.7);
        ctx.drawImage(roseGlowSprite(p.col), -sz / 2, -sz / 2, sz, sz);
        ctx.restore();
      } else if (p.k === 'bokeh') {
        p.x += (p.vx + Math.sin(t * 0.6 + p.ph) * 0.12) * k; p.y += p.vy * k;
        if (p.y < -p.r) { p.y = h * 0.78; p.x = 18 + Math.random() * (w - 36); }
        const ba = 0.26 + 0.14 * Math.sin(t * 1.4 + p.ph);
        const bg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        bg.addColorStop(0, `rgba(${p.col},${(ba * 1.25).toFixed(2)})`);
        bg.addColorStop(0.6, `rgba(${p.col},${(ba * 0.5).toFixed(2)})`);
        bg.addColorStop(1, `rgba(${p.col},0)`);
        ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      } else if (p.k === 'steam') {
        p.y += p.vy * k; p.x += Math.sin(t * 1.6 + p.ph) * 0.25 * k;
        if (p.y < h * 0.34) { p.y = h * 0.74; }
        const prog = rsClamp((h * 0.74 - p.y) / (h * 0.4));
        const sa = Math.sin(prog * Math.PI) * 0.24;
        const sg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * (1 + prog * 0.8));
        sg.addColorStop(0, `rgba(255,253,248,${sa.toFixed(2)})`);
        sg.addColorStop(1, 'rgba(255,253,248,0)');
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (1 + prog * 0.8), 0, Math.PI * 2); ctx.fill();
      } else if (p.k === 'gconf') {
        p.x += (p.vx + Math.sin(t * 2 + p.ph) * 0.35) * k; p.y += p.vy * k; p.rot += p.vr * k;
        if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, 0.4 + 0.6 * Math.abs(Math.sin(t * 4 + p.ph)));
        ctx.globalAlpha = 0.82; ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.hh / 2, p.w, p.hh); ctx.restore();
      } else if (p.k === 'butterfly') {
        let open;
        if (p.rest > 0) {
          // Đang đậu: khép mở cánh chậm rãi, hết giờ thì bay đi chỗ khác
          p.rest -= 16.67 * k;
          open = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 2.4 + p.ph));
          if (p.rest <= 0) { p.perch = null; p.tx = 24 + Math.random() * (w - 48); p.ty = h * (0.1 + Math.random() * 0.4); }
        } else {
          const dx = p.tx - p.x, dy = p.ty - p.y, d = Math.hypot(dx, dy) || 1;
          const sp = p.perch && d < 40 ? 0.5 : 1.1;            // chậm lại khi sắp đậu
          p.vx += (dx / d * sp - p.vx) * 0.035 * k;
          p.vy += (dy / d * sp - p.vy) * 0.035 * k + Math.sin(t * 5 + p.ph) * 0.06 * k;
          p.x += p.vx * k; p.y += p.vy * k;
          if (d < 6) {
            if (p.perch) { p.rest = 2000 + Math.random() * 2500; p.vx = p.vy = 0; } else pickTarget(p);
          }
          if (p.glide > 0) p.glide -= 16.67 * k;
          else if (Math.random() < 0.004 * k) p.glide = 380;
          p.fp = (p.fp || 0) + 0.42 * k;                        // đập xuống nhanh, nâng lên chậm
          open = p.glide > 0 ? 0.92 : 0.12 + 0.88 * (0.5 + 0.5 * Math.sin(p.fp + 0.7 * Math.sin(p.fp)));
        }
        if (sprFly.complete && sprFly.naturalWidth) {
          const W = p.sz * 1.6;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(Math.max(-0.45, Math.min(0.45, p.vx * 0.35)));
          for (const side of [1, -1]) {
            ctx.save(); ctx.scale(side * open, 1);
            ctx.drawImage(sprFly, p.cell * 128, 0, 128, 128, -0.04 * W, -0.5 * W, W, W);
            ctx.restore();
          }
          const B = W * 0.8;
          ctx.drawImage(sprFly, 384, 0, 128, 128, -B / 2, -B * 0.56, B, B);
          ctx.restore();
        }
      } else if (p.k === 'meteor') {
        if (p.life <= 0) {
          p.wait -= 16.67 * k;
          if (p.wait <= 0) { p.x = w * (0.45 + Math.random() * 0.5); p.y = 14 + Math.random() * 44; p.life = 1; }
        } else {
          p.x += p.vx * k; p.y += p.vy * k; p.life -= 0.022 * k;
          const mg = ctx.createLinearGradient(p.x, p.y, p.x - p.vx * 8, p.y - p.vy * 8);
          mg.addColorStop(0, `rgba(255,248,220,${(p.life * 0.9).toFixed(2)})`);
          mg.addColorStop(1, 'rgba(255,248,220,0)');
          ctx.strokeStyle = mg; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 8, p.y - p.vy * 8); ctx.stroke();
          if (p.life <= 0) p.wait = 2400 + Math.random() * 2600;
        }
      } else if (p.k === 'goldheart') {
        p.y += p.vy * k; p.x += Math.sin(t * 1.4 + p.ph) * 0.28 * k;
        if (p.y < -12) { p.y = h + 8; p.x = 32 + Math.random() * (w - 64); }
        drawHeart(p.x, p.y, p.s, p.c || '#e9be66', 0.42 + 0.32 * Math.sin(t * 2 + p.ph));
      }
    }

    // Step 4: hoạt cảnh chăm bé
    if (actionFx === 'water' && el < 2500) {
      // Bình tưới trượt vào từ góc phải, nghiêng đổ nước lên đầu bé rồi rút đi
      const into = rsEaseOut(rsClamp(el / 420));
      const outo = rsEaseOut(rsClamp((el - 1850) / 420));
      const pos = into * (1 - outo);
      const canX = cx + mw * 0.7 + (1 - pos) * 80;
      const canY = cy - mh * 0.78 - (1 - pos) * 40;
      const tilt = -0.72 * rsEaseOut(rsClamp((el - 260) / 380)) * (1 - outo);
      drawWateringCan(canX, canY, tilt, pos);

      const tipX = canX + (-32 * Math.cos(tilt) - (-14) * Math.sin(tilt));
      const tipY = canY + (-32 * Math.sin(tilt) + (-14) * Math.cos(tilt));
      if (el > 560 && el < 1850) {
        for (let i = 0; i < 3; i++) {
          parts.push({ k: 'drop', x: tipX + (Math.random() - .5) * 4, y: tipY + (Math.random() - .5) * 3, vx: -0.9 - Math.random() * 1.1, vy: 0.2 + Math.random() * 0.6, g: 0.2, r: 1.8 + Math.random() * 1.6, life: 1 });
        }
      }
      if (el > 900 && el < 2200 && now - act.lastGlint > 110) {
        act.lastGlint = now;
        parts.push({ k: 'glint', x: cx + (Math.random() - .5) * mw * 0.62, y: cy + (Math.random() - .5) * mh * 0.7, s: 3 + Math.random() * 3.4, life: 1, decay: 0.026 });
      }
      if (el > 1500) {
        // Cầu vồng mảnh hiện nhẹ sau khi tưới xong
        const ra = Math.sin(rsClamp((el - 1500) / 1000) * Math.PI) * 0.36;
        const cols = ['#f08a8a', '#f6b87a', '#f3de86', '#9fd49a', '#8ec8ea', '#b4a4e8'];
        ctx.save(); ctx.lineWidth = 2.4; ctx.globalAlpha = ra;
        cols.forEach((c, i) => { ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(cx, cy + mh * 0.42, mw * 0.78 + i * 2.6, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke(); });
        ctx.restore();
      }
    } else if (actionFx === 'sun' && el < 2900) {
      const env = Math.min(rsClamp(el / 520), rsClamp((2900 - el) / 800));
      const ox = Math.max(cx - mw * 0.95, 34);
      const oy = Math.max(cy - mh * 0.98, 34);
      // Lóe sáng mềm từ góc trên bên trái
      const core = ctx.createRadialGradient(ox, oy, 0, ox, oy, 150);
      core.addColorStop(0, `rgba(255,243,196,${(0.78 * env).toFixed(2)})`);
      core.addColorStop(1, 'rgba(255,230,160,0)');
      ctx.fillStyle = core; ctx.beginPath(); ctx.arc(ox, oy, 150, 0, Math.PI * 2); ctx.fill();
      // Tia nắng xoay chậm
      ctx.save(); ctx.translate(ox, oy); ctx.rotate(0.5 + el * 0.00045);
      for (let i = 0; i < 9; i++) {
        ctx.save(); ctx.rotate((i / 9) * Math.PI * 2);
        const rg = ctx.createLinearGradient(0, 0, 0, 330);
        rg.addColorStop(0, `rgba(255,228,150,${(0.3 * env).toFixed(2)})`);
        rg.addColorStop(1, 'rgba(255,228,150,0)');
        ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5, 0); ctx.lineTo(26, 330); ctx.lineTo(-26, 330); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
      // Mặt trời nhỏ xoay nhẹ
      if (sprSun?.complete && sprSun.naturalWidth) {
        const sc = 0.6 + 0.4 * rsEaseOut(rsClamp(el / 480));
        ctx.save(); ctx.translate(ox, oy); ctx.rotate(el * 0.0012); ctx.globalAlpha = env;
        ctx.drawImage(sprSun, -24 * sc, -24 * sc, 48 * sc, 48 * sc);
        ctx.restore();
      }
      // Quầng ấm quanh bé
      const bloom = ctx.createRadialGradient(cx, cy, 0, cx, cy, mw * 0.9);
      bloom.addColorStop(0, `rgba(255,226,150,${((0.3 + 0.1 * Math.sin(t * 6)) * env).toFixed(2)})`);
      bloom.addColorStop(1, 'rgba(255,226,150,0)');
      ctx.fillStyle = bloom; ctx.beginPath(); ctx.arc(cx, cy, mw * 0.9, 0, Math.PI * 2); ctx.fill();
      // Phấn nắng bay lên quanh bé
      if (!act.pollenInit) {
        act.pollenInit = true;
        for (let i = 0; i < 30; i++) {
          parts.push({ k: 'pollen', x: cx + (Math.random() - .5) * mw * 1.1, y: cy + mh * (0.1 + Math.random() * 0.5), vy: -(0.3 + Math.random() * 0.7), r: 1.4 + Math.random() * 2.2, ph: Math.random() * 6.28, star: i % 4 === 0, life: 1, decay: 0.004 + Math.random() * 0.003, delay: Math.random() * 700 });
        }
      }
    } else if (actionFx === 'candy' && el < 2600) {
      CANDY_FLIGHTS.forEach((f, i) => {
        const e = el - f.at;
        if (e < 0 || !sprCandy?.complete || !sprCandy.naturalWidth) return;
        if (e <= CANDY_FLIGHT_MS) {
          const u = e / CANDY_FLIGHT_MS;
          const ease = u * u * (3 - 2 * u);
          const x = f.sx + (mouthX - f.sx) * ease;
          const y = f.sy + (mouthY - f.sy) * ease - Math.sin(u * Math.PI) * 74;
          const s = 30 - 12 * u;
          ctx.save(); ctx.translate(x, y); ctx.rotate(u * 7.5 + i);
          ctx.drawImage(sprCandy, -s / 2, -s / 2, s, s); ctx.restore();
        } else if (!f.hit) {
          f.hit = true;
          act.candyHits++;
          addBurst(mouthX, mouthY - mh * 0.05);
        }
      });
      if (act.candyHits > 0 && el < 2100 && now - act.lastHeart > 150) {
        act.lastHeart = now;
        parts.push({ k: 'heart', x: cx + (Math.random() - .5) * mw * 0.5, y: cy - mh * 0.2, vx: 0, vy: -0.9 - Math.random() * 0.7, g: 0, s: 6 + Math.random() * 6, c: Math.random() > .5 ? '#e8627f' : '#f5a3b8', life: 1, decay: 0.012, sway: Math.random() * 6.28 });
      }
    }

    // Step 5: cập nhật và vẽ toàn bộ hạt hoạt cảnh
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      if (p.k === 'drop') {
        p.x += p.vx * k; p.y += p.vy * k; p.vy += p.g * k;
        const onMascot = p.y >= cy - mh * 0.2 && Math.abs(p.x - cx) < mw * 0.42;
        if (onMascot) {
          for (let j = 0; j < 3; j++) parts.push({ k: 'splash', x: p.x, y: p.y, vx: (Math.random() - .5) * 2.4, vy: -0.8 - Math.random() * 1.6, g: 0.16, r: 1 + Math.random() * 1.2, life: 1, decay: 0.05 });
          parts.splice(i, 1); continue;
        }
        if (p.y > h + 10 || p.x < -10) { parts.splice(i, 1); continue; }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(Math.atan2(p.vy, p.vx));
        ctx.fillStyle = 'rgba(104,190,240,0.92)';
        ctx.beginPath(); ctx.ellipse(0, 0, p.r * 2.1, p.r, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.beginPath(); ctx.arc(-p.r * 0.6, -p.r * 0.25, p.r * 0.35, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (p.k === 'splash') {
        p.x += p.vx * k; p.y += p.vy * k; p.vy += p.g * k; p.life -= p.decay * k;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        ctx.fillStyle = `rgba(160,218,250,${(0.85 * p.life).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      } else if (p.k === 'glint') {
        p.life -= p.decay * k;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        drawFourStar(p.x, p.y, p.s * (0.5 + 0.5 * Math.sin(p.life * Math.PI)), '#ffffff', Math.min(1, p.life * 1.4) * 0.95);
      } else if (p.k === 'pollen') {
        if (el < p.delay) continue;
        p.y += p.vy * k; p.life -= p.decay * k;
        if (p.life <= 0 || p.y < -8) { parts.splice(i, 1); continue; }
        const px = p.x + Math.sin(t * 2.2 + p.ph) * 8;
        const a = Math.min(1, p.life * 1.6) * 0.9;
        if (p.star) drawFourStar(px, p.y, p.r * 2.1, '#f6c862', a);
        else {
          const g = ctx.createRadialGradient(px, p.y, 0, px, p.y, p.r * 3);
          g.addColorStop(0, `rgba(255,226,140,${a.toFixed(2)})`); g.addColorStop(1, 'rgba(255,210,110,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, p.y, p.r * 3, 0, Math.PI * 2); ctx.fill();
        }
      } else if (p.k === 'heart') {
        p.x += (p.vx + Math.sin(t * 3 + p.sway) * 0.35) * k; p.y += p.vy * k; p.vy += p.g * k; p.life -= p.decay * k;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        drawHeart(p.x, p.y, p.s * (0.75 + 0.25 * p.life), p.c, Math.min(1, p.life * 1.5));
      } else if (p.k === 'conf') {
        p.x += p.vx * k; p.y += p.vy * k; p.vy += p.g * k; p.vx *= 0.985; p.rot += p.vr * k; p.life -= p.decay * k;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = Math.min(1, p.life * 1.6);
        ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.hh / 2, p.w, p.hh); ctx.restore();
      } else if (p.k === 'ring') {
        p.r += 2.8 * k; p.life -= p.decay * k;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        ctx.strokeStyle = `rgba(${p.c},${(0.6 * p.life).toFixed(2)})`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.stroke();
      }
    }

    roseDioramaRaf = requestAnimationFrame(tick);
  };
  roseDioramaRaf = requestAnimationFrame(tick);
}

// Bật lễ ăn mừng / tiến hóa trang trọng (có thể mở lúc vừa chạm mốc HOẶC bấm xem lại trong Timeline)
function celebrateRoseMilestone(ms, rs = getRoseState(), isReplay = false) {
  const bigger = ms.tier >= 4;
  const delayedWedding = ms.letter === 'wedding' && rs.today > rs.wd;
  if (!isReplay) {
    haptic(bigger ? [18, 40, 22, 40, 30] : [12, 30, 16]);
    spawnGateHearts();
    if (bigger) setTimeout(spawnGateHearts, 360);
  } else {
    playSfx('chime');
    spawnGateHearts();
  }

  let extra = '';
  if (ms.evo) {
    const prevCh = ROSE_CHAPTERS.find(c => c.ch === ms.evo - 1);
    const nextCh = ROSE_CHAPTERS.find(c => c.ch === ms.evo);
    if (prevCh && nextCh) {
      extra += `<div class="cel-evo">
        <div class="cel-evo-item old"><img src="${IMG(prevCh.img)}" alt=""><small>${esc(prevCh.name)}</small></div>
        <span class="cel-evo-arr">➜</span>
        <div class="cel-evo-item new ${nextCh.isCouple ? 'wide' : ''}"><img src="${IMG(nextCh.img)}" alt=""><b>${esc(nextCh.name)}</b></div>
      </div>`;
    }
  }
  if (ms.letter === 'wedding') {
    extra += `<div class="cel-wedding-scene"><img src="${IMG('scene/scene5-lv4')}" alt="Lễ đường hoa hồng ngày cưới"><span>Lễ đường Hoàng Kim · ${esc(rs.wd ? dmy(parseDate(rs.wd)) : '')}</span></div>`;
  }
  // Ô phần thưởng dùng icon riêng của mốc: tránh lặp ảnh bé 3 lần khi mốc là mốc lên chương
  extra += `<div class="cel-reward"><img src="${IMG(ms.img)}" alt=""><span><small>${isReplay || delayedWedding ? 'Đã mở khóa' : 'Vừa mở khóa'}</small><b>${esc(ms.reward)}</b></span></div>`;

  const openFn = () => showCelebrate({
    badge: `${ms.lbl} · ${ROSE_CHAPTERS.find(c => c.ch === ms.ch)?.roman || ''}`,
    title: ms.name,
    msg: ms.evo
      ? ROSE_CHAPTERS.find(c => c.ch === ms.evo)?.story || `Bé Hoa Hồng đã bước sang chương mới cùng hai vợ chồng ♥`
      : ms.msg || `${ms.need ?? ms.days} ngày liên tiếp cùng chăm bé ♥`,
    cls: `cel-ms ms-tier-${ms.tier} ${ms.letter ? 'ms-365' : ''} ${ms.evo ? 'is-evo' : ''}`,
    check: false,
    ...(ms.letter ? { actions: `<button type="button" class="btn" data-rose-letter="${ms.days}">Mở lá thư ♥</button>`, closeText: 'Để sau' } : {}),
    // Ảnh bé theo chương của chính mốc này (xem lại mốc cũ không hiện diện mạo đang chọn trong Tủ)
    mascotImg: ROSE_CHAPTERS.find(c => c.ch === ms.ch)?.img || getActiveRoseLook(rs).chapter.img,
    extra,
  });
  if (isReplay) openFn();
  else setTimeout(openFn, 320);
}

// Lá thư niêm phong sáp (mốc 365 khi chưa đặt ngày cưới, ngày cưới, kỷ niệm mỗi năm) bằng Hộp thư mỹ thuật của app
function openRoseLetter(days, rs = getRoseState()) {
  const ms = rs.unlockedMilestones.find(m => m.days === days && m.letter);
  if (!ms) return;
  const wdTxt = rs.wd ? dmy(parseDate(rs.wd)) : '';
  const qaBoth = getAllQaHistory().filter(st => st.status === 'both').length;
  const stats = [
    `Từ ngày ${dmy(parseDate(rs.startDay))}, hai bàn tay đã cùng ghé thăm Bé Hoa Hồng ${rs.totalDays} ngày, chuỗi dài nhất ${rs.longestStreak} ngày.`,
    ...(qaBoth ? [`Hai đứa cũng đã cùng trả lời ${qaBoth} câu hỏi đôi.`] : []),
  ];
  const L = {
    '365': {
      kicker: 'Kỷ vật 365 ngày · Một Năm Trọn Vẹn', title: 'Từ Hạt Mầm Đến Lễ Đường',
      body: ['Tròn 365 ngày hai bàn tay cùng ghé thăm, tưới nước, bón nắng cho Bé Hoa Hồng.',
        'Từ hạt mầm nhỏ bên bậu cửa, nay hai bông hồng đã nắm tay nhau dưới cổng hoa lễ đường.',
        '\nCảm ơn vì đã luôn chọn nhau mỗi ngày. Chúc tổ ấm nhỏ của tụi mình trăm năm hạnh phúc!'],
    },
    wedding: {
      kicker: `Kỷ vật Ngày Cưới · ${wdTxt}`, title: 'Từ Hạt Mầm Đến Lễ Đường',
      body: [...stats, 'Từ hạt mầm nhỏ bên bậu cửa, hôm nay hai bông hồng đã nắm tay nhau dưới cổng hoa lễ đường.',
        '\nChúc mừng ngày cưới! Chúc tổ ấm nhỏ của tụi mình trăm năm hạnh phúc ♥'],
    },
    year: {
      kicker: `Kỷ niệm ${ms.year} năm ngày cưới · ${wdTxt}`, title: `${ms.year} Năm Chung Một Nhà`,
      body: [`Tròn ${ms.year} năm kể từ ngày hai đứa về chung một nhà.`, ...stats,
        '\nCảm ơn vì đã luôn chọn nhau mỗi ngày. Hẹn năm sau mình lại cùng mở thư nhé ♥'],
    },
  }[ms.letter];
  openMailModal({
    kicker: L.kicker,
    title: L.title,
    body: L.body.join('\n'),
    sign: '— Bé Hoa Hồng & Hai Vợ Chồng ♥',
    meta: '',
    sealImg: 'rose',
    sealTone: 'gold',
    celebrate: true,
  });
}

function renderRoseSheetInner(now = new Date()) {
  const rs = getRoseState(now);
  const look = getActiveRoseLook(rs);
  const role = getRole();
  const isGroom = role === 'chong';
  const myEntry = isGroom ? rs.chongEntry : rs.voEntry;
  const partnerEntry = isGroom ? rs.voEntry : rs.chongEntry;
  const myActs = myEntry?.acts || [];
  const partnerActs = partnerEntry?.acts || [];
  const partnerLbl = isGroom ? 'Vợ' : 'Chồng';

  const actIcon = id => { const a = ROSE_ACTIONS.find(x => x.id === id); return a ? `<img class="rs-mini" src="${IMG(a.img)}" alt="">` : ''; };
  const renderPartner = (cls, name, img, entry, done) => {
    const acts = entry?.acts || [];
    return `<div class="rs-who ${cls} ${done ? 'done' : ''}">
      <span class="rs-who-ic">
        <img src="${IMG(img)}" alt="">
        ${done ? `<i class="rs-who-ok">${icon('check', 'i')}</i>` : ''}
      </span>
      <div class="rs-who-info">
        <b>${name}</b>
        <div class="rs-who-acts">${done
          ? `${acts.map(actIcon).join('')}${entry?.at ? `<span class="rs-who-at">${esc(entry.at)}</span>` : ''}`
          : '<em class="rs-who-wait">Đang chờ…</em>'}</div>
      </div>
    </div>`;
  };
  const pairState = rs.todayBoth ? 'both' : (rs.todayVo || rs.todayChong) ? 'half' : 'none';

  const has = days => rs.prog >= days;
  const showWardrobeBtn = look.unlockedChs.length >= 2 || look.unlockedScs.length >= 2;

  const bumpFrom = roseStreakBump('sheet', rs.currentStreak);
  const noteLine = roseLastSay
    || (bumpFrom != null ? `Hai đứa lên chuỗi ${rs.currentStreak} ngày rồi 🔥`
      : rs.restorable ? `Chuỗi ${rs.restorable.prevStreak} ngày đang chờ cứu kịp nè!`
      : rs.todayBoth ? 'Cả hai đã chăm bé hôm nay rồi ♥'
      : partnerActs.length && !myActs.length ? `${partnerLbl} chăm rồi, tới lượt bạn nhé!`
      : myActs.length && !partnerActs.length ? `Chờ ${partnerLbl.toLowerCase()} ghé là lên chuỗi luôn`
      : 'Hôm nay chăm bé chút nha ♥');

  const restoreBanner = rs.restorable ? `<div class="rs-restore ${rs.restorable.canUseNow ? '' : 'empty'}">
    <div class="rs-restore-row">
      <div class="sp">
        <b>Chuỗi ${rs.restorable.prevStreak} ngày lỡ ngày ${shortDm(rs.restorable.missedDay)}</b>
        <small>${rs.restorable.canUseNow
          ? `Còn ${rs.restorable.hoursLeft} giờ · còn ${rs.restoresLeft}/${rs.restoreLimit} lượt tháng này`
          : 'Hết lượt phục hồi tháng này'}</small>
      </div>
      ${rs.restorable.canUseNow
        ? `<button type="button" class="btn sm rs-restore-go" data-rose-restore="${esc(rs.restorable.missedDay)}">Phục hồi</button>`
        : ''}
    </div>
  </div>` : '';

  // Thanh tiến độ tới mốc tiếp theo
  const nextMs = rs.nextMilestone;
  const progPct = rs.nextPct;

  // Tủ kỷ vật: chọn lại bất kỳ hình dáng hoặc khung cảnh nào đã mở khóa
  const wardrobeHtml = (showWardrobeBtn && roseWardrobeOpen) ? `<div class="rs-wardrobe">
    <div class="rs-wd-sec">
      <div class="rs-wd-lbl">Diện mạo Bé Hoa Hồng</div>
      <div class="rs-wd-row">
        <button type="button" class="rs-wd-chip ${look.isAutoCh ? 'on' : ''}" data-rose-pick="ch|auto">Tự động</button>
        ${ROSE_CHAPTERS.map(c => {
          const ok = rs.prog >= c.unlockDays;
          const active = !look.isAutoCh && look.chapter.ch === c.ch;
          return `<button type="button" class="rs-wd-item ${active ? 'on' : ''} ${ok ? '' : 'lock'}" ${ok ? `data-rose-pick="ch|${c.ch}"` : 'disabled'}>
            ${ok ? `<img src="${IMG(c.img)}" alt="">` : `<span class="rs-wd-lk">${icon('lock', 'i xs')}</span>`}
            <span>${ok ? esc(c.roman) : esc(rs.lblOf(c.unlockDays))}</span>
          </button>`;
        }).join('')}
      </div>
    </div>
    <div class="rs-wd-sec">
      <div class="rs-wd-lbl">Khung cảnh Sân khấu</div>
      <div class="rs-wd-row">
        <button type="button" class="rs-wd-chip ${look.isAutoSc ? 'on' : ''}" data-rose-pick="scene|auto">Tự động</button>
        ${ROSE_SCENES.map(sc => {
          const ok = rs.prog >= sc.unlockDays;
          const active = !look.isAutoSc && look.scene.id === sc.id;
          return `<button type="button" class="rs-wd-sc ${active ? 'on' : ''} ${ok ? '' : 'lock'}" ${ok ? `data-rose-pick="scene|${sc.id}"` : 'disabled'}>
            ${ok ? `<i style="background:${sc.swatch}"></i>` : `<span class="rs-wd-lk">${icon('lock', 'i xs')}</span>`}
            <span>${ok ? esc(sc.name) : esc(rs.lblOf(sc.unlockDays))}</span>
          </button>`;
        }).join('')}
      </div>
    </div>
  </div>` : '';

  // Kỷ vật: các lá thư đã mở khóa (ngày cưới, kỷ niệm mỗi năm), thư mới nhất lên đầu
  const KS_LBL = { '365': ['KỶ VẬT 365 NGÀY', 'Lá thư Một Năm Trọn Vẹn'], wedding: ['KỶ VẬT NGÀY CƯỚI', 'Lá thư Ngày Chung Đôi'] };
  const keepsakes = rs.unlockedMilestones.filter(m => m.letter).reverse().map(m => {
    const [k, t] = KS_LBL[m.letter] || [`KỶ NIỆM ${m.year} NĂM`, `Lá thư ${m.name}`];
    return `<button type="button" class="rs-ks ks-letter" data-rose-letter="${m.days}">
      <span class="rs-ks-seal"><img src="${IMG('rose')}" alt=""></span>
      <span class="sp">
        <small>${k}</small>
        <b>${esc(t)}</b>
        <em>Mở lá thư ›</em>
      </span>
    </button>`;
  });
  const weddingMoment = rs.unlockedMilestones.find(m => m.letter === 'wedding');
  if (weddingMoment) keepsakes.unshift(`<button type="button" class="rs-ks ks-wedding-replay" data-rose-replay="${weddingMoment.days}">
    <span class="rs-ks-seal"><img src="${IMG('ring')}" alt=""></span>
    <span class="sp"><small>KHOẢNH KHẮC NGÀY CƯỚI · ${esc(rs.wd ? shortDm(rs.wd) : '')}</small><b>Xem lại lễ đường Hoàng Kim</b><em>Mở lại khoảnh khắc hai bé về chung nhà ›</em></span>
  </button>`);

  // Hành trình câu chuyện 5 Chương (Storybook Timeline)
  const unlockedBonus = ROSE_BONUS_BADGES.filter(b => Boolean(rs.bonusUnlocked[b.id]));
  let shownLockedChapters = 0;
  // Chương đang tiến tới (chương mở cao nhất) luôn mở sẵn; các chương đã qua thu gọn, chạm để xem
  const progressCh = ROSE_CHAPTERS.filter(c => rs.prog >= c.unlockDays).pop()?.ch;
  const timelineHtml = ROSE_CHAPTERS.map(ch => {
    const chUnlocked = rs.prog >= ch.unlockDays;
    if (!chUnlocked) {
      shownLockedChapters++;
      if (shownLockedChapters > 1) return ''; // chỉ úp mở đúng 1 chương kế tiếp để tạo tò mò
    }
    const chMs = rs.milestones.filter(m => m.ch === ch.ch);
    const chLbl = rs.lblOf(ch.unlockDays);
    const isCurrent = look.chapter.ch === ch.ch;
    const stateChip = !chUnlocked
      ? `<span class="rs-ch-chip lock">${/^\d/.test(chLbl) ? `Mở ở ${chLbl}` : esc(chLbl)}</span>`
      : isCurrent ? '<span class="rs-ch-chip now">Đang ở đây</span>' : '<span class="rs-ch-chip done">Đã mở</span>';
    const milestonesHtml = chUnlocked ? `<ol class="rs-ch-ms">${chMs.map(m => {
      const done = rs.prog >= m.days;
      const reached = rs.reachedDates[m.days];
      if (!done) {
        return `<li class="rs-tl-row locked">
          <span class="rs-tl-dot">${icon('lock', 'i xs')}</span>
          <div class="rs-tl-card">
            <div class="rs-tl-top"><span class="rs-tl-days">${esc(m.lbl)}</span></div>
            <b class="rs-tl-name">Phần thưởng bí ẩn</b>
          </div>
        </li>`;
      }
      return `<li class="rs-tl-row ok ms-tier-${m.tier}">
        <span class="rs-tl-dot"><img src="${IMG(m.img)}" alt=""></span>
        <button type="button" class="rs-tl-card" data-rose-replay="${m.days}">
          <div class="rs-tl-top"><span class="rs-tl-days">${esc(m.lbl)}</span>${reached ? `<span class="rs-tl-date">Đạt ${shortDm(reached)}</span>` : ''}</div>
          <b class="rs-tl-name">${esc(m.name)}</b>
        </button>
      </li>`;
    }).join('')}</ol>` : '';
    // Chương đã mở đều đóng/mở được; chương đang tiến tới mở sẵn
    const fold = chUnlocked;
    const tag = fold ? 'details' : 'section';
    return `<${tag} class="rs-ch ${chUnlocked ? 'open' : 'locked'} ${isCurrent ? 'cur' : ''} ${fold ? 'fold' : ''}"${fold && ch.ch === progressCh ? ' open' : ''}>
      <${fold ? 'summary' : 'header'} class="rs-ch-hd">
        <div class="rs-ch-ava ${ch.isCouple ? 'wide' : ''}">
          <img class="${chUnlocked ? '' : 'sil'}" src="${IMG(ch.img)}" alt="">
          ${chUnlocked ? '' : `<span class="rs-ch-lkb">${icon('lock', 'i xs')}</span>`}
        </div>
        <div class="sp">
          <div class="rs-ch-k"><span>${esc(ch.roman)}</span>${stateChip}</div>
          <b class="rs-ch-t">${chUnlocked ? esc(ch.name) : 'Chương bí ẩn'}</b>
          <p class="rs-ch-s">${chUnlocked ? esc(ch.story) : ch.unlockDays > 365 ? 'Mở ra sau ngày cưới.' : 'Chăm bé mỗi ngày để mở chương mới.'}</p>
        </div>
        ${fold ? `<span class="rs-ch-tg">${chMs.length} mốc${icon('next', 'i xs')}</span>` : ''}
      </${fold ? 'summary' : 'header'}>
      ${milestonesHtml}
    </${tag}>`;
  }).join('');

  const hiddenChapters = ROSE_CHAPTERS.filter(c => rs.prog < c.unlockDays).length - 1;
  const actFxCls = roseLastFx ? `act-${roseLastFx}` : '';
  const dioStateCls = rs.restorable ? 'st-broken' : rs.todayBoth ? 'st-both' : (rs.todayVo || rs.todayChong) ? 'st-half' : 'st-none';

  return `<div class="hdl"></div>
    <div class="row" style="margin-bottom:8px">
      <div class="sp">
        <b class="sh-t" style="display:block;line-height:1.2">Bé Hoa Hồng</b>
        <small style="font-size:11.5px;color:var(--mute)">${esc(look.chapter.roman)} · ${esc(look.chapter.name)}</small>
      </div>
      <button type="button" class="ib" data-close aria-label="Đóng">${icon('x')}</button>
    </div>

    ${roseDevHtml(rs)}
    <div class="rs-diorama sc-${esc(look.scene.id)} slv-${look.sceneLv} ch-${look.chapter.ch} ${dioStateCls} ${look.scene.dark ? 'is-dark' : ''} ${has(365) ? 'd365' : ''} ${rs.todayBoth ? 'is-lit' : ''}">
      ${roseSceneHtml(look.scene.id, look.sceneLv)}
      <canvas class="rs-dio-cv" id="roseDioramaCv" aria-hidden="true"></canvas>

      <div class="rs-dio-top">
        <div class="rs-flame-pill tier-${rs.flameTier} ${rs.currentStreak === 0 ? 'is-off' : ''} ${bumpFrom != null ? 'is-bump' : ''}">
          ${FLAME_IMG}
          <span>${roseNumHtml(rs.currentStreak, bumpFrom)} ngày</span>
          ${bumpFrom != null ? `<em class="rs-plus">+${rs.currentStreak - bumpFrom}</em>` : ''}
        </div>
        <div class="rs-dio-tools">
          ${showWardrobeBtn ? `<button type="button" class="rs-wd-btn ${roseWardrobeOpen ? 'on' : ''}" data-rose-wardrobe>${icon('wardrobe', 'i xs')}Tủ</button>` : ''}
        </div>
      </div>

      <div class="rs-say-slot" aria-live="polite">${noteLine ? `<div class="rs-say ${roseLastSay ? '' : 'mute'}" title="${esc(noteLine)}"><span>${esc(noteLine)}</span></div>` : ''}</div>

      <div class="rs-mascot-stage ${actFxCls}">
        ${(look.sceneLv >= 2 || look.chapter.ch >= 2) ? '<span class="rs-halo"></span>' : ''}
        ${roseLastFx === 'full' ? '<span class="rs-full-rays" aria-hidden="true"></span>' : ''}
        <span class="rs-shadow ${look.chapter.isCouple ? 'wide' : ''}"></span>
        <img class="rs-mascot-hero ${look.chapter.isCouple ? 'is-couple' : ''}" data-rose-tap src="${IMG(look.chapter.img)}" alt="${esc(look.chapter.name)}">
        ${roseLastFx === 'full' ? ROSE_ACTIONS.map((a, i) => `<img class="rs-full-ic f${i + 1}" src="${IMG(a.img)}" alt="" aria-hidden="true">`).join('') : ''}
      </div>

      <div class="rs-pair ${pairState}">
        ${renderPartner('bride', rs.married ? 'Vợ' : 'Cô dâu', 'dress', rs.voEntry, rs.todayVo)}
        <span class="rs-pair-link" aria-hidden="true"><img src="${IMG('heart')}" alt=""></span>
        ${renderPartner('groom', rs.married ? 'Chồng' : 'Chú rể', 'suit', rs.chongEntry, rs.todayChong)}
      </div>
    </div>

    ${wardrobeHtml}
    ${restoreBanner}

    <div class="rs-acts">
      ${ROSE_ACTIONS.map(a => {
        const done = myActs.includes(a.id);
        return `<button type="button" class="rs-act ${done ? 'done' : ''}" data-rose-act="${a.id}">
          <img class="rs-act-ic" src="${IMG(a.img)}" alt="">
          <b>${esc(a.label)}</b>
          ${done ? `<i class="rs-act-ok">${icon('check', 'i')}</i>` : ''}
        </button>`;
      }).join('')}
    </div>

    ${keepsakes.length ? `<div class="rs-ks-stack">${keepsakes.join('')}</div>` : ''}

    <div class="rs-box">
      <div class="rs-box-h">
        <b>Hành trình trưởng thành</b>
        <small>${rs.unlockedMilestones.length}/${rs.milestones.length} mốc</small>
      </div>
      ${nextMs ? `<div class="rs-prog">
        <div class="rs-prog-top">
          <span class="rs-prog-ic"><img src="${IMG(nextMs.img)}" alt=""></span>
          <div class="sp">
            <small class="rs-prog-k">Mốc tiếp theo · ${esc(nextMs.lbl)}</small>
            <b class="rs-prog-n">${esc(nextMs.name)}</b>
          </div>
          <span class="rs-prog-left"><b>${rs.nextLeft}</b> ngày nữa</span>
        </div>
        <div class="rs-prog-bar"><i style="width:${progPct}%"></i></div>
      </div>` : `<div class="rs-prog done">
        <div class="rs-prog-top">
          <span class="rs-prog-ic"><img src="${IMG(rs.chapter.ch >= 6 ? 'mascot/stage6' : 'mascot/stage5')}" alt=""></span>
          <div class="sp">
            <small class="rs-prog-k">Đã đi hết hành trình</small>
            <b class="rs-prog-n">Một Năm Trọn Vẹn</b>
          </div>
          <span class="rs-prog-left"><b>${rs.longestStreak}</b> ngày</span>
        </div>
        <div class="rs-prog-bar"><i style="width:100%"></i></div>
      </div>`}

      <div class="rs-timeline">${timelineHtml}</div>
      ${hiddenChapters > 0 ? `<div class="rs-ms-more">+ ${hiddenChapters} chương truyện bí ẩn phía trước</div>` : ''}
      ${unlockedBonus.length ? `<div class="rs-bonus-row">
        ${unlockedBonus.map(b => `<div class="rs-bonus ok">
          <img class="rs-ms-ic" src="${IMG(b.img)}" alt="">
          <div><b>${esc(b.name)}</b><small>${esc(b.desc)}</small></div>
        </div>`).join('')}
      </div>` : ''}
    </div>`;
}

function mountRoseDioramaFx(actionFx = '') {
  const rs = getRoseState();
  const look = getActiveRoseLook(rs);
  const host = $('#roseSheetBody');
  if (host) {
    host.className = `rs-wrap ch-${look.chapter.ch}`;
  }
  // Lên chuỗi: tia lửa vàng bung từ viên số đúng lúc số cuộn lên
  const bump = host?.querySelector('.rs-flame-pill.is-bump');
  if (bump) setTimeout(() => {
    if (!bump.isConnected) return;
    const r = bump.getBoundingClientRect();
    spawnSparkBurst(r.left + r.width / 2, r.top + r.height / 2, 'gold');
    haptic([10, 30, 14]);
    if (!actionFx) playSfx('chime'); // chăm bé đã có tiếng chime riêng
  }, 420);
  const cv = $('#roseDioramaCv');
  if (!cv) return;
  if (roseFxCtl && roseDioramaRaf && roseFxCtl.cv === cv && roseFxCtl.key === `${look.scene.id}|${look.sceneLv}`) {
    if (actionFx) roseFxCtl.play(actionFx);
  } else startRoseDioramaFx(cv, look.scene.id, actionFx, look.sceneLv);
}

// Cập nhật sân khấu tại chỗ: phần nào không đổi (ảnh nền, tia nắng, canvas, quầng sáng) giữ nguyên node
// để animation CSS và hạt canvas chạy tiếp, không giật về đầu
function patchRoseDiorama(oldDio, newDio) {
  const oldImg = oldDio.querySelector('.rs-sc-img'), newImg = newDio.querySelector('.rs-sc-img');
  if (!oldImg || !newImg || oldImg.outerHTML !== newImg.outerHTML) return false; // đổi cảnh: dựng lại
  const oldKids = [...oldDio.children], newKids = [...newDio.children];
  if (oldKids.length !== newKids.length) return false;
  oldDio.className = newDio.className;
  newKids.forEach((nk, i) => {
    const ok = oldKids[i];
    if (ok.tagName === 'CANVAS') return;
    if (ok.classList.contains('rs-mascot-stage') && ok.innerHTML === nk.innerHTML) {
      if (nk.className.includes('act-')) {
        ok.className = '';
        void ok.offsetWidth; // gỡ rồi gắn lại class để hoạt cảnh của bé chạy lại kể cả khi bấm cùng nút
      }
      ok.className = nk.className;
      return;
    }
    if (ok.outerHTML !== nk.outerHTML) ok.replaceWith(nk);
  });
  return true;
}

function openRoseSheet() {
  roseLastSay = '';
  roseLastFx = '';
  const look = getActiveRoseLook(getRoseState());
  openSheet(`<form class="rs-wrap ch-${look.chapter.ch}" id="roseSheetBody" onsubmit="event.preventDefault()">${renderRoseSheetInner()}</form>`);
  requestAnimationFrame(() => mountRoseDioramaFx(''));
  syncIfStale(20e3); // hai người cùng mở app một lúc: mở bé là thấy ngay người kia vừa chăm
}

function refreshRoseSheet(actionFx = '') {
  const host = $('#roseSheetBody');
  if (!host) return;
  const scrollTop = host.scrollTop;
  const oldDio = host.querySelector('.rs-diorama');
  const tpl = document.createElement('template');
  tpl.innerHTML = renderRoseSheetInner();
  const newDio = tpl.content.querySelector('.rs-diorama');
  if (oldDio && newDio && patchRoseDiorama(oldDio, newDio)) {
    // Giữ nguyên sân khấu, chỉ thay các khối xung quanh
    [...host.children].forEach(n => { if (n !== oldDio) n.remove(); });
    const nodes = [...tpl.content.childNodes];
    const at = nodes.indexOf(newDio);
    oldDio.before(...nodes.slice(0, at));
    oldDio.after(...nodes.slice(at + 1));
  } else {
    host.replaceChildren(tpl.content);
  }
  roseLastFx = '';
  host.scrollTop = scrollTop;
  requestAnimationFrame(() => mountRoseDioramaFx(actionFx));
}

// Ghi lại mốc gốc cao nhất đã đạt trước ngày cưới, để dời ngày cưới về sau không khóa lại mốc cũ
function roseKeepPeak(role, myData, now) {
  const p = roseStateWith(role, myData, now).prog;
  if (p <= 365 && p > myData.peak) myData.peak = p;
}
function doRoseCare(actId, e, btn) {
  const role = getRole();
  if (!role) { closeSheet(true); openRoleGate(); return; }
  const act = ROSE_ACTIONS.find(a => a.id === actId);
  if (!act) return;

  const now = new Date();
  const today = vnIso(now);
  const before = getRoseState(now);
  const myData = getRoseRoleData(role);
  const entry = myData.days[today] ? { acts: [...(myData.days[today].acts || [])], at: myData.days[today].at || hhmm(now) } : { acts: [], at: hhmm(now) };
  const alreadyHad = entry.acts.includes(actId);

  const basePool = role === 'chong' ? act.saysChong : act.saysVo;
  const pool = before.prog >= ROSE_EXTRA_SAYS_AT ? basePool.concat(before.married ? ROSE_EXTRA_SAYS_WED : ROSE_EXTRA_SAYS) : basePool;
  roseLastSay = alreadyHad
    ? `Bé được ${act.label.toLowerCase()} rồi, cưng thêm vẫn thích ♥`
    : pool[Math.floor(Math.random() * pool.length)];
  roseLastFx = actId;

  const pt = pointFromEvt(e, btn);
  playSfx(act.sfx);
  haptic(alreadyHad ? 8 : [10, 24, 12]);
  spawnSparkBurst(pt.x, pt.y, act.fx);

  if (!alreadyHad) {
    entry.acts.push(actId);
    myData.days[today] = entry;
    roseKeepPeak(role, myData, now);
    saveRoseMyData(myData);
  }

  // Chăm trọn: một người làm đủ cả 3 việc trong ngày thì 3 món bay về đỉnh đầu bé, bé bừng sáng
  const fullCare = !alreadyHad && entry.acts.length === ROSE_ACTIONS.length;
  if (fullCare) {
    roseLastFx = 'full';
    roseLastSay = role === 'chong' ? 'Có nước, có nắng, có cả kẹo, chồng chiều bé quá trời ♥' : 'Có nước, có nắng, có cả kẹo, vợ cưng bé nhất luôn ♥';
    // đúng lúc 3 món hợp lại trên đầu bé: tia vàng bung ra
    setTimeout(() => {
      const r = document.querySelector('.rs-mascot-hero')?.getBoundingClientRect();
      if (!r) return;
      spawnSparkBurst(r.left + r.width / 2, r.top + 8, 'gold');
      playSfx('chime'); haptic([10, 30, 16]);
    }, 1150);
  }

  const after = getRoseState(now);
  refreshRoseSheet(actId);

  // Lượt chăm đầu tiên trong ngày của mình: báo cho người kia
  if (!alreadyHad && entry.acts.length === 1 && !ROSE_DEV) {
    const me = role === 'chong' ? 'Chồng' : 'Vợ', them = role === 'chong' ? 'vợ' : 'chồng';
    pushNotify(after.todayBoth
      ? { title: `Lên chuỗi ${after.currentStreak} ngày 🔥`, body: `${me} vừa ${act.label.toLowerCase()} cho bé, hai đứa lên chuỗi ${after.currentStreak} ngày rồi ♥` }
      : { title: 'Bé Hoa Hồng 🌹', body: `${me} vừa ${act.label.toLowerCase()} cho bé, tới lượt ${them} nối chuỗi ${after.currentStreak + 1} ngày nè 🔥` });
  }

  // Nếu vừa hoàn thành đủ cả 2 vợ chồng trong hôm nay -> ăn mừng nối chuỗi / mở chương mới!
  if (!before.todayBoth && after.todayBoth) {
    spawnGateHearts();
    playSfx('chime');
    const seen = getSeenRoseMilestones();
    const fresh = after.unlockedMilestones.filter(m => !seen.includes(m.days));
    if (fresh.length) {
      markAllRoseMilestonesSeen(after);
      const wedding = fresh.find(m => m.letter === 'wedding');
      if (wedding) markRoseWeddingSeen(after.wd);
      celebrateRoseMilestone(wedding || fresh[fresh.length - 1], after, false);
    } else {
      toast(`Đã nối chuỗi ${after.currentStreak} ngày cùng Bé Hoa Hồng 🔥`);
    }
  } else if (!alreadyHad) {
    toast(fullCare ? 'Chăm trọn cả 3 món cho bé hôm nay ✦' : `Đã ${act.label.toLowerCase()} cho Bé Hoa Hồng ♥`);
  }
}

// ===== THÔNG BÁO ĐẨY (Cloudflare Worker, PUSH_URL trong 03-ket-noi.js) =====
const pushSupported = () => Boolean(PUSH_URL && window.Notification && 'PushManager' in window && navigator.serviceWorker);
const pushCanEnable = () => pushSupported() && !(Notification.permission === 'granted' && localStorage.wd_push_on === '1');
function pushNotify(msg) {
  if (!PUSH_URL || !localStorage.wd_key) return;
  // text/plain để khỏi phải hỏi CORS trước; lỗi mạng thì bỏ qua, không ảnh hưởng việc chăm bé
  fetch(`${PUSH_URL}/notify`, { method: 'POST', body: JSON.stringify({ key: localStorage.wd_key, role: getRole(), ...msg }) }).catch(() => {});
}
async function pushSubscribe() {
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (!sub) {
    const { key } = await (await fetch(`${PUSH_URL}/vapid`)).json();
    const raw = Uint8Array.from(atob(key.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((key.length + 3) % 4)), c => c.charCodeAt(0));
    sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: raw });
  }
  const j = await (await fetch(`${PUSH_URL}/subscribe`, { method: 'POST', body: JSON.stringify({ key: localStorage.wd_key, role: getRole(), sub: sub.toJSON() }) })).json();
  if (j.error) throw new Error(j.error);
}
async function enablePush() {
  try {
    // iOS chỉ cho xin quyền ngay trong lần chạm của người dùng
    if (await Notification.requestPermission() !== 'granted') {
      return toast('Thông báo đang bị chặn: vào Cài đặt > Thông báo > Sổ tay cưới để bật nhé', 'err');
    }
    await pushSubscribe();
    localStorage.wd_push_on = '1';
    playSfx('chime'); haptic([10, 24, 12]);
    toast('Đã bật thông báo Bé Hoa Hồng ♥');
    refreshRoseSheet('');
  } catch (e) {
    toast('Chưa bật được thông báo: ' + e.message, 'err');
  }
}

function doRoseRestore(missedDay, e, btn) {
  const role = getRole();
  if (!role) { closeSheet(true); openRoleGate(); return; }
  const now = new Date();
  const rs = getRoseState(now);
  if (!rs.restorable || rs.restorable.missedDay !== missedDay) {
    return toast('Chuỗi này không còn cần phục hồi nữa nhé', 'err');
  }
  if (!rs.restorable.canUseNow) {
    return toast(`Đã dùng hết ${rs.restoreLimit} lượt phục hồi tháng này rồi`, 'err');
  }

  const myData = getRoseRoleData(role);
  myData.restores[missedDay] = { at: now.toISOString(), month: rs.today.slice(0, 7) };
  roseKeepPeak(role, myData, now);
  saveRoseMyData(myData);

  const after = getRoseState(now);
  const pt = pointFromEvt(e, btn);
  playSfx('chime');
  haptic([14, 30, 18, 30, 24]);
  spawnSparkBurst(pt.x, pt.y, 'gold');
  spawnGateHearts();
  roseLastSay = `Hoan hô! ${role === 'chong' ? 'Chồng' : 'Vợ'} vừa cứu chuỗi ${after.currentStreak} ngày ♥`;
  refreshRoseSheet('sun');
  toast(`Đã phục hồi chuỗi ${after.currentStreak} ngày 🔥`);
  checkUnseenRoseMilestone(); // phục hồi có thể đẩy chuỗi chạm mốc mới
}

// ===== 8. GIAO DIỆN CÂU HỎI ĐÔI: SHEET TRẢ LỜI, TỰ ĐẶT CÂU HỎI & TAB HỎI ĐÁP =====
function qaAnswerCardHtml(st) {
  const isGroom = getRole() === 'chong';
  const partnerLbl = isGroom ? 'Cô dâu' : 'Chú rể';
  const partnerShort = isGroom ? 'vợ' : 'chồng';
  const myLbl = isGroom ? 'Chú rể' : 'Cô dâu';

  if (st.status === 'both') {
    const reactBar = `<div class="qa-react-bar">
      <span>Thả cảm xúc</span>
      <div class="qa-react-btns">${QA_REACTS.map(([em, lbl]) => `<button type="button" class="qa-rb ${st.myReact === em ? 'on' : ''}" data-qa-react="${esc(st.key)}|${esc(em)}" title="${esc(lbl)}">${em}</button>`).join('')}</div>
    </div>`;
    return `<div class="qa-unlocked-grid">
      <div class="qa-ans-card bride">
        <div class="qa-ans-h"><img src="${IMG('dress')}" alt=""><b>Cô dâu</b><span class="sp"></span>${st.voAns.at ? `<small>${esc(st.voAns.at)}</small>` : ''}</div>
        <p>${esc(st.voAns.text)}</p>
        ${(isGroom ? st.myReact : st.partnerReact) ? `<div class="qa-ans-rc">Chú rể ${esc(isGroom ? st.myReact : st.partnerReact)}</div>` : ''}
      </div>
      <div class="qa-ans-card groom">
        <div class="qa-ans-h"><img src="${IMG('suit')}" alt=""><b>Chú rể</b><span class="sp"></span>${st.chongAns.at ? `<small>${esc(st.chongAns.at)}</small>` : ''}</div>
        <p>${esc(st.chongAns.text)}</p>
        ${(isGroom ? st.partnerReact : st.myReact) ? `<div class="qa-ans-rc">Cô dâu ${esc(isGroom ? st.partnerReact : st.myReact)}</div>` : ''}
      </div>
    </div>
    ${reactBar}
    <div style="margin-top:10px;text-align:right">
      <button type="button" class="pill sm" data-qa-edit="${esc(st.key)}">Sửa câu trả lời</button>
    </div>`;
  }

  if (st.status === 'mine') {
    return `<div class="qa-ans-card ${isGroom ? 'groom' : 'bride'}">
      <div class="qa-ans-h"><img src="${IMG(isGroom ? 'suit' : 'dress')}" alt=""><b>${myLbl}</b><span class="sp"></span>${st.myAns.at ? `<small>${esc(st.myAns.at)}</small>` : ''}</div>
      <p>${esc(st.myAns.text)}</p>
    </div>
    <div class="qa-lock-box">
      <span class="qa-lock-ic">${icon('lock', 'i xs')}</span>
      <span>Chờ ${partnerShort} trả lời để cùng mở</span>
    </div>
    <div style="margin-top:10px;text-align:right">
      <button type="button" class="pill sm" data-qa-edit="${esc(st.key)}">Sửa</button>
    </div>`;
  }

  return `${st.status === 'partner' ? `<div class="qa-lock-box hot">
      <span class="qa-lock-ic">${icon('lock', 'i xs')}</span>
      <span>${partnerLbl} đã trả lời · Gửi câu trả lời để mở khóa</span>
    </div>` : ''}
    <div class="qa-form-fields">
      <textarea name="text" required rows="3" placeholder="Viết vài dòng cho ${partnerShort}…">${esc(st.myAns?.text || '')}</textarea>
      <div class="ft"><button type="submit" class="btn w">${st.status === 'partner' ? 'Gửi & mở khóa' : 'Gửi'}</button></div>
    </div>`;
}

function resolveQuestionMetaByKey(key) {
  const custom = getAllCustomQuestions().find(c => c.id === key);
  if (custom) return { key: custom.id, id: custom.id, theme: 'Tự đặt', text: custom.q, isCustom: true, by: custom.by, date: custom.date };
  if (/^\d{4}-\d{2}-\d{2}$/.test(key)) return getQuestionForDate(key);
  return getQuestionForDate(vnIso(new Date()));
}

function openQaSheet(key, forceEdit = false) {
  const meta = resolveQuestionMetaByKey(key);
  const st = getQaEntryState(meta.key, meta);
  const dt = parseDate(meta.date);
  const dateLbl = meta.isCustom
    ? `Câu hỏi của ${meta.by === 'chong' ? 'chồng' : 'vợ'}`
    : (dt ? dmy(dt) : meta.key);

  const inner = forceEdit
    ? `<div class="qa-form-fields">
        <textarea name="text" required rows="3" placeholder="Viết câu trả lời…">${esc(st.myAns?.text || '')}</textarea>
        <div class="ft"><button type="submit" class="btn w">Lưu</button></div>
      </div>`
    : qaAnswerCardHtml(st);

  const existingForm = $('#qaAnswerForm');
  if (existingForm && existingForm.dataset.qaKey === meta.key && forceEdit) {
    const body = $('#qaSheetBody');
    if (body) {
      body.innerHTML = inner;
      body.querySelector('textarea')?.focus();
      return;
    }
  }

  const sh = openSheet(`<form class="qa-sheet" id="qaAnswerForm" data-qa-key="${esc(st.key)}">
    <div class="hdl"></div>
    <div class="row" style="margin-bottom:8px">
      <span class="qa-theme">${esc(meta.theme)}</span>
      <span class="sp" style="font-size:12px;color:var(--ink3);margin-left:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(dateLbl)}</span>
      <button type="button" class="ib" data-close aria-label="Đóng">${icon('x')}</button>
    </div>
    <div class="qa-sh-q">${esc(meta.text)}</div>
    <div id="qaSheetBody">${inner}</div>
  </form>`);

  bindQaForm(sh, meta);
}

function bindQaForm(sh, meta) {
  const form = sh.querySelector('#qaAnswerForm');
  if (!form) return;
  form.onsubmit = e => {
    e.preventDefault();
    if (!form.elements.text) return;
    const role = getRole();
    if (!role) { closeSheet(true); openRoleGate(); return; }
    const text = form.elements.text.value.trim();
    if (!text) return toast('Nhập câu trả lời trước đã nhé', 'err');
    const before = getQaEntryState(meta.key, meta);

    const myData = getQaRoleData(role);
    myData.ans[meta.key] = { qid: meta.id, text, at: hhmm(new Date()) };
    saveQaMyData(myData);

    const after = getQaEntryState(meta.key, meta);
    const body = $('#qaSheetBody');
    if (body) body.innerHTML = qaAnswerCardHtml(after);

    if (before.status !== 'both' && after.status === 'both') {
      playSfx('chime'); haptic([12, 28, 16]); spawnGateHearts();
      toast('Đã mở khóa câu trả lời của hai đứa');
    } else {
      playSfx('heart'); haptic(10);
      toast(before.myAns ? 'Đã lưu' : 'Đã gửi câu trả lời');
    }
  };
}

function doQaReact(key, emoji, e, btn) {
  const role = getRole();
  if (!role) { openRoleGate(); return; }
  const myData = getQaRoleData(role);
  myData.reacts[key] = myData.reacts[key] === emoji ? '' : emoji;
  if (!myData.reacts[key]) delete myData.reacts[key];
  saveQaMyData(myData);

  const pt = pointFromEvt(e, btn);
  playSfx('heart'); haptic(8);
  spawnSparkBurst(pt.x, pt.y, 'heart');

  const body = $('#qaSheetBody');
  if (body) {
    const meta = resolveQuestionMetaByKey(key);
    body.innerHTML = qaAnswerCardHtml(getQaEntryState(meta.key, meta));
  }
}

function openCustomQaForm() {
  const role = getRole();
  if (!role) { openRoleGate(); return; }
  const partnerShort = role === 'chong' ? 'vợ' : 'chồng';
  const sh = openSheet(`<form><div class="hdl"></div>
    <div class="row"><b class="sp sh-t">Đặt câu hỏi riêng</b><button type="button" class="ib" data-close aria-label="Đóng">${icon('x')}</button></div>
    <label>Câu hỏi cho ${partnerShort}</label>
    <textarea name="q" required rows="3" placeholder="VD: Cuối tuần này hai đứa đi đâu chơi nhỉ?"></textarea>
    <label>Câu trả lời của bạn (tuỳ chọn)</label>
    <textarea name="ans" rows="2" placeholder="Có thể trả lời sau…"></textarea>
    <div class="ft"><button class="btn w">Gửi</button></div>
  </form>`);
  const form = sh.querySelector('form');
  form.onsubmit = e => {
    e.preventDefault();
    const q = form.elements.q.value.trim();
    if (!q) return toast('Nhập câu hỏi trước đã nhé', 'err');
    const ans = form.elements.ans.value.trim();
    const id = 'cq_' + uid();
    const today = vnIso(new Date());
    const myData = getQaRoleData(role);
    myData.custom.unshift({ id, q, by: role, date: today });
    if (ans) myData.ans[id] = { qid: id, text: ans, at: hhmm(new Date()) };
    saveQaMyData(myData);
    closeSheet();
    playSfx('chime'); spawnGateHearts();
    toast('Đã gửi câu hỏi');
  };
}

// Tab "Hỏi đáp" trong Kỷ niệm & Gu cưới
function qaListHtml() {
  const today = vnIso(new Date());
  const all = getAllQaHistory().filter(st => st.key !== today);
  const qf = S.qaf || 'Tất cả';
  const list = all.filter(st => {
    if (qf !== 'Tất cả' && st.q.theme !== qf) return false;
    if (!S.q) return true;
    const hay = [st.q.text, st.q.theme, st.status === 'both' ? (st.voAns?.text + ' ' + st.chongAns?.text) : (st.myAns?.text || '')].join(' ').toLowerCase();
    return hay.includes(S.q.toLowerCase());
  });
  if (!list.length) {
    return all.length
      ? empty('Không có câu nào khớp bộ lọc')
      : '';
  }
  const isGroom = getRole() === 'chong';
  const partnerLbl = isGroom ? 'Vợ' : 'Chồng';
  return `<div class="qa-list">${list.map(st => {
    const dt = parseDate(st.q.date);
    const dLbl = dt ? dmy(dt) : st.key;
    const stTag = st.status === 'both' ? '<span class="tag g">Đã mở</span>'
      : st.status === 'partner' ? `<span class="tag r">${partnerLbl} đã trả lời</span>`
      : st.status === 'mine' ? '<span class="tag a">Đang chờ</span>'
      : '';
    return `<article class="qa-item ${st.status}" data-qa-open="${esc(st.key)}">
      <div class="qa-item-h">
        <span class="qa-theme">${esc(st.q.theme)}</span>
        <span class="sp" style="font-size:11.5px;color:var(--ink3)">${esc(dLbl)}</span>
        ${stTag}
      </div>
      <div class="qa-item-q">${esc(st.q.text)}</div>
      ${st.status === 'both'
        ? `<div class="qa-mini-pair">
            <div class="qa-mini-a"><b>Cô dâu:</b> ${esc(st.voAns.text)}</div>
            <div class="qa-mini-a"><b>Chú rể:</b> ${esc(st.chongAns.text)}</div>
          </div>`
        : st.status === 'mine'
          ? `<div class="qa-mini-self">${esc(st.myAns.text)}</div>`
          : st.status === 'partner'
            ? `<div class="qa-teaser-lock">${icon('lock', 'i xs')}<span>Trả lời để mở khóa</span></div>`
            : ''}
    </article>`;
  }).join('')}</div>`;
}

function qaView() {
  const now = new Date();
  const today = vnIso(now);
  const yesterday = shiftDay(today, -1);
  const todaySt = getTodayQaState(now);
  const all = getAllQaHistory(now).filter(st => st.key !== today);

  const themeOpts = [['Tất cả', `Tất cả (${all.length})`], ...[...QA_THEMES, 'Tự đặt'].map(t => {
    const n = all.filter(x => x.q.theme === t).length;
    return n ? [t, `${t} (${n})`] : null;
  }).filter(Boolean)];
  if (S.qaf && S.qaf !== 'Tất cả' && !themeOpts.some(x => x[0] === S.qaf)) S.qaf = 'Tất cả';

  const statusBadge = todaySt.status === 'both' ? '<span class="qa-pill ok">Đã mở</span>'
    : todaySt.status === 'partner' ? '<span class="qa-pill hot">Mở khóa</span>'
    : todaySt.status === 'mine' ? '<span class="qa-pill wait">Đang chờ</span>' : '';
  const todayBody = todaySt.status === 'both'
    ? `<div class="qa-mini-pair"><div class="qa-mini-a"><b>Cô dâu:</b> ${esc(todaySt.voAns.text)}</div><div class="qa-mini-a"><b>Chú rể:</b> ${esc(todaySt.chongAns.text)}</div></div>`
    : todaySt.status === 'mine'
      ? `<div class="qa-mini-self">${esc(todaySt.myAns.text)}</div>`
      : todaySt.status === 'partner'
        ? `<div class="qa-teaser-lock">${icon('lock', 'i xs')}<span>Trả lời để mở khóa</span></div>`
        : '';

  return `<div class="card qa-today-box" data-qa-open="${esc(todaySt.key)}">
      <div class="qa-h-top">
        <span class="qa-theme">Hôm nay · ${esc(todaySt.q.theme)}</span>
        ${statusBadge}
      </div>
      <div class="qa-h-q">${esc(todaySt.q.text)}</div>
      ${todayBody}
      <div class="qa-h-ft">
        <span class="qa-h-date">${dmy(now)}</span>
        <span class="qa-h-cta">${todaySt.status === 'both' ? 'Xem ›' : todaySt.status === 'mine' ? 'Sửa ›' : todaySt.status === 'partner' ? 'Mở khóa ›' : 'Trả lời ›'}</span>
      </div>
    </div>

    <div class="qa-quick-row">
      <button type="button" class="pill" data-qa-open="${esc(yesterday)}">Câu hôm qua (${shortDm(yesterday)})</button>
      <button type="button" class="pill r" data-qa-custom>+ Đặt câu hỏi riêng</button>
    </div>

    ${all.length >= 3 && themeOpts.length > 2 ? chips('qaf', themeOpts) : ''}
    ${all.length >= 3 ? search('Tìm câu hỏi…') : ''}
    <div id="list">${qaListHtml()}</div>
    <button class="fab" data-qa-custom aria-label="Đặt câu hỏi riêng">${icon('plus')}</button>`;
}

// ===== DEV MODE: nút thử nhanh các bậc hình ảnh (chỉ local) =====
const roseIsDevEnv = () => /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)|\.local$|^\[?::1\]?$/.test(location.hostname);
const ROSE_DEV_DAYS = [0, 3, 5, 7, 14, 21, 30, 50, 60, 75, 100, 125, 150, 200, 275, 365];
// Giả lập ngày cưới so với hôm nay (số ngày; âm = đã cưới)
const ROSE_DEV_WD = [
  ['real', 'Thật'], ['none', 'Chưa đặt'], ['120', 'Còn 120'], ['40', 'Còn 40'], ['14', 'Còn 14'], ['3', 'Còn 3'],
  ['0', 'Hôm nay cưới'], ['-1', 'Sau 1 ngày'], ['-7', 'Sau 7 ngày'], ['-100', 'Sau 100 ngày'], ['-365', 'Sau 1 năm'],
];
const ROSE_DEV_MODES = [
  ['both', 'Cả hai xong'], ['vo', 'Vợ xong, chờ chồng'], ['chong', 'Chồng xong, chờ vợ'],
  ['none', 'Chưa ai chăm'], ['broken', 'Đứt chuỗi'],
];
function roseDevBuild(n, mode) {
  const today = vnIso(new Date());
  const vo = { days: {}, restores: {}, notes: {} }, chong = { days: {}, restores: {}, notes: {} };
  const put = (d, who, at) => { (who === 'vo' ? vo : chong).days[d] = { acts: ['water'], at }; };
  // 'both' = hôm nay đủ đôi nên chuỗi đúng n; các chế độ chờ: chuỗi quá khứ n-1 để bấm chăm là chạm đúng mốc n
  const past = mode === 'both' ? n - 1 : mode === 'broken' ? n : Math.max(0, n - 1);
  const from = mode === 'broken' ? 2 : 1;
  for (let i = 0; i < past; i++) { const d = shiftDay(today, -(from + i)); put(d, 'vo', '08:00'); put(d, 'chong', '09:00'); }
  if (mode === 'both' && n > 0) { put(today, 'vo', '08:00'); put(today, 'chong', '09:00'); }
  if (mode === 'vo') put(today, 'vo', '08:00');
  if (mode === 'chong') put(today, 'chong', '09:00');
  return { vo, chong };
}
function roseDevApply(n, mode, role) {
  if (!ROSE_DEV) ROSE_DEV = { realRole: localStorage.wd_role, n: 0, mode: 'both', data: null };
  if (role) localStorage.wd_role = role;
  if (!getRole()) localStorage.wd_role = 'vo';
  ROSE_DEV.n = n; ROSE_DEV.mode = mode;
  ROSE_DEV.data = roseDevBuild(n, mode);
  localStorage.removeItem('wd_rose_seen_ms');
  localStorage.wd_rose_look = '{}';
  roseWardrobeOpen = false; roseLastSay = '';
  refreshRoseSheet('');
  render();
}
function roseDevExit() {
  const real = ROSE_DEV?.realRole;
  ROSE_DEV = null;
  if (real) localStorage.wd_role = real; else localStorage.removeItem('wd_role');
  roseLastSay = '';
  refreshRoseSheet('');
  render();
}
function roseDevHtml(rs) {
  if (!roseIsDevEnv()) return '';
  const on = Boolean(ROSE_DEV);
  const n = ROSE_DEV?.n ?? rs.longestStreak, mode = ROSE_DEV?.mode || 'both', role = getRole() || 'vo';
  const chip = (cls, data, txt) => `<button type="button" class="rs-dev-chip ${cls ? 'on' : ''}" data-rose-dev="${data}">${txt}</button>`;
  return `<div class="rs-dev ${on ? 'is-on' : ''}">
    <button type="button" class="rs-dev-bar" data-rose-dev="toggle">🛠 Dev mode · chỉ local ${on ? '· ĐANG GIẢ LẬP (không lưu)' : ''}<span>${roseDevOpen ? '▾' : '▸'}</span></button>
    ${roseDevOpen ? `<div class="rs-dev-body">
      <div class="rs-dev-lbl">Nhảy tới mốc (ngày)</div>
      <div class="rs-dev-row">${ROSE_DEV_DAYS.map(d => chip(on && n === d, `day|${d}`, d)).join('')}</div>
      <div class="rs-dev-lbl">Ngày cưới</div>
      <div class="rs-dev-row">${ROSE_DEV_WD.map(([v, l]) => chip((ROSE_DEV?.wdSel || 'real') === v, `wd|${v}`, l)).join('')}</div>
      <div class="rs-dev-lbl">Trạng thái hôm nay</div>
      <div class="rs-dev-row">${ROSE_DEV_MODES.map(([m, l]) => chip(on && mode === m, `mode|${m}`, l)).join('')}</div>
      <div class="rs-dev-lbl">Đang đóng vai</div>
      <div class="rs-dev-row">${chip(role === 'vo', 'role|vo', 'Cô dâu')}${chip(role === 'chong', 'role|chong', 'Chú rể')}</div>
      <div class="rs-dev-lbl">Xem nhanh</div>
      <div class="rs-dev-row">
        ${chip(false, 'cel', 'Popup mốc hiện tại')}${chip(false, 'letter', 'Lá thư mới nhất')}${on ? chip(false, 'exit', '⏏ Thoát & về dữ liệu thật') : ''}
      </div>
      <small>Mẹo: chọn "Vợ xong, chờ chồng" + mốc N, đổi sang Chú rể rồi bấm Tưới nước để nổ popup chạm mốc N.</small>
    </div>` : ''}
  </div>`;
}
function roseDevAction(val) {
  const [k, v] = val.split('|');
  const cur = ROSE_DEV ? { n: ROSE_DEV.n, mode: ROSE_DEV.mode } : { n: getRoseState().longestStreak, mode: 'both' };
  if (k === 'toggle') { roseDevOpen = !roseDevOpen; refreshRoseSheet(''); }
  else if (k === 'day') roseDevApply(Number(v), cur.mode);
  else if (k === 'mode') roseDevApply(cur.n, v);
  else if (k === 'role') {
    if (!ROSE_DEV) roseDevApply(cur.n, cur.mode, v);
    else { localStorage.wd_role = v; roseLastSay = ''; refreshRoseSheet(''); render(); }
  } else if (k === 'wd') {
    if (!ROSE_DEV) roseDevApply(cur.n, cur.mode);
    ROSE_DEV.wdSel = v;
    ROSE_DEV.wd = v === 'real' ? undefined : v === 'none' ? null : shiftDay(vnIso(new Date()), Number(v));
    localStorage.removeItem('wd_rose_seen_ms');
    roseLastSay = '';
    refreshRoseSheet('');
    render();
  } else if (k === 'cel') {
    const rs = getRoseState();
    const ms = rs.unlockedMilestones[rs.unlockedMilestones.length - 1];
    if (ms) celebrateRoseMilestone(ms, rs, true); else toast('Chưa có mốc nào để xem');
  } else if (k === 'letter') {
    const ms = getRoseState().unlockedMilestones.filter(m => m.letter).pop();
    if (ms) openRoseLetter(ms.days); else toast('Chưa có lá thư nào, thử chọn "Hôm nay cưới"');
  } else if (k === 'exit') roseDevExit();
}
// ===== 9. ĐĂNG KÝ SỰ KIỆN CHO BÉ HOA HỒNG & CÂU HỎI ĐÔI =====
document.addEventListener('click', e => {
  const el = e.target.closest('[data-rose-open],[data-rose-tap],[data-rose-act],[data-rose-restore],[data-rose-wardrobe],[data-rose-pick],[data-rose-replay],[data-rose-letter],[data-rose-dev],[data-qa-open],[data-qa-edit],[data-qa-react],[data-qa-custom]');
  if (!el) return;
  const d = el.dataset;
  if (d.roseDev) {
    e.stopPropagation();
    roseDevAction(d.roseDev);
  } else if (d.roseOpen !== undefined) {
    e.stopPropagation();
    playSfx('tap'); haptic(8);
    openRoseSheet();
  } else if (d.roseTap !== undefined) {
    e.stopPropagation();
    roseLastSay = mascotTapSay(e, el, [...roseJourneySays(), ...buildHomeSays()]);
    roseLastFx = 'tap';
    refreshRoseSheet('');
  } else if (d.roseAct) {
    e.stopPropagation();
    doRoseCare(d.roseAct, e, el);
  } else if (d.roseRestore) {
    e.stopPropagation();
    doRoseRestore(d.roseRestore, e, el);
  } else if (d.roseWardrobe !== undefined) {
    e.stopPropagation();
    playSfx('tap');
    roseWardrobeOpen = !roseWardrobeOpen;
    refreshRoseSheet('');
  } else if (d.rosePick) {
    e.stopPropagation();
    const [kind, val] = d.rosePick.split('|');
    setRoseLookPrefs(kind === 'ch' ? { ch: val } : { scene: val });
    playSfx('tick'); haptic(8);
    refreshRoseSheet('');
    if (S.tab === 'home') render();
  } else if (d.roseReplay) {
    e.stopPropagation();
    const rs = getRoseState();
    const ms = rs.milestones.find(m => m.days === Number(d.roseReplay));
    if (ms) celebrateRoseMilestone(ms, rs, true);
  } else if (d.roseLetter !== undefined) {
    e.stopPropagation();
    playSfx('paper');
    if (el.closest('#celebrate')) closeCelebrate();
    openRoseLetter(Number(d.roseLetter));
  } else if (d.qaOpen) {
    e.stopPropagation();
    playSfx('tap'); haptic(6);
    openQaSheet(d.qaOpen, false);
  } else if (d.qaEdit) {
    e.stopPropagation();
    openQaSheet(d.qaEdit, true);
  } else if (d.qaReact) {
    e.stopPropagation();
    const [k, em] = d.qaReact.split('|');
    doQaReact(k, em, e, el);
  } else if (d.qaCustom !== undefined) {
    e.stopPropagation();
    openCustomQaForm();
  }
});

// ===== 10. TỰ KIỂM TRA (?test) CHO STREAK 48H & CÂU HỎI ĐÔI =====
if (location.search.includes('test')) {
  // Kiểm tra ngân hàng 120 câu hỏi & xoay vòng chủ đề
  console.assert(COUPLE_QUESTIONS.length === 120, '120 câu hỏi đôi');
  const q1 = getQuestionForDate('2026-12-09'), q2 = getQuestionForDate('2026-12-09'), q3 = getQuestionForDate('2026-12-10');
  console.assert(q1.id === q2.id && q1.id !== q3.id && q1.theme !== q3.theme, 'getQuestionForDate deterministic & alternating');

  // Kiểm tra cơ chế khóa bí mật mở đồng thời
  const qaVo = { ans: { '2026-12-09': { qid: q1.id, text: 'Vợ trả lời', mood: 'Ngọt ngào', at: '10:00' } }, reacts: {}, custom: [] };
  const qaChongEmpty = { ans: {}, reacts: {}, custom: [] };
  const qaChongDone = { ans: { '2026-12-09': { qid: q1.id, text: 'Chồng trả lời', mood: 'Háo hức', at: '11:00' } }, reacts: {}, custom: [] };
  console.assert(getQaEntryState('2026-12-09', q1, 'vo', qaVo, qaChongEmpty).status === 'mine', 'qa mine');
  console.assert(getQaEntryState('2026-12-09', q1, 'chong', qaVo, qaChongEmpty).status === 'partner', 'qa partner');
  console.assert(getQaEntryState('2026-12-09', q1, 'chong', qaVo, qaChongDone).status === 'both', 'qa both unlocked');

  // Kiểm tra Streak Bé Hoa Hồng: nối chuỗi 2 người
  const nowRef = new Date(Date.UTC(2026, 11, 9, 8, 0)); // 2026-12-09 15:00 giờ Việt Nam
  const rVo = { days: { '2026-12-07': { acts: ['water'], at: '08:00' }, '2026-12-08': { acts: ['sun'], at: '09:00' }, '2026-12-09': { acts: ['candy'], at: '10:00' } }, restores: {} };
  const rChong = { days: { '2026-12-07': { acts: ['sun'], at: '08:30' }, '2026-12-08': { acts: ['candy'], at: '12:00' } }, restores: {} };
  const st1 = computeRoseState(rVo, rChong, nowRef);
  console.assert(st1.currentStreak === 2 && st1.todayVo === true && st1.todayChong === false && st1.todayBoth === false && !st1.restorable, 'rose waiting for partner', st1);

  rChong.days['2026-12-09'] = { acts: ['water'], at: '14:00' };
  const st2 = computeRoseState(rVo, rChong, nowRef);
  console.assert(st2.currentStreak === 3 && st2.todayBoth === true && st2.unlockedMilestones.length === 1 && st2.unlockedMilestones[0].days === 3, 'rose streak 3 milestone', st2);

  // Kiểm tra Phục hồi chuỗi trong 72h (lỡ hôm qua 2026-12-08 sau chuỗi 2 ngày 06-07)
  const rVoMiss = { days: { '2026-12-06': { acts: ['water'], at: '08:00' }, '2026-12-07': { acts: ['water'], at: '08:00' } }, restores: {} };
  const rChongMiss = { days: { '2026-12-06': { acts: ['sun'], at: '09:00' }, '2026-12-07': { acts: ['sun'], at: '09:00' } }, restores: {} };
  const stBroken = computeRoseState(rVoMiss, rChongMiss, nowRef);
  console.assert(stBroken.currentStreak === 0 && stBroken.restorable?.missedDay === '2026-12-08' && stBroken.restorable?.prevStreak === 2 && stBroken.restorable?.afterStreak === 3 && stBroken.restoresLeft === 3, 'rose broken restorable', stBroken);

  // Kiểm tra Phục hồi cùng 1 ngày bởi cả 2 máy không bị trừ 2 lượt
  rVoMiss.restores['2026-12-08'] = { at: nowRef.toISOString(), month: '2026-12' };
  rChongMiss.restores['2026-12-08'] = { at: nowRef.toISOString(), month: '2026-12' };
  const stFixed = computeRoseState(rVoMiss, rChongMiss, nowRef);
  console.assert(stFixed.currentStreak === 3 && stFixed.restoresUsed === 1 && stFixed.restoresLeft === 2 && !stFixed.restorable, 'rose restored dedup', stFixed);

  // Lỡ 2 ngày liên tiếp (07 & 08) -> không phục hồi được
  const stTooLate = computeRoseState(
    { days: { '2026-12-05': { acts: ['water'] }, '2026-12-06': { acts: ['water'] } }, restores: {} },
    { days: { '2026-12-05': { acts: ['sun'] }, '2026-12-06': { acts: ['sun'] } }, restores: {} },
    nowRef
  );
  console.assert(stTooLate.restorable === null, 'rose 2 missed days not restorable');

  // 72h: lỡ ngày 06 (3 hôm trước), 07 & 08 đã đủ -> vẫn cứu được, cứu xong chuỗi 2+1+2 = 5
  const cd = ds => Object.fromEntries(ds.map(x => [x, { acts: ['water'] }]));
  const st72 = computeRoseState({ days: cd(['2026-12-04', '2026-12-05', '2026-12-07', '2026-12-08']), restores: {} },
    { days: cd(['2026-12-04', '2026-12-05', '2026-12-07', '2026-12-08']), restores: {} }, nowRef);
  console.assert(st72.currentStreak === 2 && st72.restorable?.missedDay === '2026-12-06' && st72.restorable?.afterStreak === 5, 'rose 72h restore 3 days ago', st72);
  const st96 = computeRoseState({ days: cd(['2026-12-03', '2026-12-04', '2026-12-06', '2026-12-07', '2026-12-08']), restores: {} },
    { days: cd(['2026-12-03', '2026-12-04', '2026-12-06', '2026-12-07', '2026-12-08']), restores: {} }, nowRef);
  console.assert(st96.restorable === null, 'rose missed 4 days ago expired', st96);

  // Thang mốc theo ngày cưới
  console.assert(roseNeed(30, null) === 30 && roseNeed(365, null) === 365 && roseNeed(30, 400) === 30 && roseNeed(365, 400) === null, 'roseNeed no/far wedding');
  console.assert(roseNeed(7, 120) === 2 && roseNeed(150, 120) === 49 && roseNeed(3, 120) === 1, 'roseNeed scaled 120');
  console.assert(roseNeed(3, 14) === 2 && roseNeed(7, 14) === 2 && roseNeed(150, 14) === 12 && roseNeed(200, 14) === null, 'roseNeed rush 14');
  console.assert(roseNeed(7, 3) === null && roseNeed(0, 3) === 0, 'roseNeed under 7 days');
  console.assert(addMonthsIso('2027-01-31', 1) === '2027-02-28' && addMonthsIso('2026-12-15', 12) === '2027-12-15', 'addMonthsIso');
  const both3 = () => cd(['2026-12-07', '2026-12-08', '2026-12-09']);
  const stRush = computeRoseState({ days: both3(), restores: {} }, { days: both3(), restores: {} }, nowRef, '2026-12-20'); // W = 13
  console.assert(stRush.prog === 7 && stRush.chapter.ch === 2 && stRush.nextMilestone.days === 30 && stRush.nextMilestone.need === 5 && stRush.nextLeft === 2, 'rose rush scale', stRush);
  const stSoon = computeRoseState({ days: {}, restores: {} }, { days: {}, restores: {} }, nowRef, '2026-12-12');
  console.assert(stSoon.nextMilestone.days === 365 && stSoon.nextLeft === 3, 'rose wedding in 3 days: next is wedding', stSoon);
  const stPeak = computeRoseState({ days: {}, restores: {}, peak: 75 }, { days: {}, restores: {} }, nowRef, '2027-06-01');
  console.assert(stPeak.prog === 75 && stPeak.chapter.ch === 4, 'rose peak never relocks', stPeak);
  const stWed = computeRoseState({ days: {}, restores: {} }, { days: {}, restores: {} }, nowRef, '2026-12-09');
  console.assert(stWed.prog === 365 && stWed.unlockedMilestones.some(m => m.letter === 'wedding') && stWed.chapter.ch === 5, 'rose wedding day unlocks all', stWed);
  const stAfter = computeRoseState({ days: {}, restores: {} }, { days: {}, restores: {} }, nowRef, '2026-12-02');
  console.assert(stAfter.prog === 372 && stAfter.chapter.ch === 6 && stAfter.unlockedMilestones.at(-1).name === 'Tuần Trăng Mật' && stAfter.nextMilestone.name === 'Tháng Đầu Làm Vợ Chồng' && stAfter.nextLeft === 24, 'rose after wedding', stAfter);
  const weddingMock = { days: 365, letter: 'wedding' }, afterWeddingMock = { days: 366, name: 'Ngày Đầu Chung Nhà' };
  const lateWeddingState = { wd: '2026-12-09', today: '2026-12-12', unlockedMilestones: [weddingMock, afterWeddingMock] };
  console.assert(roseMilestoneToCelebrate(lateWeddingState, [365], false) === weddingMock, 'late visit prioritizes wedding keepsake');
  console.assert(roseMilestoneToCelebrate(lateWeddingState, [365, 366], true) === null, 'wedding keepsake shown only once per device');
  const preWeddingMock = { days: 150 };
  console.assert(roseMilestoneToCelebrate({ ...lateWeddingState, today: '2026-12-08', unlockedMilestones: [preWeddingMock] }, [], false) === preWeddingMock, 'pre-wedding milestones keep normal path');

  // Kiểm tra giới hạn 3 lượt/tháng
  const stQuota = computeRoseState(
    { days: { '2026-12-06': { acts: ['water'] }, '2026-12-07': { acts: ['water'] } }, restores: { '2026-12-01': { month: '2026-12' }, '2026-12-03': { month: '2026-12' } } },
    { days: { '2026-12-06': { acts: ['sun'] }, '2026-12-07': { acts: ['sun'] } }, restores: { '2026-12-05': { month: '2026-12' } } },
    nowRef
  );
  console.assert(stQuota.restoresLeft === 0 && stQuota.restorable?.canUseNow === false, 'rose 3/month quota limit', stQuota);
  console.log('self-test tuong-tac xong');
}

bootApp();

// Chạm vào thông báo: mở thẳng màn chăm bé (app đang mở thì nhận tin từ sw.js, app đóng thì mở bằng #rose)
const roseReadyToOpen = () => Boolean(getRole() && localStorage.wd_key);
navigator.serviceWorker?.addEventListener('message', e => { if (e.data === 'open-rose' && roseReadyToOpen()) openRoseSheet(); });
if (location.hash === '#rose') {
  history.replaceState(null, '', location.pathname + location.search);
  if (roseReadyToOpen()) setTimeout(openRoseSheet, 300);
}
// Hỏi bật thông báo bằng hộp thoại nổi trên Trang chủ (không chèn khối vào giao diện). "Để sau" thì 3 ngày hỏi lại
function maybeAskPush() {
  if (!pushCanEnable() || !roseReadyToOpen() || S.tab !== 'home') return;
  if (Date.now() < Number(localStorage.wd_push_ask_after || 0)) return;
  if (dlgResolver || !$('#sheet')?.hidden || !$('#celebrate')?.hidden || !$('#roleGate')?.hidden) return; // đang có popup khác
  localStorage.wd_push_ask_after = Date.now() + 3 * 864e5;
  const partner = getRole() === 'chong' ? 'vợ' : 'chồng';
  // Bấm "Bật" là một lần chạm của người dùng: iOS cho phép xin quyền ngay trong lần chạm đó
  openConfirm({
    title: 'Bật thông báo Bé Hoa Hồng?',
    msg: `Báo ngay khi ${partner} chăm bé, và nhắc lúc 21h nếu mình chưa chăm để giữ chuỗi 🔥`,
    okText: 'Bật thông báo',
    cancelText: 'Để sau',
    img: 'mascot/wave',
    tone: 'gold',
  }).then(ok => { if (ok) enablePush(); });
}
setTimeout(maybeAskPush, 2500);
// Đã bật thông báo: mỗi lần mở app gửi lại đăng ký (trình duyệt có thể đổi đăng ký mà không báo)
if (pushSupported() && Notification.permission === 'granted' && localStorage.wd_push_on === '1') pushSubscribe().catch(() => {});
