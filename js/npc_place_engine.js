// Ghi đè mục "Chỗ ở" trong Nhân mạch bằng vị trí hiện tại thật của NPC (v1.2.2)
// Hook trực tiếp core/character/nhan_mach_view (placeLine + relationInfo)
// Chỉ ghi đè trường `info.place`, không làm lộ cảnh giới/tuổi hay đổi dấu ghim bản đồ.

export function registerNpcPlaceEngine(modApi) {
  if (globalThis.__tdNpcPlaceInstalled) return;
  globalThis.__tdNpcPlaceInstalled = true;

  if (typeof modApi?.patch !== "function") return;

  let origPlaceLine = null;

  // 1. Lấy tham chiếu hàm gốc placeLine(ctx, npc, invitedOnly) của game
  try {
    modApi.patch("core/character/nhan_mach_view", "placeLine", (orig) => {
      origPlaceLine = orig;
      return function (...args) {
        return orig.apply(this, args);
      };
    });
  } catch (e) {
    console.warn("[thien_dao_thanh_nhan] patch placeLine err:", e);
  }

  // 2. Ghi đè info.place trong relationInfo bằng chỗ ở hiện tại thật của NPC
  try {
    modApi.patch("core/character/nhan_mach_view", "relationInfo", (orig) => {
      return function (ctx, npcId, npc) {
        const info = orig.call(this, ctx, npcId, npc);
        if (!info || !npc?.song || info.place?.invited || !origPlaceLine) {
          return info;
        }
        try {
          const livePlace = origPlaceLine(ctx, npc, false);
          if (livePlace && livePlace.text && livePlace.slot) {
            return {
              ...info,
              place: {
                ...livePlace,
                invited: false,
                stale: false,
              },
            };
          }
        } catch {}
        return info;
      };
    });
  } catch (e) {
    console.warn("[thien_dao_thanh_nhan] patch relationInfo err:", e);
  }
}
