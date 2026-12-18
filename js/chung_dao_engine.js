// chung_dao_engine.js
// Hệ thống 6 con đường Chứng Đạo Thánh Nhân (khớp cảnh giới mod: Hóa Thần -> Nhân Tiên -> Địa Tiên -> ... -> Thánh Nhân, KHÔNG có Hợp Thể)
// Tích hợp: 3 nhánh (Chính 100%, Phụ 40%, Nhánh 3 40%), Ngộ Đạo theo cảnh giới (trừ Kim Tiên),
// điều kiện đột phá Kim Tiên (80%/50%), Thánh Nhân (100%/100%), Thiên Đạo Thánh Nhân (3×100%),
// hook dot_pha (tiLeDotPha), Hương Hỏa theo năm, và combat buffs thật qua modify("damage") + taoTran/batDauTran.

import { addRealCongDuc } from "./endgame_expansion_engine.js";

const MOD_ID = "thien_dao_thanh_nhan";

export const REALM_NAMES = {
  5: "Hóa Thần",
  6: "Nhân Tiên",
  7: "Địa Tiên",
  8: "Thần Tiên",
  9: "Thiên Tiên",
  10: "Chân Tiên",
  11: "Huyền Tiên",
  12: "Kim Tiên",
  13: "Thái Ất Kim Tiên",
  14: "Đại La Kim Tiên",
  15: "Chuẩn Thánh",
  16: "Thánh Nhân",
  17: "Thiên Đạo Thánh Nhân",
};

// Các cảnh giới cao hơn Hóa Thần dùng cơ chế Ngộ Đạo khi bế quan đỉnh phong (KHÔNG bao gồm Kim Tiên 12)
export const NGO_DAO_TARGET_REALMS = new Set([6, 7, 8, 9, 10, 11, 13, 14, 15]);

export const CHUNG_DAO_PATHS = [
  {
    key: "truong_sinh",
    name: "Trường Sinh Đan Đạo",
    icon: "🌿",
    pillar: "Y Dược · Bế Quan",
    color: "#15803d",
    thanhKiepName: "Vạn Dược Qui Nguyên",
    reqDesc: "Đan Lô Lv 6+, hỏa độc thấp (≤ 0.2) & cảnh giới Nhân Tiên+.",
    bonusDesc: "Đột phá +12% (khi hỏa độc thấp); trong trận hồi +2.5% HP mỗi chiêu (theo hệ số nhánh).",
    tradeoffDesc: "Sát thương dồn (burst) -8% (theo hệ số nhánh).",
  },
  {
    key: "nhan_qua",
    name: "Nhân Quả · Thế Cục",
    icon: "🏛️",
    pillar: "Tông Môn · Đạo Thống",
    color: "#b45309",
    thanhKiepName: "Vạn Dân Triều Bái",
    reqDesc: "Gia nhập/lập thế lực, sở hữu động phủ & mở rộng nhân mạch.",
    bonusDesc: "Tự sinh Hương Hỏa (+80 CĐ/năm); đột phá +8%; trong trận sát thương +18% khi có thế lực (+7% tán tu).",
    tradeoffDesc: "Không có thế lực → hiệu lực sát thương & đột phá giảm mạnh.",
  },
  {
    key: "bat_diet",
    name: "Bất Diệt Thể Tu",
    icon: "💪",
    pillar: "Thể Chất · Huyết Mạch",
    color: "#9a3412",
    thanhKiepName: "Nhục Thân Độ Hư",
    reqDesc: "Cảnh giới Địa Tiên+, cộng hưởng Bản Mệnh cao & dạng Trấn Thủ.",
    bonusDesc: "Đầu trận hộ thuẫn +28% HP tối đa, giảm sát thương nhận -18% (theo hệ số nhánh).",
    tradeoffDesc: "Hiệu lực chiêu tấn công giảm nhẹ -5% (theo hệ số nhánh).",
  },
  {
    key: "hu_khong",
    name: "Hư Không · Ngoại Vực",
    icon: "🌌",
    pillar: "Ngoại Thần · Nghịch Thiên",
    color: "#6b21a8",
    thanhKiepName: "Nghịch Thiên Phá Giới",
    reqDesc: "Dọn mùa Ngoại Thần, duy trì Ô Nhiễm & thăng phẩm trang bị Nghịch Thiên (P8).",
    bonusDesc: "Sát thương ăn theo Ô Nhiễm & số món thăng phẩm (tối đa +30%, theo hệ số nhánh).",
    tradeoffDesc: "Khi ô nhiễm = 0, hiệu lực cộng thêm giảm mạnh.",
  },
  {
    key: "luan_hoi",
    name: "Luân Hồi · Vô Nhai",
    icon: "♾️",
    pillar: "Vô Nhai Uyên · Leo Tầng",
    color: "#1d4ed8",
    thanhKiepName: "Vô Nhai Chi Môn",
    reqDesc: "Chinh phục mốc tầng sâu Vô Nhai Uyên (không tốc chiến).",
    bonusDesc: "Tích Ấn Vô Nhai mỗi chiêu trong trận (+4%/lượt, tối đa +40%, theo hệ số nhánh).",
    tradeoffDesc: "2 chiêu đầu trận sát thương -8% (khởi động chậm).",
  },
  {
    key: "toan_giac",
    name: "Thiên Đạo Toàn Giác",
    icon: "📜",
    pillar: "Đồ Giám · Trận Bàn · Kinh Mạch",
    color: "#0f766e",
    thanhKiepName: "Vạn Tượng Qui Nhất",
    reqDesc: "Mở rộng Đồ Giám & tế luyện nhiều Trận Đồ.",
    bonusDesc: "Tăng đều sát thương +12% & tỉ lệ đột phá +10% (theo hệ số nhánh).",
    tradeoffDesc: "Không có đòn đột biến cực mạnh như Hư Không hay độ trâu như Thể Tu.",
  },
];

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

