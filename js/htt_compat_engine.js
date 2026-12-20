let _nativeAh=!1;export function isNativeAutoHunting(){return _nativeAh}export function setNativeAutoHunting(v){_nativeAh=Boolean(v)}const t=/^htt-/;let e=0,n=0,o=0,i=0,r={httDetected:!1,autoHuntActive:!1,skippedDomMutations:0,throttledTicks:0,flushedTicks:0};export function isHttInstalled(t){try{if(("undefined"!=typeof window&&Array.isArray(window.tuTienMods)?window.tuTienMods:[]).some((t=>t&&"ho_tro_tan_thu_hd"===t.id)))return r.httDetected=!0,!0;if("undefined"!=typeof document&&document.querySelector(".htt-fab, .htt-win, .htt-tsn"))return r.httDetected=!0,!0;if(t&&"function"==typeof t.mods){const e=t.mods();if(Array.isArray(e)&&e.some((t=>t&&"ho_tro_tan_thu_hd"===t.id)))return r.httDetected=!0,!0}}catch{}return r.httDetected}export function isHttDomNode(e){if(!e||"object"!=typeof e)return!1;try{if(e.classList)for(const n of e.classList)if(t.test(n))return!0;if("function"==typeof e.closest&&e.closest(".htt-win, .htt-fab, .htt-tsn, .htt-tran-dk, .htt-ban-tui, .htt-ban-khung, .htt-he-lo, .htt-tt"))return r.skippedDomMutations++,!0}catch{}return!1}export function isHttAutoHunting(){try{if(isNativeAutoHunting())return r.autoHuntActive=!0,!0}catch{}try{if("undefined"!=typeof document){const t=document.querySelector(".htt-tsn");if(t&&"none"!==t.style.display){const e=t.textContent||"";if(e.includes("❚❚")||e.includes("⏸"))return r.autoHuntActive=!0,!0}}}catch{}const t=Date.now();return n>=3&&t-e<2500?(r.autoHuntActive=!0,!0):(r.autoHuntActive=!1,!1)}export function takeHeavyTickBudget(t,u=!0){const c=Math.max(0,Number(t)||0),s=Date.now(),a=s-e;if(e=s,a>=0&&a<1200?n=Math.min(20,n+1):a>2500&&(n=0),!u)return r.flushedTicks++,c;if(!isHttAutoHunting()&&n<3){const t=c+o;return o=0,i=s,r.flushedTicks++,t}if(o+=c,o>=1.5||s-i>=2500){const t=o;return o=0,i=s,r.flushedTicks++,t}return r.throttledTicks++,null}export function isProtectedModItem(t,e){if(!t)return!1;const n="string"==typeof t?t:String(t.id||""),o="object"==typeof t?t:e?.items?.get?.(n);if(!n&&!o)return!1;const i=Number(o?.pham_cap??o?.pham??0);if(i>=6)return!0;if(/^yeu_dan_(?:[6-9]|1[0-5])$/.test(n))return!0;if(/^item\.thien_dao_thanh_nhan_/.test(n))return!0;return/hoa_hinh_dan|hong_mong|tin_an|chung_an|nt_yt_|nt_duoc_|ngu_sac_than_thach|hon_don_than_thach/.test(n)}export function getBreakthroughBlockReason(t,e,n){try{if(!t||!t.nhanVat)return null;const o=t.modData?.thien_dao_thanh_nhan?.dao,i=Number(t.nhanVat.canhGioi||0)+1;if("tien_gioi"!==t.banDo&&i>7)return"Cần Phi Thăng Tiên Giới để đột phá vượt Địa Tiên (bậc 7).";if(i>=6&&(!n||n("enable_thanh_nhan"))&&(!o||!o.path))return"Chưa chọn Con đường Chứng Đạo trong Menu Mod → Chứng Đạo.";if(16===i){const a=(t.nhanVat.tuiDo?.["item.thien_dao_thanh_nhan_hong_mong_tu_khi"]||0)>=1,r=Array.isArray(o?.seats)&&o.seats.some((t=>"player"===t.holder));if(!a&&!r)return"Cần sở hữu 1 tia Hồng Mông Tử Khí (hoặc Thánh Vị) để Chứng Đạo Thánh Nhân.";if("tam_thi"===o?.path){let a=0;const r=(e?.items)||globalThis.__tuTienContentRef?.items;for(const[s,c]of Object.entries(t.nhanVat.tuiDo||{})){if(Number(c)<=0)continue;const t=r?.get?.(s);if(t){const e=Number(t.pham_cap??t.pham??1),n=String(t.loai||"");e>=7&&("phap_khi"===n||"phap_bao"===n||"trang_bi"===n||"linh_bao"===n||"khi"===n)&&(a+=Number(c))}}if(a<3)return`Trảm Tam Thi cần tối thiểu 3 Tiên Thiên Linh Bảo phẩm 7+ (hiện có ${a}/3).`}}if("cong_duc"===o?.path&&i>=6){const a=Math.max(500,Math.round(500*Math.pow(2.4,Math.max(0,i-6))));if((o.congDuc||0)<a)return`Công Đức chưa đủ để đột phá (${Math.floor(o.congDuc||0)}/${a}).`}}catch{}return null}export function registerHttCompatHooks(t,e,n){try{installMissingSlotGuard(t)}catch{}try{if(t?.content)globalThis.__tuTienContentRef=t.content}catch{}try{const _slotOkMap=new WeakMap();e.patch("core/world/travel","travelYears",(orig=>function(env,toSlot,...rest){try{const w=env?.world;if(w&&"function"==typeof w.hasSlot){let _sc=_slotOkMap.get(w);if(!_sc){_sc=new Map();_slotOkMap.set(w,_sc)}if(toSlot){let ok=_sc.get(toSlot);if(ok===undefined){ok=Boolean(w.hasSlot(toSlot));_sc.set(toSlot,ok)}if(!ok)return 1/0}const _vt=env?.run?.viTri;if(_vt){let ok2=_sc.get(_vt);if(ok2===undefined){ok2=Boolean(w.hasSlot(_vt));_sc.set(_vt,ok2)}if(!ok2)return 1/0}}}catch{}return orig.call(this,env,toSlot,...rest)}))}catch{}try{e.patch("core/progress/lich_luyen","lichLuyenToiDa",(t=>function(e){const n=t(e);if("number"==typeof n&&Number.isFinite(n)&&n>0)return n;const o=Math.max(0,Number(e)||0);return Math.round(100*Math.pow(1.65,o))}))}catch{}try{if(t?.core?.["kernel/realms"]?.CANH_GIOI){const e=t.core["kernel/realms"].CANH_GIOI;for(let t=6;t<e.length;t++)e[t]&&"number"!=typeof e[t].tamDiLai&&(e[t].tamDiLai=4500+1500*(t-5))}}catch{}"undefined"!=typeof window&&(window.__TDTN_HTT_COMPAT__={version:"1.0.0",getStats:()=>({...r,httDetected:isHttInstalled(t),autoHuntActive:isHttAutoHunting(),enabled:!n||n("htt_auto_hunt_compat")}),isProtectedModItem:(t,e)=>isProtectedModItem(t,e),getMaxWildCapNen:t=>t&&"tien_gioi"===t.banDo?14:null,getMaxWildRealm:t=>t&&"tien_gioi"===t.banDo?15:null,getBreakthroughBlockReason:(t,e)=>getBreakthroughBlockReason(t,e,n)})}

