import { getNgoaiThanHpBars } from "./hardcore_battle_engine.js";
import { NT_BOSS_SET_SKILLS, getNgoaiThanSetSkills } from "./ngoai_than_engine.js";
// aux_gear_balance_engine.js
// Hệ thống Phụ Trợ nâng cấp bằng phôi/EXP (Dụng cụ nghề, Phương tiện gộp 1 cấp, Trận bàn theo loại,
// Trữ vật dung hợp + mở kho từ xa), Cân bằng 3 mức độ khó (Soft Scaling + HP Phase Gate),
// Loại bỏ tương khắc hệ cho Ngoại Thần/Tamamo, và Đồng bộ Hóa Hình gốc 3 bậc.

import { getRealCongDuc, addRealCongDuc } from "./endgame_expansion_engine.js";
import { applyChungDaoCombatStart } from "./chung_dao_engine.js";

const MOD_ID = "thien_dao_thanh_nhan";

export const TOOL_SLOTS = [
  { key: "luyen_dan", name: "Đan Lô (Luyện Đan)", icon: "🔥", desc: "+hiệu suất & tỉ lệ phẩm cao luyện đan", perLvPct: 6 },
  { key: "che_phu", name: "Phù Bút (Chế Phù)", icon: "🖌️", desc: "+hiệu suất & uy lực phù lục", perLvPct: 6 },
  { key: "luyen_bao", name: "Đỉnh (Luyện Khí)", icon: "⚒️", desc: "+hiệu suất & phẩm chất pháp khí", perLvPct: 6 },
  { key: "tran_phap", name: "Trận Bút (Trận Pháp)", icon: "☯️", desc: "+uy lực & hiệu suất trận bàn", perLvPct: 7 },
];

export const FORMATION_BUFFS = [
  { key: "tu_linh", name: "Tụ linh", icon: "💠", baseDesc: "Bế quan & tụ linh khí", stat: "cultRate", basePct: 12, perLvPct: 5.5, color: "#2b6cb0" },
  { key: "phong_ho", name: "Phòng hộ", icon: "🛡️", baseDesc: "Giảm sát thương nhận & chống quấy rối", stat: "dmgTakenCut", basePct: 8, perLvPct: 3.5, color: "#2f855a" },
  { key: "sat", name: "Sát trận", icon: "⚔️", baseDesc: "Tăng sát thương gây ra", stat: "dmgDeal", basePct: 8, perLvPct: 4.0, color: "#c53030" },
  { key: "khon", name: "Khốn trận", icon: "🕸️", baseDesc: "Giảm sát thương & khống chế địch", stat: "enemyDmgCut", basePct: 6, perLvPct: 3.0, color: "#6b46c1" },
  { key: "me", name: "Mê trận", icon: "🌫️", baseDesc: "Giảm sát thương nhận & khó bị dòm ngó", stat: "dmgTakenCut", basePct: 7, perLvPct: 3.2, color: "#4a5568" },
  { key: "toa_linh", name: "Tỏa linh", icon: "🔒", baseDesc: "Ổn định đột phá & giảm phản phệ", stat: "breakBonus", basePct: 4, perLvPct: 2.0, color: "#975a16" },
  { key: "cau_hon", name: "Câu hồn", icon: "👻", baseDesc: "Tăng sát thương lên yêu thú & ma đạo", stat: "dmgDeal", basePct: 9, perLvPct: 3.8, color: "#553c9a" },
  { key: "huyet_te", name: "Huyết tế", icon: "🩸", baseDesc: "Tăng uy lực khi thấp máu & hút linh khí", stat: "dmgDeal", basePct: 10, perLvPct: 4.0, color: "#9b2c2c" },
  { key: "tuyet_sinh", name: "Tuyệt sinh", icon: "☠️", baseDesc: "Xuyên giáp & giảm hồi phục địch", stat: "dmgDeal", basePct: 7, perLvPct: 3.0, color: "#2d3748" },
  { key: "pha_thuan", name: "Phá thuẫn", icon: "💥", baseDesc: "Phá hộ thuẫn & xuyên phòng ngự", stat: "dmgDeal", basePct: 8, perLvPct: 3.5, color: "#dd6b20" },
  { key: "ngu_hanh", name: "Ngũ hành", icon: "🌀", baseDesc: "Tăng sát thương theo trận bàn ngũ hành", stat: "dmgDeal", basePct: 10, perLvPct: 4.4, color: "#0987a0" },
  { key: "dan_linh", name: "Dẫn linh", icon: "✨", baseDesc: "Tăng tốc độ tu luyện & hiệu ứng", stat: "cultRate", basePct: 10, perLvPct: 4.5, color: "#319795" },
  { key: "tan_linh", name: "Tán linh", icon: "💨", baseDesc: "Bào mòn linh lực & giảm đòn phép địch", stat: "enemyDmgCut", basePct: 8, perLvPct: 3.2, color: "#718096" },
  { key: "duc_linh", name: "Dục linh", icon: "🌿", baseDesc: "Tăng hiệu suất linh điền & tụ linh nhẹ", stat: "cultRate", basePct: 8, perLvPct: 4.0, color: "#38a169" },
  { key: "truyen_tong", name: "Truyền tống", icon: "🌀", baseDesc: "Giảm phí truyền tống & tăng tốc đi đường", stat: "travelBonus", basePct: 10, perLvPct: 4.0, color: "#3182ce" },
];

export const BALANCE_MODES = [
  { key: "chuan", name: "Nhẹ (Dưới chuẩn)", desc: "Tăng vừa phải chỉ số NPC & yêu thú ngoài bản đồ (+25% từ Hóa Thần+).", tag: "Dễ" },
  { key: "can_bang", name: "Cân Bằng (Chuẩn mặc định)", desc: "Mức chuẩn mới: tăng mạnh chỉ số NPC & yêu thú ngoài bản đồ (+60% đến +150% theo cảnh giới & lực Mod). Tương khắc hệ +20% (trừ Ngoại Thần & Tamamo).", tag: "Chuẩn" },
  { key: "khieu_chien", name: "Khiêu Chiến / Khổ Tu", desc: "Tăng cực mạnh NPC & yêu thú (+100% đến +240%), giới hạn 1 đòn tối đa 28% HP lên Tinh Anh/Boss, phản chấn nhẹ. Tương khắc hệ +35% (trừ Ngoại Thần & Tamamo).", tag: "Khó" },
];

export const VEHICLE_AWAKE_COSTS = {
  awakeFly: {
    ls: 80000,
    cd: 6000,
    name: "Ngự Không",
    desc: "Bay vượt địa hình núi/rừng/đầm lầy, giảm thêm 10% thời gian di chuyển.",
  },
  awakeSea: {
    ls: 60000,
    cd: 4500,
    name: "Vượt Biển",
    desc: "Cho phép tự do vượt hải vực không cần thuyền, giảm rủi ro bão biển.",
  },
};

function safeGetRun(tuTien) {
  try {
    const r = tuTien?.state?.()?.run;
    if (r) return r;
  } catch {}
  try {
    return tuTien?.game?.state?.run || null;
  } catch {
    return null;
  }
}

export function getModCongDuc(run) {
  const md = run?.modData?.[MOD_ID];
  return getRealCongDuc(md);
}

function spendLs(run, lsCost) {
  const nv = run?.nhanVat;
  if (!nv) return { ok: false, msg: "Không tìm thấy nhân vật." };
  const ls = Number(nv.linhThach || 0);
  if (ls < lsCost) return { ok: false, msg: `Thiếu Linh Thạch (cần ${lsCost.toLocaleString()}, có ${Math.floor(ls).toLocaleString()}).` };
  nv.linhThach = ls - lsCost;
  return { ok: true };
}

function spendLsAndCd(run, lsCost, cdCost) {
  const nv = run?.nhanVat;
  if (!nv) return { ok: false, msg: "Không tìm thấy nhân vật." };
  const md = run.modData[MOD_ID];
  const ls = Number(nv.linhThach || 0);
  const cd = getRealCongDuc(md);
  if (ls < lsCost) return { ok: false, msg: `Thiếu Linh Thạch (cần ${lsCost.toLocaleString()}, có ${Math.floor(ls).toLocaleString()}).` };
  if (cd < cdCost) return { ok: false, msg: `Thiếu Công Đức (cần ${cdCost.toLocaleString()}, có ${Math.floor(cd).toLocaleString()}).` };
  nv.linhThach = ls - lsCost;
  addRealCongDuc(md, -cdCost);
  return { ok: true };
}

export function ensureAuxState(run) {
  if (!run) return null;
  if (!run.modData) run.modData = {};
  if (!run.modData[MOD_ID]) run.modData[MOD_ID] = {};
  const md = run.modData[MOD_ID];
  if (!md.auxGear || typeof md.auxGear !== "object") md.auxGear = {};
  const a = md.auxGear;
  if (!a.tools || typeof a.tools !== "object") a.tools = {};
  if (!a.toolExp || typeof a.toolExp !== "object") a.toolExp = {};
  for (const t of TOOL_SLOTS) {
    if (!Number.isFinite(a.tools[t.key])) a.tools[t.key] = 0;
    if (!Number.isFinite(a.toolExp[t.key])) a.toolExp[t.key] = 0;
  }
  if (!a.storage || typeof a.storage !== "object") a.storage = { fusedIds: [], lockLv: 0 };
  if (!Array.isArray(a.storage.fusedIds)) a.storage.fusedIds = [];
  if (!Number.isFinite(a.storage.lockLv)) a.storage.lockLv = 0;
  if (!a.vehicle || typeof a.vehicle !== "object") a.vehicle = { lv: 0, exp: 0, awakeFly: false, awakeSea: false };
  // Migrate old 3-level vehicle into single unified lv
  if (!Number.isFinite(a.vehicle.lv)) {
    const oldAvg = Math.round(((a.vehicle.speedLv || 0) + (a.vehicle.rangeLv || 0) + (a.vehicle.evadeLv || 0)) / 3);
    a.vehicle.lv = Math.min(9, oldAvg);
  }
  if (!Number.isFinite(a.vehicle.exp)) a.vehicle.exp = 0;
  if (!a.formations || typeof a.formations !== "object") a.formations = {};
  if (!a.formationExp || typeof a.formationExp !== "object") a.formationExp = {};
  for (const f of FORMATION_BUFFS) {
    if (!Number.isFinite(a.formations[f.key])) a.formations[f.key] = 0;
    if (!Number.isFinite(a.formationExp[f.key])) a.formationExp[f.key] = 0;
  }
  if (!md.balanceMode || !BALANCE_MODES.some(m => m.key === md.balanceMode)) {
    md.balanceMode = "chuan";
  }
  return a;
}