export function ensureChungDaoState(run) {
  if (!run) return null;
  if (!run.modData) run.modData = {};
  if (!run.modData[MOD_ID]) run.modData[MOD_ID] = {};
  const md = run.modData[MOD_ID];
  if (!md.chungDao || typeof md.chungDao !== "object") {
    md.chungDao = {
      primary: "",
      secondary: "",
      tertiary: "",
      thanhKiepDone: {},
      ngoDaoRealms: {},
      lastIncenseYear: 0,
      lastNgoDaoYear: 0,
      turnStacks: 0,
      vanDaoUnlocked: false,
    };
  }
  const cd = md.chungDao;
  if (typeof cd.primary !== "string") cd.primary = "";
  if (typeof cd.secondary !== "string") cd.secondary = "";
  if (typeof cd.tertiary !== "string") cd.tertiary = "";
  if (!cd.thanhKiepDone || typeof cd.thanhKiepDone !== "object") cd.thanhKiepDone = {};
  if (!cd.ngoDaoRealms || typeof cd.ngoDaoRealms !== "object") cd.ngoDaoRealms = {};
  if (!Number.isFinite(cd.lastIncenseYear)) cd.lastIncenseYear = 0;
  if (!Number.isFinite(cd.lastNgoDaoYear)) cd.lastNgoDaoYear = 0;
  if (!Number.isFinite(cd.turnStacks)) cd.turnStacks = 0;
  return cd;
}

