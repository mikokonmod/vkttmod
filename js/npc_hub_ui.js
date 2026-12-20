// Menu nổi riêng cho toàn bộ chức năng NPC + Thông báo nổi kiểu Messenger (v1.2.2)

import { mountNpcAiDom, setNpcAiMessengerHook, ensureNpcAiState, clearAiUnread, registerNpcAiHooks } from "./npc_ai_engine.js";
import { mountNpcLivingDom, setNpcLivingMessengerHook, ensureNpcLivingState } from "./npc_living_engine.js";
import { mountNpcReviveDom } from "./npc_revive_engine.js";

const FAB_ID = "td-npc-fab";
const MODAL_ID = "td-npc-hub-modal";
const TOAST_ID = "td-npc-msg-toast";

let _activeTab = "ai";
let _toastTimer = null;
let _badgeTimer = null;

function el(tag, cls, txt) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (txt !== undefined) node.textContent = txt;
  return node;
}

function makeEnsureRootStore() {
  return (run) => {
    if (!run) return {};
    if (!run.modData) run.modData = {};
    if (!run.modData.thien_dao_thanh_nhan) run.modData.thien_dao_thanh_nhan = {};
    return run.modData.thien_dao_thanh_nhan;
  };
}

function makeEnsureDaoState() {
  return (root) => {
    if (!root.dao) root.dao = {};
    const d = root.dao;
    if (typeof d.congDuc !== "number") d.congDuc = 0;
    if (!d.congDucStats) d.congDucStats = { earned: 0, lost: 0 };
    if (!Array.isArray(d.congDucLog)) d.congDucLog = [];
    return d;
  };
}

function getUnreadTotal(api) {
  try {
    const r = api.state?.()?.run;
    if (!r) return 0;
    const living = ensureNpcLivingState(r);
    const ai = ensureNpcAiState(r);
    const pending = Array.isArray(living?.inbox) ? living.inbox.filter((m) => m.status === "pending").length : 0;
    const aiUnread = Number(ai?.unreadCount || 0);
    return pending + aiUnread;
  } catch {
    return 0;
  }
}

export function updateNpcFabBadge(api) {
  try {
    const fab = document.getElementById(FAB_ID);
    if (!fab) return;
    let badge = fab.querySelector(".td-npc-badge");
    const total = getUnreadTotal(api);
    if (total <= 0) {
      if (badge) badge.style.display = "none";
      return;
    }
    if (!badge) {
      badge = el("span", "td-npc-badge", "");
      badge.style.cssText = "position:absolute;top:-3px;right:-3px;min-width:18px;height:18px;padding:0 4px;border-radius:999px;background:#d92d20;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.3);";
      fab.appendChild(badge);
    }
    badge.textContent = total > 99 ? "99+" : String(total);
    badge.style.display = "flex";
  } catch {}
}

