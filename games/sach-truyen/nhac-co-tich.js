/* Nhạc nền truyện theo tâm trạng từng cảnh (31/12/2026): nhạc thật thu sẵn, phát qua ../anh-chung/nhac-nen.js.
   Bản cũ tự ghép nốt bằng oscillator nghe đơn điệu nên đã bỏ. Tự nhỏ xuống khi cô Hoài My đang kể (nhac-nen.js lo). */
(function (root) {
  "use strict";
  var BO = {
    lang_que:   { ten: "🎋 Làng Quê",    bai: ["guzheng", "koi"] },
    chien_tran: { ten: "🥁 Hào Hùng",    bai: ["heroic"] },
    bien_song:  { ten: "🌊 Biển Xanh",   bai: ["aquarium"] },
    le_hoi:     { ten: "🏮 Hội Làng",    bai: ["shenyang", "inn"] },
    dem_trang:  { ten: "🌙 Ru Ngủ",      bai: ["kalimba"] }
  };
  var mood = "lang_que", ngu = false, dang = "";
  function khoa() {
    if (ngu) return "dem_trang";
    if (mood === "chien_tran" || mood === "anh_hung") return "chien_tran";
    if (mood === "bau_troi") return "le_hoi";
    return BO[mood] ? mood : "lang_que";
  }
  function ap() {
    var k = khoa(); if (k === dang || !root.NhacNen || !root.NhacNen.datDanhSach) return;
    dang = k; root.NhacNen.datDanhSach(BO[k].bai); root.NhacNen.datNho(ngu ? 0.6 : 1);
  }
  root.NhacCoTich = {
    datTamTrang: function (m) { mood = m || "lang_que"; ap(); return this.tenHienTai(); },
    datGioNgu: function (on) { ngu = !!on; ap(); return this.tenHienTai(); },
    batTat: function (v) { if (!root.NhacNen) return false; var b = typeof v === "boolean" ? v : !root.NhacNen.dangBat(); root.NhacNen.bat(b); return b; },
    dangBat: function () { return !!(root.NhacNen && root.NhacNen.dangBat()); },
    tenHienTai: function () { return BO[khoa()].ten; }
  };
})(window);
