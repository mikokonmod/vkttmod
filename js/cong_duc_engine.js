import { isTamamoActive } from "./ngoai_than_engine.js";
import { getTamamoDifficultyProfile, isScalingDifficultyActive } from "./tamamo_difficulty.js";
import { getVongXuyenCongDucBonusPct } from "./vong_xuyen_carvings.js";

function numVal(v) {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (v && typeof v === "object") {
    const t = Number(v.so ?? v.gia_tri ?? v.muc ?? v.value ?? NaN);
    if (Number.isFinite(t)) return t;
  }
  const t = Number(v);
  return Number.isFinite(t) ? t : 0;
}

function cleanText(s) {
  return String(s || "")
    .replace(/<[^>]*>/g, "")
    .replace(/[\ue000-\uf8ff]/g, "")
    .trim();
}

const STAT_CONG_DUC_RULES = {
  dao_tam: { label: "Đạo tâm", pos: 8, neg: -8, cat: "dao_tam" },
  tam_ma: { label: "Tâm ma", pos: -10, neg: 8, cat: "tam_ma" },
  khi_van: { label: "Khí vận", pos: 5, neg: -5, cat: "khi_van" },
  ngo_tinh: { label: "Ngộ tính", pos: 4, neg: -3, cat: "tu_hanh" },
  than_thuc: { label: "Thần thức", pos: 3, neg: -3, cat: "tu_hanh" },
  than_phap: { label: "Thân pháp", pos: 3, neg: -3, cat: "tu_hanh" },
  can_cot: { label: "Căn cốt", pos: 3, neg: -3, cat: "tu_hanh" },
};

let _statHookInstalled = false;
let _inStatHook = false;

export function ensureCongDucState(daoState, nv) {
  if (daoState && typeof daoState === "object") {
    if (typeof daoState.congDuc !== "number" || !Number.isFinite(daoState.congDuc)) daoState.congDuc = 0;
    if (!Array.isArray(daoState.congDucLog)) daoState.congDucLog = [];
    if (!daoState.congDucStats || typeof daoState.congDucStats !== "object") daoState.congDucStats = { earned: 0, lost: 0 };
    if (!Array.isArray(daoState.knownDisciples)) daoState.knownDisciples = [];
    if (typeof daoState.lastNhatKyIdx !== "number") daoState.lastNhatKyIdx = -1;
    if (typeof daoState.lastCongDucCraftYear !== "number") daoState.lastCongDucCraftYear = -999;
    if (nv && typeof nv === "object") {
      const nvCd = Number(nv.congDuc);
      if (Number.isFinite(nvCd)) {
        if (daoState._cdInit || nvCd === daoState.congDuc) {
          if (daoState.congDuc !== nvCd) nv.congDuc = daoState.congDuc;
        } else {
          const synced = Math.max(0, Math.round(Math.max(daoState.congDuc, nvCd)));
          daoState.congDuc = synced;
          nv.congDuc = synced;
        }
      } else {
        nv.congDuc = daoState.congDuc;
      }
      daoState._cdInit = true;
    }
  }
}

export function syncCongDucFromNv(run, ensureRootStore, ensureDaoState) {
  if (!run || !run.nhanVat) return 0;
  const dao = ensureDaoState(ensureRootStore(run));
  const nv = run.nhanVat;
  const val = Math.max(0, Math.round(Number(nv.congDuc ?? dao.congDuc ?? 0)));
  nv.congDuc = val;
  dao.congDuc = val;
  return val;
}

