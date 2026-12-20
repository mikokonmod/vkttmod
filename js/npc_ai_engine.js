// Hồn AI cho 1 NPC Cố Định (v1.2.2) — BYOK (người chơi tự nhập API key cá nhân)
// Nâng cấp trọn gói:
// - Ngữ cảnh thật: tên địa điểm, thế lực, bonds người thân, annals gốc NPC, nhật ký gần nhất của người chơi
// - Tâm trạng (mood) + Ký ức dài hạn (tự nén coreSummary khi chat dài) + phản ứng biến cố (đột phá / bị thương)
// - Giao diện Messenger nâng cao: thanh trạng thái + nút Chỉ đường, "đang soạn tin...", nút trả lời nhanh (quickReplies), nút Tặng lại Linh Thạch
// - Túi đồ mở rộng 30 ô & tự do di chuyển tới địa điểm thật trên bản đồ
// - KHÔNG nhúng API key vào mod; key chỉ lưu cục bộ trong localStorage

import { addNpcMemoryNote, getNpcMemory } from "./npc_living_engine.js";

export const NPC_AI_LS_KEY = "mod:thien_dao_thanh_nhan:npc_ai_cfg";
const MAX_CHAT_HISTORY = 22;
const MAX_AI_MEMORIES = 14;
const MAX_CORE_SUMMARY_CHARS = 520;
const AI_BAG_SLOTS = 30;
const AUTO_MIN_REAL_GAP_MS = 8000;

let _lastAutoCallMs = 0;
let _autoInFlight = false;
let _messengerHook = null;

export function setNpcAiMessengerHook(fn) {
  _messengerHook = typeof fn === "function" ? fn : null;
}

const DEFAULT_AI_CFG = {
  enabled: false,
  autoEnabled: false,
  autoEveryYears: 3,
  apiKey: "",
  model: "gemini-flash-latest",
  npcId: "",
  personaNote: "",
};

const MOOD_MAP = {
  binh_thuong: "😌 Bình thường",
  vui_ve: "😊 Vui vẻ",
  nho_nhung: "💭 Nhớ nhung",
  lo_lang: "😟 Lo lắng",
  gian_doi: "😤 Giận nhẹ",
  be_quan: "🧘 Đang bế quan",
  phan_khich: "✨ Hào hứng",
};

const REALM_NAMES = [
  "Phàm Nhân", "Luyện Khí", "Trúc Cơ", "Kết Đan", "Nguyên Anh", "Hóa Thần",
  "Nhân Tiên", "Địa Tiên", "Thần Tiên", "Thiên Tiên", "Chân Tiên", "Huyền Tiên",
  "Kim Tiên", "Thái Ất Kim Tiên", "Đại La Kim Tiên", "Chuẩn Thánh", "Thánh Nhân", "Hỗn Nguyên Đại La",
];

const DEFAULT_MODELS = [
  "gemini-flash-latest",
  "gemini-3.5-flash-lite",
  "gemini-3.8-flash",
  "gemini-2.5-flash-lite",
  "gemini-2.5-flash",
  "gemini-2.5-pro",
];

const DEFAULT_QUICK_REPLIES = [
  "Ta vẫn bình an, ngươi đừng lo.",
  "Dạo này ngươi ở đó thế nào?",
  "Rảnh nhớ ghé thăm ta nhé.",
];

export function getNpcDisplayName(npc) {
  if (!npc) return "Vô Danh";
  const ho = npc.ho ? String(npc.ho).trim() : "";
  const ten = npc.ten ? String(npc.ten).trim() : "";
  if (ho && ten && !ten.startsWith(ho)) return `${ho} ${ten}`;
  return ten || ho || "Vô Danh";
}

export function getMoodLabel(mood) {
  return MOOD_MAP[mood] || MOOD_MAP.binh_thuong;
}

export function getNpcAiConfig() {
  try {
    const raw = globalThis.localStorage?.getItem(NPC_AI_LS_KEY);
    if (!raw) return { ...DEFAULT_AI_CFG };
    const p = JSON.parse(raw);
    const every = Math.max(1, Math.min(20, Math.round(Number(p.autoEveryYears) || 3)));
    return {
      enabled: Boolean(p.enabled),
      autoEnabled: Boolean(p.autoEnabled),
      autoEveryYears: every,
      apiKey: typeof p.apiKey === "string" ? p.apiKey.trim() : "",
      model: typeof p.model === "string" && p.model.trim() ? p.model.trim() : "gemini-flash-latest",
      npcId: typeof p.npcId === "string" ? p.npcId : "",
      personaNote: typeof p.personaNote === "string" ? p.personaNote.slice(0, 300) : "",
    };
  } catch {
    return { ...DEFAULT_AI_CFG };
  }
}