export function computePathProgress(run, pathKey) {
  if (!run?.nhanVat || !pathKey) return { pct: 0, stage: "Chưa mở", details: "" };
  const nv = run.nhanVat;
  const md = run.modData?.[MOD_ID] || {};
  const realm = Number(nv.canhGioi || 0);
  let pct = 0;
  let details = "";

  if (pathKey === "truong_sinh") {
    const danLo = Number(md.auxGear?.tools?.luyen_dan || 0);
    const clean = Number(nv.fireToxin || 0) <= 0.2 ? 30 : 0;
    pct = Math.min(100, Math.round((danLo / 6) * 50 + clean + (realm >= 6 ? 20 : 0)));
    details = `Đan Lô Lv ${danLo}/6 · Hỏa độc: ${Number(nv.fireToxin || 0).toFixed(2)}`;
  } else if (pathKey === "nhan_qua") {
    const hasSect = nv.theLuc || nv.tongMon ? 40 : 0;
    const caves = Object.values(run.noiChon || {}).filter(x => x?.chuNhan === "nguoi_choi").length;
    const bonds = Object.keys(nv.quanHe || {}).length;
    pct = Math.min(100, Math.round(hasSect + Math.min(30, caves * 10) + Math.min(30, bonds * 3)));
    details = `Thế lực: ${hasSect ? "Có" : "Không"} · Động phủ: ${caves} · Nhân mạch: ${bonds}`;
  } else if (pathKey === "bat_diet") {
    const bmLv = Number(md.natalUpgrade?.resonanceLv || 0);
    const pq = md.natalUpgrade?.form === "tran_thu" ? 20 : 0;
    pct = Math.min(100, Math.round(Math.min(50, (realm / 7) * 50) + Math.min(30, bmLv * 6) + pq));
    details = `Cảnh giới: ${realm} · Cộng hưởng Bản Mệnh: Lv ${bmLv}`;
  } else if (pathKey === "hu_khong") {
    const pol = Number(md.ntInvasion?.pollution || 0);
    const cleared = Number(md.ntInvasion?.clearedCount || 0);
    const p8 = Object.keys(md.tp || {}).length;
    pct = Math.min(100, Math.round(Math.min(40, cleared * 15) + Math.min(30, p8 * 5) + Math.min(30, pol * 0.3)));
    details = `Mùa đã dọn: ${cleared} · Ô nhiễm: ${pol}% · Món đã thăng phẩm: ${p8}`;
  } else if (pathKey === "luan_hoi") {
    const floor = Number(md.vnu?.maxFloor || md.voNhaiUyen?.maxFloor || 0);
    pct = Math.min(100, Math.round((floor / 30) * 80 + (realm >= 7 ? 20 : 0)));
    details = `Tầng cao nhất Vô Nhai Uyên: ${floor}`;
  } else if (pathKey === "toan_giac") {
    const formCnt = Object.values(md.auxGear?.formations || {}).filter(v => Number(v) > 0).length;
    const codexCnt = Number(Object.keys(md.codex?.items || md.codex || {}).length);
    pct = Math.min(100, Math.round(Math.min(50, formCnt * 8) + Math.min(50, codexCnt * 1.5)));
    details = `Trận đồ đã tế luyện: ${formCnt}/15 · Mục Đồ Giám: ${codexCnt}`;
  }

  let stage = "Sơ Khai";
  if (pct >= 100 && realm >= 12) stage = "Chứng Thánh";
  else if (pct >= 70 && realm >= 7) stage = "Thành Đạo (Địa Tiên+)";
  else if (realm >= 5) stage = "Lập Đạo (Hóa Thần+)";
  else stage = "Chưa đạt Hóa Thần";

  return { pct, stage, details };
}

export function selectChungDaoPath(tuTien, pathKey, slot = "primary") {
  const run = safeGetRun(tuTien);
  if (!run?.nhanVat) return { ok: false, msg: "Chưa vào lượt chơi." };
  const realm = Number(run.nhanVat.canhGioi || 0);
  if (slot === "primary" && realm < 5) {
    return { ok: false, msg: "Cần đạt Hóa Thần trở lên để Lập Đạo!" };
  }
  if (slot === "secondary" && realm < 7) {
    return { ok: false, msg: "Cần đạt Địa Tiên trở lên để mở Đường Phụ (40% hiệu lực)!" };
  }
  if (slot === "tertiary" && realm < 12) {
    return { ok: false, msg: "Cần đạt Kim Tiên trở lên để mở Nhánh 3 (chuẩn bị Thiên Đạo Thánh Nhân)!" };
  }
  const cd = ensureChungDaoState(run);
  if (!CHUNG_DAO_PATHS.some(p => p.key === pathKey)) return { ok: false, msg: "Con đường không hợp lệ." };
  if (slot !== "primary" && cd.primary === pathKey) {
    return { ok: false, msg: "Không thể chọn trùng với Đường Chính." };
  }
  if (slot !== "secondary" && cd.secondary === pathKey) {
    return { ok: false, msg: "Không thể chọn trùng với Đường Phụ." };
  }
  if (slot !== "tertiary" && cd.tertiary === pathKey) {
    return { ok: false, msg: "Không thể chọn trùng với Nhánh 3." };
  }
  cd[slot] = pathKey;
  const p = CHUNG_DAO_PATHS.find(x => x.key === pathKey);
  const label = slot === "primary" ? "Đường Chính (100%)" : slot === "secondary" ? "Đường Phụ (40%)" : "Nhánh 3 (40%)";
  return { ok: true, msg: `Đã chọn ${p.icon} ${p.name} làm ${label}!` };
}

