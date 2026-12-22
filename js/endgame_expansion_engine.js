import { buildBeastDrops, patchAllBeastsDrops } from "./tien_gioi_drops.js";
// endgame_expansion_engine.js
// Hệ thống mở rộng gameplay active cho mod Thiên Đạo Thánh Nhân:
// 1. Ngoại Thần Xâm Lược Theo Mùa (500 năm/mùa từ Hóa Thần, vị trí ngẫu nhiên trên map)
// 2. Nâng Cấp Bản Mệnh Pháp Bảo (Mở từ Hóa Thần: Hình Thái Phá Quân/Trấn Thủ/Dưỡng Đạo + Dung Hợp Pháp Khí + Mở rộng Slot/Cộng hưởng)
// 3. Nâng Cấp Dị Hỏa (Buff mọi Dị Hỏa gốc/mod + Dung Hợp Dị Hỏa + Dưỡng Linh 6 Hiệu Ứng Nguyên Tố: Thiêu Hồn, Tịnh Hỏa, Bất Diệt Diễm, Băng Hỏa, Lôi Hỏa, Độc Hỏa)
// 4. Khắc & Nâng Cấp Đạo Văn (B=1/A=2/EX=3, không trùng loại, nâng 1→9 bằng nguyên liệu Nghịch Thiên hiếm)
// 5. Chặn Tốc chiến ở trận Tinh Anh & Boss (hash 0.3.4: 42d027f7, fbf32cad)
// 6. Hook itemTooltip hiển thị đầy đủ thuộc tính mod + sửa hiển thị Phẩm 8 ("Nghịch Thiên")
// 7. DOM Observer nhẹ inject trực tiếp thông tin & nút thao tác vào modal gốc "Dị hỏa" và "Bản mệnh"

export const EE_MOD_ID = "thien_dao_thanh_nhan";
export const NATAL_UNLOCK_REALM = 5; // Hóa Thần

export function getRealCongDuc(md) {
  if (!md) return 0;
  if (md.dao && typeof md.dao.congDuc === "number" && Number.isFinite(md.dao.congDuc)) {
    return md.dao.congDuc;
  }
  return Number(md.congDuc || 0);
}

export function addRealCongDuc(md, amt) {
  if (!md) return 0;
  if (!md.dao || typeof md.dao !== "object") md.dao = {};
  const cur = (typeof md.dao.congDuc === "number" && Number.isFinite(md.dao.congDuc))
    ? md.dao.congDuc
    : Number(md.congDuc || 0);
  const next = Math.max(0, Math.round(cur + amt));
  md.dao.congDuc = next;
  return next;
}

// Kiểm tra trận Boss để chặn Tốc chiến
export function isBossEnemyId(id) {
  const s = String(id || "");
  if (!s) return false;
  return (
    s.includes("_boss_") || s.includes("_nts_") || s.includes("_nt_ai_") ||
    s.includes("_nt_") || s.includes("_sst_") || s.includes("_v2_boss_")
  );
}
function isBlockedQuickTier(muc) {
  const m = String(muc || "").toLowerCase();
  return m === "boss" || m === "tinh_anh" || m === "dau_dan" || m === "elite";
}
export function isBossEncounterObj(enemyObj) {
  if (!enemyObj) return false;
  if (isBossEnemyId(enemyObj.id || enemyObj.enemyId || enemyObj.khuon)) return true;
  if (isBlockedQuickTier(enemyObj.muc) || isBlockedQuickTier(enemyObj.loai) || isBlockedQuickTier(enemyObj.cap)) return true;
  if (enemyObj.isBoss || enemyObj.isElite || enemyObj.tinhAnh) return true;
  if (Array.isArray(enemyObj.tag) && enemyObj.tag.some((t) => { const s = String(t).toLowerCase(); return s.includes("boss") || s.includes("tinh_anh") || s.includes("dau_dan") || s.includes("elite"); })) return true;
  if (Array.isArray(enemyObj.tags) && enemyObj.tags.some((t) => { const s = String(t).toLowerCase(); return s.includes("boss") || s.includes("tinh_anh") || s.includes("dau_dan") || s.includes("elite"); })) return true;
  return false;
}
export function isBossCombatReq(req) {
  if (!req) return false;
  if (isBlockedQuickTier(req.muc) || isBlockedQuickTier(req.loai) || isBlockedQuickTier(req.cap)) return true;
  const list = req.dich || req.enemies || req.doiThu || [];
  if (Array.isArray(list)) {
    for (const d of list) {
      if (typeof d === "string" && isBossEnemyId(d)) return true;
      if (isBossEncounterObj(d)) return true;
    }
  }
  if (req.enemy) {
    if (typeof req.enemy === "string" && isBossEnemyId(req.enemy)) return true;
    if (typeof req.enemy === "object" && isBossEncounterObj(req.enemy)) return true;
  }
  if (req.enemyId && isBossEnemyId(req.enemyId)) return true;
  if (req.tower && req.gate) return true;
  return false;
}

// ======================== 1. NGOẠI THẦN XÂM LƯỢC THEO MÙA (500 NĂM/MÙA) ========================

export const NT_SEASON_BOSSES = [
  { idx: 0, minRealm: 5, maxRealm: 5, realmVal: 5, tierName: "Hóa Thần", id: "nt_season_hoa_than", enemyId: "enemy.thien_dao_thanh_nhan_nts_0", eventId: "ev.thien_dao_thanh_nhan_nts_0", name: "Hắc Vụ Chi Ảnh · Ngoại Thần Trinh Sát", title: "Tiên phong thăm dò từ vết nứt hư không", baseHp: 65000, baseAtk: 1650, baseDef: 950, bars: 3, rewardCd: 1500, rewardLt: 12000 },
  { idx: 1, minRealm: 6, maxRealm: 6, realmVal: 6, tierName: "Hợp Thể", id: "nt_season_hop_the", enemyId: "enemy.thien_dao_thanh_nhan_nts_1", eventId: "ev.thien_dao_thanh_nhan_nts_1", name: "Huyết Thần Sứ Giả · Ngoại Thần Tế Tư", title: "Kẻ rải huyết chú làm ô uế linh mạch", baseHp: 185000, baseAtk: 3400, baseDef: 1900, bars: 3, rewardCd: 3200, rewardLt: 28000 },
  { idx: 2, minRealm: 7, maxRealm: 8, realmVal: 7, tierName: "Địa / Nhân Tiên", id: "nt_season_dia_tien", enemyId: "enemy.thien_dao_thanh_nhan_nts_2", eventId: "ev.thien_dao_thanh_nhan_nts_2", name: "Vực Ngoại Ma Tướng · Ngoại Thần Thống Lĩnh", title: "Thống soái tiên phong của đạo quân ngoài trời", baseHp: 120000, baseAtk: 1950, baseDef: 1100, bars: 3, rewardCd: 7000, rewardLt: 65000 },
  { idx: 3, minRealm: 9, maxRealm: 11, realmVal: 9, tierName: "Thiên Tiên → Thái Ất", id: "nt_season_thien_tien", enemyId: "enemy.thien_dao_thanh_nhan_nts_3", eventId: "ev.thien_dao_thanh_nhan_nts_3", name: "Tinh Hải Thôn Phệ Giả · Ngoại Thần Chi Chủ", title: "Chủ nhân hắc triều nuốt chửng tinh thần", baseHp: 320000, baseAtk: 4600, baseDef: 2600, bars: 3, rewardCd: 15000, rewardLt: 150000 },
  { idx: 4, minRealm: 12, maxRealm: 99, realmVal: 12, tierName: "Đại La → Thánh Nhân", id: "nt_season_thanh_nhan", enemyId: "enemy.thien_dao_thanh_nhan_nts_4", eventId: "ev.thien_dao_thanh_nhan_nts_4", name: "Vô Diện Chi Hoàng · Chí Cao Ngoại Thần", title: "Tồn tại ngoài thiên đạo khiến vạn giới run rẩy", baseHp: 850000, baseAtk: 10500, baseDef: 5800, bars: 4, rewardCd: 35000, rewardLt: 380000 },
];

export function getSeasonBossForRealm(realm) {
  const r = Number(realm || 0);
  for (const b of NT_SEASON_BOSSES) if (r >= b.minRealm && r <= b.maxRealm) return b;
  return NT_SEASON_BOSSES[0];
}

export function pickRandomMapLocation(run, content, tuTien = null) {
  try {
    const tt = tuTien || globalThis.tuTien || null;
    // 1) Fast O(1) pick from run.noiChon (real confirmed field on run)
    if (run?.noiChon && typeof run.noiChon === "object") {
      const keys = Object.keys(run.noiChon);
      if (keys.length > 0) {
        const id = keys[Math.floor(Math.random() * keys.length)];
        const v = run.noiChon[id];
        return { id: String(id), name: String(v?._origTen || v?.ten || v?.name || id) };
      }
    }
    // 2) Fast O(1) pick from live world.slots (only call w.info for the 1 chosen slot!)
    try {
      const ctx = tt?.game?.readCtx?.();
      const w = ctx?.world;
      if (w && Array.isArray(w.slots) && w.slots.length > 0) {
        const sl = w.slots[Math.floor(Math.random() * w.slots.length)];
        if (sl?.id) {
          let inf = null;
          try { if (w.hasSlot?.(sl.id)) inf = w.info(sl.id); } catch {}
          return { id: String(sl.id), name: String(inf?.ten || inf?.diaDanh?.ten || sl.ten || sl.name || sl.id) };
        }
      }
    } catch {}
    // 3) Fallback: content.noiChon
    if (content?.noiChon) {
      const keys = content.noiChon instanceof Map ? Array.from(content.noiChon.keys()) : Object.keys(content.noiChon);
      if (keys.length > 0) {
        const id = keys[Math.floor(Math.random() * keys.length)];
        const v = content.noiChon instanceof Map ? content.noiChon.get(id) : content.noiChon[id];
        return { id: String(id), name: String(v?.ten || v?.name || id) };
      }
    }
  } catch (e) {
    console.warn("[TDTN pickRandomMapLocation]", e);
  }
  return { id: String(run?.viTri || run?.nhanVat?.viTri || ""), name: "Vùng Hoang Dã Chưa Rõ" };
}

export function getNtInvasionBuffMult(st) {
  const p = Math.max(0, Math.min(100, Number(st?.pollution || 0)));
  return 1 + p * 0.015;
}

export function ensureNtInvasionState(modData, year = 0, realm = 0, run = null, content = null) {
  if (!modData.ntInvasion || typeof modData.ntInvasion !== "object") {
    modData.ntInvasion = { active: false, season: 0, lastSeasonYear: 0, pollution: 0, clearedCount: 0, currentBossId: null, bossIdx: 0, locId: "", locName: "", lastLog: "" };
  }
  const st = modData.ntInvasion;
  st.active = false; /* [ARCHIVED] NT Season disabled */
  if (!Number.isFinite(st.pollution)) st.pollution = 0;
  if (!Number.isFinite(st.season)) st.season = 0;
  if (!Number.isFinite(st.lastSeasonYear)) st.lastSeasonYear = 0;
  if (!Number.isFinite(st.clearedCount)) st.clearedCount = 0;
  if (realm >= 5 && year > 0 && year - st.lastSeasonYear >= 500) {
    st.season += 1;
    st.lastSeasonYear = year;
    st.active = true;
    st.pollution = Math.min(100, st.pollution + 25);
    const boss = getSeasonBossForRealm(realm);
    st.currentBossId = boss.id;
    st.bossIdx = boss.idx;
    if (!st.locId || !st.locName || st.locName === "Vùng Hoang Dã Chưa Rõ") {
      const loc = pickRandomMapLocation(run, content);
      st.locId = loc.id;
      st.locName = loc.name;
    }
    st.lastLog = `Mùa ${st.season}: ${boss.name} giáng lâm tại [${st.locName}]! Độ ô nhiễm ${st.pollution}% (Boss ×${getNtInvasionBuffMult(st).toFixed(2)}).`;
  } else if (st.active && (!st.locId || !st.locName || st.locName === "Vùng Hoang Dã Chưa Rõ") && (run?.noiChon || content?.noiChon)) {
    const loc = pickRandomMapLocation(run, content);
    if (loc.id) { st.locId = loc.id; st.locName = loc.name; }
  }
  return st;
}