export function getBalanceMode(run) {
  const md = run?.modData?.[MOD_ID];
  return (md?.balanceMode && BALANCE_MODES.some(m => m.key === md.balanceMode)) ? md.balanceMode : "can_bang";
}

export function setBalanceMode(tuTien, mode) {
  const run = safeGetRun(tuTien);
  if (!run || !BALANCE_MODES.some(m => m.key === mode)) return { ok: false, msg: "Chế độ không hợp lệ." };
  ensureAuxState(run);
  run.modData[MOD_ID].balanceMode = mode;
  return { ok: true, mode, msg: `Đã chuyển cân bằng sang: ${BALANCE_MODES.find(m => m.key === mode).name}` };
}

function getItemExpValue(item) {
  const pham = Math.max(1, Number(item?.pham || 1));
  return pham * 30;
}

function expNeedForLevel(lv, base = 80) {
  return Math.round(base * (lv + 1));
}

// --- 1. Trữ Vật: Dung hợp trữ vật khác (cộng thẳng ô túi, không trùng) + Mở nhanh kho động phủ ---
export function getStorageBonusSlotsOfItem(item) {
  if (!item) return 0;
  if (Number.isFinite(item.tru_vat) && item.tru_vat > 0) return Math.floor(item.tru_vat);
  if (Number.isFinite(item.tru_vat?.o) && item.tru_vat.o > 0) return Math.floor(item.tru_vat.o);
  if (Number.isFinite(item.tui) && item.tui > 0) return Math.floor(item.tui);
  if (Number.isFinite(item.so_o) && item.so_o > 0) return Math.floor(item.so_o);
  if (Number.isFinite(item.o_tui) && item.o_tui > 0) return Math.floor(item.o_tui);
  const pham = Math.max(1, Number(item.pham || 1));
  return pham * 3 + 3;
}

export function syncFusedStorageSlots(tuTien, run) {
  if (!run?.nhanVat) return 0;
  const a = ensureAuxState(run);
  const nv = run.nhanVat;
  let want = 0;
  for (const fid of a.storage.fusedIds) {
    const it = tuTien?.content?.items?.get?.(fid);
    want += getStorageBonusSlotsOfItem(it);
  }
  const applied = Math.max(0, Number(a.storage.appliedSlots || 0));
  if (want > applied) {
    nv.oTuiThem = Math.max(0, Number(nv.oTuiThem || 0)) + (want - applied);
    a.storage.appliedSlots = want;
  }
  return want;
}

export function listFusableStorageItems(tuTien, run) {
  const nv = run?.nhanVat;
  if (!nv?.tuiDo) return [];
  const a = ensureAuxState(run);
  const eqId = typeof nv.trangBi?.tru_vat === "string" ? nv.trangBi.tru_vat : nv.trangBi?.tru_vat?.id;
  const fused = new Set(a.storage.fusedIds);
  const out = [];
  for (const [id, cnt] of Object.entries(nv.tuiDo)) {
    if (!cnt || cnt <= 0) continue;
    const it = tuTien?.content?.items?.get?.(id);
    if (!it || it.loai !== "tru_vat") continue;
    if (id === eqId && cnt <= 1) continue; // Không nuốt trữ vật đang đeo cuối cùng
    out.push({ id, item: it, count: cnt, bonusSlots: getStorageBonusSlotsOfItem(it), alreadyFused: fused.has(id) });
  }
  return out;
}

export function fuseStorageItem(tuTien, itemId) {
  const run = safeGetRun(tuTien);
  if (!run?.nhanVat?.tuiDo) return { ok: false, msg: "Chưa vào lượt chơi." };
  const a = ensureAuxState(run);
  if (a.storage.fusedIds.includes(itemId)) {
    return { ok: false, msg: "Trữ vật này đã được dung hợp rồi, không thể dung hợp trùng." };
  }
  const nv = run.nhanVat;
  const cnt = Math.floor(Number(nv.tuiDo[itemId] || 0));
  const it = tuTien?.content?.items?.get?.(itemId);
  if (!it || it.loai !== "tru_vat" || cnt <= 0) return { ok: false, msg: "Không có trữ vật hợp lệ trong túi." };
  const eqId = typeof nv.trangBi?.tru_vat === "string" ? nv.trangBi.tru_vat : nv.trangBi?.tru_vat?.id;
  if (itemId === eqId && cnt <= 1) return { ok: false, msg: "Không thể dung hợp trữ vật đang đeo duy nhất." };
  const costLs = Math.max(1, Number(it.pham || 1)) * 5000;
  const sp = spendLs(run, costLs);
  if (!sp.ok) return sp;
  const bonus = getStorageBonusSlotsOfItem(it);
  nv.tuiDo[itemId] = cnt - 1;
  a.storage.fusedIds.push(itemId);
  nv.oTuiThem = Math.max(0, Number(nv.oTuiThem || 0)) + bonus;
  a.storage.appliedSlots = Math.max(0, Number(a.storage.appliedSlots || 0)) + bonus;
  return { ok: true, msg: `Đã dung hợp ${it.ten || itemId}: cộng thẳng +${bonus} ô vào túi đồ!` };
}

export function upgradeStorageLock(tuTien) {
  const run = safeGetRun(tuTien);
  if (!run) return { ok: false, msg: "Chưa vào lượt chơi." };
  const a = ensureAuxState(run);
  const cur = a.storage.lockLv || 0;
  if (cur >= 6) return { ok: false, msg: "Khóa bảo toàn đã đạt tối đa Lv 6." };
  const sp = spendLs(run, Math.round(6000 * Math.pow(1.6, cur)));
  if (!sp.ok) return sp;
  a.storage.lockLv = cur + 1;
  return { ok: true, msg: `Đã nâng Khóa Bảo Toàn Trữ Vật lên Lv ${cur + 1} (giảm mất đồ/trộm -${Math.min(80, (cur + 1) * 12)}%).` };
}

export function getPlayerCavesForStash(run) {
  const out = [];
  if (!run?.noiChon) return out;
  for (const [locId, noi] of Object.entries(run.noiChon)) {
    if (noi && (noi.chuNhan === "nguoi_choi" || noi.dongPhu)) {
      const stash = noi.dongPhu?.kho || noi.kho || noi.stash || noi.storage || {};
      const itemCount = Object.values(stash).reduce((s, v) => s + (Number(v) > 0 ? 1 : 0), 0);
      out.push({ locId, name: noi.dongPhu?.ten || noi.ten || locId, itemCount, noi, kho: stash });
    }
  }
  return out;
}

export function transferItemRemoteCave(tuTien, locId, itemId, toCave = false) {
  const run = safeGetRun(tuTien);
  if (!run?.noiChon?.[locId] || !run?.nhanVat?.tuiDo) return { ok: false, msg: "Không tìm thấy động phủ." };
  const noi = run.noiChon[locId];
  if (!noi.dongPhu || typeof noi.dongPhu !== "object") noi.dongPhu = { kho: {} };
  if (!noi.dongPhu.kho || typeof noi.dongPhu.kho !== "object") noi.dongPhu.kho = {};
  const kho = noi.dongPhu.kho;
  const nv = run.nhanVat;
  const it = tuTien?.content?.items?.get?.(itemId);
  if (toCave) {
    const have = Math.floor(Number(nv.tuiDo[itemId] || 0));
    if (have <= 0) return { ok: false, msg: "Không có vật phẩm trong túi." };
    nv.tuiDo[itemId] = have - 1;
    kho[itemId] = Math.floor(Number(kho[itemId] || 0)) + 1;
    return { ok: true, msg: `Đã cất 1 ${it?.ten || itemId} vào kho ${noi.dongPhu?.ten || noi.ten || locId}.` };
  }
  const have = Math.floor(Number(kho[itemId] || 0));
  if (have <= 0) return { ok: false, msg: "Không có vật phẩm trong kho." };
  kho[itemId] = have - 1;
  if (kho[itemId] <= 0) delete kho[itemId];
  nv.tuiDo[itemId] = Math.floor(Number(nv.tuiDo[itemId] || 0)) + 1;
  return { ok: true, msg: `Đã lấy 1 ${it?.ten || itemId} từ kho ${noi.dongPhu?.ten || noi.ten || locId}.` };
}

