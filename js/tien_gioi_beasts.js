import { applyTienGioiDrops } from "./tien_gioi_drops.js";
// v1.2.0: 8 Yêu Tộc Tiên Giới (72 loài, Bậc 6–17) — ưu tiên lấp khoảng trống B11–13
// Chỉ đăng ký trong sự kiện ready (KHÔNG truy cập tuTien.content trong boot!).
// Có chốt chống nạp lặp + gán chân dung yêu thú theo từng tộc qua combatArt.enemyPortrait & assets.set.

const CLAN_PORTRAITS = {
  ho: [
    "/img/dich/ngu-linh/bach_linh_ho.truong.webp",
    "/img/dich/ngu-linh/cuu_vi_thien_ho.hoa.webp",
    "/img/dich/ngu-linh/cuu_menh_huyen_mieu.dai.webp",
  ],
  ung: [
    "/img/dich/ngu-linh/kim_o_huyet_due.hoa.webp",
    "/img/dich/ngu-linh/kim_mao_thu.hoa.webp",
  ],
  ho_cop: [
    "/img/dich/ho/thuong_co_hung_thu.webp",
    "/img/dich/ngu-linh/kim_mao_thu.hoa.webp",
  ],
  giao: [
    "/img/dich/ho/son_hai_di_thu.webp",
    "/img/dich/ho/thuong_co_hung_thu.webp",
  ],
  quy: [
    "/img/dich/ho/son_hai_di_thu.webp",
    "/img/dich/ho/thuong_co_hung_thu.webp",
  ],
  lang: [
    "/img/dich/ngu-linh/cuu_menh_huyen_mieu.dai.webp",
    "/img/dich/ngu-linh/bach_linh_ho.truong.webp",
  ],
  vien: [
    "/img/dich/ho/thuong_co_hung_thu.webp",
    "/img/dich/ngu-linh/kim_mao_thu.hoa.webp",
  ],
  thu: [
    "/img/dich/ho/son_hai_di_thu.webp",
    "/img/dich/ngu-linh/kim_mao_thu.hoa.webp",
  ],
};

