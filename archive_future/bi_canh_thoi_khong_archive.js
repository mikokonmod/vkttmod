// archive_future/bi_canh_thoi_khong_archive.js
// Lưu trữ thiết kế Bí Cảnh Nhiễu Loạn Thời Không (chu kỳ 100 năm từ Hóa Thần).
// Đã tách khỏi runtime active để chờ tích hợp cùng Tháp Chứng Đạo và Hồng Hoang Lượng Kiếp.

export const ARCHIVED_TIME_RIFT_CONFIG = {
  minRealm: 5, // Hóa Thần
  cycleYears: 100,
  eras: [
    { minRealm: 5, maxRealm: 6, era: "12 Tổ Vu", floorRange: [1, 10] },
    { minRealm: 7, maxRealm: 8, era: "Yêu Hoàng Thượng Cổ", floorRange: [11, 20] },
    { minRealm: 9, maxRealm: 11, era: "Phong Thần", floorRange: [21, 30] },
    { minRealm: 12, maxRealm: 99, era: "Tây Du", floorRange: [31, 40] },
  ],
  plannedRewards: [
    "Mảnh Cổ Bảo Hồng Hoang",
    "Nguyên liệu Nghịch Thiên hiếm (Ngũ Sắc Thần Thạch, Hỗn Độn Thần Thạch)",
    "Công Đức Thiên Đạo số lượng lớn",
  ],
};
