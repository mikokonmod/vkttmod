// v1.2.0: 120 vật phẩm Tiên Giới mới (8 nhóm, Phẩm 6–8) + 4 luồng công thức Luyện Bảo Đài
// Kèm vá thông số 9 đan dược Section 6 & Đan chữa đạo cơ mọi cảnh giới.

export const TIEN_GIOI_MATS = [
  // 24 Nguyên liệu yêu tộc (8 tộc × 3 phẩm P6–8)
  { id: "item.thien_dao_thanh_nhan_tg_nl_ho_p6", ten: "Lục Vĩ Linh Mao", pham: 6, cg: 6, img: "img/items/nt_yt_ho.webp", mt: "Lông đuôi Hồ tộc Tiên Giới phẩm 6, dùng dung luyện pháp khí huyễn thuật." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_ho_p7", ten: "Thiên Tiêu Hồ Huyết", pham: 7, cg: 10, img: "img/items/nt_yt_ho.webp", mt: "Tinh huyết Hồ tộc Tiên Giới phẩm 7, nguyên liệu cốt lõi bồi dưỡng huyết mạch." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_ho_p8", ten: "Thanh Khâu Thủy Tổ Tâm", pham: 8, cg: 13, img: "img/items/nt_yt_ho.webp", mt: "Đạo tâm Hồ tổ Nghịch Thiên phẩm 8, luyện thành tiên bảo đỉnh phong." },

  { id: "item.thien_dao_thanh_nhan_tg_nl_ung_p6", ten: "Thanh Loan Tiên Vũ", pham: 6, cg: 6, img: "img/items/nt_yt_hung.webp", mt: "Lông vũ Ưng/Vũ tộc phẩm 6, gia tăng tốc độ và phong lôi uy lực." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_ung_p7", ten: "Nam Minh Hỏa Linh Cốt", pham: 7, cg: 10, img: "img/items/nt_yt_hung.webp", mt: "Xương cánh hỏa tước phẩm 7, luyện chế dị hỏa và tiên bảo phi hành." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_ung_p8", ten: "Kim Ô Niết Bàn Vũ", pham: 8, cg: 13, img: "img/items/nt_yt_hung.webp", mt: "Chân vũ Kim Ô phẩm 8, mang khí tức niết bàn bất diệt." },

  { id: "item.thien_dao_thanh_nhan_tg_nl_ho_cop_p6", ten: "Bạch Kim Hổ Trảo", pham: 6, cg: 6, img: "img/items/nt_yt_ho_cop.webp", mt: "Móng vuốt Hổ/Hung thú phẩm 6, sắc bén xuyên giáp." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_ho_cop_p7", ten: "Cùng Kỳ Hung Cốt", pham: 7, cg: 10, img: "img/items/nt_yt_ho_cop.webp", mt: "Xương hung thú thái cổ phẩm 7, rèn binh khí sát phạt." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_ho_cop_p8", ten: "Thao Thiết Phệ Thiên Hạch", pham: 8, cg: 13, img: "img/items/nt_yt_ho_cop.webp", mt: "Hung hạch Thao Thiết phẩm 8, chứa sức mạnh thôn phệ vạn linh." },

  { id: "item.thien_dao_thanh_nhan_tg_nl_giao_p6", ten: "Huyền Giao Lân Phiến", pham: 6, cg: 6, img: "img/items/nt_yt_giao.webp", mt: "Vảy Giao Long phẩm 6, bền chắc kháng thủy lôi." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_giao_p7", ten: "Tử Điện Long Gân", pham: 7, cg: 10, img: "img/items/nt_yt_giao.webp", mt: "Gân Chân Long phẩm 7, dệt trận bàn và dây cung tiên cấp." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_giao_p8", ten: "Chúc Long Nghịch Lân", pham: 8, cg: 13, img: "img/items/nt_yt_giao.webp", mt: "Nghịch lân Tổ Long phẩm 8, ẩn chứa quy tắc thời gian." },

  { id: "item.thien_dao_thanh_nhan_tg_nl_quy_p6", ten: "Linh Quy Huyền Giáp", pham: 6, cg: 6, img: "img/items/nt_yt_quy.webp", mt: "Mảnh mai Linh Quy phẩm 6, phòng ngự kiên cố." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_quy_p7", ten: "Huyền Vũ Băng Tinh", pham: 7, cg: 10, img: "img/items/nt_yt_quy.webp", mt: "Tinh thạch Huyền Vũ phẩm 7, khắc trận hộ sơn tiên cấp." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_quy_p8", ten: "Càn Khôn Thần Ngao Giáp", pham: 8, cg: 13, img: "img/items/nt_yt_quy.webp", mt: "Thần giáp Ngao Quy phẩm 8, nâng đỡ thiên địa." },

  { id: "item.thien_dao_thanh_nhan_tg_nl_lang_p6", ten: "Băng Phong Lang Nha", pham: 6, cg: 6, img: "img/items/nt_yt_lang.webp", mt: "Nanh sói băng phong phẩm 6, tăng sát thương băng ám." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_lang_p7", ten: "Ngân Tinh Lang Huyết", pham: 7, cg: 10, img: "img/items/nt_yt_lang.webp", mt: "Tinh huyết Thiên Lang phẩm 7, tốc độ như sao băng." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_lang_p8", ten: "Tham Lang Hư Không Nhãn", pham: 8, cg: 13, img: "img/items/nt_yt_lang.webp", mt: "Con mắt Tham Lang phẩm 8, nhìn thấu không gian." },

  { id: "item.thien_dao_thanh_nhan_tg_nl_vien_p6", ten: "Thái Bạch Viên Cốt", pham: 6, cg: 6, img: "img/items/ma_vien_than_cot.webp", mt: "Xương Viên tộc phẩm 6, tăng cường thể phách." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_vien_p7", ten: "Thông Tí Chiến Tủy", pham: 7, cg: 10, img: "img/items/ma_vien_than_cot.webp", mt: "Tủy chiến viên phẩm 7, luyện đan cường hóa thân thể." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_vien_p8", ten: "Hỗn Thế Ma Viên Tâm", pham: 8, cg: 13, img: "img/items/ma_vien_than_cot.webp", mt: "Chiến tâm Tứ Hầu phẩm 8, sức mạnh phá vỡ tinh không." },

  { id: "item.thien_dao_thanh_nhan_tg_nl_thu_p6", ten: "Tử Vân Lộc Giác", pham: 6, cg: 6, img: "img/items/nt_yt_thu.webp", mt: "Sừng lộc tím phẩm 6, mang linh khí dưỡng thần." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_thu_p7", ten: "Kỳ Lân Tường Thụy Châu", pham: 7, cg: 10, img: "img/items/nt_yt_thu.webp", mt: "Bảo châu Kỳ Lân phẩm 7, tăng phúc khí và hộ thể." },
  { id: "item.thien_dao_thanh_nhan_tg_nl_thu_p8", ten: "Bạch Trạch Thánh Văn", pham: 8, cg: 13, img: "img/items/nt_yt_thu.webp", mt: "Thánh văn Bạch Trạch phẩm 8, thông hiểu vạn vật." },
].map((x) => ({
  id: x.id, ten: x.ten, loai: "nguyen_lieu", pham_cap: x.pham, canh_gioi: x.cg,
  gia: x.pham === 6 ? 3200 : x.pham === 7 ? 12000 : 28000, img: x.img, mo_ta: x.mt,
  ...(x.pham === 8 ? { goi_y: "Rơi từ Yêu thú cấp cao tại Tiên Giới (Cảnh giới 13–17)." } : {}),
}));

export const TIEN_GIOI_HERBS = [
  // 16 Linh dược Tiên phẩm (P6–8)
  { id: "tg_duoc_01", ten: "Tiên Lộ Thanh Liên", pham: 6, cg: 6, img: "img/items/nt_duoc_bac_minh_bang_lien.webp" },
  { id: "tg_duoc_02", ten: "Tử Hà Linh Chi", pham: 6, cg: 6, img: "img/items/hu_khong_linh_chi.webp" },
  { id: "tg_duoc_03", ten: "Ngọc Lộ Huyền Thảo", pham: 6, cg: 7, img: "img/items/vu_an_huyen_thao.webp" },
  { id: "tg_duoc_04", ten: "Kim Tinh Ngũ Vị Tử", pham: 6, cg: 7, img: "img/items/nt_duoc_canh_kim.webp" },
  { id: "tg_duoc_05", ten: "Cửu Diệp Bổ Thiên Thảo", pham: 6, cg: 8, img: "img/items/nt_duoc_hau_tho.webp" },
  { id: "tg_duoc_06", ten: "Bích Hải Long Diên Quả", pham: 6, cg: 8, img: "img/items/sub_linh_duoc.webp" },
  { id: "tg_duoc_07", ten: "Thái Ất Huyền Sâm", pham: 7, cg: 9, img: "img/items/sub_linh_duoc.webp" },
  { id: "tg_duoc_08", ten: "Tử Tiêu Lôi Liên Hoa", pham: 7, cg: 10, img: "img/items/nt_duoc_tu_tieu_loi.webp" },
  { id: "tg_duoc_09", ten: "Cửu U Hoàng Liên", pham: 7, cg: 10, img: "img/items/nt_duoc_cuu_u_hoang_lien.webp" },
  { id: "tg_duoc_10", ten: "Thái Hư Tuyết Liên", pham: 7, cg: 11, img: "img/items/thai_hu_tuyet_lien.webp" },
  { id: "tg_duoc_11", ten: "Bàn Đào Tiên Quả", pham: 7, cg: 12, img: "img/items/hop_dao_thanh_qua.webp" },
  { id: "tg_duoc_12", ten: "Dưỡng Hồn Mộc Tâm", pham: 7, cg: 12, img: "img/items/thien_loi_than_moc.webp" },
  { id: "tg_duoc_13", ten: "Hỗn Độn Thanh Liên Tử", pham: 8, cg: 13, img: "img/items/hon_don_thanh_lien.webp" },
  { id: "tg_duoc_14", ten: "Hồng Mông Tử Khí Thảo", pham: 8, cg: 14, img: "img/items/sub_linh_duoc.webp" },
  { id: "tg_duoc_15", ten: "Thái Dương Chân Hỏa Quả", pham: 8, cg: 15, img: "img/items/thai_duong_chan_hoa_qua.webp" },
  { id: "tg_duoc_16", ten: "Bất Tử Thần Hoàng Chi", pham: 8, cg: 16, img: "img/items/am_duong_song_sinh_lien.webp" },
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
  { id: "bo_thien_dao_co_dan", ten: "Bổ Thiên Tục Đạo Đan", pham: 6, cg: 0, img: "img/items/cuu_chuyen_kim_dan.webp", mt: "Chữa lành tổn thương đạo cơ do đột phá thất bại ở mọi cảnh giới, hồi đầy khí huyết.", dung: [{ heal: 1 }] },
  { id: "chan_duong_than_dan", ten: "Chân · Dưỡng Thần Đan", pham: 6, cg: 0, img: "img/items/cuu_chuyen_kim_dan.webp", mt: "+50% tốc độ tu luyện trong 100 năm ở mọi cảnh giới.", dung: [{ heal: 0.4 }] },
  { id: "chan_thai_hu_dan", ten: "Chân · Thái Hư Đan", pham: 7, cg: 0, img: "img/items/cuu_chuyen_kim_dan.webp", mt: "+5 Thần Thức, +50% tốc độ tu luyện trong 300 năm ở mọi cảnh giới.", dung: [{ heal: 0.6 }] },
  { id: "tg_dan_04", ten: "Ngọc Lộ Hồi Thiên Đan", pham: 6, cg: 6, img: "img/items/cuu_chuyen_kim_dan.webp", mt: "Hồi phục 80% khí huyết trong trận và xua tan hàn độc.", dung: [{ heal: 0.8 }] },
  { id: "tg_dan_05", ten: "Nhân Tiên Ngưng Nguyên Đan", pham: 6, cg: 6, img: "img/items/cuu_chuyen_kim_dan.webp", mt: "Củng cố căn cơ Nhân Tiên, tăng tốc độ hồi linh lực.", dung: [{ heal: 0.5 }] },
  { id: "tg_dan_06", ten: "Tử Tiêu Kháng Lôi Đan", pham: 6, cg: 7, img: "img/items/cuu_chuyen_kim_dan.webp", mt: "Giảm sát thương lôi kiếp khi độ kiếp Tiên Giới.", dung: [{ heal: 0.5 }] },
  { id: "tg_dan_07", ten: "Huyền Hồ Dưỡng Hồn Đan", pham: 6, cg: 8, img: "img/items/cuu_chuyen_kim_dan.webp", mt: "Ôn dưỡng thần hồn, giảm 15 Tâm Ma.", dung: [{ heal: 0.5 }] },
  { id: "tg_dan_08", ten: "Long Tủy Tôi Thể Đan", pham: 7, cg: 9, img: "img/items/cuu_chuyen_kim_dan.webp", mt: "Tôi luyện nhục thân bằng tinh tủy Giao Long.", dung: [{ heal: 0.7 }] },
  { id: "tg_dan_09", ten: "Huyền Vũ Trường Sinh Đan", pham: 7, cg: 10, img: "img/items/cuu_chuyen_kim_dan.webp", mt: "Tăng cường thọ nguyên và phòng ngự hộ thể.", dung: [{ heal: 0.7 }] },
  { id: "tg_dan_10", ten: "Bàn Đào Diên Thọ Đan", pham: 7, cg: 11, img: "img/items/cuu_chuyen_kim_dan.webp", mt: "Kéo dài thọ mệnh, bồi bổ khí huyết tối đa.", dung: [{ heal: 0.8 }] },
  { id: "tg_dan_11", ten: "Kim Tiên Ngộ Đạo Đan", pham: 7, cg: 12, img: "img/items/cuu_chuyen_kim_dan.webp", mt: "Hỗ trợ ngộ đạo Kim Tiên, tăng tốc lĩnh ngộ.", dung: [{ heal: 0.75 }] },
  { id: "tg_dan_12", ten: "Đại La Kim Nguyên Đan", pham: 8, cg: 13, img: "img/items/cuu_chuyen_kim_dan.webp", mt: "Đan dược phẩm Nghịch Thiên giúp ổn định Đạo Quả Đại La.", dung: [{ heal: 0.9 }] },
  { id: "tg_dan_13", ten: "Chuẩn Thánh Trảm Thi Đan", pham: 8, cg: 14, img: "img/items/cuu_chuyen_kim_dan.webp", mt: "Trợ lực chém bỏ tam thi, vững chắc đạo tâm.", dung: [{ heal: 0.9 }] },
  { id: "tg_dan_14", ten: "Hỗn Nguyên Bất Diệt Đan", pham: 8, cg: 15, img: "img/items/cuu_chuyen_kim_dan.webp", mt: "Hồi phục 100% khí huyết, tái tạo linh thể trong trận.", dung: [{ heal: 1 }] },
  { id: "tg_dan_15", ten: "Thánh Nhân Vô Cực Đan", pham: 8, cg: 16, img: "img/items/cuu_chuyen_kim_dan.webp", mt: "Tinh hoa hồng mông, tăng cường toàn diện Thánh Nhân.", dung: [{ heal: 1 }] },
  { id: "tg_dan_16", ten: "Thiên Đạo Niết Bàn Đan", pham: 8, cg: 17, img: "img/items/cuu_chuyen_kim_dan.webp", mt: "Nghịch thiên cải mệnh, đưa thân thể đạt trạng thái đỉnh phong.", dung: [{ heal: 1 }] },
].map((x) => ({
  id: `item.thien_dao_thanh_nhan_${x.id}`, ten: x.ten, loai: "dan_duoc", pham_cap: x.pham, canh_gioi: x.cg,
  gia: x.pham === 6 ? 4500 : x.pham === 7 ? 16000 : 28000, img: x.img, mo_ta: x.mt, dung: x.dung,
  ...(x.pham === 8 ? { goi_y: "Luyện chế tại Luyện Bảo Đài hoặc đổi ở Bảo Khố Tông Môn." } : {}),
}));

export const TIEN_GIOI_GEAR = [
  // 20 Pháp khí & Tiên bảo (P6–8)
  { id: "tg_pk_01", ten: "Thanh Loan Phong Dực Phiến", pham: 6, cg: 6, he: ["phong"], bd: { toc_do: 0.14, phap_luc: 0.1 }, img: "img/items/thai_hu_phong_phien.webp" },
  { id: "tg_pk_02", ten: "Huyền Giao Thủy Lân Giáp", pham: 6, cg: 6, he: ["thuy"], bd: { ho_the: 0.1, khi_huyet: 0.14 }, img: "img/items/vu_long_giap.webp" },
  { id: "tg_pk_03", ten: "Bạch Kim Hổ Phách Đao", pham: 6, cg: 7, he: ["kim"], bd: { phap_luc: 0.12, vu_khi_uy: { dao: 0.12 } }, img: "img/items/tru_ma_than_dao.webp" },
  { id: "tg_pk_04", ten: "Linh Quy Trấn Nhạc Thuẫn", pham: 6, cg: 7, he: ["tho"], bd: { ho_the: 0.12, khi_huyet: 0.12 }, img: "img/items/chu_thien_tinh_thuan.webp" },
  { id: "tg_pk_05", ten: "Nguyệt Ảnh Lang Nha Châm", pham: 6, cg: 8, he: ["am", "bang"], bd: { toc_do: 0.12, toc_do: 0.1 }, img: "img/items/doc_hat_hoang_cham.webp" },
  { id: "tg_pk_06", ten: "Thái Bạch Thạch Viên Chùy", pham: 6, cg: 8, he: ["tho", "kim"], bd: { ho_the: 0.12, khi_huyet: 0.14 }, img: "img/items/hu_diem_truong.webp" },
  { id: "tg_pk_07", ten: "Tử Vân Lộc Quang Đăng", pham: 6, cg: 8, he: ["hoa", "moc"], bd: { phap_luc: 0.14, khang_tam_ma: 0.1 }, img: "img/items/thanh_khau_huyen_dang.webp" },
  { id: "tg_pk_08", ten: "Cửu Thiên Lôi Ưng Ấn", pham: 7, cg: 9, he: ["loi"], bd: { phap_luc: 0.18, toc_do: 0.1 }, img: "img/items/hu_khong_loi_an.webp" },
  { id: "tg_pk_09", ten: "Tử Điện Long Lân Kiếm", pham: 7, cg: 10, he: ["loi", "thuy"], bd: { phap_luc: 0.2, vu_khi_uy: { kiem: 0.16 } }, img: "img/items/hop_dao_than_kiem.webp" },
  { id: "tg_pk_10", ten: "Cửu U Huyền Vũ Kính", pham: 7, cg: 10, he: ["thuy", "bang"], bd: { ho_the: 0.14, khang_tam_ma: 0.14 }, img: "img/items/bac_hai_huyen_vu_kinh.webp" },
  { id: "tg_pk_11", ten: "Canh Kim Bạch Hổ Phiên", pham: 7, cg: 11, he: ["kim"], bd: { phap_luc: 0.18, toc_do: 0.14 }, img: "img/items/ban_co_phien.webp" },
  { id: "tg_pk_12", ten: "Ngân Tinh Thiên Lang Cung", pham: 7, cg: 11, he: ["phong", "am"], bd: { toc_do: 0.16, phap_luc: 0.16 }, img: "img/items/nhat_nguyet_cung.webp" },
  { id: "tg_pk_13", ten: "Thông Tí Chiến Thần Côn", pham: 7, cg: 12, he: ["tho", "kim"], bd: { ho_the: 0.16, khi_huyet: 0.2 }, img: "img/items/chan_long_truong.webp" },
  { id: "tg_pk_14", ten: "Kỳ Lân Tường Thụy Bình", pham: 7, cg: 12, he: ["moc", "thuy"], bd: { ho_the: 0.12, khi_huyet: 0.18 }, img: "img/items/am_duong_tinh_binh.webp" },
  { id: "tg_pk_15", ten: "Tam Túc Kim Ô Chung", pham: 8, cg: 13, he: ["hoa", "kim"], bd: { ho_the: 0.18, phap_luc: 0.24 }, img: "img/items/hon_don_chung.webp" },
  { id: "tg_pk_16", ten: "Chư Thiên Chúc Long Kiếm", pham: 8, cg: 14, he: ["thuy", "loi"], bd: { phap_luc: 0.28, vu_khi_uy: { kiem: 0.2 } }, img: "img/items/tru_tien_tu_kiem.webp" },
  { id: "tg_pk_17", ten: "Vạn Cổ Càn Khôn Đồ", pham: 8, cg: 15, he: ["tho", "thuy"], bd: { ho_the: 0.2, khi_huyet: 0.24 }, img: "img/items/son_ha_xa_tac_do.webp" },
  { id: "tg_pk_18", ten: "Đấu Chiến Phá Không Kiếm", pham: 8, cg: 15, he: ["kim", "phong"], bd: { ho_the: 0.18, toc_do: 0.16 }, img: "img/items/pha_khong_kiem.webp" },
  { id: "tg_pk_19", ten: "Thanh Khâu Thiên Hồ Ấn", pham: 8, cg: 16, he: ["hoa", "am"], bd: { phap_luc: 0.28, khang_tam_ma: 0.22 }, img: "img/items/thien_ho_dao.webp" },
  { id: "tg_pk_20", ten: "Hỗn Nguyên Đại Đạo Châu", pham: 8, cg: 17, he: ["hoa", "kim", "thuy"], bd: { phap_luc: 0.3, ho_the: 0.2, khi_huyet: 0.25 }, img: "img/items/dai_dao_chau.webp" },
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
  { id: "tg_cp_01", ten: "Lục Vĩ Huyễn Tâm Quyết", pham: 6, cg: 6, he: ["hoa", "am"], bd: { phap_luc: 0.14, chi_so: { than_thuc: 12 } }, img: "img/items/hu_nguyet_quyet.webp" },
  { id: "tg_cp_02", ten: "Thanh Loan Ngự Phong Kinh", pham: 6, cg: 6, he: ["phong"], bd: { toc_do: 0.16, phap_luc: 0.1 }, img: "img/items/hu_phong_tieu_dao_kinh.webp" },
  { id: "tg_cp_03", ten: "Huyền Giao Ngưng Băng Quyết", pham: 6, cg: 7, he: ["bang", "thuy"], bd: { phap_luc: 0.14, ho_the: 0.08 }, img: "img/items/cuu_u_ngung_bang_quyet.webp" },
  { id: "tg_cp_04", ten: "Bạch Hổ Sát Phạt Kinh", pham: 6, cg: 8, he: ["kim"], bd: { ho_the: 0.1, toc_do: 0.12 }, img: "img/items/thai_hu_kim_kinh.webp" },
  { id: "tg_cp_05", ten: "Thái Bạch Bất Động Sơn Quyết", pham: 6, cg: 8, he: ["tho"], bd: { ho_the: 0.12, khi_huyet: 0.14 }, img: "img/items/hu_son_tran_than_quyet.webp" },
  { id: "tg_cp_06", ten: "Cửu Thiên Lôi Đình Bí Lục", pham: 7, cg: 9, he: ["loi"], bd: { phap_luc: 0.2, chi_so: { than_thuc: 16 } }, img: "img/items/dai_thua_loi_phap.webp" },
  { id: "tg_cp_07", ten: "Thương Cổ Long Thần Kinh", pham: 7, cg: 10, he: ["thuy", "loi"], bd: { khi_huyet: 0.18, phap_luc: 0.18 }, img: "img/items/hop_the_loi_kinh.webp" },
  { id: "tg_cp_08", ten: "Bắc Minh Huyền Vũ Quyết", pham: 7, cg: 11, he: ["thuy", "tho"], bd: { ho_the: 0.16, khi_huyet: 0.2 }, img: "img/items/van_kiep_kim_than.webp" },
  { id: "tg_cp_09", ten: "Tham Lang Thực Nguyệt Pháp", pham: 7, cg: 12, he: ["am", "phong"], bd: { toc_do: 0.18, toc_do: 0.14 }, img: "img/items/hu_khong_kiem_kinh.webp" },
  { id: "tg_cp_10", ten: "Thái Sơ Cửu Vĩ Tiên Kinh", pham: 8, cg: 13, he: ["hoa", "am"], bd: { phap_luc: 0.26, khang_tam_ma: 0.2 }, img: "img/items/am_duong_truong_sinh_kinh.webp" },
  { id: "tg_cp_11", ten: "Hỗn Nguyên Tổ Long Đạo Điển", pham: 8, cg: 14, he: ["thuy", "loi"], bd: { khi_huyet: 0.24, phap_luc: 0.24 }, img: "img/items/dong_chan_ngoc_thanh_tien_kinh.webp" },
  { id: "tg_cp_12", ten: "Đấu Chiến Ma Viên Thần Quyền", pham: 8, cg: 15, he: ["tho", "kim"], bd: { ho_the: 0.2, khi_huyet: 0.24 }, img: "img/items/hop_the_than_quyen.webp" },
  { id: "tg_cp_13", ten: "Vạn Thú Quy Tông Đại Pháp", pham: 8, cg: 16, he: ["moc", "tho"], bd: { ho_the: 0.18, phap_luc: 0.24 }, img: "img/items/van_dao_quy_tong_quyet.webp" },
  { id: "tg_cp_14", ten: "Hồng Mông Thái Thanh Đạo Kinh", pham: 8, cg: 17, he: ["hoa", "kim", "moc"], bd: { phap_luc: 0.3, ho_the: 0.16, khang_tam_ma: 0.24 }, img: "img/items/dong_than_thai_thanh_dao_duc_kinh.webp" },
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
  { id: "tg_tb_01", ten: "Lục Hợp Tiên Linh Trận Bàn", pham: 6, cg: 6, he: ["moc", "thuy"], img: "img/items/thai_cuc_do.webp" },
  { id: "tg_tb_02", ten: "Canh Kim Kiếm Sát Trận Bàn", pham: 6, cg: 7, he: ["kim"], img: "img/items/thai_cuc_do.webp" },
  { id: "tg_tb_03", ten: "Băng Phong Tỏa Hải Trận Bàn", pham: 6, cg: 8, he: ["bang", "thuy"], img: "img/items/thai_cuc_do.webp" },
  { id: "tg_tb_04", ten: "Cửu Thiên Thần Lôi Trận Bàn", pham: 7, cg: 9, he: ["loi"], img: "img/items/thai_cuc_do.webp" },
  { id: "tg_tb_05", ten: "Tứ Tượng Huyền Vũ Trận Bàn", pham: 7, cg: 11, he: ["thuy", "tho"], img: "img/items/thai_cuc_do.webp" },
  { id: "tg_tb_06", ten: "Chu Thiên Tinh Đấu Trận Bàn", pham: 7, cg: 12, he: ["hoa", "am"], img: "img/items/thai_cuc_do.webp" },
  { id: "tg_tb_07", ten: "Chuẩn Thánh Tru Tiên Trận Bàn", pham: 8, cg: 13, he: ["kim", "loi"], img: "img/items/thai_cuc_do.webp" },
  { id: "tg_tb_08", ten: "Hỗn Độn Đô Thiên Trận Bàn", pham: 8, cg: 14, he: ["tho", "hoa"], img: "img/items/thai_cuc_do.webp" },
  { id: "tg_tb_09", ten: "Thái Cực Âm Dương Trận Bàn", pham: 8, cg: 16, he: ["thuy", "hoa"], img: "img/items/thai_cuc_do.webp" },
  { id: "tg_tb_10", ten: "Nghịch Thiên Vạn Cổ Tụ Linh Trận Bàn", pham: 8, cg: 17, he: ["kim", "moc", "thuy", "hoa", "tho"], img: "img/items/thai_cuc_do.webp" },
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
  { id: "tg_pc_01", ten: "Thanh Loan Độn Không Phù", pham: 6, cg: 6, img: "img/items/nt_key_lenh_bai.webp" },
  { id: "tg_pc_02", ten: "Huyền Quy Hộ Thân Phù", pham: 6, cg: 6, img: "img/items/nt_key_lenh_bai.webp" },
  { id: "tg_pc_03", ten: "Bạch Hổ Phá Giáp Phù", pham: 6, cg: 7, img: "img/items/nt_key_lenh_bai.webp" },
  { id: "tg_pc_04", ten: "Xích Hà Huyễn Ảnh Phù", pham: 6, cg: 8, img: "img/items/nt_key_lenh_bai.webp" },
  { id: "tg_pc_05", ten: "Tử Điện Dẫn Lôi Phù", pham: 7, cg: 9, img: "img/items/nt_key_lenh_bai.webp" },
  { id: "tg_pc_06", ten: "Bắc Minh Hàn Băng Phù", pham: 7, cg: 10, img: "img/items/nt_key_lenh_bai.webp" },
  { id: "tg_pc_07", ten: "Thái Dương Phá Ma Phù", pham: 7, cg: 11, img: "img/items/nt_key_lenh_bai.webp" },
  { id: "tg_pc_08", ten: "Kỳ Lân Tường Phúc Phù", pham: 7, cg: 12, img: "img/items/nt_key_lenh_bai.webp" },
  { id: "tg_pc_09", ten: "Nghịch Thiên Độn Thế Phù", pham: 8, cg: 13, img: "img/items/nt_key_lenh_bai.webp" },
  { id: "tg_pc_10", ten: "Hỗn Nguyên Trấn Hồn Phù", pham: 8, cg: 14, img: "img/items/nt_key_lenh_bai.webp" },
  { id: "tg_pc_11", ten: "Tru Tiên Nhất Kích Phù", pham: 8, cg: 16, img: "img/items/nt_key_lenh_bai.webp" },
  { id: "tg_pc_12", ten: "Thiên Đạo Bất Diệt Thần Phù", pham: 8, cg: 17, img: "img/items/nt_key_lenh_bai.webp" },
].map((x) => ({
  id: `item.thien_dao_thanh_nhan_${x.id}`, ten: x.ten, loai: "phu_luc", pham_cap: x.pham, canh_gioi: x.cg, dung: [{ heal: 0.35 }],
  gia: x.pham === 6 ? 5000 : x.pham === 7 ? 16000 : 28000, img: x.img,
  mo_ta: `Phù chú Tiên Giới phẩm ${x.pham}${x.pham === 8 ? " (Nghịch Thiên)" : ""}, bộc phát uy lực tức thì khi lâm trận.`,
  ...(x.pham === 8 ? { goi_y: "Chế tạo tại Luyện Bảo Đài từ linh dược & yêu tài P8." } : {}),
}));

export const TIEN_GIOI_FIRES = [
  // 8 Dị hỏa Tiên Giới (P7–8)
  { id: "tg_dh_01", ten: "Nam Minh Ly Hỏa", pham: 7, cg: 9, dh: 36, img: "img/items/nt_thai_duong_chan_hoa.webp" },
  { id: "tg_dh_02", ten: "Cửu Thiên Lôi Viêm", pham: 7, cg: 10, dh: 40, img: "img/items/nt_thai_duong_chan_hoa.webp" },
  { id: "tg_dh_03", ten: "Huyền Minh Cốt Lãnh Hỏa", pham: 7, cg: 11, dh: 44, img: "img/items/nt_ca_cu_tho_chi_hoa.webp" },
  { id: "tg_dh_04", ten: "Thanh Khâu Huyễn Hồ Viêm", pham: 7, cg: 12, dh: 48, img: "img/items/nt_ca_cu_tho_chi_hoa.webp" },
  { id: "tg_dh_05", ten: "Tam Túc Kim Ô Chân Hỏa", pham: 8, cg: 13, dh: 56, img: "img/items/nt_thai_duong_chan_hoa.webp" },
  { id: "tg_dh_06", ten: "Phượng Hoàng Niết Bàn Viêm", pham: 8, cg: 14, dh: 62, img: "img/items/nt_thai_duong_chan_hoa.webp" },
  { id: "tg_dh_07", ten: "Hỗn Độn Đế Viêm", pham: 8, cg: 16, dh: 68, img: "img/items/nt_ca_cu_tho_chi_hoa.webp" },
  { id: "tg_dh_08", ten: "Hồng Mông Khai Thiên Hỏa", pham: 8, cg: 17, dh: 75, img: "img/items/nt_thai_duong_chan_hoa.webp" },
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
];

// Vá mô tả & phẩm cấp của 9 đan dược Section 6
const SECTION6_PILL_PATCHES = {
  "item.thien_dao_thanh_nhan_cuu_chuyen_kim_dan": {
    pham_cap: 8,
    mo_ta: "[Nghịch Thiên · P8] Đưa phẩm chất cảnh giới hiện tại đạt Hoàn Mỹ.",
  },
  "item.thien_dao_thanh_nhan_hon_nguyen_tu_dan": {
    pham_cap: 8,
    mo_ta: "[Nghịch Thiên · P8] Luyện hóa tương đương tu vi của 500 năm (giống yêu đan).",
  },
  "item.thien_dao_thanh_nhan_hong_mong_dan": {
    pham_cap: 8,
    mo_ta: "[Nghịch Thiên · P8] +5% tỉ lệ đột phá ở mọi cảnh giới.",
  },
  "item.thien_dao_thanh_nhan_hon_nguyen_dan": {
    pham_cap: 8,
    mo_ta: "[Nghịch Thiên · P8] +10 Căn Cốt, Thân Pháp, Đạo Tâm, Thần Thức, +5 Ngộ Tính, +100 năm thọ nguyên.",
  },
  "item.thien_dao_thanh_nhan_kim_tien_dan": {
    pham_cap: 7,
    mo_ta: "[Thần · P7] +100% tốc độ tu luyện trong 100 năm tới cảnh giới Kim Tiên.",
  },
  "item.thien_dao_thanh_nhan_thai_at_dan": {
    pham_cap: 7,
    mo_ta: "[Thần · P7] +5% tỉ lệ đột phá đến Thái Ất Kim Tiên.",
  },
  "item.thai_hu_dan": {
    pham_cap: 7,
    mo_ta: "[Thần · P7] +5 Thần Thức, +50% tốc độ tu luyện trong 300 năm (mọi cảnh giới).",
  },
  "item.thien_dao_thanh_nhan_tien_nguyen_dan": {
    pham_cap: 7,
    mo_ta: "[Thần · P7] +3 Căn Cốt, Thân Pháp, Đạo Tâm, Thần Thức, +1 Ngộ Tính.",
  },
  "item.duong_than_dan": {
    pham_cap: 6,
    mo_ta: "[Tiên · P6] +50% tốc độ tu luyện trong 100 năm (mọi cảnh giới).",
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
      // Vá 9 đan dược Section 6 nếu đã tồn tại
      for (const [id, patch] of Object.entries(SECTION6_PILL_PATCHES)) {
        const cur = itemsMap.get(id);
        if (cur) {
          if (patch.pham_cap) cur.pham_cap = patch.pham_cap;
          if (patch.mo_ta) cur.mo_ta = patch.mo_ta;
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

      const mergeTgHerbs = (base, content, cn) => {
        if (!Array.isArray(base)) return base;
        const seen = new Set(base.map((h) => h?.id));
        const extra = [];
        for (const h of TIEN_GIOI_HERBS) {
          if (seen.has(h.id)) continue;
          if (cn != null && (h.canh_gioi > Math.max(6, Math.ceil(cn) + 1) || h.canh_gioi < Math.max(6, Math.floor(cn) - 3))) continue;
          const live = content?.items?.get?.(h.id);
          const { img, ...clean } = h;
          extra.push(live || clean);
        }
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
          if (isUpper && Array.isArray(base)) {
            return mergeTgHerbs(base, ctx?.content, cn).slice(0, Math.max(base.length, 10));
          }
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
