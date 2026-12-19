// Archived snapshot of Ngoại Thần Xâm Lược Mùa (v1.2.1)

// === NT_SEASON_BOSSES ===
export const NT_SEASON_BOSSES = [
  { idx: 0, minRealm: 5, maxRealm: 5, realmVal: 5, tierName: "Hóa Thần", id: "nt_season_hoa_than", enemyId: "enemy.thien_dao_thanh_nhan_nts_0", eventId: "ev.thien_dao_thanh_nhan_nts_0", name: "Hắc Vụ Chi Ảnh · Ngoại Thần Trinh Sát", title: "Tiên phong thăm dò từ vết nứt hư không", baseHp: 65000, baseAtk: 1650, baseDef: 950, bars: 3, rewardCd: 1500, rewardLt: 12000 },
  { idx: 1, minRealm: 6, maxRealm: 6, realmVal: 6, tierName: "Hợp Thể", id: "nt_season_hop_the", enemyId: "enemy.thien_dao_thanh_nhan_nts_1", eventId: "ev.thien_dao_thanh_nhan_nts_1", name: "Huyết Thần Sứ Giả · Ngoại Thần Tế Tư", title: "Kẻ rải huyết chú làm ô uế linh mạch", baseHp: 185000, baseAtk: 3400, baseDef: 1900, bars: 3, rewardCd: 3200, rewardLt: 28000 },
  { idx: 2, minRealm: 7, maxRealm: 8, realmVal: 7, tierName: "Địa / Nhân Tiên", id: "nt_season_dia_tien", enemyId: "enemy.thien_dao_thanh_nhan_nts_2", eventId: "ev.thien_dao_thanh_nhan_nts_2", name: "Vực Ngoại Ma Tướng · Ngoại Thần Thống Lĩnh", title: "Thống soái tiên phong của đạo quân ngoài trời", baseHp: 120000, baseAtk: 1950, baseDef: 1100, bars: 3, rewardCd: 7000, rewardLt: 65000 },
  { idx: 3, minRealm: 9, maxRealm: 11, realmVal: 9, tierName: "Thiên Tiên → Thái Ất", id: "nt_season_thien_tien", enemyId: "enemy.thien_dao_thanh_nhan_nts_3", eventId: "ev.thien_dao_thanh_nhan_nts_3", name: "Tinh Hải Thôn Phệ Giả · Ngoại Thần Chi Chủ", title: "Chủ nhân hắc triều nuốt chửng tinh thần", baseHp: 320000, baseAtk: 4600, baseDef: 2600, bars: 3, rewardCd: 15000, rewardLt: 150000 },
  { idx: 4, minRealm: 12, maxRealm: 99, realmVal: 12, tierName: "Đại La → Thánh Nhân", id: "nt_season_thanh_nhan", enemyId: "enemy.thien_dao_thanh_nhan_nts_4", eventId: "ev.thien_dao_thanh_nhan_nts_4", name: "Vô Diện Chi Hoàng · Chí Cao Ngoại Thần", title: "Tồn tại ngoài thiên đạo khiến vạn giới run rẩy", baseHp: 850000, baseAtk: 10500, baseDef: 5800, bars: 4, rewardCd: 35000, rewardLt: 380000 },
];

export function getSeasonBossForRealm(realm) {
  const r = Number(realm || 0);
  for (const b of NT_SEASON_BOSSES) if (r >= b.minRealm && r <= b.maxRealm) return b;
  return NT_SEASON_BOSSES[0];
}



// === mountNtSeasonDom ===
export function mountNtSeasonDom(container, tuTien, rerender) {
  const run = getRun(tuTien);
  if (!run || !run.nhanVat) { container.append(el("div", null, "Chưa vào kiếp.")); return; }
  const nv = run.nhanVat;
  const md = getMd(run);
  const realm = Number(nv.canhGioi || 0);
  const year = Number(nv.nam || run.nam || 0);
  const st = ensureNtInvasionState(md, year, realm, run, tuTien?.content);
  const boss = getSeasonBossForRealm(realm);
  const mult = getNtInvasionBuffMult(st);

  const head = makeCard(st.active ? "#8b2626" : "#4e5d6c");
  head.append(
    el("strong", null, `⛩ Ngoại Thần Xâm Lược Theo Mùa · Mùa ${st.season}`),
    el("div", null, "Bắt đầu từ Hóa Thần (chu kỳ 500 năm/mùa). Boss xuất hiện ngẫu nhiên trên bản đồ."),
    el("div", null, `Trạng thái: ${st.active ? `Đang Xâm Lược tại [${st.locName || "Chưa rõ"}]` : "Yên Bình"} · Ô nhiễm: ${st.pollution}% · Cường hóa: ×${mult.toFixed(2)} · Đã dẹp: ${st.clearedCount} mùa`)
  );
  if (st.lastLog) {
    const lg = el("div", null, st.lastLog);
    lg.style.cssText = "margin-top:5px;padding:4px 8px;border-radius:5px;background:rgba(139,38,38,.09);color:#4e1818;";
    head.append(lg);
  }
  container.append(head);

  const bc = makeCard("#8b2626");
  bc.append(
    el("strong", null, `Mục tiêu [${boss.tierName}]: ${boss.name}`),
    el("div", null, `${boss.title} · Vị trí: ${st.active ? (st.locName || "Chưa rõ") : "Chưa xuất hiện"} · Thưởng: ${boss.rewardCd.toLocaleString()} CĐ`)
  );
  const row = el("div");
  row.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;";
  row.append(
    mkBtn("📍 Tới Vị Trí", () => callAct(tuTien, "ee_nt_season_fight", { op: "goto" }, rerender), "primary", !st.active),
    mkBtn("Mở Khe Nứt Ngay", () => callAct(tuTien, "ee_nt_season_fight", { op: "summon" }, rerender), "ghost", realm < 5)
  );
  bc.append(row);
  container.append(bc);

  const list = makeCard();
  list.append(el("strong", null, "Bảng Ngoại Thần theo Cảnh Giới"));
  for (const b of NT_SEASON_BOSSES) {
    const r = el("div");
    r.style.cssText = "display:flex;justify-content:space-between;font-size:11.5px;padding:3px 0;border-bottom:1px dashed rgba(92,59,30,.15);";
    r.append(el("span", null, `[${b.tierName}] ${b.name}`), el("span", null, `${b.rewardCd.toLocaleString()} CĐ`));
    list.append(r);
  }
  container.append(list);
}

// ---------- 2. Nâng Cấp Bản Mệnh Pháp Bảo (Hình Thái + Dung Hợp Pháp Khí + Slot + Cộng Hưởng) ----------
let _ntFuseId = "";