export function getCongDucMultiplierInfo(run, api, ensureRootStore, ensureDaoState, rootOverride) {
  const res = { mult: 1, realmBonus: 0, tamamoBonus: 0, pathBonus: 0, metaBonus: 0 };
  if (!run || !run.nhanVat) return res;
  const nv = run.nhanVat;
  const root = rootOverride || (ensureRootStore ? ensureRootStore(run) : (run.modData?.thien_dao_thanh_nhan || {}));
  const dao = ensureDaoState ? ensureDaoState(root) : (root.dao || {});
  try {
    const meta = api?.state?.()?.meta;
    const bonus = Number(meta?.modBonus?.congDucMult || 0);
    const vxBonus = Number(getVongXuyenCongDucBonusPct(meta) || 0);
    const totalMeta = (Number.isFinite(bonus) && bonus > 0 ? bonus : 0) + (Number.isFinite(vxBonus) && vxBonus > 0 ? vxBonus : 0);
    if (totalMeta > 0) res.metaBonus = totalMeta;
  } catch {}
  if (dao.path === "cong_duc") res.pathBonus = 0.15;
  res.realmBonus = Math.min(2, Math.max(0, Number(nv.canhGioi || 0)) / 17 * 2);
  try {
    const tamamoOn = isTamamoActive(run, root);
    if (tamamoOn || isScalingDifficultyActive(run, root)) {
      const tails = tamamoOn ? Math.max(1, Number(root?.ngoaiThan?.tails || run?.modData?.thien_dao_thanh_nhan?.ngoaiThan?.tails || 1)) : 1;
      const prof = getTamamoDifficultyProfile(nv.canhGioi || 0, tails);
      if (prof?.congDucBonus > 0) res.tamamoBonus = prof.congDucBonus;
    }
  } catch {}
  res.mult = 1 + res.metaBonus + res.pathBonus + res.realmBonus + res.tamamoBonus;
  return res;
}

export function applyCongDuc(run, delta, reason, cat, api, ensureRootStore, ensureDaoState, rootOverride) {
  if (!run || run.ketThuc || !run.nhanVat) return 0;
  const raw = Math.round(Number(delta) || 0);
  if (raw === 0) return 0;
  const dao = ensureDaoState(rootOverride || ensureRootStore(run));
  const nv = run.nhanVat;
  ensureCongDucState(dao, nv);
  let adj = raw;
  if (adj > 0) {
    let mult = 1;
    const root = rootOverride || ensureRootStore(run);
    try {
      const meta = api?.state?.()?.meta;
      const bonus = Number(meta?.modBonus?.congDucMult || 0);
      const vxBonus = Number(getVongXuyenCongDucBonusPct(meta) || 0);
      if (Number.isFinite(bonus) && bonus > 0) mult += bonus;
      if (Number.isFinite(vxBonus) && vxBonus > 0) mult += vxBonus;
    } catch {}
    if (dao.path === "cong_duc") mult += 0.15;
    const realmBonus = Math.min(2, Math.max(0, Number(nv.canhGioi || 0)) / 17 * 2);
    if (realmBonus > 0) mult += realmBonus;
    try {
      const tamamoOn = isTamamoActive(run, root);
      if (tamamoOn || isScalingDifficultyActive(run, root)) {
        const tails = tamamoOn ? Math.max(1, Number(root?.ngoaiThan?.tails || run?.modData?.thien_dao_thanh_nhan?.ngoaiThan?.tails || 1)) : 1;
        const prof = getTamamoDifficultyProfile(nv.canhGioi || 0, tails);
        if (prof?.congDucBonus > 0) mult += prof.congDucBonus;
      }
    } catch {}
    adj = Math.max(1, Math.round(adj * mult));
  }
  const prev = Math.max(0, Number(dao.congDuc || 0));
  const next = Math.max(0, prev + adj);
  const actual = next - prev;
  dao.congDuc = next;
  nv.congDuc = next;
  if (actual > 0) dao.congDucStats.earned = (dao.congDucStats.earned || 0) + actual;
  else if (actual < 0) dao.congDucStats.lost = (dao.congDucStats.lost || 0) + Math.abs(actual);
  if (reason && actual !== 0) {
    dao.congDucLog.unshift({
      nam: Math.round(10 * Number(run.nam || 0)) / 10,
      delta: actual,
      reason: String(reason).slice(0, 90),
      cat: cat || "chung",
    });
    if (dao.congDucLog.length > 40) dao.congDucLog.length = 40;
  }
  return actual;
}