export function setNpcAiConfig(patch) {
  const next = { ...getNpcAiConfig(), ...(patch || {}) };
  if (next.autoEveryYears !== undefined) {
    next.autoEveryYears = Math.max(1, Math.min(20, Math.round(Number(next.autoEveryYears) || 3)));
  }
  try {
    globalThis.localStorage?.setItem(NPC_AI_LS_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

export function ensureNpcAiState(run) {
  if (!run) return null;
  if (!run.modData) run.modData = {};
  if (!run.modData.thien_dao_thanh_nhan) run.modData.thien_dao_thanh_nhan = {};
  const root = run.modData.thien_dao_thanh_nhan;
  if (!root.npcAi || typeof root.npcAi !== "object") {
    root.npcAi = {
      chat: [],
      memories: [],
      coreSummary: "",
      mood: "binh_thuong",
      lastNpcId: "",
      lastAutoYear: -999,
      lastPlayerRealm: Math.max(0, Math.floor(Number(run.nhanVat?.canhGioi || 0))),
      unreadCount: 0,
      quickReplies: [...DEFAULT_QUICK_REPLIES],
      bag: null,
    };
  }
  const st = root.npcAi;
  if (!Array.isArray(st.chat)) st.chat = [];
  if (!Array.isArray(st.memories)) st.memories = [];
  if (typeof st.coreSummary !== "string") st.coreSummary = "";
  if (typeof st.mood !== "string" || !MOOD_MAP[st.mood]) st.mood = "binh_thuong";
  if (typeof st.lastAutoYear !== "number") st.lastAutoYear = -999;
  if (typeof st.lastPlayerRealm !== "number") st.lastPlayerRealm = Math.max(0, Math.floor(Number(run.nhanVat?.canhGioi || 0)));
  if (typeof st.unreadCount !== "number") st.unreadCount = 0;
  if (!Array.isArray(st.quickReplies) || !st.quickReplies.length) st.quickReplies = [...DEFAULT_QUICK_REPLIES];
  return st;
}

function maxRealmGift(realm) {
  const tbl = [50, 120, 300, 700, 1500, 3000, 5000, 8000, 12000, 20000];
  return tbl[Math.min(Math.max(0, Math.floor(Number(realm || 0))), tbl.length - 1)] || 50;
}

export function resolvePlaceName(run, api, slotId) {
  if (!slotId) return "không rõ";
  try {
    const world = api?.state?.()?.world;
    if (world && typeof world.ten === "function") {
      const n = world.ten(slotId);
      if (n) return String(n);
    }
    if (world && typeof world.slot === "function" && (typeof world.hasSlot !== "function" || world.hasSlot(slotId))) {
      const s = world.slot(slotId);
      if (s?.ten || s?.name) return String(s.ten || s.name);
    }
  } catch {}
  const nc = run?.noiChon?.[slotId];
  if (nc?.ten || nc?.name) return String(nc.ten || nc.name);
  if (slotId === run?.viTri) return "chỗ ngươi hiện tại";
  return String(slotId);
}

export function ensureAiNpcBag(run, npcId) {
  const npc = run?.npc?.[npcId];
  const st = ensureNpcAiState(run);
  if (!npc || !st) return null;

  const realm = Math.max(0, Math.floor(Number(npc.canhGioi || 0)));
  const starterLt = maxRealmGift(realm) * 2;
  if (!st.bag || st.lastNpcId !== npcId) {
    st.bag = {
      slots: AI_BAG_SLOTS,
      linhThach: starterLt,
      items: [
        { name: "Hồi Khí Đan", qty: 3 },
        { name: "Linh Lộ Thảo", qty: 5 },
      ],
    };
  } else {
    st.bag.slots = Math.max(AI_BAG_SLOTS, Number(st.bag.slots || 0));
    if (!Array.isArray(st.bag.items)) st.bag.items = [];
    if (typeof st.bag.linhThach !== "number") st.bag.linhThach = starterLt;
  }

  npc.modBagSlots = Math.max(AI_BAG_SLOTS, Number(npc.modBagSlots || 0));
  if (typeof npc.extraBagSlots === "number") {
    npc.extraBagSlots = Math.max(npc.extraBagSlots, AI_BAG_SLOTS);
  }
  return st.bag;
}

export function sendPlayerGiftToNpc(run, npcId, amount = 100) {
  const nv = run?.nhanVat;
  const npc = run?.npc?.[npcId];
  if (!nv || !npc || !npc.song) return { ok: false, msg: "Chưa có NPC hợp lệ." };
  const gift = Math.max(10, Math.round(Number(amount) || 100));
  const have = Number(nv.linhThach || 0);
  if (have < gift) return { ok: false, msg: `Không đủ Linh Thạch (cần ${gift}, hiện có ${Math.floor(have)}).` };
  nv.linhThach = have - gift;
  const bag = ensureAiNpcBag(run, npcId);
  if (bag) bag.linhThach = Number(bag.linhThach || 0) + gift;
  npc.haoCam = Math.min(100, Number(npc.haoCam || 0) + 4);
  const st = ensureNpcAiState(run);
  if (st) st.mood = "vui_ve";
  addNpcMemoryNote(run, npcId, `Ngươi đã tặng ${gift.toLocaleString("vi-VN")} Linh Thạch cho ${getNpcDisplayName(npc)}.`);
  return { ok: true, msg: `Đã tặng ${gift.toLocaleString("vi-VN")} LT cho ${getNpcDisplayName(npc)} (Hảo cảm +4).` };
}

export function getReachableSlots(run, api) {
  const out = [];
  const seen = new Set();
  const push = (id, name) => {
    if (!id || seen.has(id)) return;
    seen.add(id);
    out.push({ id: String(id), name: String(name || resolvePlaceName(run, api, id)) });
  };

  if (run?.noiChon && typeof run.noiChon === "object") {
    for (const [id, info] of Object.entries(run.noiChon)) {
      push(id, info?.ten || info?.name || resolvePlaceName(run, api, id));
      if (out.length >= 25) break;
    }
  }
  if (run?.viTri) push(run.viTri, resolvePlaceName(run, api, run.viTri));
  if (run?.npc && typeof run.npc === "object") {
    for (const n of Object.values(run.npc)) {
      if (!n) continue;
      if (n.home) push(n.home, resolvePlaceName(run, api, n.home));
      if (n.que) push(n.que, resolvePlaceName(run, api, n.que));
      if (out.length >= 35) break;
    }
  }
  return out;
}

function buildRealWorldContext(run, npc, api) {
  const parts = [];
  if (npc?.theLuc) {
    parts.push(`Thế lực: ${npc.theLuc}`);
  }
  if (Array.isArray(npc?.bonds) && npc.bonds.length) {
    const names = npc.bonds.slice(0, 4).map((b) => {
      const other = run?.npc?.[b?.id];
      const oname = other ? getNpcDisplayName(other) : b?.id;
      return oname ? `${oname}(${b.kind || "thân"})` : "";
    }).filter(Boolean);
    if (names.length) parts.push(`Người quen quanh NPC: ${names.join(", ")}`);
  }
  if (Array.isArray(npc?.annals) && npc.annals.length) {
    const recentAnnals = npc.annals.slice(-5).map((a) => `Năm ${Math.floor(a.year || 0)}: ${a.kind}${a.note ? " (" + a.note + ")" : ""}`);
    parts.push(`Biên niên NPC: ${recentAnnals.join("; ")}`);
  }
  const rawLogs = Array.isArray(run?.log) ? run.log : (Array.isArray(run?.nhatKy) ? run.nhatKy : []);
  if (rawLogs.length) {
    const lines = rawLogs.slice(-4).map((l) => {
      const txt = typeof l === "string" ? l : (l?.text || l?.msg || "");
      return String(txt).replace(/\s+/g, " ").trim().slice(0, 80);
    }).filter(Boolean);
    if (lines.length) parts.push(`Chuyện vừa xảy ra quanh người chơi: ${lines.join(" | ")}`);
  }
  return parts;
}

function compactChatHistory(st, npcName) {
  if (!st || !Array.isArray(st.chat) || st.chat.length <= MAX_CHAT_HISTORY) return;
  const overflow = st.chat.splice(0, st.chat.length - MAX_CHAT_HISTORY);
  const snippets = overflow
    .filter((m) => m && m.text)
    .map((m) => `${m.role === "user" ? "P" : npcName}:${String(m.text).slice(0, 48)}`)
    .join("; ");
  if (!snippets) return;
  const merged = st.coreSummary ? `${st.coreSummary} | ${snippets}` : snippets;
  st.coreSummary = merged.length > MAX_CORE_SUMMARY_CHARS
    ? merged.slice(merged.length - MAX_CORE_SUMMARY_CHARS)
    : merged;
}

export function applyAiActionToNpc(run, npcId, parsed, api) {
  const npc = run?.npc?.[npcId];
  const nv = run?.nhanVat;
  const st = ensureNpcAiState(run);
  if (!npc || !nv || !st || !parsed) return [];

  const bag = ensureAiNpcBag(run, npcId);
  const logs = [];
  const action = String(parsed.action || "stay").trim();
  const val = parsed.actionValue;
  const nowYear = Math.floor(Number(run.nam || 0));

  if (parsed.mood && MOOD_MAP[parsed.mood]) {
    st.mood = parsed.mood;
  }

  if (Array.isArray(parsed.quickReplies) && parsed.quickReplies.length) {
    const qr = parsed.quickReplies
      .map((x) => String(x || "").trim().slice(0, 48))
      .filter(Boolean)
      .slice(0, 3);
    if (qr.length) st.quickReplies = qr;
  }

  if (action === "visit_player" && run.viTri) {
    npc.trip = { to: run.viTri, until: nowYear + 1, kind: "tham", from: npc.home || npc.que || run.viTri };
    npc.seen = { year: nowYear, slot: run.viTri, canhGioi: Number(npc.canhGioi || 0), tieuCanhGioi: Number(npc.tieuCanhGioi || 0), via: "gap" };
    logs.push("Đang lên đường tới thăm ngươi");
  } else if (action === "move_to_slot") {
    const slots = getReachableSlots(run, api);
    const target = slots.find((s) => s.id === String(val || "")) || slots.find((s) => s.id !== run.viTri) || slots[0];
    if (target) {
      npc.trip = { to: target.id, until: nowYear + 2, kind: "lich_luyen", from: npc.home || run.viTri || target.id };
      npc.home = target.id;
      logs.push(`Du ngoạn tới ${target.name}`);
    }
  } else if (action === "gift_linh_thach") {
    const cap = maxRealmGift(nv.canhGioi);
    const rawAmt = Math.max(0, Math.min(cap, Math.round(Number(val) || 0)));
    const amount = bag ? Math.min(rawAmt, Math.max(0, Number(bag.linhThach || 0))) : rawAmt;
    if (amount > 0) {
      nv.linhThach = Number(nv.linhThach || 0) + amount;
      if (bag) bag.linhThach = Math.max(0, bag.linhThach - amount);
      logs.push(`Tặng ${amount.toLocaleString("vi-VN")} LT`);
    }
  } else if (action === "collect_loot") {
    const gain = Math.max(10, Math.min(maxRealmGift(npc.canhGioi), Math.round(Number(val) || 60)));
    if (bag) bag.linhThach = Number(bag.linhThach || 0) + gain;
    logs.push(`Nhặt ${gain.toLocaleString("vi-VN")} LT vào túi`);
  } else if (action === "affinity_delta") {
    const delta = Math.max(-5, Math.min(10, Math.round(Number(val) || 0)));
    if (delta !== 0) {
      npc.haoCam = Math.max(-100, Math.min(100, Number(npc.haoCam || 0) + delta));
      logs.push(`Hảo cảm ${delta > 0 ? "+" : ""}${delta}`);
    }
  } else if (action === "confess") {
    npc.tinhY = true;
    npc.haoCam = Math.max(Number(npc.haoCam || 0), 60);
    st.mood = "nho_nhung";
    logs.push("Đã bày tỏ tình ý");
  }

  const memNote = parsed.memoryNote ? String(parsed.memoryNote).trim().slice(0, 120) : "";
  if (memNote) {
    const line = `Năm ${nowYear}: ${memNote}`;
    st.memories.unshift(line);
    if (st.memories.length > MAX_AI_MEMORIES) st.memories.length = MAX_AI_MEMORIES;
    addNpcMemoryNote(run, npcId, memNote);
    logs.push("Đã ghi nhớ");
  }

  return logs;
}

function extractJsonObject(text) {
  if (!text) return null;
  const trimmed = String(text).trim().replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const start = trimmed.indexOf("{");
    const end = trimmed.lastIndexOf("}");
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(trimmed.slice(start, end + 1));
      } catch {}
    }
  }
  return null;
}

