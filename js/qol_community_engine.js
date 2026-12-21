// qol_community_engine.js
// Tích hợp nhẹ: Vật phẩm thay thế (Tách 2->1) + Linh Điền Quản Gia + Vạn Bảo Các + Tam Giáo Tranh Thánh

export const SUB_IMG_BY_LOAI = {
  linh_duoc: "img/items/sub_linh_duoc.webp",
  nguyen_lieu: "img/items/sub_nguyen_lieu.webp",
  yeu_tai: "img/items/sub_yeu_tai.webp",
};
export const SUB_IMG_REL = SUB_IMG_BY_LOAI.linh_duoc;
export const MIN_GIA_BY_PHAM = [1, 10, 50, 250, 800, 3000, 8000, 3000];
export const CG_BY_PHAM = [0, 0, 1, 2, 3, 4, 5, 2];
const LUYEN_HOA_MAX_NAM = [1, 1, 3, 8, 20, 45];

export const SUB_CAT_META = {
  linh_duoc: { key: "duoc", ten: "Vạn Linh Dược Tinh", desc: "Thay thế bất kỳ Linh Dược cùng phẩm cấp trong mọi chức năng luyện đan, chế tạo và tu luyện." },
  nguyen_lieu: { key: "lieu", ten: "Vạn Tài Tinh Hoa", desc: "Thay thế bất kỳ Nguyên Liệu cùng phẩm cấp trong mọi chức năng luyện bảo, cường hóa và nâng phẩm." },
  yeu_tai: { key: "yeu", ten: "Vạn Yêu Tinh Hạch", desc: "Thay thế bất kỳ Yêu Tài / Yêu Đan cùng phẩm cấp trong mọi chức năng chế tạo và bồi dưỡng." },
};

export function getSubItemId(loai, pham) {
  const meta = SUB_CAT_META[loai];
  const p = Math.max(1, Math.min(8, Math.floor(Number(pham) || 1)));
  return meta ? `item.thien_dao_thanh_nhan_thay_the_${meta.key}_p${p}` : "";
}

export function isSubItemId(id) {
  return typeof id === "string" && id.startsWith("item.thien_dao_thanh_nhan_thay_the_");
}

export function buildSubstituteItems() {
  const list = [];
  for (const [loai, meta] of Object.entries(SUB_CAT_META)) {
    for (let p = 1; p <= 8; p++) {
      const id = getSubItemId(loai, p);
      const item = {
        id,
        ten: `${meta.ten} (Phẩm ${p})`,
        loai,
        pham_cap: p,
        canh_gioi: CG_BY_PHAM[p - 1],
        gia: MIN_GIA_BY_PHAM[p - 1],
        he: ["kim", "moc", "thuy", "hoa", "tho"],
        img: SUB_IMG_BY_LOAI[loai] || SUB_IMG_REL,
        tag: ["thay_the", "noi_bo_sub", "chi_luyen"],
        mo_ta: `${meta.desc} (Phẩm ${p} · Tách 2→1 tại Lò Rèn).`,
      };
      if (p === 8) item.goi_y = "Tinh hoa vạn năng Phẩm 8, thay thế tài nguyên cùng loại và phẩm cấp.";
      if (loai === "yeu_tai") {
        item.toc = ["thu"];
        const lcg = Math.min(5, Math.max(1, p));
        item.luyen_hoa = { canh_gioi: lcg, nam: LUYEN_HOA_MAX_NAM[lcg] };
      }
      if (loai === "linh_duoc") {
        const EXP_BY_PHAM = [6, 15, 36, 90, 240, 650, 1800, 5000];
        item.cho_an = { loai: ["linh_thu", "thu", "trung", "khoi_loi", "thi", "hon"], exp: EXP_BY_PHAM[p - 1] || 6 };
      }
      list.push(item);
    }
  }
  return list;
}

export function getRawBagCount(run, itemId) {
  return Math.max(0, Math.floor(Number(run?.nhanVat?.tuiDo?.[itemId] || 0)));
}

export function getSubFallbackInfo(content, itemId) {
  const def = content?.items?.get?.(itemId);
  if (!def) return null;
  const loai = String(def.loai || "");
  if (!SUB_CAT_META[loai]) return null;
  const p = Math.max(1, Math.min(8, Math.floor(Number(def.pham_cap) || 1)));
  const subId = getSubItemId(loai, p);
  return subId && subId !== itemId ? { subId, loai, pham: p } : null;
}

export function countWithSub(run, content, itemId) {
  const own = getRawBagCount(run, itemId);
  if (isSubItemId(itemId)) return own;
  const info = getSubFallbackInfo(content, itemId);
  if (!info) return own;
  return own + getRawBagCount(run, info.subId);
}

export function consumeWithSub(envOrRun, content, itemId, needCount, tuiDoCore) {
  const run = envOrRun?.run || envOrRun;
  const need = Math.max(0, Math.floor(Number(needCount) || 0));
  if (!run?.nhanVat?.tuiDo || need <= 0) return true;
  if (countWithSub(run, content, itemId) < need) return false;

  const take = (id, qty) => {
    if (qty <= 0) return;
    if (tuiDoCore && typeof tuiDoCore.tieuHao === "function" && envOrRun?.run) {
      try { tuiDoCore.tieuHao(envOrRun, id, qty); return; } catch {}
    }
    const cur = getRawBagCount(run, id);
    const next = Math.max(0, cur - qty);
    if (next > 0) run.nhanVat.tuiDo[id] = next;
    else delete run.nhanVat.tuiDo[id];
  };

  const own = getRawBagCount(run, itemId);
  const useOwn = Math.min(own, need);
  take(itemId, useOwn);
  const rem = need - useOwn;
  if (rem > 0) {
    const info = getSubFallbackInfo(content, itemId);
    if (info) take(info.subId, rem);
  }
  return true;
}

