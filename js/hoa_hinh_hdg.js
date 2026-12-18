export const HDG_MOD_ID = "van_kiep_hoa_do_giam";
export const HDG_REMOTE_BASE = "https://icy-poetry-9ab8.pacifickwok.workers.dev";

const PET_FORM_SPECIES = {
  bach_linh_ho: "linh_ho",
  nhi_vi_linh_ho: "linh_ho",
  tam_vi_linh_ho: "linh_ho",
  cuu_vi_thien_ho: "linh_ho",
  ngan_nguyet_au_lang: "nguyet_lang",
  ban_nguyet_lang: "nguyet_lang",
  nguyet_anh_lang: "nguyet_lang",
  ngan_nguyet_lang: "nguyet_lang",
  bach_van_au_ho: "bach_van_ho",
  bach_van_thieu_ho: "bach_van_ho",
  bach_van_ho: "bach_van_ho",
  bach_van_manh_ho: "bach_van_ho",
  bach_ngach_ho: "bach_van_ho",
  kim_mao_thu: "kim_thu",
  giao_kim_thu: "kim_thu",
  thuc_kim_thu: "kim_thu",
  tang_kim_thu: "kim_thu",
  thon_kim_thu_ton: "kim_thu",
  thanh_ngoc_linh_xa: "thanh_lan",
  thanh_lan_xa: "thanh_lan",
  thanh_lan_giao: "thanh_lan",
  bach_hac_linh: "bach_hac",
  lang_van_hac: "bach_hac",
  dan_dinh_hac: "bach_hac",
  cuu_cao_tien_hac: "bach_hac",
  hoa_nha: "kim_o",
  xich_vu_nha: "kim_o",
  tam_tuc_xich_nha: "kim_o",
  xich_kim_o: "kim_o",
  kim_o_huyet_due: "kim_o",
  mac_ngoc_linh_mieu: "linh_mieu",
  tam_menh_linh_mieu: "linh_mieu",
  luc_menh_linh_mieu: "linh_mieu",
  cuu_menh_huyen_mieu: "linh_mieu",
  thanh_nguu_au_tu: "thanh_nguu",
  thanh_nguu_doc: "thanh_nguu",
  thanh_giac_nguu: "thanh_nguu",
  thanh_nguu: "thanh_nguu",
  cam_ly_au_ngu: "cam_ly",
  cam_ly: "cam_ly",
  tam_bao_au_dieu: "tam_bao_dieu",
  tam_bao_dieu: "tam_bao_dieu",
  xich_diem_au_cau: "xich_diem_cau",
  xich_diem_cau: "xich_diem_cau",
  tu_dien_au_hau: "tu_dien_hau",
  tu_dien_hau: "tu_dien_hau",
  thanh_dieu_au_so: "thanh_dieu",
  thanh_dieu: "thanh_dieu",
  thuc_thiet_au_thu: "thuc_thiet_thu",
  thuc_thiet_thu: "thuc_thiet_thu",
  bach_trach_au_thu: "bach_trach",
  bach_trach: "bach_trach",
  huyen_duc_au_buc: "huyen_duc_buc",
  huyen_duc_buc: "huyen_duc_buc",
  ngan_giac_loc: "ngan_giac_loc",
  ngoc_tho: "ngoc_tho",
  da_anh_kieu: "da_anh_kieu",
};

function checkModCollection(col) {
  if (!col) return false;
  if (typeof col.has === "function" && col.has(HDG_MOD_ID)) {
    const v = col.get(HDG_MOD_ID);
    return !v || v.enabled !== false;
  }
  if (Array.isArray(col)) {
    return col.some((x) => x === HDG_MOD_ID || (x && typeof x === "object" && x.id === HDG_MOD_ID && x.enabled !== false));
  }
  if (typeof col === "object") {
    const v = col[HDG_MOD_ID];
    if (v !== undefined) return !v || v.enabled !== false;
  }
  return false;
}

export function isHdgModActive(tt) {
  try {
    const sources = [
      tt?.mods,
      tt?.game?.mods,
      tt?.game?.store?.getState?.()?.run?.mods,
      globalThis.__tuTienMods,
    ];
    for (const s of sources) {
      if (checkModCollection(s)) return true;
    }
    try {
      if (tt?.state?.()?.run?.mods && checkModCollection(tt.state().run.mods)) return true;
    } catch {}
  } catch {}
  return false;
}

function fallbackEnemyForm(tpl, name, gioi) {
  const k = `${String(tpl || "")} ${String(name || "")}`.toLowerCase();
  if (gioi === "nu") {
    if (/(phuong_hoang|hac|dieu|chim|ung)/.test(k)) return "hh_phuong_hoang_nu";
    if (/(ngoc_tho|linh_loc|ky_lan|duoc_tinh|moc_linh|tho)/.test(k)) return "hh_ngoc_tho_nu";
    if (/(ngo_cong|nhen|trung|bien_buc|thiem|chuot|doc|xa|ran)/.test(k)) return "hh_doc_trung_nu";
    return "hh_cuu_vi_nu";
  }
  if (/(kim_si|thu_dieu|tam_bao|yeu_ung|hac|chim)/.test(k)) return "hh_kim_si_nam";
  if (/(thanh_long|giao|xa|sa_tich|thuy|ngu|ca)/.test(k)) return "hh_thanh_long_nam";
  if (/(huyen_vu|quy|nguu|thach|giac|rua)/.test(k)) return "hh_huyen_vu_nam";
  return "hh_bach_ho_nam";
}

