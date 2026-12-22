import {
  CHUNG_DAO_PATHS, ensureChungDaoState, computePathProgress,
  selectChungDaoPath, triggerThanhKiepTrial,
  NGO_DAO_TARGET_REALMS,
  REALM_NAMES,
} from "./chung_dao_engine.js";
import {
  TOOL_SLOTS, FORMATION_BUFFS, BALANCE_MODES, VEHICLE_AWAKE_COSTS,
  ensureAuxState, getBalanceMode, setBalanceMode, getModCongDuc,
  listFusableStorageItems, fuseStorageItem, upgradeStorageLock, syncFusedStorageSlots,
  getPlayerCavesForStash, transferItemRemoteCave,
  listToolFodderItems, feedToolItem,
  getVehicleSpeedPct, listVehicleFodderItems, feedVehicleItem, awakeVehicleTrait,
  listFormationFodderItems, feedFormationItem,
  computeActiveFormationBonuses, calcPlayerModPower,
  HOA_HINH_TIERS, getPlayerHoaHinhDan, syncLegacyHoaHinh, promotePetHoaHinhTier,
} from "./aux_gear_balance_engine.js";
import {
  DI_HOA_ELEM_DEFS, ensureDiHoaElemExp, feedDiHoaElementExp,
} from "./endgame_expansion_engine.js";
// endgame_expansion_ui.js
// Giao diện DOM thuần cho các tính năng mở rộng active + Tab Lộ Trình ở Đồ Giám.

import {
  EE_MOD_ID,
  NATAL_UNLOCK_REALM,
  NATAL_FORMS,
  getRealCongDuc,
  NT_SEASON_BOSSES,
  getSeasonBossForRealm,
  ensureNtInvasionState,
  getNtInvasionBuffMult,
  ensureNatalUpgradeState,
  ensureDiHoaUpgradeState,
  DI_HOA_MAX_POWER_LV,
  DI_HOA_ELEMENTS,
  findElementMaterialsInBag,
  DAO_VAN_POOL,
  DAO_VAN_MAX_LV,
  DAO_VAN_ENGRAVE_CD,
  NT_TIER_LABELS,
  getDaoVanUpgradeCost,
  findRareNtMaterialsInBag,
  getDaoVanSlotCap,
  ensureDaoVanState,
} from "./endgame_expansion_engine.js";

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined && text !== null) n.textContent = String(text);
  return n;
}

function mkBtn(label, onClick, variant = "primary", disabled = false) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = label;
  b.disabled = Boolean(disabled);
  const bg = variant === "danger" ? "#8b2626"
    : variant === "gold" ? "#9c6d1b"
    : variant === "ghost" ? "transparent"
    : "#5c3b1e";
  b.style.cssText = [
    "padding:4px 10px",
    "border-radius:6px",
    `border:${variant === "ghost" ? "1px solid rgba(92,59,30,.4)" : "none"}`,
    `background:${disabled ? "#b8ad9d" : bg}`,
    `color:${variant === "ghost" ? "#3b2412" : "#fff8eb"}`,
    "font-size:12px",
    "font-weight:600",
    `cursor:${disabled ? "not-allowed" : "pointer"}`,
    `opacity:${disabled ? "0.65" : "1"}`,
  ].join(";");
  if (!disabled && typeof onClick === "function") b.addEventListener("click", onClick);
  return b;
}

function callAct(tuTien, actionName, arg, rerender) {
  try { tuTien?.game?.modAction?.(EE_MOD_ID, actionName, arg || {}); } catch (e) { console.error(e); }
  if (typeof rerender === "function") try { rerender(); } catch {}
}

function getRun(tuTien) {
  try { return tuTien?.game?.state?.run || tuTien?.state?.()?.run || null; } catch { return null; }
}

function getMd(run) {
  if (!run) return {};
  if (!run.modData) run.modData = {};
  if (!run.modData[EE_MOD_ID]) run.modData[EE_MOD_ID] = {};
  return run.modData[EE_MOD_ID];
}

function makeCard(borderColor = "rgba(180,140,80,.35)") {
  const c = el("div", "nl-card");
  c.style.cssText = `padding:10px 12px;border-radius:8px;background:rgba(255,250,238,.94);border:1px solid ${borderColor};margin-bottom:8px;font-size:12.5px;line-height:1.5;`;
  return c;
}

// ---------- 1. Ngoại Thần Xâm Lược Theo Mùa ----------

let _showNatalStats = false;
let _showDiHoaStats = false;
let _ntFuseId = "";
function fmtDvBonus(rDef, lv) {
  if (!rDef || !Array.isArray(rDef.values)) return "";
  const idx = Math.max(0, Math.min(rDef.values.length - 1, (Number(lv || 1) - 1)));
  const v = rDef.values[idx];
  return rDef.stat === "liem_tuc" ? `+${v} ${rDef.desc}` : `+${Math.round(v * 100)}% ${rDef.desc}`;
}

export function mountNtSeasonDom(container) {
  const card = makeCard("#4e5d6c");
  card.append(
    el("strong", null, "Ngoại Thần Xâm Lược Mùa (Tạm lưu trữ)"),
    el("div", "nl-muted", "Tính năng này đã được tạm vô hiệu hóa và đưa vào archive_future/nt_season_invasion để thiết kế lại ở bản cập nhật sau.")
  );
  container.append(card);
}

export function mountNatalUpgradeDom(container, tuTien, rerender) {
  const run = getRun(tuTien);
  const content = tuTien?.content;
  if (!run || !run.nhanVat) { container.append(el("div", null, "Chưa vào kiếp.")); return; }
  const nv = run.nhanVat;
  const md = getMd(run);
  const st = ensureNatalUpgradeState(md);
  const cd = getRealCongDuc(md);
  const realm = Number(nv.canhGioi || 0);
  const natal = nv.natal;
  const natalItem = natal?.item ? content?.items?.get(natal.item) : null;
  const unlocked = realm >= NATAL_UNLOCK_REALM;

  const head = makeCard("#9c6d1b");
  head.append(
    el("strong", null, "🗡 Nâng Cấp Bản Mệnh Pháp Bảo (Mở khóa chuyên sâu từ Hóa Thần)"),
    el("div", null, natal
      ? `Pháp bảo: ${natalItem?.ten || natal.item || "Chưa rõ"} · Slot mở rộng: +${st.bonusSlots}/2 · Cộng hưởng: Cấp ${st.resonanceLv}/10 · Công Đức: ${cd.toLocaleString()}`
      : `Bạn chưa tế luyện Bản Mệnh Pháp Bảo gốc của game. · Công Đức: ${cd.toLocaleString()}`)
  );
  const nsToggle = mkBtn(_showNatalStats ? "▼ Ẩn toàn bộ thuộc tính Bản Mệnh" : "▶ Xem toàn bộ thuộc tính Bản Mệnh", () => {
    _showNatalStats = !_showNatalStats;
    rerender();
  }, "ghost");
  nsToggle.style.marginTop = "6px";
  head.append(nsToggle);
  if (_showNatalStats) {
    const box = el("div");
    box.style.cssText = "margin-top:6px;padding:7px 9px;border-radius:6px;background:rgba(156,109,27,.07);border:1px dashed rgba(156,109,27,.35);font-size:11.5px;line-height:1.5;";
    const fDef = NATAL_FORMS.find((f) => f.id === st.form);
    const lines = [
      `• Cộng hưởng Cấp ${st.resonanceLv}/10: Pháp lực +${st.resonanceLv * 4}%, Hộ thể +${st.resonanceLv * 4}%, Khí huyết +${st.resonanceLv * 3}%`,
      `• Slot mở rộng: +${st.bonusSlots}/2`,
      `• Hình Thái: ${fDef ? `${fDef.icon} ${fDef.name} — ${fDef.desc}` : "Chưa chọn (mở từ Hóa Thần)"}`,
    ];
    if (st.form === "pha_quan") lines.push(`• Tầng Phá Quân hiện tại: ${st.killStacks}/60 (+${(st.killStacks * 0.5).toFixed(1)}% Pháp lực & xuyên giáp)`);
    if (st.fusedName) lines.push(`• Dung Hợp Pháp Khí: ${st.fusedName}${st.fusedSkill ? ` · Chiêu: ${st.fusedSkill}` : ""} (hưởng chung cường hóa Bản Mệnh)`);
    box.innerHTML = lines.join("<br>");
    head.append(box);
  }
  if (st.lastLog) {
    const lg = el("div", null, st.lastLog);
    lg.style.cssText = "margin-top:5px;padding:4px 8px;border-radius:5px;background:rgba(156,109,27,.12);color:#4e2e0a;";
    head.append(lg);
  }
  container.append(head);

  // A) Hình Thái / Đạo Quả Chuyên Hóa
  const fCard = makeCard("#7a4a12");
  fCard.append(el("strong", null, `Hình Thái / Đạo Quả Chuyên Hóa ${unlocked ? "" : "(Khóa: cần Hóa Thần)"}`));
  for (const f of NATAL_FORMS) {
    const active = st.form === f.id;
    const row = el("div");
    row.style.cssText = `display:flex;justify-content:space-between;align-items:center;padding:5px 6px;margin-top:4px;border-radius:6px;background:${active ? "rgba(156,109,27,.16)" : "transparent"};border:1px solid ${active ? "#9c6d1b" : "rgba(92,59,30,.15)"};font-size:11.5px;`;
    const info = el("div");
    info.append(el("b", null, `${f.icon} ${f.name}${active && f.id === "pha_quan" ? ` (${st.killStacks}/60 tầng)` : ""}`), el("div", null, f.desc));
    row.append(info, mkBtn(active ? "Đang dùng" : st.form ? "Đổi (1.500 CĐ)" : "Chọn", () => callAct(tuTien, "ee_natal_upgrade", { op: "form", form: f.id }, rerender), active ? "ghost" : "gold", !natal || !unlocked || active || (st.form && cd < 1500)));
    fCard.append(row);
  }
  container.append(fCard);

  // B) Dung Hợp Pháp Khí
  const locked = nv.khoaDo || nv.lockedItems || {};
  const pkCands = Object.entries(nv.tuiDo || {})
    .filter(([id, cnt]) => Number(cnt) > 0 && !locked[id] && id !== natal?.item)
    .map(([id]) => ({ id, it: content?.items?.get(id) }))
    .filter((x) => x.it && x.it.loai === "phap_khi");

  const fuCard = makeCard();
  fuCard.append(
    el("strong", null, "Dung Hợp Pháp Khí (Không dung hợp thuộc tính bộ)"),
    el("div", null, st.fusedName ? `Đã dung hợp: ${st.fusedName}${st.fusedSkill ? ` · Chiêu: ${st.fusedSkill}` : ""} (hưởng chung cộng hưởng Bản Mệnh)` : "Chưa dung hợp pháp khí nào.")
  );
  if (pkCands.length > 0 && unlocked && natal) {
    const fRow = el("div");
    fRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;align-items:center;";
    const sel = document.createElement("select");
    sel.style.cssText = "padding:4px 6px;font-size:12px;border-radius:5px;max-width:260px;";
    if (!_ntFuseId || !pkCands.some((x) => x.id === _ntFuseId)) _ntFuseId = pkCands[0].id;
    for (const { id, it } of pkCands) {
      const o = document.createElement("option");
      o.value = id; o.textContent = `${it.ten} (P${it.pham_cap || 1})`;
      if (id === _ntFuseId) o.selected = true;
      sel.append(o);
    }
    sel.addEventListener("change", () => { _ntFuseId = sel.value; });
    fRow.append(sel, mkBtn("Dung Hợp", () => callAct(tuTien, "ee_natal_upgrade", { op: "fuse", itemId: _ntFuseId }, rerender), "danger"));
    fuCard.append(fRow);
  }
  container.append(fuCard);

  // C) Slot & Cộng hưởng
  const slotCost = st.bonusSlots === 0 ? 4000 : 10000;
  const c2 = makeCard();
  c2.style.cssText += "display:flex;justify-content:space-between;align-items:center;";
  const l2 = el("div");
  l2.append(el("strong", null, `Mở Rộng Đạo Ấn (+1 Slot Phù Văn, +0.15× Lưới) — ${st.bonusSlots}/2`), el("div", null, `Chi phí: ${slotCost.toLocaleString()} Công Đức`));
  c2.append(l2, mkBtn(st.bonusSlots >= 2 ? "Đã tối đa" : "Mở Rộng", () => callAct(tuTien, "ee_natal_upgrade", { op: "slot" }, rerender), "gold", !natal || st.bonusSlots >= 2 || cd < slotCost));
  container.append(c2);

  const resCost = 1500 * (st.resonanceLv + 1);
  const c3 = makeCard();
  c3.style.cssText += "display:flex;justify-content:space-between;align-items:center;";
  const l3 = el("div");
  l3.append(el("strong", null, `Cộng Hưởng Bản Mệnh (Cấp ${st.resonanceLv}/10)`), el("div", null, `Đang cộng: +${st.resonanceLv * 4}% Pháp lực/Hộ thể, +${st.resonanceLv * 3}% Khí huyết · Nâng: ${resCost.toLocaleString()} CĐ`));
  c3.append(l3, mkBtn(st.resonanceLv >= 10 ? "Đã tối đa" : "Nâng Cấp", () => callAct(tuTien, "ee_natal_upgrade", { op: "resonance" }, rerender), "gold", !natal || st.resonanceLv >= 10 || cd < resCost));
  container.append(c3);
}

// ---------- 3. Nâng Cấp Dị Hỏa (Buff mọi Dị Hỏa + Dung Hợp + Dưỡng Linh 6 Nguyên Tố) ----------
let _dhFuseId = "", _dhMatId = "";

