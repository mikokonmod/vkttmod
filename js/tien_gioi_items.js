// v1.2.0: 120 vật phẩm Tiên Giới mới (8 nhóm, Phẩm 6–8) + 4 luồng công thức Luyện Bảo Đài
// Kèm vá thông số 9 đan dược Section 6 & Đan chữa đạo cơ mọi cảnh giới.

export const TIEN_GIOI_MATS = [
  // 24 Nguyên liệu yêu tộc (8 tộc × 3 phẩm P6–8)
  { id: "item.thien_dao_thanh_nhan_tg_nl_ho_p6", ten: "Lục Vĩ Linh Mao", pham: 6, cg: 6, img: "img/items/tg_nl_luc_vi_linh_mao.webp", mt: "Lông đuôi Hồ tộc Tiên Giới phẩm 6, dùng dung luyện pháp khí huyễn thuật." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_ho_p7", ten: "Thiên Tiêu Hồ Huyết", pham: 7, cg: 10, img: "img/items/tg_nl_thien_tieu_ho_huyet.webp", mt: "Tinh huyết Hồ tộc Tiên Giới phẩm 7, nguyên liệu cốt lõi bồi dưỡng huyết mạch." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_ho_p8", ten: "Thanh Khâu Thủy Tổ Tâm", pham: 8, cg: 13, img: "img/items/tg_nl_thanh_khau_thuy_to_tam.webp", mt: "Đạo tâm Hồ tổ Nghịch Thiên phẩm 8, luyện thành tiên bảo đỉnh phong." },

  { id: "item.thien_dao_thanh_nhan_tg_nl_ung_p6", ten: "Thanh Loan Tiên Vũ", pham: 6, cg: 6, img: "img/items/tg_nl_thanh_loan_tien_vu.webp", mt: "Lông vũ Ưng/Vũ tộc phẩm 6, gia tăng tốc độ và phong lôi uy lực." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_ung_p7", ten: "Nam Minh Hỏa Linh Cốt", pham: 7, cg: 10, img: "img/items/tg_nl_nam_minh_hoa_linh_cot.webp", mt: "Xương cánh hỏa tước phẩm 7, luyện chế dị hỏa và tiên bảo phi hành." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_ung_p8", ten: "Kim Ô Niết Bàn Vũ", pham: 8, cg: 13, img: "img/items/tg_nl_kim_o_niet_ban_vu.webp", mt: "Chân vũ Kim Ô phẩm 8, mang khí tức niết bàn bất diệt." },

  { id: "item.thien_dao_thanh_nhan_tg_nl_ho_cop_p6", ten: "Bạch Kim Hổ Trảo", pham: 6, cg: 6, img: "img/items/tg_nl_bach_kim_ho_trao.webp", mt: "Móng vuốt Hổ/Hung thú phẩm 6, sắc bén xuyên giáp." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_ho_cop_p7", ten: "Cùng Kỳ Hung Cốt", pham: 7, cg: 10, img: "img/items/tg_nl_cung_ky_hung_cot.webp", mt: "Xương hung thú thái cổ phẩm 7, rèn binh khí sát phạt." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_ho_cop_p8", ten: "Thao Thiết Phệ Thiên Hạch", pham: 8, cg: 13, img: "img/items/tg_nl_thao_thiet_phe_thien_hach.webp", mt: "Hung hạch Thao Thiết phẩm 8, chứa sức mạnh thôn phệ vạn linh." },

  { id: "item.thien_dao_thanh_nhan_tg_nl_giao_p6", ten: "Huyền Giao Lân Phiến", pham: 6, cg: 6, img: "img/items/tg_nl_huyen_giao_lan_phien.webp", mt: "Vảy Giao Long phẩm 6, bền chắc kháng thủy lôi." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_giao_p7", ten: "Tử Điện Long Gân", pham: 7, cg: 10, img: "img/items/tg_nl_tu_dien_long_gan.webp", mt: "Gân Chân Long phẩm 7, dệt trận bàn và dây cung tiên cấp." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_giao_p8", ten: "Chúc Long Nghịch Lân", pham: 8, cg: 13, img: "img/items/tg_nl_chuc_long_nghich_lan.webp", mt: "Nghịch lân Tổ Long phẩm 8, ẩn chứa quy tắc thời gian." },

  { id: "item.thien_dao_thanh_nhan_tg_nl_quy_p6", ten: "Linh Quy Huyền Giáp", pham: 6, cg: 6, img: "img/items/tg_nl_linh_quy_huyen_giap.webp", mt: "Mảnh mai Linh Quy phẩm 6, phòng ngự kiên cố." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_quy_p7", ten: "Huyền Vũ Băng Tinh", pham: 7, cg: 10, img: "img/items/tg_nl_huyen_vu_bang_tinh.webp", mt: "Tinh thạch Huyền Vũ phẩm 7, khắc trận hộ sơn tiên cấp." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_quy_p8", ten: "Càn Khôn Thần Ngao Giáp", pham: 8, cg: 13, img: "img/items/tg_nl_can_khon_than_ngao_giap.webp", mt: "Thần giáp Ngao Quy phẩm 8, nâng đỡ thiên địa." },

  { id: "item.thien_dao_thanh_nhan_tg_nl_lang_p6", ten: "Băng Phong Lang Nha", pham: 6, cg: 6, img: "img/items/tg_nl_bang_phong_lang_nha.webp", mt: "Nanh sói băng phong phẩm 6, tăng sát thương băng ám." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_lang_p7", ten: "Ngân Tinh Lang Huyết", pham: 7, cg: 10, img: "img/items/tg_nl_ngan_tinh_lang_huyet.webp", mt: "Tinh huyết Thiên Lang phẩm 7, tốc độ như sao băng." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_lang_p8", ten: "Tham Lang Hư Không Nhãn", pham: 8, cg: 13, img: "img/items/tg_nl_tham_lang_hu_khong_nhan.webp", mt: "Con mắt Tham Lang phẩm 8, nhìn thấu không gian." },

  { id: "item.thien_dao_thanh_nhan_tg_nl_vien_p6", ten: "Thái Bạch Viên Cốt", pham: 6, cg: 6, img: "img/items/tg_nl_thai_bach_vien_cot.webp", mt: "Xương Viên tộc phẩm 6, tăng cường thể phách." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_vien_p7", ten: "Thông Tí Chiến Tủy", pham: 7, cg: 10, img: "img/items/tg_nl_thong_ti_chien_tuy.webp", mt: "Tủy chiến viên phẩm 7, luyện đan cường hóa thân thể." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_vien_p8", ten: "Hỗn Thế Ma Viên Tâm", pham: 8, cg: 13, img: "img/items/tg_nl_hon_the_ma_vien_tam.webp", mt: "Chiến tâm Tứ Hầu phẩm 8, sức mạnh phá vỡ tinh không." },

  { id: "item.thien_dao_thanh_nhan_tg_nl_thu_p6", ten: "Tử Vân Lộc Giác", pham: 6, cg: 6, img: "img/items/tg_nl_tu_van_loc_giac.webp", mt: "Sừng lộc tím phẩm 6, mang linh khí dưỡng thần." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_thu_p7", ten: "Kỳ Lân Tường Thụy Châu", pham: 7, cg: 10, img: "img/items/tg_nl_ky_lan_tuong_thuy_chau.webp", mt: "Bảo châu Kỳ Lân phẩm 7, tăng phúc khí và hộ thể." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_thu_p8", ten: "Bạch Trạch Thánh Văn", pham: 8, cg: 13, img: "img/items/tg_nl_bach_trach_thanh_van.webp", mt: "Thánh văn Bạch Trạch phẩm 8, thông hiểu vạn vật." },
].map((x) => ({
  id: x.id, ten: x.ten, loai: "nguyen_lieu", pham_cap: x.pham, canh_gioi: x.cg,
  gia: x.pham === 6 ? 3200 : x.pham === 7 ? 12000 : 28000, img: x.img, mo_ta: x.mt,
  ...(x.pham === 8 ? { goi_y: "Rơi từ Yêu thú cấp cao tại Tiên Giới (Cảnh giới 13–17)." } : {}),
}));

export const TIEN_GIOI_HERBS = [
  // 16 Linh dược Tiên phẩm (P6–8)
  { id: "tg_duoc_01", ten: "Tiên Lộ Thanh Liên", pham: 6, cg: 6, img: "img/items/tg_duoc_tien_lo_thanh_lien.webp" },
  { id: "tg_duoc_02", ten: "Tử Hà Linh Chi", pham: 6, cg: 6, img: "img/items/tg_duoc_tu_ha_linh_chi.webp" },
  { id: "tg_duoc_03", ten: "Ngọc Lộ Huyền Thảo", pham: 6, cg: 7, img: "img/items/tg_duoc_ngoc_lo_huyen_thao.webp" },
  { id: "tg_duoc_04", ten: "Kim Tinh Ngũ Vị Tử", pham: 6, cg: 7, img: "img/items/tg_duoc_kim_tinh_ngu_vi_tu.webp" },
  { id: "tg_duoc_05", ten: "Cửu Diệp Bổ Thiên Thảo", pham: 6, cg: 8, img: "img/items/tg_duoc_cuu_diep_bo_thien.webp" },
  { id: "tg_duoc_06", ten: "Bích Hải Long Diên Quả", pham: 6, cg: 8, img: "img/items/tg_duoc_bich_hai_long_dien.webp" },
  { id: "tg_duoc_07", ten: "Thái Ất Huyền Sâm", pham: 7, cg: 9, img: "img/items/tg_duoc_thai_at_huyen_sam.webp" },
  { id: "tg_duoc_08", ten: "Tử Tiêu Lôi Liên Hoa", pham: 7, cg: 10, img: "img/items/tg_duoc_tu_tieu_loi_lien.webp" },
  { id: "tg_duoc_09", ten: "Cửu U Hoàng Liên", pham: 7, cg: 10, img: "img/items/tg_duoc_cuu_u_hoang_lien.webp" },
  { id: "tg_duoc_10", ten: "Thái Hư Tuyết Liên", pham: 7, cg: 11, img: "img/items/tg_duoc_thai_hu_tuyet_lien.webp" },
  { id: "tg_duoc_11", ten: "Bàn Đào Tiên Quả", pham: 7, cg: 12, img: "img/items/tg_duoc_ban_dao_tien_qua.webp" },
  { id: "tg_duoc_12", ten: "Dưỡng Hồn Mộc Tâm", pham: 7, cg: 12, img: "img/items/tg_duoc_duong_hon_moc_tam.webp" },
  { id: "tg_duoc_13", ten: "Hỗn Độn Thanh Liên Tử", pham: 8, cg: 13, img: "img/items/tg_duoc_hon_don_thanh_lien_tu.webp" },
  { id: "tg_duoc_14", ten: "Hồng Mông Tử Khí Thảo", pham: 8, cg: 14, img: "img/items/tg_duoc_hong_mong_tu_khi_thao.webp" },
  { id: "tg_duoc_15", ten: "Thái Dương Chân Hỏa Quả", pham: 8, cg: 15, img: "img/items/tg_duoc_thai_duong_chan_hoa_qua.webp" },
  { id: "tg_duoc_16", ten: "Bất Tử Thần Hoàng Chi", pham: 8, cg: 16, img: "img/items/tg_duoc_bat_tu_than_hoang_chi.webp" },
].map((x, idx) => {
  const hePool = [["moc"], ["thuy"], ["kim"], ["hoa"], ["tho"], ["moc", "thuy"], ["kim", "loi"], ["hoa", "moc"]];
  const dhPool = [
    ["dong_bang", "thao_nguyen", "rung", "nui", "bo_bien", "dam_lay"],
    ["nui", "rung", "dam_lay", "dong_bang"],
    ["nui", "rung", "dong_bang", "bo_bien"],
    ["nui", "rung", "sa_mac", "dam_lay"],
  ];
  return {
    id: `item.thien_dao_thanh_nhan_${x.id}`, ten: x.ten, loai: "linh_duoc", pham_cap: x.pham, canh_gioi: x.cg,
    he: hePool[idx % hePool.length],
    dia_hinh: dhPool[idx % dhPool.length],
    gia: x.pham === 6 ? 3500 : x.pham === 7 ? 14000 : 28000, img: x.img,
    mo_ta: `Linh dược Tiên phẩm ${x.pham} thu hái tại Tiên Giới, có thể gieo trồng ở Linh Điền và dùng luyện đan tại Luyện Bảo Đài.`,
    nguon: ["hai_thuoc", "linh_dien"],
    ...(x.pham === 8 ? { goi_y: "Thu hái tại Tiên Giới (vùng linh khí cao) hoặc gieo trồng ở Linh Điền." } : {}),
  };
});