export function triggerThanhKiepTrial(tuTien, pathKey) {
  const run = safeGetRun(tuTien);
  if (!run?.nhanVat) return { ok: false, msg: "Chưa vào lượt chơi." };
  const cd = ensureChungDaoState(run);
  const p = CHUNG_DAO_PATHS.find(x => x.key === pathKey);
  if (!p) return { ok: false, msg: "Không tìm thấy con đường." };
  const prog = computePathProgress(run, pathKey);
  const realm = Number(run.nhanVat.canhGioi || 0);
  if (realm < 7) return { ok: false, msg: "Cần đạt tối thiểu Địa Tiên để khai mở khảo nghiệm Thánh Kiếp!" };
  if (prog.pct < 70) return { ok: false, msg: `Cần Đạo Nghiệp ≥ 70% để vượt ${p.thanhKiepName} (hiện: ${prog.pct}%).` };
  if (cd.thanhKiepDone[pathKey]) return { ok: false, msg: `Đã hoàn thành Thánh Kiếp ${p.thanhKiepName}!` };
  cd.thanhKiepDone[pathKey] = true;
  addRealCongDuc(run.modData[MOD_ID], 5000);
  const doneCount = Object.values(cd.thanhKiepDone).filter(Boolean).length;
  if (doneCount >= 3 && !cd.vanDaoUnlocked) {
    cd.vanDaoUnlocked = true;
    return { ok: true, msg: `🎉 Đã vượt ${p.thanhKiepName} (+5.000 CĐ) và MỞ KHÓA BẬC ẨN: Vạn Đạo Quy Nguyên!` };
  }
  return { ok: true, msg: `⚡ Đã vượt khảo nghiệm Thánh Kiếp ${p.thanhKiepName} (+5.000 CĐ)! (${doneCount}/3 để mở Vạn Đạo Quy Nguyên)` };
}

export function getActivePathWeight(run, key) {
  const cd = run?.modData?.[MOD_ID]?.chungDao;
  if (!cd || !key) return 0;
  let w = 0;
  if (cd.primary === key) w = 1.0;
  else if (cd.secondary === key) w = 0.4;
  else if (cd.tertiary === key) w = 0.4;
  if (cd.vanDaoUnlocked && w > 0) w *= 1.15;
  return w;
}