export function mountDiHoaDom(container, tuTien, rerender) {
  const run = getRun(tuTien);
  const content = tuTien?.content;
  if (!run || !run.nhanVat) { container.append(el("div", null, "Chưa vào kiếp.")); return; }
  const nv = run.nhanVat;
  const md = getMd(run);
  const st = ensureDiHoaUpgradeState(md);
  const cd = getRealCongDuc(md);
  const fire = nv.fire;
  const fireItem = fire?.id ? content?.items?.get(fire.id) : null;
  const toxin = Number(nv.fireToxin || 0);
  const tier = Math.max(1, Number(fire?.tier || 1));

  const head = makeCard("#c44a1c");
  head.append(
    el("strong", null, "🔥 Nâng Cấp Dị Hỏa (Tự động buff mọi Dị Hỏa gốc & mod)"),
    el("div", null, fire?.refined
      ? `${fireItem?.ten || fire.id} · Bậc ${tier}/8 · Hỏa độc: ${toxin} · Cường hóa: Cấp ${st.powerLv}/${DI_HOA_MAX_POWER_LV} · Công Đức: ${cd.toLocaleString()}`
      : `Bạn chưa luyện hóa Dị Hỏa nào trong thân. · Công Đức: ${cd.toLocaleString()}`)
  );
  const dhToggle = mkBtn(_showDiHoaStats ? "▼ Ẩn toàn bộ thuộc tính Dị Hỏa" : "▶ Xem toàn bộ thuộc tính Dị Hỏa", () => {
    _showDiHoaStats = !_showDiHoaStats;
    rerender();
  }, "ghost");
  dhToggle.style.marginTop = "6px";
  head.append(dhToggle);
  if (_showDiHoaStats) {
    const box = el("div");
    box.style.cssText = "margin-top:6px;padding:7px 9px;border-radius:6px;background:rgba(196,74,28,.07);border:1px dashed rgba(196,74,28,.35);font-size:11.5px;line-height:1.5;";
    const elNames = (st.elements || []).map((id) => DI_HOA_ELEMENTS.find((d) => d.id === id)?.name || id);
    const lines = [
      `• Dị Hỏa chính: ${fire?.refined ? `${fireItem?.ten || fire.id} (Bậc ${tier}/8)` : "Chưa luyện hóa"}`,
      `• Buff nền toàn bộ Dị Hỏa + Cường hóa Cấp ${st.powerLv}/${DI_HOA_MAX_POWER_LV}: Pháp lực +${Math.round((0.03 + tier * 0.015 + st.powerLv * 0.05) * 100)}%, Hộ thể +${Math.round((0.02 + tier * 0.01 + st.powerLv * 0.04) * 100)}%, Khí huyết +${Math.round((0.02 + tier * 0.012) * 100)}%, Tốc độ +${Math.round((0.02 + tier * 0.008) * 100)}%`,
      `• Hỏa độc hiện tại: ${toxin}`,
      `• Dung hợp Dị Hỏa: ${st.fusedName ? `${st.fusedName} (kế thừa chỉ số gốc, bỏ bộ/ẩn)` : "Chưa dung hợp"}`,
      `• Hiệu ứng Dưỡng Linh đã mở (${elNames.length}/6): ${elNames.length ? elNames.join(", ") : "Chưa mở"}`,
    ];
    box.innerHTML = lines.join("<br>");
    head.append(box);
  }
  if (st.lastLog) {
    const lg = el("div", null, st.lastLog);
    lg.style.cssText = "margin-top:5px;padding:4px 8px;border-radius:5px;background:rgba(196,74,28,.1);color:#5c2008;";
    head.append(lg);
  }
  container.append(head);

  // A) Dưỡng Linh: 6 Hiệu Ứng Nguyên Tố
  const mats = findElementMaterialsInBag(nv, content);
  const elCard = makeCard("#b53f16");
  elCard.append(el("strong", null, "Dị Hỏa Dưỡng Linh · Hiệu Ứng Nguyên Tố (Cần 1 Yêu Đan/Dược Liệu Phẩm ≥ 4 + Công Đức)"));
  if (mats.length > 0) {
    if (!_dhMatId || !mats.some((m) => m.id === _dhMatId)) _dhMatId = mats[0].id;
    const mRow = el("div");
    mRow.style.cssText = "margin:4px 0 6px;display:flex;gap:6px;align-items:center;font-size:11.5px;";
    const mSel = document.createElement("select");
    mSel.style.cssText = "padding:3px 6px;font-size:11.5px;border-radius:5px;";
    for (const m of mats) {
      const o = document.createElement("option");
      o.value = m.id; o.textContent = `${m.name} (P${m.grade} · ×${m.count})`;
      if (m.id === _dhMatId) o.selected = true;
      mSel.append(o);
    }
    mSel.addEventListener("change", () => { _dhMatId = mSel.value; });
    mRow.append(el("span", null, "Nguyên liệu nạp:"), mSel);
    elCard.append(mRow);
  } else {
    elCard.append(el("div", null, "⚠️ Không có Yêu Đan / Dược Liệu Phẩm ≥ 4 trong túi."));
  }
  for (const d of DI_HOA_ELEMENTS) {
    const owned = st.elements.includes(d.id);
    const row = el("div");
    row.style.cssText = `display:flex;justify-content:space-between;align-items:center;padding:4px 6px;margin-top:4px;border-radius:6px;background:${owned ? "rgba(47,125,77,.12)" : "transparent"};border:1px solid ${owned ? "#2f7d4d" : "rgba(92,59,30,.15)"};font-size:11.5px;`;
    const info = el("div");
    info.append(el("b", null, `${d.icon} ${d.name} [${d.elem}]`), el("div", null, d.desc));
    row.append(info, mkBtn(owned ? "Đã mở" : `${d.costCd.toLocaleString()} CĐ`, () => callAct(tuTien, "ee_di_hoa_upgrade", { op: "element", elId: d.id, matId: _dhMatId }, rerender), owned ? "ghost" : "gold", !fire?.refined || owned || cd < d.costCd || mats.length === 0));
    elCard.append(row);
  }
  /* hidden legacy Dị Hỏa Dưỡng Linh */
  elCard.style.display="none";container.append(elCard);

  // B) Dung Hợp Dị Hỏa
  const locked = nv.khoaDo || nv.lockedItems || {};
  const dhCands = Object.entries(nv.tuiDo || {})
    .filter(([id, cnt]) => Number(cnt) > 0 && !locked[id] && id !== fire?.id)
    .map(([id]) => ({ id, it: content?.items?.get(id) }))
    .filter((x) => x.it && (x.it.loai === "di_hoa" || x.id.includes("di_hoa")));

  const fuCard = makeCard();
  fuCard.append(
    el("strong", null, "Dung Hợp Dị Hỏa (Kế thừa thuộc tính, bỏ bộ/ẩn)"),
    el("div", null, st.fusedName ? `Đã dung hợp: ${st.fusedName}` : "Chưa dung hợp Dị Hỏa phụ nào.")
  );
  if (dhCands.length > 0 && fire?.refined) {
    const fRow = el("div");
    fRow.style.cssText = "display:flex;gap:6px;margin-top:6px;align-items:center;";
    const sel = document.createElement("select");
    sel.style.cssText = "padding:4px 6px;font-size:12px;border-radius:5px;";
    if (!_dhFuseId || !dhCands.some((x) => x.id === _dhFuseId)) _dhFuseId = dhCands[0].id;
    for (const { id, it } of dhCands) {
      const o = document.createElement("option");
      o.value = id; o.textContent = `${it.ten} (P${it.pham_cap || 1})`;
      if (id === _dhFuseId) o.selected = true;
      sel.append(o);
    }
    sel.addEventListener("change", () => { _dhFuseId = sel.value; });
    fRow.append(sel, mkBtn("Dung Hợp", () => callAct(tuTien, "ee_di_hoa_upgrade", { op: "fuse", itemId: _dhFuseId }, rerender), "danger"));
    fuCard.append(fRow);
  }
  container.append(fuCard);

  // C) Thanh Trừ Hỏa Độc & Cường Hóa
  const c2 = makeCard();
  c2.style.cssText += "display:flex;justify-content:space-between;align-items:center;";
  const l2 = el("div");
  l2.append(el("strong", null, `Thanh Trừ Hỏa Độc (hiện ${toxin})`), el("div", null, "Chi phí: 600 Công Đức"));
  c2.append(l2, mkBtn("Thanh Trừ", () => callAct(tuTien, "ee_di_hoa_upgrade", { op: "cleanse" }, rerender), "gold", !fire?.refined || toxin <= 0 || cd < 600));
  container.append(c2);

  const pCost = 2000 * (st.powerLv + 1);
  const c3 = makeCard();
  c3.style.cssText += "display:flex;justify-content:space-between;align-items:center;";
  const l3 = el("div");
  l3.append(el("strong", null, `Cường Hóa Uy Lực Dị Hỏa (Cấp ${st.powerLv}/${DI_HOA_MAX_POWER_LV})`), el("div", null, `Đang cộng: +${st.powerLv * 5}% Pháp lực, +${st.powerLv * 4}% Hộ thể · Nâng: ${pCost.toLocaleString()} CĐ`));
  c3.append(l3, mkBtn(st.powerLv >= DI_HOA_MAX_POWER_LV ? "Đã tối đa" : "Cường Hóa", () => callAct(tuTien, "ee_di_hoa_upgrade", { op: "power" }, rerender), "danger", !fire?.refined || st.powerLv >= DI_HOA_MAX_POWER_LV || cd < pCost));
  container.append(c3);
}

// ---------- 4. Khắc & Nâng Cấp Đạo Văn ----------
let _dvSelId = "", _dvSelSlot = 0, _dvSelRune = DAO_VAN_POOL[0].id, _dvSelMat = "";

export function mountDaoVanDom(container, tuTien, rerender) {
  const run = getRun(tuTien);
  const content = tuTien?.content;
  if (!run || !run.nhanVat) { container.append(el("div", null, "Chưa vào kiếp.")); return; }
  const nv = run.nhanVat;
  const md = getMd(run);
  const dv = ensureDaoVanState(md);
  const ntTp = md.ntTp || {};
  const cd = getRealCongDuc(md);
  const mats = findRareNtMaterialsInBag(nv, content);

  const ntItems = Object.entries(ntTp)
    .filter(([, tier]) => Number(tier) >= 1)
    .map(([id, tier]) => ({ id, tier: Number(tier), it: content?.items?.get(id) }))
    .filter((x) => x.it);

  const head = makeCard("#6a3d8f");
  head.append(
    el("strong", null, "✨ Khắc & Nâng Cấp Đạo Văn (Bậc 1 → 9)"),
    el("div", null, `Nghịch Thiên B: 1 slot · A: 2 slot · EX: 3 slot · Không khảm trùng loại · Công Đức: ${cd.toLocaleString()}`)
  );
  if (md.daoVanMsg) {
    const lg = el("div", null, md.daoVanMsg);
    lg.style.cssText = "margin-top:5px;padding:4px 8px;border-radius:5px;background:rgba(106,61,143,.1);color:#3d1e57;";
    head.append(lg);
  }
  container.append(head);

  if (ntItems.length === 0) {
    const empty = makeCard();
    empty.append(el("div", null, "Chưa có trang bị Nghịch Thiên B / A / EX. Hãy nâng phẩm ở tab Nâng Phẩm trước."));
    container.append(empty);
    return;
  }

  if (!_dvSelId || !ntItems.some((x) => x.id === _dvSelId)) _dvSelId = ntItems[0].id;
  const activeTier = Number(ntTp[_dvSelId] || 0);
  const slotCap = getDaoVanSlotCap(activeTier);
  if (_dvSelSlot >= slotCap) _dvSelSlot = 0;
  const curRunes = Array.isArray(dv[_dvSelId]) ? dv[_dvSelId] : [];
  const otherRuneIds = new Set(curRunes.map((r, i) => (i !== _dvSelSlot && r ? r.id : null)).filter(Boolean));
  if (otherRuneIds.has(_dvSelRune)) {
    const firstValid = DAO_VAN_POOL.find((d) => !otherRuneIds.has(d.id));
    if (firstValid) _dvSelRune = firstValid.id;
  }

  const gridCard = makeCard();
  gridCard.append(el("strong", null, "Chọn trang bị Nghịch Thiên:"));
  const grid = el("div");
  grid.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:6px;margin-top:6px;";
  for (const { id, tier, it } of ntItems) {
    const b = document.createElement("button");
    b.type = "button";
    b.style.cssText = `padding:4px 8px;border-radius:6px;border:${id === _dvSelId ? "2px solid #6a3d8f" : "1px solid rgba(92,59,30,.25)"};background:${id === _dvSelId ? "rgba(106,61,143,.12)" : "#fff"};cursor:pointer;font-size:11.5px;display:flex;align-items:center;gap:4px;`;
    if (it.anh) {
      const img = document.createElement("img");
      img.src = it.anh;
      img.style.cssText = "width:22px;height:22px;object-fit:contain;border-radius:3px;";
      b.append(img);
    }
    b.append(el("span", null, `${it.ten} [${NT_TIER_LABELS[tier]}]`));
    b.addEventListener("click", () => { _dvSelId = id; _dvSelSlot = 0; rerender(); });
    grid.append(b);
  }
  gridCard.append(grid);
  container.append(gridCard);

  const slotCard = makeCard();
  slotCard.append(el("strong", null, `Slot Đạo Văn (${slotCap} slot mở khóa)`));
  const sRow = el("div");
  sRow.style.cssText = "display:flex;gap:6px;margin:6px 0 8px;flex-wrap:wrap;";
  for (let i = 0; i < slotCap; i++) {
    const r = curRunes[i];
    const rDef = r ? DAO_VAN_POOL.find((d) => d.id === r.id) : null;
    const sb = document.createElement("button");
    sb.type = "button";
    sb.style.cssText = `padding:5px 10px;border-radius:6px;border:${_dvSelSlot === i ? "2px solid #6a3d8f" : "1px solid rgba(92,59,30,.25)"};background:${_dvSelSlot === i ? "rgba(106,61,143,.12)" : "#fff"};cursor:pointer;font-size:11.5px;`;
    sb.textContent = rDef ? `Slot ${i + 1}: ${rDef.icon} ${rDef.name} (Bậc ${r.lv}/${DAO_VAN_MAX_LV}) · ${fmtDvBonus(rDef, r.lv)}` : `Slot ${i + 1}: Trống`;
    sb.addEventListener("click", () => { _dvSelSlot = i; rerender(); });
    sRow.append(sb);
  }
  slotCard.append(sRow);

  const activeRune = curRunes[_dvSelSlot];
  if (activeRune && activeRune.id) {
    const rDef = DAO_VAN_POOL.find((d) => d.id === activeRune.id);
    const curLv = Math.max(1, Number(activeRune.lv || 1));
    const upgBox = el("div");
    upgBox.style.cssText = "padding:8px;border-radius:6px;background:rgba(156,109,27,.08);margin-bottom:8px;border:1px solid rgba(156,109,27,.25);";
    if (curLv >= DAO_VAN_MAX_LV) {
      upgBox.append(el("div", null, `${rDef?.icon || "✨"} ${rDef?.name || activeRune.id} đã đạt bậc tối đa (${DAO_VAN_MAX_LV}/${DAO_VAN_MAX_LV})!`));
    } else {
      const nextLv = curLv + 1;
      const req = getDaoVanUpgradeCost(nextLv);
      upgBox.append(el("div", null, `Nâng ${rDef?.icon || ""} ${rDef?.name || activeRune.id}: Bậc ${curLv} (${fmtDvBonus(rDef, curLv)}) → Bậc ${nextLv} (${fmtDvBonus(rDef, nextLv)}) · Cần ${req.matCount}× nguyên liệu Nghịch Thiên hiếm + ${req.cd.toLocaleString()} CĐ`));
      const uRow = el("div");
      uRow.style.cssText = "display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:5px;";
      if (mats.length > 0) {
        const mSel = document.createElement("select");
        mSel.style.cssText = "padding:4px 6px;font-size:12px;border-radius:5px;";
        if (!_dvSelMat || !mats.some((m) => m.id === _dvSelMat)) _dvSelMat = mats[0].id;
        for (const m of mats) {
          const o = document.createElement("option");
          o.value = m.id; o.textContent = `${m.name} (×${m.count})`;
          if (m.id === _dvSelMat) o.selected = true;
          mSel.append(o);
        }
        mSel.addEventListener("change", () => { _dvSelMat = mSel.value; });
        uRow.append(mSel);
      } else {
        uRow.append(el("span", null, "⚠️ Không có nguyên liệu Nghịch Thiên hiếm."));
      }
      const chosen = mats.find((m) => m.id === _dvSelMat);
      uRow.append(mkBtn(`▲ Nâng Lên Bậc ${nextLv}`, () => callAct(tuTien, "ee_dao_van_engrave", { op: "upgrade", itemId: _dvSelId, slotIdx: _dvSelSlot, matId: _dvSelMat }, rerender), "gold", !(cd >= req.cd && chosen && chosen.count >= req.matCount)));
      upgBox.append(uRow);
    }
    slotCard.append(upgBox);
  }

  const ctrl = el("div");
  ctrl.style.cssText = "display:flex;gap:6px;align-items:center;flex-wrap:wrap;";
  const rGrid = el("div", null);
  rGrid.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:6px;width:100%;margin-bottom:6px;";
  for (const d of DAO_VAN_POOL) {
    const dup = otherRuneIds.has(d.id);
    const isSel = d.id === _dvSelRune;
    const tb = document.createElement("button");
    tb.type = "button";
    tb.disabled = dup;
    tb.title = `${d.name}: ${d.desc}${dup ? " (Đã khảm ở ô khác)" : ""}`;
    tb.style.cssText = `display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 4px;border-radius:7px;font-size:11px;line-height:1.2;text-align:center;cursor:${dup ? "not-allowed" : "pointer"};opacity:${dup ? "0.52" : "1"};border:${isSel ? "2px solid #6a3d8f" : "1px solid rgba(92,59,30,.28)"};background:${isSel ? "rgba(106,61,143,.14)" : "#fbf6ea"};`;
    const ic = el("span", null, dup ? `🔒 ${d.icon}` : d.icon);
    ic.style.fontSize = "16px";
    const nm = el("span", null, d.name);
    nm.style.fontWeight = isSel ? "700" : "600";
    tb.append(ic, nm);
    tb.onclick = () => { if (!dup) { _dvSelRune = d.id; rerender(); } };
    rGrid.append(tb);
  }
  ctrl.append(rGrid, mkBtn(`Khắc Bậc 1 (${DAO_VAN_ENGRAVE_CD} CĐ)`, () => callAct(tuTien, "ee_dao_van_engrave", { op: "engrave", itemId: _dvSelId, slotIdx: _dvSelSlot, runeId: _dvSelRune }, rerender), "primary", cd < DAO_VAN_ENGRAVE_CD || otherRuneIds.has(_dvSelRune)));
  slotCard.append(ctrl);
  container.append(slotCard);
}