export const TIEN_GIOI_BEAST_CLANS = [
  {
    clan: "ho",
    label: "Hồ tộc",
    he: ["hoa", "am"],
    icon: "img/items/nt_yt_ho.webp",
    diaHinh: ["son_mach", "rung_linh", "yeu_vuc"],
    skills: ["chieu.huyen_hoa", "chieu.ho_mi_thuat", "chieu.liet_diem_trac"],
    matPrefix: "ho",
    species: [
      { id: "linh_ho_luc_vi", ten: "Linh Hồ Lục Vĩ", cg: 6, tcg: 0, muc: "thuong" },
      { id: "huyen_quang_ho", ten: "Huyễn Quang Hồ", cg: 7, tcg: 1, muc: "thuong" },
      { id: "bach_vu_cuu_khau", ten: "Bạch Vụ Cửu Khâu", cg: 8, tcg: 2, muc: "tinh_anh" },
      { id: "thien_tieu_ho_co", ten: "Thiên Tiêu Hồ Cơ", cg: 10, tcg: 0, muc: "thuong" },
      { id: "xich_ha_yeu_ho", ten: "Xích Hà Yêu Hồ", cg: 11, tcg: 1, muc: "thuong" },
      { id: "tinh_mi_de_ho", ten: "Tịnh Mị Đế Hồ", cg: 12, tcg: 2, muc: "tinh_anh" },
      { id: "thai_so_cuu_vi", ten: "Thái Sơ Cửu Vĩ", cg: 13, tcg: 1, muc: "tinh_anh" },
      { id: "hong_hoang_thien_ho", ten: "Hồng Hoang Thiên Hồ", cg: 15, tcg: 1, muc: "tinh_anh" },
      { id: "thanh_khau_thuy_to", ten: "Thanh Khâu Thủy Tổ", cg: 17, tcg: 2, muc: "tinh_anh" },
    ],
  },
  {
    clan: "ung",
    label: "Ưng / Vũ tộc",
    he: ["phong", "loi", "hoa"],
    icon: "img/items/nt_yt_hung.webp",
    diaHinh: ["son_mach", "van_hai", "yeu_vuc"],
    skills: ["chieu.phong_anh_tap", "chieu.liet_diem_trac", "chieu.hoa_vu_tien"],
    matPrefix: "ung",
    species: [
      { id: "thanh_loan_tien_vu", ten: "Thanh Loan Tiên Vũ", cg: 6, tcg: 0, muc: "thuong" },
      { id: "xich_diem_loi_ung", ten: "Xích Diệm Lôi Ưng", cg: 7, tcg: 1, muc: "thuong" },
      { id: "cuu_phong_chuan", ten: "Cửu Phong Chuẩn", cg: 8, tcg: 2, muc: "tinh_anh" },
      { id: "cuu_thien_loi_ung", ten: "Cửu Thiên Lôi Ưng", cg: 10, tcg: 0, muc: "thuong" },
      { id: "nam_minh_ly_hoa_tuoc", ten: "Nam Minh Ly Hỏa Tước", cg: 11, tcg: 1, muc: "thuong" },
      { id: "ngu_sac_khong_tuoc", ten: "Ngũ Sắc Khổng Tước", cg: 12, tcg: 2, muc: "tinh_anh" },
      { id: "tam_tuc_kim_o", ten: "Tam Túc Kim Ô", cg: 13, tcg: 1, muc: "tinh_anh" },
      { id: "dai_bang_kim_si", ten: "Đại Bằng Kim Sí", cg: 15, tcg: 1, muc: "tinh_anh" },
      { id: "phuong_hoang_niet_ban_anh", ten: "Phượng Hoàng Niết Bàn Ảnh", cg: 17, tcg: 2, muc: "tinh_anh" },
    ],
  },
  {
    clan: "ho_cop",
    label: "Hổ / Hung thú",
    he: ["kim", "hoa", "tho"],
    icon: "img/items/nt_yt_ho_cop.webp",
    diaHinh: ["son_mach", "hoang_mac", "yeu_vuc"],
    skills: ["chieu.can_xe", "chieu.gam_thet", "chieu.ham_son_trong_chuong"],
    matPrefix: "ho_cop",
    species: [
      { id: "bach_kim_hung_ho", ten: "Bạch Kim Hung Hổ", cg: 6, tcg: 0, muc: "thuong" },
      { id: "xich_viem_toan_nghe", ten: "Xích Viêm Toan Nghê", cg: 7, tcg: 1, muc: "thuong" },
      { id: "huyen_sat_bao", ten: "Huyền Sát Báo", cg: 8, tcg: 2, muc: "tinh_anh" },
      { id: "canh_kim_bach_ho", ten: "Canh Kim Bạch Hổ", cg: 10, tcg: 0, muc: "thuong" },
      { id: "thai_co_cung_ky", ten: "Thái Cổ Cùng Kỳ", cg: 11, tcg: 1, muc: "thuong" },
      { id: "hac_am_thon_thien_ho", ten: "Hắc Ám Thôn Thiên Hổ", cg: 12, tcg: 2, muc: "tinh_anh" },
      { id: "hon_don_thu", ten: "Hỗn Độn Thú", cg: 13, tcg: 1, muc: "tinh_anh" },
      { id: "thai_so_thao_thiet", ten: "Thái Sơ Thao Thiết", cg: 15, tcg: 1, muc: "tinh_anh" },
      { id: "tru_troi_bach_ho_vuong", ten: "Trụ Trời Bạch Hổ Vương", cg: 17, tcg: 2, muc: "tinh_anh" },
    ],
  },
  {
    clan: "giao",
    label: "Giao / Long tộc",
    he: ["thuy", "loi", "bang"],
    icon: "img/items/nt_yt_giao.webp",
    diaHinh: ["hai_vuc", "dam_lay", "yeu_vuc"],
    skills: ["chieu.gam_thet", "chieu.da_kieu_de", "chieu.phong_anh_tap"],
    matPrefix: "giao",
    species: [
      { id: "thuong_minh_huyen_giao", ten: "Thương Minh Huyền Giao", cg: 6, tcg: 0, muc: "thuong" },
      { id: "han_bang_giao_long", ten: "Hàn Băng Giao Long", cg: 7, tcg: 1, muc: "thuong" },
      { id: "bich_hai_ung_giao", ten: "Bích Hải Ứng Giao", cg: 8, tcg: 2, muc: "tinh_anh" },
      { id: "thuong_co_ung_long", ten: "Thương Cổ Ứng Long", cg: 10, tcg: 0, muc: "thuong" },
      { id: "tu_dien_chan_long", ten: "Tử Điện Chân Long", cg: 11, tcg: 1, muc: "thuong" },
      { id: "hac_thuy_huyen_long", ten: "Hắc Thủy Huyền Long", cg: 12, tcg: 2, muc: "tinh_anh" },
      { id: "hon_nguyen_to_long", ten: "Hỗn Nguyên Tổ Long", cg: 13, tcg: 1, muc: "tinh_anh" },
      { id: "to_long_bat_bo_anh", ten: "Tổ Long Bát Bộ Ảnh", cg: 15, tcg: 1, muc: "tinh_anh" },
      { id: "chu_thien_chuc_long", ten: "Chư Thiên Chúc Long", cg: 17, tcg: 2, muc: "tinh_anh" },
    ],
  },
  {
    clan: "quy",
    label: "Quy / Linh giáp",
    he: ["thuy", "tho", "bang"],
    icon: "img/items/nt_yt_quy.webp",
    diaHinh: ["hai_vuc", "dam_lay", "son_mach"],
    skills: ["chieu.ham_son_trong_chuong", "chieu.da_kieu_de", "chieu.gam_thet"],
    matPrefix: "quy",
    species: [
      { id: "huyen_thach_linh_quy", ten: "Huyền Thạch Linh Quy", cg: 6, tcg: 0, muc: "thuong" },
      { id: "bang_giap_ngao_quy", ten: "Băng Giáp Ngao Quy", cg: 7, tcg: 1, muc: "thuong" },
      { id: "tram_hai_ba_ha", ten: "Trầm Hải Bá Hạ", cg: 8, tcg: 2, muc: "tinh_anh" },
      { id: "bac_minh_huyen_quy", ten: "Bắc Minh Huyền Quy", cg: 10, tcg: 0, muc: "thuong" },
      { id: "thai_am_than_quy", ten: "Thái Âm Thần Quy", cg: 11, tcg: 1, muc: "thuong" },
      { id: "cuu_u_huyen_vu", ten: "Cửu U Huyền Vũ", cg: 12, tcg: 2, muc: "tinh_anh" },
      { id: "phu_nhac_than_ngao", ten: "Phụ Nhạc Thần Ngao", cg: 13, tcg: 1, muc: "tinh_anh" },
      { id: "dinh_hai_huyen_vu", ten: "Định Hải Huyền Vũ", cg: 15, tcg: 1, muc: "tinh_anh" },
      { id: "van_co_can_khon_quy", ten: "Vạn Cổ Càn Khôn Quy", cg: 17, tcg: 2, muc: "tinh_anh" },
    ],
  },
  {
    clan: "lang",
    label: "Lang tộc",
    he: ["am", "bang", "phong"],
    icon: "img/items/nt_yt_lang.webp",
    diaHinh: ["hoang_mac", "son_mach", "yeu_vuc"],
    skills: ["chieu.can_xe", "chieu.phong_anh_tap", "chieu.huyen_duc_phe_hon"],
    matPrefix: "lang",
    species: [
      { id: "bang_phong_yeu_lang", ten: "Băng Phong Yêu Lang", cg: 6, tcg: 0, muc: "thuong" },
      { id: "nguyet_anh_hoi_lang", ten: "Nguyệt Ảnh Hôi Lang", cg: 7, tcg: 1, muc: "thuong" },
      { id: "cuong_huyet_liet_lang", ten: "Cuồng Huyết Liệt Lang", cg: 8, tcg: 2, muc: "tinh_anh" },
      { id: "ngan_tinh_thien_lang", ten: "Ngân Tinh Thiên Lang", cg: 10, tcg: 0, muc: "thuong" },
      { id: "pha_quan_de_lang", ten: "Phá Quân Đế Lang", cg: 11, tcg: 1, muc: "thuong" },
      { id: "hu_khong_thuc_nguyet_lang", ten: "Hư Không Thực Nguyệt Lang", cg: 12, tcg: 2, muc: "tinh_anh" },
      { id: "thai_co_tham_lang", ten: "Thái Cổ Tham Lang", cg: 13, tcg: 1, muc: "tinh_anh" },
      { id: "tinh_hai_thien_lang_chu", ten: "Tinh Hải Thiên Lang Chủ", cg: 15, tcg: 1, muc: "tinh_anh" },
      { id: "vo_dien_anh_lang", ten: "Vô Diện Ảnh Lang", cg: 17, tcg: 2, muc: "tinh_anh" },
    ],
  },
  {
    clan: "vien",
    label: "Viên tộc",
    he: ["tho", "moc", "kim"],
    icon: "img/items/nt_yt_thu.webp",
    diaHinh: ["son_mach", "rung_linh", "yeu_vuc"],
    skills: ["chieu.ham_son_trong_chuong", "chieu.gam_thet", "chieu.can_xe"],
    matPrefix: "vien",
    species: [
      { id: "thai_bach_thach_vien", ten: "Thái Bạch Thạch Viên", cg: 6, tcg: 0, muc: "thuong" },
      { id: "linh_moc_cu_vien", ten: "Linh Mộc Cự Viên", cg: 7, tcg: 1, muc: "thuong" },
      { id: "hoa_nhan_kim_vien", ten: "Hỏa Nhãn Kim Viên", cg: 8, tcg: 2, muc: "tinh_anh" },
      { id: "thong_ti_vien_hau", ten: "Thông Tí Viên Hầu", cg: 10, tcg: 0, muc: "thuong" },
      { id: "xich_khao_ma_hau", ten: "Xích Khào Mã Hầu", cg: 11, tcg: 1, muc: "thuong" },
      { id: "luc_nhi_di_hau", ten: "Lục Nhĩ Di Hầu", cg: 12, tcg: 2, muc: "tinh_anh" },
      { id: "linh_minh_thach_hau", ten: "Linh Minh Thạch Hầu", cg: 13, tcg: 1, muc: "tinh_anh" },
      { id: "dau_chien_ma_vien", ten: "Đấu Chiến Ma Viên", cg: 15, tcg: 1, muc: "tinh_anh" },
      { id: "hon_the_tu_hau_to", ten: "Hỗn Thế Tứ Hầu Tổ", cg: 17, tcg: 2, muc: "tinh_anh" },
    ],
  },
  {
    clan: "thu",
    label: "Thú / Dị thú",
    he: ["tho", "hoa", "moc"],
    icon: "img/items/nt_yt_thu.webp",
    diaHinh: ["son_mach", "rung_linh", "hoang_mac"],
    skills: ["chieu.gam_thet", "chieu.liet_diem_trac", "chieu.ham_son_trong_chuong"],
    matPrefix: "thu",
    species: [
      { id: "huyen_giac_te", ten: "Huyền Giác Tê", cg: 6, tcg: 0, muc: "thuong" },
      { id: "tu_van_loc_vuong", ten: "Tử Vân Lộc Vương", cg: 7, tcg: 1, muc: "thuong" },
      { id: "dap_hoa_ky_lan_au", ten: "Đạp Hỏa Kỳ Lân Ấu", cg: 8, tcg: 2, muc: "tinh_anh" },
      { id: "thai_duong_ky_lan", ten: "Thái Dương Kỳ Lân", cg: 10, tcg: 0, muc: "thuong" },
      { id: "bach_trach_chan_thu", ten: "Bạch Trạch Chân Thú", cg: 11, tcg: 1, muc: "thuong" },
      { id: "bich_nhan_kim_tinh_thu", ten: "Bích Nhãn Kim Tinh Thú", cg: 12, tcg: 2, muc: "tinh_anh" },
      { id: "thuy_ky_lan_to", ten: "Thủy Kỳ Lân Tổ", cg: 13, tcg: 1, muc: "tinh_anh" },
      { id: "bach_trach_thanh_thu", ten: "Bạch Trạch Thánh Thú", cg: 15, tcg: 1, muc: "tinh_anh" },
      { id: "van_thu_chi_hoang", ten: "Vạn Thú Chi Hoàng", cg: 17, tcg: 2, muc: "tinh_anh" },
    ],
  },
];