function sumEffectCongDuc(effects, success) {
  let sum = 0;
  const walk = (arr) => {
    if (!Array.isArray(arr)) return;
    for (const a of arr) {
      if (!a || typeof a !== "object") continue;
      if (!_statHookInstalled) {
        for (const [k, rule] of Object.entries(STAT_CONG_DUC_RULES)) {
          if (k in a) {
            const v = numVal(a[k]);
            if (v > 0) sum += rule.pos * v;
            else if (v < 0) sum += rule.neg * Math.abs(v);
          }
        }
      }
      if ("danh_vong" in a) sum += 4 * numVal(a.danh_vong);
      if ("cong_hien" in a) {
        const v = Array.isArray(a.cong_hien) ? numVal(a.cong_hien[1]) : numVal(a.cong_hien);
        if (v > 0) sum += Math.max(4, Math.min(35, Math.round(0.35 * v)));
      }
      if ("nghiep" in a) {
        const v = numVal(a.nghiep);
        if (v < 0) sum += 8 * Math.abs(v);
        else if (v > 0) sum -= 10 * v;
      }
      if ("tieng_ac" in a) sum -= 10 * Math.abs(numVal(a.tieng_ac));
      if ("treo_thuong_xong" in a) sum += 18;
      if ("ho_son" in a) sum += 14;
      if ("npc_relation" in a && a.npc_relation && typeof a.npc_relation === "object") {
        const v = numVal(a.npc_relation.gia_tri);
        if (v >= 5) sum += Math.min(12, Math.round(0.4 * v));
        else if (v <= -10) sum -= Math.min(15, Math.round(0.35 * Math.abs(v)));
      }
      for (const sub of ["effects", "then", "else"]) {
        if (Array.isArray(a[sub])) walk(a[sub]);
      }
      if (success === true && Array.isArray(a.success)) walk(a.success);
      else if (success === false && Array.isArray(a.failure)) walk(a.failure);
      else if (success === undefined && Array.isArray(a.success)) walk(a.success);
      if (Array.isArray(a.partial)) walk(a.partial);
    }
  };
  walk(effects);
  return sum;
}

export function evaluateChoiceCongDuc(api, payload, run) {
  const encId =
    typeof payload?.encounter === "string"
      ? payload.encounter
      : payload?.encounter?.id || run?.active?.id || "";
  const encDef = (encId && api?.content?.encounters?.get?.(encId)) || payload?.encounter || {};
  let choiceObj = payload?.choice || null;
  if (!choiceObj && encDef && typeof encDef === "object") {
    const active = run?.active;
    const flat = [];
    const seen = new WeakSet();
    const collect = (node, depth) => {
      if (!node || typeof node !== "object" || depth > 7 || seen.has(node)) return;
      seen.add(node);
      if (typeof node.text === "string" && (node.effects || node.success || node.failure || node.partial || node.check)) {
        const esc = node.text.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\\?\{[^}]*\\?\}/g, ".+");
        let re = null;
        try { re = new RegExp("^" + esc + "$", "i"); } catch {}
        flat.push({ o: node, re, rawText: node.text });
      }
      const vals = Array.isArray(node) ? node : Object.values(node);
      for (const v of vals) collect(v, depth + 1);
    };
    collect(encDef.choices, 0);
    collect(encDef.scenes, 0);
    let lastText = "";
    if (active && Array.isArray(active.transcript)) {
      for (let i = active.transcript.length - 1; i >= 0; i--) {
        if (active.transcript[i]?.kind === "choice") {
          lastText = cleanText(active.transcript[i].text).replace(/\s*\([^)]*\)\s*$/, "").trim();
          break;
        }
      }
    }
    if (lastText) {
      const found = flat.find((x) => x.re && x.re.test(lastText));
      if (found) choiceObj = found.o;
    }
    if (!choiceObj && Array.isArray(encDef.choices) && typeof payload?.index === "number") {
      choiceObj = encDef.choices[payload.index] || null;
    }
    if (!choiceObj && flat.length && typeof payload?.index === "number" && flat[payload.index]) {
      choiceObj = flat[payload.index].o;
    }
  }

  let delta = 0;
  const ok = payload?.success;
  if (choiceObj && typeof choiceObj === "object") {
    if (Array.isArray(choiceObj.effects)) delta += sumEffectCongDuc(choiceObj.effects, ok);
    if (ok === true && Array.isArray(choiceObj.success)) delta += sumEffectCongDuc(choiceObj.success, true);
    else if (ok === false && Array.isArray(choiceObj.failure)) delta += sumEffectCongDuc(choiceObj.failure, false);
    else if (ok === undefined && Array.isArray(choiceObj.success) && !choiceObj.check) {
      delta += sumEffectCongDuc(choiceObj.success, undefined);
    }
  }
  const choiceTxt = cleanText(choiceObj?.text || choiceObj?.ten || choiceObj?.id || "").toLowerCase();
  const encTxt = String(encId || encDef?.ten || "").toLowerCase();
  if (delta === 0) {
    if (/cứu|giúp|bảo vệ|giải cứu|bố thí|chữa trị|tha mạng|thả đi|phóng sinh|trừ ma|hành hiệp|hoàn trả|khuyên ngăn|từ bi|cảnh báo|dập lửa|trấn áp|trấn thủ|tuần tra|chỉ điểm|thu nhận|đền bù|hộ tống/.test(choiceTxt)) {
      delta = 24;
    } else if (/giết|cướp|tàn sát|đồ sát|hiến tế|đoạt xá|luyện hồn|hút hồn|sưu hồn|hại dân|ức hiếp|cưỡng đoạt|hủy diệt|phản bội|bỏ mặc dân|bắt cóc|hấp tinh|vu oan|đầu độc/.test(choiceTxt)) {
      delta = -50;
    } else if (encTxt.includes("treo_thuong") && /nhận|trừ|tiêu diệt|truy nã|nộp|hoàn thành/.test(choiceTxt)) {
      delta = 20;
    } else if (encTxt.includes("tong_mon_tran_thu") && /giữ|thủ|đánh|tuần|hộ/.test(choiceTxt)) {
      delta = 22;
    } else if (encTxt.includes("ta_phai") && /gia nhập|hợp tác|đầu quân/.test(choiceTxt)) {
      delta = -35;
    }
  }
  delta = Math.max(-150, Math.min(150, Math.round(delta)));
  const title = cleanText(encDef?.ten || encId || "Sự kiện");
  return {
    delta,
    reason: delta >= 0 ? `Sự kiện: ${title}` : `Nghiệp quả sự kiện: ${title}`,
    encId,
  };
}