// ---------- 5. Lộ Trình Phát Triển (Đồ Giám -> Lộ Trình) ----------
export function mountRoadmapDom(container) {
  const head = makeCard("#2e5c8a");
  head.append(
    el("strong", null, "🗺 Lộ Trình Phát Triển (Đã Lưu Trữ Trong archive_future/)"),
    el("div", null, "3 hệ thống lớn đã được tách riêng khỏi runtime hiện tại để giữ mod gọn nhẹ và sẽ phát triển hoàn chỉnh ở các bản cập nhật sau.")
  );
  container.append(head);
  for (const it of [
    { title: "1. Hồng Hoang Lượng Kiếp (hong_hoang_lk)", color: "#8b2626", points: ["• Đại chiến Vu – Yêu toàn bản đồ theo từng giai đoạn lượng kiếp.", "• Điểm sát kiếp/công đức liên tông môn và 6 Đạo Tràng.", "• Biến cố phong ấn Thiên Địa và cổ bảo Hồng Hoang."] },
    { title: "2. Tháp Chứng Đạo Hồng Hoang (40 Tầng)", color: "#9c6d1b", points: ["• Tách thành tháp độc lập song song Vô Nhai Uyên bằng API tháp gốc.", "• 4 Kỷ Nguyên: 12 Tổ Vu → Yêu Hoàng → Phong Thần → Tây Du.", "• Cơ chế đa thanh máu, biến hóa chiêu thức, không giới hạn đan hồi."] },
    { title: "3. Bí Cảnh Nhiễu Loạn Thời Không", color: "#2e5c8a", points: ["• Chu kỳ 100 năm/lần từ Hóa Thần trở lên, xuất hiện ngẫu nhiên như bí cảnh thật.", "• Triệu hồi boss 4 kỷ nguyên theo cảnh giới.", "• Thưởng mảnh cổ bảo, nguyên liệu Nghịch Thiên hiếm và Công Đức lớn."] },
  ]) {
    const c = makeCard(it.color);
    c.append(el("strong", null, it.title));
    for (const p of it.points) c.append(el("div", null, p));
    container.append(c);
  }
}


export function renderPerfStressPanel(container, tuTien) {
  const card = makeCard("#334155");
  card.append(
    el("strong", null, "🔍 Kiểm Tra Hiệu Năng / Stress Test (Đo Lag)"),
    el("div", null, "Chạy mô phỏng nhanh để đo tốc độ từng hệ thống (dung lượng Save modData, Xâm Lược 50–500 năm, tính chỉ số, quét bản đồ noiChon, quét item, DOM Observer).")
  );
  const out = el("pre", null, "Nhấn nút bên dưới để bắt đầu kiểm tra...");
  out.style.cssText = "margin-top:8px;padding:8px;border-radius:6px;background:rgba(15,23,42,.06);border:1px solid rgba(15,23,42,.15);font-size:11px;line-height:1.45;white-space:pre-wrap;max-height:240px;overflow:auto;";
  const row = el("div");
  row.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;";
  let lastText = "";
  const runMode = (mode) => {
    out.textContent = mode === "heavy" ? "Đang chạy Stress Test nặng..." : "Đang chạy kiểm tra nhanh...";
    setTimeout(() => {
      try {
        const res = typeof globalThis.__tdPerfAudit === "function" ? globalThis.__tdPerfAudit(mode) : null;
        if (!res) { out.textContent = "Chưa khởi tạo bộ đo hiệu năng (__tdPerfAudit)."; return; }
        lastText = res.summaryText;
        out.textContent = res.summaryText;
      } catch (e) {
        out.textContent = "Lỗi khi chạy kiểm tra: " + (e?.message || e);
      }
    }, 30);
  };
  row.append(
    mkBtn("⚡ Kiểm Tra Nhanh (50 năm)", () => runMode("quick"), "primary"),
    mkBtn("🔥 Stress Test Nặng (500 năm)", () => runMode("heavy"), "ghost"),
    mkBtn("📋 Sao Chép Báo Cáo", () => {
      if (!lastText) return;
      try { navigator.clipboard?.writeText?.(lastText); tuTien?.ui?.toast?.("Đã sao chép báo cáo lag!"); } catch {}
    }, "ghost")
  );
  card.append(row, out);
  container.append(card);
}


let _auxSubTab = "tools";
let _selectedCaveId = "";
let _selToolKey = "luyen_dan";
let _selFormKey = "tu_linh";
let _selDhElemKey = "hoa";

function mkExpBar(cur, max, color = "#b45309") {
  const wrap = el("div");
  wrap.style.cssText = "width:100%;height:7px;background:rgba(15,23,42,.12);border-radius:4px;overflow:hidden;margin:4px 0;";
  const fill = el("div");
  const pct = max > 0 ? Math.min(100, Math.round((cur / max) * 100)) : 100;
  fill.style.cssText = `width:${pct}%;height:100%;background:${color};transition:width .2s;`;
  wrap.append(fill);
  return wrap;
}

function mkIconTile(icon, badge, active, onClick, title = "") {
  const b = document.createElement("button");
  b.type = "button";
  if (title) b.title = title;
  b.style.cssText = `position:relative;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:54px;height:54px;border-radius:8px;border:2px solid ${active ? "#9b1c1c" : "rgba(15,23,42,.18)"};background:${active ? "rgba(155,28,28,.12)" : "rgba(255,255,255,.7)"};cursor:pointer;padding:2px;font-size:22px;line-height:1;`;
  const ic = document.createElement("span");
  ic.textContent = icon;
  b.append(ic);
  if (badge !== "" && badge !== null && badge !== undefined) {
    const bd = document.createElement("span");
    bd.textContent = badge;
    bd.style.cssText = "font-size:10px;font-weight:700;color:#4a200d;margin-top:2px;line-height:1;";
    b.append(bd);
  }
  b.addEventListener("click", onClick);
  return b;
}

function renderItemFullDetailBox(container, it, fallbackName, fallbackId, extraTitle = "") {
  const box = el("div", "nl-card accent");
  box.style.marginTop = "6px";
  box.append(el("strong", null, `${extraTitle}${it?.ten || fallbackName || fallbackId}`));
  if (!it) {
    container.append(box);
    return;
  }
  const metaParts = [];
  if (it.loai) metaParts.push(it.loai);
  if (it.pham) metaParts.push(`Phẩm ${it.pham}`);
  if (Array.isArray(it.he) && it.he.length) metaParts.push(`Hệ: ${it.he.join(", ")}`);
  else if (typeof it.he === "string" && it.he) metaParts.push(`Hệ: ${it.he}`);
  if (metaParts.length) box.append(el("div", "nl-muted", metaParts.join(" · ")));

  // Uy lực / Phí / Hồi / Chiêu thức (chuẩn trang bị gốc)
  const ch = it.chieu;
  if (ch) {
    if (ch.ten) box.append(el("div", null, `⚔️ Chiêu: ${ch.ten}`));
    const stats = [];
    if (ch.uy ?? it.uy_luc) stats.push(`Uy lực: ${ch.uy ?? it.uy_luc}`);
    if (ch.phi ?? it.linh_luc) stats.push(`Phí: ${ch.phi ?? it.linh_luc} linh lực`);
    if (ch.hoi ?? it.hoi_chieu) stats.push(`Hồi: ${ch.hoi ?? it.hoi_chieu} lượt`);
    if (stats.length) box.append(el("div", "nl-muted", stats.join(" · ")));
    if (ch.mo_ta) box.append(el("div", "nl-muted", ch.mo_ta));
  } else {
    const stats = [];
    if (it.uy_luc) stats.push(`Uy lực: ${it.uy_luc}`);
    if (it.linh_luc) stats.push(`Phí: ${it.linh_luc} linh lực`);
    if (it.hoi_chieu) stats.push(`Hồi: ${it.hoi_chieu} lượt`);
    if (stats.length) box.append(el("div", "nl-muted", stats.join(" · ")));
  }

  // Luyện chế & hiệu ứng Dị Hỏa
  if (it.luyen_che || it.diem_lua || it.di_hoa?.diem_lua) {
    const dl = it.di_hoa?.diem_lua ?? it.diem_lua ?? it.luyen_che;
    box.append(el("div", "nl-muted", `🔥 Luyện chế: +${dl} điểm lửa`));
  }
  if (it.di_hoa?.uy || it.hieu_ung_rieng || it.hieu_ung) {
    const list = Array.isArray(it.hieu_ung_rieng) ? it.hieu_ung_rieng : (Array.isArray(it.hieu_ung) ? it.hieu_ung : [it.hieu_ung_rieng || it.hieu_ung].filter(Boolean));
    for (const ef of list) {
      if (typeof ef === "string") box.append(el("div", "nl-muted", `• ${ef}`));
      else if (ef?.mo_ta) box.append(el("div", "nl-muted", `• ${ef.mo_ta}`));
      else if (ef?.ten) box.append(el("div", "nl-muted", `• ${ef.ten}`));
    }
  }
  if (it.chi_so && typeof it.chi_so === "object") {
    const cs = Object.entries(it.chi_so).filter(([, v]) => Number(v) !== 0).map(([k, v]) => `${k}: +${v}`).join(" · ");
    if (cs) box.append(el("div", "nl-muted", `Chỉ số: ${cs}`));
  }
  if (it.mo_ta) {
    const md = el("div", "nl-muted", it.mo_ta);
    md.style.fontStyle = "italic";
    box.append(md);
  }
  container.append(box);
}

