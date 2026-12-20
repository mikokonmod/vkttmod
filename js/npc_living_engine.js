// Hệ thống NPC Sống Động (v1.2.2)
// - Áp dụng cho nhóm NPC quan trọng (đã ghim, đạo lữ, sư đồ, tri kỷ, kết nghĩa, bằng hữu hảo cảm cao)
// - Chỉ chạy mỗi khi qua >= 1 năm game (tối đa 2 sự kiện/năm) để không gây lag
// - Tính năng: Tặng quà & phản ứng biến cố, Chủ động để ý & theo đuổi, Hộp thư nhận/từ chối, Ký ức tương tác riêng
// - Kèm công tắc bật/tắt lưu trong localStorage

export const NPC_LIVING_LS_KEY = "mod:thien_dao_thanh_nhan:npc_living_cfg";
const MAX_INBOX = 45;
const MAX_NOTES_PER_NPC = 16;
const MAX_EVENTS_PER_YEAR = 4;
const MAX_SCAN_NPCS = 60;

let _livingMessengerHook = null;
export function setNpcLivingMessengerHook(fn) { _livingMessengerHook = typeof fn === 'function' ? fn : null; }

const DEFAULT_CFG = {
  enabled: true,
  giftsEnabled: true,
  romanceEnabled: true,
  memoryEnabled: true,
};

export function getNpcLivingConfig() {
  try {
    const raw = globalThis.localStorage?.getItem(NPC_LIVING_LS_KEY);
    if (!raw) return { ...DEFAULT_CFG };
    const parsed = JSON.parse(raw);
    return {
      enabled: parsed.enabled !== false,
      giftsEnabled: parsed.giftsEnabled !== false,
      romanceEnabled: parsed.romanceEnabled !== false,
      memoryEnabled: parsed.memoryEnabled !== false,
    };
  } catch {
    return { ...DEFAULT_CFG };
  }
}

