import { isTamamoActive } from "./ngoai_than_engine.js";

export const PENDING_SIEU_TM_LS_KEY = "mod:thien_dao_thanh_nhan:pending_sieu_tuyet_menh";
export const HARDCORE_PW_LOCK_LS_KEY = "mod:thien_dao_thanh_nhan:hardcore_pw_locked";

export function isHardcoreLocked(run, root) {
  try {
    if (root?.hardcoreLocked || run?.modData?.thien_dao_thanh_nhan?.hardcoreLocked) return true;
    if (isSieuTuyetMenhActive(run, root)) return true;
    if (globalThis.__tdPwLockCache === true) return true;
    if (globalThis.__tdPwLockCache === undefined && typeof localStorage !== "undefined") { globalThis.__tdPwLockCache = (localStorage.getItem(HARDCORE_PW_LOCK_LS_KEY) === "1"); if (globalThis.__tdPwLockCache) return true; }
  } catch {}
  return false;
}

export function isSieuTuyetMenhActive(run, root) {
  return Boolean(root?.sieuTuyetMenh || run?.modData?.thien_dao_thanh_nhan?.sieuTuyetMenh);
}

export function isScalingDifficultyActive(run, root) {
  return Boolean(isTamamoActive(run, root) || isSieuTuyetMenhActive(run, root));
}

export function consumePendingSieuTuyetMenh(run, root) {
  let pending = false;
  try {
    pending = typeof localStorage !== "undefined" && localStorage.getItem(PENDING_SIEU_TM_LS_KEY) === "1";
    if (pending) localStorage.removeItem(PENDING_SIEU_TM_LS_KEY);
  } catch {}
  if (pending && run) {
    if (root && typeof root === "object") { root.sieuTuyetMenh = true; root.hardcoreLocked = true; root.hardcore = true; }
    run.difficulty = "oneLife";
    return true;
  }
  return false;
}

// 5 chặng cân bằng tăng dần theo cảnh giới
export function getTamamoStageIndex(canhGioi) {
  const cg = Number(canhGioi || 0);
  if (cg <= 2) return 1;      // Chặng 1: Luyện Khí – Trúc Cơ (1–2)
  if (cg <= 4) return 2;      // Chặng 2: Kim Đan – Nguyên Anh (3–4)
  if (cg === 5) return 3;     // Chặng 3: Hóa Thần (5)
  if (cg <= 11) return 4;     // Chặng 4: Nhân Tiên – Huyền Tiên (6–11)
  return 5;                   // Chặng 5: Kim Tiên – Thiên Đạo Thánh Nhân (12–17)
}