export const TIEN_GIOI_PILLS = [
  // 16 Đan dược cao giai (P6–8, bao gồm Đan chữa đạo cơ & Chân · Thái Hư / Dưỡng Thần)
  { id: "bo_thien_dao_co_dan", ten: "Bổ Thiên Tục Đạo Đan", pham: 6, cg: 0, img: "img/items/tg_dan_bo_thien_dao_co.webp", mt: "Chữa lành tổn thương đạo cơ do đột phá thất bại ở mọi cảnh giới, hồi đầy khí huyết.", dung: [{ heal: 1 }] },
  { id: "chan_duong_than_dan", ten: "Chân · Dưỡng Thần Đan", pham: 6, cg: 0, img: "img/items/tg_dan_chan_duong_than.webp", mt: "+50% tốc độ tu luyện trong 100 năm ở mọi cảnh giới.", dung: [{ heal: 0.4 }] },
  { id: "chan_thai_hu_dan", ten: "Chân · Thái Hư Đan", pham: 7, cg: 0, img: "img/items/tg_dan_chan_thai_hu.webp", mt: "+5 Thần Thức, +50% tốc độ tu luyện trong 300 năm ở mọi cảnh giới.", dung: [{ heal: 0.6 }] },
  { id: "tg_dan_04", ten: "Ngọc Lộ Hồi Thiên Đan", pham: 6, cg: 6, img: "img/items/tg_dan_ngoc_lo_hoi_thien.webp", mt: "Hồi phục 80% khí huyết trong trận và xua tan hàn độc.", dung: [{ heal: 0.8 }] },
  { id: "tg_dan_05", ten: "Nhân Tiên Ngưng Nguyên Đan", pham: 6, cg: 6, img: "img/items/tg_dan_nhan_tien_ngung_nguyen.webp", mt: "Củng cố căn cơ Nhân Tiên, tăng tốc độ hồi linh lực.", dung: [{ heal: 0.5 }] },
  { id: "tg_dan_06", ten: "Tử Tiêu Kháng Lôi Đan", pham: 6, cg: 7, img: "img/items/tg_dan_tu_tieu_khang_loi.webp", mt: "Giảm sát thương lôi kiếp khi độ kiếp Tiên Giới.", dung: [{ heal: 0.5 }] },
  { id: "tg_dan_07", ten: "Huyền Hồ Dưỡng Hồn Đan", pham: 6, cg: 8, img: "img/items/tg_dan_huyen_ho_duong_hon.webp", mt: "Ôn dưỡng thần hồn, giảm 15 Tâm Ma.", dung: [{ heal: 0.5 }] },
  { id: "tg_dan_08", ten: "Long Tủy Tôi Thể Đan", pham: 7, cg: 9, img: "img/items/tg_dan_long_tuy_toi_the.webp", mt: "Tôi luyện nhục thân bằng tinh tủy Giao Long.", dung: [{ heal: 0.7 }] },
  { id: "tg_dan_09", ten: "Huyền Vũ Trường Sinh Đan", pham: 7, cg: 10, img: "img/items/tg_dan_huyen_vu_truong_sinh.webp", mt: "Tăng cường thọ nguyên và phòng ngự hộ thể.", dung: [{ heal: 0.7 }] },
  { id: "tg_dan_10", ten: "Bàn Đào Diên Thọ Đan", pham: 7, cg: 11, img: "img/items/tg_dan_ban_dao_dien_tho.webp", mt: "Kéo dài thọ mệnh, bồi bổ khí huyết tối đa.", dung: [{ heal: 0.8 }] },
  { id: "tg_dan_11", ten: "Kim Tiên Ngộ Đạo Đan", pham: 7, cg: 12, img: "img/items/tg_dan_kim_tien_ngo_dao.webp", mt: "Hỗ trợ ngộ đạo Kim Tiên, tăng tốc lĩnh ngộ.", dung: [{ heal: 0.75 }] },
  { id: "tg_dan_12", ten: "Đại La Kim Nguyên Đan", pham: 8, cg: 13, img: "img/items/tg_dan_dai_la_kim_nguyen.webp", mt: "Đan dược phẩm Nghịch Thiên giúp ổn định Đạo Quả Đại La.", dung: [{ heal: 0.9 }] },
  { id: "tg_dan_13", ten: "Chuẩn Thánh Trảm Thi Đan", pham: 8, cg: 14, img: "img/items/tg_dan_chuan_thanh_tram_thi.webp", mt: "Trợ lực chém bỏ tam thi, vững chắc đạo tâm.", dung: [{ heal: 0.9 }] },
  { id: "tg_dan_14", ten: "Hỗn Nguyên Bất Diệt Đan", pham: 8, cg: 15, img: "img/items/tg_dan_hon_nguyen_bat_diet.webp", mt: "Hồi phục 100% khí huyết, tái tạo linh thể trong trận.", dung: [{ heal: 1 }] },
  { id: "tg_dan_15", ten: "Thánh Nhân Vô Cực Đan", pham: 8, cg: 16, img: "img/items/tg_dan_thanh_nhan_vo_cuc.webp", mt: "Tinh hoa hồng mông, tăng cường toàn diện Thánh Nhân.", dung: [{ heal: 1 }] },
  { id: "tg_dan_16", ten: "Thiên Đạo Niết Bàn Đan", pham: 8, cg: 17, img: "img/items/tg_dan_thien_dao_niet_ban.webp", mt: "Nghịch thiên cải mệnh, đưa thân thể đạt trạng thái đỉnh phong.", dung: [{ heal: 1 }] },
].map((x) => ({
  id: `item.thien_dao_thanh_nhan_${x.id}`, ten: x.ten, loai: "dan_duoc", pham_cap: x.pham, canh_gioi: x.cg,
  gia: x.pham === 6 ? 4500 : x.pham === 7 ? 16000 : 28000, img: x.img, mo_ta: x.mt, dung: x.dung,
  ...(x.pham === 8 ? { goi_y: "Luyện chế tại Luyện Bảo Đài hoặc đổi ở Bảo Khố Tông Môn." } : {}),
}));