// ======================== 2. NÂNG CẤP BẢN MỆNH PHÁP BẢO ========================

export const NATAL_FORMS = [
  {
    id: "pha_quan",
    name: "Phá Quân",
    icon: "⚔",
    desc: "Tích điểm khi kết liễu địch/boss (+0.5% Pháp lực & xuyên giáp mỗi tầng, tối đa 60 tầng = +30%).",
  },
  {
    id: "tran_thu",
    name: "Trấn Thủ",
    icon: "🛡",
    desc: "Kích hoạt hộ thuẫn 30% HP đầu trận, tự hồi linh lực khi máu <50% (+20% Hộ thể, +22% Khí huyết, +20% Kháng tâm ma, ngang tầm Phá Quân khi max).",
  },
  {
    id: "duong_dao",
    name: "Dưỡng Đạo",
    icon: "⚗",
    desc: "Tăng hiệu suất luyện đan/luyện khí & giảm dược kháng sau đột phá (+5% Pháp lực, +5% Hộ thể, +12 Liễm tức).",
  },
];

export function ensureNatalUpgradeState(modData) {
  if (!modData.natalUpgrade || typeof modData.natalUpgrade !== "object") {
    modData.natalUpgrade = {
      bonusSlots: 0,
      resonanceLv: 0,
      extraGridMult: 0,
      form: "",          // "" | "pha_quan" | "tran_thu" | "duong_dao"
      killStacks: 0,     // 0..60 cho nhánh Phá Quân
      fusedId: "",       // ID pháp khí đã dung hợp
      fusedName: "",
      fusedSkill: "",
      fusedStats: null,  // { phap_luc, ho_the, khi_huyet_max, toc_do }
      lastLog: "",
    };
  }
  const st = modData.natalUpgrade;
  st.bonusSlots = Math.max(0, Math.min(2, Number(st.bonusSlots || 0)));
  st.resonanceLv = Math.max(0, Math.min(10, Number(st.resonanceLv || 0)));
  st.extraGridMult = Math.max(0, Math.min(0.4, Number(st.extraGridMult || 0)));
  st.killStacks = Math.max(0, Math.min(60, Number(st.killStacks || 0)));
  return st;
}

function extractBaseItemStats(it) {
  const out = { phap_luc: 0, ho_the: 0, khi_huyet_max: 0, toc_do: 0 };
  if (!it) return out;
  const s = it.chi_so || it.stats || {};
  out.phap_luc = Number(s.phap_luc || s.cong || 0);
  out.ho_the = Number(s.ho_the || s.thu || 0);
  out.khi_huyet_max = Number(s.khi_huyet_max || s.khi_huyet || s.hp || 0);
  out.toc_do = Number(s.toc_do || s.than_phap || 0);
  return out;
}

// ======================== 3. NÂNG CẤP DỊ HỎA ========================

export const DI_HOA_MAX_POWER_LV = 5;

export const DI_HOA_ELEMENTS = [
  { id: "thieu_hon", name: "Thiêu Hồn", icon: "🔥", elem: "Hỏa", desc: "Đốt thêm HP mỗi lượt (+8% Pháp lực).", stat: "phap_luc_pct", val: 0.08, costCd: 1500 },
  { id: "tinh_hoa", name: "Tịnh Hỏa", icon: "✨", elem: "Quang / Hỏa", desc: "Giảm sát thương âm/tâm ma & phá hộ thuẫn (+12% Kháng tâm ma).", stat: "khang_tam_ma", val: 0.12, costCd: 1800 },
  { id: "bat_diet", name: "Bất Diệt Diễm", icon: "🌿", elem: "Mộc sinh Hỏa", desc: "Mỗi trận 1 lần tự hồi 20% máu khi sắp gục (+10% Khí huyết).", stat: "khi_huyet_pct", val: 0.10, costCd: 2200 },
  { id: "bang_hoa", name: "Băng Hỏa", icon: "❄", elem: "Băng / Thủy", desc: "Làm chậm tốc độ & giảm phòng ngự địch (+8% Tốc độ).", stat: "toc_do_pct", val: 0.08, costCd: 1800 },
  { id: "loi_hoa", name: "Lôi Hỏa", icon: "⚡", elem: "Lôi biến dị", desc: "Bạo kích xuyên giáp (+10% Pháp lực).", stat: "phap_luc_pct", val: 0.10, costCd: 2400 },
  { id: "doc_hoa", name: "Độc Hỏa", icon: "☠", elem: "Độc / Âm", desc: "Suy yếu hồi phục & ăn mòn hộ thể (+8% Hộ thể).", stat: "ho_the_pct", val: 0.08, costCd: 2000 },
];

export function ensureDiHoaUpgradeState(modData) {
  if (!modData.diHoaUpgrade || typeof modData.diHoaUpgrade !== "object") {
    modData.diHoaUpgrade = {
      powerLv: 0,
      elements: [],      // mảng ID từ DI_HOA_ELEMENTS đã mở khóa
      fusedId: "",       // ID Dị Hỏa đã dung hợp
      fusedName: "",
      fusedStats: null,  // { phap_luc, ho_the, khi_huyet_max, toc_do }
      lastLog: "",
    };
  }
  const st = modData.diHoaUpgrade;
  st.powerLv = Math.max(0, Math.min(DI_HOA_MAX_POWER_LV, Number(st.powerLv || 0)));
  if (!Array.isArray(st.elements)) st.elements = [];
  return st;
}

export function findElementMaterialsInBag(nv, content) {
  const bag = nv?.tuiDo || {};
  const locked = nv?.khoaDo || nv?.lockedItems || {};
  const out = [];
  for (const [id, cntRaw] of Object.entries(bag)) {
    const cnt = Number(cntRaw || 0);
    if (cnt <= 0 || locked[id]) continue;
    const it = content?.items?.get(id);
    if (!it) continue;
    if (id.includes("yeu_dan") || it.loai === "yeu_tai" || it.loai === "duoc_lieu") {
      if (Number(it.pham_cap || 1) >= 4) out.push({ id, name: it.ten || id, grade: Number(it.pham_cap || 1), count: cnt });
    }
  }
  out.sort((a, b) => b.grade - a.grade);
  return out;
}

// ======================== 4. PATCHES (HASH 0.3.3 MỚI NHẤT) ========================

export function patchNativeNatalStats(modApi, tuTien) {
  if (globalThis.__tdNatalPatched) return;
  globalThis.__tdNatalPatched = true;
  try {
    modApi.patch("core/character/natalStats", "natalSlotCount", (orig) => {
      return function patchedNatalSlotCount(natalObj, ...rest) {
        const base = orig.call(this, natalObj, ...rest);
        try {
          let run = null; try { run = tuTien.state?.()?.run || tuTien.game?.state?.run || null; } catch {}
          const bonus = Number(run?.modData?.[EE_MOD_ID]?.natalUpgrade?.bonusSlots || 0);
          return Math.min(6, base + bonus);
        } catch { return base; }
      };
    }, { expect: "04ed0820" });
  } catch {}
  try {
    modApi.patch("core/character/natalStats", "natalGridMult", (orig) => {
      return function patchedNatalGridMult(natalObj, ...rest) {
        const base = orig.call(this, natalObj, ...rest);
        try {
          const run = tuTien.game?.state?.run || tuTien.state?.()?.run;
          const bonus = Number(run?.modData?.[EE_MOD_ID]?.natalUpgrade?.extraGridMult || 0);
          return Number((base + bonus).toFixed(2));
        } catch { return base; }
      };
    }, { expect: "61e94a30" });
  } catch {}
}

export function patchBlockQuickClearBosses(modApi, tuTien) {
  if (globalThis.__tdBlockQuickBossPatched) return;
  globalThis.__tdBlockQuickBossPatched = true;
  try {
    modApi.patch("core/combat/autoCombat", "tinhTocChien", (orig) => {
      return function patchedTinhTocChien(ta, dich, ...rest) {
        try {
          if (isBossEncounterObj(dich)) return null;
          const run = tuTien.game?.state?.run || tuTien.state?.()?.run;
          if (run?.tran && (isBossCombatReq(run.tran) || isBossCombatReq(run.tran.req))) return null;
        } catch {}
        return orig.call(this, ta, dich, ...rest);
      };
    }, { expect: "42d027f7" });
  } catch {}
  try {
    // NOTE: Do NOT return null or throw from autoCombat.tocChien — game HUD (NKe) reads result.thang synchronously!
    // Quick-clear blocking for Tinh Anh & Boss is handled safely in tinhTocChien (returns null) and game.tocChienTran (button handler).
  } catch {}
}

// ======================== 5. KHẮC & NÂNG CẤP ĐẠO VĂN (BẬC 1 → 9) ========================

export const DAO_VAN_MAX_LV = 9;
export const DAO_VAN_RARE_MAT_IDS = [
  "item.thien_dao_thanh_nhan_ngu_sac_than_thach",
  "item.thien_dao_thanh_nhan_hon_don_than_thach",
  "item.thien_dao_thanh_nhan_hon_don_thanh_lien",
];
export const DAO_VAN_POOL = [
  { id: "sat_phat", name: "Sát Phạt Văn", icon: "⚔", desc: "Pháp lực", stat: "phap_luc_pct", values: [0.03, 0.06, 0.09, 0.13, 0.17, 0.22, 0.27, 0.33, 0.40] },
  { id: "huyen_giap", name: "Huyền Giáp Văn", icon: "🛡", desc: "Hộ thể", stat: "ho_the_pct", values: [0.03, 0.06, 0.09, 0.13, 0.17, 0.22, 0.27, 0.33, 0.40] },
  { id: "truong_sinh", name: "Trường Sinh Văn", icon: "💚", desc: "Khí huyết", stat: "khi_huyet_pct", values: [0.04, 0.07, 0.11, 0.15, 0.20, 0.25, 0.31, 0.38, 0.45] },
  { id: "tat_phong", name: "Tật Phong Văn", icon: "💨", desc: "Tốc độ", stat: "toc_do_pct", values: [0.02, 0.05, 0.08, 0.11, 0.14, 0.18, 0.22, 0.26, 0.32] },
  { id: "thanh_tam", name: "Thanh Tâm Văn", icon: "🧘", desc: "Kháng tâm ma", stat: "khang_tam_ma", values: [0.04, 0.08, 0.12, 0.16, 0.21, 0.26, 0.32, 0.38, 0.45] },
  { id: "liem_tuc", name: "Liễm Tức Văn", icon: "🌫", desc: "Liễm tức", stat: "liem_tuc", values: [6, 12, 18, 26, 35, 45, 56, 68, 82] },
  { id: "ba_the", name: "Bá Thể Văn", icon: "🔥", desc: "Pháp lực & Hộ thể", stat: "dual_atk_def", values: [0.02, 0.04, 0.06, 0.09, 0.12, 0.15, 0.19, 0.23, 0.28] },
  { id: "vo_cau", name: "Vô Cấu Văn", icon: "✨", desc: "Khí huyết & Kháng tâm ma", stat: "dual_hp_mind", values: [0.02, 0.05, 0.08, 0.11, 0.14, 0.18, 0.22, 0.27, 0.32] },
];
export const DAO_VAN_SLOTS_BY_NT = [0, 1, 2, 3];
export const NT_TIER_LABELS = ["Phẩm 8", "Nghịch Thiên B", "Nghịch Thiên A", "Nghịch Thiên EX"];
export const DAO_VAN_ENGRAVE_CD = 1200;

