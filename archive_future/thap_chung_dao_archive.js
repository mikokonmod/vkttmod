// archive_future/thap_chung_dao_archive.js
// Lưu trữ thiết kế Tháp Chứng Đạo Hồng Hoang (40 Tầng) để phát triển lại sau này.
// Đã tách khỏi runtime active để tối ưu mod và chờ hoàn thiện hệ thống đa thanh máu chuẩn.

export const ARCHIVED_HH_TOWER_ROSTER = [
  // Kỷ Nguyên 1: 12 Tổ Vu (Tầng 1–10)
  { f: 1, era: "12 Tổ Vu", he: "loi", name: "Hấp Tư · Lôi Điện Tổ Vu", title: "Cổ vu chưởng khống sấm sét hồng hoang" },
  { f: 2, era: "12 Tổ Vu", he: "moc", name: "Câu Mang · Mộc Thần Tổ Vu", title: "Chủ tể sinh cơ vạn mộc thượng cổ" },
  { f: 3, era: "12 Tổ Vu", he: "thuy", name: "Huyền Minh · Vũ Thủy Tổ Vu", title: "Sức mạnh hàn băng ngưng tụ thiên địa" },
  { f: 4, era: "12 Tổ Vu", he: "tho", name: "Chúc Tương & Cưỡng Lương", title: "Song tổ vu chiến ý ngút trời" },
  { f: 5, era: "12 Tổ Vu", he: "phong", name: "Xa Bỉ Thi & Thiên Ngô", title: "Thủ quan Bát Tí Phong Vu" },
  { f: 6, era: "12 Tổ Vu", he: "thuy", name: "Cộng Công · Thủy Chi Tổ Vu", title: "Kẻ húc đổ Bất Chu Sơn" },
  { f: 7, era: "12 Tổ Vu", he: "hoa", name: "Chúc Dung · Hỏa Chi Tổ Vu", title: "Hỏa diễm thiêu đốt bát hoang" },
  { f: 8, era: "12 Tổ Vu", he: "tho", name: "Hậu Thổ · Đại Địa Tổ Vu", title: "Chứng Đạo Luân Hồi hóa thành lục đạo" },
  { f: 9, era: "12 Tổ Vu", he: "am", name: "Chúc Cửu Âm · Thời Gian Tổ Vu", title: "Mở mắt ban ngày, nhắm mắt màn đêm" },
  { f: 10, era: "12 Tổ Vu", he: "kim", name: "Đế Giang · Không Gian Tổ Vu", title: "Đỉnh Phong Tổ Vu — Đại Thủ Quan Tầng 10" },
  // Kỷ Nguyên 2: Yêu Hoàng Thượng Cổ (Tầng 11–20)
  { f: 11, era: "Yêu Hoàng Thượng Cổ", he: "thuy", name: "Kê Mông · Thủy Lôi Yêu Thánh", title: "Đại yêu cổ đại của Thiên Đình" },
  { f: 12, era: "Yêu Hoàng Thượng Cổ", he: "kim", name: "Anh Chiêu · Thiên Mã Yêu Thánh", title: "Vệ thần Côn Lôn thượng cổ" },
  { f: 13, era: "Yêu Hoàng Thượng Cổ", he: "moc", name: "Tương Liễu · Cửu Đầu Độc Long", title: "Độc dịch nhấn chìm chín dặm" },
  { f: 14, era: "Yêu Hoàng Thượng Cổ", he: "hoa", name: "Cửu Anh · Thủy Hỏa Yêu Thánh", title: "Chín đầu phun thủy hỏa song sát" },
  { f: 15, era: "Yêu Hoàng Thượng Cổ", he: "hoa", name: "Quỷ Xa · Cửu Đầu Phượng", title: "Thủ quan Yêu Tướng thượng cổ" },
  { f: 16, era: "Yêu Hoàng Thượng Cổ", he: "thuy", name: "Yêu Sư Côn Bằng", title: "Cường giả tốc độ nhất Hồng Hoang" },
  { f: 17, era: "Yêu Hoàng Thượng Cổ", he: "tho", name: "Phục Hy · Thượng Cổ Hi Hoàng", title: "Diễn hóa Hà Đồ Lạc Thư" },
  { f: 18, era: "Yêu Hoàng Thượng Cổ", he: "tho", name: "Nữ Oa · Tạo Hóa Thánh Nhân", title: "Luyện đá vá trời, tạo nên Nhân tộc" },
  { f: 19, era: "Yêu Hoàng Thượng Cổ", he: "hoa", name: "Đế Tuấn · Thiên Đình Yêu Đế", title: "Chưởng khống Chu Thiên Tinh Đẩu" },
  { f: 20, era: "Yêu Hoàng Thượng Cổ", he: "kim", name: "Đông Hoàng Thái Nhất", title: "Hỗn Độn Chung Trấn Thiên — Đại Thủ Quan Tầng 20" },
  // Kỷ Nguyên 3: Phong Thần (Tầng 21–30)
  { f: 21, era: "Phong Thần", he: "hoa", name: "Đát Kỷ · Cửu Vĩ Yêu Cơ", title: "Huyền hồ gây loạn Triều Ca" },
  { f: 22, era: "Phong Thần", he: "am", name: "Thân Công Báo", title: "Chân nhân đạo tâm vặn vẹo" },
  { f: 23, era: "Phong Thần", he: "loi", name: "Văn Trọng · Tiệt Giáo Thái Sư", title: "Lôi bộ chính thần trấn giữ Thương triều" },
  { f: 24, era: "Phong Thần", he: "thuy", name: "Triệu Công Minh", title: "Tài Thần cầm Định Hải Thần Châu" },
  { f: 25, era: "Phong Thần", he: "hoa", name: "Na Tra · Tam Thái Tử", title: "Thủ quan Liên Hoa Hóa Thân" },
  { f: 26, era: "Phong Thần", he: "kim", name: "Dương Tiễn · Nhị Lang Thần", title: "Thất thập nhị biến, Tam Tiêm Lưỡng Nhận Đao" },
  { f: 27, era: "Phong Thần", he: "tho", name: "Khương Tử Nha", title: "Chưởng quản Bảng Phong Thần" },
  { f: 28, era: "Phong Thần", he: "kim", name: "Lão Quân · Thái Thanh Đạo Đức", title: "Nhất khí hóa tam thanh" },
  { f: 29, era: "Phong Thần", he: "kim", name: "Nguyên Thủy Thiên Tôn", title: "Ngọc Hư Cung Chưởng Giáo" },
  { f: 30, era: "Phong Thần", he: "kim", name: "Thông Thiên Giáo Chủ", title: "Tru Tiên Tứ Kiếm Trận — Đại Thủ Quan Tầng 30" },
  // Kỷ Nguyên 4: Tây Du (Tầng 31–40)
  { f: 31, era: "Tây Du", he: "moc", name: "Thiết Phiến Công Chúa", title: "Ba Tiêu Phiến thổi tắt tam giới" },
  { f: 32, era: "Tây Du", he: "tho", name: "Ngưu Ma Vương · Bình Thiên Đại Thánh", title: "Đại yêu lực lượng đứng đầu yêu giới" },
  { f: 33, era: "Tây Du", he: "kim", name: "Kim Sí Đại Bàng", title: "Tốc độ phá không, nuốt trọn chư thiên" },
  { f: 34, era: "Tây Du", he: "thuy", name: "Sa Ngộ Tĩnh · Quyển Liêm Đại Tướng", title: "Kiên định hộ pháp Tây hành" },
  { f: 35, era: "Tây Du", he: "tho", name: "Trư Bát Giới · Thiên Bồng Nguyên Soái", title: "Thủ quan Cửu Xỉ Đinh Ba" },
  { f: 36, era: "Tây Du", he: "kim", name: "Đường Tam Tạng · Kim Thiền Tử", title: "Phật tâm bất động chuyển thế" },
  { f: 37, era: "Tây Du", he: "thuy", name: "Quan Âm Bồ Tát", title: "Đại từ đại bi, tịnh bình cam lộ" },
  { f: 38, era: "Tây Du", he: "kim", name: "Nhị Lang Hiển Thánh Chân Quân", title: "Thiên Đình đệ nhất chiến thần" },
  { f: 39, era: "Tây Du", he: "hoa", name: "Tề Thiên Đại Thánh · Đấu Chiến Thắng Phật", title: "Như Ý Kim Cô Bổng phá tan cửu thiên" },
  { f: 40, era: "Tây Du", he: "kim", name: "Như Lai Phật Tổ · Chứng Đạo Chung Cực", title: "Chưởng Trung Phật Quốc — Cửa ải đạt Cảnh Giới Cuối" },
];