// --- 2. Dụng Cụ Nghề: Tế luyện phôi cùng loại để lên EXP (CHỈ Linh Thạch) ---
export function listToolFodderItems(tuTien, run, slotKey) {
  const nv = run?.nhanVat;
  if (!nv?.tuiDo) return [];
  const eq = typeof nv.trangBi?.[slotKey] === "string" ? nv.trangBi[slotKey] : nv.trangBi?.[slotKey]?.id;
  const out = [];
  for (const [id, cnt] of Object.entries(nv.tuiDo)) {
    if (!cnt || cnt <= 0) continue;
    const it = tuTien?.content?.items?.get?.(id);
    if (!it) continue;
    if (["dan_duoc", "phu_luc", "linh_duoc", "nguyen_lieu", "yeu_tai", "phap_khi", "cong_phap", "di_hoa", "tran_ban", "don_phuong", "dac_san"].includes(it.loai)) continue;
    const isTool = it.loai === "dung_cu" || it.loai === slotKey || it.dung_cu === slotKey || it.nghe === slotKey;
    if (!isTool) continue;
    const matchLoai = it.loai === slotKey || it.nghe === slotKey || it.dung_cu === slotKey ||
      (slotKey === "luyen_dan" && /dan_lo|luyen_dan/i.test(id)) ||
      (slotKey === "che_phu" && /phu_but|che_phu/i.test(id)) ||
      (slotKey === "luyen_bao" && /dinh_luyen|luyen_bao|luyen_khi/i.test(id)) ||
      (slotKey === "tran_phap" && /tran_but|tran_phap/i.test(id));
    if (!matchLoai) continue;
    if (id === eq && cnt <= 1) continue;
    out.push({ id, item: it, count: cnt, exp: getItemExpValue(it), lsCost: Math.max(1, Number(it.pham || 1)) * 2000 });
  }
  return out;
}

export function feedToolItem(tuTien, slotKey, itemId) {
  const run = safeGetRun(tuTien);
  if (!run?.nhanVat?.tuiDo) return { ok: false, msg: "Chưa vào lượt chơi." };
  const a = ensureAuxState(run);
  const curLv = a.tools[slotKey] || 0;
  if (curLv >= 9) return { ok: false, msg: "Dụng cụ đã đạt cấp tối đa Lv 9." };
  const list = listToolFodderItems(tuTien, run, slotKey);
  const pick = list.find(x => x.id === itemId);
  if (!pick) return { ok: false, msg: "Không có dụng cụ phù hợp trong túi." };
  const sp = spendLs(run, pick.lsCost);
  if (!sp.ok) return sp;
  run.nhanVat.tuiDo[itemId] -= 1;
  a.toolExp[slotKey] = (a.toolExp[slotKey] || 0) + pick.exp;
  while (a.tools[slotKey] < 9 && a.toolExp[slotKey] >= expNeedForLevel(a.tools[slotKey], 80)) {
    a.toolExp[slotKey] -= expNeedForLevel(a.tools[slotKey], 80);
    a.tools[slotKey]++;
  }
  return { ok: true, msg: `Đã tế luyện ${pick.item.ten || itemId}: +${pick.exp} EXP → Lv ${a.tools[slotKey]}/9!` };
}

// --- 3. Phương Tiện: Gộp 1 cấp duy nhất (EXP bằng phôi phương tiện, CHỈ LT) + Thân pháp <= 30% ---
export function getVehicleSpeedPct(lv) {
  return Math.min(27, Math.max(0, Number(lv || 0)) * 3); // Max Lv 9 = +27% (<= 30%)
}

export function listVehicleFodderItems(tuTien, run) {
  const nv = run?.nhanVat;
  if (!nv?.tuiDo) return [];
  const eq = typeof nv.trangBi?.di_lai === "string" ? nv.trangBi.di_lai : nv.trangBi?.di_lai?.id;
  const out = [];
  for (const [id, cnt] of Object.entries(nv.tuiDo)) {
    if (!cnt || cnt <= 0) continue;
    const it = tuTien?.content?.items?.get?.(id);
    if (!it || (it.loai !== "di_lai" && it.loai !== "phuong_tien")) continue;
    if (id === eq && cnt <= 1) continue;
    out.push({ id, item: it, count: cnt, exp: getItemExpValue(it), lsCost: Math.max(1, Number(it.pham || 1)) * 2500 });
  }
  return out;
}

export function feedVehicleItem(tuTien, itemId) {
  const run = safeGetRun(tuTien);
  if (!run?.nhanVat?.tuiDo) return { ok: false, msg: "Chưa vào lượt chơi." };
  const a = ensureAuxState(run);
  if (a.vehicle.lv >= 9) return { ok: false, msg: "Phương tiện đã đạt tối đa Lv 9." };
  const pick = listVehicleFodderItems(tuTien, run).find(x => x.id === itemId);
  if (!pick) return { ok: false, msg: "Không có phương tiện phù hợp trong túi." };
  const sp = spendLs(run, pick.lsCost);
  if (!sp.ok) return sp;
  run.nhanVat.tuiDo[itemId] -= 1;
  a.vehicle.exp = (a.vehicle.exp || 0) + pick.exp;
  while (a.vehicle.lv < 9 && a.vehicle.exp >= expNeedForLevel(a.vehicle.lv, 90)) {
    a.vehicle.exp -= expNeedForLevel(a.vehicle.lv, 90);
    a.vehicle.lv++;
  }
  return { ok: true, msg: `Đã dung luyện ${pick.item.ten || itemId}: +${pick.exp} EXP → Lv ${a.vehicle.lv}/9 (Thân pháp +${getVehicleSpeedPct(a.vehicle.lv)}%)!` };
}

export function awakeVehicleTrait(tuTien, kind) {
  const run = safeGetRun(tuTien);
  if (!run) return { ok: false, msg: "Chưa vào lượt chơi." };
  const a = ensureAuxState(run);
  const c = VEHICLE_AWAKE_COSTS[kind];
  if (!c) return { ok: false, msg: "Đặc tính không hợp lệ." };
  if (a.vehicle[kind]) return { ok: false, msg: "Đã thức tỉnh đặc tính này rồi." };
  const sp = spendLsAndCd(run, c.ls, c.cd);
  if (!sp.ok) return sp;
  a.vehicle[kind] = true;
  return { ok: true, msg: `Đã thức tỉnh ${kind === "awakeFly" ? "Ngự Không" : "Vượt Biển"}!` };
}

// --- 4. Trận Bàn: Nâng level bằng item cùng loại kieu (CHỈ Linh Thạch) ---
export function listFormationFodderItems(tuTien, run, formKey) {
  const nv = run?.nhanVat;
  if (!nv?.tuiDo) return [];
  const eq = typeof nv.trangBi?.tran_phap === "string" ? nv.trangBi.tran_phap : nv.trangBi?.tran_phap?.id;
  const out = [];
  for (const [id, cnt] of Object.entries(nv.tuiDo)) {
    if (!cnt || cnt <= 0) continue;
    const it = tuTien?.content?.items?.get?.(id);
    if (!it || it.loai !== "tran_ban" || it.tran_phap?.kieu !== formKey) continue;
    if (id === eq && cnt <= 1) continue;
    out.push({ id, item: it, count: cnt, exp: getItemExpValue(it), lsCost: Math.max(1, Number(it.pham || 1)) * 3000 });
  }
  return out;
}

export function feedFormationItem(tuTien, formKey, itemId) {
  const run = safeGetRun(tuTien);
  if (!run?.nhanVat?.tuiDo) return { ok: false, msg: "Chưa vào lượt chơi." };
  const a = ensureAuxState(run);
  const curLv = a.formations[formKey] || 0;
  if (curLv >= 5) return { ok: false, msg: "Trận đồ đã đạt tối đa Lv 5." };
  const pick = listFormationFodderItems(tuTien, run, formKey).find(x => x.id === itemId);
  if (!pick) return { ok: false, msg: "Không có trận bàn cùng loại trong túi." };
  const sp = spendLs(run, pick.lsCost);
  if (!sp.ok) return sp;
  run.nhanVat.tuiDo[itemId] -= 1;
  a.formationExp[formKey] = (a.formationExp[formKey] || 0) + pick.exp;
  while (a.formations[formKey] < 5 && a.formationExp[formKey] >= expNeedForLevel(a.formations[formKey], 100)) {
    a.formationExp[formKey] -= expNeedForLevel(a.formations[formKey], 100);
    a.formations[formKey]++;
  }
  return { ok: true, msg: `Đã tế luyện ${pick.item.ten || itemId}: +${pick.exp} EXP → Lv ${a.formations[formKey]}/5!` };
}

// --- Active placed formations at player's current location ---
export function getActiveFormationKindsAtPlayer(tuTien, run) {
  const kinds = new Set();
  if (!run) return kinds;
  try {
    const loc = run.viTri || run.nhanVat?.viTri;
    const noi = loc && run.noiChon?.[loc];
    const items = tuTien?.content?.items;
    const collect = (arr) => {
      if (!Array.isArray(arr)) return;
      for (const id of arr) {
        const it = items?.get?.(typeof id === "string" ? id : id?.id);
        const k = it?.tran_phap?.kieu;
        if (k) kinds.add(k);
      }
    };
    if (noi?.formations) collect(noi.formations);
    if (run.retreatFormation?.item && (!run.retreatFormation.slot || run.retreatFormation.slot === loc)) {
      collect([run.retreatFormation.item]);
    }
    const eqTb = run.nhanVat?.trangBi?.tran_phap;
    if (eqTb && kinds.size === 0) {
      const it = items?.get?.(typeof eqTb === "string" ? eqTb : eqTb?.id);
      if (it?.tran_phap?.kieu) kinds.add(it.tran_phap.kieu);
    }
  } catch {}
  return kinds;
}

