import { getSubItemId } from "./qol_community_engine.js";

export const VNU_HA_GIOI_POS = { x: 1920, y: 1090 };
export const VNU_TIEN_GIOI_POS = { x: 3480, y: 1120 };
export const VNU_OPEN_YEAR = 250;
export const VNU_HA_RESET_YEARS = 1000;
export const VNU_TIEN_RESET_YEARS = 10000;
export const VNU_MAX_FLOOR = 148;
export const VNU_HU_ANH_START = 149;
export const VNU_GATE_STEP = 4;

export const FGO_BUFFS = [
 {
  id: "fgo_arts",
  ten: "Lam Ấn · Linh Lực Phóng Xuất",
  desc: "Công pháp & chiêu thức tăng +25% sát thương; mỗi lượt hồi thêm +8% Linh Lực.",
  dmgMul: 1.25,
  spiritPerTurnPct: 0.08,
 },
 {
  id: "fgo_buster",
  ten: "Hồng Ấn · Cuồng Bạo Trấn Áp",
  desc: "Đòn đánh thường & Pháp khí tăng +30% sát thương tổng thể.",
  dmgMul: 1.3,
 },
 {
  id: "fgo_quick",
  ten: "Lục Ấn · Tốc Đánh Lưu Chuyển",
  desc: "Tăng +18% sát thương bùng nổ và +12% khả năng né/giảm sát thương nhận vào.",
  dmgMul: 1.18,
  takenMul: 0.88,
 },
 {
  id: "fgo_np_seal",
  ten: "Pháp Bảo Giải Phóng (Tụ Linh)",
  desc: "Giảm 15% sát thương nhận vào trong suốt trận và tăng +15% uy lực tuyệt kỹ.",
  dmgMul: 1.15,
  takenMul: 0.85,
 },
 {
  id: "fgo_guts",
  ten: "Bất Khuất Tái Sinh (Hộ Mệnh)",
  desc: "Mỗi tầng 1 lần, khi chịu sát thương chí tử sẽ giữ lại 15% Khí Huyết tối đa.",
  hasGuts: true,
 },
 {
  id: "fgo_merlin",
  ten: "Thần Đạo Gia Trì",
  desc: "Tăng +25% hiệu quả hồi phục đan dược giữa trận và +15% sát thương phe ta.",
  dmgMul: 1.15,
  healMul: 1.25,
 },
];

export const FGO_DEBUFFS = [
 {
  id: "fgo_debuff_heal",
  ten: "Ám Chướng Tuyệt Hồi",
  desc: "Giảm 30% lượng hồi máu trong trận (Hardcore: giảm 45%).",
  healMulNormal: 0.7,
  healMulHc: 0.55,
 },
 {
  id: "fgo_debuff_crit",
  ten: "Thiên Uy Áp Chế",
  desc: "Địch trong Vô Nhai Uyên tăng +15% sát thương (Hardcore: +30%).",
  enemyAtkNormal: 1.15,
  enemyAtkHc: 1.3,
 },
 {
  id: "fgo_debuff_burn",
  ten: "Hỗn Độn Viêm Chướng",
  desc: "Đầu lượt địch, phe ta chịu thiêu đốt nhẹ 3% MaxHP (Hardcore: 5%).",
  burnPctNormal: 0.03,
  burnPctHc: 0.05,
 },
 {
  id: "fgo_debuff_spirit",
  ten: "Trệ Linh Kết Giới",
  desc: "Boss hồi +10% Linh Lực mỗi lượt (Hardcore: +20%).",
  enemySpiritNormal: 0.1,
  enemySpiritHc: 0.2,
 },
 {
  id: "fgo_debuff_armor",
  ten: "Hư Không Thiết Bích",
  desc: "Địch giảm 15% sát thương phải nhận (Hardcore: 25%).",
  enemyCutNormal: 0.15,
  enemyCutHc: 0.25,
 },
 {
  id: "fgo_debuff_cursed",
  ten: "Hắc Nê Ô Nhiễm",
  desc: "Đòn đánh của Boss có tỷ lệ gây Phá Giáp / Trúng Độc (Hardcore mạnh hơn).",
  applyMud: true,
 },
];

// Cơ chế Thủ Lĩnh đa tầng Khí Huyết & Phá Cảnh kỹ năng tại Vô Nhai Uyên
export const VNU_FGO_ARCHETYPES = [
 {
  id: "cernunnos",
  ten: "U Uyên Cổ Thú",
  battleStart: {
   ten: "Trùng Điệp Ách Chú",
   desc: "Khởi đầu với 4 tầng Nguyền Rủa (HC: 6 tầng). Mỗi tầng tăng +3% Công & +3% Kháng sát thương.",
  },
  dmgCutNormal: 0.1,
  dmgCutHc: 0.18,
  initCurseNormal: 4,
  initCurseHc: 6,
  cursePerStack: 0.03,
  breakSkills: [
   { ten: "Nguyền Rủa Phong Ấn", desc: "Cộng +3 tầng Nguyền Rủa và gây Phá Giáp phe ta 2 lượt.", addCurse: 3, playerDebuff: "sunder" },
   { ten: "Cơn Thịnh Nộ Đáy Vực", desc: "Cộng +4 tầng Nguyền Rủa, tăng mạnh sát thương và rút 15% Linh Lực phe ta.", addCurse: 4, drainSpiritPct: 0.15 },
   { ten: "Hắc Ám Nuốt Chửng", desc: "Cộng +5 tầng Nguyền Rủa, xóa buff phòng thủ và gắn Thiêu Đốt 3 lượt.", addCurse: 5, stripBuffs: true, playerDebuff: "burn" },
  ],
 },
 {
  id: "ort",
  ten: "Thái Cổ Tinh Khôi",
  battleStart: {
   ten: "Xâm Thực Dị Tinh",
   desc: "Hút 10% (HC: 18%) Khí Huyết phe ta đầu trận; kháng 15% (HC: 25%) mọi sát thương.",
  },
  dmgCutNormal: 0.15,
  dmgCutHc: 0.25,
  startHpDrainNormal: 0.1,
  startHpDrainHc: 0.18,
  breakSkills: [
   { ten: "Hấp Tinh Hư Vô", desc: "Hút 20% Linh Lực phe ta và tăng +10% Kháng sát thương vĩnh viễn.", drainSpiritPct: 0.2, addDmgCut: 0.1 },
   { ten: "Hắc Báo Hư Không", desc: "Xóa sạch buff phe ta và gây Xuất Huyết / Thiêu Đốt 3 lượt.", stripBuffs: true, playerDebuff: "burn" },
   { ten: "Tia Bức Xạ Tận Thế", desc: "Tăng +12% Kháng sát thương và Phá Giáp toàn đội 3 lượt.", addDmgCut: 0.12, playerDebuff: "sunder" },
   { ten: "Diệt Thế Tinh Thể", desc: "Gắn Thiêu Đốt mạnh và nạp đầy Linh Lực boss.", playerDebuff: "burn", bossSpiritGain: 60 },
  ],
 },
 {
  id: "demeter",
  ten: "Nguyên Sơ Thánh Mẫu",
  battleStart: {
   ten: "Ngụy Bất Tử EX",
   desc: "Cuối mỗi lượt địch hồi 3% (HC: 5%) Khí Huyết tối đa và kháng 15% (HC: 22%) sát thương.",
  },
  dmgCutNormal: 0.15,
  dmgCutHc: 0.22,
  regenPctNormal: 0.03,
  regenPctHc: 0.05,
  hasGutsOnLastBar: true,
  breakSkills: [
   { ten: "Mẫu Thần Bi Thương I", desc: "Xóa buff tấn công phe ta và nạp +45 Linh Lực boss.", stripBuffs: true, bossSpiritGain: 45 },
   { ten: "Mẫu Thần Bi Thương II", desc: "Hồi 12% Khí Huyết, tăng +15% Công và gây Phá Giáp.", bossHealPct: 0.12, addAtkMul: 0.15, playerDebuff: "sunder" },
   { ten: "Thần Vực Tái Sinh", desc: "Kích hoạt Bất Khuất (Hộ Mệnh 1 lần, giữ 18% HP) khi bị đánh gục.", grantGuts: 0.18 },
  ],
 },
 {
  id: "koyanskaya",
  ten: "Bạch Hồ Yêu Vương",
  battleStart: {
   ten: "Phá Pháp Hộ Thể",
   desc: "Tăng +12% (HC: +22%) sát thương gây ra và giảm 10% (HC: 18%) sát thương nhận vào.",
  },
  dmgCutNormal: 0.1,
  dmgCutHc: 0.18,
  atkMulNormal: 1.12,
  atkMulHc: 1.22,
  breakSkills: [
   { ten: "Băng Hỏa Thế Kỷ", desc: "Gây Phá Giáp phe ta 3 lượt và nạp đầy Linh Lực boss.", playerDebuff: "sunder", bossSpiritGain: 55 },
   { ten: "Đảo Lộn Quân Giới", desc: "Tăng +15% Công vĩnh viễn và xóa buff phe ta.", addAtkMul: 0.15, stripBuffs: true },
   { ten: "Luân Hồi Thú Vương", desc: "Nhận Bất Khuất (Hộ Mệnh 1 lần, giữ 15% HP) và tăng +20% Công.", grantGuts: 0.15, addAtkMul: 0.2 },
  ],
 },
 {
  id: "arjuna_alter",
  ten: "Phá Diệt Thiên Tôn",
  battleStart: {
   ten: "Thần Tính Phản Hồi",
   desc: "Miễn nhiễm hiệu ứng xấu 2 lượt đầu (HC: 4 lượt) và giảm 18% (HC: 28%) sát thương nhận vào.",
  },
  dmgCutNormal: 0.18,
  dmgCutHc: 0.28,
  immuneTurnsNormal: 2,
  immuneTurnsHc: 4,
  breakSkills: [
   { ten: "Hủy Diệt Vạn Tượng I", desc: "Tăng +25% Công và gây Phá Giáp phe ta 2 lượt.", addAtkMul: 0.25, playerDebuff: "sunder" },
   { ten: "Hủy Diệt Vạn Tượng II", desc: "Nạp đầy Linh Lực boss và xóa sạch buff phe ta.", bossSpiritGain: 75, stripBuffs: true },
   { ten: "Ma Ha Ba La", desc: "Tăng +30% Công và gắn Thiêu Đốt 3 lượt.", addAtkMul: 0.3, playerDebuff: "burn" },
  ],
 },
 {
  id: "morgan",
  ten: "Băng Phách Ma Hậu",
  battleStart: {
   ten: "Vương Quyền Bất Diệt",
   desc: "Mỗi lượt tự xóa 2 debuff bản thân và kháng 12% (HC: 22%) sát thương.",
  },
  dmgCutNormal: 0.12,
  dmgCutHc: 0.22,
  dispelPerTurn: 2,
  breakSkills: [
   { ten: "Tuyệt Vọng Mùa Đông", desc: "Xóa buff phe ta và gây Phá Giáp 2 lượt.", stripBuffs: true, playerDebuff: "sunder" },
   { ten: "Ngươi Còn Chịu Được Bao Lâu?", desc: "Từ nay mỗi lượt cộng thêm +6% Công (tối đa +60%) và rút 15% Linh Lực phe ta.", enableAtkRamp: 0.06, drainSpiritPct: 0.15 },
   { ten: "Tàn Ảnh Phán Quyết", desc: "Gắn Thiêu Đốt và nạp +50 Linh Lực boss.", playerDebuff: "burn", bossSpiritGain: 50 },
  ],
 },
 {
  id: "surtr",
  ten: "Cửu U Viêm Đế",
  battleStart: {
   ten: "Diệt Thần Chi Hỏa",
   desc: "Mỗi lượt thiêu đốt nhẹ phe ta 2.5% (HC: 4.5%) Khí Huyết tối đa.",
  },
  dmgCutNormal: 0.12,
  dmgCutHc: 0.2,
  burnPctNormal: 0.025,
  burnPctHc: 0.045,
  breakSkills: [
   { ten: "Tàn Hỏa Chi Mạt", desc: "Xóa sạch buff phe ta và gắn Thiêu Đốt 3 lượt.", stripBuffs: true, playerDebuff: "burn" },
   { ten: "Viêm Hoàng Phá Giới", desc: "Gây Phá Giáp 3 lượt và tăng +20% Công boss.", playerDebuff: "sunder", addAtkMul: 0.2 },
   { ten: "Hoàng Hôn Chư Thần", desc: "Hút 20% Linh Lực phe ta và tăng +10% Kháng sát thương.", drainSpiritPct: 0.2, addDmgCut: 0.1 },
  ],
 },
 {
  id: "kiara",
  ten: "Vạn Dục Ma Tôn",
  battleStart: {
   ten: "Dục Hải Vô Biên",
   desc: "Tăng +12% (HC: +20%) sát thương gây ra và kháng 12% (HC: 22%) sát thương.",
  },
  dmgCutNormal: 0.12,
  dmgCutHc: 0.22,
  atkMulNormal: 1.12,
  atkMulHc: 1.2,
  breakSkills: [
   { ten: "Vũ Khúc Diệt Tâm", desc: "Rút 20% Linh Lực phe ta và hồi 10% Khí Huyết boss.", drainSpiritPct: 0.2, bossHealPct: 0.1 },
   { ten: "Mị Hoặc Thần Hồn", desc: "Xóa buff phe ta và gây Phá Giáp 3 lượt.", stripBuffs: true, playerDebuff: "sunder" },
   { ten: "Ma Vực Vạn Dục", desc: "Gắn Thiêu Đốt, hồi 12% HP và tăng +20% Công.", playerDebuff: "burn", bossHealPct: 0.12, addAtkMul: 0.2 },
  ],
 },
];

