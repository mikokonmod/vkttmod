// Mở rộng Bến Vong Xuyên -> Khắc vào chân linh -> Mục Căn Cốt (v1.2.2)
// Áp dụng cho cả Ngọc Tảo Tiền và toàn bộ ngẫu nhiên luân hồi (mật khẩu bí mật & kiếp thường).

export const TUI_SLOTS_TABLE = [0, 2, 4, 6, 8, 10, 15, 20, 25, 30, 40];
export const TUI_EXTRA_NAC = [
  { gia: 480, mo_ta: "+15 ô túi" },
  { gia: 680, mo_ta: "+20 ô túi" },
  { gia: 920, mo_ta: "+25 ô túi" },
  { gia: 1200, mo_ta: "+30 ô túi" },
  { gia: 1600, mo_ta: "+40 ô túi" },
];

export const HANH_TRANG_LT_TABLE = [0, 20, 50, 100, 200, 350, 500, 850, 1000, 1500, 2000];
export const HANH_TRANG_EXTRA_NAC = [
  { gia: 260, mo_ta: "+500 linh thạch" },
  { gia: 400, mo_ta: "+850 linh thạch" },
  { gia: 580, mo_ta: "+1.000 linh thạch" },
  { gia: 820, mo_ta: "+1.500 linh thạch" },
  { gia: 1150, mo_ta: "+2.000 linh thạch" },
];

export const CONG_DUC_BONUS_PCT_TABLE = [0, 0.10, 0.20, 0.30, 0.40, 0.50, 0.60, 0.70, 0.80, 0.90, 1.00];
export const STAT_TIERS_TABLE = [0, 3, 5, 8, 10, 12, 15, 20, 25, 30, 40];