export function mountAuxGearDom(container, tuTien, rerender) {
  const run = (() => {
    try { return tuTien?.state?.()?.run || tuTien?.game?.state?.run || null; } catch { return null; }
  })();
  if (!run) {
    container.append(el("div", "nl-card", "Chưa vào lượt chơi."));
    return;
  }
  const a = ensureAuxState(run);
  syncFusedStorageSlots(tuTien, run);
  const nv = run.nhanVat || {};
  const cd = getModCongDuc(run);
  const ls = Number(nv.linhThach || 0);
  const fb = computeActiveFormationBonuses(tuTien, run);

  const head = el("div", "nl-card accent");
  head.append(
    el("strong", null, "🧰 Nâng Cấp Phụ Trợ & Trận Pháp"),
    el("div", "nl-muted", `Linh Thạch: ${Math.floor(ls).toLocaleString()} · Công Đức: ${Math.floor(cd).toLocaleString()} · Trận kích hoạt: ${fb.activeList.length}`)
  );
  const tabs = el("div");
  tabs.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;";
  for (const [k, label] of [["tools", "Dụng Cụ Nghề"], ["storage", "Trữ Vật & Kho"], ["vehicle", "Phương Tiện"], ["form", "Trận Bàn (Buff)"]]) {
    tabs.append(mkBtn(label, () => { _auxSubTab = k; rerender(); }, _auxSubTab === k ? "primary" : "ghost"));
  }
  head.append(tabs);
  container.append(head);

  const toast = (res) => {
    try { tuTien?.ui?.toast?.(res.msg || (res.ok ? "Thành công!" : "Thất bại!")); } catch {}
    if (res?.ok) rerender();
  };

  if (_auxSubTab === "tools") {
    const gCard = el("div", "nl-card");
    const grid = el("div");
    grid.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;";
    for (const t of TOOL_SLOTS) {
      const lv = a.tools[t.key] || 0;
      grid.append(mkIconTile(t.icon, `Lv${lv}`, _selToolKey === t.key, () => { _selToolKey = t.key; rerender(); }, t.name));
    }
    gCard.append(grid);
    const t = TOOL_SLOTS.find(x => x.key === _selToolKey) || TOOL_SLOTS[0];
    const lv = a.tools[t.key] || 0;
    const exp = a.toolExp[t.key] || 0;
    const need = (lv + 1) * 80;
    gCard.append(
      el("strong", null, `${t.icon} ${t.name} · Lv ${lv}/9`),
      el("div", "nl-muted", `${t.desc} · Hiện tại: +${lv * t.perLvPct}% · Chỉ tốn Linh Thạch`)
    );
    if (lv < 9) {
      gCard.append(mkExpBar(exp, need), el("div", "nl-muted", `EXP: ${exp}/${need}`));
      const fodders = listToolFodderItems(tuTien, run, t.key);
      if (!fodders.length) {
        gCard.append(el("div", "nl-muted", "Chưa có dụng cụ cùng loại dư trong túi để tế luyện."));
      } else {
        const row = el("div");
        row.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;";
        for (const f of fodders.slice(0, 8)) {
          row.append(mkBtn(`Tế ${f.item.ten || f.id} (×${f.count} · +${f.exp} EXP · ${f.lsCost.toLocaleString()} LT)`, () => toast(feedToolItem(tuTien, t.key, f.id)), "primary"));
        }
        gCard.append(row);
      }
    } else {
      gCard.append(el("div", "nl-muted", "✅ Đã đạt cấp tối đa."));
    }
    container.append(gCard);
  } else if (_auxSubTab === "storage") {
    const s = a.storage;
    const cFuse = el("div", "nl-card");
    cFuse.append(
      el("strong", null, `🎒 Dung Hợp Trữ Vật · Đã dung hợp: ${s.fusedIds.length} món (+${s.appliedSlots || 0} ô cộng thêm vào túi)`),
      el("div", "nl-muted", "Cộng thẳng số ô túi của trữ vật khác vào ô túi đồ (oTuiThem). Mỗi loại chỉ dung hợp 1 lần.")
    );
    if (s.fusedIds.length > 0) {
      const fRow = el("div");
      fRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin:6px 0;";
      for (const fid of s.fusedIds) {
        const it = tuTien?.content?.items?.get?.(fid);
        fRow.append(mkIconTile("📦", "Đã", false, () => {}, it?.ten || fid));
      }
      cFuse.append(fRow);
    }
    const fusables = listFusableStorageItems(tuTien, run);
    if (!fusables.length) {
      cFuse.append(el("div", "nl-muted", "Không có trữ vật dư trong túi để dung hợp."));
    } else {
      const row = el("div");
      row.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;";
      for (const f of fusables) {
        const lsCost = Math.max(1, Number(f.item.pham || 1)) * 5000;
        if (f.alreadyFused) {
          const b = mkBtn(`✓ ${f.item.ten || f.id} (Đã dung hợp)`, () => {}, "ghost");
          b.disabled = true;
          row.append(b);
        } else {
          row.append(mkBtn(`📦 Dung hợp ${f.item.ten || f.id} (+${f.bonusSlots} ô · ${lsCost.toLocaleString()} LT)`, () => toast(fuseStorageItem(tuTien, f.id)), "primary"));
        }
      }
      cFuse.append(row);
    }
    container.append(cFuse);

    const cStash = el("div", "nl-card");
    const caves = getPlayerCavesForStash(run);
    cStash.append(el("strong", null, "🏯 Mở Nhanh Kho Đồ Động Phủ (Từ Xa)"));
    if (!caves.length) {
      cStash.append(el("div", "nl-muted", "Bạn chưa sở hữu động phủ nào."));
    } else {
      if (!_selectedCaveId || !caves.some(c => c.locId === _selectedCaveId)) _selectedCaveId = caves[0].locId;
      const pickRow = el("div");
      pickRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin:6px 0;";
      for (const c of caves) {
        pickRow.append(mkBtn(`${c.name} (${c.itemCount} loại)`, () => { _selectedCaveId = c.locId; rerender(); }, c.locId === _selectedCaveId ? "primary" : "ghost"));
      }
      cStash.append(pickRow);
      const curCave = caves.find(c => c.locId === _selectedCaveId);
      const kho = curCave?.kho || curCave?.noi?.dongPhu?.kho || curCave?.noi?.kho || {};
      const entries = Object.entries(kho).filter(([, v]) => Number(v) > 0);
      if (!entries.length) {
        cStash.append(el("div", "nl-muted", `Kho ${curCave?.name || ""} đang trống.`));
      } else {
        const listDiv = el("div");
        listDiv.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;max-height:160px;overflow:auto;";
        for (const [id, qty] of entries.slice(0, 24)) {
          const it = tuTien?.content?.items?.get?.(id);
          listDiv.append(mkBtn(`Lấy ${it?.ten || id} (×${qty})`, () => toast(transferItemRemoteCave(tuTien, curCave.locId, id, false)), "ghost"));
        }
        cStash.append(listDiv);
      }
    }
    container.append(cStash);

    const cLock = el("div", "nl-card");
    const costLock = Math.round(6000 * Math.pow(1.6, s.lockLv));
    cLock.append(
      el("strong", null, `🔒 Khóa Bảo Toàn · Lv ${s.lockLv}/6`),
      el("div", "nl-muted", `Giảm tỉ lệ mất đồ / bị trộm ở động phủ: -${Math.min(80, s.lockLv * 12)}% (chỉ tốn Linh Thạch).`)
    );
    if (s.lockLv < 6) {
      const b = mkBtn(`Nâng Khóa Lv ${s.lockLv + 1} (${costLock.toLocaleString()} LT)`, () => toast(upgradeStorageLock(tuTien)), "primary");
      b.style.marginTop = "6px";
      cLock.append(b);
    }
    container.append(cLock);
  } else if (_auxSubTab === "vehicle") {
    const v = a.vehicle;
    const need = (v.lv + 1) * 90;
    const spdPct = getVehicleSpeedPct(v.lv);
    const card = el("div", "nl-card");
    card.append(
      el("strong", null, `🚀 Phương Tiện · Lv ${v.lv}/9`),
      el("div", "nl-muted", `Tăng nhẹ thân pháp / tốc độ đi lại: +${spdPct}% (tối đa +27% ở Lv 9) · Nâng EXP bằng phôi phương tiện (chỉ tốn Linh Thạch).`)
    );
    if (v.lv < 9) {
      card.append(mkExpBar(v.exp, need, "#0284c7"), el("div", "nl-muted", `EXP: ${v.exp}/${need}`));
      const fodders = listVehicleFodderItems(tuTien, run);
      if (!fodders.length) {
        card.append(el("div", "nl-muted", "Chưa có phương tiện dư trong túi để dung luyện."));
      } else {
        const row = el("div");
        row.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;";
        for (const f of fodders.slice(0, 6)) {
          row.append(mkBtn(`Dùng ${f.item.ten || f.id} (×${f.count} · +${f.exp} EXP · ${f.lsCost.toLocaleString()} LT)`, () => toast(feedVehicleItem(tuTien, f.id)), "primary"));
        }
        card.append(row);
      }
    }
    container.append(card);

    const aw = el("div", "nl-card");
    aw.append(
      el("strong", null, "✨ Thức Tỉnh Đặc Tính Phương Tiện"),
      el("div", "nl-muted", `Công Đức hiện có: ${Math.floor(cd).toLocaleString()} CĐ`)
    );
    for (const key of ["awakeFly", "awakeSea"]) {
      const info = VEHICLE_AWAKE_COSTS[key];
      const sub = el("div", "nl-card");
      sub.style.margin = "6px 0 0";
      sub.append(
        el("strong", null, `${v[key] ? "✅ " : "🔒 "}${info.name}`),
        el("div", "nl-muted", info.desc)
      );
      if (!v[key]) {
        const b = mkBtn(`Thức tỉnh ${info.name} (${info.ls.toLocaleString()} LT · ${info.cd.toLocaleString()} CĐ)`, () => toast(awakeVehicleTrait(tuTien, key)), "primary");
        b.style.marginTop = "6px";
        sub.append(b);
      }
      aw.append(sub);
    }
    container.append(aw);
  } else {
    if (fb.activeList.length > 0) {
      const act = el("div", "nl-card accent");
      act.append(
        el("strong", null, "⚡ Buff Trận Pháp Đang Kích Hoạt"),
        el("div", "nl-muted", fb.activeList.map(x => `${x.icon} ${x.name} (Lv ${x.lv}): +${x.val}%`).join(" · "))
      );
      container.append(act);
    }
    const toolPct = (a.tools.tran_phap || 0) * 7;
    if (toolPct > 0) container.append(el("div", "nl-muted", `🖌️ Trận Bút đang khuếch đại toàn bộ buff trận pháp +${toolPct}%.`));
    const gCard = el("div", "nl-card");
    const grid = el("div");
    grid.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;";
    for (const f of FORMATION_BUFFS) {
      const lv = a.formations[f.key] || 0;
      const isAct = fb.activeList.some(x => x.key === f.key);
      grid.append(mkIconTile(f.icon, `Lv${lv}${isAct ? "★" : ""}`, _selFormKey === f.key, () => { _selFormKey = f.key; rerender(); }, f.name));
    }
    gCard.append(grid);
    const f = FORMATION_BUFFS.find(x => x.key === _selFormKey) || FORMATION_BUFFS[0];
    const lv = a.formations[f.key] || 0;
    const exp = a.formationExp[f.key] || 0;
    const need = (lv + 1) * 100;
    const curPct = Math.round((f.basePct + lv * f.perLvPct) * (1 + toolPct / 100) * 10) / 10;
    const isAct = fb.activeList.some(x => x.key === f.key);
    gCard.append(
      el("strong", null, `${f.icon} Trận ${f.name} · Lv ${lv}/5 ${isAct ? "[ĐANG KÍCH HOẠT]" : ""}`),
      el("div", "nl-muted", `${f.baseDesc} · Hiệu lực: +${curPct}% · Chỉ tốn Linh Thạch`)
    );
    if (lv < 5) {
      gCard.append(mkExpBar(exp, need, f.color || "#6366f1"), el("div", "nl-muted", `EXP: ${exp}/${need}`));
      const fodders = listFormationFodderItems(tuTien, run, f.key);
      if (fodders.length) {
        const row = el("div");
        row.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;";
        for (const itf of fodders.slice(0, 6)) {
          row.append(mkBtn(`Tế ${itf.item.ten || itf.id} (+${itf.exp} EXP · ${itf.lsCost.toLocaleString()} LT)`, () => toast(feedFormationItem(tuTien, f.key, itf.id)), "primary"));
        }
        gCard.append(row);
      } else {
        gCard.append(el("div", "nl-muted", "Chưa có trận bàn cùng loại trong túi để tế luyện."));
      }
    }
    container.append(gCard);
  }
}

export function mountBalanceModeDom(container, tuTien, rerender) {
  const run = (() => {
    try { return tuTien?.state?.()?.run || tuTien?.game?.state?.run || null; } catch { return null; }
  })();
  if (!run) {
    container.append(el("div", "nl-card", "Chưa vào lượt chơi."));
    return;
  }
  const curMode = getBalanceMode(run);
  const power = calcPlayerModPower(run);
  const card = el("div", "nl-card accent");
  card.append(
    el("strong", null, "⚖️ Cân Bằng Độ Khó (3 Mức)"),
    el("div", "nl-muted", `Điểm lực Mod hiện tại của bạn: ${power} · Tương khắc hệ với Ngoại Thần & Tamamo no Mae luôn bị vô hiệu (×1.0).`)
  );
  const row = el("div");
  row.style.cssText = "display:flex;flex-direction:column;gap:6px;margin-top:8px;";
  for (const m of BALANCE_MODES) {
    const active = m.key === curMode;
    const item = el("div", "nl-card" + (active ? " accent" : ""));
    item.style.margin = "0";
    item.append(
      el("strong", null, `${active ? "✅ " : ""}${m.name} [${m.tag}]`),
      el("div", "nl-muted", m.desc)
    );
    if (!active) {
      const b = mkBtn("Chọn mức này", () => {
        const res = setBalanceMode(tuTien, m.key);
        try { tuTien?.ui?.toast?.(res.msg); } catch {}
        rerender();
      }, "primary");
      b.style.marginTop = "6px";
      item.append(b);
    }
    row.append(item);
  }
  card.append(row);
  container.append(card);
}

export function mountHoaHinhNativeDom(container, tuTien, rerender) {
  const run = (() => {
    try { return tuTien?.state?.()?.run || tuTien?.game?.state?.run || null; } catch { return null; }
  })();
  if (!run) return;
  syncLegacyHoaHinh(run);
  const nv = run.nhanVat || {};
  const pets = Array.isArray(nv.nguLinh) ? nv.nguLinh : (Array.isArray(nv.familiars) ? nv.familiars : (Array.isArray(nv.linhThu) ? nv.linhThu : []));
  const danHave = getPlayerHoaHinhDan(run);

  const card = el("div", "nl-card accent");
  card.append(
    el("strong", null, "🦊 Hóa Hình Gốc (Đồng Bộ Tiên Đạo 3 Bậc)"),
    el("div", "nl-muted", `Hóa Hình Đan trong túi: ${danHave} · Khi có Hóa Hình Đan, tự động bỏ qua toàn bộ điều kiện của game gốc để hóa hình ngay (mở chân dung, mang đan phù & +1 khiếu chiêu).`)
  );
  if (!pets.length) {
    card.append(el("div", "nl-muted", "Hiện chưa có Ngự Linh nào trong đội."));
  } else {
    for (const p of pets) {
      if (!p) continue;
      const curTier = p.transformed ? Math.max(1, Number(p.tdtnHhTier || 1)) : 0;
      const realm = Number(p.realm ?? p.canhGioi ?? 0);
      const row = el("div", "nl-card");
      row.style.margin = "6px 0 0";
      const label = curTier > 0 ? `${HOA_HINH_TIERS[curTier - 1].name} (Bậc ${curTier}/3)` : "Chưa Hóa Hình";
      row.append(
        el("strong", null, `${(() => { try { if (p.name && !String(p.name).startsWith("enemy.")) return String(p.name); if (p.ten && !String(p.ten).startsWith("enemy.")) return String(p.ten); const fn = tuTien?.core?.["familiar/familiar"]?.familiarName; if (typeof fn === "function" && tuTien?.content) { const n = fn(tuTien.content, p); if (n && !String(n).startsWith("enemy.")) return String(n); } const en = tuTien?.content?.enemies?.get?.(p.template); if (en?.ten) return String(en.ten); } catch {} return String(p.template || p.id || "Vô Danh").replace(/^enemy\./, "").replace(/_/g, " "); })()} · CG ${realm} · ${label}`),
        el("div", "nl-muted", curTier > 0 ? `Bonus: +${HOA_HINH_TIERS[curTier - 1].famBonus}% Ngự Linh / +${HOA_HINH_TIERS[curTier - 1].ownerBonus}% Chủ Nhân · Cờ gốc: transformed = true` : "Dùng 1 Hóa Hình Đan để hóa hình ngay.")
      );
      if (curTier < 3) {
        const nxt = HOA_HINH_TIERS[curTier];
        const b = mkBtn(`Nâng ${nxt.name} (${nxt.dan} Đan · ${nxt.lt.toLocaleString()} LT)`, () => {
          const res = promotePetHoaHinhTier(tuTien, p.id);
          try { tuTien?.ui?.toast?.(res.msg); } catch {}
          if (res.ok) rerender();
        }, "primary");
        b.style.marginTop = "6px";
        row.append(b);
      }
      card.append(row);
    }
  }
  container.append(card);
}