export function khongDau(s) {
  return String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

export function ensureQolStore(root) {
  if (!root || typeof root !== "object") return {};
  if (!root.qol || typeof root.qol !== "object") root.qol = {};
  const q = root.qol;
  if (!q.tachExclude || typeof q.tachExclude !== "object") q.tachExclude = {};
  if (!Array.isArray(q.kyGuiOrders)) q.kyGuiOrders = [];
  if (typeof q.autoFarm !== "boolean") q.autoFarm = false;
  if (typeof q.useSubInCraft !== "boolean") q.useSubInCraft = true;
  if (typeof q.autoSplit !== "boolean") q.autoSplit = false;
  if (!Array.isArray(q.autoSplitCats)) q.autoSplitCats = [];
  if (!Array.isArray(q.autoSplitPhams)) q.autoSplitPhams = [1, 2, 3, 4];
  if (typeof q.farmFamId !== "string") q.farmFamId = "";
  if (typeof q.lastBatchNam !== "number" || !Number.isFinite(q.lastBatchNam)) q.lastBatchNam = 0;
  if (typeof q.lastLuanDaoNam !== "number" || !Number.isFinite(q.lastLuanDaoNam)) q.lastLuanDaoNam = -999;
  if (!q.luanDaoStats || typeof q.luanDaoStats !== "object") q.luanDaoStats = { wins: 0, total: 0 };
  if (typeof q.autoNpcCleanup !== "boolean") q.autoNpcCleanup = true;
  if (typeof q.autoSkipGreenCombat !== "boolean") q.autoSkipGreenCombat = true;
  if (typeof q.lastNpcCleanupYear !== "number" || !Number.isFinite(q.lastNpcCleanupYear)) q.lastNpcCleanupYear = -999;
  return q;
}

// --- Tam Giáo Tranh Thánh: Tìm địa danh gần nhất ---
export function timDiaDanhGanNhat(api, run, keyword = "", limit = 12) {
  if (!run || !api?.world) return [];
  const curId = run.viTri;
  const slotsMap = api.world.slots;
  if (!curId || !slotsMap) return [];
  const curSlot = typeof slotsMap.get === "function" ? slotsMap.get(curId) : slotsMap[curId];
  if (!curSlot) return [];
  const discovered = new Set(Array.isArray(run.daKhamPha) ? run.daKhamPha : []);
  const q = khongDau(keyword);
  const out = [];
  const entries = typeof slotsMap.entries === "function" ? slotsMap.entries() : Object.entries(slotsMap);
  for (const [sid, sl] of entries) {
    if (!sl || sid === curId) continue;
    const info = (typeof api.world.info === "function" && (!api.world.hasSlot || api.world.hasSlot(sid))) ? (() => { try { return api.world.info(sid); } catch { return null; } })() : null;
    const ten = info?.ten || sl.ten || sid;
    const loai = info?.loai || sl.loai || "";
    if (q) {
      const hay = khongDau(`${ten} ${loai} ${sid}`);
      if (!hay.includes(q)) continue;
    }
    const dx = Number(sl.x || 0) - Number(curSlot.x || 0);
    const dy = Number(sl.y || 0) - Number(curSlot.y || 0);
    const dist = Math.hypot(dx, dy);
    const known = discovered.has(sid);
    let dir = "";
    if (dist > 1) {
      const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
      if (ang >= -22.5 && ang < 22.5) dir = "Đông";
      else if (ang >= 22.5 && ang < 67.5) dir = "Đông Nam";
      else if (ang >= 67.5 && ang < 112.5) dir = "Nam";
      else if (ang >= 112.5 && ang < 157.5) dir = "Tây Nam";
      else if (ang >= 157.5 || ang < -157.5) dir = "Tây";
      else if (ang >= -157.5 && ang < -112.5) dir = "Tây Bắc";
      else if (ang >= -112.5 && ang < -67.5) dir = "Bắc";
      else dir = "Đông Bắc";
    }
    out.push({ slotId: sid, ten, loai, dist: Math.round(dist), known, dir });
  }
  out.sort((a, b) => (a.known === b.known ? a.dist - b.dist : a.known ? -1 : 1));
  return out.slice(0, limit);
}

// --- Vạn Bảo Các: Kiểm tra độ ế chợ (market_glut) ---
export function checkMarketGlutInfo(api, run, itemId) {
  try {
    const mg = api?.core?.["core/world/market_glut"];
    if (!mg || !run) return null;
    const curSlot = run.viTri;
    const nation = api?.world?.info?.(curSlot)?.quocGia || "";
    const def = api?.content?.items?.get?.(itemId);
    if (!def) return null;
    const room = typeof mg.glutRoom === "function" ? mg.glutRoom({ run, world: api.world, content: api.content }, nation, def) : null;
    const tier = typeof mg.glutTier === "function" ? mg.glutTier(run, nation, def) : 0;
    const ratio = typeof mg.marketGlutPrice === "function" ? mg.marketGlutPrice(run, nation, def) : 1;
    return { nation, room, tier, ratio };
  } catch {
    return null;
  }
}

// --- Linh Điền Quản Gia: Tính dồn Bế Quan + Chăm Linh Điền Động Phủ ---
export function autoHarvestAndReplantLinhDien(api, run, addItemFn, env) {
  if (!run || run.ketThuc || !run.nhanVat || !run.noiChon) return { harvested: 0, replanted: 0 };
  const nv = run.nhanVat;
  const nowNam = Number(run.nam || 0);
  const dp = api?.core?.["core/progress/dong_phu"];
  const ctx = { run, world: api?.world, content: api?.content, rngFor: env?.rngFor };
  let harvested = 0, replanted = 0;
  try {
    for (const [, place] of Object.entries(run.noiChon)) {
      if (!place || place.chuNhan !== "nguoi_choi" || !place.dongPhu) continue;
      const linhDien = place.dongPhu.linhDien;
      if (!Array.isArray(linhDien) || linhDien.length === 0) continue;
      for (let i = linhDien.length - 1; i >= 0; i--) {
        const b = linhDien[i];
        if (!b || !b.item) continue;
        const chinNam = Number(b.chinNam || 0);
        if (chinNam > nowNam) continue;
        const itemId = b.item;
        const yieldCount = 3;
        if (typeof addItemFn === "function") {
          addItemFn(run, itemId, yieldCount);
        } else {
          nv.tuiDo = nv.tuiDo || {};
          nv.tuiDo[itemId] = (Number(nv.tuiDo[itemId] || 0)) + yieldCount;
        }
        harvested += yieldCount;
        if (getRawBagCount(run, itemId) > 0 && !isSubItemId(itemId)) {
          nv.tuiDo[itemId] = Number(nv.tuiDo[itemId] || 0) - 1;
          if (nv.tuiDo[itemId] <= 0) delete nv.tuiDo[itemId];
          let growYears = 8;
          try {
            if (dp && typeof dp.sowYears === "function") {
              const y = Number(dp.sowYears(ctx, itemId));
              if (Number.isFinite(y) && y > 0) growYears = y;
            }
          } catch {}
          b.chinNam = nowNam + growYears;
          replanted++;
        } else {
          linhDien.splice(i, 1);
        }
      }
    }
  } catch {}
  return { harvested, replanted };
}


// --- Tối Ưu NPC: Dọn NPC chết & NPC xa không có quan hệ (ưu tiên xa nhất trước) ---
export function getNpcCleanupStats(run) {
  const npcs = run?.npc || {};
  let total = 0, living = 0, chuaGap = 0;
  for (const id in npcs) {
    const n = npcs[id];
    if (!n) continue;
    total++;
    if (n.song) {
      living++;
      if (n.chuaGap) chuaGap++;
    }
  }
  return { total, living, chuaGap };
}

export function cleanupDistantUnrelatedNpcs(api, run, opts = {}) {
  if (!run || run.ketThuc || !run.npc || typeof run.npc !== "object") {
    return { deletedDead: 0, deletedUnrelated: 0, remainingLiving: 0, remainingTotal: 0 };
  }
  const npcs = run.npc;
  const protectedSet = new Set();
  try {
    const npcLife = api?.core?.["core/character/npc_life"];
    if (npcLife && typeof npcLife.protectedIds === "function") {
      const p = npcLife.protectedIds(run);
      if (p) for (const id of p) protectedSet.add(id);
    }
  } catch {}
  if (Array.isArray(run.followers)) {
    for (const id of run.followers) if (id) protectedSet.add(id);
  }
  if (run.mainConsort) protectedSet.add(run.mainConsort);

  // Bảo vệ các NPC được mod tham chiếu trong modData (Trả ơn, Tam Thi, Đạo Tràng, Ngoại Thần, Hồ Tộc...)
  try {
    const seen = new Set();
    const scanModRefs = (val, depth = 0) => {
      if (!val || depth > 5) return;
      if (typeof val === "string") {
        if (npcs[val]) protectedSet.add(val);
        return;
      }
      if (typeof val !== "object" || seen.has(val)) return;
      seen.add(val);
      if (Array.isArray(val)) {
        for (let i = 0; i < val.length; i++) scanModRefs(val[i], depth + 1);
      } else {
        for (const k in val) {
          if (npcs[k]) protectedSet.add(k);
          scanModRefs(val[k], depth + 1);
        }
      }
    };
    if (run.modData) scanModRefs(run.modData, 0);
  } catch {}

  const slotsMap = api?.world?.slots;
  const getSlot = (sid) => {
    if (!sid || !slotsMap) return null;
    return typeof slotsMap.get === "function" ? slotsMap.get(sid) : slotsMap[sid];
  };
  const curSlot = getSlot(run.viTri);
  const distFromPlayer = (sid) => {
    if (!sid || !curSlot) return 999999;
    if (sid === run.viTri) return 0;
    const sl = getSlot(sid);
    if (!sl || typeof sl.x !== "number" || typeof sl.y !== "number") return 999999;
    return Math.hypot(sl.x - Number(curSlot.x || 0), sl.y - Number(curSlot.y || 0));
  };

  let playerSect = "";
  try {
    const monPhai = run.flags?.mon_phai;
    if (typeof monPhai === "string") {
      playerSect = api?.world?.info?.(monPhai)?.diaDanh?.id || "";
    }
  } catch {}

  const isHardProtected = (id, npc) => {
    if (!npc) return true;
    if (protectedSet.has(id)) return true;
    if (npc.laCoDinh || npc.modProtected) return true;
    if (id.startsWith("npc.thien_dao_") || id.startsWith("npc.hh_")) return true;
    if (npc.seat || npc.pinned || npc.clanGuest) return true;
    if (Array.isArray(npc.bonds) && npc.bonds.length > 0) return true;
    if (npc.no || npc.lifeEvent) return true;
    return false;
  };

  const isInNhanMachWithRelation = (npc) => {
    if (!npc || npc.chuaGap) return false;
    const dp = npc.danhPhan || "quen_biet";
    if (dp !== "quen_biet") return true; // đạo lữ, tri kỷ, sư phụ, đệ tử, bạn, kẻ thù, ân nhân...
    if (Math.abs(Number(npc.haoCam || 0)) >= 10) return true;
    return false;
  };

  let deletedDead = 0;
  let deletedUnrelated = 0;
  const tier0 = []; // chưa gặp (không trong bảng nhân mạch) & xa người chơi
  const tier1 = []; // quen biết sơ giao (không quan hệ sâu, không có hảo cảm đáng kể) & xa người chơi
  let livingCount = 0;

  for (const id of Object.keys(npcs)) {
    const npc = npcs[id];
    if (!npc) { delete npcs[id]; continue; }
    if (!npc.song) {
      if (!isHardProtected(id, npc)) {
        delete npcs[id];
        deletedDead++;
      }
      continue;
    }
    livingCount++;
    if (isHardProtected(id, npc)) continue;
    if (isInNhanMachWithRelation(npc)) continue;
    if (npc.viTri === run.viTri) continue;
    if (playerSect && npc.theLuc === playerSect) continue;

    const d = distFromPlayer(npc.viTri);
    if (npc.chuaGap) {
      tier0.push({ id, dist: d, nam: Number(npc.namGap || 0) });
    } else if ((npc.danhPhan || "quen_biet") === "quen_biet" && !Object.keys(npc.bag || {}).length) {
      tier1.push({ id, dist: d, nam: Number(npc.namGapCuoi ?? npc.namGap ?? 0) });
    }
  }

  // Ưu tiên xóa NPC ở xa người chơi nhất trước, cùng khoảng cách thì xóa người gặp lâu nhất
  tier0.sort((a, b) => (b.dist - a.dist) || (a.nam - b.nam));
  tier1.sort((a, b) => (b.dist - a.dist) || (a.nam - b.nam));

  const targetLiving = Math.max(30, Number(opts.targetLiving || 65));
  const maxTier0 = Math.max(0, Number(opts.maxUnmet ?? 15));
  const maxTier1 = Math.max(0, Number(opts.maxCasual ?? 25));
  // Thu hẹp NPC chưa gặp không quan hệ ở xa (giữ tối đa maxTier0 hoặc khi tổng NPC sống <= targetLiving)
  let tier0Left = tier0.length;
  for (const item of tier0) {
    if (livingCount <= targetLiving && tier0Left <= maxTier0) break;
    delete npcs[item.id];
    deletedUnrelated++;
    livingCount--;
    tier0Left--;
  }
  // Thu hẹp NPC quen biết sơ giao không quan hệ/hảo cảm thấp ở xa (giữ tối đa maxTier1)
  const softCap = targetLiving + 10;
  let tier1Left = tier1.length;
  for (const item of tier1) {
    if (livingCount <= softCap && tier1Left <= maxTier1) break;
    delete npcs[item.id];
    deletedUnrelated++;
    livingCount--;
    tier1Left--;
  }

  const remainingTotal = Object.keys(npcs).length;
  return { deletedDead, deletedUnrelated, remainingLiving: livingCount, remainingTotal };
}

export function processQolTimeTick(api, env, ensureRootStore, ensureQol, addItemFn) {
  let run = env?.run || null; if (!run) { try { run = api?.state?.()?.run || api?.game?.readRun?.() || null; } catch {} }
  if (!run || run.ketThuc || !run.nhanVat) return;
  const root = ensureRootStore(run);
  const q = ensureQol(root);
  const nowNam = Number(run.nam || 0);
  // 1. Tự động thu hoạch & trồng lại Linh Điền tại Động Phủ (chạy kể cả khi không bế quan)
  if (q.autoFarm && nowNam !== q.lastFarmCheckNam) {
    q.lastFarmCheckNam = nowNam;
    const farmRes = autoHarvestAndReplantLinhDien(api, run, addItemFn, env);
    if (farmRes && farmRes.harvested > 0) {
      try {
        api?.ui?.toast?.(`🌱 Tự động thu hoạch +${farmRes.harvested} linh dược${farmRes.replanted > 0 ? `, đã trồng lại ${farmRes.replanted} luống` : ""}.`);
      } catch {}
    }
  }
  if (!q.lastBatchNam) {
    q.lastBatchNam = nowNam;
    return;
  }
  const namXuLy = Math.max(0, nowNam - q.lastBatchNam);
  if (namXuLy < 0.2) return; // chamMot: tránh chạy vi mô quá dày
  q.lastBatchNam = nowNam;

  // 2. Xử lý Ký Gửi Mua / Treo Giá Nguyên Liệu Hiếm (Vạn Bảo Các)
  if (q.kyGuiOrders.length > 0) {
    const nextOrders = [];
    for (const ord of q.kyGuiOrders) {
      if (!ord || ord.remYears <= 0) continue;
      ord.remYears = Math.max(0, ord.remYears - namXuLy);
      const def = api?.content?.items?.get?.(ord.itemId);
      const baseGia = Math.max(10, Number(def?.gia || 500));
      const mult = Math.max(1, Number(ord.offerGia || baseGia) / baseGia);
      const pYear = Math.min(0.85, 0.14 * mult);
      const rollP = 1 - Math.pow(1 - pYear, Math.min(10, namXuLy));
      if (Math.random() < rollP) {
        addItemFn(run, ord.itemId, ord.count || 1);
        try {
          api.ui?.toast?.(`📦 Ký gửi mua thành công: +${ord.count || 1} ${def?.ten || ord.itemId}!`);
        } catch {}
      } else if (ord.remYears > 0) {
        nextOrders.push(ord);
      } else {
        // Hoàn lại 100% linh thạch khi hết hạn treo giá
        run.nhanVat.linhThach = (run.nhanVat.linhThach || 0) + Math.max(0, Number(ord.escrow || 0));
        try {
          api.ui?.toast?.(`⏳ Hết hạn treo giá mua ${def?.ten || ord.itemId} — hoàn ${(ord.escrow || 0).toLocaleString()} Linh Thạch.`);
        } catch {}
      }
    }
    q.kyGuiOrders = nextOrders;
  }

  // 3. Tự động dọn NPC chết & NPC xa không có quan hệ mỗi 10 năm
  globalThis.__tdAutoSkipGreenCombat = q.autoSkipGreenCombat !== false;
  if (q.autoNpcCleanup !== false) {
    if (q.lastNpcCleanupYear < -100) {
      const cnt = Object.keys(run.npc || {}).length;
      q.lastNpcCleanupYear = cnt > 120 ? Math.floor(nowNam) - 10 : Math.floor(nowNam);
    }
    if (Math.floor(nowNam) - q.lastNpcCleanupYear >= 10) {
      q.lastNpcCleanupYear = Math.floor(nowNam);
      cleanupDistantUnrelatedNpcs(api, run, { targetLiving: 100 });
    }
  }
}

export function registerQolActions(modApi, api, deps) {
  const { ensureRootStore, ensureDaoState, applyCongDuc, tuiDoCore } = deps;

  const addItem = (envOrRun, itemId, qty) => {
    const run = envOrRun?.run || envOrRun;
    if (tuiDoCore && typeof tuiDoCore.nhanVaoTui === "function" && envOrRun?.run) {
      try { tuiDoCore.nhanVaoTui(envOrRun, itemId, qty, "other"); return; } catch {}
    }
    run.nhanVat.tuiDo[itemId] = getRawBagCount(run, itemId) + qty;
  };

  modApi.addAction("toggle_use_sub_craft", (env, arg) => {
    const run = env?.run;
    if (!run || run.ketThuc) return "khong_tick";
    const root = ensureRootStore(run);
    const q = ensureQolStore(root);
    const next = typeof arg?.value === "boolean" ? arg.value : !(q.useSubInCraft !== false);
    q.useSubInCraft = next;
    try {
      api?.ui?.toast?.(next ? "Đã BẬT dùng vật phẩm thay thế khi Luyện chế." : "Đã TẮT dùng vật phẩm thay thế khi Luyện chế.");
    } catch {}
    return "khong_tick";
  });

  modApi.addAction("tach_thay_the", (env, arg) => {
    const run = env?.run;
    if (!run || run.ketThuc || !run.nhanVat?.tuiDo) return "khong_tick";
    const root = ensureRootStore(run);
    const q = ensureQolStore(root);
    const itemsMap = api.content?.items;
    if (!itemsMap) return "khong_tick";

    if (arg?.mode === "all") {
      const catFilter = arg?.cat || "all";
      const phamFilter = Number(arg?.pham || 0);
      let totalSplit = 0;
      const entries = Object.entries(run.nhanVat.tuiDo);
      const lockedSet = new Set(Array.isArray(run.nhanVat.lockedItems) ? run.nhanVat.lockedItems : []);
      for (const [id, rawCnt] of entries) {
        if (isSubItemId(id) || q.tachExclude[id] || lockedSet.has(id)) continue;
        const cnt = Math.floor(Number(rawCnt) || 0);
        if (cnt < 2) continue;
        const def = itemsMap.get(id);
        if (!def) continue;
        const loai = String(def.loai || "");
        if (!SUB_CAT_META[loai]) continue;
        if (catFilter !== "all" && loai !== catFilter) continue;
        const p = Math.max(1, Math.min(8, Math.floor(Number(def.pham_cap) || 1)));
        if (phamFilter > 0 && p !== phamFilter) continue;
        const subId = getSubItemId(loai, p);
        if (!subId || !itemsMap.has(subId)) continue;
        const pairs = Math.floor(cnt / 2);
        if (pairs <= 0) continue;
        consumeWithSub(env, api.content, id, pairs * 2, tuiDoCore);
        addItem(env, subId, pairs);
        totalSplit += pairs;
      }
      api.ui?.toast?.(totalSplit > 0 ? `⚗️ Đã tách tất cả tạo +${totalSplit} vật phẩm thay thế!` : "Không có vật phẩm đủ cặp (≥2, chưa loại trừ) để tách.");
      return "khong_tick";
    }

    const id = arg?.itemId;
    if (!id || isSubItemId(id)) return "khong_tick";
    if (Array.isArray(run.nhanVat.lockedItems) && run.nhanVat.lockedItems.includes(id)) {
      api.ui?.toast?.("Vật phẩm đang khóa, không thể tách.");
      return "khong_tick";
    }
    const cnt = getRawBagCount(run, id);
    if (cnt < 2) {
      api.ui?.toast?.("Cần ít nhất 2 vật phẩm cùng loại để tách.");
      return "khong_tick";
    }
    const def = itemsMap.get(id);
    const loai = String(def?.loai || "");
    if (!SUB_CAT_META[loai]) return "khong_tick";
    const p = Math.max(1, Math.min(8, Math.floor(Number(def?.pham_cap) || 1)));
    const subId = getSubItemId(loai, p);
    if (!subId || !itemsMap.has(subId)) return "khong_tick";
    const pairs = arg?.max ? Math.floor(cnt / 2) : 1;
    consumeWithSub(env, api.content, id, pairs * 2, tuiDoCore);
    addItem(env, subId, pairs);
    const subDef = itemsMap.get(subId);
    api.ui?.toast?.(`⚗️ Tách ${pairs * 2}× ${def.ten} → +${pairs}× ${subDef?.ten || subId}!`);
    return "khong_tick";
  });

  modApi.addAction("toggle_tach_exclude", (env, arg) => {
    const run = env?.run;
    if (!run || !arg?.itemId) return "khong_tick";
    const q = ensureQolStore(ensureRootStore(run));
    if (q.tachExclude[arg.itemId]) delete q.tachExclude[arg.itemId];
    else q.tachExclude[arg.itemId] = true;
    return "khong_tick";
  });

  let _inAutoSplit = false;
  const _runAutoSplit = (env, forceManual = false) => {
    if (_inAutoSplit) return 0;
    const run = env?.run;
    if (!run || run.ketThuc || !run.nhanVat?.tuiDo) return 0;
    const root = ensureRootStore(run);
    const q = ensureQolStore(root);
    if (!forceManual && !q.autoSplit) return 0;
    const itemsMap = api.content?.items;
    if (!itemsMap) return 0;
    const cats = Array.isArray(q.autoSplitCats) && q.autoSplitCats.length ? new Set(q.autoSplitCats) : null;
    const phams = Array.isArray(q.autoSplitPhams) && q.autoSplitPhams.length ? new Set(q.autoSplitPhams.map(Number)) : new Set([1, 2, 3, 4]);
    const lockedSet = new Set(Array.isArray(run.nhanVat.lockedItems) ? run.nhanVat.lockedItems : []);
    const entries = Object.entries(run.nhanVat.tuiDo);
    let totalSplit = 0;
    _inAutoSplit = true;
    try {
      for (const [id, rawCnt] of entries) {
        if (isSubItemId(id) || q.tachExclude[id] || lockedSet.has(id)) continue;
        const cnt = Math.floor(Number(rawCnt) || 0);
        if (cnt < 2) continue;
        const def = itemsMap.get(id);
        if (!def) continue;
        const loai = String(def.loai || "");
        if (!SUB_CAT_META[loai]) continue;
        if (cats && !cats.has(loai)) continue;
        const p = Math.max(1, Math.min(8, Math.floor(Number(def.pham_cap) || 1)));
        if (p >= 7) continue;
        if (p === 6 && (globalThis.__tdCraftableIds?.has?.(id) || def.xuat_xu === "che_tao" || String(id).includes("_hoan_chinh"))) continue;
        if (!phams.has(p)) continue;
        const subId = getSubItemId(loai, p);
        if (!subId || !itemsMap.has(subId)) continue;
        const pairs = Math.floor(cnt / 2);
        if (pairs <= 0) continue;
        consumeWithSub(env, api.content, id, pairs * 2, tuiDoCore);
        addItem(env, subId, pairs);
        totalSplit += pairs;
      }
    } catch {} finally {
      _inAutoSplit = false;
    }
    return totalSplit;
  };

  modApi.addAction("toggle_auto_split", (env, arg) => {
    const run = env?.run;
    if (!run || run.ketThuc) return "khong_tick";
    const root = ensureRootStore(run);
    const q = ensureQolStore(root);
    const mode = arg?.mode || "toggle";
    if (mode === "toggle") {
      q.autoSplit = typeof arg?.value === "boolean" ? arg.value : !q.autoSplit;
      if (q.autoSplit) {
        const n = _runAutoSplit(env, true);
        api?.ui?.toast?.(n > 0 ? `⚙️ Đã BẬT Tự Tách Thay Thế & quét tạo +${n} vật phẩm thay thế.` : "⚙️ Đã BẬT Tự Tách Thay Thế (sẽ tự tách khi nhận đồ mới khớp bộ lọc).");
      } else {
        api?.ui?.toast?.("Đã TẮT Tự Tách Thay Thế.");
      }
    } else if (mode === "cat" && arg?.cat) {
      const set = new Set(Array.isArray(q.autoSplitCats) ? q.autoSplitCats : []);
      if (set.has(arg.cat)) set.delete(arg.cat); else set.add(arg.cat);
      q.autoSplitCats = [...set];
    } else if (mode === "pham" && arg?.pham) {
      const ph = Number(arg.pham);
      const set = new Set(Array.isArray(q.autoSplitPhams) ? q.autoSplitPhams.map(Number) : [1, 2, 3, 4]);
      if (set.has(ph)) set.delete(ph); else set.add(ph);
      q.autoSplitPhams = [...set].sort((a, b) => a - b);
    }
    return "khong_tick";
  });

  modApi.addAction("scan_auto_split", (env) => {
    const run = env?.run;
    if (!run || run.ketThuc) return "khong_tick";
    const n = _runAutoSplit(env, true);
    api?.ui?.toast?.(n > 0 ? `⚗️ Quét hoàn tất: đã tự tách tạo +${n} vật phẩm thay thế!` : "Quét xong: không có vật phẩm khớp bộ lọc (≥2, chưa loại trừ).");
    return "khong_tick";
  });

  try {
    modApi.patch("core/character/tui_do", "nhanVaoTui", (orig) => {
      return function patchedNhanVaoTui(env, ...rest) {
        const res = orig.call(this, env, ...rest);
        try {
          if (!_inAutoSplit && env?.run && !env.run.ketThuc) {
            const root = ensureRootStore(env.run);
            if (root?.qol?.autoSplit) {
              _runAutoSplit(env, false);
            }
          }
        } catch {}
        return res;
      };
    });
  } catch {}


  modApi.addAction("toggle_auto_farm", (env, arg) => {
    const run = env?.run;
    if (!run) return "khong_tick";
    const q = ensureQolStore(ensureRootStore(run));
    if (typeof arg?.autoFarm === "boolean") q.autoFarm = arg.autoFarm;
    else q.autoFarm = !q.autoFarm;
    if (typeof arg?.farmFamId === "string") q.farmFamId = arg.farmFamId;
    let extra = "";
    if (q.autoFarm) {
      const farmRes = autoHarvestAndReplantLinhDien(api, run, (r, id, qty) => addItem(r, id, qty), env);
      if (farmRes && farmRes.harvested > 0) {
        extra = ` (Thu ngay +${farmRes.harvested} cây${farmRes.replanted > 0 ? `, trồng lại ${farmRes.replanted} luống` : ""})`;
      }
      q.lastFarmCheckNam = Number(run.nam || 0);
    }
    api.ui?.toast?.(q.autoFarm ? `🌱 Đã bật Tự Động Chăm Linh Điền tại Động Phủ (chạy kể cả khi không bế quan)${extra}.` : "Đã tắt Tự Động Chăm Linh Điền.");
    return "khong_tick";
  });

  modApi.addAction("ky_gui_mua", (env, arg) => {
    const run = env?.run;
    if (!run || run.ketThuc || !run.nhanVat) return "khong_tick";
    const q = ensureQolStore(ensureRootStore(run));
    if (arg?.cancelIdx !== undefined) {
      const idx = Number(arg.cancelIdx);
      const ord = q.kyGuiOrders[idx];
      if (ord) {
        run.nhanVat.linhThach = (run.nhanVat.linhThach || 0) + Math.max(0, Number(ord.escrow || 0));
        q.kyGuiOrders.splice(idx, 1);
        api.ui?.toast?.(`Đã hủy ký gửi mua và hoàn ${(ord.escrow || 0).toLocaleString()} Linh Thạch.`);
      }
      return "khong_tick";
    }
    const itemId = String(arg?.itemId || "");
    const count = Math.max(1, Math.min(20, Math.floor(Number(arg?.count || 1))));
    const years = Math.max(1, Math.min(20, Math.floor(Number(arg?.years || 3))));
    const def = api.content?.items?.get?.(itemId);
    if (!def) {
      api.ui?.toast?.("Không tìm thấy vật phẩm muốn ký gửi.");
      return "khong_tick";
    }
    const _kgPh = Math.max(1, Number(def.pham_cap || 1));
    if (_kgPh >= 7 || (_kgPh === 6 && (globalThis.__tdCraftableIds?.has?.(def.id) || def.xuat_xu === "che_tao" || String(def.id).includes("_hoan_chinh")))) {
      api.ui?.toast?.("Vật phẩm phẩm 7–8 hoặc đồ phải chế tạo phẩm 6 không thể ký gửi tại Vạn Bảo Các.");
      return "khong_tick";
    }
    const offerEach = Math.max(10, Math.floor(Number(arg?.offerGia || def.gia || 100)));
    const total = offerEach * count;
    if ((run.nhanVat.linhThach || 0) < total) {
      api.ui?.toast?.(`Cần ${total.toLocaleString()} Linh Thạch ký quỹ.`);
      return "khong_tick";
    }
    if (q.kyGuiOrders.length >= 6) {
      api.ui?.toast?.("Tối đa 6 đơn ký gửi mua cùng lúc.");
      return "khong_tick";
    }
    run.nhanVat.linhThach -= total;
    q.kyGuiOrders.push({ itemId, count, offerGia: offerEach, escrow: total, remYears: years });
    api.ui?.toast?.(`📜 Đã treo bảng thu mua ${count}× ${def.ten} (${offerEach.toLocaleString()} LT/món · ${years} năm).`);
    return "khong_tick";
  });

  modApi.addAction("luan_dao_3_hiep", (env) => {
    const run = env?.run;
    const nv = run?.nhanVat;
    if (!run || run.ketThuc || !nv) return "khong_tick";
    const root = ensureRootStore(run);
    const q = ensureQolStore(root);
    const now = Number(run.nam || 0);
    if (now - q.lastLuanDaoNam < 3) {
      const wait = Math.max(0.1, 3 - (now - q.lastLuanDaoNam)).toFixed(1);
      api.ui?.toast?.(`Cần tĩnh tâm ${wait} năm nữa mới có thể Luận Đạo tiếp.`);
      return "khong_tick";
    }
    q.lastLuanDaoNam = now;
    const cs = nv.chiSo || {};
    const cg = Math.max(0, Number(nv.canhGioi || 0));
    const req = 14 + cg * 5;
    const r1 = (Number(cs.ngo_tinh || 10) + Math.random() * 10) >= req;
    const r2 = (Number(cs.than_thuc || 10) + Math.random() * 10) >= req;
    const r3 = (Number(cs.dao_tam || 10) + Math.random() * 10) >= req;
    const wins = (r1 ? 1 : 0) + (r2 ? 1 : 0) + (r3 ? 1 : 0);
    q.luanDaoStats.total = (q.luanDaoStats.total || 0) + 1;
    if (wins >= 2) q.luanDaoStats.wins = (q.luanDaoStats.wins || 0) + 1;
    const cd = wins === 3 ? 35 : wins === 2 ? 20 : wins === 1 ? 8 : 3;
    const tmRed = wins >= 2 ? (wins === 3 ? 6 : 3) : 1;
    if (typeof applyCongDuc === "function") {
      applyCongDuc(run, cd, `Tam Giáo Luận Đạo (${wins}/3 hiệp thắng)`, "luan_dao", api, ensureRootStore, ensureDaoState, root);
    }
    if (nv.chiSo) {
      if (wins >= 2) nv.chiSo.dao_tam = (nv.chiSo.dao_tam || 0) + (wins === 3 ? 2 : 1);
      nv.chiSo.tam_ma = Math.max(0, (nv.chiSo.tam_ma || 0) - tmRed);
    }
    api.ui?.toast?.(`🗣️ Luận Đạo 3 Hiệp (Lập:${r1 ? "✓" : "✗"} Phá:${r2 ? "✓" : "✗"} Hóa:${r3 ? "✓" : "✗"}) → +${cd} Công Đức, -${tmRed} Tâm Ma${wins >= 2 ? `, +${wins === 3 ? 2 : 1} Đạo Tâm` : ""}!`);
    return "khong_tick";
  });

  modApi.addAction("toggle_auto_skip_green_combat", (env, arg) => {
    const run = env?.run;
    if (!run || run.ketThuc) return "khong_tick";
    const root = ensureRootStore(run);
    const q = ensureQolStore(root);
    const next = typeof arg?.value === "boolean" ? arg.value : !(q.autoSkipGreenCombat !== false);
    q.autoSkipGreenCombat = next;
    globalThis.__tdAutoSkipGreenCombat = next;
    try {
      api?.ui?.toast?.(next ? "⚡ Đã BẬT Tốc Chiến & Bỏ Qua mọi trận thắng (kể cả Đầu Đàn)." : "Đã TẮT Tốc Chiến & Bỏ Qua tự động.");
    } catch {}
    return "khong_tick";
  });

  modApi.addAction("toggle_auto_npc_cleanup", (env, arg) => {
    const run = env?.run;
    if (!run || run.ketThuc) return "khong_tick";
    const root = ensureRootStore(run);
    const q = ensureQolStore(root);
    const next = typeof arg?.value === "boolean" ? arg.value : !(q.autoNpcCleanup !== false);
    q.autoNpcCleanup = next;
    try {
      api?.ui?.toast?.(next ? "🧹 Đã BẬT tự động dọn NPC xa không quan hệ mỗi 10 năm." : "Đã TẮT tự động dọn NPC mỗi 10 năm.");
    } catch {}
    return "khong_tick";
  });

  modApi.addAction("qol_cleanup_npcs", (env) => {
    const run = env?.run;
    if (!run || run.ketThuc) return "khong_tick";
    const root = ensureRootStore(run);
    const q = ensureQolStore(root);
    q.lastNpcCleanupYear = Math.floor(Number(run.nam || 0));
    const res = cleanupDistantUnrelatedNpcs(api, run, { targetLiving: 100 });
    try {
      const totalDel = res.deletedDead + res.deletedUnrelated;
      api?.ui?.toast?.(
        totalDel > 0
          ? `🧹 Đã dọn ${totalDel} NPC (${res.deletedDead} đã mất, ${res.deletedUnrelated} xa & không quan hệ). Còn ${res.remainingLiving} NPC sống.`
          : `🧹 Đã kiểm tra: hiện có ${res.remainingLiving} NPC sống, chưa cần dọn thêm.`
      );
    } catch {}
    return "khong_tick";
  });
}


export function isUseSubInCraftEnabled(run, modId = "thien_dao_thanh_nhan") {
  try {
    const q = run?.modData?.[modId]?.qol;
    return q ? q.useSubInCraft !== false : true;
  } catch {
    return true;
  }
}

export function setUseSubInCraftEnabled(run, modId = "thien_dao_thanh_nhan", val = true) {
  if (!run || typeof run !== "object") return false;
  if (!run.modData || typeof run.modData !== "object") run.modData = {};
  if (!run.modData[modId] || typeof run.modData[modId] !== "object") run.modData[modId] = {};
  const q = ensureQolStore(run.modData[modId]);
  q.useSubInCraft = Boolean(val);
  return q.useSubInCraft;
}

export function getPlayerStorageMaps(run) {
  const stores = [];
  if (!run || typeof run !== "object") return stores;
  const nv = run.nhanVat;
  if (nv?.choCat && typeof nv.choCat === "object") {
    stores.push({ kind: "choCat", map: nv.choCat });
  }
  const noiChon = run.noiChon;
  if (noiChon && typeof noiChon === "object") {
    const curSlot = run.viTri;
    if (curSlot && noiChon[curSlot]?.chuNhan === "nguoi_choi" && noiChon[curSlot]?.dongPhu?.kho) {
      stores.push({ kind: "dongPhuCur", map: noiChon[curSlot].dongPhu.kho });
    }
    for (const [sid, place] of Object.entries(noiChon)) {
      if (sid === curSlot) continue;
      if (place?.chuNhan === "nguoi_choi" && place?.dongPhu?.kho) {
        stores.push({ kind: "dongPhu", map: place.dongPhu.kho });
      }
    }
  }
  if (run.tongMon?.storage && typeof run.tongMon.storage === "object") {
    stores.push({ kind: "tongMon", map: run.tongMon.storage });
  }
  return stores;
}

export function patchVanillaLuyenCheSubs(modApi, api) {
  const applyTempCraftPool = (env, dpArg, maxBatches = 1, isPreview = false) => {
    const run = env?.run;
    const nv = run?.nhanVat;
    if (!nv) return null;
    const dpId = typeof dpArg === "string" ? dpArg : dpArg?.dp;
    const dp = env?.content?.donPhuong?.get?.(dpId);
    if (!dp || !Array.isArray(dp.chu)) return null;
    const bag = nv.tuiDo || (nv.tuiDo = {});
    const storages = getPlayerStorageMaps(run);

    // 1. Lưu snapshot số lượng gốc trong túi và tạm gộp nguyên liệu từ các kho (Động phủ, Tĩnh thất, Chỗ cất)
    const origBag = {};
    const borrowedFromStore = {};
    const touchedIds = new Set();

    const recordOrig = (id) => {
      if (!touchedIds.has(id)) {
        touchedIds.add(id);
        origBag[id] = Math.max(0, Math.floor(Number(bag[id] || 0)));
      }
    };

    for (const st of storages) {
      for (const [id, raw] of Object.entries(st.map)) {
        const qty = Math.max(0, Math.floor(Number(raw || 0)));
        if (qty <= 0) continue;
        recordOrig(id);
        borrowedFromStore[id] = (borrowedFromStore[id] || 0) + qty;
        bag[id] = Math.max(0, Math.floor(Number(bag[id] || 0))) + qty;
      }
    }

    // 2. Tính toán & cấp phát vật phẩm thay thế (từng mẻ một, tránh 1 chủ liệu nuốt hết sub của chủ liệu khác)
    const lentFromSub = []; // { reqId, subId, lent }
    if (isUseSubInCraftEnabled(run)) {
      const reqList = [];
      for (const req of dp.chu) {
        if (req?.id && !isSubItemId(req.id)) {
          reqList.push({ id: req.id, perBatch: Math.max(1, Number(req.so || 1)) });
        }
      }
      if (Array.isArray(dp.phu) && Array.isArray(dpArg?.phu)) {
        dp.phu.forEach((pReq, idx) => {
          const chosenId = dpArg.phu[idx];
          if (chosenId && !isSubItemId(chosenId)) {
            reqList.push({ id: chosenId, perBatch: Math.max(1, Number(pReq?.so || 1)) });
          }
        });
      }
      if (dpArg?.dan && !isSubItemId(dpArg.dan)) {
        reqList.push({ id: dpArg.dan, perBatch: 1 });
      }

      const mergedReqs = new Map();
      for (const r of reqList) {
        mergedReqs.set(r.id, (mergedReqs.get(r.id) || 0) + r.perBatch);
      }

      if (mergedReqs.size > 0) {
        const remPool = {};
        const getPool = (id) => {
          if (!(id in remPool)) {
            remPool[id] = Math.max(0, Math.floor(Number(bag[id] || 0)));
          }
          return remPool[id];
        };

        const batches = Math.max(1, Math.min(200, Math.floor(Number(maxBatches) || 1)));
        const reqEntries = [...mergedReqs.entries()];
        const totalLentByReq = new Map();

        for (let b = 0; b < batches; b++) {
          const batchPlan = [];
          const tempPool = {};
          let batchOk = true;

          for (const [reqId, perBatch] of reqEntries) {
            const curAvail = reqId in tempPool ? tempPool[reqId] : getPool(reqId);
            const useOwn = Math.min(curAvail, perBatch);
            tempPool[reqId] = curAvail - useOwn;
            const miss = perBatch - useOwn;
            if (miss > 0) {
              const info = getSubFallbackInfo(env.content, reqId);
              if (!info) {
                batchOk = false;
                if (b === 0) continue; // ở mẻ 1 vẫn kiểm tra các req khác để hiển thị đúng
                break;
              }
              const subAvail = info.subId in tempPool ? tempPool[info.subId] : getPool(info.subId);
              if (subAvail < miss) {
                batchOk = false;
                if (b === 0) {
                  // Cho vay phần còn có ở mẻ 1 nếu muốn, nhưng không đủ 1 mẻ -> vẫn dừng sau mẻ 1
                  if (subAvail > 0) {
                    tempPool[info.subId] = 0;
                    batchPlan.push({ reqId, subId: info.subId, lend: subAvail });
                  }
                  continue;
                }
                break;
              }
              tempPool[info.subId] = subAvail - miss;
              batchPlan.push({ reqId, subId: info.subId, lend: miss });
            }
          }

          if (batchOk || b === 0) {
            for (const [k, v] of Object.entries(tempPool)) remPool[k] = v;
            for (const step of batchPlan) {
              recordOrig(step.reqId);
              bag[step.reqId] = Math.max(0, Math.floor(Number(bag[step.reqId] || 0))) + step.lend;
              const prev = totalLentByReq.get(step.reqId);
              if (prev) prev.lent += step.lend;
              else {
                const rec = { reqId: step.reqId, subId: step.subId, lent: step.lend };
                totalLentByReq.set(step.reqId, rec);
                lentFromSub.push(rec);
              }
            }
          }
          if (!batchOk) break;
        }
      }
    }

    if (touchedIds.size === 0 && lentFromSub.length === 0) return null;

    const deductFromStorages = (id, qty) => {
      let rem = qty;
      for (const st of storages) {
        if (rem <= 0) break;
        const have = Math.max(0, Math.floor(Number(st.map[id] || 0)));
        if (have <= 0) continue;
        const take = Math.min(have, rem);
        const next = have - take;
        if (next > 0) st.map[id] = next;
        else delete st.map[id];
        rem -= take;
      }
      return qty - rem;
    };

    const deductFromBagOrStorages = (id, qty) => {
      let rem = qty;
      const inBag = Math.max(0, Math.floor(Number(bag[id] || 0)));
      if (inBag > 0) {
        const take = Math.min(inBag, rem);
        const next = inBag - take;
        if (next > 0) bag[id] = next;
        else delete bag[id];
        rem -= take;
      }
      if (rem > 0) rem -= deductFromStorages(id, rem);
    };

    return {
      restorePreview() {
        for (const id of touchedIds) {
          const v = origBag[id] || 0;
          if (v > 0) bag[id] = v;
          else delete bag[id];
        }
      },
      commitAfterLuyen() {
        const subToDeduct = new Map();
        const lentMap = new Map();
        for (const rec of lentFromSub) {
          lentMap.set(rec.reqId, (lentMap.get(rec.reqId) || 0) + rec.lent);
        }

        for (const id of touchedIds) {
          const orig = origBag[id] || 0;
          const fromStore = borrowedFromStore[id] || 0;
          const fromSub = lentMap.get(id) || 0;
          const totalBefore = orig + fromStore + fromSub;
          const totalAfter = Math.max(0, Math.floor(Number(bag[id] || 0)));
          let consumed = Math.max(0, totalBefore - totalAfter);

          // 1) Trừ túi đồ gốc trước
          const useOrig = Math.min(orig, consumed);
          const nextOrig = orig - useOrig;
          consumed -= useOrig;
          if (nextOrig > 0) bag[id] = nextOrig;
          else delete bag[id];

          // 2) Trừ kho (Động phủ, Tĩnh thất, Chỗ cất)
          if (consumed > 0 && fromStore > 0) {
            const takeStore = Math.min(fromStore, consumed);
            deductFromStorages(id, takeStore);
            consumed -= takeStore;
          }

          // 3) Trừ vật phẩm thay thế (nếu còn tiêu hao)
          if (consumed > 0 && fromSub > 0) {
            const rec = lentFromSub.find((r) => r.reqId === id);
            if (rec) {
              subToDeduct.set(rec.subId, (subToDeduct.get(rec.subId) || 0) + Math.min(fromSub, consumed));
            }
          }
        }

        for (const [subId, qty] of subToDeduct.entries()) {
          if (qty > 0) deductFromBagOrStorages(subId, qty);
        }

        // Dọn choCat nếu rỗng
        if (nv.choCat && Object.keys(nv.choCat).length === 0) delete nv.choCat;
      },
    };
  };

  try {
    modApi.patch("core/progress/luyen_che", "chuanBiLuyen", (orig) => {
      return function (env, dpArg, ...rest) {
        const subTx = applyTempCraftPool(env, dpArg, 50, true);
        try {
          return orig.call(this, env, dpArg, ...rest);
        } finally {
          if (subTx) subTx.restorePreview();
        }
      };
    });
    modApi.patch("core/progress/luyen_che", "luyen", (orig) => {
      return function (env, dpArg, ...rest) {
        const batches = Math.max(1, Math.min(200, Number(dpArg?.soMe || 1)));
        const subTx = applyTempCraftPool(env, dpArg, batches, false);
        try {
          return orig.call(this, env, dpArg, ...rest);
        } finally {
          if (subTx) subTx.commitAfterLuyen();
        }
      };
    });
  } catch {}

  // Chặn vật phẩm thay thế xuất hiện trong shop / đấu giá / kỳ ngộ
  try {
    const _iqCache = typeof WeakMap === "function" ? new WeakMap() : null;
    modApi.patch("core/encounter/itemQuery", "itemQueryPool", (orig) => {
      return function (...args) {
        const res = orig.apply(this, args);
        if (!Array.isArray(res) || res.length === 0) return res;
        if (_iqCache && _iqCache.has(res)) return _iqCache.get(res);
        const _sig = res.length + "|" + (res[0]?.id || "") + "|" + (res[res.length - 1]?.id || "");
        const _sigMap = globalThis.__tdIqSigCache || (globalThis.__tdIqSigCache = new Map());
        if (_sigMap.has(_sig)) {
          const cached = _sigMap.get(_sig);
          if (cached.len === res.length && cached.first === res[0]?.id) {
            if (cached.out) return cached.out;
            const _fout = cached.hasSub ? res.filter((it) => !isSubItemId(it?.id)) : res;
            cached.out = _fout;
            if (_iqCache) _iqCache.set(res, _fout);
            return _fout;
          }
        }
        let hasSub = false;
        for (let i = 0; i < res.length; i++) {
          if (isSubItemId(res[i]?.id)) { hasSub = true; break; }
        }
        const out = hasSub ? res.filter((it) => !isSubItemId(it?.id)) : res;
        if (_iqCache) _iqCache.set(res, out);
        if (_sigMap.size > 256) _sigMap.clear();
        _sigMap.set(_sig, { len: res.length, first: res[0]?.id, hasSub, out });
        return out;
      };
    });
  } catch {}

  // Chặn đem vật phẩm thay thế (Linh dược) đi trồng ở Linh Điền
  try {
    modApi.patch("core/progress/dong_phu", "gieoLinhDien", (orig) => {
      return function (env, itemId, ...rest) {
        if (isSubItemId(itemId)) {
          return "Vật phẩm thay thế không thể gieo trồng tại Linh Điền.";
        }
        return orig.call(this, env, itemId, ...rest);
      };
    });
  } catch {}

  // Mở giới hạn Động Phủ: mỗi cảnh giới mở thêm 1 động phủ (1 + canhGioi)
  try {
    const dpCore = api?.core?.["core/progress/dong_phu"];
    if (dpCore && Array.isArray(dpCore.SO_DONG_PHU)) {
      for (let c = 0; c <= 30; c++) {
        dpCore.SO_DONG_PHU[c] = 1 + c;
      }
    }
    modApi.patch("core/progress/dong_phu", "lyDoKhongLap", (orig) => {
      return function (env, slot, ...rest) {
        const res = orig.call(this, env, slot, ...rest);
        if (!res) return res;
        // Đảm bảo nếu cảnh giới > 30 vẫn dùng 1 + canhGioi
        const cg = Math.max(0, Math.floor(Number(env?.run?.nhanVat?.canhGioi || 0)));
        if (dpCore && Array.isArray(dpCore.SO_DONG_PHU) && dpCore.SO_DONG_PHU[cg] === undefined) {
          dpCore.SO_DONG_PHU[cg] = 1 + cg;
          return orig.call(this, env, slot, ...rest);
        }
        return res;
      };
    });
  } catch {}

  // Mở giới hạn Mua Phủ / Lập Nhà: mỗi 2 cảnh giới thêm 1 lần (từ Trúc Cơ: 1 + floor((cg - 2) / 2))
  try {
    modApi.patch("core/admin/manor", "manorBlock", (orig) => {
      return function (env, slotArg, freeCost, ...rest) {
        const run = env?.run;
        const nv = run?.nhanVat;
        if (!run || !nv) return orig.call(this, env, slotArg, freeCost, ...rest);
        const cg = Math.max(0, Math.floor(Number(nv.canhGioi || 0)));
        const maxManors = cg < 2 ? 0 : 1 + Math.floor((cg - 2) / 2);
        const ownedClans = Object.values(run.admin || {}).filter((st) => st && st.kind === "clan").length;

        const res = orig.call(this, env, slotArg, freeCost, ...rest);
        if (res === "Ngươi đã đứng đầu một nhà" && ownedClans < maxManors) {
          // Tạm ẩn các clan hiện có trong run.admin để kiểm tra các điều kiện còn lại (thế giới sống, thôn trấn, chỗ trống, linh thạch)
          const savedAdmin = run.admin;
          const tempAdmin = {};
          if (savedAdmin && typeof savedAdmin === "object") {
            for (const [k, v] of Object.entries(savedAdmin)) {
              if (!v || v.kind !== "clan") tempAdmin[k] = v;
            }
          }
          run.admin = tempAdmin;
          try {
            return orig.call(this, env, slotArg, freeCost, ...rest);
          } finally {
            run.admin = savedAdmin;
          }
        }
        if (ownedClans >= maxManors && cg >= 2 && res === "Ngươi đã đứng đầu một nhà") {
          return `Cảnh giới hiện tại đã đạt giới hạn ${maxManors} phủ đệ (mỗi 2 cảnh giới thêm 1 lần).`;
        }
        return res;
      };
    });
  } catch {}

  // Tốc chiến & tự bỏ qua mọi trận đấu thắng / màu xanh (kể cả săn đầu đàn, tinh anh, boss)
  try {
    globalThis.__tdAutoSkipGreenCombat = true;
    const isSkipOn = (run) => {
      try {
        const q = run?.modData?.thien_dao_thanh_nhan?.qol;
        if (q && typeof q.autoSkipGreenCombat === "boolean") return q.autoSkipGreenCombat;
      } catch {}
      return globalThis.__tdAutoSkipGreenCombat !== false;
    };
    const isSkipOnGlobal = () => globalThis.__tdAutoSkipGreenCombat !== false;

    modApi.patch("core/combat/autoCombat", "moPhongTran", (orig) => {
      return function (tran, content, ...rest) {
        const res = orig.call(this, tran, content, ...rest);
        if (res && !tran?.pvp && res.thang && isSkipOnGlobal()) {
          return { ...res, duocTocChien: true };
        }
        return res;
      };
    });

    modApi.patch("core/combat/autoCombat", "tinhTocChien", (orig) => {
      return function (ta, dich, req, ...rest) {
        const res = orig.call(this, ta, dich, req, ...rest);
        if (res && res.thang && isSkipOnGlobal()) {
          return { ...res, duocTocChien: true };
        }
        return res;
      };
    });

    const wrapHandler = (origHandler) => {
      return function (env, req, meta) {
        try {
          if (env?.run && !req?.pvp && !env.run.tran?.pvp && isSkipOn(env.run)) {
            const ac = api?.core?.["core/combat/autoCombat"];
            if (ac && typeof ac.tocChien === "function") {
              const sim = ac.tocChien(env, req);
              if (sim && sim.thang && sim.ketQua) {
                return sim.ketQua;
              }
            }
          }
        } catch {}
        return typeof origHandler === "function" ? origHandler.call(this, env, req, meta) : "manual";
      };
    };

    modApi.patch("core/combat/combat", "setCombatHandler", (orig) => {
      return function (fn) {
        return orig.call(this, wrapHandler(fn));
      };
    });
  } catch {}
}