const _fbBonusCache = new WeakMap();
export function computeActiveFormationBonuses(tuTien, run) {
  if (!run || typeof run !== "object") return { cultRate: 0, dmgDeal: 0, dmgTakenCut: 0, enemyDmgCut: 0, breakBonus: 0, travelBonus: 0, activeList: [] };
  const _now = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
  const _hit = _fbBonusCache.get(run);
  if (_hit && (_now - _hit.ts) < 300) return _hit.val;
  const _val = (() => {
  const out = { cultRate: 0, dmgDeal: 0, dmgTakenCut: 0, enemyDmgCut: 0, breakBonus: 0, travelBonus: 0, activeList: [] };
  if (!run) return out;
  const a = ensureAuxState(run);
  const active = getActiveFormationKindsAtPlayer(tuTien, run);
  const toolBonus = 1 + (a.tools.tran_phap || 0) * 0.07;
  for (const def of FORMATION_BUFFS) {
    if (!active.has(def.key)) continue;
    const lv = a.formations[def.key] || 0;
    const val = (def.basePct + lv * def.perLvPct) * toolBonus;
    out[def.stat] = (out[def.stat] || 0) + val;
    out.activeList.push({ key: def.key, name: def.name, icon: def.icon, lv, val: Math.round(val * 10) / 10, stat: def.stat });
  }
  out.dmgTakenCut = Math.min(55, out.dmgTakenCut);
  out.enemyDmgCut = Math.min(45, out.enemyDmgCut);
  return out;
})();
  _fbBonusCache.set(run, { ts: _now, val: _val });
  return _val;
}

// --- Player Mod Power Score for Soft Scaling ---
const _modPowerCache = new WeakMap();
export function calcPlayerModPower(run) {
  if (!run || typeof run !== "object") return 0;
  const _now = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
  const _hit = _modPowerCache.get(run);
  if (_hit && (_now - _hit.ts) < 300) return _hit.val;
  const _val = (() => {
  if (!run) return 0;
  const md = run?.modData?.[MOD_ID];
  if (!md) return 0;
  let score = 0;
  try {
    if (md.ch && typeof md.ch === "object") {
      for (const v of Object.values(md.ch)) score += Math.max(0, Number(v) || 0) * 0.6;
    }
    if (md.tp && typeof md.tp === "object") {
      for (const v of Object.values(md.tp)) score += Math.max(0, Number(v) || 0) * 4.5;
    }
    if (md.daoVan?.slots && typeof md.daoVan.slots === "object") {
      for (const v of Object.values(md.daoVan.slots)) score += Math.max(0, Number(v?.lv || v) || 0) * 2.5;
    }
    if (md.natalUpgrade) {
      score += Math.max(0, Number(md.natalUpgrade.resonanceLv || 0)) * 3.0;
      if (md.natalUpgrade.form) score += 8;
      if (md.natalUpgrade.fusedId) score += 10;
    }
    if (md.diHoaUpgrade) {
      score += Math.max(0, Number(md.diHoaUpgrade.powerLv || 0)) * 3.0;
      if (md.diHoaUpgrade.fusedId) score += 8;
    }
    if (md.auxGear?.tools) {
      for (const v of Object.values(md.auxGear.tools)) score += Math.max(0, Number(v) || 0) * 0.8;
    }
    if (md.auxGear?.formations) {
      for (const v of Object.values(md.auxGear.formations)) score += Math.max(0, Number(v) || 0) * 1.0;
    }
  } catch {}
  return Math.round(score);
})();
  _modPowerCache.set(run, { ts: _now, val: _val });
  return _val;
}

const NT_NAME_RE = /ngọc tảo|tamamo|cao dương|quang cơ|ám cơ|thú vương|kim diện|thiên chiếu|amaterasu|ngoại thần|koyanskaya/i;
const NT_ID_RE = /thien_dao_thanh_nhan_(nt_|nts_|pet_)/i;
const NT_TRAIT_RE = /ngoai_than|tamamo/i;
const NT_TC_RE = /ngoai_than|tamamo_duoi_/i;

export function isOutergodOrTamamoUnit(unit, run) {
  if (!unit) return false;
  try {
    const id = String(unit.id || unit.ma || unit.templateId || unit.enemyId || "");
    if (id && NT_ID_RE.test(id)) return true;
    if (NT_NAME_RE.test(String(unit.ten || unit.name || ""))) return true;
    if (Array.isArray(unit.traits) && unit.traits.some(t => NT_TRAIT_RE.test(String(t)))) return true;
    if (run?.nhanVat && (id === "ta" || unit.isPlayer || unit.ten === run.nhanVat.ten)) {
      const nv = run.nhanVat;
      if (NT_NAME_RE.test(String(nv.ten || ""))) return true;
      const tc = Array.isArray(nv.theChat) ? nv.theChat : (nv.theChat ? [nv.theChat] : []);
      if (tc.some(x => NT_TC_RE.test(String(x)))) return true;
      const md = run?.modData?.[MOD_ID];
      if (md?.tamamo?.active || md?.ngoaiThan?.active) return true;
    }
  } catch {}
  return false;
}

// --- Patch core/combat/damage ---
let _combatPatched = false;
let _currentTuTien = null;
let _skipElementalFlag = false;
let _elementalAmp = 1.0;

function installCombatElementPatch() {
  if (_combatPatched) return;
  try {
    const mod = globalThis.__tuTienPatch?.["core/combat/damage"];
    if (!mod || !Array.isArray(mod)) return;
    if (mod._tdtnAuxPatched) { _combatPatched = true; return; }
    const [namesStr, getters, setters] = mod;
    const names = String(namesStr || "").split(",");
    const idxHe = names.indexOf("heSoHe");
    const idxSat = names.indexOf("satThuong");
    if (idxHe < 0 || idxSat < 0) return;
    const vals = getters?.();
    const origHe = vals?.[idxHe];
    const origSat = vals?.[idxSat];
    if (typeof origHe !== "function" || typeof origSat !== "function") return;

    const patchedHe = function (attackEls, targetUnit) {
      if (_skipElementalFlag) return 1;
      const run = safeGetRun(_currentTuTien);
      if (isOutergodOrTamamoUnit(targetUnit, run)) return 1;
      const base = origHe.call(this, attackEls, targetUnit);
      if (_elementalAmp !== 1 && Number.isFinite(base) && base !== 1) {
        return Math.max(0.45, Math.min(2.2, 1 + (base - 1) * _elementalAmp));
      }
      return base;
    };

    const patchedSat = function (combat, attacker, target, ...rest) {
      const run = safeGetRun(_currentTuTien);
      const isNT = isOutergodOrTamamoUnit(attacker, run) || isOutergodOrTamamoUnit(target, run);
      const mode = getBalanceMode(run);
      const prevSkip = _skipElementalFlag;
      const prevAmp = _elementalAmp;
      _skipElementalFlag = isNT;
      _elementalAmp = isNT ? 1 : (mode === "khieu_chien" ? 1.35 : (mode === "can_bang" ? 1.2 : 1.0));
      try {
        const res = origSat.call(this, combat, attacker, target, ...rest);
        // v1.1.0: Thực thi Break Bar thật — chặn chết khi còn thanh máu, hồi đầy khí huyết & ghi nhật ký trận
        if (target && Number.isFinite(target._tdBarLeft) && target._tdBarLeft > 1 && Number.isFinite(target.khiHuyet) && target.khiHuyet > 0) {
          const dmgVal = typeof res === "number"
            ? res
            : (res && typeof res === "object" ? Number(res.dmg ?? res.satThuong ?? res.sat ?? res.final ?? 0) : 0);
          if (Number.isFinite(dmgVal) && dmgVal >= target.khiHuyet) {
            target._tdBarLeft -= 1;
            const maxHp = Math.max(1, Number(target.khiHuyetToiDa || target.khiHuyet));
            target.khiHuyet = maxHp;
            if (combat && combat.hp && target.ma && Array.isArray(combat.hp[target.ma])) {
              combat.hp[target.ma][0] = maxHp;
            }
            if (Array.isArray(target.hieuUng)) {
              target.hieuUng = target.hieuUng.filter((h) => !(h && (h.xau || h.debuff)));
            }
            if (Array.isArray(target.debuffs)) target.debuffs = [];
            const msg = `⚔️ [${target.ten || target.id}] VỠ THANH MÁU! (Còn ${target._tdBarLeft}/${target._tdNtBars || target._tdBarLeft + 1} thanh) — Hồi đầy khí huyết, giải trừ bất lợi!`;
            if (combat && Array.isArray(combat.nhatKy)) combat.nhatKy.push(msg);
            if (typeof res === "number") return 0;
            if (res && typeof res === "object") {
              const out = { ...res };
              if (typeof out.dmg === "number") out.dmg = 0;
              if (typeof out.satThuong === "number") out.satThuong = 0;
              if (typeof out.sat === "number") out.sat = 0;
              if (typeof out.final === "number") out.final = 0;
              return out;
            }
            return 0;
          }
        }
        return res;
      } finally {
        _skipElementalFlag = prevSkip;
        _elementalAmp = prevAmp;
      }
    };

    if (typeof setters?.[idxHe] === "function") setters[idxHe](patchedHe);
    if (typeof setters?.[idxSat] === "function") setters[idxSat](patchedSat);
    mod._tdtnAuxPatched = true;
    _combatPatched = true;
  } catch (e) {
    console.warn("[TDTN aux_gear] patch core/combat/damage:", e);
  }
}

// --- Native Hóa Hình Integration ---
export const HOA_HINH_DAN_ID = "item.thien_dao_thanh_nhan_hoa_hinh_dan";

export const HOA_HINH_TIERS = [
  { tier: 1, name: "Nhân Dạng Hóa Hình", reqRealm: 3, dan: 1, lt: 2000, famBonus: 20, ownerBonus: 10, desc: "Đồng bộ cờ transformed gốc: mở chân dung nhân dạng, mang đan phù & +1 khiếu chiêu." },
  { tier: 2, name: "Chân Linh Hóa Đạo", reqRealm: 5, dan: 2, lt: 18000, famBonus: 35, ownerBonus: 16, desc: "Cường hóa căn cơ Linh Thú/Yêu Linh sau Hóa Hình (yêu cầu Hóa Thần+)." },
  { tier: 3, name: "Thánh Linh Thông Thiên", reqRealm: 8, dan: 4, lt: 60000, famBonus: 55, ownerBonus: 24, desc: "Đỉnh cao Hóa Hình Tiên Đạo, cộng hưởng mạnh với Huyết Mạch (yêu cầu Địa Tiên+)." },
];