export function scanNewLogsForCongDuc(run, api, ensureRootStore, ensureDaoState, emit) {
  if (!run || run.ketThuc || !run.nhanVat) return;
  const logs = Array.isArray(run.nhatKy) ? run.nhatKy : [];
  const dao = ensureDaoState(ensureRootStore(run));
  ensureCongDucState(dao, run.nhanVat);
  if (dao.lastNhatKyIdx < 0) {
    dao.lastNhatKyIdx = logs.length;
    return;
  }
  if (logs.length <= dao.lastNhatKyIdx) return;
  const fresh = logs.slice(dao.lastNhatKyIdx);
  dao.lastNhatKyIdx = logs.length;
  for (const item of fresh) {
    const txt = cleanText(typeof item === "string" ? item : item?.text || item?.msg || "");
    if (!txt) continue;
    const low = txt.toLowerCase();
    if (/thu một đồ đệ|bái ngươi làm sư phụ|nhận .* làm đệ tử/.test(low)) {
      emit ? emit(45, "Thu nhận đệ tử truyền thừa đạo thống", "de_tu") : applyCongDuc(run, 45, "Thu nhận đệ tử truyền thừa đạo thống", "de_tu", api, ensureRootStore, ensureDaoState);
    } else if (/lĩnh hội .* từ nay có bản chép riêng|truyền công cho|chỉ điểm tu hành/.test(low)) {
      emit ? emit(25, "Truyền công giảng đạo cho hậu bối/đệ tử", "truyen_cong") : applyCongDuc(run, 25, "Truyền công giảng đạo cho hậu bối/đệ tử", "truyen_cong", api, ensureRootStore, ensureDaoState);
    } else if (/phản sư|trục xuất khỏi sư môn/.test(low)) {
      emit ? emit(-35, "Sư đồ bất hòa / phản sư", "de_tu") : applyCongDuc(run, -35, "Sư đồ bất hòa / phản sư", "de_tu", api, ensureRootStore, ensureDaoState);
    } else if (/hoàn thành (nhiệm vụ|ủy thác|treo thưởng)|điện nhiệm vụ|nộp lệnh bài hoàn thành|lĩnh thưởng tông môn/.test(low)) {
      emit ? emit(30, "Hoàn thành nhiệm vụ tông môn / treo thưởng", "tong_mon") : applyCongDuc(run, 30, "Hoàn thành nhiệm vụ tông môn / treo thưởng", "tong_mon", api, ensureRootStore, ensureDaoState);
    } else if (/trấn thủ thành công|giữ vững sơn môn|đẩy lùi .* (xâm phạm|vây sơn|tấn công)|hộ tộc thành công/.test(low)) {
      emit ? emit(35, "Trấn thủ sơn môn / hộ trì tông tộc", "tran_thu") : applyCongDuc(run, 35, "Trấn thủ sơn môn / hộ trì tông tộc", "tran_thu", api, ensureRootStore, ensureDaoState);
    } else if (/sưu hồn|đoạt xá|luyện thành thi khôi|tàn sát phàm nhân/.test(low)) {
      emit ? emit(-65, "Hành vi ma đạo (sưu hồn / đoạt xá / luyện thi)", "nghiep") : applyCongDuc(run, -65, "Hành vi ma đạo (sưu hồn / đoạt xá / luyện thi)", "nghiep", api, ensureRootStore, ensureDaoState);
    }
  }
}