export function mountDiHoaElemExpDom(container, tuTien, rerender) {
  const run = (() => {
    try { return tuTien?.state?.()?.run || tuTien?.game?.state?.run || null; } catch { return null; }
  })();
  if (!run?.nhanVat) return;
  const md = run.modData?.thien_dao_thanh_nhan || {};
  const expMap = ensureDiHoaElemExp(md);
  const nv = run.nhanVat;

  const dhCard = el("div", "nl-card accent");
  dhCard.append(el("strong", null, "🔥 Dị Hỏa Phụ Đã Dung Hợp & Hiệu Ứng Nguyên Tố (Icon)"));
  const fused = md.diHoaUpgrade;
  if (fused?.fusedId) {
    const it = tuTien?.content?.items?.get?.(fused.fusedId);
    renderItemFullDetailBox(dhCard, it, fused.fusedName, fused.fusedId, "🔥 Dị Hỏa phụ: ");
  } else {
    dhCard.append(el("div", "nl-muted", "Chưa dung hợp Dị Hỏa phụ."));
  }

  const fires = Object.entries(nv.tuiDo || {}).filter(([id, cnt]) => {
    if (!cnt || cnt <= 0) return false;
    const it = tuTien?.content?.items?.get?.(id);
    if (!it || it.loai !== "di_hoa") return false;
    if (nv.fire?.id === id && cnt <= 1) return false;
    return true;
  });
  if (fires.length) {
    const fRow = el("div");
    fRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin:6px 0;";
    for (const [id, cnt] of fires.slice(0, 8)) {
      const it = tuTien?.content?.items?.get?.(id);
      fRow.append(mkBtn(`Thôn phệ ${it?.ten || id} (×${cnt})`, () => {
        const res = feedDiHoaElementExp(tuTien, id);
        try { tuTien?.ui?.toast?.(res.msg); } catch {}
        if (res.ok) rerender();
      }, "primary"));
    }
    dhCard.append(fRow);
  }

  // Icon grid for all 12 elements
  const grid = el("div");
  grid.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin:8px 0;";
  for (const def of DI_HOA_ELEM_DEFS) {
    const cur = expMap[def.key] || { lv: 0, exp: 0 };
    grid.append(mkIconTile(def.icon, `Lv${cur.lv}`, _selDhElemKey === def.key, () => { _selDhElemKey = def.key; rerender(); }, `${def.name} · ${def.effectTitle}`));
  }
  dhCard.append(grid);

  const sel = DI_HOA_ELEM_DEFS.find(d => d.key === _selDhElemKey) || DI_HOA_ELEM_DEFS[0];
  const sc = expMap[sel.key] || { lv: 0, exp: 0 };
  const need = (sc.lv + 1) * 100;
  const sub = el("div", "nl-card");
  sub.style.margin = "4px 0 0";
  sub.append(
    el("strong", null, `${sel.icon} ${sel.name} · ${sel.effectTitle} (Lv ${sc.lv}/5)`),
    el("div", "nl-muted", `${sel.effectDesc} · EXP: ${sc.exp}/${need}`),
    mkExpBar(sc.exp, need, "#c2410c")
  );
  dhCard.append(sub);
  container.append(dhCard);
}

export function mountNatalFusedInfoDom(container, tuTien) {
  const run = (() => {
    try { return tuTien?.state?.()?.run || tuTien?.game?.state?.run || null; } catch { return null; }
  })();
  const st = run?.modData?.thien_dao_thanh_nhan?.natalUpgrade;
  if (!st?.fusedId) return;
  const it = tuTien?.content?.items?.get?.(st.fusedId);
  renderItemFullDetailBox(container, it, st.fusedName, st.fusedId, "⚔️ Pháp Khí Đã Dung Hợp: ");
}


let _selCdPathKey = "truong_sinh";

export function mountChungDaoPathsDom(container, tuTien, rerender) {
  const run = (() => {
    try { return tuTien?.state?.()?.run || tuTien?.game?.state?.run || null; } catch { return null; }
  })();
  if (!run?.nhanVat) return;
  const cd = ensureChungDaoState(run);
  const doneCount = Object.values(cd.thanhKiepDone || {}).filter(Boolean).length;
  const curRealm = Number(run.nhanVat.canhGioi || 0);
  const nextRealm = curRealm + 1;

  const pPct = cd.primary ? computePathProgress(run, cd.primary).pct : 0;
  const sPct = cd.secondary ? computePathProgress(run, cd.secondary).pct : 0;
  const tPct = cd.tertiary ? computePathProgress(run, cd.tertiary).pct : 0;
  const pName = cd.primary ? (CHUNG_DAO_PATHS.find(x => x.key === cd.primary)?.name || cd.primary) : "Chưa chọn";
  const sName = cd.secondary ? (CHUNG_DAO_PATHS.find(x => x.key === cd.secondary)?.name || cd.secondary) : "Chưa chọn";
  const tName = cd.tertiary ? (CHUNG_DAO_PATHS.find(x => x.key === cd.tertiary)?.name || cd.tertiary) : "Chưa chọn";

  const card = el("div", "nl-card accent");
  card.append(
    el("strong", null, `☯️ 6 Con Đường Chứng Đạo Mới (Hóa Thần → Nhân Tiên → Địa Tiên → Thánh Nhân)`),
    el("div", "nl-muted", `Chính: ${pName} (${pPct}%) · Phụ: ${sName} (${sPct}%) · Nhánh 3: ${tName} (${tPct}%)`),
    el("div", "nl-muted", `Mốc đột phá: Kim Tiên (Chính ≥ 80%, Phụ ≥ 50%, không cần Ngộ Đạo) · Thánh Nhân (Chính & Phụ 100%) · Thiên Đạo Thánh Nhân (3 nhánh 100%).`),
    el("div", "nl-muted", `Đã vượt Thánh Kiếp: ${doneCount}/3${cd.vanDaoUnlocked ? " · 🌟 ĐÃ MỞ VẠN ĐẠO QUY NGUYÊN!" : " (vượt 3 đường mở Vạn Đạo Quy Nguyên)"}`)
  );

  if (NGO_DAO_TARGET_REALMS.has(nextRealm)) {
    const rName = REALM_NAMES[nextRealm] || `bậc ${nextRealm}`;
    const unlocked = !!cd.ngoDaoRealms?.[nextRealm];
    card.append(el("div", "nl-muted", `Ngộ Đạo cửa ${rName}: ${unlocked ? "✅ Đã ngộ đạo, có thể xung kích đột phá!" : "⏳ Chưa ngộ đạo (tiếp tục bế quan ở Viên Mãn để lĩnh ngộ)."}`));
  } else if (nextRealm === 12) {
    card.append(el("div", "nl-muted", `Cửa Kim Tiên: không cần Ngộ Đạo (yêu cầu Chính ≥ 80% và Phụ ≥ 50%).`));
  }

  const grid = el("div");
  grid.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin:8px 0;";
  for (const p of CHUNG_DAO_PATHS) {
    const isP = cd.primary === p.key;
    const isS = cd.secondary === p.key;
    const isT = cd.tertiary === p.key;
    const badge = isP ? "CHÍNH" : (isS ? "PHỤ" : (isT ? "NHÁNH 3" : (cd.thanhKiepDone[p.key] ? "✓" : "")));
    grid.append(mkIconTile(p.icon, badge, _selCdPathKey === p.key, () => { _selCdPathKey = p.key; rerender(); }, p.name));
  }
  card.append(grid);

  const sel = CHUNG_DAO_PATHS.find(x => x.key === _selCdPathKey) || CHUNG_DAO_PATHS[0];
  const prog = computePathProgress(run, sel.key);
  const sub = el("div", "nl-card");
  sub.style.margin = "4px 0 0";
  sub.append(
    el("strong", null, `${sel.icon} ${sel.name} [${sel.pillar}]`),
    el("div", "nl-muted", `Giai đoạn: ${prog.stage} · Đạo Nghiệp: ${prog.pct}% (${prog.details})`),
    mkExpBar(prog.pct, 100, sel.color),
    el("div", "nl-muted", `Điều kiện: ${sel.reqDesc}`),
    el("div", "nl-muted", `Hiệu lực: ${sel.bonusDesc}`),
    el("div", "nl-muted", `Đánh đổi: ${sel.tradeoffDesc}`)
  );
  const btnRow = el("div");
  btnRow.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;";
  const toast = (res) => {
    try { tuTien?.ui?.toast?.(res.msg); } catch {}
    if (res.ok) rerender();
  };
  btnRow.append(
    mkBtn(cd.primary === sel.key ? "✓ Đang là Đường Chính" : "Chọn Đường Chính (Hóa Thần+)", () => toast(selectChungDaoPath(tuTien, sel.key, "primary")), cd.primary === sel.key ? "ghost" : "primary"),
    mkBtn(cd.secondary === sel.key ? "✓ Đang là Đường Phụ" : "Chọn Đường Phụ (Địa Tiên+)", () => toast(selectChungDaoPath(tuTien, sel.key, "secondary")), "ghost"),
    mkBtn(cd.tertiary === sel.key ? "✓ Đang là Nhánh 3" : "Chọn Nhánh 3 (Kim Tiên+)", () => toast(selectChungDaoPath(tuTien, sel.key, "tertiary")), "ghost"),
    mkBtn(cd.thanhKiepDone[sel.key] ? `✓ Đã qua ${sel.thanhKiepName}` : `⚡ Thánh Kiếp: ${sel.thanhKiepName}`, () => toast(triggerThanhKiepTrial(tuTien, sel.key)), cd.thanhKiepDone[sel.key] ? "ghost" : "primary")
  );
  sub.append(btnRow);
  card.append(sub);
  container.append(card);
}


