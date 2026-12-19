import { getBreakthroughBlockReason, isNativeAutoHunting, setNativeAutoHunting } from "./htt_compat_engine.js";
export { isNativeAutoHunting };

const CFG_LS_KEY = "mod:thien_dao_thanh_nhan:auto_hunt_cfg";
const MUC_BAC = { an_toan: 0, ngang_suc: 1, hiem: 2, tu_dia: 3 };
const MUC_TEN = {
  an_toan: "Xanh · An toàn",
  ngang_suc: "Vàng · Ngang sức",
  hiem: "Đỏ · Hiểm",
  tu_dia: "Tím · Tử địa",
};
const MUC_COLOR = {
  an_toan: "#2f7a3a",
  ngang_suc: "#b45309",
  hiem: "#b91c1c",
  tu_dia: "#7e22ce",
};

const DEFAULT_CFG = {
  mau: { an_toan: true, ngang_suc: true, hiem: false, tu_dia: false },
  dauDanMode: "uu_tien", // 'uu_tien' | 'thuong' | 'luon'
  capMode: "san", // 'san' | 'toi' | 'tat' | 'tay'
  capTu: 0,
  capDen: 17,
  tocYeu: "",
  monId: "",
  monSo: 1,
  soVung: 12,
  maxHopDam: 300,
  maxAreaDam: 0,
  tuSuKien: true,
  tuHaiThuoc: false,
  tuDaoKhoang: false,
  tuTimLinhDuoc: false,
  tuDoAmKhi: false,
  anDan: "nho", // 'nho' | 'lon' | 'tat'
  bqThuong: true,
  dungThuong: false,
  dungTuiDay: false,
  tuTachTuiDay: true,
  dungDotPha: false,
  llDay: "san", // 'san' | 'bq' | 'dung'
  chay: "tu", // 'tu' | 'dung'
  mauMin: 35,
  neTrum: true,
  boHac: true,
  danhAn: false,
  banMenh: true,
  xuTri: "ket_lieu", // 'ket_lieu' | 'tha' | 'phe' | 'suu_hon' | 'hoi'
  dichChay: "tha", // 'tha' | 'duoi'
  tranhNghiep: true,
  toiDa: 999999,
  thoMin: 15,
  dungLT: 0,
  showPill: true,
};

let _globalActive = false; setNativeAutoHunting(false);

function safe(fn, fallback = null) {
  try {
    return fn();
  } catch {
    return fallback;
  }
}

function cleanText(s) {
  return String(s || "")
    .replace(/<[^>]*>/g, "")
    .replace(/[\ue000-\uf8ff]/g, "")
    .trim();
}

function fmtYears(y) {
  const n = Number(y) || 0;
  if (n < 1 / 12) return `${Math.max(1, Math.round(n * 365))} ngày`;
  if (n < 1) return `${Math.max(1, Math.round(n * 12))} tháng`;
  return `${Number(n.toFixed(1))} năm`;
}