export function scanNewDisciplesForCongDuc(run, api, ensureRootStore, ensureDaoState, emit) {
  if (!run || run.ketThuc || !run.nhanVat || !run.npc) return;
  const dao = ensureDaoState(ensureRootStore(run));
  const yr = Math.floor(Number(run.nam || 0));
  if (dao._initDisciplesDone && dao._lastDiscipleScanYear === yr) return;
  dao._lastDiscipleScanYear = yr;
  ensureCongDucState(dao, run.nhanVat);
  const known = new Set(dao.knownDisciples || []);
  let added = 0;
  for (const id in run.npc) {
    const npc = run.npc[id];
    if (!npc || !npc.song) continue;
    const isDisciple =
      npc.danhPhan === "de_tu" ||
      (Array.isArray(npc.bonds) &&
        npc.bonds.some((b) => b && (b.kind === "bai_su" || b.kind === "su_phu") && (b.id === "nguoi_choi" || b.id === run.nhanVat.id)));
    if (isDisciple && !known.has(id)) {
      known.add(id);
      if (dao._initDisciplesDone) {
        emit ? emit(40, `Thu nhận đệ tử: ${npc.ten || id}`, "de_tu") : applyCongDuc(run, 40, `Thu nhận đệ tử: ${npc.ten || id}`, "de_tu", api, ensureRootStore, ensureDaoState);
      }
      added++;
    }
  }
  if (!dao._initDisciplesDone) dao._initDisciplesDone = true;
  if (added > 0) dao.knownDisciples = [...known];
}

export function patchCongDucStats(modApi, api, deps) {
  const { ensureRootStore, ensureDaoState } = deps || {};
  try {
    if (_statHookInstalled || typeof modApi?.patch !== "function") return _statHookInstalled;
    modApi.patch("core/character/stats", "changeStat", (orig) => {
      return function (ctx, stat, delta, tag, opts) {
        const actual = orig.call(this, ctx, stat, delta, tag, opts);
        try {
          if (_inStatHook || !actual || !ctx || ctx.readOnly || !ctx.run || ctx.run.ketThuc || !ctx.run.nhanVat) {
            return actual;
          }
          const rule = STAT_CONG_DUC_RULES[stat];
          if (!rule) return actual;
          const cdDelta = actual > 0 ? Math.round(rule.pos * actual) : Math.round(rule.neg * Math.abs(actual));
          if (cdDelta === 0) return actual;
          const srcLabel = ctx.enc?.ten || ctx.enc?.id ? ` (${cleanText(ctx.enc?.ten || ctx.enc?.id)})` : "";
          const reason = `${actual > 0 ? "Tăng" : "Giảm"} ${rule.label} ${actual > 0 ? "+" : ""}${actual}${srcLabel}`;
          _inStatHook = true;
          try {
            applyCongDuc(ctx.run, cdDelta, reason, rule.cat, api, ensureRootStore, ensureDaoState);
          } finally {
            _inStatHook = false;
          }
        } catch {}
        return actual;
      };
    });
    _statHookInstalled = true;
  } catch {}
  return _statHookInstalled;
}

