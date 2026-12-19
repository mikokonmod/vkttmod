# Ngoại Thần Xâm Lược Mùa (Archived)

Tạm vô hiệu hóa và đưa vào `archive_future/nt_season_invasion/` để làm lại ở bản cập nhật sau.

## Nội dung đã lưu trữ
- `nt_season_bosses_snapshot.js`: Danh sách `NT_SEASON_BOSSES`, hàm `ensureNtInvasionState` và UI `mountNtSeasonDom` gốc.
- Các vị trí đã tắt:
  1. `js/endgame_expansion_engine.js`: bỏ đăng ký `nt_season_bosses.yaml` / `nt_season_events.yaml`, tắt chèn `boss.eventId` vào slot bản đồ, `ensureNtInvasionState` luôn giữ `active: false`, action `ee_nt_season_fight` trả về `"khong_tick"`.
  2. `js/endgame_expansion_ui.js`: `mountNtSeasonDom` hiển thị thông báo tạm lưu trữ.
  3. `js/ui_panel.js`: ẩn mục tab `{k:"nt_season",label:"Xâm Lược Mùa"}` khỏi menu Ngoại Thần.
