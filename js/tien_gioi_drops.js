// v1.2.1: Hệ thống drop Phẩm 6 & Phẩm 7 (cực hiếm) đa dạng theo loài, địa hình
// cho Yêu Thú Lục Giai / Thất Giai+ và thu hái Linh Điền / Linh Dược.

export const TG_BEAST_MAT_BY_CLAN = {
  ho:     { p6: ["item.thien_dao_thanh_nhan_tg_nl_ho_p6", "item.thien_dao_thanh_nhan_tg_nl_thu_p6"],     p7: ["item.thien_dao_thanh_nhan_tg_nl_ho_p7"] },
  ung:    { p6: ["item.thien_dao_thanh_nhan_tg_nl_ung_p6", "item.thien_dao_thanh_nhan_tg_nl_thu_p6"],    p7: ["item.thien_dao_thanh_nhan_tg_nl_ung_p7"] },
  hac:    { p6: ["item.thien_dao_thanh_nhan_tg_nl_ung_p6", "item.thien_dao_thanh_nhan_tg_nl_ho_p6"],      p7: ["item.thien_dao_thanh_nhan_tg_nl_ung_p7"] },
  ho_cop: { p6: ["item.thien_dao_thanh_nhan_tg_nl_ho_cop_p6", "item.thien_dao_thanh_nhan_tg_nl_lang_p6"], p7: ["item.thien_dao_thanh_nhan_tg_nl_ho_cop_p7"] },
  hung:   { p6: ["item.thien_dao_thanh_nhan_tg_nl_ho_cop_p6", "item.thien_dao_thanh_nhan_tg_nl_vien_p6"], p7: ["item.thien_dao_thanh_nhan_tg_nl_ho_cop_p7"] },
  giao:   { p6: ["item.thien_dao_thanh_nhan_tg_nl_giao_p6", "item.thien_dao_thanh_nhan_tg_nl_quy_p6"],   p7: ["item.thien_dao_thanh_nhan_tg_nl_giao_p7"] },
  xa:     { p6: ["item.thien_dao_thanh_nhan_tg_nl_giao_p6", "item.thien_dao_thanh_nhan_tg_nl_lang_p6"],  p7: ["item.thien_dao_thanh_nhan_tg_nl_giao_p7"] },
  ngu_nhan:{ p6: ["item.thien_dao_thanh_nhan_tg_nl_giao_p6", "item.thien_dao_thanh_nhan_tg_nl_quy_p6"],  p7: ["item.thien_dao_thanh_nhan_tg_nl_quy_p7"] },
  quy:    { p6: ["item.thien_dao_thanh_nhan_tg_nl_quy_p6", "item.thien_dao_thanh_nhan_tg_nl_giao_p6"],   p7: ["item.thien_dao_thanh_nhan_tg_nl_quy_p7"] },
  bang:   { p6: ["item.thien_dao_thanh_nhan_tg_nl_quy_p6", "item.thien_dao_thanh_nhan_tg_nl_thu_p6"],    p7: ["item.thien_dao_thanh_nhan_tg_nl_quy_p7"] },
  thiem:  { p6: ["item.thien_dao_thanh_nhan_tg_nl_quy_p6", "item.thien_dao_thanh_nhan_tg_nl_ho_p6"],     p7: ["item.thien_dao_thanh_nhan_tg_nl_giao_p7"] },
  chu:    { p6: ["item.thien_dao_thanh_nhan_tg_nl_lang_p6", "item.thien_dao_thanh_nhan_tg_nl_quy_p6"],   p7: ["item.thien_dao_thanh_nhan_tg_nl_lang_p7"] },
  hat:    { p6: ["item.thien_dao_thanh_nhan_tg_nl_ho_cop_p6", "item.thien_dao_thanh_nhan_tg_nl_quy_p6"],  p7: ["item.thien_dao_thanh_nhan_tg_nl_ho_cop_p7"] },
  lang:   { p6: ["item.thien_dao_thanh_nhan_tg_nl_lang_p6", "item.thien_dao_thanh_nhan_tg_nl_ho_cop_p6"],p7: ["item.thien_dao_thanh_nhan_tg_nl_lang_p7"] },
  vien:   { p6: ["item.thien_dao_thanh_nhan_tg_nl_vien_p6", "item.thien_dao_thanh_nhan_tg_nl_ho_cop_p6"],p7: ["item.thien_dao_thanh_nhan_tg_nl_vien_p7"] },
  thu:    { p6: ["item.thien_dao_thanh_nhan_tg_nl_thu_p6", "item.thien_dao_thanh_nhan_tg_nl_vien_p6"],   p7: ["item.thien_dao_thanh_nhan_tg_nl_thu_p7"] },
};