export function getDaoVanUpgradeCost(targetLv) {
  const lv = Math.max(2, Math.min(DAO_VAN_MAX_LV, Number(targetLv || 2)));
  return { cd: Math.round(750 * lv * (1 + (lv - 2) * 0.22)), matCount: lv <= 3 ? 2 : lv <= 6 ? 3 : 5 };
}
export function findRareNtMaterialsInBag(nv, content) {
  const bag = nv?.tuiDo || {};
  const locked = nv?.khoaDo || nv?.lockedItems || {};
  const found = [];
  for (const id of DAO_VAN_RARE_MAT_IDS) {
    const cnt = Number(bag[id] || 0);
    if (cnt > 0 && !locked[id]) {
      const it = content?.items?.get(id);
      found.push({ id, name: it?.ten || id, count: cnt, preferred: true });
    }
  }
  for (const [id, cntRaw] of Object.entries(bag)) {
    if (DAO_VAN_RARE_MAT_IDS.includes(id)) continue;
    const cnt = Number(cntRaw || 0);
    if (cnt <= 0 || locked[id]) continue;
    const it = content?.items?.get(id);
    if (!it) continue;
    if (Number(it.pham_cap || 0) >= 8 && (it.loai === "khoang_thach" || it.loai === "yeu_tai" || it.loai === "duoc_lieu" || it.loai === "nguyen_lieu" || it.loai === "bao_vat")) {
      found.push({ id, name: it.ten || id, count: cnt, preferred: false });
    }
  }
  return found;
}
export function getDaoVanSlotCap(ntTier) {
  return DAO_VAN_SLOTS_BY_NT[Math.max(0, Math.min(3, Number(ntTier || 0)))] || 0;
}
export function ensureDaoVanState(modData) {
  if (!modData.daoVan || typeof modData.daoVan !== "object") modData.daoVan = {};
  return modData.daoVan;
}

// ======================== 6. TỔNG HỢP TẤT CẢ CHỈ SỐ TỪ MỌI NGUỒN ========================

const _eeBonusCache = new WeakMap();
export function computeAllEndgameBonuses(run) {
  if (!run || typeof run !== "object") {
    return { phap_luc_pct: 0, ho_the_pct: 0, khi_huyet_pct: 0, toc_do_pct: 0, khang_tam_ma: 0, liem_tuc: 0, flat_phap_luc: 0, flat_ho_the: 0, flat_khi_huyet: 0, flat_toc_do: 0 };
  }
  const _now = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
  const _nv = run.nhanVat;
  const _md = run.modData?.[EE_MOD_ID];
  const _sig = `${run.nam || 0}|${_nv?.canhGioi || 0}|${_nv?.fire?.tier || 0}|${_md?.natalUpgrade?.resonanceLv || 0}|${_md?.natalUpgrade?.form || ""}|${_md?.natalUpgrade?.killStacks || 0}|${_md?.diHoaUpgrade?.powerLv || 0}|${_md?.daoVan ? Object.keys(_md.daoVan).length : 0}`;
  const _hit = _eeBonusCache.get(run);
  if (_hit && _hit.sig === _sig && (_now - _hit.ts) < 250) return _hit.out;
  const _origOut = (function(){
  const out = {
    phap_luc_pct: 0, ho_the_pct: 0, khi_huyet_pct: 0, toc_do_pct: 0, khang_tam_ma: 0, liem_tuc: 0,
    flat_phap_luc: 0, flat_ho_the: 0, flat_khi_huyet: 0, flat_toc_do: 0,
  };
  const nv = run?.nhanVat;
  const md = run?.modData?.[EE_MOD_ID];
  if (!nv || !md) return out;

  // A) Bản Mệnh Pháp Bảo
  const ntSt = md.natalUpgrade;
  if (ntSt && nv.natal) {
    const resLv = Number(ntSt.resonanceLv || 0);
    const natalMult = 1 + resLv * 0.04;
    if (resLv > 0) {
      out.phap_luc_pct += resLv * 0.04;
      out.ho_the_pct += resLv * 0.04;
      out.khi_huyet_pct += resLv * 0.03;
    }
    if (ntSt.form === "pha_quan") {
      out.phap_luc_pct += Math.min(0.30, Number(ntSt.killStacks || 0) * 0.005);
    } else if (ntSt.form === "tran_thu") {
      out.ho_the_pct += 0.08;
      out.khi_huyet_pct += 0.08;
      out.khang_tam_ma += 0.10;
    } else if (ntSt.form === "duong_dao") {
      out.phap_luc_pct += 0.05;
      out.ho_the_pct += 0.05;
      out.liem_tuc += 12;
    }
    if (ntSt.fusedStats) {
      out.flat_phap_luc += Math.round((ntSt.fusedStats.phap_luc || 0) * natalMult);
      out.flat_ho_the += Math.round((ntSt.fusedStats.ho_the || 0) * natalMult);
      out.flat_khi_huyet += Math.round((ntSt.fusedStats.khi_huyet_max || 0) * natalMult);
      out.flat_toc_do += Math.round((ntSt.fusedStats.toc_do || 0) * natalMult);
    }
  }

  // B) Dị Hỏa (buff toàn bộ Dị Hỏa gốc & mod khi đã luyện hóa)
  const dhSt = md.diHoaUpgrade;
  if (nv.fire?.refined) {
    const tier = Math.max(1, Number(nv.fire.tier || 1));
    // Buff chỉ số nền cho MỌI Dị Hỏa (Thân pháp, Căn cốt, Pháp lực, Hộ thể)
    out.phap_luc_pct += 0.03 + tier * 0.015;
    out.ho_the_pct += 0.02 + tier * 0.01;
    out.khi_huyet_pct += 0.02 + tier * 0.012;
    out.toc_do_pct += 0.02 + tier * 0.008;

    if (dhSt) {
      const pLv = Number(dhSt.powerLv || 0);
      if (pLv > 0) {
        out.phap_luc_pct += pLv * 0.05;
        out.ho_the_pct += pLv * 0.04;
      }
      if (Array.isArray(dhSt.elements)) {
        for (const elId of dhSt.elements) {
          const def = DI_HOA_ELEMENTS.find((d) => d.id === elId);
          if (def) out[def.stat] = (out[def.stat] || 0) + def.val;
        }
      }
      if (dhSt.fusedStats) {
        out.flat_phap_luc += Number(dhSt.fusedStats.phap_luc || 0);
        out.flat_ho_the += Number(dhSt.fusedStats.ho_the || 0);
        out.flat_khi_huyet += Number(dhSt.fusedStats.khi_huyet_max || 0);
        out.flat_toc_do += Number(dhSt.fusedStats.toc_do || 0);
      }
    }
  }

  // C) Đạo Văn
  const dvMap = md.daoVan || {};
  const equipped = new Set();
  if (nv.kinhMach?.manh) for (const m of nv.kinhMach.manh) if (m?.item) equipped.add(m.item);
  if (nv.trangBi && typeof nv.trangBi === "object") {
    for (const v of Object.values(nv.trangBi)) {
      if (typeof v === "string") equipped.add(v);
      else if (v?.id) equipped.add(v.id);
    }
  }
  if (nv.natal?.item) equipped.add(nv.natal.item);

  for (const itemId of equipped) {
    const ntTier = Number(md.ntTp?.[itemId] || 0);
    const cap = getDaoVanSlotCap(ntTier);
    const runes = dvMap[itemId];
    if (!Array.isArray(runes) || cap <= 0) continue;
    for (let i = 0; i < Math.min(cap, runes.length); i++) {
      const r = runes[i];
      if (!r) continue;
      const def = DAO_VAN_POOL.find((d) => d.id === r.id);
      if (!def) continue;
      const lvIdx = Math.max(0, Math.min(DAO_VAN_MAX_LV - 1, Number(r.lv || 1) - 1));
      const val = def.values[lvIdx] || 0;
      if (def.stat === "dual_atk_def") { out.phap_luc_pct += val; out.ho_the_pct += val; }
      else if (def.stat === "dual_hp_mind") { out.khi_huyet_pct += val; out.khang_tam_ma += val; }
      else { out[def.stat] = (out[def.stat] || 0) + val; }
    }
  }
  return out;
  })();
  _eeBonusCache.set(run, { sig: _sig, ts: _now, out: _origOut });
  return _origOut;
}

// ======================== 7. DOM OBSERVER (SỬA NHÃN PHẨM 8 + HOOK UI DỊ HỎA / BẢN MỆNH GỐC) ========================