export const TIEN_GIOI_GEAR = [
  // 20 Pháp khí & Tiên bảo (P6–8)
  { id: "tg_pk_01", ten: "Thanh Loan Phong Dực Phiến", pham: 6, cg: 6, he: ["phong"], bd: { toc_do: 0.14, phap_luc: 0.1 }, img: "img/items/tg_pk_thanh_loan_phien.webp" },
  { id: "tg_pk_02", ten: "Huyền Giao Thủy Lân Giáp", pham: 6, cg: 6, he: ["thuy"], bd: { ho_the: 0.1, khi_huyet: 0.14 }, img: "img/items/tg_pk_huyen_giao_giap.webp" },
  { id: "tg_pk_03", ten: "Bạch Kim Hổ Phách Đao", pham: 6, cg: 7, he: ["kim"], bd: { phap_luc: 0.12, vu_khi_uy: { dao: 0.12 } }, img: "img/items/tg_pk_bach_kim_ho_phach_dao.webp" },
  { id: "tg_pk_04", ten: "Linh Quy Trấn Nhạc Thuẫn", pham: 6, cg: 7, he: ["tho"], bd: { ho_the: 0.12, khi_huyet: 0.12 }, img: "img/items/tg_pk_linh_quy_tran_nhac_thuan.webp" },
  { id: "tg_pk_05", ten: "Nguyệt Ảnh Lang Nha Châm", pham: 6, cg: 8, he: ["am", "bang"], bd: { toc_do: 0.12, toc_do: 0.1 }, img: "img/items/tg_pk_nguyet_anh_lang_nha_cham.webp" },
  { id: "tg_pk_06", ten: "Thái Bạch Thạch Viên Chùy", pham: 6, cg: 8, he: ["tho", "kim"], bd: { ho_the: 0.12, khi_huyet: 0.14 }, img: "img/items/tg_pk_thai_bach_thach_vien_chuy.webp" },
  { id: "tg_pk_07", ten: "Tử Vân Lộc Quang Đăng", pham: 6, cg: 8, he: ["hoa", "moc"], bd: { phap_luc: 0.14, khang_tam_ma: 0.1 }, img: "img/items/tg_pk_tu_van_loc_quang_dang.webp" },
  { id: "tg_pk_08", ten: "Cửu Thiên Lôi Ưng Ấn", pham: 7, cg: 9, he: ["loi"], bd: { phap_luc: 0.18, toc_do: 0.1 }, img: "img/items/tg_pk_cuu_thien_loi_ung_an.webp" },
  { id: "tg_pk_09", ten: "Tử Điện Long Lân Kiếm", pham: 7, cg: 10, he: ["loi", "thuy"], bd: { phap_luc: 0.2, vu_khi_uy: { kiem: 0.16 } }, img: "img/items/tg_pk_tu_dien_long_lan_kiem.webp" },
  { id: "tg_pk_10", ten: "Cửu U Huyền Vũ Kính", pham: 7, cg: 10, he: ["thuy", "bang"], bd: { ho_the: 0.14, khang_tam_ma: 0.14 }, img: "img/items/tg_pk_cuu_u_huyen_vu_kinh.webp" },
  { id: "tg_pk_11", ten: "Canh Kim Bạch Hổ Phiên", pham: 7, cg: 11, he: ["kim"], bd: { phap_luc: 0.18, toc_do: 0.14 }, img: "img/items/tg_pk_canh_kim_bach_ho_phien.webp" },
  { id: "tg_pk_12", ten: "Ngân Tinh Thiên Lang Cung", pham: 7, cg: 11, he: ["phong", "am"], bd: { toc_do: 0.16, phap_luc: 0.16 }, img: "img/items/tg_pk_ngan_tinh_thien_lang_cung.webp" },
  { id: "tg_pk_13", ten: "Thông Tí Chiến Thần Côn", pham: 7, cg: 12, he: ["tho", "kim"], bd: { ho_the: 0.16, khi_huyet: 0.2 }, img: "img/items/tg_pk_thong_ti_chien_than_con.webp" },
  { id: "tg_pk_14", ten: "Kỳ Lân Tường Thụy Bình", pham: 7, cg: 12, he: ["moc", "thuy"], bd: { ho_the: 0.12, khi_huyet: 0.18 }, img: "img/items/tg_pk_ky_lan_tuong_thuy_binh.webp" },
  { id: "tg_pk_15", ten: "Tam Túc Kim Ô Chung", pham: 8, cg: 13, he: ["hoa", "kim"], bd: { ho_the: 0.18, phap_luc: 0.24 }, img: "img/items/tg_pk_tam_tuc_kim_o_chung.webp" },
  { id: "tg_pk_16", ten: "Chư Thiên Chúc Long Kiếm", pham: 8, cg: 14, he: ["thuy", "loi"], bd: { phap_luc: 0.28, vu_khi_uy: { kiem: 0.2 } }, img: "img/items/tg_pk_chu_thien_chuc_long_kiem.webp" },
  { id: "tg_pk_17", ten: "Vạn Cổ Càn Khôn Đồ", pham: 8, cg: 15, he: ["tho", "thuy"], bd: { ho_the: 0.2, khi_huyet: 0.24 }, img: "img/items/tg_pk_van_co_can_khon_do.webp" },
  { id: "tg_pk_18", ten: "Đấu Chiến Phá Không Kiếm", pham: 8, cg: 15, he: ["kim", "phong"], bd: { ho_the: 0.18, toc_do: 0.16 }, img: "img/items/tg_pk_dau_chien_pha_khong_kiem.webp" },
  { id: "tg_pk_19", ten: "Thanh Khâu Thiên Hồ Ấn", pham: 8, cg: 16, he: ["hoa", "am"], bd: { phap_luc: 0.28, khang_tam_ma: 0.22 }, img: "img/items/tg_pk_thanh_khau_thien_ho_an.webp" },
  { id: "tg_pk_20", ten: "Hỗn Nguyên Đại Đạo Châu", pham: 8, cg: 17, he: ["hoa", "kim", "thuy"], bd: { phap_luc: 0.3, ho_the: 0.2, khi_huyet: 0.25 }, img: "img/items/tg_pk_hon_nguyen_dai_dao_chau.webp" },
].map((x) => ({
  id: `item.thien_dao_thanh_nhan_${x.id}`, ten: x.ten, loai: "phap_khi", pham_cap: x.pham, canh_gioi: x.cg,
  he: x.he,
  hinh: x.he.length >= 3 ? ["AB", "C."] : x.he.length === 2 ? (x.pham === 8 ? ["AB", "A."] : ["AB"]) : (x.pham === 8 ? ["XX", "X."] : ["XX"]),
  linh_luc: x.pham === 6 ? 1.35 : x.pham === 7 ? 1.85 : 2.35,
  bi_dong: x.bd,
  chieu: { ten: x.ten, phi: x.pham === 6 ? 15 : x.pham === 7 ? 22 : 29, hoi: 2, uy: x.pham === 6 ? 1.04 : x.pham === 7 ? 1.12 : 1.22, dang: "cong" },
  gia: x.pham === 6 ? 8000 : x.pham === 7 ? 28000 : 28000, img: x.img,
  mo_ta: `Pháp khí Tiên Giới phẩm ${x.pham}, rèn từ tinh hoa yêu tộc.`,
  ...(x.pham === 8 ? { goi_y: "Chế tạo tại Luyện Bảo Đài từ nguyên liệu yêu tộc Tiên Giới P8." } : {}),
}));

export const TIEN_GIOI_MANUALS = [
  // 14 Công pháp Tiên cấp (P6–8)
  { id: "tg_cp_01", ten: "Lục Vĩ Huyễn Tâm Quyết", pham: 6, cg: 6, he: ["hoa", "am"], bd: { phap_luc: 0.14, chi_so: { than_thuc: 12 } }, img: "img/items/tg_cp_luc_vi_huyen_tam_quyet.webp" },
  { id: "tg_cp_02", ten: "Thanh Loan Ngự Phong Kinh", pham: 6, cg: 6, he: ["phong"], bd: { toc_do: 0.16, phap_luc: 0.1 }, img: "img/items/tg_cp_thanh_loan_ngu_phong_kinh.webp" },
  { id: "tg_cp_03", ten: "Huyền Giao Ngưng Băng Quyết", pham: 6, cg: 7, he: ["bang", "thuy"], bd: { phap_luc: 0.14, ho_the: 0.08 }, img: "img/items/tg_cp_huyen_giao_ngung_bang_quyet.webp" },
  { id: "tg_cp_04", ten: "Bạch Hổ Sát Phạt Kinh", pham: 6, cg: 8, he: ["kim"], bd: { ho_the: 0.1, toc_do: 0.12 }, img: "img/items/tg_cp_bach_ho_sat_phat_kinh.webp" },
  { id: "tg_cp_05", ten: "Thái Bạch Bất Động Sơn Quyết", pham: 6, cg: 8, he: ["tho"], bd: { ho_the: 0.12, khi_huyet: 0.14 }, img: "img/items/tg_cp_thai_bach_bat_dong_son_quyet.webp" },
  { id: "tg_cp_06", ten: "Cửu Thiên Lôi Đình Bí Lục", pham: 7, cg: 9, he: ["loi"], bd: { phap_luc: 0.2, chi_so: { than_thuc: 16 } }, img: "img/items/tg_cp_cuu_thien_loi_dinh_bi_luc.webp" },
  { id: "tg_cp_07", ten: "Thương Cổ Long Thần Kinh", pham: 7, cg: 10, he: ["thuy", "loi"], bd: { khi_huyet: 0.18, phap_luc: 0.18 }, img: "img/items/tg_cp_thuong_co_long_than_kinh.webp" },
  { id: "tg_cp_08", ten: "Bắc Minh Huyền Vũ Quyết", pham: 7, cg: 11, he: ["thuy", "tho"], bd: { ho_the: 0.16, khi_huyet: 0.2 }, img: "img/items/tg_cp_bac_minh_huyen_vu_quyet.webp" },
  { id: "tg_cp_09", ten: "Tham Lang Thực Nguyệt Pháp", pham: 7, cg: 12, he: ["am", "phong"], bd: { toc_do: 0.18, toc_do: 0.14 }, img: "img/items/tg_cp_tham_lang_thuc_nguyet_phap.webp" },
  { id: "tg_cp_10", ten: "Thái Sơ Cửu Vĩ Tiên Kinh", pham: 8, cg: 13, he: ["hoa", "am"], bd: { phap_luc: 0.26, khang_tam_ma: 0.2 }, img: "img/items/tg_cp_thai_so_cuu_vi_tien_kinh.webp" },
  { id: "tg_cp_11", ten: "Hỗn Nguyên Tổ Long Đạo Điển", pham: 8, cg: 14, he: ["thuy", "loi"], bd: { khi_huyet: 0.24, phap_luc: 0.24 }, img: "img/items/tg_cp_hon_nguyen_to_long_dao_dien.webp" },
  { id: "tg_cp_12", ten: "Đấu Chiến Ma Viên Thần Quyền", pham: 8, cg: 15, he: ["tho", "kim"], bd: { ho_the: 0.2, khi_huyet: 0.24 }, img: "img/items/tg_cp_dau_chien_ma_vien_than_quyen.webp" },
  { id: "tg_cp_13", ten: "Vạn Thú Quy Tông Đại Pháp", pham: 8, cg: 16, he: ["moc", "tho"], bd: { ho_the: 0.18, phap_luc: 0.24 }, img: "img/items/tg_cp_van_thu_quy_tong_dai_phap.webp" },
  { id: "tg_cp_14", ten: "Hồng Mông Thái Thanh Đạo Kinh", pham: 8, cg: 17, he: ["hoa", "kim", "moc"], bd: { phap_luc: 0.3, ho_the: 0.16, khang_tam_ma: 0.24 }, img: "img/items/tg_cp_hong_mong_thai_thanh_dao_kinh.webp" },
].map((x) => ({
  id: `item.thien_dao_thanh_nhan_${x.id}`, ten: x.ten, loai: "cong_phap", pham_cap: x.pham, canh_gioi: x.cg,
  he: x.he,
  hinh: x.he.length >= 3 ? ["AB", "C."] : x.he.length === 2 ? (x.pham === 8 ? ["AB", "A."] : ["AB"]) : (x.pham === 8 ? ["XX", "X."] : ["XX"]),
  linh_luc: x.pham === 6 ? 1.35 : x.pham === 7 ? 1.85 : 2.35,
  bi_dong: x.bd,
  chieu: { ten: x.ten, phi: x.pham === 6 ? 15 : x.pham === 7 ? 22 : 29, hoi: 2, uy: x.pham === 6 ? 1.04 : x.pham === 7 ? 1.12 : 1.22, dang: "cong" },
  gia: x.pham === 6 ? 9000 : x.pham === 7 ? 28000 : 28000, img: x.img,
  mo_ta: `Công pháp Tiên cấp phẩm ${x.pham}, ngộ ra từ huyết mạch thượng cổ.`,
  ...(x.pham === 8 ? { goi_y: "Lĩnh ngộ & chế tạo tại Luyện Bảo Đài từ tinh hoa yêu tộc P8." } : {}),
}));