export const TG_ALL_P6_MATS = [
  "item.thien_dao_thanh_nhan_tg_nl_ho_p6",
  "item.thien_dao_thanh_nhan_tg_nl_ung_p6",
  "item.thien_dao_thanh_nhan_tg_nl_ho_cop_p6",
  "item.thien_dao_thanh_nhan_tg_nl_giao_p6",
  "item.thien_dao_thanh_nhan_tg_nl_quy_p6",
  "item.thien_dao_thanh_nhan_tg_nl_lang_p6",
  "item.thien_dao_thanh_nhan_tg_nl_vien_p6",
  "item.thien_dao_thanh_nhan_tg_nl_thu_p6",
];

export const TG_ALL_P7_MATS = [
  "item.thien_dao_thanh_nhan_tg_nl_ho_p7",
  "item.thien_dao_thanh_nhan_tg_nl_ung_p7",
  "item.thien_dao_thanh_nhan_tg_nl_ho_cop_p7",
  "item.thien_dao_thanh_nhan_tg_nl_giao_p7",
  "item.thien_dao_thanh_nhan_tg_nl_quy_p7",
  "item.thien_dao_thanh_nhan_tg_nl_lang_p7",
  "item.thien_dao_thanh_nhan_tg_nl_vien_p7",
  "item.thien_dao_thanh_nhan_tg_nl_thu_p7",
];

// Linh dược Tiên Giới theo địa hình / nguyên tố (P6 thường, P7 cực hiếm)
export const TG_HERBS_BY_BIOME = {
  forest:   { p6: ["item.thien_dao_thanh_nhan_tg_duoc_01", "item.thien_dao_thanh_nhan_tg_duoc_06"], p7: ["item.thien_dao_thanh_nhan_tg_duoc_09", "item.thien_dao_thanh_nhan_tg_duoc_12"] },
  water:    { p6: ["item.thien_dao_thanh_nhan_tg_duoc_02", "item.thien_dao_thanh_nhan_tg_duoc_06"], p7: ["item.thien_dao_thanh_nhan_tg_duoc_10"] },
  mountain: { p6: ["item.thien_dao_thanh_nhan_tg_duoc_03", "item.thien_dao_thanh_nhan_tg_duoc_05"], p7: ["item.thien_dao_thanh_nhan_tg_duoc_07", "item.thien_dao_thanh_nhan_tg_duoc_11"] },
  fire:     { p6: ["item.thien_dao_thanh_nhan_tg_duoc_04", "item.thien_dao_thanh_nhan_tg_duoc_05"], p7: ["item.thien_dao_thanh_nhan_tg_duoc_08", "item.thien_dao_thanh_nhan_tg_duoc_12"] },
  any:      {
    p6: [
      "item.thien_dao_thanh_nhan_tg_duoc_01",
      "item.thien_dao_thanh_nhan_tg_duoc_02",
      "item.thien_dao_thanh_nhan_tg_duoc_03",
      "item.thien_dao_thanh_nhan_tg_duoc_04",
      "item.thien_dao_thanh_nhan_tg_duoc_05",
      "item.thien_dao_thanh_nhan_tg_duoc_06",
    ],
    p7: [
      "item.thien_dao_thanh_nhan_tg_duoc_07",
      "item.thien_dao_thanh_nhan_tg_duoc_08",
      "item.thien_dao_thanh_nhan_tg_duoc_09",
      "item.thien_dao_thanh_nhan_tg_duoc_10",
      "item.thien_dao_thanh_nhan_tg_duoc_11",
      "item.thien_dao_thanh_nhan_tg_duoc_12",
    ],
  },
};