export function showNpcMessengerToast(api, payload) {
  try {
    if (!document.body || !payload?.text) return;
    let old = document.getElementById(TOAST_ID);
    if (old) old.remove();
    if (_toastTimer) clearTimeout(_toastTimer);

    const box = document.createElement("div");
    box.id = TOAST_ID;
    box.style.cssText = [
      "position:fixed",
      "top:14px",
      "left:50%",
      "transform:translateX(-50%)",
      "z-index:2147483200",
      "width:min(92vw,370px)",
      "background:rgba(255,253,248,0.97)",
      "border:1px solid rgba(138,43,37,0.35)",
      "border-radius:16px",
      "box-shadow:0 10px 28px rgba(0,0,0,0.22)",
      "padding:10px 12px",
      "display:flex",
      "align-items:center",
      "gap:10px",
      "cursor:pointer",
      "backdrop-filter:blur(8px)",
      "font-family:inherit",
      "color:#2a2118",
    ].join(";");

    const name = String(payload.npcName || "NPC");
    const avatar = el("div", "", name.slice(0, 1).toUpperCase());
    avatar.style.cssText = "width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#9f2d24,#d48c46);color:#fff;font-weight:700;font-size:16px;display:flex;align-items:center;justify-content:center;flex-shrink:0;";

    const mid = el("div", "");
    mid.style.cssText = "flex:1;min-width:0;";
    const title = el("div", "", "");
    title.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:6px;";
    const nameEl = el("strong", "", name);
    nameEl.style.cssText = "font-size:13px;color:#7a211b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
    const nowTag = el("span", "", "vừa xong");
    nowTag.style.cssText = "font-size:10.5px;opacity:.6;flex-shrink:0;";
    title.append(nameEl, nowTag);

    const msg = el("div", "", String(payload.text).slice(0, 110));
    msg.style.cssText = "font-size:12px;line-height:1.35;margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;";
    mid.append(title, msg);

    if (payload.subtitle) {
      const sub = el("div", "", String(payload.subtitle).slice(0, 90));
      sub.style.cssText = "font-size:10.5px;color:#2e6d36;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
      mid.appendChild(sub);
    }

    const closeBtn = el("button", "", "×");
    closeBtn.type = "button";
    closeBtn.style.cssText = "border:none;background:transparent;font-size:18px;line-height:1;color:#6d5f4e;cursor:pointer;padding:2px 4px;flex-shrink:0;";
    closeBtn.onclick = (e) => {
      e.stopPropagation();
      box.remove();
    };

    box.onclick = () => {
      box.remove();
      openNpcHubModal(api, payload.tab || "ai");
    };

    box.append(avatar, mid, closeBtn);
    document.body.appendChild(box);
    updateNpcFabBadge(api);

    _toastTimer = setTimeout(() => {
      try { box.remove(); } catch {}
    }, 7000);
  } catch {}
}

export function openNpcHubModal(api, tab) {
  if (tab) _activeTab = tab;
  let old = document.getElementById(MODAL_ID);
  if (old) old.remove();

  const run = api.state?.()?.run;
  if (_activeTab === "ai" && run) {
    clearAiUnread(run);
    updateNpcFabBadge(api);
  }

  const overlay = document.createElement("div");
  overlay.id = MODAL_ID;
  overlay.style.cssText = "position:fixed;inset:0;z-index:2147483100;background:rgba(20,14,10,0.48);display:flex;align-items:center;justify-content:center;padding:12px;";
  overlay.onclick = (e) => {
    if (e.target === overlay) overlay.remove();
  };

  const panel = document.createElement("div");
  panel.style.cssText = "width:min(94vw,430px);max-height:86vh;display:flex;flex-direction:column;background:#f7f1e3;border:2px solid #8a2b25;border-radius:14px;box-shadow:0 16px 40px rgba(0,0,0,0.35);overflow:hidden;color:#2c241b;font-family:inherit;";

  // Header
  const hdr = el("div", "");
  hdr.style.cssText = "display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:linear-gradient(90deg,#7c211a,#9c352a);color:#fff8ea;";
  hdr.append(el("strong", "", "💬 Trung Tâm NPC & Hồn AI"));
  const close = el("button", "", "×");
  close.type = "button";
  close.style.cssText = "border:none;background:transparent;color:#fff8ea;font-size:22px;line-height:1;cursor:pointer;";
  close.onclick = () => overlay.remove();
  hdr.appendChild(close);
  panel.appendChild(hdr);

  // Tabs
  const tabsBar = el("div", "");
  tabsBar.style.cssText = "display:flex;gap:6px;padding:8px 10px;background:#efe6d2;border-bottom:1px solid rgba(138,126,107,0.35);";
  const content = el("div", "");
  content.style.cssText = "padding:10px 12px;overflow:auto;flex:1;";

  const renderBody = () => {
    content.innerHTML = "";
    const curRun = api.state?.()?.run;
    if (!curRun || curRun.ketThuc || !curRun.nhanVat) {
      content.appendChild(el("div", "nl-card", "Chưa có dữ liệu kiếp chơi hiện tại."));
      return;
    }
    if (_activeTab === "ai") {
      clearAiUnread(curRun);
      mountNpcAiDom(content, api, curRun, el, () => {
        renderBody();
        updateNpcFabBadge(api);
      });
    } else if (_activeTab === "living") {
      mountNpcLivingDom(content, api, curRun, el, () => {
        renderBody();
        updateNpcFabBadge(api);
      });
    } else if (_activeTab === "revive") {
      mountNpcReviveDom(
        content,
        api,
        curRun,
        { ensureRootStore: makeEnsureRootStore(), ensureDaoState: makeEnsureDaoState(), el },
        () => {
          renderBody();
          updateNpcFabBadge(api);
        }
      );
    }
    updateNpcFabBadge(api);
  };

  const tabDefs = [
    ["ai", "🤖 Hồn AI"],
    ["living", "💌 Sống Động & Thư"],
    ["revive", "🕊️ Hồi Sinh"],
  ];
  const paintTabs = () => {
    tabsBar.innerHTML = "";
    for (const [k, label] of tabDefs) {
      const b = el("button", "", label);
      b.type = "button";
      const active = _activeTab === k;
      b.style.cssText = `flex:1;padding:6px 4px;border-radius:8px;border:1px solid ${active ? "#8a2b25" : "rgba(138,126,107,0.4)"};background:${active ? "#8a2b25" : "#fbf7ee"};color:${active ? "#fff" : "#3a2e22"};font-size:12px;font-weight:${active ? "700" : "500"};cursor:pointer;`;
      b.onclick = () => {
        _activeTab = k;
        paintTabs();
        renderBody();
      };
      tabsBar.appendChild(b);
    }
  };

  paintTabs();
  renderBody();
  panel.append(tabsBar, content);
  overlay.appendChild(panel);
  document.body.appendChild(overlay);
}

