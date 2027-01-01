/* Đồng bộ hồ sơ game TỰ ĐỘNG & ÂM THẦM giữa mọi máy (TV LG, iPhone, iPad, máy tính) — V4 (12/12/2026).
   Sửa lỗi "chơi trên iPad mà TV không thấy":
   - TV LG đời cũ không có CompressionStream nên KHÔNG giải nén được bản lưu lớn iPad gửi lên ("z1:"): nay tự giải nén
     bằng mã JavaScript thuần (tiny-inflate, MIT) khi trình duyệt không có sẵn.
   - Đồng hồ TV hay lệch: mốc thời gian lấy theo giờ máy chủ (tiêu đề Date của chính trang) và luôn tăng dần theo từng khóa,
     nên máy có đồng hồ chạy nhanh/chậm không còn chặn bản lưu của máy khác.
   - Ghi lại đúng giá trị cũ (game lưu lại khi mở) không còn bị coi là "bản mới" để đè lên máy khác.
   - Dữ liệu lưu trước khi kéo xong bản trên mạng (TV bấm điều khiển ngay khi mở) không còn đè bản mới của iPad;
     game đang mở mà máy khác có bản mới thì tự nạp lại 1 lần (trong 30 giây đầu).
   - Nhật ký câu trả lời (giaDinh_nhatKy) được GỘP giữa các máy, không máy nào làm mất câu của máy kia; mỗi câu ghi mã máy.
   - Ví CIECAS (cuaHang_v1) chỉ đồng bộ qua Firebase như thiết kế, không chép đè cả ví giữa các máy nữa.
   - KHÔNG hiện bảng thông báo nào. Cổng mật mã bố mẹ 0112 qua window.KhoaBoMe.
*/
(function () {
  var URL_DB = "https://script.google.com/macros/s/AKfycbxO0r_6HU7VIa6H-KXi-3c1o3I3wQ0V-KgmEenxY-xfz0n4wZpUzdgacRBIhKzIdd77XA/exec";
  var LS; try { LS = window.localStorage; LS.getItem("_x"); } catch (e) { return; }
  var BO_QUA = /^(_db|nhacNen|giong|debug|test|ll_nhac_nen_bat|ll_sfx_bat|cheDoTV|cuaHang_may|cuaHang_v1)/;
  var NHAT_KY = "giaDinh_nhatKy";
  var KT = "_db_t", KC = "_db_cho", KX = "_db_xa", KL = "_db_lech", TOI_DA = 400000;
  var goc = { set: Storage.prototype.setItem, del: Storage.prototype.removeItem, get: Storage.prototype.getItem };
  function docJ(k) { try { return JSON.parse(goc.get.call(LS, k)) || {}; } catch (e) { return {}; } }
  var tg = docJ(KT), cho = docJ(KC), xa = docJ(KX);
  var lech = Number(goc.get.call(LS, KL)) || 0;
  function bayGio() { return Date.now() + lech; }
  function ghiMeta() {
    try { goc.set.call(LS, KT, JSON.stringify(tg)); goc.set.call(LS, KC, JSON.stringify(cho)); goc.set.call(LS, KX, JSON.stringify(xa)); } catch (e) {}
  }
  function dongBoDuoc(k) { return k && !BO_QUA.test(k); }

  // Mã máy (dùng chung với ví CIECAS)
  var MAY = goc.get.call(LS, "cuaHang_may");
  if (!MAY) { MAY = "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); try { goc.set.call(LS, "cuaHang_may", MAY); } catch (e) {} }

  // Giờ máy chủ: đọc tiêu đề Date của chính trang (cùng nguồn nên đọc được), sửa đồng hồ lệch của TV
  var dongHo = new Promise(function (xong) {
    var t0 = Date.now();
    try {
      fetch("/robots.txt?gio=" + t0, { method: "HEAD", cache: "no-store" }).then(function (r) {
        var d = Date.parse(r.headers.get("Date") || ""), t1 = Date.now();
        if (d && t1 - t0 < 5000) {
          var l = d + 500 - (t0 + t1) / 2;            // Date chỉ chính xác tới giây
          lech = Math.abs(l) < 1500 ? 0 : Math.round(l);
          try { goc.set.call(LS, KL, String(lech)); } catch (e) {}
        }
      }).catch(function () {}).then(xong);
    } catch (e) { xong(); }
    setTimeout(xong, 3000);
  });

  for (var i = 0; i < LS.length; i++) { var k0 = LS.key(i); if (dongBoDuoc(k0) && !tg[k0]) { tg[k0] = 1000; cho[k0] = 1; } }
  ghiMeta();

  var keoXong = false, truocKeo = {}, taiLuc = Date.now(), lanCham = 0;
  function mocMoi(k) { return Math.max(bayGio(), (tg[k] || 0) + 1); }
  function danhDau(k) {
    delete xa[k];
    if (keoXong) tg[k] = mocMoi(k);
    else { truocKeo[k] = 1; if (!tg[k]) tg[k] = 1001; }   // chưa biết bản trên mạng: chưa giành quyền đè
    cho[k] = 1; ghiMeta(); henGui();
  }
  function ganMaMay(v) {               // câu trả lời mới ghi trên máy này: gắn mã máy để ví CIECAS không đếm trùng
    try {
      var a = JSON.parse(v), doi = false;
      if (!Array.isArray(a)) return v;
      for (var j = a.length - 1, n = 0; j >= 0 && n < 400; j--, n++) {
        var e = a[j];
        if (e && typeof e === "object" && !e.m && e.t >= taiLuc - 60000) { e.m = MAY; doi = true; }
      }
      return doi ? JSON.stringify(a) : v;
    } catch (e) { return v; }
  }
  Storage.prototype.setItem = function (k, v) {
    if (this !== LS) return goc.set.call(this, k, v);
    k = String(k); v = String(v);
    if (k === NHAT_KY) v = ganMaMay(v);
    var cu = goc.get.call(LS, k);
    goc.set.call(LS, k, v);
    if (dongBoDuoc(k) && cu !== v) danhDau(k);
  };
  Storage.prototype.removeItem = function (k) {
    if (this !== LS) return goc.del.call(this, k);
    k = String(k);
    var cu = goc.get.call(LS, k);
    goc.del.call(LS, k);
    if (dongBoDuoc(k) && cu !== null) danhDau(k);
  };

  // ---- nén / giải nén (TV đời cũ không có DecompressionStream: dùng tiny-inflate) ----
  var inflate = (function () {
var TINF_OK = 0;
var TINF_DATA_ERROR = -3;

function Tree() {
  this.table = new Uint16Array(16);   /* table of code length counts */
  this.trans = new Uint16Array(288);  /* code -> symbol translation table */
}

function Data(source, dest) {
  this.source = source;
  this.sourceIndex = 0;
  this.tag = 0;
  this.bitcount = 0;
  
  this.dest = dest;
  this.destLen = 0;
  
  this.ltree = new Tree();  /* dynamic length/symbol tree */
  this.dtree = new Tree();  /* dynamic distance tree */
}

/* --------------------------------------------------- *
 * -- uninitialized global data (static structures) -- *
 * --------------------------------------------------- */

var sltree = new Tree();
var sdtree = new Tree();

/* extra bits and base tables for length codes */
var length_bits = new Uint8Array(30);
var length_base = new Uint16Array(30);

/* extra bits and base tables for distance codes */
var dist_bits = new Uint8Array(30);
var dist_base = new Uint16Array(30);

/* special ordering of code length codes */
var clcidx = new Uint8Array([
  16, 17, 18, 0, 8, 7, 9, 6,
  10, 5, 11, 4, 12, 3, 13, 2,
  14, 1, 15
]);

/* used by tinf_decode_trees, avoids allocations every call */
var code_tree = new Tree();
var lengths = new Uint8Array(288 + 32);

/* ----------------------- *
 * -- utility functions -- *
 * ----------------------- */

/* build extra bits and base tables */
function tinf_build_bits_base(bits, base, delta, first) {
  var i, sum;

  /* build bits table */
  for (i = 0; i < delta; ++i) bits[i] = 0;
  for (i = 0; i < 30 - delta; ++i) bits[i + delta] = i / delta | 0;

  /* build base table */
  for (sum = first, i = 0; i < 30; ++i) {
    base[i] = sum;
    sum += 1 << bits[i];
  }
}

/* build the fixed huffman trees */
function tinf_build_fixed_trees(lt, dt) {
  var i;

  /* build fixed length tree */
  for (i = 0; i < 7; ++i) lt.table[i] = 0;

  lt.table[7] = 24;
  lt.table[8] = 152;
  lt.table[9] = 112;

  for (i = 0; i < 24; ++i) lt.trans[i] = 256 + i;
  for (i = 0; i < 144; ++i) lt.trans[24 + i] = i;
  for (i = 0; i < 8; ++i) lt.trans[24 + 144 + i] = 280 + i;
  for (i = 0; i < 112; ++i) lt.trans[24 + 144 + 8 + i] = 144 + i;

  /* build fixed distance tree */
  for (i = 0; i < 5; ++i) dt.table[i] = 0;

  dt.table[5] = 32;

  for (i = 0; i < 32; ++i) dt.trans[i] = i;
}

/* given an array of code lengths, build a tree */
var offs = new Uint16Array(16);

function tinf_build_tree(t, lengths, off, num) {
  var i, sum;

  /* clear code length count table */
  for (i = 0; i < 16; ++i) t.table[i] = 0;

  /* scan symbol lengths, and sum code length counts */
  for (i = 0; i < num; ++i) t.table[lengths[off + i]]++;

  t.table[0] = 0;

  /* compute offset table for distribution sort */
  for (sum = 0, i = 0; i < 16; ++i) {
    offs[i] = sum;
    sum += t.table[i];
  }

  /* create code->symbol translation table (symbols sorted by code) */
  for (i = 0; i < num; ++i) {
    if (lengths[off + i]) t.trans[offs[lengths[off + i]]++] = i;
  }
}

/* ---------------------- *
 * -- decode functions -- *
 * ---------------------- */

/* get one bit from source stream */
function tinf_getbit(d) {
  /* check if tag is empty */
  if (!d.bitcount--) {
    /* load next tag */
    d.tag = d.source[d.sourceIndex++];
    d.bitcount = 7;
  }

  /* shift bit out of tag */
  var bit = d.tag & 1;
  d.tag >>>= 1;

  return bit;
}

/* read a num bit value from a stream and add base */
function tinf_read_bits(d, num, base) {
  if (!num)
    return base;

  while (d.bitcount < 24) {
    d.tag |= d.source[d.sourceIndex++] << d.bitcount;
    d.bitcount += 8;
  }

  var val = d.tag & (0xffff >>> (16 - num));
  d.tag >>>= num;
  d.bitcount -= num;
  return val + base;
}

/* given a data stream and a tree, decode a symbol */
function tinf_decode_symbol(d, t) {
  while (d.bitcount < 24) {
    d.tag |= d.source[d.sourceIndex++] << d.bitcount;
    d.bitcount += 8;
  }
  
  var sum = 0, cur = 0, len = 0;
  var tag = d.tag;

  /* get more bits while code value is above sum */
  do {
    cur = 2 * cur + (tag & 1);
    tag >>>= 1;
    ++len;

    sum += t.table[len];
    cur -= t.table[len];
  } while (cur >= 0);
  
  d.tag = tag;
  d.bitcount -= len;

  return t.trans[sum + cur];
}

/* given a data stream, decode dynamic trees from it */
function tinf_decode_trees(d, lt, dt) {
  var hlit, hdist, hclen;
  var i, num, length;

  /* get 5 bits HLIT (257-286) */
  hlit = tinf_read_bits(d, 5, 257);

  /* get 5 bits HDIST (1-32) */
  hdist = tinf_read_bits(d, 5, 1);

  /* get 4 bits HCLEN (4-19) */
  hclen = tinf_read_bits(d, 4, 4);

  for (i = 0; i < 19; ++i) lengths[i] = 0;

  /* read code lengths for code length alphabet */
  for (i = 0; i < hclen; ++i) {
    /* get 3 bits code length (0-7) */
    var clen = tinf_read_bits(d, 3, 0);
    lengths[clcidx[i]] = clen;
  }

  /* build code length tree */
  tinf_build_tree(code_tree, lengths, 0, 19);

  /* decode code lengths for the dynamic trees */
  for (num = 0; num < hlit + hdist;) {
    var sym = tinf_decode_symbol(d, code_tree);

    switch (sym) {
      case 16:
        /* copy previous code length 3-6 times (read 2 bits) */
        var prev = lengths[num - 1];
        for (length = tinf_read_bits(d, 2, 3); length; --length) {
          lengths[num++] = prev;
        }
        break;
      case 17:
        /* repeat code length 0 for 3-10 times (read 3 bits) */
        for (length = tinf_read_bits(d, 3, 3); length; --length) {
          lengths[num++] = 0;
        }
        break;
      case 18:
        /* repeat code length 0 for 11-138 times (read 7 bits) */
        for (length = tinf_read_bits(d, 7, 11); length; --length) {
          lengths[num++] = 0;
        }
        break;
      default:
        /* values 0-15 represent the actual code lengths */
        lengths[num++] = sym;
        break;
    }
  }

  /* build dynamic trees */
  tinf_build_tree(lt, lengths, 0, hlit);
  tinf_build_tree(dt, lengths, hlit, hdist);
}

/* ----------------------------- *
 * -- block inflate functions -- *
 * ----------------------------- */

/* given a stream and two trees, inflate a block of data */
function tinf_inflate_block_data(d, lt, dt) {
  while (1) {
    var sym = tinf_decode_symbol(d, lt);

    /* check for end of block */
    if (sym === 256) {
      return TINF_OK;
    }

    if (sym < 256) {
      d.dest[d.destLen++] = sym;
    } else {
      var length, dist, offs;
      var i;

      sym -= 257;

      /* possibly get more bits from length code */
      length = tinf_read_bits(d, length_bits[sym], length_base[sym]);

      dist = tinf_decode_symbol(d, dt);

      /* possibly get more bits from distance code */
      offs = d.destLen - tinf_read_bits(d, dist_bits[dist], dist_base[dist]);

      /* copy match */
      for (i = offs; i < offs + length; ++i) {
        d.dest[d.destLen++] = d.dest[i];
      }
    }
  }
}

/* inflate an uncompressed block of data */
function tinf_inflate_uncompressed_block(d) {
  var length, invlength;
  var i;
  
  /* unread from bitbuffer */
  while (d.bitcount > 8) {
    d.sourceIndex--;
    d.bitcount -= 8;
  }

  /* get length */
  length = d.source[d.sourceIndex + 1];
  length = 256 * length + d.source[d.sourceIndex];

  /* get one's complement of length */
  invlength = d.source[d.sourceIndex + 3];
  invlength = 256 * invlength + d.source[d.sourceIndex + 2];

  /* check length */
  if (length !== (~invlength & 0x0000ffff))
    return TINF_DATA_ERROR;

  d.sourceIndex += 4;

  /* copy block */
  for (i = length; i; --i)
    d.dest[d.destLen++] = d.source[d.sourceIndex++];

  /* make sure we start next block on a byte boundary */
  d.bitcount = 0;

  return TINF_OK;
}

/* inflate stream from source to dest */
function tinf_uncompress(source, dest) {
  var d = new Data(source, dest);
  var bfinal, btype, res;

  do {
    /* read final block flag */
    bfinal = tinf_getbit(d);

    /* read block type (2 bits) */
    btype = tinf_read_bits(d, 2, 0);

    /* decompress block */
    switch (btype) {
      case 0:
        /* decompress uncompressed block */
        res = tinf_inflate_uncompressed_block(d);
        break;
      case 1:
        /* decompress block with fixed huffman trees */
        res = tinf_inflate_block_data(d, sltree, sdtree);
        break;
      case 2:
        /* decompress block with dynamic huffman trees */
        tinf_decode_trees(d, d.ltree, d.dtree);
        res = tinf_inflate_block_data(d, d.ltree, d.dtree);
        break;
      default:
        res = TINF_DATA_ERROR;
    }

    if (res !== TINF_OK)
      throw new Error('Data error');

  } while (!bfinal);

  if (d.destLen < d.dest.length) {
    if (typeof d.dest.slice === 'function')
      return d.dest.slice(0, d.destLen);
    else
      return d.dest.subarray(0, d.destLen);
  }
  
  return d.dest;
}

/* -------------------- *
 * -- initialization -- *
 * -------------------- */

/* build fixed huffman trees */
tinf_build_fixed_trees(sltree, sdtree);

/* build extra bits and base tables */
tinf_build_bits_base(length_bits, length_base, 4, 3);
tinf_build_bits_base(dist_bits, dist_base, 2, 1);

/* fix a special case */
length_bits[28] = 0;
length_base[28] = 258;

return tinf_uncompress;

  })();
  var coNen = typeof CompressionStream === "function";
  var coGiai = typeof DecompressionStream === "function";
  function nen(s) {
    if (!coNen || s.length < 3000) return Promise.resolve(s);
    var st = new Blob([s]).stream().pipeThrough(new CompressionStream("gzip"));
    return new Response(st).arrayBuffer().then(function (b) {
      var u = new Uint8Array(b), t = ""; for (var i = 0; i < u.length; i += 8192) t += String.fromCharCode.apply(null, u.subarray(i, i + 8192));
      return "z1:" + btoa(t);
    });
  }
  function gunzipJS(u) {
    if (u[0] !== 31 || u[1] !== 139 || u[2] !== 8) throw new Error("không phải gzip");
    var flg = u[3], p = 10;
    if (flg & 4) p += 2 + (u[p] | (u[p + 1] << 8));
    if (flg & 8) { while (u[p++]) {} }
    if (flg & 16) { while (u[p++]) {} }
    if (flg & 2) p += 2;
    var n = u.length, size = (u[n - 4] | (u[n - 3] << 8) | (u[n - 2] << 16) | (u[n - 1] << 24)) >>> 0;
    var ra = inflate(u.subarray(p, n - 8), new Uint8Array(size));
    if (typeof TextDecoder === "function") return new TextDecoder("utf-8").decode(ra);
    var t = ""; for (var i = 0; i < ra.length; i += 8192) t += String.fromCharCode.apply(null, ra.subarray(i, i + 8192));
    return decodeURIComponent(escape(t));
  }
  function giaiNen(s) {
    if (typeof s !== "string" || s.indexOf("z1:") !== 0) return Promise.resolve(s);
    var b = atob(s.slice(3)), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    if (coGiai) {
      return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).text()
        .catch(function () { return gunzipJS(u); });
    }
    try { return Promise.resolve(gunzipJS(u)); } catch (e) { return Promise.reject(e); }
  }

  // ---- gửi lên ----
  var hen = null, dangGui = false, lanCuoi = 0;
  function henGui() {
    if (hen) return;
    var cho2 = Math.max(2000, 15000 - (Date.now() - lanCuoi));
    hen = setTimeout(function () { hen = null; gui(); }, cho2);
  }
  function goiMuc() {
    var ks = Object.keys(cho);
    return Promise.all(ks.map(function (k) {
      var v = goc.get.call(LS, k);
      return (v === null ? Promise.resolve(null) : nen(v)).then(function (z) {
        if (z !== null && z.length > TOI_DA) return null;
        return { k: k, v: z, t: tg[k] || bayGio() };
      });
    })).then(function (a) { return a.filter(Boolean); });
  }
  function gui() {
    if (!keoXong) { henGui(); return; }              // kéo bản trên mạng xong mới gửi, tránh đè bản mới của máy khác
    if (dangGui || !Object.keys(cho).length) return;
    if (navigator.onLine === false) { henGui(); return; }
    dangGui = true; lanCuoi = Date.now();
    var daGui;
    goiMuc().then(function (muc) {
      daGui = muc.map(function (m) { return m.k + "@" + m.t; });
      if (!muc.length) return null;
      return fetch(URL_DB, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ muc: muc }) })
        .then(function (r) { return r.json(); });
    }).then(function (j) {
      if (j && j.ok) daGui.forEach(function (s) { var i = s.lastIndexOf("@"), k = s.slice(0, i); if (String(tg[k]) === s.slice(i + 1)) delete cho[k]; });
      ghiMeta();
    }).catch(function () {}).then(function () { dangGui = false; if (Object.keys(cho).length) henGui(); });
  }
  function guiGap() {
    if (!keoXong) return;
    var ks = Object.keys(cho); if (!ks.length || !navigator.sendBeacon) return;
    var muc = ks.map(function (k) { var v = goc.get.call(LS, k); return { k: k, v: v, t: tg[k] }; }).filter(function (m) { return m.v === null || m.v.length < 50000; });
    try { navigator.sendBeacon(URL_DB, new Blob([JSON.stringify({ muc: muc })], { type: "text/plain;charset=utf-8" })); } catch (e) {}
  }
  addEventListener("pagehide", guiGap);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") {
      if (hen) { clearTimeout(hen); hen = null; }
      gui();
    } else if (Date.now() - lanKeoCuoi > 20000) {
      keo();
    }
  });
  addEventListener("online", function () { gui(); keo(); });
  ["pointerdown", "keydown", "touchstart"].forEach(function (ev) { addEventListener(ev, function () { lanCham = Date.now(); }, { capture: true, passive: true }); });

  // Khóa lưu riêng của game đang mở (để tự nạp lại khi máy khác có bản mới)
  var GAME_KEY_MAP = {
    "phat-den": /^phatden/i, "boss-cuoi-tuan": /^bosstuan/i, "hoi-cho-tet": /^hoichotet/i, "phat-qua": /^phatqua/i, "nong-trai": /^nongtrai/i, "tho-mo-nhi": /^thomo/i, "pho-cho-nhi": /^phocho/i, "ky-nang": /^kynang/i, "dua-thuyen": /^duaThuyen/i,
    "dua-xe": /^duaXe/i, "sach-truyen": /^sachtruyen/i, "fun-for-flyers": /^(flyers|fff_tv_hub)/i, "hoi-lang-ca-dao": /^cadao/i,
    "dao-kho-bau-toan-hoc": /^daoKhoBau/i, "duoi-hinh-bat-chu": /^dhbc/i, "rung-chuong-vang": /^rcv_/i,
    "lucie-lucas": /^lucieLucas/i, "on-thi-hk1": /^onthi/i, "lucas-racing": /^lucas/i
  };
  function timMauKhoaGameHienTai() {
    var m = /\/games\/([^/]+)\//i.exec(location.pathname || "");
    return m ? (GAME_KEY_MAP[m[1].toLowerCase()] || null) : null;
  }

  // Gộp nhật ký câu trả lời của các máy (không máy nào làm mất câu của máy kia)
  function gopNhatKy(vLocal, vXa) {
    var a, b;
    try { a = JSON.parse(vLocal || "[]"); b = JSON.parse(vXa || "[]"); } catch (e) { return null; }
    if (!Array.isArray(a) || !Array.isArray(b)) return null;
    var co = {}, ra = [];
    a.concat(b).forEach(function (e) {
      if (!e || typeof e !== "object") return;
      var id = [e.t, e.c, e.g, e.q, e.m || ""].join("|");
      if (co[id] !== undefined) { if (e.m && !ra[co[id]].m) ra[co[id]] = e; return; }
      co[id] = ra.length; ra.push(e);
    });
    ra.sort(function (x, y) { return (x.t || 0) - (y.t || 0); });
    if (ra.length > 6000) ra = ra.slice(ra.length - 6000);
    return JSON.stringify(ra);
  }

  var lanKeoCuoi = 0, lanKeoDau = true;
  function keo() {
    lanKeoCuoi = Date.now();
    var dau = lanKeoDau; lanKeoDau = false;
    return dongHo.then(function () { return fetch(URL_DB, { cache: "no-store" }); })
      .then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.ok) return;
      var xaDL = j.luu || {}, viec = [];
      Object.keys(xaDL).forEach(function (k) {
        var r = xaDL[k]; if (!dongBoDuoc(k) || !r) return;
        if (k === NHAT_KY) {
          // Tránh giải nén & gộp 6.000 dòng nhật ký khi không có thay đổi mới (tránh khựng TV giữa trận!)
          if (!dau && !cho[k] && !(r.t > (tg[k] || 0))) return;
          viec.push(giaiNen(r.v).then(function (v) {
            var cu = goc.get.call(LS, k), gop = gopNhatKy(cu, v);
            if (gop === null) return null;
            var doi = gop !== cu;
            if (doi) goc.set.call(LS, k, gop);
            if (gop !== v) { tg[k] = Math.max(bayGio(), (r.t || 0) + 1, (tg[k] || 0) + 1); cho[k] = 1; }
            else { tg[k] = Math.max(tg[k] || 0, r.t || 0); delete cho[k]; }
            delete truocKeo[k];
            return doi ? k : null;
          }, function () { return null; }));
          return;
        }
        if (!(r.t > (tg[k] || 0))) return;
        viec.push(giaiNen(r.v).then(function (v) {
          var cu = goc.get.call(LS, k);
          var thayDoi = (v === null || v === undefined) ? (cu !== null) : (cu !== v);
          if (v === null || v === undefined) goc.del.call(LS, k); else goc.set.call(LS, k, v);
          tg[k] = r.t; delete cho[k]; delete truocKeo[k]; xa[k] = 1;
          return thayDoi ? k : null;
        }, function () { return null; }));
      });
      return Promise.all(viec).then(function (doi) {
        // phần lưu trên máy này trước khi kéo xong mà mạng không có bản mới hơn: nay mới giành quyền gửi lên
        Object.keys(truocKeo).forEach(function (k) { tg[k] = mocMoi(k); cho[k] = 1; });
        truocKeo = {};
        Object.keys(tg).forEach(function (k) { if (dongBoDuoc(k) && (!xaDL[k] || xaDL[k].t < tg[k])) cho[k] = 1; });
        keoXong = true; ghiMeta(); gui();
        doi = doi.filter(Boolean);
        if (!doi.length) return;
        window.dispatchEvent(new CustomEvent("dongbo", { detail: doi }));
        // Game đang mở có bản lưu mới từ máy khác: nạp lại 1 lần cho đúng tiến độ
        var mau = timMauKhoaGameHienTai();
        if (!mau || !doi.some(function (k) { return mau.test(k); })) return;
        var daTai = false; try { daTai = sessionStorage.getItem("_db_tai") === "1"; } catch (e) {}
        var nhanRoi = Date.now() - lanCham > 15000;
        if (!daTai && ((dau && Date.now() - taiLuc < 30000) || nhanRoi)) {
          try { sessionStorage.setItem("_db_tai", "1"); } catch (e) {}
          window.__dangTaiLai = true;
          location.reload();
        }
      });
    }).catch(function () {}).then(function () {
      if (!keoXong) {                                   // mất mạng: vẫn cho lưu và gửi sau
        Object.keys(truocKeo).forEach(function (k) { tg[k] = mocMoi(k); });
        truocKeo = {}; keoXong = true; ghiMeta();
      }
    });
  }

  try { if (sessionStorage.getItem("_db_tai") === "1") setTimeout(function () { sessionStorage.removeItem("_db_tai"); }, 20000); } catch (e) {}
  var san = keo();
  var trongGame = (location.pathname || "").indexOf("/games/") !== -1;
  setInterval(function () {
    if (document.hidden) return;
    var now = Date.now();
    // Khi đang chơi game mượt, không kéo đồng bộ chen ngang lúc bé đang bấm (tránh giật trên TV LG)
    if (trongGame && now - lanCham < 30000) return;
    var chuKy = trongGame ? (window.CHE_DO_TV ? 180000 : 120000) : 60000;
    if (now - lanKeoCuoi > chuKy) keo();
  }, 30000);
  window.DongBo = { gui: gui, keo: keo, san: san, MAY: MAY, tuXa: function (k) { return !!xa[k]; }, bayGio: bayGio };
})();