export const TIEN_GIOI_FORMATIONS = [
  // 10 Trận bàn (P6–8, gồm P8 Nghịch Thiên & dùng cho cảnh giới trên Hóa Thần)
  { id: "tg_tb_01", ten: "Lục Hợp Tiên Linh Trận Bàn", pham: 6, cg: 6, he: ["moc", "thuy"], img: "img/items/tg_tb_luc_hop_tien_linh.webp" },
  { id: "tg_tb_02", ten: "Canh Kim Kiếm Sát Trận Bàn", pham: 6, cg: 7, he: ["kim"], img: "img/items/tg_tb_canh_kim_kiem_sat.webp" },
  { id: "tg_tb_03", ten: "Băng Phong Tỏa Hải Trận Bàn", pham: 6, cg: 8, he: ["bang", "thuy"], img: "img/items/tg_tb_bang_phong_toa_hai.webp" },
  { id: "tg_tb_04", ten: "Cửu Thiên Thần Lôi Trận Bàn", pham: 7, cg: 9, he: ["loi"], img: "img/items/tg_tb_cuu_thien_than_loi.webp" },
  { id: "tg_tb_05", ten: "Tứ Tượng Huyền Vũ Trận Bàn", pham: 7, cg: 11, he: ["thuy", "tho"], img: "img/items/tg_tb_tu_tuong_huyen_vu.webp" },
  { id: "tg_tb_06", ten: "Chu Thiên Tinh Đấu Trận Bàn", pham: 7, cg: 12, he: ["hoa", "am"], img: "img/items/tg_tb_chu_thien_tinh_dau.webp" },
  { id: "tg_tb_07", ten: "Chuẩn Thánh Tru Tiên Trận Bàn", pham: 8, cg: 13, he: ["kim", "loi"], img: "img/items/tg_tb_chuan_thanh_tru_tien.webp" },
  { id: "tg_tb_08", ten: "Hỗn Độn Đô Thiên Trận Bàn", pham: 8, cg: 14, he: ["tho", "hoa"], img: "img/items/tg_tb_hon_don_do_thien.webp" },
  { id: "tg_tb_09", ten: "Thái Cực Âm Dương Trận Bàn", pham: 8, cg: 16, he: ["thuy", "hoa"], img: "img/items/tg_tb_thai_cuc_am_duong.webp" },
  { id: "tg_tb_10", ten: "Nghịch Thiên Vạn Cổ Tụ Linh Trận Bàn", pham: 8, cg: 17, he: ["kim", "moc", "thuy", "hoa", "tho"], img: "img/items/tg_tb_nghich_thien_van_co.webp" },
].map((x, idx) => {
  const kieuList = ["tu_linh", "sat", "khon", "phong_ho", "phong_ho", "ngu_hanh", "pha_thuan", "sat", "ngu_hanh", "tu_linh"];
  return {
    id: `item.thien_dao_thanh_nhan_${x.id}`, ten: x.ten, loai: "tran_ban", pham_cap: Math.min(7, x.pham), canh_gioi: x.cg,
    tran_phap: { kieu: kieuList[idx % kieuList.length] },
    ...(kieuList[idx % kieuList.length] === "ngu_hanh" ? { he: x.he } : {}),
    gia: x.pham === 6 ? 9500 : x.pham === 7 ? 28000 : 28000, img: x.img,
    mo_ta: `Trận bàn Tiên Giới phẩm ${x.pham} (dùng tốt cho cảnh giới trên Hóa Thần tới ${x.pham === 8 ? "Thiên Đạo Thánh Nhân" : "Kim Tiên"}).`,
    ...(x.pham === 8 ? { goi_y: "Khắc chế tại Luyện Bảo Đài từ nguyên liệu yêu tộc P8." } : {}),
  };
});

export const TIEN_GIOI_TALISMANS = [
  // 12 Phù chú (P6–8, gồm P8 Nghịch Thiên)
  { id: "tg_pc_01", ten: "Thanh Loan Độn Không Phù", pham: 6, cg: 6, img: "img/items/tg_pc_thanh_loan_don_khong.webp" },
  { id: "tg_pc_02", ten: "Huyền Quy Hộ Thân Phù", pham: 6, cg: 6, img: "img/items/tg_pc_huyen_quy_ho_than.webp" },
  { id: "tg_pc_03", ten: "Bạch Hổ Phá Giáp Phù", pham: 6, cg: 7, img: "img/items/tg_pc_bach_ho_pha_giap.webp" },
  { id: "tg_pc_04", ten: "Xích Hà Huyễn Ảnh Phù", pham: 6, cg: 8, img: "img/items/tg_pc_xich_ha_huyen_anh.webp" },
  { id: "tg_pc_05", ten: "Tử Điện Dẫn Lôi Phù", pham: 7, cg: 9, img: "img/items/tg_pc_tu_dien_dan_loi.webp" },
  { id: "tg_pc_06", ten: "Bắc Minh Hàn Băng Phù", pham: 7, cg: 10, img: "img/items/tg_pc_bac_minh_han_bang.webp" },
  { id: "tg_pc_07", ten: "Thái Dương Phá Ma Phù", pham: 7, cg: 11, img: "img/items/tg_pc_thai_duong_pha_ma.webp" },
  { id: "tg_pc_08", ten: "Kỳ Lân Tường Phúc Phù", pham: 7, cg: 12, img: "img/items/tg_pc_ky_lan_tuong_phuc.webp" },
  { id: "tg_pc_09", ten: "Nghịch Thiên Độn Thế Phù", pham: 8, cg: 13, img: "img/items/tg_pc_nghich_thien_don_the.webp" },
  { id: "tg_pc_10", ten: "Hỗn Nguyên Trấn Hồn Phù", pham: 8, cg: 14, img: "img/items/tg_pc_hon_nguyen_tran_hon.webp" },
  { id: "tg_pc_11", ten: "Tru Tiên Nhất Kích Phù", pham: 8, cg: 16, img: "img/items/tg_pc_tru_tien_nhat_kich.webp" },
  { id: "tg_pc_12", ten: "Thiên Đạo Bất Diệt Thần Phù", pham: 8, cg: 17, img: "img/items/tg_pc_thien_dao_bat_diet.webp" },
].map((x) => ({
  id: `item.thien_dao_thanh_nhan_${x.id}`, ten: x.ten, loai: "phu_luc", pham_cap: x.pham, canh_gioi: x.cg, dung: [{ heal: 0.35 }],
  gia: x.pham === 6 ? 5000 : x.pham === 7 ? 16000 : 28000, img: x.img,
  mo_ta: `Phù chú Tiên Giới phẩm ${x.pham}${x.pham === 8 ? " (Nghịch Thiên)" : ""}, bộc phát uy lực tức thì khi lâm trận.`,
  ...(x.pham === 8 ? { goi_y: "Chế tạo tại Luyện Bảo Đài từ linh dược & yêu tài P8." } : {}),
}));

export const TIEN_GIOI_FIRES = [
  // 8 Dị hỏa Tiên Giới (P7–8)
  { id: "tg_dh_01", ten: "Nam Minh Ly Hỏa", pham: 7, cg: 9, dh: 36, img: "img/items/tg_dh_nam_minh_ly_hoa.webp" },
  { id: "tg_dh_02", ten: "Cửu Thiên Lôi Viêm", pham: 7, cg: 10, dh: 40, img: "img/items/tg_dh_cuu_thien_loi_viem.webp" },
  { id: "tg_dh_03", ten: "Huyền Minh Cốt Lãnh Hỏa", pham: 7, cg: 11, dh: 44, img: "img/items/tg_dh_huyen_minh_cot_lanh.webp" },
  { id: "tg_dh_04", ten: "Thanh Khâu Huyễn Hồ Viêm", pham: 7, cg: 12, dh: 48, img: "img/items/tg_dh_thanh_khau_huyen_ho.webp" },
  { id: "tg_dh_05", ten: "Tam Túc Kim Ô Chân Hỏa", pham: 8, cg: 13, dh: 56, img: "img/items/tg_dh_tam_tuc_kim_o.webp" },
  { id: "tg_dh_06", ten: "Phượng Hoàng Niết Bàn Viêm", pham: 8, cg: 14, dh: 62, img: "img/items/tg_dh_phuong_hoang_niet_ban.webp" },
  { id: "tg_dh_07", ten: "Hỗn Độn Đế Viêm", pham: 8, cg: 16, dh: 68, img: "img/items/tg_dh_hon_don_de_viem.webp" },
  { id: "tg_dh_08", ten: "Hồng Mông Khai Thiên Hỏa", pham: 8, cg: 17, dh: 75, img: "img/items/tg_dh_hong_mong_khai_thien.webp" },
].map((x) => ({
  id: `item.thien_dao_thanh_nhan_${x.id}`, ten: x.ten, loai: "di_hoa", kieu_di_hoa: "burn",
  pham_cap: x.pham, canh_gioi: x.cg, he: ["hoa"], di_hoa: x.dh,
  net: [
    { on: "battleStart", do: "effect", effect: { kind: "empower", turns: 2, ratio: x.pham === 8 ? 0.22 : 0.16, chance: 0.9 } },
    { on: "hit", chance: x.pham === 8 ? 0.8 : 0.65, do: "effect", effect: { kind: "burn", turns: 3, ratio: x.pham === 8 ? 0.35 : 0.25, chance: 0.8 } },
  ],
  gia: x.pham === 7 ? 28000 : 28000, img: x.img,
  mo_ta: `Dị hỏa Tiên Giới phẩm ${x.pham} (${x.dh} hỏa lực), ngưng tụ tại Luyện Bảo Đài.`,
  ...(x.pham === 8 ? { goi_y: "Ngưng tụ tại Luyện Bảo Đài từ linh dược & yêu tài hệ Hỏa P8." } : {}),
}));

export const TIEN_GIOI_ITEMS = [
  ...TIEN_GIOI_MATS,
  ...TIEN_GIOI_HERBS,
  ...TIEN_GIOI_PILLS,
  ...TIEN_GIOI_GEAR,
  ...TIEN_GIOI_MANUALS,
  ...TIEN_GIOI_FORMATIONS,
  ...TIEN_GIOI_TALISMANS,
  ...TIEN_GIOI_FIRES,
];