export function resolveHdgHoaHinhUrls(fam, hhEntry) {
  if (!fam) return null;
  const tpl = String(fam.template || "").replace(/^enemy\./, "");
  const gioi = hhEntry?.gioi === "nu" ? "nu" : "nam";
  const species = PET_FORM_SPECIES[tpl];
  let relBody = "";
  let relAvatar = "";
  if (species) {
    const di = (Number(fam.aptitude) || 0) >= 5 ? "di_" : "";
    relBody = `ui/hh_body/hh_${species}_${di}${gioi}.webp`;
    relAvatar = `ui/hh_avatar/hh_${species}_${di}${gioi}.webp`;
  } else {
    const form = fallbackEnemyForm(tpl, fam.ten || fam.name, gioi);
    relBody = `ui/enemy_body/${form}.webp`;
    relAvatar = `ui/enemy_avatar/${form}.webp`;
  }
  return {
    relBody,
    relAvatar,
    bodyUrl: `${HDG_REMOTE_BASE}/${relBody}`,
    avatarUrl: `${HDG_REMOTE_BASE}/${relAvatar}`,
  };
}

export function disableHdgOwnHoaHinh(run) {
  try {
    const hdgData = run?.modData?.[HDG_MOD_ID];
    if (!hdgData || typeof hdgData !== "object") return false;
    const hh = hdgData.hoa_hinh;
    if (!hh || typeof hh !== "object") return false;
    hh.disabled = true;
    if (hh.pets && typeof hh.pets === "object") {
      for (const p of Object.values(hh.pets)) {
        if (p && typeof p === "object") p.active = false;
      }
    }
    return true;
  } catch {
    return false;
  }
}

function mapReactImgs(node, R, fn) {
  if (!node || typeof node !== "object") return node;
  if (Array.isArray(node)) {
    let changed = false;
    const out = node.map((c) => {
      const next = mapReactImgs(c, R, fn);
      if (next !== c) changed = true;
      return next;
    });
    return changed ? out : node;
  }
  if (node.type === "img") return fn(node);
  const children = node.props?.children;
  if (!children) return node;
  const nextChildren = mapReactImgs(children, R, fn);
  return nextChildren !== children ? R.cloneElement(node, null, nextChildren) : node;
}

export function installHdgHoaHinhOverride(m, tt, getRun, isEnabled, getFamId) {
  let activeWrapper = null;
  let stagePatched = false;

  const applyPortraitPatch = () => {
    try {
      const ca = tt.core?.["hud/art/combatArt"];
      if (activeWrapper && ca && ca.familiarPortrait === activeWrapper) return;
      m.patch("hud/art/combatArt", "familiarPortrait", (goc) => {
        const fn = (content, fam) => {
          try {
            if (isEnabled() && isHdgModActive(tt) && fam) {
              const run = getRun();
              const fid = getFamId(fam);
              const hh = run?.modData?.thien_dao_thanh_nhan?.hoaHinh?.pets?.[fid];
              if (hh && hh.active) {
                const urls = resolveHdgHoaHinhUrls(fam, hh);
                if (urls?.bodyUrl) return urls.bodyUrl;
              }
            }
          } catch {}
          return goc(content, fam);
        };
        activeWrapper = fn;
        return fn;
      });
    } catch {}
  };

  const applyStagePatch = () => {
    if (stagePatched) return;
    stagePatched = true;
    try {
      m.patch("hud/screens/combat/CombatStage", "Portrait", (Goc) => (props) => {
        const tree = Goc(props);
        const R = tt.React;
        if (!R || !isEnabled() || !isHdgModActive(tt)) return tree;
        return mapReactImgs(tree, R, (img) => {
          const src = String(img.props?.src || "");
          if (!src.includes("/ui/hh_body/") && !src.includes("/ui/enemy_body/hh_")) return img;
          const cls = String(img.props?.className || "");
          if (cls.includes("hdg-quay-phai")) return img;
          return R.cloneElement(img, {
            className: [cls, "hdg-stage-body", "hdg-quay-phai"].filter(Boolean).join(" "),
            style: { ...(img.props?.style || {}), "--hdg-lift": "0%", "--hdg-scale": "1" },
          });
        });
      });
    } catch {}
  };

  applyPortraitPatch();
  applyStagePatch();

  try {
    setTimeout(() => { // no ready event in game API
      applyPortraitPatch();
      applyStagePatch();
      try {
        const run = getRun();
        if (run && isHdgModActive(tt)) disableHdgOwnHoaHinh(run);
      } catch {}
    });
  } catch {}

  // In case Hoa Do Giam finishes an async remote auto-update after boot/ready
  try {
    setTimeout(() => {
      applyPortraitPatch();
      try {
        const run = getRun();
        if (run && isHdgModActive(tt)) disableHdgOwnHoaHinh(run);
      } catch {}
    }, 1500);
  } catch {}
}
