/* Tập 2: Kho 16 Truyện Cổ Tích Thế Giới & Ngụ Ngôn Ê-dốp Tương Tác cho Lucie & Lucas
   Tự động nối vào window.KhoTruyenCoTich.TRUYEN (#17 -> #32)
   Thuần ES5 — Tương thích tuyệt đối Smart TV LG (Chrome 68) & mọi trình duyệt */
(function (root) {
  "use strict";

  var TAP2 = [
    /* ======================== 12 CỔ TÍCH THẾ GIỚI KINH ĐIỂN ======================== */
    {
      ma: "tg-ba-heo",
      nhom: "thegioi",
      so: 17,
      tieu_de: "Ba Chú Heo Con",
      phu_de: "Chăm chỉ xây nền vững chắc, chớ làm qua loa!",
      icon: "🐷",
      the_bai: "Thẻ Ngôi Nhà Gạch Vững Chắc",
      anh: "anh/tg-ba-heo.svg",
      mau: ["#991b1b", "#b45309", "#f472b6"],
      canh: [
        {
          tieu: "Ba anh em Heo Con tự lập xây nhà",
          mood: "lang_que",
          sfx: "lap-lanh",
          props: ["🐷", "🌾", "🧱"],
          loi: "Ngày xưa có ba anh em Heo Con rất dễ thương, đến tuổi khôn lớn liền tự tay xây ba ngôi nhà nhỏ trên cánh đồng xanh. Heo Anh Cả thích ngủ nướng nên xây vội nhà bằng rơm vàng. Heo Anh Hai thích rong chơi nên đóng nhanh nhà bằng cành gỗ mỏng."
        },
        {
          tieu: "Heo Út chăm chỉ chọn vật liệu bền bỉ",
          mood: "lang_que",
          sfx: "mo-hoi",
          props: ["🧱", "🛠️", "💪"],
          loi: "Riêng Heo Út dù mất nhiều công sức hơn vẫn miệt mài xây ngôi nhà thật chắc chắn. Đố con, Heo Út nên chọn vật liệu nào để chống được gió lớn và Sói Xám?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🧱 Chọn Vật Liệu Xây Nhà Cho Heo Út!",
            hoi: "Heo Út nên xây nhà bằng vật liệu gì để thật kiên cố?",
            dap: [
              { chu: "🧱 Xây bằng gạch đỏ nung và vữa xi măng thật dày chắc!", dung: true, phan_hoi: "Quá chuẩn! Mất công một chút nhưng ngôi nhà gạch của Heo Út cứng như pháo đài luôn!" },
              { chu: "🍬 Xây bằng kẹo bông gòn màu hồng cho thơm ngọt", dung: false, phan_hoi: "Haha kẹo bông gòn gặp mưa tan mất tiêu, Sói còn ăn luôn mái nhà đấy! Chọn lại nha!" }
            ]
          }
        },
        {
          tieu: "Chú Sói Xám thổi bay nhà rơm và nhà gỗ",
          mood: "rung_xanh",
          sfx: "sam",
          props: ["🐺", "💨", "🏃"],
          loi: "Một hôm, Sói Xám đi ngang qua, hít một hơi thật dài thổi phù một cái mạnh như bão khiến nhà rơm bay tứ tung, rồi lại thổi đổ luôn ngôi nhà gỗ mỏng! Hai anh Heo vội chạy vắt chân lên cổ sang gõ cửa cầu cứu Heo Út."
        },
        {
          tieu: "Cùng giữ cửa ngôi nhà gạch kiên cố",
          mood: "anh_hung",
          sfx: "suc-manh",
          props: ["🧱", "🐷", "🛡️"],
          loi: "Heo Út nhanh chóng mở cửa đón hai anh vào rồi khóa then cài thật chắc. Sói Xám tức tối phồng má thổi hết sức bình sinh nhưng ngôi nhà gạch vẫn đứng im phăng phắc!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🛡️ Tiếp Sức Giữ Vững Ngôi Nhà Gạch!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần giúp ba anh em Heo Con gia cố tường gạch khiến Sói Xám chịu thua bỏ chạy!",
            nut: "🧱 Giữ vững nhà gạch!",
            muc_tieu: 5,
            bieu_tuong: "🧱",
            sfx: "do-don",
            loi_khen: "Tuyệt vời! Sói Xám thổi hụt cả hơi mà chẳng rơi nổi một viên gạch, đành cúp đuôi chạy thẳng vào rừng!"
          }
        },
        {
          tieu: "Bài học siêng năng của ba anh em Heo",
          mood: "le_hoi",
          sfx: "thang",
          props: ["🏡", "🎉", "🐷"],
          loi: "Hai anh Heo ôm chầm cảm ơn Heo Út và hiểu ra rằng làm việc gì cũng phải cẩn thận, chịu khó ngay từ đầu. Từ đó ba anh em cùng chung tay xây thêm khu vườn xinh xắn sống hạnh phúc bên nhau."
        }
      ],
      bai_hoc: "Làm việc cẩn thận, kiên trì và có trách nhiệm sẽ bảo vệ ta vững vàng trước mọi sóng gió!",
      hoi_lucie: [
        { cau: "Vì sao ngôi nhà của Heo Út không hề bị Sói Xám thổi đổ?", dung: "Vì Heo Út chăm chỉ xây nhà bằng gạch và vữa thật kiên cố", sai: ["Vì Sói Xám quên cách thổi", "Vì nhà ở trên ngọn cây"] },
        { cau: "Hai anh Heo đã rút ra bài học quý nào sau sự việc đó?", dung: "Không nên lười biếng làm qua loa mà phải chăm chỉ, cẩn thận", sai: ["Nên xây nhà bằng rơm dày hơn", "Không nên chơi ngoài sân"] }
      ],
      hoi_lucas: [
        { cau: "Ngôi nhà của Heo Út được xây bằng gì?", dung: "Bằng gạch đỏ chắc chắn", sai: ["Bằng rơm vàng", "Bằng lá chuối"] },
        { cau: "Khi nhà bị thổi bay, hai anh Heo đã chạy sang nhà ai?", dung: "Chạy sang ngôi nhà gạch của Heo Út", sai: ["Chạy ra bờ biển", "Chạy lên núi cao"] }
      ]
    },

    {
      ma: "tg-khan-do",
      nhom: "thegioi",
      so: 18,
      tieu_de: "Cô Bé Quàng Khăn Đỏ",
      phu_de: "Bản vui ấm áp — Luôn nghe lời mẹ, cảnh giác người lạ!",
      icon: "🧣",
      the_bai: "Thẻ Chiếc Khăn Đỏ Thông Minh",
      anh: "anh/tg-khan-do.svg",
      mau: ["#991b1b", "#14532d", "#f87171"],
      canh: [
        {
          tieu: "Chiếc giỏ bánh thơm sang thăm bà ngoại",
          mood: "lang_que",
          sfx: "lap-lanh",
          props: ["🧣", "🧺", "🧁"],
          loi: "Ngày xưa có một cô bé xinh xắn lúc nào cũng quàng chiếc khăn nhung đỏ bà ngoại tặng nên ai cũng gọi là Khăn Đỏ. Một sáng nắng đẹp, mẹ nhờ Khăn Đỏ mang giỏ bánh mật ong sang thăm bà và dặn thật kỹ: 'Con đi thẳng đường lớn, đừng la cà nói chuyện với người lạ nhé!'"
        },
        {
          tieu: "Gặp Sói Xám giả vờ tốt bụng trong rừng",
          mood: "rung_xanh",
          sfx: "mo-hoi",
          props: ["🐺", "🌸", "❓"],
          loi: "Đi tới bìa rừng, chú Sói Xám lém lỉnh bước ra cười híp mắt hỏi: 'Cháu đi đâu mà mang bánh thơm thế? Nhà bà cháu ở ngã rẽ nào, cháu hái thêm hoa dại cho đẹp đi!' Khăn Đỏ nên làm gì nhỉ?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🧣 Kỹ Năng An Toàn Khi Gặp Người Lạ!",
            hoi: "Khi người lạ hỏi địa chỉ nhà bà ngoại và rủ đi đường vắng, Khăn Đỏ nên trả lời sao?",
            dap: [
              { chu: "🛡️ Không tiết lộ địa chỉ nhà, đi thẳng nhanh tới nơi đông người!", dung: true, phan_hoi: "Xuất sắc! Bảo vệ thông tin gia đình và đi thẳng đường lớn là kỹ năng siêu thông minh!" },
              { chu: "🗺️ Kể hết địa chỉ nhà bà rồi đứng lại chơi trốn tìm với Sói", dung: false, phan_hoi: "Ối nguy hiểm lắm con ơi! Tuyệt đối không kể địa chỉ nhà cho người lạ nhé!" }
            ]
          }
        },
        {
          tieu: "Chiếc mũ ngủ kỳ lạ trên giường bà ngoại",
          mood: "tre_xanh",
          sfx: "sam",
          props: ["🏠", "👀", "🐺"],
          loi: "Trong chuyện xưa, vì lỡ mải hái hoa nên Sói đã chạy đường tắt tới nhà bà trước, giả giọng đội mũ ngủ định lừa Khăn Đỏ còn bà ngoại nhanh trí trốn vào phòng kế bên gọi bác Tiêu Phu! Vừa nhìn thấy đôi tai dài và hàm răng to, Khăn Đỏ nhận ra ngay kẻ giả mạo!"
        },
        {
          tieu: "Gọi vang bác Tiêu Phu tới đuổi Sói Xám",
          mood: "anh_hung",
          sfx: "trong-tran",
          props: ["📣", "🪓", "🏃"],
          loi: "Khăn Đỏ nhanh trí chạy ngay ra trước hiên nhà cất tiếng gọi thật to bác Tiêu Phu đang đốn củi gần đó tới giúp!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "📣 Gọi Bác Tiêu Phu Đuổi Sói Xám Nào!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần giúp Khăn Đỏ rung chiếc chuông đồng ngoài sân gọi bác Tiêu Phu tới nhé!",
            nut: "🔔 Rung chuông gọi giúp!",
            muc_tieu: 5,
            bieu_tuong: "🔔",
            sfx: "chuong-xe",
            loi_khen: "Keng keng keng! Bác Tiêu Phu chạy tới ngay lập tức làm Sói Xám sợ quá phóng thẳng ra rừng sâu không dám bén mảng nữa!"
          }
        },
        {
          tieu: "Bữa tiệc bánh mật ong ấm áp bên bà ngoại",
          mood: "le_hoi",
          sfx: "thang",
          props: ["🧁", "💖", "🏡"],
          loi: "Bà ngoại ôm chặt Khăn Đỏ mừng rỡ, cùng bác Tiêu Phu thưởng thức những chiếc bánh mật ong thơm phức. Từ đó Khăn Đỏ luôn ghi nhớ lời mẹ dặn: đi đường thẳng và luôn cẩn trọng trước người lạ!"
        }
      ],
      bai_hoc: "Luôn vâng lời bố mẹ, không tiết lộ thông tin gia đình cho người lạ và biết bình tĩnh gọi người lớn giúp đỡ!",
      hoi_lucie: [
        { cau: "Trước khi Khăn Đỏ sang nhà bà ngoại, mẹ đã căn dặn điều quan trọng nào?", dung: "Đi thẳng đường lớn, không la cà và không chuyện trò với người lạ", sai: ["Phải hái thật nhiều nấm độc", "Đi đường tắt tối om trong rừng"] },
        { cau: "Khi gặp tình huống nguy hiểm, hành động thông minh nhất của bé là gì?", dung: "Bình tĩnh tránh xa và chạy ra chỗ đông người gọi người lớn giúp đỡ", sai: ["Đứng im một mình khóc", "Đi theo người lạ"] }
      ],
      hoi_lucas: [
        { cau: "Cô bé Quàng Khăn Đỏ mang món quà gì sang thăm bà ngoại?", dung: "Giỏ bánh mật ong thơm ngon", sai: ["Một chiếc xe đạp", "Một quả dưa hấu"] },
        { cau: "Ai đã nghe tiếng chuông chạy tới đuổi Sói Xám giúp bà cháu?", dung: "Bác Tiêu Phu tốt bụng", sai: ["Chú Cáo đỏ", "Bác Thỏ trắng"] }
      ]
    },

    {
      ma: "tg-aladdin",
      nhom: "thegioi",
      so: 19,
      tieu_de: "Aladdin và Cây Đèn Thần",
      phu_de: "Trái tim nhân hậu quý hơn mọi kho báu phép thuật!",
      icon: "🪔",
      the_bai: "Thẻ Cây Đèn Thần Phép Thuật",
      anh: "anh/tg-aladdin.svg",
      mau: ["#312e81", "#7c2d12", "#facc15"],
      canh: [
        {
          tieu: "Chàng trai thông minh ở xứ sở Nghìn Lẻ Một Đêm",
          mood: "le_hoi",
          sfx: "lap-lanh",
          props: ["🕌", "✨", "🌙"],
          loi: "Tại thành phố Ba Tư rực rỡ đèn lồng, có cậu bé Aladdin thông minh, vui vẻ và hay chia sẻ bánh mì cho trẻ em nghèo. Một hôm lão phù thủy tham lam lừa Aladdin xuống hang động kho báu để lấy giùm một chiếc đèn dầu bằng đồng cũ kỹ."
        },
        {
          tieu: "Đánh thức Thần Đèn vui tính",
          mood: "dem_trang",
          sfx: "mo-hoi",
          props: ["🪔", "💨", "✨"],
          loi: "Bị lão phù thủy nhốt lại trong hang tối, Aladdin nhẹ nhàng lau bụi trên chiếc đèn đồng cũ. Bỗng khói xanh lấp lánh tuôn ra — Thần Đèn vui tính xuất hiện cúi chào: 'Xin chào cậu chủ nhân hậu! Hãy xoa chiếc đèn để đánh thức phép màu nào!'",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🪔 Xoa Cây Đèn Thần Đánh Thức Phép Màu!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần để đánh bóng cây đèn đồng gọi Thần Đèn xanh xuất hiện nhé!",
            nut: "✨ Xoa Cây Đèn Thần!",
            muc_tieu: 5,
            bieu_tuong: "🪔",
            sfx: "lap-lanh",
            loi_khen: "Ùa ùa ùa! Làn khói ngân hà tỏa sáng rực rỡ, Thần Đèn đưa Aladdin bay vút ra khỏi hang động trên chiếc thảm thần!"
          }
        },
        {
          tieu: "Chuyến bay trên thảm thần cùng công chúa",
          mood: "bau_troi",
          sfx: "vut",
          props: ["🧞", "☁️", "🌟"],
          loi: "Aladdin dùng tấm lòng chân thật làm quen với công chúa Jasmine, cùng cưỡi chiếc thảm bay lượn ngắm bầu trời sao lung linh và giúp đỡ bao người dân khó khăn khắp thành phố."
        },
        {
          tieu: "Điều ước cuối cùng tuyệt đẹp nhất",
          mood: "le_hoi",
          sfx: "gioi",
          props: ["💖", "🪔", "👑"],
          loi: "Sau khi dùng trí thông minh lấy lại cây đèn từ tay lão phù thủy tham lam, Aladdin vẫn còn đúng một điều ước cuối cùng! Theo con, Aladdin nên ước điều gì thật cao đẹp?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "✨ Điều Ước Cuối Cùng Của Aladdin!",
            hoi: "Aladdin đã dùng điều ước thứ ba để làm điều gì khiến Thần Đèn cảm động rơi nước mắt?",
            dap: [
              { chu: "🕊️ Ước trả lại tự do cho người bạn Thần Đèn sau ngàn năm trong đèn!", dung: true, phan_hoi: "Tuyệt đỉnh! Giữ lời hứa và trân trọng tình bạn còn quý giá hơn cả núi vàng bạc!" },
              { chu: "🍬 Ước thêm một triệu viên kẹo cao su", dung: false, phan_hoi: "Hihi kẹo ngọt ăn nhiều sâu răng đấy! Aladdin đã chọn món quà ý nghĩa cho người bạn Thần Đèn cơ!" }
            ]
          }
        },
        {
          tieu: "Tình bạn vượt thời gian",
          mood: "bau_troi",
          sfx: "thang",
          props: ["🕊️", "🌟", "🎉"],
          loi: "Chiếc vòng khóa trên tay Thần Đèn tan biến thành ngàn vì sao vàng! Từ đó Thần Đèn tự do chu du khắp thế giới, còn Aladdin và công chúa sống hạnh phúc vì luôn đặt sự chân thành lên hàng đầu."
        }
      ],
      bai_hoc: "Sống chân thật, giữ trọn lời hứa và trân quý tình bạn mới là phép màu kỳ diệu nhất trên đời!",
      hoi_lucie: [
        { cau: "Aladdin đã dùng điều ước cuối cùng của mình để làm gì?", dung: "Trả lại tự do cho người bạn Thần Đèn", sai: ["Ước thành người khổng lồ", "Ước có thêm mười cây đèn khác"] },
        { cau: "Vì sao công chúa và mọi người đều yêu mến Aladdin?", dung: "Vì chàng thông minh, tốt bụng và luôn giữ lời hứa", sai: ["Vì chàng mặc áo thật đắt tiền", "Vì chàng có chiếc thảm to nhất"] }
      ],
      hoi_lucas: [
        { cau: "Aladdin đã xoa đồ vật gì để gọi Thần Đèn xuất hiện?", dung: "Cây đèn dầu bằng đồng", sai: ["Chiếc chổi bay", "Quả cầu tuyết"] },
        { cau: "Aladdin cưỡi món bảo bối nào bay trên bầu trời đêm?", dung: "Chiếc thảm bay thần kỳ", sai: ["Con tàu ngầm", "Chiếc xe buýt"] }
      ]
    },

    {
      ma: "tg-pinocchio",
      nhom: "thegioi",
      so: 20,
      tieu_de: "Cậu Bé Gỗ Pinocchio",
      phu_de: "Nói thật lòng, chăm học sẽ biến ước mơ thành hiện thực!",
      icon: "🤥",
      the_bai: "Thẻ Cậu Bé Gỗ Trung Thực",
      anh: "anh/tg-pinocchio.svg",
      mau: ["#78350f", "#1d4ed8", "#fbbf24"],
      canh: [
        {
          tieu: "Bác thợ mộc Geppetto và chú rối gỗ biết cười",
          mood: "lang_que",
          sfx: "lap-lanh",
          props: ["🪵", "✨", "🌟"],
          loi: "Bác thợ mộc hiền hậu Geppetto khéo tay đẽo một chú rối gỗ thật xinh đặt tên là Pinocchio. Đêm ấy, Cô Tiên Xanh cảm động trước tấm lòng nhân hậu của bác nên vung đũa phép ban cho Pinocchio biết đi, biết nói và biết nhảy múa!"
        },
        {
          tieu: "Bí mật chiếc mũi dài ra khi nói dối",
          mood: "le_hoi",
          sfx: "mo-hoi",
          props: ["📚", "🎒", "🧚"],
          loi: "Cô Tiên Xanh dặn Pinocchio: 'Hễ con chăm học, thật thà và dũng cảm, con sẽ trở thành một cậu bé bằng xương bằng thịt thật sự!' Nhưng sáng đi học, thấy rạp múa rối ven đường, Pinocchio lỡ mải chơi rồi định nói dối Cô Tiên Xanh. Chuyện gì sẽ xảy ra nhỉ?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🧚 Điều Kỳ Lạ Của Pinocchio!",
            hoi: "Mỗi khi Pinocchio lỡ nói dối thì điều gì xảy ra với chiếc mũi của cậu?",
            dap: [
              { chu: "🤥 Chiếc mũi gỗ lập tức mọc dài ngoẵng ra ngay!", dung: true, phan_hoi: "Đúng rồi! Lời nói dối không bao giờ che giấu được đâu, nói thật mới nhẹ lòng nhất!" },
              { chu: "🎵 Đôi tai cậu phát ra tiếng chuông nhạc", dung: false, phan_hoi: "Hihi, chiếc mũi của Pinocchio mới dài ra cơ! Chọn lại nhé con!" }
            ]
          }
        },
        {
          tieu: "Hành trình dũng cảm đi tìm bố Geppetto",
          mood: "bien_song",
          sfx: "set",
          props: ["🌊", "🐋", "⛵"],
          loi: "Biết lỗi khi thấy bố Geppetto lo lắng ra biển tìm mình rồi bị mắc kẹt trong bụng chú Cá Voi khổng lồ, Pinocchio không còn ham chơi nữa mà dũng cảm chèo thuyền vượt sóng đi cứu bố!"
        },
        {
          tieu: "Chèo thuyền vượt sóng cứu bố Geppetto",
          mood: "anh_hung",
          sfx: "nhay",
          props: ["🚣", "🐋", "💪"],
          loi: "Trong bụng Cá Voi, Pinocchio nhanh trí đốt chút rơm làm chú Cá Voi buồn mũi 'Hắt xì!' thật to đẩy hai bố con bắn vút lên mặt biển xanh! Cùng chèo thuyền đưa bố vào bờ an toàn nhé!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🚣 Chèo Thuyền Đưa Bố Geppetto Về Bờ!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần để tiếp sức cho Pinocchio chèo chiếc bè gỗ vượt sóng về bờ an toàn!",
            nut: "🚣 Chèo thuyền cứu bố!",
            muc_tieu: 5,
            bieu_tuong: "⛵",
            sfx: "nhay",
            loi_khen: "Hoan hô! Hai bố con đã lên bờ bình an vô sự trong ánh nắng ấm áp!"
          }
        },
        {
          tieu: "Phép màu trở thành cậu bé thật sự",
          mood: "bau_troi",
          sfx: "thang",
          props: ["🧚", "💖", "👦"],
          loi: "Chứng kiến Pinocchio đã biết nhận lỗi, chăm chỉ, trung thực và hết lòng thương yêu bố, Cô Tiên Xanh mỉm cười vung đũa phép biến Pinocchio thành một cậu bé thật sự khỏe mạnh, ngoan ngoãn khiến bác Geppetto vui sướng vỡ òa!"
        }
      ],
      bai_hoc: "Luôn nói sự thật, chăm chỉ học hành và biết hiếu thảo với bố mẹ sẽ giúp con trưởng thành tuyệt vời!",
      hoi_lucie: [
        { cau: "Nhờ những đức tính tốt đẹp nào mà Cô Tiên Xanh biến Pinocchio thành cậu bé thật?", dung: "Trung thực, chăm chỉ, dũng cảm và hiếu thảo với bố", sai: ["Chạy nhanh và nhảy cao", "Biết vẽ tranh đẹp"] },
        { cau: "Pinocchio đã dùng mẹo thông minh nào để cùng bố thoát khỏi bụng Cá Voi?", dung: "Làm Cá Voi hắt xì thật mạnh để thoát ra ngoài", sai: ["Hát ru cho Cá Voi ngủ", "Đợi trời tối"] }
      ],
      hoi_lucas: [
        { cau: "Mỗi khi nói dối, bộ phận nào trên mặt Pinocchio bị dài ra?", dung: "Chiếc mũi gỗ", sai: ["Đôi bàn tay", "Chiếc mũ trên đầu"] },
        { cau: "Ai là người đã đẽo ra cậu bé gỗ Pinocchio?", dung: "Bác thợ mộc Geppetto", sai: ["Ông Bụt", "Vua Hùng"] }
      ]
    },

    {
      ma: "tg-vit-con",
      nhom: "thegioi",
      so: 21,
      tieu_de: "Chú Vịt Con Xấu Xí",
      phu_de: "Đừng bao giờ chê bai bạn khác biệt — ai cũng tỏa sáng theo cách riêng!",
      icon: "🦢",
      the_bai: "Thẻ Thiên Nga Trắng Tỏa Sáng",
      anh: "anh/tg-vit-con.svg",
      mau: ["#0369a1", "#1e3a8a", "#bae6fd"],
      canh: [
        {
          tieu: "Quả trứng lớn kỳ lạ bên bờ ao mùa xuân",
          mood: "lang_que",
          sfx: "vit",
          props: ["🥚", "🦆", "🌼"],
          loi: "Mùa xuân ấm áp bên bờ hồ nở hoa vàng, Vịt Mẹ ấp nở một đàn vịt con lông vàng óng mũm mĩm. Riêng quả trứng lớn nhất nở sau cùng lại là một chú chim non lông xám cổ dài trông hơi khác các bạn."
        },
        {
          tieu: "Lời động viên ấm áp dành cho bạn nhỏ khác biệt",
          mood: "lang_que",
          sfx: "mo-hoi",
          props: ["💖", "🦢", "🤝"],
          loi: "Vài chú gà vịt trong sân thấy bộ lông xám lạ mắt liền trêu chọc làm chú Vịt Con buồn tủi lắm. Nếu con ở đó, con sẽ nói gì với chú Vịt Con nhỉ?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "💖 Trái Tim Nhân Ái Của Lucie & Lucas!",
            hoi: "Khi thấy một người bạn có ngoại hình khác biệt bị trêu chọc, con nên làm gì?",
            dap: [
              { chu: "🤝 Tới nắm tay kết bạn, khen bạn thật đáng yêu và bảo vệ bạn!", dung: true, phan_hoi: "Ấm áp quá đi thôi! Mỗi người đều có nét đẹp riêng, hãy luôn yêu thương và tôn trọng bạn bè nhé!" },
              { chu: "😜 Cười trêu theo các bạn khác cho vui", dung: false, phan_hoi: "Ôi làm vậy bạn sẽ buồn lắm đấy con ơi! Hãy chọn cách cư xử thật ấm áp nhé!" }
            ]
          }
        },
        {
          tieu: "Vượt qua mùa đông lạnh giá đầy kiên cường",
          mood: "dem_trang",
          sfx: "sam",
          props: ["❄️", "🌬️", "🌟"],
          loi: "Chú Vịt Con buồn bã rời sân đi tìm nơi thuộc về mình. Suốt mùa đông tuyết rơi trắng xóa, chú vẫn kiên cường tập bơi, tập vỗ đôi cánh rộng và luôn mơ ước một ngày được bay cao cùng đàn chim trắng trên bầu trời."
        },
        {
          tieu: "Sải đôi cánh trắng đón mùa xuân rực rỡ",
          mood: "bau_troi",
          sfx: "lap-lanh",
          props: ["🦢", "✨", "🌸"],
          loi: "Mùa xuân trở lại, nắng ấm làm tan lớp băng trong hồ nước trong veo. Chú thử dang rộng đôi cánh mượt mà lên bầu trời xanh!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🦢 Sải Đôi Cánh Thiên Nga Bay Lên Nào!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần giúp chú vỗ đôi cánh trắng muốt bay vút lên mặt hồ lấp lánh!",
            nut: "🦢 Vỗ cánh tỏa sáng!",
            muc_tieu: 5,
            bieu_tuong: "✨",
            sfx: "gioi",
            loi_khen: "Oa! Đẹp quá! Nhìn xuống mặt hồ trong vắt, chú ngỡ ngàng nhận ra mình chính là một chú Thiên Nga Trắng kiêu hãnh!"
          }
        },
        {
          tieu: "Chú Thiên Nga hạnh phúc và khiêm tốn",
          mood: "le_hoi",
          sfx: "thang",
          props: ["🦢", "🌈", "💖"],
          loi: "Cả đàn Thiên Nga trắng bay tới vây quanh chào đón người bạn mới, còn các bạn nhỏ bên bờ hồ trầm trồ khen ngợi. Chú Thiên Nga mỉm cười thật khiêm tốn vì hiểu rằng vẻ đẹp lớn nhất luôn nằm ở trái tim nhân hậu!"
        }
      ],
      bai_hoc: "Không bao giờ đánh giá hay trêu chọc người khác qua vẻ bề ngoài — hãy kiên trì tự tin vào giá trị tuyệt đẹp của chính mình!",
      hoi_lucie: [
        { cau: "Khi lớn lên vào mùa xuân, 'Chú Vịt Con Xấu Xí' thực ra là loài chim tuyệt đẹp nào?", dung: "Một chú Thiên Nga Trắng kiêu hãnh", sai: ["Một chú chim sẻ nâu", "Một chú đà điểu"] },
        { cau: "Câu chuyện khuyên chúng ta đối xử với các bạn có điểm khác biệt ra sao?", dung: "Tôn trọng, yêu thương và không bao giờ trêu chọc ngoại hình của bạn", sai: ["Không chơi chung với bạn", "Đặt biệt danh trêu bạn"] }
      ],
      hoi_lucas: [
        { cau: "Chú Vịt Con lông xám lớn lên đã hóa thành con vật gì thật xinh đẹp?", dung: "Chú Thiên Nga Trắng", sai: ["Chú Gà Trống", "Chú Mèo Mướp"] },
        { cau: "Thấy bạn bị buồn, chúng mình nên làm gì?", dung: "An ủi, động viên và chơi cùng bạn", sai: ["Cười trêu bạn", "Bỏ chạy đi chỗ khác"] }
      ]
    },

    {
      ma: "tg-nang-tien-ca",
      nhom: "thegioi",
      so: 22,
      tieu_de: "Nàng Tiên Cá Nhỏ Nhân Hậu",
      phu_de: "Bản cổ tích ấm áp về giọng hát trong trẻo và tình bạn biển xanh",
      icon: "🧜",
      the_bai: "Thẻ Ngọc Trai Đại Dương",
      anh: "anh/tg-nang-tien-ca.svg",
      mau: ["#0e7490", "#1e3a8a", "#38bdf8"],
      canh: [
        {
          tieu: "Cung điện san hô dưới đáy đại dương xanh",
          mood: "bien_song",
          sfx: "lap-lanh",
          props: ["🧜", "🐠", "🫧"],
          loi: "Dưới đáy đại dương trong xanh có vương quốc san hô lấp lánh của Vua Thủy Tề. Cô con gái út là Nàng Tiên Cá nhỏ có giọng hát trong trẻo như tiếng chuông gió, được tất cả cá heo, rùa biển và sao biển yêu quý."
        },
        {
          tieu: "Giải cứu con tàu trong cơn bão biển",
          mood: "bien_song",
          sfx: "set",
          props: ["⛵", "🌊", "🐬"],
          loi: "Một đêm gió lớn nổi sóng cao, Nàng Tiên Cá trông thấy con tàu của hoàng tử trẻ bị nghiêng giữa biển khơi. Không chút chần chừ, nàng cùng bạn Cá Heo bơi thật nhanh đưa hoàng tử vào bãi cát bình an!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🐬 Cùng Nàng Tiên Cá Đẩy Thuyền Vào Bờ!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần giúp Nàng Tiên Cá và Cá Heo lướt sóng đưa hoàng tử vào bờ cát an toàn nhé!",
            nut: "🌊 Lướt sóng cứu bạn!",
            muc_tieu: 5,
            bieu_tuong: "🐬",
            sfx: "nhay",
            loi_khen: "Tuyệt vời! Sóng biển êm dịu lại, hoàng tử bình an tỉnh dậy trên bãi cát nắng mai!"
          }
        },
        {
          tieu: "Ước mơ khám phá thế giới trên mặt đất",
          mood: "bau_troi",
          sfx: "mo-hoi",
          props: ["🌅", "🐚", "✨"],
          loi: "Nàng Tiên Cá rất tò mò muốn ngắm hoa nở, nghe chim hót và kết bạn với loài người. Bà Tiên Biển Hiền Hậu mỉm cười bảo nàng có thể mượn phép màu lên bờ một ngày lễ hội, miễn là luôn giữ tấm lòng trong sáng."
        },
        {
          tieu: "Món quà giữ gìn đại dương xanh sạch",
          mood: "le_hoi",
          sfx: "gioi",
          props: ["🐚", "🌊", "💚"],
          loi: "Khi hoàng tử nhận ra giọng hát ngọt ngào của ân nhân đã cứu mình, hoàng tử hỏi nên làm gì để cảm ơn vương quốc biển xanh. Theo con, lời đề nghị nào của Nàng Tiên Cá ý nghĩa nhất?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🌊 Lời Hứa Bảo Vệ Biển Xanh!",
            hoi: "Nàng Tiên Cá mong loài người hãy làm gì cho đại dương của nàng?",
            dap: [
              { chu: "💚 Giữ biển luôn trong sạch, không xả rác nhựa để cá và san hô sống vui khỏe!", dung: true, phan_hoi: "Hoan hô! Hoàng tử và toàn dân vui vẻ hứa giữ gìn bãi biển xanh sạch đẹp mãi mãi!" },
              { chu: "🏰 Đổ thật nhiều gạch đá xuống lấp hết biển đi", dung: false, phan_hoi: "Ôi lấp biển thì cá heo và san hô biết sống ở đâu! Con chọn cách bảo vệ thiên nhiên nhé!" }
            ]
          }
        },
        {
          tieu: "Cầu vồng nối liền bờ cát và đại dương",
          mood: "bau_troi",
          sfx: "thang",
          props: ["🌈", "🧜", "💖"],
          loi: "Từ ngày đó, mỗi chiều hoàng hôn cầu vồng lại bắc ngang vịnh biển xanh trong. Nàng Tiên Cá vui vẻ ca hát bên bạn cá heo và thỉnh thoảng lại vẫy tay chào những người bạn thân thiết trên bờ cát!"
        }
      ],
      bai_hoc: "Sống dũng cảm giúp đỡ người gặp nạn và chung tay bảo vệ biển xanh, thiên nhiên sạch đẹp!",
      hoi_lucie: [
        { cau: "Nàng Tiên Cá nhỏ nổi tiếng khắp đại dương nhờ tài năng đặc biệt nào?", dung: "Giọng hát trong trẻo tuyệt hay và tấm lòng nhân hậu", sai: ["Chạy nhanh trên sa mạc", "Làm bánh chưng"] },
        { cau: "Thông điệp bảo vệ môi trường mà Nàng Tiên Cá nhắn gửi là gì?", dung: "Giữ đại dương xanh sạch, không xả rác làm hại sinh vật biển", sai: ["Đánh bắt thật nhiều san hô", "Xây nhà giữa biển"] }
      ],
      hoi_lucas: [
        { cau: "Bạn nào đã bơi cùng Nàng Tiên Cá cứu hoàng tử vào bờ?", dung: "Bạn Cá Heo dễ thương", sai: ["Bạn Sư Tử", "Bạn Khủng Long"] },
        { cau: "Khi đi tắm biển, chúng mình phải bỏ vỏ rác vào đâu?", dung: "Bỏ đúng vào thùng rác để biển luôn sạch đẹp", sai: ["Ném xuống cát", "Thả trôi theo sóng"] }
      ]
    },

    {
      ma: "tg-linh-chi",
      nhom: "thegioi",
      so: 23,
      tieu_de: "Chú Lính Chì Dũng Cảm",
      phu_de: "Kiên định, dũng cảm và không bao giờ bỏ cuộc!",
      icon: "🎖️",
      the_bai: "Thẻ Chú Lính Chì Kiên Cường",
      anh: "anh/tg-linh-chi.svg",
      mau: ["#1e3a8a", "#991b1b", "#fde047"],
      canh: [
        {
          tieu: "Hộp đồ chơi 25 chú lính chì sáng loáng",
          mood: "le_hoi",
          sfx: "trong-tran",
          props: ["🎖️", "🏰", "✨"],
          loi: "Sinh nhật cậu bé chủ nhỏ, có một hộp gồm hai mươi lăm chú lính chì mặc áo đỏ xanh oai vệ. Chú lính chì thứ hai mươi lăm đúc sau cùng chỉ có một chân, nhưng chú vẫn đứng thẳng tắp, vững vàng chẳng kém gì các bạn!"
        },
        {
          tieu: "Tình bạn đẹp với cô vũ công giấy múa ba-lê",
          mood: "lang_que",
          sfx: "lap-lanh",
          props: ["🩰", "🏰", "💖"],
          loi: "Trên bàn đồ chơi có tòa lâu đài bằng giấy xinh xắn nơi cô vũ công giấy đứng kiễng một chân duyên dáng. Chú Lính Chì ngưỡng mộ cô lắm và thầm hứa sẽ luôn bảo vệ ngôi nhà đồ chơi bình yên."
        },
        {
          tieu: "Chuyến phiêu lưu bất ngờ trên chiếc thuyền giấy",
          mood: "bien_song",
          sfx: "vut",
          props: ["⛵", "🌧️", "🌊"],
          loi: "Một cơn gió bất ngờ thổi Chú Lính Chì rơi xuống bên cửa sổ sau cơn mưa, được hai bạn nhỏ gấp chiếc thuyền giấy thả trôi theo dòng nước chảy xiết! Chú Lính Chì không hề run sợ, vẫn đứng nghiêm ngay ngắn trên mũi thuyền!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "⛵ Giữ Thăng Bằng Cho Thuyền Giấy Vượt Dòng Nước!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần giúp Chú Lính Chì giữ vững chiếc thuyền giấy vượt qua cơn sóng nhỏ nhé!",
            nut: "🎖️ Giữ vững thuyền giấy!",
            muc_tieu: 5,
            bieu_tuong: "⛵",
            sfx: "nhay",
            loi_khen: "Quá oai phong! Chiếc thuyền giấy lướt qua thác nước nhỏ an toàn tuyệt đối!"
          }
        },
        {
          tieu: "Trái tim không lùi bước trước thử thách",
          mood: "anh_hung",
          sfx: "mo-hoi",
          props: ["💪", "🌟", "🎖️"],
          loi: "Gặp dòng nước xiết và cả chú chuột cống tò mò hỏi đường, theo con điều gì giúp Chú Lính Chì vượt qua mọi nguy nan để tìm đường trở về nhà?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🎖️ Bí Quyết Của Người Hùng Nhỏ Bé!",
            hoi: "Điều gì làm Chú Lính Chì trở nên cực kỳ đáng khâm phục?",
            dap: [
              { chu: "💪 Dù chỉ có một chân nhưng luôn bình tĩnh, dũng cảm và không bao giờ bỏ cuộc!", dung: true, phan_hoi: "Chính xác! Ý chí kiên cường biến một chú lính đồ chơi bé nhỏ thành người hùng thực thụ!" },
              { chu: "🙈 Nhắm mắt lại chờ ai đi qua bế hộ", dung: false, phan_hoi: "Chú Lính Chì của chúng ta kiên cường lắm, thử chọn lại phẩm chất dũng cảm nhé!" }
            ]
          }
        },
        {
          tieu: "Ngày đoàn tụ ấm áp trên kệ đồ chơi",
          mood: "le_hoi",
          sfx: "thang",
          props: ["🏠", "🩰", "🎉"],
          loi: "Cuối cùng, nhờ sự tốt bụng của bác đánh cá tìm thấy và trao trả tận tay cậu chủ nhỏ, Chú Lính Chì đã quay về tòa lâu đài giấy đoàn tụ cùng cô vũ công ba-lê và tất cả các bạn đồ chơi trong tiếng reo hò hạnh phúc!"
        }
      ],
      bai_hoc: "Không tự ti về điểm yếu của mình — sự dũng cảm và kiên định sẽ giúp con vượt qua mọi thử thách!",
      hoi_lucie: [
        { cau: "Chú Lính Chì thứ 25 có điểm gì đặc biệt so với 24 người anh em còn lại?", dung: "Chú chỉ có một chân nhưng vẫn đứng vững vàng và rất dũng cảm", sai: ["Chú cao gấp đôi các bạn", "Chú biết bay"] },
        { cau: "Khi trôi trên chiếc thuyền giấy giữa dòng nước mưa, thái độ của Chú Lính Chì thế nào?", dung: "Bình tĩnh, đứng nghiêm dũng cảm không hề hoảng loạn", sai: ["Nhảy khỏi thuyền ngay lập tức", "Khóc òa lên"] }
      ],
      hoi_lucas: [
        { cau: "Chú Lính Chì đã đi phiêu lưu trên phương tiện gì?", dung: "Một chiếc thuyền gấp bằng giấy", sai: ["Một chiếc máy bay", "Một chiếc ô tô tải"] },
        { cau: "Chú Lính Chì có đức tính đáng quý nào nhất?", dung: "Rất dũng cảm và kiên cường", sai: ["Hay ngủ quên", "Rất nhút nhát"] }
      ]
    },

    {
      ma: "tg-bay-de-con",
      nhom: "thegioi",
      so: 24,
      tieu_de: "Sói và Bảy Chú Dê Con",
      phu_de: "Nhớ kỹ lời mẹ dặn khi ở nhà một mình!",
      icon: "🐐",
      the_bai: "Thẻ Bảy Chú Dê Thông Minh",
      anh: "anh/tg-bay-de-con.svg",
      mau: ["#15803d", "#374151", "#fde047"],
      canh: [
        {
          tieu: "Lời dặn của Dê Mẹ trước khi vào rừng kiếm cỏ",
          mood: "lang_que",
          sfx: "cuu",
          props: ["🐐", "🏡", "🔑"],
          loi: "Trong ngôi nhà gỗ ấm cúng bên bìa rừng, Dê Mẹ sống cùng bảy chú Dê Con ngoan ngoãn. Trước khi ra ngoài tìm cỏ tươi, Dê Mẹ dặn: 'Các con khóa cửa cẩn thận nhé! Mẹ có giọng ngọt ngào và đôi chân trắng muốt, còn Sói gian ác giọng ồm ồm và bàn chân đen xì!'"
        },
        {
          tieu: "Tiếng gõ cửa lạ ngoài hiên nhà",
          mood: "rung_xanh",
          sfx: "mo-hoi",
          props: ["🚪", "🐺", "❓"],
          loi: "Dê Mẹ vừa đi khuất, Sói Xám lẻn tới gõ cửa cộc cộc và giả giọng nói to: 'Các con ơi mở cửa cho mẹ về rồi đây!' Nghe tiếng ồm ồm lạ hoắc, bảy chú Dê Con nên làm gì?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🚪 Kiểm Tra Trước Khi Mở Cửa!",
            hoi: "Nghe tiếng gõ cửa nhưng giọng nói ồm ồm không giống mẹ, các chú Dê Con nên làm sao?",
            dap: [
              { chu: "🔒 Tuyệt đối không mở cửa! Kiểm tra kỹ qua khe cửa mới biết đúng mẹ hay không!", dung: true, phan_hoi: "Siêu thông minh! Các chú Dê Con nhìn thấy bàn chân đen xì liền nhận ra Sói Xám ngay!" },
              { chu: "🔓 Mở toang cửa ra ngay xem ai tới chơi", dung: false, phan_hoi: "Nguy hiểm quá! Ở nhà một mình tuyệt đối không mở cửa cho người lạ nha bé!" }
            ]
          }
        },
        {
          tieu: "Bảy chú Dê nhanh trí trốn kỹ và báo cho Dê Mẹ",
          mood: "anh_hung",
          sfx: "nhay",
          props: ["🕰️", "🐐", "💡"],
          loi: "Lần sau Sói Xám ranh mãnh nhúng chân vào bột mì trắng và uống mật ong giả giọng ngọt. Nhờ Dê Út cực kỳ tỉnh táo giấu kỹ trong chiếc tủ đồng hồ gỗ rồi chạy thật nhanh ra bìa rừng đón Dê Mẹ về kịp lúc!"
        },
        {
          tieu: "Cùng Dê Mẹ và cả đàn Dê đuổi Sói Xám chạy mất dép",
          mood: "anh_hung",
          sfx: "trong-tran",
          props: ["🐐", "💪", "🔔"],
          loi: "Dê Mẹ và các bác hàng xóm lập tức quay về vây quanh ngôi nhà, cùng gõ xoong chảo ầm ĩ và giải cứu toàn bộ sáu anh em Dê Con bình an vô sự!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🥁 Đánh Trống Đuổi Sói Xám Khỏi Khu Rừng!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần giúp Dê Mẹ và bảy chú Dê Con đánh trống vang trời đuổi Sói Xám chạy xa tít tắp!",
            nut: "🥁 Đánh trống đuổi Sói!",
            muc_tieu: 5,
            bieu_tuong: "🐐",
            sfx: "trong-tran",
            loi_khen: "Tùng tùng tùng! Sói Xám giật mình chạy một mạch sang tận bên kia núi, chẳng bao giờ dám bén mảng lại nữa!"
          }
        },
        {
          tieu: "Bài học an toàn khi ở nhà một mình",
          mood: "le_hoi",
          sfx: "thang",
          props: ["🏡", "💖", "🐐"],
          loi: "Cả tám mẹ con nhà Dê ôm nhau vui mừng nhảy múa quanh giếng nước trong. Từ đó các chú Dê Con luôn ghi nhớ mật khẩu bí mật của gia đình để không bao giờ bị kẻ xấu đánh lừa!"
        }
      ],
      bai_hoc: "Khi ở nhà một mình, tuyệt đối không mở cửa cho người lạ và luôn bình tĩnh ghi nhớ lời dặn của bố mẹ!",
      hoi_lucie: [
        { cau: "Nhờ dấu hiệu nào mà lần đầu bảy chú Dê Con nhận ra ngay Sói Xám giả làm mẹ?", dung: "Sói có giọng nói ồm ồm và bàn chân đen xì", sai: ["Sói mặc áo màu đỏ", "Sói mang theo giỏ hoa"] },
        { cau: "Chú Dê Út thông minh đã nhanh trí trốn vào đâu để kịp đi gọi Dê Mẹ?", dung: "Trốn vào trong chiếc tủ đồng hồ gỗ", sai: ["Trèo lên mái nhà", "Chui xuống gầm bàn"] }
      ],
      hoi_lucas: [
        { cau: "Trong câu chuyện có tất cả mấy chú Dê Con?", dung: "Bảy chú Dê Con", sai: ["Ba chú Dê Con", "Mười chú Dê Con"] },
        { cau: "Khi bố mẹ đi vắng, có người lạ gõ cửa thì con làm gì?", dung: "Không mở cửa cho người lạ", sai: ["Mở cửa mời vào nhà", "Chạy ra ngoài theo người lạ"] }
      ]
    },

    {
      ma: "tg-bach-tuyet",
      nhom: "thegioi",
      so: 25,
      tieu_de: "Bạch Tuyết và Bảy Chú Lùn",
      phu_de: "Tấm lòng lương thiện luôn kết nối những người bạn tuyệt vời!",
      icon: "🍎",
      the_bai: "Thẻ Ngôi Nhà Bảy Chú Lùn",
      anh: "anh/tg-bach-tuyet.svg",
      mau: ["#1e1b4b", "#991b1b", "#fde047"],
      canh: [
        {
          tieu: "Nàng công chúa hiền dịu yêu thương muông thú",
          mood: "rung_xanh",
          sfx: "lap-lanh",
          props: ["👑", "🐦", "🦌"],
          loi: "Ngày xưa có công chúa Bạch Tuyết xinh đẹp, tốt bụng như thiên thần. Nàng thích ca hát cùng chim sẻ, chăm sóc sóc con và hươu sao trong rừng xanh nên ai gặp nàng cũng đều yêu quý."
        },
        {
          tieu: "Ngôi nhà nhỏ xinh của Bảy Chú Lùn vui tính",
          mood: "lang_que",
          sfx: "gioi",
          props: ["🏡", "🧹", "⛏️"],
          loi: "Tránh khỏi bà hoàng hậu ghen tỵ, các bạn hươu và chim xanh dẫn Bạch Tuyết tới một ngôi nhà gỗ ấm cúng giữa rừng nơi Bảy Chú Lùn chăm chỉ làm thợ mỏ sinh sống. Thấy nhà hơi bừa bộn, Bạch Tuyết cùng các bạn chim sóc dọn dẹp sạch bong!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🧹 Phụ Bạch Tuyết Dọn Dẹp Nhà Bảy Chú Lùn!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần để giúp Bạch Tuyết quét nhà, xếp gối và nấu nồi súp thơm tặng Bảy Chú Lùn nhé!",
            nut: "✨ Dọn nhà gọn gàng!",
            muc_tieu: 5,
            bieu_tuong: "✨",
            sfx: "lap-lanh",
            loi_khen: "Sạch bóng lấp lánh luôn! Bảy Chú Lùn đi làm về thấy nhà thơm tho liền vui sướng mời Bạch Tuyết ở lại cùng cả nhà!"
          }
        },
        {
          tieu: "Cẩn thận với món quà từ người lạ mặt",
          mood: "rung_xanh",
          sfx: "mo-hoi",
          props: ["🍎", "⚠️", "🧙"],
          loi: "Trước khi đi làm mỗi sáng, Bảy Chú Lùn luôn dặn Bạch Tuyết: 'Ở nhà cẩn thận đừng nhận đồ ăn từ người lạ nhé!' Bỗng một bà lão lạ mặt gõ cửa mời ăn quả táo đỏ mọng. Con hãy nhắc Bạch Tuyết nào!",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🍎 Lời Nhắc An Toàn Cho Công Chúa Bạch Tuyết!",
            hoi: "Khi người lạ mặt mời ăn quả táo đỏ, Bạch Tuyết nên làm gì?",
            dap: [
              { chu: "🛡️ Cảm ơn lễ phép rồi từ chối, tuyệt đối không ăn đồ người lạ cho!", dung: true, phan_hoi: "Đúng quá đi! Không tự ý ăn đồ người lạ cho là quy tắc vàng bảo vệ mình đấy!" },
              { chu: "🍎 Cắn ngay một miếng thật to xem có ngọt không", dung: false, phan_hoi: "Ôi quả táo của bà phù thủy có thuốc ngủ đấy con ơi! Nhắc nàng từ chối ngay nhé!" }
            ]
          }
        },
        {
          tieu: "Tình bạn chân thành hóa giải giấc ngủ phép",
          mood: "bau_troi",
          sfx: "gioi",
          props: ["💖", "🌈", "👑"],
          loi: "Trong chuyện cổ tích, vì trót tin người lạ mà Bạch Tuyết ngủ thiếp đi một giấc dài. Bảy Chú Lùn hết lòng chăm sóc nàng, và chính phép màu từ tình yêu thương chân thành cùng vị hoàng tử tốt bụng đã đánh thức Bạch Tuyết tỉnh dậy rạng rỡ!"
        },
        {
          tieu: "Lễ hội đoàn viên vui nhộn khắp vương quốc",
          mood: "le_hoi",
          sfx: "thang",
          props: ["🎉", "👑", "🎶"],
          loi: "Bạch Tuyết cảm ơn Bảy Chú Lùn thân yêu, mời các chú cùng muông thú trong rừng tới dự lễ hội âm nhạc thật tưng bừng. Lòng nhân hậu và tình bạn chân thành luôn chiến thắng sự ghen tỵ!"
        }
      ],
      bai_hoc: "Sống lương thiện, yêu lao động sẽ luôn được mọi người yêu thương; và nhớ không bao giờ nhận đồ ăn từ người lạ!",
      hoi_lucie: [
        { cau: "Bảy Chú Lùn làm công việc chăm chỉ gì mỗi ngày?", dung: "Làm thợ mỏ khai thác đá quý trong núi", sai: ["Đánh cá ngoài biển", "Lái tàu hỏa"] },
        { cau: "Vì sao Bảy Chú Lùn vừa gặp đã vô cùng quý mến Bạch Tuyết?", dung: "Vì nàng hiền hậu, chăm chỉ dọn dẹp nhà cửa và yêu thương mọi người", sai: ["Vì nàng mang theo nhiều vàng", "Vì nàng biết làm ảo thuật"] }
      ],
      hoi_lucas: [
        { cau: "Bà phù thủy đã dùng loại quả nào để đánh lừa Bạch Tuyết?", dung: "Một quả táo màu đỏ", sai: ["Một quả chuối", "Một quả cam"] },
        { cau: "Có bao nhiêu chú lùn tốt bụng là bạn của Bạch Tuyết?", dung: "Bảy chú lùn", sai: ["Ba chú lùn", "Năm chú lùn"] }
      ]
    },

    {
      ma: "tg-lo-lem",
      nhom: "thegioi",
      so: 26,
      tieu_de: "Cô Bé Lọ Lem & Chiếc Giày Thủy Tinh",
      phu_de: "Giữ trái tim tử tế và tin vào ước mơ tốt đẹp!",
      icon: "👠",
      the_bai: "Thẻ Cỗ Xe Bí Ngô Phép Thuật",
      anh: "anh/tg-lo-lem.svg",
      mau: ["#312e81", "#0284c7", "#fbcfe8"],
      canh: [
        {
          tieu: "Cô bé Lọ Lem hiền hậu và những người bạn nhỏ",
          mood: "lang_que",
          sfx: "lap-lanh",
          props: ["👗", "🐭", "🐦"],
          loi: "Ngày xưa có cô bé Lọ Lem vô cùng dịu dàng, siêng năng. Dù phải làm việc nhà từ sáng đến tối nhưng nàng lúc nào cũng mỉm cười hát ca, chia sẻ hạt bánh cho những chú chim xanh và các bạn chuột nhỏ trong vườn."
        },
        {
          tieu: "Phép màu của Bà Tiên Đỡ Đầu",
          mood: "dem_trang",
          sfx: "mo-hoi",
          props: ["🎃", "🪄", "✨"],
          loi: "Đêm vũ hội hoàng cung sắp bắt đầu mà Lọ Lem không có váy đẹp để đi. Bỗng ánh sao vàng lấp lánh hiện ra — Bà Tiên Đỡ Đầu mỉm cười bảo: 'Con hãy mang ra một quả bí ngô tròn nhé, chúng ta sẽ hóa phép nào!'",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🪄 Vung Đũa Phép Biến Bí Ngô Thành Cỗ Xe Vàng!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần giúp Bà Tiên Đỡ Đầu biến quả bí ngô thành cỗ xe ngựa lộng lẫy và váy dạ hội lấp lánh!",
            nut: "✨ Úm ba la hóa phép!",
            muc_tieu: 5,
            bieu_tuong: "🪄",
            sfx: "lap-lanh",
            loi_khen: "Lung linh quá! Quả bí ngô đã hóa thành cỗ xe hoàng kim, còn Lọ Lem khoác lên chiếc váy xanh ngân hà tuyệt đẹp!"
          }
        },
        {
          tieu: "Lời dặn trước nửa đêm mười hai giờ",
          mood: "le_hoi",
          sfx: "gioi",
          props: ["🕛", "👠", "🏰"],
          loi: "Bà Tiên Đỡ Đầu dặn thật kỹ rằng đúng tiếng chuông nửa đêm phép màu sẽ hết hiệu lực. Ở buổi vũ hội, Lọ Lem khiêu vũ thật duyên dáng khiến cả hoàng cung trầm trồ. Bỗng đồng hồ điểm 'Boong! Boong!' mười hai giờ!",
          tuong_tac: {
            loai: "chon",
            tieu_de: "👠 Chiếc Kỷ Vật Lấp Lánh Trên Bậc Thềm!",
            hoi: "Khi vội chạy về trước mười hai giờ đêm, Lọ Lem đã vô tình đánh rơi món đồ nào?",
            dap: [
              { chu: "👠 Một chiếc giày thủy tinh trong suốt lấp lánh!", dung: true, phan_hoi: "Chính xác! Chiếc giày thủy tinh bé xinh trở thành manh mối kỳ diệu giúp hoàng tử tìm lại nàng!" },
              { chu: "☂️ Một chiếc ô che mưa màu xanh", dung: false, phan_hoi: "Hihi, trời đêm ấy đầy sao không có mưa đâu! Lọ Lem đánh rơi chiếc giày cơ!" }
            ]
          }
        },
        {
          tieu: "Chiếc giày thủy tinh vừa vặn như in",
          mood: "lang_que",
          sfx: "xu",
          props: ["👠", "✨", "👑"],
          loi: "Hôm sau, đoàn sứ giả của hoàng tử mang chiếc giày thủy tinh đi khắp vương quốc tìm chủ nhân. Chẳng ai đi vừa, nhưng khi đặt nhẹ vào chân Lọ Lem thì chiếc giày vừa khít như sinh ra để dành riêng cho nàng!"
        },
        {
          tieu: "Hạnh phúc dành cho trái tim nhân hậu",
          mood: "bau_troi",
          sfx: "thang",
          props: ["🏰", "💖", "🌈"],
          loi: "Lọ Lem được đón về cung điện sống thật hạnh phúc, và nàng không bao giờ quên những người bạn chim xanh, chuột nhỏ luôn bên mình lúc khó khăn. Trái tim nhân hậu và kiên trì luôn tỏa sáng rực rỡ nhất!"
        }
      ],
      bai_hoc: "Dù gặp hoàn cảnh khó khăn, hãy luôn giữ tấm lòng nhân hậu, lạc quan và đối xử tốt với mọi người xung quanh!",
      hoi_lucie: [
        { cau: "Bà Tiên Đỡ Đầu đã hóa phép đồ vật gì thành cỗ xe ngựa chở Lọ Lem đi dự hội?", dung: "Một quả bí ngô tròn ngoài vườn", sai: ["Một chiếc thùng gỗ", "Một quả dưa hấu"] },
        { cau: "Phép màu của Bà Tiên Đỡ Đầu sẽ hết hiệu lực vào đúng mấy giờ?", dung: "Đúng 12 giờ nửa đêm", sai: ["6 giờ sáng", "9 giờ tối"] }
      ],
      hoi_lucas: [
        { cau: "Lọ Lem đã đánh rơi món đồ gì ở bậc thềm lâu đài?", dung: "Một chiếc giày thủy tinh lấp lánh", sai: ["Một chiếc vương miện", "Một chiếc kẹp tóc"] },
        { cau: "Ai đã giúp Lọ Lem có bộ váy dạ hội xinh đẹp?", dung: "Bà Tiên Đỡ Đầu tốt bụng", sai: ["Chú Sói Xám", "Ông chủ tiệm bánh"] }
      ]
    },

    {
      ma: "tg-cay-dau-than",
      nhom: "thegioi",
      so: 27,
      tieu_de: "Jack và Cây Đậu Thần Khổng Lồ",
      phu_de: "Trí tò mò khám phá và lòng dũng cảm phi thường!",
      icon: "🌱",
      the_bai: "Thẻ Cây Đậu Thần Chọc Trời",
      anh: "anh/tg-cay-dau-than.svg",
      mau: ["#14532d", "#0284c7", "#4ade80"],
      canh: [
        {
          tieu: "Năm hạt đậu thần kỳ màu ngọc bích",
          mood: "lang_que",
          sfx: "lap-lanh",
          props: ["🌱", "✨", "🏡"],
          loi: "Cậu bé Jack sống cùng mẹ trong ngôi nhà nhỏ ven làng. Một hôm đi chợ, Jack gặp một ông lão bí ẩn tặng năm hạt đậu thần phát sáng lấp lánh như ngọc bích. Mẹ nghĩ đậu thường nên gieo ra góc vườn trước nhà."
        },
        {
          tieu: "Cây đậu thần mọc vút xuyên tận tầng mây!",
          mood: "tre_xanh",
          sfx: "suc-manh",
          props: ["🌱", "☁️", "🌟"],
          loi: "Sáng hôm sau thức dậy, Jack tròn mắt kinh ngạc: năm hạt đậu đã nảy mầm mọc thành một thân cây khổng lồ xoắn tít vươn thẳng lên tận những đám mây trắng bồng bềnh! Hãy giúp Jack tưới phép màu cho cây đậu nhé!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🌱 Giúp Cây Đậu Thần Vươn Tới Tầng Mây!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần để giúp Jack leo thật nhanh lên thân cây đậu xanh ngát chạm tới vương quốc trên mây!",
            nut: "🌱 Leo cây đậu thần!",
            muc_tieu: 5,
            bieu_tuong: "☁️",
            sfx: "nhay",
            loi_khen: "Cao vút tận trời xanh rồi! Trước mắt Jack là những đám mây bông mềm mại và một tòa lâu đài cổ tích!"
          }
        },
        {
          tieu: "Khám phá lâu đài mây và cây đàn Hạc biết hát",
          mood: "bau_troi",
          sfx: "gioi",
          props: ["🏰", "🎵", "🥚"],
          loi: "Trên mây, Jack gặp bà Khổng Lồ tốt bụng cho ăn bánh ấm và biết rằng gã Khổng Lồ tham lam đã từng lấy mất của gia đình Jack chiếc đàn Hạc vàng biết tự chơi nhạc và chú gà mái biết đẻ trứng vàng!"
        },
        {
          tieu: "Nhanh trí mang báu vật về cho mẹ",
          mood: "anh_hung",
          sfx: "mo-hoi",
          props: ["🎵", "💨", "🌱"],
          loi: "Lúc gã Khổng Lồ đang ngủ gật, Jack nhanh nhẹn lấy lại cây đàn Hạc vàng của gia đình rồi tụt thật nhanh theo thân cây đậu về nhà. Gã Khổng Lồ đuổi theo sát nút! Jack nên làm gì khi vừa chạm mặt đất?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "⚡ Quyết Định Nhanh Trí Của Jack!",
            hoi: "Vừa xuống tới vườn nhà mà gã Khổng Lồ đang trèo theo xuống, Jack nên làm sao?",
            dap: [
              { chu: "🪓 Nhanh tay cắt thân cây đậu thần để gã Khổng Lồ không thể xuống làm hại làng!", dung: true, phan_hoi: "Đỉnh quá! Cây đậu thần nghiêng đổ nhẹ nhàng, bảo vệ an toàn cho cả mẹ và dân làng!" },
              { chu: "👋 Đứng ở gốc cây vẫy tay chờ gã Khổng Lồ xuống", dung: false, phan_hoi: "Ôi nguy lắm, gã Khổng Lồ to đùng mà! Phải nhanh trí chặn đường gã lại ngay!" }
            ]
          }
        },
        {
          tieu: "Cuộc sống ấm no tràn ngập tiếng nhạc",
          mood: "le_hoi",
          sfx: "thang",
          props: ["🎵", "🏡", "💖"],
          loi: "Từ ngày ấy, tiếng đàn Hạc vàng ngọt ngào mỗi tối vang lên giúp hai mẹ con Jack có cuộc sống sung túc, lại còn chia sẻ niềm vui giúp đỡ khắp xóm làng!"
        }
      ],
      bai_hoc: "Dũng cảm đối mặt khó khăn, nhanh trí ứng biến và luôn biết yêu thương chăm lo cho gia đình!",
      hoi_lucie: [
        { cau: "Năm hạt đậu thần gieo ngoài vườn sau một đêm đã biến hóa kỳ diệu thế nào?", dung: "Mọc thành cây đậu khổng lồ vươn cao tận tầng mây", sai: ["Nở thành năm bông hoa hồng", "Biến thành năm hòn đá"] },
        { cau: "Trên tòa lâu đài mây có báu vật âm nhạc kỳ diệu nào của nhà Jack?", dung: "Cây đàn Hạc vàng biết tự gảy nhạc và hát", sai: ["Chiếc trống đồng", "Cây sáo trúc"] }
      ],
      hoi_lucas: [
        { cau: "Jack đã trèo lên thứ gì để đi tới vương quốc trên mây?", dung: "Cây đậu thần khổng lồ", sai: ["Cái thang gỗ", "Con rồng xanh"] },
        { cau: "Chú gà đặc biệt trong chuyện biết đẻ ra quả trứng bằng gì?", dung: "Trứng bằng vàng lấp lánh", sai: ["Trứng bằng sô-cô-la", "Trứng bằng băng"] }
      ]
    },

    {
      ma: "tg-ti-hon",
      nhom: "thegioi",
      so: 28,
      tieu_de: "Cô Bé Tí Hon Thumbelina",
      phu_de: "Nhỏ bé bằng ngón tay cái nhưng trái tim ấm áp bao la!",
      icon: "🌷",
      the_bai: "Thẻ Bông Hoa Tulip Phép Màu",
      anh: "anh/tg-ti-hon.svg",
      mau: ["#9d174d", "#15803d", "#f472b6"],
      canh: [
        {
          tieu: "Cô bé sinh ra từ đóa hoa Tulip hồng rực",
          mood: "lang_que",
          sfx: "lap-lanh",
          props: ["🌷", "✨", "🧚"],
          loi: "Ngày xưa có một người phụ nữ hiền hậu trồng hạt giống hoa thần trong chậu nhỏ. Khi đóa hoa Tulip rực rỡ hé nở, ngồi chính giữa nhụy hoa vàng là một cô bé xinh đẹp bé xíu chỉ bằng đốt ngón tay cái, đặt tên là Cô Bé Tí Hon!"
        },
        {
          tieu: "Chiếc nôi vỏ óc chó và cánh hoa hồng làm chăn",
          mood: "lang_que",
          sfx: "gioi",
          props: ["🌸", "🦋", "💧"],
          loi: "Cô Bé Tí Hon ngủ trong chiếc nôi làm từ nửa vỏ quả óc chó, đắp chăn cánh hoa hồng và chèo chiếc thuyền cánh hoa Tulip trên đĩa nước trong veo. Giọng hát dịu dàng của cô làm hoa cỏ xung quanh vui tươi hẳn lên!"
        },
        {
          tieu: "Chăm sóc chú Chim Én nhỏ bị thương trong mùa đông",
          mood: "dem_trang",
          sfx: "mo-hoi",
          props: ["🐦", "❄️", "💖"],
          loi: "Mùa đông lạnh giá tới, Cô Bé Tí Hon lạc vào hang chuột đồng và phát hiện một chú Chim Én nhỏ bị cóng lạnh nằm thiếp đi. Tí Hon liền dệt chiếc chăn rơm ấm đắp cho Chim Én và mang từng giọt nước ấm chăm sóc bạn!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "💖 Sưởi Ấm Cứu Chú Chim Én Nhỏ!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần giúp Cô Bé Tí Hon đắp chăn ấm và gửi hơi ấm yêu thương đánh thức bạn Chim Én nhé!",
            nut: "🐦 Sưởi ấm cho Chim Én!",
            muc_tieu: 5,
            bieu_tuong: "💖",
            sfx: "lap-lanh",
            loi_khen: "Chim Én mở mắt hót líu lo khỏe mạnh trở lại! Bạn ấy xúc động cảm ơn Tí Hon suốt đời không quên!"
          }
        },
        {
          tieu: "Chuyến bay tới Vương Quốc Muôn Hoa ngập nắng",
          mood: "bau_troi",
          sfx: "vut",
          props: ["🐦", "🌻", "☀️"],
          loi: "Mùa xuân đến, Chim Én dang rộng đôi cánh đón Cô Bé Tí Hon bay vút qua núi non đến Vương Quốc Muôn Hoa rực rỡ ánh nắng. Ở đó, vị Hoàng Tử Hoa có đôi cánh pha lê mừng rỡ đón chào Tí Hon! Đố con điều gì tạo nên phép màu ấy?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🌷 Phép Màu Của Lòng Nhân Ái!",
            hoi: "Nhờ hành động tốt đẹp nào mà Cô Bé Tí Hon được Chim Én đưa tới Vương Quốc Muôn Hoa?",
            dap: [
              { chu: "💖 Vì Tí Hon đã tận tình sưởi ấm và cứu sống chú Chim Én giữa mùa đông lạnh!", dung: true, phan_hoi: "Tuyệt vời! Lòng tốt bé nhỏ nhưng mang lại đôi cánh đưa ta tới hạnh phúc diệu kỳ!" },
              { chu: "🎫 Vì Tí Hon mua vé máy bay", dung: false, phan_hoi: "Hihi, chính tình bạn ấm áp với Chim Én mới là chuyến bay tuyệt vời nhất đấy!" }
            ]
          }
        },
        {
          tieu: "Đôi cánh tiên lấp lánh của Nữ Hoàng Hoa",
          mood: "le_hoi",
          sfx: "thang",
          props: ["🧚", "🌷", "🌈"],
          loi: "Cô Bé Tí Hon được tặng một đôi cánh tiên trong suốt lấp lánh để tự do bay lượn từ bông hoa này sang bông hoa khác, ca hát vui vẻ cùng Chim Én và tất cả các loài hoa khắp khu vườn!"
        }
      ],
      bai_hoc: "Đừng nghĩ mình nhỏ bé mà không thể giúp ích — một trái tim biết yêu thương có thể tạo nên kỳ tích!",
      hoi_lucie: [
        { cau: "Cô Bé Tí Hon đã bước ra từ loài hoa xinh đẹp nào?", dung: "Một đóa hoa Tulip hồng rực rỡ", sai: ["Hoa xương rồng", "Hoa hướng dương"] },
        { cau: "Khi mùa đông lạnh giá, Cô Bé Tí Hon đã cứu giúp người bạn nào?", dung: "Một chú Chim Én nhỏ bị cóng lạnh", sai: ["Một chú Gấu Bắc Cực", "Một chú Cá Voi"] }
      ],
      hoi_lucas: [
        { cau: "Cô Bé Tí Hon nhỏ bé cỡ nào nhỉ?", dung: "Nhỏ xíu bằng ngón tay cái", sai: ["Cao bằng cây tre", "To bằng chú voi"] },
        { cau: "Ai đã cõng Cô Bé Tí Hon bay tới Vương Quốc Muôn Hoa?", dung: "Chú Chim Én tốt bụng", sai: ["Chú Rùa nhỏ", "Chú Cáo đỏ"] }
      ]
    },

    /* ======================== 4 NGỤ NGÔN Ê-ĐỐP KINH ĐIỂN MỚI (#29 -> #32) ======================== */
    {
      ma: "nn-qua-uong-nuoc",
      nhom: "ngungon",
      so: 29,
      tieu_de: "Con Quạ Thông Minh Uống Nước Bình",
      phu_de: "Gặp việc khó đừng nản — động não sáng tạo sẽ tìm ra cách!",
      icon: "🐦",
      the_bai: "Thẻ Chú Quạ Sáng Tạo",
      anh: "anh/nn-qua-uong-nuoc.svg",
      mau: ["#1e3a8a", "#0f766e", "#38bdf8"],
      canh: [
        {
          tieu: "Chiếc bình cổ cao giữa trưa nắng gắt",
          mood: "lang_que",
          sfx: "vut",
          props: ["☀️", "🐦", "🏺"],
          loi: "Một buổi trưa mùa hè nắng chói chang, chú Quạ đen bay mãi đi tìm nước uống. May sao chú thấy một chiếc bình gốm đặt dưới gốc cây, trong bình có nước mát nhưng mực nước lại nằm tận dưới đáy còn cổ bình thì vừa cao vừa hẹp!"
        },
        {
          tieu: "Cố thò mỏ không tới — nghĩ cách thông minh nào!",
          mood: "lang_que",
          sfx: "mo-hoi",
          props: ["🏺", "🪨", "💡"],
          loi: "Quạ cố kiễng chân thò mỏ vào nhưng vẫn thiếu một đoạn xa mới chạm nước, đẩy đổ bình thì bình lại quá nặng! Nhìn quanh thấy rất nhiều viên sỏi nhỏ bên đường, Quạ nảy ra một sáng kiến khoa học cực hay. Đố con là cách gì?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "💡 Sáng Kiến Khoa Học Của Chú Quạ!",
            hoi: "Làm sao để nước dưới đáy bình tự dâng cao lên tới miệng bình?",
            dap: [
              { chu: "🪨 Gắp từng viên sỏi thả vào bình để sỏi chiếm chỗ đẩy nước dâng lên!", dung: true, phan_hoi: "Thiên tài khoa học! Sỏi chìm xuống đáy chiếm thể tích sẽ đẩy mực nước dâng cao lên ngay lập tức!" },
              { chu: "🌬️ Đứng thổi phù phù vào miệng bình cho nước bay lên", dung: false, phan_hoi: "Hihi thổi gió thì nước chỉ gợn sóng chứ không dâng lên đâu! Dùng mấy viên sỏi xem sao nhé!" }
            ]
          }
        },
        {
          tieu: "Kiên nhẫn gắp từng viên sỏi thả vào bình",
          mood: "anh_hung",
          sfx: "xu",
          props: ["🪨", "💧", "🐦"],
          loi: "Nào, chúng mình hãy cùng chú Quạ kiên trì gắp từng viên sỏi thả vào bình để ngắm mực nước dâng cao lên nhé!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🪨 Thả 5 Viên Sỏi Làm Nước Dâng Lên!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần giúp chú Quạ gắp sỏi thả vào bình gốm cho mực nước dâng đầy tận miệng bình!",
            nut: "🪨 Thả viên sỏi vào bình!",
            muc_tieu: 5,
            bieu_tuong: "💧",
            sfx: "nhay",
            loi_khen: "Tõm! Tõm! Tõm! Nước mát trong veo đã dâng lên sát miệng bình rồi!"
          }
        },
        {
          tieu: "Ngụm nước mát lành của trí thông minh",
          mood: "bau_troi",
          sfx: "gioi",
          props: ["💧", "🐦", "✨"],
          loi: "Chú Quạ sung sướng uống từng ngụm nước mát rượi, đôi mắt sáng long lanh đầy tự hào. Hóa ra chẳng có bài toán nào quá khó khi ta bình tĩnh quan sát và kiên trì thực hiện!"
        },
        {
          tieu: "Bí quyết vượt khó của nhà khoa học nhí",
          mood: "le_hoi",
          sfx: "thang",
          props: ["🧠", "🏆", "🌈"],
          loi: "Cả khu rừng nghe chuyện đều vỗ tay khen ngợi trí thông minh của chú Quạ. Các bạn nhỏ khi làm bài khó hay gặp trở ngại cũng hãy bình tĩnh suy nghĩ sáng tạo như bạn Quạ nhé!"
        }
      ],
      bai_hoc: "Cái khó ló cái khôn — bình tĩnh quan sát, sáng tạo và kiên trì từng bước sẽ giải được mọi bài toán khó!",
      hoi_lucie: [
        { cau: "Vì sao thả sỏi vào bình lại làm mực nước dâng cao lên miệng bình?", dung: "Vì các viên sỏi chìm xuống đáy chiếm chỗ của nước nên đẩy nước dâng lên", sai: ["Vì viên sỏi biến thành nước", "Vì chiếc bình nhỏ lại"] },
        { cau: "Bài học quý giá nhất từ truyện Con Quạ Thông Minh là gì?", dung: "Gặp khó khăn không bỏ cuộc mà bình tĩnh động não tìm cách sáng tạo", sai: ["Nên mang theo ống hút", "Không nên đi chơi buổi trưa"] }
      ],
      hoi_lucas: [
        { cau: "Chú Quạ đã thả thứ gì vào bình để nước dâng lên?", dung: "Những viên sỏi nhỏ", sai: ["Những chiếc lá khô", "Những hạt cát"] },
        { cau: "Lúc đầu vì sao chú Quạ chưa uống được nước trong bình?", dung: "Vì cổ bình cao và nước nằm tận dưới đáy", sai: ["Vì bình đậy nắp kín", "Vì nước quá nóng"] }
      ]
    },

    {
      ma: "nn-ngong-trung-vang",
      nhom: "ngungon",
      so: 30,
      tieu_de: "Con Ngỗng Đẻ Trứng Vàng",
      phu_de: "Kiên nhẫn chăm sóc, chớ tham lợi nhanh mà mất hết!",
      icon: "🪿",
      the_bai: "Thẻ Quả Trứng Vàng Kiên Nhẫn",
      anh: "anh/nn-ngong-trung-vang.svg",
      mau: ["#78350f", "#15803d", "#facc15"],
      canh: [
        {
          tieu: "Chú Ngỗng trắng kỳ diệu trong trang trại nhỏ",
          mood: "lang_que",
          sfx: "vit",
          props: ["🪿", "🥚", "✨"],
          loi: "Ngày xưa có bác nông dân chăm chỉ nuôi một chú Ngỗng trắng mượt mà. Một sáng nọ, bác ngạc nhiên tột độ khi thấy trong ổ rơm không phải trứng thường mà là một quả trứng vàng óng ánh nặng trĩu!"
        },
        {
          tieu: "Mỗi ngày một quả trứng vàng lấp lánh",
          mood: "le_hoi",
          sfx: "xu",
          props: ["🥚", "🌾", "💖"],
          loi: "Ngày nào cũng đều đặn, hễ được ăn thóc thơm và uống nước sạch là chú Ngỗng lại đẻ tặng bác nông dân đúng một quả trứng vàng. Nhờ vậy gia đình bác ngày càng khấm khá, chẳng còn lo thiếu thốn!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🌾 Chăm Sóc Chú Ngỗng Trắng Quý Giá!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần để cho chú Ngỗng ăn thóc thơm và vuốt ve bạn ấy thật nhẹ nhàng nhé!",
            nut: "🌾 Cho Ngỗng ăn thóc thơm!",
            muc_tieu: 5,
            bieu_tuong: "🥚",
            sfx: "xu",
            loi_khen: "Chú Ngỗng vui vẻ vỗ cánh đẻ ra quả trứng vàng lấp lánh như ánh mặt trời!"
          }
        },
        {
          tieu: "Ý nghĩ vội vàng thiếu kiên nhẫn",
          mood: "lang_que",
          sfx: "mo-hoi",
          props: ["🤔", "💰", "⚠️"],
          loi: "Dần dần, bác nông dân sinh lòng nôn nóng, muốn giàu thật nhanh trong một ngày chứ không muốn chờ từng hôm. Bác chợt nghĩ ra ý định ép chú Ngỗng phải đẻ liền trăm quả một lúc! Con hãy khuyên bác ngay nào!",
          tuong_tac: {
            loai: "chon",
            tieu_de: "💚 Lời Khuyên Thông Thái Cho Bác Nông Dân!",
            hoi: "Bác nông dân nên đối xử với chú Ngỗng đẻ trứng vàng thế nào?",
            dap: [
              { chu: "💚 Kiên nhẫn chăm sóc, yêu thương Ngỗng mỗi ngày thì của quý sẽ bền lâu mãi mãi!", dung: true, phan_hoi: "Tuyệt đỉnh! Kiên nhẫn tích lũy từng chút mỗi ngày giống như các con tích Xu CIECAS vậy!" },
              { chu: "😠 Bắt ép Ngỗng không cho nghỉ để lấy thật nhiều trứng ngay lập tức", dung: false, phan_hoi: "Ôi làm thế chú Ngỗng kiệt sức bay mất thì chẳng còn quả trứng nào đâu! Chọn lại cách khôn ngoan nhé!" }
            ]
          }
        },
        {
          tieu: "Bài học đắt giá của lòng tham vội vã",
          mood: "tre_xanh",
          sfx: "sam",
          props: ["💨", "🪿", "💡"],
          loi: "Trong truyện ngụ ngôn xưa, vì quá tham lam vội vã làm hoảng sợ chú Ngỗng quý nên chú Ngỗng giận dỗi vỗ cánh bay đi mất, để lại chiếc ổ rơm trống không khiến bác nông dân vô cùng ân hận."
        },
        {
          tieu: "Tích tiểu thành đại — Chậm mà bền vững",
          mood: "bau_troi",
          sfx: "thang",
          props: ["🐷", "🪙", "🌈"],
          loi: "Thành quả lớn lao nào cũng cần thời gian vun đắp từng ngày — học mỗi ngày một chút, tiết kiệm mỗi ngày một chút mới là bí quyết giàu có và giỏi giang bền vững nhất!"
        }
      ],
      bai_hoc: "Biết quý trọng những gì đang có, kiên nhẫn tích lũy từng ngày và đừng bao giờ tham lợi trước mắt!",
      hoi_lucie: [
        { cau: "Vì sao bác nông dân lại mất đi nguồn trứng vàng quý giá của mình?", dung: "Vì tham lam, thiếu kiên nhẫn muốn lấy thật nhiều ngay một lúc", sai: ["Vì chú Ngỗng không thích ăn thóc", "Vì trời đổ mưa to"] },
        { cau: "Câu chuyện khuyên chúng ta điều gì trong học tập và tiết kiệm?", dung: "Kiên trì tích lũy đều đặn mỗi ngày sẽ tạo ra thành quả bền vững", sai: ["Đợi sát ngày thi mới học một thể", "Tiêu hết tiền ngay lập tức"] }
      ],
      hoi_lucas: [
        { cau: "Mỗi ngày chú Ngỗng trắng đẻ ra quả trứng bằng gì?", dung: "Một quả trứng bằng vàng", sai: ["Một quả bóng bay", "Một chiếc kẹo"] },
        { cau: "Muốn giữ điều tốt đẹp bền lâu, chúng mình cần đức tính gì?", dung: "Kiên nhẫn và biết trân trọng", sai: ["Tham lam và vội vàng", "Lười biếng"] }
      ]
    },

    {
      ma: "nn-gio-mat-troi",
      nhom: "ngungon",
      so: 31,
      tieu_de: "Gió Bắc và Mặt Trời",
      phu_de: "Sự ấm áp dịu dàng luôn mạnh mẽ hơn quát mắng thô bạo!",
      icon: "☀️",
      the_bai: "Thẻ Tia Nắng Ấm Áp",
      anh: "anh/nn-gio-mat-troi.svg",
      mau: ["#1e3a8a", "#ea580c", "#fde047"],
      canh: [
        {
          tieu: "Cuộc thi tài trên bầu trời rộng lớn",
          mood: "bau_troi",
          sfx: "vut",
          props: ["🌬️", "☀️", "☁️"],
          loi: "Trên bầu trời cao xanh, bác Gió Bắc hùng hổ tranh cãi với chị Mặt Trời xem ai là người mạnh nhất. Thấy một anh khách bộ hành đang khoác chiếc áo choàng dày đi dạo dưới đường, cả hai quyết định thi xem ai làm anh ấy tự nguyện cởi chiếc áo choàng ra trước!"
        },
        {
          tieu: "Gió Bắc gào thét thổi mạnh hết sức",
          mood: "bien_song",
          sfx: "sam",
          props: ["🌬️", "🧥", "🥶"],
          loi: "Gió Bắc ra tay trước, phồng má thổi ù ù như bão lốc làm cây cối nghiêng ngả! Thế nhưng gió càng thổi lạnh buốt thì anh khách lại càng túm chặt hai vạt áo choàng quấn sát vào người hơn. Gió Bắc đành thở dốc chịu thua!"
        },
        {
          tieu: "Tới lượt chị Mặt Trời tỏa nắng dịu dàng",
          mood: "le_hoi",
          sfx: "lap-lanh",
          props: ["☀️", "🌻", "✨"],
          loi: "Chị Mặt Trời mỉm cười hiền hòa bước ra sau đám mây, nhẹ nhàng gửi xuống từng tia nắng vàng ấm áp lung linh! Hãy cùng chị Mặt Trời lan tỏa nắng ấm nhé!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "☀️ Tỏa Tia Nắng Ấm Áp Cùng Chị Mặt Trời!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần để thắp sáng những tia nắng dịu êm sưởi ấm cả con đường nhé!",
            nut: "☀️ Tỏa nắng ấm dịu dàng!",
            muc_tieu: 5,
            bieu_tuong: "☀️",
            sfx: "lap-lanh",
            loi_khen: "Ấm áp quá! Chim hót líu lo, hoa nở rực rỡ, anh khách vui vẻ tự tay cởi chiếc áo choàng khoác lên vai!"
          }
        },
        {
          tieu: "Vì sao chị Mặt Trời chiến thắng thật nhẹ nhàng?",
          mood: "bau_troi",
          sfx: "mo-hoi",
          props: ["💖", "☀️", "🤝"],
          loi: "Gió Bắc ngạc nhiên lắm, hỏi chị Mặt Trời bí quyết chiến thắng. Con giúp chị Mặt Trời giải thích thật hay nhé!",
          tuong_tac: {
            loai: "chon",
            tieu_de: "☀️ Bí Quyết Sức Mạnh Của Sự Dịu Dàng!",
            hoi: "Câu chuyện Gió Bắc và Mặt Trời dạy chúng ta điều gì tuyệt vời?",
            dap: [
              { chu: "💛 Lời nói dịu dàng, ấm áp và thuyết phục luôn hiệu quả hơn quát mắng hay ép buộc!", dung: true, phan_hoi: "Xuất sắc! Một nụ cười và lời nói nhẹ nhàng có thể mở cửa mọi trái tim!" },
              { chu: "🌬️ Phải thổi to gấp mười lần mới thắng được", dung: false, phan_hoi: "Thổi mạnh quá người ta chỉ càng co ro giữ chặt áo thôi! Sự ấm áp mới chiến thắng đấy!" }
            ]
          }
        },
        {
          tieu: "Nụ cười ấm áp lan tỏa khắp nơi",
          mood: "le_hoi",
          sfx: "thang",
          props: ["🌈", "☀️", "💖"],
          loi: "Gió Bắc gật gù thán phục, từ đó thôi không thổi gào dữ dội nữa mà thường hóa thành những làn gió mát nhè nhẹ vui đùa cùng chị Mặt Trời!"
        }
      ],
      bai_hoc: "Sự dịu dàng, kiên nhẫn và lời nói yêu thương luôn có sức mạnh cảm hóa kỳ diệu hơn mọi sự nóng nảy!",
      hoi_lucie: [
        { cau: "Khi Gió Bắc thổi càng mạnh thì người khách bộ hành đã làm gì?", dung: "Càng giữ chặt chiếc áo choàng quấn sát vào người hơn", sai: ["Vội cởi áo choàng ngay", "Ngồi xuống hát"] },
        { cau: "Trong cuộc sống hằng ngày, câu chuyện này khuyên chúng ta ứng xử với bạn bè và em nhỏ ra sao?", dung: "Nói năng nhẹ nhàng, ấm áp thuyết phục thay vì quát mắng ép buộc", sai: ["Phải nói thật to để bạn sợ", "Không cần nói chuyện với ai"] }
      ],
      hoi_lucas: [
        { cau: "Giữa Gió Bắc và Mặt Trời, ai là người thắng cuộc thi làm anh khách cởi áo?", dung: "Chị Mặt Trời ấm áp dịu dàng", sai: ["Bác Gió Bắc thổi mạnh", "Cả hai đều thua"] },
        { cau: "Khi muốn nhờ bạn giúp đỡ, con nên nói bằng giọng thế nào?", dung: "Giọng dịu dàng, lễ phép và mỉm cười", sai: ["Quát thật to", "Nhăn mặt giận dữ"] }
      ]
    },

    {
      ma: "nn-cao-chum-nho",
      nhom: "ngungon",
      so: 32,
      tieu_de: "Chú Cáo và Chùm Nho Xanh",
      phu_de: "Dám nhận mình chưa làm được để cố gắng rèn luyện giỏi hơn!",
      icon: "🍇",
      the_bai: "Thẻ Chùm Nho Trung Thực",
      anh: "anh/nn-cao-chum-nho.svg",
      mau: ["#4c1d95", "#15803d", "#c084fc"],
      canh: [
        {
          tieu: "Giàn nho tím chín mọng tỏa hương thơm ngát",
          mood: "lang_que",
          sfx: "lap-lanh",
          props: ["🍇", "🦊", "☀️"],
          loi: "Một chiều thu nắng dịu, chú Cáo đỏ dạo bước qua khu vườn xanh mát thì bắt gặp một giàn nho trĩu quả tím mọng nước, thơm lừng đung đưa trên cành cao!"
        },
        {
          tieu: "Nhảy ba lần vẫn chưa chạm tới chùm nho",
          mood: "tre_xanh",
          sfx: "nhay",
          props: ["🦊", "⬆️", "🍇"],
          loi: "Cáo thèm lắm, lấy đà bật nhảy thật cao hết lần này đến lần khác nhưng giàn nho cao quá, đầu mũi Cáo vẫn thiếu một gang tay nữa mới với tới!"
        },
        {
          tieu: "Câu nói chống chế quen thuộc của chú Cáo",
          mood: "lang_que",
          sfx: "mo-hoi",
          props: ["🦊", "💭", "❓"],
          loi: "Mệt lử mà chưa hái được nho, Cáo sợ các bạn cười nên vội quay đi bĩu môi bảo: 'Hừ, chùm nho kia chắc còn xanh và chua lắm, tớ thèm vào ăn!' Con nghĩ Cáo nói vậy có thật lòng không?",
          tuong_tac: {
            loai: "chon",
            tieu_de: "🍇 Thái Độ Trung Thực Khi Chưa Làm Được!",
            hoi: "Khi gặp việc khó chưa làm được ngay, thái độ nào đáng khen hơn chú Cáo?",
            dap: [
              { chu: "💪 Dũng cảm nhận mình chưa đủ cao và nghĩ cách rèn luyện hoặc nhờ bạn giúp!", dung: true, phan_hoi: "Quá tuyệt vời! Dám nhận điều mình chưa giỏi chính là bước đầu tiên để trở thành siêu nhân!" },
              { chu: "🙈 Chê đồ đó dở tệ để tự an ủi rồi bỏ đi luôn", dung: false, phan_hoi: "Chê 'nho còn xanh lắm' chỉ là tự dối lòng thôi bé ơi! Chọn cách dũng cảm cố gắng nhé!" }
            ]
          }
        },
        {
          tieu: "Rèn luyện bật nhảy và hợp tác cùng bạn Sóc",
          mood: "anh_hung",
          sfx: "gioi",
          props: ["🐿️", "🦊", "🍇"],
          loi: "Hôm sau, chú Cáo tỉnh ngộ quay lại vườn, vui vẻ tập bật nhảy khỏe hơn và nhờ bạn Sóc nhanh nhẹn trên cành cao cùng hái chia đôi chùm nho ngọt lịm!",
          tuong_tac: {
            loai: "cham",
            tieu_de: "🍇 Tập Nhảy Cao & Hái Nho Cùng Bạn Sóc!",
            huong_dan: "Chạm hoặc nhấn OK 5 lần giúp chú Cáo bật nhảy cao thật khỏe đón những quả nho tím ngọt lịm bạn Sóc chuyền xuống!",
            nut: "🦊 Bật nhảy đón nho!",
            muc_tieu: 5,
            bieu_tuong: "🍇",
            sfx: "xu",
            loi_khen: "Ngọt lịm luôn! Chú Cáo và bạn Sóc cùng thưởng thức giỏ nho tím đầy ắp thật vui vẻ!"
          }
        },
        {
          tieu: "Trưởng thành từ mỗi lần cố gắng",
          mood: "le_hoi",
          sfx: "thang",
          props: ["🏆", "🍇", "💖"],
          loi: "Cáo mỉm cười nhận ra: không làm được ngay chẳng có gì đáng xấu hổ cả — chỉ cần thành thật với bản thân, chăm chỉ tập luyện và biết hợp tác cùng bạn bè thì chùm nho ngọt nhất cũng sẽ nằm trong tay!"
        }
      ],
      bai_hoc: "Khi chưa làm được việc khó, đừng chê bai hay đổ lỗi — hãy dũng cảm nhận ra để rèn luyện và hợp tác tiến bộ hơn!",
      hoi_lucie: [
        { cau: "Vì sao lúc đầu Cáo lại bảo chùm nho tím chín mọng 'còn xanh và chua lắm'?", dung: "Vì Cáo nhảy không với tới nên nói chống chế cho đỡ ngại", sai: ["Vì Cáo đã nếm thử rồi", "Vì Cáo bị đau răng"] },
        { cau: "Khi làm một bài tập khó chưa giải được ngay, cách ứng xử hay nhất là gì?", dung: "Thẳng thắn thừa nhận, cố gắng tìm hiểu thêm hoặc hỏi thầy cô, bố mẹ", sai: ["Chê bài đó không hay rồi bỏ qua", "Giấu vở đi"] }
      ],
      hoi_lucas: [
        { cau: "Chú Cáo muốn hái loại quả nào trên giàn cao?", dung: "Chùm nho tím chín mọng", sai: ["Quả dưa hấu", "Quả chuối tiêu"] },
        { cau: "Hôm sau, bạn nhỏ nào đã hợp tác giúp Cáo hái nho thật vui?", dung: "Bạn Sóc nhanh nhẹn", sai: ["Bạn Cá Vàng", "Bạn Rùa"] }
      ]
    }
  ];

  if (!root.KhoTruyenCoTich) {
    root.KhoTruyenCoTich = {
      TRUYEN: [],
      timTheoMa: function (ma) {
        for (var i = 0; i < this.TRUYEN.length; i++) {
          if (this.TRUYEN[i].ma === ma) return this.TRUYEN[i];
        }
        return null;
      }
    };
  }
  for (var k = 0; k < TAP2.length; k++) {
    root.KhoTruyenCoTich.TRUYEN.push(TAP2[k]);
  }
})(window);