let __lastNativeUiTickMs = 0;
function __runNativeUiTick(tuTien) {
  const t0 = typeof performance !== "undefined" ? performance.now() : 0;
  try {
    const tt = tuTien || globalThis.tuTien;
    let run = null; try { run = tt?.state?.()?.run || null; } catch {} if (!run) { try { run = tt?.game?.state?.run || null; } catch { return; } }
    const nv = run?.nhanVat;
    if (!nv) return;
    const md = run?.modData?.[EE_MOD_ID] || {};

    // A) Fix "Thần phẩm" -> "Nghịch Thiên" inside open item detail when item is upgraded to grade 8+
    const dialogs = document.querySelectorAll(".bnv-the-noi, .bnv-vat-modal, [role='dialog'], div[class*='modal'], div[class*='dialog']");
    for (const dlg of dialogs) {
      if (dlg.children.length === 0) continue;
      const txt = dlg.textContent || "";
      if (txt.length > 3500) continue;
      const isUpgradedP8 = (txt.includes("Thăng Phẩm +") && txt.includes("Nghịch Thiên")) || (txt.includes("Phẩm cấp thực tế: Nghịch Thiên"));
      if (isUpgradedP8 && txt.includes("Thần phẩm")) {
        const nodes = dlg.querySelectorAll("span, b, strong, em, div");
        for (const sp of nodes) {
          if (sp.children.length === 0 && sp.textContent.trim() === "Thần phẩm") {
            sp.textContent = "Nghịch Thiên";
            sp.classList.add("td-tp-txt-p8");
            sp.style.backgroundImage = "linear-gradient(90deg, #cf3f3a, #d68a14, #4c9634, #2c80bd, #7448bd, #c0378c)";
            sp.style.webkitBackgroundClip = "text";
            sp.style.backgroundClip = "text";
            sp.style.color = "transparent";
            sp.style.webkitTextFillColor = "transparent";
            sp.style.fontWeight = "700";
          }
        }
      }
    }

    // B) Hook native "Dị hỏa" & "Bản mệnh" modals
    const _openModals = document.querySelectorAll("[role='dialog'], div[class*='modal'], div[class*='dialog']"); const headers = _openModals.length ? Array.from(_openModals).flatMap(m => Array.from(m.querySelectorAll("h1,h2,h3,h4,strong,b"))) : [];
    for (const el of headers) {
      if (el.children.length !== 0) continue;
      const txt = el.textContent.trim();
      if (!txt || txt.length > 32) continue;

      if (/^dị\s*hỏa$/i.test(txt) && nv.fire?.refined) {
        if (el.closest("select, option, [role='listbox'], [role='menu'], [role='option'], .dropdown, .shop")) continue;
        const modal = el.closest("[role='dialog'], div[class*='modal'], div[class*='dialog']");
        if (!modal || modal.closest("#nl-mod-win") || modal.querySelector("#td-dihoa-inline-box")) continue;
        const mTxt = modal.textContent || "";
        if (!/Dưỡng hỏa|Thôn phệ|Thả lửa đi|Chưa luyện hóa/.test(mTxt)) continue;
        const dhSt = ensureDiHoaUpgradeState(md);
        const fItem = tt.content?.items?.get?.(nv.fire.id);
        const box = document.createElement("div");
        box.id = "td-dihoa-inline-box";
        box.style.cssText = "margin:8px 0;padding:8px 10px;border-radius:6px;background:rgba(196,74,28,.08);border:1px solid rgba(196,74,28,.3);font-size:12px;line-height:1.45;color:#4a200d;";
        const tier = Math.max(1, Number(nv.fire.tier || 1));
        const lines = [
          `<b>🔥 Hiệu ứng & Thuộc tính Dị Hỏa (Mod):</b> ${fItem?.ten || nv.fire.id} · Bậc ${tier} · Cường hóa Cấp ${dhSt.powerLv}/${DI_HOA_MAX_POWER_LV}`,
          `Chỉ số cộng: Pháp lực +${Math.round((0.03 + tier * 0.015 + dhSt.powerLv * 0.05) * 100)}%, Hộ thể +${Math.round((0.02 + tier * 0.01 + dhSt.powerLv * 0.04) * 100)}%, Khí huyết +${Math.round((0.02 + tier * 0.012) * 100)}%, Tốc độ +${Math.round((0.02 + tier * 0.008) * 100)}%`,
        ];
        if (dhSt.fusedName) lines.push(`Dung hợp: <b>${dhSt.fusedName}</b> (kế thừa chỉ số gốc, bỏ bộ/ẩn)`);
        if (dhSt.elements.length > 0) {
          const names = dhSt.elements.map((id) => DI_HOA_ELEMENTS.find((d) => d.id === id)?.name || id).join(", ");
          lines.push(`Nguyên tố Dưỡng Linh: <b>${names}</b>`);
        }
        box.innerHTML = lines.join("<br>");
        modal.appendChild(box);
      }

      if (/^bản\s*mệnh(\s*pháp\s*bảo)?$/i.test(txt) && nv.natal) {
        const modal = el.closest("[role='dialog'], div[class*='modal'], div[class*='card'], div[style*='position']") || el.parentElement?.parentElement;
        if (!modal || modal.closest("#nl-mod-win") || modal.querySelector("#td-natal-inline-box")) continue;
        const ntSt = ensureNatalUpgradeState(md);
        const fDef = NATAL_FORMS.find((f) => f.id === ntSt.form);
        const box = document.createElement("div");
        box.id = "td-natal-inline-box";
        box.style.cssText = "margin:8px 0;padding:8px 10px;border-radius:6px;background:rgba(156,109,27,.09);border:1px solid rgba(156,109,27,.35);font-size:12px;line-height:1.45;color:#4a2e0a;";
        const lines = [
          `<b>🗡 Nâng Cấp Bản Mệnh (Mod):</b> Slot mở rộng +${ntSt.bonusSlots}/2 · Cộng hưởng Cấp ${ntSt.resonanceLv}/10`,
          `Hình Thái: <b>${fDef ? `${fDef.icon} ${fDef.name}` : "Chưa chọn (mở từ Hóa Thần)"}</b>${ntSt.form === "pha_quan" ? ` (${ntSt.killStacks}/60 tầng)` : ""}`,
        ];
        if (ntSt.fusedName) lines.push(`Dung hợp Pháp Khí: <b>${ntSt.fusedName}</b>${ntSt.fusedSkill ? ` · Chiêu: ${ntSt.fusedSkill}` : ""} (hưởng chung cường hóa Bản Mệnh)`);
        box.innerHTML = lines.join("<br>");
        modal.appendChild(box);
      }
    }
  } catch (err) {
    console.warn("[TDTN nativeUiHooks]", err);
  } finally {
    if (typeof performance !== "undefined") __lastNativeUiTickMs = Math.round((performance.now() - t0) * 100) / 100;
  }
}

export function installNativeUiHooks(tuTien) {
  try {
    if (typeof MutationObserver === "undefined" || typeof document === "undefined" || !document.body) return false;
    if (globalThis.__tdNativeUiObs) { __runNativeUiTick(tuTien); return true; }
    let timer = null;
    const obs = new MutationObserver(() => {
      if (timer || document.hidden) return;
      timer = setTimeout(() => { timer = null; __runNativeUiTick(tuTien); }, 450);
    });
    obs.observe(document.body, { childList: true, subtree: true });
    globalThis.__tdNativeUiObs = obs;
    globalThis.__tdNativeUiRunTick = () => __runNativeUiTick(tuTien);
    __runNativeUiTick(tuTien);
    return true;
  } catch (err) {
    console.warn("[TDTN installNativeUiHooks]", err);
    return false;
  }
}

export function runPerfStressTest(tuTien, mode = "quick") {
  const tt = tuTien || globalThis.tuTien;
  const run = tt?.game?.state?.run || tt?.state?.()?.run;
  const nv = run?.nhanVat;
  const md = run?.modData?.[EE_MOD_ID] || {};
  const isHeavy = mode === "heavy";
  const rows = [];
  const tAll0 = performance.now();

  const measure = (label, fn, warnMs = 20) => {
    const t0 = performance.now();
    let detail = "";
    try {
      detail = String(fn() || "");
    } catch (e) {
      detail = `LỖI: ${e?.message || e}`;
    }
    const ms = Math.round((performance.now() - t0) * 100) / 100;
    rows.push({ label, ms, warn: ms >= warnMs, detail });
  };

  // 1) Save size & top heavy modData keys
  measure("Dung lượng Save modData", () => {
    const sizes = [];
    let total = 0;
    for (const [k, v] of Object.entries(md)) {
      const sz = (JSON.stringify(v) || "").length;
      total += sz;
      sizes.push([k, sz]);
    }
    sizes.sort((a, b) => b[1] - a[1]);
    const top = sizes.slice(0, 3).map(([k, sz]) => `${k}: ${(sz / 1024).toFixed(1)}KB`).join(", ");
    return `${(total / 1024).toFixed(1)} KB (${top || "trống"})`;
  }, 15);

  // 2) Simulated long-term tick (years)
  const years = isHeavy ? 500 : 50;
  measure(`Giả lập ${years} năm Xâm Lược`, () => {
    const clone = JSON.parse(JSON.stringify(md.ntInvasion || {}));
    const dummyMd = { ntInvasion: clone };
    const startY = Number(nv?.nam || run?.nam || 1000);
    for (let i = 0; i < years; i++) {
      ensureNtInvasionState(dummyMd, startY + i, Math.max(5, Number(nv?.canhGioi || 5)), run, tt?.content);
    }
    return `Đã mô phỏng ${years} năm (${dummyMd.ntInvasion.season} mùa)`;
  }, isHeavy ? 120 : 25);

  // 3) Bonus aggregation loops
  const loops = isHeavy ? 1000 : 150;
  measure(`Tính chỉ số Mod (${loops} lần)`, () => {
    for (let i = 0; i < loops; i++) computeAllEndgameBonuses(run);
    return `${loops} vòng computeAllEndgameBonuses`;
  }, isHeavy ? 80 : 20);

  // 4) Map location lookup
  const locLoops = isHeavy ? 200 : 30;
  measure(`Quét bản đồ noiChon (${locLoops} lần)`, () => {
    let last = "";
    for (let i = 0; i < locLoops; i++) last = pickRandomMapLocation(run, tt?.content, tt).name;
    const noiChonCount = run?.noiChon ? Object.keys(run.noiChon).length : 0;
    return `${noiChonCount} địa danh · mẫu: ${last}`;
  }, isHeavy ? 80 : 20);

  // 5) Content items scan
  measure("Quét toàn bộ content.items", () => {
    const items = tt?.content?.items;
    let count = 0;
    if (items && typeof items.values === "function") {
      for (const it of items.values()) {
        if (it && Number(it.pham_cap || 0) >= 6) count++;
      }
    }
    const bagCount = nv?.tuiDo ? Object.keys(nv.tuiDo).length : 0;
    return `${items?.size || 0} item (${count} P6+) · Túi đồ: ${bagCount} ô`;
  }, 25);

  // 6) Full content item tooltip / sets check (all items in heavy mode)
  measure(isHeavy ? "Quét Tooltip & Set (toàn bộ item)" : "Quét Tooltip & Set (120 item)", () => {
    const items = tt?.content?.items;
    let scanned = 0;
    if (items && typeof items.keys === "function") {
      const lim = isHeavy ? 9999 : 120;
      for (const id of items.keys()) {
        if (scanned >= lim) break;
        const it = items.get(id);
        if (!it) continue;
        // Simulate mod metadata lookup cost
        const _tp = Number(md.tp?.[id] || 0);
        const _nt = Number(md.ntTp?.[id] || 0);
        void _tp; void _nt;
        scanned++;
      }
    }
    return `Đã quét ${scanned} item qua bảng nâng phẩm & đạo văn`;
  }, isHeavy ? 80 : 25);

  // 7) Hồng Hoang / Đạo Tràng / Ngự Linh / Công Đức / Nhật Ký save bloat
  measure("Kiểm tra Ngự Linh, Hồng Hoang & Nhật Ký", () => {
    const beasts = Object.keys(md.beasts || {}).length;
    const hh = md.hongHoang || {};
    const dao = md.dao || {};
    const nkLen = Array.isArray(run?.nhatKy) ? run.nhatKy.length : 0;
    const npcCount = run?.npc ? Object.keys(run.npc).length : 0;
    const dvItems = Object.keys(md.daoVan || {}).length;
    return `Ngự Linh: ${beasts} · Boss HH: ${(hh.defeatedBosses || []).length} · Đạo Văn: ${dvItems} đồ · NPC: ${npcCount} · Nhật ký: ${nkLen} dòng`;
  }, 20);

  // 8) DOM & Native UI Hook cost
  measure("1 vòng Native UI Hook + DOM", () => {
    const domNodes = document.querySelectorAll("*").length;
    __runNativeUiTick(tt);
    const hasDiHoaBox = !!document.querySelector("#td-dihoa-inline-box");
    const hasNatalBox = !!document.querySelector("#td-natal-inline-box");
    return `${domNodes} DOM nodes · Obs: ${!!globalThis.__tdNativeUiObs} · Dị Hỏa box: ${hasDiHoaBox} · Bản Mệnh box: ${hasNatalBox}`;
  }, 25);

  const totalMs = Math.round((performance.now() - tAll0) * 100) / 100;
  const summaryLines = [
    `=== BÁO CÁO KIỂM TRA LAG (${isHeavy ? "NẶNG" : "NHANH"}) · Tổng ${totalMs} ms ===`,
    ...rows.map((r) => `${r.warn ? "[⚠ NGHI LAG]" : "[OK]"} ${r.label}: ${r.ms} ms — ${r.detail}`),
  ];
  return { mode, totalMs, rows, summaryText: summaryLines.join("\n") };
}