export function getTamamoDifficultyProfile(canhGioi, tails = 1) {
  const stage = getTamamoStageIndex(canhGioi);
  const fullNineTails = Number(tails || 1) >= 9;

  // Không debuff Đồ rơi / số loại rơi / số lượt rút
  const base = {
    loot: 1,
    lootKinds: 0,
    lootRolls: 0,
    tierSlack: 0,
    enemySmartBuild: 1,
    enemyFullKit: 1,
    rebirthCarry: 0.5,
  };

  let profile;
  if (stage === 1) {
    // Chặng 1: Luyện Khí – Trúc Cơ (Bậc 1–2) · ~30% Tuyệt Mệnh
    profile = {
      stage: 1,
      name: "Chặng 1 · Thiên Đố Sơ Hiện",
      dn: {
        ...base,
        enemyHealth: 1.15,
        enemyDamage: 1.15,
        enemyGear: 1.1,
        escapeCost: 1.35,
        enemyAiBonus: 1,
        enemyEliteMaxAi: 0,
        enemyKitExtra: 0,
        enemyBoostPoints: 0,
        injury: 1.1,
        realmPressure: 1.15,
        cultivationSpeed: 0.88,
        breakthrough: -0.02,
        bottleneckGain: 0.95,
        reward: 0.9,
        buyPrice: 1.08,
        sellRate: 0.92,
        marketGlut: 0.85,
        relic: 1.1,
        incidents: 1.15,
        affinity: 0.85,
        hunt: 1.15,
        nemesis: 1.1,
        craftExp: 1.1,
      },
      congDucBonus: 0.2,
      higherRealmDmgBonus: 0.1,
      allDmgBonus: 0,
      normalEnemyDmgReduce: 0,
      rareMatDropBonus: 0,
      tamMaGainBonus: 0,
    };
  } else if (stage === 2) {
    // Chặng 2: Kim Đan – Nguyên Anh (Bậc 3–4) · ~70% Tuyệt Mệnh
    profile = {
      stage: 2,
      name: "Chặng 2 · Nghịch Thiên Kiếp Nạn",
      dn: {
        ...base,
        enemyHealth: 1.3,
        enemyDamage: 1.25,
        enemyGear: 1.2,
        injury: 1.25,
        escapeCost: 1.6,
        realmPressure: 1.35,
        enemyAiBonus: 1,
        enemyEliteMaxAi: 1,
        enemyKitExtra: 0,
        enemyBoostPoints: 1,
        cultivationSpeed: 0.8,
        breakthrough: -0.08,
        bottleneckGain: 0.88,
        breakthroughAids: 0.85,
        natalGrowth: 0.85,
        reward: 0.82,
        sellRate: 0.85,
        buyPrice: 1.12,
        craftSuccess: -0.03,
        craftExp: 1.3,
        relic: 1.2,
        incidents: 1.25,
        hunt: 1.35,
        nemesis: 1.3,
        affinity: 0.75,
      },
      congDucBonus: 0.3,
      higherRealmDmgBonus: 0.2,
      allDmgBonus: 0,
      normalEnemyDmgReduce: 0,
      rareMatDropBonus: 0,
      tamMaGainBonus: 0,
    };
  } else if (stage === 3) {
    // Chặng 3: Hóa Thần (Bậc 5) · 100% Tuyệt Mệnh gốc (đồ rơi 0%)
    profile = {
      stage: 3,
      name: "Chặng 3 · Tuyệt Mệnh Viên Mãn",
      dn: {
        ...base,
        enemyHealth: 1.35,
        enemyDamage: 1.35,
        enemyGear: 1.3,
        injury: 1.4,
        escapeCost: 2.0,
        realmPressure: 1.6,
        capture: 0.7,
        enemyAiBonus: 1,
        enemyEliteMaxAi: 1,
        enemyKitExtra: 1,
        enemyBoostPoints: 2,
        cultivationSpeed: 0.7,
        breakthrough: -0.1,
        bottleneckGain: 0.8,
        daoHeartBreakthrough: 0.65,
        breakthroughAids: 0.75,
        drugUsesPerRealm: 1,
        natalGrowth: 0.75,
        reward: 0.7,
        marketGlut: 0.6,
        buyPrice: 1.2,
        sellRate: 0.75,
        craftSuccess: -0.06,
        craftExp: 1.4,
        relic: 1.3,
        incidents: 1.4,
        hunt: 1.6,
        rivalFactions: 1.5,
        nemesis: 1.5,
        adminIncome: 0.6,
        affinity: 0.6,
      },
      congDucBonus: 0.45,
      higherRealmDmgBonus: 0.2,
      allDmgBonus: 0,
      normalEnemyDmgReduce: 0.15,
      rareMatDropBonus: 0,
      tamMaGainBonus: 0,
    };
  } else if (stage === 4) {
    // Chặng 4: Nhân Tiên – Huyền Tiên (Bậc 6–11) · ~145% Tuyệt Mệnh
    profile = {
      stage: 4,
      name: "Chặng 4 · Siêu Việt Tuyệt Mệnh",
      dn: {
        ...base,
        enemyHealth: 1.55,
        enemyDamage: 1.5,
        enemyGear: 1.45,
        injury: 1.55,
        escapeCost: 2.2,
        realmPressure: 1.85,
        capture: 0.65,
        enemyAiBonus: 1,
        enemyEliteMaxAi: 1,
        enemyKitExtra: 2,
        enemyBoostPoints: 3,
        cultivationSpeed: 0.6,
        breakthrough: -0.1,
        bottleneckGain: 0.75,
        daoHeartBreakthrough: 0.6,
        breakthroughAids: 0.7,
        drugUsesPerRealm: 1,
        natalGrowth: 0.65,
        reward: 0.6,
        marketGlut: 0.55,
        buyPrice: 1.25,
        sellRate: 0.7,
        craftSuccess: -0.08,
        craftExp: 1.45,
        relic: 1.4,
        incidents: 1.55,
        hunt: 1.75,
        rivalFactions: 1.65,
        nemesis: 1.75,
        adminStrain: 1.55,
        notoriety: 1.55,
        affinity: 0.55,
      },
      congDucBonus: 0.6,
      higherRealmDmgBonus: 0.3,
      allDmgBonus: 0,
      normalEnemyDmgReduce: 0.15,
      rareMatDropBonus: 0.4,
      tamMaGainBonus: 0.2,
    };
  } else {
    // Chặng 5: Kim Tiên – Thiên Đạo Thánh Nhân (Bậc 12–17) · ~200% Tuyệt Mệnh
    profile = {
      stage: 5,
      name: "Chặng 5 · Hồng Hoang Đại Kiếp",
      dn: {
        ...base,
        enemyHealth: 1.8,
        enemyDamage: 1.7,
        enemyGear: 1.6,
        injury: 1.7,
        escapeCost: 2.5,
        realmPressure: 2.1,
        capture: 0.6,
        enemyAiBonus: 1,
        enemyEliteMaxAi: 1,
        enemyKitExtra: 3,
        enemyBoostPoints: 4,
        cultivationSpeed: 0.5,
        breakthrough: -0.12,
        bottleneckGain: 0.7,
        daoHeartBreakthrough: 0.5,
        breakthroughAids: 0.65,
        drugUsesPerRealm: 1,
        natalGrowth: 0.6,
        reward: 0.5,
        marketGlut: 0.5,
        buyPrice: 1.35,
        sellRate: 0.65,
        craftSuccess: -0.08,
        craftExp: 1.5,
        relic: 1.5,
        incidents: 1.75,
        hunt: 2.0,
        rivalFactions: 1.9,
        nemesis: 2.0,
        adminStrain: 1.75,
        notoriety: 1.75,
        affinity: 0.5,
      },
      congDucBonus: 0.75,
      higherRealmDmgBonus: 0.3,
      allDmgBonus: 0.4,
      normalEnemyDmgReduce: 0.15,
      rareMatDropBonus: 0.4,
      tamMaGainBonus: 0.3,
    };
  }

  if (fullNineTails) {
    // Mở đủ 9 đuôi: miễn giảm 60% hiệu ứng bào mòn thương thế + thêm +25% Công Đức
    profile.dn.injury = Number((1 + Math.max(0, profile.dn.injury - 1) * 0.4).toFixed(2));
    profile.congDucBonus = Number((profile.congDucBonus + 0.25).toFixed(2));
  }

  return profile;
}