// Kiểm tra điều kiện đột phá mới (Kim Tiên 80%/50%, Thánh Nhân 100%/100%, Thiên Đạo Thánh Nhân 3×100%, Ngộ Đạo cho các cảnh giới cao trừ Kim Tiên)
export function checkChungDaoBreakthroughGate(run, targetRealm) {
  if (!run?.nhanVat) return "";
  const c = Number(targetRealm || 0);
  if (c < 6) return "";
  const cd = ensureChungDaoState(run);
  if (!cd) return "";

  // Kim Tiên (12): KHÔNG cần Ngộ Đạo — yêu cầu Chính ≥ 80% và Phụ ≥ 50%
  if (c === 12) {
    if (!cd.primary) return "Đột phá Kim Tiên cần chọn Đường Chính đạt ≥ 80% và Đường Phụ đạt ≥ 50% trong Menu Mod → Chứng Đạo.";
    if (!cd.secondary) return "Đột phá Kim Tiên cần chọn thêm Đường Phụ đạt ≥ 50% trong Menu Mod → Chứng Đạo.";
    const pPct = computePathProgress(run, cd.primary).pct;
    const sPct = computePathProgress(run, cd.secondary).pct;
    if (pPct < 80) return `Đột phá Kim Tiên cần Đường Chính đạt ≥ 80% (hiện: ${pPct}%).`;
    if (sPct < 50) return `Đột phá Kim Tiên cần Đường Phụ đạt ≥ 50% (hiện: ${sPct}%).`;
    return "";
  }

  // Thánh Nhân (16): cần cả Chính và Phụ đạt 100%
  if (c === 16) {
    if (!cd.primary || !cd.secondary) return "Đột phá Thánh Nhân cần chọn đủ Đường Chính & Đường Phụ và đạt 100% cả hai.";
    const pPct = computePathProgress(run, cd.primary).pct;
    const sPct = computePathProgress(run, cd.secondary).pct;
    if (pPct < 100) return `Đột phá Thánh Nhân cần Đường Chính đạt 100% (hiện: ${pPct}%).`;
    if (sPct < 100) return `Đột phá Thánh Nhân cần Đường Phụ đạt 100% (hiện: ${sPct}%).`;
    return "";
  }

  // Thiên Đạo Thánh Nhân (17): cần 3 nhánh đều đạt 100%
  if (c === 17) {
    const keys = [cd.primary, cd.secondary, cd.tertiary].filter(Boolean);
    const uniq = new Set(keys);
    if (uniq.size < 3) return "Đột phá Thiên Đạo Thánh Nhân cần chọn đủ 3 nhánh Chứng Đạo (Chính, Phụ, Nhánh 3) khác nhau và đạt 100% cả ba.";
    const pPct = computePathProgress(run, cd.primary).pct;
    const sPct = computePathProgress(run, cd.secondary).pct;
    const tPct = computePathProgress(run, cd.tertiary).pct;
    if (pPct < 100 || sPct < 100 || tPct < 100) {
      return `Đột phá Thiên Đạo Thánh Nhân cần cả 3 nhánh đạt 100% (hiện: Chính ${pPct}% · Phụ ${sPct}% · Nhánh 3 ${tPct}%).`;
    }
    return "";
  }

  // Các cảnh giới cao khác (Nhân Tiên 6 → Huyền Tiên 11, Thái Ất 13 → Chuẩn Thánh 15): dùng cơ chế Ngộ Đạo giống Hóa Thần
  if (NGO_DAO_TARGET_REALMS.has(c)) {
    if (!cd.ngoDaoRealms?.[c]) {
      const rName = REALM_NAMES[c] || `bậc ${c}`;
      return `Chưa ngộ đạo, chưa thấy được cửa ${rName}. Hãy tiếp tục bế quan ở đỉnh phong để lĩnh ngộ.`;
    }
  }
  return "";
}

// Áp dụng buff đầu trận thật sự (gọi từ taoTran / batDauTran trong aux_gear_balance_engine.js)
export function applyChungDaoCombatStart(run, ta) {
  if (!run || !ta) return;
  const cd = ensureChungDaoState(run);
  if (!cd) return;
  cd.turnStacks = 0;
  const wBd = getActivePathWeight(run, "bat_diet");
  if (wBd > 0) {
    const khMax = Number(ta.khiHuyetToiDa || ta.khMax || 0);
    if (khMax > 0) {
      const add = Math.round(khMax * 0.28 * wBd);
      const cap = Math.round(khMax * 0.65);
      if ("hoThuan" in ta) ta.hoThuan = Math.min(cap, Number(ta.hoThuan || 0) + add);
      if ("shield" in ta) ta.shield = Math.min(cap, Number(ta.shield || 0) + add);
      if (!("hoThuan" in ta) && !("shield" in ta)) ta.hoThuan = Math.min(cap, add);
    }
  }
}