// ======================== 8. ĐĂNG KÝ CONTENT, ACTIONS & HOOKS ========================

export function registerEndgameExpansion(modApi, tuTien) {
  patchNativeNatalStats(modApi, tuTien);
  patchBlockQuickClearBosses(modApi, tuTien);

  try {
    const ntsEnemies = NT_SEASON_BOSSES.map((b) => ({
      id: b.enemyId, ten: b.name, loai: "ngoai_than", muc: "boss", tag: ["boss", "noi_bo", "ngoai_than"], dia_hinh: [],
      canh_gioi: Math.min(12, b.realmVal), tieu_canh_gioi: 0, ai: "tinh_toan", he: ["am"],
      chi_so: { khi_huyet_max: b.baseHp, phap_luc: b.baseAtk, ho_the: b.baseDef, toc_do: 120 + b.idx * 25 },
      mo_ta: b.title,
    }));
    const ntsEvents = NT_SEASON_BOSSES.map((b) => ({
      id: b.eventId, kind: "su_kien", ten: `Ngoại Thần Xâm Lược · ${b.name}`, weight: 0,
      tags: { noi: ["bi_canh"] },
      text: `${b.name} đã xé rách hư không giáng lâm! ${b.title}. Hãy xuất thủ trấn áp để tẩy sạch ô nhiễm bản đồ.`,
      choices: [
        { text: `Nghênh chiến ${b.name}`, effects: [{ combat: b.enemyId, bat_buoc: true }] },
        { text: "Tạm lui chỉnh đốn", effects: [] },
      ],
    }));
    // [ARCHIVED -> archive_future/nt_season_invasion/] Ngoại Thần Xâm Lược Mùa tạm tắt để làm lại sau.
    void ntsEnemies; void ntsEvents;
  } catch {}

  const getMd = (run) => {
    if (!run.modData) run.modData = {};
    if (!run.modData[EE_MOD_ID]) run.modData[EE_MOD_ID] = {};
    return run.modData[EE_MOD_ID];
  };


  // v1.1.0: Nhân bản yêu thú thường Ngũ giai sang Lục giai (6) & Thất giai (7) + đảm bảo ev.san_yeu phủ rung/dong/nui
  const _ensureHuntBeastsAndTerrains = () => {
    try {
      const tt = tuTien || globalThis.tuTien;
      let _content = null;
      try { _content = tt?.content; } catch { return; }
      const enemies = _content?.enemies;
      if (enemies && typeof enemies.values === "function" && typeof enemies.set === "function" && !globalThis.__tdBeast67Cloned) {
        globalThis.__tdBeast67Cloned = true;

        const pickByToc = (srcTier) => {
          const byToc = new Map();
          for (const en of enemies.values()) {
            if (!en || en.loai !== "yeu_thu" || en.muc === "boss") continue;
            if (Number(en.canh_gioi) !== srcTier) continue;
            const id = String(en.id || "");
            if (/(_nt_|_nts_|_pet_|_sst_|_v2_boss_|_lk_boss_|_luc_giai|_that_giai)/.test(id)) continue;
            const tags = Array.isArray(en.tag) ? en.tag : [];
            if (tags.includes("boss") || tags.includes("noi_bo")) continue;
            const toc = String(en.toc || "").trim();
            if (!toc) continue;
            if (!byToc.has(toc)) byToc.set(toc, en);
          }
          // Luôn đảm bảo có Hồ tộc ("ho")
          if (!byToc.has("ho")) {
            for (const en of enemies.values()) {
              if (!en || en.loai !== "yeu_thu" || en.muc === "boss") continue;
              if (String(en.toc || "") !== "ho") continue;
              const id = String(en.id || "");
              if (/(_nt_|_nts_|_pet_|_sst_|_v2_boss_|_lk_boss_|_luc_giai|_that_giai)/.test(id)) continue;
              byToc.set("ho", en);
              break;
            }
          }
          const out = [];
          if (byToc.has("ho")) out.push(byToc.get("ho"));
          for (const [toc, en] of byToc.entries()) {
            if (toc === "ho") continue;
            if (out.length >= 15) break;
            out.push(en);
          }
          return out;
        };

        const remapDrops = (origRoi, targetTier) => {
          const mult = targetTier >= 7 ? 2.2 : 1.6;
          if (!Array.isArray(origRoi) || !origRoi.length) {
            return [
              { linh_thach: targetTier >= 7 ? 7000 : 2500 },
              { tu_vi: targetTier >= 7 ? 12 : 8 },
            ];
          }
          return origRoi.map((d) => {
            if (!d || typeof d !== "object") return d;
            const out = { ...d };
            if (typeof out.linh_thach === "number") out.linh_thach = Math.round(out.linh_thach * mult);
            if (typeof out.tu_vi === "number") out.tu_vi = Math.round(out.tu_vi * mult);
            if (out.if && typeof out.if === "object" && typeof out.if.canh_gioi === "string") {
              out.if = { ...out.if, canh_gioi: `<= ${targetTier}` };
            }
            return out;
          });
        };

        // Tứ giai (4) -> Lục giai (6), Ngũ giai (5) -> Thất giai (7)
        for (const [srcTier, dstTier, suffix, prefix] of [
          [4, 6, "_luc_giai", "Thiên Yêu"],
          [5, 7, "_that_giai", "Cổ Yêu"],
        ]) {
          const picked = pickByToc(srcTier);
          for (const b of picked) {
            const newId = `${b.id}${suffix}`;
            if (enemies.has(newId)) continue;
            const baseName = String(b.ten || b.id).replace(/\s*\((Lục|Thất) Giai\)\s*/g, "").trim();
            const clone = {
              ...b,
              id: newId,
              ten: `${prefix} · ${baseName}`,
              canh_gioi: dstTier,
              loai: "yeu_thu",
              muc: b.muc && b.muc !== "boss" ? b.muc : "thuong",
              dia_hinh: Array.isArray(b.dia_hinh) ? [...b.dia_hinh] : [],
              he: Array.isArray(b.he) ? [...b.he] : [],
              chieu: Array.isArray(b.chieu) ? [...b.chieu] : [],
              roi: remapDrops(b.roi, dstTier),
              // Giữ nguyên ngoại hình gốc
              hinh: b.hinh || b.anh || b.id,
              _tdClonedFrom: b.id,
            };
            try {
              if (_content?.items) clone.roi = buildBeastDrops(clone, _content.items);
            } catch {}
            enemies.set(newId, clone);
          }
        }
      }
      try {
        const _n = patchAllBeastsDrops(tt);
        if (_n > 0) console.info?.(`[TDTN] _ensureHuntBeastsAndTerrains: synced P6/P7 drops for ${_n} beasts (incl. Thiên Yêu/Cổ Yêu).`);
      } catch {}
    } catch (e) {
      console.warn("[TDTN] _ensureHuntBeastsAndTerrains:", e);
    }
  };
  // Chỉ truy cập tuTien.content khi game đã vào pha ready (tránh lỗi "tuTien.content chỉ có từ pha ready")
  const _tryCloneWhenReady = () => {
    if (globalThis.__tdBeast67Cloned) return true;
    try {
      const tt = tuTien || globalThis.tuTien;
      if (!tt) return false;
      if (typeof tt.phase === "string" && tt.phase !== "ready") return false;
      _ensureHuntBeastsAndTerrains();
      return !!globalThis.__tdBeast67Cloned;
    } catch {
      return false;
    }
  };
  try {
    try { setTimeout(_tryCloneWhenReady, 200); } catch {}
  } catch {}
  let _cloneTries = 0;
  const _cloneTimer = setInterval(() => {
    _cloneTries += 1;
    if (_tryCloneWhenReady() || _cloneTries >= 30) clearInterval(_cloneTimer);
  }, 500);

  // Khởi động DOM observer ngay lập tức + fallback khi body sẵn sàng
  try {
    globalThis.__tdPerfAudit = (mode = "quick") => runPerfStressTest(tuTien, mode);
    installNatalItemPatch();
  installNativeUiHooks(tuTien);
    setTimeout(() => installNativeUiHooks(tuTien), 800);
    setTimeout(() => installNativeUiHooks(tuTien), 2500);
  } catch (err) { console.warn("[TDTN obs boot]", err); }

  // Tick hook: Ngoại Thần theo mùa 500 năm
  try {
    modApi.addTickHook((env) => {
      try {
        const run = env?.run, nv = run?.nhanVat;
        if (!nv || run.ketThuc) return;
        const year = Number(nv.nam || run.nam || 0);
        const realm = Number(nv.canhGioi || 0);
        if (realm >= 5) ensureNtInvasionState(getMd(run), year, realm, run, env.content);
      } catch {}
    });
  } catch {}

  // placeActivities: hiện Ngoại Thần Xâm Lược trong mục CHUYỆN LỚN tại đúng địa danh khe nứt
  try {
    modApi.modify("placeActivities", ({ slot, list }) => {
      const arr = Array.isArray(list) ? [...list] : [];
      try {
        const run = tuTien.game?.state?.run || tuTien.state?.()?.run;
        const nt = run?.modData?.[EE_MOD_ID]?.ntInvasion;
        if (false && nt?.active && slot && nt.locId && slot === nt.locId) { /* [ARCHIVED] NT Season */
          const boss = NT_SEASON_BOSSES[nt.bossIdx || 0] || NT_SEASON_BOSSES[0];
          if (boss?.eventId && !arr.some((x) => x && x.id === boss.eventId)) {
            arr.unshift({ id: boss.eventId, kind: "su_kien", group: "chuyen_lon" });
          }
        }
      } catch (e) {
        if (!String(e?.message || e).includes("pha ready")) console.warn("[TDTN nt placeActivities]", e);
      }
      return arr;
    });
  } catch {}

  // fightEnd: Ngoại Thần + tích điểm Phá Quân
  try {
    if (typeof tuTien.on === "function") {
      tuTien.on("fightEnd", (ev) => {
        try {
          const run = tuTien.game?.state?.run || tuTien.state?.()?.run;
          if (!run || !ev?.win) return;
          const md = getMd(run);
          if (md.natalUpgrade?.form === "pha_quan") {
            md.natalUpgrade.killStacks = Math.min(60, Number(md.natalUpgrade.killStacks || 0) + 1);
          }
          const eid = String(ev?.enemyId || ev?.enemy?.id || "");
          if (!eid.startsWith("enemy.thien_dao_thanh_nhan_nts_")) return;
          const st = ensureNtInvasionState(md);
          const boss = NT_SEASON_BOSSES.find((b) => b.enemyId === eid) || getSeasonBossForRealm(run.nhanVat?.canhGioi || 5);
          const cdGain = Math.round(boss.rewardCd * (1 + st.pollution / 100));
          const ltGain = Math.round(boss.rewardLt * (1 + st.pollution / 100));
          addRealCongDuc(md, cdGain);
          run.nhanVat.linhThach = (run.nhanVat.linhThach || 0) + ltGain;
          st.pollution = 0; st.active = false; st.clearedCount += 1; st.locId = ""; st.locName = "";
          st.lastLog = `Đã đánh bại ${boss.name}! Ô nhiễm về 0%. Thưởng +${cdGain.toLocaleString()} CĐ, +${ltGain.toLocaleString()} LT.`;
        } catch {}
      });
    }
  } catch {}

  // Hook playerStats: cộng toàn bộ chỉ số từ Bản Mệnh, Dị Hỏa, Đạo Văn
  try {
    modApi.modify("playerStats", (ctx) => {
      try {
        const run = ctx?.env?.run || tuTien.game?.state?.run;
        const val = ctx?.value;
        if (!run || !val || typeof val !== "object") return val;
        const b = computeAllEndgameBonuses(run);
        if (b.flat_phap_luc && Number.isFinite(val.phap_luc)) val.phap_luc += b.flat_phap_luc;
        if (b.flat_ho_the && Number.isFinite(val.ho_the)) val.ho_the += b.flat_ho_the;
        if (b.flat_khi_huyet && Number.isFinite(val.khi_huyet_max)) val.khi_huyet_max += b.flat_khi_huyet;
        if (b.flat_toc_do && Number.isFinite(val.toc_do)) val.toc_do += b.flat_toc_do;
        if (b.phap_luc_pct > 0 && Number.isFinite(val.phap_luc)) val.phap_luc = Math.round(val.phap_luc * (1 + b.phap_luc_pct));
        if (b.ho_the_pct > 0 && Number.isFinite(val.ho_the)) val.ho_the = val.ho_the <= 1.5 ? Math.min(0.85, Number((val.ho_the * (1 + b.ho_the_pct)).toFixed(3))) : Math.round(val.ho_the * (1 + b.ho_the_pct));
        if (b.khi_huyet_pct > 0 && Number.isFinite(val.khi_huyet_max)) val.khi_huyet_max = Math.round(val.khi_huyet_max * (1 + b.khi_huyet_pct));
        if (b.toc_do_pct > 0 && Number.isFinite(val.toc_do)) val.toc_do = Math.round(val.toc_do * (1 + b.toc_do_pct));
        if (b.liem_tuc > 0) {
          if (Number.isFinite(val.liem_tuc)) val.liem_tuc = Number(val.liem_tuc) + b.liem_tuc;
          if (Number.isFinite(val.an_tuc)) val.an_tuc = Number(val.an_tuc) + b.liem_tuc;
          if (Number.isFinite(val.anTuc)) val.anTuc = Number(val.anTuc) + b.liem_tuc;
        }
        if (b.khang_tam_ma > 0 && Number.isFinite(val.khang_tam_ma)) val.khang_tam_ma = Number(val.khang_tam_ma) + b.khang_tam_ma;
        return val;
      } catch { return ctx?.value; }
    });
  } catch {}

  // Real out-of-combat stat hooks (Đạo Văn / Bản Mệnh / Dị Hỏa / Phụ Trợ — bao gồm Liễm Tức / Ẩn Tức)
  try {
    modApi.patch("core/character/stats", "effectiveStat", (orig) => {
      return function (nvOrRun, key, ...rest) {
        const base = orig.call(this, nvOrRun, key, ...rest);
        if (key !== "an_tuc" && key !== "liem_tuc" && key !== "anTuc" && key !== "khang_tam_ma") return base;
        try {
          const run = tuTien?.state?.()?.run || tuTien?.game?.state?.run || (nvOrRun?.nhanVat ? nvOrRun : null);
          if (!run) return base;
          const b = computeAllEndgameBonuses(run);
          if (key === "khang_tam_ma") {
            return b.khang_tam_ma > 0 ? Number(base || 0) + Math.round(b.khang_tam_ma * 100) : base;
          }
          return b.liem_tuc > 0 ? Number(base || 0) + b.liem_tuc : base;
        } catch {}
        return base;
      };
    });
  } catch {}
  try {
    modApi.patch("core/combat/setup", "taoBenTa", (orig) => {
      return function (...args) {
        const ta = orig.apply(this, args);
        try {
          const run = tuTien?.state?.()?.run || tuTien?.game?.state?.run || (args[0]?.nhanVat ? args[0] : null);
          if (run && ta && typeof ta === "object") {
            const b = computeAllEndgameBonuses(run);
            if (b.liem_tuc > 0) {
              ta.anTuc = Number(ta.anTuc || 0) + b.liem_tuc;
              ta.an_tuc = Number(ta.an_tuc || 0) + b.liem_tuc;
            }
            if (b.flat_phap_luc && Number.isFinite(ta.phapLuc)) ta.phapLuc += b.flat_phap_luc;
            if (b.flat_ho_the && Number.isFinite(ta.hoThe)) ta.hoThe += b.flat_ho_the;
            if (b.flat_khi_huyet && Number.isFinite(ta.khiHuyetToiDa)) {
              ta.khiHuyetToiDa += b.flat_khi_huyet;
              ta.khiHuyet = Math.min(ta.khiHuyetToiDa, Number(ta.khiHuyet || 0) + b.flat_khi_huyet);
            }
            if (b.phap_luc_pct > 0 && Number.isFinite(ta.phapLuc)) ta.phapLuc = Math.round(ta.phapLuc * (1 + b.phap_luc_pct));
            if (b.ho_the_pct > 0 && Number.isFinite(ta.hoThe)) ta.hoThe = ta.hoThe <= 1.5 ? Math.min(0.85, Number((ta.hoThe * (1 + b.ho_the_pct)).toFixed(3))) : Math.round(ta.hoThe * (1 + b.ho_the_pct));
            if (b.khi_huyet_pct > 0 && Number.isFinite(ta.khiHuyetToiDa)) {
              ta.khiHuyetToiDa = Math.round(ta.khiHuyetToiDa * (1 + b.khi_huyet_pct));
              ta.khiHuyet = Math.min(ta.khiHuyetToiDa, Math.round(Number(ta.khiHuyet || 0) * (1 + b.khi_huyet_pct)));
            }
            if (b.khang_tam_ma > 0 && Number.isFinite(ta.khangTamMa)) ta.khangTamMa += b.khang_tam_ma;
          }
        } catch {}
        return ta;
      };
    });
  } catch {}
  // Tế item pháp khí / công pháp bậc 7 gốc lấy Công Đức (+500 Công Đức / item)
  try {
    modApi.addAction("ee_sacrifice_tier7_cd", (env, arg) => {
      const run = env?.run || tuTien?.state?.()?.run;
      const nv = run?.nhanVat;
      if (!run || !nv || run.ketThuc) return { ok: false, msg: "Chưa vào kiếp chơi." };
      const itemId = String(arg?.itemId || arg?.id || "");
      const qty = Math.max(1, Math.floor(Number(arg?.qty || 1)));
      const it = env?.content?.items?.get?.(itemId);
      if (!it) return { ok: false, msg: "Không tìm thấy vật phẩm." };
      if (!["phap_khi", "cong_phap"].includes(it.loai)) return { ok: false, msg: "Chỉ được tế Pháp Khí hoặc Công Pháp!" };
      if (Number(it.pham_cap || 0) < 7) return { ok: false, msg: "Chỉ chấp nhận vật phẩm bậc 7 (Thần Phẩm) trở lên!" };
      const bag = nv.tuiDo || {};
      const locked = nv.khoaDo || nv.lockedItems || {};
      if (locked[itemId]) return { ok: false, msg: "Vật phẩm đang bị khóa, hãy mở khóa trước!" };
      const have = Number(bag[itemId] || 0);
      if (have < qty) return { ok: false, msg: `Không đủ số lượng trong túi (có ${have}, cần ${qty}).` };
      bag[itemId] = have - qty;
      if (bag[itemId] <= 0) delete bag[itemId];
      const gain = qty * 1000;
      const md = (run.modData = run.modData || {});
      const root = (md[EE_MOD_ID] = md[EE_MOD_ID] || {});
      addRealCongDuc(root, gain);
      const msg = `🔥 Đã tế ×${qty} ${it.ten || itemId} (Bậc ${it.pham_cap}) → +${gain.toLocaleString("vi-VN")} Công Đức!`;
      if (Array.isArray(run.nhatKy)) run.nhatKy.push({ nam: run.nam || 0, text: msg });
      return { ok: true, msg, gain };
    });
  } catch {}
  // Hook itemTooltip: hiển thị đầy đủ chỉ số mod + sửa nhãn Nghịch Thiên cho Phẩm 8
  try {
    modApi.modify("itemTooltip", ({ item, value }) => {
      const lines = Array.isArray(value) ? [...value] : [];
      try {
        const run = tuTien.game?.state?.run || tuTien.state?.()?.run;
        const nv = run?.nhanVat;
        const md = run?.modData?.[EE_MOD_ID];
        if (!nv || !md || !item) return lines;
        const id = typeof item === "string" ? item : item.id;
        if (!id) return lines;

        // Phẩm 8 upgraded -> hiển thị rõ Nghịch Thiên
        const tp = Number(md.tp?.[id] || 0);
        const itObj = tuTien.content?.items?.get(id);
        if (itObj && Number(itObj.pham_cap || 0) + tp >= 8) {
          lines.push(`★ Phẩm cấp thực tế: Nghịch Thiên (Phẩm 8)`);
        }

        // Đạo Văn trên trang bị
        const ntTier = Number(md.ntTp?.[id] || 0);
        const runes = md.daoVan?.[id];
        if (ntTier >= 1 && Array.isArray(runes) && runes.some(Boolean)) {
          const rTxt = runes.filter(Boolean).map((r) => {
            const d = DAO_VAN_POOL.find((x) => x.id === r.id);
            return d ? `${d.icon}${d.name} B${r.lv}` : `${r.id} B${r.lv}`;
          }).join(" · ");
          lines.push(`✨ Đạo Văn (${getDaoVanSlotCap(ntTier)} slot): ${rTxt}`);
        }

        // Bản Mệnh Pháp Bảo
        if (nv.natal?.item === id && md.natalUpgrade) {
          const ns = md.natalUpgrade;
          const fDef = NATAL_FORMS.find((f) => f.id === ns.form);
          lines.push(`🗡 Bản Mệnh Mod: +${ns.bonusSlots} slot · Cộng hưởng C${ns.resonanceLv}${fDef ? ` · ${fDef.icon} ${fDef.name}` : ""}`);
          if (ns.fusedName) lines.push(`  ↳ Dung hợp: ${ns.fusedName}${ns.fusedSkill ? ` (${ns.fusedSkill})` : ""}`);
        }

        // Dị Hỏa
        if (nv.fire?.id === id && nv.fire?.refined) {
          const ds = md.diHoaUpgrade || {};
          lines.push(`🔥 Dị Hỏa Mod: Bậc ${nv.fire.tier || 1} · Cường hóa C${ds.powerLv || 0}/${DI_HOA_MAX_POWER_LV}`);
          if (ds.fusedName) lines.push(`  ↳ Dung hợp: ${ds.fusedName}`);
          if (Array.isArray(ds.elements) && ds.elements.length > 0) {
            lines.push(`  ↳ Nguyên tố: ${ds.elements.map((e) => DI_HOA_ELEMENTS.find((x) => x.id === e)?.name || e).join(", ")}`);
          }
        }
      } catch {}
      return lines;
    });
  } catch {}

  // Action 1: Ngoại Thần theo mùa
  modApi.addAction("ee_nt_season_fight", (env, arg) => {
    // [ARCHIVED -> archive_future/nt_season_invasion/]
    return "khong_tick";
    const run = env?.run, nv = run?.nhanVat;
    if (!nv || run.tran) return "khong_tick";
    const md = getMd(run);
    const realm = Number(nv.canhGioi || 0);
    const year = Number(nv.nam || run.nam || 0);
    const st = ensureNtInvasionState(md, year, realm, run, env.content);
    const op = String(arg?.op || "fight");
    if (op === "summon") {
      if (realm < 5) { st.lastLog = "Bắt đầu từ Hóa Thần (bậc 5)."; return "khong_tick"; }
      st.season += 1; st.lastSeasonYear = year; st.active = true; st.pollution = Math.min(100, st.pollution + 25);
      const b = getSeasonBossForRealm(realm);
      st.currentBossId = b.id; st.bossIdx = b.idx;
      const loc = pickRandomMapLocation(run, env.content, tuTien);
      st.locId = loc.id; st.locName = loc.name;
      st.lastLog = `Vết nứt Ngoại Thần mở tại [${st.locName}]! ${b.name} (Ô nhiễm ${st.pollution}%).`;
      return "khong_tick";
    }
    if (op === "goto") {
      if (!st.active) { st.lastLog = "Chưa có mùa xâm lược nào đang hoạt động."; return "khong_tick"; }
      if (!st.locId || !st.locName || st.locName === "Vùng Hoang Dã Chưa Rõ") {
        const loc = pickRandomMapLocation(run, env.content, tuTien);
        st.locId = loc.id; st.locName = loc.name;
      }
      if (!st.locId) { st.lastLog = "Chưa tìm thấy địa danh hợp lệ trên bản đồ."; return "khong_tick"; }
      try {
        tuTien?.hud?.setState?.((h) => ({ bayToi: { slot: st.locId, n: (h?.bayToi?.n || 0) + 1 }, guide: { slot: st.locId, label: st.locName } }));
        tuTien?.ui?.toast?.(`Đã ghim vị trí khe nứt: ${st.locName}`);
      } catch {}
      st.lastLog = `Đã ghim vị trí tới [${st.locName}].`;
      return "khong_tick";
    }
    return "khong_tick";
  });

  // Action 2: Nâng Cấp Bản Mệnh (Slot / Cộng hưởng / Hình Thái / Dung Hợp Pháp Khí)
  modApi.addAction("ee_natal_upgrade", (env, arg) => {
    const run = env?.run, nv = run?.nhanVat;
    if (!nv || run.tran) return "khong_tick";
    const md = getMd(run);
    const st = ensureNatalUpgradeState(md);
    if (!nv.natal) { st.lastLog = "Bạn chưa tế luyện Bản Mệnh Pháp Bảo gốc của game."; return "khong_tick"; }
    const op = String(arg?.op || "");

    if (op === "form") {
      if ((nv.canhGioi || 0) < NATAL_UNLOCK_REALM) { st.lastLog = "Cần đạt Hóa Thần (bậc 5) để mở khóa Hình Thái Bản Mệnh."; return "khong_tick"; }
      const fId = String(arg?.form || "");
      const def = NATAL_FORMS.find((f) => f.id === fId);
      if (!def) return "khong_tick";
      if (st.form && st.form !== fId) {
        if (getRealCongDuc(md) < 1500) { st.lastLog = "Cần 1.500 Công Đức để đổi Hình Thái."; return "khong_tick"; }
        addRealCongDuc(md, -1500);
      }
      st.form = fId;
      st.lastLog = `Đã chọn Hình Thái Bản Mệnh: ${def.icon} ${def.name}!`;
      return "khong_tick";
    }
    if (op === "fuse") {
      if ((nv.canhGioi || 0) < NATAL_UNLOCK_REALM) { st.lastLog = "Cần đạt Hóa Thần (bậc 5) để Dung Hợp Pháp Khí."; return "khong_tick"; }
      const targetId = String(arg?.itemId || "");
      if (!targetId || targetId === nv.natal.item) { st.lastLog = "Chọn 1 pháp khí khác trong túi để dung hợp."; return "khong_tick"; }
      const locked = nv.khoaDo || nv.lockedItems || {};
      if (locked[targetId]) { st.lastLog = "Pháp khí này đang bị khóa."; return "khong_tick"; }
      if (!(nv.tuiDo?.[targetId] > 0)) { st.lastLog = "Không có pháp khí này trong túi."; return "khong_tick"; }
      const it = env.content?.items?.get(targetId);
      if (!it || it.loai !== "phap_khi") { st.lastLog = "Vật phẩm dung hợp phải là Pháp Khí."; return "khong_tick"; }
      nv.tuiDo[targetId] -= 1;
      if (nv.tuiDo[targetId] <= 0) delete nv.tuiDo[targetId];
      st.fusedId = targetId;
      st.fusedName = it.ten || targetId;
      st.fusedSkill = it.chieu?.ten || it.ten_chieu || "";
      st.fusedStats = extractBaseItemStats(it);
      st.lastLog = `Dung hợp thành công [${st.fusedName}] vào Bản Mệnh! (Kế thừa chỉ số & chiêu, không lấy thuộc tính bộ)`;
      return "khong_tick";
    }
    if (op === "slot") {
      if (st.bonusSlots >= 2) { st.lastLog = "Đã mở tối đa +2 slot phù văn Bản Mệnh!"; return "khong_tick"; }
      const cost = st.bonusSlots === 0 ? 4000 : 10000;
      if (getRealCongDuc(md) < cost) { st.lastLog = `Cần ${cost.toLocaleString()} Công Đức.`; return "khong_tick"; }
      addRealCongDuc(md, -cost);
      st.bonusSlots += 1;
      st.extraGridMult = Number((st.extraGridMult + 0.15).toFixed(2));
      st.lastLog = `Mở rộng Đạo Ấn (+${st.bonusSlots} slot, +${st.extraGridMult.toFixed(2)}× lưới).`;
      return "khong_tick";
    }
    if (op === "resonance") {
      if (st.resonanceLv >= 10) { st.lastLog = "Đã đạt Cộng Hưởng tối đa (10)."; return "khong_tick"; }
      const cost = 1500 * (st.resonanceLv + 1);
      if (getRealCongDuc(md) < cost) { st.lastLog = `Cần ${cost.toLocaleString()} Công Đức.`; return "khong_tick"; }
      addRealCongDuc(md, -cost);
      st.resonanceLv += 1;
      st.lastLog = `Cộng Hưởng Bản Mệnh tăng lên Cấp ${st.resonanceLv}!`;
      return "khong_tick";
    }
    return "khong_tick";
  });

  // Action 3: Nâng Cấp Dị Hỏa (Cường hóa / Thanh trừ Hỏa Độc / Dung hợp Dị Hỏa / Dưỡng Linh 6 Nguyên Tố)
  modApi.addAction("ee_di_hoa_upgrade", (env, arg) => {
    const run = env?.run, nv = run?.nhanVat;
    if (!nv || run.tran) return "khong_tick";
    const md = getMd(run);
    const st = ensureDiHoaUpgradeState(md);
    if (!nv.fire || !nv.fire.refined) { st.lastLog = "Bạn chưa luyện hóa Dị Hỏa nào trong thân."; return "khong_tick"; }
    const op = String(arg?.op || "");

    if (op === "cleanse") {
      const curTox = Number(nv.fireToxin || 0);
      if (curTox <= 0) { st.lastLog = "Cơ thể hiện không có Hỏa Độc."; return "khong_tick"; }
      const cost = 600;
      if (getRealCongDuc(md) < cost) { st.lastLog = `Cần ${cost.toLocaleString()} Công Đức.`; return "khong_tick"; }
      addRealCongDuc(md, -cost);
      nv.fireToxin = 0;
      st.lastLog = `Đã thanh trừ toàn bộ ${curTox} Hỏa Độc!`;
      return "khong_tick";
    }
    if (op === "power") {
      if (st.powerLv >= DI_HOA_MAX_POWER_LV) { st.lastLog = "Đã đạt cấp Cường Hóa Dị Hỏa tối đa."; return "khong_tick"; }
      const cost = 2000 * (st.powerLv + 1);
      if (getRealCongDuc(md) < cost) { st.lastLog = `Cần ${cost.toLocaleString()} Công Đức.`; return "khong_tick"; }
      addRealCongDuc(md, -cost);
      st.powerLv += 1;
      st.lastLog = `Cường hóa Dị Hỏa lên Cấp ${st.powerLv}/${DI_HOA_MAX_POWER_LV}!`;
      return "khong_tick";
    }
    if (op === "fuse") {
      const targetId = String(arg?.itemId || "");
      if (!targetId || targetId === nv.fire.id) { st.lastLog = "Chọn 1 Dị Hỏa khác trong túi để dung hợp."; return "khong_tick"; }
      const locked = nv.khoaDo || nv.lockedItems || {};
      if (locked[targetId]) { st.lastLog = "Dị Hỏa này đang bị khóa."; return "khong_tick"; }
      if (!(nv.tuiDo?.[targetId] > 0)) { st.lastLog = "Không có Dị Hỏa này trong túi."; return "khong_tick"; }
      const it = env.content?.items?.get(targetId);
      if (!it || (it.loai !== "di_hoa" && !targetId.includes("di_hoa") && !targetId.includes("hoa"))) {
        st.lastLog = "Vật phẩm dung hợp phải là Dị Hỏa.";
        return "khong_tick";
      }
      nv.tuiDo[targetId] -= 1;
      if (nv.tuiDo[targetId] <= 0) delete nv.tuiDo[targetId];
      st.fusedId = targetId;
      st.fusedName = it.ten || targetId;
      st.fusedStats = extractBaseItemStats(it);
      st.lastLog = `Dung hợp thành công [${st.fusedName}] vào Dị Hỏa! (Kế thừa thuộc tính gốc, bỏ bộ/ẩn)`;
      return "khong_tick";
    }
    if (op === "element") {
      const elId = String(arg?.elId || "");
      const def = DI_HOA_ELEMENTS.find((d) => d.id === elId);
      if (!def) return "khong_tick";
      if (st.elements.includes(elId)) { st.lastLog = `Đã mở khóa ${def.name}.`; return "khong_tick"; }
      if (getRealCongDuc(md) < def.costCd) { st.lastLog = `Cần ${def.costCd.toLocaleString()} Công Đức.`; return "khong_tick"; }
      const mats = findElementMaterialsInBag(nv, env.content);
      const chosenMatId = String(arg?.matId || "");
      const mat = (chosenMatId ? mats.find((m) => m.id === chosenMatId) : null) || mats[0];
      if (!mat) { st.lastLog = "Cần 1 Yêu Đan hoặc Dược Liệu Phẩm ≥ 4 để Dưỡng Linh."; return "khong_tick"; }
      nv.tuiDo[mat.id] -= 1;
      if (nv.tuiDo[mat.id] <= 0) delete nv.tuiDo[mat.id];
      addRealCongDuc(md, -def.costCd);
      st.elements.push(elId);
      st.lastLog = `Dưỡng Linh thành công! Đã mở khóa ${def.icon} ${def.name} (${def.desc}) [-1× ${mat.name}, -${def.costCd.toLocaleString()} CĐ]`;
      return "khong_tick";
    }
    return "khong_tick";
  });

  // Action 4: Khắc & Nâng Cấp Đạo Văn
  modApi.addAction("ee_dao_van_engrave", (env, arg) => {
    const run = env?.run, nv = run?.nhanVat;
    if (!nv || run.tran) return "khong_tick";
    const md = getMd(run);
    const dv = ensureDaoVanState(md);
    const itemId = String(arg?.itemId || "");
    const slotIdx = Math.max(0, Math.min(2, Math.floor(Number(arg?.slotIdx || 0))));
    const op = String(arg?.op || "engrave");
    const ntTier = Number(md.ntTp?.[itemId] || 0);
    const cap = getDaoVanSlotCap(ntTier);
    if (cap <= 0) { md.daoVanMsg = "Vật phẩm cần đạt bậc Nghịch Thiên B/A/EX."; return "khong_tick"; }
    if (slotIdx >= cap) { md.daoVanMsg = `Bậc ${NT_TIER_LABELS[ntTier]} chỉ mở tối đa ${cap} slot.`; return "khong_tick"; }
    if (!Array.isArray(dv[itemId])) dv[itemId] = [];
    while (dv[itemId].length <= slotIdx) dv[itemId].push(null);

    if (op === "upgrade") {
      const cur = dv[itemId][slotIdx];
      if (!cur || !cur.id) { md.daoVanMsg = "Slot trống, hãy khắc Đạo Văn trước."; return "khong_tick"; }
      const curLv = Math.max(1, Number(cur.lv || 1));
      if (curLv >= DAO_VAN_MAX_LV) { md.daoVanMsg = `Đã đạt bậc tối đa (${DAO_VAN_MAX_LV}).`; return "khong_tick"; }
      const nextLv = curLv + 1;
      const req = getDaoVanUpgradeCost(nextLv);
      if (getRealCongDuc(md) < req.cd) { md.daoVanMsg = `Cần ${req.cd.toLocaleString()} Công Đức.`; return "khong_tick"; }
      const mats = findRareNtMaterialsInBag(nv, env.content);
      const chosenMatId = String(arg?.matId || "");
      const mat = (chosenMatId ? mats.find((m) => m.id === chosenMatId && m.count >= req.matCount) : null)
        || mats.find((m) => m.count >= req.matCount);
      if (!mat) { md.daoVanMsg = `Cần ${req.matCount}× nguyên liệu Nghịch Thiên hiếm.`; return "khong_tick"; }
      nv.tuiDo[mat.id] = Math.max(0, Number(nv.tuiDo[mat.id]) - req.matCount);
      if (nv.tuiDo[mat.id] === 0) delete nv.tuiDo[mat.id];
      addRealCongDuc(md, -req.cd);
      cur.lv = nextLv;
      const rDef = DAO_VAN_POOL.find((d) => d.id === cur.id);
      md.daoVanMsg = `Đã nâng ${rDef?.name || cur.id} lên Bậc ${nextLv}/${DAO_VAN_MAX_LV}!`;
      return "khong_tick";
    }

    const runeId = String(arg?.runeId || "sat_phat");
    if (dv[itemId].some((r, i) => i !== slotIdx && r && r.id === runeId)) {
      md.daoVanMsg = "Không thể khảm 2 Đạo Văn giống nhau trên cùng trang bị!";
      return "khong_tick";
    }
    if (getRealCongDuc(md) < DAO_VAN_ENGRAVE_CD) {
      md.daoVanMsg = `Cần ${DAO_VAN_ENGRAVE_CD.toLocaleString()} Công Đức.`;
      return "khong_tick";
    }
    addRealCongDuc(md, -DAO_VAN_ENGRAVE_CD);
    dv[itemId][slotIdx] = { id: runeId, lv: 1 };
    const rDef = DAO_VAN_POOL.find((d) => d.id === runeId);
    md.daoVanMsg = `Đã khắc ${rDef ? rDef.name : runeId} (Bậc 1/${DAO_VAN_MAX_LV}) vào Slot #${slotIdx + 1}.`;
    return "khong_tick";
  });
}