function mountFloatingButton(api) {
  if (!document.body || document.getElementById(FAB_ID)) return;
  const fab = document.createElement("button");
  fab.id = FAB_ID;
  fab.type = "button";
  fab.title = "Trung Tâm NPC & Hồn AI";
  fab.textContent = "💬";
  fab.style.cssText = [
    "position:fixed",
    "left:12px",
    "bottom:140px",
    "z-index:2147483000",
    "width:44px",
    "height:44px",
    "border-radius:50%",
    "border:2px solid #fff3d6",
    "background:linear-gradient(135deg,#8a2b25,#c76f3b)",
    "color:#fff",
    "font-size:20px",
    "display:flex",
    "align-items:center",
    "justify-content:center",
    "box-shadow:0 6px 18px rgba(0,0,0,0.3)",
    "cursor:pointer",
    "user-select:none",
    "touch-action:none",
  ].join(";");

  // Hỗ trợ kéo thả nhẹ theo chiều dọc trên điện thoại / chuột
  let startY = 0;
  let startBottom = 140;
  let moved = false;
  fab.addEventListener("pointerdown", (e) => {
    startY = e.clientY;
    startBottom = parseFloat(fab.style.bottom) || 140;
    moved = false;
    const onMove = (ev) => {
      const dy = startY - ev.clientY;
      if (Math.abs(dy) > 6) moved = true;
      const nb = Math.max(60, Math.min(window.innerHeight - 90, startBottom + dy));
      fab.style.bottom = `${nb}px`;
    };
    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      if (!moved) openNpcHubModal(api);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  });

  document.body.appendChild(fab);
  updateNpcFabBadge(api);
}

export function registerNpcHub(api) {
  if (globalThis.__tdNpcHubInstalled) return;
  globalThis.__tdNpcHubInstalled = true;

  // Kết nối thông báo nổi kiểu Messenger cho cả Hồn AI và NPC Sống Động
  setNpcAiMessengerHook((payload) => showNpcMessengerToast(api, payload));
  setNpcLivingMessengerHook((payload) => showNpcMessengerToast(api, payload));

  // Đăng ký hook tự chủ cho AI NPC
  registerNpcAiHooks(api);

  const tryMount = () => {
    try {
      mountFloatingButton(api);
      updateNpcFabBadge(api);
    } catch {}
  };

  if (document.body) tryMount();
  else setTimeout(tryMount, 300);
  setTimeout(tryMount, 1500);

  if (typeof api?.on === "function") {
    api.on("runStart", tryMount);
    api.on("timePass", () => setTimeout(() => updateNpcFabBadge(api), 80));
  }
  if (_badgeTimer) clearInterval(_badgeTimer);
  _badgeTimer = setInterval(() => updateNpcFabBadge(api), 4000);
}