export function getPlayerHoaHinhDan(run) {
  return Math.max(0, Math.floor(Number(run?.nhanVat?.tuiDo?.[HOA_HINH_DAN_ID] || 0)));
}

function getAllPlayerFamiliars(run) {
  const nv = run?.nhanVat;
  if (!nv) return [];
  if (Array.isArray(nv.nguLinh)) return nv.nguLinh;
  if (Array.isArray(nv.familiars)) return nv.familiars;
  if (Array.isArray(nv.linhThu)) return nv.linhThu;
  return [];
}

export function syncLegacyHoaHinh(run) {
  if (!run) return 0;
  const legacyPets = run?.modData?.[MOD_ID]?.hoaHinh?.pets;
  if (!legacyPets || typeof legacyPets !== "object") return 0;
  let synced = 0;
  for (const pet of getAllPlayerFamiliars(run)) {
    if (!pet || !pet.id) continue;
    const lp = legacyPets[pet.id];
    if (lp && !pet.transformed) {
      pet.transformed = true;
      if (!Number.isFinite(pet.tdtnHhTier)) pet.tdtnHhTier = Math.max(1, Number(lp.tier || 1));
      synced++;
    } else if (pet.transformed && !Number.isFinite(pet.tdtnHhTier)) {
      pet.tdtnHhTier = 1;
    }
  }
  return synced;
}

export function promotePetHoaHinhTier(tuTien, petId) {
  const run = safeGetRun(tuTien);
  if (!run) return { ok: false, msg: "Chưa vào lượt chơi." };
  const nv = run.nhanVat;
  const pet = getAllPlayerFamiliars(run).find(p => p && p.id === petId);
  if (!pet) return { ok: false, msg: "Không tìm thấy Ngự Linh." };
  syncLegacyHoaHinh(run);
  const curTier = pet.transformed ? Math.max(1, Number(pet.tdtnHhTier || 1)) : 0;
  if (curTier >= 3) return { ok: false, msg: `${pet.ten || "Ngự Linh"} đã đạt Hóa Hình tối đa (Bậc 3).` };
  const next = HOA_HINH_TIERS[curTier];
  const realm = Number(pet.realm ?? pet.canhGioi ?? 0);
  if (curTier > 0 && realm < next.reqRealm) {
    return { ok: false, msg: `Cần Ngự Linh đạt cảnh giới ${next.reqRealm}+ (hiện: ${realm}).` };
  }
  const danHave = getPlayerHoaHinhDan(run);
  if (danHave < next.dan) return { ok: false, msg: `Thiếu Hóa Hình Đan (cần ${next.dan}, có ${danHave}).` };
  const sp = spendLs(run, next.lt);
  if (!sp.ok) return sp;
  nv.tuiDo[HOA_HINH_DAN_ID] = danHave - next.dan;
  pet.transformed = true;
  pet.tdtnHhTier = next.tier;
  delete pet.transformRetryAt;
  delete pet.insightSkipped;
  if (!run.modData) run.modData = {};
  if (!run.modData[MOD_ID]) run.modData[MOD_ID] = {};
  if (!run.modData[MOD_ID].hoaHinh) run.modData[MOD_ID].hoaHinh = { pills: 0, pets: {}, seenSects: [], lastYear: -1 };
  if (!run.modData[MOD_ID].hoaHinh.pets) run.modData[MOD_ID].hoaHinh.pets = {};
  run.modData[MOD_ID].hoaHinh.pets[pet.id] = {
    ...(run.modData[MOD_ID].hoaHinh.pets[pet.id] || {}),
    tier: next.tier,
    name: next.name,
    syncedVanilla: true,
  };
  return { ok: true, msg: `${pet.ten || "Ngự Linh"} đã đột phá ${next.name} (Bậc ${next.tier}: +${next.famBonus}% Ngự Linh / +${next.ownerBonus}% Chủ Nhân)!` };
}

let _hhPatched = false;
function installNativeHoaHinhPatch() {
  if (_hhPatched) return;
  try {
    const mod = globalThis.__tuTienPatch?.["core/familiar/transform"];
    if (!mod || !Array.isArray(mod) || mod._tdtnHhPatched) { _hhPatched = !!mod?._tdtnHhPatched; return; }
    const [namesStr, getters, setters] = mod;
    const names = String(namesStr || "").split(",");
    const vals = getters?.();

    const idxWait = names.indexOf("transformWaitYears");
    const origWait = idxWait >= 0 ? vals?.[idxWait] : null;
    if (typeof origWait === "function" && typeof setters?.[idxWait] === "function") {
      setters[idxWait](function (pet, nowYear) {
        const run = safeGetRun(_currentTuTien);
        if (run && getPlayerHoaHinhDan(run) > 0) return 0;
        return origWait.call(this, pet, nowYear);
      });
    }

    const idxHome = names.indexOf("transformHome");
    const origHome = idxHome >= 0 ? vals?.[idxHome] : null;
    if (typeof origHome === "function" && typeof setters?.[idxHome] === "function") {
      setters[idxHome](function (state, pet) {
        const res = origHome.call(this, state, pet);
        if (res && !res.ok && getPlayerHoaHinhDan(state?.run || safeGetRun(_currentTuTien)) > 0) {
          return { ok: true, bypassedByDan: true };
        }
        return res;
      });
    }

    const idxBlock = names.indexOf("transformBlock");
    const origBlock = idxBlock >= 0 ? vals?.[idxBlock] : null;
    if (typeof origBlock === "function" && typeof setters?.[idxBlock] === "function") {
      setters[idxBlock](function (state, pet, branchId, home) {
        const run = state?.run || safeGetRun(_currentTuTien);
        if (run && pet && !pet.transformed && getPlayerHoaHinhDan(run) > 0) return undefined;
        return origBlock.call(this, state, pet, branchId, home);
      });
    }

    const idxPet = names.indexOf("transformPet");
    const origPet = idxPet >= 0 ? vals?.[idxPet] : null;
    if (typeof origPet === "function" && typeof setters?.[idxPet] === "function") {
      setters[idxPet](function (state, pet, branchId) {
        const run = state?.run || safeGetRun(_currentTuTien);
        if (run && pet && !pet.transformed && getPlayerHoaHinhDan(run) > 0) {
          const nv = run.nhanVat;
          if (!nv?.tuiDo) return origPet.call(this, state, pet, branchId);
          nv.tuiDo[HOA_HINH_DAN_ID] = Math.max(0, getPlayerHoaHinhDan(run) - 1);
          pet.transformed = true;
          pet.tdtnHhTier = Math.max(1, Number(pet.tdtnHhTier || 1));
          delete pet.transformRetryAt;
          delete pet.insightSkipped;
          if (!run.modData) run.modData = {};
          if (!run.modData[MOD_ID]) run.modData[MOD_ID] = {};
          if (!run.modData[MOD_ID].hoaHinh) run.modData[MOD_ID].hoaHinh = { pills: 0, pets: {}, seenSects: [], lastYear: -1 };
          if (!run.modData[MOD_ID].hoaHinh.pets) run.modData[MOD_ID].hoaHinh.pets = {};
          run.modData[MOD_ID].hoaHinh.pets[pet.id] = {
            ...(run.modData[MOD_ID].hoaHinh.pets[pet.id] || {}),
            tier: pet.tdtnHhTier,
            name: HOA_HINH_TIERS[0].name,
            syncedVanilla: true,
          };
          try { _currentTuTien?.ui?.toast?.(`Đã dùng 1 Hóa Hình Đan: ${pet.ten || "Ngự Linh"} hóa hình thành công!`); } catch {}
          return { success: true };
        }
        return origPet.call(this, state, pet, branchId);
      });
    }

    mod._tdtnHhPatched = true;
    _hhPatched = true;
  } catch (e) {
    console.warn("[TDTN aux_gear] patch core/familiar/transform:", e);
  }
}

