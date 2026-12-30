/* ==================== WORLD PASSPORT v1.1 ==================== */
(function () {
  'use strict';

  const APP_PUBLIC_URL = 'https://ducloi21.github.io/world-passport/';

  // 0. v1.1 Safety Patches: remove default 112/911 fallback & remove hardcoded 6-month passport rule
  const UNVERIFIED_EMG_MSG = 'Chưa lưu số xác minh — vui lòng tra cứu số hỗ trợ địa phương chính thức';
  if (typeof EMERGENCY_NUMS === 'object' && EMERGENCY_NUMS) {
    window.getEmergencyText = function (destId) {
      if (EMERGENCY_NUMS[destId]) return EMERGENCY_NUMS[destId];
      return UNVERIFIED_EMG_MSG;
    };
  }
  if (typeof CHECKLIST_TEMPLATES === 'object' && CHECKLIST_TEMPLATES) {
    const checklistOverrides = {
      th: 'Kiểm tra thời hạn hộ chiếu theo quy định nhập cảnh Thái Lan với quốc tịch của bạn (một số trường hợp yêu cầu từ 6 tháng, rà soát 12/2026)',
      sg: 'Kiểm tra thời hạn hộ chiếu theo quy định nhập cảnh Singapore với quốc tịch của bạn (rà soát 12/2026)',
      my: 'Kiểm tra thời hạn hộ chiếu theo quy định nhập cảnh Malaysia với quốc tịch của bạn (rà soát 12/2026)',
      id: 'Kiểm tra thời hạn hộ chiếu theo quy định nhập cảnh Indonesia với quốc tịch của bạn (rà soát 12/2026)',
      kh: 'Kiểm tra thời hạn hộ chiếu theo quy định nhập cảnh Campuchia với quốc tịch của bạn (rà soát 12/2026)',
      la: 'Kiểm tra thời hạn hộ chiếu theo quy định nhập cảnh Lào với quốc tịch của bạn (rà soát 12/2026)'
    };
    Object.keys(checklistOverrides).forEach((k) => {
      if (CHECKLIST_TEMPLATES[k] && Array.isArray(CHECKLIST_TEMPLATES[k].docs) && CHECKLIST_TEMPLATES[k].docs.length > 0) {
        if (CHECKLIST_TEMPLATES[k].docs[0].includes('trên 6 tháng')) {
          CHECKLIST_TEMPLATES[k].docs[0] = checklistOverrides[k];
        }
      }
    });
  }
  if (typeof renderRescueCard === 'function') {
    try { renderRescueCard(); } catch (e) {}
  }
  if (typeof renderChecklist === 'function') {
    try { renderChecklist(); } catch (e) {}
  }

  // 1. Register Service Worker (PWA Offline v1.1)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
    });
  }

  // 2. Nationality selector (Tab Hành trang)
  const natSel = document.getElementById('selectNationality');
  if (natSel) {
    natSel.value = state.nationality || 'VN';
    natSel.addEventListener('change', (e) => {
      state.nationality = e.target.value || 'VN';
      saveState();
      if (typeof renderCountryGrid === 'function') renderCountryGrid();
      if (typeof renderTripStatus === 'function') renderTripStatus();
      showToast(state.nationality === 'VN'
        ? 'Đã chọn quốc tịch Việt Nam (nhãn tham khảo 12/2026)'
        : 'Đã đổi quốc tịch — không áp quy định cứng của hộ chiếu Việt Nam');
    });
  }

  // 3. JSON Backup & Restore (Tab Khám phá)
  const btnExportBackup = document.getElementById('btnExportBackup');
  const inputImportBackup = document.getElementById('inputImportBackup');

  if (btnExportBackup) {
    btnExportBackup.addEventListener('click', () => {
      try {
        const payload = {
          app: 'world-passport',
          schemaVersion: '1.2',
          exportedAt: new Date().toISOString(),
          data: state
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        const dateStr = new Date().toISOString().slice(0, 10);
        a.href = url;
        a.download = `world-passport-backup-${dateStr}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        showToast('Đã xuất file sao lưu JSON thành công');
      } catch (err) {
        showToast('Không thể xuất file sao lưu — vui lòng thử lại');
      }
    });
  }

  // Validate before replacing the live passport, even for legacy raw backups.
  function validateBackup(data) {
    const check = ok => { if (!ok) throw new Error('INVALID_SCHEMA'); };
    const record = x => x !== null && typeof x === 'object' && !Array.isArray(x);
    const text = x => typeof x === 'string';
    const safeKey = id => text(id) && !['__proto__','constructor','prototype'].includes(id);
    const countryKey = id => text(id) && /^(?:\d{3}|pin_(?:SG|HK|MO))$/.test(id);
    function fields(obj, names) {
      check(record(obj));
      for (const name of names) if (name in obj) check(text(obj[name]));
    }
    function eachCountry(key, validate) {
      if (!(key in data)) return;
      const values = data[key];
      check(record(values));
      for (const [id, item] of Object.entries(values)) {
        check(countryKey(id));
        validate(item, id);
      }
    }
    function marker(m) {
      fields(m, ['note']);
      check(['visited','want','none'].includes(m.status));
    }
    check(record(data) && record(data.countries));
    fields(data, ['appLang','activeTab','travelerName','nationality','storyFooter','activeLang']);
    for (const prop of ['watermarkOn','onboarded','tourDone','includeAppLink']) {
      if (prop in data) check(typeof data[prop] === 'boolean');
    }
    if ('appLang' in data) check(Object.prototype.hasOwnProperty.call(I18N,data.appLang));
    if ('activeLang' in data) check(Object.prototype.hasOwnProperty.call(LANG_BY_ID,data.activeLang));
    if ('activeTab' in data) check(['map','phrases','prep','explore'].includes(data.activeTab));
    if ('nationality' in data) check(/^(?:[A-Z]{2}|OTHER)$/.test(data.nationality));
    if ('savedPhrases' in data) check(Array.isArray(data.savedPhrases) && data.savedPhrases.every(text));
    if ('trip' in data) {
      fields(data.trip, ['destId','departDate','passportExp']);
      if ('destId' in data.trip) check(countryKey(data.trip.destId));
    }
    if (data.timeCapsule != null) {
      fields(data.timeCapsule, ['text','openDate']);
      check(text(data.timeCapsule.text));
    }
    eachCountry('countries', c => {
      marker(c);
      if ('regions' in c) {
        check(record(c.regions));
        for (const [id, region] of Object.entries(c.regions)) {
          check(safeKey(id));
          marker(region);
          if ('date' in region) check(text(region.date) && (!region.date || normalizeVisitDate(region.date)));
        }
      }
      if ('returnVisits' in c) {
        check(Array.isArray(c.returnVisits));
        for (const visit of c.returnVisits) {
          check(record(visit) && text(visit.date) && normalizeVisitDate(visit.date));
          if ('memory' in visit) validateMemory(visit.memory);
        }
      }
      if ('customRegions' in c) {
        check(Array.isArray(c.customRegions));
        for (const region of c.customRegions) check(record(region) && safeKey(region.id) && text(region.name));
      }
    });
    eachCountry('visitedDates', (value, id) => {
      const normalized = normalizeVisitDate(value);
      check(normalized !== null);
      data.visitedDates[id] = normalized;
    });
    eachCountry('rescueByCountry', item => fields(item, ['hotel','localAddr','phone']));
    function validateMemory(item) {
      fields(item, ['note','photo']);
      if (item.photo) {
        check(/^data:image\/(?:jpeg|png|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/.test(item.photo));
        // Validate the base64 as well as the image header, without fetching a URL.
        const start = item.photo.indexOf(',') + 1;
        check((item.photo.length - start) % 4 === 0);
        const prefix = atob(item.photo.slice(start, start + 16));
        check(prefix.startsWith('\xff\xd8\xff') || prefix.startsWith('\x89PNG\r\n\x1a\n') ||
          /^GIF8[79]a/.test(prefix) || (prefix.startsWith('RIFF') && prefix.slice(8,12) === 'WEBP'));
      }
    }
    eachCountry('stampMemories', validateMemory);
    eachCountry('checklistsByCountry', list => {
      check(Array.isArray(list));
      for (const item of list) {
        check(record(item) && text(item.id) && /^[\w-]+$/.test(item.id) && ['docs','pay','bag'].includes(item.g));
        check(text(item.text) && typeof item.done === 'boolean' && (!('custom' in item) || typeof item.custom === 'boolean'));
      }
    });
  }

  if (inputImportBackup) {
    inputImportBackup.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onerror = () => {
        showToast('Không đọc được tệp sao lưu.');
        inputImportBackup.value = '';
      };
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          const candidate = parsed && parsed.app === 'world-passport' && parsed.data && typeof parsed.data === 'object'
            ? parsed.data
            : (parsed && typeof parsed === 'object' && parsed.countries && typeof parsed.countries === 'object' ? parsed : null);

          validateBackup(candidate);
          const previous = state;
          state = {
            appLang: candidate.appLang || 'vi',
            activeTab: candidate.activeTab || 'map',
            watermarkOn: typeof candidate.watermarkOn === 'boolean' ? candidate.watermarkOn : true,
            travelerName: candidate.travelerName || 'Traveler',
            nationality: candidate.nationality || 'VN',
            onboarded: true,
            tourDone: previous.tourDone || candidate.tourDone === true,
            includeAppLink: typeof candidate.includeAppLink === 'boolean' ? candidate.includeAppLink : false,
            storyFooter: typeof candidate.storyFooter === 'string' && candidate.storyFooter.trim()
              ? candidate.storyFooter.trim()
              : DEFAULT_STORY_FOOTER,
            countries: candidate.countries && typeof candidate.countries === 'object' ? candidate.countries : {},
            visitedDates: candidate.visitedDates && typeof candidate.visitedDates === 'object' ? candidate.visitedDates : {},
            rescueByCountry: candidate.rescueByCountry && typeof candidate.rescueByCountry === 'object' ? candidate.rescueByCountry : {},
            stampMemories: candidate.stampMemories && typeof candidate.stampMemories === 'object' ? candidate.stampMemories : {},
            timeCapsule: candidate.timeCapsule && typeof candidate.timeCapsule === 'object' ? candidate.timeCapsule : null,
            savedPhrases: Array.isArray(candidate.savedPhrases) ? candidate.savedPhrases : [],
            activeLang: candidate.activeLang || 'zh',
            trip: {
              destId: candidate.trip?.destId || '156',
              departDate: candidate.trip?.departDate || '',
              passportExp: candidate.trip?.passportExp || ''
            },
            checklistsByCountry: candidate.checklistsByCountry && typeof candidate.checklistsByCountry === 'object'
              ? candidate.checklistsByCountry
              : {}
          };
          migrateVisits();
          if (!saveState()) {
            state = previous;
            return;
          }
          if (natSel) natSel.value = state.nationality;
          stopTimelapse();
          globeTimelapseYear = null;
          document.getElementById('tlActiveBanner').classList.remove('show');
          updateTimelapseUI();
          applyI18n();
          switchTab(state.activeTab);
          const nCount = Object.values(state.countries).filter((c) => c && c.status === 'visited').length;
          showToast(`Khôi phục thành công (${nCount} quốc gia đã đi)`);
        } catch (err) {
          showToast('File sao lưu không hợp lệ — hãy chọn đúng file .json của World Passport');
        } finally {
          inputImportBackup.value = '';
        }
      };
      reader.readAsText(file);
    });
  }

  // 4. Onboarding 10 seconds
  const ONB_COUNTRIES = [
    { id: '704', flag: '🇻🇳', name: 'Việt Nam' },
    { id: '156', flag: '🇨🇳', name: 'Trung Quốc' },
    { id: '392', flag: '🇯🇵', name: 'Nhật Bản' },
    { id: '410', flag: '🇰🇷', name: 'Hàn Quốc' },
    { id: '764', flag: '🇹🇭', name: 'Thái Lan' },
    { id: 'pin_SG', flag: '🇸🇬', name: 'Singapore' },
    { id: '458', flag: '🇲🇾', name: 'Malaysia' },
    { id: '158', flag: '🇹🇼', name: 'Đài Loan' },
    { id: '250', flag: '🇫🇷', name: 'Pháp' },
    { id: '840', flag: '🇺🇸', name: 'Mỹ' },
    { id: '036', flag: '🇦🇺', name: 'Úc' },
    { id: '826', flag: '🇬🇧', name: 'Anh' },
    { id: 'pin_HK', flag: '🇭🇰', name: 'Hong Kong' },
    { id: 'pin_MO', flag: '🇲🇴', name: 'Macau' },
    { id: '360', flag: '🇮🇩', name: 'Indonesia' },
    { id: '116', flag: '🇰🇭', name: 'Campuchia' },
    { id: '418', flag: '🇱🇦', name: 'Lào' },
    { id: '608', flag: '🇵🇭', name: 'Philippines' },
    { id: '356', flag: '🇮🇳', name: 'Ấn Độ' },
    { id: '784', flag: '🇦🇪', name: 'UAE' },
    { id: '792', flag: '🇹🇷', name: 'Thổ Nhĩ Kỳ' },
    { id: '380', flag: '🇮🇹', name: 'Ý' },
    { id: '276', flag: '🇩🇪', name: 'Đức' },
    { id: '724', flag: '🇪🇸', name: 'Tây Ban Nha' },
    { id: '756', flag: '🇨🇭', name: 'Thụy Sĩ' },
    { id: '528', flag: '🇳🇱', name: 'Hà Lan' },
    { id: '643', flag: '🇷🇺', name: 'Nga' },
    { id: '124', flag: '🇨🇦', name: 'Canada' },
    { id: '554', flag: '🇳🇿', name: 'New Zealand' },
    { id: '040', flag: '🇦🇹', name: 'Áo' }
  ];
  const onbSelected = new Set();
  const onbModal = document.getElementById('onboardingModal');
  const onbGrid = document.getElementById('onbFlagGrid');
  const onbDoneBtn = document.getElementById('onbDoneBtn');
  const onbSkipBtn = document.getElementById('onbSkipBtn');

  function renderOnboardingGrid() {
    if (!onbGrid) return;
    onbGrid.innerHTML = ONB_COUNTRIES.map((c) => `
      <button type="button" class="onb-flag-btn${onbSelected.has(c.id) ? ' selected' : ''}" aria-pressed="${onbSelected.has(c.id)}" data-onb-id="${c.id}">
        <span class="onb-flag-emoji">${c.flag}</span>
        <span class="onb-flag-name">${c.name}</span>
      </button>
    `).join('');
    onbGrid.querySelectorAll('.onb-flag-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.onbId;
        if (onbSelected.has(cid)) onbSelected.delete(cid);
        else onbSelected.add(cid);
        btn.classList.toggle('selected');
        btn.setAttribute('aria-pressed', String(onbSelected.has(cid)));
        if (onbDoneBtn) {
          onbDoneBtn.textContent = onbSelected.size > 0
            ? `Hoàn tất (${onbSelected.size} nước) & Mở quả cầu`
            : 'Hoàn tất & Mở quả cầu';
        }
      });
    });
  }

  function finishOnboarding(skipped) {
    const firstTour = tour && !state.tourDone;
    state.onboarded = true;
    if (firstTour) state.tourDone = true;
    if (!skipped && onbSelected.size > 0) {
      const yr = String(new Date().getFullYear());
      onbSelected.forEach((cid) => {
        if (!state.countries[cid]) {
          state.countries[cid] = { status: 'visited', note: '', regions: {}, customRegions: [] };
        } else {
          state.countries[cid].status = 'visited';
        }
        state.visitedDates[cid] = normalizeVisitDate(state.visitedDates[cid]) || yr;
      });
    }
    saveState();
    renderHeroStatsAndRanks();
    renderCountryGrid();
    updateTimelapseUI();
    function enterMap() {
      onbModal.classList.remove('open');
      if (state.activeTab !== 'map') switchTab('map');
      scheduleGlobeDraw();
      if (firstTour) startTour();
    }
    if (skipped) { enterMap(); return; }
    const celebration = document.createElement('div');
    celebration.className = 'onb-celebrate';
    celebration.setAttribute('role', 'status');
    celebration.innerHTML = '<p>Chúc mừng bạn đã đạt danh hiệu</p><strong></strong><p></p>';
    celebration.querySelector('strong').textContent = document.getElementById('heroRankTitle').textContent;
    celebration.lastElementChild.textContent = `Đã thắp sáng ${onbSelected.size} điểm đến trên quả cầu!`;
    onbModal.textContent = '';
    onbModal.appendChild(celebration);
    onbModal.style.alignItems = 'center';
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const colors = ['#f3d98b', '#5aded8', '#ed8198', '#fff1c4'];
      for (let i=0; i<68; i++) {
        const piece = document.createElement('i');
        piece.style.left = Math.random()*100 + '%';
        piece.style.setProperty('--drift', Math.random()*160-80+'px');
        piece.style.background = colors[i%colors.length];
        piece.style.animationDelay = Math.random()*.6 + 's';
        celebration.appendChild(piece);
      }
    }
    setTimeout(() => {
      celebration.remove();
      enterMap();
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 900 : 1900);
  }

  if (onbDoneBtn) onbDoneBtn.addEventListener('click', () => finishOnboarding(false));
  if (onbSkipBtn) onbSkipBtn.addEventListener('click', () => finishOnboarding(true));

  const hasAnyMarked = Object.values(state.countries || {}).some((c) => c && (c.status === 'visited' || c.status === 'want'));
  if (!state.onboarded && !hasAnyMarked && onbModal) {
    renderOnboardingGrid();
    onbModal.classList.add('open');
  }

  // First-use tour. Reuse the actual controls, with one cutout and one tooltip.
  const tour = document.getElementById('passportTour');
  const replay = document.getElementById('tourReplay');
  const tip = document.getElementById('tourTip');
  const ring = document.getElementById('tourSpot');
  const next = document.getElementById('tourNext');
  const skip = document.getElementById('tourSkip');
  const steps = [
    ['#globeCanvas', 'Quả cầu 3D', 'Kéo để xoay, chụm 2 ngón phóng to, chạm vào quốc gia để đánh dấu Đã đi hoặc Muốn đi.'],
    ['#btnOpenShareHub', 'Xuất & Chia sẻ', 'Tạo ảnh Story 9:16, Trang tem hộ chiếu, Hóa đơn ký ức và Duel Card ngay tại đây.'],
    ['.nav-btn[data-tab="phrases"]', 'Phiên dịch', 'Mở nhanh câu thoại du lịch có phát âm, dùng được cả khi không có mạng.'],
    ['.nav-btn[data-tab="prep"]', 'Hành trang', 'Xem lưu ý nhập cảnh, checklist và lưu Thẻ cứu trợ trước khi bay.']
  ];
  let step = 0, origin, layoutFrame;
  const viewport = window.visualViewport;

  function targetAt(i) {
    if (!steps[i] || (i === 0 && !globeCanvas)) return null;
    const el = document.querySelector(steps[i][0]);
    if (!el || !el.offsetWidth || !el.offsetHeight) return null;
    if (el.checkVisibility && !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return null;
    const style = getComputedStyle(el);
    return style.visibility === 'visible' && style.opacity !== '0' ? el : null;
  }

  function placeTour() {
    const el = targetAt(step);
    if (!el) return showStep(step + 1);
    // visualViewport accounts for browser chrome and the soft keyboard.
    const safe = document.getElementById('tourBounds').getBoundingClientRect();
    const left = Math.max(safe.left, (viewport?.offsetLeft || 0) + 12);
    const right = Math.min(safe.right, viewport ? viewport.offsetLeft + viewport.width - 12 : safe.right);
    const top = Math.max(safe.top, (viewport?.offsetTop || 0) + 12);
    const nav = document.querySelector('.bottom-nav')?.getBoundingClientRect();
    const bottom = Math.min(safe.bottom, nav?.height ? nav.top - 12 : safe.bottom,
      viewport ? viewport.offsetTop + viewport.height - 12 : safe.bottom);
    tip.style.maxWidth = (right - left) + 'px';
    tip.style.maxHeight = Math.max(0, bottom - top) + 'px';
    const h = tip.offsetHeight;
    const isNav = step >= 2;
    let rect = el.getBoundingClientRect();
    const zoneEnd = bottom - h - 16;
    if (!isNav) {
      // Keep the highlighted part above the card, clear of the sticky header.
      const head = (document.querySelector('.app-header')?.offsetHeight || 0) + 8;
      const center = (Math.min(Math.max(head, top), zoneEnd) + zoneEnd) / 2;
      window.scrollBy(0, Math.round(rect.top + rect.height / 2 - center));
      rect = el.getBoundingClientRect();
    }
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const radius = Math.min(rect.width, rect.height) * Math.min(0.5, 0.43 * globeScale);
    const halfW = step === 0 ? radius + 5 : rect.width / 2 + 4;
    const halfH = step === 0 ? radius + 5 : rect.height / 2 + 4;
    const y1 = Math.max(top, cy - halfH);
    const y2 = Math.min(isNav ? innerHeight : zoneEnd, cy + halfH);
    if (y2 <= y1) return showStep(step + 1);
    Object.assign(ring.style, {
      left: (cx - halfW) + 'px', top: y1 + 'px', width: (halfW * 2) + 'px',
      height: (y2 - y1) + 'px', borderRadius: step === 0 && y2 - y1 >= 2 * halfH - 1 ? '50%' : '14px'
    });
    tip.style.left = Math.max(left, Math.min(cx - tip.offsetWidth / 2, right - tip.offsetWidth)) + 'px';
    tip.style.top = Math.max(top, Math.min(bottom - h, isNav ? y1 - h - 14 : y2 + 16)) + 'px';
  }

  function queueLayout() {
    if (layoutFrame || tour.hidden) return;
    layoutFrame = requestAnimationFrame(() => { layoutFrame = null; placeTour(); });
  }

  function showStep(i) {
    while (i < steps.length && !targetAt(i)) i++;
    if (i === steps.length) return endTour();
    step = i;
    document.getElementById('tourTitle').textContent = steps[i][1];
    document.getElementById('tourCount').textContent = (i + 1) + ' / ' + steps.length;
    document.getElementById('tourText').textContent = steps[i][2];
    next.textContent = steps.some((_, n) => n > i && targetAt(n)) ? 'Tiếp' : 'Bắt đầu khám phá';
    tip.scrollTop = 0;
    placeTour();
    if (!tour.hidden) next.focus({ preventScroll: true });
  }

  function startTour() {
    if (!tour || !tour.hidden || !next || !skip) return;
    origin = { tab: state.activeTab, y: window.scrollY };
    if (state.activeTab !== 'map') switchTab('map');
    document.documentElement.classList.add('tour-active');
    tour.hidden = false;
    window.addEventListener('resize', queueLayout);
    viewport?.addEventListener('resize', queueLayout);
    viewport?.addEventListener('scroll', queueLayout);
    showStep(0);
  }

  function endTour() {
    tour.hidden = true;
    document.documentElement.classList.remove('tour-active');
    window.removeEventListener('resize', queueLayout);
    viewport?.removeEventListener('resize', queueLayout);
    viewport?.removeEventListener('scroll', queueLayout);
    cancelAnimationFrame(layoutFrame);
    layoutFrame = null;
    if (origin.tab !== state.activeTab) switchTab(origin.tab);
    replay?.focus({ preventScroll: true });
    window.scrollTo(0, origin.y);
  }

  replay?.addEventListener('click', startTour);
  skip?.addEventListener('click', endTour);
  next?.addEventListener('click', () => showStep(step + 1));
  tour?.addEventListener('keydown', e => {
    if (e.key === 'Escape') endTour();
    if (e.key === 'Tab') {
      e.preventDefault();
      (document.activeElement === next ? skip : next).focus();
    }
  });


  // 5. Unified 1-door "Xuất & Chia sẻ" Share Hub + Optional App Link/QR footer
  const shareHubModal = document.getElementById('shareHubModal');
  const shareHubImg = document.getElementById('shareHubPreviewImg');
  const shareHubEmpty = document.getElementById('shareHubEmpty');
  const shareHubDownload = document.getElementById('shareHubDownload');
  const shareHubShareBtn = document.getElementById('shareHubShareBtn');
  const shareHubQrToggle = document.getElementById('shareHubQrToggle');
  const shareHubClose = document.getElementById('shareHubClose');
  const shareHubCloseBtn = document.getElementById('shareHubCloseBtn');
  const shareHubOpenBtn = document.getElementById('btnOpenShareHub');
  const shareHubOpenToolBtn = document.getElementById('shareHubOpenToolBtn');

  let activeShareTab = 'story';
  let activeShareDataUrl = '';
  let shareGeneration = 0;

  function pngBlob(dataUrl) {
    const binary = atob(dataUrl.slice(dataUrl.indexOf(',') + 1));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < bytes.length; i++) bytes[i] = binary.charCodeAt(i);
    return new Blob([bytes], {type:'image/png'});
  }
  let activeShareFilename = 'world-passport-story-9x16.png';

  // QR for APP_PUBLIC_URL, version 3-M. Preserve a four-module quiet zone.
  const appCode = [
    "11111110000100101011101111111",
    "10000010010001011110101000001",
    "10111010101000100010101011101",
    "10111010110101111110101011101",
    "10111010111000101111101011101",
    "10000010111100011100001000001",
    "11111110101010101010101111111",
    "00000000100000010010000000000",
    "10111110010001110101001111100",
    "11011100010001001111111110001",
    "01011110110011110010001010000",
    "01111100111110110000101101010",
    "10100011110111111100100001100",
    "11110000110010101111111110001",
    "00001011011101011100111101100",
    "01110001010000011000000010010",
    "00111111100111100111010001100",
    "11100100010010100111101110101",
    "10111010010110110100110110100",
    "10000100010100011001111110010",
    "10011010101101010100111110111",
    "00000000110111001000100011111",
    "11111110010111110101101011100",
    "10000010100000111001100010011",
    "10111010111110000100111110111",
    "10111010100100001110110101111",
    "10111010110101110101101111110",
    "10000010011111100000110011010",
    "11111110111001011100000110100"
  ];
  function drawAppCode(ctx, x, y) {
    const scale = 4;
    ctx.fillStyle = '#fff';
    ctx.fillRect(x, y, 148, 148);
    ctx.fillStyle = '#07101c';
    appCode.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        if (row[i] === '1') ctx.fillRect(x + (i + 4) * scale, y + (j + 4) * scale, scale, scale);
      }
    });
  }

  function applyAppLinkFooter(sourceDataUrl, cb) {
    if (!sourceDataUrl || !state.includeAppLink) {
      cb(sourceDataUrl);
      return;
    }
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.width;
      c.height = img.height;
      const ctx = c.getContext('2d');
      // Reserve an independent band. No part of the original frame is overwritten.
      const footerH = 184, gap = 24;
      const available = c.height - footerH - 2 * gap;
      const width = Math.round(img.width * available / img.height);
      ctx.fillStyle = '#0b0f19';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, (c.width - width) / 2, 0, width, available);

      const w = 788, x = (c.width - w) / 2, y = available + gap;
      ctx.fillStyle = '#141c2f';
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.65)';
      ctx.lineWidth = 2;
      roundRect(ctx, x, y, w, footerH, 24);
      ctx.fill();
      ctx.stroke();
      drawAppCode(ctx, x + 18, y + 18);

      const tx = x + 196, maxW = w - 222;
      ctx.fillStyle = '#f3d98b';
      ctx.font = '700 30px -apple-system, sans-serif';
      ctx.fillText('WORLD PASSPORT', tx, y + 56, maxW);
      ctx.fillStyle = '#f8fafc';
      ctx.font = '600 26px -apple-system, sans-serif';
      ctx.fillText('Quét mã để mở bản đồ 3D', tx, y + 100, maxW);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '500 23px ui-monospace, monospace';
      ctx.fillText(APP_PUBLIC_URL.replace(/^https:\/\//, '').replace(/\/$/, ''), tx, y + 142, maxW);
      cb(c.toDataURL('image/png'));
    };
    img.onerror = () => cb(sourceDataUrl);
    img.src = sourceDataUrl;
  }

  function refreshShareHubTab(tab) {
    const generation = ++shareGeneration;
    activeShareTab = tab;
    document.querySelectorAll('.share-tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.shareTab === tab);
    });
    if (!shareHubImg || !shareHubEmpty || !shareHubDownload || !shareHubOpenToolBtn) return;

    let rawUrl = '';
    if (tab === 'story') {
      activeShareFilename = 'world-passport-story-9x16.png';
      if (typeof generateStoryPNG === 'function') {
        try { generateStoryPNG(); } catch (e) {}
      }
      rawUrl = document.getElementById('storyPreviewImg')?.src || '';
      shareHubOpenToolBtn.style.display = 'inline-flex';
      shareHubOpenToolBtn.textContent = 'Sửa tên / chân ảnh';
    } else if (tab === 'receipt') {
      activeShareFilename = 'memory-receipt-9x16.png';
      if (typeof generateReceiptPNG === 'function') {
        try { generateReceiptPNG(); } catch (e) {}
      }
      rawUrl = document.getElementById('receiptPreviewImg')?.src || '';
      shareHubOpenToolBtn.style.display = 'none';
    } else if (tab === 'stamps') {
      activeShareFilename = 'world-passport-stamps-9x16.png';
      if (typeof generateStampPNG === 'function') {
        try { generateStampPNG(); } catch (e) {}
      }
      rawUrl = document.getElementById('stampPreviewImg')?.src || '';
      shareHubOpenToolBtn.style.display = 'inline-flex';
      shareHubOpenToolBtn.textContent = 'Sửa tem & kỷ niệm';
    } else if (tab === 'duel') {
      activeShareFilename = 'world-passport-duel-9x16.png';
      rawUrl = document.getElementById('duelPreviewImg')?.src || '';
      shareHubOpenToolBtn.style.display = 'inline-flex';
      shareHubOpenToolBtn.textContent = 'Dán mã bạn bè để so sánh';
    }

    if (!rawUrl || !rawUrl.startsWith('data:image')) {
      shareHubImg.style.display = 'none';
      shareHubEmpty.style.display = 'block';
      shareHubEmpty.textContent = tab === 'duel'
        ? 'Hãy bấm "Dán mã bạn bè để so sánh" để tạo thẻ Duel Card 9:16 trước.'
        : 'Chưa có đủ dữ liệu để tạo ảnh này — hãy đánh dấu ít nhất 1 quốc gia đã đi nhé.';
      activeShareDataUrl = '';
      shareHubDownload.style.display = 'none';
      if (shareHubShareBtn) shareHubShareBtn.disabled = true;
      return;
    }

    activeShareDataUrl = '';
    shareHubDownload.style.display = 'none';
    if (shareHubShareBtn) shareHubShareBtn.disabled = true;
    applyAppLinkFooter(rawUrl, (finalUrl) => {
      if (generation !== shareGeneration) return;
      activeShareDataUrl = finalUrl;
      shareHubEmpty.style.display = 'none';
      shareHubImg.style.display = 'block';
      shareHubImg.src = finalUrl;
      shareHubDownload.href = finalUrl;
      shareHubDownload.download = activeShareFilename;
      shareHubDownload.style.display = 'inline-flex';
      if (shareHubShareBtn) shareHubShareBtn.disabled = false;
    });
  }

  function openShareHub(defaultTab) {
    if (!shareHubModal) return;
    if (shareHubQrToggle) shareHubQrToggle.checked = !!state.includeAppLink;
    shareHubModal.classList.add('open');
    refreshShareHubTab(defaultTab || 'story');
  }

  function closeShareHub() {
    if (shareHubModal) shareHubModal.classList.remove('open');
  }

  if (shareHubOpenBtn) shareHubOpenBtn.addEventListener('click', () => openShareHub('story'));
  if (shareHubClose) shareHubClose.addEventListener('click', closeShareHub);
  if (shareHubCloseBtn) shareHubCloseBtn.addEventListener('click', closeShareHub);
  if (shareHubModal) {
    shareHubModal.addEventListener('click', (e) => {
      if (e.target === shareHubModal) closeShareHub();
    });
  }

  document.querySelectorAll('.share-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => refreshShareHubTab(btn.dataset.shareTab));
  });

  if (shareHubQrToggle) {
    shareHubQrToggle.addEventListener('change', (e) => {
      state.includeAppLink = !!e.target.checked;
      saveState();
      refreshShareHubTab(activeShareTab);
    });
  }

  if (shareHubOpenToolBtn) {
    shareHubOpenToolBtn.addEventListener('click', () => {
      closeShareHub();
      if (activeShareTab === 'story') document.getElementById('btnStoryExport')?.click();
      else if (activeShareTab === 'stamps') document.getElementById('btnOpenStamps')?.click();
      else if (activeShareTab === 'duel') document.getElementById('btnOpenDuel')?.click();
    });
  }

  if (shareHubShareBtn) {
    shareHubShareBtn.addEventListener('click', async () => {
      if (!activeShareDataUrl) return;
      try {
        // Keep transient user activation on WebKit: do not await before share().
        const blob = pngBlob(activeShareDataUrl);
        const file = new File([blob], activeShareFilename, { type: 'image/png' });
        if (navigator.share && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
          await navigator.share({
            files: [file],
            title: 'Hộ Chiếu Số Thế Giới',
            text: state.includeAppLink ? APP_PUBLIC_URL : ''
          });
          return;
        }
      } catch (e) {
        if (e?.name === 'AbortError' || e?.code === 20) return;
      }
      // Fallback: download PNG
      const a = document.createElement('a');
      a.href = activeShareDataUrl;
      a.download = activeShareFilename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('Thiết bị không hỗ trợ chia sẻ trực tiếp — đã tải ảnh PNG');
    });
  }
})();