export const VONG_XUYEN_NEW_CARVINGS = [
  {
    id: "mo_khoa.td_cong_duc",
    ten: "Công Đức",
    nhom: "can_cot",
    mo_ta: "Tăng vĩnh viễn phần trăm Công Đức nhận được từ mọi nguồn qua mọi kiếp (tối đa +100%).",
    nac: [
      { gia: 50, mo_ta: "+10% Công Đức nhận được từ mọi nguồn" },
      { gia: 100, mo_ta: "+20% Công Đức nhận được từ mọi nguồn" },
      { gia: 200, mo_ta: "+30% Công Đức nhận được từ mọi nguồn" },
      { gia: 500, mo_ta: "+40% Công Đức nhận được từ mọi nguồn" },
      { gia: 1000, mo_ta: "+50% Công Đức nhận được từ mọi nguồn" },
      { gia: 2000, mo_ta: "+60% Công Đức nhận được từ mọi nguồn" },
      { gia: 5000, mo_ta: "+70% Công Đức nhận được từ mọi nguồn" },
      { gia: 10000, mo_ta: "+80% Công Đức nhận được từ mọi nguồn" },
      { gia: 20000, mo_ta: "+90% Công Đức nhận được từ mọi nguồn" },
      { gia: 50000, mo_ta: "+100% Công Đức nhận được từ mọi nguồn" },
    ],
    loi: 'Lão Đò gật đầu: "Một niệm thiện tâm khắc vào chân linh, kiếp nào cũng được thiên đạo ghi công."',
  },
  {
    id: "mo_khoa.td_can_cot",
    ten: "Căn Cốt",
    nhom: "can_cot",
    mo_ta: "Tăng vĩnh viễn chỉ số Căn cốt khởi đầu cho mọi kiếp (bao gồm Ngọc Tảo Tiền và ngẫu nhiên luân hồi).",
    nac: [
      { gia: 30, mo_ta: "+3 Căn cốt vĩnh viễn" },
      { gia: 50, mo_ta: "+5 Căn cốt vĩnh viễn" },
      { gia: 80, mo_ta: "+8 Căn cốt vĩnh viễn" },
      { gia: 100, mo_ta: "+10 Căn cốt vĩnh viễn" },
      { gia: 200, mo_ta: "+12 Căn cốt vĩnh viễn" },
      { gia: 500, mo_ta: "+15 Căn cốt vĩnh viễn" },
      { gia: 1000, mo_ta: "+20 Căn cốt vĩnh viễn" },
      { gia: 2000, mo_ta: "+25 Căn cốt vĩnh viễn" },
      { gia: 5000, mo_ta: "+30 Căn cốt vĩnh viễn" },
      { gia: 10000, mo_ta: "+40 Căn cốt vĩnh viễn" },
    ],
    loi: 'Lão Đò vỗ vai ngươi: "Gân cốt cứng hơn đá bờ sông, kiếp sau gánh nổi cơ duyên lớn."',
  },
  {
    id: "mo_khoa.td_than_thuc",
    ten: "Thần Thức",
    nhom: "can_cot",
    mo_ta: "Tăng vĩnh viễn chỉ số Thần thức khởi đầu cho mọi kiếp (bao gồm Ngọc Tảo Tiền và ngẫu nhiên luân hồi).",
    nac: [
      { gia: 30, mo_ta: "+3 Thần thức vĩnh viễn" },
      { gia: 50, mo_ta: "+5 Thần thức vĩnh viễn" },
      { gia: 80, mo_ta: "+8 Thần thức vĩnh viễn" },
      { gia: 100, mo_ta: "+10 Thần thức vĩnh viễn" },
      { gia: 200, mo_ta: "+12 Thần thức vĩnh viễn" },
      { gia: 500, mo_ta: "+15 Thần thức vĩnh viễn" },
      { gia: 1000, mo_ta: "+20 Thần thức vĩnh viễn" },
      { gia: 2000, mo_ta: "+25 Thần thức vĩnh viễn" },
      { gia: 5000, mo_ta: "+30 Thần thức vĩnh viễn" },
      { gia: 10000, mo_ta: "+40 Thần thức vĩnh viễn" },
    ],
    loi: 'Lão Đò chỉ xuống mặt nước tĩnh: "Hồn đã sáng thì nghìn dặm sương mù cũng nhìn thấu."',
  },
  {
    id: "mo_khoa.td_than_phap",
    ten: "Thân Pháp",
    nhom: "can_cot",
    mo_ta: "Tăng vĩnh viễn chỉ số Thân pháp khởi đầu cho mọi kiếp (bao gồm Ngọc Tảo Tiền và ngẫu nhiên luân hồi).",
    nac: [
      { gia: 30, mo_ta: "+3 Thân pháp vĩnh viễn" },
      { gia: 50, mo_ta: "+5 Thân pháp vĩnh viễn" },
      { gia: 80, mo_ta: "+8 Thân pháp vĩnh viễn" },
      { gia: 100, mo_ta: "+10 Thân pháp vĩnh viễn" },
      { gia: 200, mo_ta: "+12 Thân pháp vĩnh viễn" },
      { gia: 500, mo_ta: "+15 Thân pháp vĩnh viễn" },
      { gia: 1000, mo_ta: "+20 Thân pháp vĩnh viễn" },
      { gia: 2000, mo_ta: "+25 Thân pháp vĩnh viễn" },
      { gia: 5000, mo_ta: "+30 Thân pháp vĩnh viễn" },
      { gia: 10000, mo_ta: "+40 Thân pháp vĩnh viễn" },
    ],
    loi: 'Lão Đò khẽ lách mái chèo: "Chân nhẹ như gió trên sông, kiếp sau khó ai bắt kịp."',
  },
  {
    id: "mo_khoa.td_dao_tam",
    ten: "Đạo Tâm",
    nhom: "can_cot",
    mo_ta: "Tăng vĩnh viễn chỉ số Đạo tâm khởi đầu cho mọi kiếp (bao gồm Ngọc Tảo Tiền và ngẫu nhiên luân hồi).",
    nac: [
      { gia: 50, mo_ta: "+3 Đạo tâm vĩnh viễn" },
      { gia: 100, mo_ta: "+5 Đạo tâm vĩnh viễn" },
      { gia: 200, mo_ta: "+8 Đạo tâm vĩnh viễn" },
      { gia: 500, mo_ta: "+10 Đạo tâm vĩnh viễn" },
      { gia: 1000, mo_ta: "+12 Đạo tâm vĩnh viễn" },
      { gia: 2000, mo_ta: "+15 Đạo tâm vĩnh viễn" },
      { gia: 3500, mo_ta: "+20 Đạo tâm vĩnh viễn" },
      { gia: 8000, mo_ta: "+25 Đạo tâm vĩnh viễn" },
      { gia: 15000, mo_ta: "+30 Đạo tâm vĩnh viễn" },
      { gia: 30000, mo_ta: "+40 Đạo tâm vĩnh viễn" },
    ],
    loi: 'Lão Đò nhìn ngươi không chớp: "Đạo tâm vững như bàn thạch thì tâm ma nào lay nổi."',
  },
  {
    id: "mo_khoa.td_ngo_tinh",
    ten: "Ngộ Tính",
    nhom: "can_cot",
    mo_ta: "Tăng vĩnh viễn chỉ số Ngộ tính khởi đầu cho mọi kiếp (bao gồm Ngọc Tảo Tiền và ngẫu nhiên luân hồi).",
    nac: [
      { gia: 50, mo_ta: "+3 Ngộ tính vĩnh viễn" },
      { gia: 100, mo_ta: "+5 Ngộ tính vĩnh viễn" },
      { gia: 200, mo_ta: "+8 Ngộ tính vĩnh viễn" },
      { gia: 500, mo_ta: "+10 Ngộ tính vĩnh viễn" },
      { gia: 1000, mo_ta: "+12 Ngộ tính vĩnh viễn" },
      { gia: 2000, mo_ta: "+15 Ngộ tính vĩnh viễn" },
      { gia: 3500, mo_ta: "+20 Ngộ tính vĩnh viễn" },
      { gia: 8000, mo_ta: "+25 Ngộ tính vĩnh viễn" },
      { gia: 15000, mo_ta: "+30 Ngộ tính vĩnh viễn" },
      { gia: 30000, mo_ta: "+40 Ngộ tính vĩnh viễn" },
    ],
    loi: 'Lão Đò mỉm cười: "Linh đài khai mở, thiên thư đọc một lần liền thông."',
  },
];