export function registerAuxGearBalance(modApi, tuTien) {
  _currentTuTien = tuTien;
  installCombatElementPatch();
  installCombatSetupPatch();
  installNativeHoaHinhPatch();
  installBlockQuickBossPatch();
  setTimeout(() => installHardBlockTocChienTran(tuTien), 1500);
  setTimeout(() => installHardBlockTocChienTran(tuTien), 4000);
  try {
    tuTien?.on?.("runStart", () => {
      installCombatElementPatch();
      installCombatSetupPatch();
  installCombatSetupPatch();
      installNativeHoaHinhPatch();
  installBlockQuickBossPatch();
  setTimeout(() => installHardBlockTocChienTran(tuTien), 1500);
  setTimeout(() => installHardBlockTocChienTran(tuTien), 4000);
      const run = safeGetRun(tuTien);
      if (run) {
        ensureAuxState(run);
        syncFusedStorageSlots(tuTien, run);
        syncLegacyHoaHinh(run);
      }
    });
  } catch {}

  try {
    tuTien?.on?.("combatStart", () => { installHardBlockTocChienTran(tuTien); handleActiveModCombatStart(tuTien); setTimeout(() => handleActiveModCombatStart(tuTien), 50); });
    tuTien?.on?.("afterSkill", (evt) => handleActiveModAfterSkill(tuTien, evt));
    tuTien?.on?.("combatEnd", (evt) => { handleNtInvasionCombatEnd(tuTien, evt); handlePhaQuanKillStack(tuTien, evt); });
  } catch {}

  try {
    modApi?.modify?.("cultivationGain", (ctxOrVal) => {
      const val = (ctxOrVal && typeof ctxOrVal === "object" && "value" in ctxOrVal) ? Number(ctxOrVal.value) : Number(ctxOrVal);
      const run = safeGetRun(tuTien);
      if (!run || !Number.isFinite(val)) return val;
      const fb = computeActiveFormationBonuses(tuTien, run);
      if (fb.cultRate > 0) return val * (1 + fb.cultRate / 100);
      return val;
    });
  } catch {}

  const _auxFastCache = new WeakMap();
  const _getAuxFastSnap = (run) => {
    const now = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
    const hit = _auxFastCache.get(run);
    if (hit && (now - hit.ts) < 180) return hit;
    const a = ensureAuxState(run);
    const fb = computeActiveFormationBonuses(tuTien, run);
    const spdPct = getVehicleSpeedPct(a.vehicle.lv) / 100;
    const travelCut = Math.min(0.55, spdPct + (fb.travelBonus || 0) * 0.004 + (a.vehicle.awakeFly ? 0.1 : 0));
    const pqStacks = run?.modData?.[MOD_ID]?.natalUpgrade?.form === "pha_quan" ? Math.min(60, Number(run.modData[MOD_ID].natalUpgrade.killStacks || 0)) : 0;
    const elemDealBoost = getDiHoaElemLv(run, "kim") * 0.06 + getDiHoaElemLv(run, "loi") * 0.04 + getDiHoaElemLv(run, "hoa") * 0.03 + getDiHoaElemLv(run, "am") * 0.02;
    let atkMul = 1;
    if (fb.dmgDeal > 0) atkMul *= (1 + fb.dmgDeal / 100);
    if (pqStacks > 0) atkMul *= (1 + pqStacks * 0.005);
    if (elemDealBoost > 0) atkMul *= (1 + Math.min(0.6, elemDealBoost));
    let tgtMul = 1;
    if (fb.dmgTakenCut > 0) tgtMul *= Math.max(0.45, 1 - fb.dmgTakenCut / 100);
    if (fb.enemyDmgCut > 0) tgtMul *= Math.max(0.55, 1 - fb.enemyDmgCut / 100);
    const realm = Number(run?.nhanVat?.canhGioi || 0);
    const modPower = calcPlayerModPower(run);
    const mode = getBalanceMode(run);
    const baseScale = Math.min(1.5, Math.max(0.30, 0.30 + realm * 0.075 + Math.min(0.60, modPower * 0.004)));
    const ntScale = Math.max(baseScale, 0.45) + 0.25;
    const snap = { ts: now, travelMul: 1 - travelCut, atkMul, tgtMul, baseScale, ntScale, mode };
    _auxFastCache.set(run, snap);
    return snap;
  };
  const _bossNameCache = new Map();
  const _isBossName = (name) => {
    if (!name) return false;
    const s = String(name);
    let r = _bossNameCache.get(s);
    if (r === undefined) {
      if (_bossNameCache.size > 512) _bossNameCache.clear();
      r = BOSS_NAME_RE.test(s);
      _bossNameCache.set(s, r);
    }
    return r;
  };

  try {
    modApi?.modify?.("travelYears", (ctxOrVal) => {
      const val = (ctxOrVal && typeof ctxOrVal === "object" && "value" in ctxOrVal) ? Number(ctxOrVal.value) : Number(ctxOrVal);
      if (!Number.isFinite(val)) return val;
      const run = safeGetRun(tuTien);
      if (!run) return val;
      const snap = _getAuxFastSnap(run);
      return Math.max(val * 0.4, val * snap.travelMul);
    });
  } catch {}

  try {
    modApi?.modify?.("damage", (ctxOrVal, maybeCtx) => {
      const isObj = ctxOrVal && typeof ctxOrVal === "object" && "value" in ctxOrVal;
      const val = isObj ? Number(ctxOrVal.value) : Number(ctxOrVal);
      if (!Number.isFinite(val) || val <= 0) return val;
      const ctx = isObj ? ctxOrVal : (maybeCtx || {});
      const run = safeGetRun(tuTien);
      if (!run) return val;
      const snap = _getAuxFastSnap(run);
      const atkIsPlayer = ctx?.attacker?.ma === "ta";
      const tgtIsPlayer = ctx?.target?.ma === "ta";
      const mode = snap.mode;
      let dmg = val;
      if (atkIsPlayer) dmg *= snap.atkMul;
      if (tgtIsPlayer) dmg *= snap.tgtMul;
      const isNtFight = _isBossName(ctx?.target?.ten) || _isBossName(ctx?.attacker?.ten);
      let scale = isNtFight ? snap.ntScale : snap.baseScale;
      if (scale > 0) {
        if (atkIsPlayer && !tgtIsPlayer) {
          dmg /= (1 + scale * 0.65);
          if (mode === "khieu_chien") {
            const tgtName = String(ctx?.target?.ten || "");
            const isBoss = _isBossName(tgtName) || /thiên kiêu/i.test(tgtName);
            const maxHp = Number(run?.active?.dich?.find?.(d => d?.ten === tgtName || d?.ma === ctx?.target?.ma)?.khMax || 0);
            if (isBoss && maxHp > 0) dmg = Math.min(dmg, maxHp * 0.28);
          }
        } else if (tgtIsPlayer && !atkIsPlayer) {
          // v1.0.9: Kìm sát thương chiêu đơn boss để không one-hit người chơi (nhưng vẫn đau rát ~60–80% HP)
          const _atkIsBoss = isNtFight || _isBossName(ctx?.attacker?.ten);
          dmg *= _atkIsBoss ? 0.78 : (1 + scale * 0.12);
        }
        // v1.0.9: Giảm 18% sát thương đòn đồng tâm/linh thú lên Boss (giữ nguyên 100% lên quái thường)
        if (!atkIsPlayer && ctx?.attacker?.isFamiliar && _isBossName(ctx?.target?.ten)) {
          dmg *= 0.82;
        }
      }
      return Math.max(1, Math.round(dmg));
    });
  } catch {}
}


// --- Block Tốc Chiến (Quick Clear) against ALL Bosses (including Ngoại Thần Xâm Lược) ---
const BOSS_NAME_RE = /ngoại thần|thống lĩnh|chí chủ|chí hoàng|hắc vụ chi ảnh|huyết thần sứ giả|vực ngoại ma tướng|tinh hải thôn phệ giả|vô diện chí hoàng|yêu vương|lão tổ|tông chủ|boss/i;

function isAnyBossEnemy(e) {
  if (!e) return false;
  const id = String(e.id || e.ma || e.enemyId || e.templateId || "");
  if (/(thien_dao_thanh_nhan_nt_|thien_dao_thanh_nhan_nts_|_boss_|_v2_boss_)/i.test(id)) return true;
  const m = String(e.muc || e.loai || "").toLowerCase();
  if (m === "boss" || m === "tinh_anh" || m === "dau_dan" || m === "elite" || e.isBoss || e.isElite || e.tinhAnh) return true;
  if (BOSS_NAME_RE.test(String(e.ten || e.name || ""))) return true;
  return false;
}

function isEncounterBoss(dich) {
  if (Array.isArray(dich)) return dich.some(isAnyBossEnemy);
  return isAnyBossEnemy(dich);
}

let _qcPatched = false;
function installBlockQuickBossPatch() {
  if (_qcPatched) return;
  try {
    const mod = globalThis.__tuTienPatch?.["core/combat/autoCombat"];
    if (!mod || !Array.isArray(mod) || mod._tdtnBlockBossPatched) { _qcPatched = !!mod?._tdtnBlockBossPatched; return; }
    const [namesStr, getters, setters] = mod;
    const names = String(namesStr || "").split(",");
    const vals = getters?.();

    const idxTinh = names.indexOf("tinhTocChien");
    const origTinh = idxTinh >= 0 ? vals?.[idxTinh] : null;
    if (typeof origTinh === "function" && typeof setters?.[idxTinh] === "function") {
      setters[idxTinh](function (ta, dich, ...rest) {
        if (isEncounterBoss(dich)) return null;
        return origTinh.call(this, ta, dich, ...rest);
      });
    }

    // NOTE: Do NOT override tocChien to return null — game HUD (NKe) reads result.thang directly.

    mod._tdtnBlockBossPatched = true;
    _qcPatched = true;
  } catch (e) {
    console.warn("[TDTN] installBlockQuickBossPatch:", e);
  }
}

const NT_REWARD_BY_IDX = [1500, 3200, 7000, 15000, 35000];

function handleNtInvasionCombatEnd(tuTien, evt) {
  try {
    if (!evt || evt.result !== "win") return;
    const run = safeGetRun(tuTien);
    if (!run?.modData?.[MOD_ID]) return;
    const md = run.modData[MOD_ID];
    const nt = md.ntInvasion;
    if (!nt || !nt.active) return;
    const enemies = Array.isArray(evt.enemies) ? evt.enemies : [];
    const hitNt = enemies.some(e => {
      const id = String(e?.id || e?.ma || e?.enemyId || e?.templateId || e || "");
      const nm = String(e?.ten || e?.name || "");
      return (nt.currentBossId && (id === nt.currentBossId || id.includes(nt.currentBossId))) ||
        /thien_dao_thanh_nhan_nts_/i.test(id) ||
        /ngoại thần|hắc vụ chi ảnh|huyết thần sứ giả|vực ngoại ma tướng|tinh hải thôn phệ giả|vô diện chí hoàng/i.test(nm);
    });
    if (!hitNt) return;
    const idx = Math.max(0, Math.min(NT_REWARD_BY_IDX.length - 1, Number(nt.bossIdx || 0)));
    const cdReward = NT_REWARD_BY_IDX[idx];
    const lsReward = cdReward * 5;
    addRealCongDuc(md, cdReward);
    if (run.nhanVat) run.nhanVat.linhThach = Number(run.nhanVat.linhThach || 0) + lsReward;
    nt.active = false;
    nt.clearedCount = (Number(nt.clearedCount) || 0) + 1;
    nt.pollution = Math.max(0, (Number(nt.pollution) || 0) - 35);
    nt.currentBossId = null;
    nt.locId = "";
    nt.locName = "";
    nt.lastLog = `Đã đánh bại Ngoại Thần mùa ${nt.season || 1}! Thưởng +${cdReward.toLocaleString()} CĐ & +${lsReward.toLocaleString()} LT.`;
    try { tuTien?.ui?.toast?.(nt.lastLog); } catch {}
  } catch (e) {
    console.warn("[TDTN] handleNtInvasionCombatEnd:", e);
  }
}


