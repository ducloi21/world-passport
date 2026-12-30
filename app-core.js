  // ---------------- STATE ----------------
  function safeClone(o) { return JSON.parse(JSON.stringify(o)); }

  // Old onboarding saved {year,month}. Use a canonical string everywhere,
  // including immediately after an older backup is restored.
  function normalizeVisitDate(value) {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      if (Object.keys(value).some(k => k !== 'year' && k !== 'month')) return null;
      const {year, month} = value;
      if (!['string','number'].includes(typeof year) || !/^\d{4}$/.test(String(year)) ||
          (month != null && !['string','number'].includes(typeof month))) return null;
      value = String(year) + (month == null || month === '' ? '' : '-' + String(month).padStart(2,'0'));
    }
    if (typeof value !== 'string') return null;
    const parts = /^([1-9]\d{3})(?:-(0[1-9]|1[0-2])(?:-(0[1-9]|[12]\d|3[01]))?)?$/.exec(value);
    if (!parts || (parts[3] && +parts[3] > new Date(+parts[1], +parts[2], 0).getDate())) return null;
    return value;
  }

  function loadState() {
    try {
      const rawV4 = localStorage.getItem(STORAGE_KEY_V4);
      if (rawV4) {
        const p = JSON.parse(rawV4);
        return {
          appLang: p.appLang || 'vi',
          activeTab: p.activeTab || 'map',
          watermarkOn: typeof p.watermarkOn === 'boolean' ? p.watermarkOn : true,
          travelerName: p.travelerName || 'Traveler',
          nationality: p.nationality || 'VN',
          onboarded: !!p.onboarded,
          tourDone: p.tourDone === true,
          includeAppLink: typeof p.includeAppLink === 'boolean' ? p.includeAppLink : false,
          storyFooter: typeof p.storyFooter === 'string' && p.storyFooter.trim() ? p.storyFooter.trim() : DEFAULT_STORY_FOOTER,
          countries: p.countries && typeof p.countries === 'object' ? p.countries : {},
          visitedDates: p.visitedDates && typeof p.visitedDates === 'object' ? p.visitedDates : {},
          rescueByCountry: p.rescueByCountry && typeof p.rescueByCountry === 'object' ? p.rescueByCountry : {},
          stampMemories: p.stampMemories && typeof p.stampMemories === 'object' ? p.stampMemories : {},
          timeCapsule: p.timeCapsule && typeof p.timeCapsule === 'object' ? p.timeCapsule : null,
          savedPhrases: Array.isArray(p.savedPhrases) ? p.savedPhrases : [],
          activeLang: p.activeLang || 'zh',
          trip: {
            destId: p.trip?.destId || '156',
            departDate: p.trip?.departDate || '',
            passportExp: p.trip?.passportExp || ''
          },
          checklistsByCountry: p.checklistsByCountry && typeof p.checklistsByCountry === 'object' ? p.checklistsByCountry : {}
        };
      }
      const rawV3 = localStorage.getItem(STORAGE_KEY_V3);
      if (rawV3) {
        const p = JSON.parse(rawV3);
        return {
          appLang: p.appLang || 'vi',
          activeTab: p.activeTab || 'map',
          watermarkOn: typeof p.watermarkOn === 'boolean' ? p.watermarkOn : true,
          travelerName: p.travelerName || 'Traveler',
          nationality: 'VN', onboarded: false, tourDone: false, includeAppLink: false,
          countries: p.countries && typeof p.countries === 'object' ? p.countries : {},
          visitedDates: p.visitedDates && typeof p.visitedDates === 'object' ? p.visitedDates : {},
          rescueByCountry: p.rescueByCountry && typeof p.rescueByCountry === 'object' ? p.rescueByCountry : {},
          stampMemories: p.stampMemories && typeof p.stampMemories === 'object' ? p.stampMemories : {},
          timeCapsule: p.timeCapsule && typeof p.timeCapsule === 'object' ? p.timeCapsule : null,
          savedPhrases: Array.isArray(p.savedPhrases) ? p.savedPhrases : [],
          activeLang: p.activeLang || 'zh',
          trip: {
            destId: p.trip?.destId || '156',
            departDate: p.trip?.departDate || '',
            passportExp: p.trip?.passportExp || ''
          },
          storyFooter: DEFAULT_STORY_FOOTER,
          checklistsByCountry: {}
        };
      }
      // Migrate v2
      const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
      if (rawV2) {
        const old = JSON.parse(rawV2);
        return {
          appLang: 'vi',
          activeTab: old.activeTab || 'map',
          watermarkOn: typeof old.watermarkOn === 'boolean' ? old.watermarkOn : true,
          nationality: 'VN', onboarded: false, tourDone: false, includeAppLink: false, storyFooter: DEFAULT_STORY_FOOTER,
          rescueByCountry: {}, stampMemories: {}, timeCapsule: null,
          travelerName: 'Traveler',
          countries: old.countries && typeof old.countries === 'object' ? old.countries : {},
          visitedDates: {},
          savedPhrases: Array.isArray(old.savedPhrases) ? old.savedPhrases : [],
          activeLang: old.activeLang || 'zh',
          trip: {
            destId: '156',
            departDate: old.trip?.departDate || '',
            passportExp: old.trip?.passportExp || ''
          },
          checklistsByCountry: {}
        };
      }
      // Migrate v1
      const rawV1 = localStorage.getItem(STORAGE_KEY_V1);
      if (rawV1) {
        const old = JSON.parse(rawV1);
        const migratedCountries = {};
        if (old.provinces && Object.keys(old.provinces).length > 0) {
          const hasV = Object.values(old.provinces).some(x => x?.status === 'visited');
          const hasW = Object.values(old.provinces).some(x => x?.status === 'want');
          migratedCountries['156'] = { status: hasV ? 'visited' : (hasW ? 'want' : 'none'), note: '', regions: old.provinces, customRegions: [] };
        }
        return {
          appLang: 'vi', activeTab: old.activeTab || 'map',
          watermarkOn: typeof old.watermarkOn === 'boolean' ? old.watermarkOn : true,
          nationality: 'VN', onboarded: false, tourDone: false, includeAppLink: false, storyFooter: DEFAULT_STORY_FOOTER,
          rescueByCountry: {}, stampMemories: {}, timeCapsule: null,
          travelerName: 'Traveler', countries: migratedCountries, visitedDates: {},
          savedPhrases: Array.isArray(old.savedPhrases) ? old.savedPhrases : [],
          activeLang: 'zh',
          trip: { destId: '156', departDate: old.trip?.departDate || '', passportExp: old.trip?.passportExp || '' },
          checklistsByCountry: {}
        };
      }
    } catch (err) {
      console.warn('[World Passport] Không đọc được dữ liệu đã lưu.', err.name);
    }
    return {
      appLang: 'vi', activeTab: 'map', watermarkOn: true, travelerName: 'Traveler', nationality: 'VN', onboarded: false, tourDone: false, includeAppLink: false, storyFooter: DEFAULT_STORY_FOOTER,
      countries: {}, visitedDates: {}, rescueByCountry: {}, stampMemories: {}, timeCapsule: null, savedPhrases: [], activeLang: 'zh',
      trip: { destId: '156', departDate: '', passportExp: '' },
      checklistsByCountry: {}
    };
  }

  let state = loadState();
  for (const [id, value] of Object.entries(state.visitedDates)) {
    const normalized = normalizeVisitDate(value);
    if (normalized) state.visitedDates[id] = normalized;
    else delete state.visitedDates[id];
  }

  let lastStorageWarning = -Infinity;
  let storageWarningUntil = 0;
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY_V4, JSON.stringify(state));
      storageWarningUntil = 0;
      return true;
    } catch (err) {
      const full = err.name === 'QuotaExceededError' || err.name === 'NS_ERROR_DOM_QUOTA_REACHED' || err.code === 22;
      const now = Date.now();
      if (now - lastStorageWarning >= 8000) {
        lastStorageWarning = now;
        const msg = full
          ? 'Chưa lưu được. Bộ nhớ trình duyệt đã đầy hoặc bị giới hạn (khoảng 5 MB). Hãy giải phóng dung lượng hoặc giảm bớt ảnh trước khi thử lại.'
          : 'Chưa lưu được. Trình duyệt chặn lưu trữ. Hãy mở bằng Safari hoặc Chrome ngoài tab ẩn danh hay WebView.';
        console.warn('[World Passport] ' + msg, err.name);
        showToast(msg, 6000);
        storageWarningUntil = now + 6000;
      }
      return false;
    }
  }

  // Runtime vars
  let worldGeoFeatures = [];
  let allCountriesList = [...FEATURED_COUNTRIES];
  const countryMetaMap = new Map(allCountriesList.map(c => [c.id, c]));
  const PIN_COUNTRIES = FEATURED_COUNTRIES.filter(c => Array.isArray(c.pin));
  let globeGraticule = null;
  let currentContFilter = 'all';
  let countryQuery = '';
  let langSearchQuery = '';
  let currentPhraseCat = 'all';
  let phraseQuery = '';
  let activeCountryId = null;
  let editingCountryStatus = 'none';
  let activeSubregion = null;
  let editingSrStatus = 'none';
  let currentShowcardPhrase = null;
  let toastTimer = null;

  // Globe runtime state
  let globeCanvas = null, globeCtx = null, globeProj = null, globePath = null;
  let globeRotation = [-106, -18, 0];
  let globeScale = 1.0;
  let globeBaseRadius = 160;
  let globeAutoSpin = true;
  let globeDragging = false;
  let globeLastPt = null;
  let globeDragDist = 0;
  let globeAnimFrame = null;
  let globeTween = null;

  function showToast(msg, duration = 2400) {
    if (Date.now() < storageWarningUntil) return;
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), duration);
  }

  function escapeHtml(s) {
    return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }

  // ---------------- APPLY I18N ----------------
  function applyI18n() {
    document.documentElement.lang = state.appLang;
    document.getElementById('appLangSelect').value = state.appLang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      const val = t(k);
      if (typeof val === 'string') el.textContent = val;
    });
    document.getElementById('countrySearch').placeholder = t('searchCountryPh');
    document.getElementById('langSearch').placeholder = t('searchLangPh');
    document.getElementById('phraseSearch').placeholder = t('searchPhrasePh');
    document.getElementById('cCustomRegionInput').placeholder = t('customRegPh');
    const sf = document.getElementById('storyFooterInput'); if (sf) sf.placeholder = DEFAULT_STORY_FOOTER;
    document.getElementById('sampleZaloMsg').textContent = t('sampleZalo');
    document.getElementById('prepNotice').textContent = t('prepNotice');
    renderWelcomeVnCard();
    renderContinentFilters();
    renderHeroStatsAndRanks();
    renderCountryGrid();
    const pe = document.querySelector('[data-i18n="phraseEyebrow"]'); if (pe) pe.textContent = t('phraseEyebrow').replace(/\d+/, String(LANG_LIST.length));
    renderLangBar();
    renderPhraseCats();
    renderPhrases();
    populateDestSelect();
    renderTripStatus();
    renderChecklist();
    renderRescueCard();
    renderTimeCapsule();
  }

  document.getElementById('appLangSelect').addEventListener('change', e => {
    state.appLang = e.target.value;
    saveState();
    applyI18n();
  });

  const webviewNotice = document.getElementById('webviewNotice');
  webviewNotice.hidden = !/Zalo|FBAN|FBAV|FB_IAB|FBIOS|Facebook|Instagram|TikTok|BytedanceWebview|musical_ly|Aweme|trill\//i.test(navigator.userAgent);
  document.getElementById('closeWebviewNotice').addEventListener('click', () => { webviewNotice.hidden = true; });

  function renderWatermark() {
    document.getElementById('watermarkBar').classList.toggle('hidden', !state.watermarkOn);
  }
  document.getElementById('watermarkToggleBtn').addEventListener('click', () => openStampModal());
  document.getElementById('homeMapBtn').addEventListener('click', () => switchTab('map'));

  // Tabs
  function switchTab(tabId) {
    state.activeTab = tabId; saveState();
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'tab-' + tabId));
    document.querySelectorAll('.nav-btn').forEach(b => {
      const a = b.dataset.tab === tabId;
      b.classList.toggle('active', a); b.setAttribute('aria-selected', a ? 'true' : 'false');
    });
    if (tabId === 'map' && globeCanvas) resizeGlobe();
    else cancelGlobeDraw();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('.nav-btn').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));


  // Complete ISO 3166-1 numeric -> alpha-2 map for automatic flag generation (zero globe emojis!)
  const ISO_NUM_TO_A2 = {
    '004':'AF','008':'AL','012':'DZ','020':'AD','024':'AO','028':'AG','032':'AR','051':'AM','036':'AU','040':'AT',
    '031':'AZ','044':'BS','048':'BH','050':'BD','052':'BB','112':'BY','056':'BE','084':'BZ','204':'BJ','064':'BT',
    '068':'BO','070':'BA','072':'BW','076':'BR','096':'BN','100':'BG','854':'BF','108':'BI','132':'CV','116':'KH',
    '120':'CM','124':'CA','140':'CF','148':'TD','152':'CL','156':'CN','170':'CO','174':'KM','178':'CG','180':'CD',
    '188':'CR','384':'CI','191':'HR','192':'CU','196':'CY','203':'CZ','208':'DK','262':'DJ','212':'DM','214':'DO',
    '218':'EC','818':'EG','222':'SV','226':'GQ','232':'ER','233':'EE','748':'SZ','231':'ET','242':'FJ','246':'FI',
    '250':'FR','266':'GA','270':'GM','268':'GE','276':'DE','288':'GH','300':'GR','304':'GL','308':'GD','320':'GT',
    '324':'GN','624':'GW','328':'GY','332':'HT','340':'HN','344':'HK','348':'HU','352':'IS','356':'IN','360':'ID',
    '364':'IR','368':'IQ','372':'IE','376':'IL','380':'IT','388':'JM','392':'JP','400':'JO','398':'KZ','404':'KE',
    '296':'KI','408':'KP','410':'KR','414':'KW','417':'KG','418':'LA','428':'LV','422':'LB','426':'LS','430':'LR',
    '434':'LY','438':'LI','440':'LT','442':'LU','446':'MO','450':'MG','454':'MW','458':'MY','462':'MV','466':'ML',
    '470':'MT','584':'MH','478':'MR','480':'MU','484':'MX','583':'FM','498':'MD','492':'MC','496':'MN','499':'ME',
    '504':'MA','508':'MZ','104':'MM','516':'NA','520':'NR','524':'NP','528':'NL','554':'NZ','558':'NI','562':'NE',
    '566':'NG','807':'MK','578':'NO','512':'OM','586':'PK','585':'PW','275':'PS','591':'PA','598':'PG','600':'PY',
    '604':'PE','608':'PH','616':'PL','620':'PT','630':'PR','634':'QA','642':'RO','643':'RU','646':'RW','659':'KN',
    '662':'LC','670':'VC','882':'WS','674':'SM','678':'ST','682':'SA','686':'SN','688':'RS','690':'SC','694':'SL',
    '702':'SG','703':'SK','705':'SI','090':'SB','706':'SO','710':'ZA','728':'SS','724':'ES','144':'LK','729':'SD',
    '740':'SR','752':'SE','756':'CH','760':'SY','158':'TW','762':'TJ','834':'TZ','764':'TH','626':'TL','768':'TG',
    '776':'TO','780':'TT','788':'TN','792':'TR','795':'TM','798':'TV','800':'UG','804':'UA','784':'AE','826':'GB',
    '840':'US','858':'UY','860':'UZ','548':'VU','862':'VE','704':'VN','887':'YE','894':'ZM','716':'ZW','732':'EH',
    '010':'AQ','238':'FK','260':'TF','540':'NC','000':'XK','999':'XK'
  };
  function isoToFlag(a2) {
    if (!a2 || a2.length !== 2) return '🏳️';
    const up = a2.toUpperCase();
    return String.fromCodePoint(0x1F1E6 + up.charCodeAt(0) - 65, 0x1F1E6 + up.charCodeAt(1) - 65);
  }
  function getFlagByNumericId(fid, enName) {
    const pad = String(fid || '').padStart(3, '0');
    if (ISO_NUM_TO_A2[pad]) return isoToFlag(ISO_NUM_TO_A2[pad]);
    const nm = (enName || '').toLowerCase();
    if (nm.includes('kosovo')) return isoToFlag('XK');
    if (nm.includes('somaliland')) return isoToFlag('SO');
    if (nm.includes('n. cyprus')) return isoToFlag('CY');
    if (nm.includes('taiwan')) return isoToFlag('TW');
    if (nm.includes('hong kong')) return isoToFlag('HK');
    if (nm.includes('macau')) return isoToFlag('MO');
    return '🏳️';
  }

  // ---------------- COUNTRY HELPERS ----------------
  function getCountryMeta(id) {
    const found = countryMetaMap.get(id);
    if (found) return found;
    return { id, code: ISO_NUM_TO_A2[id] || '', name: id, en: id, flag: getFlagByNumericId(id, id), cont: CONTINENT_BY_ISO[id] || 'other', lang: 'en', visaType: 'neutral', chk: 'mena_other', groups: [] };
  }
  function getVisaText(type) {
    const nat = state.nationality || 'VN';
    if (nat !== 'VN') {
      return `Tùy quốc tịch ${nat} — kiểm tra cổng chính thức (12/2026)`;
    }
    if (type === 'free') return `${t('visaFree')} · VN (12/2026)`;
    if (type === 'visa') return `${t('visaNeed')} · VN (12/2026)`;
    return `${t('visaCheck')} (12/2026)`;
  }
  function getCountryState(id) {
    const c = state.countries[id];
    if (!c) return { status: 'none', note: '', regions: {}, customRegions: [] };
    return {
      status: c.status || 'none',
      note: c.note || '',
      regions: c.regions && typeof c.regions === 'object' ? c.regions : {},
      customRegions: Array.isArray(c.customRegions) ? c.customRegions : []
    };
  }
  function ensureCountryObj(id) {
    if (!state.countries[id]) state.countries[id] = { status: 'none', note: '', regions: {}, customRegions: [] };
    if (!state.countries[id].regions) state.countries[id].regions = {};
    if (!Array.isArray(state.countries[id].customRegions)) state.countries[id].customRegions = [];
    return state.countries[id];
  }

  function computeStats() {
    let countriesVisited = 0, countriesWant = 0, regionsVisited = 0;
    const contSet = new Set();
    Object.entries(state.countries).forEach(([id, c]) => {
      if (c.status === 'visited') {
        countriesVisited++;
        const meta = getCountryMeta(id);
        if (meta.cont && meta.cont !== 'other') contSet.add(meta.cont);
      } else if (c.status === 'want') {
        countriesWant++;
      }
      if (c.regions) {
        Object.values(c.regions).forEach(r => { if (r && r.status === 'visited') regionsVisited++; });
      }
    });
    const pct = Math.min(100, Math.round((countriesVisited / 195) * 100));
    return { countriesVisited, countriesWant, regionsVisited, continentsVisited: contSet.size, pct };
  }

  function renderHeroStatsAndRanks() {
    const st = computeStats();
    const { current, next, curIdx } = getRankInfo(st);
    const rankName = current.names[state.appLang] || current.names.vi;

    document.getElementById('heroRankTitle').textContent = rankName;
    document.getElementById('heroRankNext').textContent = next
      ? t('nextRankFmt')(next.names[state.appLang] || next.names.vi, next.req)
      : t('maxRank');
    document.getElementById('heroCrestWrap').innerHTML = renderCrestSVG(curIdx);

    document.getElementById('statCountries').textContent = String(st.countriesVisited);
    document.getElementById('statRegions').textContent = String(st.regionsVisited);
    document.getElementById('statWorldPct').textContent = `${st.pct}%`;
    document.getElementById('progressFill').style.transform = `scaleX(${Math.max(st.pct, st.countriesVisited > 0 ? 4 : 0) / 100})`;
    document.getElementById('wantCountLabel').textContent = `${st.countriesWant} ${t('wantSuffix')}`;

    document.getElementById('rankCountMeta').textContent = `${curIdx + 1}/${RANKS.length}`;
    document.getElementById('rankLadder').innerHTML = RANKS.map((r, i) => `
      <div class="rank-item ${i <= curIdx ? 'unlocked' : ''}">
        <div class="rank-icon">${r.icon}</div>
        <div style="min-width:0">
          <div class="rank-name">${escapeHtml(r.names[state.appLang] || r.names.vi)}</div>
          <div class="rank-req">${escapeHtml(r.req)}</div>
        </div>
      </div>
    `).join('');
  }

  // ---------------- 3D ORTHOGRAPHIC GLOBE (CANVAS) ----------------
  function resizeGlobe() {
    if (!globeCanvas || document.hidden || state.activeTab !== 'map') return;
    const rect = globeCanvas.parentElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 640 ? 1.5 : 2);
    const width = Math.round(rect.width * dpr), height = Math.round(rect.height * dpr);
    if (globeCanvas.width !== width) globeCanvas.width = width;
    if (globeCanvas.height !== height) globeCanvas.height = height;
    globeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    globeBaseRadius = Math.min(rect.width, rect.height) * 0.43;
    scheduleGlobeDraw();
  }

  function tweenGlobeTo(lon, lat, targetScale) {
    globeAutoSpin = false;
    document.getElementById('gAutoSpin').classList.remove('active');
    const r0 = [...globeRotation];
    const r1 = [-lon, -lat, 0];
    const s0 = globeScale;
    const s1 = targetScale;
    const start = performance.now();
    const dur = 620;
    globeTween = { r0, r1, s0, s1, start, dur };
    scheduleGlobeDraw();
  }

  function drawGlobe() {
    if (document.hidden || state.activeTab !== 'map' || !globeCanvas || !globeCtx || !globeProj || !globePath) return;
    const rect = globeCanvas.parentElement.getBoundingClientRect();
    const W = rect.width, H = rect.height;
    if (W <= 0 || H <= 0) return;

    const r = globeBaseRadius * globeScale;
    globeProj.scale(r).translate([W / 2, H / 2]).rotate(globeRotation);

    globeCtx.clearRect(0, 0, W, H);

    // Outer atmosphere glow
    const glow = globeCtx.createRadialGradient(W / 2, H / 2, r * 0.92, W / 2, H / 2, r * 1.18);
    glow.addColorStop(0, 'rgba(212, 175, 55, 0.16)');
    glow.addColorStop(0.5, 'rgba(56, 189, 248, 0.08)');
    glow.addColorStop(1, 'rgba(11, 15, 25, 0)');
    globeCtx.fillStyle = glow;
    globeCtx.beginPath();
    globeCtx.arc(W / 2, H / 2, r * 1.18, 0, Math.PI * 2);
    globeCtx.fill();

    // Ocean sphere shading (deepens dramatically in Fog of War mode)
    const ocean = globeCtx.createRadialGradient(W / 2 - r * 0.3, H / 2 - r * 0.3, r * 0.1, W / 2, H / 2, r);
    if (fogOfWarOn) {
      ocean.addColorStop(0, '#090e1a');
      ocean.addColorStop(0.65, '#05080f');
      ocean.addColorStop(1, '#03050a');
    } else {
      ocean.addColorStop(0, '#182644');
      ocean.addColorStop(0.7, '#0d1528');
      ocean.addColorStop(1, '#070b14');
    }
    globeCtx.fillStyle = ocean;
    globeCtx.beginPath();
    globePath({ type: 'Sphere' });
    globeCtx.fill();
    globeCtx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
    globeCtx.lineWidth = 1.2;
    globeCtx.stroke();

    // Graticule
    globeCtx.beginPath();
    globePath(globeGraticule);
    globeCtx.strokeStyle = 'rgba(148, 163, 184, 0.09)';
    globeCtx.lineWidth = 0.55;
    globeCtx.stroke();

    // Countries
    worldGeoFeatures.forEach(f => {
      const cid = String(f.id || '').padStart(3, '0');
      if (cid === '010') return;
      const status = state.countries[cid]?.status || 'none';
      let cst = status;
      if (globeTimelapseYear !== null) {
        if (cst === 'visited') {
          if (!visibleVisits.has(cid)) cst = 'none';
        } else {
          cst = 'none';
        }
      }
      globeCtx.beginPath();
      globePath(f);
      const isJoint = !!jointFriend;
      const inFriend = isJoint && jointFriendSet.has(cid);
      const isMeVis = status === 'visited';
      if (isJoint && globeTimelapseYear === null) {
        if (isMeVis && inFriend) {
          globeCtx.fillStyle = '#f3d98b'; globeCtx.strokeStyle = '#fff5cc'; globeCtx.lineWidth = 1.1;
        } else if (isMeVis) {
          globeCtx.fillStyle = '#34d399'; globeCtx.strokeStyle = '#6ee7b7'; globeCtx.lineWidth = 0.9;
        } else if (inFriend) {
          globeCtx.fillStyle = '#38bdf8'; globeCtx.strokeStyle = '#7dd3fc'; globeCtx.lineWidth = 0.9;
        } else {
          globeCtx.fillStyle = fogOfWarOn ? '#090d16' : '#182238';
          globeCtx.strokeStyle = fogOfWarOn ? 'rgba(148,163,184,0.08)' : 'rgba(148,163,184,0.28)';
          globeCtx.lineWidth = 0.45;
        }
      } else if (cst === 'visited') {
        const isPulse = globeTimelapseYear !== null && pulseVisits.has(cid);
        globeCtx.fillStyle = isPulse ? '#ffe58f' : '#d4af37';
        globeCtx.strokeStyle = isPulse ? '#ffffff' : '#f3d98b';
        globeCtx.lineWidth = isPulse ? 1.5 : 0.9;
      } else if (cst === 'want' && !fogOfWarOn) {
        globeCtx.fillStyle = 'rgba(56, 189, 248, 0.36)';
        globeCtx.strokeStyle = '#38bdf8';
        globeCtx.lineWidth = 0.85;
      } else {
        globeCtx.fillStyle = fogOfWarOn ? '#090d16' : '#1b2742';
        globeCtx.strokeStyle = fogOfWarOn ? 'rgba(148,163,184,0.08)' : 'rgba(148,163,184,0.32)';
        globeCtx.lineWidth = fogOfWarOn ? 0.35 : 0.5;
      }
      globeCtx.fill();
      globeCtx.stroke();
    });

    // Pulsing champagne-gold halo rings for newly lit country during Time-lapse playback
    if (globeTimelapseYear !== null && worldGeoFeatures.length > 0) {
      const pCenter = [-globeRotation[0], -globeRotation[1]];
      const phase = (Date.now() % 1100) / 1100;
      worldGeoFeatures.forEach(f => {
        const cid = String(f.id || '').padStart(3, '0');
        if (!pulseVisits.has(cid)) return;
        if (!f._centroid) f._centroid = d3.geoCentroid(f);
        if (!f._centroid || d3.geoDistance(f._centroid, pCenter) >= Math.PI / 2 - 0.05) return;
        const pt = globeProj(f._centroid);
        if (!pt) return;
        const rad = 8 + phase * 34;
        globeCtx.beginPath();
        globeCtx.arc(pt[0], pt[1], rad, 0, Math.PI * 2);
        globeCtx.strokeStyle = `rgba(255, 229, 143, ${(1 - phase) * 0.9})`;
        globeCtx.lineWidth = 2.6;
        globeCtx.stroke();
        globeCtx.beginPath();
        globeCtx.arc(pt[0], pt[1], 5, 0, Math.PI * 2);
        globeCtx.fillStyle = '#fff5cc';
        globeCtx.fill();
      });
    }

    // Helper: check if lon/lat is on visible front hemisphere
    const centerGeo = [-globeRotation[0], -globeRotation[1]];
    function isVisible(coords) {
      return d3.geoDistance(coords, centerGeo) < Math.PI / 2 - 0.02;
    }

    // Zoom-triggered country name labels on the live 3D globe (zoom >= 1.6x, crisper >= 2.1x)
    if (globeScale >= 1.6 && worldGeoFeatures.length > 0) {
      const alpha = globeScale >= 2.1 ? 0.98 : Math.min(0.92, 0.55 + (globeScale - 1.6) * 0.74);
      const fontSize = globeScale >= 2.1 ? 11.5 : 10;
      globeCtx.save();
      globeCtx.globalAlpha = alpha;
      globeCtx.font = `700 ${fontSize}px -apple-system, BlinkMacSystemFont, sans-serif`;
      globeCtx.textAlign = 'center';
      globeCtx.textBaseline = 'middle';

      const cands = [];
      for (let i = 0; i < worldGeoFeatures.length; i++) {
        const f = worldGeoFeatures[i];
        const cid = String(f.id || '').padStart(3, '0');
        if (cid === '010') continue;
        if (!f._centroid) f._centroid = d3.geoCentroid(f);
        if (typeof f._area !== 'number') f._area = d3.geoArea(f);
        const c = f._centroid;
        if (!c || isNaN(c[0]) || isNaN(c[1])) continue;
        if (d3.geoDistance(c, centerGeo) >= Math.PI / 2 - 0.12) continue;
        const pt = globeProj(c);
        if (!pt || pt[0] < 14 || pt[0] > W - 14 || pt[1] < 14 || pt[1] > H - 14) continue;
        const cst = globeTimelapseYear === null ? state.countries[cid]?.status : (visibleVisits.has(cid) ? 'visited' : 'none');
        const prio = cst === 'visited' ? 2 : (cst === 'want' ? 1 : 0);
        // Hide very tiny countries until deep zoom unless marked
        if (prio === 0 && f._area < (globeScale >= 2.1 ? 0.0025 : 0.008)) continue;
        const meta = getCountryMeta(cid);
        const label = (state.appLang === 'vi' ? meta.name : meta.en) || meta.en || meta.name;
        if (!label) continue;
        cands.push({ pt, label, cst, prio, area: f._area });
      }

      cands.sort((a, b) => (b.prio - a.prio) || (b.area - a.area));

      const placed = [];
      const padX = 5, padY = 3;
      for (let i = 0; i < cands.length; i++) {
        const it = cands[i];
        const tw = globeCtx.measureText(it.label).width;
        const x1 = it.pt[0] - tw / 2 - padX;
        const x2 = it.pt[0] + tw / 2 + padX;
        const y1 = it.pt[1] - fontSize / 2 - padY;
        const y2 = it.pt[1] + fontSize / 2 + padY;
        let overlap = false;
        for (let j = 0; j < placed.length; j++) {
          const b = placed[j];
          if (x1 < b.x2 && x2 > b.x1 && y1 < b.y2 && y2 > b.y1) { overlap = true; break; }
        }
        if (overlap) continue;
        placed.push({ x1, x2, y1, y2 });

        globeCtx.lineWidth = 3.2;
        globeCtx.strokeStyle = 'rgba(7, 11, 20, 0.92)';
        globeCtx.strokeText(it.label, it.pt[0], it.pt[1]);
        globeCtx.fillStyle = it.cst === 'visited' ? '#fff0b3' : (it.cst === 'want' ? '#7dd3fc' : '#f1f5f9');
        globeCtx.fillText(it.label, it.pt[0], it.pt[1]);
      }
      globeCtx.restore();
    }

    // Pins for Singapore, Hong Kong, Macau
    PIN_COUNTRIES.forEach(c => {
      if (!isVisible(c.pin)) return;
      const pt = globeProj(c.pin);
      if (!pt) return;
      const cst = globeTimelapseYear === null ? state.countries[c.id]?.status : (visibleVisits.has(c.id) ? 'visited' : 'none');
      globeCtx.beginPath();
      globeCtx.arc(pt[0], pt[1], 4.2, 0, Math.PI * 2);
      globeCtx.fillStyle = cst === 'visited' ? '#f3d98b' : (cst === 'want' ? '#38bdf8' : '#cbd5e1');
      globeCtx.fill();
      globeCtx.strokeStyle = '#0b0f19';
      globeCtx.lineWidth = 1;
      globeCtx.stroke();
      if (globeScale >= 1.25) {
        globeCtx.font = '700 9.5px -apple-system, sans-serif';
        globeCtx.textAlign = c.id === 'pin_MO' ? 'right' : 'left';
        globeCtx.strokeStyle = '#0b0f19'; globeCtx.lineWidth = 2.6;
        const tx = c.id === 'pin_MO' ? pt[0] - 6 : pt[0] + 6;
        const ty = c.id === 'pin_MO' ? pt[1] + 9 : pt[1] + 3;
        globeCtx.strokeText(c.name, tx, ty);
        globeCtx.fillStyle = '#e2e8f0';
        globeCtx.fillText(c.name, tx, ty);
      }
    });

    // Vietnam Maritime Sovereignty labels on the LIVE interactive globe
    const sov = [
      { label: 'Biển Đông', coords: [114.5, 13.5], color: '#7dd3fc', dot: false },
      { label: 'QĐ. Hoàng Sa (VN)', coords: [111.84, 16.24], color: '#fda4af', dot: true },
      { label: 'QĐ. Trường Sa (VN)', coords: [111.92, 8.64], color: '#fda4af', dot: true }
    ];
    if (globeScale >= 1.35) {
      sov.forEach(s => {
        if (!isVisible(s.coords)) return;
        const pt = globeProj(s.coords);
        if (!pt) return;
        if (s.dot) {
          globeCtx.beginPath();
          globeCtx.arc(pt[0], pt[1], 2.5, 0, Math.PI * 2);
          globeCtx.fillStyle = '#fb7185';
          globeCtx.fill();
        }
        globeCtx.font = '700 9.5px -apple-system, sans-serif';
        globeCtx.textAlign = 'center';
        globeCtx.strokeStyle = '#0b0f19'; globeCtx.lineWidth = 2.8;
        const ty = s.dot ? pt[1] - 5 : pt[1] + 3;
        globeCtx.strokeText(s.label, pt[0], ty);
        globeCtx.fillStyle = s.color;
        globeCtx.fillText(s.label, pt[0], ty);
      });
    }
  }

  function hitTestGlobe(clientX, clientY) {
    if (!globeCanvas || !globeProj || worldGeoFeatures.length === 0) return null;
    const rect = globeCanvas.getBoundingClientRect();
    const x = clientX - rect.left, y = clientY - rect.top;
    // Check pins first
    const centerGeo = [-globeRotation[0], -globeRotation[1]];
    for (const c of PIN_COUNTRIES) {
      if (d3.geoDistance(c.pin, centerGeo) >= Math.PI / 2 - 0.02) continue;
      const pt = globeProj(c.pin);
      if (pt && Math.hypot(pt[0] - x, pt[1] - y) <= 10) return c.id;
    }
    const geo = globeProj.invert([x, y]);
    if (!geo) return null;
    for (const f of worldGeoFeatures) {
      const cid = String(f.id || '').padStart(3, '0');
      if (cid === '010') continue;
      if (d3.geoContains(f, geo)) return cid;
    }
    return null;
  }

  // All gestures and animation paths share a single outstanding frame.
  function cancelGlobeDraw() {
    if (globeAnimFrame !== null) cancelAnimationFrame(globeAnimFrame);
    globeAnimFrame = null;
  }

  function scheduleGlobeDraw() {
    if (!globeCanvas || document.hidden || state.activeTab !== 'map' || globeAnimFrame !== null) return;
    globeAnimFrame = requestAnimationFrame(renderGlobeFrame);
  }

  function renderGlobeFrame(now) {
    globeAnimFrame = null;
    if (document.hidden || state.activeTab !== 'map') return;
    const spin = globeAutoSpin && !globeDragging && !wasPinching;
    if (globeTween) {
      const p = Math.max(0, Math.min(1, (now - globeTween.start) / globeTween.dur));
      const ease = 1 - Math.pow(1 - p, 3);
      globeRotation = [
        globeTween.r0[0] + (globeTween.r1[0] - globeTween.r0[0]) * ease,
        globeTween.r0[1] + (globeTween.r1[1] - globeTween.r0[1]) * ease,
        0
      ];
      globeScale = globeTween.s0 + (globeTween.s1 - globeTween.s0) * ease;
      if (p >= 1) globeTween = null;
    } else if (spin) globeRotation[0] += 0.08;
    drawGlobe();
    if (globeTween || spin || (globeTimelapseYear !== null && tlTimer)) scheduleGlobeDraw();
  }

  let wasPinching = false;
  let globeResizeTimer;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelGlobeDraw();
      clearTimeout(globeResizeTimer);
      globeDragging = wasPinching = false;
      globeLastPt = null;
    } else resizeGlobe();
  });

  async function initGlobe() {
    const loadingEl = document.getElementById('globeLoading');
    if (typeof d3 === 'undefined' || typeof topojson === 'undefined') {
      loadingEl.innerHTML = 'Quả cầu 3D tạm chưa tải được.<br>Bạn vẫn có thể tìm &amp; check-in đầy đủ các quốc gia ở danh sách bên dưới.';
      return;
    }
    try {
      const res = await fetch(WORLD_ATLAS_URL);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const topo = await res.json();
      worldGeoFeatures = topojson.feature(topo, topo.objects.countries).features;

      globeGraticule = d3.geoGraticule().step([30, 30])();
      worldGeoFeatures.forEach(f => {
        const fid = String(f.id || '').padStart(3, '0');
        if (!fid || fid === '010' || countryMetaMap.has(fid)) return;
        const enName = f.properties?.name || ('Country ' + fid);
        const country = {
          id: fid, code: ISO_NUM_TO_A2[fid] || '', name: enName, en: enName, flag: getFlagByNumericId(fid, enName),
          cont: CONTINENT_BY_ISO[fid] || 'other', lang: EXT_COUNTRY_LANG[fid] || 'en', visaType: 'neutral', chk: 'mena_other', groups: []
        };
        countryMetaMap.set(fid, country);
        allCountriesList.push(country);
      });

      globeCanvas = document.getElementById('globeCanvas');
      globeCtx = globeCanvas.getContext('2d');
      globeProj = d3.geoOrthographic().clipAngle(90);
      globePath = d3.geoPath(globeProj, globeCtx);

      resizeGlobe();
      window.addEventListener('resize', () => {
        clearTimeout(globeResizeTimer);
        globeResizeTimer = setTimeout(resizeGlobe, 120);
      });

      const tooltip = document.getElementById('globeTooltip');
      let touchPinchDist = 0;
      let touchPinchScale = globeScale;
      let isTouchActive = false;
      let touchReleaseTimer;

      function touchDist(t1, t2) {
        return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      }

      // Dedicated multi-touch handlers for iOS Safari / Android (1-finger rotate, 2-finger pinch zoom)
      globeCanvas.addEventListener('touchstart', e => {
        clearTimeout(touchReleaseTimer);
        isTouchActive = true;
        globeTween = null;
        tooltip.classList.remove('show');
        if (e.touches.length === 1) {
          globeDragging = true;
          globeLastPt = [e.touches[0].clientX, e.touches[0].clientY];
          globeDragDist = 0;
        } else if (e.touches.length >= 2) {
          wasPinching = true;
          globeDragging = false;
          touchPinchDist = touchDist(e.touches[0], e.touches[1]);
          touchPinchScale = globeScale;
        }
        e.preventDefault();
      }, { passive: false });

      globeCanvas.addEventListener('touchmove', e => {
        if (e.touches.length === 1 && globeDragging && globeLastPt) {
          const dx = e.touches[0].clientX - globeLastPt[0];
          const dy = e.touches[0].clientY - globeLastPt[1];
          globeDragDist += Math.hypot(dx, dy);
          const sens = 0.32 / Math.max(0.7, globeScale * 0.72);
          globeRotation[0] += dx * sens;
          globeRotation[1] = Math.max(-75, Math.min(75, globeRotation[1] - dy * sens));
          globeLastPt = [e.touches[0].clientX, e.touches[0].clientY];
          scheduleGlobeDraw();
        } else if (e.touches.length >= 2 && touchPinchDist > 10) {
          const d = touchDist(e.touches[0], e.touches[1]);
          globeScale = Math.max(0.85, Math.min(4.2, touchPinchScale * (d / touchPinchDist)));
          scheduleGlobeDraw();
        }
        e.preventDefault();
      }, { passive: false });

      globeCanvas.addEventListener('touchend', e => {
        if (e.touches.length === 0) {
          if (!wasPinching && globeDragging && globeDragDist < 10 && globeLastPt) {
            const cid = hitTestGlobe(globeLastPt[0], globeLastPt[1]);
            if (cid) openCountryModal(cid);
          }
          globeDragging = false;
          globeLastPt = null;
          touchPinchDist = 0;
          wasPinching = false;
          scheduleGlobeDraw();
          touchReleaseTimer = setTimeout(() => { isTouchActive = false; }, 120);
        } else if (e.touches.length === 1) {
          touchPinchDist = 0;
          globeDragging = true;
          globeLastPt = [e.touches[0].clientX, e.touches[0].clientY];
        }
      }, { passive: false });

      globeCanvas.addEventListener('touchcancel', () => {
        globeDragging = wasPinching = false; globeLastPt = null; touchPinchDist = 0; isTouchActive = false;
        scheduleGlobeDraw();
      });

      // Desktop mouse / pointer handlers
      globeCanvas.addEventListener('pointerdown', e => {
        if (isTouchActive || e.pointerType === 'touch') return;
        globeDragging = true;
        globeTween = null;
        globeLastPt = [e.clientX, e.clientY];
        globeDragDist = 0;
        try { globeCanvas.setPointerCapture(e.pointerId); } catch (err) {}
      });
      globeCanvas.addEventListener('pointermove', e => {
        if (isTouchActive || e.pointerType === 'touch') return;
        if (globeDragging && globeLastPt) {
          const dx = e.clientX - globeLastPt[0];
          const dy = e.clientY - globeLastPt[1];
          globeDragDist += Math.hypot(dx, dy);
          const sens = 0.28 / Math.max(0.7, globeScale * 0.7);
          globeRotation[0] += dx * sens;
          globeRotation[1] = Math.max(-75, Math.min(75, globeRotation[1] - dy * sens));
          globeLastPt = [e.clientX, e.clientY];
          scheduleGlobeDraw();
          tooltip.classList.remove('show');
        } else {
          const cid = hitTestGlobe(e.clientX, e.clientY);
          if (cid) {
            const meta = getCountryMeta(cid);
            const st = state.countries[cid]?.status;
            const rect = globeCanvas.parentElement.getBoundingClientRect();
            const label = st === 'visited' ? ` · ${t('lblVisited')}` : (st === 'want' ? ` · ${t('lblWant')}` : '');
            tooltip.textContent = `${meta.flag} ${state.appLang === 'vi' ? meta.name : meta.en}${label}`;
            tooltip.style.left = Math.min(rect.width - 150, Math.max(8, e.clientX - rect.left + 12)) + 'px';
            tooltip.style.top = Math.max(8, e.clientY - rect.top - 32) + 'px';
            tooltip.classList.add('show');
          } else {
            tooltip.classList.remove('show');
          }
        }
      });
      globeCanvas.addEventListener('pointerup', e => {
        if (isTouchActive || e.pointerType === 'touch') return;
        if (globeDragging && globeDragDist < 6) {
          const cid = hitTestGlobe(e.clientX, e.clientY);
          if (cid) openCountryModal(cid);
        }
        globeDragging = false;
        globeLastPt = null;
        scheduleGlobeDraw();
      });
      globeCanvas.addEventListener('pointerleave', () => {
        if (isTouchActive) return;
        globeDragging = false;
        scheduleGlobeDraw();
        tooltip.classList.remove('show');
      });
      globeCanvas.addEventListener('wheel', e => {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.12 : 0.89;
        globeScale = Math.max(0.85, Math.min(4.2, globeScale * factor));
        scheduleGlobeDraw();
      }, { passive: false });

      renderCountryGrid();
      loadingEl.style.display = 'none';
      scheduleGlobeDraw();
    } catch (err) {
      loadingEl.innerHTML = 'Đang dùng chế độ ngoại tuyến (không tải được quả cầu 3D).<br>Chọn quốc gia từ danh sách &amp; ô tìm kiếm bên dưới để check-in.';
    }
  }

  document.getElementById('gZoomIn').addEventListener('click', () => { globeScale = Math.min(4.2, globeScale * 1.28); scheduleGlobeDraw(); });
  document.getElementById('gZoomOut').addEventListener('click', () => { globeScale = Math.max(0.85, globeScale * 0.78); scheduleGlobeDraw(); });
  document.getElementById('gAutoSpin').addEventListener('click', e => {
    globeAutoSpin = !globeAutoSpin;
    e.currentTarget.classList.toggle('active', globeAutoSpin);
    if (globeAutoSpin) scheduleGlobeDraw();
  });
  document.getElementById('gFocusAsia').addEventListener('click', () => tweenGlobeTo(108, 18, 2.2));
  document.getElementById('gFocusEurope').addEventListener('click', () => tweenGlobeTo(14, 50, 2.4));
  document.getElementById('gFocusAmericas').addEventListener('click', () => tweenGlobeTo(-88, 20, 1.5));