// Bảng mốc thưởng tầng cao nhất tại Vô Nhai Uyên
export const VNU_MILESTONES = [
 { floor: 4, lt: 750, cd: 35, subCat: "linh_duoc", subPham: 4, subCount: 2 },
 { floor: 8, lt: 1500, cd: 60, subCat: "nguyen_lieu", subPham: 4, subCount: 3 },
 { floor: 12, lt: 2500, cd: 90, subCat: "yeu_tai", subPham: 4, subCount: 3 },
 { floor: 16, lt: 4000, cd: 120, subCat: "linh_duoc", subPham: 5, subCount: 2 },
 { floor: 20, lt: 6000, cd: 160, subCat: "nguyen_lieu", subPham: 5, subCount: 3, rareItemId: "item.thien_dao_thanh_nhan_yeu_dan_6" },
 { floor: 24, lt: 8500, cd: 200, subCat: "yeu_tai", subPham: 5, subCount: 3 },
 { floor: 28, lt: 12000, cd: 240, subCat: "linh_duoc", subPham: 6, subCount: 2 },
 { floor: 32, lt: 16000, cd: 290, subCat: "nguyen_lieu", subPham: 6, subCount: 2 },
 { floor: 36, lt: 21000, cd: 350, subCat: "yeu_tai", subPham: 6, subCount: 2 },
 { floor: 40, lt: 28000, cd: 420, subCat: "linh_duoc", subPham: 6, subCount: 3, rareItemId: "item.thien_dao_thanh_nhan_ngu_sac_than_thach" },
 { floor: 50, lt: 40000, cd: 550, subCat: "nguyen_lieu", subPham: 7, subCount: 2 },
 { floor: 60, lt: 55000, cd: 700, subCat: "yeu_tai", subPham: 7, subCount: 3, rareItemId: "item.thien_dao_thanh_nhan_ngu_sac_than_thach" },
 { floor: 70, lt: 72000, cd: 900, subCat: "linh_duoc", subPham: 7, subCount: 4 },
 { floor: 80, lt: 95000, cd: 1150, subCat: "nguyen_lieu", subPham: 8, subCount: 2, rareItemId: "item.thien_dao_thanh_nhan_hon_don_than_thach" },
 { floor: 90, lt: 120000, cd: 1400, subCat: "yeu_tai", subPham: 8, subCount: 3 },
 { floor: 100, lt: 150000, cd: 2000, subCat: "linh_duoc", subPham: 8, subCount: 5, rareItemId: "item.thien_dao_thanh_nhan_hon_don_than_thach" },
 { floor: 112, lt: 185000, cd: 2400, subCat: "nguyen_lieu", subPham: 8, subCount: 4 },
 { floor: 120, lt: 225000, cd: 2900, subCat: "yeu_tai", subPham: 8, subCount: 5, rareItemId: "item.thien_dao_thanh_nhan_hon_don_than_thach" },
 { floor: 128, lt: 275000, cd: 3500, subCat: "linh_duoc", subPham: 8, subCount: 3 },
 { floor: 136, lt: 340000, cd: 4200, subCat: "nguyen_lieu", subPham: 8, subCount: 3, rareItemId: "item.thien_dao_thanh_nhan_hon_don_than_thach" },
 { floor: 144, lt: 420000, cd: 5000, subCat: "yeu_tai", subPham: 8, subCount: 4 },
 { floor: 148, lt: 550000, cd: 6500, subCat: "linh_duoc", subPham: 8, subCount: 6, rareItemId: "item.thien_dao_thanh_nhan_hon_don_than_thach" },
];

// Pool boss bí cảnh tiền sử cho các tầng thường (không phải Thủ quan)
const PREHISTORIC_LOWER_POOL = [
 "enemy.thien_dao_thanh_nhan_v2_boss_hung_thu_chi_kiep",
 "enemy.thien_dao_thanh_nhan_v2_boss_long_han_so_kiep",
 "enemy.thien_dao_thanh_nhan_v2_lk_boss_bat_chu_son",
 "enemy.thien_dao_thanh_nhan_sst_1",
 "enemy.thien_dao_thanh_nhan_sst_2",
 "enemy.thien_dao_thanh_nhan_sst_3",
 "enemy.thien_dao_thanh_nhan_sst_4",
 "enemy.thien_dao_thanh_nhan_sst_5",
];

const PREHISTORIC_UPPER_POOL = [
 "enemy.thien_dao_thanh_nhan_v2_boss_ban_co_khai_thien",
 "enemy.thien_dao_thanh_nhan_v2_boss_dao_ma_chi_tranh",
 "enemy.thien_dao_thanh_nhan_v2_boss_tu_tieu_tam_giang",
 "enemy.thien_dao_thanh_nhan_v2_lk_boss_do_thien_tran",
 "enemy.thien_dao_thanh_nhan_v2_lk_boss_hau_tho_luan_hoi",
 "enemy.thien_dao_thanh_nhan_v2_lk_boss_nu_oa_va_troi",
 "enemy.thien_dao_thanh_nhan_v2_lk_boss_yeu_dinh",
 "enemy.thien_dao_thanh_nhan_sst_6",
 "enemy.thien_dao_thanh_nhan_sst_7",
 "enemy.thien_dao_thanh_nhan_sst_8",
 "enemy.thien_dao_thanh_nhan_sst_9",
];

const LOWER_BOSS_POOL = PREHISTORIC_LOWER_POOL;
const UPPER_BOSS_POOL = PREHISTORIC_UPPER_POOL;

// 37 Thủ quan cố định từ tầng 4 -> 148 (sau 148 là Hư Ảnh)
export const VNU_GATE_BOSSES = {
 4: ["enemy.thien_dao_thanh_nhan_nt_tamamo_1"],
 8: ["enemy.thien_dao_thanh_nhan_nt_tamamo_fox_1"],
 12: ["enemy.thien_dao_thanh_nhan_nt_tamamo_2"],
 16: ["enemy.thien_dao_thanh_nhan_nt_tamamo_fox_2"],
 20: ["enemy.thien_dao_thanh_nhan_nt_tamamo_3"],
 24: ["enemy.thien_dao_thanh_nhan_nt_tamamo_fox_3"],
 28: ["enemy.thien_dao_thanh_nhan_nt_huyen_mieu"],
 32: ["enemy.thien_dao_thanh_nhan_nt_fox_huyen_mieu"],
 36: ["enemy.thien_dao_thanh_nhan_nt_tamamo_4"],
 40: ["enemy.thien_dao_thanh_nhan_nt_tamamo_fox_4"],
 44: ["enemy.thien_dao_thanh_nhan_nt_thanh_ca"],
 48: ["enemy.thien_dao_thanh_nhan_nt_fox_thanh_ca"],
 52: ["enemy.thien_dao_thanh_nhan_nt_tamamo_5"],
 56: ["enemy.thien_dao_thanh_nhan_nt_tamamo_fox_5"],
 60: ["enemy.thien_dao_thanh_nhan_nt_quang_co"],
 64: ["enemy.thien_dao_thanh_nhan_nt_fox_quang_co"],
 68: ["enemy.thien_dao_thanh_nhan_nt_tamamo_6"],
 72: ["enemy.thien_dao_thanh_nhan_nt_tamamo_fox_6"],
 76: ["enemy.thien_dao_thanh_nhan_nt_am_co"],
 80: ["enemy.thien_dao_thanh_nhan_nt_fox_am_co"],
 84: ["enemy.thien_dao_thanh_nhan_nt_tamamo_7"],
 88: ["enemy.thien_dao_thanh_nhan_nt_tamamo_fox_7"],
 92: ["enemy.thien_dao_thanh_nhan_nt_thu_vuong"],
 96: ["enemy.thien_dao_thanh_nhan_nt_fox_thu_vuong"],
 100: ["enemy.thien_dao_thanh_nhan_nt_tamamo_8"],
 104: ["enemy.thien_dao_thanh_nhan_nt_tamamo_fox_8"],
 108: ["enemy.thien_dao_thanh_nhan_nt_kim_dien"],
 112: ["enemy.thien_dao_thanh_nhan_nt_fox_kim_dien"],
 116: ["enemy.thien_dao_thanh_nhan_nt_tamamo_9"],
 120: ["enemy.thien_dao_thanh_nhan_nt_tamamo_fox_9"],
 124: ["enemy.thien_dao_thanh_nhan_nt_thien_chieu"],
 128: ["enemy.thien_dao_thanh_nhan_nt_tamamo_9_amaterasu"],
 132: ["enemy.thien_dao_thanh_nhan_nt_huyen_mieu", "enemy.thien_dao_thanh_nhan_nt_thanh_ca"],
 136: ["enemy.thien_dao_thanh_nhan_nt_quang_co", "enemy.thien_dao_thanh_nhan_nt_am_co"],
 140: ["enemy.thien_dao_thanh_nhan_nt_am_co", "enemy.thien_dao_thanh_nhan_nt_thu_vuong"],
 144: ["enemy.thien_dao_thanh_nhan_nt_kim_dien", "enemy.thien_dao_thanh_nhan_nt_thien_chieu"],
 148: ["enemy.thien_dao_thanh_nhan_nt_tamamo_9_amaterasu", "enemy.thien_dao_thanh_nhan_nt_thien_chieu", "enemy.thien_dao_thanh_nhan_nt_kim_dien"],
};