export function registerCongDucHooks(api, modApi, deps) {
  const { ensureRootStore, ensureDaoState, getRun } = deps;
  const modId = modApi?.id || "thien_dao_thanh_nhan";

  const emit = (delta, reason, cat) => {
    const h = Math.round(Number(delta) || 0);
    if (h === 0) return;
    const r = getRun(api);
    const prev = Number(r?.nhanVat?.congDuc ?? r?.modData?.[modId]?.dao?.congDuc ?? 0);
    if (typeof api?.game?.modAction !== "function") {
      if (r && !r.ketThuc) applyCongDuc(r, h, reason, cat, api, ensureRootStore, ensureDaoState);
      return;
    }
    try {
      api.game.modAction(modId, "dao_event_sync", { type: "cong_duc", delta: h, reason, cat });
      const r2 = getRun(api);
      const next = Number(r2?.nhanVat?.congDuc ?? r2?.modData?.[modId]?.dao?.congDuc ?? 0);
      if (next !== prev || (h < 0 && prev === 0)) return;
    } catch {}
    setTimeout(() => {
      try {
        api.game.modAction(modId, "dao_event_sync", { type: "cong_duc", delta: h, reason, cat });
      } catch {}
    }, 0);
  };

  patchCongDucStats(modApi, api, deps);

  let lastEncId = "";
  let lastEncAt = 0;

  api.on("choiceMade", (payload) => {
    try {
      const r = getRun(api);
      if (!r || r.ketThuc) return;
      const res = evaluateChoiceCongDuc(api, payload, r);
      if (res.encId) {
        lastEncId = res.encId;
        lastEncAt = Date.now();
      }
      if (res.delta !== 0) emit(res.delta, res.reason, "su_kien");
      scanNewLogsForCongDuc(r, api, ensureRootStore, ensureDaoState, emit);
    } catch {}
  });

  api.on("encounterEnd", (payload) => {
    try {
      const r = getRun(api);
      if (!r || r.ketThuc) return;
      const eid = String(payload?.id || "");
      if (!(eid && eid === lastEncId && Date.now() - lastEncAt < 2000) && eid && /treo_thuong|tong_mon_tran_thu|tru_ma|ho_tong|giu_nui/.test(eid)) {
        emit(22, `Hoàn thành sự kiện: ${eid}`, "su_kien");
      }
      scanNewLogsForCongDuc(r, api, ensureRootStore, ensureDaoState, emit);
      scanNewDisciplesForCongDuc(r, api, ensureRootStore, ensureDaoState, emit);
    } catch {}
  });

  api.on("factionFounded", () => {
    try {
      const r = getRun(api);
      if (!r || r.ketThuc) return;
      emit(180, "Khai sơn lập phái / Thành lập Tông Môn", "tong_mon");
    } catch {}
  });

  api.on("sectMerit", (payload) => {
    try {
      const r = getRun(api);
      if (!r || r.ketThuc) return;
      const lv = Math.max(1, Number(payload?.level || 1));
      emit(Math.min(60, 15 + 10 * lv), "Lập công tông môn (Điện nhiệm vụ / Trấn thủ)", "tong_mon");
    } catch {}
  });

  api.on("sectRankChange", (payload) => {
    try {
      const r = getRun(api);
      if (!r || r.ketThuc) return;
      const root = ensureRootStore(r);
      const dao = ensureDaoState(root);
      const prev = Number(dao._lastSectRank ?? 0);
      const next = Number(payload?.rank ?? 0);
      dao._lastSectRank = next;
      if (next > prev) emit(35, "Thăng chức trong Tông Môn", "tong_mon");
      else if (next < prev) emit(-25, "Bị giáng chức trong Tông Môn", "tong_mon");
    } catch {}
  });

  api.on("expeditionDone", (payload) => {
    try {
      const r = getRun(api);
      if (!r || r.ketThuc) return;
      const dead = Array.isArray(payload?.dead) ? payload.dead.length : 0;
      const floors = Math.max(1, Number(payload?.floors || 1));
      if (dead === 0) emit(15 + 5 * floors, `Hộ đội thám hiểm bí cảnh an toàn (${floors} tầng)`, "ho_dao");
      else emit(-12 * dead, `Đội thám hiểm tổn thất ${dead} đồng môn`, "nghiep");
    } catch {}
  });

  api.on("holdingChanged", (payload) => {
    try {
      const r = getRun(api);
      if (!r || r.ketThuc) return;
      if (payload?.to === "player" && payload?.from !== "player") emit(60, "Tiếp quản / kiến lập sản nghiệp hộ đạo", "tong_mon");
      else if (payload?.cause === "destroyed" && payload?.from === "player") emit(-30, "Sản nghiệp bị hủy diệt", "nghiep");
    } catch {}
  });

  api.on("npcBond", (payload) => {
    try {
      const r = getRun(api);
      if (!r || r.ketThuc) return;
      const kind = String(payload?.kind || "");
      if (
        (payload?.a === "nguoi_choi" || payload?.b === "nguoi_choi" || payload?.a === r.nhanVat?.id || payload?.b === r.nhanVat?.id) &&
        (kind === "bai_su" || kind === "su_do")
      ) {
        scanNewDisciplesForCongDuc(r, api, ensureRootStore, ensureDaoState, emit);
      }
    } catch {}
  });

  api.on("combatEnd", (payload) => {
    try {
      const r = getRun(api);
      if (!r || r.ketThuc) return;
      if (payload?.result !== "win" && payload?.won !== true && payload?.ketQua !== "thang") return;
      const enemies = Array.isArray(payload?.enemies) ? payload.enemies : [];
      let sum = 0;
      let firstName = "";
      for (const e of enemies) {
        if (!e) continue;
        const eid = typeof e === "string" ? e : String(e.id || e.ma || e.goc || "");
        const def = (eid && api?.content?.enemies?.get?.(eid)) || (typeof e === "object" ? e : null);
        const idLow = String(eid || def?.id || "").toLowerCase();
        const kindLow = String(def?.loai || def?.kind || def?.toc || "").toLowerCase();
        const cg = Math.max(0, Number(def?.canhGioi ?? def?.canh_gioi ?? 0));
        if (/ta_tu|ta_vat|ma_|yeu_vuong|hai_toc|cuop|dao_tac|huyet_/.test(idLow) || /ta_tu|ta_vat|ma|yeu_thu|hai_toc/.test(kindLow)) {
          sum += Math.min(50, 4 + 2 * cg);
          if (!firstName) firstName = def?.ten || "Tà ma / Yêu thú";
        }
      }
      if (sum > 0) emit(Math.min(100, sum), `Trừ ma vệ đạo: đánh bại ${firstName}`, "chien_dau");
    } catch {}
  });

  api.on("npcDied", (payload) => {
    try {
      const r = getRun(api);
      if (!r || r.ketThuc) return;
      const nid = typeof payload?.npc === "string" ? payload.npc : payload?.npc?.id;
      const npc = (nid && r.npc?.[nid]) || (typeof payload?.npc === "object" ? payload.npc : null);
      if (
        (payload?.killer === "player" || npc?.killedBy === "nguoi_choi" || npc?.biGiet === true || npc?.deathCause === "player") &&
        npc
      ) {
        if (npc.phe === "ta" || npc.chinhTa === "ta" || /ta_tong|ma_dao/.test(String(npc.theLuc || ""))) {
          emit(25, `Diệt trừ ma tu: ${npc.ten || nid}`, "chien_dau");
        } else {
          emit(-65, `Sát hại đồng đạo: ${npc.ten || nid}`, "nghiep");
        }
      }
      if (Number(payload?.realm ?? npc?.canhGioi ?? 0) >= 14) {
        try { api.game.modAction(modId, "dao_event_sync", { type: "saint_died" }); } catch {}
      }
    } catch {}
  });

  api.on("craft", (payload) => {
    try {
      const r = getRun(api);
      if (!r || r.ketThuc) return;
      const it = payload?.item || (payload?.itemId ? api.content?.items?.get?.(payload.itemId) : null);
      const grade = Number(payload?.grade ?? it?.pham_cap ?? 0);
      const loai = String(it?.loai || "");
      if (grade >= 4 && (loai === "dan_duoc" || loai === "tran_ban")) {
        const dao = ensureDaoState(ensureRootStore(r));
        ensureCongDucState(dao, r.nhanVat);
        const nam = Number(r.nam || 0);
        if (nam - dao.lastCongDucCraftYear >= 1) {
          dao.lastCongDucCraftYear = nam;
          emit(Math.min(24, 3 * grade), `Luyện chế ${it?.ten || "linh vật"} Phẩm ${grade}`, "luyen_che");
        }
      }
    } catch {}
  });

  api.on("runStart", () => {
    try {
      const r = getRun(api);
      if (!r) return;
      const dao = ensureDaoState(ensureRootStore(r));
      ensureCongDucState(dao, r.nhanVat);
      dao.lastNhatKyIdx = Array.isArray(r.nhatKy) ? r.nhatKy.length : 0;
      dao._initDisciplesDone = true;
      dao.knownDisciples = Object.entries(r.npc || {})
        .filter(([, npc]) => npc && npc.danhPhan === "de_tu")
        .map(([id]) => id);
    } catch {}
  });

  api.on("timePass", () => {
    try {
      const r = getRun(api);
      if (!r || r.ketThuc) return;
      scanNewLogsForCongDuc(r, api, ensureRootStore, ensureDaoState, emit);
      scanNewDisciplesForCongDuc(r, api, ensureRootStore, ensureDaoState, emit);
    } catch {}
  });
}
