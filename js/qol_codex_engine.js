import{getTamamoDifficultyProfile as _WIKI_NT_PROF}from"./tamamo_difficulty.js";
import{PHYSIQUES_DATA as _WIKI_PHYS,TIER5_BRANCHES as _WIKI_T5}from"./physiques.js";import{TAMAMO_TAIL_PHYSIQUES as _WIKI_TM}from"./ngoai_than_engine.js";
import{HH_BI_CANH as n,HH_DAO_TRANG as t,HH_DAO_TRANG_SHORT as e,MAIN_DAO_TRANG_ATLAS_IDS as o,classifySectToDaoTrang as h}from"./hong_hoang_lore.js";import{getItemSetInfoForTooltip as i}from"./item_sets_engine.js";function a(n){try{return n?.state?.()||null}catch{return null}}function c(n){try{return n?.game?.readRun?.()||a(n)?.run||null}catch{return null}}export const EVO_CLAN_IMG_KEYS=new Set(["ho","giao","ung","ho_cop","lang","quy","xa","thu"]);export const EVO_BRANCH_PASSIVES={ho:{than_thu:{ten:"Dị Bảo: Thanh Khâu Huyễn Tâm Ấn",mo_ta:"Thụy khí Thanh Khâu hộ chủ, tăng +8% Khí Huyết và +6% Uy lực chiêu thức.",bonuses:{hpPct:0.22,congPct:0.18,tocPct:0.1}},hung_thu:{ten:"Dị Bảo: Huyết Nguyệt Đoạt Phách Châu",mo_ta:"Sát tâm Huyết Nguyệt bộc phát, tăng +10% Uy lực chiêu thức và +4% Tốc độ.",bonuses:{hpPct:0.14,congPct:0.26,tocPct:0.12}},thanh_thu:{ten:"Dị Bảo: Cửu Vĩ Chí Tôn Linh Ấn",mo_ta:"Huyết mạch Thanh Khâu viên mãn (có thể vượt Ngoại Thần ở cảnh giới cao): +12% Khí Huyết, +11% Uy lực, +6% Tốc độ.",bonuses:{hpPct:0.45,congPct:0.4,tocPct:0.22}}},giao:{than_thu:{ten:"Dị Bảo: Thái Cổ Long Lân Giáp",mo_ta:"Chân long hộ thể, tăng +10% Khí Huyết và +5% Uy lực.",bonuses:{hpPct:0.22,congPct:0.18,tocPct:0.1}},hung_thu:{ten:"Dị Bảo: Nghịch Lân Cuồng Giao Nha",mo_ta:"Nghịch lân phá giáp, tăng +11% Uy lực chiêu thức và +4% Tốc độ.",bonuses:{hpPct:0.45,congPct:0.4,tocPct:0.22}},thanh_thu:{ten:"Dị Bảo: Tổ Long Quy Nguyên Ấn",mo_ta:"Uy áp tứ hải quy nguyên: +13% Khí Huyết, +11% Uy lực, +5% Tốc độ.",bonuses:{hpPct:0.45,congPct:0.4,tocPct:0.22}}},ung:{than_thu:{ten:"Dị Bảo: Nam Minh Ly Hỏa Vũ",mo_ta:"Thần điểu dục hỏa, tăng +7% Tốc độ và +7% Uy lực.",bonuses:{hpPct:0.14,congPct:0.26,tocPct:0.15}},hung_thu:{ten:"Dị Bảo: Bắc Minh Côn Bằng Sí",mo_ta:"Phong lôi truy sát cực hạn, tăng +9% Tốc độ và +8% Uy lực.",bonuses:{hpPct:0.14,congPct:0.26,tocPct:0.2}},thanh_thu:{ten:"Dị Bảo: Kim Ô Chân Hỏa Luân",mo_ta:"Chân hỏa Kim Ô (dưới Thái Dương Thần Thiên Chiếu): +10% Khí Huyết, +12% Uy lực, +10% Tốc độ.",bonuses:{hpPct:0.45,congPct:0.4,tocPct:0.3}}},ho_cop:{than_thu:{ten:"Dị Bảo: Canh Kim Bạch Hổ Trảo",mo_ta:"Sát khí thuần chính xuyên giáp, tăng +9% Uy lực và +6% Khí Huyết.",bonuses:{hpPct:0.14,congPct:0.26,tocPct:0.12}},hung_thu:{ten:"Dị Bảo: Cùng Kỳ Phệ Huyết Nha",mo_ta:"Hung thú cuồng nộ áp chế sinh lực, tăng +11% Uy lực và +4% Tốc độ.",bonuses:{hpPct:0.45,congPct:0.4,tocPct:0.22}},thanh_thu:{ten:"Dị Bảo: Sát Thần Bạch Hổ Ấn",mo_ta:"Bạch Hổ Sát Thần quy nhất: +10% Khí Huyết, +14% Uy lực, +6% Tốc độ.",bonuses:{hpPct:0.45,congPct:0.45,tocPct:0.22}}},lang:{than_thu:{ten:"Dị Bảo: Nguyệt Hoa Thiên Cẩu Linh",mo_ta:"Thân pháp ẩn tung, tăng +9% Tốc độ và +6% Uy lực.",bonuses:{hpPct:0.14,congPct:0.26,tocPct:0.2}},hung_thu:{ten:"Dị Bảo: Tham Lang Phệ Tinh Nha",mo_ta:"Liên kích cuồng bạo, tăng +9% Uy lực và +7% Tốc độ.",bonuses:{hpPct:0.14,congPct:0.26,tocPct:0.15}},thanh_thu:{ten:"Dị Bảo: Bắc Đẩu Phá Quân Ấn",mo_ta:"Tinh hồn Bắc Đẩu dẫn sát: +9% Khí Huyết, +12% Uy lực, +11% Tốc độ.",bonuses:{hpPct:0.45,congPct:0.4,tocPct:0.33}}},quy:{than_thu:{ten:"Dị Bảo: Bắc Minh Huyền Vũ Giáp",mo_ta:"Bất động như sơn, tăng +14% Khí Huyết và +4% Uy lực.",bonuses:{hpPct:0.45,congPct:0.4,tocPct:0.22}},hung_thu:{ten:"Dị Bảo: U Minh Hàn Băng Xác",mo_ta:"Hàn băng phản chấn, tăng +10% Khí Huyết và +7% Uy lực.",bonuses:{hpPct:0.22,congPct:0.18,tocPct:0.1}},thanh_thu:{ten:"Dị Bảo: Thái Sơ Quy Xà Đỉnh",mo_ta:"Trấn giữ Cửu U: +18% Khí Huyết, +8% Uy lực, +4% Tốc độ.",bonuses:{hpPct:0.58,congPct:0.4,tocPct:0.22}}},xa:{than_thu:{ten:"Dị Bảo: Đằng Xà Vân Vũ Lân",mo_ta:"Khống chế liên hoàn, tăng +7% Khí Huyết, +6% Uy lực, +6% Tốc độ.",bonuses:{hpPct:0.22,congPct:0.18,tocPct:0.13}},hung_thu:{ten:"Dị Bảo: Cửu Anh Thủy Hỏa Châu",mo_ta:"Thủy hỏa cộng phát, tăng +10% Uy lực và +5% Khí Huyết.",bonuses:{hpPct:0.14,congPct:0.26,tocPct:0.12}},thanh_thu:{ten:"Dị Bảo: Chúc Âm Thời Không Nhãn",mo_ta:"Nhắm mở ngày đêm: +11% Khí Huyết, +12% Uy lực, +8% Tốc độ.",bonuses:{hpPct:0.45,congPct:0.4,tocPct:0.24}}},thu:{than_thu:{ten:"Dị Bảo: Kỳ Lân Tường Vân Ngọc",mo_ta:"Thụy thú tường vân hộ mệnh, tăng +10% Khí Huyết và +6% Uy lực.",bonuses:{hpPct:0.22,congPct:0.18,tocPct:0.1}},hung_thu:{ten:"Dị Bảo: Thao Thiết Thôn Linh Ấn",mo_ta:"Thôn phệ linh lực địch, tăng +10% Uy lực và +6% Khí Huyết.",bonuses:{hpPct:0.14,congPct:0.26,tocPct:0.12}},thanh_thu:{ten:"Dị Bảo: Hỗn Nguyên Thụy Ứng Ấn",mo_ta:"Trấn áp vạn thú Hồng Hoang: +13% Khí Huyết, +11% Uy lực, +6% Tốc độ.",bonuses:{hpPct:0.45,congPct:0.4,tocPct:0.22}}},default:{than_thu:{ten:"Dị Bảo: Hỗn Nguyên Thần Thú Ấn",mo_ta:"Thần thú chính thống cân bằng, tăng +8% Khí Huyết và +6% Uy lực.",bonuses:{hpPct:0.22,congPct:0.18,tocPct:0.1}},hung_thu:{ten:"Dị Bảo: Hỗn Độn Hung Thú Nha",mo_ta:"Hung thú thái cổ thiên sát phạt, tăng +10% Uy lực và +4% Tốc độ.",bonuses:{hpPct:0.14,congPct:0.26,tocPct:0.12}},thanh_thu:{ten:"Dị Bảo: Hồng Hoang Thánh Thú Ấn",mo_ta:"Thánh Thú Ngự Linh (dưới Ngọc Diện & Thiên Chiếu): +12% Khí Huyết, +11% Uy lực, +6% Tốc độ.",bonuses:{hpPct:0.45,congPct:0.4,tocPct:0.22}}}};export function cloneModDataShallow(n){if(!n||"object"!=typeof n)return{};const t={...n};return n.beasts&&"object"==typeof n.beasts&&(t.beasts={...n.beasts}),n.dao&&"object"==typeof n.dao&&(t.dao={...n.dao},n.dao.npcPaths&&"object"==typeof n.dao.npcPaths&&(t.dao.npcPaths={...n.dao.npcPaths})),n.codex&&"object"==typeof n.codex&&(t.codex={...n.codex,items:n.codex.items?{...n.codex.items}:{},enemies:n.codex.enemies?{...n.codex.enemies}:{},theChat:n.codex.theChat?{...n.codex.theChat}:{},achievements:n.codex.achievements?{...n.codex.achievements}:{}}),t}export function getEvoBranchPassive(n,t,e){const o=Number(t||0);if(o<1)return null;const h=EVO_BRANCH_PASSIVES[n]?n:"default",i=o>=2?"thanh_thu":"hung_thu"===e?"hung_thu":"than_thu";return EVO_BRANCH_PASSIVES[h]?.[i]||EVO_BRANCH_PASSIVES.default[i]}export function resolveEvoBeastRelPath(n,t,e){const o=Number(t||0);if(o<1)return"";const h=o>=2?"thanh_thu":"hung_thu"===e?"hung_thu":"than_thu";const _em={ho:{than_thu:"img/enemies/tg_yt_linh_ho_luc_vi.webp",hung_thu:"img/enemies/tg_yt_linh_ho_luc_vi.webp",thanh_thu:"img/enemies/tg_yt_thanh_khau_thuy_to.webp"},ung:{than_thu:"img/enemies/tg_yt_xich_diem_loi_ung.webp",hung_thu:"img/enemies/tg_yt_thai_co_cung_ky.webp",thanh_thu:"img/enemies/tg_yt_thuong_co_ung_long.webp"},ho_cop:{than_thu:"img/enemies/tg_yt_bach_kim_hung_ho.webp",hung_thu:"img/enemies/tg_yt_bach_kim_hung_ho.webp",thanh_thu:"img/enemies/tg_yt_van_thu_chi_hoang.webp"},giao:{than_thu:"img/enemies/tg_yt_han_bang_giao_long.webp",hung_thu:"img/enemies/tg_yt_thuong_minh_huyen_giao.webp",thanh_thu:"img/enemies/tg_yt_thuong_co_ung_long.webp"},quy:{than_thu:"img/enemies/tg_yt_huyen_thach_linh_quy.webp",hung_thu:"img/enemies/tg_yt_thai_am_than_quy.webp",thanh_thu:"img/enemies/tg_yt_van_co_can_khon_quy.webp"},lang:{than_thu:"img/enemies/tg_yt_vo_dien_anh_lang.webp",hung_thu:"img/enemies/tg_yt_thai_co_tham_lang.webp",thanh_thu:"img/enemies/tg_yt_tinh_hai_thien_lang_chu.webp"},vien:{than_thu:"img/enemies/tg_yt_linh_moc_cu_vien.webp",hung_thu:"img/enemies/tg_yt_thai_bach_thach_vien.webp",thanh_thu:"img/enemies/tg_yt_thong_ti_vien_hau.webp"},thu:{than_thu:"img/enemies/tg_yt_thuy_ky_lan_to.webp",hung_thu:"img/enemies/tg_yt_thanh_khau_thuy_to.webp",thanh_thu:"img/enemies/tg_yt_van_thu_chi_hoang.webp"}};return `/mods/thien_dao_thanh_nhan/${(_em[n]&&_em[n][h])||`img/evo_beasts/${h}.webp`}`}export function ensureCodexState(n){if(!n||"object"!=typeof n)return{items:{},enemies:{},theChat:{},achievements:{}};n.codex&&"object"==typeof n.codex||(n.codex={items:{},enemies:{},theChat:{},achievements:{}});const t=n.codex;return t.items&&"object"==typeof t.items||(t.items={}),t.enemies&&"object"==typeof t.enemies||(t.enemies={}),t.theChat&&"object"==typeof t.theChat||(t.theChat={}),t.achievements&&"object"==typeof t.achievements||(t.achievements={}),t}const s={kim:"Kim",moc:"Mộc",thuy:"Thủy",hoa:"Hỏa",tho:"Thổ",am:"Ám",phong:"Phong",bang:"Băng",loi:"Lôi"};export function formatElementList(n){return(Array.isArray(n)?n:n?[n]:[]).map((n=>s[String(n).toLowerCase()]||String(n))).filter(Boolean).join(", ")}export function buildSmartItemTooltipLines({itemId:n,baseLines:t,tuTien:e,modId:o,isYaoDanItem:h,getYaoDanStage:a,getItemGrade:s,NGOAI_THAN_CRAFT_RECIPES:r}){const u=Array.isArray(t)?[...t]:[];try{const t=e?.content,d=t?.items?.get?.(n);if(!d)return u;const l=c(e),g=l?.nhanVat,p="function"==typeof s?s(d):Math.max(1,Number(d.pham_cap??d.canh_gioi??d.bac??1)),m=formatElementList(d.he),_=Boolean(g&&Array.isArray(g.lockedItems)&&g.lockedItems.includes(n)),T=Boolean((l?.modData?.[o]?.codex?.items||{})[n]),f=[`Phẩm ${p}`];if(m&&f.push(`Hệ: ${m}`),f.push(_?"🔒 Đã khóa":"🔓 Chưa khóa"),f.push(T?"📖 Đã vào Đồ Giám":"✨ Mới (Chưa vào Đồ Giám)"),u.push(`[Thiên Đạo] ${f.join(" · ")}`),"function"==typeof h&&h(d)){const n="function"==typeof a?a(d):p;if(n>=12){const t={12:120,13:180,14:260,15:380};u.push(`🐉 Tiến hóa Ngự Linh: +${t[n]||120} tiến độ (Yêu Đan Giai ${n}).`)}else u.push(`🐉 Yêu Đan Giai ${n}: dùng nạp Nội Đan cho Ngự Linh.`)}else p>=7&&(d.ho_quai||d.toc||Array.isArray(d.tag)&&d.tag.some((n=>String(n).startsWith("toc_"))))&&u.push(`🐉 Có thể dùng làm vật phẩm tiến hóa Ngự Linh cùng tộc (+${Math.min(350,80+30*p)} tiến độ).`);if(Array.isArray(r)){const e=r.filter((t=>(t.mats||[]).some((t=>t.id===n))));e.length&&u.push(`⚒️ Nguyên liệu Luyện Bảo Đài: ${e.slice(0,3).map((n=>t?.items?.get?.(n.targetId)?.ten||n.targetId)).join(", ")}`)}const y=i(n,l,o);if(Array.isArray(y)&&y.length)for(const n of y)u.push(n)}catch{}return u}export function buildDaoTrangMapTooltipLines({slot:n,diaDanh:i,baseLines:a,tuTien:s,ascAtlasId:r}){const u=Array.isArray(a)?[...a]:[];try{const a=c(s);if(!a)return u;const d=n||i||"";if(!d)return u;const l=a.noiChon?.[d],g=String(l?.loai||"").toLowerCase();let p=null;if(a.banDo===r)for(const[n,t]of Object.entries(o))if(t===d){p=n;break}if(p||!String(d).startsWith("tong_mon:")&&"tong_mon"!==g&&"dai_tong_mon"!==g&&"mon_phai"!==g||(p=l?.daoTrangId||h(l||{},d)),!p)return u;const m=t.find((n=>n.id===p)),_=e[p];if(!m&&!_)return u;const T=a.banDo===r&&o[p]===d;u.push(`🏛️ ${T?"Chính Điện":"Chi nhánh"} ${m?.ten||_?.ten} (Lão tổ: ${m?.giao_chu||_?.giaoChu})`),m?.dac_tinh&&u.push(`✨ Truyền thừa: ${m.dac_tinh}`)}catch{}return u}export function buildDaoTrangEncounters(){return t.map((n=>({id:`ev.thien_dao_thanh_nhan_dt_${n.id}`,kind:"su_kien",group:"tong_mon",ten:`Tu Hành: ${n.ten}`,weight:0,tags:{noi:["tong_mon"]},text:`Đạo vận mênh mông của ${n.ten} (Giáo chủ: ${n.giao_chu}) bao phủ nơi đây.\n\n${n.mo_ta||n.dac_tinh||""}\n\nBạn có thể tĩnh tâm lĩnh ngộ đại đạo để tích lũy Tu Vi và Cống Hiến Tông Môn.`,choices:[{text:"Tĩnh tâm tham ngộ Đạo Tràng (+2.400 Tu Vi, +50 Cống hiến)",effects:[{tu_vi:2400},{cong_hien:50},{log:`Tham ngộ đạo vận tại ${n.ten} (${n.giao_chu}), thu được Tu Vi và Cống Hiến.`}]},{text:"Thỉnh giáo đạo pháp chuyên sâu (+6.000 Tu Vi, +100 Cống hiến, tốn 200 Linh thạch)",requires:{linh_thach:200},effects:[{linh_thach:-200},{tu_vi:6e3},{cong_hien:100},{log:`Dâng lễ tham ngộ chân truyền tại ${n.ten}, tâm cảnh đại tiến!`}]},{text:"Rời khỏi",effects:[]}]})))}export function buildDaoTrangPlaceActivities({slot:n,list:t,tuTien:e,ascAtlasId:i}){const a=Array.isArray(t)?[...t]:[];try{const t=c(e);if(!t||!n)return a;const s=t.noiChon?.[n],r=String(s?.loai||"").toLowerCase();let u=null;if(t.banDo===i)for(const[t,e]of Object.entries(o))if(e===n){u=t;break}if(u||!String(n).startsWith("tong_mon:")&&"tong_mon"!==r&&"dai_tong_mon"!==r&&"mon_phai"!==r||(u=s?.daoTrangId||h(s||{},n)),u){const n=`ev.thien_dao_thanh_nhan_dt_${u}`;a.some((t=>t&&t.id===n))||a.push({id:n,kind:"tien_ich",group:"tong_mon"})}}catch{}return a}export const MOD_ACHIEVEMENTS=[{id:"ach_realm_11",ten:"Địa Tiên Khởi Nguyên",mo_ta:"Đạt cảnh giới Địa Tiên (hoặc Hóa Thần trở lên)."},{id:"ach_realm_14",ten:"Chuẩn Thánh Chí Tôn",mo_ta:"Đột phá cảnh giới Chuẩn Thánh."},{id:"ach_realm_15",ten:"Hỗn Nguyên Thánh Nhân",mo_ta:"Chứng Đạo Thánh Nhân, danh chấn Hồng Hoang."},{id:"ach_realm_17",ten:"Thiên Đạo Thánh Nhân",mo_ta:"Bước lên đỉnh cao Thiên Đạo Thánh Nhân."},{id:"ach_evo_1",ten:"Thần Thú Giác Tỉnh",mo_ta:"Tiến hóa thành công một Ngự Linh lên Thần Thú / Hung Thú."},{id:"ach_evo_2",ten:"Thánh Thú Lâm Thế",mo_ta:"Tiến hóa một Ngự Linh đạt tầng 2 (Thánh Thú Chí Tôn)."},{id:"ach_blood_9",ten:"Cửu Phẩm Huyết Mạch",mo_ta:"Bồi dưỡng Ngự Linh đạt Huyết Mạch bậc 9."},{id:"ach_hh_5",ten:"Ngũ Kỷ Tiền Vu Yêu",mo_ta:"Sưu tầm đủ 5 Chứng Ấn Kỷ I–V Tiền Vu Yêu."},{id:"ach_nt_7",ten:"Chinh Phục Ngoại Thần",mo_ta:"Vượt qua Bí Cảnh Ngoại Thần Ải 7 (Thái Dương Thần Thiên Chiếu)."},{id:"ach_hardcore_thien_chieu",ten:"Chống Trời Không Khuất",mo_ta:"Chế độ Hardcore: Trụ vững >= 5 lượt trước Thái Dương Thần Thiên Chiếu (Bản Thể 387.420.489)."},{id:"ach_codex_50",ten:"Bác Cổ Thông Kim",mo_ta:"Thu thập tối thiểu 50 vật phẩm khác nhau vào Đồ Giám."},{id:"ach_codex_150",ten:"Vạn Bảo Quy Tông",mo_ta:"Thu thập tối thiểu 150 vật phẩm khác nhau vào Đồ Giám."},{id:"ach_vnu_4",ten:"Sơ Nhập Hải Nhãn",mo_ta:"Vô Nhai Uyên: Vượt qua Thủ Quan Tầng 4."},{id:"ach_vnu_20",ten:"Thâm Hải Phá Ấn",mo_ta:"Vô Nhai Uyên: Vượt qua Thủ Quan Tầng 20."},{id:"ach_vnu_40",ten:"Quy Khư Chinh Phục",mo_ta:"Vô Nhai Uyên: Vượt qua Thủ Quan Tầng 40."},{id:"ach_vnu_60",ten:"U Uyên Độc Bộ",mo_ta:"Vô Nhai Uyên: Vượt qua Thủ Quan Tầng 60."},{id:"ach_vnu_80",ten:"Thần Ma Vấn Đỉnh",mo_ta:"Vô Nhai Uyên: Vượt qua Thủ Quan Tầng 80."},{id:"ach_vnu_100",ten:"Vô Nhai Bá Chủ",mo_ta:"Vô Nhai Uyên: Chinh phục trọn vẹn Tầng 100."},{id:"ach_vnu_tien_4",ten:"Tiên Hải Thám Uyên",mo_ta:"Vô Nhai Uyên (Tiên Giới): Vượt qua Thủ Quan Tầng 4."},{id:"ach_vnu_tien_100",ten:"Hồng Hoang Uyên Chủ",mo_ta:"Vô Nhai Uyên (Tiên Giới): Chinh phục Tầng 100."},{id:"ach_vnu_hc_40",ten:"Tuyệt Cảnh Thủ Quan",mo_ta:"Vô Nhai Uyên (Hardcore): Vượt qua Thủ Quan Tầng 40."},{id:"ach_vnu_hc_100",ten:"Nghịch Thiên Tuyệt Uyên",mo_ta:"Vô Nhai Uyên (Hardcore): Chinh phục Tầng 100."}];export function syncCodexFromRun(n,t,e){if(!n||!n.nhanVat)return!1;const o=n.nhanVat;n.modData||(n.modData={}),n.modData[e]||(n.modData[e]={});const h=ensureCodexState(n.modData[e]);let i=!1;for(const[n,t]of Object.entries(o.tuiDo||{}))t>0&&!h.items[n]&&(h.items[n]=1,i=!0);for(const n of Object.values(o.trangBi||{})){const t="string"==typeof n?n:n?.id;t&&!h.items[t]&&(h.items[t]=1,i=!0)}o.theChat&&!h.theChat[o.theChat]&&(h.theChat[o.theChat]=1,i=!0);for(const n of o.familiars||[]){if(!n)continue;const t=n.template||n.enemyId||n.id;t&&!h.enemies[t]&&(h.enemies[t]=1,i=!0)}const a=Number(o.canhGioi||0),c=n=>{h.achievements[n]||(h.achievements[n]=1,i=!0)};a>=5&&c("ach_realm_11"),a>=14&&c("ach_realm_14"),a>=15&&c("ach_realm_15"),a>=17&&c("ach_realm_17");const vnu=n.modData[e]?.vnu||{};const vBest=Math.max(0|n.towerBestGate,0|n.tower?.gate,0|vnu.bestFloor);vBest>=4&&c("ach_vnu_4"),vBest>=20&&c("ach_vnu_20"),vBest>=40&&c("ach_vnu_40"),vBest>=60&&c("ach_vnu_60"),vBest>=80&&c("ach_vnu_80"),vBest>=100&&c("ach_vnu_100");(0|vnu.bestUpperFloor)>=4&&c("ach_vnu_tien_4"),(0|vnu.bestUpperFloor)>=100&&c("ach_vnu_tien_100");(0|vnu.bestHcFloor)>=40&&c("ach_vnu_hc_40"),(0|vnu.bestHcFloor)>=100&&c("ach_vnu_hc_100");const s=n.modData[e]?.beasts||{};for(const n of Object.values(s))n&&((0|n.evoStage)>=1&&c("ach_evo_1"),(0|n.evoStage)>=2&&c("ach_evo_2"),(0|n.bloodlineTier)>=9&&c("ach_blood_9"));const r=o.tuiDo||{};["item.thien_dao_thanh_nhan_v2_tien_an_ban_co_khai_thien","item.thien_dao_thanh_nhan_v2_tien_an_hung_thu_chi_kiep","item.thien_dao_thanh_nhan_v2_tien_an_long_han_so_kiep","item.thien_dao_thanh_nhan_v2_tien_an_dao_ma_chi_tranh","item.thien_dao_thanh_nhan_v2_tien_an_tu_tieu_tam_giang"].every((n=>(r[n]||0)>0))&&c("ach_hh_5"),n.modData[e]?.ngoaiThan?.clearedBiCanh?.nt_ai_7_thien_chieu&&c("ach_nt_7");const u=Object.keys(h.items).length;return u>=50&&c("ach_codex_50"),u>=150&&c("ach_codex_150"),i}export function registerQolActions({modApi:n,tuTien:t,modId:e,getBeastList:o,getBeastId:h,ensureBeastState:i,getBeastEvoInfo:a,calcEvoProgressGain:c,getInventoryEntries:s,consumeInventoryItem:r,applyBeastScaling:u}){n.addAction("qol_batch_lock",((n,e)=>{const o=n?.run?.nhanVat;if(!o||n.run.ketThuc)return"khong_tick";const h=Number(e?.minGrade||7),i="unlock"===e?.mode?"unlock":"lock",a=t?.content,c=new Set(Array.isArray(o.lockedItems)?o.lockedItems:[]);let s=0;for(const[n,t]of Object.entries(o.tuiDo||{})){if(!(t>0))continue;const e=a?.items?.get?.(n);if(!e)continue;const o=Math.max(1,Number(e.pham_cap??e.canh_gioi??e.bac??1));"lock"===i&&o>=h&&!c.has(n)?(c.add(n),s++):"unlock"===i&&o<=h&&c.has(n)&&(c.delete(n),s++)}return o.lockedItems=Array.from(c),t.ui?.toast?.("lock"===i?`Đã khóa nhanh ${s} loại vật phẩm Phẩm ${h}+.`:`Đã mở khóa ${s} loại vật phẩm Phẩm ≤${h}.`),"khong_tick"})),n.addAction("qol_batch_sell",((n,e)=>{const o=n?.run?.nhanVat;if(!o||n.run.ketThuc)return"khong_tick";const h=Math.min(6,Math.max(1,Number(e?.maxGrade||3))),i=e?.loai||"all",a=t?.content,c=new Set(Array.isArray(o.lockedItems)?o.lockedItems:[]);let s=0,r=0;for(const[n,t]of Object.entries(o.tuiDo||{})){if(!(t>0)||c.has(n))continue;const e=a?.items?.get?.(n);if(!e)continue;if("all"!==i&&e.loai!==i)continue;if(Math.max(1,Number(e.pham_cap??e.canh_gioi??e.bac??1))>h)continue;if("lenh_bai"===e.loai||n.includes("tien_an_")||n.includes("_an_")||n.includes("key_"))continue;r+=Math.max(1,Math.floor(.5*Number(e.gia||10)))*t,s+=t,delete o.tuiDo[n]}return s>0?(o.linhThach=(o.linhThach||0)+r,t.ui?.toast?.(`Đã thanh lý nhanh ${s} vật phẩm (Phẩm ≤${h}) thu về +${r.toLocaleString()} Linh thạch.`)):t.ui?.toast?.("Không có vật phẩm chưa khóa phù hợp để thanh lý."),"khong_tick"})),n.addAction("qol_batch_use_cultivation",((n,e)=>{const o=n?.run?.nhanVat;if(!o||n.run.ketThuc)return"khong_tick";const h=e?.itemId,i=t?.content;let a=0,c=0,s=0;for(const[n,t]of Object.entries(o.tuiDo||{})){if(!(t>0))continue;if(h&&n!==h)continue;const r=i?.items?.get?.(n);if(!r||"linh_duoc"!==r.loai||!Array.isArray(r.dung))continue;let u=0,d=0,l=!0;for(const n of r.dung)n&&"object"==typeof n&&(n.tu_vi?u+=Number(n.tu_vi):n.khi_huyet?d+=Number(n.khi_huyet):(n.pha_binh_canh||n.dot_pha||n.doc||n.hoa_hinh)&&(l=!1));if(!l||u<=0&&d<=0)continue;const g=Math.min(t,Number(e?.maxCount||999));g<=0||(o.tuiDo[n]=t-g,o.tuiDo[n]<=0&&delete o.tuiDo[n],a+=g,c+=u*g,s+=d*g)}return a>0?(c>0&&(o.tuVi=(o.tuVi||0)+c),s>0&&(o.khiHuyet=Math.min(o.khiHuyetToiDa||o.khiHuyet+s,(o.khiHuyet||0)+s)),t.ui?.toast?.(`Đã dùng nhanh ${a} đan dược: +${c.toLocaleString()} Tu Vi${s>0?`, +${s.toLocaleString()} Khí Huyết`:""}.`)):t.ui?.toast?.("Không có linh dược tu vi an toàn phù hợp trong túi."),"khong_tick"})),n.addAction("qol_feed_all_evo",((n,e,u)=>{if(!n?.run||n.run.ketThuc||!e?.beastUid)return"khong_tick";const d=cloneModDataShallow(u.data()||{});d.beasts||(d.beasts={});const l=o(n.run).find((n=>h(n)===e.beastUid));if(!l)return"khong_tick";const g=i(l,d.beasts,!1),p=a(l,g,t);if(p.stage>=2)return t.ui?.toast?.("Ngự Linh đã đạt Thánh Thú tối cao."),"khong_tick";if(!p.unlocked)return t.ui?.toast?.("Chưa đủ điều kiện Huyết Mạch / Giai để tiến hóa."),"khong_tick";if(p.progress>=p.req)return t.ui?.toast?.("Tiến độ tiến hóa đã đầy 100%."),"khong_tick";const m=new Set(Array.isArray(n.run.nhanVat?.lockedItems)?n.run.nhanVat.lockedItems:[]),_=s(n.run,t).filter((n=>n.item&&!m.has(n.item.id)));let T=0,f=0;for(const e of _){if((g.evoProgress||0)>=p.req)break;const o=c(l,e.item,t);if(!o.ok||o.gain<=0)continue;const h=p.req-(g.evoProgress||0),i=Math.ceil(h/o.gain),a=Math.min(e.count||1,i);if(a>0&&r(n.run,e,a)){const n=Math.min(h,o.gain*a);g.evoProgress=Math.min(p.req,(g.evoProgress||0)+n),T+=n,f+=a}}return f>0?(u.setData(d),t.ui?.toast?.(`Đã nạp nhanh ${f} vật phẩm (+${T} tiến độ -> ${g.evoProgress}/${p.req}).`)):t.ui?.toast?.("Không tìm thấy Yêu Đan Giai 12+ hoặc vật phẩm cùng tộc chưa khóa."),"khong_tick"}))}export function renderQolPanel(n,{tuTien:t,modId:e,el:o,formatNum:h,redraw:i}){const a=c(t),s=a?.nhanVat;if(!s)return void n.appendChild(o("div","nl-card","Chưa có dữ liệu nhân vật. Hãy bắt đầu một kiếp tu tiên."));const r=t?.content,u=s.tuiDo||{},d=new Set(Array.isArray(s.lockedItems)?s.lockedItems:[]),l=o("div","nl-card accent");l.appendChild(o("strong","","⚡ Thao Tác Nhanh Túi Đồ (QoL)"));const g=o("div","nl-muted","Giảm thao tác lặp lại: khóa nhanh bảo vật cấp cao, thanh lý đồ phẩm thấp chưa khóa, hoặc dùng hàng loạt linh dược tu vi an toàn.");g.style.margin="4px 0 8px",l.appendChild(g);const p=o("div","nl-row");p.style.flexWrap="wrap",p.style.gap="6px";const m=(n,t,e)=>{const h=o("button",`nl-btn ${t}`,n);return h.type="button",h.onclick=()=>{e(),setTimeout(i,80)},h};p.appendChild(m("🔒 Khóa toàn bộ Phẩm 7+","",(()=>t.game.modAction(e,"qol_batch_lock",{minGrade:7,mode:"lock"})))),p.appendChild(m("🔓 Mở khóa Phẩm ≤3","sec",(()=>t.game.modAction(e,"qol_batch_lock",{minGrade:3,mode:"unlock"})))),p.appendChild(m("💰 Thanh lý đồ Phẩm ≤3 (chưa khóa)","sec",(()=>t.game.modAction(e,"qol_batch_sell",{maxGrade:3,loai:"all"})))),p.appendChild(m("💊 Dùng nhanh Linh Dược Tu Vi","",(()=>t.game.modAction(e,"qol_batch_use_cultivation",{})))),l.appendChild(p),n.appendChild(l);const _=o("div","nl-card");_.appendChild(o("strong","","🎒 Quản Lý & Lọc Túi Đồ Thông Minh"));const T=o("div","nl-row");T.style.cssText="gap:6px;margin:8px 0;flex-wrap:wrap;";const f=document.createElement("input");f.type="text",f.placeholder="Tìm tên vật phẩm...",f.style.cssText="flex:1;min-width:140px;padding:4px 8px;border:1px solid #b99b6b;border-radius:4px;background:#fffbf2;";const y=document.createElement("select");y.style.cssText="padding:4px 6px;border:1px solid #b99b6b;border-radius:4px;background:#fffbf2;";for(const[n,t]of[["all","Tất cả loại"],["linh_duoc","Linh dược"],["phap_khi","Pháp khí"],["cong_phap","Công pháp"],["yeu_dan","Yêu đan"],["khac","Khác"]]){const e=document.createElement("option");e.value=n,e.textContent=t,y.appendChild(e)}const b=document.createElement("div");b.style.cssText="display:flex;flex-direction:column;gap:4px;max-height:290px;overflow-y:auto;";const C=Object.entries(u).filter((([,n])=>n>0)).map((([n,t])=>{const e=r?.items?.get?.(n);return{iid:n,q:t,it:e,grade:Math.max(1,Number(e?.pham_cap??e?.canh_gioi??e?.bac??1)),ten:e?.ten||n,loai:e?.loai||"khac",isLocked:d.has(n)}})).sort(((n,t)=>t.grade-n.grade||n.ten.localeCompare(t.ten))),x=()=>{const n=(f.value||"").trim().toLowerCase(),h=y.value;b.replaceChildren();const a=C.filter((t=>("all"===h||t.loai===h)&&!(n&&!t.ten.toLowerCase().includes(n)&&!t.iid.toLowerCase().includes(n))));if(a.length){for(const n of a.slice(0,36)){const h=o("div","nl-row");h.style.cssText="justify-content:space-between;padding:4px 6px;border:1px solid rgba(185,155,107,0.35);border-radius:4px;background:#fffdf8;";const a=o("span","",`${n.isLocked?"🔒":"🔓"} [P${n.grade}] ${n.ten} ×${n.q}`);a.style.fontSize="12px";const c=o("div","nl-row");if(c.style.gap="4px","linh_duoc"===n.loai){const h=o("button","nl-btn","Dùng hết");h.type="button",h.style.cssText="padding:2px 6px;font-size:11px;",h.onclick=()=>{t.game.modAction(e,"qol_batch_use_cultivation",{itemId:n.iid,maxCount:n.q}),setTimeout(i,80)},c.appendChild(h)}h.append(a,c),b.appendChild(h)}a.length>80&&b.appendChild(o("div","nl-muted",`Đang hiển thị 80/${a.length} vật phẩm. Hãy thu hẹp tìm kiếm.`))}else b.appendChild(o("div","nl-muted","Không có vật phẩm nào khớp bộ lọc."))};f.oninput=x,y.onchange=x,T.append(f,y),_.append(T,b),n.appendChild(_),x()}export function renderCodexPanel(e,o,{tuTien:h,modId:i,el:s,modSources:r={}}){const u=c(h),d=h?.content;if(!d)return void e.appendChild(s("div","nl-card","Chưa tải dữ liệu thế giới game."));u&&syncCodexFromRun(u,h,i);const l=u?.modData?.[i]?.codex||{items:{},enemies:{},theChat:{},achievements:{}};if("guide"===o){
  const _wState=(globalThis.__tdWikiState=globalThis.__tdWikiState||{guideOpen:!0,itemOpen:!0,loai:"all",pham:"all"});
  const _hdr=s("div","nl-card accent");
  const _hRow=s("div","");_hRow.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;";
  _hRow.appendChild(s("strong","","📚 Wiki Chi Tiết — Thiên Đạo Thánh Nhân v1.2.1"));
  const _tglGuide=s("button","nl-btn",_wState.guideOpen?"▼ Thu gọn Wiki":"▶ Mở Wiki");
  _tglGuide.type="button";_tglGuide.style.cssText="padding:2px 8px;font-size:11px;min-height:auto;";
  _hRow.appendChild(_tglGuide);
  _hdr.appendChild(_hRow);
  const _sub=s("div","nl-muted","Tra cứu toàn bộ thông tin mod: cảnh giới, Chứng Đạo, Ngự Linh, Luyện Bảo Đài, 120 item & 72 yêu thú Tiên Giới, 581 event theo địa hình, Bảo Khố, Đan Dược và Bách khoa vật phẩm.");
  _sub.style.marginTop="4px";_hdr.appendChild(_sub);
  const _search=document.createElement("input");
  _search.className="nl-search";_search.placeholder="🔍 Tìm nhanh mọi thông tin mod (tên item, đan, yêu thú, Bảo Khố, Hóa Hình, event...)";
  _search.style.cssText="width:100%;margin-top:8px;padding:6px 8px;border-radius:6px;border:1px solid #d6c5b3;";
  _hdr.appendChild(_search);
  e.appendChild(_hdr);

  const _wikiSections=[
    {id:"canh_gioi",icon:"🌟",title:"1. Cảnh Giới Tiên Đạo (Bậc 6–17) & Phi Thăng",lines:[
      "Hạ Giới dừng ở Hóa Thần (Bậc 5). Khi đạt Hóa Thần Đại viên mãn hoặc mở Thiên Môn, có thể Phi Thăng lên Bản Đồ Tiên Giới Hồng Hoang.",
      "Tiên Giới mở rộng đến Quỷ Tiên, Địa Tiên, Nhân Tiên, Chân Tiên, Kim Tiên, Thái Ất Kim Tiên, Đại La Kim Tiên, Chuẩn Thánh và Hỗn Nguyên / Thiên Đạo Thánh Nhân.",
      "Bản đồ Tiên Giới giữ nguyên hệ thống tọa độ slot gốc, cap_nen từ 6.0 đến 17.5 và tự động scale chỉ số quái/linh dược theo cảnh giới."
    ]},
    {id:"chung_dao",icon:"👑",title:"2. Chứng Đạo Thánh Nhân & Thánh Vị",lines:[
      "Có 3 con đường Chứng Đạo: Trảm Tam Thi, Dĩ Lực Chứng Đạo và Công Đức Chứng Đạo.",
      "7 Thánh Vị mặc định cùng cơ chế tranh đoạt / tích lũy Hồng Mông Chi Khí ở giai đoạn Chuẩn Thánh → Hỗn Nguyên.",
      "Đan Dược hỗ trợ đột phá giai đoạn cuối: Thái Ất Đột Phá Đan (+5% đến Thái Ất) và Hồng Mông Chứng Đạo Đan (+5% mọi cảnh giới)."
    ]},
    {id:"ngu_linh",icon:"🦊",title:"3. Ngự Linh, Huyết Mạch 9 Bậc & Hóa Hình",lines:[
      "Hỗ trợ Linh Thú, Ngự Thú, Cổ Trùng, Thi Khôi/Quỷ Hồn, Khôi Lỗi với giới hạn 9 slot chiêu/đặc tính/dòng.",
      "Huyết Mạch nâng tới Bậc 9 (Phàm → Linh → Yêu → Vương → Hoàng → Thánh → Tiên → Thần → Hỗn Độn), Nội Đan tấn giai lên Lục–Thập Tam Giai.",
      "Hóa Hình (Nhân dạng): Bậc 1–5 bằng Hóa Hình Đan + Linh Thạch, cộng chỉ số trực tiếp cho Ngự Linh (+20%+) và chuyển tiếp sang Chủ Nhân (+10%+).",
      "Trả Ơn & Phóng Sinh: phóng sinh Ngự Linh nhận Công Đức và kích hoạt phúc duyên trả ơn.",
      "Bổ sung 72 chân dung yêu thú Tiên Giới riêng (tg_yt_*.webp) và bảng chọn đội hình dạng icon giống Kho Đồ."
    ]},
    {id:"luyen_bao_dai",icon:"⚒️",title:"4. Luyện Bảo Đài & 120 Item Tiên Giới",lines:[
      "4 luồng công thức độc quyền: Tộc Phẩm Dung Luyện, Thăng Phẩm Vượt Bậc, Ngưng Tụ Dị Hỏa, Phối Chế Trận & Phù.",
      "80 công thức Luyện Bảo Đài Tiên Giới độc quyền — các món rèn độc quyền KHÔNG bán trong Bảo Khố & Tàng Kinh Các.",
      "Đủ 120/120 icon riêng cho vật phẩm Tiên Giới (tg_*.webp), tách nền trong suốt sạch sẽ."
    ]},
    {id:"dan_duoc",icon:"💊",title:"5. 9 Đan Dược Tiên Đạo (Công dụng thật v1.2.1)",lines:[
      "Cửu Chuyển Kim Đan (P8 · Nghịch Thiên): Đưa phẩm chất cảnh giới hiện tại đạt Hoàn Mỹ (bỏ qua dược kháng).",
      "Hỗn Nguyên Tử Khí Đan (P8 · Nghịch Thiên): Luyện hóa tương đương 500 năm tu vi (50% bình cảnh hiện tại).",
      "Hồng Mông Chứng Đạo Đan (P8 · Nghịch Thiên): +5% tỉ lệ đột phá ở mọi cảnh giới.",
      "Hỗn Nguyên Hợp Đạo Đan (P8 · Nghịch Thiên): +10 Căn Cốt, Thân Pháp, Đạo Tâm, Thần Thức, +5 Ngộ Tính, +100 năm thọ nguyên.",
      "Kim Tiên Đan (P7 · Thần): +100% tốc độ tu luyện trong 100 năm tới cảnh giới Kim Tiên.",
      "Thái Ất Đột Phá Đan (P7 · Thần): +5% tỉ lệ đột phá đến Thái Ất Kim Tiên.",
      "Thái Hư Đan (P7 · Thần): +5 Thần Thức, +50% tốc độ tu luyện trong 300 năm (mọi cảnh giới).",
      "Tiên Nguyên Đan (P7 · Thần): +3 Căn Cốt, Thân Pháp, Đạo Tâm, Thần Thức, +1 Ngộ Tính.",
      "Dưỡng Thần Đan (P6 · Tiên): +50% tốc độ tu luyện trong 100 năm (mọi cảnh giới)."
    ]},
    {id:"bao_kho",icon:"🏛️",title:"6. Bảo Khố Tông Môn, Tàng Kinh Các & Công Đức",lines:[
      "Bảo Khố đổi hoàn toàn bằng Công Hiến (kể cả Lão tổ tông môn tự lập, hạn mức nộp 10.000 CH/năm).",
      "Giá cố định theo phẩm: Đan dược P5/P6/P7/P8 = 1.000 / 2.500 / 5.000 / 20.000 CH; Pháp khí/Công pháp gốc P6/P7/P8 = 5.000 / 20.000 / 40.000 CH; Nguyên liệu mod Luyện Bảo Đài P6/P7/P8 = 1.000 / 2.500 / 5.000 CH.",
      "Tự động loại bỏ toàn bộ item độc quyền Luyện Bảo Đài và pháp khí/công pháp mod khỏi Bảo Khố & Tàng Kinh Các.",
      "Shop Công Đức có lọc Nguồn/Phẩm, mở bán +1 Liễm tức (2.000 CĐ), 27 nguyên liệu thường và 13 đan dược Tiên Giới."
    ]},
    {id:"events",icon:"🗺️",title:"7. Bản Đồ Tiên Giới & 581 Event Theo Địa Hình",lines:[
      "581 sự kiện Hạ Giới clone riêng lên Tiên Giới (canh_gioi [6, 14], cap_nen [6, 18] khi có).",
      "Phủ đủ 8 địa hình: Sơn Mạch (197), Rừng Rậm (136), Yêu Vực (109), Hồ Nước (92), Hoang Nguyên (91), Hoang Mạc (81), Di Tích (63), Hải Đảo (16) + 215 event hoang dã chung.",
      "Thưởng dương nhân cho Tiên Giới: Linh thạch ×5, Tu vi ×3, Danh vọng ×2."
    ]},
    {id:"lo_ren_qol",icon:"✨",title:"8. Lò Rèn, Thể Chất & Tiện Ích Cộng Đồng",lines:[
      "Lò Rèn Cường Hóa tối đa +10 cho trang bị, hỗ trợ tách/tái tạo nguyên liệu thay thế (24 vật phẩm P1–P8).",
      "Tiến Hóa Thể Chất & Huyết Mạch (Nhân/Yêu) + dung hợp Phụ Thể khác tộc.",
      "Kho Đồ Tu Luyện tách riêng khỏi túi trữ vật (có nút Thu gọn & hiển thị ảnh item thật).",
      "Tích hợp Linh Điền Quản Gia, Vạn Bảo Các (tìm không dấu, độ ế chợ), Tam Giáo Tranh Thánh (Luận Đạo 3 hiệp)."
    ]},
  ];

  const _chips=s("div","");_chips.style.cssText="display:flex;flex-wrap:wrap;gap:4px;margin:6px 0 8px;";
  const _body=s("div","");
  e.appendChild(_chips);e.appendChild(_body);

  // Collapsible Physique Encyclopedia (rebuilt from PHYSIQUES_DATA + TAMAMO_TAIL_PHYSIQUES!)
  const _tcCard=s("div","nl-card");_tcCard.style.marginTop="8px";
  if(typeof _wState.tcOpen!=="boolean")_wState.tcOpen=true;
  const _tcHdr=s("div","");_tcHdr.style.cssText="display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:8px;cursor:pointer;";
  _tcHdr.appendChild(s("strong","","🧬 Bách Khoa Thể Chất (Bậc 1 → Tiến Giai)"));
  const _tglTc=s("button","nl-btn sec",_wState.tcOpen?"▼ Thu gọn":"▶ Mở rộng");
  _tglTc.type="button";_tglTc.style.cssText="width:auto;flex:0 0 auto;white-space:nowrap;padding:2px 8px;font-size:11px;min-height:auto;margin:0;";
  _tcHdr.appendChild(_tglTc);
  _tcCard.appendChild(_tcHdr);
  const _tcBody=s("div","");_tcBody.style.marginTop="6px";
  _tcCard.appendChild(_tcBody);

  const _STAT_LBL={tu_luyen:"Tu luyện",khi_huyet:"Khí huyết tối đa",phap_luc:"Pháp lực",ho_the:"Hộ thể",toc_do:"Tốc độ",bao_kich:"Bạo kích",sat_thuong_bao:"Sát thương bạo",khang_tam_ma:"Kháng tâm ma",an_tuc:"Ẩn tức",phap_uy_luc:"Uy lực pháp thuật",than_thuc:"Thần thức",ngo_tinh:"Ngộ tính",khi_van:"Khí vận",than_phap:"Thân pháp",can_cot:"Cân cốt",dao_tam:"Đạo tâm",tho_nguyen:"Thọ nguyên",linh_thach:"Linh thạch",dan_duoc_he:"Hiệu lực đan dược"};
  const _HE_LBL={kim:"Kim",moc:"Mộc",thuy:"Thủy",hoa:"Hỏa",tho:"Thổ",loi:"Lôi",phong:"Phong",bang:"Băng",am:"Âm",quang:"Quang",hon_don:"Hỗn Độn"};
  const _fmtDacTinh=(p)=>{
    const loi=[],hai=[];
    const dt=Object.assign({},p?.dac_tinh||{},p?.modBonus||{});
    for(const [k,v] of Object.entries(dt)){
      if(v==null||v===false||k==="uy_luc_he"||k==="khang_he")continue;
      if(k==="duoc_khang"||k==="duoc_giu"){
        if(typeof v==="number")loi.push(`Mỗi lần dùng đan dược, linh dược giữ ×${v} dược lực`);
        continue;
      }
      if(typeof v==="number"){
        const lbl=_STAT_LBL[k]||k.replace(/_/g," ");
        const isPct=Math.abs(v)>0&&Math.abs(v)<=3&&/(tu_luyen|khi_huyet|phap_luc|ho_the|toc_do|bao_kich|sat_thuong|khang|uy_luc|hieu_luc)/.test(k);
        const txt=isPct?`${lbl} ${v>0?"+":""}${Math.round(v*100)}%`:`${lbl} ${v>0?"+":""}${v}`;
        (v<0?hai:loi).push(txt);
      }
    }
    if(p?.dac_tinh?.uy_luc_he&&typeof p.dac_tinh.uy_luc_he==="object"){
      for(const [hk,hv] of Object.entries(p.dac_tinh.uy_luc_he)){
        if(typeof hv==="number")loi.push(`Chiêu hệ ${_HE_LBL[hk]||hk} ${hv>0?"+":""}${Math.round(hv*100)}% uy lực`);
      }
    }
    if(p?.dac_tinh?.khang_he&&typeof p.dac_tinh.khang_he==="object"){
      for(const [hk,hv] of Object.entries(p.dac_tinh.khang_he)){
        if(typeof hv==="number")loi.push(`Kháng hệ ${_HE_LBL[hk]||hk} ${hv>0?"+":""}${Math.round(hv*100)}%`);
      }
    }
    if(p?.id==="the_chat.thien_dao_thanh_nhan_ngoai_than"){
      hai.push("Nghịch Thiên: Thủy & Kim mất sinh khắc về ×1; thuộc Đạo Lộ Nghịch Thiên (khóa tối thiểu độ khó Khắc Nghiệt).");
    }
    return {loi,hai};
  };

  const _renderTcWiki=()=>{
    _tglTc.textContent=_wState.tcOpen?"▼ Thu gọn":"▶ Mở rộng";
    if(!_wState.tcOpen){_tcBody.style.display="none";return;}
    _tcBody.style.display="block";
    const q=String(_search.value||"").trim().toLowerCase();
    const listAll=Array.isArray(_WIKI_PHYS)?_WIKI_PHYS:Object.values(_WIKI_PHYS||{});
    const groups=new Map();
    for(const tc of listAll){
      if(!tc||!tc.id)continue;
      const gk=String(tc.family||tc.baseId||tc.id);
      if(!groups.has(gk))groups.set(gk,[]);
      groups.get(gk).push(tc);
    }
    // Bổ sung đầy đủ 9 đuôi Ngoại Thần (Ngọc Tảo Tiền) vào nhóm ngoai_than
    if(Array.isArray(_WIKI_TM)&&_WIKI_TM.length){
      if(!groups.has("ngoai_than"))groups.set("ngoai_than",[]);
      const ntArr=groups.get("ngoai_than");
      for(const tm of _WIKI_TM){
        if(!ntArr.some(x=>x.id===tm.id))ntArr.push({id:tm.id,ten:tm.ten,stage:tm.tail,dac_tinh:tm.bonus,mo_ta:`Hóa hình ${tm.tail} Đuôi (hệ Hỏa).`,family:"ngoai_than"});
      }
    }
    // Sắp xếp theo tỉ lệ ra ở Bậc 1 (ti_le giảm dần giống ảnh 2)
    const sorted=[...groups.entries()].sort((a,b)=>{
      const ra=Number((a[1].find(x=>(x.stage||1)===1)||a[1][0])?.ti_le||0);
      const rb=Number((b[1].find(x=>(x.stage||1)===1)||b[1][0])?.ti_le||0);
      if(rb!==ra)return rb-ra;
      return String(a[1][0]?.ten||a[0]).localeCompare(String(b[1][0]?.ten||b[0]),"vi");
    });

    const frag=document.createDocumentFragment();
    let shown=0;

    const _EXCL_TC = new Set([
      "trường sinh thể","tử lôi thể","trượng lục kim thân như lai thể","trọng nhạc hậu thổ thể",
      "tiên thiên canh kim bất diệt thể","thiên hà nhược thủy thể","thanh phong thể","thanh mộc trường xuân thể",
      "thái thanh thần lôi thể","thái hư vô tướng phong thể","thái bạch sát phạt thể","nhược thủy thể",
      "nhất nguyên trọng thủy đạo thể","ngự phong linh thể","nguyên từ huyền hoàng đạo thể","la hán kim cương cốt thể",
      "kiến mộc bất tử thể","hồng mông thanh liên đạo thể","hỗn độn đô lôi thiên thể","hậu thổ thể",
      "cửu tiêu tử lôi thể","cửu châu chấn nhạc thể","cửu thiên cương phong thể","canh kim thể",
      "bồ tát lưu ly bảo thể","bạch đế canh kim thể"
    ]);
    for(const [gk, list] of sorted){
      const _s1Chk=String((list.find(x=>(x.stage||1)===1)||list[0])?.ten||"").trim().toLowerCase();
      if(_EXCL_TC.has(_s1Chk))continue;
      list.sort((a,b)=>Number(a.stage??1)-Number(b.stage??1));
      if(q){
        const hit=list.some(x=>`${x.ten||""} ${x.id||""} ${x.mo_ta||""} ${gk}`.toLowerCase().includes(q));
        if(!hit)continue;
      }
      shown++;
      const s1=list.find(x=>(x.stage||1)===1)||list[0];
      const rate=Number(s1?.ti_le||0);
      const det=document.createElement("details");
      det.style.cssText="margin-bottom:5px;padding:5px 8px;border:1px solid #d6c5b3;border-radius:6px;background:#fdf9f2;";
      if(q&&shown<=6)det.open=true;
      const sum=document.createElement("summary");
      sum.style.cssText="cursor:pointer;font-weight:700;font-size:12px;color:#5c2d16;";
      sum.textContent=`${s1?.ten||gk}${rate>0?` (trọng số ${rate})`:""} · ${list.length} bậc`;
      det.appendChild(sum);
      for(const tc of list){
        const row=document.createElement("div");
        row.style.cssText="margin-top:4px;padding:5px 7px;border-left:2px solid #b58d58;background:#fff;border-radius:3px;font-size:11px;text-align:left;";
        const stNum=Number(tc.stage??1);
        row.appendChild(s("strong","",`Bậc ${stNum}: ${tc.ten||tc.id}`));
        if(tc.mo_ta){const mt=s("div","nl-muted",String(tc.mo_ta));mt.style.cssText="font-size:11px;margin-top:1px;";row.appendChild(mt);}
        const {loi,hai}=_fmtDacTinh(tc);
        if(loi.length){
          const lb=document.createElement("div");lb.style.cssText="margin-top:2px;color:#14532d;font-size:11px;line-height:1.35;";
          lb.innerHTML=`<b>Lợi:</b> ${loi.join(" · ")}`;row.appendChild(lb);
        }
        if(hai.length){
          const hb=document.createElement("div");hb.style.cssText="margin-top:2px;color:#991b1b;font-size:11px;line-height:1.35;";
          hb.innerHTML=`<b>Hại:</b> ${hai.join(" · ")}`;row.appendChild(hb);
        }
        if(gk==="ngoai_than"&&stNum===1){
          const stages=[
            [1,"Luyện Khí – Trúc Cơ (Bậc 1–2)"],
            [3,"Kim Đan – Nguyên Anh (Bậc 3–4)"],
            [5,"Hóa Thần (Bậc 5)"],
            [7,"Nhân Tiên – Huyền Tiên (Bậc 6–11)"],
            [12,"Kim Tiên – Thiên Đạo Thánh Nhân (Bậc 12–17)"],
          ];
          const sBox=document.createElement("div");
          sBox.style.cssText="margin-top:5px;padding:6px 8px;border:1px solid #fca5a5;border-radius:6px;background:#fef2f2;font-size:10.5px;line-height:1.45;color:#450a0a;";
          sBox.innerHTML="<b>⚖️ Debuff & Buff Ngoại Thần theo 5 chặng cảnh giới:</b>";
          for(const [cgSample, label] of stages){
            const pr=_WIKI_NT_PROF(cgSample,1);
            const dn=pr.dn||{};
            const d=document.createElement("div");
            d.style.cssText="margin-top:4px;padding-top:3px;border-top:1px dashed #fca5a5;";
            const debuffs=[
              `Đột phá ${Math.round((dn.breakthrough||0)*100)}%`,
              `Tu luyện ×${dn.cultivationSpeed}`,
              `Địch HP ×${dn.enemyHealth} / Công ×${dn.enemyDamage}`,
              dn.craftSuccess?`Luyện chế ${Math.round(dn.craftSuccess*100)}%`:"",
              dn.daoHeartBreakthrough?`Đạo tâm đột phá ×${dn.daoHeartBreakthrough}`:"",
              dn.breakthroughAids?`Phụ trợ đột phá ×${dn.breakthroughAids}`:"",
              dn.drugUsesPerRealm?`Dùng đan/CG: ${dn.drugUsesPerRealm}`:"",
              `Thương thế ×${dn.injury}`,
              `Trốn ×${dn.escapeCost}`,
              `Thưởng ×${dn.reward}`,
              `Mua ×${dn.buyPrice} / Bán ×${dn.sellRate}`,
              pr.tamMaGainBonus?`Tâm ma +${Math.round(pr.tamMaGainBonus*100)}%`:"",
            ].filter(Boolean).join(" · ");
            const buffs=[
              `Công Đức +${Math.round((pr.congDucBonus||0)*100)}%`,
              pr.higherRealmDmgBonus?`ST lên địch cao CG +${Math.round(pr.higherRealmDmgBonus*100)}%`:"",
              pr.allDmgBonus?`Toàn ST +${Math.round(pr.allDmgBonus*100)}%`:"",
              pr.normalEnemyDmgReduce?`Giảm ST địch thường -${Math.round(pr.normalEnemyDmgReduce*100)}%`:"",
              pr.rareMatDropBonus?`Rơi NL hiếm +${Math.round(pr.rareMatDropBonus*100)}%`:"",
            ].filter(Boolean).join(" · ");
            d.innerHTML=`<div><b>${pr.name}</b> — ${label}</div><div style="color:#991b1b;">• <b>Debuff:</b> ${debuffs}</div><div style="color:#14532d;">• <b>Buff:</b> ${buffs}</div>`;
            sBox.appendChild(d);
          }
          const ft=document.createElement("div");
          ft.style.cssText="margin-top:4px;padding-top:3px;border-top:1px dashed #fca5a5;color:#14532d;";
          ft.innerHTML="• <b>Đủ 9 Đuôi:</b> Giảm 60% bào mòn thương thế + thêm <b>+25% Công Đức</b>.";
          sBox.appendChild(ft);
          row.appendChild(sBox);
        }
        det.appendChild(row);
      }
      frag.appendChild(det);
    }
    if(!shown)_tcBody.replaceChildren(s("div","nl-muted","Không tìm thấy thể chất khớp từ khóa."));
    else _tcBody.replaceChildren(s("div","nl-muted",`Hiển thị ${shown} dòng thể chất (Bậc 1 → các bậc sau, bấm từng dòng để mở/thu gọn).`),frag);
  };
  const _toggleTc=()=>{_wState.tcOpen=!_wState.tcOpen;_renderTcWiki();};
  _tglTc.onclick=ev=>{ev.stopPropagation();_toggleTc();};
  _tcHdr.onclick=_toggleTc;
  e.appendChild(_tcCard);
  _renderTcWiki();

  // Live Item Encyclopedia (collapsible + filterable!)
  const _itemCard=s("div","nl-card");_itemCard.style.marginTop="8px";
  const _iHdr=s("div","");_iHdr.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:8px;";
  _iHdr.appendChild(s("strong","","🗂️ Bách Khoa Vật Phẩm Mod (Lọc & Xem Đầy Đủ)"));
  const _tglItem=s("button","nl-btn",_wState.itemOpen?"▼ Ẩn mục này":"▶ Hiện vật phẩm");
  _tglItem.type="button";_tglItem.style.cssText="padding:2px 8px;font-size:11px;min-height:auto;";
  _iHdr.appendChild(_tglItem);
  _itemCard.appendChild(_iHdr);

  const _iFilter=s("div","");_iFilter.style.cssText="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;";
  const _selLoai=document.createElement("select");_selLoai.className="nl-select";
  [["all","Tất cả loại"],["phap_khi","Pháp khí"],["cong_phap","Công pháp"],["dan_duoc","Đan dược"],["linh_duoc","Linh dược"],["nguyen_lieu","Nguyên liệu"],["yeu_tai","Yêu tài"],["di_hoa","Dị hỏa"],["tran_ban","Trận bàn"]].forEach(([v,l])=>{const op=document.createElement("option");op.value=v;op.textContent=l;_selLoai.appendChild(op)});
  _selLoai.value=_wState.loai;
  const _selPham=document.createElement("select");_selPham.className="nl-select";
  [["all","Tất cả phẩm"],...([1,2,3,4,5,6,7,8].map(p=>[String(p),`Phẩm ${p}`]))].forEach(([v,l])=>{const op=document.createElement("option");op.value=v;op.textContent=l;_selPham.appendChild(op)});
  _selPham.value=_wState.pham;
  _iFilter.append(_selLoai,_selPham);
  const _iList=s("div","");_iList.style.cssText="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:6px;margin-top:8px;";
  _itemCard.append(_iFilter,_iList);
  e.appendChild(_itemCard);

  let _activeSec="all";
  const _drawGuide=()=>{
    _tglGuide.textContent=_wState.guideOpen?"▼ Thu gọn Wiki":"▶ Mở Wiki";
    _chips.style.display=_wState.guideOpen?"flex":"none";
    _body.style.display=_wState.guideOpen?"block":"none";
    if(!_wState.guideOpen)return;
    const _q=String(_search.value||"").trim().toLowerCase();
    _body.innerHTML="";
    let _shown=0;
    for(const sec of _wikiSections){
      if(_activeSec!=="all"&&_activeSec!==sec.id)continue;
      const _hitLines=_q?sec.lines.filter(ln=>ln.toLowerCase().includes(_q)||sec.title.toLowerCase().includes(_q)):sec.lines;
      if(_q&&!_hitLines.length)continue;
      _shown++;
      const _card=document.createElement("details");
      _card.className="nl-card";
      _card.style.cssText="padding:8px 10px;margin-bottom:6px;cursor:pointer;";
      if(_q||_activeSec!=="all")_card.open=true;
      const _sum=document.createElement("summary");
      _sum.style.cssText="font-weight:700;font-size:13px;color:#4a2511;outline:none;list-style:revert;";
      _sum.textContent=`${sec.icon} ${sec.title}`;
      const _ul=s("ul","");_ul.style.cssText="margin:6px 0 0 18px;padding:0;line-height:1.45;font-size:12px;cursor:auto;";
      for(const ln of _hitLines){const _li=document.createElement("li");_li.textContent=ln;_li.style.marginBottom="3px";_ul.appendChild(_li);}
      _card.append(_sum,_ul);_body.appendChild(_card);
    }
    if(!_shown)_body.appendChild(s("div","nl-card nl-muted","Không tìm thấy mục Wiki nào khớp từ khóa."));
  };

  const _openNativeItemCard=(iid,it,_p,_iu)=>{
    const prev=document.getElementById("td-codex-item-ov");
    if(prev)prev.remove();
    const ov=document.createElement("div");
    ov.id="td-codex-item-ov";
    ov.style.cssText="position:fixed;inset:0;z-index:2147483647;background:rgba(15,10,5,.58);backdrop-filter:blur(2px);display:flex;align-items:center;justify-content:center;padding:16px;";
    const onKey=ev=>{if(ev.key==="Escape"){close();}};
    const close=()=>{ov.remove();document.removeEventListener("keydown",onKey);};
    ov.onclick=ev=>{if(ev.target===ov)close();};
    document.addEventListener("keydown",onKey);
    const wrap=document.createElement("div");
    wrap.style.cssText="position:relative;max-width:min(92vw,380px);width:100%;max-height:82vh;overflow-y:auto;background:var(--giay,#f3ead6);border:1px solid var(--vien-muc,#6b5a45);border-radius:8px;box-shadow:0 12px 32px rgba(0,0,0,.42);color:var(--muc,#2a241d);padding:10px 12px;text-align:left;box-sizing:border-box;";
    const cl=document.createElement("button");
    cl.type="button";cl.textContent="✕";cl.setAttribute("aria-label","Đóng");
    cl.style.cssText="position:sticky;top:0;float:right;z-index:2;border:1px solid var(--vien-muc,#9a7444);background:var(--giay,#fffaf0);color:var(--chu-do,#5c2d16);border-radius:6px;padding:2px 8px;cursor:pointer;font-weight:700;line-height:1.2;margin:0 0 4px 6px;";
    cl.onclick=close;
    wrap.appendChild(cl);
    let nativeNode=null;
    try{const tt=h||globalThis.tuTien;const k=tt?.ui?.kit?.itemCard?.({id:iid});if(k instanceof Node)nativeNode=k;}catch{}
    if(nativeNode){
      const cardBox=document.createElement("div");
      cardBox.style.cssText="display:grid;gap:4px;white-space:normal;clear:right;";
      cardBox.appendChild(nativeNode);
      try{
        const run=c(h);const owned=(run?.nhanVat?.tuiDo||{})[iid]||0;
        const foot=document.createElement("div");
        foot.style.cssText="font-size:11px;color:var(--muc-nhat,#6b5842);border-top:1px dotted rgba(154,116,68,.35);padding-top:4px;margin-top:2px;";
        foot.textContent=`Đang có trong túi: ${owned} · ID: ${iid}`;
        cardBox.appendChild(foot);
      }catch{}
      wrap.appendChild(cardBox);
    }else{
      const top=document.createElement("div");top.style.cssText="display:flex;gap:10px;align-items:center;margin-bottom:8px;";
      const ic=document.createElement("div");ic.style.cssText="width:44px;height:44px;flex:0 0 44px;border-radius:8px;border:1px solid #c9b393;background:#fffaf0;display:flex;align-items:center;justify-content:center;overflow:hidden;";
      if(_iu){const im=document.createElement("img");im.src=_iu;im.style.cssText="width:100%;height:100%;object-fit:contain;";ic.appendChild(im);}else ic.textContent="📦";
      const tt=document.createElement("div");
      tt.innerHTML=`<div style="font-size:14px;font-weight:700;color:#6e2214;">${it?.ten||iid}</div><div style="font-size:11px;color:#6b5842;">${it?.loai||"khac"} · Phẩm ${_p}${it?.canh_gioi?` · CG ${it.canh_gioi}`:""}${it?.gia?` · Giá ${Number(it.gia).toLocaleString("vi-VN")} LT`:""}</div>`;
      top.append(ic,tt);wrap.appendChild(top);
      if(Array.isArray(it?.he)&&it.he.length){const hd=document.createElement("div");hd.style.cssText="margin-bottom:6px;font-size:11px;";hd.innerHTML=`<b>Hệ:</b> ${it.he.join(", ")}`;wrap.appendChild(hd);}
      if(it?.mo_ta){const md=document.createElement("div");md.style.cssText="margin-bottom:6px;line-height:1.45;background:#fff;padding:6px 8px;border-radius:6px;border:1px solid #e2d5bf;";md.textContent=String(it.mo_ta);wrap.appendChild(md);}
      const idd=document.createElement("div");idd.style.cssText="font-size:10px;color:#8c7a62;word-break:break-all;";idd.textContent=`ID: ${iid}`;wrap.appendChild(idd);
    }
    ov.appendChild(wrap);document.body.appendChild(ov);
  };
  const _drawItems=()=>{
    _tglItem.textContent=_wState.itemOpen?"▼ Ẩn mục này":"▶ Hiện vật phẩm";
    _iFilter.style.display=_wState.itemOpen?"flex":"none";
    _iList.style.display=_wState.itemOpen?"grid":"none";
    if(!_wState.itemOpen)return;
    _iList.innerHTML="";
    const _cmap=h?.content?.items;
    if(!_cmap||typeof _cmap.entries!=="function"){_iList.appendChild(s("div","nl-muted","Chưa sẵn sàng dữ liệu vật phẩm."));return;}
    const _q=String(_search.value||"").trim().toLowerCase();
    const _matches=[];
    for(const[iid,it]of _cmap.entries()){
      if(!it)continue;
      if(!String(iid).startsWith("item.thien_dao_thanh_nhan_")&&!["item.thai_hu_dan","item.duong_than_dan"].includes(iid))continue;
      if(_wState.loai!=="all"&&it.loai!==_wState.loai)continue;
      const _p=Number(it.pham_cap??it.pham??1);
      if(_wState.pham!=="all"&&String(_p)!==_wState.pham)continue;
      const _hay=`${it.ten||""} ${iid} ${it.mo_ta||""} ${it.loai||""}`.toLowerCase();
      if(_q&&!_hay.includes(_q))continue;
      _matches.push([iid,it,_p]);
    }
    _matches.sort((a,b)=>b[2]-a[2]||String(a[1].ten||"").localeCompare(String(b[1].ten||""),"vi"));
    if(!_matches.length){_iList.appendChild(s("div","nl-muted","Không có vật phẩm nào khớp bộ lọc."));return;}
    for(const[iid,it,_p]of _matches.slice(0,120)){
      const _c=s("div","");_c.style.cssText="display:flex;gap:8px;padding:6px;border-radius:6px;border:1px solid rgba(200,170,120,.35);background:rgba(0,0,0,.14);font-size:11px;align-items:flex-start;";
      let _iu="";try{_iu=h?.assets?.get?.("item",iid)||""}catch{}
      const _bx=s("div","");_bx.style.cssText="width:36px;height:36px;flex:0 0 36px;display:flex;align-items:center;justify-content:center;border-radius:6px;background:rgba(0,0,0,.22);overflow:hidden;";
      if(_iu){const _im=document.createElement("img");_im.src=_iu;_im.style.cssText="width:100%;height:100%;object-fit:contain;";_bx.append(_im)}else _bx.append(s("span","","📦"));
      const _inf=s("div","");_inf.style.cssText="min-width:0;flex:1;";
      _inf.appendChild(s("strong","",`${it.ten||iid} (P${_p})`));
      const _meta=s("div","nl-muted",`${it.loai||"khac"} · ${iid.replace("item.thien_dao_thanh_nhan_","")}`);
      _meta.style.fontSize="10px";
      _inf.appendChild(_meta);
      if(it.mo_ta){const _m=s("div","",String(it.mo_ta));_m.style.cssText="margin-top:2px;font-size:10px;line-height:1.35;opacity:.92;";_inf.appendChild(_m)}
      _c.style.cursor="pointer";
      _c.title="Bấm để xem đầy đủ thông tin vật phẩm";
      _c.onclick=()=>_openNativeItemCard(iid,it,_p,_iu);
      _c.append(_bx,_inf);_iList.appendChild(_c);
    }
  };

  const _mkChip=(id,lbl)=>{
    const b=s("button","nl-btn"+(_activeSec===id?"":" sec"),lbl);
    b.type="button";b.style.cssText="padding:3px 8px;font-size:11px;min-height:auto;";
    b.onclick=()=>{_activeSec=id;Array.from(_chips.children).forEach(c=>c.className="nl-btn sec");b.className="nl-btn";_drawGuide();};
    return b;
  };
  _chips.appendChild(_mkChip("all","Tất cả"));
  for(const sec of _wikiSections)_chips.appendChild(_mkChip(sec.id,`${sec.icon} ${sec.title.split(".")[1]?.trim().split(" ")[0]||sec.id}`));
  _tglGuide.onclick=()=>{_wState.guideOpen=!_wState.guideOpen;_drawGuide();};
  _tglItem.onclick=()=>{_wState.itemOpen=!_wState.itemOpen;_drawItems();};
  _selLoai.onchange=()=>{_wState.loai=_selLoai.value;_drawItems();};
  _selPham.onchange=()=>{_wState.pham=_selPham.value;_drawItems();};
  _search.oninput=()=>{_drawGuide();_renderTcWiki();_drawItems();};
  _drawGuide();_drawItems();
}if("items"===o){const o=Array.from(d.items?.values?.()||[]).filter((n=>n&&n.id)),h=new Map,i=(n,t)=>{n&&t&&(h.has(n)||h.set(n,new Set),h.get(n).add(t))};for(const n of d.enemies?.values?.()||[]){const t=n.ten||n.id,e="boss"===n.muc?`[Boss] ${t}`:`[Quái] ${t}`,o=[...Array.isArray(n.roi)?n.roi:[],...Array.isArray(n.roi_quy)?n.roi_quy:[]];for(const n of o){if(!n)continue;const t="string"==typeof n?n:n.vat||n.id||n.item||n.itemId;t&&i(t,e)}n.yeu_dan&&i(n.yeu_dan,e)}for(const n of r.NGOAI_THAN_BI_CANHS||[]){const t=`[Ngoại Thần Ải ${n.idx}] ${n.ten}`;n.guaranteeMat&&i(n.guaranteeMat,`${t} (100% Rớt)`),n.guaranteeKey&&i(n.guaranteeKey,`${t} (Chìa khóa Ải sau)`);for(const e of n.bossDropPool||[])e?.id&&i(e.id,`${t} (${Math.round(100*(e.rate||0))}%)`);n.eggId&&i(n.eggId,`${t} (Trứng 15%)`)}for(const t of n||[]){const n=`[Bí Cảnh Tiền Sử] ${t.ten}`;for(const e of t.rewards?.itemPool||[])i(e,n);for(const e of t.rewards?.vanillaPool||[])i(e,n);for(const e of t.stages||[])e.itemId&&i(e.itemId,`${n} (${e.ten})`)}for(const n of t||[])for(const t of n.signatureItems||[])t?.id&&i(t.id,`[Đạo Tràng] ${n.ten} (${Number(t.reqRep||3e4).toLocaleString()} Cống hiến)`);for(const n of r.NGOAI_THAN_CRAFT_RECIPES||[])n?.targetId&&i(n.targetId,"[Luyện Bảo Đài Ngoại Thần] Chế tạo");for(const n of r.FORGE_RECIPES||[])n?.targetId&&i(n.targetId,"[Lò Rèn] Chế tạo");for(const n of r.CONG_DUC_SHOP||[])n?.itemId&&i(n.itemId,`[Công Đức Kim Bảng] ${n.cost} Công Đức`);for(const n of d.congThuc?.values?.()||[]){const t=n.ket_qua||n.san_pham||n.item;t&&i(t,`[Luyện Chế] ${n.ten||n.id}`)}const a={cong_phap:"Công pháp",phap_khi:"Pháp khí",dan_duoc:"Đan dược",linh_duoc:"Linh dược",yeu_tai:"Yêu tài",nguyen_lieu:"Nguyên liệu",lenh_bai:"Lệnh bài",tran_ban:"Trận bàn",trung_thu:"Trứng thú",khac:"Khác"},c={hoa:"Hỏa",thuy:"Thủy",moc:"Mộc",kim:"Kim",tho:"Thổ",bang:"Băng",phong:"Phong",loi:"Lôi",am:"Âm",toi:"Ám",doc:"Độc"},u=s("div","nl-card accent");u.appendChild(s("strong","",`🔍 Tra Cứu Vật Phẩm & Nơi Rớt (${o.length} vật phẩm)`));const l=s("div","nl-muted","Tìm kiếm theo tên, lọc theo Phẩm, Hệ, Loại để xem thông tin và nơi rớt / cách kiếm trong game.");l.style.marginTop="3px",u.appendChild(l),e.appendChild(u);const g=s("div","nl-card"),p=s("div","nl-row");p.style.cssText="gap:6px;margin-bottom:6px;flex-wrap:wrap;";const m=document.createElement("input");m.type="text",m.placeholder="Nhập tên vật phẩm hoặc mã ID...",m.style.cssText="flex:1;min-width:160px;padding:5px 8px;border:1px solid #b99b6b;border-radius:4px;background:#fffbf2;";const _=document.createElement("select");_.style.cssText="padding:5px 6px;border:1px solid #b99b6b;border-radius:4px;background:#fffbf2;";for(const[n,t]of[["all","Tất cả nguồn"],["mod","Chỉ đồ Mod"],["vanilla","Chỉ đồ Gốc"]]){const e=document.createElement("option");e.value=n,e.textContent=t,_.appendChild(e)}p.append(m,_);const T=s("div","nl-row");T.style.cssText="gap:6px;margin-bottom:8px;flex-wrap:wrap;";const f=document.createElement("select");f.style.cssText="padding:4px 6px;border:1px solid #b99b6b;border-radius:4px;background:#fffbf2;",f.appendChild(Object.assign(document.createElement("option"),{value:"all",textContent:"Tất cả Phẩm"}));for(let n=1;n<=8;n++)f.appendChild(Object.assign(document.createElement("option"),{value:String(n),textContent:`Phẩm ${n}`}));const y=document.createElement("select");y.style.cssText="padding:4px 6px;border:1px solid #b99b6b;border-radius:4px;background:#fffbf2;",y.appendChild(Object.assign(document.createElement("option"),{value:"all",textContent:"Tất cả Hệ"}));for(const[n,t]of Object.entries(c))y.appendChild(Object.assign(document.createElement("option"),{value:n,textContent:`Hệ ${t}`}));const b=document.createElement("select");b.style.cssText="padding:4px 6px;border:1px solid #b99b6b;border-radius:4px;background:#fffbf2;",b.appendChild(Object.assign(document.createElement("option"),{value:"all",textContent:"Tất cả Loại"}));const C=new Set(o.map((n=>n.loai)).filter(Boolean));for(const n of C)b.appendChild(Object.assign(document.createElement("option"),{value:n,textContent:a[n]||n}));T.append(f,y,b);const x=s("div","nl-muted","");x.style.marginBottom="6px";const v=document.createElement("div");v.style.cssText="max-height:360px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;";const P=()=>{const n=(m.value||"").trim().toLowerCase(),t=_.value,e=f.value,i=y.value,r=b.value;v.replaceChildren();const u=o.filter((o=>{const h=String(o.id).includes("thien_dao_thanh_nhan");if("mod"===t&&!h)return!1;if("vanilla"===t&&h)return!1;if("all"!==e&&Number(o.pham_cap||o.bac||1)!==Number(e))return!1;if("all"!==r&&String(o.loai||"")!==r)return!1;if("all"!==i){if(!(Array.isArray(o.he)?o.he:o.he?[o.he]:[]).includes(i))return!1}if(n){if(!`${o.ten||""} ${o.id||""} ${o.mo_ta||""}`.toLowerCase().includes(n))return!1}return!0}));u.sort(((n,t)=>Number(t.pham_cap||1)-Number(n.pham_cap||1)||String(n.ten||"").localeCompare(String(t.ten||"")))),x.textContent=`Tìm thấy ${u.length} vật phẩm${u.length>80?" (hiển thị 80 kết quả đầu, hãy lọc thêm để thu gọn)":""}.`;for(const n of u.slice(0,36)){const t=document.createElement("div");t.style.cssText="padding:7px 9px;border-radius:6px;border:1px solid rgba(185,155,107,0.45);background:#faf6ee;font-size:12px;";const e=String(n.id).includes("thien_dao_thanh_nhan"),o=Number(n.pham_cap||n.bac||1),i=a[n.loai]||n.loai||"Khác",s=Array.isArray(n.he)?n.he:n.he?[n.he]:[],r=s.length?` · Hệ: ${s.map((n=>c[n]||n)).join(", ")}`:"",u=document.createElement("div");if(u.innerHTML=`<strong>${e?"[Mod]":"[Gốc]"} ${n.ten||n.id}</strong> <span style="color:#7a5a38;">· Phẩm ${o} · ${i}${r}</span>`,t.appendChild(u),n.mo_ta){const e=document.createElement("div");e.style.cssText="color:#5c4a38;font-size:11.5px;margin-top:2px;",e.textContent=n.mo_ta,t.appendChild(e)}const d=Array.from(h.get(n.id)||[]),l=document.createElement("div");l.style.cssText="margin-top:4px;font-size:11.5px;color:#14532d;",d.length?l.innerHTML=`<b>📍 Nơi rớt / Cách kiếm:</b> ${d.slice(0,8).join(" · ")}${d.length>8?` (+${d.length-8} nguồn khác)`:""}`:(l.style.color="#6b7280",l.textContent="📍 Nguồn: Sự kiện ngẫu nhiên / Cửa hàng / Tông môn hoặc phần thưởng hệ thống."),t.appendChild(l),t.style.cursor="pointer",t.title="Bấm để xem thẻ vật phẩm chi tiết",t.onclick=()=>{let _u="";try{_u=globalThis.tuTien?.assets?.get?.("item",n.id)||""}catch{}const _prev=document.getElementById("td-codex-item-ov");if(_prev)_prev.remove();const _ov=document.createElement("div");_ov.id="td-codex-item-ov";_ov.style.cssText="position:fixed;inset:0;z-index:2147483647;background:rgba(15,10,5,.58);backdrop-filter:blur(2px);display:flex;align-items:center;justify-content:center;padding:16px;";const _close=()=>_ov.remove();_ov.onclick=ev=>{if(ev.target===_ov)_close();};const _w=document.createElement("div");_w.style.cssText="position:relative;max-width:min(92vw,380px);width:100%;max-height:82vh;overflow-y:auto;background:var(--giay,#f3ead6);border:1px solid var(--vien-muc,#6b5a45);border-radius:8px;box-shadow:0 12px 32px rgba(0,0,0,.42);color:var(--muc,#2a241d);padding:10px 12px;text-align:left;box-sizing:border-box;";const _cl=document.createElement("button");_cl.type="button";_cl.textContent="✕";_cl.style.cssText="position:sticky;top:0;float:right;z-index:2;border:1px solid var(--vien-muc,#9a7444);background:var(--giay,#fffaf0);color:var(--chu-do,#5c2d16);border-radius:6px;padding:2px 8px;cursor:pointer;font-weight:700;line-height:1.2;margin:0 0 4px 6px;";_cl.onclick=_close;_w.appendChild(_cl);let _kn=null;try{_kn=globalThis.tuTien?.ui?.kit?.itemCard?.({id:n.id});}catch{}if(_kn instanceof Node){_w.appendChild(_kn);}else{const _fb=document.createElement("div");_fb.textContent=(n.ten||n.id)+(n.mo_ta?" — "+n.mo_ta:"");_w.appendChild(_fb);}_ov.appendChild(_w);document.body.appendChild(_ov);},v.appendChild(t)}u.length||v.appendChild(s("div","nl-muted","Không tìm thấy vật phẩm phù hợp bộ lọc."))};return m.oninput=P,_.onchange=P,f.onchange=P,y.onchange=P,b.onchange=P,g.append(p,T,x,v),e.appendChild(g),void P()}if("achievements"===o){const n=Array.from(d.thanhTuu?.values?.()||[]),t=new Set(a(h)?.meta?.thanhTuu||[]),o=Object.keys(l.achievements||{}).length,i=s("div","nl-card accent");i.appendChild(s("strong","",`🏆 Bảng Thành Tựu (Mod: ${o}/${MOD_ACHIEVEMENTS.length} · Game gốc: ${t.size}/${n.length})`)),e.appendChild(i);const c=s("div","nl-card");c.appendChild(s("strong","","Thành Tựu Thiên Đạo Thánh Nhân (Mod)"));for(const n of MOD_ACHIEVEMENTS){const t=Boolean(l.achievements?.[n.id]),e=s("div","nl-row");e.style.cssText=`justify-content:space-between;padding:5px 8px;margin-top:4px;border-radius:4px;border:1px solid ${t?"#16a34a":"#d6c3a5"};background:${t?"#f0fdf4":"#faf6ee"};`;const o=document.createElement("div");o.innerHTML=`<strong>${t?"✅":"⬜"} ${n.ten}</strong><div style="font-size:11px;color:#5c4a38;">${n.mo_ta}</div>`,e.appendChild(o),c.appendChild(e)}if(e.appendChild(c),n.length){const o=s("div","nl-card");o.appendChild(s("strong","",`Thành Tựu Game Gốc (${t.size}/${n.length})`));const h=document.createElement("div");h.style.cssText="max-height:220px;overflow-y:auto;margin-top:6px;display:flex;flex-direction:column;gap:4px;";for(const e of n){const n=t.has(e.id),o=s("div","",`${n?"✅":"⬜"} ${e.ten||e.id}${e.mo_ta?` — ${e.mo_ta}`:""}`);o.style.cssText=`font-size:12px;padding:4px 6px;border-radius:4px;background:${n?"#f0fdf4":"#f7f2e7"};`,h.appendChild(o)}o.appendChild(h),e.appendChild(o)}return}const g=Array.from(d.items?.values?.()||[]),p=Array.from(d.enemies?.values?.()||[]),m=Array.from(d.theChat?.values?.()||[]),_=g.filter((n=>l.items?.[n.id])).length,T=p.filter((n=>l.enemies?.[n.id])).length,f=m.filter((n=>l.theChat?.[n.id])).length,y=s("div","nl-card accent");y.appendChild(s("strong","","📖 Đồ Giám Vạn Vật (Game Gốc + Mod)"));const b=s("div","",`Vật phẩm: ${_}/${g.length} · Yêu thú & Boss: ${T}/${p.length} · Thể chất: ${f}/${m.length}`);b.style.cssText="font-size:12px;margin-top:4px;",y.appendChild(b),e.appendChild(y);const C=s("div","nl-card"),x=s("div","nl-row");x.style.cssText="gap:6px;margin-bottom:8px;flex-wrap:wrap;";const v=document.createElement("select");v.style.cssText="padding:4px 6px;border:1px solid #b99b6b;border-radius:4px;background:#fffbf2;";for(const[n,t]of[["items",`Vật phẩm (${g.length})`],["enemies",`Yêu thú & Boss (${p.length})`],["theChat",`Thể chất (${m.length})`]]){const e=document.createElement("option");e.value=n,e.textContent=t,v.appendChild(e)}const P=document.createElement("input");P.type="text",P.placeholder="Tìm kiếm trong Đồ Giám...",P.style.cssText="flex:1;min-width:140px;padding:4px 8px;border:1px solid #b99b6b;border-radius:4px;background:#fffbf2;";const N=document.createElement("div");N.style.cssText="max-height:310px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;";const k=()=>{const n=v.value,t=(P.value||"").trim().toLowerCase();N.replaceChildren();const e="items"===n?g:"enemies"===n?p:m,o=l[n]||{},h=e.filter((n=>!(!n||!n.id)&&(!t||(String(n.ten||"").toLowerCase().includes(t)||String(n.id).toLowerCase().includes(t)))));for(const n of h.slice(0,36)){const t=Boolean(o[n.id]),e=n.id.includes("thien_dao_thanh_nhan")?"[Mod]":"[Gốc]",h=s("div","",`${t?"✅":"⬜"} ${e} ${n.ten||n.id}${n.pham_cap?` (P${n.pham_cap})`:""}`);h.style.cssText=`font-size:12px;padding:4px 6px;border-radius:4px;border:1px solid rgba(185,155,107,0.3);background:${t?"#f0fdf4":"#faf6ee"};`,N.appendChild(h)}h.length>100&&N.appendChild(s("div","nl-muted",`Hiển thị 100/${h.length} mục. Nhập từ khóa để lọc chính xác hơn.`))};v.onchange=k,P.oninput=k,x.append(v,P),C.append(x,N),e.appendChild(C),k()}