// [v1.2.3 hotfix] Ngăn lỗi Uncaught Error: Không có slot slot.XXXX (MissingSlotError)
// khi save/run hoặc intro còn giữ ID slot từ bản đồ khác (vd: slot.2053).
export function sanitizeMissingSlots(run, world) {
  try {
    if (!run || !world || typeof world.hasSlot !== "function") return 0;
    const fallback = (Array.isArray(world.slots) && world.slots[0]?.id) || "slot.0001";
    const safeSlot = world.hasSlot(run.viTri) ? run.viTri : fallback;
    let fixed = 0;
    if (run.viTri && !world.hasSlot(run.viTri)) {
      run.viTri = safeSlot;
      fixed++;
    }
    if (Array.isArray(run.daKhamPha)) {
      const kept = run.daKhamPha.filter((s) => typeof s === "string" && world.hasSlot(s));
      if (kept.length !== run.daKhamPha.length) {
        fixed += run.daKhamPha.length - kept.length;
        run.daKhamPha = kept;
      }
    }
    if (run.npc && typeof run.npc === "object") {
      for (const npc of Object.values(run.npc)) {
        if (!npc || typeof npc !== "object") continue;
        for (const k of ["home", "noiO", "noiGap", "que", "viTri"]) {
          if (typeof npc[k] === "string" && npc[k].startsWith("slot.") && !world.hasSlot(npc[k])) {
            npc[k] = safeSlot;
            fixed++;
          }
        }
        if (npc.trip && typeof npc.trip.to === "string" && npc.trip.to.startsWith("slot.") && !world.hasSlot(npc.trip.to)) {
          npc.trip.to = safeSlot;
          fixed++;
        }
      }
    }
    return fixed;
  } catch {
    return 0;
  }
}

export function installMissingSlotGuard(modApi) {
  if (globalThis.__tdMissingSlotGuardInstalled) return;
  globalThis.__tdMissingSlotGuardInstalled = true;
  const wrapWorld = (w) => {
    try {
      if (!w || w.__tdSlotGuarded || typeof w.slot !== "function" || typeof w.hasSlot !== "function") return;
      w.__tdSlotGuarded = true;
      const origSlot = w.slot.bind(w);
      w.slot = function (id) {
        if (id && !w.hasSlot(id)) {
          const fb = (Array.isArray(w.slots) && w.slots[0]?.id) || null;
          if (fb && w.hasSlot(fb)) return origSlot(fb);
        }
        return origSlot(id);
      };
    } catch {}
  };
  try {
    const check = () => {
      try {
        const w = modApi?.game?.env?.world || modApi?.world || modApi?.state?.()?.world;
        const r = modApi?.game?.run || modApi?.game?.readRun?.() || modApi?.state?.()?.run;
        if (w) {
          wrapWorld(w);
          if (r) sanitizeMissingSlots(r, w);
        }
      } catch {}
    };
    check();
    if (typeof setInterval === "function") {
      setInterval(check, 1500);
    }
  } catch {}
}