const STAT_KEY_MAP = [
  ["mo_khoa.td_can_cot", "can_cot"],
  ["mo_khoa.td_than_thuc", "than_thuc"],
  ["mo_khoa.td_than_phap", "than_phap"],
  ["mo_khoa.td_dao_tam", "dao_tam"],
  ["mo_khoa.td_ngo_tinh", "ngo_tinh"],
];

function getLv(meta, id) {
  const v = Number(meta?.moKhoa?.[id] || 0);
  return Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
}

export function getVongXuyenCongDucBonusPct(meta) {
  const lv = Math.min(CONG_DUC_BONUS_PCT_TABLE.length - 1, getLv(meta, "mo_khoa.td_cong_duc"));
  return CONG_DUC_BONUS_PCT_TABLE[lv] || 0;
}

export function getVongXuyenStatBonuses(meta) {
  const out = {};
  for (const [id, stat] of STAT_KEY_MAP) {
    const lv = Math.min(STAT_TIERS_TABLE.length - 1, getLv(meta, id));
    const val = STAT_TIERS_TABLE[lv] || 0;
    if (val > 0) out[stat] = val;
  }
  return out;
}

export function getVongXuyenTuiSlots(meta) {
  const lv = Math.min(TUI_SLOTS_TABLE.length - 1, getLv(meta, "mo_khoa.tui"));
  return TUI_SLOTS_TABLE[lv] || 0;
}

export function getVongXuyenHanhTrangLt(meta) {
  const lv = Math.min(HANH_TRANG_LT_TABLE.length - 1, getLv(meta, "mo_khoa.hanh_trang"));
  return HANH_TRANG_LT_TABLE[lv] || 0;
}

export function ensureVongXuyenCarvings(content) {
  try {
    const mk = content?.moKhoa;
    if (!mk || typeof mk.get !== "function" || typeof mk.set !== "function") return false;

    const tui = mk.get("mo_khoa.tui");
    if (tui && Array.isArray(tui.nac) && tui.nac.length < 10) {
      tui.mo_ta = "Thêm ô túi đồ khởi đầu (mở rộng tối đa +40 ô túi ở nấc 10).";
      if (tui.nac.length === 5) {
        tui.nac = tui.nac.concat(TUI_EXTRA_NAC.map((x) => ({ ...x })));
      }
    }

    const ht = mk.get("mo_khoa.hanh_trang");
    if (ht && Array.isArray(ht.nac) && ht.nac.length < 10) {
      ht.mo_ta = "Linh thạch khởi đầu (mở rộng tối đa +2.000 linh thạch ở nấc 10).";
      if (ht.nac.length === 5) {
        ht.nac = ht.nac.concat(HANH_TRANG_EXTRA_NAC.map((x) => ({ ...x })));
      }
    }

    for (const def of VONG_XUYEN_NEW_CARVINGS) {
      if (!mk.has(def.id)) {
        mk.set(def.id, {
          ...def,
          nac: def.nac.map((x) => ({ ...x })),
        });
      }
    }
    return true;
  } catch {
    return false;
  }
}

