  // ---------------- 21 LANGUAGES FOR PHRASEBOOK ----------------
  const LANG_LIST = [
    { id: 'vi', flag: '🇻🇳', name: 'Tiếng Việt', speech: 'vi-VN', kw: 'viet nam vietnamese vi vn' },
    { id: 'zh', flag: '🇨🇳', name: 'Trung', speech: 'zh-CN', kw: 'trung quoc china mandarin zh' },
    { id: 'en', flag: '🇬🇧', name: 'Anh', speech: 'en-US', kw: 'anh english quoc te en' },
    { id: 'ja', flag: '🇯🇵', name: 'Nhật', speech: 'ja-JP', kw: 'nhat ban japan ja' },
    { id: 'ko', flag: '🇰🇷', name: 'Hàn', speech: 'ko-KR', kw: 'han quoc korea ko' },
    { id: 'th', flag: '🇹🇭', name: 'Thái', speech: 'th-TH', kw: 'thai lan thailand th' },
    { id: 'fr', flag: '🇫🇷', name: 'Pháp', speech: 'fr-FR', kw: 'phap france french fr' },
    { id: 'es', flag: '🇪🇸', name: 'Tây Ban Nha', speech: 'es-ES', kw: 'tay ban nha spain spanish es' },
    { id: 'de', flag: '🇩🇪', name: 'Đức', speech: 'de-DE', kw: 'duc germany german de' },
    { id: 'it', flag: '🇮🇹', name: 'Ý', speech: 'it-IT', kw: 'y italy italian it' },
    { id: 'pt', flag: '🇵🇹', name: 'Bồ Đào Nha', speech: 'pt-PT', kw: 'bo dao nha brazil portuguese pt' },
    { id: 'nl', flag: '🇳🇱', name: 'Hà Lan', speech: 'nl-NL', kw: 'ha lan dutch netherlands nl' },
    { id: 'ru', flag: '🇷🇺', name: 'Nga', speech: 'ru-RU', kw: 'nga russia russian ru' },
    { id: 'tr', flag: '🇹🇷', name: 'Thổ Nhĩ Kỳ', speech: 'tr-TR', kw: 'tho nhi ky turkey turkish tr' },
    { id: 'hi', flag: '🇮🇳', name: 'Hindi', speech: 'hi-IN', kw: 'an do india hindi hi' },
    { id: 'id', flag: '🇮🇩', name: 'Indonesia', speech: 'id-ID', kw: 'indonesia indo bahasa id' },
    { id: 'ms', flag: '🇲🇾', name: 'Malaysia', speech: 'ms-MY', kw: 'malaysia melayu malay ms' },
    { id: 'tl', flag: '🇵🇭', name: 'Philippines', speech: 'tl-PH', kw: 'philippines tagalog filipino tl' },
    { id: 'km', flag: '🇰🇭', name: 'Campuchia', speech: 'km-KH', kw: 'campuchia khmer cambodia km' },
    { id: 'lo', flag: '🇱🇦', name: 'Lào', speech: 'lo-LA', kw: 'lao laos lo' },
    { id: 'ar', flag: '🇦🇪', name: 'Ả Rập', speech: 'ar-SA', kw: 'a rap arabic dubai uae ar' }
  ];
  const LANG_BY_ID = Object.fromEntries(LANG_LIST.map(l => [l.id, l]));

  const PHRASE_CAT_NAMES = {
    all: { vi: 'Tất cả', en: 'All', zh: '全部', ko: '전체' },
    saved: { vi: '⭐ Đã lưu', en: '⭐ Saved', zh: '⭐ 收藏', ko: '⭐ 저장' },
    border: { vi: 'Cửa khẩu', en: 'Border', zh: '口岸', ko: '입국' },
    food: { vi: 'Gọi món', en: 'Food', zh: '点餐', ko: '식사' },
    transit: { vi: 'Tàu / Metro', en: 'Transit', zh: '交通', ko: '교통' },
    hotel: { vi: 'Khách sạn', en: 'Hotel', zh: '酒店', ko: '호텔' },
    shop: { vi: 'Mua sắm', en: 'Shopping', zh: '购物', ko: '쇼핑' },
    pay: { vi: 'Thanh toán & Hỏi đường', en: 'Pay & Ways', zh: '支付与问路', ko: '결제/길찾기' },
    greet: { vi: 'Chào & Hỏi đường', en: 'Hello & Ways', zh: '问候与问路', ko: '인사/길찾기' },
    help: { vi: 'Hỗ trợ', en: 'Help', zh: '协助', ko: '도움' }
  };

  function makeQuick6(lang, arr) {
    const cats = ['greet', 'food', 'food', 'pay', 'hotel', 'help'];
    return arr.map((it, idx) => ({ id: `${lang}_${idx+1}`, lang, cat: cats[idx], vi: it[0], native: it[1], py: it[2], hint: it[3], kw: it[4] || '' }));
  }

  const PHRASES = [
    { id: 'b1', lang: 'zh', cat: 'border', vi: 'Đây là hộ chiếu của tôi', native: '这是我的护照。', py: 'Zhè shì wǒ de hùzhào.', hint: 'Trơ sư uổ tơ hu-trao', kw: 'passport ho chieu' },
    { id: 'b2', lang: 'zh', cat: 'border', vi: 'Tôi đi du lịch tự túc', native: '我是来自由行旅游的。', py: 'Wǒ shì lái zìyóuxíng lǚyóu de.', hint: 'Uổ sư lái chư-dấu-xíng lủy-dấu tơ', kw: 'du lich' },
    { id: 'b3', lang: 'zh', cat: 'border', vi: 'Tôi ở lại ... ngày', native: '我在这里住___天。', py: 'Wǒ zài zhèlǐ zhù ___ tiān.', hint: 'Uổ chai trơ-lỉ tru ... thiên', kw: 'ngay' },
    { id: 'b4', lang: 'zh', cat: 'border', vi: 'Đây là thông tin đặt khách sạn', native: '这是我的酒店预订单。', py: 'Zhè shì wǒ de jiǔdiàn yùdìngdān.', hint: 'Trơ sư uổ tơ chiểu-tiên duy-ting-tan', kw: 'booking' },
    { id: 'b5', lang: 'zh', cat: 'border', vi: 'Đây là vé máy bay khứ hồi', native: '这是我的往返机票。', py: 'Zhè shì wǒ de wǎngfǎn jīpiào.', hint: 'Trơ sư uổ tơ oảng-phản chi-pheo', kw: 've may bay' },
    { id: 'b6', lang: 'zh', cat: 'border', vi: 'Cho tôi tờ khai nhập cảnh', native: '请给我一张入境卡。', py: 'Qǐng gěi wǒ yì zhāng rùjìng kǎ.', hint: 'Chỉnh cẩy uổ y trang ru-ching khả', kw: 'to khai' },
    { id: 'f1', lang: 'zh', cat: 'food', vi: 'Cho tôi xem thực đơn', native: '请给我菜单。', py: 'Qǐng gěi wǒ càidān.', hint: 'Chỉnh cẩy uổ chai-tan', kw: 'menu' },
    { id: 'f2', lang: 'zh', cat: 'food', vi: 'Không cay / Ít cay thôi', native: '不要辣 / 微辣。', py: 'Bú yào là / Wēi là.', hint: 'Pú dao la / Uây la', kw: 'cay' },
    { id: 'f3', lang: 'zh', cat: 'food', vi: 'Không cho rau mùi (ngò)', native: '不要香菜。', py: 'Bú yào xiāngcài.', hint: 'Pú dao xiêng-chai', kw: 'ngo rau mui' },
    { id: 'f4', lang: 'zh', cat: 'food', vi: 'Cho tôi một ly nước ấm / nước lọc', native: '请给我一杯温水 / 矿泉水。', py: 'Qǐng gěi wǒ yì bēi wēnshuǐ.', hint: 'Chỉnh cẩy uổ y pây uân-suẩy', kw: 'nuoc' },
    { id: 'f5', lang: 'zh', cat: 'food', vi: 'Món này bao nhiêu tiền?', native: '这个多少钱？', py: 'Zhège duōshǎo qián?', hint: 'Trơ-cơ tua-sảo chén?', kw: 'gia tien' },
    { id: 'f6', lang: 'zh', cat: 'food', vi: 'Tính tiền giúp tôi', native: '服务员，买单！', py: 'Fúwùyuán, mǎidān!', hint: 'Phú-u-duyên, mãi-tan!', kw: 'tinh tien bill' },
    { id: 't1', lang: 'zh', cat: 'transit', vi: 'Ga tàu cao tốc ở đâu?', native: '高铁站在哪里？', py: 'Gāotiězhàn zài nǎlǐ?', hint: 'Cao-thiể-tran chai ná-lỉ?', kw: 'tau cao toc' },
    { id: 't2', lang: 'zh', cat: 'transit', vi: 'Cửa soát vé số mấy?', native: '检票口在几号？', py: 'Jiǎnpiàokǒu zài jǐ hào?', hint: 'Chển-pheo-khẩu chai chỉ hao?', kw: 'cua ve' },
    { id: 't3', lang: 'zh', cat: 'transit', vi: 'Tàu này đi ... phải không?', native: '这趟车去___吗？', py: 'Zhè tàng chē qù ___ ma?', hint: 'Trơ thang trơ chuy ... ma?', kw: 'tau' },
    { id: 't4', lang: 'zh', cat: 'transit', vi: 'Chỗ ngồi của tôi ở đâu?', native: '我的座位在哪里？', py: 'Wǒ de zuòwèi zài nǎlǐ?', hint: 'Uổ tơ chua-uây chai ná-lỉ?', kw: 'ghe' },
    { id: 't5', lang: 'zh', cat: 'transit', vi: 'Ga tàu điện ngầm gần nhất ở đâu?', native: '最近的地铁站在哪里？', py: 'Zuìjìn de dìtiězhàn zài nǎlǐ?', hint: 'Chuây-chin tơ ti-thiể-tran chai ná-lỉ?', kw: 'metro' },
    { id: 't6', lang: 'zh', cat: 'transit', vi: 'Đưa tôi đến địa chỉ này', native: '请带我去这个地址。', py: 'Qǐng dài wǒ qù zhège dìzhǐ.', hint: 'Chỉnh tai uổ chuy trơ-cơ ti-trử', kw: 'taxi dia chi' },
    { id: 'h1', lang: 'zh', cat: 'hotel', vi: 'Tôi muốn nhận phòng', native: '我想办理入住。', py: 'Wǒ xiǎng bànlǐ rùzhù.', hint: 'Uổ xẻng pan-lỉ ru-tru', kw: 'check in' },
    { id: 'h2', lang: 'zh', cat: 'hotel', vi: 'Mật khẩu Wi-Fi là gì?', native: 'Wi-Fi密码是多少？', py: 'Wi-Fi mìmǎ shì duōshǎo?', hint: 'Oai-phai mi-mả sư tua-sảo?', kw: 'wifi' },
    { id: 'h3', lang: 'zh', cat: 'hotel', vi: 'Cho tôi gửi hành lý chút nhé', native: '可以寄存行李吗？', py: 'Kěyǐ jìcún xíngli ma?', hint: 'Khở-dỉ chi-chuẩn xính-lỉ ma?', kw: 'hanh ly' },
    { id: 'h4', lang: 'zh', cat: 'hotel', vi: 'Trả phòng lúc mấy giờ?', native: '几点退房？', py: 'Jǐ diǎn tuìfáng?', hint: 'Chỉ tiển thuây-pháng?', kw: 'check out' },
    { id: 'h5', lang: 'zh', cat: 'hotel', vi: 'Phòng lỗi nước nóng / điều hòa', native: '房间没有热水 / 空调坏了。', py: 'Fángjiān méiyǒu rèshuǐ.', hint: 'Pháng-chen mấy-dấu rơ-suẩy', kw: 'nuoc nong' },
    { id: 'h6', lang: 'zh', cat: 'hotel', vi: 'Cho tôi thêm một thẻ phòng', native: '请再给我一张房卡。', py: 'Qǐng zài gěi wǒ yì zhāng fángkǎ.', hint: 'Chỉnh chai cẩy uổ y trang pháng-khả', kw: 'the phong' },
    { id: 's1', lang: 'zh', cat: 'shop', vi: 'Bớt chút được không?', native: '可以便宜一点吗？', py: 'Kěyǐ piányi yìdiǎn ma?', hint: 'Khở-dỉ phén-di y-tiển ma?', kw: 'mac ca' },
    { id: 's2', lang: 'zh', cat: 'shop', vi: 'Đắt quá rồi', native: '太贵了。', py: 'Tài guì le.', hint: 'Thai cuây lơ', kw: 'dat' },
    { id: 's3', lang: 'zh', cat: 'shop', vi: 'Có cỡ lớn / nhỏ hơn không?', native: '有大一点 / 小一点的吗？', py: 'Yǒu dà yìdiǎn / xiǎo yìdiǎn de ma?', hint: 'Dấu ta y-tiển / xẻo y-tiển tơ ma?', kw: 'size' },
    { id: 's4', lang: 'zh', cat: 'shop', vi: 'Tôi chỉ xem thử thôi', native: '我只是看看。', py: 'Wǒ zhǐshì kànkan.', hint: 'Uổ trử-sư khan-khan', kw: 'xem' },
    { id: 's5', lang: 'zh', cat: 'shop', vi: 'Cho tôi một túi đựng nhé', native: '请给我一个袋子。', py: 'Qǐng gěi wǒ yígè dàizi.', hint: 'Chỉnh cẩy uổ y-cơ tai-chư', kw: 'tui' },
    { id: 'p1', lang: 'zh', cat: 'pay', vi: 'Nhà vệ sinh ở đâu?', native: '洗手间在哪里？', py: 'Xǐshǒujiān zài nǎlǐ?', hint: 'Xỉ-sẩu-chen chai ná-lỉ?', kw: 've sinh wc toilet' },
    { id: 'p2', lang: 'zh', cat: 'pay', vi: 'Dùng Alipay / WeChat Pay được không?', native: '可以用支付宝 / 微信支付吗？', py: 'Kěyǐ yòng Zhīfùbǎo / Wēixìn zhīfù ma?', hint: 'Khở-dỉ dung Trư-phu-pảo / Uây-xin trư-phu ma?', kw: 'alipay wechat' },
    { id: 'p3', lang: 'zh', cat: 'pay', vi: 'Tôi quét mã hay bạn quét?', native: '我扫你，还是你扫我？', py: 'Wǒ sǎo nǐ, háishì nǐ sǎo wǒ?', hint: 'Uổ sảo nỉ, hái-sư nỉ sảo uổ?', kw: 'qr' },
    { id: 'p4', lang: 'zh', cat: 'pay', vi: 'Tôi không biết tiếng Trung', native: '不好意思，我不会说中文。', py: 'Bù hǎoyìsi, wǒ bú huì shuō Zhōngwén.', hint: 'Pu hảo-y-sư, uổ pú huây sua Trung-uân', kw: 'tieng trung' },
    { id: 'p5', lang: 'zh', cat: 'pay', vi: 'Làm ơn giúp tôi một chút', native: '请帮我一下。', py: 'Qǐng bāng wǒ yíxià.', hint: 'Chỉnh pang uổ y-xa', kw: 'giup' },
    { id: 'p6', lang: 'zh', cat: 'pay', vi: 'Xin hãy nói chậm lại', native: '请说慢一点。', py: 'Qǐng shuō màn yìdiǎn.', hint: 'Chỉnh sua man y-tiển', kw: 'cham' },
    ...makeQuick6('en', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', 'Excuse me, where is the restroom?', '/ɪkˈskjuːz miː, wer ɪz ðə ˈrestrʊm/', 'Ích-xkiu mi, que iz đơ rét-rum?', 'wc toilet'],
      ['Cho tôi xem thực đơn nhé', 'Could I see the menu, please?', 'menu please', 'Cút ai xi đơ men-niu, pliz?', 'menu'],
      ['Tính tiền giúp tôi nhé', 'Check, please.', 'bill please', 'Chếch, pliz', 'tinh tien'],
      ['Đây là hộ chiếu / tôi trả thẻ', 'Here is my passport. Can I pay by card?', 'passport & card', 'Hia iz mai pát-xpoóc. Ken ai pây bai các?', 'passport card'],
      ['Tôi muốn nhận phòng khách sạn', 'I would like to check in.', 'check in', 'Ai út lai tu chếch in', 'hotel'],
      ['Làm ơn giúp tôi một chút', 'Could you please help me?', 'help me', 'Cút diu pliz hép mi?', 'help']
    ]),
    ...makeQuick6('ja', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', 'すみません、トイレはどこですか？', 'Sumimasen, toire wa doko desu ka?', 'Su-mi-ma-sen, tôi-rê oa đô-cô đét-sư ca?', 'wc'],
      ['Cho tôi xem thực đơn / không cay', 'メニューをください。辛くないでお願いします。', 'Menyū o kudasai. Karakunai de.', 'Me-niu ô cu-đa-sai', 'menu cay'],
      ['Tính tiền giúp tôi nhé', 'お会計をお願いします。', 'Okaikei o onegaishimasu.', 'Ô-cai-cê ô ô-nê-gai-si-ma-sư', 'bill'],
      ['Trả bằng thẻ được không?', 'カードで払えますか？', 'Kādo de haraemasu ka?', 'Ca-đô đê ha-ra-ê-ma-sư ca?', 'card'],
      ['Tôi muốn nhận phòng khách sạn', 'チェックインをお願いします。', 'Chekkuin o onegaishimasu.', 'Chéc-cu-in ô ô-nê-gai-si-ma-sư', 'hotel'],
      ['Làm ơn giúp tôi một chút', '手伝っていただけますか？', 'Tetsudatte itadakemasu ka?', 'Tê-chư-đát-tê i-ta-đa-kê-ma-sư ca?', 'help']
    ]),
    ...makeQuick6('ko', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', '실례합니다, 화장실이 어디예요?', 'Sillyehamnida, hwajangsiri eodiyeyo?', 'Sil-lê-ham-ni-đa, hoa-chang-si-ri ơ-đi-ê-yô?', 'wc'],
      ['Đừng làm cay giúp tôi nhé', '안 맵게 해주세요.', 'An maepge haejuseyo.', 'An mép-kê hê-chu-sê-yô', 'cay'],
      ['Tính tiền giúp tôi', '계산해 주세요.', 'Gyesanhae juseyo.', 'Kê-san-hê chu-sê-yô', 'bill'],
      ['Tôi trả bằng thẻ được không?', '카드로 결제할 수 있나요?', 'Kadeuro gyeoljehal su innayo?', 'Ca-đư-rô kiơl-chê-hal su in-na-yô?', 'card'],
      ['Cho tôi làm thủ tục nhận phòng', '체크인하고 싶어요.', 'Chekeuinhago sipeoyo.', 'Chê-khư-in ha-gô si-phơ-yô', 'hotel'],
      ['Làm ơn giúp tôi một chút', '저 좀 도와주실 수 있나요?', 'Jeo jom dowajusil su innayo?', 'Chơ chôm tô-oa-chu-sil su in-na-yô?', 'help']
    ]),
    ...makeQuick6('th', [
      ['Xin chào, nhà vệ sinh ở đâu ạ?', 'ขอโทษครับ/ค่ะ ห้องน้ำอยู่ที่ไหน?', 'Khǒ-thôt khráp/khâ, hông-nám yù thî nǎi?', 'Khỏ-thôt, hông-nám dù thi nảy?', 'wc'],
      ['Không cay / ít cay thôi nhé', 'ไม่เผ็ด / เผ็ดน้อยนะครับ/คะ', 'Mâi phèt / Phèt nói', 'Mây phệt / Phệt nói', 'cay'],
      ['Tính tiền giúp tôi nhé', 'เก็บเงินด้วยครับ/ค่ะ', 'Kèp ngern dûai', 'Kệp ngơn đuây', 'bill'],
      ['Trả bằng thẻ hoặc quét mã được không?', 'จ่ายบัตรหรือสแกนได้ไหม?', 'Jài bàt rǔe sà-kaen dâi mǎi?', 'Chài bạt rử xa-ken đai mảy?', 'qr card'],
      ['Tôi muốn nhận phòng khách sạn', 'ขอเช็คอินหน่อยครับ/ค่ะ', 'Khǒ chék-in nòi', 'Khỏ chéc-in nòi', 'hotel'],
      ['Làm ơn giúp tôi một chút', 'ช่วยหน่อยได้ไหมครับ/ค่ะ?', 'Chûai nòi dâi mǎi?', 'Chuây nòi đai mảy?', 'help']
    ]),
    ...makeQuick6('fr', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', 'Excusez-moi, où sont les toilettes ?', 'Excusez-moi, où sont les toilettes', 'Ích-xkiu-zê moa, u xông lê toa-lét?', 'wc'],
      ['Cho tôi xem thực đơn nhé', 'La carte, s’il vous plaît.', 'La carte, s’il vous plaît', 'La các-tơ, xiu-vu-plê', 'menu'],
      ['Tính tiền giúp tôi', 'L’addition, s’il vous plaît.', 'L’addition, s’il vous plaît', 'La-đi-xiông, xiu-vu-plê', 'bill'],
      ['Tôi trả bằng thẻ được không?', 'Puis-je payer par carte ?', 'Puis-je payer par carte', 'Puy-giơ pê-ê pa các-tơ?', 'card'],
      ['Tôi muốn nhận phòng', 'Je voudrais faire le check-in.', 'Check-in', 'Giơ vu-đrê phe lơ chếch-in', 'hotel'],
      ['Làm ơn giúp tôi', 'Pouvez-vous m’aider, s’il vous plaît ?', 'Aidez-moi', 'Pu-vê vu mê-đê, xiu-vu-plê?', 'help']
    ]),
    ...makeQuick6('es', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', 'Disculpe, ¿dónde está el baño?', '¿Dónde está el baño?', 'Đôn-đê ét-ta el ba-nhô?', 'wc'],
      ['Cho tôi xem thực đơn nhé', 'La carta, por favor.', 'La carta, por favor', 'La các-ta, po pha-bo', 'menu'],
      ['Tính tiền giúp tôi', 'La cuenta, por favor.', 'La cuenta, por favor', 'La cuên-ta, po pha-bo', 'bill'],
      ['Tôi trả bằng thẻ được không?', '¿Puedo pagar con tarjeta?', 'Pagar con tarjeta', 'Puê-đô pa-ga con ta-khê-ta?', 'card'],
      ['Tôi muốn nhận phòng', 'Quisiera hacer el check-in.', 'Check-in', 'Ki-xi-ê-ra chếch-in', 'hotel'],
      ['Làm ơn giúp tôi', '¿Puede ayudarme, por favor?', 'Ayuda', 'Puê-đê a-diu-đa-mê?', 'help']
    ]),
    ...makeQuick6('de', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', 'Entschuldigung, wo ist die Toilette?', 'Wo ist die Toilette?', 'Vô ít đi toa-lét-tơ?', 'wc'],
      ['Cho tôi xem thực đơn nhé', 'Die Speisekarte, bitte.', 'Speisekarte, bitte', 'Đi xơ-pai-zơ-các-tơ, bít-tơ', 'menu'],
      ['Tính tiền giúp tôi', 'Die Rechnung, bitte.', 'Die Rechnung, bitte', 'Đi rếch-nung, bít-tơ', 'bill'],
      ['Tôi trả bằng thẻ được không?', 'Kann ich mit Karte zahlen?', 'Mit Karte zahlen', 'Can ích mít các-tơ cha-lần?', 'card'],
      ['Tôi muốn nhận phòng', 'Ich möchte einchecken.', 'Einchecken', 'Ích mớch-tơ ain-chếc-cần', 'hotel'],
      ['Làm ơn giúp tôi', 'Können Sie mir bitte helfen?', 'Bitte helfen', 'Cơ-nần di mia bít-tơ heo-phần?', 'help']
    ]),
    ...makeQuick6('it', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', 'Scusi, dov’è il bagno?', 'Dov’è il bagno?', 'Đô-vê il ba-nhô?', 'wc'],
      ['Cho tôi xem thực đơn nhé', 'Il menù, per favore.', 'Il menù, per favore', 'Il mê-nu, pe pha-vô-rê', 'menu'],
      ['Tính tiền giúp tôi', 'Il conto, per favore.', 'Il conto, per favore', 'Il côn-tô, pe pha-vô-rê', 'bill'],
      ['Tôi trả bằng thẻ được không?', 'Posso pagare con carta?', 'Pagare con carta', 'Pót-xô pa-ga-rê con các-ta?', 'card'],
      ['Tôi muốn nhận phòng', 'Vorrei fare il check-in.', 'Check-in', 'Vô-rêi pha-rê il chếch-in', 'hotel'],
      ['Làm ơn giúp tôi', 'Può aiutarmi, per favore?', 'Aiutarmi', 'Pu-ô a-diu-tác-mi?', 'help']
    ]),
    ...makeQuick6('ru', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', 'Извините, где туалет?', 'Izvinite, gde tualet?', 'Iz-vi-ni-tê, gđê tua-lét?', 'wc'],
      ['Cho tôi xem thực đơn nhé', 'Меню, пожалуйста.', 'Menyu, pozhaluysta.', 'Mê-niu, pa-gia-lu-sta', 'menu'],
      ['Tính tiền giúp tôi', 'Счёт, пожалуйста.', 'Schyot, pozhaluysta.', 'Xiốt, pa-gia-lu-sta', 'bill'],
      ['Tôi trả bằng thẻ được không?', 'Можно оплатить картой?', 'Mozhno oplatit kartoy?', 'Mốt-nơ óp-la-tít các-tôi?', 'card'],
      ['Tôi muốn nhận phòng', 'Я хочу заселиться.', 'Ya khochu zaselitsya.', 'Da kha-chu za-sê-lít-xa', 'hotel'],
      ['Làm ơn giúp tôi', 'Помогите мне, пожалуйста.', 'Pomogite mne, pozhaluysta.', 'Pa-ma-ghi-tê m-nê, pa-gia-lu-sta', 'help']
    ]),
    ...makeQuick6('id', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', 'Permisi, di mana toilet?', 'Di mana toilet?', 'Đi ma-na toi-lét?', 'wc'],
      ['Không cay giúp tôi nhé', 'Tidak pedas, ya.', 'Tidak pedas', 'Ti-đắc pơ-đát', 'cay'],
      ['Tính tiền giúp tôi', 'Minta bon / tagihannya.', 'Minta tagihan', 'Min-ta ta-ghi-han', 'bill'],
      ['Trả bằng thẻ được không?', 'Bisa bayar pakai kartu?', 'Bayar kartu', 'Bi-xa ba-da các-tu?', 'card'],
      ['Tôi muốn nhận phòng', 'Saya mau check-in.', 'Check-in', 'Xa-da mau chếch-in', 'hotel'],
      ['Làm ơn giúp tôi', 'Tolong bantu saya.', 'Tolong bantu', 'Tô-lông ban-tu xa-da', 'help']
    ]),
    ...makeQuick6('ms', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', 'Maaf, di mana tandas?', 'Di mana tandas?', 'Đi ma-na tan-đát?', 'wc'],
      ['Không cay giúp tôi nhé', 'Tak mahu pedas.', 'Tak mahu pedas', 'Tắc ma-hu pơ-đát', 'cay'],
      ['Tính tiền giúp tôi', 'Boleh kira bil?', 'Kira bil', 'Bô-lê ki-ra bil?', 'bill'],
      ['Trả bằng thẻ được không?', 'Boleh bayar guna kad?', 'Bayar guna kad', 'Bô-lê ba-da gu-na cắt?', 'card'],
      ['Tôi muốn nhận phòng', 'Saya mahu daftar masuk.', 'Daftar masuk', 'Xa-da ma-hu chếch-in', 'hotel'],
      ['Làm ơn giúp tôi', 'Boleh tolong saya?', 'Tolong saya', 'Bô-lê tô-lông xa-da?', 'help']
    ]),
    ...makeQuick6('km', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', 'សូមទោស បន្ទប់ទឹកនៅឯណា?', 'Som tos, bantob teuk nov ae na?', 'Xôm tôs, ban-tôp tức nâu e na?', 'wc'],
      ['Không cay giúp tôi nhé', 'កុំដាក់ហឹរ។', 'Kom dak her.', 'Côm đắc hơ', 'cay'],
      ['Tính tiền giúp tôi', 'សូមគិតលុយ។', 'Som kit luy.', 'Xôm kít lui', 'bill'],
      ['Trả bằng thẻ được không?', 'អាចបង់តាមកាតបានទេ?', 'Ach bong tam kat ban te?', 'Ách bong tam cát ban tê?', 'card'],
      ['Tôi muốn nhận phòng', 'ខ្ញុំចង់ឆែកអ៊ីន។', 'Knhom chong check-in.', 'Kh-nhôm chong chếch-in', 'hotel'],
      ['Làm ơn giúp tôi', 'សូមជួយខ្ញុំផង។', 'Som chuoy knhom phong.', 'Xôm chuôi kh-nhôm phong', 'help']
    ]),
    ...makeQuick6('lo', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', 'ຂໍໂທດ ຫ້ອງນ້ຳຢູ່ໃສ?', 'Kho thot, hong nam yu sai?', 'Khỏ thốt, hông năm dù sảy?', 'wc'],
      ['Không cay giúp tôi nhé', 'ບໍ່ເຜັດເດີ້.', 'Bo phet doe.', 'Bò phệt đơ', 'cay'],
      ['Tính tiền giúp tôi', 'ເກັບເງິນແດ່.', 'Kep ngoen dae.', 'Kệp ngơn đe', 'bill'],
      ['Trả bằng thẻ / quét mã được không?', 'ຈ່າຍບັດໄດ້ບໍ່?', 'Chai bat dai bo?', 'Chài bạt đai bò?', 'card'],
      ['Tôi muốn nhận phòng', 'ຂໍເຊັກອິນແດ່.', 'Kho check-in dae.', 'Khỏ chếch-in đe', 'hotel'],
      ['Làm ơn giúp tôi', 'ຊ່ວຍຂ້ອຍແດ່.', 'Suai khoi dae.', 'Xuây khỏi đe', 'help']
    ]),
    ...makeQuick6('vi', [
      ['Hello / Excuse me, where is the restroom?', 'Xin chào! Nhà vệ sinh ở đâu ạ?', 'Sin chow! Nya vay sinh uh dow ah?', 'Friendly greeting & asking for WC', 'chao hoi wc toilet'],
      ['Not spicy, please / No coriander', 'Không cay nhé / Không rau mùi', 'Kohm kai nyeh / Kohm zow moo-ee', 'Ordering food politely', 'khong cay goi mon'],
      ['Check, please! Thank you very much', 'Tính tiền giúp mình! Cảm ơn nhiều', 'Tinh tien zoop minh! Cahm uhn nyew', 'Asking for the bill & thanking', 'tinh tien cam on bill'],
      ['Please take me to this address (Taxi / Grab)', 'Cho tôi đến địa chỉ này nhé', 'Chaw toy den dia chee nai nyeh', 'Show driver your hotel/destination', 'taxi grab dia chi'],
      ['I would like to check in / leave luggage', 'Tôi muốn nhận phòng / gửi hành lý', 'Toy muon nyun phong / goo-ee hanh lee', 'Hotel check-in & luggage', 'khach san check in'],
      ['Could you please help me?', 'Làm ơn giúp tôi một chút nhé', 'Lahm uhn zoop toy mote choot nyeh', 'Asking for friendly assistance', 'giup do ho tro']
    ]),
    ...makeQuick6('pt', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', 'Com licença, onde fica o banheiro?', 'Onde fica o banheiro?', 'Ôn-đi phi-ca u ba-nhê-rô?', 'wc'],
      ['Cho tôi xem thực đơn nhé', 'O cardápio, por favor.', 'O cardápio, por favor', 'U các-đa-piô, po pha-vô', 'menu'],
      ['Tính tiền giúp tôi', 'A conta, por favor.', 'A conta, por favor', 'A côn-ta, po pha-vô', 'bill'],
      ['Trả bằng thẻ được không?', 'Posso pagar com cartão?', 'Pagar com cartão', 'Pót-xô pa-ga côm các-tông?', 'card'],
      ['Tôi muốn nhận phòng', 'Quero fazer o check-in.', 'Check-in', 'Kê-rô chếch-in', 'hotel'],
      ['Làm ơn giúp tôi', 'Pode me ajudar, por favor?', 'Ajudar', 'Po-đi mê a-diu-đa?', 'help']
    ]),
    ...makeQuick6('nl', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', 'Pardon, waar is het toilet?', 'Waar is het toilet?', 'Oa-rơ ít hét toa-lét?', 'wc'],
      ['Cho tôi xem thực đơn nhé', 'De menukaart, alstublieft.', 'Menukaart', 'Đơ mê-nu-các, an-xtu-blít', 'menu'],
      ['Tính tiền giúp tôi', 'De rekening, alstublieft.', 'De rekening', 'Đơ rê-cơ-ning', 'bill'],
      ['Trả bằng thẻ được không?', 'Kan ik met pin betalen?', 'Met pin betalen', 'Can ích mét pin bơ-ta-lần?', 'card'],
      ['Tôi muốn nhận phòng', 'Ik wil graag inchecken.', 'Inchecken', 'Ích vil in-chếch-cần', 'hotel'],
      ['Làm ơn giúp tôi', 'Kunt u mij helpen?', 'Helpen', 'Cưnt uy mây heo-pần?', 'help']
    ]),
    ...makeQuick6('tr', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', 'Afedersiniz, tuvalet nerede?', 'Tuvalet nerede?', 'Tu-va-lét nê-rê-đê?', 'wc'],
      ['Không cay giúp tôi nhé', 'Acısız olsun, lütfen.', 'Acısız olsun', 'A-trư-sưz ôl-sun', 'cay'],
      ['Tính tiền giúp tôi', 'Hesap, lütfen.', 'Hesap, lütfen', 'Hê-sáp, lút-phen', 'bill'],
      ['Trả bằng thẻ được không?', 'Kartla ödeyebilir miyim?', 'Kartla ödeme', 'Các-la ơ-đê-yê-bi-lia?', 'card'],
      ['Tôi muốn nhận phòng', 'Giriş yapmak istiyorum.', 'Check-in', 'Ghi-rís dáp-mác', 'hotel'],
      ['Làm ơn giúp tôi', 'Bana yardım eder misiniz?', 'Yardım', 'Ba-na da-đưm ê-đe?', 'help']
    ]),
    ...makeQuick6('hi', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', 'माफ़ कीजिए, वॉशरूम कहाँ है?', 'Maaf kijiye, washroom kahan hai?', 'Máp ki-gi-ê, oa-sơ-rum ca-han hê?', 'wc'],
      ['Không cay giúp tôi nhé', 'बिना मिर्च का बनाइए।', 'Bina mirch ka banaiye.', 'Bi-na mi-rơ-ch ca ba-nai-ê', 'cay'],
      ['Tính tiền giúp tôi', 'बिल दे दीजिए।', 'Bill de dijiye.', 'Bil đê đi-gi-ê', 'bill'],
      ['Trả bằng thẻ được không?', 'क्या मैं कार्ड से भुगतान कर सकता हूँ?', 'Card se bhugtan?', 'Cát sê búc-tan?', 'card'],
      ['Tôi muốn nhận phòng', 'मुझे चेक-इन करना है।', 'Mujhe check-in karna hai.', 'Mu-giê chếch-in các-na hê', 'hotel'],
      ['Làm ơn giúp tôi', 'कृपया मेरी मदद कीजिए।', 'Kripya meri madad kijiye.', 'Cri-pi-a mê-ri ma-đát ki-gi-ê', 'help']
    ]),
    ...makeQuick6('tl', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', 'Saan po ang banyo / CR?', 'Saan po ang CR?', 'Sa-an pô ang xi-a?', 'wc'],
      ['Không cay giúp tôi nhé', 'Hindi po maanghang.', 'Hindi maanghang', 'Hin-đi ma-ang-hang', 'cay'],
      ['Tính tiền giúp tôi', 'Bill out po / Magkano po?', 'Bill out po', 'Bil ao pô', 'bill'],
      ['Trả bằng thẻ được không?', 'Pwede po bang card?', 'Pwede card?', 'Puê-đê pô bang các?', 'card'],
      ['Tôi muốn nhận phòng', 'Magche-check in po ako.', 'Check in po', 'Mác chếch-in pô', 'hotel'],
      ['Làm ơn giúp tôi', 'Pwede po bang patulong?', 'Patulong po', 'Puê-đê pa-tu-lông pô?', 'help']
    ]),
    ...makeQuick6('ar', [
      ['Xin lỗi, nhà vệ sinh ở đâu?', 'عفواً، أين الحمام؟', 'Afwan, ayna al-hammam?', 'Áp-oan, ai-na an ha-mam?', 'wc'],
      ['Cho tôi xem thực đơn nhé', 'القائمة من فضلك.', 'Al-qa’ima min fadlik.', 'An ca-i-ma min phát-líc', 'menu'],
      ['Tính tiền giúp tôi', 'الحساب من فضلك.', 'Al-hisab min fadlik.', 'An hi-sáp min phát-líc', 'bill'],
      ['Tôi trả bằng thẻ được không?', 'هل يمكن الدفع بالبطاقة؟', 'Hal yumkin ad-daf bil-bitaqa?', 'Han dum-kin át đát bi-ta-ca?', 'card'],
      ['Tôi muốn nhận phòng', 'أريد تسجيل الدخول.', 'Urid tasjil ad-dukhul.', 'U-rít chếch-in', 'hotel'],
      ['Làm ơn giúp tôi', 'هل يمكنك مساعدتي؟', 'Hal yumkinuka musa’adati?', 'Han dum-ki-nu-ca mu-sa-đa-ti?', 'help']
    ])
  ];