export function createAutoHuntEngine(api, helpers = {}) {
  let cfg = loadCfg();
  const state = {
    on: false,
    waitingTrip: false,
    timer: 0,
    n: 0,
    thang: 0,
    thua: 0,
    chay: 0,
    why: "",
    origin: null,
    prevSlot: null,
    hunting: false,
    lanTheo: null,
    veLai: null,
    bmTran: null,
    bmN: 0,
    tdN: 0,
    tired: Object.create(null),
    recent: [],
    skipEnemy: Object.create(null),
    skipApex: Object.create(null),
    doingActivity: null,
    doneAct: Object.create(null),
    actCooldown: Object.create(null),
    warnFull: false,
    warnDotBlock: false,
    anKey: "",
    bqKey: "",
    catKey: "",
    tachKey: "",
    llKey: -1,
    log: [],
  };

  let _pillEl = null;
  let _onUiChange = null;
  const _dropCache = { id: "", ds: null, dh: null };
  const _tocCache = { key: "", list: null };
  const _huntCandCache = new Map();
  let _lastPillText = "";
  let _lastPillBorder = "";
  let _lastPillDisplay = "";

  function loadCfg() {
    try {
      const raw = JSON.parse(localStorage.getItem(CFG_LS_KEY) || "{}");
      return {
        ...DEFAULT_CFG,
        ...raw,
        mau: { ...DEFAULT_CFG.mau, ...(raw?.mau || {}) },
      };
    } catch {
      return { ...DEFAULT_CFG, mau: { ...DEFAULT_CFG.mau } };
    }
  }

  function saveCfg() {
    try {
      localStorage.setItem(CFG_LS_KEY, JSON.stringify(cfg));
    } catch {}
  }

  function alog(msg) {
    const r = safe(() => api.state()?.run, null);
    state.log.unshift({ t: cleanText(msg), nam: r ? Number(r.nam || 0) : 0 });
    if (state.log.length > 60) state.log.pop();
    syncPill();
  }

  function notifyUi() {
    syncPill();
    if (typeof _onUiChange === "function") safe(() => _onUiChange());
  }

  function C(modName) {
    return safe(() => api.core?.[modName], null);
  }

  function G() {
    return safe(() => api.game, null);
  }

  function getCtx() {
    const g = G();
    return safe(() => g?.readCtx?.(), null) || safe(() => ({ run: api.state()?.run, content: api.content, world: api.world }), null);
  }

  function allowed(lv) {
    if (!lv) return false;
    if (lv === "unknown") return !!cfg.danhAn;
    return !!cfg.mau?.[lv];
  }
  function isWildSlot(ctx, slot) {
    const N0 = C("world/noi");
    if (N0?.isWild) return !!safe(() => N0.isWild(ctx, slot, ctx.run), false);
    const sl = safe(() => ctx?.world?.slot?.(slot), null);
    if (!sl || sl.an) return false;
    if (N0?.isPlace) return !safe(() => N0.isPlace(ctx, slot, ctx.run), true);
    const inf = safe(() => ctx?.world?.info?.(slot), null);
    return !inf?.diaDanh || inf.diaDanh.loai === "hoang_da" || inf.diaDanh.id === "noi.hoang_da";
  }

  function isUpperWorldMap(run) {
    const bd = String(run?.banDo || "");
    return (
      bd === "tien_gioi" ||
      bd === "2526-1gc55ez" ||
      bd === "1677-9o29bl" ||
      bd === "787-dam818" ||
      bd === "2005-30dvo4" ||
      bd === "2005-13gct2o" ||
      Number(run?.nhanVat?.canhGioi || 0) >= 8
    );
  }

  function maxWildCapNen(run) {
    return isUpperWorldMap(run) ? 14 : 5;
  }

  function maxWildRealm(run) {
    return isUpperWorldMap(run) ? 15 : 6;
  }

  function capOk(cg, run) {
    if (cg === null || cg === undefined) return true;
    const m = cfg.capMode || "san";
    if (m === "tat") return true;
    if (m === "tay") {
      const a = Number(cfg.capTu ?? 0);
      const b = Number(cfg.capDen ?? 17);
      return cg >= Math.min(a, b) && cg <= Math.max(a, b);
    }
    const me0 = safe(() => Number(run?.nhanVat?.canhGioi), null);
    const cap = maxWildRealm(run);
    const me = me0 !== null && cap !== null ? Math.min(me0, cap) : me0;
    if (m === "san") return me === null || cg >= me - 1;
    if (m === "toi") return me === null || Math.abs(cg - me) <= 1;
    return true;
  }

  function isGentleEnemy(ctx, id, ten) {
    if (!cfg.boHac) return false;
    const en = safe(() => ctx?.content?.enemies?.get?.(id), null);
    if (en?.tinh_cach === "hien" || en?.hien_lanh) return true;
    return /bạch hạc|tiên hạc|linh hạc|linh quy|hươu|lộc/i.test(String(ten || en?.ten || ""));
  }

  function tocTen(ctx, id) {
    if (!id) return "";
    return safe(() => ctx?.content?.tocYeu?.get?.("toc." + id)?.ten, null) || id;
  }

  function getTocYeuList(ctx) {
    const m = new Map();
    safe(() => {
      for (const t of ctx?.content?.tocYeu?.values?.() || []) {
        if (!t || !t.id) continue;
        const k = String(t.id).replace(/^toc\./, "");
        m.set(k, t.ten || k);
      }
      for (const en of ctx?.content?.enemies?.values?.() || []) {
        if (!en || !en.toc) continue;
        const k = String(en.toc);
        if (!m.has(k)) m.set(k, tocTen(ctx, k));
      }
    });
    return [...m.entries()]
      .map(([id, ten]) => ({ id, ten }))
      .sort((a, b) => a.ten.localeCompare(b.ten, "vi"));
  }

  function skipKey(slot, id) {
    return `${slot || ""}|${id}`;
  }

  function isSkipped(map, slot, id, nam) {
    const exp = map[skipKey(slot, id)];
    if (typeof exp !== "number") return false;
    if (typeof nam === "number" && nam >= exp) {
      delete map[skipKey(slot, id)];
      return false;
    }
    return true;
  }

  function markSkip(map, slot, id, nam, ttl = 1.0) {
    if (!id) return;
    map[skipKey(slot, id)] = Number(nam || 0) + ttl;
  }

  function tocOk(ctx, enemyId) {
    if (!cfg.tocYeu) return true;
    const en = safe(() => ctx?.content?.enemies?.get?.(enemyId), null);
    if (!en) return false;
    const target = String(cfg.tocYeu);
    if (en.toc === target) return true;
    if (Array.isArray(en.toc) && en.toc.includes(target)) return true;
    if (en.ho_quai === target || en.ho_quai === "ho_quai." + target) return true;
    if (Array.isArray(en.tag) && (en.tag.includes("toc_" + target) || en.tag.includes(target))) return true;
    return false;
  }

  function _getTocEnemies(ctx) {
    const k = `${cfg.tocYeu}|${cfg.capMode}|${cfg.capTu}|${cfg.capDen}|${ctx?.run?.nhanVat?.canhGioi ?? 0}`;
    if (_tocCache.key === k && _tocCache.list) return _tocCache.list;
    const list = [];
    for (const en of safe(() => ctx?.content?.enemies?.values?.() || [], [])) {
      if (!en || en.loai !== "yeu_thu" || en.muc === "boss") continue;
      if (!tocOk(ctx, en.id)) continue;
      list.push(en);
    }
    _tocCache.key = k;
    _tocCache.list = list;
    return list;
  }

  function tocBai(ctx, slot) {
    if (!cfg.tocYeu) return true;
    const inf = safe(() => ctx?.world?.info?.(slot), null);
    if (!inf) return false;
    const slotDh = Array.isArray(inf.diaHinh) ? inf.diaHinh : [];
    const tier = Math.floor(Number(inf.capNen ?? ctx?.run?.nhanVat?.canhGioi ?? 0));
    const range = safe(() => ctx?.content?.encounters?.get?.("ev.san_yeu")?.vars?.yeu_thu?.canh_gioi, null) || [0, 0];
    const minOff = Math.min(-1, Number(range[0] ?? 0));
    const maxOff = Math.max(0, Number(range[1] ?? 0));
    const minCg = tier + minOff;
    const maxCg = tier + maxOff;
    const customCap = (cfg.capMode || "san") !== "san";
    for (const en of _getTocEnemies(ctx)) {
      const enDh = Array.isArray(en.dia_hinh) ? en.dia_hinh : [];
      if (enDh.length && slotDh.length && !enDh.some((d) => slotDh.includes(d))) continue;
      if (en.canh_gioi === undefined) return true;
      if (customCap) {
        if (capOk(en.canh_gioi, ctx.run)) return true;
      } else {
        if (en.canh_gioi >= minCg && en.canh_gioi <= maxCg) return true;
      }
    }
    return false;
  }

  function isBagFull(nv, ctx) {
    if (!nv) return false;
    if (Object.keys(nv.choCat || {}).length > 0) return true;
    const td = C("character/tui_do");
    if (td && typeof td.oTui === "function" && typeof td.sucChua === "function") {
      const used = safe(() => td.oTui(nv, ctx?.content).length, 0);
      const cap = safe(() => td.sucChua(nv, ctx?.content), 0);
      if (cap > 0 && used >= cap) return true;
    }
    return false;
  }

  function autoSplitFullBag(g, r, ctx, force = false) {
    if (!cfg.tuTachTuiDay || !g || !r?.nhanVat) return false;
    const nv = r.nhanVat;
    const choCount = Object.keys(nv.choCat || {}).length;
    const bagLen = Object.keys(nv.tuiDo || {}).length;
    const tk = `${Math.floor(Number(r.nam || 0) * 12)}|${bagLen}|${choCount}`;
    if (!force && state.tachKey === tk) return false;
    state.tachKey = tk;
    let did = false;
    if (typeof g.modAction === "function") {
      let beforeCnt = 0;
      for (const k in nv.tuiDo) beforeCnt += (nv.tuiDo[k] || 0);
      safe(() => g.modAction("thien_dao_thanh_nhan", "tach_thay_the", { mode: "all" }));
      const afterNv = safe(() => api.state()?.run?.nhanVat, nv);
      let afterCnt = 0;
      for (const k in (afterNv?.tuiDo || {})) afterCnt += (afterNv.tuiDo[k] || 0);
      if (afterCnt !== beforeCnt) {
        did = true;
        alog("⚗️ Túi đầy — đã tự tách vật phẩm thay thế theo cài đặt.");
      }
    }
    if (typeof g.catDoCho === "function") {
      const curNv = safe(() => api.state()?.run?.nhanVat, nv);
      for (const id of Object.keys(curNv?.choCat || {})) {
        safe(() => g.catDoCho(id));
      }
    }
    return did;
  }

  function getMonDrops(ctx, itemId) {
    if (!itemId) return null;
    if (_dropCache.id === itemId && _dropCache.ds) return _dropCache;
    const tdc = safe(() => C("combat/loot")?.tableDropChances, null);
    const ds = new Set();
    const dh = new Set();
    const list = [];
    for (const en of safe(() => ctx?.content?.enemies?.values?.() || [], [])) {
      const direct = (en.roi || []).some((r) => r && r.add_item === itemId);
      const p = tdc ? Number(safe(() => tdc(ctx.content, en).get(itemId), 0)) || 0 : 0;
      if (direct || p > 0) list.push({ en, p: direct ? 1 : p });
    }
    const common = list.filter((x) => x.p >= 0.05);
    for (const x of common.length ? common : list) {
      ds.add(x.en.id);
      for (const d of x.en.dia_hinh || []) dh.add(d);
    }
    _dropCache.id = itemId;
    _dropCache.ds = ds;
    _dropCache.dh = dh;
    return _dropCache;
  }

  function monBai(ctx, slot) {
    if (!cfg.monId) return true;
    const D = getMonDrops(ctx, cfg.monId);
    if (!D || !D.dh.size) return true;
    return !!safe(() => ctx.world.info(slot).diaHinh.some((d) => D.dh.has(d)), false);
  }

  function pickHuntPlan(g, t, slot, nam) {
    const mode = cfg.dauDanMode || "uu_tien";
    const lvA = safe(() => g.huntRisk(t.id, true)?.level, null);
    const lvN = safe(() => g.huntRisk(t.id, false)?.level, null);
    const apexSkipped = isSkipped(state.skipApex, slot, t.id, nam);
    if (mode === "luon") {
      return allowed(lvA) && !apexSkipped ? { apex: true, lv: lvA } : null;
    }
    if (mode === "thuong") {
      return allowed(lvN) ? { apex: false, lv: lvN } : null;
    }
    if (allowed(lvA) && !apexSkipped) return { apex: true, lv: lvA };
    if (allowed(lvN)) return { apex: false, lv: lvN };
    return null;
  }

  function regionLevel(ctx, slot) {
    const f = safe(() => C("world/noi")?.regionLevel, null) || safe(() => C("encounter/director")?.regionLevel, null);
    if (f) {
      const lv = safe(() => f(ctx, slot), null);
      if (lv) return lv;
    }
    const inf = safe(() => ctx?.world?.info?.(slot), null);
    const me = Number(ctx?.run?.nhanVat?.canhGioi || 0);
    const cn = Number(inf?.capNen ?? me);
    if (cn <= me - 1) return "an_toan";
    if (cn <= me + 0.5) return "ngang_suc";
    if (cn <= me + 2) return "hiem";
    return "tu_dia";
  }

  function placeName(ctx, slot) {
    return safe(() => ctx?.world?.info?.(slot)?.ten, null) || String(slot || "");
  }

  function travelYears(ctx, slot, fromSlot) {
    const f = safe(() => C("world/travel")?.travelYears, null);
    if (!f) return null;
    if (fromSlot && fromSlot !== ctx.run.viTri) {
      return safe(() => f({ ...ctx, run: { ...ctx.run, viTri: fromSlot } }, slot), null);
    }
    return safe(() => f(ctx, slot), null);
  }

  function distDam(ctx, slotA, slotB) {
    if (!slotA || !slotB || slotA === slotB) return 0;
    const g = G();
    if (ctx?.run?.viTri === slotA && typeof g?.distanceLi === "function") {
      const d = safe(() => Number(g.distanceLi(slotB)), null);
      if (d !== null && isFinite(d)) return d;
    }
    if (ctx?.run?.viTri === slotB && typeof g?.distanceLi === "function") {
      const d = safe(() => Number(g.distanceLi(slotA)), null);
      if (d !== null && isFinite(d)) return d;
    }
    const td = safe(() => C("world/travel")?.travelDistance, null);
    if (td) {
      const u = safe(() => Number(td(ctx, slotA, slotB)), null);
      if (u !== null && isFinite(u)) {
        const raw = u * 10;
        return raw < 100 ? Math.round(raw / 10) * 10 : Math.round(raw / 50) * 50;
      }
    }
    const wd = safe(() => Number(ctx?.world?.distance?.(slotA, slotB)), null);
    if (wd !== null && isFinite(wd)) {
      const raw = wd * 10;
      return raw < 100 ? Math.round(raw / 10) * 10 : Math.round(raw / 50) * 50;
    }
    return 999999;
  }

  function actDoneKey(slot, actId, nam) {
    return `${slot}|${actId}|${Math.floor(Number(nam || 0) * 12)}`;
  }

  function isActivityOnCooldown(r, slot, actId) {
    const nam = Number(r?.nam || 0);
    const memUntil = state.actCooldown?.[`${slot}|${actId}`];
    if (typeof memUntil === "number" && nam < memUntil) return true;
    const flags = r?.noiChon?.[slot]?.flags;
    if (!flags) return false;
    const id = String(actId || "");
    if (/km_dao_khoang/i.test(id) && typeof flags.km_dao_khoang === "number" && nam - flags.km_dao_khoang < 2) {
      return true;
    }
    if (/hd_thu_linh_dien/i.test(id) && typeof flags.hd_thu_linh_dien === "number" && nam - flags.hd_thu_linh_dien < 1) {
      return true;
    }
    return false;
  }

  function classifyActivity(act, ctx, cg) {
    if (!act || !act.id || act.lockedReason || act.an) return null;
    const id = String(act.id);
    const loai = String(act.loai || "");
    const encTen = safe(() => ctx?.content?.encounters?.get?.(id)?.ten, "") || "";
    const label = cleanText(act.ten || encTen || id);
    const full = `${id} ${label}`;
    if (/dong_phu|dp_|tm_duoc_vien|động phủ/i.test(full)) return null;
    if (cfg.tuHaiThuoc && /hai_thuoc|hái thuốc|thu thập.*dược|hd_thu_linh_dien|thu linh điền/i.test(full)) {
      return { kind: "hai_thuoc", label, prio: 3 };
    }
    if (cfg.tuDaoKhoang && /dao_khoang|khai_khoang|dao_mo|đào khoáng|khai khoáng|đào quặng|mỏ khoáng/i.test(full)) {
      return { kind: "dao_khoang", label, prio: 3 };
    }
    if (cfg.tuTimLinhDuoc && cg >= 5 && /tim_linh_duoc|tìm linh dược|tầm linh dược|dò linh dược/i.test(full)) {
      return { kind: "tim_linh_duoc", label, prio: 3 };
    }
    if (cfg.tuDoAmKhi && cg >= 5 && /do_am_khi|dò âm khí|tầm âm khí|tham_do_am_khi/i.test(full)) {
      return { kind: "do_am_khi", label, prio: 3 };
    }
    if (cfg.tuSuKien && (loai === "overlay" || loai === "su_kien")) {
      return { kind: loai, label, prio: loai === "overlay" ? 1 : 2 };
    }
    return null;
  }

  function getRemoteActivities(ctx, r, slot) {
    const cg = Number(r?.nhanVat?.canhGioi || 0);
    const raw = safe(() => C("encounter/director")?.placeActivities?.(ctx, slot), []) || [];
    const list = [...raw];
    const node = r?.nodes?.[slot];
    if (node?.encounter && !node.done && !list.some((a) => a && a.id === node.encounter)) {
      list.push({
        id: node.encounter,
        loai: "overlay",
        ten: safe(() => ctx?.content?.encounters?.get?.(node.encounter)?.ten, node.encounter),
      });
    }
    const out = [];
    for (const act of list) {
      const cls = classifyActivity(act, ctx, cg);
      if (!cls) continue;
      if (isActivityOnCooldown(r, slot, act.id)) continue;
      if (state.doneAct[actDoneKey(slot, act.id, r.nam)]) continue;
      out.push({ act, cls });
    }
    out.sort((a, b) => a.cls.prio - b.cls.prio);
    return out;
  }

  function pickLocalActivity(g, ctx, r) {
    if (!cfg.tuSuKien && !cfg.tuHaiThuoc && !cfg.tuDaoKhoang && !cfg.tuTimLinhDuoc && !cfg.tuDoAmKhi) return null;
    if (typeof g.reopenPlace === "function" && (!g.noiView?.() || g.noiView()?.slot !== r.viTri)) {
      safe(() => g.reopenPlace());
    }
    const nvView = safe(() => g.noiView?.(), null);
    if (!nvView || nvView.slot !== r.viTri) return null;
    const cg = Number(r?.nhanVat?.canhGioi || 0);
    const out = [];
    for (const act of nvView.hoatDong || []) {
      const cls = classifyActivity(act, ctx, cg);
      if (!cls) continue;
      if (isActivityOnCooldown(r, r.viTri, act.id)) continue;
      if (state.doneAct[actDoneKey(r.viTri, act.id, r.nam)]) continue;
      out.push({ act, cls });
    }
    out.sort((a, b) => a.cls.prio - b.cls.prio);
    return out[0] || null;
  }

  function pickHealPill(nv, ctx) {
    if (cfg.anDan === "tat") return null;
    const items = ctx?.content?.items;
    if (!items) return null;
    const pk = safe(() => C("character/heal_item")?.pickHealItem, null);
    if (pk) {
      const p = safe(() => pk(nv, items, cfg.anDan === "lon" ? "strongest" : "cheapest", ctx.run?.flags || {}), null);
      const it0 = p && p.id ? items.get(p.id) : null;
      if (it0) return { id: p.id, ten: it0.ten, pc: Number(it0.pham_cap) || 1, heal: p.heal };
    }
    const list = [];
    const maxGap = Number(nv.canhGioi || 0) >= 6 ? 8 : 2;
    for (const [id, cnt] of Object.entries(nv.tuiDo || {})) {
      if (!(cnt > 0)) continue;
      const it = items.get(id);
      const hl = Array.isArray(it?.dung) ? it.dung.find((e) => e && typeof e.heal === "number") : null;
      if (!it || !hl) continue;
      if (it.canh_gioi !== undefined && Number(nv.canhGioi || 0) > it.canh_gioi + maxGap) continue;
      list.push({ id, ten: it.ten, pc: Number(it.pham_cap) || 1, heal: hl.heal });
    }
    list.sort((a, b) => (cfg.anDan === "lon" ? b.pc - a.pc || b.heal - a.heal : a.pc - b.pc || a.heal - b.heal));
    return list[0] || null;
  }

  function doBeQuan(y, why) {
    const g = G();
    const r = safe(() => api.state()?.run, null);
    const nv = r?.nhanVat;
    if (!g || !nv || typeof g.chuanBiBeQuan !== "function" || typeof g.beQuan !== "function" || typeof g.nhapDinh !== "function") {
      return false;
    }
    const maxTho = safe(() => C("character/character")?.thoNguyenToiDa?.(nv), null);
    if (maxTho && maxTho - nv.tuoi - y < Math.max(Number(cfg.thoMin) || 0, 1)) return false;
    const cb = safe(() => g.chuanBiBeQuan({ nam: y, dan: [] })?.cb, null);
    if (!cb || cb.chan) return false;
    const yy = Math.min(y, Number(cb.namToiDa) || y);
    if (Number(cb.rentPerYear || 0) * yy > Number(nv.linhThach || 0)) return false;
    const ok = safe(() => {
      g.beQuan();
      if (safe(() => api.state()?.run?.active?.id, null) !== "ev.be_quan") return false;
      g.choose(0);
      if (safe(() => api.state()?.run?.active?.waiting?.kind, null) !== "be_quan") return false;
      g.nhapDinh({ nam: yy, dan: [] });
      g.closeEncounter();
      return true;
    }, false);
    if (ok) alog(`🧘 Bế quan ${fmtYears(yy)} (${why}).`);
    return ok;
  }

  function autoFlee(g, ctx, lyDo) {
    const A = C("combat/actions");
    const t = ctx?.run?.tran;
    if (!t || cfg.chay !== "tu" || !A?.giaBoChay) {
      return stop(`${lyDo || "Trận không an toàn"} — cần tự xử lý.`);
    }
    const blk = safe(() => A.escapeBlock(t), null);
    if (blk) return stop(`Không thể bỏ chạy (${blk}) — cần tự xử lý.`);
    const cost = safe(() => A.giaBoChay(t), null);
    if (!cost) return stop("Không đọc được phí bỏ chạy — cần tự xử lý.");
    state.chay++;
    alog(`🏃 ${lyDo || "Bỏ chạy"}`);
    const greed = safe(() => A.escapeGreed(t), "all");
    safe(() => g.hanhDongTran({ loai: "bo_chay", nem: greed }));
    return 350;
  }

  function handleCombat(g, r, ctx) {
    const tran = r.tran;
    if (tran.ketThuc) {
      if (tran.ketThuc === "thang") state.thang++;
      else if (tran.ketThuc === "thua") {
        state.thua++;
        alog("💀 Thua trận.");
      }
      state.bmTran = null;
      state.tdN = 0;
      g.xongTran();
      return 150;
    }

    if (cfg.neTrum && !tran.daGiaoChien && (tran.dich || []).some((x) => x && x.overlord)) {
      for (const x of tran.dich || []) {
        for (const id of [x.id, x.ma, x.goc, x.enemyId]) if (id) markSkip(state.skipEnemy, r.viTri, id, r.nam, 1.0);
      }
      return autoFlee(g, ctx, "Gặp Trùm (Né trùm bật)");
    }

    const d = safe(() => g.duKienTran(), null);
    if (d) {
      if (!d.thang) {
        for (const x of tran.dich || []) {
          for (const id of [x.id, x.ma, x.goc, x.enemyId]) if (id) markSkip(state.skipEnemy, r.viTri, id, r.nam, 1.0);
        }
        return autoFlee(g, ctx, "Game dự đoán thua");
      }
      const lvT = d.ketQua?.thuongThe ? "ngang_suc" : "an_toan";
      if (!allowed(lvT)) {
        for (const x of tran.dich || []) {
          for (const id of [x.id, x.ma, x.goc, x.enemyId]) if (id) markSkip(state.skipEnemy, r.viTri, id, r.nam, 1.0);
        }
        return autoFlee(g, ctx, `Trận ${MUC_TEN[lvT]} ngoài màu cho phép`);
      }
      const maxHp = Number(tran.ta?.khiHuyetToiDa || 0);
      if (maxHp > 0 && Number(cfg.mauMin || 0) > 0) {
        const minPct = (Number(d.khiHuyetThapNhat || 0) / maxHp) * 100;
        if (minPct < Number(cfg.mauMin)) {
          for (const x of tran.dich || []) {
            for (const id of [x.id, x.ma, x.goc, x.enemyId]) if (id) state.skipEnemy[id] = 1;
          }
          if (cfg.chay === "dung") return stop(`Máu dự đoán tụt dưới ${cfg.mauMin}%.`);
          return autoFlee(g, ctx, `Máu dự đoán tụt dưới ${cfg.mauMin}%`);
        }
      }

      if (cfg.banMenh) {
        const natal = (tran.ta?.chieu || []).find((x) => x && x.natal && !x.bloodYears);
        const tk = `${tran.req?.enemyId || ""}|${Math.floor(r.nam * 120)}`;
        if (natal && state.bmTran !== tk + "|done") {
          if (!tran.daGiaoChien) {
            state.bmTran = tk;
            g.hanhDongTran({ loai: "giao_chien" });
            return 160;
          }
          if (tran.luot === "ta") {
            state.bmTran = tk + "|done";
            safe(() => g.hanhDongTran({ loai: "chieu", id: natal.id }));
            return 180;
          }
        }
      }

      if (d.duocTocChien) {
        g.tocChienTran();
        return 140;
      }
    }

    // Non-quick-combat (Tinh Anh, Boss, Hardcore break bars, etc.): fight automatically!
    if (!tran.daGiaoChien) {
      state.tdN = 0;
      alog("⚔ Giao chiến tự động (không tốc chiến).");
      g.hanhDongTran({ loai: "giao_chien" });
      return 180;
    }
    if (++state.tdN > 450) {
      return stop("Trận kéo dài quá 450 lượt.");
    }
    if (tran.luot && tran.luot !== "ta") {
      return 120;
    }
    const lk = Number(tran.ta?.linhKhi ?? 999);
    const skills = (tran.ta?.chieu || []).filter((c) => c && !c.biKhoa && (c.hoi || 0) <= 0 && (c.chiPhi ?? 0) <= lk);
    if (skills.length) {
      safe(() => g.hanhDongTran({ loai: "chieu", id: skills[0].id }));
    } else {
      safe(() => g.hanhDongTran({ loai: "ket_thuc" }));
    }
    return 140;
  }

  function handleActive(g, r, ctx) {
    const v = safe(() => g.encounterView(), null);
    if (!v) return stop("Không đọc được sự kiện hiện tại.");
    if (v.waiting === "xu_tri") {
      if (cfg.xuTri === "hoi") return stop("Đang chờ đạo hữu tự xử trí kẻ địch.");
      safe(() => g.xuTri(cfg.xuTri || "ket_lieu"));
      return 220;
    }
    if (v.waiting === "enemy_escape") {
      if (typeof g.choosePursuit === "function") {
        g.choosePursuit(cfg.dichChay === "duoi" ? "chase" : "release");
        return 220;
      }
      return stop("Địch bỏ chạy, cần tự chọn.");
    }
    if (v.done) {
      const tail = (v.transcript || []).slice(-3).map((x) => x.text || "").join(" ");
      g.closeEncounter();
      state.hunting = false;
      if (state.doingActivity) {
        state.doneAct[actDoneKey(state.doingActivity.slot, state.doingActivity.id, r.nam)] = 1;
        state.doingActivity = null;
      }
      const curR = safe(() => api.state()?.run, r);
      const curNv = curR?.nhanVat;
      if (/túi đầy/i.test(tail) || isBagFull(curNv, ctx)) {
        if (cfg.tuTachTuiDay) {
          autoSplitFullBag(g, curR, ctx, true);
        }
        const afterNv = safe(() => api.state()?.run?.nhanVat, curNv);
        if (cfg.dungTuiDay && isBagFull(afterNv, ctx)) {
          return stop("Túi đầy (theo cài đặt Dừng khi túi đầy).");
        }
      }
      return 140;
    }

    const ch0 = (v.choices || []).filter((c) => c.available);
    const bad = cfg.tranhNghiep
      ? ch0.filter((c) => /giết.*hạc|bắt.*hạc|ra tay.*hiền|đoạt.*linh thú/i.test(cleanText(c.text)))
      : [];
    const ch = ch0.filter((c) => !bad.includes(c));

    // Săn yêu / Chọn loài khác
    if (/truy_tim_yeu|truy_tim_dau_dan|san_yeu|hang/.test(String(v.id || "")) && (state.hunting || /san_yeu/.test(String(v.id || "")))) {
      if (/san_yeu/.test(String(v.id || "")) || ch.some((c) => /chọn loài khác/i.test(cleanText(c.text)))) {
        const T0 = buildTargetList(g, ctx);
        if (T0.length) {
          const t = T0[0];
          state.hunting = true;
          state.n++;
          state.lanTheo = { id: t.id, lv: t.lv, apex: t.apex };
          alog(`🔎 Lần ${state.n}: ${t.apex ? "lùng đầu đàn " : "truy tìm "}${t.ten} (${MUC_TEN[t.lv]}, ~${fmtYears((t.apex ? t.apexMonths : t.months) / 12)}).`);
          g.targetedHunt(t.id, !!t.apex);
          return 220;
        }
      }
      const fList = ch.filter((c) => c.risk && allowed(c.risk.level));
      if ((cfg.dauDanMode || "uu_tien") !== "thuong") {
        fList.sort((a, b) => (/đầu đàn/i.test(cleanText(b.text)) ? 1 : 0) - (/đầu đàn/i.test(cleanText(a.text)) ? 1 : 0));
      }
      if (fList.length) {
        const f = fList[0];
        state.lanTheo = null;
        alog(`🐾 ${cleanText(f.text)} (${MUC_TEN[f.risk.level]})`);
        g.choose(f.index);
        return 200;
      }
      const lt = state.lanTheo;
      state.lanTheo = null;
      if (lt?.id) {
        markSkip(lt.apex ? state.skipApex : state.skipEnemy, r.viTri, lt.id, r.nam, 1.0);
      }
      const retreat = ch.find(
        (c) =>
          !c.risk &&
          !c.check &&
          !c.canhBao &&
          !c.xacNhan &&
          !(c.vat || []).length &&
          (c.thoat || /^(thôi|để lại|bỏ đi|rời đi|lui|tránh|quay)/i.test(cleanText(c.text)))
      );
      if (retreat) {
        state.hunting = false;
        g.choose(retreat.index);
        return 200;
      }
      const forcedFight = ch.find((c) => c.risk);
      if (forcedFight && cfg.chay === "tu") {
        alog(`⚔ Giáp mặt (${MUC_TEN[forcedFight.risk.level] || forcedFight.risk.level}) — kiểm tra dự kiến trận.`);
        g.choose(forcedFight.index);
        return 200;
      }
    }

    const isIntentional =
      !!state.doingActivity ||
      (cfg.tuSuKien && !/san_yeu|truy_tim_yeu|truy_tim_dau_dan|chan_duong|cuop|phuc_kich/i.test(String(v.id || "")));

    if (isIntentional) {
      const progChoice = ch.find(
        (c) =>
          !c.thoat &&
          !c.risk &&
          !c.canhBao &&
          !c.xacNhan &&
          !(c.vat || []).length &&
          !/^(thôi|để lại|bỏ đi|rời đi|lui|tránh|quay)/i.test(cleanText(c.text)) &&
          !/tiêu|mất|trả|rời|bỏ đi|thoát|quay lại/i.test(cleanText(c.text))
      );
      if (progChoice) {
        g.choose(progChoice.index);
        return 220;
      }
      const eventFight = ch
        .filter((c) => c.risk && allowed(c.risk.level) && !c.canhBao && !c.xacNhan)
        .sort((a, b) => MUC_BAC[a.risk.level] - MUC_BAC[b.risk.level])[0];
      if (eventFight) {
        g.choose(eventFight.index);
        return 220;
      }
      if (state.doingActivity && state.doingActivity.slot === r.viTri) {
        const cdYears = /km_dao_khoang|dao_khoang|khai_khoang/i.test(state.doingActivity.id) ? 2 : 1;
        state.actCooldown[`${r.viTri}|${state.doingActivity.id}`] = Number(r.nam || 0) + cdYears;
        state.doneAct[actDoneKey(r.viTri, state.doingActivity.id, r.nam)] = 1;
        state.doingActivity = null;
      }
    }

    // Biến cố ngẫu nhiên trên đường: né hại, ưu tiên thoát an toàn hoặc lựa chọn vô hại
    const safeRetreat = ch.find(
      (c) =>
        (c.thoat || /^(thôi|để lại|bỏ đi|rời đi|lui|tránh|quay)/i.test(cleanText(c.text))) &&
        !c.risk &&
        !c.canhBao &&
        !c.xacNhan &&
        !(c.vat || []).length
    );
    if (safeRetreat) {
      g.choose(safeRetreat.index);
      return 200;
    }
    const safeNeutral = ch.find(
      (c) => !c.risk && !c.canhBao && !c.xacNhan && !(c.vat || []).length && !/tiêu|mất|trả/i.test(cleanText(c.text))
    );
    if (safeNeutral) {
      g.choose(safeNeutral.index);
      return 200;
    }
    const safeFight = ch
      .filter((c) => c.risk && allowed(c.risk.level))
      .sort((a, b) => MUC_BAC[a.risk.level] - MUC_BAC[b.risk.level])[0];
    if (safeFight) {
      g.choose(safeFight.index);
      return 200;
    }
    return stop(`Gặp biến cố "${cleanText(v.ten || v.id)}" cần tự chọn.`);
  }

  function buildTargetList(g, ctx) {
    const D = cfg.monId ? getMonDrops(ctx, cfg.monId) : null;
    const raw = safe(() => g.huntTargets(), []) || [];
    const list = [];
    for (const t of raw) {
      if (!t || !t.id) continue;
      if (cfg.boHac && isGentleEnemy(ctx, t.id, t.ten)) continue;
      if (isSkipped(state.skipEnemy, ctx?.run?.viTri, t.id, ctx?.run?.nam)) continue;
      if (cfg.neTrum && safe(() => ctx.content.enemies.get(t.id)?.overlord, false)) continue;
      const cg = safe(() => ctx.content.enemies.get(t.id)?.canh_gioi, null);
      if (cfg.capMode !== "san" && !capOk(cg, ctx.run)) continue;
      if (!tocOk(ctx, t.id)) continue;
      if (D && D.ds.size && !D.ds.has(t.id)) continue;
      const plan = pickHuntPlan(g, t, ctx?.run?.viTri, ctx?.run?.nam);
      if (!plan) continue;
      list.push({ ...t, apex: plan.apex, lv: plan.lv, cg });
    }
    list.sort(
      (x, y) =>
        ((y.apex ? 1 : 0) - (x.apex ? 1 : 0)) ||
        (MUC_BAC[y.lv] - MUC_BAC[x.lv]) ||
        ((y.cg ?? 0) - (x.cg ?? 0)) ||
        ((x.apex ? x.apexMonths : x.months) - (y.apex ? y.apexMonths : y.months))
    );
    return list;
  }

  function step() {
    if (!state.on) return;
    const g = G();
    const s = safe(() => api.state(), null);
    const r = s?.run;
    if (!g || !r || r.ketThuc) {
      return stop("Kiếp đã kết thúc.");
    }
    if (r.realmTrip) {
      state.waitingTrip = true;
      state.on = false;
      _globalActive = false; setNativeAutoHunting(false);
      alog("🌀 Vào bí cảnh — tạm nghỉ Tự Săn, ra ngoài sẽ tự chạy tiếp.");
      notifyUi();
      return;
    }

    const ctx = getCtx();
    if (!ctx) return stop("Không đọc được ngữ cảnh bản đồ.");
    const nv = r.nhanVat;

    if (r.tran) {
      return schedule(handleCombat(g, r, ctx));
    }
    if (r.active) {
      return schedule(handleActive(g, r, ctx));
    }
    if (r.difficulty === "oneLife" && nv) {
      const hpMax = Number(nv.khiHuyetToiDa || 0);
      const hpCur = Number(nv.khiHuyet || 0);
      const hasInjury = Number(nv.thuongThe || 0) > 0;
      if ((hpMax > 0 && hpCur / hpMax < 0.35) || hasInjury) {
        return stop("⚠️ Dừng Tự Săn (Bảo vệ 1 mạng): Khí huyết thấp hoặc có thương thế, hãy hồi phục trước!");
      }
    }

    // Truy đuổi: quay về thành gần nhất nếu ngoài màu hoặc đánh trả nếu được
    if (r.truyDuoi) {
      const safeTown = (r.daKhamPha || []).find((sl) => {
        const inf = safe(() => ctx.world.info(sl), null);
        return inf?.diaDanh && ["kinh_do", "thanh", "tran"].includes(inf.diaDanh.loai) && !safe(() => g.travelBlockReason(sl), null);
      });
      if (safeTown && safeTown !== r.viTri) {
        if (state.veLai == null) state.veLai = r.viTri;
        alog(`🏃 Có kẻ truy đuổi — tạm lánh về ${placeName(ctx, safeTown)}.`);
        g.travelTo(safeTown);
        return schedule(400);
      }
    } else if (state.veLai != null) {
      const back = state.veLai;
      state.veLai = null;
      if (back !== r.viTri && !safe(() => g.travelBlockReason(back), null)) {
        alog(`↩ Hết truy đuổi — quay lại ${placeName(ctx, back)}.`);
        g.travelTo(back);
        return schedule(400);
      }
    }

    // Tự cất đồ chờ
    if (typeof g.catDoCho === "function") {
      const choIds = Object.keys(nv.choCat || {});
      const ck = `${Math.floor(r.nam * 12)}|${choIds.length}|${Object.keys(nv.tuiDo || {}).length}`;
      if (choIds.length && state.catKey !== ck) {
        state.catKey = ck;
        for (const id of choIds) safe(() => g.catDoCho(id));
      }
    }

    // Túi đầy: tự tách thay thế theo cài đặt hoặc dừng
    if (isBagFull(nv, ctx)) {
      if (cfg.tuTachTuiDay) {
        autoSplitFullBag(g, r, ctx, false);
      }
      const nv2 = safe(() => api.state()?.run?.nhanVat, nv);
      if (cfg.dungTuiDay && isBagFull(nv2, ctx)) {
        return stop("Túi đầy (theo cài đặt Dừng khi túi đầy).");
      }
    }

    // Tự chữa thương
    if (Number(nv.thuongThe) > 0) {
      const ak = `${Math.floor(r.nam * 12)}|${nv.thuongThe}`;
      const pill = pickHealPill(nv, ctx);
      if (pill && state.anKey !== ak) {
        state.anKey = ak;
        alog(`💊 Ăn ${pill.ten} để chữa thương.`);
        safe(() => g.useItem(pill.id));
        return schedule(250);
      }
      if (cfg.bqThuong && state.bqKey !== ak) {
        state.bqKey = ak;
        const need = safe(() => C("kernel/time")?.namLanhHet?.(nv), 0) || 0;
        if (need > 0 && doBeQuan(Math.max(1 / 12, need / 1.5 + 0.05), "dưỡng thương")) {
          return schedule(350);
        }
      }
      if (cfg.dungThuong && Number(safe(() => api.state()?.run?.nhanVat?.thuongThe, 0) || 0) > 0) {
        return stop("Đang bị thương và hết đan chữa thương.");
      }
    }

    // Thọ nguyên
    const maxTho = safe(() => C("character/character")?.thoNguyenToiDa?.(nv), null);
    if (maxTho && Number(cfg.thoMin || 0) > 0 && maxTho - nv.tuoi < Number(cfg.thoMin)) {
      return stop(`Thọ nguyên còn dưới ${cfg.thoMin} năm.`);
    }

    // Kiểm tra Tu Vi đầy (không dừng ngớ ngẩn khi mod chặn đột phá)
    const R0 = C("kernel/realms");
    const needTv = safe(() => R0?.tuViCan?.(nv.canhGioi, nv.tieuCanhGioi), null);
    const maxStage = safe(() => R0?.CANH_GIOI?.[nv.canhGioi]?.mocBeQuan?.length, 4) || 4;
    const isPeak = Number(nv.tieuCanhGioi || 0) >= maxStage - 1;
    if (needTv && nv.tuVi >= needTv && isPeak) {
      const modBlk = getBreakthroughBlockReason(r, ctx.content);
      if (modBlk) {
        if (!state.warnDotBlock) {
          state.warnDotBlock = true;
          alog(`⚠ Tu vi đầy (${modBlk}) — Tự Săn vẫn tiếp tục.`);
        }
      } else if (cfg.dungDotPha) {
        return stop("Đã đủ tu vi đột phá cảnh giới lớn.");
      } else if (!state.warnFull) {
        state.warnFull = true;
        alog("⚠ Tu vi đã đầy — vẫn tiếp tục săn lấy đồ & linh thạch.");
      }
    }

    // Lịch luyện đầy
    const llMax = safe(() => C("progress/lich_luyen")?.lichLuyenToiDa?.(Number(nv.canhGioi) || 0), null);
    if (typeof llMax === "number" && typeof nv.lichLuyen === "number" && nv.lichLuyen >= llMax - 0.01) {
      if (cfg.llDay === "dung") return stop("Lịch luyện đã đầy.");
      if (cfg.llDay === "bq" && state.llKey !== Math.floor(r.nam / 2)) {
        state.llKey = Math.floor(r.nam / 2);
        const yn = safe(() => g.chuanBiBeQuan({ nam: 10, dan: [] })?.nextRealmYears, null);
        const y = Math.min(10, typeof yn === "number" && isFinite(yn) && yn > 0.1 ? yn : 10);
        if (doBeQuan(y, "chuyển lịch luyện thành tu vi")) return schedule(350);
      }
    }

    // Săn món hoàn thành
    if (cfg.monId) {
      const co = Number((nv.tuiDo || {})[cfg.monId]) || 0;
      if (co >= Math.max(1, Number(cfg.monSo || 1))) {
        const tenMon = safe(() => ctx.content.items.get(cfg.monId)?.ten, null) || cfg.monId;
        cfg.monId = "";
        saveCfg();
        return stop(`🎯 Đã săn đủ ${co} ${tenMon}!`);
      }
    }

    if (Number(cfg.dungLT || 0) > 0 && Number(nv.linhThach || 0) >= Number(cfg.dungLT)) {
      return stop(`Đã đạt ${cfg.dungLT} linh thạch.`);
    }
    if (state.n >= Number(cfg.toiDa || 999999)) {
      return stop(`Đã săn đủ ${state.n} lượt.`);
    }

    // Kiểm tra giới hạn khu vực tự săn tính từ điểm xuất phát
    const goc = state.origin || r.viTri;
    const areaLim = Math.max(0, Number(cfg.maxAreaDam || 0));
    if (areaLim > 0 && goc) {
      const dOrigin = distDam(ctx, goc, r.viTri);
      if (dOrigin > areaLim) {
        return stop(`Đã vượt khu vực tự săn (${dOrigin} / ${areaLim} dặm từ điểm xuất phát).`);
      }
    }

    // Xử lý sự kiện Chuyện lớn / Trước mắt / ? / Hái thuốc / Đào khoáng / Linh dược / Âm khí tại chỗ
    const localAct = pickLocalActivity(g, ctx, r);
    if (localAct && typeof g.chooseActivity === "function") {
      state.doingActivity = { slot: r.viTri, id: localAct.act.id, kind: localAct.cls.kind, label: localAct.cls.label };
      alog(`✨ ${localAct.cls.label} tại ${placeName(ctx, r.viTri)}.`);
      safe(() => g.chooseActivity(localAct.act.id));
      if (!safe(() => api.state()?.run?.active, null) && !safe(() => api.state()?.run?.tran, null)) {
        state.doneAct[actDoneKey(r.viTri, localAct.act.id, r.nam)] = 1;
        state.doingActivity = null;
      }
      return schedule(260);
    }
    if (r.oNoi === r.viTri && typeof g.leavePlace === "function") {
      safe(() => g.leavePlace());
    }

    // Săn tại chỗ
    const block = safe(() => g.targetHuntBlock(), null);
    if (!block) {
      const T = buildTargetList(g, ctx);
      if (T.length) {
        const t = T[0];
        state.hunting = true;
        state.n++;
        state.lanTheo = { id: t.id, lv: t.lv, apex: t.apex };
        alog(`🔎 Lần ${state.n}: ${t.apex ? "lùng đầu đàn " : "truy tìm "}${t.ten} tại ${placeName(ctx, r.viTri)} (${MUC_TEN[t.lv]}).`);
        g.targetedHunt(t.id, !!t.apex);
        return schedule(250);
      }
      state.tired[r.viTri] = { nam: r.nam, kind: "empty" };
    } else {
      state.tired[r.viTri] = { nam: r.nam, kind: "block" };
    }

    // Tìm vị trí kế tiếp (tối đa 1000 dặm, ưu tiên gần nhất, trong khu vực tự săn)
    const hopLim = Math.min(1000, Math.max(10, Number(cfg.maxHopDam || 300)));
    const me = Number(nv.canhGioi || 0);
    const capLim = maxWildCapNen(r);
    const effMe = capLim !== null ? Math.min(me, capLim) : me;
    const conLuot = (slot) => {
      const t = (r.sanYeu || {})[slot];
      return t ? 3 - Math.max(0, t[0] - (r.nam - t[1]) / 2) : 3;
    };

    const collectCandidates = ({ maxHop, relaxCap, relaxTired }) => {
      const list = [];
      for (const slot of r.daKhamPha || []) {
        if (slot === r.viTri) continue;
        if (safe(() => g.travelBlockReason(slot), null)) continue;
        const dHop = distDam(ctx, r.viTri, slot);
        if (dHop > maxHop) continue;
        if (areaLim > 0 && goc && distDam(ctx, goc, slot) > areaLim) continue;

        const inf = safe(() => ctx.world.info(slot), null);
        if (!inf) continue;

        const remActs = getRemoteActivities(ctx, r, slot);
        const hasEvent = remActs.some((x) => x.cls.kind === "overlay" || x.cls.kind === "su_kien");
        const hasAct = remActs.length > 0;

        let canHunt = false;
        const lv = regionLevel(ctx, slot);
        let cl = 0;
        if (isWildSlot(ctx, slot) && monBai(ctx, slot) && tocBai(ctx, slot) && allowed(lv)) {
          const capPass =
            relaxCap ||
            cfg.monId ||
            cfg.tocYeu ||
            cfg.capMode === "tat" ||
            typeof inf.capNen !== "number" ||
            (cfg.capMode === "toi"
              ? Math.abs(inf.capNen - effMe) <= 1
              : cfg.capMode === "tay"
              ? capOk(inf.capNen, r)
              : inf.capNen >= effMe - 1);
          if (capPass) {
            cl = conLuot(slot);
            const tr = state.tired[slot];
            const trNam = tr && typeof tr === "object" ? tr.nam : tr;
            const trKind = tr && typeof tr === "object" ? tr.kind : "block";
            const waitY = trKind === "empty" ? 0.5 : 1.5;
            if (cl >= 1 && (relaxTired || trNam === undefined || r.nam - trNam >= waitY)) {
              canHunt = true;
            }
          }
        }

        if (!hasAct && !canHunt) continue;
        const y = travelYears(ctx, slot);
        if (y === null) continue;
        list.push({
          slot,
          dHop,
          y,
          hasEvent,
          hasAct,
          canHunt,
          cl,
          capNen: typeof inf.capNen === "number" ? inf.capNen : -1,
          ten: inf.ten,
          lv,
        });
      }
      return list;
    };

    const wideHop = areaLim > 0 ? areaLim : Infinity;
    let usedRelaxCap = false;
    let candidates = collectCandidates({ maxHop: hopLim, relaxCap: false, relaxTired: false });
    if (!candidates.length && wideHop > hopLim) {
      candidates = collectCandidates({ maxHop: wideHop, relaxCap: false, relaxTired: false });
    }
    if (!candidates.length) {
      candidates = collectCandidates({ maxHop: wideHop, relaxCap: false, relaxTired: true });
    }
    if (!candidates.length && (cfg.capMode || "san") === "san") {
      usedRelaxCap = true;
      candidates = collectCandidates({ maxHop: wideHop, relaxCap: true, relaxTired: true });
    }

    // Ưu tiên khoảng cách gần nhất (dHop tăng dần), nếu phải nới cảnh giới thì ưu tiên cấp nền cao nhất
    candidates.sort((a, b) =>
      usedRelaxCap
        ? (b.hasEvent ? 1 : 0) - (a.hasEvent ? 1 : 0) ||
          (b.hasAct ? 1 : 0) - (a.hasAct ? 1 : 0) ||
          b.capNen - a.capNen ||
          a.dHop - b.dHop
        : a.dHop - b.dHop ||
          (b.hasEvent ? 1 : 0) - (a.hasEvent ? 1 : 0) ||
          (b.hasAct ? 1 : 0) - (a.hasAct ? 1 : 0) ||
          b.cl - a.cl
    );

    const best = candidates[0] || null;
    if (!best) {
      const extra = cfg.tocYeu ? ` (tộc ${tocTen(ctx, cfg.tocYeu)})` : cfg.monId ? " (theo món đang săn)" : "";
      return stop(`Không còn vị trí phù hợp trong ${hopLim} dặm${areaLim > 0 ? ` / khu vực ${areaLim} dặm` : ""}${extra}.`);
    }

    const tag = best.hasEvent ? "Sự kiện / ?" : best.hasAct ? "Thu thập" : MUC_TEN[best.lv];
    alog(`🚶 Di chuyển tới ${best.ten} (${best.dHop} dặm · ${tag} · ${fmtYears(best.y)}).`);
    state.recent.unshift(r.viTri);
    if (state.recent.length > 6) state.recent.pop();
    g.travelTo(best.slot);
    return schedule(320);
  }

  function schedule(ms = 240) {
    clearTimeout(state.timer);
    if (!state.on) return;
    state.timer = setTimeout(step, Math.max(100, ms));
  }

  function start() {
    const r = safe(() => api.state()?.run, null);
    if (!r || r.ketThuc) {
      safe(() => api.ui?.toast?.("Chưa vào kiếp chơi để Tự Săn."));
      return false;
    }
    state.on = true;
    state.waitingTrip = false;
    _globalActive = true; setNativeAutoHunting(true);
    state.origin = r.viTri;
    state.why = "";
    state.warnFull = false;
    state.warnDotBlock = false;
    state.skipEnemy = Object.create(null);
    state.skipApex = Object.create(null);
    state.doingActivity = null;
    state.doneAct = Object.create(null);
    state.actCooldown = Object.create(null);
    alog("▶ Bắt đầu Tự Săn (Thiên Đạo Thánh Nhân).");
    notifyUi();
    schedule(110);
    return true;
  }

  function stop(reason = "Đã dừng Tự Săn.") {
    clearTimeout(state.timer);
    state.timer = 0;
    state.on = false;
    state.waitingTrip = false;
    _globalActive = false; setNativeAutoHunting(false);
    state.hunting = false;
    state.why = cleanText(reason);
    if (reason) alog(`⏹ ${state.why}`);
    notifyUi();
    return 0;
  }

  function toggle() {
    return state.on ? stop("Đã tạm dừng.") : start();
  }

  try {
    api.on?.("realmTripEnded", () => {
      if (state.waitingTrip && !state.on) {
        setTimeout(() => {
          if (state.waitingTrip && !state.on) start();
        }, 400);
      }
    });
  } catch {}

  function syncPill() {
    if (!cfg.showPill && !state.on) {
      if (_pillEl) _pillEl.style.display = "none";
      return;
    }
    if (!_pillEl && typeof document !== "undefined" && document.body) {
      const b = document.createElement("button");
      b.type = "button";
      b.id = "ah-float-pill";
      b.className = "nl-autohunt-pill";
      b.style.cssText = [
        "position:fixed",
        "right:14px",
        "bottom:64px",
        "z-index:9998",
        "padding:6px 12px",
        "border-radius:999px",
        "border:1.5px solid #b99b6b",
        "background:#2b1d12",
        "color:#f8e8c8",
        "font-size:12px",
        "font-weight:700",
        "cursor:grab",
        "user-select:none",
        "-webkit-user-select:none",
        "touch-action:none",
        "box-shadow:0 3px 10px rgba(0,0,0,.35)",
        "display:none",
      ].join(";");
      const PILL_POS_KEY = "mod:thien_dao_thanh_nhan:ah_pill_pos";
      const clampPos = (left, top) => {
        const w = b.offsetWidth || 100;
        const h = b.offsetHeight || 32;
        const maxL = Math.max(8, (window.innerWidth || 360) - w - 8);
        const maxT = Math.max(8, (window.innerHeight || 640) - h - 8);
        return {
          left: Math.min(maxL, Math.max(8, Math.round(left))),
          top: Math.min(maxT, Math.max(8, Math.round(top))),
        };
      };
      const applyPos = (pos) => {
        const p = clampPos(pos.left, pos.top);
        b.style.right = "auto";
        b.style.bottom = "auto";
        b.style.left = `${p.left}px`;
        b.style.top = `${p.top}px`;
        return p;
      };
      try {
        const savedPos = JSON.parse(localStorage.getItem(PILL_POS_KEY) || "null");
        if (savedPos && Number.isFinite(savedPos.left) && Number.isFinite(savedPos.top)) {
          applyPos(savedPos);
        }
      } catch {}
      let dragActive = false, dragMoved = false, startX = 0, startY = 0, origL = 0, origT = 0;
      b.addEventListener("pointerdown", (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        const rect = b.getBoundingClientRect();
        dragActive = true;
        dragMoved = false;
        startX = e.clientX;
        startY = e.clientY;
        origL = rect.left;
        origT = rect.top;
        b.style.cursor = "grabbing";
        try { b.setPointerCapture(e.pointerId); } catch {}
      });
      b.addEventListener("pointermove", (e) => {
        if (!dragActive) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (!dragMoved && Math.hypot(dx, dy) > 6) dragMoved = true;
        if (dragMoved) applyPos({ left: origL + dx, top: origT + dy });
      });
      const finishDrag = (e) => {
        if (!dragActive) return;
        dragActive = false;
        b.style.cursor = "grab";
        try { if (e?.pointerId != null) b.releasePointerCapture(e.pointerId); } catch {}
        if (dragMoved) {
          const rect = b.getBoundingClientRect();
          const saved = applyPos({ left: rect.left, top: rect.top });
          try { localStorage.setItem(PILL_POS_KEY, JSON.stringify(saved)); } catch {}
        }
      };
      b.addEventListener("pointerup", finishDrag);
      b.addEventListener("pointercancel", finishDrag);
      b.addEventListener("click", (e) => {
        if (dragMoved) {
          e.preventDefault();
          e.stopPropagation();
          dragMoved = false;
          return;
        }
        toggle();
      });
      window.addEventListener("resize", () => {
        try {
          if (b.style.left && b.style.top && b.style.display !== "none") {
            const p = applyPos({ left: parseFloat(b.style.left), top: parseFloat(b.style.top) });
            localStorage.setItem(PILL_POS_KEY, JSON.stringify(p));
          }
        } catch {}
      });
      document.body.appendChild(b);
      _pillEl = b;
    }
    if (_pillEl) {
      const r = safe(() => api.state()?.run, null);
      const disp = r && !r.ketThuc && (cfg.showPill || state.on) ? "inline-flex" : "none";
      const brd = state.on ? "#4ade80" : "#b99b6b";
      const txtVal = state.on ? `⏸ Đang săn · ${state.n}` : "▶ Tự Săn";
      if (_lastPillDisplay !== disp) { _pillEl.style.display = disp; _lastPillDisplay = disp; }
      if (_lastPillBorder !== brd) { _pillEl.style.borderColor = brd; _lastPillBorder = brd; }
      if (_lastPillText !== txtVal) { _pillEl.textContent = txtVal; _lastPillText = txtVal; }
    }
  }

  function renderTab(container, elFn, redraw) {
    _onUiChange = redraw;
    container.replaceChildren();
    const el = elFn;
    const ctx = getCtx();
    const r = ctx?.run;

    const head = el("div", "nl-card gold");
    head.appendChild(el("div", "nl-card-t", "⚔️ Tự Săn Yêu Thú (Tối Ưu Hiệu Năng)"));
    head.appendChild(
      el(
        "div",
        "nl-sub",
        "Tích hợp trực tiếp vào API lõi game · Nguồn ý tưởng & logic nền: Mèo Lão Tổ (mod Hỗ Trợ Tân Thủ). Không quét DOM, tự xử lý Tinh Anh/Boss, tự hỗ trợ Tiên Giới bậc 6–17."
      )
    );
    container.appendChild(head);

    // Status & Start/Stop
    const stCard = el("div", "nl-card");
    stCard.style.borderLeft = `4px solid ${state.on ? "#2f7a3a" : "#8c6d46"}`;
    const stTitle = state.on
      ? `● Đang Tự Săn · Lượt ${state.n} (Thắng ${state.thang} · Chạy ${state.chay})`
      : `○ Đang nghỉ${state.why ? ` — ${state.why}` : ""}`;
    stCard.appendChild(el("div", "nl-card-t", stTitle));

    const btnRow = el("div", "nl-row");
    btnRow.style.cssText = "display:flex;flex-direction:row;gap:6px;flex-wrap:wrap;align-items:center;justify-content:flex-start;margin-top:6px;";
    const mainBtn = el("button", "nl-btn primary", state.on ? "⏹ Dừng Tự Săn" : "▶ Bắt đầu Tự Săn");
    mainBtn.style.cssText = "width:auto;flex:0 0 auto;white-space:nowrap;padding:4px 12px;";
    mainBtn.type = "button";
    mainBtn.disabled = !r || !!r.ketThuc;
    mainBtn.onclick = () => {
      toggle();
      redraw();
    };
    btnRow.appendChild(mainBtn);

    const pillBtn = el("button", "nl-btn", cfg.showPill ? "Ẩn nút nổi" : "Hiện nút nổi");
    pillBtn.style.cssText = "width:auto;flex:0 0 auto;white-space:nowrap;padding:4px 12px;";
    pillBtn.type = "button";
    pillBtn.onclick = () => {
      cfg.showPill = !cfg.showPill;
      saveCfg();
      syncPill();
      redraw();
    };
    btnRow.appendChild(pillBtn);
    stCard.appendChild(btnRow);

    if (state.log.length) {
      const logBox = el("div", "nl-sub");
      logBox.style.cssText = "margin-top:8px;max-height:110px;overflow:auto;display:grid;gap:2px";
      for (const item of state.log.slice(0, 8)) {
        logBox.appendChild(el("div", "", `[Năm ${Math.floor(item.nam)}] ${item.t}`));
      }
      stCard.appendChild(logBox);
    }
    container.appendChild(stCard);

    // Filter Card: Màu, Đầu đàn, Tộc yêu, Săn món
    const fltCard = el("div", "nl-card");
    fltCard.appendChild(el("div", "nl-card-t", "🎯 Bộ Lọc Mục Tiêu"));

    // Màu quái
    const colorRow = el("div", "nl-row");
    colorRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0";
    colorRow.appendChild(el("span", "nl-sub", "Màu đánh:"));
    for (const lv of ["an_toan", "ngang_suc", "hiem", "tu_dia"]) {
      const on = !!cfg.mau[lv];
      const b = el("button", "nl-btn", (on ? "✓ " : "") + MUC_TEN[lv].split(" · ")[0]);
      b.type = "button";
      b.style.cssText = `padding:3px 10px;border-color:${MUC_COLOR[lv]};color:${on ? "#fff" : MUC_COLOR[lv]};background:${on ? MUC_COLOR[lv] : "transparent"}`;
      b.onclick = () => {
        cfg.mau[lv] = !cfg.mau[lv];
        saveCfg();
        redraw();
      };
      colorRow.appendChild(b);
    }
    fltCard.appendChild(colorRow);

    // Đầu đàn
    const apexRow = el("div", "nl-row");
    apexRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0";
    apexRow.appendChild(el("span", "nl-sub", "👑 Đầu đàn:"));
    for (const [val, label] of [
      ["uu_tien", "Ưu tiên (nếu đủ sức)"],
      ["thuong", "Chỉ con thường"],
      ["luon", "Luôn đầu đàn"],
    ]) {
      const on = (cfg.dauDanMode || "uu_tien") === val;
      const b = el("button", "nl-btn" + (on ? " primary" : ""), (on ? "✓ " : "") + label);
      b.type = "button";
      b.style.padding = "3px 10px";
      b.onclick = () => {
        cfg.dauDanMode = val;
        saveCfg();
        redraw();
      };
      apexRow.appendChild(b);
    }
    fltCard.appendChild(apexRow);

    // Tộc yêu
    const tocRow = el("div", "nl-row");
    tocRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0";
    tocRow.appendChild(el("span", "nl-sub", "🐾 Tộc yêu:"));
    const tocSel = document.createElement("select");
    tocSel.style.cssText = "padding:4px 8px;border-radius:6px;border:1px solid #b99b6b;background:#fffaf0;color:#2b1d12;max-width:220px";
    const optAll = document.createElement("option");
    optAll.value = "";
    optAll.textContent = "— Tất cả tộc yêu —";
    tocSel.appendChild(optAll);
    for (const tc of getTocYeuList(ctx)) {
      const o = document.createElement("option");
      o.value = tc.id;
      o.textContent = tc.ten;
      if (cfg.tocYeu === tc.id) o.selected = true;
      tocSel.appendChild(o);
    }
    tocSel.onchange = () => {
      cfg.tocYeu = tocSel.value || "";
      saveCfg();
      redraw();
    };
    tocRow.appendChild(tocSel);
    if (cfg.tocYeu) {
      const clr = el("button", "nl-btn", "✕ Bỏ lọc");
      clr.type = "button";
      clr.onclick = () => {
        cfg.tocYeu = "";
        saveCfg();
        redraw();
      };
      tocRow.appendChild(clr);
    }
    fltCard.appendChild(tocRow);

    // Cảnh giới quái
    const capRow = el("div", "nl-row");
    capRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0";
    capRow.appendChild(el("span", "nl-sub", "Cấp quái:"));
    for (const [val, label] of [
      ["san", "Chuẩn (≥ mình -1)"],
      ["toi", "Quanh mình ±1"],
      ["tat", "Không giới hạn"],
    ]) {
      const on = (cfg.capMode || "san") === val;
      const b = el("button", "nl-btn" + (on ? " primary" : ""), (on ? "✓ " : "") + label);
      b.type = "button";
      b.style.padding = "3px 10px";
      b.onclick = () => {
        cfg.capMode = val;
        saveCfg();
        redraw();
      };
      capRow.appendChild(b);
    }
    fltCard.appendChild(capRow);
    container.appendChild(fltCard);

    // Săn món & Hành vi
    const optCard = el("div", "nl-card");
    optCard.appendChild(el("div", "nl-card-t", "⚙ Tùy Chọn Vận Hành & Săn Món"));

    const monRow = el("div", "nl-row");
    monRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0";
    monRow.appendChild(el("span", "nl-sub", "Săn món (ID):"));
    const monInp = document.createElement("input");
    monInp.type = "text";
    monInp.placeholder = "vd: yeu_dan_12 hoặc nt_yt_ho_cop";
    monInp.value = cfg.monId || "";
    monInp.style.cssText = "padding:4px 8px;border-radius:6px;border:1px solid #b99b6b;background:#fffaf0;color:#2b1d12;width:190px";
    const monQty = document.createElement("input");
    monQty.type = "number";
    monQty.min = "1";
    monQty.value = String(cfg.monSo || 1);
    monQty.style.cssText = "padding:4px 6px;border-radius:6px;border:1px solid #b99b6b;background:#fffaf0;color:#2b1d12;width:64px";
    const monSave = el("button", "nl-btn primary", "Đặt");
    monSave.type = "button";
    monSave.onclick = () => {
      cfg.monId = monInp.value.trim();
      cfg.monSo = Math.max(1, Number(monQty.value || 1));
      saveCfg();
      redraw();
    };
    monRow.append(monInp, monQty, monSave);
    if (cfg.monId) {
      const clrM = el("button", "nl-btn", "✕ Hủy săn món");
      clrM.type = "button";
      clrM.onclick = () => {
        cfg.monId = "";
        saveCfg();
        redraw();
      };
      monRow.appendChild(clrM);
    }
    optCard.appendChild(monRow);

    const togRow = el("div", "nl-row");
    togRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin:6px 0";
    for (const [k, label] of [
      ["neTrum", "Né Trùm"],
      ["boHac", "Né linh thú hiền"],
      ["danhAn", "Đánh quái ẩn thực lực"],
      ["bqThuong", "Hết đan tự bế quan dưỡng thương"],
      ["banMenh", "Ra chiêu Bản Mệnh trước"],
      ["dungDotPha", "Dừng khi đủ tu vi đột phá"],
      ["tuTachTuiDay", "Túi đầy tự tách thay thế"],
      ["dungTuiDay", "Dừng khi túi đầy"],
    ]) {
      const on = !!cfg[k];
      const b = el("button", "nl-btn" + (on ? " primary" : ""), (on ? "✓ " : "") + label);
      b.type = "button";
      b.style.padding = "3px 10px";
      b.onclick = () => {
        cfg[k] = !cfg[k];
        saveCfg();
        redraw();
      };
      togRow.appendChild(b);
    }
    optCard.appendChild(togRow);
    container.appendChild(optCard);

    // Phạm vi dặm & Sự kiện / Thu thập
    const areaCard = el("div", "nl-card");
    areaCard.appendChild(el("div", "nl-card-t", "🧭 Phạm Vi Di Chuyển & Sự Kiện / Thu Thập"));

    const hopRow = el("div", "nl-row");
    hopRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0";
    hopRow.appendChild(el("span", "nl-sub", "Khoảng cách tối đa giữa các vị trí (dặm, ≤1000):"));
    const hopInp = document.createElement("input");
    hopInp.type = "number";
    hopInp.min = "10";
    hopInp.max = "1000";
    hopInp.step = "10";
    hopInp.value = String(Math.min(1000, Math.max(10, Number(cfg.maxHopDam || 300))));
    hopInp.style.cssText = "padding:4px 6px;border-radius:6px;border:1px solid #b99b6b;background:#fffaf0;color:#2b1d12;width:76px";
    hopInp.onchange = () => {
      cfg.maxHopDam = Math.min(1000, Math.max(10, Number(hopInp.value || 300)));
      saveCfg();
      redraw();
    };
    hopRow.appendChild(hopInp);
    for (const v of [100, 300, 500, 1000]) {
      const on = Number(cfg.maxHopDam || 300) === v;
      const b = el("button", "nl-btn" + (on ? " primary" : ""), `${v} dặm`);
      b.type = "button";
      b.style.padding = "3px 8px";
      b.onclick = () => {
        cfg.maxHopDam = v;
        saveCfg();
        redraw();
      };
      hopRow.appendChild(b);
    }
    areaCard.appendChild(hopRow);

    const areaRow = el("div", "nl-row");
    areaRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0";
    areaRow.appendChild(el("span", "nl-sub", "Khu vực tự săn từ điểm xuất phát (dặm, 0 = không GH):"));
    const areaInp = document.createElement("input");
    areaInp.type = "number";
    areaInp.min = "0";
    areaInp.step = "50";
    areaInp.value = String(Math.max(0, Number(cfg.maxAreaDam || 0)));
    areaInp.style.cssText = "padding:4px 6px;border-radius:6px;border:1px solid #b99b6b;background:#fffaf0;color:#2b1d12;width:76px";
    areaInp.onchange = () => {
      cfg.maxAreaDam = Math.max(0, Number(areaInp.value || 0));
      saveCfg();
      redraw();
    };
    areaRow.appendChild(areaInp);
    for (const [v, lbl] of [
      [0, "Không GH"],
      [300, "300 dặm"],
      [500, "500 dặm"],
      [1000, "1000 dặm"],
    ]) {
      const on = Number(cfg.maxAreaDam || 0) === v;
      const b = el("button", "nl-btn" + (on ? " primary" : ""), lbl);
      b.type = "button";
      b.style.padding = "3px 8px";
      b.onclick = () => {
        cfg.maxAreaDam = v;
        saveCfg();
        redraw();
      };
      areaRow.appendChild(b);
    }
    if (state.on && state.origin && r?.viTri) {
      areaRow.appendChild(el("span", "nl-sub", `(Hiện cách gốc: ${distDam(ctx, state.origin, r.viTri)} dặm)`));
    }
    areaCard.appendChild(areaRow);

    const actRow = el("div", "nl-row");
    actRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin:6px 0";
    for (const [k, label] of [
      ["tuSuKien", "Tự làm Chuyện lớn / Trước mắt / ?"],
      ["tuHaiThuoc", "Tự hái thuốc & thu linh điền"],
      ["tuDaoKhoang", "Tự đào khoáng"],
      ["tuTimLinhDuoc", "Tự tìm linh dược (Hóa Thần+)"],
      ["tuDoAmKhi", "Tự dò âm khí (Hóa Thần+)"],
    ]) {
      const on = !!cfg[k];
      const b = el("button", "nl-btn" + (on ? " primary" : ""), (on ? "✓ " : "") + label);
      b.type = "button";
      b.style.padding = "3px 10px";
      b.onclick = () => {
        cfg[k] = !cfg[k];
        saveCfg();
        redraw();
      };
      actRow.appendChild(b);
    }
    areaCard.appendChild(actRow);
    container.appendChild(areaCard);
  }

  let _hooksInstalled = false;
  function installHuntHooks(modApi) {
    if (_hooksInstalled || !modApi || typeof modApi.patch !== "function") return;
    _hooksInstalled = true;

    const getHuntedCandidates = (ctx, slot, tier) => {
      const inf = safe(() => ctx?.world?.info?.(slot), null);
      const tNum = Number.isFinite(Number(tier)) ? Number(tier) : Math.floor(Number(inf?.capNen ?? ctx?.run?.nhanVat?.canhGioi ?? 0));
      const ck = `${slot}|${tNum}|${cfg.tocYeu}|${cfg.monId}|${cfg.capMode}|${cfg.capTu}|${cfg.capDen}|${cfg.boHac}|${cfg.neTrum}|${ctx?.run?.nhanVat?.canhGioi ?? 0}`;
      if (_huntCandCache.has(ck)) return _huntCandCache.get(ck);
      const D = cfg.monId ? getMonDrops(ctx, cfg.monId) : null;
      const slotDh = Array.isArray(inf?.diaHinh) ? inf.diaHinh : [];
      const customCap = (cfg.capMode || "san") !== "san";
      const matched = [];
      const fallback = [];
      for (const en of safe(() => ctx?.content?.enemies?.values?.() || [], [])) {
        if (!en || en.loai !== "yeu_thu" || en.muc === "boss") continue;
        if (cfg.boHac && isGentleEnemy(ctx, en.id, en.ten)) continue;
        if (cfg.neTrum && en.overlord) continue;
        if (!tocOk(ctx, en.id)) continue;
        if (D && D.ds.size && !D.ds.has(en.id)) continue;
        if (en.canh_gioi !== undefined) {
          if (customCap) {
            if (!capOk(en.canh_gioi, ctx.run)) continue;
          } else {
            if (Math.abs(Number(en.canh_gioi) - tNum) > 1) continue;
          }
        }
        const enDh = Array.isArray(en.dia_hinh) ? en.dia_hinh : [];
        const dhOk = !enDh.length || !slotDh.length || enDh.some((d) => slotDh.includes(d));
        if (dhOk) matched.push(en);
        else fallback.push(en);
      }
      const res = matched.length ? matched : fallback;
      if (_huntCandCache.size > 64) _huntCandCache.clear();
      _huntCandCache.set(ck, res);
      return res;
    };

    try {
      modApi.patch("core/encounter/encounter", "ungVienTrongSo", (orig) => function (ctx, spec, slot, tier) {
        if (!isNativeAutoHunting() || !state.on) return orig.apply(this, arguments);
        const base = orig.apply(this, arguments);
        try {
          if (!spec || spec.from !== "enemy" || spec.loai !== "yeu_thu" || spec.ids) return base;
          if (!cfg.tocYeu && !cfg.monId) return base;
          const D = cfg.monId ? getMonDrops(ctx, cfg.monId) : null;
          const customCap = (cfg.capMode || "san") !== "san";
          const filtered = (Array.isArray(base) ? base : []).filter((item) => {
            const en = item && item.entry;
            if (!en || !en.id) return false;
            if (cfg.boHac && isGentleEnemy(ctx, en.id, en.ten)) return false;
            if (cfg.neTrum && en.overlord) return false;
            if (!tocOk(ctx, en.id)) return false;
            if (D && D.ds.size && !D.ds.has(en.id)) return false;
            if (customCap && !capOk(en.canh_gioi, ctx.run)) return false;
            return true;
          });
          if (filtered.length) return filtered;
          const extra = getHuntedCandidates(ctx, slot, tier);
          if (extra.length) {
            return extra.map((entry) => ({ entry, w: 2 }));
          }
        } catch {}
        return base;
      });
    } catch {}

    try {
      modApi.patch("core/encounter/encounter", "ungVien", (orig) => function (ctx, spec, slot, tier) {
        if (!isNativeAutoHunting() || !state.on) return orig.apply(this, arguments);
        const base = orig.apply(this, arguments);
        try {
          if (!spec || spec.from !== "enemy" || spec.loai !== "yeu_thu" || spec.ids) return base;
          if (!cfg.tocYeu && !cfg.monId) return base;
          const D = cfg.monId ? getMonDrops(ctx, cfg.monId) : null;
          const customCap = (cfg.capMode || "san") !== "san";
          const filtered = (Array.isArray(base) ? base : []).filter((en) => {
            if (!en || !en.id) return false;
            if (cfg.boHac && isGentleEnemy(ctx, en.id, en.ten)) return false;
            if (cfg.neTrum && en.overlord) return false;
            if (!tocOk(ctx, en.id)) return false;
            if (D && D.ds.size && !D.ds.has(en.id)) return false;
            if (customCap && !capOk(en.canh_gioi, ctx.run)) return false;
            return true;
          });
          if (filtered.length) return filtered;
          const extra = getHuntedCandidates(ctx, slot, tier);
          if (extra.length) return extra;
        } catch {}
        return base;
      });
    } catch {}

    try {
      modApi.patch("core/world/hunt", "huntTargets", (orig) => function (ctx) {
        if (!isNativeAutoHunting() || !state.on) return orig.apply(this, arguments);
        const base = orig.apply(this, arguments);
        try {
          if (!cfg.tocYeu && !cfg.monId) return base;
          const D = cfg.monId ? getMonDrops(ctx, cfg.monId) : null;
          const list = Array.isArray(base) ? base : [];
          const matched = list.filter((t) => {
            if (!t || !t.id) return false;
            if (!tocOk(ctx, t.id)) return false;
            if (D && D.ds.size && !D.ds.has(t.id)) return false;
            return true;
          });
          if (matched.length) return matched;
        } catch {}
        return base;
      });
    } catch {}

    try {
      api.on?.("combatEnd", () => {
        if (state.on) schedule(110);
      });
      api.on?.("encounterEnd", () => {
        if (state.on) schedule(110);
      });
    } catch {}
  }

  return {
    installHuntHooks,
    start,
    stop,
    toggle,
    isRunning: () => state.on,
    isWaitingTrip: () => state.waitingTrip,
    getStats: () => ({ ...state }),
    getConfig: () => ({ ...cfg }),
    setConfig: (patch) => {
      cfg = { ...cfg, ...(patch || {}) };
      saveCfg();
    },
    renderTab,
    syncPill,
  };
}