// --- Patch core/progress/dot_pha (tiLeDotPha) ---
let _dpPatched = false;
let _ttRef = null;
function installDotPhaPatch() {
  if (_dpPatched) return;
  try {
    const mod = globalThis.__tuTienPatch?.["core/progress/dot_pha"];
    if (!mod || !Array.isArray(mod) || mod._tdtnChungDaoPatched) { _dpPatched = !!mod?._tdtnChungDaoPatched; return; }
    const [namesStr, getters, setters] = mod;
    const names = String(namesStr || "").split(",");
    const idx = names.indexOf("tiLeDotPha");
    const orig = idx >= 0 ? getters?.()?.[idx] : null;
    if (typeof orig === "function" && typeof setters?.[idx] === "function") {
      setters[idx](function (...args) {
        let rate = orig.apply(this, args);
        try {
          const run = safeGetRun(_ttRef);
          if (run && Number.isFinite(rate)) {
            const wTs = getActivePathWeight(run, "truong_sinh");
            const wNq = getActivePathWeight(run, "nhan_qua");
            const wTg = getActivePathWeight(run, "toan_giac");
            let bonus = 0;
            if (wTs > 0 && Number(run.nhanVat?.fireToxin || 0) <= 0.2) bonus += 0.12 * wTs;
            if (wNq > 0 && (run.nhanVat?.theLuc || run.nhanVat?.tongMon)) bonus += 0.08 * wNq;
            if (wTg > 0) bonus += 0.10 * wTg;
            rate = Math.min(0.99, rate + bonus);
          }
        } catch {}
        return rate;
      });
      mod._tdtnChungDaoPatched = true;
      _dpPatched = true;
    }
  } catch {}
}