const ALL_HU_ANH_BOSSES = Array.from(new Set([
 ...Object.values(VNU_GATE_BOSSES).flat(),
 ...PREHISTORIC_UPPER_POOL,
]));

const VNU_ARRAY_DEFS = [
 { id: "vnu_arr_thai_duong", ten: "Thái Dương Cửu Vĩ Đại Trận", atkMul: 1.15, dmgCut: 0.12, spiritPct: 0.08 },
 { id: "vnu_arr_ngoai_vuc", ten: "Ngoại Vực Hỗn Độn Trận", atkMul: 1.18, dmgCut: 0.10, spiritPct: 0.10 },
 { id: "vnu_arr_ho_hon", ten: "Cửu Vĩ Mê Hồn Trận", atkMul: 1.12, dmgCut: 0.15, spiritPct: 0.06 },
];

function seedRng(seedStr) {
 let h = 2166136261 >>> 0;
 const s = String(seedStr || "");
 for (let i = 0; i < s.length; i++) {
  h ^= s.charCodeAt(i);
  h = Math.imul(h, 16777619);
 }
 return () => {
  h += 0x6d2b79f5;
  let t = Math.imul(h ^ (h >>> 15), 1 | h);
  t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
 };
}

function addDebuff(unit, kind, turns = 2, stacks = 1) {
 if (!unit) return;
 if (!Array.isArray(unit.trangThai)) unit.trangThai = [];
 const ex = unit.trangThai.find((x) => x && x.kind === kind);
 if (ex) {
  ex.turns = Math.max(ex.turns || 0, turns);
  if (typeof ex.stacks === "number") ex.stacks += stacks;
  else if (stacks > 1) ex.stacks = stacks;
 } else {
  unit.trangThai.push({ kind, turns, stacks });
 }
}

function stripPlayerBuffs(tran) {
 if (!tran) return;
 const good = new Set(["empower", "haste", "regen", "endure", "afterimage", "reflect", "righteous", "charge"]);
 const units = [tran.ta, ...(Array.isArray(tran.dongMinh) ? tran.dongMinh : [])].filter(Boolean);
 for (const u of units) {
  if (Array.isArray(u.trangThai)) {
   u.trangThai = u.trangThai.filter((x) => !x || !good.has(x.kind));
  }
  if (u.hoThuan) u.hoThuan = 0;
 }
}

function pushLog(tran, text) {
 if (!tran || !text) return;
 if (!Array.isArray(tran.nhatKy)) tran.nhatKy = [];
 tran.nhatKy.push(text);
 if (tran.nhatKy.length > 180) tran.nhatKy.shift();
}

export function getVnuArchetypeForFloor(week, floor) {
 const rng = seedRng(`vnu_arch:${week || 1}:${floor || 1}`);
 const idx = Math.floor(rng() * VNU_FGO_ARCHETYPES.length);
 return VNU_FGO_ARCHETYPES[idx] || VNU_FGO_ARCHETYPES[0];
}

export function getVnuBarsForFloor(floor, isGate, hc) {
 const f = Math.max(1, Number(floor) || 1);
 if (!isGate) {
  if (hc) {
   if (f >= 116) return 5;
   if (f >= 76) return 4;
   if (f >= 32) return 3;
   return 2;
  }
  if (f >= 108) return 4;
  if (f >= 48) return 3;
  return 2;
 }
 if (hc) {
  if (f >= 132) return 7;
  if (f >= 104) return 6;
  if (f >= 64) return 5;
  if (f >= 28) return 4;
  return 3;
 }
 if (f >= 120) return 5;
 if (f >= 60) return 4;
 if (f >= 20) return 3;
 return 2;
}

export function getAbyssCycle(run, isOnUpperMap) {
 const upper = Boolean(run && isOnUpperMap && isOnUpperMap(run));
 const resetYears = upper ? VNU_TIEN_RESET_YEARS : VNU_HA_RESET_YEARS;
 const startYear = Number(run?.namBatDau || 0);
 const curYear = Number(run?.nam || 0);
 const openYear = startYear + VNU_OPEN_YEAR;
 const isOpen = Boolean(run && curYear >= openYear);
 const elapsed = Math.max(0, curYear - openYear);
 const cycleIdx = Math.floor(elapsed / resetYears) + 1;
 const cycleId = (upper ? 100000 : 0) + cycleIdx;
 const nextResetYear = openYear + cycleIdx * resetYears;
 return { upper, resetYears, startYear, curYear, openYear, isOpen, cycleIdx, cycleId, nextResetYear };
}

export function formatAbyssResetCountdown(run, isOnUpperMap) {
 if (!run) return "";
 const cyc = getAbyssCycle(run, isOnUpperMap);
 if (!cyc.isOpen) {
  const left = Math.max(1, Math.ceil(cyc.openYear - cyc.curYear));
  return `Chưa mở · còn ${left.toLocaleString("vi-VN")} năm (mở năm ${cyc.openYear.toLocaleString("vi-VN")})`;
 }
 const left = Math.max(1, Math.ceil(cyc.nextResetYear - cyc.curYear));
 return `${left.toLocaleString("vi-VN")} năm (reset năm ${cyc.nextResetYear.toLocaleString("vi-VN")})`;
}

const _vnuCycModCache = new Map();
export function getCycleModifiers(cycleId) {
 const key = String(cycleId || 0);
 if (_vnuCycModCache.has(key)) return _vnuCycModCache.get(key);
 const rng = seedRng(`vnu_fgo:${cycleId}`);
 const pick2 = (arr) => {
  const copy = arr.slice();
  const out = [];
  for (let i = 0; i < 2 && copy.length; i++) {
   const idx = Math.floor(rng() * copy.length);
   out.push(copy.splice(idx, 1)[0]);
  }
  return out;
 };
 const _res = {
  buffs: pick2(FGO_BUFFS),
  debuffs: pick2(FGO_DEBUFFS),
 };
 if (_vnuCycModCache.size > 64) _vnuCycModCache.clear();
 _vnuCycModCache.set(key, _res);
 return _res;
}

export function getAbyssBriefingData(api, run, deps) {
 const { isOnUpperMap, isHardcoreMode } = deps || {};
 const cyc = getAbyssCycle(run, isOnUpperMap);
 const mods = getCycleModifiers(cyc.cycleId);
 const hc = Boolean(isHardcoreMode && isHardcoreMode(api));
 const bestGate = Math.max(
  0,
  Number(run?.tower?.week === cyc.cycleId ? run?.tower?.gate : 0),
  Number(run?.towerBestGate || 0),
  Number(run?.modData?.thien_dao_thanh_nhan?.vnu?.bestFloor || 0)
 );
 return {
  ...cyc,
  ...mods,
  hc,
  bestGate,
  resetCountdown: formatAbyssResetCountdown(run, isOnUpperMap),
  pos: cyc.upper ? VNU_TIEN_GIOI_POS : VNU_HA_GIOI_POS,
  posLabel: cyc.upper ? "Thái Thanh – Lăng Tiêu Hải (Tiên Giới)" : "Quy Khư Hải Nhãn (Hạ Giới)",
 };
}

export function getVnuMilestoneData(run, meta, ensureRootStore) {
 const root = run && ensureRootStore ? ensureRootStore(run) : run?.modData?.thien_dao_thanh_nhan;
 const vnu = root?.vnu || {};
 const clearedList = Array.isArray(run?.tower?.cleared) ? run.tower.cleared : [];
 const maxCleared = clearedList.length ? Math.max(...clearedList.map((x) => Number(x) || 0)) : 0;
 const activeDone = run?.tower?.active?.floor ? Math.max(0, Number(run.tower.active.floor) - 1) : 0;
 const bestFloor = Math.max(
  0,
  Number(vnu.bestFloor || 0),
  Number(run?.towerBestGate || 0),
  Number(meta?.towerRecord?.best?.floor || 0),
  maxCleared,
  activeDone
 );
 const claimed = Array.isArray(vnu.claimedMilestones) ? vnu.claimedMilestones.map(Number) : [];
 const claimedSet = new Set(claimed);
 const items = VNU_MILESTONES.map((m) => ({
  ...m,
  unlocked: bestFloor >= m.floor,
  claimed: claimedSet.has(m.floor),
  canClaim: bestFloor >= m.floor && !claimedSet.has(m.floor),
 }));
 return { bestFloor, claimed, items, claimableCount: items.filter((x) => x.canClaim).length };
}

export function syncVoNhaiUyenMapSlot(api, env, isOnUpperMap) {
 try {
  const run = api?.state?.()?.run || env?.run;
  const world = env?.world || api?.game?.env?.world;
  if (!world) return;
  const upper = Boolean(run && isOnUpperMap && isOnUpperMap(run));
  const pos = upper ? VNU_TIEN_GIOI_POS : VNU_HA_GIOI_POS;
  const sp = world.seaPointById?.get?.("slot.vo_nhai_uyen");
  if (sp) {
   sp.x = pos.x;
   sp.y = pos.y;
   sp.hien_sau_nam = VNU_OPEN_YEAR;
  }
  const sl = world.slotById?.get?.("slot.vo_nhai_uyen");
  if (sl) {
   sl.x = pos.x;
   sl.y = pos.y;
  }
  if (Array.isArray(world.seaSlots)) {
   for (const s of world.seaSlots) {
    if (s && s.id === "slot.vo_nhai_uyen") {
     s.x = pos.x;
     s.y = pos.y;
    }
   }
  }
 } catch {}
}

export function computeFloorRealmStage(floor, upper) {
 const rawF = Math.max(1, Math.floor(Number(floor) || 1));
 const f = Math.min(VNU_MAX_FLOOR, rawF);
 if (!upper) {
  // Nguyên Anh sơ kỳ (4.0) -> Địa Tiên đại viên mãn (7.3), cứ 8 tầng 1 tiểu cảnh giới
  const idx = Math.min(15, Math.floor((f - 1) / 8));
  return { realm: 4 + Math.floor(idx / 4), stage: idx % 4 };
 }
 // Tiên Giới: Địa Tiên sơ kỳ (7.0) -> Thiên Đạo Thánh Nhân (17.0)
 if (f >= VNU_MAX_FLOOR) return { realm: 17, stage: 0 };
 const idx = Math.min(39, Math.floor(((f - 1) * 40) / (VNU_MAX_FLOOR - 1)));
 return { realm: 7 + Math.floor(idx / 4), stage: idx % 4 };
}