// ======================== MỞ RỘNG: NGUYÊN TỐ DỊ HỎA & BẢN MỆNH PHÁP KHÍ MOD ========================
export const DI_HOA_ELEM_DEFS = [
  { key: "kim", name: "Kim", icon: "⚔️", effectTitle: "Sắc Bén Phá Giáp", effectDesc: "Đầu trận: xuyên giáp +6%/cấp · Chiêu trúng: giảm hộ thể địch." },
  { key: "moc", name: "Mộc", icon: "🌿", effectTitle: "Sinh Mệnh Tái Tạo", effectDesc: "Mỗi lượt: hồi khí huyết +1.5%/cấp · Kháng độc/hỏa độc." },
  { key: "thuy", name: "Thủy", icon: "💧", effectTitle: "Huyền Thủy Tẩm Nhuận", effectDesc: "Mỗi lượt: hồi linh lực +1.8%/cấp · Giảm sát thương Hỏa." },
  { key: "hoa", name: "Hỏa", icon: "🔥", effectTitle: "Chân Hỏa Thiêu Đốt", effectDesc: "Chiêu trúng: 85% gây Thiêu đốt · Uy lực chiêu Hỏa +6%/cấp." },
  { key: "tho", name: "Thổ", icon: "🪨", effectTitle: "Hậu Thổ Trấn Nhạc", effectDesc: "Đầu trận: hộ thuẫn +12%/cấp khí huyết tối đa · Tăng Hộ thể." },
  { key: "phong", name: "Phong", icon: "🌪️", effectTitle: "Ngự Phong Tật Hành", effectDesc: "Đầu trận: gắn Ngự phong lên bản thân · Tốc độ +4%/cấp." },
  { key: "loi", name: "Lôi", icon: "⚡", effectTitle: "Thiên Lôi Phá Tà", effectDesc: "Chiêu trúng: tỉ lệ gây choáng/tê liệt · Xuyên kháng tà." },
  { key: "bang", name: "Băng", icon: "❄️", effectTitle: "Huyền Băng Hàn Sát", effectDesc: "Chiêu trúng: giảm tốc & đóng băng địch nhẹ · +Kháng Hỏa." },
  { key: "am", name: "Ám", icon: "🌑", effectTitle: "U Minh Thực Hồn", effectDesc: "Chiêu trúng: bào mòn khí huyết/hộ thuẫn · Hút sinh lực nhẹ." },
  { key: "bang_thuy", name: "Băng · Thủy", icon: "🧊", effectTitle: "Cực Hàn Huyền Thủy", effectDesc: "Đầu trận: hộ thuẫn Băng Thủy +10%/cấp · Chiêu trúng: Hàn sát + chậm tốc." },
  { key: "hoa_moc", name: "Hỏa · Mộc", icon: "🌺", effectTitle: "Niết Bàn Sinh Hỏa", effectDesc: "Đầu trận: hồi phục + thiêu đốt phản chấn · Tịnh hóa hỏa độc." },
  { key: "hoa_tho", name: "Hỏa · Thổ", icon: "🌋", effectTitle: "Địa Viêm Dung Nham", effectDesc: "Đầu trận: hộ thuẫn dung nham +15%/cấp · Chiêu trúng: Thiêu đốt nặng." },
];

