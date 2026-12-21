// Hồi sinh NPC đã khuất (v1.2.2)
// - Tiêu hao 10.000 Công Đức mỗi lần hồi sinh
// - Đưa NPC về vị trí hiện tại của nhân vật (run.viTri)
// - Cộng +100 năm thọ nguyên (và đảm bảo đủ thọ nguyên để sống tiếp ít nhất 100 năm kể từ năm hiện tại)
// - Giữ nguyên quan hệ cũ lưu trong save (danhPhan, haoCam, bonds, tinhY, master, exMaster, exPupil, generation, pinned, ...)

import { applyCongDuc } from "./cong_duc_engine.js";
import { markNpcRevivedMemory } from "./npc_living_engine.js";

export const REVIVE_CONG_DUC_COST = 10000;

const BASE_THO_NGUYEN = [
  70, 120, 280, 550, 1100, 2200,
  3500, 5000, 7000, 10000, 15000, 22000,
  32000, 45000, 65000, 90000, 130000, 200000,
];

const REALM_NAMES = [
  "Phàm Nhân", "Luyện Khí", "Trúc Cơ", "Kết Đan", "Nguyên Anh", "Hóa Thần",
  "Nhân Tiên", "Địa Tiên", "Thần Tiên", "Thiên Tiên", "Chân Tiên", "Huyền Tiên",
  "Kim Tiên", "Thái Ất Kim Tiên", "Đại La Kim Tiên", "Chuẩn Thánh", "Thánh Nhân", "Hỗn Nguyên Đại La",
];

const REL_LABELS = {
  dao_lu: "Đạo lữ",
  concubine: "Đạo thiếp",
  su_phu: "Sư phụ",
  de_tu: "Đồ đệ",
  tri_ky: "Tri kỷ",
  ket_nghia: "Kết nghĩa",
  bang_huu: "Bằng hữu",
  ke_thu: "Kẻ thù",
  tu_thu: "Tử thù",
  hiem_khich: "Hiềm khích",
  phan_boi: "Phản bội",
};

function getBaseLifespan(npc) {
  const cg = Math.max(0, Math.floor(Number(npc?.canhGioi || 0)));
  if (cg === 0 && Number(npc?.mortalLifespan) > 0) {
    return Number(npc.mortalLifespan);
  }
  const base = BASE_THO_NGUYEN[Math.min(cg, BASE_THO_NGUYEN.length - 1)] || 70;
  const raceMult = npc?.race === "quy" ? 1.5 : npc?.race ? 1.2 : 1;
  const bloodMult = npc?.bloodline ? 1.15 : 1;
  return Math.round(base * raceMult * bloodMult);
}

export function getNpcDisplayName(npc) {
  if (!npc) return "Vô Danh";
  const ho = npc.ho ? String(npc.ho).trim() : "";
  const ten = npc.ten ? String(npc.ten).trim() : "";
  if (ho && ten && !ten.startsWith(ho)) return `${ho} ${ten}`;
  return ten || ho || "Vô Danh";
}

export function getNpcRelLabel(npc) {
  if (!npc) return "Quen biết";
  if (npc.exMaster && !["ke_thu", "tu_thu", "hiem_khich", "phan_boi", "dao_lu"].includes(npc.danhPhan || "")) {
    return "Ân sư";
  }
  return REL_LABELS[npc.danhPhan] || "Quen biết";
}

export function listDeceasedNpcs(run) {
  if (!run?.npc || typeof run.npc !== "object") return [];
  const out = [];
  for (const [id, npc] of Object.entries(run.npc)) {
    if (!npc || npc.song) continue;
    if (npc.chuaGap) continue;
    out.push({
      id,
      npc,
      name: getNpcDisplayName(npc),
      realm: REALM_NAMES[Math.min(Math.max(0, Math.floor(Number(npc.canhGioi || 0))), REALM_NAMES.length - 1)] || "Phàm Nhân",
      gender: npc.gioiTinh === "nu" ? "Nữ" : "Nam",
      rel: getNpcRelLabel(npc),
      namMat: npc.namMat !== undefined ? Math.floor(Number(npc.namMat)) : undefined,
      biGiet: Boolean(npc.biGiet),
    });
  }
  out.sort((a, b) => (b.namMat ?? -1) - (a.namMat ?? -1));
  return out;
}