export function registerChungDaoEngine(modApi, tuTien) {
  _ttRef = tuTien;
  installDotPhaPatch();
  try {
    tuTien?.on?.("runStart", () => {
      installDotPhaPatch();
      const run = safeGetRun(tuTien);
      if (run) ensureChungDaoState(run);
    });
  } catch {}

  // timePass: Hương Hỏa theo năm (Nhân Quả) + cơ chế Ngộ Đạo cho các cảnh giới cao hơn Hóa Thần (trừ Kim Tiên 12)
  try {
    tuTien?.on?.("timePass", () => {
      const run = safeGetRun(tuTien);
      if (!run?.nhanVat) return;
      const cd = ensureChungDaoState(run);
      const yr = Number(run.nam || 0);
      const yrFloor = Math.floor(yr);

      // Hương Hỏa theo năm cho Nhân Quả · Thế Cục
      const wNq = getActivePathWeight(run, "nhan_qua");
      if (wNq > 0 && yrFloor > cd.lastIncenseYear && (run.nhanVat?.theLuc || run.nhanVat?.tongMon)) {
        const diff = Math.min(20, yrFloor - cd.lastIncenseYear);
        cd.lastIncenseYear = yrFloor;
        addRealCongDuc(run.modData[MOD_ID], Math.round(diff * 80 * wNq));
      }

      // Cơ chế Ngộ Đạo (giống Hóa Thần: bế quan đỉnh phong tiểu cảnh giới 3, xác suất 2%/năm * (1 + ngộ tính/100))
      const nv = run.nhanVat;
      const curRealm = Number(nv.canhGioi || 0);
      const target = curRealm + 1;
      const subRealm = Number(nv.tieuCanhGioi || 0);
      const prevYear = cd.lastNgoDaoYear > 0 ? cd.lastNgoDaoYear : yr;
      const dtYears = Math.max(0, Math.min(100, yr - prevYear));
      cd.lastNgoDaoYear = yr;

      if (dtYears > 0 && subRealm >= 3 && NGO_DAO_TARGET_REALMS.has(target) && !cd.ngoDaoRealms[target]) {
        const ngoTinh = Math.max(0, Number(nv.chiSo?.ngo_tinh || 0));
        const basePerYear = 0.02 * (1 + ngoTinh / 100);
        const chance = Math.min(0.95, 1 - Math.pow(Math.max(0.01, 1 - basePerYear), dtYears));
        if (Math.random() < chance) {
          cd.ngoDaoRealms[target] = true;
          const rName = REALM_NAMES[target] || `bậc ${target}`;
          try {
            tuTien?.ui?.toast?.(`✨ Giữa lúc nhập định, chợt thấy một khe sáng bên kia bình cảnh. Đã ngộ đạo, cửa ${rName} hé mở!`);
          } catch {}
        }
      }
    });
  } catch {}

  // After skill: Trường Sinh regen + Luân Hồi turnStacks (áp dụng cho cả Chính, Phụ và Nhánh 3)
  try {
    tuTien?.on?.("afterSkill", () => {
      const run = safeGetRun(tuTien);
      if (!run) return;
      const cd = ensureChungDaoState(run);
      const wTs = getActivePathWeight(run, "truong_sinh");
      const ta = run?.tran?.ta || run?.active?.ta;
      if (wTs > 0 && ta) {
        const khMax = Number(ta.khiHuyetToiDa || ta.khMax || 0);
        if (khMax > 0) {
          const curHp = Number(ta.khiHuyet ?? ta.kh ?? khMax);
          const next = Math.min(khMax, curHp + khMax * 0.025 * wTs);
          if ("khiHuyet" in ta) ta.khiHuyet = next;
          if ("kh" in ta) ta.kh = next;
        }
      }
      if (getActivePathWeight(run, "luan_hoi") > 0) {
        cd.turnStacks = Math.min(10, Number(cd.turnStacks || 0) + 1);
      }
    });
  } catch {}

  // Damage modifier: ĐÚNG API của game — modApi.modify("damage", (ctx) => number)
  // Áp dụng cho TẤT CẢ các nhánh đang chọn (Chính 100%, Phụ 40%, Nhánh 3 40%)
  try {
    modApi?.modify?.("damage", (ctx) => {
      const val = Number(ctx?.value ?? 0);
      if (!Number.isFinite(val) || val <= 0) return ctx?.value ?? val;
      const run = safeGetRun(tuTien);
      if (!run) return val;
      const md = run.modData?.[MOD_ID] || {};
      const cd = md.chungDao;
      if (!cd) return val;

      let dmg = val;
      const atkIsPlayer = ctx?.attacker?.ma === "ta";
      const tgtIsPlayer = ctx?.target?.ma === "ta";

      const wTs = getActivePathWeight(run, "truong_sinh");
      const wNq = getActivePathWeight(run, "nhan_qua");
      const wBd = getActivePathWeight(run, "bat_diet");
      const wHk = getActivePathWeight(run, "hu_khong");
      const wLh = getActivePathWeight(run, "luan_hoi");
      const wTg = getActivePathWeight(run, "toan_giac");

      if (atkIsPlayer) {
        if (wTs > 0) dmg *= (1 - 0.08 * wTs); // burst tradeoff
        if (wNq > 0) {
          const hasSect = run.nhanVat?.theLuc || run.nhanVat?.tongMon;
          dmg *= (1 + (hasSect ? 0.18 : 0.07) * wNq);
        }
        if (wBd > 0) dmg *= (1 - 0.05 * wBd);
        if (wHk > 0) {
          const pol = Number(md.ntInvasion?.pollution || 0);
          dmg *= (1 + Math.min(0.30, (pol / 100) * 0.22 + Object.keys(md.tp || {}).length * 0.02) * wHk);
        }
        if (wLh > 0) {
          const st = Number(cd.turnStacks || 0);
          dmg *= st < 2 ? (1 - 0.08 * wLh) : (1 + Math.min(0.40, st * 0.04) * wLh);
        }
        if (wTg > 0) dmg *= (1 + 0.12 * wTg);
      } else if (tgtIsPlayer) {
        if (wBd > 0) dmg *= Math.max(0.60, 1 - 0.18 * wBd);
      }
      return Math.max(1, Math.round(dmg));
    });
  } catch {}
}