export function mountChangelogDom(container) {
  const head = el("div", "nl-card accent");
  head.append(
    el("strong", null, "📝 Change Log · Thiên Đạo Thánh Nhân v1.2.11"),
    el("div", "nl-muted", "Các phiên bản tự động thu gọn để tải nhanh — nhấn vào từng phiên bản để mở rộng nội dung chi tiết.")
  );
  const updRow = el("div", null);
  updRow.style.cssText = "display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px;";
  const updStatus = el("span", "nl-muted", "Phiên bản hiện tại: v1.2.11");
  const updBtn = document.createElement("button");
  updBtn.type = "button";
  updBtn.className = "nl-btn primary";
  updBtn.textContent = "🔄 Kiểm tra cập nhật";
  updBtn.onclick = async () => {
    updBtn.disabled = true;
    updStatus.textContent = "Đang kiểm tra từ GitHub...";
    try {
      const updater = globalThis.__TDTN_UPDATER;
      let res = null;
      if (updater && typeof updater.checkForUpdate === "function") {
        res = await updater.checkForUpdate();
      } else {
        const resp = await fetch(`https://raw.githubusercontent.com/mikokonmod/vkttmod/main/update.json?t=${Date.now()}`, { cache: "no-store" });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        const remVer = String(data?.version || "").trim();
        const cmp = (a, b) => {
          const pa = a.split(".").map(Number), pb = b.split(".").map(Number);
          for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
            const d = (pa[i] || 0) - (pb[i] || 0);
            if (d !== 0) return d;
          }
          return 0;
        };
        res = { currentVersion: "1.2.7", remote: data, hasUpdate: !!(remVer && cmp(remVer, "1.2.7") > 0), canInGame: false, manualOnly: true, changedFiles: [] };
      }

      if (res.hasUpdate) {
        const data = res.remote;
        const remVer = String(data?.version || "").trim();
        const isManual = Boolean(res.manualOnly || data?.manualOnly === true || !data?.files || typeof data.files !== "object" || Object.keys(data.files).length === 0);
        updStatus.innerHTML = "";
        const msg = el("span", null, `⬆ Có bản mới v${remVer}! `);
        msg.style.fontWeight = "700";
        msg.style.color = "#8b1e16";
        updStatus.appendChild(msg);
        if (res.canInGame && !isManual && updater?.downloadAndInstallUpdate) {
          const installBtn = document.createElement("button");
          installBtn.type = "button";
          installBtn.className = "nl-btn primary";
          installBtn.style.marginLeft = "6px";
          installBtn.textContent = `⬇ Cập nhật ngay (${res.changedFiles.length} file)`;
          installBtn.onclick = async () => {
            installBtn.disabled = true;
            updBtn.disabled = true;
            try {
              await updater.downloadAndInstallUpdate(data, (txt) => {
                updStatus.textContent = txt;
              });
              updStatus.textContent = `✅ Đã cài v${remVer}. Đang tải lại game...`;
              setTimeout(() => location.reload(), 900);
            } catch (err) {
              updStatus.textContent = `Lỗi tự cập nhật: ${err?.message || err}`;
              installBtn.disabled = false;
              updBtn.disabled = false;
            }
          };
          updStatus.appendChild(installBtn);
        } else if (isManual) {
          updStatus.appendChild(el("span", null, "Bản cập nhật lớn — vui lòng tự tải xuống bản .zip mới hoặc cài lại từ link GitHub của mod. "));
        }
        const dlUrl = String(data?.downloadUrl || data?.zipUrl || "https://raw.githubusercontent.com/mikokonmod/vkttmod/main/thien_dao_thanh_nhan.zip");
        const link = document.createElement("a");
        link.href = dlUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = (res.canInGame && !isManual) ? " (hoặc tải zip)" : "Tải thien_dao_thanh_nhan.zip";
        link.style.cssText = "color:#8b1e16;text-decoration:underline;font-weight:700;margin-left:4px;";
        updStatus.appendChild(link);
        if (data?.notes) {
          const nt = el("div", "nl-muted", String(data.notes));
          nt.style.marginTop = "4px";
          updStatus.appendChild(nt);
        }
      } else {
        updStatus.textContent = `✅ Bạn đang dùng bản mới nhất (v${res.currentVersion}).`;
      }
    } catch (e) {
      updStatus.textContent = `Không kiểm tra được (${e?.message || "lỗi mạng"}).`;
    } finally {
      updBtn.disabled = false;
    }
  };
  updRow.append(updBtn, updStatus);
  head.append(updRow);
  container.append(head);

  const versions = [
    {
      ver: "v1.2.12",
      date: "Sửa lỗi enemySheet.guard, HUD Gia Phả, Bản Mệnh/Changelog & tối ưu hiệu suất Mobile",
      getSections: () => [
        {
          title: "Sửa lỗi & ổn định",
          items: [
            "Sửa lỗi modifier enemySheet.guard vượt ngưỡng 0.6 (giới hạn an toàn [0, 0.6]) và vá lỗi tham chiếu biến trong damage modifier khi đánh Boss Hardcore.",
            "Bọc bảo vệ GenealogyTab (Gia Phả) tránh sập HUD với lỗi Cannot read properties of undefined (reading 'slice').",
            "Sửa lỗi Ngự Linh thôn phệ bị kẹt tối đa 2 dòng khi đã mở cả 4 dòng (mở rộng giới hạn passiveSlots theo đúng số dòng đã mở tối đa 4).",
            "Sửa lỗi ReferenceError: _ntFuseId is not defined khi mở panel Nâng Cấp Bản Mệnh Pháp Bảo (mountNatalUpgradeDom).",
            "Sửa lỗi TypeError: v.getSections is not a function khi bấm mở mục v1.2.12 trong Changelog.",
          ],
        },
        {
          title: "Tối ưu hiệu suất & Kho Đồ",
          items: [
            "Tối ưu mạnh hiệu suất điện thoại & save giữa game: loại bỏ quét toàn bộ DOM div/span trong vòng lặp MutationObserver, chỉ quét ảnh Ngoại Thần khi vào trận, tăng debounce DOM bus từ 60ms lên 150ms.",
            "Thêm bộ lọc tìm kiếm, Loại và Phẩm chất (P1–P8) trong Kho Đồ; thu nhỏ ô vật phẩm (64px) gọn gàng hơn.",
            "Tối ưu cache O(1) cho realmFactor (giảm tải đáng kể khi chạy hàng triệu lượt tính toán trong trận/bản đồ).",
          ],
        },
      ],
    },
    {
      ver: "v1.2.11",
      date: "Sửa hồi sinh NPC mất ghế/phủ đệ · Sửa crash Không có slot (slot.0405)",
      getSections: () => [
        {
          title: "Sửa hồi sinh NPC (npc_revive_engine.js)",
          items: [
            "Giữ nguyên nhà ở/phủ đệ cũ (npc.home) thay vì ghi đè bằng vị trí hiện tại; tự suy ra nhà ở từ thành viên gia đình đang sống nếu thiếu.",
            "Tự động khôi phục lại ghế nhân sự trong run.factionSeats[npc.theLuc] (vd: elder.1) khi hồi sinh NPC vẫn thuộc tông môn/gia tộc.",
          ],
        },
        {
          title: "Sửa lỗi Không có slot (main.js)",
          items: [
            "Bọc an toàn world.info() trả về dữ liệu rỗng hợp lệ thay vì văng lỗi 'Không có slot slot.0405' khi bản đồ tùy chỉnh thiếu các slot cũ mà save/hàm iD() gọi tới.",
          ],
        },
      ],
    },
    {
      ver: "v1.2.10",
      date: "Sửa lỗi co lưới kinh mạch & mất huyệt đạo khi đột phá thể chất",
      getSections: () => [
        {
          title: "Sửa lỗi Kinh Mạch khi Đột Phá Thể Chất",
          items: [
            "Gọi ua(n) đồng bộ khuon2 (theo mrExtraRings) trước và sau khi chuyển thể chất trong evolve_physique / evolve_base (main.js), tránh co lưới hoặc đá nhầm mảnh kinh mạch về túi đồ.",
            "Sửa En() ánh xạ giữ nguyên huyệt đạo mở thêm (huyetThem) theo tọa độ tương đối thay vì xóa trắng.",
          ],
        },
      ],
    },
    {
      ver: "v1.2.9",
      date: "Sửa triệt để item đặc trưng tông môn ở Tàng Kinh Các / Bảo Khố · Dọn cảnh báo mod",
      getSections: () => [
        {
          title: "Sửa lỗi Tàng Kinh Các & Bảo Khố",
          items: [
            "Sửa nốt khối mã trùng lặp __tdtnV121Ready trong main.js vốn vẫn xóa hai nguồn bao_kho_phap_khi và tang_kinh_cac khi vào game; chủ động đảm bảo hai nguồn này luôn nằm đầu danh sách lựa chọn.",
            "Giữ nguyên toàn bộ item do mod thêm vào và khử trùng lặp itemId trong buildShopView.",
          ],
        },
        {
          title: "Dọn cảnh báo mod (tien_gioi_items.js, tien_gioi_events.js)",
          items: [
            "Chuẩn hóa canh_gioi (Tiên phẩm → 4, Thần phẩm → 5, Nghịch Thiên → 2) và giới hạn linh_luc = 1.25 cho các pháp khí / công pháp Tiên Giới có chiêu (tg_pk_01..20, tg_cp_01..14).",
            "Gỡ tag 'tran' khỏi sự kiện ev.thien_dao_thanh_nhan_tg_dao_chuong.tinh.buong_tay để hết cảnh báo giá { bac } ở thôn/trấn.",
            "Đã đối chiếu tương thích 100% với mã nguồn game v0.3.4 (index-CqShgQtB.js): toàn bộ 11 hook __tuTienPatch, core/character/adoption, bao_kho_phap_khi, tang_kinh_cac và Blob SHA-256 đều hoạt động đúng.",
          ],
        },
      ],
    },
    {
      ver: "v1.2.8",
      date: "Khôi phục item đặc trưng tông môn · Tối ưu hiệu suất",
      getSections: () => [
        {
          title: "Bảo Khố & Tàng Kinh Các tông môn",
          items: [
            "Khôi phục lại nguồn item đặc trưng tông môn bản gốc (bao_kho_phap_khi và tang_kinh_cac) trong Bảo Khố và Tàng Kinh Các, đồng thời giữ nguyên toàn bộ item do mod thêm vào.",
            "Tự động khử trùng lặp itemId trong buildShopView (giữ bản gốc có điều kiện cấp bậc/môn phái nếu trùng).",
          ],
        },
        {
          title: "Tối ưu hiệu suất",
          items: [
            "itemQueryPool (qol_community_engine.js): lưu trực tiếp mảng đã lọc vào __tdIqSigCache và giới hạn kích thước cache (256 mục) để tránh chạy lại .filter() và giảm rác bộ nhớ.",
            "computeMeridians (ngoai_than_engine.js): thêm cache WeakMap TTL 200ms cho kiểm tra Tamamo nhằm giảm chi phí lặp lại trên hàng chục nghìn lượt tính kinh mạch.",
          ],
        },
      ],
    },
    {
      ver: "v1.2.7",
      date: "Tối ưu sâu hiệu suất (PC & điện thoại) · Cân bằng lại giới hạn NPC",
      getSections: () => [
        {
          title: "Cân bằng hệ thống NPC",
          items: [
            "Phá bỏ giới hạn con nuôi (main.js): gỡ bỏ giới hạn tối đa 3 con nuôi (ADOPT_MAX) và thời gian chờ 10 năm giữa các lần nhận nuôi (ADOPT_COOLDOWN); vẫn giữ các điều kiện hợp lệ khác (kiếp mới, đủ tuổi, không bị truy nã, đủ linh thạch quyên góp ở Thiện đường, NPC dưới 18 tuổi).",
            "Thu hẹp giới hạn NPC không có quan hệ (qol_community_engine.js): giảm ngưỡng giữ NPC sống từ 100 → 65 (softCap 120 → 75), giữ tối đa 15 NPC chưa gặp ở xa và 25 NPC quen biết sơ giao (không hảo cảm, không quan hệ); tuyệt đối bảo toàn NPC thân thiết, cùng vị trí/môn phái hoặc được mod tham chiếu.",
            "Tăng giới hạn cho NPC quan trọng (npc_living_engine.js): quét tối đa 60 NPC (cũ 30), hộp thư 45 thư (cũ 25), ký ức 16 dòng/NPC (cũ 8), tối đa 4 sự kiện/năm (cũ 2); giảm thời gian chờ sự kiện cho đạo lữ/sư đồ/tri kỷ/kết nghĩa xuống 6 năm (hồi sinh: 4 năm), mở ngưỡng bằng hữu từ hảo cảm 30.",
            "Giữ nguyên NPC có hồn AI (npc_ai_engine.js) như hiện tại.",
          ],
        },
        {
          title: "Tối ưu hiệu suất từ báo cáo perf v1.2.6",
          items: [
            "effectiveStat (endgame_expansion_engine.js): lọc sớm chỉ xử lý an_tuc / liem_tuc / anTuc / khang_tam_ma (bỏ qua >95% trong 156k lần gọi).",
            "placeLine (npc_place_engine.js): gỡ bỏ lớp bọc rỗng trên 40k lần gọi.",
            "computeMeridians (ngoai_than_engine.js): gộp 2 lớp bọc trùng lặp thành 1 (44k lần gọi).",
            "modify:damage & travelYears: thêm snapshot cache WeakMap/TTL (150–180ms) và cache regex tên boss ở aux_gear_balance_engine.js, item_sets_engine.js và hardcore_battle_engine.js (giảm tải trên 1,64 triệu lượt sát thương và 106k lần tính đường).",
          ],
        },
      ],
    },
    {
      ver: "v1.2.6",
      date: "Tối ưu sâu cho điện thoại",
      getSections: () => [
        {
          title: "Hiệu suất & Bộ nhớ",
          items: [
            "Cache tĩnh world.info(slot), lọc sớm inline 5 tag vùng (cap_nen, dia_hinh, quoc_gia, toc_yeu, the_luc) trong pickEncounterFor & eligible.",
            "Đổi cache eligible sang giới hạn FIFO theo từng slot (96 slot) thay vì xóa trắng toàn bộ cache khi vượt ngưỡng.",
          ],
        },
      ],
    },
    {
      ver: "v1.2.5",
      date: "Tối ưu core/encounter/director",
      getSections: () => [
        {
          title: "Hiệu suất",
          items: [
            "Thay pickEncounterFor bằng chỉ mục noiIndex (bỏ spread [...encounters.values()].filter và closure LQe từng chiếm 81,6% CPU).",
            "Thêm cache O(1) cho activeNodeCount và sửa điều kiện lọc sớm !r && tags.canh_gioi trong eligible.",
          ],
        },
      ],
    },
    {
      ver: "v1.2.4",
      date: "Tối ưu cache eligible & khopNoi trong main.js",
      getSections: () => [
        {
          title: "Hiệu suất & GC",
          items: [
            "Loại bỏ ghép chuỗi template-key ở eligible (52% CPU) và khopNoi (8% CPU), chuyển sang cache theo tham chiếu object (WeakMap lồng nhau & bucket theo sweep).",
          ],
        },
      ],
    },
    {
      ver: "v1.2.3",
      date: "Sửa lỗi MissingSlotError (slot.2053)",
      getSections: () => [
        {
          title: "Sửa lỗi",
          items: [
            "Tự động lọc slot lỗi & bảo vệ world.slot/world.info khi vào game hoặc tải save khác bản đồ.",
          ],
        },
      ],
    },
    {
      ver: "v1.2.2",
      date: "Mở rộng Bến Vong Xuyên · Khắc vào chân linh (mục Căn cốt)",
      getSections: () => [
        {
          title: "Nội dung mới (v1.2.2 test)",
          items: [
            "Khắc vào chân linh (mục Căn cốt): thêm 6 nâng cấp mới (10 nấc) áp dụng cho Ngọc Tảo Tiền và toàn bộ ngẫu nhiên luân hồi — Công Đức (+10% → +100% từ mọi nguồn), Căn Cốt / Thần Thức / Thân Pháp (+3 → +40), Đạo Tâm / Ngộ Tính (+3 → +40).",
            "Mở rộng Túi đồ (mo_khoa.tui) lên 10 nấc (+15/+20/+25/+30/+40 ô túi, giá 480/680/920/1.200/1.600) và Hành trang (mo_khoa.hanh_trang) lên 10 nấc (+500/+850/+1.000/+1.500/+2.000 linh thạch, giá 260/400/580/820/1.150).",
            "Đạo Lữ Tự Do (js/dao_lu_engine.js): cho phép kết đạo lữ cùng giới tính và nhiều đạo lữ, tắt hoàn toàn ghen tuông và kết thù do đạo lữ, vẫn sinh con bình thường kể cả khi cùng giới.",
            "Tối ưu hiệu năng từ báo cáo lag: thêm cache hasSlot theo bản đồ trong travelYears (htt_compat_engine.js) và cache _tdtnIsSectExcluded trong buildShopView (main.js).",
          ],
        },
      ],
    },
    {
      ver: "v1.2.1 (Bản chính thức)",
      date: "Thẻ thông tin gốc trong Wiki, Thể Chất & Ngoại Thần, tối ưu giao diện, chặn Tốc chiến Tinh Anh/Boss, công tắc đo hiệu năng & bản ký Ed25519",
      getSections: () => [
        {
          title: "Sửa lỗi & cải tiến (v1.2.1)",
          items: [
            "Luyện Bảo Đài: bổ sung đầy đủ công thức chế tạo cho toàn bộ vật phẩm Tiên Giới mới phiên bản 1.2.",
            "Shop Công Đức: thêm nguyên liệu Luyện Bảo Đài (trừ vật phẩm Tiên Giới; riêng đan dược Tiên Giới được thêm với giá Công Đức cao hơn).",
            "Shop Công Đức: xóa dịch vụ Thiên Đạo Hộ Trì; các dịch vụ tăng thuộc tính (Căn cốt, Thần thức, Thân pháp, Đạo tâm, Ngộ tính, Khí vận, Liễm tức) tăng +25% giá lũy kế sau mỗi lần mua.",
            "Shop Công Đức: thêm mục +1 Liễm tức (2.000 Công Đức, tăng vào chỉ số bị động Liễm tức thực tế).",
            "Shop Công Đức: bổ sung bộ lọc sâu theo Nguồn (Tất cả / Item gốc / Item mod) và Phẩm (P5–P8 / Dịch vụ).",
            "Bảo Khố Tông Môn & Tàng Kinh Các: xóa toàn bộ vật phẩm chế tạo từ Luyện Bảo Đài (bao gồm Ngoại Thần).",
            "Bảo Khố Tông Môn: thêm toàn bộ đan dược phẩm 5–8 (1.000 / 2.500 / 5.000 / 20.000 CH) và tài nguyên Luyện Bảo Đài của mod phẩm 6–8 (1.000 / 2.500 / 5.000 CH).",
            "Bảo Khố & Tàng Kinh Các: thêm toàn bộ Pháp Khí và Công Pháp phẩm 6–7 (5.000 / 20.000 CH).",
            "Cống hiến tông môn: đặt giới hạn nộp tối đa 10.000/năm cho mọi chức vụ.",
            "Tông môn tự tạo: sửa lỗi Lão tổ đổi đồ bằng Linh thạch / lấy kho miễn phí — bắt buộc dùng cống hiến và lượt lấy kho miễn phí luôn là 0.",
            "Sửa lỗi event dấu ? biến mất/đổi sự kiện khi rời tầm nhìn trên bản đồ mod (sửa default tham số r=false và thêm cờ bien_co vào cache key của eligible trong main.js).",
            "Sửa 9 đan dược Section 6 (js/tien_gioi_items.js + main.js): ghi trực tiếp thuộc tính thật (dot_pha, chi_so, tu_luyen, tho_nguyen, nam_tu_vi, dao_co) thay vì chỉ sửa mo_ta, đồng thời nối buff đột phá, Hoàn Mỹ (gradeFromRoll) và tốc độ tu luyện khi bế quan (tuBeQuan).",
            "Nâng cấp Auto chiến đấu: nhận diện cả chiêu hộ thuẫn qua shieldTurns/effects, thêm kiểm tra ta.shield, ưu tiên cast hộ thuẫn ngay cả khi đầy HP, và sửa vòng lặp retry cài hook nếu module combat load trễ.",
            "Sửa lỗi Hóa Hình hiển thị mã Ngự Linh thay vì tên thật trong mountHoaHinhNativeDom (js/endgame_expansion_ui.js).",
            "Thêm nút Thu gọn / Mở rộng và hiển thị trực tiếp ảnh icon vật phẩm (kèm viền màu phẩm cấp & fallback emoji) cho cả Túi đồ và Kho trong menu Kho (js/ui_panel.js).",
            "Cải tiến giao diện & QoL: tối ưu căn hàng Tách Thay Thế & Tự Tách Thay Thế, sửa lưới icon Tự Săn Yêu Thú, Hóa Hình và Trả Ơn; chuyển ô Ngự Linh sang nền trắng/kem dễ nhìn; thêm nút thu gọn cho Tế Pháp Khí và tăng phần thưởng lên 1.000 Công Đức / món bậc 7+.",
            "Wiki Mod & Đồ Giám: bổ sung nút thu gọn cho các mục thông tin, xóa mục Đồ giám vạn vật dư thừa, và làm lại Bách Khoa Thể Chất theo đúng danh sách bậc 1 + các bậc sau kèm chỉ số buff chi tiết (bao gồm đủ 5 giai đoạn buff/debuff của Ngoại Thần).",
            "Tích hợp thẻ xem vật phẩm gốc của game (ui.kit.itemCard) khi ấn vào item trong Bách Khoa Vật Phẩm (Wiki Mod) và mục Vật phẩm, hiển thị nổi trực tiếp trên menu không cần đóng.",
            "Sửa lỗi & nâng cấp chặn Tốc chiến: chặn an toàn cả Tinh Anh lẫn Boss qua tinhTocChien và tocChienTran (loại bỏ ghi đè autoCombat.tocChien gây sập HUD khi đọc .thang).",
            "Thêm công tắc BẬT/TẮT đo hiệu năng ngay trong thẻ ⚡ Kiểm tra Lag & Hiệu năng Mod (Cài Đặt → Lỗi & Kiểm tra Lag), lưu trạng thái qua localStorage để giảm lag khi không cần đo.",
            "Phát hành bản ký Ed25519 v1.2.1: do số lượng tệp tăng từ ~1.300 lên ~1.500 file, bản 1.2.1 chỉ gửi thông báo yêu cầu người chơi tự tải bản .zip mới hoặc cài lại từ link GitHub khi vào game hoặc ấn Kiểm tra cập nhật.",
          ],
        },
      ],
    },
    {
      ver: "v1.2.0",
      date: "Big Update Tiên Giới: 8 Yêu Tộc (72 loài), 120 vật phẩm mới, sửa 9 đan dược & bế quan",
      getSections: () => [
        {
          title: "Nội dung Tiên Giới mới (v1.2.0)",
          items: [
            "Thêm 8 Yêu Tộc Tiên Giới (js/tien_gioi_beasts.js): Hồ, Ưng/Vũ, Hổ/Hung thú, Giao/Long, Quy/Linh giáp, Lang, Viên, Thú/Dị thú — tổng 72 loài từ bậc 6 đến 17, ưu tiên lấp khoảng trống B11–13.",
            "Thêm 120 vật phẩm Tiên Giới mới (js/tien_gioi_items.js, Phẩm 6–8): 24 nguyên liệu yêu tộc, 16 linh dược, 16 đan dược (gồm Bổ Thiên Tục Đạo Đan, Chân · Thái Hư Đan, Chân · Dưỡng Thần Đan), 20 pháp khí, 14 công pháp, 10 trận bàn (gồm P8 Nghịch Thiên), 12 phù chú (gồm P8 Nghịch Thiên), 8 dị hỏa Tiên Giới (P7–8).",
            "Nối 4 luồng công thức mới vào Luyện Bảo Đài: Tộc Phẩm Dung Luyện, Thăng Phẩm Vượt Bậc, Ngưng Tụ Dị Hỏa, Phối Chế Trận & Phù.",
            "Sửa cân bằng hệ số cảnh giới (core/balance/combat.realmFactor) hạ mượt ~10 lần ở B17 cho cả nhân vật & yêu thú.",
            "Sửa toàn bộ lỗi đăng ký vật phẩm & bí phương Tiên Giới (0 console.error): bổ sung he/dia_hinh cho 16 linh dược, sửa hoa='vu' cho bí phương P8, dung cho 12 phù lục, pham_cap/he cho trận bàn.",
            "Sửa thu hoạch Linh Điền (thuHoach) & Dược liệu hoang dã (core/world/forage.herbPool/herbsAt) để rơi đủ 16 linh dược Tiên phẩm mới.",
            "Mở rộng ev.san_yeu sang [-1, 1] để các ô bậc 9, 14, 16 hiện đầy đủ nút Săn yêu & 12 yêu thú tg_* có % chuẩn.",
            "Tối ưu hiệu năng lớn: cache tenNgan/khopNoi (core/world/noi) và short-circuit + cache eligible (core/encounter/director), xóa đứng máy 5–10s khi di chuyển trên Tiên Giới.",
            "Bổ sung toàn bộ vật phẩm mod (nguyên liệu, linh dược, đan dược, phù lục, pháp khí, trận bàn, dị hỏa) vào Bảo Khố và Công Pháp vào Tàng Kinh Các của tất cả tông môn (tối đa 50.000 cống hiến).",
            "Cập nhật bản đồ Tiên Giới: Bách Long Môn làm điểm phi thăng, giữ Lăng Tiêu Bảo Điện & thêm Yêu Đế Thánh Thành (Thập Đại Yêu Vực), tăng mật độ thành và sửa tên 6 đại đạo tràng."
          ]
        },
        {
          title: "Cân bằng & Sửa lỗi Section 6",
          items: [
            "Cập nhật 9 đan dược: Cửu Chuyển Kim Đan (P8 Hoàn Mỹ), Hỗn Nguyên Tử Khí Đan (P8 +500 năm tu vi), Hồng Mông Chứng Đạo Đan (P8 +5% đột phá mọi cảnh giới), Hỗn Nguyên Hợp Đạo Đan (P8 +10 căn cốt/thân pháp/đạo tâm/thần thức, +5 ngộ tính, +100 năm thọ nguyên), Kim Tiên Đan (P7 +100% tốc độ tu luyện 100 năm tới Kim Tiên), Thái Ất Đột Phá Đan (P7 +5% đột phá tới Thái Ất), Thái Hư Đan (P7 +5 thần thức, +50% tốc độ 300 năm), Tiên Nguyên Đan (P7 +3 chỉ số, +1 ngộ tính), Dưỡng Thần Đan (P6 +50% tốc độ 100 năm).",
            "Thêm dịch vụ Bổ Thiên Tục Đạo (2.500 Công Đức) và Bổ Thiên Tục Đạo Đan chữa tổn thương đạo cơ ở mọi cảnh giới.",
            "Sửa lỗi bế quan bị khóa tối đa ở 20 năm: từ Hóa Thần trở lên có thể bế quan tới 2.000 năm (kể cả khi bật guard).",
            "Nerf chỉ số & giới hạn Hộ thể linh thú Ngoại Thần theo đúng thứ tự: cat < aria < light < dark < beast < kim_dien < thien_chieu."
          ]
        }
      ]
    },
    {
      ver: "v1.1.0",
      date: "Sửa lỗi Hộ thể >100%, kéo thả nút Tự Săn, tự cập nhật khi vào game",
      getSections: () => [
        {
          title: "Sửa lỗi & hoàn thiện v1.1.0",
          items: [
            "Sửa lỗi nghiêm trọng Hộ thể (giáp) bị làm tròn thành 1 (×0 sát thương) hoặc cộng dồn vượt 100% (×-0,39) ở Boss, Tinh Anh và Ngự Linh Hồ trong aux_gear_balance_engine.js, item_sets_engine.js và endgame_expansion_engine.js. Giữ chính xác thập phân và đặt trần an toàn (Boss tối đa 78%, Tinh Anh 72%, thường 65%, người chơi 85%, Ngự Linh Hồ 82%).",
            "Nút nổi Tự Săn (Auto-Hunt) hỗ trợ kéo thả tự do bằng chuột/cảm ứng, tự giữ trong khung màn hình và lưu vị trí.",
            "Tự động kiểm tra và tải xuống bản cập nhật mới mỗi khi vào game (chạy nền sau 3 giây, có kiểm tra chữ ký SHA-256/Ed25519, sao lưu & rollback tự động, kèm nút Tải lại sau khi tải xong).",
            "Đồng bộ phiên bản hiển thị ở tiêu đề Menu Mod và Change Log lên v1.1.0, bổ sung đầy đủ lịch sử Change Log từ v1.0.7 → v1.1.0.",
            "Nối trực tiếp getNgoaiThanHpBars (2 cây HP Tamamo/Koyanskaya, 3 cây HP Kim Sắc Ngọc Diện/Thiên Chiếu/Tamamo 9 đuôi, không Hóa Thú) và NT_BOSS_SET_SKILLS vào vòng setup trận đấu (_tdMapScaled)."
          ]
        }
      ]
    },
    {
      ver: "v1.0.9",
      date: "Cân bằng Thường/Tinh Anh/Boss, sửa U Minh & khôi phục Thi/Quỷ",
      getSections: () => [
        {
          title: "Thay đổi v1.0.9",
          items: [
            "Tách hệ số cân bằng 3 bậc (giữ uy áp = 1.0): Yêu thú thường (1.0×–1.3× HP, giữ 100% đồng tâm), Tinh anh (1.8×–2.2× HP), Boss (2.0×–2.5× HP, kìm sát thương chiêu đơn 0.78× chống one-hit, giảm 18% sát thương đồng tâm lên Boss).",
            "Chốt tỉ lệ rơi trứng linh thú Ngoại Thần ở mức 0.01 (1%).",
            "Sửa U Minh Luyện Hồn Thể (am_hon_2): khi_huyet từ -0.05 về 0, dứt điểm lỗi meridians.bodyHp âm (đã quét toàn bộ 254 thể chất).",
            "Khôi phục hiệu lực thật cho nguLucSave (familiarDiscount) và undeadBuff (buildFamiliarUnit) của nhánh Âm Hồn thể / Thi Quỷ."
          ]
        }
      ]
    },
    {
      ver: "v1.0.8",
      date: "Sửa lỗi modifier damage & trần x2.5",
      getSections: () => [
        {
          title: "Sửa lỗi v1.0.8",
          items: [
            "Sửa lỗi TypeError: Assignment to constant variable ở modifier damage (aux_gear_balance_engine.js:827: const scale → let scale).",
            "Đồng bộ trần damage về x2.5."
          ]
        }
      ]
    },
    {
      ver: "v1.0.7",
      date: "Cấp nền 1–7, dọn console.warn & tự cập nhật trong game",
      getSections: () => [
        {
          title: "Cập nhật v1.0.7",
          items: [
            "Sửa bán kính an toàn Triều Ca Đô từ 6000 → 600 đơn vị bản đồ (mZ = 10 = đúng 6.000 dặm), cập nhật slot.json & cap-nen.json lên bậc 7 và gọi infoCache.clear().",
            "Hạ trần cân bằng độ khó xuống 2.5× HP / 1.45× thủ / 1.50× công.",
            "Dọn cảnh báo console.warn (4 boss LK, Bát Chỉ Kính P6, Bí Phương Hóa Hình Đan, the_luc_con & thuoc).",
            "Tích hợp bộ tự cập nhật trực tiếp trong game qua IndexedDB tu-tien-mods (chỉ tải lẻ file thay đổi + sao lưu & rollback)."
          ]
        }
      ]
    },
    {
      ver: "v1.0.6",
      date: "Cân bằng 3x & Nền Hạ Giới 7 bậc",
      getSections: () => [
        {
          title: "Điều chỉnh v1.0.6",
          items: [
            "Hạ trần độ khó tối đa xuống 3.0× (HP 1.5× → 3.0×), giữ tăng sát thương (spellPower/uy chiêu 1.2× → 1.75×) và phòng thủ (hoThe 1.15× → 1.65×) vừa phải để tránh one-hit người chơi.",
            "Nâng giới hạn cap_nen Hạ Giới lên 7 bậc: giữ nguyên khu vực tân thủ trong bán kính 6,000 dặm quanh Triều Ca, phân bố lại toàn bộ khu vực bên ngoài mượt từ bậc 2 lên bậc 7.",
            "Đồng bộ phiên bản trình kiểm tra cập nhật lên v1.0.6.",
          ],
        },
      ],
    },
    {
      ver: "v1.0.5",
      date: "Sửa lỗi thể chất, VNU P8 & Cân bằng 80–300%",
      getSections: () => [
        {
          title: "Sửa lỗi & nâng cấp v1.0.5",
          items: [
            "Sửa lỗi modifier meridians gây văng lỗi meridians.bodyHp âm (-0.03): trả về đầy đủ object và kẹp >= 0 cho bodyHp / linhLuc / linhLucToiDa.",
            "Sửa thưởng Vô Nhai Uyên: giới hạn tối đa P8 (sửa các mốc 128, 136, 144, 148 từ P9 về P8).",
            "Thêm nút 🔄 Kiểm tra cập nhật ngay trong tab Change Log (tự đọc update.json trên GitHub mikokonmod/vkttmod).",
            "Gỡ bỏ lựa chọn 3 chế độ cân bằng trong Cài đặt; hợp nhất thành 1 mức cố định 80%–300% (tăng mạnh chỉ số NPC & yêu thú ngoài bản đồ ×1.8–×4.0) và khóa tương khắc hệ cố định 25% (trừ Ngoại Thần & Tamamo).",
            "Mở rộng trần realmCap yêu thú Hạ Giới cho Lục Giai (6) và Thất Giai (7).",
          ],
        },
      ],
    },
    {
      ver: "v1.0.4",
      date: "Tối ưu hiệu năng",
      getSections: () => [
        {
          title: "Tối ưu tốc độ & giảm giật lag",
          items: [
            "Cache computeAllEndgameBonuses(run) bằng WeakMap (TTL 250ms + chữ ký trạng thái) tránh tính lặp hàng nghìn lần trong chuỗi Tốc chiến / Tự săn.",
            "Memoize getCycleModifiers(cycleId) tại Vô Nhai Uyên — tránh xáo lại mảng PRNG trong 160k+ lần gọi modify:damage mỗi phiên.",
            "Cache calcPlayerModPower & computeActiveFormationBonuses (WeakMap, TTL 300ms) để giảm tải tối đa cho luồng chính khi đánh tự động liên tục.",
          ],
        },
      ],
    },
    {
      ver: "v1.0.3",
      date: "Lưới Icon UI",
      getSections: () => [
        {
          title: "Giao diện lưới Icon",
          items: [
            "Đạo Văn (Lò Rèn): chuyển menu chọn Đạo Văn từ dropdown sang lưới ô icon kèm biểu tượng khóa 🔒 cho các loại đã khảm.",
            "Ngự Linh (Thông tin, Huyết mạch, Nội đan, Hóa hình, Trả ơn, Thôn phệ): tự động gom các danh sách chọn chiêu, đặc tính và danh sách nút hành động thành lưới icon gọn gàng.",
            "Tu Luyện (Tiến giai thể chất, Tách & thay thế, Tự săn / Vật phẩm loại trừ): hiển thị dạng lưới ô icon kèm biểu tượng khóa 🔒 cho vật phẩm đang loại trừ hoặc bị khóa.",
          ],
        },
      ],
    },
    {
      ver: "v1.0.2",
      date: "Tương thích 0.3.3",
      getSections: () => [
        {
          title: "Sửa lỗi & Điều chỉnh v1.0.2",
          items: [
            "Sửa lỗi menu Phụ Trợ & Trận nhận nhầm Đan dược (Định Thần Đan) làm nguyên liệu nâng cấp Đỉnh Luyện Khí — giờ chỉ chấp nhận đúng dụng cụ nghề tương ứng.",
            "Chuyển Change Log từng phiên bản sang tự động thu gọn và chỉ nạp nội dung (lazy-load) khi người chơi bấm mở rộng.",
            "Luyện Bảo Đài (cả bản chính & Ngoại Thần): hiển thị trực tiếp tên Cảnh Giới thay vì số Bậc.",
            "Chuẩn hóa toàn bộ công thức Phẩm 8 yêu cầu đúng Kim Tiên (cảnh giới 12) — nâng các món dưới 12 lên 12 và hạ các món trên 12 về 12.",
            "Cập nhật tiêu đề phiên bản mod lên 1.0.2.",
          ],
        },
      ],
    },
    {
      ver: "v1.0.1",
      date: "Vô Nhai Uyên 148 Tầng & Sửa lỗi lớn",
      getSections: () => [
        {
          title: "Vô Nhai Uyên 148 Tầng",
          items: [
            "Đẩy mốc cuối lên 148 tầng (37 Thủ quan: Tamamo 1–9 Đuôi người & cáo, 6 Ngoại Thần người & cáo, Thiên Chiếu, Tamamo 9 Đuôi Thiên Chiếu; song/tam boss ở 132, 136, 140, 144, 148). Sau tầng 148 vào chế độ Hư Ảnh vô hạn (+5%/tầng).",
            "Hạ Giới: Nguyên Anh (4.0) → Địa Tiên đại viên mãn (7.3), 8 tầng/tiểu cảnh giới rồi tăng dần chỉ số. Tiên Giới: Địa Tiên (7.0) → Thiên Đạo Thánh Nhân (17.0), buff/debuff & kháng ST mạnh hơn (đặc biệt Thiên Chiếu).",
            "Các tầng thường chỉ dùng boss bí cảnh tiền sử, không lọt boss Tamamo/Ngoại Thần. Break bar nâng 2 → 5 (Hardcore tới 7). Tầng giữa dùng Phù Lục; tầng cuối đủ trang bị theo bộ + Trận Bàn mở sẵn & dự phòng.",
          ],
        },
        {
          title: "Sửa lỗi hệ thống",
          items: [
            "Sửa lỗi 3 chế độ độ khó không hoạt động (modifier → modify), đặt mức Cân Bằng (giữa) làm mặc định và tăng mạnh chỉ số NPC/yêu thú ngoài bản đồ.",
            "Nâng trần cảnh giới yêu thú từ Hóa Thần (5) lên Địa Tiên (7).",
            "Thêm tính năng tế Pháp Khí / Công Pháp bậc 7 gốc lấy +500 Công Đức / món trong Kho Đồ (Tu Luyện); tăng mạnh độ khó nâng cấp Đạo Văn.",
            "Tách menu Kho Đồ sang Tu Luyện (chuyển Túi ↔ Kho bằng lưới icon). Xóa Phù Lục khỏi Nâng Phẩm.",
            "Chặn boss Ngoại Thần xuất hiện ngoài Vô Nhai Uyên và Bí Cảnh.",
            "Sửa lỗi chỉ số ngoài trận (Đạo Văn / Bản Mệnh / Dị Hỏa / Phụ Trợ, gồm Liễm Tức / Ẩn Tức) qua hook effectiveStat & taoBenTa.",
            "Gộp 3 kiểu cường hóa A/B/C thành 1 kiểu (+4% gốc + dòng phụ) và gỡ tùy chọn đổi kiểu khỏi Cài đặt.",
          ],
        },
      ],
    },
    {
      ver: "v1.0.0",
      date: "Bản phát hành đầu tiên",
      getSections: () => [
        {
          title: "Nội dung nền tảng v1.0.0",
          items: [
            "Lộ trình cảnh giới Tiên Đạo (Hóa Thần → Thiên Đạo Thánh Nhân), 3 đường Chứng Đạo Thánh Nhân, cơ chế Ngộ Đạo mở cửa đột phá.",
            "Hệ thống Ngự Linh 9 bậc Huyết Mạch, Hóa Hình, Trả Ơn, Thôn Phệ, Nội Đan.",
            "7 Bí Cảnh Ngoại Thần, Luyện Bảo Đài Ngoại Thần, Đạo Văn Bậc 1–9, Bản Mệnh Pháp Bảo, Dị Hỏa.",
          ],
        },
      ],
    },
  ];

  for (const v of versions) {
    const card = el("div", "nl-card");
    const hdr = document.createElement("button");
    hdr.type = "button";
    hdr.style.cssText = "width:100%;display:flex;justify-content:space-between;align-items:center;background:transparent;border:none;padding:2px 0;font-weight:700;font-size:13px;color:inherit;cursor:pointer;text-align:left;";
    const arrow = el("span", null, `▸ ${v.ver}`);
    const tag = el("span", "nl-muted", v.date);
    hdr.append(arrow, tag);
    card.append(hdr);

    let body = null;
    let open = false;
    hdr.onclick = () => {
      open = !open;
      arrow.textContent = `${open ? "▾" : "▸"} ${v.ver}`;
      if (open) {
        if (!body) {
          body = el("div", null);
          body.style.cssText = "margin-top:8px;padding-top:6px;border-top:1px dashed rgba(92,59,30,.2);";
          const secs = typeof v.getSections === "function" ? v.getSections() : (Array.isArray(v.items) ? [{ title: v.title || "Nội dung", items: v.items }] : []);
          for (const sec of secs) {
            body.append(el("strong", null, sec.title));
            const ul = document.createElement("ul");
            ul.style.cssText = "margin:4px 0 8px 18px;padding:0;font-size:12.5px;line-height:1.45;";
            for (const line of sec.items) {
              ul.append(el("li", null, line));
            }
            body.append(ul);
          }
          card.append(body);
        } else {
          body.style.display = "block";
        }
      } else if (body) {
        body.style.display = "none";
      }
    };
    container.append(card);
  }
}

