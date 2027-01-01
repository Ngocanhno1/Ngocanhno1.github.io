/* Bảo vệ hiển thị & điều khiển cảm ứng toàn hệ thống cho iPhone/iPad Safari + Smart TV LG (V6 — 10/12/2026)
   - Không tạo AudioContext thừa gây tốn kênh âm thanh iOS/iPadOS; dùng chung trình mở khóa của giong-noi.js.
   - Vá triệt để lỗi đè HUD/nút Trang chủ trong Thợ Mỏ Nhí 3D trên CẢ TV LG, iPad và iPhone.
   - Gọn nút nhạc & nút về nhà trên iPhone/iPad, tuyệt đối không che chữ hay D-pad.
*/
(function () {
  if (window.__vaTruyenMobileTvV6) return;
  window.__vaTruyenMobileTvV6 = true;
  window.__vaTruyenMobileTvV5 = true;
  window.__vaTruyenMobileTvV4 = true;
  window.__vaTruyenMobileTvV3 = true;

  var href = location.href || "";
  var isInGame = location.pathname.indexOf("/games/") !== -1;

  // 1. Quy tắc CSS chung cho MỌI game (/games/...) trên điện thoại & iPad
  if (isInGame) {
    var stAll = document.createElement("style");
    stAll.id = "ll-clean-all-games-mobile";
    stAll.textContent = [
      "@media (max-width: 900px) {",
      "  canvas#cv, canvas#c, canvas#c3d, #cv, #cv2, #c, #c3d, #three > canvas, #khung3d > canvas { width: 100% !important; height: 100% !important; max-width: none !important; }",
      "  #nutVeNha { top: max(8px, env(safe-area-inset-top, 0px)) !important; left: max(8px, env(safe-area-inset-left, 0px)) !important; bottom: auto !important; transform: none !important; width: 38px !important; height: 38px !important; opacity: 0.88 !important; z-index: 9975 !important; }",
      "  #ll-nut-nhac, button[aria-label*='nhạc']:not(#ll-nut-jukebox), button[title*='nhạc']:not(#ll-nut-jukebox), #nutNhac { top: max(8px, env(safe-area-inset-top, 0px)) !important; right: max(8px, env(safe-area-inset-right, 0px)) !important; bottom: auto !important; left: auto !important; width: 38px !important; height: 38px !important; z-index: 9980 !important; }",
      "  #ll-lv-badge-game { display: none !important; }",
      "}"
    ].join("\n");
    (document.head || document.documentElement).appendChild(stAll);
  }

  // 2. Vá triệt để THỢ MỎ NHÍ trên TV LG + iPad + iPhone
  if (/tho-mo-nhi/i.test(href)) {
    var stTM = document.createElement("style");
    stTM.id = "ll-fix-thomo-all-v6";
    stTM.textContent = [
      "/* Chừa khoảng trống bên phải HUD trên MỌI màn hình (TV LG, iPad, iPhone) để nút Trang chủ KHÔNG BAO GIỜ đè huy hiệu 31/31 */",
      "#hud { padding-right: 138px !important; }",
      "#nutVeNha { display: none !important; }",
      "@media (max-width: 900px), (pointer: coarse) {",
      "  #hud { padding: 6px 118px 4px 6px !important; gap: 4px !important; }",
      "  #hud .me { padding: 3px 8px 3px 3px !important; gap: 6px !important; }",
      "  #hud .me img { width: 32px !important; height: 32px !important; }",
      "  #hud .me b { font-size: 13px !important; }",
      "  #hud .me span { font-size: 11px !important; }",
      "  #hud .score { padding: 3px 8px !important; font-size: 13px !important; }",
      "  #inv { padding: 3px 6px !important; gap: 5px !important; }",
      "  #inv .it { font-size: 12px !important; }",
      "  #inv .it img { width: 18px !important; height: 18px !important; }",
      "  #hud .cupHud { padding: 2px 7px 2px 3px !important; font-size: 12px !important; gap: 4px !important; }",
      "  #hud .cupHud img { width: 20px !important; height: 20px !important; }",
      "  #hud .streak { padding: 2px 7px !important; font-size: 11.5px !important; }",
      "  #btnBuaSam { padding: 4px 8px !important; font-size: 12px !important; min-height: 30px !important; }",
      "  #hint { display: none !important; pointer-events: none !important; }",
      "  #pad { position: fixed !important; left: 16px !important; bottom: max(26px, calc(env(safe-area-inset-bottom, 0px) + 14px)) !important; z-index: 95 !important; touch-action: none !important; -webkit-user-select: none !important; user-select: none !important; -webkit-touch-callout: none !important; }",
      "  #pad button, #pad .btn { min-width: 56px !important; min-height: 56px !important; touch-action: none !important; -webkit-user-select: none !important; user-select: none !important; -webkit-touch-callout: none !important; opacity: 0.94 !important; }",
      "  #homeBtn { top: max(8px, env(safe-area-inset-top, 0px)) !important; right: 54px !important; bottom: auto !important; left: auto !important; padding: 6px 12px !important; font-size: 13px !important; min-height: 38px !important; z-index: 90 !important; }",
      "  #ll-nut-nhac, button[aria-label*='nhạc']:not(#ll-nut-jukebox), button[title*='nhạc']:not(#ll-nut-jukebox), #nutNhac { top: max(8px, env(safe-area-inset-top, 0px)) !important; right: 8px !important; bottom: auto !important; left: auto !important; width: 38px !important; height: 38px !important; z-index: 91 !important; }",
      "  canvas#cv { touch-action: none !important; }",
      "}",
      "@media (max-width: 600px) {",
      "  #hudPick, #hud .streak { display: none !important; }",
      "}"
    ].join("\n");
    (document.head || document.documentElement).appendChild(stTM);

    function kichHoatDieuKhienThoMo() {
      var isTouch = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0) || (window.innerWidth <= 900);
      var pad = document.getElementById("pad");
      if (pad && isTouch) pad.classList.remove("hide");

      var cv = document.getElementById("cv");
      if (cv && !cv.dataset.llSwipeReady) {
        cv.dataset.llSwipeReady = "1";
        var sx = 0, sy = 0;
        function banPhim(k) {
          try {
            window.dispatchEvent(new KeyboardEvent("keydown", { key: k, code: k, bubbles: true }));
            document.dispatchEvent(new KeyboardEvent("keydown", { key: k, code: k, bubbles: true }));
            setTimeout(function () {
              window.dispatchEvent(new KeyboardEvent("keyup", { key: k, code: k, bubbles: true }));
              document.dispatchEvent(new KeyboardEvent("keyup", { key: k, code: k, bubbles: true }));
            }, 90);
          } catch (e) {}
        }
        cv.addEventListener("touchstart", function (e) {
          if (!e.touches || !e.touches.length) return;
          sx = e.touches[0].clientX;
          sy = e.touches[0].clientY;
        }, { passive: true });
        cv.addEventListener("touchmove", function (e) {
          if (!e.touches || !e.touches.length) return;
          var dx = e.touches[0].clientX - sx;
          var dy = e.touches[0].clientY - sy;
          if (Math.abs(dx) < 28 && Math.abs(dy) < 28) return;
          var k = Math.abs(dx) > Math.abs(dy)
            ? (dx > 0 ? "ArrowRight" : "ArrowLeft")
            : (dy > 0 ? "ArrowDown" : "ArrowUp");
          banPhim(k);
          sx = e.touches[0].clientX;
          sy = e.touches[0].clientY;
        }, { passive: true });
      }
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", kichHoatDieuKhienThoMo);
    else kichHoatDieuKhienThoMo();
    setTimeout(kichHoatDieuKhienThoMo, 800);
    return;
  }

  // 3. Tách nút âm thanh trên Rung Chuông Vàng (iPhone)
  if (/rung-chuong-vang/i.test(href)) {
    var stRCV = document.createElement("style");
    stRCV.textContent = "@media (max-width: 760px) { #nutAmThanh { top: max(8px, env(safe-area-inset-top, 0px)) !important; right: 54px !important; bottom: auto !important; } }";
    (document.head || document.documentElement).appendChild(stRCV);
    return;
  }

  // 4. Đua Thuyền: dời nút về nhà lên góc trên trái (TV & iPhone)
  if (/dua-thuyen/i.test(href)) {
    var stDT = document.createElement("style");
    stDT.textContent = "#nutVeNha { top: 10px !important; left: 10px !important; bottom: auto !important; z-index: 90 !important; }";
    (document.head || document.documentElement).appendChild(stDT);
    return;
  }

  // 5. Bảo vệ Sách Truyện trên điện thoại: chỉ ẩn nút Home tròn thừa (video do hoat-hinh-truyen.js V8 quản lý duy nhất)
  if (!/sach-truyen/i.test(href)) return;

  var stST = document.createElement("style");
  stST.textContent = "@media (max-width: 900px) { #nutVeNha { display: none !important; } }";
  (document.head || document.documentElement).appendChild(stST);
})();