/* Cổng mật mã Bố Mẹ thống nhất toàn hệ thống: duy nhất 0112 */
(function () {
  var MA = "0112";
  function daMo() {
    try { return sessionStorage.getItem("ll_bm_ok") === "1" || sessionStorage.getItem("cuaHang_mo") === "1"; } catch (e) { return false; }
  }
  function danhDauMo() {
    try { sessionStorage.setItem("ll_bm_ok", "1"); sessionStorage.setItem("cuaHang_mo", "1"); } catch (e) {}
  }
  function yeuCau(tieuDe, onOk, luonHoi) {
    if (!luonHoi && daMo()) { if (typeof onOk === "function") onOk(); return; }
    if (!document.body) return;
    var old = document.getElementById("ll-pin-global");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var wrap = document.createElement("div");
    wrap.id = "ll-pin-global";
    wrap.setAttribute("data-giu-icon", "");
    wrap.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483600;background:rgba(15,23,42,.82);display:flex;align-items:center;justify-content:center;padding:14px;";
    var nhap = "";
    function dong() {
      document.removeEventListener("keydown", onKey, true);
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    }
    function ve(loi) {
      var dots = "";
      for (var d = 0; d < 4; d++) {
        dots += '<span style="display:inline-block;width:16px;height:16px;border-radius:50%;margin:0 6px;border:2px solid #fde047;background:' + (d < nhap.length ? "#fde047" : "transparent") + ';"></span>';
      }
      var keys = ["1","2","3","4","5","6","7","8","9","⌫","0","✔"];
      var pad = "";
      for (var i = 0; i < keys.length; i++) {
        pad += '<button type="button" data-pk="' + keys[i] + '" style="height:48px;border:2px solid #475569;border-radius:12px;background:#0f172a;color:#fff;font-size:20px;font-weight:800;cursor:pointer;">' + keys[i] + "</button>";
      }
      wrap.innerHTML =
        '<div style="background:linear-gradient(145deg,#1e1b4b,#312e81);color:#f8fafc;border:2px solid #fbbf24;border-radius:20px;padding:22px;max-width:340px;width:100%;font-family:system-ui,-apple-system,sans-serif;text-align:center;position:relative;">' +
          '<button type="button" id="ll-pin-close" style="position:absolute;top:10px;right:10px;border:0;background:#ef4444;color:#fff;font-weight:800;font-size:12px;padding:5px 10px;border-radius:10px;cursor:pointer;">Đóng</button>' +
          '<div style="font-size:18px;font-weight:800;color:#fde047;margin-bottom:6px;">🔒 Mật mã Bố Mẹ</div>' +
          '<div style="font-size:13px;color:#cbd5e1;margin-bottom:14px;">' + (tieuDe || "Nhập mật mã 4 chữ số của bố mẹ") + "</div>" +
          '<div style="margin-bottom:12px;">' + dots + "</div>" +
          '<div style="min-height:18px;margin-bottom:10px;font-size:13px;color:#fda4af;font-weight:700;">' + (loi || "") + "</div>" +
          '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:240px;margin:0 auto;">' + pad + "</div>" +
        "</div>";
      var btnClose = wrap.querySelector("#ll-pin-close");
      if (btnClose) btnClose.onclick = dong;
      var btns = wrap.querySelectorAll("[data-pk]");
      for (var j = 0; j < btns.length; j++) {
        btns[j].onclick = function () { bam(this.getAttribute("data-pk")); };
      }
    }
    function kiemTra() {
      if (nhap === MA) {
        if (!luonHoi) danhDauMo();
        dong();
        if (typeof onOk === "function") onOk();
      } else {
        nhap = "";
        ve("Mật mã chưa đúng, bố mẹ nhập lại nhé!");
      }
    }
    function bam(k) {
      if (k === "⌫") { nhap = nhap.slice(0, -1); ve(""); return; }
      if (k === "✔") { if (nhap.length === 4) kiemTra(); return; }
      if (nhap.length < 4) nhap += k;
      if (nhap.length === 4) kiemTra();
      else ve("");
    }
    function onKey(e) {
      if (!document.getElementById("ll-pin-global")) { document.removeEventListener("keydown", onKey, true); return; }
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); dong(); return; }
      if (/^[0-9]$/.test(e.key)) { e.preventDefault(); e.stopPropagation(); bam(e.key); }
      else if (e.key === "Backspace") { e.preventDefault(); e.stopPropagation(); bam("⌫"); }
      else if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); bam("✔"); }
    }
    wrap.addEventListener("click", function (e) { if (e.target === wrap) dong(); });
    document.addEventListener("keydown", onKey, true);
    document.body.appendChild(wrap);
    ve("");
  }
  window.KhoaBoMe = { MA: MA, daMo: daMo, danhDauMo: danhDauMo, yeuCau: yeuCau };
})();

