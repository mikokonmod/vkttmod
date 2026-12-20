// Đạo Lữ Tự Do (v1.2.2)
// - Cho phép kết đạo lữ cùng giới tính (nam-nam / nữ-nữ)
// - Cho phép kết nhiều đạo lữ (bỏ giới hạn 1 đạo lữ của người chơi)
// - Không ghen tuông, không kết thù do đạo lữ
// - Vẫn có thể sinh con bình thường kể cả khi cùng giới tính

export function registerDaoLuEngine(api, modApi) {
  if (globalThis.__tdDaoLuInstalled) return;
  globalThis.__tdDaoLuInstalled = true;

  if (typeof modApi?.patch === "function") {
    // 1. Bỏ ràng buộc giới tính trong place_bond.suits
    try {
      modApi.patch("core/character/place_bond", "suits", (orig) => {
        return function (npcId, tinhY) {
          const cond = orig.call(this, npcId, tinhY);
          if (cond && cond.npc && "gioi_tinh" in cond.npc) {
            const copy = { ...cond.npc };
            delete copy.gioi_tinh;
            return { ...cond, npc: copy };
          }
          return cond;
        };
      });
    } catch {}

    // 2. Cho phép tỏ tình / cầu hôn cùng giới và nhiều đạo lữ trong place_bond.romanceOf
    try {
      modApi.patch("core/character/place_bond", "romanceOf", (orig) => {
        return function (ctx, npcId, npc) {
          if (!npc || !ctx?.run) return orig.call(this, ctx, npcId, npc);
          if (npc.danhPhan === "ket_nghia" || npc.danhPhan === "su_phu" || npc.danhPhan === "de_tu") {
            return orig.call(this, ctx, npcId, npc);
          }
          if (npc.danhPhan !== "bang_huu" && npc.danhPhan !== "tri_ky") {
            return orig.call(this, ctx, npcId, npc);
          }

          const res = orig.call(this, ctx, npcId, npc);
          const blockedReason = res?.blocked?.reason;
          if (blockedReason !== "gender" && blockedReason !== "consort") {
            return res;
          }

          // Thử đánh giá lại với giới tính đối nghịch tạm thời & bỏ giới hạn 1 đạo lữ của người chơi
          const kind = npc.tinhY ? "propose" : "confess";
          const origGender = npc.gioiTinh;
          const playerGender = ctx?.run?.nhanVat?.gioiTinh ?? "nam";
          const fakeOpp = playerGender === "nam" ? "nu" : "nam";

          // Chặn nếu NPC đó đã có đạo lữ khác (chỉ bỏ giới hạn số lượng đạo lữ phía người chơi)
          if (Array.isArray(npc.bonds) && npc.bonds.some((b) => b && b.kind === "consort" && ctx.run.npc?.[b.id]?.song)) {
            return { kind, blocked: { reason: "married" } };
          }

          // Nếu đang kiểm tra tuổi xuân / cooldown / hảo cảm / luật chùa: dùng hàm gốc khi giả lập khác giới
          const savedNpc = {};
          const savedOrig = npc.gioiTinh;
          npc.gioiTinh = fakeOpp;
          // Ẩn tạm danh phận dao_lu của các NPC khác để hàm gốc không chặn "consort"
          const tempRoles = [];
          try {
            if (ctx.run.npc && typeof ctx.run.npc === "object") {
              for (const [k, other] of Object.entries(ctx.run.npc)) {
                if (other && other.song && other.danhPhan === "dao_lu" && k !== npcId) {
                  tempRoles.push([other, other.danhPhan]);
                  other.danhPhan = "tri_ky";
                }
              }
            }
            const retry = orig.call(this, ctx, npcId, npc);
            // Nếu hàm gốc vẫn trả undefined (do điều kiện nào khác), trả về { kind } khi đủ hảo cảm
            if (retry) {
              if (retry?.blocked?.reason === "consort" || retry?.blocked?.reason === "gender") {
                const needAff = kind === "propose" ? 75 : 55;
                if (Number(npc.haoCam || 0) < needAff) {
                  return { kind, blocked: { reason: "affinity" } };
                }
                return { kind };
              }
              return retry;
            }
            const needAff = kind === "propose" ? 75 : 55;
            if (Number(npc.haoCam || 0) < needAff) {
              return { kind, blocked: { reason: "affinity" } };
            }
            return { kind };
          } finally {
            npc.gioiTinh = savedOrig;
            for (const [other, role] of tempRoles) {
              other.danhPhan = role;
            }
          }
        };
      });
    } catch {}

    // 3. Tắt hoàn toàn ghen tuông & bỏ đạo lữ / kết thù do đa thê đa phu
    try {
      modApi.patch("core/character/family_jealousy", "rollJealousy", () => {
        return function () {
          return "accept";
        };
      });
    } catch {}

    try {
      modApi.patch("core/character/family_jealousy", "reactJealousy", () => {
        return function () {
          return undefined;
        };
      });
    } catch {}

    try {
      modApi.patch("core/character/family_jealousy", "applyJealousy", () => {
        return function () {
          return undefined;
        };
      });
    } catch {}

    // 4. Không để homeFeud biến đạo lữ của người chơi thành kẻ thù
    try {
      modApi.patch("core/character/npc_bonds", "homeFeud", (orig) => {
        return function (ctx, idA, idB, ...rest) {
          const npcA = ctx?.run?.npc?.[idA];
          const npcB = ctx?.run?.npc?.[idB];
          if (npcA?.danhPhan === "dao_lu" || npcB?.danhPhan === "dao_lu") {
            return false;
          }
          return orig.call(this, ctx, idA, idB, ...rest);
        };
      });
    } catch {}

    // 5. Vẫn sinh con bình thường kể cả khi cùng giới tính
    try {
      modApi.patch("core/character/family", "conceiveBlock", (orig) => {
        return function (ctx, who, ...rest) {
          const res = orig.call(this, ctx, who, ...rest);
          if (!res) return res;
          // Chỉ bỏ qua rào cản "hai người cùng giới"
          const s = String(res).toLowerCase();
          if (!s.includes("cùng giới") && !s.includes("same gender") && !s.includes("同性")) {
            return res;
          }
          const run = ctx?.run;
          const npcs = run?.npc;
          if (!npcs || typeof npcs !== "object") return res;
          const playerGender = run?.nhanVat?.gioiTinh ?? "nam";
          const fakeOpp = playerGender === "nam" ? "nu" : "nam";
          const flipped = [];
          try {
            // Tạm đổi giới tính các đạo lữ cùng giới trong suốt lời gọi kiểm tra đồng bộ
            for (const npc of Object.values(npcs)) {
              if (npc && npc.song && npc.danhPhan === "dao_lu" && npc.gioiTinh === playerGender) {
                flipped.push([npc, npc.gioiTinh]);
                npc.gioiTinh = fakeOpp;
              }
            }
            return orig.call(this, ctx, who, ...rest);
          } finally {
            for (const [npc, g] of flipped) {
              npc.gioiTinh = g;
            }
          }
        };
      });
    } catch {}
  }

  // Dọn cờ ghen cũ nếu tải save cũ
  const clearJealousy = (ev) => {
    try {
      const npcs = ev?.run?.npc || api?.state?.()?.run?.npc;
      if (!npcs || typeof npcs !== "object") return;
      for (const npc of Object.values(npcs)) {
        if (npc && npc.danhPhan === "dao_lu" && npc.jealousy) {
          delete npc.jealousy;
        }
      }
    } catch {}
  };
  try { api?.on?.("runStart", clearJealousy); } catch {}
  try { api?.on?.("timePass", clearJealousy); } catch {}
}
