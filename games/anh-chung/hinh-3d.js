/* Hình 3D trong suốt (bộ Fluent Emoji 3D của Microsoft, giấy phép MIT) để vẽ đồ vật, con vật trong game Canvas.
   H3.ve(ctx, "1f43b", x, y, cao, xoay)  vẽ ở giữa (x, y), trả về true nếu hình đã tải xong;  H3.url("1f43b")  đường dẫn cho <img>. */
(function () {
  if (window.H3) return;
  var me = document.currentScript, GOC = (me ? me.src.replace(/hinh-3d\.js.*$/, "") : "/games/anh-chung/") + "hinh3d/", kho = {};
  function lay(m) { if (!kho[m]) { kho[m] = new Image(); kho[m].src = GOC + m + ".webp"; } return kho[m]; }
  window.H3 = {
    url: function (m) { return GOC + m + ".webp"; },
    tai: function (ds) { ds.forEach(lay); },
    ve: function (c, m, x, y, s, xoay, lat) {
      var im = lay(m); if (!im.complete || !im.naturalWidth) return false;
      c.save(); c.translate(x, y); if (xoay) c.rotate(xoay); if (lat) c.scale(-1, 1); c.drawImage(im, -s / 2, -s / 2, s, s); c.restore(); return true;
    }
  };
})();