/* Nút 🏠 về trang chủ — chỉ gắn khi trang CHƯA có nút Trang chủ riêng, đặt gọn góc trên trái */
(function () {
  var p = location.pathname.replace(/index\.html$/, "");
  if (p === "/" || p === "" || /\/tc\/$|\/bo-me\/$|\/trang-thai\/$|\/theo-doi-gemini\/$/i.test(p)) return;
  function daCoNutTrangChu() {
    if (document.getElementById("homeBtn") || document.getElementById("btnHome")) return true;
    var els = document.querySelectorAll('a[href="/"], a[href="/index.html"], a[href="../../"], a[href="../../index.html"], a[href="../index.html"], .home-btn, .nut-trang-chu, a.back-home');
    for (var i = 0; i < els.length; i++) {
      if (els[i].id !== "nutVeNha") return true;
    }
    var btns = document.querySelectorAll("a, button");
    for (var j = 0; j < btns.length; j++) {
      if (btns[j].id === "nutVeNha") continue;
      if (/trang\s*chủ|về\s*nhà/i.test((btns[j].textContent || "").trim())) return true;
    }
    return false;
  }
  function gan() {
    if (document.getElementById("nutVeNha") || daCoNutTrangChu()) return;
    var a = document.createElement("a");
    a.id = "nutVeNha"; a.href = "/"; a.setAttribute("aria-label", "Về trang chủ chọn trò chơi khác"); a.setAttribute("data-giu-icon", "");
    a.textContent = "🏠";
    a.style.cssText = "position:fixed;left:max(10px,env(safe-area-inset-left,0px));top:max(10px,env(safe-area-inset-top,0px));z-index:9975;width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.9);border:2.5px solid #f59e0b;box-shadow:0 3px 10px rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center;font-size:21px;text-decoration:none;opacity:.92;-webkit-tap-highlight-color:transparent;";
    document.body.appendChild(a);
  }
  if (document.body) setTimeout(gan, 120);
  else document.addEventListener("DOMContentLoaded", function () { setTimeout(gan, 120); });
})();