// 4 luồng công thức Luyện Bảo Đài mới cho v1.2.0
export const TIEN_GIOI_CRAFT_RECIPES = [
  // 1. Tộc Phẩm Dung Luyện
  {
    id: "craft_tg_luc_vi_huyen_tam",
    targetId: "item.thien_dao_thanh_nhan_tg_cp_01",
    cat: "cong_phap", pham: 6, minRealm: 6, linhThach: 25000, ngoDaoBonus: 3,
    mats: [
      { id: "item.thien_dao_thanh_nhan_tg_nl_ho_p6", count: 3 },
      { id: "item.thien_dao_thanh_nhan_tg_duoc_01", count: 2 },
    ],
    desc: "[Tộc Phẩm Dung Luyện] Dung luyện Lục Vĩ Linh Mao thành Lục Vĩ Huyễn Tâm Quyết.",
  },
  {
    id: "craft_tg_tu_dien_kiem",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_09",
    cat: "phap_khi", pham: 7, minRealm: 9, linhThach: 65000, ngoDaoBonus: 5,
    mats: [
      { id: "item.thien_dao_thanh_nhan_tg_nl_giao_p7", count: 3 },
      { id: "item.thien_dao_thanh_nhan_tg_duoc_08", count: 2 },
    ],
    desc: "[Tộc Phẩm Dung Luyện] Rèn gân Tử Điện Chân Long thành Tử Điện Long Lân Kiếm.",
  },
  {
    id: "craft_tg_tam_tuc_chung",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_15",
    cat: "phap_khi", pham: 8, minRealm: 13, linhThach: 160000, ngoDaoBonus: 8,
    mats: [
      { id: "item.thien_dao_thanh_nhan_tg_nl_ung_p8", count: 3 },
      { id: "item.thien_dao_thanh_nhan_tg_duoc_15", count: 2 },
    ],
    desc: "[Tộc Phẩm Dung Luyện] Đúc Kim Ô Niết Bàn Vũ thành Tam Túc Kim Ô Chung.",
  },
  // 2. Thăng Phẩm Vượt Bậc
  {
    id: "craft_tg_bo_thien_dao_co_dan",
    targetId: "item.thien_dao_thanh_nhan_bo_thien_dao_co_dan",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 12000, ngoDaoBonus: 2,
    mats: [
      { id: "item.thien_dao_thanh_nhan_tg_duoc_05", count: 2 },
      { id: "item.thien_dao_thanh_nhan_tg_nl_thu_p6", count: 1 },
    ],
    desc: "[Thăng Phẩm Vượt Bậc] Luyện Bổ Thiên Tục Đạo Đan chữa đạo cơ mọi cảnh giới.",
  },
  {
    id: "craft_tg_hon_nguyen_dao_chau",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_20",
    cat: "phap_khi", pham: 8, minRealm: 15, linhThach: 240000, ngoDaoBonus: 10,
    mats: [
      { id: "item.thien_dao_thanh_nhan_tg_nl_ho_p8", count: 2 },
      { id: "item.thien_dao_thanh_nhan_tg_nl_giao_p8", count: 2 },
      { id: "item.thien_dao_thanh_nhan_tg_nl_quy_p8", count: 2 },
    ],
    desc: "[Thăng Phẩm Vượt Bậc] Hợp nhất tam tộc bảo vật đúc Hỗn Nguyên Đại Đạo Châu.",
  },
  // 3. Ngưng Tụ Dị Hỏa
  {
    id: "craft_tg_nam_minh_ly_hoa",
    targetId: "item.thien_dao_thanh_nhan_tg_dh_01",
    cat: "di_hoa", pham: 7, minRealm: 9, linhThach: 80000, ngoDaoBonus: 6,
    mats: [
      { id: "item.thien_dao_thanh_nhan_tg_nl_ung_p7", count: 3 },
      { id: "item.thien_dao_thanh_nhan_tg_duoc_11", count: 1 },
    ],
    desc: "[Ngưng Tụ Dị Hỏa] Ngưng tụ Nam Minh Ly Hỏa từ xương cánh hỏa tước.",
  },
  {
    id: "craft_tg_hong_mong_khai_thien_hoa",
    targetId: "item.thien_dao_thanh_nhan_tg_dh_08",
    cat: "di_hoa", pham: 8, minRealm: 15, linhThach: 260000, ngoDaoBonus: 12,
    mats: [
      { id: "item.thien_dao_thanh_nhan_tg_nl_ung_p8", count: 2 },
      { id: "item.thien_dao_thanh_nhan_tg_nl_ho_cop_p8", count: 2 },
      { id: "item.thien_dao_thanh_nhan_tg_duoc_15", count: 3 },
    ],
    desc: "[Ngưng Tụ Dị Hỏa] Khai thiên ngưng tụ Hồng Mông Khai Thiên Hỏa (Nghịch Thiên).",
  },
  // 4. Phối Chế Trận & Phù
  {
    id: "craft_tg_van_co_tu_linh_tb",
    targetId: "item.thien_dao_thanh_nhan_tg_tb_10",
    cat: "tran_ban", pham: 8, minRealm: 12, linhThach: 180000, ngoDaoBonus: 8,
    mats: [
      { id: "item.thien_dao_thanh_nhan_tg_nl_quy_p8", count: 2 },
      { id: "item.thien_dao_thanh_nhan_tg_nl_giao_p8", count: 2 },
    ],
    desc: "[Phối Chế Trận & Phù] Khắc Nghịch Thiên Vạn Cổ Tụ Linh Trận Bàn (P8).",
  },
  {
    id: "craft_tg_nghich_thien_phu",
    targetId: "item.thien_dao_thanh_nhan_tg_pc_09",
    cat: "phu_luc", pham: 8, minRealm: 12, linhThach: 90000, ngoDaoBonus: 5,
    mats: [
      { id: "item.thien_dao_thanh_nhan_tg_nl_lang_p8", count: 1 },
      { id: "item.thien_dao_thanh_nhan_tg_duoc_13", count: 1 },
    ],
    desc: "[Phối Chế Trận & Phù] Chế Nghịch Thiên Độn Thế Phù (P8).",
  },
  {
    id: "craft_tg_thien_dao_bat_diet_phu",
    targetId: "item.thien_dao_thanh_nhan_tg_pc_12",
    cat: "phu_luc", pham: 8, minRealm: 15, linhThach: 150000, ngoDaoBonus: 8,
    mats: [
      { id: "item.thien_dao_thanh_nhan_tg_nl_thu_p8", count: 2 },
      { id: "item.thien_dao_thanh_nhan_tg_duoc_16", count: 1 },
    ],
    desc: "[Phối Chế Trận & Phù] Chế Thiên Đạo Bất Diệt Thần Phù (P8).",
  },
  // 4. Tự động bổ sung công thức đầy đủ cho vật phẩm Tiên Giới v1.2
  {
    id: "craft_auto_chan_duong_than_dan",
    targetId: "item.thien_dao_thanh_nhan_chan_duong_than_dan",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_duoc_02", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_nl_ung_p6", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Tử Hà Linh Chi cùng Thanh Loan Tiên Vũ thành Chân · Dưỡng Thần Đan.",
  },
  {
    id: "craft_auto_chan_thai_hu_dan",
    targetId: "item.thien_dao_thanh_nhan_chan_thai_hu_dan",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_duoc_09", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_nl_ho_cop_p7", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Cửu U Hoàng Liên cùng Cùng Kỳ Hung Cốt thành Chân · Thái Hư Đan.",
  },
  {
    id: "craft_auto_tg_dan_04",
    targetId: "item.thien_dao_thanh_nhan_tg_dan_04",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_duoc_04", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_nl_giao_p6", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Kim Tinh Ngũ Vị Tử cùng Huyền Giao Lân Phiến thành Ngọc Lộ Hồi Thiên Đan.",
  },
  {
    id: "craft_auto_tg_dan_05",
    targetId: "item.thien_dao_thanh_nhan_tg_dan_05",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_duoc_05", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_nl_quy_p6", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Cửu Diệp Bổ Thiên Thảo cùng Linh Quy Huyền Giáp thành Nhân Tiên Ngưng Nguyên Đan.",
  },
  {
    id: "craft_auto_tg_dan_06",
    targetId: "item.thien_dao_thanh_nhan_tg_dan_06",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_duoc_06", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_nl_lang_p6", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Bích Hải Long Diên Quả cùng Băng Phong Lang Nha thành Tử Tiêu Kháng Lôi Đan.",
  },
  {
    id: "craft_auto_tg_dan_07",
    targetId: "item.thien_dao_thanh_nhan_tg_dan_07",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_bo_thien_dao_co_dan", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_nl_vien_p6", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Bổ Thiên Tục Đạo Đan cùng Thái Bạch Viên Cốt thành Huyền Hồ Dưỡng Hồn Đan.",
  },
  {
    id: "craft_auto_tg_dan_08",
    targetId: "item.thien_dao_thanh_nhan_tg_dan_08",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dan_08", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_nl_thu_p7", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Long Tủy Tôi Thể Đan cùng Kỳ Lân Tường Thụy Châu thành Long Tủy Tôi Thể Đan.",
  },
  {
    id: "craft_auto_tg_dan_09",
    targetId: "item.thien_dao_thanh_nhan_tg_dan_09",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dan_09", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_duoc_07", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Huyền Vũ Trường Sinh Đan cùng Thái Ất Huyền Sâm thành Huyền Vũ Trường Sinh Đan.",
  },
  {
    id: "craft_auto_tg_dan_10",
    targetId: "item.thien_dao_thanh_nhan_tg_dan_10",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dan_10", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_duoc_08", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Bàn Đào Diên Thọ Đan cùng Tử Tiêu Lôi Liên Hoa thành Bàn Đào Diên Thọ Đan.",
  },
  {
    id: "craft_auto_tg_dan_11",
    targetId: "item.thien_dao_thanh_nhan_tg_dan_11",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dan_11", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_duoc_09", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Kim Tiên Ngộ Đạo Đan cùng Cửu U Hoàng Liên thành Kim Tiên Ngộ Đạo Đan.",
  },
  {
    id: "craft_auto_tg_dan_12",
    targetId: "item.thien_dao_thanh_nhan_tg_dan_12",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pk_17", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_duoc_16", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Vạn Cổ Càn Khôn Đồ cùng Bất Tử Thần Hoàng Chi thành Đại La Kim Nguyên Đan.",
  },
  {
    id: "craft_auto_tg_dan_13",
    targetId: "item.thien_dao_thanh_nhan_tg_dan_13",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pk_18", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_dan_12", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Đấu Chiến Phá Không Kiếm cùng Đại La Kim Nguyên Đan thành Chuẩn Thánh Trảm Thi Đan.",
  },
  {
    id: "craft_auto_tg_dan_14",
    targetId: "item.thien_dao_thanh_nhan_tg_dan_14",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pk_19", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_dan_13", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Thanh Khâu Thiên Hồ Ấn cùng Chuẩn Thánh Trảm Thi Đan thành Hỗn Nguyên Bất Diệt Đan.",
  },
  {
    id: "craft_auto_tg_dan_15",
    targetId: "item.thien_dao_thanh_nhan_tg_dan_15",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pk_20", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_dan_14", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Hỗn Nguyên Đại Đạo Châu cùng Hỗn Nguyên Bất Diệt Đan thành Thánh Nhân Vô Cực Đan.",
  },
  {
    id: "craft_auto_tg_dan_16",
    targetId: "item.thien_dao_thanh_nhan_tg_dan_16",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_cp_10", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_dan_15", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Thái Sơ Cửu Vĩ Tiên Kinh cùng Thánh Nhân Vô Cực Đan thành Thiên Đạo Niết Bàn Đan.",
  },
  {
    id: "craft_auto_tg_pk_01",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_01",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pk_05", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_dan_04", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Nguyệt Ảnh Lang Nha Châm cùng Ngọc Lộ Hồi Thiên Đan thành Thanh Loan Phong Dực Phiến.",
  },
  {
    id: "craft_auto_tg_pk_02",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_02",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pk_06", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_dan_05", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Thái Bạch Thạch Viên Chùy cùng Nhân Tiên Ngưng Nguyên Đan thành Huyền Giao Thủy Lân Giáp.",
  },
  {
    id: "craft_auto_tg_pk_03",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_03",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pk_07", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_dan_06", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Tử Vân Lộc Quang Đăng cùng Tử Tiêu Kháng Lôi Đan thành Bạch Kim Hổ Phách Đao.",
  },
  {
    id: "craft_auto_tg_pk_04",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_04",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_cp_01", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_dan_07", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Lục Vĩ Huyễn Tâm Quyết cùng Huyền Hồ Dưỡng Hồn Đan thành Linh Quy Trấn Nhạc Thuẫn.",
  },
  {
    id: "craft_auto_tg_pk_05",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_05",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_cp_02", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pk_01", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Thanh Loan Ngự Phong Kinh cùng Thanh Loan Phong Dực Phiến thành Nguyệt Ảnh Lang Nha Châm.",
  },
  {
    id: "craft_auto_tg_pk_06",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_06",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_cp_03", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pk_02", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Huyền Giao Ngưng Băng Quyết cùng Huyền Giao Thủy Lân Giáp thành Thái Bạch Thạch Viên Chùy.",
  },
  {
    id: "craft_auto_tg_pk_07",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_07",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_cp_04", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pk_03", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Bạch Hổ Sát Phạt Kinh cùng Bạch Kim Hổ Phách Đao thành Tử Vân Lộc Quang Đăng.",
  },
  {
    id: "craft_auto_tg_pk_08",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_08",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_tb_05", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pk_12", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Tứ Tượng Huyền Vũ Trận Bàn cùng Ngân Tinh Thiên Lang Cung thành Cửu Thiên Lôi Ưng Ấn.",
  },
  {
    id: "craft_auto_tg_pk_10",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_10",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pc_05", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pk_14", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Tử Điện Dẫn Lôi Phù cùng Kỳ Lân Tường Thụy Bình thành Cửu U Huyền Vũ Kính.",
  },
  {
    id: "craft_auto_tg_pk_11",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_11",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pc_06", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_cp_06", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Bắc Minh Hàn Băng Phù cùng Cửu Thiên Lôi Đình Bí Lục thành Canh Kim Bạch Hổ Phiên.",
  },
  {
    id: "craft_auto_tg_pk_12",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_12",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pc_07", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_cp_07", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Thái Dương Phá Ma Phù cùng Thương Cổ Long Thần Kinh thành Ngân Tinh Thiên Lang Cung.",
  },
  {
    id: "craft_auto_tg_pk_13",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_13",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pc_08", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_cp_08", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Kỳ Lân Tường Phúc Phù cùng Bắc Minh Huyền Vũ Quyết thành Thông Tí Chiến Thần Côn.",
  },
  {
    id: "craft_auto_tg_pk_14",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_14",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dh_01", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_cp_09", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Nam Minh Ly Hỏa cùng Tham Lang Thực Nguyệt Pháp thành Kỳ Lân Tường Thụy Bình.",
  },
  {
    id: "craft_auto_tg_pk_16",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_16",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dh_08", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_tb_10", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Hồng Mông Khai Thiên Hỏa cùng Nghịch Thiên Vạn Cổ Tụ Linh Trận Bàn thành Chư Thiên Chúc Long Kiếm.",
  },
  {
    id: "craft_auto_tg_pk_17",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_17",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_duoc_13", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pc_09", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Hỗn Độn Thanh Liên Tử cùng Nghịch Thiên Độn Thế Phù thành Vạn Cổ Càn Khôn Đồ.",
  },
  {
    id: "craft_auto_tg_pk_18",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_18",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_duoc_14", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pc_10", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Hồng Mông Tử Khí Thảo cùng Hỗn Nguyên Trấn Hồn Phù thành Đấu Chiến Phá Không Kiếm.",
  },
  {
    id: "craft_auto_tg_pk_19",
    targetId: "item.thien_dao_thanh_nhan_tg_pk_19",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_duoc_15", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pc_11", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Thái Dương Chân Hỏa Quả cùng Tru Tiên Nhất Kích Phù thành Thanh Khâu Thiên Hồ Ấn.",
  },
  {
    id: "craft_auto_tg_cp_02",
    targetId: "item.thien_dao_thanh_nhan_tg_cp_02",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_bo_thien_dao_co_dan", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pc_03", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Bổ Thiên Tục Đạo Đan cùng Bạch Hổ Phá Giáp Phù thành Thanh Loan Ngự Phong Kinh.",
  },
  {
    id: "craft_auto_tg_cp_03",
    targetId: "item.thien_dao_thanh_nhan_tg_cp_03",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_chan_duong_than_dan", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pc_04", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Chân · Dưỡng Thần Đan cùng Xích Hà Huyễn Ảnh Phù thành Huyền Giao Ngưng Băng Quyết.",
  },
  {
    id: "craft_auto_tg_cp_04",
    targetId: "item.thien_dao_thanh_nhan_tg_cp_04",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dan_04", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_nl_ho_p6", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Ngọc Lộ Hồi Thiên Đan cùng Lục Vĩ Linh Mao thành Bạch Hổ Sát Phạt Kinh.",
  },
  {
    id: "craft_auto_tg_cp_05",
    targetId: "item.thien_dao_thanh_nhan_tg_cp_05",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dan_05", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_nl_ung_p6", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Nhân Tiên Ngưng Nguyên Đan cùng Thanh Loan Tiên Vũ thành Thái Bạch Bất Động Sơn Quyết.",
  },
  {
    id: "craft_auto_tg_cp_06",
    targetId: "item.thien_dao_thanh_nhan_tg_cp_06",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dan_09", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_nl_ho_p7", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Huyền Vũ Trường Sinh Đan cùng Thiên Tiêu Hồ Huyết thành Cửu Thiên Lôi Đình Bí Lục.",
  },
  {
    id: "craft_auto_tg_cp_07",
    targetId: "item.thien_dao_thanh_nhan_tg_cp_07",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dan_10", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_nl_ung_p7", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Bàn Đào Diên Thọ Đan cùng Nam Minh Hỏa Linh Cốt thành Thương Cổ Long Thần Kinh.",
  },
  {
    id: "craft_auto_tg_cp_08",
    targetId: "item.thien_dao_thanh_nhan_tg_cp_08",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dan_11", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_nl_ho_cop_p7", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Kim Tiên Ngộ Đạo Đan cùng Cùng Kỳ Hung Cốt thành Bắc Minh Huyền Vũ Quyết.",
  },
  {
    id: "craft_auto_tg_cp_09",
    targetId: "item.thien_dao_thanh_nhan_tg_cp_09",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pk_08", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_nl_giao_p7", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Cửu Thiên Lôi Ưng Ấn cùng Tử Điện Long Gân thành Tham Lang Thực Nguyệt Pháp.",
  },
  {
    id: "craft_auto_tg_cp_10",
    targetId: "item.thien_dao_thanh_nhan_tg_cp_10",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pk_19", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_nl_lang_p8", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Thanh Khâu Thiên Hồ Ấn cùng Tham Lang Hư Không Nhãn thành Thái Sơ Cửu Vĩ Tiên Kinh.",
  },
  {
    id: "craft_auto_tg_cp_11",
    targetId: "item.thien_dao_thanh_nhan_tg_cp_11",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pk_20", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_nl_vien_p8", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Hỗn Nguyên Đại Đạo Châu cùng Hỗn Thế Ma Viên Tâm thành Hỗn Nguyên Tổ Long Đạo Điển.",
  },
  {
    id: "craft_auto_tg_cp_12",
    targetId: "item.thien_dao_thanh_nhan_tg_cp_12",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_cp_10", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_nl_thu_p8", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Thái Sơ Cửu Vĩ Tiên Kinh cùng Bạch Trạch Thánh Văn thành Đấu Chiến Ma Viên Thần Quyền.",
  },
  {
    id: "craft_auto_tg_cp_13",
    targetId: "item.thien_dao_thanh_nhan_tg_cp_13",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_cp_11", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_duoc_13", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Hỗn Nguyên Tổ Long Đạo Điển cùng Hỗn Độn Thanh Liên Tử thành Vạn Thú Quy Tông Đại Pháp.",
  },
  {
    id: "craft_auto_tg_cp_14",
    targetId: "item.thien_dao_thanh_nhan_tg_cp_14",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_cp_12", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_duoc_14", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Đấu Chiến Ma Viên Thần Quyền cùng Hồng Mông Tử Khí Thảo thành Hồng Mông Thái Thanh Đạo Kinh.",
  },
  {
    id: "craft_auto_tg_tb_01",
    targetId: "item.thien_dao_thanh_nhan_tg_tb_01",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_cp_01", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_duoc_04", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Lục Vĩ Huyễn Tâm Quyết cùng Kim Tinh Ngũ Vị Tử thành Lục Hợp Tiên Linh Trận Bàn.",
  },
  {
    id: "craft_auto_tg_tb_02",
    targetId: "item.thien_dao_thanh_nhan_tg_tb_02",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_cp_02", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_duoc_05", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Thanh Loan Ngự Phong Kinh cùng Cửu Diệp Bổ Thiên Thảo thành Canh Kim Kiếm Sát Trận Bàn.",
  },
  {
    id: "craft_auto_tg_tb_03",
    targetId: "item.thien_dao_thanh_nhan_tg_tb_03",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_cp_03", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_duoc_06", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Huyền Giao Ngưng Băng Quyết cùng Bích Hải Long Diên Quả thành Băng Phong Tỏa Hải Trận Bàn.",
  },
  {
    id: "craft_auto_tg_tb_04",
    targetId: "item.thien_dao_thanh_nhan_tg_tb_04",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_cp_08", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_duoc_11", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Bắc Minh Huyền Vũ Quyết cùng Bàn Đào Tiên Quả thành Cửu Thiên Thần Lôi Trận Bàn.",
  },
  {
    id: "craft_auto_tg_tb_05",
    targetId: "item.thien_dao_thanh_nhan_tg_tb_05",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_cp_09", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_duoc_12", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Tham Lang Thực Nguyệt Pháp cùng Dưỡng Hồn Mộc Tâm thành Tứ Tượng Huyền Vũ Trận Bàn.",
  },
  {
    id: "craft_auto_tg_tb_06",
    targetId: "item.thien_dao_thanh_nhan_tg_tb_06",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_tb_04", count: 2 }, { id: "item.thien_dao_thanh_nhan_chan_thai_hu_dan", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Cửu Thiên Thần Lôi Trận Bàn cùng Chân · Thái Hư Đan thành Chu Thiên Tinh Đấu Trận Bàn.",
  },
  {
    id: "craft_auto_tg_tb_07",
    targetId: "item.thien_dao_thanh_nhan_tg_tb_07",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pc_09", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_dan_16", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Nghịch Thiên Độn Thế Phù cùng Thiên Đạo Niết Bàn Đan thành Chuẩn Thánh Tru Tiên Trận Bàn.",
  },
  {
    id: "craft_auto_tg_tb_08",
    targetId: "item.thien_dao_thanh_nhan_tg_tb_08",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pc_10", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pk_15", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Hỗn Nguyên Trấn Hồn Phù cùng Tam Túc Kim Ô Chung thành Hỗn Độn Đô Thiên Trận Bàn.",
  },
  {
    id: "craft_auto_tg_tb_09",
    targetId: "item.thien_dao_thanh_nhan_tg_tb_09",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pc_11", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pk_16", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Tru Tiên Nhất Kích Phù cùng Chư Thiên Chúc Long Kiếm thành Thái Cực Âm Dương Trận Bàn.",
  },
  {
    id: "craft_auto_tg_pc_01",
    targetId: "item.thien_dao_thanh_nhan_tg_pc_01",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pc_03", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pk_02", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Bạch Hổ Phá Giáp Phù cùng Huyền Giao Thủy Lân Giáp thành Thanh Loan Độn Không Phù.",
  },
  {
    id: "craft_auto_tg_pc_02",
    targetId: "item.thien_dao_thanh_nhan_tg_pc_02",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pc_04", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pk_03", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Xích Hà Huyễn Ảnh Phù cùng Bạch Kim Hổ Phách Đao thành Huyền Quy Hộ Thân Phù.",
  },
  {
    id: "craft_auto_tg_pc_03",
    targetId: "item.thien_dao_thanh_nhan_tg_pc_03",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_duoc_01", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pk_04", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Tiên Lộ Thanh Liên cùng Linh Quy Trấn Nhạc Thuẫn thành Bạch Hổ Phá Giáp Phù.",
  },
  {
    id: "craft_auto_tg_pc_04",
    targetId: "item.thien_dao_thanh_nhan_tg_pc_04",
    cat: "dan_duoc", pham: 6, minRealm: 5, linhThach: 18000, ngoDaoBonus: 2,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_duoc_02", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pk_05", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Tử Hà Linh Chi cùng Nguyệt Ảnh Lang Nha Châm thành Xích Hà Huyễn Ảnh Phù.",
  },
  {
    id: "craft_auto_tg_pc_05",
    targetId: "item.thien_dao_thanh_nhan_tg_pc_05",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dh_03", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pk_12", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Huyền Minh Cốt Lãnh Hỏa cùng Ngân Tinh Thiên Lang Cung thành Tử Điện Dẫn Lôi Phù.",
  },
  {
    id: "craft_auto_tg_pc_06",
    targetId: "item.thien_dao_thanh_nhan_tg_pc_06",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dh_04", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pk_13", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Thanh Khâu Huyễn Hồ Viêm cùng Thông Tí Chiến Thần Côn thành Bắc Minh Hàn Băng Phù.",
  },
  {
    id: "craft_auto_tg_pc_07",
    targetId: "item.thien_dao_thanh_nhan_tg_pc_07",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_duoc_07", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pk_14", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Thái Ất Huyền Sâm cùng Kỳ Lân Tường Thụy Bình thành Thái Dương Phá Ma Phù.",
  },
  {
    id: "craft_auto_tg_pc_08",
    targetId: "item.thien_dao_thanh_nhan_tg_pc_08",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_duoc_08", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_cp_06", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Tử Tiêu Lôi Liên Hoa cùng Cửu Thiên Lôi Đình Bí Lục thành Kỳ Lân Tường Phúc Phù.",
  },
  {
    id: "craft_auto_tg_pc_10",
    targetId: "item.thien_dao_thanh_nhan_tg_pc_10",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dan_13", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_tb_08", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Chuẩn Thánh Trảm Thi Đan cùng Hỗn Độn Đô Thiên Trận Bàn thành Hỗn Nguyên Trấn Hồn Phù.",
  },
  {
    id: "craft_auto_tg_pc_11",
    targetId: "item.thien_dao_thanh_nhan_tg_pc_11",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dan_14", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_tb_09", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Hỗn Nguyên Bất Diệt Đan cùng Thái Cực Âm Dương Trận Bàn thành Tru Tiên Nhất Kích Phù.",
  },
  {
    id: "craft_auto_tg_dh_02",
    targetId: "item.thien_dao_thanh_nhan_tg_dh_02",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dan_08", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_tb_06", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Long Tủy Tôi Thể Đan cùng Chu Thiên Tinh Đấu Trận Bàn thành Cửu Thiên Lôi Viêm.",
  },
  {
    id: "craft_auto_tg_dh_03",
    targetId: "item.thien_dao_thanh_nhan_tg_dh_03",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dan_09", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pc_05", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Huyền Vũ Trường Sinh Đan cùng Tử Điện Dẫn Lôi Phù thành Huyền Minh Cốt Lãnh Hỏa.",
  },
  {
    id: "craft_auto_tg_dh_04",
    targetId: "item.thien_dao_thanh_nhan_tg_dh_04",
    cat: "dan_duoc", pham: 7, minRealm: 7, linhThach: 55000, ngoDaoBonus: 4,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_dan_10", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_pc_06", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Bàn Đào Diên Thọ Đan cùng Bắc Minh Hàn Băng Phù thành Thanh Khâu Huyễn Hồ Viêm.",
  },
  {
    id: "craft_auto_tg_dh_05",
    targetId: "item.thien_dao_thanh_nhan_tg_dh_05",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pk_18", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_dh_05", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Đấu Chiến Phá Không Kiếm cùng Tam Túc Kim Ô Chân Hỏa thành Tam Túc Kim Ô Chân Hỏa.",
  },
  {
    id: "craft_auto_tg_dh_06",
    targetId: "item.thien_dao_thanh_nhan_tg_dh_06",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pk_19", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_dh_06", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Thanh Khâu Thiên Hồ Ấn cùng Phượng Hoàng Niết Bàn Viêm thành Phượng Hoàng Niết Bàn Viêm.",
  },
  {
    id: "craft_auto_tg_dh_07",
    targetId: "item.thien_dao_thanh_nhan_tg_dh_07",
    cat: "dan_duoc", pham: 8, minRealm: 9, linhThach: 150000, ngoDaoBonus: 6,
    mats: [{ id: "item.thien_dao_thanh_nhan_tg_pk_20", count: 2 }, { id: "item.thien_dao_thanh_nhan_tg_dh_07", count: 1 }],
    desc: "[Tiên Giới Đan Phương] Luyện Hỗn Nguyên Đại Đạo Châu cùng Hỗn Độn Đế Viêm thành Hỗn Độn Đế Viêm.",
  },
];