const CUSTOM_BEAST_PORTRAITS = {
  xich_diem_loi_ung: "img/enemies/tg_yt_xich_diem_loi_ung.webp",
  cuu_phong_chuan: "img/enemies/tg_yt_cuu_phong_chuan.webp",
  cuu_thien_loi_ung: "img/enemies/tg_yt_cuu_thien_loi_ung.webp",
  nam_minh_ly_hoa_tuoc: "img/enemies/tg_yt_nam_minh_ly_hoa_tuoc.webp",
  ngu_sac_khong_tuoc: "img/enemies/tg_yt_ngu_sac_khong_tuoc.webp",
  linh_ho_luc_vi: "img/enemies/tg_yt_linh_ho_luc_vi.webp",
  huyen_quang_ho: "img/enemies/tg_yt_huyen_quang_ho.webp",
  bach_vu_cuu_khau: "img/enemies/tg_yt_bach_vu_cuu_khau.webp",
  thien_tieu_ho_co: "img/enemies/tg_yt_thien_tieu_ho_co.webp",
  xich_ha_yeu_ho: "img/enemies/tg_yt_xich_ha_yeu_ho.webp",
  tinh_mi_de_ho: "img/enemies/tg_yt_tinh_mi_de_ho.webp",
  thai_so_cuu_vi: "img/enemies/tg_yt_thai_so_cuu_vi.webp",
  hong_hoang_thien_ho: "img/enemies/tg_yt_hong_hoang_thien_ho.webp",
  thanh_khau_thuy_to: "img/enemies/tg_yt_thanh_khau_thuy_to.webp",
  thanh_loan_tien_vu: "img/enemies/tg_yt_thanh_loan_tien_vu.webp",
  tam_tuc_kim_o: "img/enemies/tg_yt_tam_tuc_kim_o.webp",
  dai_bang_kim_si: "img/enemies/tg_yt_dai_bang_kim_si.webp",
  phuong_hoang_niet_ban_anh: "img/enemies/tg_yt_phuong_hoang_niet_ban_anh.webp",
  bach_kim_hung_ho: "img/enemies/tg_yt_bach_kim_hung_ho.webp",
  xich_viem_toan_nghe: "img/enemies/tg_yt_xich_viem_toan_nghe.webp",
  huyen_sat_bao: "img/enemies/tg_yt_huyen_sat_bao.webp",
  canh_kim_bach_ho: "img/enemies/tg_yt_canh_kim_bach_ho.webp",
  thai_co_cung_ky: "img/enemies/tg_yt_thai_co_cung_ky.webp",
  hac_am_thon_thien_ho: "img/enemies/tg_yt_hac_am_thon_thien_ho.webp",
  hon_don_thu: "img/enemies/tg_yt_hon_don_thu.webp",
  thai_so_thao_thiet: "img/enemies/tg_yt_thai_so_thao_thiet.webp",
  tru_troi_bach_ho_vuong: "img/enemies/tg_yt_tru_troi_bach_ho_vuong.webp",
  thuong_minh_huyen_giao: "img/enemies/tg_yt_thuong_minh_huyen_giao.webp",
  han_bang_giao_long: "img/enemies/tg_yt_han_bang_giao_long.webp",
  bich_hai_ung_giao: "img/enemies/tg_yt_bich_hai_ung_giao.webp",
  thuong_co_ung_long: "img/enemies/tg_yt_thuong_co_ung_long.webp",
  tu_dien_chan_long: "img/enemies/tg_yt_tu_dien_chan_long.webp",
  hac_thuy_huyen_long: "img/enemies/tg_yt_hac_thuy_huyen_long.webp",
  hon_nguyen_to_long: "img/enemies/tg_yt_hon_nguyen_to_long.webp",
  to_long_bat_bo_anh: "img/enemies/tg_yt_to_long_bat_bo_anh.webp",
  chu_thien_chuc_long: "img/enemies/tg_yt_chu_thien_chuc_long.webp",
  huyen_thach_linh_quy: "img/enemies/tg_yt_huyen_thach_linh_quy.webp",
  bang_giap_ngao_quy: "img/enemies/tg_yt_bang_giap_ngao_quy.webp",
  tram_hai_ba_ha: "img/enemies/tg_yt_tram_hai_ba_ha.webp",
  bac_minh_huyen_quy: "img/enemies/tg_yt_bac_minh_huyen_quy.webp",
  thai_am_than_quy: "img/enemies/tg_yt_thai_am_than_quy.webp",
  cuu_u_huyen_vu: "img/enemies/tg_yt_cuu_u_huyen_vu.webp",
  phu_nhac_than_ngao: "img/enemies/tg_yt_phu_nhac_than_ngao.webp",
  dinh_hai_huyen_vu: "img/enemies/tg_yt_dinh_hai_huyen_vu.webp",
  van_co_can_khon_quy: "img/enemies/tg_yt_van_co_can_khon_quy.webp",
  bang_phong_yeu_lang: "img/enemies/tg_yt_bang_phong_yeu_lang.webp",
  nguyet_anh_hoi_lang: "img/enemies/tg_yt_nguyet_anh_hoi_lang.webp",
  cuong_huyet_liet_lang: "img/enemies/tg_yt_cuong_huyet_liet_lang.webp",
  ngan_tinh_thien_lang: "img/enemies/tg_yt_ngan_tinh_thien_lang.webp",
  pha_quan_de_lang: "img/enemies/tg_yt_pha_quan_de_lang.webp",
  hu_khong_thuc_nguyet_lang: "img/enemies/tg_yt_hu_khong_thuc_nguyet_lang.webp",
  thai_co_tham_lang: "img/enemies/tg_yt_thai_co_tham_lang.webp",
  tinh_hai_thien_lang_chu: "img/enemies/tg_yt_tinh_hai_thien_lang_chu.webp",
  vo_dien_anh_lang: "img/enemies/tg_yt_vo_dien_anh_lang.webp",
  thai_bach_thach_vien: "img/enemies/tg_yt_thai_bach_thach_vien.webp",
  linh_moc_cu_vien: "img/enemies/tg_yt_linh_moc_cu_vien.webp",
  hoa_nhan_kim_vien: "img/enemies/tg_yt_hoa_nhan_kim_vien.webp",
  thong_ti_vien_hau: "img/enemies/tg_yt_thong_ti_vien_hau.webp",
  xich_khao_ma_hau: "img/enemies/tg_yt_xich_khao_ma_hau.webp",
  luc_nhi_di_hau: "img/enemies/tg_yt_luc_nhi_di_hau.webp",
  linh_minh_thach_hau: "img/enemies/tg_yt_linh_minh_thach_hau.webp",
  dau_chien_ma_vien: "img/enemies/tg_yt_dau_chien_ma_vien.webp",
  hon_the_tu_hau_to: "img/enemies/tg_yt_hon_the_tu_hau_to.webp",
  huyen_giac_te: "img/enemies/tg_yt_huyen_giac_te.webp",
  tu_van_loc_vuong: "img/enemies/tg_yt_tu_van_loc_vuong.webp",
  dap_hoa_ky_lan_au: "img/enemies/tg_yt_dap_hoa_ky_lan_au.webp",
  thai_duong_ky_lan: "img/enemies/tg_yt_thai_duong_ky_lan.webp",
  bach_trach_chan_thu: "img/enemies/tg_yt_bach_trach_chan_thu.webp",
  bich_nhan_kim_tinh_thu: "img/enemies/tg_yt_bich_nhan_kim_tinh_thu.webp",
  thuy_ky_lan_to: "img/enemies/tg_yt_thuy_ky_lan_to.webp",
  bach_trach_thanh_thu: "img/enemies/tg_yt_bach_trach_thanh_thu.webp",
  van_thu_chi_hoang: "img/enemies/tg_yt_van_thu_chi_hoang.webp",
};

