  // ---------------- V4.3 FEATURE A: 3D GLOBE TIME-LAPSE ----------------
  let globeTimelapseYear = null;
  let tlTimer = null;

  // Snapshot once per year change, not for every country on every frame.
  const visibleVisits = new Set();
  const pulseVisits = new Set();
  function getTimelapseYears() {
    return [...new Set(Object.keys(state.countries).flatMap(visitYears))].sort((a,b) => a-b);
  }

  function resetVisitPlayback() {
    stopTimelapse();
    globeTimelapseYear = null;
    document.getElementById('tlActiveBanner').classList.remove('show');
    updateTimelapseUI();
    scheduleGlobeDraw();
  }

  function updateTimelapseUI() {
    const slider = document.getElementById('tlSlider');
    const lbl = document.getElementById('tlLabel');
    const years = getTimelapseYears();
    visibleVisits.clear();
    pulseVisits.clear();
    slider.min = '0';
    slider.max = String(Math.max(0,years.length-1));
    slider.disabled = years.length < 2;
    document.getElementById('tlPlayBtn').disabled = !years.length;
    if (globeTimelapseYear === null) {
      slider.value = slider.max;
      lbl.textContent = 'Tất cả';
    } else {
      slider.value = String(years.indexOf(globeTimelapseYear));
      for (const id of Object.keys(state.countries)) {
        const visits = visitYears(id);
        if (visits.some(y => y <= globeTimelapseYear)) visibleVisits.add(id);
        if (visits.includes(globeTimelapseYear)) pulseVisits.add(id);
      }
      const cnt = visibleVisits.size;
      lbl.textContent = `${globeTimelapseYear} · ${cnt} QG`;
    }
    slider.setAttribute('aria-valuetext', lbl.textContent);
  }

  function stopTimelapse() {
    if (tlTimer) { clearInterval(tlTimer); tlTimer = null; }
    const btn = document.getElementById('tlPlayBtn');
    if (btn) { btn.classList.remove('playing'); btn.textContent = '▶ Phát'; }
  }

  document.getElementById('tlSlider').addEventListener('input', e => {
    stopTimelapse();
    globeTimelapseYear = getTimelapseYears()[Number(e.target.value)] ?? null;
    updateTimelapseUI();
    if (globeTimelapseYear !== null) focusGlobeOnYear(globeTimelapseYear);
    scheduleGlobeDraw();
  });

  document.getElementById('tlResetBtn').addEventListener('click', resetVisitPlayback);

  function focusGlobeOnYear(year) {
    const banner = document.getElementById('tlActiveBanner');
    const yearIds = [...pulseVisits];
    if (yearIds.length > 0) {
      const targetId = yearIds[0];
      const meta = getCountryMeta(targetId);
      const nm = state.appLang === 'vi' ? meta.name : meta.en;
      if (banner) {
        banner.textContent = `Năm ${year} · ${meta.flag} ${nm}${yearIds.length > 1 ? ` (+${yearIds.length - 1})` : ''}`;
        banner.classList.add('show');
      }
      const feat = worldGeoFeatures.find(f => String(f.id || '').padStart(3, '0') === targetId);
      if (feat || meta.pin) {
        if (feat && !feat._centroid) feat._centroid = d3.geoCentroid(feat);
        const c = meta.pin || feat._centroid;
        if (c && !isNaN(c[0]) && !isNaN(c[1])) {
          globeAutoSpin = false;
          const spinBtn = document.getElementById('gAutoSpin');
          if (spinBtn) spinBtn.classList.remove('active');
          const delta = ((-c[0] - globeRotation[0]) % 360 + 540) % 360 - 180;
          globeTween = { r0: [...globeRotation], r1: [globeRotation[0] + delta, -c[1], 0], s0: globeScale, s1: Math.max(1.25, globeScale), start: performance.now(), dur: 650 };
        }
      }
    } else if (banner) {
      banner.textContent = `Năm ${year} · —`;
      banner.classList.add('show');
    }
  }

  document.getElementById('tlPlayBtn').addEventListener('click', () => {
    if (tlTimer) { stopTimelapse(); return; }
    const years = getTimelapseYears();
    if (!years.length) return;
    let index = years.indexOf(globeTimelapseYear);
    if (index < 0 || index === years.length - 1) index = 0;
    globeTimelapseYear = years[index];
    const btn = document.getElementById('tlPlayBtn');
    btn.classList.add('playing');
    btn.textContent = '⏸ Dừng';
    updateTimelapseUI();
    focusGlobeOnYear(globeTimelapseYear);
    scheduleGlobeDraw();
    tlTimer = setInterval(() => {
      if (document.hidden || state.activeTab !== 'map') return;
      if (++index >= years.length) { stopTimelapse(); return; }
      globeTimelapseYear = years[index];
      updateTimelapseUI();
      focusGlobeOnYear(globeTimelapseYear);
      scheduleGlobeDraw();
    }, 1500);
  });

  // ---------------- V4.3 FEATURE B: OFFLINE RESCUE CARD (9:16 LIGHT PNG) ----------------
  const EMERGENCY_NUMS = {
    '704': '113 (CA) · 115 (Cấp cứu)',
    '156': '110 (CA) · 120 (Cấp cứu)',
    '392': '110 (CA) · 119 (Cấp cứu)',
    '410': '112 (CA) · 119 (Cấp cứu)',
    '764': '191 (CA) · 1669 (Cấp cứu)',
    '702': '999 (CA) · 995 (Cấp cứu)',
    '458': '999 (CA / Cấp cứu)',
    '360': '112 / 110 (CA) · 118 (Y tế)',
    '116': '117 (CA) · 119 (Cấp cứu)',
    '418': '191 (CA) · 195 (Cấp cứu)',
    '158': '110 (CA) · 119 (Cấp cứu)',
    '344': '999 (CA / Cấp cứu)',
    '446': '999 (CA / Cấp cứu)',
    '826': '999 / 112',
    '840': '911',
    '124': '911',
    '036': '000',
    '784': '999 (CA) · 998 (Cấp cứu)',
    '792': '112',
    '643': '112 / 102 / 103'
  };

  function getEmergencyText(destId) {
    if (EMERGENCY_NUMS[destId]) return EMERGENCY_NUMS[destId];
    return '112 (Quốc tế) · 911';
  }

  const RESCUE_5_BY_LANG = {
    zh: [
      { vi: 'Vui lòng đưa tôi tới địa chỉ khách sạn này', native: '请带我去这个酒店地址。', py: 'Qǐng dài wǒ qù zhège jiǔdiàn dìzhǐ.' },
      { vi: 'Ở đây có Wi-Fi miễn phí không? Mật khẩu là gì?', native: '这里有免费Wi-Fi吗？密码是多少？', py: 'Zhèlǐ yǒu miǎnfèi Wi-Fi ma? Mìmǎ shì duōshao?' },
      { vi: 'Điện thoại tôi không có mạng / hết pin, nhờ bạn giúp', native: '我的手机没网/没电了，能帮我一下吗？', py: 'Wǒ de shǒujī méi wǎng/méi diàn le, néng bāng wǒ yīxià ma?' },
      { vi: 'Chỗ bắt taxi chính thức / quầy SIM / rút tiền ở đâu?', native: '正规出租车、买电话卡或ATM在哪里？', py: 'Zhèngguī chūzūchē, mǎi diànhuàkǎ huò ATM zài nǎlǐ?' },
      { vi: 'Chỉ giúp đồn cảnh sát / bệnh viện / ĐSQ Việt Nam gần nhất', native: '最近的警察局、医院或越南大使馆在哪里？', py: 'Zuìjìn de jǐngchájú, yīyuàn huò Yuènán dàshǐguǎn zài nǎlǐ?' }
    ],
    ja: [
      { vi: 'Vui lòng đưa tôi tới địa chỉ khách sạn này', native: 'このホテルの住所までお願いします。', py: 'Kono hoteru no jūsho made onegaishimasu.' },
      { vi: 'Ở đây có Wi-Fi miễn phí không? Mật khẩu là gì?', native: '無料Wi-Fiはありますか？パスワードは何ですか？', py: 'Muryō Wi-Fi wa arimasu ka? Pasuwādo wa nan desu ka?' },
      { vi: 'Điện thoại tôi không có mạng / hết pin, nhờ bạn giúp', native: 'ネットに繋がらず電池も切れそうです。助けてください。', py: 'Netto ni tsunagarazu denchi mo kiresō desu. Tasukete kudasai.' },
      { vi: 'Chỗ bắt taxi chính thức / quầy SIM / rút tiền ở đâu?', native: '正規タクシー乗り場・SIM・ATMはどこですか？', py: 'Seiki takushī noriba / SIM / ATM wa doko desu ka?' },
      { vi: 'Chỉ giúp đồn cảnh sát / bệnh viện / ĐSQ Việt Nam gần nhất', native: '一番近い警察署・病院・ベトナム大使館はどこですか？', py: 'Ichiban chikai keisatsusho / byōin / Betonamu taishikan wa doko desu ka?' }
    ],
    ko: [
      { vi: 'Vui lòng đưa tôi tới địa chỉ khách sạn này', native: '이 호텔 주소로 가 주세요.', py: 'I hotel jusoro ga juseyo.' },
      { vi: 'Ở đây có Wi-Fi miễn phí không? Mật khẩu là gì?', native: '무료 와이파이가 있나요? 비밀번호가 뭐예요?', py: 'Muryo waipaiga innayo? Bimilbeonhoga mwoyeyo?' },
      { vi: 'Điện thoại tôi không có mạng / hết pin, nhờ bạn giúp', native: '인터넷이 안 되고 배터리가 없어요. 도와주세요.', py: 'Inteonesi an doego baeteoriga eopseoyo. Dowajuseyo.' },
      { vi: 'Chỗ bắt taxi chính thức / quầy SIM / rút tiền ở đâu?', native: '공식 택시 타는 곳, 유심, ATM이 어디예요?', py: 'Gongsik taeksi taneun got, yusim, ATMi eodiyeyo?' },
      { vi: 'Chỉ giúp đồn cảnh sát / bệnh viện / ĐSQ Việt Nam gần nhất', native: '가장 가까운 경찰서, 병원, 베트남 대사관이 어디예요?', py: 'Gajang gakkaun gyeongchalseo, byeongwon, Beteunam daesagwani eodiyeyo?' }
    ],
    th: [
      { vi: 'Vui lòng đưa tôi tới địa chỉ khách sạn này', native: 'กรุณาพาไปที่อยู่โรงแรมนี้หน่อยครับ/ค่ะ', py: 'Karuna pha pai thi-yu rong-raem ni noi khrap/kha.' },
      { vi: 'Ở đây có Wi-Fi miễn phí không? Mật khẩu là gì?', native: 'ที่นี่มี Wi-Fi ฟรีไหม? รหัสผ่านคืออะไร?', py: 'Thi ni mi Wi-Fi fri mai? Rahat phan khue arai?' },
      { vi: 'Điện thoại tôi không có mạng / hết pin, nhờ bạn giúp', native: 'มือถือไม่มีเน็ต/แบตจะหมด ช่วยผม/ฉันหน่อยครับ/ค่ะ', py: 'Mue-thue mai mi net/baet ja mot, chuai noi khrap/kha.' },
      { vi: 'Chỗ bắt taxi chính thức / quầy SIM / rút tiền ở đâu?', native: 'จุดขึ้นแท็กซี่ทางการ ซิมการ์ด และตู้ ATM อยู่ที่ไหน?', py: 'Jut khuen taxi thang-kan, SIM, ATM yu thi nai?' },
      { vi: 'Chỉ giúp đồn cảnh sát / bệnh viện / ĐSQ Việt Nam gần nhất', native: 'สถานีตำรวจ โรงพยาบาล หรือสถานทูตเวียดนามที่ใกล้ที่สุดอยู่ที่ไหน?', py: 'Sathani tamruat / rong-phayaban / sathan-thut Wiatnam yu thi nai?' }
    ],
    en: [
      { vi: 'Vui lòng đưa tôi tới địa chỉ khách sạn này', native: 'Please take me to this hotel address.', py: 'Show this card to the driver' },
      { vi: 'Ở đây có Wi-Fi miễn phí không? Mật khẩu là gì?', native: 'Is there free Wi-Fi here? What is the password?', py: 'Iz đe fri quai-fai hia?' },
      { vi: 'Điện thoại tôi không có mạng / hết pin, nhờ bạn giúp', native: 'My phone has no internet / low battery. Could you help me?', py: 'Mai phôn hez nô in-tơ-nét' },
      { vi: 'Chỗ bắt taxi chính thức / quầy SIM / rút tiền ở đâu?', native: 'Where is the official taxi stand, SIM counter, or ATM?', py: 'Que iz đi ơ-phi-sồ téc-xi / SIM / ATM?' },
      { vi: 'Chỉ giúp đồn cảnh sát / bệnh viện / ĐSQ Việt Nam gần nhất', native: 'Where is the nearest police station, hospital, or Vietnamese Embassy?', py: 'Pơ-lis / Hót-pi-tồ / Vi-ét-na-miz Em-bơ-si' }
    ],
    fr: [
      { vi: 'Vui lòng đưa tôi tới địa chỉ khách sạn này', native: "Conduisez-moi à l'adresse de cet hôtel, s'il vous plaît.", py: "Cong-dui-zê moa a la-đrét đơ xet ô-ten" },
      { vi: 'Ở đây có Wi-Fi miễn phí không? Mật khẩu là gì?', native: 'Avez-vous le Wi-Fi gratuit ? Quel est le mot de passe ?', py: 'A-vê vu lơ quai-fai gra-tui?' },
      { vi: 'Điện thoại tôi không có mạng / hết pin, nhờ bạn giúp', native: "Je n'ai pas d'internet / plus de batterie. Pouvez-vous m'aider ?", py: "Giơ nê pa đanh-téc-nét" },
      { vi: 'Chỗ bắt taxi chính thức / quầy SIM / rút tiền ở đâu?', native: 'Où sont les taxis officiels, cartes SIM et distributeurs ?', py: 'U xông lê tác-xi ô-phi-xi-en?' },
      { vi: 'Chỉ giúp đồn cảnh sát / bệnh viện / ĐSQ Việt Nam gần nhất', native: "Où est la police, l'hôpital ou l'ambassade du Vietnam ?", py: 'La pô-lít / lô-pi-tan / làm-ba-xát' }
    ],
    es: [
      { vi: 'Vui lòng đưa tôi tới địa chỉ khách sạn này', native: 'Por favor, lléveme a la dirección de este hotel.', py: 'Por pha-vor, giê-vê-mê a la đi-rếch-xiôn' },
      { vi: 'Ở đây có Wi-Fi miễn phí không? Mật khẩu là gì?', native: '¿Hay Wi-Fi gratis? ¿Cuál es la contraseña?', py: 'Ai quai-fai gra-tít?' },
      { vi: 'Điện thoại tôi không có mạng / hết pin, nhờ bạn giúp', native: 'No tengo internet / batería. ¿Puede ayudarme?', py: 'Nô tên-gô in-téc-nét / ba-tê-ri-a' },
      { vi: 'Chỗ bắt taxi chính thức / quầy SIM / rút tiền ở đâu?', native: '¿Dónde están los taxis oficiales, SIM o cajeros?', py: 'Đôn-đê ét-tan lốt tác-xi?' },
      { vi: 'Chỉ giúp đồn cảnh sát / bệnh viện / ĐSQ Việt Nam gần nhất', native: '¿Dónde está la policía, el hospital o la embajada de Vietnam?', py: 'La pô-li-xi-a / ốt-pi-tan / em-ba-ha-đa' }
    ],
    ru: [
      { vi: 'Vui lòng đưa tôi tới địa chỉ khách sạn này', native: 'Пожалуйста, отвезите меня по этому адресу отеля.', py: 'Pozhaluysta, otvezite menya v otel.' },
      { vi: 'Ở đây có Wi-Fi miễn phí không? Mật khẩu là gì?', native: 'Здесь есть бесплатный Wi-Fi? Какой пароль?', py: 'Zdes yest besplatny Wi-Fi? Kakoy parol?' },
      { vi: 'Điện thoại tôi không có mạng / hết pin, nhờ bạn giúp', native: 'У меня нет интернета / села батарея. Помогите, пожалуйста.', py: 'U menya net interneta / sela batareya.' },
      { vi: 'Chỗ bắt taxi chính thức / quầy SIM / rút tiền ở đâu?', native: 'Где официальное такси, SIM-карта и банкомат?', py: 'Gde taksi, SIM i bankomat?' },
      { vi: 'Chỉ giúp đồn cảnh sát / bệnh viện / ĐSQ Việt Nam gần nhất', native: 'Где ближайшая полиция, больница или посольство Вьетнама?', py: 'Gde politsiya, bolnitsa ili posolstvo?' }
    ],
    vi: [
      { vi: 'Vui lòng đưa tôi tới địa chỉ khách sạn này', native: 'Vui lòng đưa tôi đến địa chỉ khách sạn này.', py: 'Please take me to this hotel.' },
      { vi: 'Ở đây có Wi-Fi miễn phí không? Mật khẩu là gì?', native: 'Ở đây có Wi-Fi miễn phí không? Cho tôi xin mật khẩu nhé.', py: 'Free Wi-Fi & password?' },
      { vi: 'Điện thoại tôi không có mạng / hết pin, nhờ bạn giúp', native: 'Điện thoại tôi mất mạng / hết pin, nhờ bạn hỗ trợ giúp.', py: 'No internet / low battery.' },
      { vi: 'Chỗ bắt taxi chính thức / quầy SIM / rút tiền ở đâu?', native: 'Chỗ đón taxi chính thức, mua SIM hoặc cây ATM ở đâu?', py: 'Official taxi / SIM / ATM?' },
      { vi: 'Chỉ giúp đồn cảnh sát / bệnh viện / ĐSQ Việt Nam gần nhất', native: 'Vui lòng chỉ đường tới đồn công an / bệnh viện gần nhất.', py: 'Nearest police / hospital?' }
    ]
  };

  function getFiveEssentialPhrases(langId) {
    if (RESCUE_5_BY_LANG[langId]) return RESCUE_5_BY_LANG[langId];
    return RESCUE_5_BY_LANG.en;
  }

  function renderRescueCard() {
    const destId = state.trip.destId || '156';
    const meta = getCountryMeta(destId);
    if (!state.rescueByCountry) state.rescueByCountry = {};
    const rec = state.rescueByCountry[destId] || { hotel: '', phone: '' };
    const hEl = document.getElementById('rescueHotelInput');
    const pEl = document.getElementById('rescuePhoneInput');
    const lEl = document.getElementById('rescueLocalAddrInput');
    if (hEl && document.activeElement !== hEl) hEl.value = rec.hotel || '';
    if (lEl && document.activeElement !== lEl) lEl.value = rec.localAddr || '';
    if (pEl && document.activeElement !== pEl) pEl.value = rec.phone || '';
    const emgEl = document.getElementById('rescueEmgBadge');
    if (emgEl) emgEl.textContent = getEmergencyText(destId);

    const listEl = document.getElementById('rescuePhrasesPreview');
    if (listEl) {
      const phrases = getFiveEssentialPhrases(meta.lang);
      listEl.innerHTML = phrases.map(p => `<div class="rescue-mini-row"><strong>${escapeHtml(p.vi)}:</strong> ${escapeHtml(p.native)}</div>`).join('');
    }
  }

  document.getElementById('rescueHotelInput').addEventListener('input', e => {
    const id = state.trip.destId || '156';
    if (!state.rescueByCountry) state.rescueByCountry = {};
    state.rescueByCountry[id] = { ...(state.rescueByCountry[id] || {}), hotel: e.target.value };
    saveState();
  });
  document.getElementById('rescuePhoneInput').addEventListener('input', e => {
    const id = state.trip.destId || '156';
    if (!state.rescueByCountry) state.rescueByCountry = {};
    state.rescueByCountry[id] = { ...(state.rescueByCountry[id] || {}), phone: e.target.value };
    saveState();
  });

  function wrapCanvasText(ctx, text, x, y, maxW, lineH, maxLines) {
    const words = String(text || '').split(/\s+/);
    let line = '', lines = [];
    for (let i = 0; i < words.length; i++) {
      const test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = words[i];
        if (lines.length === maxLines - 1) break;
      } else line = test;
    }
    if (line && lines.length < maxLines) lines.push(line);
    lines.forEach((ln, idx) => ctx.fillText(ln, x, y + idx * lineH));
    return y + lines.length * lineH;
  }

  function generateRescuePNG() {
    const W = 1080, H = 1920;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Light crisp ivory background for high visibility offline
    ctx.fillStyle = '#faf8f2';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#c59b27'; ctx.lineWidth = 5;
    roundRect(ctx, 44, 44, W - 88, H - 88, 36); ctx.stroke();
    ctx.strokeStyle = 'rgba(11, 15, 25, 0.14)'; ctx.lineWidth = 2;
    roundRect(ctx, 60, 60, W - 120, H - 120, 26); ctx.stroke();

    const destId = state.trip.destId || '156';
    const meta = getCountryMeta(destId);
    const rec = (state.rescueByCountry && state.rescueByCountry[destId]) || { hotel: '', phone: '' };
    const emg = getEmergencyText(destId);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#9a7412'; ctx.font = '800 24px -apple-system, sans-serif';
    ctx.fillText('OFFLINE TRAVEL RESCUE CARD', W / 2, 132);
    ctx.fillStyle = '#0b0f19'; ctx.font = '800 58px Georgia, serif';
    ctx.fillText(`${meta.flag} ${meta.name}`, W / 2, 206);
    ctx.fillStyle = '#475569'; ctx.font = '600 26px -apple-system, sans-serif';
    ctx.fillText(meta.en, W / 2, 248);

    // Emergency strip
    ctx.fillStyle = '#0b0f19';
    roundRect(ctx, 90, 290, W - 180, 108, 24); ctx.fill();
    ctx.fillStyle = '#f3d98b'; ctx.font = '700 21px -apple-system, sans-serif';
    ctx.fillText('SỐ HỖ TRỢ ĐỊA PHƯƠNG', W / 2, 330);
    ctx.fillStyle = '#ffffff'; ctx.font = '800 34px ui-monospace, SFMono-Regular, monospace';
    const textWidth = W - 236;
    if (ctx.measureText(emg).width <= textWidth) {
      ctx.fillText(emg, W / 2, 376);
    } else {
      ctx.font = '700 23px -apple-system, sans-serif';
      const words = emg.split(/\s+/);
      let split = 1, best = Infinity;
      for (let i=1;i<words.length;i++) {
        const width = Math.max(ctx.measureText(words.slice(0,i).join(' ')).width, ctx.measureText(words.slice(i).join(' ')).width);
        if (width < best) { split = i; best = width; }
      }
      ctx.fillText(words.slice(0,split).join(' '), W/2, 359, textWidth);
      ctx.fillText(words.slice(split).join(' '), W/2, 385, textWidth);
    }

    // Hotel / Address box
    ctx.fillStyle = '#fffdf7';
    roundRect(ctx, 90, 428, W - 180, 230, 24); ctx.fill();
    ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 3; ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#9a7412'; ctx.font = '800 22px -apple-system, sans-serif';
    ctx.fillText('ĐỊA CHỈ KHÁCH SẠN / NƠI Ở', 124, 474);
    ctx.fillStyle = '#0b0f19'; ctx.font = '700 30px -apple-system, sans-serif';
    const localTxt = (rec.localAddr || '').trim();
    const hotelTxt = (rec.hotel || '').trim() || '(Chưa nhập địa chỉ nơi ở)';
    let nextY = 516;
    if (localTxt) {
      ctx.fillStyle = '#0b0f19'; ctx.font = '800 34px -apple-system, sans-serif';
      nextY = wrapCanvasText(ctx, localTxt, 124, nextY, W - 248, 42, 2);
      ctx.fillStyle = '#475569'; ctx.font = '600 22px -apple-system, sans-serif';
      nextY = wrapCanvasText(ctx, hotelTxt, 124, nextY + 8, W - 248, 28, 2);
    } else {
      ctx.fillStyle = '#0b0f19'; ctx.font = '700 30px -apple-system, sans-serif';
      nextY = wrapCanvasText(ctx, hotelTxt, 124, nextY, W - 248, 40, 3);
    }
    if (rec.phone && rec.phone.trim()) {
      ctx.fillStyle = '#334155'; ctx.font = '700 23px ui-monospace, monospace';
      ctx.fillText(`Tel: ${rec.phone.trim()}`, 124, Math.min(640, nextY + 22));
    }

    // 5 Essential Phrases
    const phrases = getFiveEssentialPhrases(meta.lang);
    ctx.fillStyle = '#9a7412'; ctx.font = '800 22px -apple-system, sans-serif';
    ctx.fillText('5 CÂU GIAO TIẾP THIẾT YẾU', 94, 718);

    let py = 746;
    phrases.forEach((p, idx) => {
      ctx.fillStyle = '#f1ede1';
      roundRect(ctx, 90, py, W - 180, 174, 22); ctx.fill();
      ctx.strokeStyle = 'rgba(11,15,25,0.12)'; ctx.lineWidth = 1.5; ctx.stroke();

      ctx.fillStyle = '#64748b'; ctx.font = '700 21px -apple-system, sans-serif';
      ctx.fillText(`${idx + 1}. ${p.vi}`, 124, py + 42);
      ctx.fillStyle = '#0b0f19'; ctx.font = '800 34px -apple-system, sans-serif';
      wrapCanvasText(ctx, p.native, 124, py + 88, W - 248, 40, 2);
      ctx.fillStyle = '#7c5c10'; ctx.font = '600 20px -apple-system, sans-serif';
      const subHint = p.py || p.hint || '';
      if (subHint) ctx.fillText(subHint.length > 52 ? subHint.slice(0, 51) + '…' : subHint, 124, py + 150);
      py += 192;
    });

    // Clean neutral footer (NO personal phone/Zalo)
    ctx.textAlign = 'center';
    ctx.fillStyle = '#64748b'; ctx.font = '700 22px -apple-system, sans-serif';
    ctx.fillText('WORLD PASSPORT · OFFLINE EDITION', W / 2, 1814);

    const url = canvas.toDataURL('image/png');
    document.getElementById('rescuePreviewImg').src = url;
    document.getElementById('rescueDownloadLink').href = url;
  }

  document.getElementById('btnOpenRescueModal').addEventListener('click', () => {
    generateRescuePNG();
    document.getElementById('rescueModal').classList.add('open');
  });
  function closeRescueModal() { document.getElementById('rescueModal').classList.remove('open'); }
  document.getElementById('rescueModalClose').addEventListener('click', closeRescueModal);
  document.getElementById('rescueCloseBtn').addEventListener('click', closeRescueModal);
  document.getElementById('rescueModal').addEventListener('click', e => { if (e.target.id === 'rescueModal') closeRescueModal(); });

  // ---------------- V4.3 FEATURE C: STAMP MEMORY CARD ----------------
  let activeMemCountryId = null;
  let editingMemPhoto = '';
  let photoRevision = 0;

  let activeVisitIndex = 0;
  function openStampMemoryModal(cid, visitIndex = 0) {
    activeVisitIndex = visitIndex;
    activeMemCountryId = cid;
    photoRevision++;
    const meta = getCountryMeta(cid);
    const date = visitIndex ? state.countries[cid].returnVisits[visitIndex-1].date : state.visitedDates[cid];
    const mem = visitMemory(cid,visitIndex) || { note:'', photo:'' };

    document.getElementById('memFlag').textContent = meta.flag;
    document.getElementById('memTitle').textContent = state.appLang === 'vi' ? meta.name : meta.en;
    document.getElementById('memCode').textContent = getCountryStampCode(meta);

    datePicker('memVisit','mem',date);
    document.getElementById('memNoteInput').value = mem.note || '';
    editingMemPhoto = mem.photo || '';
    syncMemPhotoUI();
    document.getElementById('stampMemoryModal').classList.add('open');
  }

  function syncMemPhotoUI() {
    const img = document.getElementById('memPhotoPreview');
    const del = document.getElementById('memPhotoDeleteBtn');
    if (editingMemPhoto) {
      img.src = editingMemPhoto;
      img.classList.add('show');
      del.style.display = 'inline-flex';
    } else {
      img.removeAttribute('src');
      img.classList.remove('show');
      del.style.display = 'none';
    }
  }

  document.getElementById('memPhotoInput').addEventListener('change', e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const revision = ++photoRevision;
    const url = URL.createObjectURL(file);
    const img = new Image();
    const save = document.getElementById('memSaveBtn');
    save.disabled = true;
    function finishRead() {
      URL.revokeObjectURL(url);
      if (revision === photoRevision) save.disabled = false;
    }
    img.onload = () => {
      try {
        if (revision !== photoRevision || !activeMemCountryId) return;
        const ratio = Math.min(1, 400 / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.naturalWidth * ratio));
        c.height = Math.max(1, Math.round(img.naturalHeight * ratio));
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        editingMemPhoto = c.toDataURL('image/jpeg', 0.65);
        syncMemPhotoUI();
      } catch (err) {
        showToast('Không thể xử lý ảnh. Hãy chọn một ảnh nhỏ hơn.');
      } finally { finishRead(); }
    };
    img.onerror = () => {
      if (revision === photoRevision) showToast('Không thể đọc ảnh này.');
      finishRead();
    };
    img.src = url;
    e.target.value = '';
  });

  document.getElementById('memPhotoDeleteBtn').addEventListener('click', () => {
    photoRevision++;
    document.getElementById('memSaveBtn').disabled = false;
    editingMemPhoto = '';
    syncMemPhotoUI();
  });

  function closeStampMemoryModal() {
    document.getElementById('stampMemoryModal').classList.remove('open');
    activeMemCountryId = null;
    photoRevision++;
    document.getElementById('memSaveBtn').disabled = false;
  }
  document.getElementById('memModalClose').addEventListener('click', closeStampMemoryModal);
  document.getElementById('memCancelBtn').addEventListener('click', closeStampMemoryModal);
  document.getElementById('stampMemoryModal').addEventListener('click', e => { if (e.target.id === 'stampMemoryModal') closeStampMemoryModal(); });

  document.getElementById('memSaveBtn').addEventListener('click', () => {
    if (!activeMemCountryId) return;
    const date = readDate('mem');
    const note = document.getElementById('memNoteInput').value.trim();
    const oldPhoto = visitMemory(activeMemCountryId, activeVisitIndex)?.photo;
    const memory = note || editingMemPhoto ? { note, photo: editingMemPhoto } : null;
    if (activeVisitIndex) {
      const visit = state.countries[activeMemCountryId]?.returnVisits?.[activeVisitIndex-1];
      if (!visit) return;
      visit.date = date;
      if (memory) visit.memory = memory;
      else delete visit.memory;
    } else {
      state.visitedDates[activeMemCountryId] = date;
      if (memory) state.stampMemories[activeMemCountryId] = memory;
      else delete state.stampMemories[activeMemCountryId];
    }

    if (saveState()) {
      showToast(t('savedOk'));
    } else if (memory && editingMemPhoto && editingMemPhoto !== oldPhoto) {
      if (oldPhoto) memory.photo = oldPhoto;
      else delete memory.photo;
      if (saveState()) showToast('Đã lưu ngày và ghi chú. Ảnh mới không đủ chỗ lưu.', 5500);
    }
    renderStampModalContent();
    if (document.getElementById('stampPreviewWrap').style.display !== 'none') generateStampPNG();
    resetVisitPlayback();
    closeStampMemoryModal();
  });


  // ---------------- V5.0: FOG OF WAR & JOINT MAP ----------------
  let fogOfWarOn = false;
  let lastDuelFriend = null;
  let jointFriend = null;
  let jointFriendSet = new Set();

  document.getElementById('gFogBtn').addEventListener('click', e => {
    fogOfWarOn = !fogOfWarOn;
    e.currentTarget.classList.toggle('active', fogOfWarOn);
    scheduleGlobeDraw();
  });

  document.getElementById('duelJointGlobeBtn').addEventListener('click', () => {
    if (!lastDuelFriend) return;
    jointFriend = lastDuelFriend;
    jointFriendSet = new Set(lastDuelFriend.c);
    const b = document.getElementById('jointModeBanner');
    const txt = document.getElementById('jointModeText');
    txt.innerHTML = `Quả cầu đôi: <span style="color:#34d399">● Bạn</span> · <span style="color:#38bdf8">● ${escapeHtml(jointFriend.n)}</span> · <span style="color:#f3d98b">● Chung</span>`;
    b.classList.add('show');
    closeDuelModal();
    switchTab('map');
    scheduleGlobeDraw();
  });

  document.getElementById('jointExitBtn').addEventListener('click', () => {
    jointFriend = null;
    jointFriendSet = new Set();
    document.getElementById('jointModeBanner').classList.remove('show');
    scheduleGlobeDraw();
  });

  // ---------------- V5.0: LOCAL ADDRESS SAVE + MYMEMORY QUICK TRANSLATE ----------------
  document.getElementById('rescueLocalAddrInput').addEventListener('input', e => {
    const id = state.trip.destId || '156';
    if (!state.rescueByCountry) state.rescueByCountry = {};
    state.rescueByCountry[id] = { ...(state.rescueByCountry[id] || {}), localAddr: e.target.value };
    saveState();
  });

  document.getElementById('btnTranslateAddr').addEventListener('click', async () => {
    const id = state.trip.destId || '156';
    const meta = getCountryMeta(id);
    const src = (document.getElementById('rescueHotelInput').value || '').trim();
    if (!src) { showToast('Hãy nhập tên/địa chỉ khách sạn trước nhé'); return; }
    const targetLang = (meta.lang || 'en').slice(0, 2);
    const btn = document.getElementById('btnTranslateAddr');
    if (btn.disabled) return;
    const orig = btn.textContent;
    const dest = document.getElementById('rescueLocalAddrInput');
    const originalAddress = dest.value;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    btn.disabled = true;
    btn.textContent = '...';
    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(src)}&langpair=vi|${targetLang}`;
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      const tr = data?.responseData?.translatedText;
      if (id !== (state.trip.destId || '156') || src !== document.getElementById('rescueHotelInput').value.trim() ||
          dest.value !== originalAddress) return;
      if (typeof tr === 'string' && tr.trim()) {
        dest.value = tr;
        if (!state.rescueByCountry) state.rescueByCountry = {};
        state.rescueByCountry[id] = { ...(state.rescueByCountry[id] || {}), localAddr: tr };
        saveState();
        showToast('Đã dịch nhanh địa chỉ');
      } else throw new Error('Empty');
    } catch (e) {
      showToast(controller.signal.aborted ? 'Dịch quá 8 giây. Hãy thử lại khi mạng ổn định.' :
        'Không dịch tự động được — hãy dán địa chỉ bản địa từ app đặt phòng nhé');
    } finally {
      clearTimeout(timeout);
      btn.disabled = false;
      btn.textContent = orig;
    }
  });

  // ---------------- V5.0: TIME CAPSULE (LETTER TO SELF) ----------------
  function renderTimeCapsule() {
    const ed = document.getElementById('capsuleEditor');
    const sv = document.getElementById('capsuleSealedView');
    const ow = document.getElementById('capsuleOpenedWrap');
    if (!ed || !sv) return;
    if (state.timeCapsule && state.timeCapsule.text) {
      ed.style.display = 'none';
      sv.style.display = 'block';
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const openD = parseLocalDate(state.timeCapsule.openDate);
      const diff = openD ? Math.round((openD - today) / 86400000) : 0;
      if (openD && diff > 0) {
        document.getElementById('capsuleSealedTitle').textContent = 'Lá thư đã được niêm phong';
        document.getElementById('capsuleCountdownText').textContent = `Còn ${diff} ngày nữa mới đến ngày mở (${state.timeCapsule.openDate})`;
        ow.style.display = 'none';
        document.getElementById('capsulePreviewBtn').textContent = 'Mở thử xem trước';
      } else {
        document.getElementById('capsuleSealedTitle').textContent = 'Đã đến ngày mở lá thư của bạn!';
        document.getElementById('capsuleCountdownText').textContent = state.timeCapsule.openDate || '';
        document.getElementById('capsuleLetterBody').textContent = state.timeCapsule.text;
        ow.style.display = 'block';
        document.getElementById('capsulePreviewBtn').textContent = 'Ẩn / Gấp lại';
      }
    } else {
      ed.style.display = 'block';
      sv.style.display = 'none';
      const inpD = document.getElementById('capsuleOpenDate');
      if (inpD && !inpD.value) {
        const base = parseLocalDate(state.trip.departDate) || new Date();
        base.setDate(base.getDate() + 5);
        inpD.value = `${base.getFullYear()}-${String(base.getMonth()+1).padStart(2,'0')}-${String(base.getDate()).padStart(2,'0')}`;
      }
    }
  }

  document.getElementById('capsuleSealBtn').addEventListener('click', () => {
    const txt = (document.getElementById('capsuleMsgInput').value || '').trim();
    const dt = document.getElementById('capsuleOpenDate').value;
    if (!txt) { showToast('Hãy viết vài dòng gửi bản thân trước nhé'); return; }
    state.timeCapsule = { text: txt, openDate: dt };
    saveState();
    renderTimeCapsule();
    showToast('Đã niêm phong lá thư bằng dấu sáp vàng');
  });
  document.getElementById('capsulePreviewBtn').addEventListener('click', () => {
    const ow = document.getElementById('capsuleOpenedWrap');
    const body = document.getElementById('capsuleLetterBody');
    if (ow.style.display === 'none') {
      body.textContent = state.timeCapsule?.text || '';
      ow.style.display = 'block';
      document.getElementById('capsulePreviewBtn').textContent = 'Gấp lại';
    } else {
      ow.style.display = 'none';
      document.getElementById('capsulePreviewBtn').textContent = 'Mở thử xem trước';
    }
  });
  document.getElementById('capsuleRewriteBtn').addEventListener('click', () => {
    document.getElementById('capsuleMsgInput').value = state.timeCapsule?.text || '';
    document.getElementById('capsuleOpenDate').value = state.timeCapsule?.openDate || '';
    state.timeCapsule = null;
    saveState();
    renderTimeCapsule();
  });

  // ---------------- V5.0: MEMORY RECEIPT (RETRO BILL PNG 9:16) ----------------
  function haversineKm(c1, c2) {
    const toR = d => d * Math.PI / 180;
    const R = 6371;
    const dLat = toR(c2[1] - c1[1]);
    const dLon = toR(c2[0] - c1[0]);
    const a = Math.sin(dLat/2)**2 + Math.cos(toR(c1[1]))*Math.cos(toR(c2[1]))*Math.sin(dLon/2)**2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function generateReceiptPNG() {
    const W = 1080, H = 1920;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Warm dark outer backdrop with crisp thermal receipt paper centered
    ctx.fillStyle = '#0e1320'; ctx.fillRect(0, 0, W, H);
    const rx = 110, ry = 80, rw = W - 220, rh = H - 160;
    ctx.fillStyle = '#f8f4e8';
    roundRect(ctx, rx, ry, rw, rh, 12); ctx.fill();
    ctx.strokeStyle = 'rgba(20,20,20,0.18)'; ctx.lineWidth = 2; ctx.stroke();

    const traveler = (state.travelerName || 'Traveler').trim() || 'Traveler';
    const visitedIds = Object.keys(state.countries).filter(id => state.countries[id]?.status === 'visited');
    const st = computeStats();
    const home = [105.85, 21.02]; // Hanoi reference centroid for rough distance est.
    let estKm = 0;

    ctx.textAlign = 'center';
    ctx.fillStyle = '#18181b'; ctx.font = '800 42px ui-monospace, SFMono-Regular, monospace';
    ctx.fillText('MEMORY RECEIPT', W / 2, 185);
    ctx.font = '600 22px ui-monospace, SFMono-Regular, monospace';
    ctx.fillStyle = '#52525b';
    ctx.fillText('DIGITAL WORLD PASSPORT · NO. 2026', W / 2, 226);

    function dashLine(y) {
      ctx.save(); ctx.setLineDash([10, 8]); ctx.strokeStyle = '#a1a1aa'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(rx + 46, y); ctx.lineTo(rx + rw - 46, y); ctx.stroke(); ctx.restore();
    }
    dashLine(264);

    ctx.textAlign = 'left'; ctx.fillStyle = '#27272a'; ctx.font = '700 24px ui-monospace, monospace';
    ctx.fillText(`TRAVELER: ${traveler.toUpperCase()}`, rx + 48, 314);
    ctx.fillText('DATE:     DEC 2026', rx + 48, 352);
    dashLine(386);

    ctx.fillStyle = '#71717a'; ctx.font = '700 21px ui-monospace, monospace';
    ctx.fillText('QTY  DESTINATION', rx + 48, 430);
    ctx.textAlign = 'right'; ctx.fillText('YEAR', rx + rw - 48, 430);

    let y = 478;
    const entries = visitedIds.map(id => {
      const m = getCountryMeta(id);
      const vd = getVisitDateParsed(id);
      const feat = worldGeoFeatures.find(f => String(f.id || '').padStart(3, '0') === id);
      if (feat) {
        if (!feat._centroid) feat._centroid = d3.geoCentroid(feat);
        if (feat._centroid && !isNaN(feat._centroid[0])) estKm += haversineKm(home, feat._centroid);
      }
      return { code: getCountryStampCode(m), name: state.appLang === 'vi' ? m.name : m.en, year: vd.year };
    }).sort((a, b) => a.year.localeCompare(b.year));

    ctx.font = '600 24px ui-monospace, monospace';
    entries.slice(0, 22).forEach((en, idx) => {
      ctx.textAlign = 'left'; ctx.fillStyle = '#18181b';
      const num = String(idx + 1).padStart(2, '0');
      const shortNm = en.name.length > 20 ? en.name.slice(0, 19) + '…' : en.name;
      ctx.fillText(`${num}   ${en.code} · ${shortNm}`, rx + 48, y);
      ctx.textAlign = 'right'; ctx.fillStyle = '#52525b';
      ctx.fillText(en.year, rx + rw - 48, y);
      y += 42;
    });
    if (!entries.length) {
      ctx.textAlign = 'center'; ctx.fillStyle = '#71717a';
      ctx.fillText('(NO STAMPS RECORDED YET)', W / 2, y + 20);
      y += 80;
    }

    if (entries.length > 22) {
      ctx.textAlign = 'left';
      ctx.font = '600 22px -apple-system, sans-serif';
      ctx.fillStyle = '#52525b';
      ctx.fillText(`+${entries.length - 22} quốc gia khác`, rx + 48, y);
    }
    const totalY = Math.max(1380, y + 40);
    dashLine(totalY);
    ctx.font = '800 28px ui-monospace, monospace';
    ctx.textAlign = 'left'; ctx.fillStyle = '#18181b'; ctx.fillText('TOTAL COUNTRIES', rx + 48, totalY + 56);
    ctx.textAlign = 'right'; ctx.fillText(String(st.countriesVisited), rx + rw - 48, totalY + 56);

    ctx.font = '700 24px ui-monospace, monospace';
    ctx.textAlign = 'left'; ctx.fillStyle = '#3f3f46'; ctx.fillText('TOTAL STAMPS / REGIONS', rx + 48, totalY + 100);
    ctx.textAlign = 'right'; ctx.fillText(`${visitedIds.length} / ${st.regionsVisited}`, rx + rw - 48, totalY + 100);

    ctx.textAlign = 'left'; ctx.fillText('EST. DISTANCE (FROM VN)', rx + 48, totalY + 142);
    ctx.textAlign = 'right'; ctx.fillText(`~${estKm.toLocaleString('en-US')} KM`, rx + rw - 48, totalY + 142);

    dashLine(totalY + 180);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#18181b'; ctx.font = '700 24px ui-monospace, monospace';
    ctx.fillText('THANK YOU FOR TRAVELING', W / 2, totalY + 236);
    ctx.fillStyle = '#71717a'; ctx.font = '600 20px ui-monospace, monospace';
    ctx.fillText('COLLECT MOMENTS · NOT THINGS', W / 2, totalY + 272);

    const url = canvas.toDataURL('image/png');
    document.getElementById('receiptPreviewImg').src = url;
    document.getElementById('receiptDownloadLink').href = url;
  }

  document.getElementById('btnOpenReceipt').addEventListener('click', () => {
    generateReceiptPNG();
    document.getElementById('receiptModal').classList.add('open');
  });
  function closeReceiptModal() { document.getElementById('receiptModal').classList.remove('open'); }
  document.getElementById('receiptModalClose').addEventListener('click', closeReceiptModal);
  document.getElementById('receiptCloseBtn').addEventListener('click', closeReceiptModal);
  document.getElementById('receiptModal').addEventListener('click', e => { if (e.target.id === 'receiptModal') closeReceiptModal(); });


  // ---------------- V5.0: SUBSTANTIAL PHRASEBOOK EXPANSION ----------------
  PHRASES.push(
    // Vietnamese (extra 10 -> 18+)
    { id: 'v5_vi_1', lang: 'vi', cat: 'border', vi: 'Tôi đến du lịch tự túc', native: 'Tôi đến du lịch tự túc.', py: 'Toi den du lich tu tuc.', hint: 'Visiting for leisure', kw: 'airport' },
    { id: 'v5_vi_2', lang: 'vi', cat: 'border', vi: 'Hành lý của tôi bị thất lạc', native: 'Hành lý của tôi bị thất lạc.', py: 'Hanh ly cua toi bi that lac.', hint: 'My luggage is lost', kw: 'baggage' },
    { id: 'v5_vi_3', lang: 'vi', cat: 'greet', vi: 'Ở đây có Wi-Fi miễn phí không?', native: 'Ở đây có Wi-Fi miễn phí không?', py: 'O day co Wi-Fi mien phi khong?', hint: 'Free Wi-Fi?', kw: 'wifi' },
    { id: 'v5_vi_4', lang: 'vi', cat: 'transit', vi: 'Mất bao lâu để đến sân bay?', native: 'Mất bao lâu để đến sân bay?', py: 'Mat bao lau de den san bay?', hint: 'How far to airport?', kw: 'airport' },
    { id: 'v5_vi_5', lang: 'vi', cat: 'food', vi: 'Tôi bị dị ứng hải sản / đậu phộng', native: 'Tôi bị dị ứng hải sản / đậu phộng.', py: 'Toi bi di ung hai san / dau phong.', hint: 'Allergy seafood/peanut', kw: 'allergy' },
    { id: 'v5_vi_6', lang: 'vi', cat: 'food', vi: 'Tính tiền giúp tôi nhé', native: 'Tính tiền giúp tôi nhé.', py: 'Tinh tien giup toi nhe.', hint: 'Check please', kw: 'bill pay' },
    { id: 'v5_vi_7', lang: 'vi', cat: 'hotel', vi: 'Cho tôi gửi hành lý trước giờ nhận phòng', native: 'Cho tôi gửi hành lý trước giờ nhận phòng.', py: 'Cho toi gui hanh ly truoc gio nhan phong.', hint: 'Leave luggage', kw: 'luggage' },
    { id: 'v5_vi_8', lang: 'vi', cat: 'shop', vi: 'Có size lớn hơn / nhỏ hơn không?', native: 'Có size lớn hơn / nhỏ hơn không?', py: 'Co size lon hon / nho hon khong?', hint: 'Bigger/smaller size?', kw: 'size' },
    { id: 'v5_vi_9', lang: 'vi', cat: 'help', vi: 'Điện thoại tôi sắp hết pin', native: 'Điện thoại tôi sắp hết pin.', py: 'Dien thoai toi sap het pin.', hint: 'Low battery', kw: 'battery' },
    { id: 'v5_vi_10', lang: 'vi', cat: 'help', vi: 'Hiệu thuốc / bệnh viện gần nhất ở đâu?', native: 'Hiệu thuốc / bệnh viện gần nhất ở đâu?', py: 'Hieu thuoc / benh vien gan nhat o dau?', hint: 'Pharmacy/hospital?', kw: 'doctor' },

    // English (extra 10 -> 19+)
    { id: 'v5_en_1', lang: 'en', cat: 'border', vi: 'Hành lý của tôi chưa ra trên băng chuyền', native: 'My luggage has not arrived on the belt.', py: '/maɪ ˈlʌɡɪdʒ hæz nɒt əˈraɪvd/', hint: 'Mai lắc-gịt hez nót ơ-rai-vơ', kw: 'luggage' },
    { id: 'v5_en_2', lang: 'en', cat: 'border', vi: 'Cửa lên máy bay ở đâu?', native: 'Where is the boarding gate?', py: '/weər ɪz ðə ˈbɔːrdɪŋ ɡeɪt/', hint: 'Que iz đơ bo-đinh gết?', kw: 'gate' },
    { id: 'v5_en_3', lang: 'en', cat: 'transit', vi: 'Dừng ở góc đường này giúp tôi', native: 'Please drop me off at this corner.', py: '/pliːz drɒp miː ɒf æt ðɪs ˈkɔːrnər/', hint: 'Pliz đróp mi óp ét đis co-nơ', kw: 'taxi' },
    { id: 'v5_en_4', lang: 'en', cat: 'greet', vi: 'Mật khẩu Wi-Fi là gì vậy?', native: 'What is the Wi-Fi password?', py: '/wɒt ɪz ðə waɪ faɪ ˈpæswɜːrd/', hint: 'Quát iz đơ quai-fai pát-uớt?', kw: 'wifi' },
    { id: 'v5_en_5', lang: 'en', cat: 'food', vi: 'Tôi bị dị ứng hải sản / đậu phộng', native: 'I am allergic to seafood / peanuts.', py: '/aɪ æm əˈlɜːrdʒɪk tuː ˈsiːfuːd/', hint: 'Ai am ơ-lơ-gi-k tu xi-phút', kw: 'allergy' },
    { id: 'v5_en_6', lang: 'en', cat: 'food', vi: 'Cho tôi mang về nhé', native: 'Can I get this to go / takeaway?', py: '/kæn aɪ ɡet ðɪs tuː ɡoʊ/', hint: 'Ken ai gét đis tu gâu?', kw: 'takeaway' },
    { id: 'v5_en_7', lang: 'en', cat: 'hotel', vi: 'Phòng có nhận trả trễ (late check-out) không?', native: 'Is late check-out available?', py: '/ɪz leɪt tʃek aʊt əˈveɪləbəl/', hint: 'Iz lết chéc-ao ơ-vây-lơ-bồ?', kw: 'checkout' },
    { id: 'v5_en_8', lang: 'en', cat: 'shop', vi: 'Có hoàn thuế cho khách du lịch không?', native: 'Do you offer tax refund for tourists?', py: '/duː juː ˈɒfər tæks ˈriːfʌnd/', hint: 'Đu du óp-phơ téc ri-phân?', kw: 'tax' },
    { id: 'v5_en_9', lang: 'en', cat: 'help', vi: 'Cho tôi sạc nhờ điện thoại một chút', native: 'Could I charge my phone for a moment?', py: '/kʊd aɪ tʃɑːrdʒ maɪ foʊn/', hint: 'Cút ai chạc mai phôn?', kw: 'battery' },
    { id: 'v5_en_10', lang: 'en', cat: 'help', vi: 'Gọi giúp tôi bác sĩ / cấp cứu nhé', native: 'Please call a doctor / ambulance.', py: '/pliːz kɔːl ə ˈdɒktər/', hint: 'Pliz con ơ đúc-tơ', kw: 'medical' },

    // Japanese (extra 12 -> 20+)
    { id: 'v5_ja_1', lang: 'ja', cat: 'border', vi: 'Tôi đến Nhật để du lịch', native: '観光で来ました。', py: 'Kankō de kimashita.', hint: 'Can-cô đê ki-ma-si-ta', kw: 'airport' },
    { id: 'v5_ja_2', lang: 'ja', cat: 'border', vi: 'Chỗ mua thẻ Suica / IC ở đâu?', native: 'SuicaなどのICカードはどこで買えますか？', py: 'Suica nado no IC kādo wa doko de kaemasu ka?', hint: 'Su-i-ca ca-đô ua đô-cô đê cai-ma-sư ka?', kw: 'suica' },
    { id: 'v5_ja_3', lang: 'ja', cat: 'greet', vi: 'Có Wi-Fi miễn phí không?', native: '無料Wi-Fiはありますか？', py: 'Muryō Wi-Fi wa arimasu ka?', hint: 'Mư-ryô quai-fai ua a-ri-ma-sư ka?', kw: 'wifi' },
    { id: 'v5_ja_4', lang: 'ja', cat: 'transit', vi: 'Tàu này có đi đến sân bay không?', native: 'この電車は空港に行きますか？', py: 'Kono densha wa kūkō ni ikimasu ka?', hint: 'Cô-nô đên-sa ua cư-cô ni i-ki-ma-sư ka?', kw: 'train' },
    { id: 'v5_ja_5', lang: 'ja', cat: 'food', vi: 'Tôi bị dị ứng hải sản', native: '海鮮アレルギーがあります。', py: 'Kaisen arerugī ga arimasu.', hint: 'Cai-xên a-rê-rư-gi ga a-ri-ma-sư', kw: 'allergy' },
    { id: 'v5_ja_6', lang: 'ja', cat: 'food', vi: 'Cho tôi ít đá / không đá', native: '氷少なめ／抜きでお願いします。', py: 'Kōri sukuname / nuki de onegaishimasu.', hint: 'Cô-ri nư-ki đê ô-nê-gai-si-ma-sư', kw: 'ice' },
    { id: 'v5_ja_7', lang: 'ja', cat: 'food', vi: 'Gói mang về giúp tôi', native: 'テイクアウトでお願いします。', py: 'Teikuauto de onegaishimasu.', hint: 'Tê-i-cư-au-tô đê ô-nê-gai-si-ma-sư', kw: 'takeout' },
    { id: 'v5_ja_8', lang: 'ja', cat: 'hotel', vi: 'Cho tôi gửi hành lý đến chiều', native: '夕方まで荷物を預かってもらえますか？', py: 'Yūgata made nimotsu o azukatte moraemasu ka?', hint: 'Ni-mô-tsư ô a-zư-cat-tê mô-rae-ma-sư ka?', kw: 'luggage' },
    { id: 'v5_ja_9', lang: 'ja', cat: 'shop', vi: 'Có thể trả bằng thẻ / Apple Pay không?', native: 'クレジットカードは使えますか？', py: 'Kurejitto kādo wa tsukaemasu ka?', hint: 'Cư-rê-git-tô ca-đô ua tsư-cae-ma-sư ka?', kw: 'card' },
    { id: 'v5_ja_10', lang: 'ja', cat: 'shop', vi: 'Cho tôi xem cái màu khác / size khác', native: '別のサイズや色はありますか？', py: 'Betsu no saizu ya iro wa arimasu ka?', hint: 'Bê-tsư nô sai-zư ua a-ri-ma-sư ka?', kw: 'size' },
    { id: 'v5_ja_11', lang: 'ja', cat: 'help', vi: 'Hiệu thuốc gần nhất ở đâu?', native: '一番近い薬局はどこですか？', py: 'Ichiban chikai yakkyoku wa doko desu ka?', hint: 'Yắc-kyô-cư ua đô-cô đê-sư ka?', kw: 'pharmacy' },
    { id: 'v5_ja_12', lang: 'ja', cat: 'help', vi: 'Điện thoại tôi sắp hết pin', native: '携帯の充電がなくなりそうです。', py: 'Keitai no jūden ga nakunari sō desu.', hint: 'Chư-đên ga na-cư-na-ri xô đê-sư', kw: 'battery' },

    // Korean (extra 12 -> 20+)
    { id: 'v5_ko_1', lang: 'ko', cat: 'border', vi: 'Tôi đến Hàn Quốc du lịch', native: '여행하러 왔어요.', py: 'Yeohaenghareo wasseoyo.', hint: 'Yơ-hêng ha-rơ uát-xơ-yô', kw: 'airport' },
    { id: 'v5_ko_2', lang: 'ko', cat: 'border', vi: 'Mua / nạp thẻ T-money ở đâu?', native: '티머니 카드는 어디서 사요/충전해요?', py: 'T-money kadeuneun eodiseo sayo?', hint: 'Ti-mơ-ni ka-đư-nưn ơ-đi-xơ xa-yô?', kw: 'tmoney' },
    { id: 'v5_ko_3', lang: 'ko', cat: 'greet', vi: 'Mật khẩu Wi-Fi là gì?', native: '와이파이 비밀번호가 뭐예요?', py: 'Waipai bimilbeonhoga mwoyeyo?', hint: 'Quai-pai bi-min-bơn-hô-ga muô-yê-yô?', kw: 'wifi' },
    { id: 'v5_ko_4', lang: 'ko', cat: 'transit', vi: 'Tàu này có đi sân bay Incheon không?', native: '이 열차 인천공항 가나요?', py: 'I yeolcha Incheongonghang ganayo?', hint: 'I yôn-cha In-chơn-công-hang ca-na-yô?', kw: 'airport' },
    { id: 'v5_ko_5', lang: 'ko', cat: 'food', vi: 'Đừng cho cay nhé', native: '안 맵게 해 주세요.', py: 'An maepge hae juseyo.', hint: 'An mép-kê he chu-sê-yô', kw: 'spicy' },
    { id: 'v5_ko_6', lang: 'ko', cat: 'food', vi: 'Tôi không ăn thịt heo / bị dị ứng', native: '돼지고기는 못 먹어요 / 알레르기가 있어요.', py: 'Dwaejigogineun mot meogeoyo.', hint: 'Thuê-chi-kô-ki-nưn mốt mớc-ơ-yô', kw: 'allergy' },
    { id: 'v5_ko_7', lang: 'ko', cat: 'food', vi: 'Cho tôi mang về (take-out)', native: '포장해 주세요.', py: 'Pojanghae juseyo.', hint: 'Pô-chang-he chu-sê-yô', kw: 'takeout' },
    { id: 'v5_ko_8', lang: 'ko', cat: 'hotel', vi: 'Cho tôi gửi vali ở lễ tân', native: '체크인 전에 짐 좀 맡길 수 있나요?', py: 'Jim jom matgil su innayo?', hint: 'Chim chôm mát-kil xu ít-na-yô?', kw: 'luggage' },
    { id: 'v5_ko_9', lang: 'ko', cat: 'shop', vi: 'Có được hoàn thuế (Tax refund) không?', native: '텍스 리펀 되나요?', py: 'Tekseu ripeon doenayo?', hint: 'Tếch-xư ri-phơn tuê-na-yô?', kw: 'tax' },
    { id: 'v5_ko_10', lang: 'ko', cat: 'shop', vi: 'Có size lớn hơn không?', native: '더 큰 사이즈 있나요?', py: 'Deo keun saijeu innayo?', hint: 'Tơ khưn xa-i-chư ít-na-yô?', kw: 'size' },
    { id: 'v5_ko_11', lang: 'ko', cat: 'help', vi: 'Hiệu thuốc gần nhất ở đâu?', native: '제일 가까운 약국이 어디예요?', py: 'Jeil gakkaun yakgugi eodiyeyo?', hint: 'Yắc-kúc-i ơ-đi-yê-yô?', kw: 'pharmacy' },
    { id: 'v5_ko_12', lang: 'ko', cat: 'help', vi: 'Mượn sạc dự phòng / ổ cắm ở đâu?', native: '보조배터리 대여나 충전 어디서 해요?', py: 'Bojobaeteori chungjeon eodiseo haeyo?', hint: 'Pô-chô be-tơ-ri chung-chơn ơ-đi-xơ he-yô?', kw: 'battery' },

    // Thai (extra 12 -> 20+)
    { id: 'v5_th_1', lang: 'th', cat: 'border', vi: 'Tôi đến du lịch', native: 'มาเที่ยวครับ/ค่ะ', py: 'Ma thiao khrap/kha.', hint: 'Ma thiêu khráp/khạ', kw: 'airport' },
    { id: 'v5_th_2', lang: 'th', cat: 'transit', vi: 'Bật đồng hồ tính tiền (meter) nhé', native: 'เปิดมิเตอร์ด้วยนะครับ/คะ', py: 'Poet miter duai na khrap/kha.', hint: 'Pớt mi-tơ đuôi ná khráp/khạ', kw: 'taxi' },
    { id: 'v5_th_3', lang: 'th', cat: 'greet', vi: 'Mật khẩu Wi-Fi là gì?', native: 'รหัส Wi-Fi อะไรครับ/คะ?', py: 'Rahat Wi-Fi arai khrap/kha?', hint: 'Ra-hát quai-fai a-rai?', kw: 'wifi' },
    { id: 'v5_th_4', lang: 'th', cat: 'food', vi: 'Không cay, không đường giúp tôi', native: 'ไม่เผ็ด ไม่หวานครับ/ค่ะ', py: 'Mai phet mai wan khrap/kha.', hint: 'Mại phết mại oan', kw: 'spicy' },
    { id: 'v5_th_5', lang: 'th', cat: 'food', vi: 'Tôi bị dị ứng hải sản', native: 'ผม/ฉันแพ้อาหารทะเล', py: 'Phae ahan thale.', hint: 'Phé a-hản tha-lê', kw: 'allergy' },
    { id: 'v5_th_6', lang: 'th', cat: 'food', vi: 'Gói mang về giúp tôi', native: 'ใส่ถุงกลับบ้านครับ/ค่ะ', py: 'Sai thung klap ban khrap/kha.', hint: 'Xài thùng clắp ban', kw: 'takeout' },
    { id: 'v5_th_7', lang: 'th', cat: 'food', vi: 'Tính tiền nhé', native: 'เก็บเงินด้วยครับ/ค่ะ', py: 'Kep ngoen duai khrap/kha.', hint: 'Kếp ngân đuôi', kw: 'bill' },
    { id: 'v5_th_8', lang: 'th', cat: 'hotel', vi: 'Cho tôi gửi hành lý trước giờ check-in', native: 'ฝากกระเป๋าไว้ก่อนได้ไหมครับ/ค่ะ?', py: 'Fak krapao wai kon dai mai?', hint: 'Phác crạ-pảo oai cón đai mải?', kw: 'luggage' },
    { id: 'v5_th_9', lang: 'th', cat: 'shop', vi: 'Có quẹt thẻ không?', native: 'รับบัตรเครดิตไหมครับ/คะ?', py: 'Rap bat khredit mai khrap/kha?', hint: 'Ráp bắt khrê-đít mải?', kw: 'card' },
    { id: 'v5_th_10', lang: 'th', cat: 'shop', vi: 'Có hoàn thuế VAT không?', native: 'ขอ VAT Refund ได้ไหมครับ/ค่ะ?', py: 'Kho VAT Refund dai mai?', hint: 'Khỏ VAT Refund đai mải?', kw: 'tax' },
    { id: 'v5_th_11', lang: 'th', cat: 'help', vi: 'Hiệu thuốc / bệnh viện gần nhất ở đâu?', native: 'ร้านขายยา / โรงพยาบาลใกล้ที่สุดอยู่ที่ไหน?', py: 'Ran khai ya / rong phayaban yu thi nai?', hint: 'Rán khải da yu thi nải?', kw: 'pharmacy' },
    { id: 'v5_th_12', lang: 'th', cat: 'help', vi: 'Điện thoại tôi hết pin', native: 'แบตโทรศัพท์หมดแล้วครับ/ค่ะ', py: 'Baet tho-rasap mot laeo.', hint: 'Bét thô-rạ-sắp mốt léo', kw: 'battery' }
  );

  // Add 4 extra practical phrases to every remaining language so ALL 21 hit 10-12+ phrases
  const EXTRA_PACK = {
    fr: [['Có Wi-Fi không?','Avez-vous le Wi-Fi ?','A-vê vu lơ quai-fai?','wifi'],['Cho tôi hóa đơn','L’addition, s’il vous plaît.','La-đi-xi-ông, xiu vu plê','bill'],['Không cay giúp tôi','Pas épicé, s’il vous plaît.','Pa ê-pi-xê','spicy'],['Mua vé ở đâu?','Où acheter un billet ?','U ách-tê ơ bi-ê?','ticket']],
    es: [['Có Wi-Fi không?','¿Tienen Wi-Fi?','Tiê-nên quai-fai?','wifi'],['Cho tôi hóa đơn','La cuenta, por favor.','La cuên-ta, por pha-vor','bill'],['Không cay giúp tôi','Sin picante, por favor.','Xin pi-can-tê','spicy'],['Mua vé ở đâu?','¿Dónde compro el boleto?','Đôn-đê côm-prô en bô-lê-tô?','ticket']],
    de: [['Có Wi-Fi không?','Gibt es WLAN?','Gíp ét vê-lan?','wifi'],['Cho tôi hóa đơn','Die Rechnung, bitte.','Đi réch-nung, bi-tơ','bill'],['Đi sân bay','Zum Flughafen, bitte.','Zum phlúc-ha-phơn','airport'],['Mua vé ở đâu?','Wo kaufe ich ein Ticket?','Vô cau-phơ ích ain ti-két?','ticket']],
    it: [['Có Wi-Fi không?','C’è il Wi-Fi?','Chê in quai-fai?','wifi'],['Cho tôi hóa đơn','Il conto, per favore.','In côn-tô, pơ pha-vô-rê','bill'],['Đi sân bay','All’aeroporto, per favore.','A-la-ê-rô-por-tô','airport'],['Mua vé ở đâu?','Dove compro il biglietto?','Đô-vê côm-prô in bi-li-ét-tô?','ticket']],
    pt: [['Có Wi-Fi không?','Tem Wi-Fi?','Têng quai-fai?','wifi'],['Cho tôi hóa đơn','A conta, por favor.','A côn-ta, por pha-vor','bill'],['Đi sân bay','Para o aeroporto, por favor.','Pa-ra ô a-ê-rô-por-tô','airport'],['Không cay giúp tôi','Sem pimenta, por favor.','Xêm pi-mên-ta','spicy']],
    nl: [['Có Wi-Fi không?','Is er Wi-Fi?','Ít ơ quai-fai?','wifi'],['Cho tôi hóa đơn','De rekening, alstublieft.','Đơ rê-kơ-ninh','bill'],['Đi sân bay','Naar de luchthaven, graag.','Na đơ lúc-ha-vơn','airport'],['Mua vé ở đâu?','Waar koop ik een kaartje?','Va côp ích ên ca-chiơ?','ticket']],
    ru: [['Có Wi-Fi không?','Здесь есть Wi-Fi?','Zdes yest Wi-Fi?','wifi'],['Cho tôi hóa đơn','Счёт, пожалуйста.','Schyot, pozhaluysta.','bill'],['Đi sân bay','В аэропорт, пожалуйста.','V aeroport, pozhaluysta.','airport'],['Không cay giúp tôi','Не острое, пожалуйста.','Ne ostroye, pozhaluysta.','spicy']],
    tr: [['Có Wi-Fi không?','Wi-Fi var mı?','Quai-fai va mư?','wifi'],['Cho tôi hóa đơn','Hesap lütfen.','Hê-xáp lút-phên','bill'],['Đi sân bay','Havalimanına lütfen.','Ha-va-li-ma-nư-na','airport'],['Không cay giúp tôi','Acısız olsun lütfen.','A-giư-xưz ôn-xun','spicy']],
    hi: [['Có Wi-Fi không?','क्या यहाँ Wi-Fi है?','Kya yahan Wi-Fi hai?','wifi'],['Cho tôi hóa đơn','बिल दीजिए।','Bill dijiye.','bill'],['Đi sân bay','एयरपोर्ट ले चलिए।','Airport le chaliye.','airport'],['Không cay giúp tôi','तीखा नहीं चाहिए।','Tikha nahin chahiye.','spicy']],
    id: [['Có Wi-Fi không?','Ada Wi-Fi gratis?','A-đa quai-fai gra-tít?','wifi'],['Cho tôi hóa đơn','Minta tagihan.','Min-ta ta-gi-han','bill'],['Đi sân bay','Tolong antar ke bandara.','An-ta cơ ban-đa-ra','airport'],['Không cay giúp tôi','Jangan pedas ya.','Chang-an pơ-đát da','spicy']],
    ms: [['Có Wi-Fi không?','Ada Wi-Fi percuma?','A-đa quai-fai pơ-chu-ma?','wifi'],['Cho tôi hóa đơn','Minta bil.','Min-ta bin','bill'],['Đi sân bay','Hantar ke lapangan terbang.','Han-ta cơ la-pang-an','airport'],['Không cay giúp tôi','Tak mahu pedas.','Tác ma-hu pơ-đát','spicy']],
    tl: [['Có Wi-Fi không?','May Wi-Fi po ba?','Mai quai-fai pô ba?','wifi'],['Cho tôi hóa đơn','Bill po, salamat.','Bin pô, xa-la-mát','bill'],['Đi sân bay','Sa airport po.','Xa e-pót pô','airport'],['Không cay giúp tôi','Huwag maanghang po.','Hoác ma-ang-hang pô','spicy']],
    km: [['Có Wi-Fi không?','មាន Wi-Fi ទេ?','Mean Wi-Fi te?','wifi'],['Cho tôi hóa đơn','សុំគិតលុយ','Som ket loy.','bill'],['Đi sân bay','ទៅព្រលានយន្តហោះ','Tov pro-lean yont-hoh.','airport'],['Không cay giúp tôi','អត់ហិរទេ','Ot her te.','spicy']],
    lo: [['Có Wi-Fi không?','ມີ Wi-Fi ບໍ່?','Mi Wi-Fi bo?','wifi'],['Cho tôi hóa đơn','ເກັບເງິນແດ່','Kep ngoen dae.','bill'],['Đi sân bay','ໄປສະໜາມບິນ','Pai sa-nam bin.','airport'],['Không cay giúp tôi','ບໍ່ເຜັດ','Bo phet.','spicy']],
    ar: [['Có Wi-Fi không?','هل يوجد واي فاي؟','Hal yujad Wi-Fi?','wifi'],['Cho tôi hóa đơn','الحساب من فضلك.','Al-hisab min fadlik.','bill'],['Đi sân bay','إلى المطار من فضلك.','Ila al-matar min fadlik.','airport'],['Không cay giúp tôi','بدون فلفل حار.','Bidun filfil har.','spicy']]
  };
  const EXTRA_CATS = ['greet', 'pay', 'transit', 'food'];
  Object.entries(EXTRA_PACK).forEach(([lg, rows]) => {
    rows.forEach((r, i) => {
      PHRASES.push({ id: `v5_${lg}_${i+1}`, lang: lg, cat: EXTRA_CATS[i], vi: r[0], native: r[1], py: r[2], hint: r[2], kw: r[3] });
    });
  });

  // ---------------- BOOT ----------------
  migrateVisits();
  renderWatermark();
  applyI18n();
  switchTab(state.activeTab || 'map');
  initGlobe();
  updateTimelapseUI();
  renderRescueCard();
  if (window.location.hash && window.location.hash.includes('duel=')) {
    const f = decodePassportCode(window.location.hash);
    if (f) openDuelModal(f);
  }