// Vá phẩm cấp, mô tả & thuộc tính thực tế của 9 đan dược Section 6
const SECTION6_PILL_PATCHES = {
  "item.thien_dao_thanh_nhan_cuu_chuyen_kim_dan": {
    pham_cap: 8,
    mo_ta: "[Nghịch Thiên · P8] Đưa phẩm chất cảnh giới hiện tại đạt Hoàn Mỹ (bỏ qua dược kháng).",
    dung: [],
    dot_pha: { pham: 3 },
    dao_co: "hoan_my",
    bo_qua_duoc_khang: true,
  },
  "item.thien_dao_thanh_nhan_hon_nguyen_tu_dan": {
    pham_cap: 8,
    mo_ta: "[Nghịch Thiên · P8] Luyện hóa tương đương tu vi của 500 năm (50% bình cảnh hiện tại, bỏ qua dược kháng).",
    dung: [{ tu_vi: 0.5 }],
    nam_tu_vi: 500,
    bo_qua_duoc_khang: true,
  },
  "item.thien_dao_thanh_nhan_hong_mong_dan": {
    pham_cap: 8,
    mo_ta: "[Nghịch Thiên · P8] +5% tỉ lệ đột phá ở mọi cảnh giới (bỏ qua dược kháng).",
    dung: [],
    dot_pha: { ti_le: 0.05 },
    bo_qua_duoc_khang: true,
  },
  "item.thien_dao_thanh_nhan_hon_nguyen_dan": {
    pham_cap: 8,
    mo_ta: "[Nghịch Thiên · P8] +10 Căn Cốt, Thân Pháp, Đạo Tâm, Thần Thức, +5 Ngộ Tính, +100 năm thọ nguyên.",
    dung: [{ stat: { can_cot: 10, than_phap: 10, dao_tam: 10, than_thuc: 10, ngo_tinh: 5 } }, { tho_nguyen: 100 }],
    chi_so: { can_cot: 10, than_phap: 10, dao_tam: 10, than_thuc: 10, ngo_tinh: 5 },
    tho_nguyen: 100,
  },
  "item.thien_dao_thanh_nhan_kim_tien_dan": {
    pham_cap: 7,
    mo_ta: "[Thần · P7] +100% tốc độ tu luyện trong 100 năm tới cảnh giới Kim Tiên.",
    dung: [{ be_quan: { canh_gioi: 0, nam: 100, he_so: 1.0 } }],
    tu_luyen: { he_so: 1.0, nam: 100, canh_gioi_toi_da: 12 },
  },
  "item.thien_dao_thanh_nhan_thai_at_dan": {
    pham_cap: 7,
    mo_ta: "[Thần · P7] +5% tỉ lệ đột phá đến Thái Ất Kim Tiên.",
    dung: [],
    dot_pha: { ti_le: 0.05 },
  },
  "item.thai_hu_dan": {
    pham_cap: 7,
    mo_ta: "[Thần · P7] +5 Thần Thức, +50% tốc độ tu luyện trong 300 năm (mọi cảnh giới).",
    dung: [{ stat: { than_thuc: 5 } }, { be_quan: { canh_gioi: 0, nam: 300, he_so: 0.5 } }],
    chi_so: { than_thuc: 5 },
    tu_luyen: { he_so: 0.5, nam: 300, canh_gioi_toi_da: 17 },
  },
  "item.thien_dao_thanh_nhan_tien_nguyen_dan": {
    pham_cap: 7,
    mo_ta: "[Thần · P7] +3 Căn Cốt, Thân Pháp, Đạo Tâm, Thần Thức, +1 Ngộ Tính.",
    dung: [{ stat: { can_cot: 3, than_phap: 3, dao_tam: 3, than_thuc: 3, ngo_tinh: 1 } }],
    chi_so: { can_cot: 3, than_phap: 3, dao_tam: 3, than_thuc: 3, ngo_tinh: 1 },
  },
  "item.duong_than_dan": {
    pham_cap: 6,
    mo_ta: "[Tiên · P6] +50% tốc độ tu luyện trong 100 năm (mọi cảnh giới).",
    dung: [{ be_quan: { canh_gioi: 0, nam: 100, he_so: 0.5 } }],
    tu_luyen: { he_so: 0.5, nam: 100, canh_gioi_toi_da: 17 },
  },
};