export const TIEN_GIOI_BEAST_PORTRAIT_MAP = {};

export const TIEN_GIOI_BEAST_LIST = TIEN_GIOI_BEAST_CLANS.flatMap((c) => {
  const pool = CLAN_PORTRAITS[c.clan] || ["/img/dich/ho/son_hai_di_thu.webp"];
  return c.species.map((s, idx) => {
    const baseStat = Math.min(20, 10 + Math.floor((s.cg - 6) * 0.75));
    const matTier = s.cg <= 8 ? 6 : s.cg <= 12 ? 7 : 8;
    const matId = `item.thien_dao_thanh_nhan_tg_nl_${c.matPrefix}_p${matTier}`;
    const yeuDanId =
      s.cg <= 8
        ? "item.thien_dao_thanh_nhan_yeu_dan_6"
        : s.cg <= 12
          ? "item.thien_dao_thanh_nhan_yeu_dan_7"
          : "item.thien_dao_thanh_nhan_yeu_dan_8";
    const id = `enemy.thien_dao_thanh_nhan_tg_${s.id}`;
    const portrait = CUSTOM_BEAST_PORTRAITS[s.id] || pool[idx % pool.length];
    TIEN_GIOI_BEAST_PORTRAIT_MAP[id] = portrait;
    return {
      id,
      ten: s.ten,
      loai: "yeu_thu",
      toc: c.clan,
      canh_gioi: s.cg,
      tieu_canh_gioi: s.tcg,
      muc: s.muc,
      ai: "tinh_toan",
      he: c.he,
      dia_hinh: c.diaHinh,
      chieu: c.skills,
      chi_so: {
        than_thuc: baseStat,
        ngo_tinh: baseStat,
        khi_van: baseStat,
        than_phap: baseStat + 1,
        can_cot: baseStat + 1,
        dao_tam: baseStat,
      },
      mo_ta: `${c.label} Tiên Giới (Bậc ${s.cg}). Thường xuất hiện tại vùng linh khí cao của bản đồ Tiên Giới.`,
      roi: [
        { roi_quy: matId, uu_tien: 2 },
        { roi_quy: yeuDanId, uu_tien: 1 },
      ],
    };
  });
});