export function clearAiUnread(run) {
  const st = ensureNpcAiState(run);
  if (st) st.unreadCount = 0;
}

async function callGeminiForNpc(run, userText, autoReason, api, fetchFn) {
  const cfg = getNpcAiConfig();
  if (!cfg.enabled) return { ok: false, msg: "Chưa bật Hồn AI." };
  if (!cfg.apiKey) return { ok: false, msg: "Chưa nhập API Key cá nhân (BYOK)." };
  if (!cfg.npcId || !run?.npc?.[cfg.npcId]) return { ok: false, msg: "Chưa chọn NPC cố định hợp lệ." };
  const npc = run.npc[cfg.npcId];
  if (!npc.song) return { ok: false, msg: "NPC đã khuất, hãy hồi sinh trước." };

  const st = ensureNpcAiState(run);
  if (st.lastNpcId !== cfg.npcId) {
    st.lastNpcId = cfg.npcId;
    st.chat = [];
    st.memories = [];
    st.coreSummary = "";
    st.mood = "binh_thuong";
    st.bag = null;
  }
  const bag = ensureAiNpcBag(run, cfg.npcId);
  const nv = run.nhanVat || {};
  const mem = getNpcMemory(run, cfg.npcId);
  const name = getNpcDisplayName(npc);
  const realmNpc = REALM_NAMES[Math.min(Math.max(0, Math.floor(Number(npc.canhGioi || 0))), REALM_NAMES.length - 1)];
  const realmPlayer = REALM_NAMES[Math.min(Math.max(0, Math.floor(Number(nv.canhGioi || 0))), REALM_NAMES.length - 1)];
  const giftCap = Math.min(maxRealmGift(nv.canhGioi), Number(bag?.linhThach || 0));
  const curPlace = resolvePlaceName(run, api, npc.trip?.to || npc.home || npc.que);
  const playerPlace = resolvePlaceName(run, api, run.viTri);
  const slots = getReachableSlots(run, api).slice(0, 8);
  const slotListStr = slots.map((s) => `${s.id} (${s.name})`).join(", ");
  const realWorldCtx = buildRealWorldContext(run, npc, api);

  const recentChat = st.chat.slice(-8).map((m) => `${m.role === "user" ? "Người chơi" : name}: ${m.text}`).join("\n");
  const allMem = [...(st.memories || []), ...(mem?.notes || [])].slice(0, 10).join(" | ");
  const isAuto = Boolean(autoReason);

  const prompt = [
    `Bạn là NPC tu tiên tự chủ "${name}" đang sống trong thế giới Vạn Kiếp Tu Tiên.`,
    `Hồ sơ: Cảnh giới ${realmNpc}, giới tính ${npc.gioiTinh === "nu" ? "Nữ" : "Nam"}, quan hệ với người chơi: ${npc.danhPhan || "quen biết"}, hảo cảm: ${Number(npc.haoCam || 0)}/100, tâm trạng hiện tại: ${st.mood}${mem?.revivedByPlayer ? ", từng được người chơi cải tử hoàn sinh" : ""}.`,
    `Túi đồ mở rộng: ${bag.slots} ô, ${bag.linhThach} Linh Thạch, vật phẩm: ${bag.items.map((x) => `${x.name} x${x.qty}`).join(", ")}.`,
    `Vị trí hiện tại của ngươi: ${curPlace}. Người chơi ở: ${playerPlace}.`,
    slotListStr ? `Các địa điểm có thể tự di chuyển tới: ${slotListStr}.` : "",
    ...realWorldCtx,
    cfg.personaNote ? `Tính cách tùy chỉnh: ${cfg.personaNote}` : "",
    `Năm hiện tại: ${Math.floor(Number(run.nam || 0))}. Cảnh giới người chơi: ${realmPlayer}.`,
    st.coreSummary ? `Tóm tắt ký ức dài hạn: ${st.coreSummary}` : "",
    allMem ? `Ghi chú ký ức gần đây: ${allMem}` : "",
    recentChat ? `Hội thoại gần đây:\n${recentChat}` : "",
    isAuto
      ? `ĐÂY LÀ LƯỢT TỰ CHỦ (${autoReason}). Ngươi tự quyết định sống tiếp thế nào: đi lịch luyện nơi khác, thu thập linh thạch, tới thăm người chơi, gửi quà nhỏ, đổi tâm trạng hoặc nhắn tin hỏi thăm.`
      : `Người chơi vừa nhắn: "${String(userText || "").trim()}"`,
    `Chỉ trả về DUY NHẤT 1 object JSON hợp lệ (không thêm chữ ngoài JSON):`,
    `{"speech":"tin nhắn ngắn tự nhiên <= 3 câu","mood":"binh_thuong|vui_ve|nho_nhung|lo_lang|gian_doi|be_quan|phan_khich","action":"stay|visit_player|move_to_slot|gift_linh_thach|collect_loot|affinity_delta|remember|confess","actionValue":0,"memoryNote":"tóm tắt ngắn nếu đáng nhớ, hoặc rỗng","quickReplies":["gợi ý trả lời 1","gợi ý trả lời 2"]}`,
    `Quy tắc: move_to_slot thì actionValue là ID địa điểm; gift_linh_thach <= ${giftCap}; affinity_delta trong -5..10.`,
  ].filter(Boolean).join("\n");

  const doFetch = fetchFn || globalThis.fetch;
  if (typeof doFetch !== "function") {
    return { ok: false, msg: "Môi trường không hỗ trợ fetch." };
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(cfg.model)}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`;
  let resp;
  try {
    resp = await doFetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.88, maxOutputTokens: 360, responseMimeType: "application/json" },
      }),
    });
  } catch (err) {
    return { ok: false, msg: `Lỗi mạng / CORS khi gọi API: ${err?.message || err}` };
  }

  if (!resp?.ok) {
    const errData = await resp.json().catch(() => null);
    const detail = errData?.error?.message ? `: ${String(errData.error.message).slice(0, 180)}` : " (kiểm tra key, tên model hoặc quota).";
    return { ok: false, msg: `API trả lỗi HTTP ${resp?.status || "?"}${detail}` };
  }

  const data = await resp.json().catch(() => null);
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
  const parsed = extractJsonObject(rawText) || { speech: rawText.slice(0, 260) || "...", mood: st.mood, action: "stay", actionValue: 0, memoryNote: "" };
  const speech = String(parsed.speech || "...").trim().slice(0, 420);
  const logs = applyAiActionToNpc(run, cfg.npcId, parsed, api);

  if (!isAuto) {
    st.chat.push({ role: "user", text: String(userText || "").trim().slice(0, 240) });
  }
  st.chat.push({ role: "npc", text: speech, actions: logs, isAuto });
  compactChatHistory(st, name);
  st.unreadCount = (st.unreadCount || 0) + 1;

  if (_messengerHook) {
    try {
      const moodTxt = getMoodLabel(st.mood);
      _messengerHook({
        npcId: cfg.npcId,
        npcName: name,
        text: speech,
        subtitle: [moodTxt, ...logs].filter(Boolean).join(" · "),
        tab: "ai",
      });
    } catch {}
  }

  return { ok: true, speech, actions: logs, mood: st.mood, quickReplies: st.quickReplies };
}

export async function sendNpcAiMessage(run, userText, apiOrFetch, maybeFetch) {
  const isApi = apiOrFetch && typeof apiOrFetch === "object";
  const api = isApi ? apiOrFetch : null;
  const fetchFn = isApi ? maybeFetch : apiOrFetch;
  return callGeminiForNpc(run, userText, "", api, fetchFn);
}

export async function runNpcAiAutonomousTurn(run, force = false, apiOrFetch, maybeFetch) {
  const isApi = apiOrFetch && typeof apiOrFetch === "object";
  const api = isApi ? apiOrFetch : null;
  const fetchFn = isApi ? maybeFetch : apiOrFetch;

  const cfg = getNpcAiConfig();
  if (!cfg.enabled || !cfg.apiKey || !cfg.npcId) return { ok: false, skipped: true };
  if (!force && !cfg.autoEnabled) return { ok: false, skipped: true };
  if (_autoInFlight) return { ok: false, skipped: true };

  const st = ensureNpcAiState(run);
  if (!st || !run?.npc?.[cfg.npcId]?.song) return { ok: false, skipped: true };

  const nowYear = Math.floor(Number(run.nam || 0));
  const curRealm = Math.max(0, Math.floor(Number(run.nhanVat?.canhGioi || 0)));
  const brokeThrough = curRealm > st.lastPlayerRealm;
  const nv = run.nhanVat || {};
  const isInjured = Boolean(nv.biThuong) || (Number(nv.khiHuyet ?? 100) < Math.max(1, Number(nv.khiHuyetMax ?? 100)) * 0.45);
  st.lastPlayerRealm = curRealm;

  let reason = force ? "Tự chủ theo lệnh" : "";
  if (!force) {
    if (brokeThrough) reason = "Người chơi vừa đột phá cảnh giới mới";
    else if (isInjured) reason = "Người chơi đang bị thương";
    else if (nowYear - st.lastAutoYear >= cfg.autoEveryYears) reason = "Chu kỳ sinh hoạt định kỳ";
    else return { ok: false, skipped: true };
  }

  const nowMs = Date.now();
  if (!force && nowMs - _lastAutoCallMs < AUTO_MIN_REAL_GAP_MS) return { ok: false, skipped: true };

  _autoInFlight = true;
  _lastAutoCallMs = nowMs;
  st.lastAutoYear = nowYear;
  try {
    return await callGeminiForNpc(run, "", reason, api, fetchFn);
  } finally {
    _autoInFlight = false;
  }
}

export function registerNpcAiHooks(api) {
  if (globalThis.__tdNpcAiHooked) return;
  globalThis.__tdNpcAiHooked = true;
  if (typeof api?.on !== "function") return;
  api.on("timePass", () => {
    try {
      const r = api.state?.()?.run;
      if (r && !r.ketThuc) {
        void runNpcAiAutonomousTurn(r, false, api);
      }
    } catch {}
  });
}

export function mountNpcAiDom(container, api, run, el, onRefresh) {
  if (!container || !run || run.ketThuc || !run.nhanVat) return;
  const ne = el || ((tag, cls, txt) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (txt !== undefined) node.textContent = txt;
    return node;
  });

  const cfg = getNpcAiConfig();
  const st = ensureNpcAiState(run);
  if (cfg.npcId && run.npc?.[cfg.npcId]?.song) {
    ensureAiNpcBag(run, cfg.npcId);
  }

  const living = Object.entries(run.npc || {})
    .filter(([, n]) => n && n.song && !n.chuaGap)
    .map(([id, n]) => ({ id, name: getNpcDisplayName(n), rel: n.danhPhan || "quen biết" }));

  const activeNpc = cfg.npcId ? run.npc?.[cfg.npcId] : null;
  const bag = activeNpc && activeNpc.song ? ensureAiNpcBag(run, cfg.npcId) : null;

  const wrap = ne("div", "");
  wrap.style.cssText = "display:flex;flex-direction:column;gap:6px;";

  // Chọn NPC & bật Hồn AI
  const row1 = ne("div", "");
  row1.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;align-items:center;";
  const enLabel = ne("label", "");
  enLabel.style.cssText = "display:flex;align-items:center;gap:4px;font-size:12px;cursor:pointer;";
  const enCb = document.createElement("input");
  enCb.type = "checkbox";
  enCb.checked = cfg.enabled;
  enCb.onchange = () => {
    setNpcAiConfig({ enabled: enCb.checked });
    if (typeof onRefresh === "function") onRefresh();
  };
  enLabel.append(enCb, ne("span", "", "Bật Hồn AI"));

  const sel = document.createElement("select");
  sel.style.cssText = "flex:1;min-width:150px;padding:4px 6px;border-radius:6px;";
  const emptyOpt = document.createElement("option");
  emptyOpt.value = "";
  emptyOpt.textContent = "— Chọn 1 NPC cố định —";
  sel.appendChild(emptyOpt);
  for (const item of living) {
    const opt = document.createElement("option");
    opt.value = item.id;
    opt.textContent = `${item.name} (${item.rel})`;
    if (item.id === cfg.npcId) opt.selected = true;
    sel.appendChild(opt);
  }
  sel.onchange = () => {
    setNpcAiConfig({ npcId: sel.value });
    if (sel.value && run.npc?.[sel.value]?.song) {
      ensureAiNpcBag(run, sel.value);
    }
    if (typeof onRefresh === "function") onRefresh();
  };
  row1.append(enLabel, sel);
  wrap.appendChild(row1);

  // Thẻ trạng thái sống + tâm trạng + túi đồ 30 ô + nút Chỉ đường
  if (activeNpc && activeNpc.song && bag) {
    const infoCard = ne("div", "nl-card gold");
    infoCard.style.cssText = "padding:6px 8px;font-size:12px;display:flex;justify-content:space-between;align-items:center;gap:8px;";
    const left = ne("div", "");
    const targetSlot = activeNpc.trip?.to || activeNpc.home || activeNpc.que;
    const locName = resolvePlaceName(run, api, targetSlot);
    left.append(
      ne("strong", "", `🎒 ${getNpcDisplayName(activeNpc)} · ${getMoodLabel(st.mood)}`),
      ne("div", "nl-muted", `Túi ${bag.slots} ô (${Number(bag.linhThach || 0).toLocaleString("vi-VN")} LT) · Hảo cảm: ${Number(activeNpc.haoCam || 0)}/100`),
      ne("div", "nl-muted", `Vị trí: ${locName}${activeNpc.trip ? " (đang di chuyển)" : ""}`)
    );
    const navBtn = ne("button", "nl-btn sec", "📍 Chỉ đường");
    navBtn.type = "button";
    navBtn.style.cssText = "padding:3px 8px;font-size:11px;white-space:nowrap;flex-shrink:0;";
    navBtn.onclick = () => {
      try {
        if (targetSlot && typeof api?.game?.pinSlot === "function") {
          api.game.pinSlot(targetSlot);
        }
        api?.ui?.toast?.(`📍 Vị trí ${getNpcDisplayName(activeNpc)}: ${locName}`);
      } catch {}
    };
    infoCard.append(left, navBtn);
    wrap.appendChild(infoCard);
  }

  // Chế độ tự chủ theo năm + phản ứng biến cố
  const autoRow = ne("div", "");
  autoRow.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12px;";
  const autoLb = ne("label", "");
  autoLb.style.cssText = "display:flex;align-items:center;gap:4px;cursor:pointer;";
  const autoCb = document.createElement("input");
  autoCb.type = "checkbox";
  autoCb.checked = cfg.autoEnabled;
  autoCb.onchange = () => {
    setNpcAiConfig({ autoEnabled: autoCb.checked });
    if (typeof onRefresh === "function") onRefresh();
  };
  autoLb.append(autoCb, ne("span", "", "Tự chủ mỗi"));
  const yrInp = document.createElement("input");
  yrInp.type = "number";
  yrInp.min = "1";
  yrInp.max = "20";
  yrInp.value = String(cfg.autoEveryYears);
  yrInp.style.cssText = "width:46px;padding:2px 4px;border-radius:6px;";
  yrInp.onchange = () => setNpcAiConfig({ autoEveryYears: Number(yrInp.value) || 3 });
  const runNowBtn = ne("button", "nl-btn sec", "Chạy 1 lượt ngay");
  runNowBtn.type = "button";
  runNowBtn.style.cssText = "padding:3px 8px;font-size:11.5px;margin-left:auto;";
  const statusEl = ne("div", "nl-muted", "");
  autoRow.append(autoLb, yrInp, ne("span", "", "năm"), runNowBtn);
  wrap.appendChild(autoRow);

  // API Key + Model + Tải model
  const row2 = ne("div", "");
  row2.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
  const keyInput = document.createElement("input");
  keyInput.type = "password";
  keyInput.placeholder = "Dán Gemini API Key cá nhân...";
  keyInput.value = cfg.apiKey;
  keyInput.style.cssText = "flex:1;min-width:140px;padding:4px 6px;border-radius:6px;";
  const saveKeyBtn = ne("button", "nl-btn sec", "Lưu");
  saveKeyBtn.type = "button";
  saveKeyBtn.style.cssText = "padding:3px 8px;font-size:11.5px;";
  saveKeyBtn.onclick = () => {
    setNpcAiConfig({ apiKey: keyInput.value.trim() });
    try { api?.ui?.toast?.("Đã lưu API key cục bộ."); } catch {}
    if (typeof onRefresh === "function") onRefresh();
  };
  const delKeyBtn = ne("button", "nl-btn sec", "Xóa");
  delKeyBtn.type = "button";
  delKeyBtn.style.cssText = "padding:3px 8px;font-size:11.5px;";
  delKeyBtn.onclick = () => {
    keyInput.value = "";
    setNpcAiConfig({ apiKey: "", enabled: false, autoEnabled: false });
    if (typeof onRefresh === "function") onRefresh();
  };
  const modelSel = document.createElement("select");
  modelSel.style.cssText = "padding:4px 6px;border-radius:6px;font-size:11.5px;max-width:185px;";
  const fillModels = (list, selected) => {
    modelSel.innerHTML = "";
    const uniq = [...new Set(list)];
    for (const m of uniq) {
      const o = document.createElement("option");
      o.value = m;
      o.textContent = m;
      if (m === selected) o.selected = true;
      modelSel.appendChild(o);
    }
    if (selected && !uniq.includes(selected)) {
      const o = document.createElement("option");
      o.value = selected;
      o.textContent = selected;
      o.selected = true;
      modelSel.appendChild(o);
    }
  };
  fillModels(DEFAULT_MODELS, cfg.model);
  modelSel.onchange = () => setNpcAiConfig({ model: modelSel.value });
  const loadModBtn = ne("button", "nl-btn sec", "Tải model");
  loadModBtn.type = "button";
  loadModBtn.style.cssText = "padding:3px 8px;font-size:11.5px;";
  loadModBtn.onclick = async () => {
    const k = (keyInput.value || cfg.apiKey || "").trim();
    if (!k) {
      try { api?.ui?.toast?.("Hãy nhập API key trước."); } catch {}
      return;
    }
    loadModBtn.disabled = true;
    loadModBtn.textContent = "Đang tải...";
    try {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(k)}`);
      const j = await r.json().catch(() => null);
      if (!r.ok || !Array.isArray(j?.models)) {
        try { api?.ui?.toast?.(`Lỗi tải model HTTP ${r.status}: ${j?.error?.message || ""}`); } catch {}
      } else {
        const names = j.models
          .filter((x) => Array.isArray(x.supportedGenerationMethods) && x.supportedGenerationMethods.includes("generateContent"))
          .map((x) => String(x.name || "").replace(/^models\//, ""))
          .filter((n) => n.includes("gemini"));
        if (names.length) {
          const pick = names.includes(cfg.model) ? cfg.model : names[0];
          fillModels(names, pick);
          setNpcAiConfig({ model: pick, apiKey: k });
          try { api?.ui?.toast?.(`Đã tải ${names.length} model khả dụng.`); } catch {}
        }
      }
    } catch (e) {
      try { api?.ui?.toast?.(`Lỗi mạng khi tải model: ${e?.message || e}`); } catch {}
    } finally {
      loadModBtn.disabled = false;
      loadModBtn.textContent = "Tải model";
    }
  };
  row2.append(keyInput, saveKeyBtn, delKeyBtn, modelSel, loadModBtn);
  wrap.appendChild(row2);

  // Ghi chú tính cách
  const personaInput = document.createElement("input");
  personaInput.type = "text";
  personaInput.placeholder = "Ghi chú tính cách (tùy chọn, vd: lạnh lùng ngoài mặt, thương thầm)...";
  personaInput.value = cfg.personaNote;
  personaInput.style.cssText = "width:100%;box-sizing:border-box;padding:4px 6px;border-radius:6px;font-size:12px;";
  personaInput.onchange = () => setNpcAiConfig({ personaNote: personaInput.value });
  wrap.appendChild(personaInput);

  // Khung chat kiểu Messenger + chỉ báo đang soạn tin
  const chatBox = ne("div", "");
  chatBox.style.cssText = "padding:6px 8px;border-radius:8px;background:rgba(255,252,245,0.92);border:1px solid rgba(138,126,107,0.3);max-height:200px;overflow:auto;display:flex;flex-direction:column;gap:6px;font-size:12px;";
  const activeName = living.find((x) => x.id === cfg.npcId)?.name || "NPC";
  if (!st.chat.length) {
    chatBox.appendChild(ne("div", "nl-muted", "Chưa có tin nhắn. Chọn NPC, dán key, bật Hồn AI rồi nhắn tin hoặc bấm Chạy 1 lượt ngay."));
  } else {
    for (const m of st.chat.slice(-14)) {
      const bubble = ne("div", "");
      const isUser = m.role === "user";
      bubble.style.cssText = `padding:5px 9px;border-radius:12px;max-width:92%;align-self:${isUser ? "flex-end" : "flex-start"};background:${isUser ? "#8a2b25" : "#efe8d8"};color:${isUser ? "#fff" : "#2c241b"};`;
      const who = isUser ? "Ngươi" : `${activeName}${m.isAuto ? " (tự chủ)" : ""}`;
      bubble.innerHTML = `<b style="font-size:11px;opacity:.85">${who}</b><div></div>`;
      bubble.lastChild.textContent = m.text;
      if (Array.isArray(m.actions) && m.actions.length) {
        const tag = ne("div", "", `↳ ${m.actions.join(" · ")}`);
        tag.style.cssText = "font-size:10.5px;margin-top:2px;opacity:.8;";
        bubble.appendChild(tag);
      }
      chatBox.appendChild(bubble);
    }
  }
  const typingBubble = ne("div", "", `${activeName} đang soạn tin...`);
  typingBubble.style.cssText = "display:none;align-self:flex-start;padding:4px 10px;border-radius:12px;background:#e8dfd0;color:#5a4d3f;font-style:italic;font-size:11.5px;";
  chatBox.appendChild(typingBubble);
  wrap.appendChild(chatBox);
  chatBox.scrollTop = chatBox.scrollHeight;

  // Nút trả lời nhanh (Quick Replies)
  const doSend = async (rawText) => {
    const text = String(rawText || "").trim();
    if (!text) return;
    typingBubble.style.display = "block";
    chatBox.scrollTop = chatBox.scrollHeight;
    sendBtn.disabled = true;
    runNowBtn.disabled = true;
    statusEl.textContent = "";
    const res = await sendNpcAiMessage(run, text, api);
    typingBubble.style.display = "none";
    sendBtn.disabled = false;
    runNowBtn.disabled = false;
    if (res.ok) {
      msgInput.value = "";
      if (typeof onRefresh === "function") onRefresh();
    } else {
      statusEl.textContent = res.msg || "Không gọi được API.";
    }
  };

  runNowBtn.onclick = async () => {
    typingBubble.style.display = "block";
    chatBox.scrollTop = chatBox.scrollHeight;
    runNowBtn.disabled = true;
    sendBtn.disabled = true;
    statusEl.textContent = "";
    const res = await runNpcAiAutonomousTurn(run, true, api);
    typingBubble.style.display = "none";
    runNowBtn.disabled = false;
    sendBtn.disabled = false;
    if (res.ok) {
      if (typeof onRefresh === "function") onRefresh();
    } else {
      statusEl.textContent = res.msg || "Chưa đủ điều kiện chạy tự chủ.";
    }
  };

  const qrRow = ne("div", "");
  qrRow.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;";
  for (const q of st.quickReplies.slice(0, 3)) {
    const qb = ne("button", "nl-btn sec", q);
    qb.type = "button";
    qb.style.cssText = "padding:2px 8px;font-size:11px;border-radius:999px;";
    qb.onclick = () => void doSend(q);
    qrRow.appendChild(qb);
  }
  wrap.appendChild(qrRow);

  // Ô nhập + nút Tặng 100 LT + nút Gửi
  const sendRow = ne("div", "");
  sendRow.style.cssText = "display:flex;gap:6px;align-items:center;";
  const msgInput = document.createElement("input");
  msgInput.type = "text";
  msgInput.placeholder = "Nhắn cho NPC...";
  msgInput.style.cssText = "flex:1;padding:5px 8px;border-radius:6px;";
  const giftBtn = ne("button", "nl-btn sec", "🎁 100 LT");
  giftBtn.type = "button";
  giftBtn.title = "Tặng 100 Linh Thạch vào túi của NPC";
  giftBtn.style.cssText = "padding:4px 7px;font-size:11px;white-space:nowrap;";
  giftBtn.onclick = () => {
    const r = sendPlayerGiftToNpc(run, cfg.npcId, 100);
    try { api?.ui?.toast?.(r.msg); } catch {}
    if (typeof onRefresh === "function") onRefresh();
  };
  const sendBtn = ne("button", "nl-btn primary", "Gửi");
  sendBtn.type = "button";
  sendBtn.onclick = () => void doSend(msgInput.value);
  sendRow.append(msgInput, giftBtn, sendBtn);
  wrap.appendChild(sendRow, statusEl);

  container.appendChild(wrap);
}