export function setNpcLivingConfig(patch) {
  const next = { ...getNpcLivingConfig(), ...(patch || {}) };
  try {
    globalThis.localStorage?.setItem(NPC_LIVING_LS_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

function getNpcName(npc) {
  if (!npc) return "Vô Danh";
  const ho = npc.ho ? String(npc.ho).trim() : "";
  const ten = npc.ten ? String(npc.ten).trim() : "";
  if (ho && ten && !ten.startsWith(ho)) return `${ho} ${ten}`;
  return ten || ho || "Vô Danh";
}

export function ensureNpcLivingState(run) {
  if (!run) return null;
  if (!run.modData) run.modData = {};
  if (!run.modData.thien_dao_thanh_nhan) run.modData.thien_dao_thanh_nhan = {};
  const root = run.modData.thien_dao_thanh_nhan;
  if (!root.npcLiving || typeof root.npcLiving !== "object") {
    root.npcLiving = {
      lastYear: Math.floor(Number(run.nam || 0)),
      lastRealm: Math.max(0, Math.floor(Number(run.nhanVat?.canhGioi || 0))),
      memories: {},
      inbox: [],
    };
  }
  const st = root.npcLiving;
  if (!st.memories || typeof st.memories !== "object") st.memories = {};
  if (!Array.isArray(st.inbox)) st.inbox = [];
  if (typeof st.lastYear !== "number") st.lastYear = Math.floor(Number(run.nam || 0));
  if (typeof st.lastRealm !== "number") st.lastRealm = Math.max(0, Math.floor(Number(run.nhanVat?.canhGioi || 0)));
  return st;
}

export function getNpcMemory(run, npcId) {
  const st = ensureNpcLivingState(run);
  if (!st || !npcId) return null;
  if (!st.memories[npcId] || typeof st.memories[npcId] !== "object") {
    st.memories[npcId] = {
      giftsReceived: 0,
      visits: 0,
      lastContactYear: Math.floor(Number(run.nam || 0)),
      lastEventYear: -999,
      revivedByPlayer: false,
      notes: [],
    };
  }
  const mem = st.memories[npcId];
  if (!Array.isArray(mem.notes)) mem.notes = [];
  return mem;
}

export function addNpcMemoryNote(run, npcId, noteText) {
  if (!getNpcLivingConfig().memoryEnabled) return;
  const mem = getNpcMemory(run, npcId);
  if (!mem || !noteText) return;
  const yr = Math.floor(Number(run.nam || 0));
  const clean = `Năm ${yr}: ${String(noteText).trim().slice(0, 110)}`;
  if (mem.notes[0] === clean) return;
  mem.notes.unshift(clean);
  if (mem.notes.length > MAX_NOTES_PER_NPC) mem.notes.length = MAX_NOTES_PER_NPC;
}

export function markNpcRevivedMemory(run, npcId) {
  try {
    const mem = getNpcMemory(run, npcId);
    if (!mem) return;
    mem.revivedByPlayer = true;
    mem.lastContactYear = Math.floor(Number(run.nam || 0));
    addNpcMemoryNote(run, npcId, "Được ngươi dùng 10.000 Công Đức cải tử hoàn sinh — khắc cốt ghi tâm.");
  } catch {}
}

function pushLetter(st, letter) {
  if (_livingMessengerHook) { try { _livingMessengerHook({ npcId: letter.npcId, npcName: letter.npcName, text: letter.body, subtitle: letter.title, tab: 'living' }); } catch {} }
  st.inbox.unshift({
    id: `nl_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    status: "pending",
    ...letter,
  });
  if (st.inbox.length > MAX_INBOX) st.inbox.length = MAX_INBOX;
}

function realmGiftAmount(playerRealm, mult = 1) {
  const base = [25, 60, 150, 350, 800, 1600, 3000, 5000, 8000, 12000];
  const idx = Math.min(Math.max(0, Math.floor(Number(playerRealm || 0))), base.length - 1);
  return Math.max(20, Math.round(base[idx] * mult));
}

function collectCandidateNpcs(run) {
  if (!run?.npc || typeof run.npc !== "object") return [];
  const prio = { dao_lu: 0, concubine: 1, su_phu: 2, de_tu: 3, tri_ky: 4, ket_nghia: 5, bang_huu: 6 };
  const list = [];
  for (const [id, npc] of Object.entries(run.npc)) {
    if (!npc || !npc.song || npc.chuaGap) continue;
    const p = prio[npc.danhPhan] ?? (npc.pinned ? 5 : 99);
    const aff = Number(npc.haoCam || 0);
    if (p > 6 && !npc.pinned) continue;
    if (npc.danhPhan === "bang_huu" && aff < 30 && !npc.pinned) continue;
    list.push({ id, npc, score: p * 10 - Math.min(9, Math.floor(aff / 15)) });
  }
  list.sort((a, b) => a.score - b.score);
  return list.slice(0, MAX_SCAN_NPCS);
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function stepNpcLiving(run, api) {
  const cfg = getNpcLivingConfig();
  if (!cfg.enabled || !run || run.ketThuc || !run.nhanVat) return 0;

  const st = ensureNpcLivingState(run);
  if (!st) return 0;
  const nowYear = Math.floor(Number(run.nam || 0));
  const curRealm = Math.max(0, Math.floor(Number(run.nhanVat.canhGioi || 0)));

  // Chỉ chạy mỗi khi qua >= 1 năm game
  if (nowYear <= st.lastYear) return 0;
  const elapsed = Math.max(1, nowYear - st.lastYear);
  const brokeThrough = curRealm > st.lastRealm;
  st.lastYear = nowYear;
  st.lastRealm = curRealm;

  const nv = run.nhanVat;
  const hp = Number(nv.khiHuyet ?? nv.hp ?? 100);
  const maxHp = Math.max(1, Number(nv.khiHuyetMax ?? nv.maxHp ?? 100));
  const isInjured = Boolean(nv.biThuong) || hp < maxHp * 0.45;

  const candidates = collectCandidateNpcs(run);
  if (!candidates.length) return 0;

  let created = 0;

  // 1. Phản ứng đột phá cảnh giới
  if (cfg.giftsEnabled && brokeThrough && created < MAX_EVENTS_PER_YEAR) {
    const pick = candidates.find((c) => c.npc.danhPhan === "dao_lu" || c.npc.danhPhan === "su_phu" || c.npc.danhPhan === "tri_ky") || candidates[0];
    if (pick) {
      const mem = getNpcMemory(run, pick.id);
      const name = getNpcName(pick.npc);
      const lt = realmGiftAmount(curRealm, 1.2);
      pushLetter(st, {
        year: nowYear,
        npcId: pick.id,
        npcName: name,
        kind: "breakthrough",
        title: `Chúc mừng đột phá · ${name}`,
        body: `${name} nghe tin ngươi đã đột phá cảnh giới mới, bèn gửi chút linh thạch (${lt.toLocaleString("vi-VN")} LT) mừng đạo hữu tiến bước trên tiên đồ.`,
        gift: { linhThach: lt },
      });
      mem.lastEventYear = nowYear;
      addNpcMemoryNote(run, pick.id, `Gửi ${lt} LT chúc mừng ngươi đột phá cảnh giới.`);
      created++;
    }
  }

  // 2. Phản ứng khi bị thương
  if (cfg.giftsEnabled && isInjured && created < MAX_EVENTS_PER_YEAR) {
    const caring = candidates.filter((c) => {
      const mem = getNpcMemory(run, c.id);
      return (c.npc.danhPhan === "dao_lu" || c.npc.danhPhan === "tri_ky" || c.npc.danhPhan === "su_phu" || mem.revivedByPlayer) && nowYear - (mem.lastEventYear || -999) >= 5;
    });
    if (caring.length && Math.random() < 0.65) {
      const pick = pickRandom(caring);
      const mem = getNpcMemory(run, pick.id);
      const name = getNpcName(pick.npc);
      const lt = realmGiftAmount(curRealm, 0.8);
      pushLetter(st, {
        year: nowYear,
        npcId: pick.id,
        npcName: name,
        kind: "care",
        title: `Thư hỏi thăm · ${name}`,
        body: `${name} biết tin ngươi bị thương, lòng lo khôn nguôi nên gửi vội ${lt.toLocaleString("vi-VN")} linh thạch nhờ ngươi mua đan dược tĩnh dưỡng.`,
        gift: { linhThach: lt },
      });
      mem.lastEventYear = nowYear;
      addNpcMemoryNote(run, pick.id, `Lo lắng hỏi thăm và gửi ${lt} LT khi ngươi bị thương.`);
      created++;
    }
  }

  // 3. Quét ngẫu nhiên theo năm: hồi sinh báo đáp, lâu chưa gặp, tặng quà định kỳ, tỏ tình/theo đuổi
  for (const cand of candidates) {
    if (created >= MAX_EVENTS_PER_YEAR) break;
    const { id, npc } = cand;
    const mem = getNpcMemory(run, id);
    const name = getNpcName(npc);
    const isCoreRel = npc.danhPhan === "dao_lu" || npc.danhPhan === "concubine" || npc.danhPhan === "su_phu" || npc.danhPhan === "de_tu" || npc.danhPhan === "tri_ky" || npc.danhPhan === "ket_nghia" || npc.pinned;
    const cooldown = mem.revivedByPlayer ? 4 : (isCoreRel ? 6 : 10);
    if (nowYear - (mem.lastEventYear || -999) < cooldown) continue;
    const aff = Number(npc.haoCam || 0);
    const sinceContact = nowYear - Number(npc.namGapCuoi ?? mem.lastContactYear ?? nowYear);

    // 3a. NPC đã được hồi sinh báo đáp
    if (cfg.giftsEnabled && mem.revivedByPlayer && Math.random() < Math.min(0.45, 0.12 * elapsed)) {
      const lt = realmGiftAmount(curRealm, 1.5);
      pushLetter(st, {
        year: nowYear,
        npcId: id,
        npcName: name,
        kind: "revive_thanks",
        title: `Ân tái sinh · ${name}`,
        body: `${name} vẫn luôn khắc ghi ân đức cải tử hoàn sinh của ngươi, nay gửi tới ${lt.toLocaleString("vi-VN")} linh thạch bày tỏ tấm lòng.`,
        gift: { linhThach: lt },
      });
      mem.lastEventYear = nowYear;
      addNpcMemoryNote(run, id, `Báo đáp ân tái sinh, gửi ${lt} LT.`);
      created++;
      continue;
    }

    // 3b. Chủ động để ý & theo đuổi / tỏ tình (tự đi thăm nếu đủ hảo cảm)
    if (
      cfg.romanceEnabled &&
      !npc.tinhY &&
      (npc.danhPhan === "tri_ky" || npc.danhPhan === "bang_huu") &&
      aff >= 60 &&
      Math.random() < Math.min(0.28, 0.06 * elapsed)
    ) {
      npc.tinhY = true;
      if (run.viTri) {
        npc.trip = { to: run.viTri, until: nowYear + 1, kind: "tham", from: npc.home || npc.que || run.viTri };
      }
      pushLetter(st, {
        year: nowYear,
        npcId: id,
        npcName: name,
        kind: "confess",
        title: `Tâm ý tỏ bày · ${name}`,
        body: `${name} đã để ý ngươi từ lâu, nay chẳng giấu nổi lòng mình mà gửi thư tỏ tình và đang trên đường tới thăm ngươi. Ngươi muốn đáp lại hay từ chối?`,
      });
      mem.lastEventYear = nowYear;
      mem.visits = (mem.visits || 0) + 1;
      addNpcMemoryNote(run, id, "Chủ động tỏ tình và lên đường tới thăm ngươi.");
      created++;
      continue;
    }

    // 3c. Lâu chưa gặp (đạo lữ / đệ tử / tri kỷ)
    if (cfg.romanceEnabled && sinceContact >= 15 && (npc.danhPhan === "dao_lu" || npc.danhPhan === "de_tu" || npc.danhPhan === "tri_ky") && Math.random() < 0.25) {
      if (run.viTri) {
        npc.trip = { to: run.viTri, until: nowYear + 1, kind: "tham", from: npc.home || npc.que || run.viTri };
      }
      pushLetter(st, {
        year: nowYear,
        npcId: id,
        npcName: name,
        kind: "miss",
        title: `Đã lâu không gặp · ${name}`,
        body: `${sinceContact} năm rồi chưa gặp lại, ${name} nhắn rằng rất nhớ ngươi và đang thu xếp ghé qua chỗ ngươi một chuyến.`,
      });
      mem.lastEventYear = nowYear;
      mem.visits = (mem.visits || 0) + 1;
      addNpcMemoryNote(run, id, `Nhắn nhớ sau ${sinceContact} năm xa cách và ghé thăm.`);
      created++;
      continue;
    }

    // 3d. Tặng quà định kỳ
    if (cfg.giftsEnabled && aff >= 45 && Math.random() < Math.min(0.22, 0.04 * elapsed)) {
      const lt = realmGiftAmount(curRealm, npc.danhPhan === "dao_lu" ? 1.0 : 0.6);
      pushLetter(st, {
        year: nowYear,
        npcId: id,
        npcName: name,
        kind: "gift",
        title: `Quà nhỏ gửi tặng · ${name}`,
        body: `${name} tình cờ gom được chút linh thạch trong chuyến lịch luyện, nhớ tới ngươi nên trích ra ${lt.toLocaleString("vi-VN")} LT gửi tặng.`,
        gift: { linhThach: lt },
      });
      mem.lastEventYear = nowYear;
      addNpcMemoryNote(run, id, `Gửi tặng ${lt} LT sau chuyến lịch luyện.`);
      created++;
    }
  }

  if (created > 0) {
    try {
      const unread = st.inbox.filter((m) => m.status === "pending").length;
      api?.ui?.toast?.(`💌 Có ${created} thư mới từ Nhân mạch (chưa xử lý: ${unread})`);
    } catch {}
  }
  return created;
}

export function resolveInboxLetter(run, letterId, decision) {
  const st = ensureNpcLivingState(run);
  if (!st || !run?.nhanVat) return { ok: false, msg: "Chưa có dữ liệu hộp thư." };
  const letter = st.inbox.find((m) => m.id === letterId);
  if (!letter) return { ok: false, msg: "Không tìm thấy thư." };
  if (letter.status !== "pending") return { ok: false, msg: "Thư này đã được xử lý." };

  const npc = run.npc?.[letter.npcId];
  const nv = run.nhanVat;
  const mem = getNpcMemory(run, letter.npcId);

  if (decision === "accept") {
    letter.status = "accepted";
    if (letter.gift?.linhThach) {
      const lt = Math.max(0, Math.round(Number(letter.gift.linhThach)));
      nv.linhThach = Number(nv.linhThach || 0) + lt;
      if (mem) mem.giftsReceived = (mem.giftsReceived || 0) + 1;
    }
    if (npc) {
      npc.haoCam = Math.min(100, Number(npc.haoCam || 0) + (letter.kind === "confess" ? 12 : 4));
      if (letter.kind === "confess") {
        npc.tinhY = true;
        if (npc.haoCam >= 80 && (npc.danhPhan === "tri_ky" || npc.danhPhan === "bang_huu")) {
          npc.danhPhan = "dao_lu";
        }
        addNpcMemoryNote(run, letter.npcId, "Ngươi đã đáp lại lời tỏ tình.");
      } else {
        addNpcMemoryNote(run, letter.npcId, `Ngươi đã nhận thư & quà (${letter.title}).`);
      }
      if (mem) mem.lastContactYear = Math.floor(Number(run.nam || 0));
    }
    const extra = letter.gift?.linhThach ? ` (+${letter.gift.linhThach.toLocaleString("vi-VN")} LT)` : "";
    return { ok: true, msg: `Đã nhận/đáp lại thư của ${letter.npcName}${extra}.` };
  }

  if (decision === "reject") {
    letter.status = "rejected";
    if (npc) {
      if (letter.kind === "confess") {
        delete npc.tinhY;
        npc.haoCam = Math.max(-100, Number(npc.haoCam || 0) - 5);
        addNpcMemoryNote(run, letter.npcId, "Ngươi đã khéo léo từ chối lời tỏ tình.");
      } else {
        addNpcMemoryNote(run, letter.npcId, `Ngươi đã từ chối thư (${letter.title}).`);
      }
    }
    return { ok: true, msg: `Đã từ chối thư của ${letter.npcName}.` };
  }

  letter.status = "read";
  return { ok: true, msg: `Đã đánh dấu đọc thư của ${letter.npcName}.` };
}

export function clearResolvedLetters(run) {
  const st = ensureNpcLivingState(run);
  if (!st) return;
  st.inbox = st.inbox.filter((m) => m.status === "pending");
}

export function registerNpcLivingHooks(api) {
  if (globalThis.__tdNpcLivingHooked) return;
  globalThis.__tdNpcLivingHooked = true;
  if (typeof api?.on !== "function") return;
  api.on("timePass", () => {
    try {
      const r = api.state?.()?.run;
      if (r && !r.ketThuc) stepNpcLiving(r, api);
    } catch {}
  });
}

export function mountNpcLivingDom(container, api, run, el, onRefresh) {
  if (!container || !run || run.ketThuc || !run.nhanVat) return;
  const ne = el || ((tag, cls, txt) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (txt !== undefined) node.textContent = txt;
    return node;
  });

  const cfg = getNpcLivingConfig();
  const st = ensureNpcLivingState(run);
  const pendingCount = st.inbox.filter((m) => m.status === "pending").length;

  const card = ne("div", "nl-card accent");
  card.style.marginTop = "8px";

  const head = ne("div", "nl-row");
  head.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;";
  head.append(
    ne("strong", "", `💌 NPC Sống Động · Hộp Thư (${pendingCount} mới)`),
    ne("span", "nl-muted", cfg.enabled ? "Đang bật" : "Đang tắt")
  );
  card.appendChild(head);

  const body = ne("div", "");
  body.style.marginTop = "6px";

  // Công tắc bật/tắt
  const toggleWrap = ne("div", "");
  toggleWrap.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;margin-bottom:8px;font-size:12px;";
  const makeToggle = (key, label) => {
    const lb = ne("label", "");
    lb.style.cssText = "display:flex;align-items:center;gap:5px;cursor:pointer;";
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = Boolean(cfg[key]);
    cb.onchange = () => {
      setNpcLivingConfig({ [key]: cb.checked });
      if (typeof onRefresh === "function") onRefresh();
    };
    lb.append(cb, ne("span", "", label));
    return lb;
  };
  toggleWrap.append(
    makeToggle("enabled", "Bật hệ thống"),
    makeToggle("giftsEnabled", "Tặng quà & biến cố"),
    makeToggle("romanceEnabled", "Theo đuổi & tỏ tình"),
    makeToggle("memoryEnabled", "Ký ức tương tác riêng")
  );
  body.appendChild(toggleWrap);

  // Hộp thư
  const inboxTitleRow = ne("div", "");
  inboxTitleRow.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin:4px 0;";
  inboxTitleRow.appendChild(ne("strong", "", `Hộp thư (${st.inbox.length})`));
  if (st.inbox.some((m) => m.status !== "pending")) {
    const clrBtn = ne("button", "nl-btn sec", "Dọn thư cũ");
    clrBtn.type = "button";
    clrBtn.style.cssText = "padding:2px 8px;font-size:11px;";
    clrBtn.onclick = () => {
      clearResolvedLetters(run);
      if (typeof onRefresh === "function") onRefresh();
    };
    inboxTitleRow.appendChild(clrBtn);
  }
  body.appendChild(inboxTitleRow);

  if (!st.inbox.length) {
    body.appendChild(ne("div", "nl-muted", "Chưa có thư mới từ NPC. Khi qua năm, đột phá hoặc bị thương, NPC thân thiết sẽ chủ động gửi thư."));
  } else {
    const listWrap = ne("div", "");
    listWrap.style.cssText = "max-height:220px;overflow:auto;display:flex;flex-direction:column;gap:6px;";
    for (const msg of st.inbox.slice(0, 12)) {
      const box = ne("div", "");
      box.style.cssText = `padding:6px 8px;border-radius:6px;border:1px solid rgba(138,126,107,0.3);background:${msg.status === "pending" ? "rgba(255,248,230,0.85)" : "rgba(245,242,235,0.5)"};`;
      box.append(
        ne("strong", "", `Năm ${msg.year} · ${msg.title}`),
        ne("div", "nl-muted", msg.body)
      );
      if (msg.status === "pending") {
        const btns = ne("div", "");
        btns.style.cssText = "display:flex;gap:6px;margin-top:4px;";
        const acc = ne("button", "nl-btn primary", msg.kind === "confess" ? "Đáp lại" : msg.gift ? "Nhận quà" : "Đã rõ");
        acc.type = "button";
        acc.style.cssText = "padding:2px 8px;font-size:11.5px;";
        acc.onclick = () => {
          const r = resolveInboxLetter(run, msg.id, "accept");
          try { api?.ui?.toast?.(r.msg); } catch {}
          if (typeof onRefresh === "function") onRefresh();
        };
        const rej = ne("button", "nl-btn sec", "Từ chối");
        rej.type = "button";
        rej.style.cssText = "padding:2px 8px;font-size:11.5px;";
        rej.onclick = () => {
          const r = resolveInboxLetter(run, msg.id, "reject");
          try { api?.ui?.toast?.(r.msg); } catch {}
          if (typeof onRefresh === "function") onRefresh();
        };
        btns.append(acc, rej);
        box.appendChild(btns);
      } else {
        const stTxt = msg.status === "accepted" ? "Đã nhận / đáp lại" : msg.status === "rejected" ? "Đã từ chối" : "Đã đọc";
        box.appendChild(ne("div", "nl-muted", `Trạng thái: ${stTxt}`));
      }
      listWrap.appendChild(box);
    }
    body.appendChild(listWrap);
  }

  // Tóm tắt ký ức riêng (chỉ hiện những NPC đã có ghi chú)
  const memEntries = Object.entries(st.memories || {}).filter(([, m]) => m && (m.revivedByPlayer || (m.notes && m.notes.length)));
  if (memEntries.length) {
    const memBox = ne("div", "");
    memBox.style.cssText = "margin-top:8px;padding:6px 8px;border-radius:6px;background:rgba(255,250,240,0.6);border:1px solid rgba(138,126,107,0.25);max-height:130px;overflow:auto;font-size:11.5px;";
    memBox.appendChild(ne("strong", "", `Ký ức tương tác riêng (${memEntries.length} NPC)`));
    for (const [id, m] of memEntries.slice(0, 6)) {
      const npc = run.npc?.[id];
      const name = npc ? getNpcName(npc) : id;
      const tag = m.revivedByPlayer ? " · [Tái sinh]" : "";
      const latest = m.notes?.[0] || "Đã ghi nhận ký ức.";
      memBox.appendChild(ne("div", "nl-muted", `• ${name}${tag}: ${latest}`));
    }
    body.appendChild(memBox);
  }

  let open = true;
  head.onclick = () => {
    open = !open;
    body.style.display = open ? "" : "none";
  };

  card.appendChild(body);
  container.appendChild(card);
}