export const TIEN_GIOI_BEAST_COUNT = TIEN_GIOI_BEAST_LIST.length;

export function registerTienGioiBeasts(modApi, tuTien) {
  if (modApi) globalThis.__tdModApi = modApi;
  if (globalThis.__tdTgBeastsHooked) return;
  globalThis.__tdTgBeastsHooked = true;

  // An toàn ở pha boot: dùng addContent trực tiếp nếu được phép (giống ngoai_than_engine.js)
  try {
    if (typeof modApi?.addContent === "function") {
      modApi.addContent({ "/content/enemies/tien_gioi_beasts.yaml": TIEN_GIOI_BEAST_LIST });
    }
  } catch (err) {
    console.warn("[TDTN] tien_gioi_beasts boot addContent fallback:", err);
  }

  // ready() sẽ gọi onTienGioiBeastsReady(modApi, tuTien) (game không có sự kiện "ready")
}

export function onTienGioiBeastsReady(modApi, tuTien) {
  if (globalThis.__tdTgBeastsLoaded) return;
  globalThis.__tdTgBeastsLoaded = true;
  // Nới biên canh_gioi của ev.san_yeu từ [0, 0] -> [-1, 1] để các ô bậc 9, 14, 16 luôn tìm được yêu thú & hiện nút Săn yêu
  try {
    const enc = tuTien?.content?.encounters?.get?.("ev.san_yeu");
    if (enc?.vars) {
      for (const k of ["yeu_thu", "dau_dan"]) {
        if (enc.vars[k] && Array.isArray(enc.vars[k].canh_gioi)) {
          enc.vars[k].canh_gioi = [-1, 1];
        }
      }
      globalThis.__tdSanYeuWidened = true;
    }
  } catch {}
  try {
    const enemies = tuTien?.content?.enemies;
    if (enemies && typeof enemies.set === "function") {
      for (const e of TIEN_GIOI_BEAST_LIST) {
        if (!enemies.has(e.id)) enemies.set(e.id, e);
      }
    }
    try { applyTienGioiDrops(tuTien, globalThis.__tdModApi || null); } catch {}
    const _toAbsUrl = (u) => {
      if (!u) return "";
      const s = String(u);
      if (/^(data:|blob:|https?:|\/mods\/|\/img\/)/.test(s)) return s;
      try {
        const r = tuTien?.assets?.resolve?.(s);
        if (r && /^(data:|blob:|https?:|\/mods\/|\/img\/)/.test(r)) return r;
      } catch {}
      return `/mods/thien_dao_thanh_nhan/${s.replace(/^\.?\//, "")}`;
    };
    if (tuTien?.assets && typeof tuTien.assets.set === "function") {
      for (const [id, url] of Object.entries(TIEN_GIOI_BEAST_PORTRAIT_MAP)) {
        const absUrl = _toAbsUrl(url);
        if (absUrl) {
          tuTien.assets.set("enemy", id, absUrl);
          tuTien.assets.set("portrait", id, absUrl);
        }
      }
    }
    if (!globalThis.__tdTgBeastArtPatched && typeof modApi?.patch === "function") {
      globalThis.__tdTgBeastArtPatched = true;
      try {
        modApi.patch("hud/art/combatArt", "enemyPortrait", (orig) => (ctx, enemy, ...rest) => {
          try {
            const id = String("string" === typeof enemy ? enemy : enemy?.id || enemy?.enemyId || "");
            const url = TIEN_GIOI_BEAST_PORTRAIT_MAP[id];
            if (url) return _toAbsUrl(url);
          } catch {}
          return orig(ctx, enemy, ...rest);
        });
      } catch {}
    }
  } catch (err) {
    console.error("[TDTN] tien_gioi_beasts ready load failed:", err);
  }
}
