/* Kho 16 Truyện Cổ Tích Việt Nam & Ngụ Ngôn Kinh Điển Tương Tác cho Lucie & Lucas
   Thuần ES5 — Tương thích tuyệt đối Smart TV LG (Chrome 68) & mọi trình duyệt */
(function (root) {
  "use strict";

  var TRUYEN = [
    /* ======================== 8 CỔ TÍCH & TRUYỀN THUYẾT VIỆT NAM ======================== */
    {
      ma: "ct-thanh-giong",
      nhom: "cotich",
      so: 1,
      tieu_de: "Thánh Gióng Nhổ Tre Đánh Giặc",
      phu_de: "Truyền thuyết anh hùng làng Phù Đổng",
      icon: "⚔️",
      the_bai: "Thẻ Chiến Mã Sắt Thánh Gióng",
      anh: "anh/ct-thanh-giong.jpg",
      mau: ["#1e1b4b", "#14532d", "#f59e0b"],
      canh: [
        {
          tieu: "Cậu bé kỳ lạ ở làng Gióng",
          mood: "lang_que",
          sfx: "lap-lanh",
          props: ["🌾", "🏡", "✨"],
          loi: "Ngày xửa ngày xưa, ở làng Phù Đổng có hai vợ chồng bác nông dân hiền lành sinh được một cậu bé khôi ngô. Lạ thay, đã lên ba tuổi mà cậu vẫn chẳng biết nói, chẳng biết cười, đặt đâu nằm đấy khiến cha mẹ vô cùng lo lắng."
        },
        {
          tieu: "Tiếng nói đầu tiên vang dội",
          mood: "le_hoi",
          sfx: "trong-tran",
          props: ["🥁", "📣", "⭐"],
          loi: "Bỗng một hôm, giặc Ân kéo sang xâm lược, nhà vua sai sứ giả đi khắp nơi tìm người tài cứu nước. Nghe tiếng rao ngoài ngõ, cậu bé bỗng cất tiếng nói rõ ràng: 'Mẹ ra mời sứ giả vào đây! Hãy xin nhà vua đúc cho ta một con ngựa sắt, một thanh roi sắt và một chiếc áo giáp sắt, ta sẽ phá tan lũ giặc!'"
        },
        {
          tieu: "Lớn nhanh như thổi nhờ cơm bà con",
          mood: "anh_hung",
          sfx: "suc-manh",
          props: ["🍚", "💪", "⚡"],
          loi: "Từ hôm đó, cậu bé ăn khỏe lạ thường, ăn hết bao nhiêu nồi cơm cà mà áo quần vừa may xong đã căng đứt chỉ. Bà con khắp làng ai cũng vui vẻ góp gạo, góp cà nuôi cậu lớn nhanh như thổi để kịp ngày ra trận!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "⚡ Tiếp Sức Cho Chú Gióng Lớn Nhanh!",
            huong_dan: "Con hãy bấm hoặc nhấn OK 5 lần thật nhanh để gửi cơm thơm giúp Gióng vươn vai thành tráng sĩ!",
            nut: "🍚 Tiếp sức cho Gióng!",
            muc_tieu: 5,
            bieu_tuong: "⚡",
            sfx: "suc-manh",
            loi_khen: "Tuyệt quá! Gióng vươn vai một cái cao hơn một trượng, rực sáng hào quang anh hùng!"
          }
        },
        {
          tieu: "Ngựa sắt phun lửa ra trận",
          mood: "chien_tran",
          sfx: "lua",
          props: ["🐴", "🔥", "⚔️"],
          loi: "Sứ giả mang ngựa sắt, giáp sắt và roi sắt tới. Tráng sĩ Gióng vươn vai mặc giáp, nhảy phóc lên lưng ngựa. Ngựa sắt hí vang trời, phun ra những luồng lửa đỏ rực rồi phi như bay thẳng ra chiến trường đánh tan giặc Ân."
        },
        {
          tieu: "Bụi tre ngà kỳ diệu",
          mood: "tre_xanh",
          sfx: "kiem",
          props: ["🎋", "✨", "🌟"],
          loi: "Đang lúc đánh giặc hăng say thì chiếc roi sắt bất ngờ gãy đôi! Gióng không hề nao núng, nhìn ngay sang bên đường thấy những cụm tre ngà óng vàng cứng cáp.",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🎋 Tình Huống Kịch Tính!",
            hoi: "Roi sắt gãy rồi, Thánh Gióng nên làm gì ngay lúc này?",
            dap: [
              { chu: "🎋 Nhổ ngay bụi tre ngà ven đường quật tan giặc!", dung: true, phan_hoi: "Đúng rồi! Bụi tre ngà trong tay Thánh Gióng quét sạch lũ giặc khỏi bờ cõi!" },
              { chu: "🪶 Dừng lại tìm keo dán roi sắt cho lành đã", dung: false, phan_hoi: "Hihi, đợi dán keo thì giặc chạy mất tiêu rồi! Con chọn cách dũng mãnh hơn nhé!" },
              { chu: "🎈 Thổi bong bóng bay tặng lũ giặc", dung: false, phan_hoi: "Ối, bong bóng chỉ để chơi hội thôi! Thử chọn vũ khí xanh rì ven đường xem nào!" }
            ]
          }
        },
        {
          tieu: "Bay về trời để lại huyền thoại",
          mood: "bau_troi",
          sfx: "thang",
          props: ["☁️", "🌟", "🏆"],
          loi: "Đuổi sạch bóng giặc xong, Thánh Gióng phi ngựa lên đỉnh núi Sóc Sơn, cởi bỏ áo giáp sắt rồi cả người lẫn ngựa từ từ bay lên trời xanh. Những bụi tre bị lửa ngựa sắt hun nóng từ đó ngả màu vàng óng tuyệt đẹp, gọi là tre đằng ngà!"
        }
      ],
      bai_hoc: "Lòng yêu nước, tinh thần dũng cảm và sự đoàn kết của cả cộng đồng tạo nên sức mạnh phi thường!",
      hoi_lucie: [
        { cau: "Khi roi sắt bị gãy giữa trận, Thánh Gióng đã dùng gì để tiếp tục đánh giặc?", dung: "Nhổ những bụi tre ngà bên đường", sai: ["Quay về nhà xin roi khác", "Dùng khiên gỗ"] },
        { cau: "Ai đã chung tay góp gạo, góp cà nuôi Thánh Gióng lớn nhanh?", dung: "Bà con hàng xóm khắp cả làng", sai: ["Chỉ có sứ giả của nhà vua", "Một chú chim đại bàng"] }
      ],
      hoi_lucas: [
        { cau: "Thánh Gióng cưỡi con vật nào ra trận?", dung: "Ngựa sắt phun lửa", sai: ["Voi trắng", "Rùa vàng"] },
        { cau: "Đánh tan giặc xong, Thánh Gióng bay về đâu?", dung: "Bay lên trời từ đỉnh núi Sóc Sơn", sai: ["Đi ra biển bơi", "Về ngủ dưới gốc đa"] }
      ]
    },

    {
      ma: "ct-son-tinh",
      nhom: "cotich",
      so: 2,
      tieu_de: "Sơn Tinh – Thủy Tinh",
      phu_de: "Cuộc so tài giữa Thần Núi và Thần Nước",
      icon: "⛰️",
      the_bai: "Thẻ Thần Núi Sơn Tinh",
      anh: "anh/ct-son-tinh.jpg",
      mau: ["#064e3b", "#0369a1", "#10b981"],
      canh: [
        {
          tieu: "Hai vị thần tài giỏi cùng đến cầu hôn",
          mood: "le_hoi",
          sfx: "lap-lanh",
          props: ["👑", "⛰️", "🌊"],
          loi: "Đời Vua Hùng thứ mười tám có công chúa Mỵ Nương xinh đẹp, hiền dịu như hoa mai. Một ngày nọ, có hai chàng trai khôi ngô tuấn tú đến xin cưới: Sơn Tinh ở núi Tản Viên có phép dời non lấp bể, còn Thủy Tinh ở biển sâu có phép gọi gió hô mưa."
        },
        {
          tieu: "Sính lễ đặc biệt của Vua Hùng",
          mood: "lang_que",
          sfx: "trong-tran",
          props: ["🐘", "🐓", "🐴"],
          loi: "Hai vị thần ai cũng ngang tài ngang sức, Vua Hùng bèn nghĩ ra một thử thách: sáng mai ai mang đủ lễ vật quý hiếm đến trước sẽ được rước công chúa Mỵ Nương về dinh!",
          tuong_tac: {
            loai: "chon",
            tieu_de: "👑 Đố Con Biết Lễ Vật Của Vua Hùng!",
            hoi: "Vua Hùng dặn mang sính lễ gồm những gì?",
            dap: [
              { chu: "🐘 Voi chín ngà, Gà chín cựa, Ngựa chín hồng mao", dung: true, phan_hoi: "Xuất sắc quá! Con nhớ chuẩn từng chi tiết truyền thuyết luôn!" },
              { chu: "🍦 Chín que kem sô-cô-la và chín gói bim bim", dung: false, phan_hoi: "Haha nghe ngon bụng quá, nhưng Vua Hùng thích những con vật kỳ diệu cơ!" },
              { chu: "🚗 Chín chiếc siêu xe đua thể thao", dung: false, phan_hoi: "Thời Vua Hùng chưa có siêu xe đâu bé ơi, thử chọn lại nha!" }
            ]
          }
        },
        {
          tieu: "Sơn Tinh đến sớm rước công chúa",
          mood: "tre_xanh",
          sfx: "gioi",
          props: ["🌅", "💐", "✨"],
          loi: "Sáng sớm tinh mơ, khi sương mai còn lấp lánh trên ngọn cỏ, Sơn Tinh đã mang đầy đủ lễ vật quý báu tới trước và vui mừng rước công chúa Mỵ Nương về ngọn núi Tản Viên xanh ngát."
        },
        {
          tieu: "Thủy Tinh nổi giận dâng nước lũ",
          mood: "bien_song",
          sfx: "set",
          props: ["🌊", "⚡", "🌧️"],
          loi: "Đến sau không cưới được công chúa, Thủy Tinh đùng đùng nổi giận, hô mưa gọi gió, dâng nước sông cuồn cuộn ngập trắng đồng ruộng để đuổi theo Sơn Tinh!"
        },
        {
          tieu: "Nước dâng bao nhiêu, núi cao bấy nhiêu",
          mood: "anh_hung",
          sfx: "suc-manh",
          props: ["⛰️", "✨", "💪"],
          loi: "Thấy nước lũ dâng sát chân núi, Sơn Tinh bình tĩnh vung tay phép thuật, nâng từng ngọn đồi, từng dãy núi cao vút lên trời xanh để bảo vệ dân làng!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "⛰️ Giúp Sơn Tinh Nâng Núi Chống Lũ!",
            huong_dan: "Bấm hoặc nhấn OK 5 lần liên tiếp để nâng núi Tản Viên cao vượt sóng dữ của Thủy Tinh!",
            nut: "⛰️ Nâng núi lên cao!",
            muc_tieu: 5,
            bieu_tuong: "⛰️",
            sfx: "nhay",
            loi_khen: "Hoan hô! Ngọn núi vươn cao chọc trời, Thủy Tinh đành chịu thua rút nước về biển!"
          }
        },
        {
          tieu: "Bình yên trở lại non sông",
          mood: "bau_troi",
          sfx: "thang",
          props: ["🌈", "☀️", "🏡"],
          loi: "Đánh mãi suốt nhiều ngày không thắng nổi Sơn Tinh, Thủy Tinh đành thu quân rút về biển sâu. Câu chuyện cũng nhắc ông cha ta luôn đoàn kết đắp đê phòng chống lũ lụt mỗi mùa mưa bão."
        }
      ],
      bai_hoc: "Bình tĩnh, chuẩn bị chu đáo và kiên cường trước thử thách sẽ giúp ta chiến thắng mọi khó khăn!",
      hoi_lucie: [
        { cau: "Vì sao Sơn Tinh thắng Thủy Tinh trong cuộc giao tranh nước lũ?", dung: "Vì nước dâng cao bao nhiêu Sơn Tinh lại nâng núi cao bấy nhiêu", sai: ["Vì Thủy Tinh quên mang mưa", "Vì Sơn Tinh dùng thuyền buồm"] },
        { cau: "Truyền thuyết Sơn Tinh – Thủy Tinh giải thích hiện tượng thiên nhiên nào ở nước ta?", dung: "Hiện tượng lũ lụt hằng năm và tinh thần đắp đê chống lũ", sai: ["Hiện tượng tuyết rơi mùa hè", "Hiện tượng nhật thực"] }
      ],
      hoi_lucas: [
        { cau: "Ai là Thần Núi trong câu chuyện này?", dung: "Sơn Tinh", sai: ["Thủy Tinh", "Chú Cuội"] },
        { cau: "Ai là người mang lễ vật đến sớm trước để cưới công chúa Mỵ Nương?", dung: "Sơn Tinh", sai: ["Thủy Tinh", "Thạch Sanh"] }
      ]
    },

    {
      ma: "ct-cay-khe",
      nhom: "cotich",
      so: 3,
      tieu_de: "Cây Khế (Ăn Khế Trả Vàng)",
      phu_de: "Ở hiền gặp lành, chớ tham lam quá mức",
      icon: "⭐",
      the_bai: "Thẻ Chim Phượng Hoàng Cây Khế",
      anh: "anh/ct-cay-khe.jpg",
      mau: ["#78350f", "#15803d", "#facc15"],
      canh: [
        {
          tieu: "Hai anh em và cây khế ngọt",
          mood: "lang_que",
          sfx: "lap-lanh",
          props: ["⭐", "🌳", "🏡"],
          loi: "Ngày xưa có hai anh em nhà kia. Khi cha mẹ mất, người anh tham lam chiếm hết ruộng vườn nhà cửa to đẹp, chỉ chia cho người em hiền lành một túp lều tranh nhỏ và duy nhất một cây khế ở góc vườn."
        },
        {
          tieu: "Chú chim Phượng Hoàng kỳ diệu",
          mood: "rung_xanh",
          sfx: "vut",
          props: ["🦅", "⭐", "✨"],
          loi: "Người em chăm chỉ tưới nước mỗi ngày nên cây khế sai trĩu quả vàng ươm ngọt lịm. Một sáng nọ, có chú chim khổng lồ lông ánh vàng rực rỡ bay xuống ăn khế. Người em chỉ nhẹ nhàng thưa rằng nhà chỉ có mỗi cây khế ấy để sinh sống.",
          tuong_tac: {
            loai: "cham",
            tieu_de: "⭐ Hái Khế Vàng Mời Chim Phượng Hoàng!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần để hái 5 quả khế chín vàng thơm ngon mời chim bạn nhé!",
            nut: "⭐ Hái quả khế vàng!",
            muc_tieu: 5,
            bieu_tuong: "⭐",
            sfx: "xu",
            loi_khen: "Ngọt quá! Chim Phượng Hoàng cất tiếng đáp: 'Ăn một quả, trả cục vàng, may túi ba gang mang đi mà đựng!'"
          }
        },
        {
          tieu: "Chiếc túi ba gang vừa vặn",
          mood: "le_hoi",
          sfx: "mo-hoi",
          props: ["👜", "🪙", "✨"],
          loi: "Nghe lời chim dặn, vợ chồng người em thật thà ngồi khâu chiếc túi vải. Theo con, hai vợ chồng nên may chiếc túi cỡ nào?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "👜 Chọn Kích Cỡ Chiếc Túi!",
            hoi: "Chim Phượng Hoàng dặn may túi mấy gang nhỉ?",
            dap: [
              { chu: "👜 May đúng chiếc túi ba gang gọn nhẹ theo lời chim!", dung: true, phan_hoi: "Đúng rồi! Thật thà và biết đủ mới là người khôn ngoan nhất!" },
              { chu: "🎒 May túi mười hai gang thật khổng lồ để lấy cho nhiều!", dung: false, phan_hoi: "Úi chà, túi nặng quá chim sẽ bay không nổi đâu con ơi! Chọn lại chiếc túi vừa vặn nhé!" }
            ]
          }
        },
        {
          tieu: "Chuyến bay tới đảo vàng rực rỡ",
          mood: "bau_troi",
          sfx: "xu",
          props: ["🦅", "🏝️", "💎"],
          loi: "Chim Phượng Hoàng cõng người em bay qua biển xanh đến hòn đảo lấp lánh châu báu. Người em chỉ nhặt vừa đủ một túi ba gang rồi cưỡi chim bay về. Từ đó gia đình em trở nên giàu có và luôn giúp đỡ bà con nghèo khó trong làng."
        },
        {
          tieu: "Bài học cho người anh tham lam",
          mood: "bien_song",
          sfx: "sam",
          props: ["🎒", "🌊", "😅"],
          loi: "Thấy em giàu có, người anh vội đòi đổi hết nhà to lấy túp lều và cây khế. Khi chim tới ăn và dặn may túi ba gang, người anh tham lam lại may hẳn chiếc túi mười hai gang nhét đầy vàng nặng trĩu. Bay giữa biển, túi quá nặng làm chim chao đảo, vàng rơi hết xuống biển còn người anh ướt sũng dạt vào bờ, từ đó mới tỉnh ngộ bỏ thói tham lam."
        }
      ],
      bai_hoc: "Sống hiền lành, thật thà và biết đủ sẽ luôn gặp điều tốt đẹp; còn tính tham lam chỉ tự làm hại chính mình!",
      hoi_lucie: [
        { cau: "Chim Phượng Hoàng đã nói câu thần kỳ gì với người em?", dung: "Ăn một quả, trả cục vàng, may túi ba gang mang đi mà đựng", sai: ["Ăn một quả, trả một con ngựa sắt", "May túi càng to càng tốt"] },
        { cau: "Sau khi có vàng, người em đã làm gì đáng khen nhất?", dung: "Chia sẻ, giúp đỡ bà con nghèo khó trong làng", sai: ["Giấu kín không cho ai biết", "Đòi lấy lại nhà của người anh"] }
      ],
      hoi_lucas: [
        { cau: "Người em hiền lành đã may chiếc túi mấy gang?", dung: "Túi ba gang", sai: ["Túi mười hai gang", "Túi một trăm gang"] },
        { cau: "Con vật nào đã bay đến ăn khế và đưa người em đi lấy vàng?", dung: "Chim Phượng Hoàng khổng lồ", sai: ["Chú mèo con", "Con cá vàng"] }
      ]
    },

    {
      ma: "ct-banh-chung",
      nhom: "cotich",
      so: 4,
      tieu_de: "Sự Tích Bánh Chưng, Bánh Giầy",
      phu_de: "Tấm lòng hiếu thảo của hoàng tử Lang Liêu",
      icon: "🎋",
      the_bai: "Thẻ Hoàng Tử Lang Liêu",
      anh: "anh/ct-banh-chung.jpg",
      mau: ["#7f1d1d", "#14532d", "#f59e0b"],
      canh: [
        {
          tieu: "Lời truyền của Vua Hùng đời thứ sáu",
          mood: "le_hoi",
          sfx: "trong-tran",
          props: ["👑", "🏮", "🌸"],
          loi: "Đời Vua Hùng thứ sáu, khi giặc giã đã yên, nhà vua muốn chọn người con xứng đáng nối ngôi. Vua gọi các hoàng tử lại dặn: 'Ai tìm được món lễ vật dâng cúng tổ tiên thật ý nghĩa nhân dịp lễ Tết sẽ được truyền ngôi báu!'"
        },
        {
          tieu: "Ước mơ giản dị của Lang Liêu",
          mood: "lang_que",
          sfx: "lap-lanh",
          props: ["🌾", "🌙", "✨"],
          loi: "Các hoàng tử khác đua nhau lên rừng xuống biển săn tìm sơn hào hải vị quý hiếm. Riêng hoàng tử thứ mười tám là Lang Liêu vốn hiền lành, sống gần gũi với đồng ruộng, cứ trăn trở mãi vì nhà mình chỉ có lúa nếp thơm và đậu xanh."
        },
        {
          tieu: "Giấc mơ vị thần mách bảo",
          mood: "dem_trang",
          sfx: "mo-hoi",
          props: ["✨", "🟩", "⚪"],
          loi: "Đêm ấy, Lang Liêu nằm mơ thấy một vị thần hiền từ bảo: 'Trên đời này không gì quý bằng hạt gạo nuôi sống con người. Con hãy lấy gạo nếp thơm gói thành hai thứ bánh tượng trưng cho Đất và Trời!'",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🎋 Giải Mã Hình Dáng Hai Chiếc Bánh!",
            hoi: "Bánh Chưng và Bánh Giầy có hình dáng gì để tượng trưng cho Đất và Trời?",
            dap: [
              { chu: "🟩 Bánh Chưng hình vuông (Đất), Bánh Giầy hình tròn (Trời)", dung: true, phan_hoi: "Chuẩn không cần chỉnh! Trời tròn Đất vuông, chan chứa biết bao tình yêu quê hương!" },
              { chu: "⭐ Cả hai bánh đều nặn hình ngôi sao năm cánh", dung: false, phan_hoi: "Hình ngôi sao cũng xinh lắm, nhưng ngày Tết bánh cổ truyền hình vuông và hình tròn cơ!" }
            ]
          }
        },
        {
          tieu: "Gói bánh thơm lừng bên bếp lửa hồng",
          mood: "le_hoi",
          sfx: "lua",
          props: ["🔥", "🍃", "🎋"],
          loi: "Lang Liêu chọn gạo nếp trắng ngần, đậu xanh vàng ruộm, thịt lợn béo ngậy gói trong lá dong xanh mướt thành Bánh Chưng vuông vức, và giã xôi nếp thật mịn nặn thành Bánh Giầy trắng tròn!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🔥 Nhóm Lửa Nấu Nồi Bánh Chưng Ngày Tết!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần để giữ lửa hồng đun nồi bánh chưng chín rền thơm phức nhé!",
            nut: "🔥 Thêm củi nấu bánh!",
            muc_tieu: 5,
            bieu_tuong: "🔥",
            sfx: "lua",
            loi_khen: "Oa, hương lá dong và gạo nếp thơm lừng cả cung điện rồi!"
          }
        },
        {
          tieu: "Món quà hiếu thảo cảm động Vua Hùng",
          mood: "bau_troi",
          sfx: "thang",
          props: ["👑", "🌸", "🏆"],
          loi: "Ngày lễ đến, Vua Hùng nếm thử Bánh Chưng, Bánh Giầy vừa dẻo thơm vừa hàm chứa đạo lý biết ơn trời đất và hạt gạo của nông dân. Vua vô cùng cảm động, truyền ngôi cho Lang Liêu. Từ đó, mỗi dịp Tết đến xuân về, nhà nhà người Việt lại gói bánh chưng xanh!"
        }
      ],
      bai_hoc: "Món quà quý giá nhất không phải thứ đắt tiền, mà là tấm lòng hiếu thảo, trân trọng công sức lao động!",
      hoi_lucie: [
        { cau: "Bánh Chưng hình vuông bọc lá dong xanh tượng trưng cho điều gì?", dung: "Tượng trưng cho Mặt Đất và cỏ cây muôn loài", sai: ["Tượng trưng cho mây trắng", "Tượng trưng cho viên gạch xây nhà"] },
        { cau: "Vì sao Vua Hùng lại chọn Lang Liêu nối ngôi thay vì các hoàng tử mang sơn hào hải vị?", dung: "Vì bánh của Lang Liêu vừa ngon vừa thể hiện lòng biết ơn trời đất và hạt gạo", sai: ["Vì Lang Liêu làm bánh nhanh nhất", "Vì Lang Liêu có nhiều vàng nhất"] }
      ],
      hoi_lucas: [
        { cau: "Bánh Chưng ngày Tết có hình gì?", dung: "Hình vuông màu xanh lá dong", sai: ["Hình tam giác", "Hình chữ nhật dài"] },
        { cau: "Ai là vị hoàng tử đã sáng tạo ra Bánh Chưng, Bánh Giầy?", dung: "Hoàng tử Lang Liêu", sai: ["Thánh Gióng", "Sơn Tinh"] }
      ]
    },

    {
      ma: "ct-thach-sanh",
      nhom: "cotich",
      so: 5,
      tieu_de: "Thạch Sanh & Cây Đàn Thần",
      phu_de: "Dũng cảm, thật thà và tiếng đàn kỳ diệu",
      icon: "🎸",
      the_bai: "Thẻ Cây Đàn Thần Thạch Sanh",
      anh: "anh/ct-thach-sanh.jpg",
      mau: ["#1e1b4b", "#0f766e", "#f59e0b"],
      canh: [
        {
          tieu: "Chàng tiều phu hiền lành dưới gốc đa",
          mood: "rung_xanh",
          sfx: "lap-lanh",
          props: ["🌳", "🪓", "✨"],
          loi: "Ngày xưa ở quận Cao Bình có chàng Thạch Sanh mồ côi cha mẹ, sống một mình dưới gốc cây đa cổ thụ, gia tài chỉ có chiếc rìu sắt nhưng tính tình cực kỳ thật thà, tốt bụng và khỏe mạnh vô song."
        },
        {
          tieu: "Giải cứu công chúa và kết bạn Đại Bàng",
          mood: "anh_hung",
          sfx: "kiem",
          props: ["🏹", "👑", "⚔️"],
          loi: "Thạch Sanh dũng cảm đánh đuổi yêu quái Chằn Tinh bảo vệ dân làng, rồi dùng cung tên vàng vượt hang sâu cứu công chúa Quỳnh Nga và còn cứu cả thái tử con Vua Thủy Tề! Cảm kích lòng tốt của chàng, Vua Thủy Tề tặng Thạch Sanh một cây đàn thần kỳ diệu và một niêu cơm thần."
        },
        {
          tieu: "Tiếng đàn thần vang lên giải oan",
          mood: "dem_trang",
          sfx: "gioi",
          props: ["🎵", "✨", "🌟"],
          loi: "Kẻ gian Lý Thông lừa cướp công của Thạch Sanh, làm công chúa buồn bã không nói một lời. Một đêm trăng sáng, Thạch Sanh ngồi gảy cây đàn thần — từng nốt nhạc trong trẻo cất lên kể lại toàn bộ sự thật khiến công chúa bật cười rạng rỡ!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🎵 Gảy Cây Đàn Thần Cùng Thạch Sanh!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần để ngân lên 5 nốt nhạc phép thuật chạm tới trái tim công chúa nhé!",
            nut: "🎵 Gảy dây đàn thần!",
            muc_tieu: 5,
            bieu_tuong: "🎵",
            sfx: "lap-lanh",
            loi_khen: "Tiếng đàn ngọt ngào vang vọng khắp hoàng cung! Công chúa nhận ngay ra ân nhân thật sự của mình!"
          }
        },
        {
          tieu: "Niêu cơm thần ăn mãi không hết",
          mood: "le_hoi",
          sfx: "mo-hoi",
          props: ["🍚", "✨", "🎉"],
          loi: "Sau này, quân đội mười tám nước chư hầu kéo đến ghen tỵ. Thạch Sanh không cần đánh nhau chảy máu mà gảy tiếng đàn hòa bình làm họ nhớ quê hương, rồi mang ra một báu vật kỳ lạ mời tất cả ăn no nê!",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🍚 Báu Vật Kỳ Diệu Của Thạch Sanh!",
            hoi: "Thạch Sanh đã đãi hàng vạn binh lính bằng món bảo bối nào?",
            dap: [
              { chu: "🍚 Niêu cơm thần bé xíu nhưng xới mãi vẫn đầy ắp cơm nóng!", dung: true, phan_hoi: "Đỉnh quá! Niêu cơm thần làm quân 18 nước tâm phục khẩu phục và vui vẻ giảng hòa!" },
              { chu: "🍕 Một chiếc bánh pizza khổng lồ to bằng sân vận động", dung: false, phan_hoi: "Hihi pizza ngon thật đấy nhưng bảo bối cổ tích của Thạch Sanh là niêu cơm cơ!" }
            ]
          }
        },
        {
          tieu: "Kết thúc hạnh phúc cho người tốt bụng",
          mood: "bau_troi",
          sfx: "thang",
          props: ["👑", "🎊", "🌈"],
          loi: "Nhà vua xử phạt kẻ gian Lý Thông, còn Thạch Sanh hiền hậu được cưới công chúa Quỳnh Nga và cùng nhau xây dựng đất nước thái bình, ấm no hạnh phúc mãi mãi."
        }
      ],
      bai_hoc: "Sống lương thiện, dũng cảm và yêu chuộng hòa bình thì dù gặp oan ức cũng sẽ có ngày sáng tỏ và được đền đáp!",
      hoi_lucie: [
        { cau: "Nhờ báu vật nào mà công chúa Quỳnh Nga nhận ra ân nhân cứu mình là Thạch Sanh?", dung: "Tiếng đàn thần kể lại sự thật", sai: ["Chiếc rìu sắt", "Một bức thư gửi qua bồ câu"] },
        { cau: "Thạch Sanh đã đối đãi với quân mười tám nước bằng cách nào thật nhân hậu?", dung: "Gảy tiếng đàn hòa bình và mời ăn niêu cơm thần không bao giờ vơi", sai: ["Dùng cung tên bắn đuổi đi", "Xây tường thật cao"] }
      ],
      hoi_lucas: [
        { cau: "Chiếc niêu cơm thần của Thạch Sanh có điều gì kỳ lạ?", dung: "Ăn mãi mà cơm vẫn đầy ắp không hết", sai: ["Tự biết bay lên trời", "Biến thành viên kim cương"] },
        { cau: "Thạch Sanh là người có tính cách thế nào?", dung: "Hiền lành, thật thà và dũng cảm", sai: ["Lười biếng và tham lam", "Hay bắt nạt bạn nhỏ"] }
      ]
    },

    {
      ma: "ct-tam-cam",
      nhom: "cotich",
      so: 6,
      tieu_de: "Cô Tấm Hiền Lành & Cá Bống Vàng",
      phu_de: "Bản cổ tích ấm áp về lòng nhân hậu và niềm tin",
      icon: "👑",
      the_bai: "Thẻ Chiếc Hài Tiên Cô Tấm",
      anh: "anh/ct-tam-cam.jpg",
      mau: ["#831843", "#0369a1", "#f472b6"],
      canh: [
        {
          tieu: "Cô Tấm chăm chỉ và chú cá Bống nhỏ",
          mood: "lang_que",
          sfx: "lap-lanh",
          props: ["🐠", "🌸", "✨"],
          loi: "Ngày xưa có cô bé tên Tấm rất ngoan ngoãn, siêng năng, mỗi ngày đều phụ giúp làm việc nhà không hề kêu than. Một hôm đi bắt tép ngoài đồng, Tấm bắt được một chú cá Bống nhỏ xinh lấp lánh như ánh nắng nên mang về thả dưới giếng nước mát làm bạn."
        },
        {
          tieu: "Khúc hát gọi cá Bống mỗi bữa cơm",
          mood: "bien_song",
          sfx: "xu",
          props: ["🐠", "🍚", "💧"],
          loi: "Ngày nào Tấm cũng dành một ít cơm ngon ra bờ giếng khe khẽ hát: 'Bống bống bang bang, lên ăn cơm vàng cơm bạc nhà ta!' Nghe tiếng hát dịu dàng, cá Bống lại ngoi lên tung tăng vui đùa cùng Tấm.",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🐠 Gọi Cá Bống Vàng Lên Ăn Cơm!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần để rắc 5 hạt cơm vàng gọi bạn cá Bống bơi lên tung tăng nhé!",
            nut: "🍚 Bống bống bang bang!",
            muc_tieu: 5,
            bieu_tuong: "🐠",
            sfx: "xu",
            loi_khen: "Cá Bống quẫy đuôi lấp lánh thích thú quá! Cảm ơn bé thật tốt bụng!"
          }
        },
        {
          tieu: "Đàn chim sẻ và phép màu của Ông Bụt",
          mood: "rung_xanh",
          sfx: "gioi",
          props: ["🐦", "✨", "👗"],
          loi: "Ngày lễ hội làng đến, Tấm bị bắt ở nhà nhặt một thúng thóc lẫn gạo đầy ắp mới được đi chơi. Tấm buồn bã bật khóc thì Ông Bụt hiền hậu hiện ra, gọi cả đàn chim sẻ bay xuống nhặt thoăn thoắt xong ngay, lại còn ban cho Tấm bộ áo váy lụa và đôi hài thêu lấp lánh!"
        },
        {
          tieu: "Chiếc hài tiên bên bến nước",
          mood: "le_hoi",
          sfx: "mo-hoi",
          props: ["👠", "✨", "👑"],
          loi: "Trên đường vội đi trẩy hội qua cây cầu nhỏ, Tấm chẳng may đánh rơi một vật rất đặc biệt xuống bên bờ suối, đúng lúc đoàn kiệu của nhà vua đi ngang qua nhặt được!",
          tuong_tac: {
            loai: "chon",
            tieu_de: "👠 Đố Con Cô Tấm Đánh Rơi Gì Nhé!",
            hoi: "Nhà vua đã nhặt được món đồ xinh đẹp nào của cô Tấm?",
            dap: [
              { chu: "👠 Chiếc hài thêu kim tuyến bé xíu lấp lánh!", dung: true, phan_hoi: "Chính xác! Cả hội làng thử chẳng ai vừa, duy chỉ đôi chân cô Tấm đi vừa in!" },
              { chu: "🎒 Chiếc ba lô đựng sách vở lớp 3", dung: false, phan_hoi: "Hihi, đấy là cặp sách của Lucie đi học rồi! Cô Tấm đánh rơi chiếc hài cơ!" }
            ]
          }
        },
        {
          tieu: "Vườn thị thơm và hạnh phúc đoàn viên",
          mood: "bau_troi",
          sfx: "thang",
          props: ["🍑", "🏡", "💖"],
          loi: "Trải qua bao thử thách mà vẫn luôn giữ trái tim hiền lành, Tấm ẩn mình trong quả thị chín thơm vàng ươm rơi vào bị của bà lão bán nước nhân hậu. Một ngày nọ nhà vua ghé quán, nhận ra miếng trầu têm cánh phượng tuyệt khéo của cô Tấm nên vui mừng đón nàng về cung sống hạnh phúc bên mọi người."
        }
      ],
      bai_hoc: "Người chăm chỉ, hiền lành và biết yêu thương vạn vật luôn được bạn bè và điều kỳ diệu che chở!",
      hoi_lucie: [
        { cau: "Ai đã giúp cô Tấm nhặt riêng thúng thóc lẫn gạo thật nhanh để kịp đi hội?", dung: "Ông Bụt gọi đàn chim sẻ xuống nhặt giúp", sai: ["Chú cá Bống", "Bà lão bán nước"] },
        { cau: "Trong phần cuối ấm áp, cô Tấm đã bước ra từ loại quả chín thơm nào?", dung: "Quả thị chín vàng thơm lừng", sai: ["Quả dưa hấu", "Quả xoài xanh"] }
      ],
      hoi_lucas: [
        { cau: "Cô Tấm đã nuôi người bạn nhỏ nào ở dưới giếng nước?", dung: "Chú cá Bống vàng", sai: ["Chú chó con", "Chú thỏ trắng"] },
        { cau: "Cô Tấm đánh rơi đồ vật gì trên đường đi hội làng?", dung: "Một chiếc hài thêu xinh đẹp", sai: ["Một chiếc ô màu đỏ", "Một chiếc mũ len"] }
      ]
    },

    {
      ma: "ct-chu-cuoi",
      nhom: "cotich",
      so: 7,
      tieu_de: "Sự Tích Chú Cuội Cung Trăng",
      phu_de: "Cây đa thần kỳ và ánh trăng đêm Rằm Trung Thu",
      icon: "🌕",
      the_bai: "Thẻ Cây Đa Cung Trăng",
      anh: "anh/ct-thach-sanh.jpg",
      mau: ["#0f172a", "#312e81", "#fde047"],
      canh: [
        {
          tieu: "Bí mật cây đa lá thần trong rừng sâu",
          mood: "rung_xanh",
          sfx: "lap-lanh",
          props: ["🌳", "🍃", "✨"],
          loi: "Ngày xưa có anh tiều phu tên Cuội rất tốt bụng. Một hôm vào rừng đốn củi, Cuội tình cờ nhìn thấy một cây đa nhỏ tỏa ánh sáng dịu nhẹ: hễ lá cây đa ấy đắp vào chỗ đau thì mọi vết thương của muông thú đều lành lại ngay lập tức!"
        },
        {
          tieu: "Đào cây đa quý mang về cứu giúp bà con",
          mood: "lang_que",
          sfx: "gioi",
          props: ["💧", "🌱", "💚"],
          loi: "Cuội mừng rỡ đào cả gốc cây đa thần mang về trồng ngay trước sân nhà để cứu giúp bà con quanh làng. Cuội nhớ lời dặn rất kỹ: chỉ được tưới bằng nước suối trong vắt mới giữ được phép màu của cây!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "💧 Tưới Nước Trong Mát Cho Cây Đa Thần!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần để tưới 5 giọt nước suối tinh khiết giúp cây đa thần tỏa sáng nhé!",
            nut: "💧 Tưới nước suối trong!",
            muc_tieu: 5,
            bieu_tuong: "💧",
            sfx: "lap-lanh",
            loi_khen: "Tuyệt vời! Tán lá đa xanh rì tỏa hương thơm dịu khắp cả xóm làng!"
          }
        },
        {
          tieu: "Sự cố nhỏ và phép màu bay lên trời",
          mood: "dem_trang",
          sfx: "vut",
          props: ["🌳", "🌬️", "⭐"],
          loi: "Một chiều nọ, lúc Cuội đang đi hái thuốc trên núi, vợ Cuội ở nhà vô tình quên lời dặn mà tưới nước rửa nồi đục vào gốc cây đa. Đất dưới gốc bỗng rung chuyển, cây đa thần từ từ nhổ rễ, tỏa ánh vàng rực rồi bay vút lên bầu trời đêm!"
        },
        {
          tieu: "Cuội níu rễ cây đa bay lên mặt trăng",
          mood: "dem_trang",
          sfx: "nhay",
          props: ["🌕", "🌳", "✨"],
          loi: "Vừa chạy về đến cổng thấy cây đa quý sắp bay mất, chú Cuội vội vàng làm gì nhỉ?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🌕 Chú Cuội Làm Gì Khi Cây Đa Bay Lên?",
            hoi: "Để giữ lại cây đa thần, chú Cuội đã hành động ra sao?",
            dap: [
              { chu: "🌳 Lao tới níu chặt rễ cây đa rồi bay thẳng lên tận Cung Trăng!", dung: true, phan_hoi: "Đúng rồi! Cây đa kéo cả chú Cuội bay thẳng lên mặt trăng tròn sáng vằng vặc!" },
              { chu: "📞 Gọi điện thoại bảo cây đa quay lại", dung: false, phan_hoi: "Hihi ngày xưa chưa có điện thoại đâu bé ơi, thử chọn lại nhé!" }
            ]
          }
        },
        {
          tieu: "Ngắm bóng chú Cuội mỗi đêm Trung Thu",
          mood: "dem_trang",
          sfx: "thang",
          props: ["🌕", "🏮", "🥮"],
          loi: "Từ đó, mỗi đêm Rằm tháng Tám trăng tròn sáng nhất năm, trẻ em Việt Nam lại rước đèn ông sao lung linh, ngước nhìn lên mặt trăng thấy bóng cây đa và chú Cuội đang mỉm cười vẫy tay xuống mặt đất!"
        }
      ],
      bai_hoc: "Hãy luôn giữ lời dặn cẩn thận, chăm sóc thiên nhiên sạch đẹp và yêu quý những lễ hội truyền thống quê hương!",
      hoi_lucie: [
        { cau: "Lá cây đa thần của chú Cuội có khả năng kỳ diệu gì?", dung: "Chữa lành vết thương và giúp đỡ mọi người", sai: ["Biến đá thành kẹo ngọt", "Làm trời đổ tuyết"] },
        { cau: "Vào dịp lễ nào trẻ em thường rước đèn ngắm trăng và nhớ đến chú Cuội?", dung: "Tết Trung Thu (Rằm tháng Tám)", sai: ["Ngày Quốc tế Thiếu nhi 1/6", "Ngày khai giảng"] }
      ],
      hoi_lucas: [
        { cau: "Chú Cuội đã bay lên đâu cùng với cây đa thần?", dung: "Lên Cung Trăng (Mặt Trăng)", sai: ["Lên đỉnh núi lửa", "Xuống đáy đại dương"] },
        { cau: "Muốn giữ cây đa thần, người ta phải tưới bằng gì?", dung: "Nước suối trong sạch", sai: ["Nước ngọt có ga", "Nước biển mặn"] }
      ]
    },

    {
      ma: "ct-cay-tre",
      nhom: "cotich",
      so: 8,
      tieu_de: "Cây Tre Trăm Đốt",
      phu_de: "Câu thần chú kỳ diệu 'Khắc nhập! Khắc xuất!'",
      icon: "🎋",
      the_bai: "Thẻ Thần Chú Cây Tre Trăm Đốt",
      anh: "anh/ct-thanh-giong.jpg",
      mau: ["#14532d", "#065f46", "#84cc16"],
      canh: [
        {
          tieu: "Anh Khoai chăm chỉ và lão phú ông keo kiệt",
          mood: "lang_que",
          sfx: "lap-lanh",
          props: ["🌾", "🏡", "💪"],
          loi: "Ngày xưa có anh nông dân tên Khoai khỏe mạnh, thật thà đi làm thuê cho nhà phú ông. Phú ông hứa hễ Khoai làm việc chăm chỉ ba năm sẽ thưởng lớn, nhưng đến hẹn lão lại bày trò làm khó: bắt Khoai vào rừng tìm một cây tre có đúng một trăm đốt mới chịu giữ lời!"
        },
        {
          tieu: "Ông Bụt tặng câu thần chú bí mật",
          mood: "tre_xanh",
          sfx: "mo-hoi",
          props: ["🎋", "✨", "🧙"],
          loi: "Anh Khoai lặn lội khắp rừng sâu mà chẳng thấy cây tre nào đủ trăm đốt, buồn bã ngồi khóc. Bỗng Ông Bụt hiện lên bảo: 'Con hãy chặt đúng một trăm đốt tre rời xếp cạnh nhau, rồi đọc hai câu thần chú ta dạy!'"
        },
        {
          tieu: "Đọc đúng câu thần chú ghép tre",
          mood: "tre_xanh",
          sfx: "lap-lanh",
          props: ["✨", "🎋", "⚡"],
          loi: "Một trăm đốt tre đã xếp ngay ngắn trên thảm cỏ xanh rồi! Con hãy giúp anh Khoai nhớ câu thần chú ghép dính trăm đốt tre nhé!",
          tuong_tac: {
            loai: "chon",
            tieu_de: "✨ Thần Chú Ghép Cây Tre Trăm Đốt!",
            hoi: "Để một trăm đốt tre tự động dính liền thành một cây dài, anh Khoai đọc câu gì?",
            dap: [
              { chu: "🎋 'Khắc nhập! Khắc nhập!'", dung: true, phan_hoi: "Vùuu! Kỳ diệu quá! Trăm đốt tre tự bay lại dính chặt thành cây tre trăm đốt thẳng tắp!" },
              { chu: "🎈 'Vừng ơi mở cửa ra!'", dung: false, phan_hoi: "Câu đó là mở hang kho báu của Alibaba mất rồi bé ơi! Thử chọn thần chú của Ông Bụt nha!" }
            ]
          }
        },
        {
          tieu: "Ghép liền trăm đốt tre kỳ diệu",
          mood: "anh_hung",
          sfx: "suc-manh",
          props: ["🎋", "🌟", "✨"],
          loi: "Cây tre dài quá vác về sao được? Ông Bụt cười bảo: 'Đọc Khắc xuất thì tre tách ra thành hai bó gọn nhẹ để gánh về, tới sân nhà phú ông lại đọc Khắc nhập!'",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🎋 Đọc 'Khắc Nhập' Làm Tre Dính Liền!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần để hô vang 'Khắc nhập!' ghép nối cây tre trăm đốt giữa sân nhà phú ông!",
            nut: "✨ KHẮC NHẬP!",
            muc_tieu: 5,
            bieu_tuong: "🎋",
            sfx: "nhay",
            loi_khen: "Rắc rắc rắc! Cây tre trăm đốt dựng thẳng lên làm lão phú ông tròn mắt kinh ngạc!"
          }
        },
        {
          tieu: "Bài học giữ chữ tín cho lão phú ông",
          mood: "le_hoi",
          sfx: "thang",
          props: ["🎉", "🎋", "😄"],
          loi: "Lão phú ông định lật lọng không chịu nhận tre thì anh Khoai đọc 'Khắc nhập!' khiến lão dính tịt vào cây tre không gỡ ra nổi! Hoảng quá, phú ông vội xin lỗi và hứa giữ đúng lời hứa thưởng xứng đáng cho công sức của anh Khoai. Anh đọc 'Khắc xuất!' thả lão ra, từ đó mọi người sống chan hòa, giữ chữ tín với nhau."
        }
      ],
      bai_hoc: "Đã hứa điều gì thì phải giữ trọn chữ tín; người thật thà chăm chỉ luôn có quý nhân giúp đỡ!",
      hoi_lucie: [
        { cau: "Hai câu thần chú Ông Bụt dạy anh Khoai có tác dụng gì khác nhau?", dung: "Khắc nhập để ghép dính lại, Khắc xuất để tách rời ra", sai: ["Cả hai đều để làm tre bay lên trời", "Để biến tre thành vàng"] },
        { cau: "Vì sao lão phú ông phải nhận lỗi và giữ đúng lời hứa với anh Khoai?", dung: "Vì bị câu thần chú Khắc nhập làm dính vào cây tre nên tỉnh ngộ", sai: ["Vì lão thích cây tre quá", "Vì trời đổ mưa lớn"] }
      ],
      hoi_lucas: [
        { cau: "Câu thần chú nào giúp ghép các đốt tre dính lại với nhau?", dung: "Khắc nhập! Khắc nhập!", sai: ["Úm ba la!", "Mở cửa ra!"] },
        { cau: "Lão phú ông bắt anh Khoai tìm cây tre có bao nhiêu đốt?", dung: "Một trăm đốt", sai: ["Ba đốt", "Mười đốt"] }
      ]
    },

    /* ======================== 8 TRUYỆN NGỤ NGÔN KINH ĐIỂN ======================== */
    {
      ma: "nn-rua-tho",
      nhom: "ngungon",
      so: 9,
      tieu_de: "Rùa và Thỏ Chạy Đua",
      phu_de: "Chậm mà chắc — Kiên trì sẽ chạm đích vinh quang!",
      icon: "🐢",
      the_bai: "Thẻ Rùa Nhỏ Kiên Trì",
      anh: "anh/nn-rua-tho.jpg",
      mau: ["#14532d", "#0284c7", "#fbbf24"],
      canh: [
        {
          tieu: "Lời thách đấu vui nhộn trong khu rừng",
          mood: "rung_xanh",
          sfx: "chuong-xe",
          props: ["🐰", "🐢", "🏁"],
          loi: "Trong khu rừng ngập nắng, chú Thỏ trắng chạy nhanh như gió lúc nào cũng khoe khoang: 'Chẳng ai chạy nhanh bằng tớ đâu!' Thấy Thỏ trêu chọc bước chân chậm rãi của mình, Rùa con mỉm cười hiền hòa nhận lời thi chạy đua tới gốc cây sồi lớn trên đồi."
        },
        {
          tieu: "Thỏ phóng như tên, Rùa kiên trì bước đều",
          mood: "lang_que",
          sfx: "vut",
          props: ["💨", "🐢", "🐿️"],
          loi: "Bác Cú Mèo thổi còi 'Tuýt!' bắt đầu. Thỏ phóng vút đi bỏ xa Rùa cả một đoạn đường dài. Ngoái lại chỉ thấy Rùa nhỏ đang cần mẫn bước từng bước một, Thỏ cười khì khì chủ quan lắm."
        },
        {
          tieu: "Giấc ngủ trưa tai hại dưới tán hoa",
          mood: "tre_xanh",
          sfx: "mo-hoi",
          props: ["🌸", "😴", "🐢"],
          loi: "Thấy gốc cây hoa anh đào mát rượi bên đường, Thỏ tự nhủ: 'Mình chợp mắt một tí xíu thôi, lúc dậy chạy mấy bước vẫn thắng Rùa!' Nói rồi Thỏ ngáy khò khò luôn. Còn Rùa nhỏ thấy Thỏ đang ngủ thì làm sao nhỉ?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🐢 Quyết Định Của Rùa Nhỏ!",
            hoi: "Đi ngang qua chỗ Thỏ đang ngủ say, Rùa nên làm gì?",
            dap: [
              { chu: "🐢 Không nản lòng, cứ kiên trì bước đều từng bước thẳng tới đích!", dung: true, phan_hoi: "Tuyệt đỉnh! Từng bước nhỏ kiên trì rồi cũng đưa Rùa vượt qua cả quãng đường dài!" },
              { chu: "😴 Nằm lăn ra ngủ cạnh Thỏ cho vui", dung: false, phan_hoi: "Ối, cả hai cùng ngủ thì bác Cú Mèo đợi tới tối mất! Con chọn cách chăm chỉ nhé!" }
            ]
          }
        },
        {
          tieu: "Những bước chân quyết định chạm vạch đích",
          mood: "le_hoi",
          sfx: "reo",
          props: ["🏁", "🐢", "📣"],
          loi: "Rùa con mồ hôi lấm tấm nhưng đôi mắt sáng rực quyết tâm, chỉ còn vài bước nữa là tới vạch đích rồi! Các bạn sóc và chim non reo hò vang cả khu rừng!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🏁 Cổ Vũ Rùa Nhỏ Về Đích Nào!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần liên tục để tiếp lửa cổ vũ Rùa con cán đích trước khi Thỏ tỉnh dậy!",
            nut: "🐢 Cố lên Rùa ơi!",
            muc_tieu: 5,
            bieu_tuong: "🏁",
            sfx: "nhay",
            loi_khen: "Vào đích rồi! Rùa con giơ hai tay chiến thắng trong tiếng vỗ tay rào rào của cả khu rừng!"
          }
        },
        {
          tieu: "Bài học quý của chú Thỏ trắng",
          mood: "bau_troi",
          sfx: "thang",
          props: ["🏆", "🐢", "🐰"],
          loi: "Thỏ giật mình tỉnh giấc, ba chân bốn cẳng chạy đuổi theo nhưng đã muộn — Rùa đã nhận chiếc cúp hoa tươi rồi! Thỏ đỏ mặt bắt tay chúc mừng Rùa và hiểu ra rằng: dù tài giỏi đến đâu mà kiêu ngạo, chủ quan thì vẫn sẽ thua người kiên trì, chăm chỉ."
        }
      ],
      bai_hoc: "Không kiêu ngạo khi giỏi giang, không bỏ cuộc khi xuất phát chậm — kiên trì mỗi ngày nhất định sẽ thành công!",
      hoi_lucie: [
        { cau: "Vì sao Thỏ chạy nhanh hơn rất nhiều nhưng cuối cùng lại thua Rùa?", dung: "Vì Thỏ kiêu ngạo, chủ quan nằm ngủ giữa đường", sai: ["Vì Thỏ bị lạc đường", "Vì Rùa đi xe đạp"] },
        { cau: "Đức tính đáng quý nhất của Rùa nhỏ trong câu chuyện là gì?", dung: "Kiên trì, bền bỉ không bỏ cuộc", sai: ["Chạy nhanh như gió", "Giỏi trèo cây"] }
      ],
      hoi_lucas: [
        { cau: "Trong cuộc thi chạy đua, ai là người về đích trước?", dung: "Chú Rùa nhỏ kiên trì", sai: ["Chú Thỏ trắng", "Bác Cú Mèo"] },
        { cau: "Thỏ đã làm gì giữa cuộc đua khiến mình bị thua?", dung: "Nằm ngủ dưới gốc cây", sai: ["Đứng hát tặng các bạn", "Đi hái cà rốt"] }
      ]
    },

    {
      ma: "nn-ech-gieng",
      nhom: "ngungon",
      so: 10,
      tieu_de: "Ếch Ngồi Đáy Giếng",
      phu_de: "Thế giới bao la lắm — Hãy khiêm tốn và ham học hỏi!",
      icon: "🐸",
      the_bai: "Thẻ Chú Ếch Khám Phá",
      anh: "anh/nn-ech-gieng.jpg",
      mau: ["#064e3b", "#1e3a8a", "#34d399"],
      canh: [
        {
          tieu: "Vị 'chúa tể' nhỏ xíu dưới đáy giếng",
          mood: "bien_song",
          sfx: "lap-lanh",
          props: ["🐸", "💧", "🪨"],
          loi: "Có một chú Ếch xanh sống lâu ngày dưới đáy một chiếc giếng đá cũ. Xung quanh Ếch chỉ có vài bạn nhái, cua và ốc bé tẹo. Mỗi lần Ếch cất tiếng 'Ộp ộp!' vang dội thành giếng, mấy bạn nhỏ đều giật mình khiến Ếch tưởng mình oai phong nhất thiên hạ!"
        },
        {
          tieu: "Bầu trời bé bằng chiếc nắp vung?",
          mood: "bau_troi",
          sfx: "mo-hoi",
          props: ["☁️", "🐸", "🥣"],
          loi: "Ngày nào chú Ếch cũng ngồi trên hòn đá rêu ngước mắt nhìn thẳng lên miệng giếng tròn xoe rồi tự đắc suy nghĩ. Đố con, từ đáy giếng nhìn lên, chú Ếch tưởng bầu trời to cỡ nào?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🥣 Góc Nhìn Của Chú Ếch!",
            hoi: "Ngồi dưới đáy giếng nhìn lên, chú Ếch tưởng bầu trời chỉ to bằng cái gì?",
            dap: [
              { chu: "🥣 Chỉ nhỏ xíu bằng chiếc nắp vung nồi thôi!", dung: true, phan_hoi: "Đúng rồi! Vì miệng giếng bé tròn xoe nên chú Ếch cứ tưởng cả bầu trời chỉ bé thế đấy!" },
              { chu: "🌍 Rộng lớn gấp triệu lần cánh đồng", dung: false, phan_hoi: "Ếch chưa từng ra ngoài nên chưa biết trời rộng mênh mông đâu! Con chọn lại nhé!" }
            ]
          }
        },
        {
          tieu: "Cơn mưa mùa hạ đưa Ếch ra thế giới mới",
          mood: "bien_song",
          sfx: "set",
          props: ["🌧️", "🌊", "🐸"],
          loi: "Một năm nọ, cơn mưa mùa hạ rào rào trút xuống làm nước trong giếng dâng tràn lên tận miệng, nhẹ nhàng đưa chú Ếch xanh trượt ra ngoài đồng cỏ rộng bát ngát!"
        },
        {
          tieu: "Choáng ngợp trước bầu trời bao la",
          mood: "lang_que",
          sfx: "gioi",
          props: ["🌈", "🦋", "🌻"],
          loi: "Vừa bước ra khỏi giếng, Ếch xanh vẫn quen thói ưỡn ngực bước nghênh ngang. Bỗng bác Trâu hiền lành đi ngang nhắc khéo: 'Này cháu Ếch ơi, coi chừng bước chân kẻo vấp nhé, hãy ngước nhìn lên cao xem kìa!'",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🐸 Nhảy Ra Khám Phá Cánh Đồng Xanh!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần giúp chú Ếch nhảy lên gò cỏ cao ngắm nhìn cả bầu trời rộng lớn nào!",
            nut: "🐸 Nhảy khám phá!",
            muc_tieu: 5,
            bieu_tuong: "🌈",
            sfx: "nhay",
            loi_khen: "Oa! Cánh đồng xanh bát ngát, chuồn chuồn bay rợp trời và bầu trời cao rộng vô cùng tận!"
          }
        },
        {
          tieu: "Chú Ếch học được tính khiêm tốn",
          mood: "bau_troi",
          sfx: "thang",
          props: ["📚", "🐸", "✨"],
          loi: "Nhìn bầu trời xanh mênh mông rộng gấp muôn vạn lần miệng giếng, Ếch xanh thẹn thùng cười xòa cảm ơn bác Trâu. Từ ngày ấy, Ếch không còn huênh hoang nữa mà chăm chỉ đi khắp cánh đồng kết bạn và học hỏi bao điều hay!"
        }
      ],
      bai_hoc: "Thế giới bên ngoài vô cùng rộng lớn — hãy luôn khiêm tốn, lắng nghe và ham học hỏi mỗi ngày!",
      hoi_lucie: [
        { cau: "Thành ngữ 'Ếch ngồi đáy giếng' dùng để nhắc nhở chúng ta tránh thói xấu nào?", dung: "Hiểu biết còn ít nhưng lại kiêu căng, chủ quan tưởng mình biết hết", sai: ["Thích đi bơi ngoài sông", "Thích ngắm bầu trời đêm"] },
        { cau: "Nhờ sự việc gì mà chú Ếch ra được khỏi chiếc giếng?", dung: "Cơn mưa to làm nước dâng tràn miệng giếng", sai: ["Ếch mọc đôi cánh bay lên", "Ếch đào đường hầm"] }
      ],
      hoi_lucas: [
        { cau: "Khi ngồi dưới đáy giếng, Ếch tưởng bầu trời to bằng cái gì?", dung: "Bằng cái nắp vung", sai: ["Bằng quả bóng đá", "Bằng ngôi nhà"] },
        { cau: "Khi ra khỏi giếng, chú Ếch phát hiện bầu trời thật sự thế nào?", dung: "Rộng lớn bao la vô cùng", sai: ["Nhỏ hơn cả cái giếng", "Tối om không có mây"] }
      ]
    },

    {
      ma: "nn-chan-cuu",
      nhom: "ngungon",
      so: 11,
      tieu_de: "Chú Bé Chăn Cừu Nói Dối",
      phu_de: "Lời nói thật là chiếc chìa khóa của niềm tin",
      icon: "🐑",
      the_bai: "Thẻ Trái Tim Trung Thực",
      anh: "anh/ct-cay-khe.jpg",
      mau: ["#15803d", "#0369a1", "#facc15"],
      canh: [
        {
          tieu: "Đàn cừu trắng trên ngọn đồi lộng gió",
          mood: "lang_que",
          sfx: "cuu",
          props: ["🐑", "🌿", "☀️"],
          loi: "Trên một sườn đồi cỏ xanh rì ven làng, có một chú bé được giao nhiệm vụ trông nom đàn cừu trắng muốt đáng yêu. Hằng ngày, các bác nông dân cày ruộng ngay dưới chân đồi luôn sẵn sàng chạy lên giúp đỡ mỗi khi chú bé cần."
        },
        {
          tieu: "Trò đùa không hay chút nào",
          mood: "lang_que",
          sfx: "mo-hoi",
          props: ["🐑", "🗣️", "🤔"],
          loi: "Một buổi trưa cảm thấy hơi chán, chú bé nảy ra ý định nghịch ngợm: muốn hét to 'Sói đến ăn cừu rồi, cứu cháu với!' để xem các bác nông dân hớt hải chạy lên cho vui. Con hãy khuyên bạn ấy nhé!",
          tuong_tac: {
            loai: "chon",
            tieu_de: "💚 Lời Khuyên Đúng Đắn Cho Bạn Nhỏ!",
            hoi: "Chú bé có nên kêu cứu giả để trêu mọi người không?",
            dap: [
              { chu: "💚 Tuyệt đối không! Nói dối sẽ làm mọi người mất lòng tin vào mình!", dung: true, phan_hoi: "Con giỏi quá! Trò đùa nói dối chẳng vui tẹo nào mà còn rất nguy hiểm nữa!" },
              { chu: "😜 Hét giả một hai lần chắc không sao đâu!", dung: false, phan_hoi: "Ôi nguy lắm con ạ! Nếu kêu giả vài lần, lúc cần giúp thật mọi người sẽ tưởng mình lại đùa đấy!" }
            ]
          }
        },
        {
          tieu: "Hai lần nói dối làm mất niềm tin",
          mood: "tre_xanh",
          sfx: "cuu",
          props: ["🏃", "🐑", "😅"],
          loi: "Vì không nghe lời khuyên, chú bé đã hét giả hai lần liền. Cả hai lần các bác nông dân bỏ cả công việc chạy thục mạng lên đồi, đến nơi chỉ thấy chú bé ôm bụng cười khoái chí. Các bác buồn lắm, lắc đầu đi xuống chân đồi."
        },
        {
          tieu: "Khi chú Sói rình mò thật sự xuất hiện",
          mood: "rung_xanh",
          sfx: "sam",
          props: ["🐺", "🐑", "📣"],
          loi: "Chiều hôm sau, một con Sói xám lấp ló bên bụi cây thật sự! Chú bé hoảng hốt kêu cứu nhưng mọi người tưởng chú lại bày trò trêu nên không chạy lên ngay. May mắn là chú bé nhanh trí thổi chiếc còi chăn cừu gọi đàn chó và dắt đàn cừu chạy nhanh về làng!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "📣 Thổi Còi Dẫn Đàn Cừu Về An Toàn!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần giúp chú bé thổi còi dẫn cả đàn cừu chạy thật nhanh về chuồng an toàn nhé!",
            nut: "📣 Dẫn đàn cừu về làng!",
            muc_tieu: 5,
            bieu_tuong: "🐑",
            sfx: "cuu",
            loi_khen: "May quá! Cả đàn cừu trắng đã về chuồng an toàn, Sói xám phải bỏ chạy vào rừng!"
          }
        },
        {
          tieu: "Lời xin lỗi chân thành và bài học nhớ đời",
          mood: "bau_troi",
          sfx: "thang",
          props: ["💖", "🤝", "🐑"],
          loi: "Về đến làng, chú bé chạy tới khoanh tay xin lỗi tất cả các bác nông dân và hứa từ nay về sau sẽ luôn thật thà, không bao giờ nói dối nữa. Ai cũng mỉm cười tha thứ khi thấy bạn nhỏ biết nhận lỗi và sửa sai!"
        }
      ],
      bai_hoc: "Luôn sống trung thực để được mọi người yêu quý và tin tưởng — đừng bao giờ nói dối dù chỉ để đùa!",
      hoi_lucie: [
        { cau: "Vì sao lần thứ ba khi Sói đến thật, các bác nông dân lại không chạy lên ngay?", dung: "Vì hai lần trước chú bé đã nói dối nên mọi người mất lòng tin", sai: ["Vì mọi người đi ngủ hết", "Vì ngọn đồi quá xa"] },
        { cau: "Sau bài học đó, chú bé đã làm hành động đáng khen nào?", dung: "Chân thành xin lỗi mọi người và hứa luôn nói thật", sai: ["Đổ lỗi cho đàn cừu", "Bỏ đi không chăn cừu nữa"] }
      ],
      hoi_lucas: [
        { cau: "Chú bé chăn cừu đã làm sai điều gì khi thấy chán trên đồi?", dung: "Hét nói dối là có Sói để trêu mọi người", sai: ["Đếm nhầm số cừu", "Quên mang mũ nắng"] },
        { cau: "Bài học lớn nhất của câu chuyện này là gì?", dung: "Phải luôn thật thà, không nói dối", sai: ["Phải chạy thật nhanh", "Phải nuôi thật nhiều cừu"] }
      ]
    },

    {
      ma: "nn-bo-dua",
      nhom: "ngungon",
      so: 12,
      tieu_de: "Câu Chuyện Bó Đũa",
      phu_de: "Đoàn kết là sức mạnh vô địch của anh chị em!",
      icon: "🤝",
      the_bai: "Thẻ Bó Đũa Đoàn Kết",
      anh: "anh/ct-banh-chung.jpg",
      mau: ["#7c2d12", "#b45309", "#fbbf24"],
      canh: [
        {
          tieu: "Nỗi buồn của người cha khi các con hay cãi nhau",
          mood: "lang_que",
          sfx: "lap-lanh",
          props: ["🏡", "🥢", "💭"],
          loi: "Ngày xưa trong một gia đình nọ có mấy anh em rất khỏe mạnh, nhưng tiếc thay lúc nào họ cũng hay tranh cãi, không chịu nhường nhịn nhau. Người cha già thấy vậy rất buồn, bèn nghĩ ra một bài học thật sâu sắc."
        },
        {
          tieu: "Thử thách bẻ cả bó đũa cột chặt",
          mood: "le_hoi",
          sfx: "suc-manh",
          props: ["🥢", "💪", "✨"],
          loi: "Một buổi tối quây quần bên ánh đèn ấm áp, người cha đặt lên bàn một bó đũa cột thật chặt và một túi tiền thưởng, bảo: 'Ai bẻ gãy được cả bó đũa này cùng lúc, cha sẽ thưởng ngay!'",
          tuong_tac: {
            loai: "cham",
            tieu_de: "💪 Thử Bẻ Cả Bó Đũa Xem Nào!",
            huong_dan: "Con hãy bấm hoặc nhấn OK 4 lần thử dùng hết sức bẻ cả bó đũa cột chặt xem có gãy được không nhé!",
            nut: "🥢 Thử bẻ cả bó đũa!",
            muc_tieu: 4,
            bieu_tuong: "💪",
            sfx: "do-don",
            loi_khen: "Hừm! Bó đũa cột chặt cứng như sắt ấy, dùng hết sức cũng chẳng hề suy suyển chút nào!"
          }
        },
        {
          tieu: "Cởi dây bó đũa — chuyện bất ngờ xảy ra",
          mood: "lang_que",
          sfx: "kiem",
          props: ["🥢", "😮", "✨"],
          loi: "Chẳng người con nào bẻ gãy được cả bó đũa. Lúc này, người cha mỉm cười nhẹ nhàng tháo sợi dây buộc, rút từng chiếc đũa lẻ ra và bẻ đánh 'Tách! Tách!' dễ như trở bàn tay!"
        },
        {
          tieu: "Ý nghĩa tuyệt đẹp của bó đũa",
          mood: "le_hoi",
          sfx: "mo-hoi",
          props: ["🤝", "💖", "🌟"],
          loi: "Các người con đều ồ lên bất ngờ: 'Thưa cha, bẻ từng chiếc thì ai mà chẳng làm được!' Người cha hiền từ hỏi lại ý nghĩa của việc ấy — con giúp họ trả lời nhé!",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🤝 Giải Mã Bài Học Của Người Cha!",
            hoi: "Bó đũa cứng cáp còn chiếc đũa lẻ dễ gãy dạy anh chị em điều gì?",
            dap: [
              { chu: "🤝 Chia rẽ thì yếu ớt, còn đoàn kết yêu thương nhau sẽ mạnh mẽ không gì bẻ gãy nổi!", dung: true, phan_hoi: "Đỉnh cao! Giống như chị Lucie và em Lucas luôn yêu thương, giúp đỡ nhau mỗi ngày vậy!" },
              { chu: "🥢 Nên mua đũa bằng sắt để dùng ăn cơm", dung: false, phan_hoi: "Haha vui tính quá! Người cha đang ví bó đũa với tình đoàn kết của anh em cơ!" }
            ]
          }
        },
        {
          tieu: "Gia đình hòa thuận ngập tràn tiếng cười",
          mood: "bau_troi",
          sfx: "thang",
          props: ["💖", "🏡", "🌈"],
          loi: "Hiểu ra tấm lòng của cha, các anh em ôm chầm lấy nhau, từ đó không còn cãi vã mà luôn đùm bọc, nhường nhịn và chung tay xây dựng gia đình ngày càng hạnh phúc, thịnh vượng!"
        }
      ],
      bai_hoc: "Anh chị em trong nhà và bạn bè cùng lớp biết yêu thương, nhường nhịn và đoàn kết sẽ tạo nên sức mạnh tuyệt vời!",
      hoi_lucie: [
        { cau: "Người cha dùng hình ảnh cả bó đũa cột chặt để ví với điều gì?", dung: "Sức mạnh vững chắc khi anh chị em biết đoàn kết, yêu thương nhau", sai: ["Bữa cơm ngon mỗi tối", "Sức mạnh cơ bắp của một người"] },
        { cau: "Vì sao khi tháo dây ra, từng chiếc đũa lẻ lại bị bẻ gãy dễ dàng?", dung: "Vì đứng lẻ loi một mình sẽ rất yếu ớt", sai: ["Vì đũa bị ướt nước", "Vì chiếc đũa ngắn hơn"] }
      ],
      hoi_lucas: [
        { cau: "Các người con có bẻ gãy được cả bó đũa cột chặt không?", dung: "Không ai bẻ gãy được", sai: ["Bẻ gãy dễ dàng", "Chỉ một người bẻ được"] },
        { cau: "Chị em Lucie và Lucas học được gì từ câu chuyện Bó Đũa?", dung: "Luôn đoàn kết, nhường nhịn và yêu thương nhau", sai: ["Giành đồ chơi của nhau", "Ăn cơm thật nhanh"] }
      ]
    },

    {
      ma: "nn-cao-qua",
      nhom: "ngungon",
      so: 13,
      tieu_de: "Cáo và Quạ",
      phu_de: "Tỉnh táo trước những lời khen nịnh ngọt ngào!",
      icon: "🦊",
      the_bai: "Thẻ Đôi Mắt Tinh Anh",
      anh: "anh/nn-rua-tho.jpg",
      mau: ["#7c2d12", "#1e293b", "#f97316"],
      canh: [
        {
          tieu: "Miếng phô mai thơm lừng trên cành cao",
          mood: "rung_xanh",
          sfx: "lap-lanh",
          props: ["🐦", "🧀", "🌳"],
          loi: "Một buổi sáng nắng đẹp, chú Quạ đen kiếm được một miếng phô mai vàng ươm thơm phức. Quạ sung sướng ngậm miếng phô mai bay lên đậu tít trên cành cây cao để chuẩn bị thưởng thức bữa sáng tuyệt ngon."
        },
        {
          tieu: "Lời nịnh hót ngọt như mật của Cáo láu cá",
          mood: "tre_xanh",
          sfx: "vut",
          props: ["🦊", "🧀", "💬"],
          loi: "Đi ngang qua gốc cây, chú Cáo đỏ ngửi thấy mùi phô mai thơm nức mũi liền nảy ra mưu mẹo. Cáo ngước lên tươi cười nịnh nọt: 'Ôi anh Quạ đẹp trai ơi! Bộ lông anh đen nhánh như nhung, chắc chắn giọng hát của anh cũng hay nhất cả khu rừng này! Anh hát thử một câu cho em nghe với!'"
        },
        {
          tieu: "Khoảnh khắc quyết định của chú Quạ",
          mood: "rung_xanh",
          sfx: "mo-hoi",
          props: ["🎤", "🧀", "❓"],
          loi: "Nghe lời khen ngọt lịm, chú Quạ phổng mũi thích chí lắm, định há mỏ ra hát ngay. Khoan đã! Con hãy nhắc giúp bạn Quạ xem nên làm gì lúc này!",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🦊 Cảnh Giác Mưu Của Chú Cáo!",
            hoi: "Đang ngậm miếng phô mai ngon trong mỏ, Quạ có nên há miệng hát cho Cáo nghe không?",
            dap: [
              { chu: "🤐 Không! Quạ nên giữ chặt miếng phô mai, mỉm cười gật đầu cảm ơn thôi!", dung: true, phan_hoi: "Thông minh quá! Nếu há mỏ kêu 'Quạ quạ' thì miếng phô mai sẽ rơi thẳng vào miệng Cáo mất!" },
              { chu: "🎤 Cứ há mỏ thật to hát một bài dài cho Cáo vỗ tay!", dung: false, phan_hoi: "Ôi không! Vừa há mỏ là miếng phô mai rơi cái 'bộp' xuống đất ngay đấy con ơi!" }
            ]
          }
        },
        {
          tieu: "Bài học tỉnh táo cho chú Quạ đen",
          mood: "lang_que",
          sfx: "nhay",
          props: ["⭐", "🐦", "💡"],
          loi: "Trong chuyện xưa, vì quá thích lời khen nịnh mà Quạ quên khuấy miếng phô mai, vừa há mỏ kêu 'Quạ! Quạ!' thì miếng phô mai rơi ngay xuống đất để Cáo ngoạm chạy mất! Quạ đỏ mặt ngượng ngùng, tự nhủ lần sau sẽ thật tỉnh táo.",
          tuong_tac: {
            loai: "cham",
            tieu_de: "💡 Tặng 5 Ngôi Sao Tỉnh Táo Cho Bạn Quạ!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần để thắp sáng 5 ngôi sao thông minh giúp Quạ không bao giờ bị mắc lừa lời nịnh hót nữa!",
            nut: "⭐ Thắp sáng trí thông minh!",
            muc_tieu: 5,
            bieu_tuong: "💡",
            sfx: "xu",
            loi_khen: "Tuyệt vời! Chú Quạ đã tỉnh táo hẳn ra và cảm ơn bé rất nhiều!"
          }
        },
        {
          tieu: "Phân biệt lời khen thật lòng và lời nịnh hót",
          mood: "bau_troi",
          sfx: "thang",
          props: ["🌟", "🐦", "💖"],
          loi: "Lời khen thật lòng giúp ta vui và tiến bộ, còn lời nịnh hót quá đà thường ẩn giấu mục đích riêng. Biết tự hiểu rõ bản thân mình mới là em bé thông minh nhất!"
        }
      ],
      bai_hoc: "Luôn tỉnh táo suy nghĩ trước những lời khen nịnh ngọt ngào quá mức để không bị mắc lừa!",
      hoi_lucie: [
        { cau: "Vì sao Cáo lại khen bộ lông và giọng hát của Quạ hay nhất khu rừng?", dung: "Để dụ Quạ há mỏ hát làm rơi miếng phô mai xuống đất", sai: ["Vì Cáo thật sự rất thích nghe nhạc", "Vì Cáo muốn mời Quạ đi biểu diễn"] },
        { cau: "Câu chuyện Cáo và Quạ khuyên chúng ta điều gì?", dung: "Đừng vội tin lời nịnh hót ngọt ngào mà mất cảnh giác", sai: ["Không bao giờ được ăn phô mai", "Không nên đậu trên cành cây"] }
      ],
      hoi_lucas: [
        { cau: "Chú Quạ đang ngậm món ăn gì trong mỏ?", dung: "Một miếng phô mai thơm ngon", sai: ["Một quả táo xanh", "Một chiếc kẹo mút"] },
        { cau: "Khi Quạ há mỏ cất tiếng kêu thì chuyện gì xảy ra?", dung: "Miếng phô mai rơi xuống đất bị Cáo lấy mất", sai: ["Miếng phô mai bay lên trời", "Cả khu rừng vỗ tay"] }
      ]
    },

    {
      ma: "nn-kien-ve",
      nhom: "ngungon",
      so: 14,
      tieu_de: "Kiến và Ve Sầu",
      phu_de: "Chăm chỉ hôm nay, ấm no ngày mai — và biết sẻ chia!",
      icon: "🐜",
      the_bai: "Thẻ Chú Kiến Chăm Chỉ",
      anh: "anh/ct-cay-khe.jpg",
      mau: ["#1e3a8a", "#15803d", "#38bdf8"],
      canh: [
        {
          tieu: "Mùa hè rực nắng trên cánh đồng vàng",
          mood: "lang_que",
          sfx: "lap-lanh",
          props: ["☀️", "🐜", "🌾"],
          loi: "Mùa hè rực rỡ nắng vàng, trên cành phượng đỏ anh Ve Sầu suốt ngày kéo đàn ca hát 'Ve ve ve!' thật vui tai. Ở ngay dưới gốc cây, đàn Kiến nhỏ miệt mài xếp hàng thẳng tắp khuân từng hạt thóc, hạt ngô vào tổ."
        },
        {
          tieu: "Phụ đàn Kiến tích trữ lương thực",
          mood: "lang_que",
          sfx: "xu",
          props: ["🌾", "🐜", "💪"],
          loi: "Ve Sầu cười hỏi: 'Kiến ơi trời đẹp thế này sao không chơi đùa ca hát cho vui?' Kiến mỉm cười đáp: 'Tớ phải tranh thủ chuẩn bị thức ăn trước khi mùa đông lạnh giá ập đến đấy!'",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🌾 Giúp Đàn Kiến Khuân Thóc Về Kho!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần để phụ các bạn Kiến chăm chỉ cất 5 hạt thóc vàng vào tổ trước mùa đông nhé!",
            nut: "🌾 Khuân thóc vào kho!",
            muc_tieu: 5,
            bieu_tuong: "🌾",
            sfx: "xu",
            loi_khen: "Kho thóc của đàn Kiến đã đầy ắp, thơm nức và ấm cúng rồi!"
          }
        },
        {
          tieu: "Mùa đông gió bấc ùa về",
          mood: "dem_trang",
          sfx: "sam",
          props: ["❄️", "🌬️", "🏠"],
          loi: "Thoắt cái mùa hè qua đi, gió mùa đông thổi rét buốt, lá rụng trắng đường chẳng còn hạt thóc nào ngoài đồng. Trong khi nhà Kiến ấm áp đầy đồ ăn thì Ve Sầu co ro run rẩy, bụng đói meo đến gõ cửa nhà Kiến."
        },
        {
          tieu: "Tấm lòng nhân hậu của Kiến nhỏ",
          mood: "le_hoi",
          sfx: "mo-hoi",
          props: ["🍲", "🐜", "💖"],
          loi: "Thấy bạn Ve Sầu vừa lạnh vừa hối hận vì mùa hè mải chơi, nếu là Kiến tốt bụng, con sẽ làm gì nhỉ?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🍲 Cách Ứng Xử Vừa Khéo Vừa Tốt Bụng!",
            hoi: "Khi Ve Sầu đến xin giúp và biết lỗi, Kiến nên làm gì?",
            dap: [
              { chu: "🍲 Mời Ve Sầu bát súp nóng và rủ hè tới cùng chăm chỉ làm việc trước khi ca hát!", dung: true, phan_hoi: "Ấm áp tuyệt vời! Vừa biết sẻ chia giúp bạn, vừa giúp bạn học được thói quen siêng năng!" },
              { chu: "😆 Cười nhạo Ve Sầu rồi đóng sập cửa lại", dung: false, phan_hoi: "Hơi lạnh lùng quá nhỉ! Khi bạn đã biết lỗi, chia sẻ và khuyên bạn cùng tiến bộ sẽ tuyệt hơn nhiều!" }
            ]
          }
        },
        {
          tieu: "Đôi bạn cùng làm cùng vui",
          mood: "bau_troi",
          sfx: "thang",
          props: ["🌈", "🐜", "🎵"],
          loi: "Mùa hè năm sau, Ve Sầu không chỉ hát hay mà mỗi sáng còn chăm chỉ phụ Kiến tìm thức ăn. Làm xong việc rồi cả hai bạn cùng ngồi dưới bóng mát nghe đàn hát, vui hơn gấp trăm lần!"
        }
      ],
      bai_hoc: "Học tập và chuẩn bị chu đáo từ sớm giúp ta luôn vững vàng; làm xong việc rồi vui chơi mới thật trọn vẹn!",
      hoi_lucie: [
        { cau: "Vì sao mùa đông đến mà gia đình Kiến vẫn ấm áp, đầy đủ thức ăn?", dung: "Vì suốt mùa hè Kiến đã chăm chỉ làm việc và tích trữ lương thực", sai: ["Vì Kiến tìm được kho báu", "Vì mùa đông vẫn có nhiều hạt thóc"] },
        { cau: "Câu chuyện nhắc nhở học sinh chúng mình thói quen học tập tốt nào?", dung: "Chủ động học bài, chuẩn bị trước chứ không đợi sát ngày mới lo", sai: ["Chỉ học không bao giờ chơi", "Chỉ chơi không cần làm bài"] }
      ],
      hoi_lucas: [
        { cau: "Mùa hè, bạn nào chăm chỉ khuân từng hạt thóc về tổ?", dung: "Đàn Kiến chăm chỉ", sai: ["Anh Ve Sầu", "Chú Ếch xanh"] },
        { cau: "Khi mùa đông lạnh tới, Ve Sầu gặp khó khăn gì?", dung: "Bị đói và lạnh vì chưa chuẩn bị thức ăn", sai: ["Bị mất cây đàn", "Không tìm thấy đường về"] }
      ]
    },

    {
      ma: "nn-thay-boi",
      nhom: "ngungon",
      so: 15,
      tieu_de: "Thầy Bói Xem Voi",
      phu_de: "Nhìn nhận toàn diện mới hiểu đúng mọi sự vật!",
      icon: "🐘",
      the_bai: "Thẻ Chú Voi Toàn Diện",
      anh: "anh/ct-son-tinh.jpg",
      mau: ["#312e81", "#0f766e", "#f59e0b"],
      canh: [
        {
          tieu: "Năm ông thầy bói cùng muốn biết hình dáng chú Voi",
          mood: "lang_que",
          sfx: "trong-tran",
          props: ["🐘", "🎪", "☀️"],
          loi: "Ngày xưa có năm ông thầy bói mắt kém chưa từng nhìn thấy con Voi bao giờ. Một hôm nghe tin có chú Voi hiền lành đi ngang qua chợ làng, cả năm ông háo hức rủ nhau ra sờ thử xem chú Voi trông như thế nào!"
        },
        {
          tieu: "Mỗi người sờ đúng một bộ phận",
          mood: "le_hoi",
          sfx: "lap-lanh",
          props: ["🐘", "🪵", "🧹"],
          loi: "Thầy thứ nhất sờ vòi bảo: 'Voi sun sun như con đỉa!' Thầy thứ hai sờ ngà kêu: 'Voi chần chẫn như cái đòn càn!' Thầy thứ ba sờ tai cười: 'Voi bè bè như cái quạt thóc!' Thầy sờ chân bảo giống cột đình, còn thầy sờ đuôi khẳng định Voi tủn ngủn như cái chổi sể!"
        },
        {
          tieu: "Tranh cãi om sòm vì ai cũng chỉ thấy một phần",
          mood: "lang_que",
          sfx: "mo-hoi",
          props: ["🗣️", "🐘", "❓"],
          loi: "Chẳng ai chịu nghe ai, năm thầy cứ tranh luận mãi không thôi! Chú Voi đứng bên cạnh rung đôi tai to cười hiền lành. Con hãy phân xử giúp năm thầy nhé!",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🐘 Ai Là Người Đúng Nhỉ?",
            hoi: "Muốn miêu tả đúng toàn bộ chú Voi, năm thầy cần làm gì?",
            dap: [
              { chu: "🐘 Lắng nghe nhau và ghép tất cả 5 phần lại mới thấy trọn vẹn chú Voi to lớn!", dung: true, phan_hoi: "Quá chuẩn luôn! Mỗi thầy chỉ đúng một mẩu nhỏ, ghép chung lại mới ra chú Voi hoàn chỉnh!" },
              { chu: "🧹 Chú Voi thật sự chỉ giống mỗi cái chổi quét nhà thôi!", dung: false, phan_hoi: "Hihi, đấy mới là cái đuôi nhỏ xíu của chú Voi thôi bé ơi!" }
            ]
          }
        },
        {
          tieu: "Ghép 5 mảnh ghép hiện ra chú Voi khổng lồ",
          mood: "le_hoi",
          sfx: "gioi",
          props: ["🧩", "🐘", "✨"],
          loi: "Nào, chúng mình hãy giúp năm ông thầy ghép đủ cả vòi, ngà, tai, chân và đuôi lại với nhau nhé!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🧩 Ghép Đủ 5 Phần Chú Voi Đáng Yêu!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần để ghép: Vòi -> Ngà -> Tai -> Chân -> Đuôi thành chú Voi hoàn chỉnh!",
            nut: "🐘 Ghép mảnh chú Voi!",
            muc_tieu: 5,
            bieu_tuong: "🐘",
            sfx: "lap-lanh",
            loi_khen: "Ú òa! Chú Voi to lớn, hiền hậu vẫy chiếc vòi dài chào cả nhà thật đáng yêu!"
          }
        },
        {
          tieu: "Bài học lắng nghe và nhìn toàn cảnh",
          mood: "bau_troi",
          sfx: "thang",
          props: ["🧠", "🤝", "🌈"],
          loi: "Khi bác quản tượng kể lại đầy đủ hình dáng chú Voi, cả năm thầy bật cười vỗ đùi khen hay. Từ đó ai cũng hiểu: trước khi kết luận điều gì, cần quan sát kỹ lưỡng toàn diện và biết lắng nghe góc nhìn của mọi người!"
        }
      ],
      bai_hoc: "Đừng vội phán xét khi mới chỉ thấy một phần nhỏ — hãy quan sát toàn diện và lắng nghe nhau!",
      hoi_lucie: [
        { cau: "Vì sao năm ông thầy bói lại miêu tả chú Voi hoàn toàn khác nhau?", dung: "Vì mỗi ông chỉ sờ đúng một bộ phận rồi vội kết luận cho cả con Voi", sai: ["Vì có năm con vật khác nhau", "Vì chú Voi đổi hình dạng"] },
        { cau: "Bài học sâu sắc của truyện Thầy Bói Xem Voi là gì?", dung: "Muốn hiểu đúng sự vật cần xem xét toàn diện, không chủ quan phiến diện", sai: ["Không nên đi ra chợ làng", "Voi là con vật nhỏ bé"] }
      ],
      hoi_lucas: [
        { cau: "Ông thầy sờ vào đôi tai của chú Voi tưởng giống đồ vật gì?", dung: "Giống cái quạt thóc to bè", sai: ["Giống chiếc đũa", "Giống hòn bi"] },
        { cau: "Ông thầy sờ vào chân chú Voi tưởng giống thứ gì?", dung: "Giống cái cột đình to vững", sai: ["Giống sợi dây chun", "Giống chiếc lá"] }
      ]
    },

    {
      ma: "nn-chuot-su-tu",
      nhom: "ngungon",
      so: 16,
      tieu_de: "Chuột Con Cứu Sư Tử",
      phu_de: "Dù nhỏ bé nhưng trái tim biết ơn luôn tỏa sáng!",
      icon: "🦁",
      the_bai: "Thẻ Tình Bạn Sư Tử & Chuột Con",
      anh: "anh/nn-ech-gieng.jpg",
      mau: ["#78350f", "#14532d", "#f59e0b"],
      canh: [
        {
          tieu: "Vua Sư Tử và chú Chuột Con lém lỉnh",
          mood: "rung_xanh",
          sfx: "lap-lanh",
          props: ["🦁", "🐭", "☀️"],
          loi: "Giữa khu rừng nắng ấm, Vua Sư Tử oai vệ đang nằm ngủ trưa ngon lành dưới tán cây lớn. Bỗng một chú Chuột Con mải chạy chơi vô tình trèo tọt qua chiếc mũi của Sư Tử làm bác ấy hắt xì tỉnh giấc!"
        },
        {
          tieu: "Lòng bao dung của vị Vua rừng xanh",
          mood: "tre_xanh",
          sfx: "mo-hoi",
          props: ["🦁", "🐭", "💛"],
          loi: "Sư Tử giơ bàn chân to đùng giữ Chuột Con lại. Chuột Con run rẩy lễ phép xin lỗi: 'Cháu lỡ bước thôi ạ, xin bác tha cho cháu! Biết đâu một ngày nào đó cháu nhỏ bé lại giúp được bác điều lớn lao!' Con nghĩ Sư Tử nên làm gì?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "💛 Trái Tim Rộng Lượng Của Vua Sư Tử!",
            hoi: "Nghe Chuột Con lễ phép xin lỗi, Vua Sư Tử nên làm sao?",
            dap: [
              { chu: "💛 Mỉm cười bao dung thả Chuột Con về nhà an toàn!", dung: true, phan_hoi: "Tuyệt vời! Sư Tử bật cười ha ha rồi nhẹ nhàng nhấc chân thả Chuột Con đi!" },
              { chu: "😠 Giữ Chuột Con lại không cho về gặp mẹ", dung: false, phan_hoi: "Ôi tội bạn Chuột Con lắm, lòng bao dung mới làm nên vị Vua được cả rừng yêu quý nhé!" }
            ]
          }
        },
        {
          tieu: "Sư Tử gặp nạn mắc vào lưới thợ săn",
          mood: "rung_xanh",
          sfx: "sam",
          props: ["🕸️", "🦁", "📣"],
          loi: "Ít lâu sau, đang đi dạo trong rừng, Sư Tử chẳng may vướng chân vào tấm lưới dây thừng chắc chắn của thợ săn. Sư Tử vùng vẫy mãi không thoát ra được, bèn cất tiếng gầm cầu cứu vang vọng cả núi rừng!"
        },
        {
          tieu: "Bạn nhỏ bé dũng cảm trả ơn",
          mood: "anh_hung",
          sfx: "nhay",
          props: ["🐭", "✂️", "✨"],
          loi: "Nghe tiếng kêu cứu quen thuộc, Chuột Con lập tức chạy như bay tới! Không hề sợ hãi, Chuột Con dùng hàm răng nhỏ sắc bén nhanh nhẹn gặm từng sợi dây thừng cứu Vua Sư Tử!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🐭 Giúp Chuột Con Gặm Đứt Dây Lưới!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần thật nhanh giúp Chuột Con gặm đứt 5 nút dây thừng giải cứu Sư Tử nào!",
            nut: "🐭 Gặm dây lưới cứu bạn!",
            muc_tieu: 5,
            bieu_tuong: "✨",
            sfx: "kiem",
            loi_khen: "Đứt hết rồi! Vua Sư Tử bật dậy tự do, ôm chặt người bạn nhỏ dũng cảm đầy cảm kích!"
          }
        },
        {
          tieu: "Tình bạn đẹp nhất khu rừng",
          mood: "bau_troi",
          sfx: "thang",
          props: ["🦁", "🐭", "💖"],
          loi: "Sư Tử cúi đầu cảm ơn Chuột Con: 'Hóa ra bác đã nhầm, bạn nhỏ bé như cháu lại có sức mạnh kỳ diệu và trái tim tuyệt vời nhất!' Từ hôm đó, Sư Tử to lớn và Chuột Con bé xíu trở thành đôi bạn thân thiết nhất khu rừng."
        }
      ],
      bai_hoc: "Không bao giờ xem thường người nhỏ bé — lòng tốt ta trao đi hôm nay sẽ luôn mang lại phép màu đáng quý!",
      hoi_lucie: [
        { cau: "Chuột Con đã dùng cách nào để cứu Vua Sư Tử thoát khỏi nguy hiểm?", dung: "Dùng hàm răng nhỏ sắc bén gặm đứt các sợi dây lưới", sai: ["Gọi đàn voi đến kéo lưới", "Dùng kéo sắt cắt lưới"] },
        { cau: "Câu chuyện Chuột Con Cứu Sư Tử dạy ta bài học ý nghĩa gì?", dung: "Ai cũng có giá trị riêng, hãy luôn bao dung và trân trọng mọi người bạn", sai: ["Không nên ngủ trưa trong rừng", "Chỉ bạn to lớn mới giúp được nhau"] }
      ],
      hoi_lucas: [
        { cau: "Ai là người đã dũng cảm quay lại cứu Vua Sư Tử khỏi tấm lưới?", dung: "Chú Chuột Con bé nhỏ", sai: ["Chú Cá Sấu", "Chú Thỏ Trắng"] },
        { cau: "Lúc đầu Sư Tử đã đối xử với Chuột Con thế nào?", dung: "Bao dung tha cho Chuột Con đi", sai: ["Đuổi Chuột Con ra khỏi rừng", "Không thèm nói chuyện"] }
      ]
    }
  ];

  root.KhoTruyenCoTich = {
    TRUYEN: TRUYEN,
    timTheoMa: function (ma) {
      for (var i = 0; i < TRUYEN.length; i++) {
        if (TRUYEN[i].ma === ma) return TRUYEN[i];
      }
      return null;
    }
  };
})(window);