export function syncTamamoDifficulty(api, run, root) {
  try {
    if (!run || run.ketThuc) return null;
    const stm = isSieuTuyetMenhActive(run, root);
    const tamamo = isTamamoActive(run, root);
    if (!stm && !tamamo) return null;

    if (stm) {
      run.difficulty = "oneLife";
    } else if (tamamo && run.difficulty !== "oneLife") {
      run.difficulty = "hardcore";
    }

    const tails = tamamo ? Number(root?.ngoaiThan?.tails || 1) : 1;
    const prof = getTamamoDifficultyProfile(run.nhanVat?.canhGioi || 0, tails);
    if (stm) {
      prof.dn.rebirthCarry = 0;
    }
    const diffMod = api?.core?.["balance/difficulty"];
    if (diffMod?.DIFFICULTY) {
      Object.assign(diffMod.DIFFICULTY, prof.dn);
    }
    return prof;
  } catch {
    return null;
  }
}

export function formatPasswordModeDaoLoTip(run, root) {
  try {
    if (!run) return "";
    const tamamo = isTamamoActive(run, root);
    const stm = isSieuTuyetMenhActive(run, root);
    if (!tamamo && !stm) return "";
    const tails = tamamo ? Math.max(1, Number(root?.ngoaiThan?.tails || 1)) : 1;
    const prof = getTamamoDifficultyProfile(run.nhanVat?.canhGioi || 0, tails);
    const dn = prof.dn || {};
    const pct = (v) => `${v >= 0 ? "+" : ""}${Math.round(v * 100)}%`;

    let modeLabel = "";
    if (tamamo && stm) modeLabel = "Ngọc Tảo Tiền + Siêu Tuyệt Mệnh (1 Mạng)";
    else if (stm) modeLabel = "Siêu Tuyệt Mệnh (1 Mạng)";
    else modeLabel = "Ngọc Tảo Tiền · Nghịch Thiên";

    const buffs = [];
    if (prof.congDucBonus > 0) buffs.push(`Công Đức ${pct(prof.congDucBonus)}`);
    if (prof.allDmgBonus > 0) buffs.push(`Toàn bộ sát thương ${pct(prof.allDmgBonus)}`);
    else if (prof.higherRealmDmgBonus > 0) buffs.push(`Sát thương vượt cấp ${pct(prof.higherRealmDmgBonus)}`);
    if (prof.normalEnemyDmgReduce > 0) buffs.push(`Giảm sát thương quái thường ${Math.round(prof.normalEnemyDmgReduce * 100)}%`);
    if (prof.rareMatDropBonus > 0) buffs.push(`Rơi nguyên liệu hiếm ${pct(prof.rareMatDropBonus)}`);
    if (prof.tamMaGainBonus > 0) buffs.push(`Tích lũy Tâm Ma ${pct(prof.tamMaGainBonus)}`);
    if (tamamo) {
      buffs.push(`Hồ Tộc ${tails}/9 Đuôi` + (tails >= 9 ? " (Giảm 60% bào mòn thương thế)" : ""));
    }

    const debuffs = [];
    if (stm) debuffs.push("1 Mạng (tử vong kết thúc kiếp, kế thừa 0%, khóa Hardcore)");
    else if (tamamo) debuffs.push("Khóa Hardcore (Thủ Lĩnh đa tầng HP, giảm 50% hồi máu)");
    debuffs.push(`HP địch ×${dn.enemyHealth ?? 1} · ST địch ×${dn.enemyDamage ?? 1} · Đồ địch ×${dn.enemyGear ?? 1}`);
    debuffs.push(`Tốc độ tu luyện ×${dn.cultivationSpeed ?? 1} · Đột phá ${pct(dn.breakthrough ?? 0)}`);
    debuffs.push(`Thương thế ×${dn.injury ?? 1} · Áp lực cảnh giới ×${dn.realmPressure ?? 1} · Chạy trốn ×${dn.escapeCost ?? 1}`);
    debuffs.push(`Giá mua ×${dn.buyPrice ?? 1} · Giá bán ×${dn.sellRate ?? 1} · Thưởng sự kiện ×${dn.reward ?? 1}`);

    return [
      `【${modeLabel}】`,
      `${prof.name}`,
      `• Buff hiện tại: ${buffs.join("; ")}.`,
      `• Debuff hiện tại: ${debuffs.join("; ")}.`,
    ].join("\n");
  } catch {
    return "";
  }
}
