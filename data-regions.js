  // ---------------- VIETNAM: ALL 63 OLD PROVINCES/MUNICIPALITIES ----------------
  const VIETNAM_GROUPS = [
    { title: 'Đồng bằng sông Hồng (10)', items: [
      { id: 'vn_hn', name: 'Hà Nội' }, { id: 'vn_hp', name: 'Hải Phòng' }, { id: 'vn_bn', name: 'Bắc Ninh' },
      { id: 'vn_hnam', name: 'Hà Nam' }, { id: 'vn_hd', name: 'Hải Dương' }, { id: 'vn_hy', name: 'Hưng Yên' },
      { id: 'vn_nd', name: 'Nam Định' }, { id: 'vn_nb', name: 'Ninh Bình' }, { id: 'vn_tb', name: 'Thái Bình' }, { id: 'vn_vp', name: 'Vĩnh Phúc' }
    ]},
    { title: 'Trung du & Miền núi phía Bắc (15)', items: [
      { id: 'vn_hg', name: 'Hà Giang' }, { id: 'vn_cb', name: 'Cao Bằng' }, { id: 'vn_bk', name: 'Bắc Kạn' },
      { id: 'vn_tq', name: 'Tuyên Quang' }, { id: 'vn_lc', name: 'Lào Cai' }, { id: 'vn_yb', name: 'Yên Bái' },
      { id: 'vn_tn', name: 'Thái Nguyên' }, { id: 'vn_pt', name: 'Phú Thọ' }, { id: 'vn_bg', name: 'Bắc Giang' },
      { id: 'vn_qn', name: 'Quảng Ninh' }, { id: 'vn_ls', name: 'Lạng Sơn' }, { id: 'vn_db', name: 'Điện Biên' },
      { id: 'vn_lch', name: 'Lai Châu' }, { id: 'vn_sl', name: 'Sơn La' }, { id: 'vn_hb', name: 'Hòa Bình' }
    ]},
    { title: 'Bắc Trung Bộ (6)', items: [
      { id: 'vn_th', name: 'Thanh Hóa' }, { id: 'vn_na', name: 'Nghệ An' }, { id: 'vn_ht', name: 'Hà Tĩnh' },
      { id: 'vn_qb', name: 'Quảng Bình' }, { id: 'vn_qt', name: 'Quảng Trị' }, { id: 'vn_tth', name: 'Thừa Thiên Huế' }
    ]},
    { title: 'Duyên hải Nam Trung Bộ (8)', items: [
      { id: 'vn_dn', name: 'Đà Nẵng' }, { id: 'vn_qnam', name: 'Quảng Nam' }, { id: 'vn_qng', name: 'Quảng Ngãi' },
      { id: 'vn_bd', name: 'Bình Định' }, { id: 'vn_py', name: 'Phú Yên' }, { id: 'vn_kh', name: 'Khánh Hòa' },
      { id: 'vn_nt', name: 'Ninh Thuận' }, { id: 'vn_bt', name: 'Bình Thuận' }
    ]},
    { title: 'Tây Nguyên (5)', items: [
      { id: 'vn_kt', name: 'Kon Tum' }, { id: 'vn_gl', name: 'Gia Lai' }, { id: 'vn_dl', name: 'Đắk Lắk' },
      { id: 'vn_dno', name: 'Đắk Nông' }, { id: 'vn_ld', name: 'Lâm Đồng' }
    ]},
    { title: 'Đông Nam Bộ (6)', items: [
      { id: 'vn_hcm', name: 'TP. Hồ Chí Minh' }, { id: 'vn_bp', name: 'Bình Phước' }, { id: 'vn_bdu', name: 'Bình Dương' },
      { id: 'vn_dni', name: 'Đồng Nai' }, { id: 'vn_tni', name: 'Tây Ninh' }, { id: 'vn_brvt', name: 'Bà Rịa – Vũng Tàu' }
    ]},
    { title: 'Đồng bằng sông Cửu Long (13)', items: [
      { id: 'vn_la', name: 'Long An' }, { id: 'vn_tg', name: 'Tiền Giang' }, { id: 'vn_btr', name: 'Bến Tre' },
      { id: 'vn_tv', name: 'Trà Vinh' }, { id: 'vn_vl', name: 'Vĩnh Long' }, { id: 'vn_dt', name: 'Đồng Tháp' },
      { id: 'vn_ag', name: 'An Giang' }, { id: 'vn_kg', name: 'Kiên Giang' }, { id: 'vn_ct', name: 'Cần Thơ' },
      { id: 'vn_hg2', name: 'Hậu Giang' }, { id: 'vn_st', name: 'Sóc Trăng' }, { id: 'vn_bl', name: 'Bạc Liêu' }, { id: 'vn_cm', name: 'Cà Mau' }
    ]}
  ];

  // ---------------- CHINA: ALL 34 DIVISIONS ----------------
  const CHINA_GROUPS = [
    { title: 'Vân Nam & Tây Nam', items: [
      { id: 'yn', name: 'Vân Nam', sub: '云南 · Yúnnán' }, { id: 'sc', name: 'Tứ Xuyên', sub: '四川 · Sìchuān' },
      { id: 'cq', name: 'Trùng Khánh', sub: '重庆 · Chóngqìng' }, { id: 'gz', name: 'Quý Châu', sub: '贵州 · Guìzhōu' }, { id: 'xz', name: 'Tây Tạng', sub: '西藏 · Xīzàng' }
    ]},
    { title: 'Giang Nam & Đông', items: [
      { id: 'sh', name: 'Thượng Hải', sub: '上海 · Shànghǎi' }, { id: 'zj', name: 'Chiết Giang', sub: '浙江 · Zhèjiāng' },
      { id: 'js', name: 'Giang Tô', sub: '江苏 · Jiāngsū' }, { id: 'ah', name: 'An Huy', sub: '安徽 · Ānhuī' },
      { id: 'fj', name: 'Phúc Kiến', sub: '福建 · Fújiàn' }, { id: 'jx', name: 'Giang Tây', sub: '江西 · Jiāngxī' }, { id: 'sd', name: 'Sơn Đông', sub: '山东 · Shāndōng' }
    ]},
    { title: 'Bắc & Đông Bắc', items: [
      { id: 'bj', name: 'Bắc Kinh', sub: '北京 · Běijīng' }, { id: 'tj', name: 'Thiên Tân', sub: '天津 · Tiānjīn' },
      { id: 'he', name: 'Hà Bắc', sub: '河北 · Héběi' }, { id: 'sx', name: 'Sơn Tây', sub: '山西 · Shānxī' },
      { id: 'nm', name: 'Nội Mông', sub: '内蒙古 · Nèi Měnggǔ' }, { id: 'ln', name: 'Liêu Ninh', sub: '辽宁 · Liáoníng' },
      { id: 'jl', name: 'Cát Lâm', sub: '吉林 · Jílín' }, { id: 'hl', name: 'Hắc Long Giang', sub: '黑龙江 · Hēilóngjiāng' }
    ]},
    { title: 'Tây Bắc & Con đường tơ lụa', items: [
      { id: 'sn', name: 'Thiểm Tây', sub: '陕西 · Shǎnxī' }, { id: 'gs', name: 'Cam Túc', sub: '甘肃 · Gānsù' },
      { id: 'qh', name: 'Thanh Hải', sub: '青海 · Qīnghǎi' }, { id: 'nx', name: 'Ninh Hạ', sub: '宁夏 · Níngxià' },
      { id: 'xj', name: 'Tân Cương', sub: '新疆 · Xīnjiāng' }, { id: 'ha', name: 'Hà Nam', sub: '河南 · Hénán' }
    ]},
    { title: 'Nam & Quảng Đông–Hải Nam', items: [
      { id: 'gd', name: 'Quảng Đông', sub: '广东 · Guǎngdōng' }, { id: 'gx', name: 'Quảng Tây', sub: '广西 · Guǎngxī' },
      { id: 'hi', name: 'Hải Nam', sub: '海南 · Hǎinán' }, { id: 'hn', name: 'Hồ Nam', sub: '湖南 · Húnán' }, { id: 'hb', name: 'Hồ Bắc', sub: '湖北 · Húběi' }
    ]},
    { title: 'Đài Loan / Hong Kong / Macau (Tách biệt)', items: [
      { id: 'tw', name: 'Đài Loan', sub: '台湾 · Táiwān' }, { id: 'hk', name: 'Hong Kong', sub: '香港 · Xiānggǎng' }, { id: 'mo', name: 'Macau', sub: '澳门 · Àomén' }
    ]}
  ];

  // ---------------- FEATURED COUNTRIES ----------------
  const FEATURED_COUNTRIES = [
    { id: '704', code: 'VN', name: 'Việt Nam', en: 'Vietnam', flag: '🇻🇳', cont: 'asia', lang: 'vi', visaType: 'free', chk: 'vn', groups: VIETNAM_GROUPS },
    { id: '156', code: 'CN', name: 'Trung Quốc', en: 'China', flag: '🇨🇳', cont: 'asia', lang: 'zh', visaType: 'visa', chk: 'cn', groups: CHINA_GROUPS },
    { id: '392', code: 'JP', name: 'Nhật Bản', en: 'Japan', flag: '🇯🇵', cont: 'asia', lang: 'ja', visaType: 'visa', chk: 'jp', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'jp_tyo', name: 'Tokyo & Kanto' }, { id: 'jp_osa', name: 'Osaka – Kyoto – Nara' }, { id: 'jp_hok', name: 'Hokkaido' },
      { id: 'jp_fuk', name: 'Kyushu' }, { id: 'jp_ngo', name: 'Nagoya & Takayama' }, { id: 'jp_oki', name: 'Okinawa' }
    ]}]},
    { id: '410', code: 'KR', name: 'Hàn Quốc', en: 'South Korea', flag: '🇰🇷', cont: 'asia', lang: 'ko', visaType: 'visa', chk: 'kr', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'kr_sel', name: 'Seoul & Gyeonggi' }, { id: 'kr_pus', name: 'Busan' }, { id: 'kr_cju', name: 'Đảo Jeju' },
      { id: 'kr_gye', name: 'Gyeongju' }, { id: 'kr_gan', name: 'Gangwon-do' }
    ]}]},
    { id: '764', code: 'TH', name: 'Thái Lan', en: 'Thailand', flag: '🇹🇭', cont: 'asia', lang: 'th', visaType: 'free', chk: 'th', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'th_bkk', name: 'Bangkok & Ayutthaya' }, { id: 'th_cnx', name: 'Chiang Mai & Chiang Rai' },
      { id: 'th_hkt', name: 'Phuket – Krabi – Phi Phi' }, { id: 'th_pty', name: 'Pattaya & Koh Larn' }, { id: 'th_usm', name: 'Koh Samui' }
    ]}]},
    { id: 'pin_SG', code: 'SG', name: 'Singapore', en: 'Singapore', flag: '🇸🇬', cont: 'asia', lang: 'en', pin: [103.82, 1.35], visaType: 'free', chk: 'sg', groups: [{ title: 'Khu vực', items: [
      { id: 'sg_mb', name: 'Marina Bay' }, { id: 'sg_sen', name: 'Sentosa' }, { id: 'sg_orc', name: 'Orchard & Chinatown' }, { id: 'sg_jwl', name: 'Changi & Jewel' }
    ]}]},
    { id: '458', code: 'MY', name: 'Malaysia', en: 'Malaysia', flag: '🇲🇾', cont: 'asia', lang: 'ms', visaType: 'free', chk: 'my', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'my_kul', name: 'Kuala Lumpur' }, { id: 'my_pen', name: 'Penang' }, { id: 'my_mlk', name: 'Melaka' }, { id: 'my_lgk', name: 'Langkawi' }, { id: 'my_sb', name: 'Sabah' }
    ]}]},
    { id: '360', code: 'ID', name: 'Indonesia', en: 'Indonesia', flag: '🇮🇩', cont: 'asia', lang: 'id', visaType: 'free', chk: 'id', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'id_bali', name: 'Bali & Nusa Penida' }, { id: 'id_jkt', name: 'Jakarta' }, { id: 'id_yog', name: 'Yogyakarta' }, { id: 'id_lbk', name: 'Lombok & Gili' }, { id: 'id_lab', name: 'Komodo' }
    ]}]},
    { id: '116', code: 'KH', name: 'Campuchia', en: 'Cambodia', flag: '🇰🇭', cont: 'asia', lang: 'km', visaType: 'free', chk: 'kh', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'kh_rep', name: 'Siem Reap (Angkor)' }, { id: 'kh_pnh', name: 'Phnom Penh' }, { id: 'kh_shv', name: 'Sihanoukville & Koh Rong' }, { id: 'kh_kpt', name: 'Kampot & Kep' }
    ]}]},
    { id: '418', code: 'LA', name: 'Lào', en: 'Laos', flag: '🇱🇦', cont: 'asia', lang: 'lo', visaType: 'free', chk: 'la', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'la_vte', name: 'Vientiane' }, { id: 'la_lpq', name: 'Luang Prabang' }, { id: 'la_vvg', name: 'Vang Vieng' }, { id: 'la_pkz', name: 'Pakse' }
    ]}]},
    { id: '158', code: 'TW', name: 'Đài Loan', en: 'Taiwan', flag: '🇹🇼', cont: 'asia', lang: 'zh', visaType: 'visa', chk: 'tw', groups: [{ title: 'Khu vực tách biệt', items: [
      { id: 'tw_tpe', name: 'Đài Bắc & Tân Bắc' }, { id: 'tw_txg', name: 'Đài Trung & Nam Đầu' }, { id: 'tw_tnn', name: 'Đài Nam' },
      { id: 'tw_khh', name: 'Cao Hùng' }, { id: 'tw_hun', name: 'Hoa Liên & Đài Đông' }, { id: 'tw_al', name: 'A Lý Sơn' }
    ]}]},
    { id: 'pin_HK', code: 'HK', name: 'Hong Kong', en: 'Hong Kong', flag: '🇭🇰', cont: 'asia', lang: 'zh', pin: [114.11, 22.38], visaType: 'visa', chk: 'hk_mo', groups: [{ title: 'Khu vực tách biệt', items: [
      { id: 'hk_isl', name: 'Đảo Hong Kong' }, { id: 'hk_kln', name: 'Cửu Long (Kowloon)' }, { id: 'hk_lan', name: 'Lantau & Disneyland' }, { id: 'hk_nt', name: 'Tân Giới' }
    ]}]},
    { id: 'pin_MO', code: 'MO', name: 'Macau', en: 'Macau', flag: '🇲🇴', cont: 'asia', lang: 'zh', pin: [113.54, 22.20], visaType: 'visa', chk: 'hk_mo', groups: [{ title: 'Khu vực tách biệt', items: [
      { id: 'mo_pen', name: 'Bán đảo Macau' }, { id: 'mo_tai', name: 'Taipa' }, { id: 'mo_cot', name: 'Cotai' }, { id: 'mo_col', name: 'Coloane' }
    ]}]},
    { id: '250', code: 'FR', name: 'Pháp', en: 'France', flag: '🇫🇷', cont: 'europe', lang: 'fr', visaType: 'visa', chk: 'schengen', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'fr_par', name: 'Paris & Versailles' }, { id: 'fr_nic', name: 'Nice & Côte d’Azur' }, { id: 'fr_pro', name: 'Provence' }, { id: 'fr_lyo', name: 'Lyon & Annecy' }, { id: 'fr_als', name: 'Strasbourg & Colmar' }
    ]}]},
    { id: '380', code: 'IT', name: 'Ý', en: 'Italy', flag: '🇮🇹', cont: 'europe', lang: 'it', visaType: 'visa', chk: 'schengen', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'it_rom', name: 'Rome & Vatican' }, { id: 'it_vce', name: 'Venice' }, { id: 'it_flr', name: 'Florence & Tuscany' }, { id: 'it_mil', name: 'Milan & Como' }, { id: 'it_ama', name: 'Amalfi' }, { id: 'it_dol', name: 'Dolomites' }
    ]}]},
    { id: '756', code: 'CH', name: 'Thụy Sĩ', en: 'Switzerland', flag: '🇨🇭', cont: 'europe', lang: 'de', visaType: 'visa', chk: 'schengen', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'ch_zrh', name: 'Zurich' }, { id: 'ch_luz', name: 'Lucerne' }, { id: 'ch_int', name: 'Interlaken' }, { id: 'ch_zer', name: 'Zermatt' }, { id: 'ch_gva', name: 'Geneva' }
    ]}]},
    { id: '276', code: 'DE', name: 'Đức', en: 'Germany', flag: '🇩🇪', cont: 'europe', lang: 'de', visaType: 'visa', chk: 'schengen', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'de_ber', name: 'Berlin' }, { id: 'de_muc', name: 'Munich' }, { id: 'de_fra', name: 'Frankfurt' }, { id: 'de_ham', name: 'Hamburg' }, { id: 'de_cgn', name: 'Cologne' }
    ]}]},
    { id: '826', code: 'GB', name: 'Anh', en: 'United Kingdom', flag: '🇬🇧', cont: 'europe', lang: 'en', visaType: 'visa', chk: 'gb', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'gb_lon', name: 'London' }, { id: 'gb_edi', name: 'Edinburgh' }, { id: 'gb_man', name: 'Manchester' }, { id: 'gb_oxf', name: 'Oxford & Bath' }
    ]}]},
    { id: '724', code: 'ES', name: 'Tây Ban Nha', en: 'Spain', flag: '🇪🇸', cont: 'europe', lang: 'es', visaType: 'visa', chk: 'schengen', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'es_mad', name: 'Madrid' }, { id: 'es_bcn', name: 'Barcelona' }, { id: 'es_svq', name: 'Seville & Granada' }, { id: 'es_vlc', name: 'Valencia' }
    ]}]},
    { id: '643', code: 'RU', name: 'Nga', en: 'Russia', flag: '🇷🇺', cont: 'europe', lang: 'ru', visaType: 'visa', chk: 'ru', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'ru_mow', name: 'Moscow' }, { id: 'ru_led', name: 'Saint Petersburg' }, { id: 'ru_ik', name: 'Hồ Baikal' }, { id: 'ru_mur', name: 'Murmansk' }
    ]}]},
    { id: '036', code: 'AU', name: 'Úc', en: 'Australia', flag: '🇦🇺', cont: 'oceania', lang: 'en', visaType: 'visa', chk: 'au', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'au_syd', name: 'Sydney' }, { id: 'au_mel', name: 'Melbourne' }, { id: 'au_bne', name: 'Brisbane & Gold Coast' }, { id: 'au_per', name: 'Perth' }, { id: 'au_tas', name: 'Tasmania' }
    ]}]},
    { id: '840', code: 'US', name: 'Mỹ', en: 'United States', flag: '🇺🇸', cont: 'americas', lang: 'en', visaType: 'visa', chk: 'us', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'us_nyc', name: 'New York & Bờ Đông' }, { id: 'us_ca', name: 'California' }, { id: 'us_lv', name: 'Las Vegas' }, { id: 'us_sea', name: 'Seattle' }, { id: 'us_hi', name: 'Hawaii' }
    ]}]},
    { id: '124', code: 'CA', name: 'Canada', en: 'Canada', flag: '🇨🇦', cont: 'americas', lang: 'en', visaType: 'visa', chk: 'ca', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'ca_yvr', name: 'Vancouver' }, { id: 'ca_ban', name: 'Banff & Jasper' }, { id: 'ca_yyz', name: 'Toronto & Niagara' }, { id: 'ca_yul', name: 'Montreal & Quebec' }
    ]}]},
    { id: '784', code: 'AE', name: 'UAE (Dubai)', en: 'United Arab Emirates', flag: '🇦🇪', cont: 'mena_africa', lang: 'ar', visaType: 'visa', chk: 'ae', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'ae_dxb', name: 'Dubai' }, { id: 'ae_auh', name: 'Abu Dhabi' }, { id: 'ae_shj', name: 'Sharjah' }
    ]}]},
    { id: '792', code: 'TR', name: 'Thổ Nhĩ Kỳ', en: 'Turkey', flag: '🇹🇷', cont: 'mena_africa', lang: 'en', visaType: 'visa', chk: 'tr', groups: [{ title: 'Vùng nổi bật', items: [
      { id: 'tr_ist', name: 'Istanbul' }, { id: 'tr_cap', name: 'Cappadocia' }, { id: 'tr_pam', name: 'Pamukkale' }, { id: 'tr_ant', name: 'Antalya' }
    ]}]}
  ];

  const CONTINENT_BY_ISO = {
    '004':'asia','050':'asia','064':'asia','096':'asia','356':'asia','364':'mena_africa','368':'mena_africa','376':'mena_africa','400':'mena_africa','398':'asia','408':'asia','414':'mena_africa','417':'asia','422':'mena_africa','496':'asia','104':'asia','524':'asia','512':'mena_africa','586':'asia','608':'asia','634':'mena_africa','682':'mena_africa','144':'asia','760':'mena_africa','762':'asia','626':'asia','795':'asia','860':'asia','887':'mena_africa',
    '008':'europe','040':'europe','112':'europe','056':'europe','070':'europe','100':'europe','191':'europe','196':'europe','203':'europe','208':'europe','233':'europe','246':'europe','300':'europe','348':'europe','352':'europe','372':'europe','428':'europe','440':'europe','442':'europe','498':'europe','499':'europe','528':'europe','807':'europe','578':'europe','616':'europe','620':'europe','642':'europe','688':'europe','703':'europe','705':'europe','752':'europe','804':'europe',
    '032':'americas','044':'americas','084':'americas','068':'americas','076':'americas','152':'americas','170':'americas','188':'americas','192':'americas','214':'americas','218':'americas','222':'americas','304':'americas','320':'americas','328':'americas','332':'americas','340':'americas','388':'americas','484':'americas','558':'americas','591':'americas','600':'americas','604':'americas','630':'americas','740':'americas','780':'americas','858':'americas','862':'americas',
    '242':'oceania','540':'oceania','554':'oceania','598':'oceania','090':'oceania','548':'oceania',
    '012':'mena_africa','024':'mena_africa','204':'mena_africa','072':'mena_africa','854':'mena_africa','108':'mena_africa','120':'mena_africa','140':'mena_africa','148':'mena_africa','178':'mena_africa','180':'mena_africa','384':'mena_africa','262':'mena_africa','818':'mena_africa','226':'mena_africa','232':'mena_africa','231':'mena_africa','266':'mena_africa','270':'mena_africa','288':'mena_africa','324':'mena_africa','624':'mena_africa','404':'mena_africa','426':'mena_africa','430':'mena_africa','434':'mena_africa','450':'mena_africa','454':'mena_africa','466':'mena_africa','478':'mena_africa','504':'mena_africa','508':'mena_africa','516':'mena_africa','562':'mena_africa','566':'mena_africa','646':'mena_africa','686':'mena_africa','694':'mena_africa','706':'mena_africa','710':'mena_africa','728':'mena_africa','729':'mena_africa','732':'mena_africa','834':'mena_africa','768':'mena_africa','788':'mena_africa','800':'mena_africa','894':'mena_africa','716':'mena_africa'
  };

  // ---------------- COUNTRY-SPECIFIC CHECKLIST TEMPLATES ----------------
  const CHECKLIST_TEMPLATES = {
    kr: {
      docs: ['Visa Hàn Quốc phù hợp diện chuyến đi còn hiệu lực', 'Tờ khai nhập cảnh điện tử Hàn Quốc (e-Arrival Card) / kiểm tra điều kiện K-ETA mới nhất', 'Lưu bản chụp hộ chiếu, vé khứ hồi và xác nhận khách sạn'],
      pay: ['Chuẩn bị thẻ tàu & thanh toán T-money hoặc WOWPASS', 'Cài Naver Map / KakaoMap (Google Maps hạn chế chỉ đường tại Hàn Quốc)', 'eSIM ổn định tại Hàn Quốc + ít tiền mặt Won lẻ'],
      bag: ['Ổ cắm điện chuyển đổi chuẩn C / F (220V)', 'Trang phục phù hợp mùa (đông rất lạnh, thu/xuân gió nhẹ)', 'Sạc dự phòng ghi rõ mAh để hành lý xách tay & thuốc cá nhân']
    },
    jp: {
      docs: ['Visa Nhật Bản còn hiệu lực theo diện chuyến đi', 'Khai trước thông tin nhập cảnh điện tử Visit Japan Web', 'Bản chụp hộ chiếu, vé máy bay và lịch trình lưu ngoại tuyến'],
      pay: ['Chuẩn bị thẻ tàu Suica / Pasmo / ICOCA (hoặc ví Apple / Google Wallet)', 'Tiền mặt Yên Nhật cho quán nhỏ + thẻ thanh toán quốc tế', 'eSIM tốc độ ổn định tại Nhật Bản hoặc bộ phát Wi-Fi cầm tay'],
      bag: ['Ổ cắm điện chuyển đổi chuẩn A (100V)', 'Giày đi bộ êm chân & túi gọn đựng rác cá nhân', 'Áo khoác theo mùa & sạc dự phòng trong hành lý xách tay']
    },
    cn: {
      docs: ['Hộ chiếu gốc còn hạn tốt & visa Trung Quốc / hồ sơ cửa khẩu phù hợp', 'Tờ khai nhập cảnh và thông tin đặt phòng / vé máy bay khứ hồi', 'Lưu địa chỉ khách sạn bằng chữ Hán để đưa tài xế và lễ tân'],
      pay: ['Cài & xác minh Alipay, WeChat Pay liên kết thẻ quốc tế', 'Chuẩn bị eSIM không chặn ứng dụng phổ biến', 'Tải sẵn Amap / DiDi / Trip.com và ứng dụng dịch thuật'],
      bag: ['Sạc dự phòng ghi rõ dung lượng (mAh) để ở hành lý xách tay', 'Chuẩn bị ít tiền mặt Nhân dân tệ lẻ dự phòng quầy nhỏ', 'Lưu sẵn bộ câu Tiếng Trung trong tab Phiên dịch']
    },
    tw: {
      docs: ['Kiểm tra giấy tờ / thủ tục nhập cảnh Đài Loan phù hợp diện đi', 'Lưu xác nhận vé khứ hồi và đặt phòng khách sạn tại Đài Loan', 'Điền tờ khai nhập cảnh trực tuyến Đài Loan trước khi bay (nếu áp dụng)'],
      pay: ['Chuẩn bị thẻ tàu EasyCard / iPASS dùng cho MRT, bus và cửa hàng tiện lợi', 'Thẻ quốc tế + ít tiền mặt Đài tệ (TWD) cho chợ đêm', 'eSIM dùng ổn định tại Đài Loan & ứng dụng Google Maps'],
      bag: ['Ổ cắm điện chuyển đổi chuẩn A (110V)', 'Ô gọn / áo mưa mỏng (thời tiết dễ có mưa rào)', 'Sạc dự phòng để trong hành lý xách tay']
    },
    hk_mo: {
      docs: ['Kiểm tra giấy tờ nhập cảnh Hong Kong / Macau mới nhất', 'Bản chụp hộ chiếu, vé máy bay / phà khứ hồi và xác nhận khách sạn', 'Lưu địa chỉ khách sạn cả tiếng Anh và chữ Hán'],
      pay: ['Thẻ Octopus (Hong Kong) hoặc thẻ quốc tế / ít tiền mặt HKD / MOP', 'eSIM hoạt động ổn định cho Hong Kong & Macau', 'Ứng dụng Google Maps và bản đồ MTR'],
      bag: ['Ổ cắm điện chuyển đổi chuẩn G (3 chấu vuông)', 'Áo khoác mỏng khi vào trung tâm thương mại điều hòa lạnh', 'Giày đi bộ thoải mái & sạc dự phòng xách tay']
    },
    th: {
      docs: ['Hộ chiếu còn hạn trên 6 tháng tính từ ngày nhập cảnh Thái Lan', 'Hoàn tất tờ khai nhập cảnh điện tử Thái Lan (TDAC) trước khi bay nếu áp dụng', 'Lưu xác nhận vé khứ hồi và địa chỉ khách sạn'],
      pay: ['Cài Grab / Bolt để đặt xe di chuyển tiện lợi tại Thái Lan', 'Tiền mặt Baht Thái mệnh giá lẻ + thẻ quốc tế', 'eSIM Thái Lan hoặc roaming ổn định'],
      bag: ['Kem chống nắng, kính mát, trang phục lịch sự khi vào đền chùa', 'Ổ cắm đa năng (hỗ trợ chuẩn A / C / O)', 'Thuốc cá nhân cơ bản & sạc dự phòng']
    },
    sg: {
      docs: ['Hộ chiếu còn hạn trên 6 tháng khi nhập cảnh Singapore', 'Hoàn tất SG Arrival Card trực tuyến trước ngày bay (khi áp dụng)', 'Bản chụp vé khứ hồi và booking khách sạn'],
      pay: ['Thẻ thanh toán quốc tế không tiếp xúc để đi MRT / bus trực tiếp', 'Cài ứng dụng Grab và bản đồ MRT Singapore', 'eSIM Singapore + ít tiền mặt SGD lẻ cho hawker center'],
      bag: ['Ổ cắm điện chuyển đổi chuẩn G (3 chấu vuông)', 'Áo khoác nhẹ (máy lạnh tàu/trung tâm mát sâu) & dù gọn', 'Bình nước cá nhân có thể châm lại ở các điểm công cộng']
    },
    my: {
      docs: ['Hộ chiếu còn hạn trên 6 tháng khi nhập cảnh Malaysia', 'Hoàn tất Malaysia Digital Arrival Card (MDAC) trước khi bay khi áp dụng', 'Xác nhận vé khứ hồi và khách sạn lưu ngoại tuyến'],
      pay: ['Cài ứng dụng Grab & kiểm tra thẻ quốc tế hoạt động tốt', 'Ít tiền mặt Ringgit Malaysia (MYR) lẻ cho quán nhỏ', 'eSIM Malaysia ổn định'],
      bag: ['Ổ cắm điện chuyển đổi chuẩn G (3 chấu vuông)', 'Trang phục lịch sự khi ghé điểm tôn giáo', 'Ô gọn chống mưa rào nhiệt đới & sạc dự phòng']
    },
    id: {
      docs: ['Hộ chiếu còn hạn trên 6 tháng khi nhập cảnh Indonesia', 'Kiểm tra tờ khai hải quan điện tử Indonesia / thủ tục mới nhất trước bay', 'Lưu vé khứ hồi và địa chỉ khách sạn / villa'],
      pay: ['Cài Grab / Gojek để di chuyển tại Bali, Jakarta...', 'Thẻ quốc tế + ít tiền mặt Rupiah (IDR) lẻ', 'eSIM Indonesia phủ sóng tốt'],
      bag: ['Ổ cắm điện chuyển đổi chuẩn C / F', 'Kem chống nắng, thuốc xịt côn trùng & thuốc tiêu hóa cơ bản', 'Trang phục lịch sự khi thăm đền tại Bali / Yogyakarta']
    },
    kh: {
      docs: ['Hộ chiếu còn hạn trên 6 tháng khi nhập cảnh Campuchia', 'Kiểm tra tờ khai e-Arrival Campuchia mới nhất nếu đi đường bay', 'Lưu vé khứ hồi và xác nhận khách sạn'],
      pay: ['Chuẩn bị tiền mặt Riel / USD mệnh giá nhỏ còn mới & thẻ quốc tế', 'Cài Grab / PassApp để gọi xe hoặc tuk-tuk', 'eSIM Campuchia ổn định'],
      bag: ['Trang phục che vai/gối khi thăm quần thể đền Angkor', 'Nón, kính mát, kem chống nắng', 'Ổ cắm chuyển đổi đa năng & sạc dự phòng']
    },
    la: {
      docs: ['Hộ chiếu còn hạn trên 6 tháng khi nhập cảnh Lào', 'Lưu xác nhận đặt phòng và vé di chuyển / vé tàu', 'Bản chụp giấy tờ cá nhân lưu ngoại tuyến'],
      pay: ['Tiền mặt Kip Lào (LAK) mệnh giá lẻ cho chợ và quán địa phương', 'Cài ứng dụng gọi xe địa phương Loca nếu đi Vientiane / Luang Prabang', 'eSIM Lào ổn định'],
      bag: ['Trang phục kín đáo khi vào chùa tại Lào', 'Ổ cắm điện đa năng (chuẩn A / C)', 'Giày dễ tháo khi vào đền & thuốc chống muỗi']
    },
    vn: {
      docs: ['CCCD / Hộ chiếu còn hạn cho chuyến đi nội địa hoặc nhập cảnh Việt Nam', 'Lưu vé máy bay / tàu xe và xác nhận khách sạn', 'Lưu sẵn câu Tiếng Việt trong tab Phiên dịch nếu cần dùng cho khách nước ngoài'],
      pay: ['Cài Grab / Be / Xanh SM để di chuyển thuận tiện', 'Chuẩn bị thanh toán chuyển khoản QR hoặc ít tiền mặt VND lẻ', 'SIM / eSIM Việt Nam ổn định'],
      bag: ['Trang phục theo vùng miền (Bắc mùa lạnh / Nam nắng ấm)', 'Kem chống nắng, áo mưa nhẹ & sạc dự phòng', 'Thuốc cá nhân cơ bản']
    },
    schengen: {
      docs: ['Visa Schengen còn hiệu lực & bảo hiểm du lịch theo yêu cầu', 'Xác nhận vé khứ hồi, khách sạn và lịch trình di chuyển liên nước', 'Bản sao hộ chiếu lưu riêng trên điện thoại và bản giấy'],
      pay: ['Thẻ tín dụng / ghi nợ không tiếp xúc (contactless) để quẹt tàu & mua sắm', 'eSIM châu Âu dùng đa quốc gia', 'Ít tiền mặt Euro lẻ dự phòng & Google Maps'],
      bag: ['Ổ cắm điện chuyển đổi chuẩn C (châu Âu lục địa)', 'Túi đeo chéo giữ đồ cá nhân an toàn ở khu du lịch đông người', 'Trang phục nhiều lớp theo thời tiết']
    },
    gb: {
      docs: ['Visa Vương quốc Anh (UK) còn hiệu lực & bảo hiểm du lịch', 'Lưu xác nhận vé máy bay, khách sạn và địa chỉ lưu trú', 'Bản sao hộ chiếu lưu riêng dự phòng'],
      pay: ['Thẻ không tiếp xúc (contactless) quẹt trực tiếp trên Tube / bus London', 'eSIM dùng tại Vương quốc Anh & ít tiền mặt Bảng Anh (GBP)', 'Ứng dụng bản đồ & Citymapper'],
      bag: ['Ổ cắm điện chuyển đổi chuẩn G (3 chấu vuông)', 'Áo khoác chống gió/mưa nhẹ & ô gọn', 'Giày đi bộ thoải mái & sạc dự phòng']
    },
    ru: {
      docs: ['Visa Nga / eVisa phù hợp diện đi & bảo hiểm du lịch', 'Lưu bản in xác nhận khách sạn, vé khứ hồi và lịch trình', 'Bản sao hộ chiếu lưu riêng'],
      pay: ['Lưu ý thẻ quốc tế có thể bị hạn chế tại Nga — kiểm tra phương án thanh toán & tiền mặt RUB trước bay', 'eSIM hoặc SIM địa phương phù hợp', 'Tải sẵn ứng dụng Yandex Maps / Yandex Go'],
      bag: ['Ổ cắm điện chuyển đổi chuẩn C / F', 'Trang phục giữ ấm kỹ nếu đi mùa thu–đông', 'Lưu sẵn câu Tiếng Nga trong tab Phiên dịch']
    },
    us: {
      docs: ['Visa Mỹ (US) còn hiệu lực & địa chỉ nơi lưu trú đầu tiên', 'Lưu ý khai báo hải quan thực phẩm, thuốc và hạt giống nghiêm ngặt', 'Bảo hiểm du lịch và bản sao giấy tờ'],
      pay: ['Thẻ tín dụng / ghi nợ quốc tế hạn mức phù hợp', 'eSIM Mỹ phủ sóng tốt + ít tiền mặt USD mệnh giá nhỏ', 'Cài Uber / Lyft và Google Maps'],
      bag: ['Ổ cắm điện chuyển đổi chuẩn A / B (120V)', 'Không mang thực phẩm tươi sống hoặc sản phẩm thịt chưa khai báo', 'Thuốc cá nhân kèm nhãn gốc']
    },
    ca: {
      docs: ['Visa Canada / eTA tương ứng còn hiệu lực kèm thông tin lưu trú', 'Lưu ý quy định khai báo hải quan thực phẩm nghiêm ngặt', 'Bảo hiểm du lịch và bản sao hộ chiếu'],
      pay: ['Thẻ thanh toán quốc tế & ít tiền mặt CAD dự phòng', 'eSIM Canada ổn định', 'Cài Uber / bản đồ ngoại tuyến'],
      bag: ['Ổ cắm điện chuyển đổi chuẩn A / B (120V)', 'Áo ấm nhiều lớp tùy mùa & giày chống trượt nếu đi mùa đông', 'Thuốc cá nhân kèm nhãn gốc']
    },
    au: {
      docs: ['Visa Úc còn hiệu lực kèm thông tin lưu trú & vé khứ hồi', 'Khai báo hải quan Úc cực kỳ nghiêm ngặt (thực phẩm, gỗ, hạt, thuốc)', 'Bảo hiểm du lịch và bản sao giấy tờ'],
      pay: ['Thẻ thanh toán quốc tế không tiếp xúc (Úc dùng thẻ rộng rãi)', 'eSIM Úc ổn định + ít tiền mặt AUD lẻ', 'Cài Uber & ứng dụng giao thông thành phố đến'],
      bag: ['Ổ cắm điện chuyển đổi chuẩn I (3 chấu chéo, 230V)', 'Kem chống nắng chỉ số cao & kính mát', 'Thuốc cá nhân kèm nhãn gốc']
    },
    ae: {
      docs: ['Visa UAE còn hiệu lực & bảo hiểm du lịch', 'Lưu xác nhận vé máy bay và khách sạn', 'Kiểm tra kỹ danh mục thuốc cá nhân trước khi mang vào UAE'],
      pay: ['Thẻ thanh toán quốc tế & ít tiền mặt Dirham (AED)', 'eSIM UAE ổn định', 'Cài Careem / Uber tại Dubai & Abu Dhabi'],
      bag: ['Ổ cắm điện chuyển đổi chuẩn G (3 chấu vuông)', 'Trang phục lịch sự ở khu công cộng & điểm tín ngưỡng', 'Kính mát, kem chống nắng & áo khoác mỏng trong nhà có điều hòa']
    },
    tr: {
      docs: ['Kiểm tra yêu cầu visa / eVisa Thổ Nhĩ Kỳ mới nhất trước bay', 'Lưu xác nhận vé khứ hồi, khách sạn và lịch trình nội địa', 'Bảo hiểm du lịch và bản sao hộ chiếu'],
      pay: ['Thẻ thanh toán quốc tế + ít tiền mặt Lira (TRY) lẻ', 'eSIM Thổ Nhĩ Kỳ ổn định', 'Thẻ Istanbulkart nếu đi tàu/phà tại Istanbul'],
      bag: ['Ổ cắm điện chuyển đổi chuẩn C / F', 'Khăn choàng nhẹ khi thăm nhà thờ Hồi giáo', 'Áo khoác gió khi đi Cappadocia sáng sớm']
    },
    other: {
      docs: ['Kiểm tra yêu cầu visa / eVisa mới nhất của quốc gia đến', 'Lưu bản chụp hộ chiếu, vé máy bay, khách sạn và bảo hiểm', 'Kiểm tra quy định thuốc cá nhân mang theo'],
      pay: ['Thẻ thanh toán quốc tế và tiền mặt nội tệ / USD dự phòng', 'eSIM hoạt động ổn định tại điểm đến', 'Ứng dụng gọi xe địa phương và bản đồ ngoại tuyến'],
      bag: ['Trang phục lịch sự phù hợp văn hóa điểm đến', 'Ổ cắm chuyển đổi đa năng', 'Sạc dự phòng và vật dụng cá nhân cơ bản']
    }
  };

  PHRASES.push(
    { id: 'ex_vi_7', lang: 'vi', cat: 'transit', vi: 'Cho tôi đi đến địa chỉ này', native: 'Cho tôi đi đến địa chỉ này nhé.', py: 'Cho toi di den dia chi nay nhe.', hint: 'Show address to driver', kw: 'taxi grab' },
    { id: 'ex_vi_8', lang: 'vi', cat: 'shop', vi: 'Cái này bao nhiêu tiền vậy?', native: 'Cái này bao nhiêu tiền vậy?', py: 'Cai nay bao nhieu tien vay?', hint: 'How much is this?', kw: 'price shop' },
    { id: 'ex_en_7', lang: 'en', cat: 'border', vi: 'Tôi đến đây để du lịch', native: 'I am visiting for tourism.', py: '/aɪ æm ˈvɪzɪtɪŋ fɔːr ˈtʊərɪzəm/', hint: 'Ai am ví-zi-ting pho tu-ri-zơm', kw: 'immigration airport' },
    { id: 'ex_en_8', lang: 'en', cat: 'transit', vi: 'Vui lòng đưa tôi đến địa chỉ này', native: 'Please take me to this address.', py: '/pliːz teɪk miː tuː ðɪs əˈdres/', hint: 'Pliz tếch mi tu đis ơ-đrét', kw: 'taxi uber' },
    { id: 'ex_en_9', lang: 'en', cat: 'shop', vi: 'Có thể thanh toán bằng thẻ không?', native: 'Can I pay by card?', py: '/kæn aɪ peɪ baɪ kɑːrd/', hint: 'Ken ai pây bai cạt?', kw: 'card pay' },
    { id: 'ex_ja_7', lang: 'ja', cat: 'transit', vi: 'Cho tôi đến ga gần nhất', native: '一番近い駅までお願いします。', py: 'Ichiban chikai eki made onegaishimasu.', hint: 'I-chi-ban chi-kai ê-ki ma-đê ô-nê-gai-si-ma-sư', kw: 'train station taxi' },
    { id: 'ex_ja_8', lang: 'ja', cat: 'shop', vi: 'Có miễn thuế (Tax-free) không?', native: '免税はできますか？', py: 'Menzei wa dekimasu ka?', hint: 'Mên-zêi ua đê-ki-ma-sư ka?', kw: 'tax free shop' },
    { id: 'ex_ko_7', lang: 'ko', cat: 'transit', vi: 'Cho tôi đi đến địa chỉ này', native: '이 주소로 가 주세요.', py: 'I jusoro ga juseyo.', hint: 'I chu-sô-rô ka chu-sê-yô', kw: 'taxi kakao' },
    { id: 'ex_ko_8', lang: 'ko', cat: 'shop', vi: 'Có quẹt thẻ quốc tế được không?', native: '해외 카드 결제 되나요?', py: 'Haeoe kadeu gyeolje doenayo?', hint: 'He-uê ka-đư kyôn-chê tuê-na-yô?', kw: 'card pay wowpass' },
    { id: 'ex_th_7', lang: 'th', cat: 'transit', vi: 'Đi đến địa chỉ này giúp tôi', native: 'ไปที่อยู่นี้หน่อยครับ/ค่ะ', py: 'Pai thi-yu ni noi khrap/kha.', hint: 'Pai thi-du ni nòi khráp/khạ', kw: 'taxi grab' },
    { id: 'ex_th_8', lang: 'th', cat: 'shop', vi: 'Có thể bớt chút được không?', native: 'ลดหน่อยได้ไหมครับ/ค่ะ', py: 'Lot noi dai mai khrap/kha?', hint: 'Lốt nòi đai mải khráp/khạ?', kw: 'discount market' },
    { id: 'ex_km_7', lang: 'km', cat: 'transit', vi: 'Đi đến địa chỉ này bao nhiêu?', native: 'ទៅអាសយដ្ឋាននេះប៉ុន្មាន?', py: 'Tov asaydthan nih bonman?', hint: 'Tâu a-say-than nít bôn-man?', kw: 'tuktuk taxi' },
    { id: 'ex_km_8', lang: 'km', cat: 'food', vi: 'Cho tôi nước suối không đá', native: 'សុំទឹកសុទ្ធអត់ទឹកកក', py: 'Som teuk sot ot teuk kok.', hint: 'Xôm tức xốt ót tức kóc', kw: 'water ice' },
    { id: 'ex_lo_7', lang: 'lo', cat: 'transit', vi: 'Đi đến địa chỉ này giúp tôi', native: 'ໄປທີ່ຢູ່ນີ້ໃຫ້ແດ່', py: 'Pai thi-yu ni hai dae.', hint: 'Pai thi-du ni hạy đè', kw: 'taxi tuktuk' },
    { id: 'ex_fr_7', lang: 'fr', cat: 'transit', vi: 'Cho tôi đến sân bay', native: "À l'aéroport, s'il vous plaît.", py: "A l'a-é-ro-por, sil vu plé.", hint: 'A la-ê-rô-po, xiu vu plê', kw: 'airport taxi' },
    { id: 'ex_es_7', lang: 'es', cat: 'transit', vi: 'Cho tôi đến địa chỉ này', native: 'Lléveme a esta dirección, por favor.', py: 'Ye-ve-me a es-ta di-rek-syon, por fa-vor.', hint: 'Giê-vê-mê a ét-ta đi-rếch-xiôn', kw: 'taxi address' }
  );