export function getCurrentCongDuc(run, ensureRootStore, ensureDaoState) {
  if (!run?.nhanVat) return 0;
  const nv = run.nhanVat;
  let daoCd = 0;
  try {
    const dao = ensureDaoState(ensureRootStore(run));
    daoCd = Number(dao?.congDuc || 0);
  } catch {}
  return Math.max(0, Math.round(Math.max(Number(nv.congDuc || 0), daoCd)));
}

export function reviveNpc(run, npcId, api, ensureRootStore, ensureDaoState) {
  if (!run || run.ketThuc || !run.nhanVat) {
    return { ok: false, msg: "Chưa có dữ liệu kiếp chơi hiện tại." };
  }
  const npc = run.npc?.[npcId];
  if (!npc) return { ok: false, msg: "Không tìm thấy NPC trong save." };
  if (npc.song) return { ok: false, msg: `${getNpcDisplayName(npc)} vẫn còn sống.` };

  const curCd = getCurrentCongDuc(run, ensureRootStore, ensureDaoState);
  if (curCd < REVIVE_CONG_DUC_COST) {
    return {
      ok: false,
      msg: `Không đủ Công Đức (cần ${REVIVE_CONG_DUC_COST.toLocaleString("vi-VN")}, hiện có ${curCd.toLocaleString("vi-VN")}).`,
    };
  }

  const name = getNpcDisplayName(npc);
  const nowYear = Number(run.nam || 0);
  const slot = run.viTri;

  // Trừ đúng 10.000 Công Đức qua applyCongDuc (đồng bộ cả nv.congDuc & dao.congDuc)
  try {
    const root = ensureRootStore(run);
    applyCongDuc(run, -REVIVE_CONG_DUC_COST, `Hồi sinh ${name}`, "hoi_sinh", api, ensureRootStore, ensureDaoState, root);
  } catch {
    const nv = run.nhanVat;
    nv.congDuc = Math.max(0, curCd - REVIVE_CONG_DUC_COST);
  }

  // Bật lại trạng thái sống & dọn dấu vết tử vong
  // Giữ nguyên mọi trường quan hệ: danhPhan, haoCam, bonds, tinhY, master, exMaster, exPupil, generation, pinned...
  npc.song = true;
  delete npc.namMat;
  delete npc.deathCause;
  delete npc.biGiet;
  delete npc.killedBy;
  delete npc.trip;

  // Giữ nguyên phủ đệ/nhà ở cũ (npc.home); chỉ cập nhật noiO/seen về vị trí hiện tại để gặp ngay
  if (!npc.home) {
    let fallbackHome = slot || undefined;
    try {
      const fam = run.family?.members;
      if (Array.isArray(fam) && fam.includes(npcId)) {
        for (const mid of fam) {
          if (mid === npcId) continue;
          const m = run.npc?.[mid];
          if (m && m.song && m.home) { fallbackHome = m.home; break; }
        }
      }
    } catch {}
    if (fallbackHome) npc.home = fallbackHome;
  }
  if (slot) {
    npc.noiO = slot;
    npc.namGapCuoi = nowYear;
    npc.seen = {
      year: Math.floor(nowYear),
      slot,
      canhGioi: Number(npc.canhGioi || 0),
      tieuCanhGioi: Number(npc.tieuCanhGioi || 0),
      via: "gap",
    };
  }

  // Khôi phục lại ghế nhân sự trong tông môn / gia tộc (run.factionSeats) nếu NPC vẫn thuộc thế lực
  let restoredSeat = null;
  try {
    if (npc.theLuc && npc.factionRank) {
      run.factionSeats = run.factionSeats || {};
      const seats = run.factionSeats[npc.theLuc] || (run.factionSeats[npc.theLuc] = {});
      let existingKey = null;
      for (const [k, v] of Object.entries(seats)) {
        if (v === npcId) { existingKey = k; break; }
      }
      if (existingKey) {
        npc.seat = existingKey;
        restoredSeat = existingKey;
      } else if (npc.seat && !seats[npc.seat]) {
        seats[npc.seat] = npcId;
        restoredSeat = npc.seat;
      } else {
        for (let idx = 0; idx < 100; idx++) {
          const cand = `${npc.factionRank}.${idx}`;
          if (!seats[cand]) {
            seats[cand] = npcId;
            npc.seat = cand;
            restoredSeat = cand;
            break;
          }
        }
      }
    }
  } catch {}

  // Cộng +100 năm thọ nguyên và đảm bảo sống tiếp tối thiểu 100 năm từ năm hiện tại
  const baseTho = getBaseLifespan(npc);
  const curExtra = Math.max(0, Number(npc.extraLifespan || 0));
  const age = Math.max(0, nowYear - Number(npc.namSinh || 0));
  const minExtraToLive100 = Math.max(0, Math.ceil(age - baseTho + 100));
  npc.extraLifespan = Math.max(curExtra + 100, minExtraToLive100);

  try { markNpcRevivedMemory(run, npcId); } catch {}

  return {
    ok: true,
    name,
    msg: `✨ Đã hồi sinh ${name} (+100 năm thọ nguyên, giữ nguyên quan hệ & phủ đệ${restoredSeat ? `, khôi phục ghế ${restoredSeat}` : ""}!`,
  };
}