function _inferClan(en) {
  if (!en) return "thu";
  const rawToc = String(en.toc || "").replace(/^toc\./, "").toLowerCase();
  if (rawToc && TG_BEAST_MAT_BY_CLAN[rawToc]) return rawToc;
  const hay = `${en.id || ""} ${en.ten || ""}`.toLowerCase();
  if (/hồ|ho_|fox|cáo/.test(hay)) return "ho";
  if (/ưng|hạc|loan|tước|điểu|phượng|ung_|hac_/.test(hay)) return "ung";
  if (/hổ|hùng|bạo|sư|cop|hung_/.test(hay)) return "ho_cop";
  if (/giao|long|xà|rắn|ngư|cá|giao_|xa_/.test(hay)) return "giao";
  if (/quy|rùa|bạng|thiềm|chu|nhện|hạt|quy_|bang_/.test(hay)) return "quy";
  if (/lang|sói|lang_/.test(hay)) return "lang";
  if (/viên|khỉ|vượn|vien_/.test(hay)) return "vien";
  return "thu";
}

function _inferBiomeKey(text) {
  const s = String(text || "").toLowerCase();
  if (/thuy|đầm|dam|hải|hai|biển|bien|băng|bang|hồ|ho_nuoc|sông|song|suối|suoi|tuyết|tuyet/.test(s)) return "water";
  if (/hoa|hỏa|lôi|loi|viêm|viem|hỏa diệm|cốc|coc|sa mạc|sa_mac|dung nham|thiên lôi|thien_loi/.test(s)) return "fire";
  if (/rung|rừng|lâm|lam|mộc|moc|thảo|thao|linh điền|dược viên|duoc_vien/.test(s)) return "forest";
  if (/kim|sơn|son|núi|nui|đỉnh|dinh|động|dong|thạch|thach|lăng mộ|lang_mo/.test(s)) return "mountain";
  return "any";
}

function _hashInt(str) {
  let h = 2166136261;
  const s = String(str || "");
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}


export function buildBeastDrops(en, items) {
  if (!en || !items) return Array.isArray(en?.roi) ? en.roi : [];
  const cg = Number(en.canh_gioi || 0);
  if (cg < 6) return Array.isArray(en?.roi) ? en.roi : [];
  const extraP6 = [
    "item.thien_dao_thanh_nhan_thai_hu_huyen_thiet",
    "item.thien_dao_thanh_nhan_thai_hu_tuyet_lien",
    "item.thien_dao_thanh_nhan_thanh_minh_huyen_ngoc",
  ].filter((id) => items.has(id));
  const clan = _inferClan(en);
  const pool = TG_BEAST_MAT_BY_CLAN[clan] || TG_BEAST_MAT_BY_CLAN.thu;
  const h = _hashInt(en.id || en.ten || "");
  const p6Main = pool.p6.find((id) => items.has(id)) || TG_ALL_P6_MATS[h % TG_ALL_P6_MATS.length];
  const p6AltList = [
    ...pool.p6.filter((id) => id !== p6Main && items.has(id)),
    ...extraP6,
  ];
  const p6Alt = p6AltList.length ? p6AltList[h % p6AltList.length] : null;
  const p7Rare = pool.p7.find((id) => items.has(id)) || TG_ALL_P7_MATS[h % TG_ALL_P7_MATS.length];

  const origRoi = Array.isArray(en.roi) ? en.roi : [];
  const keptRoi = origRoi.filter((r) => {
    const rid = r?.roi_quy || r?.id || r?.item;
    if (!rid) return true;
    if (/yeu_dan/i.test(rid)) return true;
    const it = items.get(rid);
    if (!it) return true;
    return Number(it.pham_cap ?? it.pham ?? 1) >= 5;
  });
  const hasId = (id) => keptRoi.some((r) => (r?.roi_quy || r?.id || r?.item) === id);
  if (p6Main && items.has(p6Main) && !hasId(p6Main)) {
    keptRoi.push({ roi_quy: p6Main, uu_tien: 2 });
  }
  if (p6Alt && items.has(p6Alt) && !hasId(p6Alt)) {
    keptRoi.push({ roi_quy: p6Alt, uu_tien: 1 });
  }
  // Phẩm 7 cực hiếm: 3% (Lục Giai), 6% (Thất Giai+)
  if (p7Rare && items.has(p7Rare) && !hasId(p7Rare)) {
    if (cg >= 7 || (h % 3 === 0)) keptRoi.push({ roi_quy: p7Rare, uu_tien: 0 });
  }
  return keptRoi;
}