export function applyVongXuyenCarvingsToRun(run, meta, ensureRootStore) {
  if (!run || !run.nhanVat || run.ketThuc) return false;
  try {
    const root = ensureRootStore ? ensureRootStore(run) : (run.modData = run.modData || {}, run.modData.thien_dao_thanh_nhan = run.modData.thien_dao_thanh_nhan || {});
    if (root._vxCarvingsApplied) return false;
    root._vxCarvingsApplied = true;

    const nv = run.nhanVat;
    nv.chiSo = nv.chiSo && typeof nv.chiSo === "object" ? nv.chiSo : {};
    const statBonus = getVongXuyenStatBonuses(meta);
    for (const [stat, add] of Object.entries(statBonus)) {
      nv.chiSo[stat] = Number(nv.chiSo[stat] || 0) + add;
    }

    // Đảm bảo Túi và Hành trang đạt đúng mức nâng cấp (hữu ích cả với Ngọc Tảo Tiền hoặc preset ghi đè)
    const minTui = getVongXuyenTuiSlots(meta);
    if (minTui > 0 && Number(nv.oTuiThem || 0) < minTui) {
      nv.oTuiThem = minTui;
    }
    const minLt = getVongXuyenHanhTrangLt(meta);
    if (minLt > 0 && Number(nv.linhThach || 0) < minLt) {
      nv.linhThach = minLt;
    }
    return true;
  } catch {
    return false;
  }
}

function safeGetContent(api) {
  try {
    return api?.content || null;
  } catch {
    return null;
  }
}

export function registerVongXuyenCarvings(api, modApi, ensureRootStore) {
  if (globalThis.__tdVxCarvingsInstalled) {
    try { ensureVongXuyenCarvings(safeGetContent(api)); } catch {}
    return;
  }
  globalThis.__tdVxCarvingsInstalled = true;

  // Đăng ký ngay nếu content đã sẵn sàng (không để throw ở pha boot chặn patch bên dưới)
  try {
    ensureVongXuyenCarvings(safeGetContent(api));
  } catch {}

  // Dự phòng: nạp lại sau khi game hoàn tất boot
  try {
    if (typeof setTimeout === "function") {
      for (const delay of [300, 1200, 3000]) {
        setTimeout(() => {
          try { ensureVongXuyenCarvings(safeGetContent(api)); } catch {}
        }, delay);
      }
    }
  } catch {}

  // Patch core/progress/luan_hoi: xemMoKhoa, muaMoKhoa & khoiDauLuanHoi
  if (typeof modApi?.patch === "function") {
    try {
      modApi.patch("core/progress/luan_hoi", "xemMoKhoa", (orig) => {
        return function (meta, content) {
          ensureVongXuyenCarvings(content || safeGetContent(api));
          return orig.call(this, meta, content);
        };
      });
    } catch {}

    try {
      modApi.patch("core/progress/luan_hoi", "muaMoKhoa", (orig) => {
        return function (meta, content, id) {
          ensureVongXuyenCarvings(content || safeGetContent(api));
          return orig.call(this, meta, content, id);
        };
      });
    } catch {}

    try {
      modApi.patch("core/progress/luan_hoi", "khoiDauLuanHoi", (orig) => {
        return function (meta, mult = 1) {
          const res = orig.call(this, meta, mult);
          try {
            if (res && typeof res === "object") {
              const m = Number.isFinite(Number(mult)) ? Number(mult) : 1;
              const tuiSlots = getVongXuyenTuiSlots(meta);
              if (tuiSlots > 0) {
                res.oTui = Math.round(tuiSlots * (m > 0 ? m : 1));
              }
              const lt = getVongXuyenHanhTrangLt(meta);
              if (lt > 0) {
                res.linhThach = Math.round(lt * (m > 0 ? m : 1));
              }
              res.tdCongDucPct = getVongXuyenCongDucBonusPct(meta);
              res.tdStats = getVongXuyenStatBonuses(meta);
            }
          } catch {}
          return res;
        };
      });
    } catch {}
  }

  // Áp dụng vĩnh viễn khi bắt đầu kiếp mới (bao gồm Ngọc Tảo Tiền & toàn bộ ngẫu nhiên luân hồi)
  try {
    api?.on?.("runStart", (ev) => {
      try { ensureVongXuyenCarvings(safeGetContent(api)); } catch {}
      const run = ev?.run || api?.state?.()?.run;
      const meta = api?.state?.()?.meta;
      applyVongXuyenCarvingsToRun(run, meta, ensureRootStore);
    });
  } catch {}
}