export function detectDiHoaElemKeys(item) {
  const raw = Array.isArray(item?.he) ? item.he : (item?.he ? [String(item.he)] : []);
  const set = new Set(raw.map(x => String(x).toLowerCase()));
  const out = [];
  if (set.has("bang") && set.has("thuy")) out.push("bang_thuy");
  if (set.has("hoa") && set.has("moc")) out.push("hoa_moc");
  if (set.has("hoa") && set.has("tho")) out.push("hoa_tho");
  for (const k of ["kim", "moc", "thuy", "hoa", "tho", "phong", "loi", "bang", "am"]) {
    if (set.has(k)) out.push(k);
  }
  if (!out.length) out.push("hoa");
  return [...new Set(out)];
}

export function ensureDiHoaElemExp(modData) {
  const st = ensureDiHoaUpgradeState(modData);
  if (!st.elemExp || typeof st.elemExp !== "object") st.elemExp = {};
  return st.elemExp;
}

export function feedDiHoaElementExp(tuTien, itemId) {
  const tt = tuTien || globalThis.tuTien;
  const run = (() => { try { return tt?.state?.()?.run || tt?.game?.state?.run || null; } catch { return null; } })();
  if (!run?.nhanVat?.tuiDo) return { ok: false, msg: "Chưa vào lượt chơi." };
  const nv = run.nhanVat;
  const have = Math.floor(Number(nv.tuiDo[itemId] || 0));
  if (have <= 0) return { ok: false, msg: "Không có Dị Hỏa này trong túi." };
  if (nv.fire?.id === itemId && have <= 1) return { ok: false, msg: "Không thể thôn phệ Dị Hỏa chính đang đeo." };
  const it = tt.content?.items?.get?.(itemId);
  if (!it || it.loai !== "di_hoa") return { ok: false, msg: "Vật phẩm không phải Dị Hỏa." };
  if (!run.modData) run.modData = {};
  if (!run.modData[EE_MOD_ID]) run.modData[EE_MOD_ID] = {};
  const expMap = ensureDiHoaElemExp(run.modData[EE_MOD_ID]);
  const pham = Math.max(1, Number(it.pham || 4));
  const gain = pham * 35;
  const keys = detectDiHoaElemKeys(it);
  nv.tuiDo[itemId] = have - 1;
  const gained = [];
  for (const k of keys) {
    const cur = expMap[k] || { lv: 0, exp: 0 };
    cur.exp += gain;
    while (cur.lv < 5 && cur.exp >= (cur.lv + 1) * 100) {
      cur.exp -= (cur.lv + 1) * 100;
      cur.lv++;
    }
    expMap[k] = cur;
    const def = DI_HOA_ELEM_DEFS.find(d => d.key === k);
    gained.push(`${def?.name || k} (+${gain} EXP → Lv ${cur.lv}/5)`);
  }
  return { ok: true, msg: `Đã thôn phệ ${it.ten || itemId}: ${gained.join(", ")}!` };
}

export function installNatalItemPatch() {
  try {
    const mod = globalThis.__tuTienPatch?.["core/character/natal"];
    if (!mod || !Array.isArray(mod) || mod._tdtnNatalItemPatched) return;
    const [namesStr, getters, setters] = mod;
    const names = String(namesStr || "").split(",");
    const idx = names.indexOf("natalItemError");
    const orig = idx >= 0 ? getters?.()?.[idx] : null;
    if (typeof orig === "function" && typeof setters?.[idx] === "function") {
      setters[idx](function (item) {
        if (item && item.loai === "phap_khi" && String(item.id || "").includes("thien_dao_thanh_nhan")) {
          return undefined; // Cho phép mọi pháp khí của mod tế luyện làm Bản Mệnh
        }
        return orig.call(this, item);
      });
      mod._tdtnNatalItemPatched = true;
    }
  } catch (e) {
    console.warn("[TDTN] installNatalItemPatch:", e);
  }
}
