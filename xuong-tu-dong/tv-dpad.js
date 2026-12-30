// Hỗ trợ điều hướng D-pad Remote TV (4 hướng + OK/Enter + phím số 1-9) cho trang chủ
(function () {
  function layDanhSachThe() {
    const grid =
      document.querySelector("#games") ||
      document.querySelector(".games-grid") ||
      document.querySelector(".grid");
    if (!grid) return { grid: null, cards: [] };
    const cards = Array.from(grid.children).filter((el) => {
      const style = window.getComputedStyle(el);
      return style.display !== "none" && style.visibility !== "hidden";
    });
    cards.forEach((c) => {
      if (!c.hasAttribute("tabindex")) c.setAttribute("tabindex", "0");
    });
    return { grid, cards };
  }

  function laySoCot(grid) {
    if (!grid) return 3;
    const cols = window.getComputedStyle(grid).gridTemplateColumns;
    if (!cols || cols === "none") return 3;
    return Math.max(1, cols.trim().split(/\s+/).length);
  }

  function datFocus(cards, idx) {
    cards.forEach((c) => c.classList.remove("tv-card-focus"));
    const target = cards[idx];
    if (!target) return;
    target.classList.add("tv-card-focus");
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  }

  document.addEventListener("keydown", (e) => {
    const { grid, cards } = layDanhSachThe();
    if (!cards.length) return;

    const active = document.activeElement;
    let idx = cards.findIndex((c) => c === active || c.contains(active));

    if (e.key >= "1" && e.key <= "9") {
      const n = Number(e.key) - 1;
      if (cards[n]) {
        e.preventDefault();
        datFocus(cards, n);
        const link = cards[n].matches("a") ? cards[n] : cards[n].querySelector("a, button");
        if (link) link.click();
      }
      return;
    }

    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Enter"].includes(e.key)) return;

    if (idx === -1) {
      e.preventDefault();
      datFocus(cards, 0);
      return;
    }

    if (e.key === "Enter") {
      const link = cards[idx].matches("a") ? cards[idx] : cards[idx].querySelector("a, button");
      if (link) {
        e.preventDefault();
        link.click();
      }
      return;
    }

    const cols = laySoCot(grid);
    let next = idx;
    if (e.key === "ArrowRight") next = Math.min(cards.length - 1, idx + 1);
    else if (e.key === "ArrowLeft") next = Math.max(0, idx - 1);
    else if (e.key === "ArrowDown") next = Math.min(cards.length - 1, idx + cols);
    else if (e.key === "ArrowUp") next = Math.max(0, idx - cols);

    if (next !== idx) {
      e.preventDefault();
      datFocus(cards, next);
    }
  });
})();