export function mountDetailedGuideDom(container) {
  const head = el("div", "nl-card accent");
  head.append(
    el("strong", null, "📖 Hướng Dẫn Toàn Tập · Thiên Đạo Thánh Nhân v1.0.0"),
    el("div", "nl-muted", "Hướng dẫn chi tiết từng hệ thống trong mod, điều kiện mở khóa, cách nâng cấp và mẹo tối ưu.")
  );
  container.append(head);

  const guides = [
    {
      title: "1. Cảnh Giới Tiên Đạo, Ngộ Đạo & Đột Phá",
      body: [
        "Thứ tự cảnh giới (không có Hợp Thể): Hóa Thần (5) → Nhân Tiên (6) → Địa Tiên (7) → Thần Tiên (8) → Thiên Tiên (9) → Chân Tiên (10) → Huyền Tiên (11) → Kim Tiên (12) → Thái Ất Kim Tiên (13) → Đại La Kim Tiên (14) → Chuẩn Thánh (15) → Thánh Nhân (16) → Thiên Đạo Thánh Nhân (17).",
        "Cơ chế Ngộ Đạo: Áp dụng cho các cửa Nhân Tiên (6) → Huyền Tiên (11) và Thái Ất (13) → Chuẩn Thánh (15). Khi đạt Viên Mãn (tiểu cảnh giới 3), hãy tiếp tục bế quan để lĩnh ngộ (tỉ lệ cơ bản 2%/năm × (1 + ngộ tính / 100)). Riêng cửa Kim Tiên (12) KHÔNG cần Ngộ Đạo.",
        "Tỉ lệ đột phá gốc (chưa tính đan/vật phẩm hỗ trợ): Nhân Tiên 15% · Địa Tiên 12% · Thần Tiên 9% · Thiên Tiên 7% · Chân Tiên 5% · Huyền Tiên 4% · Kim Tiên 3% · Thái Ất 2% · Đại La 1.5% · Chuẩn Thánh 1%. Hãy chuẩn bị đan đột phá và chọn đường Chứng Đạo có cộng tỉ lệ đột phá trước khi xung kích.",
      ],
    },
    {
      title: "2. 6 Con Đường Chứng Đạo Mới (Chính · Phụ · Nhánh 3)",
      body: [
        "Mở tại Menu Mod → Chứng Đạo. Bạn có thể chọn Đường Chính (100% hiệu lực, từ Hóa Thần+), Đường Phụ (40%, từ Địa Tiên+) và Nhánh 3 (40%, từ Kim Tiên+). Không được chọn trùng nhánh.",
        "Mốc bắt buộc đột phá: Lên Kim Tiên cần Chính ≥ 80% & Phụ ≥ 50%. Lên Thánh Nhân cần Chính & Phụ đều 100%. Lên Thiên Đạo Thánh Nhân cần cả 3 nhánh khác nhau đạt 100%.",
        "Cách tăng % từng nhánh: Trường Sinh (nâng Đan Lô Lv 6+, giữ hỏa độc ≤ 0.2) · Nhân Quả (gia nhập/lập thế lực, có động phủ, tăng nhân mạch) · Bất Diệt (cảnh giới cao, cộng hưởng Bản Mệnh, dạng Trấn Thủ) · Hư Không (dọn mùa Ngoại Thần, giữ Ô Nhiễm, thăng phẩm đồ) · Luân Hồi (leo tầng Vô Nhai Uyên) · Toàn Giác (tế luyện Trận Đồ & mở Đồ Giám).",
        "Hiệu ứng chiến đấu thật: Cả 3 nhánh đều cộng dồn trực tiếp khi vào trận (Bất Diệt cộng hộ thuẫn đầu trận & giảm sát thương nhận; Trường Sinh hồi HP mỗi chiêu; Nhân Quả tăng sát thương theo thế lực & sinh Hương Hỏa mỗi năm; Hư Không tăng sát thương theo Ô Nhiễm & P8; Luân Hồi cộng dồn sát thương theo số chiêu; Toàn Giác tăng sát thương đều & tỉ lệ đột phá).",
      ],
    },
    {
      title: "3. Bản Mệnh Pháp Khí & Chiêu Thứ 2",
      body: [
        "Mở tại Lò Rèn → Bản Mệnh. Chọn 1 trong 3 hình thái: Dưỡng Đạo (tu luyện cân bằng), Trấn Thủ (đầu trận tự tạo hộ thuẫn 30% HP tối đa), hoặc Đồ Sát (tăng sát thương).",
        "Nâng cấp Cộng Hưởng để tăng hệ số sức mạnh cho Bản Mệnh. Khi dung hợp một Pháp Khí có chiêu thức vào Bản Mệnh, chiêu thức đó sẽ tự động xuất hiện làm chiêu thứ 2 trong bảng chiêu khi vào trận với uy lực tỉ lệ theo trung bình chiêu thực tế của nhân vật.",
      ],
    },
    {
      title: "4. Dị Hỏa Dưỡng Linh & Dung Hợp Nguyên Tố",
      body: [
        "Mở tại Lò Rèn → Dị Hỏa. Chọn từng nguyên tố trên lưới icon để nạp nguyên liệu và tăng EXP dưỡng linh (Hỏa, Thủy, Băng, Lôi, Phong, Thổ, Băng-Thủy, Hỏa-Thổ...).",
        "Các nguyên tố Thổ, Băng-Thủy và Hỏa-Thổ tự tạo hộ thuẫn đầu trận; Phong tạo trạng thái Ngự phong (haste). Sau khi đủ điều kiện, bạn có thể dung hợp Dị Hỏa để kế thừa thuộc tính mạnh hơn.",
      ],
    },
    {
      title: "5. Lò Rèn Cường Hóa & Luyện Bảo Đài",
      body: [
        "Lò Rèn Cường Hóa (+10): Chọn kiểu cường hóa trong Cài đặt Mod (A: nguyên liệu nào chỉ số nấy; B: tăng +4% chỉ số gốc mỗi cấp; C: lai +2% gốc + dòng phụ).",
        "Luyện Bảo Đài: Dùng nguyên liệu săn từ Bí Cảnh Ngoại Thần, Công Đức Kim Bảng và Boss thế giới để chế tạo Pháp Khí / Công Pháp phẩm 6–8. Mặc định vật phẩm phẩm 7–8 bị chặn khỏi cửa hàng thường (có thể chỉnh trong Cài đặt Mod).",
      ],
    },
    {
      title: "6. Phụ Trợ, Phương Tiện, Trận Đồ & Trữ Vật",
      body: [
        "Mở tại Lò Rèn → Phụ Trợ & Trận. Nâng 4 dụng cụ nghề (Đan Lô, Phù Bút, Đỉnh, Trận Bút) bằng phôi/EXP để tăng hiệu suất luyện chế. Riêng Đan Lô Lv 6+ giúp đẩy nhanh tiến độ đường Trường Sinh Đan Đạo.",
        "Trữ Vật dung hợp: Cộng trực tiếp số ô túi đồ thật cho nhân vật. Kho Động Phủ có thể mở kiểm tra và lấy đồ từ xa ngay trong giao diện phụ trợ.",
        "15 Trận Đồ theo loại: Tế luyện dần để nhận buff chiến đấu/phòng thủ và tăng tiến độ đường Thiên Đạo Toàn Giác.",
      ],
    },
    {
      title: "7. Ngự Linh, Huyết Mạch 9 Bậc & Hóa Hình",
      body: [
        "Mở tại tab Ngự Linh. Tối đa 9 ô xuất chiến đồng thời. Nâng Huyết Mạch từ bậc 1 đến 9 cho các dòng Linh Thú, Ngự Thú, Cổ Trùng, Thi Khôi/Quỷ Hồn và Khôi Lỗi.",
        "Hóa Hình Ngự Linh mang lại chỉ số cố định +20% cho Ngự Linh và +10% cho Chủ Nhân; hỗ trợ dùng Hóa Hình Đan hoặc cơ chế Hóa Hình gốc của game.",
      ],
    },
    {
      title: "8. Ngoại Thần, Tamamo no Mae & Xâm Lược Mùa",
      body: [
        "Bí Cảnh Ngoại Thần gồm 7 ải liên tiếp để mở khóa nguyên liệu và công thức chế tạo thần khí. Trang bị & chiêu thuộc nhánh Ngoại Thần / Tamamo luôn giữ tương khắc hệ ×1.0 (không bị khắc chế).",
        "Xâm Lược Mùa diễn ra định kỳ theo năm, tăng độ khó Boss và cho phép dùng Tốc Chiến khi cần dọn nhanh. Hoàn thành mỗi mùa nhận thưởng Công Đức & Linh Thạch đồng thời tăng Ô Nhiễm (hỗ trợ sát thương cho đường Hư Không · Ngoại Vực).",
      ],
    },
    {
      title: "9. Vô Nhai Uyên, Kinh Mạch & Cân Bằng Độ Khó",
      body: [
        "Vô Nhai Uyên (tab Phó Bản): Leo tầng săn thưởng mốc và nâng tiến độ đường Luân Hồi · Vô Nhai (các Boss thủ tầng không thể tốc chiến bỏ qua).",
        "Kinh Mạch (từ Nhân Tiên+): Khuyên dùng chế độ Mở rộng khung lưới +3 vòng ngoài quanh khuôn gốc để lắp thêm nhiều Công Pháp / Pháp Khí.",
        "Cài Đặt → Cân Bằng Độ Khó: Chọn Chuẩn, Cân Bằng hoặc Khiêu Chiến tùy sở thích. Có thể bật thêm Hardcore Mode trong Cài đặt Mod (3–5 Break Bar, giới hạn 2 đan/trận, giảm 50% hồi máu).",
      ],
    },
  ];

  for (const g of guides) {
    const card = el("div", "nl-card");
    card.append(el("strong", null, g.title));
    for (const p of g.body) {
      const div = el("div", "nl-muted", p);
      div.style.marginTop = "4px";
      div.style.lineHeight = "1.5";
      card.append(div);
    }
    container.append(card);
  }
}