export function patchAllBeastsDrops(tuTien) {
  const items = tuTien?.content?.items;
  const enemies = tuTien?.content?.enemies;
  if (!items || !enemies || typeof enemies.values !== "function") return 0;
  let count = 0;
  for (const en of enemies.values()) {
    if (!en || en.loai !== "yeu_thu") continue;
    if (Number(en.canh_gioi || 0) < 6) continue;
    en.roi = buildBeastDrops(en, items);
    count++;
  }
  return count;
}

export function applyTienGioiDrops(tuTien, modApi) {
  if (globalThis.__tdTgDropsApplied) return;
  globalThis.__tdTgDropsApplied = true;
  const items = tuTien?.content?.items;
  const enemies = tuTien?.content?.enemies;
  if (!items || !enemies || typeof enemies.values !== "function") return;

  const extraP6 = [
    "item.thien_dao_thanh_nhan_thai_hu_huyen_thiet",
    "item.thien_dao_thanh_nhan_thai_hu_tuyet_lien",
    "item.thien_dao_thanh_nhan_thanh_minh_huyen_ngoc",
  ].filter((id) => items.has(id));

  // 1) Cập nhật bảng rơi `en.roi` cho TOÀN BỘ yêu thú Lục Giai & Thất Giai+ (canh_gioi >= 6)
  // Dùng đúng định dạng của game gốc: { roi_quy: itemId, uu_tien: ... } và { id, ti_le }
  let patchedBeasts = 0;
  for (const en of enemies.values()) {
    if (!en || en.loai !== "yeu_thu") continue;
    const cg = Number(en.canh_gioi || 0);
    if (cg < 6) continue;
    const clan = _inferClan(en);
    const pool = TG_BEAST_MAT_BY_CLAN[clan] || TG_BEAST_MAT_BY_CLAN.thu;
    const h = _hashInt(en.id || en.ten || "");
    const p6Main = pool.p6.find((id) => items.has(id)) || TG_ALL_P6_MATS[h % TG_ALL_P6_MATS.length];
    const p6AltList = [
      ...pool.p6.filter((id) => id !== p6Main && items.has(id)),
      ...extraP6,
    ];
    const p6Alt = p6AltList.length ? p6AltList[h % p6AltList.length] : null;
    const p7Rare = (pool.p7.find((id) => items.has(id)) || TG_ALL_P7_MATS[h % TG_ALL_P7_MATS.length]);

    const origRoi = Array.isArray(en.roi) ? en.roi : [];
    const keptRoi = origRoi.filter((r) => {
      const rid = r?.roi_quy || r?.id || r?.item;
      if (!rid) return true;
      if (/yeu_dan/i.test(rid)) return true;
      const it = items.get(rid);
      if (!it) return true;
      const pc = Number(it.pham_cap ?? it.pham ?? 1);
      // Lọc bỏ rác P1–P4 không phải yêu đan ở yêu thú Lục Giai / Thất Giai+
      return pc >= 5;
    });

    const hasId = (id) => keptRoi.some((r) => (r?.roi_quy || r?.id || r?.item) === id);
    if (p6Main && items.has(p6Main) && !hasId(p6Main)) {
      keptRoi.push({ roi_quy: p6Main, uu_tien: 2 });
    }
    if (p6Alt && items.has(p6Alt) && !hasId(p6Alt)) {
      keptRoi.push({ roi_quy: p6Alt, uu_tien: 1 });
    }
    // Phẩm 7 cực hiếm: ~3% ở Lục Giai, ~6% ở Thất Giai+
    if (p7Rare && items.has(p7Rare) && !hasId(p7Rare)) {
      if (cg >= 7 || (h % 3 === 0)) keptRoi.push({ roi_quy: p7Rare, uu_tien: 0 });
    }
    en.roi = keptRoi;
    patchedBeasts++;
  }

  // 2) Patch world/hunt.huntDrops để bảng xem trước & rơi đồ spot săn Lục/Thất Giai hiện đúng đồ P6/P7 đa dạng
  try {
    modApi?.patch?.("core/world/hunt", "huntDrops", (orig) => {
      return function patchedHuntDrops(content, enemyOrId, ...rest) {
        const res = orig.call(this, content, enemyOrId, ...rest);
        try {
          const en = typeof enemyOrId === "object" ? enemyOrId : (content?.enemies?.get?.(enemyOrId) || enemies.get(enemyOrId));
          const cg = Number(en?.canh_gioi || 0);
          if (!en || cg < 6 || !Array.isArray(res)) return res;
          const imap = content?.items || items;
          const clan = _inferClan(en);
          const pool = TG_BEAST_MAT_BY_CLAN[clan] || TG_BEAST_MAT_BY_CLAN.thu;
          const h = _hashInt(en.id || en.ten || "");
          const p6Main = pool.p6.find((id) => imap.has(id)) || TG_ALL_P6_MATS[h % TG_ALL_P6_MATS.length];
          const p7Rare = pool.p7.find((id) => imap.has(id)) || TG_ALL_P7_MATS[h % TG_ALL_P7_MATS.length];

          const filtered = res.filter((entry) => {
            const rid = entry?.id || entry?.item || entry?.itemId;
            if (!rid || /yeu_dan/i.test(rid)) return true;
            const it = imap.get(rid);
            if (!it) return true;
            return Number(it.pham_cap ?? it.pham ?? 1) >= 5;
          });
          const has = (id) => filtered.some((x) => (x?.id || x?.item || x?.itemId) === id);
          if (p6Main && imap.has(p6Main) && !has(p6Main)) {
            filtered.unshift({ id: p6Main, item: p6Main, chance: cg >= 7 ? 0.48 : 0.42, ti_le: cg >= 7 ? 0.48 : 0.42 });
          }
          if (p7Rare && imap.has(p7Rare) && !has(p7Rare)) {
            filtered.push({ id: p7Rare, item: p7Rare, chance: cg >= 7 ? 0.06 : 0.03, ti_le: cg >= 7 ? 0.06 : 0.03 });
          }
          return filtered;
        } catch {}
        return res;
      };
    });
  } catch {}

  // 3) Patch world/forage.herbsOfTier & herbPool để thu hái linh điền / linh dược ở địa hình Lục/Thất Giai ra Linh Dược P6 & P7 cực hiếm
  try {
    modApi?.patch?.("core/world/forage", "herbsOfTier", (orig) => {
      return function patchedHerbsOfTier(content, tier, ...rest) {
        const res = orig.call(this, content, tier, ...rest);
        try {
          const t = Number(tier || 0);
          if (t < 6 || !Array.isArray(res)) return res;
          const imap = content?.items || items;
          const p6List = TG_HERBS_BY_BIOME.any.p6.filter((id) => imap.has(id)).map((id) => imap.get(id));
          const p7List = TG_HERBS_BY_BIOME.any.p7.filter((id) => imap.has(id)).map((id) => imap.get(id));
          const kept = res.filter((it) => Number(it?.pham_cap ?? it?.pham ?? 1) >= 5);
          const haveIds = new Set(kept.map((x) => x?.id));
          for (const h of p6List) {
            if (h && !haveIds.has(h.id)) { kept.push(h); haveIds.add(h.id); }
          }
          // Phẩm 7 cực hiếm: chỉ chèn ở Thất Giai+ (tier >= 7) với trọng số thấp hơn qua pool
          if (t >= 7) {
            for (const h of p7List) {
              if (h && !haveIds.has(h.id)) { kept.push(h); haveIds.add(h.id); }
            }
          }
          return kept.length ? kept : res;
        } catch {}
        return res;
      };
    });
  } catch {}

  try {
    modApi?.patch?.("core/world/forage", "herbPool", (orig) => {
      return function patchedHerbPool(content, tierOrSpot, ...rest) {
        const res = orig.call(this, content, tierOrSpot, ...rest);
        try {
          const imap = content?.items || items;
          const tier = Number(typeof tierOrSpot === "object" ? (tierOrSpot?.tier ?? tierOrSpot?.bac ?? tierOrSpot?.canh_gioi ?? 0) : tierOrSpot);
          if (tier < 6 || !Array.isArray(res)) return res;
          const bKey = typeof tierOrSpot === "object"
            ? _inferBiomeKey(`${tierOrSpot?.diaHinh || tierOrSpot?.dia_hinh || ""} ${tierOrSpot?.biome || ""} ${tierOrSpot?.ten || ""} ${tierOrSpot?.id || ""}`)
            : "any";
          const bPool = TG_HERBS_BY_BIOME[bKey] || TG_HERBS_BY_BIOME.any;
          const p6Ids = bPool.p6.filter((id) => imap.has(id));
          const p7Ids = bPool.p7.filter((id) => imap.has(id));
          const filtered = res.filter((x) => {
            const it = typeof x === "string" ? imap.get(x) : (x?.item || x);
            if (!it) return true;
            return Number(it.pham_cap ?? it.pham ?? 1) >= 5;
          });
          // Cân tỉ lệ: lặp P6 để chiếm ~92–95%, P7 chỉ xuất hiện 1 lần (cực hiếm)
          const addSample = (id) => {
            if (!imap.has(id)) return;
            const sample = res[0];
            if (typeof sample === "string") filtered.push(id);
            else if (sample && typeof sample === "object" && sample.id) filtered.push(imap.get(id));
          };
          for (const id of p6Ids) {
            addSample(id); addSample(id); addSample(id);
          }
          if (tier >= 6 && p7Ids.length) {
            // 1 suất cực hiếm cho P7 ở Lục Giai / Thất Giai
            addSample(p7Ids[0]);
            if (tier >= 7 && p7Ids[1]) addSample(p7Ids[1]);
          }
          return filtered.length ? filtered : res;
        } catch {}
        return res;
      };
    });
  } catch {}

  
  // 4) Patch trực tiếp qua globalThis.__tuTienPatch (giống cơ chế đã chạy thành công ở tien_gioi_items.js)
  try {
    const _patchViaReg = (modKey, fnName, wrapper) => {
      try {
        const reg = globalThis.__tuTienPatch?.[modKey];
        if (!reg) return false;
        const idx = String(reg[0] || "").split(",").indexOf(fnName);
        if (idx < 0 || typeof reg[1]?.()[idx] !== "function" || typeof reg[2]?.[idx] !== "function") return false;
        const orig = reg[1]()[idx];
        reg[2][idx](wrapper(orig));
        return true;
      } catch {
        return false;
      }
    };

    const _swapHuntList = (res, content, enemyOrId) => {
      try {
        const en = typeof enemyOrId === "object" ? enemyOrId : (content?.enemies?.get?.(enemyOrId) || enemies.get(enemyOrId));
        const cg = Number(en?.canh_gioi || 0);
        if (!en || cg < 6 || !Array.isArray(res) || !res.length) return res;
        const imap = content?.items || items;
        const clan = _inferClan(en);
        const pool = TG_BEAST_MAT_BY_CLAN[clan] || TG_BEAST_MAT_BY_CLAN.thu;
        const h = _hashInt(en.id || en.ten || "");
        const p6Main = pool.p6.find((id) => imap.has(id)) || TG_ALL_P6_MATS[h % TG_ALL_P6_MATS.length];
        const p7Rare = pool.p7.find((id) => imap.has(id)) || TG_ALL_P7_MATS[h % TG_ALL_P7_MATS.length];
        const p6Alt = pool.p6.find((id) => id !== p6Main && imap.has(id)) || null;

        let usedMain = false;
        const out = res.map((entry) => {
          if (!entry || typeof entry !== "object") return entry;
          const rid = entry.id || entry.item || entry.itemId || entry.vat;
          if (!rid || /yeu_dan|linh_phach/i.test(String(rid))) return entry;
          const it = imap.get(rid);
          const pc = it ? Number(it.pham_cap ?? it.pham ?? 1) : 1;
          if (pc >= 5) return entry;
          // Thay thế nguyên liệu rác Phẩm 1–4 bằng nguyên liệu Phẩm 6 đúng tộc!
          const nextId = (!usedMain && p6Main) ? (usedMain = true, p6Main) : (p6Alt || p6Main);
          if (!nextId) return entry;
          const copy = { ...entry };
          if ("id" in copy) copy.id = nextId;
          if ("item" in copy) copy.item = nextId;
          if ("itemId" in copy) copy.itemId = nextId;
          if ("vat" in copy) copy.vat = nextId;
          if ("ten" in copy) copy.ten = imap.get(nextId)?.ten || copy.ten;
          return copy;
        });

        // Thêm 1 dòng cực hiếm Phẩm 7 (nếu chưa có)
        const hasP7 = p7Rare && out.some((x) => (x?.id || x?.item || x?.itemId || x?.vat) === p7Rare);
        if (p7Rare && !hasP7 && imap.has(p7Rare)) {
          const sample = out.find((x) => x && typeof x === "object");
          if (sample) {
            const rEntry = { ...sample };
            if ("id" in rEntry) rEntry.id = p7Rare;
            if ("item" in rEntry) rEntry.item = p7Rare;
            if ("itemId" in rEntry) rEntry.itemId = p7Rare;
            if ("vat" in rEntry) rEntry.vat = p7Rare;
            if ("ten" in rEntry) rEntry.ten = imap.get(p7Rare)?.ten || rEntry.ten;
            const rareP = cg >= 7 ? 0.06 : 0.03;
            if ("chance" in rEntry) rEntry.chance = rareP;
            if ("prob" in rEntry) rEntry.prob = rareP;
            if ("p" in rEntry) rEntry.p = rareP;
            if ("rate" in rEntry) rEntry.rate = rareP;
            if ("tiLe" in rEntry) rEntry.tiLe = rareP;
            if ("ti_le" in rEntry) rEntry.ti_le = rareP;
            out.push(rEntry);
          }
        }
        return out;
      } catch {
        return res;
      }
    };

    const _okHd = _patchViaReg("core/world/hunt", "huntDrops", (orig) => function (a, b, ...rest) {
      const res = orig.call(this, a, b, ...rest);
      try {
        const content = a?.content || a;
        const en = b?.enemy || b;
        return _swapHuntList(res, content, en);
      } catch {
        return res;
      }
    });
    const _okCd = _patchViaReg("core/world/hunt", "clanDrops", (orig) => function (a, b, ...rest) {
      const res = orig.call(this, a, b, ...rest);
      try {
        const content = a?.content || a;
        const en = b?.enemy || b;
        return _swapHuntList(res, content, en);
      } catch {
        return res;
      }
    });
    const _okCmp = _patchViaReg("core/world/hunt", "computeDrops", (orig) => function (a, b, ...rest) {
      const res = orig.call(this, a, b, ...rest);
      try {
        const content = a?.content || a;
        const en = b?.enemy || b;
        return _swapHuntList(res, content, en);
      } catch {
        return res;
      }
    });
    globalThis.__tdTgHuntPatchStatus = { okHuntDrops: _okHd, okClanDrops: _okCd, okComputeDrops: _okCmp };
    console.info?.("[TDTN] __tuTienPatch hunt status:", globalThis.__tdTgHuntPatchStatus);
  } catch {}

  try {
    console.info?.(`[TDTN] applyTienGioiDrops: patched ${patchedBeasts} Lục/Thất Giai+ beasts + huntDrops + forage P6/P7.`);
  } catch {}
}