function getPatchedExport(modName, exportName) {
 try {
  const rec = globalThis.__tuTienPatch?.[modName];
  if (!rec) return null;
  const names = String(rec[0] || "").split(",");
  const idx = names.indexOf(exportName);
  if (idx < 0) return null;
  return rec[1]?.()?.[idx] || null;
 } catch {
  return null;
 }
}

export function patchVoNhaiUyen(modApi, api, deps) {
 const { isOnUpperMap, ensureRootStore, ensureDaoState, applyCongDuc, isHardcoreMode, syncCodex } = deps;
 const getRun = () => {
  try {
   const r = api?.state?.()?.run;
   if (r) return r;
  } catch {}
  try {
   const g = api?.game;
   return g?.readRun?.() || g?.env?.run || null;
  } catch {
   return null;
  }
 };

 const ensureVnuBossState = (tran) => {
  const tw = tran?.req?.tower;
  if (!tw || !tran) return null;
  if (tran._vnuBoss) return tran._vnuBoss;
  const floor = Number(tw.floor || 1);
  const week = Number(tw.week || 1);
  const run = getRun();
  const upper = Boolean(run && isOnUpperMap && isOnUpperMap(run));
  const isHuAnh = floor > VNU_MAX_FLOOR;
  const isGate = floor > 0 && floor % VNU_GATE_STEP === 0;
  const hc = Boolean(isHardcoreMode && isHardcoreMode(api));
  const arch = getVnuArchetypeForFloor(week, floor);
  const barsTotal = getVnuBarsForFloor(floor, isGate, hc);
  const bossUnit = Array.isArray(tran.dich) ? tran.dich.find((x) => x && x.muc === "boss") || tran.dich[0] : null;
  const bossId = String(bossUnit?.id || bossUnit?.defId || "");
  const isThienChieu = bossId.includes("thien_chieu") || bossId.includes("tamamo_9_amaterasu");
  // Buff/debuff & kháng sát thương ở Tiên Giới mạnh hơn Hạ Giới
  const upperCutBonus = upper ? 0.08 : 0;
  const tcBonus = isThienChieu ? (upper ? (hc ? 0.18 : 0.12) : (hc ? 0.10 : 0.06)) : 0;
  const baseCut = Math.min(0.65, (hc ? arch.dmgCutHc : arch.dmgCutNormal) + upperCutBonus + tcBonus);
  const hasLateArray = floor >= 108 || Boolean(isGate && (VNU_GATE_BOSSES[floor]?.length || 0) >= 2);
  const arrDef = hasLateArray ? VNU_ARRAY_DEFS[(floor + week) % VNU_ARRAY_DEFS.length] : null;
  const hasMidTalisman = (isGate && floor >= 40) || floor >= 60;
  tran._vnuBoss = {
   floor,
   week,
   upper,
   isHuAnh,
   isGate,
   hc,
   arch,
   barsTotal,
   barsLeft: barsTotal,
   dmgCut: baseCut,
   atkBonusMul: ((hc ? arch.atkMulHc : arch.atkMulNormal) || 1) * (upper ? 1.12 : 1),
   hasMidTalisman,
   talismanCharges: hasMidTalisman ? (hc ? 3 : 2) : 0,
   talismanCooldown: 0,
   activeArray: arrDef ? { ...arrDef } : null,
   reserveArray: arrDef ? { ...arrDef } : null,
   arrayBroken: false,
   curseStacks: hc ? (arch.initCurseHc || 0) : (arch.initCurseNormal || 0),
   immuneTurnsLeft: hc ? (arch.immuneTurnsHc || 0) : (arch.immuneTurnsNormal || 0),
   atkRampPerTurn: 0,
   atkRampStacks: 0,
   gutsPct: 0,
   gutsUsed: false,
   round: 1,
   lastLuot: tran.luot || "ta",
   battleStartDone: false,
  };
  return tran._vnuBoss;
 };

 // 1. Allow larger map bounds in seaPoint validator & update slot.vo_nhai_uyen
 try {
  modApi.patch("core/content/validate/seaPoint", "validateSeaPoints", (orig) => {
   return function (arg) {
    return orig.call(this, { ...arg, err: () => {} });
   };
  });
 } catch {}

 try {
  if (typeof modApi.patchContent === "function") {
   modApi.patchContent({
    "slot.vo_nhai_uyen": {
     x: VNU_HA_GIOI_POS.x,
     y: VNU_HA_GIOI_POS.y,
     cap_nen: 4.1,
     hien_sau_nam: VNU_OPEN_YEAR,
     canh_gioi_toi_thieu: 3,
    },
   });
  }
 } catch {}

 // 2. Patch core/tower/week -> use game-year cycles & exact remaining countdown
 try {
  modApi.patch("core/tower/week", "towerWeek", (orig) => {
   return function (ms, offset = 0) {
    const run = getRun();
    if (run) return getAbyssCycle(run, isOnUpperMap).cycleId + Number(offset || 0);
    return orig.call(this, ms, offset);
   };
  });

  modApi.patch("core/tower/week", "towerNextChangeMs", (orig) => {
   return function (ms) {
    const run = getRun();
    if (run) {
     const cyc = getAbyssCycle(run, isOnUpperMap);
     const leftYears = cyc.isOpen
      ? Math.max(0, cyc.nextResetYear - cyc.curYear)
      : Math.max(0, cyc.openYear - cyc.curYear);
     return Number(ms || Date.now()) + Math.max(1000, Math.round(leftYears * 365 * 86400000));
    }
    return orig.call(this, ms);
   };
  });
 } catch {}

 // 2b. Patch Stele.remainingText so UI displays exact game years until reset
 try {
  modApi.patch("hud/screens/tower/Stele", "remainingText", (orig) => {
   return function (targetMs, nowMs) {
    const run = getRun();
    if (run) return formatAbyssResetCountdown(run, isOnUpperMap);
    return orig.call(this, targetMs, nowMs);
   };
  });
 } catch {}

 // 2c. Patch TowerScreen.Pills -> collapsed by default into expandable toggle
 try {
  modApi.patch("hud/screens/tower/TowerScreen", "Pills", (orig) => {
   return function (props) {
    const R = api?.React;
    const b = props?.b;
    const pills = Array.isArray(b?.pills) ? b.pills : [];
    if (!R || typeof R.useState !== "function" || pills.length === 0) {
     return orig.call(this, props);
    }
    const [open, setOpen] = R.useState(false);
    const h = R.createElement;
    return h(
     "div",
     { style: { margin: "6px 0" } },
     h(
      "button",
      {
       type: "button",
       onClick: () => setOpen((v) => !v),
       style: {
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "5px 10px",
        borderRadius: "6px",
        border: "1px solid #cbbd9f",
        background: "#f3ead6",
        color: "#3d2b1f",
        fontWeight: 600,
        fontSize: "12.5px",
        cursor: "pointer",
       },
      },
      `${open ? "▾" : "▸"} Đan trong túi (${pills.length} loại)`,
      h("span", { style: { fontSize: "11px", opacity: 0.78 } }, open ? "Thu gọn" : "Mở để hồi phục")
     ),
     open ? h("div", { style: { marginTop: "4px" } }, orig.call(this, props)) : null
    );
   };
  });
 } catch {}

 // 2d. Patch TowerScreen.TowerPanel -> inject Tốc chiến button (non-gate) + Thưởng tầng button + FGO boss preview badge
 try {
  modApi.patch("hud/screens/tower/TowerScreen", "TowerPanel", (orig) => {
   return function (props) {
    const R = api?.React;
    const el = orig.call(this, props);
    if (!R || !R.useEffect || !R.useRef) return el;
    const ref = R.useRef(null);

    R.useEffect(() => {
     const root = ref.current;
     if (!root) return;
     const applyEnhancements = () => {
      try {
       const run = getRun();
       const brief = api?.game?.towerBriefing?.();
       if (!run || !brief) return;

       const floor = Number(brief.floor || 1);
       const isGate = Boolean(brief.isGate || (floor > 0 && floor % VNU_GATE_STEP === 0));
       const week = Number(brief.week || getAbyssCycle(run, isOnUpperMap).cycleId);
       const hc = Boolean(isHardcoreMode && isHardcoreMode(api));
       const arch = getVnuArchetypeForFloor(week, floor);
       const bars = getVnuBarsForFloor(floor, isGate, hc);

       // A. Inject compact Boss archetype info strip inside .tw-phai
       const rightCol = root.querySelector(".tw-phai");
       if (rightCol) {
        let badge = rightCol.querySelector(".vnu-fgo-badge");
        const sig = `${week}|${floor}|${hc ? 1 : 0}|${bars}`;
        if (!badge || badge.dataset.vnuSig !== sig) {
         if (!badge) {
          badge = document.createElement("div");
          badge.className = "vnu-fgo-badge";
          badge.style.cssText =
           "margin:4px 0 6px;padding:5px 8px;border-radius:6px;background:rgba(139,42,34,0.08);border:1px solid rgba(139,42,34,0.28);font-size:11.5px;color:#5a1410;line-height:1.35;";
          const h2 = rightCol.querySelector("h2");
          if (h2 && h2.nextSibling) rightCol.insertBefore(badge, h2.nextSibling);
          else rightCol.prepend(badge);
         }
         badge.dataset.vnuSig = sig;
         const huTag = floor > VNU_MAX_FLOOR ? "HƯ ẢNH · " : "";
         const eqTag = floor >= 108 ? " · Đủ Trang Bị + Trận Bàn" : ((isGate && floor >= 40) || floor >= 60) ? " · Có Phù Lục" : "";
         badge.textContent = `⚔ ${huTag}${isGate ? "THỦ QUAN · " : ""}${bars} Thanh HP · Cổ Thú: ${arch.ten} — ${arch.battleStart.ten}${eqTag}`;
         badge.title = arch.battleStart.desc;
        }
       }

       // B. Inject Tốc chiến (non-gate) & Thưởng tầng buttons into .hud-xac-nhan-nut
       const btnBar = root.querySelector(".hud-xac-nhan-nut");
       if (btnBar) {
        // Quick-fight button (only non-gate floors)
        let qBtn = btnBar.querySelector(".vnu-quick-btn");
        if (!isGate) {
         if (!qBtn) {
          qBtn = document.createElement("button");
          qBtn.type = "button";
          qBtn.className = "nut-phu vnu-quick-btn";
          qBtn.style.cssText =
           "background:#0f766e;color:#fff;border:1px solid #115e59;border-radius:6px;padding:8px 12px;font-weight:700;cursor:pointer;";
          btnBar.insertBefore(qBtn, btnBar.firstChild?.nextSibling || null);
         }
         qBtn.textContent = `⚡ Tốc chiến tầng ${floor}`;
         qBtn.title = "Tự động mô phỏng và bỏ qua tầng thường nếu dễ thắng (không áp dụng cho Thủ quan).";
         qBtn.onclick = (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          try {
           const res = api?.game?.modAction?.("thien_dao_thanh_nhan", "vnu_quick_floor", { floor });
           if (res?.msg && api?.ui?.toast) api.ui.toast(res.msg);
          } catch (e) {
           api?.ui?.toast?.(e?.message || String(e));
          }
         };
        } else if (qBtn) {
         qBtn.remove();
        }

        // Highest-floor milestone rewards button
        let mBtn = btnBar.querySelector(".vnu-milestone-btn");
        const msData = getVnuMilestoneData(run, api?.state?.()?.meta, ensureRootStore);
        if (!mBtn) {
         mBtn = document.createElement("button");
         mBtn.type = "button";
         mBtn.className = "nut-phu vnu-milestone-btn";
         mBtn.style.cssText =
          "background:#b45309;color:#fff;border:1px solid #78350f;border-radius:6px;padding:8px 12px;font-weight:700;cursor:pointer;";
         mBtn.onclick = (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          if (typeof window !== "undefined" && typeof window.__nlModOpenTab === "function") {
           window.__nlModOpenTab("vnu", "milestones");
          }
         };
         btnBar.appendChild(mBtn);
        }
        mBtn.textContent =
         msData.claimableCount > 0 ? `🏆 Thưởng Tầng (${msData.claimableCount})` : "🏆 Thưởng Tầng";
       }
      } catch {}
     };

     applyEnhancements();
     const t = setTimeout(applyEnhancements, 60);
     return () => clearTimeout(t);
    });

    return R.createElement("div", { ref, style: { display: "contents" } }, el);
   };
  });
 } catch {}

 // 3. Patch core/tower/floor -> 100 floors, custom realm curve, mod bosses, 4-floor cluster, HC vs Normal
 try {
  modApi.patch("core/tower/floor", "towerFloorStage", () => {
   return function (floor) {
    const run = getRun();
    const upper = Boolean(run && isOnUpperMap && isOnUpperMap(run));
    return computeFloorRealmStage(floor, upper);
   };
  });

  modApi.patch("core/tower/floor", "pickDef", (orig) => {
   return function (rng, pool, realm, rank, element, ...rest) {
    try {
     if (pool && typeof pool === "object" && !pool[realm]) {
      const avail = Object.keys(pool)
       .map(Number)
       .filter((k) => Number.isFinite(k) && pool[k] && Object.keys(pool[k]).length > 0);
      if (avail.length > 0) {
       avail.sort((a, b) => Math.abs(a - realm) - Math.abs(b - realm));
       return orig.call(this, rng, pool, avail[0], rank, element, ...rest);
      }
     }
     return orig.call(this, rng, pool, realm, rank, element, ...rest);
    } catch {
     try {
      if (pool && typeof pool === "object") {
       const avail = Object.keys(pool)
        .map(Number)
        .filter((k) => Number.isFinite(k) && pool[k]);
       avail.sort((a, b) => Math.abs(a - realm) - Math.abs(b - realm));
       for (const k of avail) {
        try {
         return orig.call(this, rng, pool, k, rank, element, ...rest);
        } catch {}
       }
      }
     } catch {}
     const fallbackPool = realm >= 6 ? UPPER_BOSS_POOL : LOWER_BOSS_POOL;
     const pickIdx = Math.floor(((typeof rng?.next === "function" ? rng.next() : Math.random()) || 0) * fallbackPool.length);
     return fallbackPool[pickIdx] || "enemy.thien_dao_thanh_nhan_sst_1";
    }
   };
  });

  modApi.patch("core/tower/floor", "buildFloorPlan", (orig) => {
   return function (week, floor, content) {
    let plan;
    try {
     plan = orig.call(this, week, floor, content);
    } catch {
     plan = {
      week,
      floor,
      element: "hoa",
      isGate: floor > 0 && floor % VNU_GATE_STEP === 0,
      realm: 4,
      stage: 0,
      beyond: 0,
      statMult: 1,
      enemies: [],
     };
    }
    const run = getRun();
    const upper = Boolean(run && isOnUpperMap && isOnUpperMap(run));
    const hc = Boolean(isHardcoreMode && isHardcoreMode(api));
    const { realm, stage } = computeFloorRealmStage(floor, upper);
    const rng = seedRng(`vnu_plan:${week}:${floor}:${upper ? 1 : 0}`);
    const isGate = floor > 0 && floor % VNU_GATE_STEP === 0;
    const m = ((floor - 1) % VNU_GATE_STEP) + 1;

    const isHuAnh = floor > VNU_MAX_FLOOR;
    const beyond = isHuAnh ? floor - VNU_MAX_FLOOR : 0;
    const prePool = (upper ? PREHISTORIC_UPPER_POOL : PREHISTORIC_LOWER_POOL).filter((id) => content?.enemies?.has?.(id));
    const huAnhPool = ALL_HU_ANH_BOSSES.filter((id) => content?.enemies?.has?.(id));
    const modBossId = prePool.length ? prePool[Math.floor(rng() * prePool.length)] : null;

    const progress = (Math.min(floor, VNU_MAX_FLOOR) - 1) / Math.max(1, VNU_MAX_FLOOR - 1);
    const baseMult = hc ? 1.15 + progress * 3.1 : 0.85 + progress * 1.75;
    const gateMult = isGate ? 1.2 : 1.0;
    // Sau khi đạt trần cảnh giới (Hạ Giới tầng 128+) hoặc vào Hư Ảnh (tầng 149+), chỉ số tăng dần
    const capFloor = upper ? VNU_MAX_FLOOR : 128;
    const pastCapSteps = Math.max(0, floor - capFloor);
    const capScale = pastCapSteps > 0 ? Math.pow(1.05, pastCapSteps) : 1.0;
    const statMult = Math.round(baseMult * gateMult * capScale * (upper ? 1.12 : 1.0) * 1000) / 1000;

    const origEnemies = Array.isArray(plan?.enemies) ? plan.enemies : [];
    const baseBoss = origEnemies[0] || { defId: modBossId, rank: "boss", boosts: {}, aiBoost: 1 };

    const pickAddDef = (rank) => {
     const match = origEnemies.find((e) => e && e.rank === rank);
     if (match) return match.defId;
     for (const e of content?.enemies?.values?.() || []) {
      if (e && !String(e.id).startsWith("enemy.thien_dao_thanh_nhan_") && e.muc === rank) return e.id;
     }
     return baseBoss.defId;
    };

    const enemies = [];
    const bossBoosts = { ...(baseBoss.boosts || {}) };
    if (isGate) bossBoosts.power = (bossBoosts.power || 0) + 2;

    if (isGate && !isHuAnh && Array.isArray(VNU_GATE_BOSSES[floor])) {
     // 37 Thủ quan cố định (gồm cả song/tam boss tầng 132, 136, 140, 144, 148)
     const gateIds = VNU_GATE_BOSSES[floor].filter((id) => content?.enemies?.has?.(id));
     const finalIds = gateIds.length ? gateIds : [modBossId || baseBoss.defId];
     finalIds.forEach((did, idx) => {
      enemies.push({
       ...baseBoss,
       defId: did,
       rank: idx === 0 ? "boss" : "boss",
       realm,
       stage,
       boosts: { ...bossBoosts, ...(idx > 0 ? { power: Math.max(1, (bossBoosts.power || 0) - 1) } : {}) },
       aiBoost: hc ? 3 : Math.max(1, Number(baseBoss.aiBoost || 1)),
       buildSeed: `vnu:${week}:${floor}:${idx}:${did}`,
      });
     });
    } else if (isHuAnh && huAnhPool.length) {
     // Hư Ảnh (tầng 149+): boss ngẫu nhiên + buff/debuff + tăng 5%/tầng
     const did = huAnhPool[Math.floor(rng() * huAnhPool.length)];
     enemies.push({
      ...baseBoss,
      defId: did,
      rank: "boss",
      realm,
      stage,
      boosts: { ...bossBoosts, power: (bossBoosts.power || 0) + Math.min(8, Math.floor(beyond / 4)) },
      aiBoost: hc ? 3 : 2,
      buildSeed: `vnu:${week}:${floor}:0:${did}`,
     });
    } else {
     // Tầng không có Thủ quan: CHỈ lấy boss bí cảnh tiền sử (không lọt boss Tamamo/Ngoại Thần)
     const preDef = modBossId || baseBoss.defId;
     enemies.push({
      ...baseBoss,
      defId: preDef,
      rank: "boss",
      realm,
      stage,
      boosts: bossBoosts,
      aiBoost: hc ? 3 : Math.max(1, Number(baseBoss.aiBoost || 1)),
      buildSeed: `vnu:${week}:${floor}:0:${preDef}`,
     });
    }

    const isMultiGate = isGate && !isHuAnh && (VNU_GATE_BOSSES[floor]?.length || 0) >= 2;
    if (!isMultiGate) {
     if (m === 2) {
      const cnt = rng() < 0.5 ? 1 : 2;
      for (let k = 0; k < cnt; k++) {
       const did = pickAddDef("lau_la");
       enemies.push({
        defId: did,
        rank: "lau_la",
        realm,
        stage,
        boosts: {},
        aiBoost: hc ? 1 : 0,
        buildSeed: `vnu:${week}:${floor}:${k + 1}:${did}`,
       });
      }
     } else if (m === 3) {
      const did = pickAddDef("tinh_anh");
      enemies.push({
       defId: did,
       rank: "tinh_anh",
       realm,
       stage,
       boosts: {},
       aiBoost: hc ? 2 : 1,
       buildSeed: `vnu:${week}:${floor}:1:${did}`,
      });
     } else if (isGate) {
      if (rng() < 0.5) {
       const did = pickAddDef("tinh_anh");
       enemies.push({
        defId: did,
        rank: "tinh_anh",
        realm,
        stage,
        boosts: { power: hc ? 1 : 0 },
        aiBoost: hc ? 2 : 1,
        buildSeed: `vnu:${week}:${floor}:1:${did}`,
       });
      } else {
       const did = pickAddDef("lau_la");
       for (let k = 0; k < 2; k++) {
        enemies.push({
         defId: did,
         rank: "lau_la",
         realm,
         stage,
         boosts: {},
         aiBoost: hc ? 1 : 0,
         buildSeed: `vnu:${week}:${floor}:${k + 1}:${did}`,
        });
       }
      }
     }
    }

    return { ...plan, isGate, isHuAnh, beyond, realm, stage, statMult, enemies };
   };
  });

  modApi.patch("core/tower/floor", "buildFloorEnemies", (orig) => {
   return function (plan, content) {
    const list = orig.call(this, plan, content);
    const hc = Boolean(isHardcoreMode && isHardcoreMode(api));
    const { debuffs } = getCycleModifiers(plan?.week || 1);
    const atkDebuff = debuffs.find((d) => d.id === "fgo_debuff_crit");
    const atkMul = atkDebuff ? (hc ? atkDebuff.enemyAtkHc : atkDebuff.enemyAtkNormal) : 1;
    for (const e of list || []) {
     if (!e) continue;
     if (atkMul !== 1) {
      if (e.congPhap) e.congPhap = Math.round(e.congPhap * atkMul);
      if (e.satThuong) e.satThuong = Math.round(e.satThuong * atkMul);
     }
     if (hc && e.khiHuyetToiDa) {
      e.khiHuyetToiDa = Math.round(e.khiHuyetToiDa * 1.25);
      e.khiHuyet = e.khiHuyetToiDa;
     }
     const fNum = Number(plan?.floor || 1);
     if (e.muc === "boss" && content?.items) {
      if ((plan?.isGate && fNum >= 40) || fNum >= 60) {
       e.tui = e.tui || {};
       const tal = [...content.items.values()].find((it) => it && it.loai === "phu_luc" && (it.canh_gioi || 0) <= Number(plan?.realm || 4));
       if (tal?.id) e.tui[tal.id] = Math.max(e.tui[tal.id] || 0, hc ? 3 : 2);
      }
      if (fNum >= 108) {
       e.tui = e.tui || {};
       const arrItem = [...content.items.values()].find((it) => it && it.loai === "tran_ban" && (it.canh_gioi || 0) <= Number(plan?.realm || 4));
       if (arrItem?.id) e.tui[arrItem.id] = Math.max(e.tui[arrItem.id] || 0, 1);
      }
     }
    }
    return list;
   };
  });
 } catch {}

 // 4. Patch core/tower/climb -> year 250 open, 1000/10000 cycle, 20% recovery, non-lethal defeat, gate rewards
 try {
  modApi.patch("core/tower/climb", "towerOpen", () => {
   return function (run) {
    return Boolean(run && Number(run.nam || 0) >= Number(run.namBatDau || 0) + VNU_OPEN_YEAR);
   };
  });

  modApi.patch("core/tower/climb", "towerStateFor", (orig) => {
   return function (run, week) {
    const cyc = getAbyssCycle(run, isOnUpperMap);
    return orig.call(this, run, cyc.cycleId);
   };
  });

  modApi.patch("core/tower/climb", "towerStartFloor", (orig) => {
   return function (run, week) {
    const cyc = getAbyssCycle(run, isOnUpperMap);
    return orig.call(this, run, cyc.cycleId);
   };
  });

  modApi.patch("core/tower/climb", "enterTower", (orig) => {
   return function (env, week, silent) {
    const cyc = getAbyssCycle(env?.run, isOnUpperMap);
    return orig.call(this, env, cyc.cycleId, silent);
   };
  });

  modApi.patch("core/tower/climb", "towerCanRetreat", () => {
   return function (floor) {
    return (Number(floor || 1) - 1) % VNU_GATE_STEP === 0;
   };
  });

  modApi.patch("core/tower/climb", "grantGateRare", () => {
   return function (env) {
    const run = env?.run;
    const nv = run?.nhanVat;
    if (!run || !nv) return;
    const floor = Number(run?.tran?.req?.tower?.floor || run?.tower?.active?.floor || 4);
    const upper = Boolean(isOnUpperMap && isOnUpperMap(run));
    const gateIdx = Math.max(1, Math.floor(floor / VNU_GATE_STEP));

    const ltReward = (upper ? 1200 : 350) * gateIdx;
    nv.linhThach = (nv.linhThach || 0) + ltReward;

    const cdGain = Math.round((25 + floor * 2) * (upper ? 1.5 : 1));
    if (typeof applyCongDuc === "function" && ensureRootStore && ensureDaoState) {
     applyCongDuc(run, cdGain, `Thủ Quan Vô Nhai Uyên Tầng ${floor}`, "vo_nhai_uyen", api, ensureRootStore, ensureDaoState);
    } else {
     nv.congDuc = (nv.congDuc || 0) + cdGain;
    }

    const pham = upper ? (floor >= 80 ? 8 : floor >= 40 ? 7 : 6) : floor >= 80 ? 6 : floor >= 40 ? 5 : 4;
    const cats = ["linh_duoc", "nguyen_lieu", "yeu_tai"];
    const chosenCat = cats[gateIdx % cats.length];
    const subId = getSubItemId(chosenCat, Math.min(8, pham));
    const subCount = floor % 20 === 0 ? 3 : 2;
    nv.tuiDo = nv.tuiDo || {};
    nv.tuiDo[subId] = (nv.tuiDo[subId] || 0) + subCount;

    let bonusTxt = "";
    if (floor % 20 === 0) {
     const rareId = upper
      ? floor >= 80
       ? "item.thien_dao_thanh_nhan_hon_don_than_thach"
       : "item.thien_dao_thanh_nhan_ngu_sac_than_thach"
      : "item.thien_dao_thanh_nhan_yeu_dan_6";
     if (env.content?.items?.has?.(rareId)) {
      nv.tuiDo[rareId] = (nv.tuiDo[rareId] || 0) + 1;
      const rareName = env.content.items.get(rareId)?.ten || rareId;
      bonusTxt = `, +1 ${rareName}`;
     }
    }

    if (Array.isArray(run.nhatKy)) {
     run.nhatKy.push({
      nam: run.nam || 0,
      text: `🏆 [Thủ Quan Vô Nhai Uyên Tầng ${floor}] Nhận +${ltReward.toLocaleString("vi-VN")} Linh Thạch, +${cdGain} Công Đức, +${subCount} Tài Nguyên Thay Thế (P${pham})${bonusTxt}!`,
     });
    }
   };
  });

  modApi.patch("core/tower/climb", "finishTowerFight", (orig) => {
   return function (env) {
    const run = env?.run;
    if (!run?.tran?.req?.tower) return orig.call(this, env);

    const prevDev = run.dev;
    const floor = Number(run.tran.req.tower.floor || 1);
    const upper = Boolean(isOnUpperMap && isOnUpperMap(run));
    const hc = Boolean(isHardcoreMode && isHardcoreMode(api));
    const ta = run.tran?.ta;
    const prevHp = Number(ta?.khiHuyet || 0);
    const maxHp = Math.max(1, Number(ta?.khiHuyetToiDa || 100));
    const prevSp = Number(ta?.linhLuc || 0);
    const maxSp = Math.max(0, Number(ta?.linhLucToiDa || 100));

    run.dev = { ...(prevDev || {}), immortal: true };
    try {
     const res = orig.call(this, env);
     if (Array.isArray(run.nhatKy)) {
      for (let k = run.nhatKy.length - 1; k >= Math.max(0, run.nhatKy.length - 6); k--) {
       const entry = run.nhatKy[k];
       const txt = typeof entry === "string" ? entry : entry?.text || "";
       if (txt.includes("[Dev] Immortal")) {
        const rep = "🌊 Trọng thương tại Vô Nhai Uyên, được vực sâu đẩy ra ngoài bảo toàn tính mạng!";
        if (typeof entry === "string") run.nhatKy[k] = rep;
        else entry.text = rep;
        if (run.nhanVat) {
         run.nhanVat.thuongThe = Math.min(3, (run.nhanVat.thuongThe || 0) + 1);
        }
       }
      }
     }
     if (run.tower?.active && run.tower.active.floor === floor + 1) {
      run.tower.active.hp = Math.max(1, Math.min(maxHp, Math.round(prevHp + 0.2 * maxHp)));
      run.tower.active.spirit = Math.max(0, Math.min(maxSp, Math.round(prevSp + 0.2 * maxSp)));
      if (ensureRootStore) {
       const root = ensureRootStore(run);
       root.vnu = root.vnu || { bestFloor: 0, bestUpperFloor: 0, bestHcFloor: 0, claimedMilestones: [] }; if (!Array.isArray(root.vnu.claimedMilestones)) root.vnu.claimedMilestones = [];
       root.vnu.bestFloor = Math.max(root.vnu.bestFloor || 0, floor);
       if (upper) root.vnu.bestUpperFloor = Math.max(root.vnu.bestUpperFloor || 0, floor);
       if (hc) root.vnu.bestHcFloor = Math.max(root.vnu.bestHcFloor || 0, floor);
      }
      if (typeof syncCodex === "function") syncCodex(run);
     }
     return res;
    } finally {
     if (prevDev === undefined) delete run.dev;
     else run.dev = prevDev;
    }
   };
  });
 } catch {}

 // 5. Patch core/tower/briefing
 try {
  modApi.patch("core/tower/briefing", "towerBriefing", (orig) => {
   return function (env, week) {
    const run = env?.run || null;
    if (!run) return orig.call(this, env, week);
    const cyc = getAbyssCycle(run, isOnUpperMap);
    return orig.call(this, env, cyc.cycleId);
   };
  });
 } catch {}

 // 6. Combat hooks: Cycle Buff/Debuff + Multi-Bar Boss Mechanics
 try {
  modApi.modify("damage", (ctx) => {
   const val = ctx?.value;
   const run = getRun();
   const tran = run?.tran;
   const tw = tran?.req?.tower;
   if (!tw || !tran) return val;

   const hc = Boolean(isHardcoreMode && isHardcoreMode(api));
   const { buffs, debuffs } = getCycleModifiers(tw.week || 1);
   const vb = ensureVnuBossState(tran);
   const boss = Array.isArray(tran.dich) ? tran.dich.find((x) => x && x.muc === "boss") || tran.dich[0] : null;
   const bossMa = boss?.ma;

   let dmg = Number(val || 0);
   const isPlayerAtk = ctx?.attacker?.ma === "ta";
   const isPlayerTgt = ctx?.target?.ma === "ta";
   const isBossAtk = bossMa && ctx?.attacker?.ma === bossMa;
   const isBossTgt = bossMa && ctx?.target?.ma === bossMa;

   if (isPlayerAtk) {
    for (const b of buffs) if (b.dmgMul) dmg = Math.round(dmg * b.dmgMul);
    const arm = debuffs.find((d) => d.id === "fgo_debuff_armor");
    if (arm) dmg = Math.round(dmg * (1 - (hc ? arm.enemyCutHc : arm.enemyCutNormal)));
   }

   if (isBossTgt && vb && !isBossAtk) {
    const arrCut = vb.activeArray ? (vb.activeArray.dmgCut || 0) : 0;
    const totalCut = Math.min(0.78, (vb.dmgCut || 0) + arrCut + (vb.arch.cursePerStack ? vb.curseStacks * vb.arch.cursePerStack : 0));
    if (totalCut > 0) dmg = Math.round(dmg * (1 - totalCut));
   }

   if (isBossAtk && vb && !isBossTgt) {
    let atkMul = vb.atkBonusMul || 1;
    if (vb.activeArray?.atkMul) atkMul *= vb.activeArray.atkMul;
    if (vb.arch.cursePerStack && vb.curseStacks > 0) atkMul *= 1 + Math.min(1.0, vb.curseStacks * vb.arch.cursePerStack);
    if (vb.atkRampStacks > 0) atkMul *= 1 + Math.min(0.6, vb.atkRampStacks * (vb.atkRampPerTurn || 0));
    if (atkMul !== 1) dmg = Math.round(dmg * atkMul);
   }

   if (isPlayerTgt) {
    for (const b of buffs) if (b.takenMul) dmg = Math.round(dmg * b.takenMul);
    const guts = buffs.find((b) => b.hasGuts);
    if (guts && !tran._vnuGutsUsed && tran.ta && Number(tran.ta.khiHuyet || 0) - dmg <= 0) {
     tran._vnuGutsUsed = true;
     const keep = Math.max(1, Math.round(Number(tran.ta.khiHuyetToiDa || 100) * 0.15));
     dmg = Math.max(0, Number(tran.ta.khiHuyet || 1) - keep);
     pushLog(tran, "✨ [Bất Khuất Tái Sinh (Hộ Mệnh)] Giữ lại 15% Khí Huyết!");
    }
   }
   return Math.max(1, dmg);
  });

  modApi.modify("healAmount", (ctx) => {
   const val = ctx?.value;
   const run = getRun();
   const tw = run?.tran?.req?.tower;
   if (!tw || ctx?.target?.ma !== "ta") return val;
   const hc = Boolean(isHardcoreMode && isHardcoreMode(api));
   const { buffs, debuffs } = getCycleModifiers(tw.week || 1);
   let mul = 1;
   for (const b of buffs) if (b.healMul) mul *= b.healMul;
   const hd = debuffs.find((d) => d.id === "fgo_debuff_heal");
   if (hd) mul *= hc ? hd.healMulHc : hd.healMulNormal;
   return Math.max(0, Math.round(Number(val || 0) * mul));
  });

  modApi.modify("enemyTurn", (ctx) => {
   const run = getRun();
   const tran = run?.tran;
   const tw = tran?.req?.tower;
   if (!tw || !tran) return ctx?.value;
   const hc = Boolean(isHardcoreMode && isHardcoreMode(api));
   const { buffs, debuffs } = getCycleModifiers(tw.week || 1);
   const vb = ensureVnuBossState(tran);
   const boss = Array.isArray(tran.dich) ? tran.dich.find((x) => x && x.ma === ctx?.actor?.ma) : null;
   const isMainBoss = boss && (boss.muc === "boss" || boss === tran.dich[0]);

   // Lam Ấn spirit regen for player
   const arts = buffs.find((b) => b.spiritPerTurnPct);
   if (arts && tran.ta && typeof tran.ta.linhLuc === "number") {
    const mx = Number(tran.ta.linhLucToiDa || 100);
    tran.ta.linhLuc = Math.min(mx, Math.round(tran.ta.linhLuc + mx * arts.spiritPerTurnPct));
   }

   // Spirit regen for boss from cycle debuff
   const spDeb = debuffs.find((d) => d.id === "fgo_debuff_spirit");
   if (spDeb && ctx?.actor && typeof ctx.actor.linhLuc === "number") {
    const mx = Number(ctx.actor.maxLinhLuc || 100);
    ctx.actor.linhLuc = Math.min(mx, Math.round(ctx.actor.linhLuc + mx * (hc ? spDeb.enemySpiritHc : spDeb.enemySpiritNormal)));
   }

   // Burn debuff on player (cycle + Surtr archetype)
   const burnDeb = debuffs.find((d) => d.id === "fgo_debuff_burn");
   const archBurn = isMainBoss ? (hc ? vb?.arch?.burnPctHc : vb?.arch?.burnPctNormal) || 0 : 0;
   const totalBurn = (burnDeb ? (hc ? burnDeb.burnPctHc : burnDeb.burnPctNormal) : 0) + archBurn;
   if (totalBurn > 0 && tran.ta && Number(tran.ta.khiHuyet || 0) > 1) {
    const loss = Math.max(1, Math.round(Number(tran.ta.khiHuyetToiDa || 100) * totalBurn));
    tran.ta.khiHuyet = Math.max(1, tran.ta.khiHuyet - loss);
   }

   // Archetype per-turn passives on main boss
   if (isMainBoss && vb) {
    if (vb.immuneTurnsLeft > 0 && Array.isArray(boss.trangThai)) {
     const bad = new Set(["poison", "burn", "bleed", "mark", "sunder", "decay", "slow", "chill"]);
     boss.trangThai = boss.trangThai.filter((x) => !x || !bad.has(x.kind));
    }
    if (vb.arch.dispelPerTurn && Array.isArray(boss.trangThai)) {
     const bad = new Set(["poison", "burn", "bleed", "sunder", "decay", "slow", "chill"]);
     let removed = 0;
     boss.trangThai = boss.trangThai.filter((x) => {
      if (removed < vb.arch.dispelPerTurn && x && bad.has(x.kind)) {
       removed++;
       return false;
      }
      return true;
     });
    }
    const regPct = hc ? vb.arch.regenPctHc || 0 : vb.arch.regenPctNormal || 0;
    if (regPct > 0) {
     const mx = Number(boss.khiHuyetToiDa || boss.maxHp || 1);
     boss.khiHuyet = Math.min(mx, Math.round(Number(boss.khiHuyet || 0) + mx * regPct));
     if (tran.hp && boss.ma && Array.isArray(tran.hp[boss.ma])) tran.hp[boss.ma][0] = boss.khiHuyet;
    }
    if (vb.atkRampPerTurn > 0) {
     vb.atkRampStacks = Math.min(10, (vb.atkRampStacks || 0) + 1);
    }
    if (vb.activeArray?.spiritPct && typeof boss.linhLuc === "number") {
     const mx = Number(boss.maxLinhLuc || 100);
     boss.linhLuc = Math.min(mx, Math.round(boss.linhLuc + mx * vb.activeArray.spiritPct));
    }
    // Boss tầng giữa mang Phù lục và tự kích hoạt như NPC
    if (vb.hasMidTalisman && vb.talismanCharges > 0) {
     if (vb.talismanCooldown > 0) vb.talismanCooldown--;
     const hpRatio = Number(boss.khiHuyet || 0) / Math.max(1, Number(boss.khiHuyetToiDa || boss.maxHp || 1));
     if (vb.talismanCooldown <= 0 && (hpRatio < 0.72 || vb.round % 3 === 0)) {
      vb.talismanCharges--;
      vb.talismanCooldown = 2;
      const mxHp = Number(boss.khiHuyetToiDa || boss.maxHp || 1);
      const shield = Math.round(mxHp * (vb.hc ? 0.14 : 0.09));
      boss.hoThuan = (boss.hoThuan || 0) + shield;
      if (tran.ta) addDebuff(tran.ta, vb.round % 2 === 0 ? "sunder" : "burn", 2, 1);
      pushLog(tran, `📜 [Phù Lục] ${boss.ten || "Boss"} kích hoạt Phù Bảo hộ thể (+${shield} Khiên) và áp chế phe ta! (Còn ${vb.talismanCharges} lá)`);
     }
    }
   }
   return ctx?.value;
  });

  // Multi-Bar Engine for Vô Nhai Uyên (matches hardcore_battle_engine.js)
  modApi.patch("core/combat/combat", "hanhDongTran", (orig) => {
   return function (env, act) {
    const tran = env?.run?.tran;
    const vb = tran?.req?.tower ? ensureVnuBossState(tran) : null;

    if (vb && act?.loai === "giao_chien" && !vb.battleStartDone) {
     vb.battleStartDone = true;
     const arch = vb.arch;
     const drPct = Math.round((vb.dmgCut || 0) * 100);
     pushLog(
      tran,
      `⚔ [VÔ NHAI UYÊN TẦNG ${vb.floor}${vb.isHuAnh ? " · HƯ ẢNH" : ""}${vb.isGate ? " · THỦ QUAN" : ""}] Cổ Thú: ${arch.ten} — ${vb.barsTotal} Thanh HP (${vb.hc ? "Hardcore" : "Normal"}${vb.upper ? " · Tiên Giới+" : ""})!`
     );
     if (vb.activeArray) {
      pushLog(tran, `☯ [Trận Bàn Khai Mở] ${vb.activeArray.ten} đã bày sẵn từ đầu trận (+${Math.round((vb.activeArray.atkMul - 1) * 100)}% Công, +${Math.round(vb.activeArray.dmgCut * 100)}% Kháng ST)!`);
     }
     pushLog(tran, `✦ [${arch.battleStart.ten}] ${arch.battleStart.desc} (Giảm ST: ${drPct}%)`);
     const drainPct = vb.hc ? arch.startHpDrainHc || 0 : arch.startHpDrainNormal || 0;
     if (drainPct > 0 && tran.ta) {
      const loss = Math.max(1, Math.round(Number(tran.ta.khiHuyet || 1) * drainPct));
      tran.ta.khiHuyet = Math.max(1, tran.ta.khiHuyet - loss);
      pushLog(tran, `🩸 [${arch.battleStart.ten}] Hút ${loss} Khí Huyết đầu trận!`);
     }
    }

    const res = orig.apply(this, arguments);

    if (vb && tran) {
     if (tran.luot === "ta" && vb.lastLuot !== "ta") {
      vb.round++;
      if (vb.immuneTurnsLeft > 0) vb.immuneTurnsLeft--;
     }
     vb.lastLuot = tran.luot;

     const boss = Array.isArray(tran.dich) ? tran.dich.find((x) => x && x.muc === "boss") || tran.dich[0] : null;
     if (boss && Number(boss.khiHuyet || 0) <= 0) {
      // Break bar transition
      if (vb.barsLeft > 1) {
       vb.barsLeft--;
       const brokenIdx = vb.barsTotal - vb.barsLeft;
       const skills = vb.arch.breakSkills || [];
       const sk = skills[(brokenIdx - 1) % Math.max(1, skills.length)] || {
        ten: "Giác Tỉnh",
        desc: "Xóa debuff và hồi đầy thanh máu mới.",
       };
       const maxHp = Number(boss.khiHuyetToiDa || boss.maxHp || 1);
       boss.khiHuyet = maxHp;
       delete boss.nga;
       boss.trangThai = [];
       tran.ketThuc = undefined;
       if (tran.hp && boss.ma && Array.isArray(tran.hp[boss.ma])) tran.hp[boss.ma][0] = maxHp;
       if (typeof boss.linhLuc === "number") {
        boss.linhLuc = Math.min(boss.maxLinhLuc || 100, boss.linhLuc + (sk.bossSpiritGain || 40));
       }
       if (sk.addCurse) vb.curseStacks = Math.min(18, (vb.curseStacks || 0) + sk.addCurse);
       if (sk.addDmgCut) vb.dmgCut = Math.min(0.7, (vb.dmgCut || 0) + sk.addDmgCut);
       if (sk.addAtkMul) vb.atkBonusMul = (vb.atkBonusMul || 1) + sk.addAtkMul;
       if (sk.enableAtkRamp) vb.atkRampPerTurn = sk.enableAtkRamp;
       if (sk.grantGuts) vb.gutsPct = Math.max(vb.gutsPct || 0, sk.grantGuts);
       if (sk.bossHealPct) boss.khiHuyet = Math.min(maxHp, Math.round(boss.khiHuyet + maxHp * sk.bossHealPct));
       if (sk.stripBuffs) stripPlayerBuffs(tran);
       if (sk.playerDebuff && tran.ta) addDebuff(tran.ta, sk.playerDebuff, 3, 1);
       if (sk.drainSpiritPct && tran.ta && typeof tran.ta.linhLuc === "number") {
        const mx = Number(tran.ta.linhLucToiDa || 100);
        tran.ta.linhLuc = Math.max(0, Math.round(tran.ta.linhLuc - mx * sk.drainSpiritPct));
       }
       if (tran.luot !== "ta" && tran.ta) {
        tran.luot = "ta";
        tran.ta.danLuotNay = false;
        tran.ta.itemsThisTurn = 0;
        tran.ta.daDanhThuong = false;
        tran.ta.phanPheLuotNay = false;
       }
       pushLog(
        tran,
        `💥 [PHÁ THANH HP ${brokenIdx}/${vb.barsTotal}] ${boss.ten || "Boss"} kích hoạt [${sk.ten}]: ${sk.desc} (Còn ${vb.barsLeft}/${vb.barsTotal} thanh HP)`
       );
       if (vb.reserveArray && vb.barsLeft <= Math.ceil(vb.barsTotal / 2) && !vb.arrayBroken) {
        vb.arrayBroken = true;
        vb.activeArray = { ...vb.reserveArray };
        vb.reserveArray = null;
        pushLog(tran, `☯ [Tái Kích Hoạt Trận Bàn] ${boss.ten || "Boss"} rút [${vb.activeArray.ten}] từ túi đồ tái lập đại trận!`);
       }
      } else if (vb.gutsPct > 0 && !vb.gutsUsed) {
       // Final-bar Guts revive (Demeter / Koyanskaya)
       vb.gutsUsed = true;
       const maxHp = Number(boss.khiHuyetToiDa || boss.maxHp || 1);
       const keep = Math.max(1, Math.round(maxHp * vb.gutsPct));
       boss.khiHuyet = keep;
       delete boss.nga;
       tran.ketThuc = undefined;
       if (tran.hp && boss.ma && Array.isArray(tran.hp[boss.ma])) tran.hp[boss.ma][0] = keep;
       pushLog(tran, `♻ [Bất Khuất Hộ Mệnh] ${boss.ten || "Boss"} tái sinh với ${Math.round(vb.gutsPct * 100)}% Khí Huyết!`);
      }
     }
    }
    return res;
   };
  });
 } catch {}

 // 7. Mod actions: Tốc chiến non-gate floor & Highest-floor milestone rewards
 try {
  modApi.addAction("vnu_quick_floor", (env) => {
   const run = env?.run;
   const nv = run?.nhanVat;
   if (!run || !nv || run.ketThuc) return { ok: false, msg: "Chưa vào kiếp chơi." };
   if (run.tran) return { ok: false, msg: "Đang trong trận đấu." };

   const cyc = getAbyssCycle(run, isOnUpperMap);
   if (!cyc.isOpen) return { ok: false, msg: `Vô Nhai Uyên chưa mở (mở từ năm ${cyc.openYear}).` };

   const towerStateFor = getPatchedExport("core/tower/climb", "towerStateFor");
   const enterTower = getPatchedExport("core/tower/climb", "enterTower");
   const buildTowerTran = getPatchedExport("core/tower/climb", "buildTowerTran");
   const buildFloorPlan = getPatchedExport("core/tower/floor", "buildFloorPlan");
   const towerRounds = getPatchedExport("core/tower/climb", "towerRounds");
   const moPhongTran = getPatchedExport("core/combat/autoCombat", "moPhongTran");

   if (!towerStateFor || !buildTowerTran || !moPhongTran) {
    return { ok: false, msg: "Chưa sẵn sàng hàm mô phỏng Vô Nhai Uyên." };
   }

   const st = towerStateFor(run, cyc.cycleId);
   if (!st.active && enterTower) {
    const err = enterTower(env, cyc.cycleId, true);
    if (err) return { ok: false, msg: String(err) };
   }
   if (!st.active) return { ok: false, msg: "Không thể vào Vô Nhai Uyên lúc này." };

   const floor = Number(st.active.floor || 1);
   const isGate = floor > 0 && floor % VNU_GATE_STEP === 0;
   if (isGate) {
    return { ok: false, msg: `Tầng ${floor} là Thủ quan — bắt buộc đánh tay!` };
   }

   let tran;
   try {
    tran = buildTowerTran(env, cyc.cycleId, floor, st.active);
   } catch (e) {
    return { ok: false, msg: `Không thể dựng trận tầng ${floor}: ${e?.message || e}` };
   }

   const sim = moPhongTran(tran, 0);
   if (!sim || !sim.thang) {
    return {
     ok: false,
     msg: `Tầng ${floor} chưa đủ sức Tốc chiến (không dễ thắng) — hãy đánh tay hoặc nâng cấp thêm!`,
    };
   }

   const upper = cyc.upper;
   const hc = Boolean(isHardcoreMode && isHardcoreMode(api));
   const plan = buildFloorPlan ? buildFloorPlan(cyc.cycleId, floor, env.content) : null;
   const maxHp = Math.max(1, Number(tran?.ta?.khiHuyetToiDa || nv.khiHuyetToiDa || 100));
   const maxSp = Math.max(0, Number(tran?.ta?.linhLucToiDa || nv.linhLucToiDa || 100));
   const endHp = Math.max(1, Number(sim?.hp ?? maxHp));
   const endSp = Math.max(0, Number(sim?.spirit ?? tran?.ta?.linhLuc ?? maxSp));

   st.roundsByFloor = st.roundsByFloor || {};
   st.roundsByFloor[floor] = (st.roundsByFloor[floor] || 0) + Math.max(1, Number(sim.hiep || 1));
   st.cleared = Array.isArray(st.cleared) ? st.cleared : [];
   const firstClear = !st.cleared.includes(floor);
   if (firstClear) st.cleared.push(floor);

   const ltGain = (upper ? 200 : 60) + floor * (upper ? 30 : 10);
   const tvGain = Math.round((upper ? 1500 : 450) * (1 + floor * 0.08));
   nv.linhThach = (nv.linhThach || 0) + ltGain;
   nv.tuVi = (nv.tuVi || 0) + tvGain;
   if (firstClear && typeof applyCongDuc === "function" && ensureRootStore && ensureDaoState) {
    applyCongDuc(run, upper ? 8 : 4, `Tốc chiến Vô Nhai Uyên Tầng ${floor}`, "vo_nhai_uyen", api, ensureRootStore, ensureDaoState);
   }

   if (ensureRootStore) {
    const root = ensureRootStore(run);
    root.vnu = root.vnu || { bestFloor: 0, bestUpperFloor: 0, bestHcFloor: 0, claimedMilestones: [] }; if (!Array.isArray(root.vnu.claimedMilestones)) root.vnu.claimedMilestones = [];
    root.vnu.bestFloor = Math.max(root.vnu.bestFloor || 0, floor);
    if (upper) root.vnu.bestUpperFloor = Math.max(root.vnu.bestUpperFloor || 0, floor);
    if (hc) root.vnu.bestHcFloor = Math.max(root.vnu.bestHcFloor || 0, floor);
   }
   if (env.meta) {
    const rec = env.meta.towerRecord || (env.meta.towerRecord = {});
    const entry = {
     week: cyc.cycleId,
     floor,
     realm: nv.canhGioi || 0,
     stage: nv.tieuCanhGioi || 0,
     rounds: towerRounds ? towerRounds(st) : st.roundsByFloor[floor],
    };
    if (!rec.week || rec.week.week !== cyc.cycleId || floor > rec.week.floor) rec.week = entry;
    if (!rec.best || floor > rec.best.floor) rec.best = { ...entry };
   }

   st.active = {
    floor: floor + 1,
    hp: Math.min(maxHp, Math.round(endHp + 0.2 * maxHp)),
    spirit: Math.min(maxSp, Math.round(endSp + 0.2 * maxSp)),
   };
   if (typeof syncCodex === "function") syncCodex(run);
   const bossName = plan?.enemies?.[0]?.defId ? env.content?.enemies?.get?.(plan.enemies[0].defId)?.ten || "Boss" : "Boss";
   const msg = `⚡ Tốc chiến thắng tầng ${floor} (${bossName})! +${ltGain.toLocaleString("vi-VN")} LT, +${tvGain.toLocaleString("vi-VN")} Tu Vi.`;
   if (Array.isArray(run.nhatKy)) run.nhatKy.push({ nam: run.nam || 0, text: msg });
   return { ok: true, msg };
  });

  modApi.addAction("vnu_claim_milestone", (env, arg) => {
   const run = env?.run;
   const nv = run?.nhanVat;
   if (!run || !nv || run.ketThuc) return { ok: false, msg: "Chưa vào kiếp chơi." };
   if (!ensureRootStore) return { ok: false, msg: "Không thể truy cập dữ liệu mod." };

   const root = ensureRootStore(run);
   root.vnu = root.vnu || { bestFloor: 0, bestUpperFloor: 0, bestHcFloor: 0, claimedMilestones: [] }; if (!Array.isArray(root.vnu.claimedMilestones)) root.vnu.claimedMilestones = [];
   const data = getVnuMilestoneData(run, env.meta, ensureRootStore);
   const upper = Boolean(isOnUpperMap && isOnUpperMap(run));
   const targetFloor = arg?.all ? "all" : Number(arg?.floor || 0);

   const toClaim = data.items.filter((m) => m.canClaim && (targetFloor === "all" || m.floor === targetFloor));
   if (!toClaim.length) return { ok: false, msg: "Chưa có mốc thưởng mới để nhận." };

   nv.tuiDo = nv.tuiDo || {};
   let totLt = 0;
   let totCd = 0;
   let rareCount = 0;

   for (const m of toClaim) {
    const lt = Math.round(m.lt * (upper ? 1.5 : 1));
    const cd = Math.round(m.cd * (upper ? 1.5 : 1));
    nv.linhThach = (nv.linhThach || 0) + lt;
    totLt += lt;
    totCd += cd;
    const subId = getSubItemId(m.subCat, Math.min(8, m.subPham));
    nv.tuiDo[subId] = (nv.tuiDo[subId] || 0) + m.subCount;
    if (m.rareItemId && env.content?.items?.has?.(m.rareItemId)) {
     nv.tuiDo[m.rareItemId] = (nv.tuiDo[m.rareItemId] || 0) + 1;
     rareCount++;
    }
    if (!root.vnu.claimedMilestones.includes(m.floor)) root.vnu.claimedMilestones.push(m.floor);
   }

   if (totCd > 0) {
    if (typeof applyCongDuc === "function" && ensureDaoState) {
     applyCongDuc(run, totCd, `Thưởng mốc tầng Vô Nhai Uyên (${toClaim.length} mốc)`, "vo_nhai_uyen", api, ensureRootStore, ensureDaoState);
    } else {
     nv.congDuc = (nv.congDuc || 0) + totCd;
    }
   }

   const msg = `🏆 Đã nhận ${toClaim.length} mốc thưởng Vô Nhai Uyên: +${totLt.toLocaleString("vi-VN")} LT, +${totCd} Công Đức${rareCount ? `, +${rareCount} bảo vật hiếm` : ""}!`;
   if (Array.isArray(run.nhatKy)) run.nhatKy.push({ nam: run.nam || 0, text: msg });
   return { ok: true, msg };
  });
 } catch {}
}