export function registerTienGioiItems(modApi, tuTien, craftRecipesArr) {
  if (globalThis.__tdTgItemsHooked) return;
  globalThis.__tdTgItemsHooked = true;

  // An toàn ở pha boot: dùng addContent trước (không đọc tuTien.content!)
  const stripped = TIEN_GIOI_ITEMS.map(({ img, ...rest }) => rest);
  try {
    if (typeof modApi?.addContent === "function") {
      modApi.addContent({ "items/tien_gioi_v12.yaml": stripped });
    }
  } catch (err) {
    console.warn("[TDTN] tien_gioi_items boot addContent fallback:", err);
  }

  // Gắn 4 luồng công thức mới vào Luyện Bảo Đài (Qi) ngay (không đụng tuTien.content)
  if (Array.isArray(craftRecipesArr)) {
    const seen = new Set(craftRecipesArr.map((r) => r?.id).filter(Boolean));
    for (const r of TIEN_GIOI_CRAFT_RECIPES) {
      if (!seen.has(r.id)) {
        craftRecipesArr.push(r);
        seen.add(r.id);
      }
    }
  }

  // Đăng ký bí phương cho toàn bộ 16 linh dược Tiên Giới (hết lỗi validator linh dược chưa có bí phương)
  try {
    if (typeof modApi?.addContent === "function") {
      const recipes = TIEN_GIOI_HERBS.map((h, i) => {
        const pill = TIEN_GIOI_PILLS[i % TIEN_GIOI_PILLS.length];
        return {
          id: `dp.thien_dao_thanh_nhan_tg_herb_${i + 1}`,
          nghe: "luyen_dan",
          ten: `Tiên Phương · ${pill.ten}`,
          ra: pill.id,
          chu: [{ id: h.id, so: 1 }],
          phu: [{ loai: "yeu_tai", pham: Math.min(8, h.pham_cap), so: 1 }],
          hoa: h.pham_cap >= 8 ? "vu" : "van",
          linh_thach: h.pham_cap === 6 ? 1200 : h.pham_cap === 7 ? 3500 : 8000,
          nguon: ["co"],
          mo_ta: `Lấy ${h.ten} làm chủ dược luyện chế ${pill.ten}.`,
        };
      });
      modApi.addContent({ "/content/recipes/tien_gioi_duoc.yaml": recipes });
    }
  } catch (err) {
    console.warn("[TDTN] tien_gioi_duoc recipes fallback:", err);
  }
  // ready() sẽ gọi onTienGioiItemsReady(modApi, tuTien) (game không có sự kiện "ready")
}