function installHardBlockTocChienTran(tuTien) {
  try {
    const g = tuTien?.game;
    if (!g || typeof g.tocChienTran !== "function" || g._tdtnTocChienBlocked) return;
    const orig = g.tocChienTran.bind(g);
    g.tocChienTran = function (...args) {
      const run = safeGetRun(tuTien);
      const dich = run?.tran?.dich || run?.active?.dich || run?.tran?.enemies || [];
      const reqId = String(run?.tran?.req?.enemyId || run?.tran?.reqId || "");
      const reqMuc = String(run?.tran?.muc || run?.tran?.req?.muc || "").toLowerCase();
      const isBlockedTier = reqMuc === "boss" || reqMuc === "tinh_anh" || reqMuc === "dau_dan" || reqMuc === "elite";
      const isNt = isBlockedTier || /thien_dao_thanh_nhan_nt|nts_|_boss_/i.test(reqId) || isEncounterBoss(dich);
      if (isNt) {
        try { tuTien?.ui?.toast?.("⛔ Không thể Tốc chiến trước Tinh Anh hoặc Boss!"); } catch {}
        return;
      }
      return orig(...args);
    };
    g._tdtnTocChienBlocked = true;
  } catch {}
}


// --- Active Combat Triggers: Fused Bản Mệnh 2nd Skill + Hình Thái + 12 Dị Hỏa Nguyên Tố (EXP) ---
function getDiHoaElemLv(run, key) {
  const e = run?.modData?.[MOD_ID]?.diHoaUpgrade?.elemExp?.[key];
  return Math.max(0, Math.min(5, Number(e?.lv || 0)));
}

function buildFusedSkillObj(tuTien, st) {
  if (!st?.fusedId) return null;
  const it = tuTien?.content?.items?.get?.(st.fusedId);
  const ch = it?.chieu || {};
  const heArr = Array.isArray(ch.he) ? ch.he : (Array.isArray(it?.he) ? it.he : (it?.he ? [String(it.he)] : ["vo_sac"]));
  const resLv = Math.max(0, Number(st.resonanceLv || 0));
  const scale = 1 + resLv * 0.08;
  return {
    id: `tdtn_bm_fused_${st.fusedId}`,
    ten: ch.ten || st.fusedSkill || `${it?.ten || st.fusedName || "Bản Mệnh"} · Dung Hợp`,
    dang: ch.dang || "cong",
    scope: ch.scope || "single",
    he: heArr,
    uy: (() => {
      const raw = Number(ch.uy ?? it?.uy_luc ?? 1.8) * scale;
      const run0 = safeGetRun(_currentTuTien);
      const pl = Number(run0?.tran?.ta?.phapLuc || run0?.tran?.ta?.atk || run0?.nhanVat?.phapLuc || 0);
      return raw < 50 && pl > 100 ? Math.round(raw * pl) : Math.round(raw);
    })(),
    phi: Math.max(0, Number(ch.phi ?? it?.linh_luc ?? 18)),
    hoi: Math.max(1, Number(ch.hoi ?? it?.hoi_chieu ?? 2)),
    effects: Array.isArray(ch.effects) ? ch.effects.map(x => ({ ...x })) : [],
    mo_ta: ch.mo_ta || "Chiêu thức truyền thừa từ Pháp Khí đã dung hợp vào Bản Mệnh.",
    _tdtnFusedSkill: true,
  };
}

function applyShieldSafe(unit, amount) {
  if (!unit || !Number.isFinite(amount) || amount <= 0) return;
  const cap = Math.round((Number(unit.khiHuyetToiDa || unit.khMax || 0)) * 0.65);
  const cur = Number(unit.hoThuan || unit.shield || 0);
  const next = cap > 0 ? Math.min(cap, cur + Math.round(amount)) : cur + Math.round(amount);
  unit.hoThuan = next;
  unit.shield = next;
}

function handleActiveModCombatStart(tuTien) {
  try {
    const run = safeGetRun(tuTien);
    if (!run?.modData?.[MOD_ID]) return;
    const md = run.modData[MOD_ID];
    const ta = run?.tran?.ta || run?.active?.ta;
    if (!ta) return;

    // 1. Inject fused Bản Mệnh 2nd skill directly into ta.chieu
    const natalSt = md.natalUpgrade;
    if (natalSt?.fusedId && Array.isArray(ta.chieu)) {
      const skId = `tdtn_bm_fused_${natalSt.fusedId}`;
      if (!ta.chieu.some(s => s && (s.id === skId || s._tdtnFusedSkill))) {
        const sk = buildFusedSkillObj(tuTien, natalSt);
        if (sk) ta.chieu.push(sk);
      }
    }

    const khMax = Number(ta.khMax || ta.khiHuyetToiDa || 0);
    if (ta._tdtnOpenTriggered) return;
    ta._tdtnOpenTriggered = true;

    // 2. Bản Mệnh Hình Thái: Trấn Thủ opening shield (30% HP)
    if (natalSt?.form === "tran_thu" && khMax > 0) {
      applyShieldSafe(ta, khMax * 0.30);
    }

    // 3. Dị Hỏa Nguyên Tố (EXP) opening procs
    const thoLv = getDiHoaElemLv(run, "tho");
    const btLv = getDiHoaElemLv(run, "bang_thuy");
    const htLv = getDiHoaElemLv(run, "hoa_tho");
    const hmLv = getDiHoaElemLv(run, "hoa_moc");
    const phongLv = getDiHoaElemLv(run, "phong");
    let openShieldPct = thoLv * 0.12 + btLv * 0.10 + htLv * 0.15;
    if (openShieldPct > 0 && khMax > 0) applyShieldSafe(ta, khMax * Math.min(0.6, openShieldPct));
    if (phongLv > 0) {
      if (!Array.isArray(ta.statuses)) ta.statuses = [];
      if (!ta.statuses.some(s => s?.kind === "haste" || s?.id === "ngu_phong")) {
        ta.statuses.push({ kind: "haste", name: "Ngự phong", turns: 2 + Math.floor(phongLv / 2), power: 0.12 + phongLv * 0.04 });
      }
    }
    if (hmLv > 0 && run.nhanVat && typeof run.nhanVat.fireToxin === "number") {
      run.nhanVat.fireToxin = Math.max(0, run.nhanVat.fireToxin - hmLv * 0.15);
    }
  } catch (e) {
    console.warn("[TDTN] handleActiveModCombatStart:", e);
  }
}

function handleActiveModAfterSkill(tuTien, evt) {
  try {
    const run = safeGetRun(tuTien);
    if (!run?.modData?.[MOD_ID]) return;
    const md = run.modData[MOD_ID];
    const ta = run?.tran?.ta || run?.active?.ta;
    if (!ta) return;
    if (md.natalUpgrade?.fusedId && Array.isArray(ta.chieu) && !ta.chieu.some(s => s?._tdtnFusedSkill)) {
      const sk = buildFusedSkillObj(tuTien, md.natalUpgrade);
      if (sk) ta.chieu.push(sk);
    }

    const khMax = Number(ta.khMax || ta.khiHuyetToiDa || 0);
    const khCur = Number(ta.kh ?? ta.khiHuyet ?? khMax);
    const llMax = Number(ta.llMax || ta.linhLucToiDa || 0);

    // 1. Trấn Thủ: auto restore linh lực when HP < 50%
    if (md.natalUpgrade?.form === "tran_thu" && khMax > 0 && khCur < khMax * 0.5 && llMax > 0) {
      const nextLl = Math.min(llMax, Number(ta.ll ?? ta.linhLuc ?? 0) + llMax * 0.12);
      ta.ll = nextLl;
      if ("linhLuc" in ta) ta.linhLuc = nextLl;
    }

    // 2. Dị Hỏa Mộc (hồi máu) & Thủy (hồi linh lực)
    const mocLv = getDiHoaElemLv(run, "moc") + getDiHoaElemLv(run, "hoa_moc");
    if (mocLv > 0 && khMax > 0) {
      const nextKh = Math.min(khMax, khCur + khMax * Math.min(0.12, mocLv * 0.015));
      ta.kh = nextKh;
      if ("khiHuyet" in ta) ta.khiHuyet = nextKh;
    }
    const thuyLv = getDiHoaElemLv(run, "thuy");
    if (thuyLv > 0 && llMax > 0) {
      const nextLl = Math.min(llMax, Number(ta.ll ?? ta.linhLuc ?? 0) + llMax * (thuyLv * 0.018));
      ta.ll = nextLl;
      if ("linhLuc" in ta) ta.linhLuc = nextLl;
    }

    // 3. Dị Hỏa Hỏa / Hỏa Thổ: 85% Thiêu đốt on hit (applied to target HP gently)
    const hoaLv = getDiHoaElemLv(run, "hoa") + getDiHoaElemLv(run, "hoa_tho");
    if (hoaLv > 0 && evt?.target && evt.target !== ta && Math.random() < 0.85) {
      const t = evt.target;
      const tMax = Number(t.khMax || t.khiHuyetToiDa || 0);
      if (tMax > 0) {
        const burn = Math.round(tMax * Math.min(0.06, hoaLv * 0.01));
        t.kh = Math.max(1, Number(t.kh ?? tMax) - burn);
      }
    }
  } catch {}
}