export function mountNpcReviveDom(container, api, run, helpers, onRefresh) {
  if (!container || !run || run.ketThuc || !run.nhanVat) return;
  const { ensureRootStore, ensureDaoState, el } = helpers;
  const ne = el || ((tag, cls, txt) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (txt !== undefined) node.textContent = txt;
    return node;
  });

  const dead = listDeceasedNpcs(run);
  const curCd = getCurrentCongDuc(run, ensureRootStore, ensureDaoState);

  const card = ne("div", "nl-card gold");
  card.style.marginTop = "8px";

  const head = ne("div", "nl-row");
  head.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;cursor:pointer;";
  head.append(
    ne("strong", "", `🕊️ Cải Tử Hoàn Sinh · NPC Đã Khuất (${dead.length})`),
    ne("span", "nl-muted", `Giá: ${REVIVE_CONG_DUC_COST.toLocaleString("vi-VN")} CĐ`)
  );
  card.appendChild(head);

  const body = ne("div", "");
  body.style.marginTop = "6px";
  body.appendChild(
    ne(
      "div",
      "nl-muted",
      `Dùng 10.000 Công Đức để hồi sinh NPC ngay tại vị trí hiện tại, +100 năm thọ nguyên và giữ nguyên quan hệ cũ (hiện có: ${curCd.toLocaleString("vi-VN")} CĐ).`
    )
  );

  if (!dead.length) {
    body.appendChild(ne("div", "nl-muted", "Hiện chưa có NPC đã khuất nào trong Nhân mạch."));
  } else {
    const listWrap = ne("div", "");
    listWrap.style.cssText = "margin-top:6px;max-height:220px;overflow:auto;display:flex;flex-direction:column;gap:6px;";
    for (const item of dead) {
      const row = ne("div", "");
      row.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;background:rgba(255,250,240,0.7);border:1px solid rgba(138,126,107,0.3);";
      const info = ne("div", "");
      const meta = [
        item.realm,
        item.gender,
        item.rel,
        item.namMat !== undefined ? `Mất năm ${item.namMat}` : "",
      ].filter(Boolean).join(" · ");
      info.append(
        ne("strong", "", item.name),
        ne("div", "nl-muted", meta)
      );

      const btn = ne("button", "nl-btn primary", "Hồi sinh");
      btn.type = "button";
      btn.style.cssText = "white-space:nowrap;flex-shrink:0;";
      btn.disabled = curCd < REVIVE_CONG_DUC_COST;
      btn.onclick = () => {
        const res = reviveNpc(run, item.id, api, ensureRootStore, ensureDaoState);
        try {
          api?.ui?.toast?.(res.msg);
        } catch {}
        if (typeof onRefresh === "function") onRefresh();
      };
      row.append(info, btn);
      listWrap.appendChild(row);
    }
    body.appendChild(listWrap);
  }

  let open = true;
  head.onclick = () => {
    open = !open;
    body.style.display = open ? "" : "none";
  };

  card.appendChild(body);
  container.appendChild(card);
}