export function onTienGioiItemsReady(modApi, tuTien) {
  if (globalThis.__tdTgItemsLoaded) return;
  globalThis.__tdTgItemsLoaded = true;
  try {
    const itemsMap = tuTien?.content?.items;
    if (itemsMap && typeof itemsMap.set === "function") {
      const stripped = TIEN_GIOI_ITEMS.map(({ img, ...rest }) => rest);
      for (const it of stripped) {
        if (!itemsMap.has(it.id)) itemsMap.set(it.id, it);
      }
      // Vá 9 đan dược Section 6 nếu đã tồn tại (ghi cả thuộc tính cơ chế, không chỉ mo_ta)
      for (const [id, patch] of Object.entries(SECTION6_PILL_PATCHES)) {
        const cur = itemsMap.get(id);
        if (cur) {
          if (patch.pham_cap) cur.pham_cap = patch.pham_cap;
          if (patch.mo_ta) cur.mo_ta = patch.mo_ta;
          if (Array.isArray(patch.dung)) {
            if (patch.dung.length) {
              cur.dung = patch.dung.map((d) => { try { return structuredClone(d); } catch { return JSON.parse(JSON.stringify(d)); } });
            } else {
              delete cur.dung;
            }
            cur.__tdtnDungPatched = true;
            delete cur.be_quan;
            delete cur.tac_dung;
          }
          if (patch.dot_pha) cur.dot_pha = { ...patch.dot_pha };
          if (patch.chi_so) cur.chi_so = { ...(cur.chi_so || {}), ...patch.chi_so };
          if (patch.tu_luyen) cur.tu_luyen = { ...(cur.tu_luyen || {}), ...patch.tu_luyen };
          if (patch.tho_nguyen) cur.tho_nguyen = patch.tho_nguyen;
          if (patch.nam_tu_vi) cur.nam_tu_vi = patch.nam_tu_vi;
          if (patch.dao_co) cur.dao_co = patch.dao_co;
          if (patch.bo_qua_duoc_khang) cur.bo_qua_duoc_khang = true;
        }
      }
    }
    // Đăng ký ảnh item (dùng lại icon có sẵn của mod)
    if (tuTien?.assets && typeof tuTien.assets.set === "function") {
      for (const it of TIEN_GIOI_ITEMS) {
        if (it.img) {
          const url = tuTien.assets?.resolve?.(it.img) || `/mods/thien_dao_thanh_nhan/${it.img}`;
          tuTien.assets.set("item", it.id, url);
        }
      }
    }
    // Bổ sung linh dược mới vào hái thuốc hoang dã (core/world/forage) & thu hoạch Linh Điền (core/progress/dong_phu)
    if (!globalThis.__tdTgHerbHarvestPatched) {
      globalThis.__tdTgHerbHarvestPatched = true;
      const patchViaReg = (modKey, fnName, wrapper) => {
        try {
          const reg = globalThis.__tuTienPatch?.[modKey];
          if (!reg) return false;
          const idx = String(reg[0] || "").split(",").indexOf(fnName);
          if (idx < 0 || typeof reg[1]?.()[idx] !== "function" || typeof reg[2]?.[idx] !== "function") return false;
          const orig = reg[1]()[idx];
          reg[2][idx](wrapper(orig));
          return true;
        } catch {
          return false;
        }
      };

      const _DH_ALIAS = {
        son_mach: "nui", nui: "nui", dinh: "nui", dong: "nui",
        rung_linh: "rung", rung: "rung", lam: "rung", yeu_vuc: "rung",
        hai_vuc: "bo_bien", bo_bien: "bo_bien", bien: "bo_bien",
        hoang_mac: "sa_mac", sa_mac: "sa_mac",
        van_hai: "dong_bang", dong_bang: "dong_bang", thao_nguyen: "thao_nguyen",
        dam_lay: "dam_lay", dam: "dam_lay",
      };
      const _normDh = (d) => _DH_ALIAS[String(d || "").trim().toLowerCase()] || String(d || "").trim().toLowerCase();
      const mergeTgHerbs = (base, content, cn, slotDh = null) => {
        if (!Array.isArray(base)) return base;
        const seen = new Set(base.map((h) => h?.id));
        const targetDh = slotDh ? _normDh(slotDh) : "";
        const eligible = [];
        const matched = [];
        for (const h of TIEN_GIOI_HERBS) {
          if (seen.has(h.id)) continue;
          if (cn != null && (h.canh_gioi > Math.max(6, Math.ceil(cn) + 1) || h.canh_gioi < Math.max(6, Math.floor(cn) - 3))) continue;
          const live = content?.items?.get?.(h.id);
          const { img, ...clean } = h;
          const obj = live || clean;
          eligible.push(obj);
          if (targetDh && Array.isArray(h.dia_hinh) && h.dia_hinh.some((x) => _normDh(x) === targetDh)) {
            matched.push(obj);
          }
        }
        const extra = (targetDh && matched.length) ? matched : eligible;
        return extra.length ? base.concat(extra) : base;
      };

      // 1) core/world/forage.herbPool
      const okPool = patchViaReg("core/world/forage", "herbPool", (orig) => function (content, ...rest) {
        return mergeTgHerbs(orig.call(this, content, ...rest), content, null);
      });
      // 2) core/world/forage.herbsAt
      const okAt = patchViaReg("core/world/forage", "herbsAt", (orig) => function (ctx, slot, ...rest) {
        const base = orig.call(this, ctx, slot, ...rest);
        try {
          const cn = Number(slot?.cap_nen ?? ctx?.run?.nhanVat?.canhGioi ?? 0);
          const isUpper = cn >= 6 || String(ctx?.run?.banDo || "") !== "ha_gioi";
          if (!isUpper || !Array.isArray(base)) return base;
          const items = ctx?.content?.items;
          const _slotDh = _normDh(slot?.dia_hinh || slot?.diaHinh || slot?.biome || "");
          // Giữ lại dược liệu gốc từ Phẩm 5 trở lên
          const kept = base.filter((h) => Number(h?.pham_cap ?? h?.pham ?? 1) >= 5);
          const seen = new Set(kept.map((h) => h?.id));
          const p6 = [], p6Alt = [], p7 = [], p7Alt = [];
          for (const h of TIEN_GIOI_HERBS) {
            if (seen.has(h.id)) continue;
            const live = items?.get?.(h.id);
            const { img, ...clean } = h;
            const it = live || clean;
            const pc = Number(it.pham_cap ?? it.pham ?? 6);
            const matchDh = _slotDh && Array.isArray(it.dia_hinh) && it.dia_hinh.some((x) => _normDh(x) === _slotDh);
            if (pc === 6) (matchDh ? p6 : p6Alt).push(it);
            else if (pc === 7 && cn >= 6) (matchDh ? p7 : p7Alt).push(it);
          }
          const out = [...kept, ...p6, ...p6Alt];
          const p7Pool = p7.length ? p7 : p7Alt;
          if (p7Pool.length) {
            out.push(p7Pool[0]);
            if (cn >= 7 && p7Pool[1]) out.push(p7Pool[1]);
          }
          return out.length ? out : base;
        } catch {}
        return base;
      });
      // 3) core/progress/dong_phu.thuHoach
      const okThu = patchViaReg("core/progress/dong_phu", "thuHoach", (orig) => function (ctx, ...rest) {
        const res = orig.call(this, ctx, ...rest);
        try {
          const cg = Number(ctx?.run?.nhanVat?.canhGioi ?? ctx?.run?.canhGioi ?? 0);
          const bag = ctx?.run?.nhanVat?.tuiDo || ctx?.run?.tuiDo;
          if (cg >= 6 && bag && typeof bag === "object") {
            const pool = TIEN_GIOI_HERBS.filter((h) => h.canh_gioi <= cg + 1);
            if (pool.length) {
              const pick = pool[Math.floor(Math.random() * pool.length)];
              const qty = 1 + (Math.random() < 0.35 ? 1 : 0);
              bag[pick.id] = (bag[pick.id] || 0) + qty;
            }
          }
        } catch {}
        return res;
      });
      globalThis.__tdTgForagePatchStatus = { okPool, okAt, okThu };
    }
  } catch (err) {
    console.error("[TDTN] tien_gioi_items ready load failed:", err);
  }
}