function handlePhaQuanKillStack(tuTien, evt) {
  try {
    if (!evt || evt.result !== "win") return;
    const run = safeGetRun(tuTien);
    const natalSt = run?.modData?.[MOD_ID]?.natalUpgrade;
    if (natalSt?.form !== "pha_quan") return;
    const cnt = Math.max(1, Array.isArray(evt.enemies) ? evt.enemies.length : 1);
    natalSt.killStacks = Math.min(60, Number(natalSt.killStacks || 0) + cnt);
  } catch {}
}


let _setupPatched = false;

function injectIntoTranTa(run, ta) {
  if (!run?.modData?.[MOD_ID] || !ta) return;
  const md = run.modData[MOD_ID];
  const natalSt = md.natalUpgrade;

  // 1. Inject fused Bản Mệnh 2nd skill synchronously into ta.chieu with REAL combat uy scale
  if (natalSt?.fusedId && Array.isArray(ta.chieu)) {
    const skId = `tdtn_bm_fused_${natalSt.fusedId}`;
    if (!ta.chieu.some(s => s && (s.id === skId || s._tdtnFusedSkill))) {
      const sk = buildFusedSkillObj(_currentTuTien, natalSt);
      if (sk) {
        const it = _currentTuTien?.content?.items?.get?.(natalSt.fusedId);
        const rawUy = Number(it?.chieu?.uy ?? it?.uy_luc ?? 1.2);
        const resScale = 1 + Math.max(0, Number(natalSt.resonanceLv || 0)) * 0.08;
        const validUys = ta.chieu.map(s => Number(s?.uy || 0)).filter(x => x > 100);
        const baseRef = validUys.length
          ? (validUys.reduce((a, b) => a + b, 0) / validUys.length)
          : Math.max(500, Number(run?.nhanVat?.phapLuc || 1800) * 2.5);
        // Scale relative to player's real combat skill power (matches exact item uy ratio)
        sk.uy = rawUy < 50 ? Math.max(100, Math.round(baseRef * Math.max(0.5, rawUy) * resScale)) : Math.round(rawUy * resScale);
        ta.chieu.push(sk);
      }
    }
  }

  // 2. Apply opening shields & Ngự phong ONCE per combat unit
  if (!ta._tdtnOpenTriggered) {
    ta._tdtnOpenTriggered = true;
    try { applyChungDaoCombatStart(run, ta); } catch (e) { console.warn("[TDTN] chungDao open:", e); }
    const khMax = Number(ta.khiHuyetToiDa || ta.khMax || 0);
    if (natalSt?.form === "tran_thu" && khMax > 0) applyShieldSafe(ta, khMax * 0.30);
    const thoLv = getDiHoaElemLv(run, "tho");
    const btLv = getDiHoaElemLv(run, "bang_thuy");
    const htLv = getDiHoaElemLv(run, "hoa_tho");
    const phongLv = getDiHoaElemLv(run, "phong");
    const openShieldPct = thoLv * 0.12 + btLv * 0.10 + htLv * 0.15;
    if (openShieldPct > 0 && khMax > 0) applyShieldSafe(ta, khMax * Math.min(0.6, openShieldPct));
    if (phongLv > 0) {
      if (!Array.isArray(ta.statuses)) ta.statuses = [];
      if (!ta.statuses.some(s => s?.kind === "haste" || s?.id === "ngu_phong")) {
        ta.statuses.push({ kind: "haste", name: "Ngự phong", turns: 2 + Math.floor(phongLv / 2), power: 0.12 + phongLv * 0.04 });
      }
    }
  }
}

function installCombatSetupPatch() {
  if (_setupPatched) return;
  try {
    const mod = globalThis.__tuTienPatch?.["core/combat/setup"];
    if (!mod || !Array.isArray(mod) || mod._tdtnSetupPatched) { _setupPatched = !!mod?._tdtnSetupPatched; return; }
    const [namesStr, getters, setters] = mod;
    const names = String(namesStr || "").split(",");
    const vals = getters?.();

    // Patch taoTran (called by EVERY combat entry, including direct encounters & quick-clear!)
    const idxTao = names.indexOf("taoTran");
    const origTao = idxTao >= 0 ? vals?.[idxTao] : null;
    if (typeof origTao === "function" && typeof setters?.[idxTao] === "function") {
      setters[idxTao](function (...args) {
        const tran = origTao.apply(this, args);
        try {
          const _r = safeGetRun(_currentTuTien);
          injectIntoTranTa(_r, tran?.ta);
          if (_r && tran && !tran?.req?.tower && Array.isArray(tran.dich)) {
            const _m = getBalanceMode(_r);
            const _cg = Number(_r?.nhanVat?.canhGioi || 0);
            const _p = calcPlayerModPower(_r);
            // v1.0.9: Tách hệ số riêng cho Thường / Tinh Anh / Boss (giữ uy áp = 1.0, không đẩy one-hit)
            const _baseRatio = Math.min(1, Math.max(0, (_cg - 2) * 0.08 + _p * 0.002));
            if (!tran._tdMapScaled) {
              tran._tdMapScaled = true;
              for (const _e of tran.dich) {
                if (!_e) continue;
                const _eid = String(_e.id || "");
                const _isBoss = _e.muc === "boss" || _e.isBoss || /(_boss_|nt_huyen_mieu|nt_thanh_ca|nt_quang_co|nt_am_co|nt_thu_vuong|nt_kim_dien|nt_thien_chieu|nt_tamamo_)/.test(_eid);
                const _isElite = !_isBoss && (_e.muc === "tinh_anh" || _e.isElite);
                const _hpMul = _isBoss ? (2.0 + _baseRatio * 0.5) : _isElite ? (1.8 + _baseRatio * 0.4) : (1.0 + _baseRatio * 0.3);
                const _defMul = _isBoss ? (1.25 + _baseRatio * 0.2) : _isElite ? (1.20 + _baseRatio * 0.15) : (1.15 + _baseRatio * 0.15);
                const _atkMul = _isBoss ? 0.72 : _isElite ? 1.05 : 1.0;
                if (Number.isFinite(_e.khiHuyetToiDa) && !_eid.includes("_nt_")) {
                  _e.khiHuyetToiDa = Math.round(_e.khiHuyetToiDa * _hpMul);
                  _e.khiHuyet = _e.khiHuyetToiDa;
                  if (tran.hp && _e.ma && Array.isArray(tran.hp[_e.ma])) tran.hp[_e.ma] = [_e.khiHuyetToiDa, _e.khiHuyetToiDa];
                }
                if (Number.isFinite(_e.hoThe) && _e.hoThe > 0 && !_eid.includes("_nt_")) {
                  const _hoCap = _isBoss ? 0.78 : _isElite ? 0.72 : 0.65;
                  _e.hoThe = _e.hoThe <= 1.5
                    ? Math.min(_hoCap, Number((_e.hoThe * _defMul).toFixed(3)))
                    : Math.round(_e.hoThe * _defMul);
                }
                if (Number.isFinite(_e.spellPower) && _e.spellPower > 0) _e.spellPower = Math.round(_e.spellPower * _atkMul);
                // v1.1.0: Áp Break Bar 2–3 (không Hóa Thú) và bộ chiêu theo trang bị Ngoại Thần trực tiếp vào trận
                const _ntBars = getNgoaiThanHpBars(_eid);
                if (_ntBars > 0) {
                  _e._tdNtBars = _ntBars;
                  _e._tdBarLeft = _ntBars;
                  if (!Number.isFinite(_e.bars) || _e.bars < _ntBars) _e.bars = _ntBars;
                  if (!Number.isFinite(_e.breakBars) || _e.breakBars < _ntBars) _e.breakBars = _ntBars;
                }
                const _setSk = getNgoaiThanSetSkills(_eid);
                if (_setSk && !_e._tdSetSkillsApplied) {
                  _e._tdSetSkillsApplied = true;
                  _e._setSkills = _setSk;
                  // Không chèn object chiêu chưa đăng ký vào _e.chieu vì HUD (ldn) tra content.skills.get(id).ten sẽ bị sập!
                }
                if (Array.isArray(_e.chieu)) {
                  _e.chieu = _e.chieu.map((_c) => (_c && typeof _c.uy === "number" ? { ..._c, uy: Math.round(_c.uy * _atkMul * 100) / 100 } : _c));
                }
              }
            }
          }
        } catch (e) {
          console.warn("[TDTN] taoTran patch:", e);
        }
        return tran;
      });
    }

    // Patch batDauTran as well (passes live `state`)
    const idxBd = names.indexOf("batDauTran");
    const origBd = idxBd >= 0 ? vals?.[idxBd] : null;
    if (typeof origBd === "function" && typeof setters?.[idxBd] === "function") {
      setters[idxBd](function (state, req) {
        const tran = origBd.call(this, state, req);
        try {
          injectIntoTranTa(state?.run || safeGetRun(_currentTuTien), tran?.ta);
        } catch (e) {
          console.warn("[TDTN] batDauTran patch:", e);
        }
        return tran;
      });
    }

    mod._tdtnSetupPatched = true;
    _setupPatched = true;
  } catch (e) {
    console.warn("[TDTN] installCombatSetupPatch:", e);
  }
}
