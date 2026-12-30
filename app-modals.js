  // ---------------- CONTINENT FILTER & COUNTRY GRID ----------------
  function renderContinentFilters() {
    const items = [
      { id: 'all', lbl: t('contAll') },
      { id: 'visited', lbl: t('lblVisited') },
      { id: 'want', lbl: t('lblWant') },
      { id: 'asia', lbl: t('contAsia') },
      { id: 'europe', lbl: t('contEurope') },
      { id: 'americas', lbl: t('contAmericas') },
      { id: 'oceania', lbl: t('contOceania') },
      { id: 'mena_africa', lbl: t('contMena') }
    ];
    document.getElementById('continentFilterRow').innerHTML = items.map(it =>
      `<button type="button" class="pill ${currentContFilter === it.id ? 'active' : ''}" data-cont="${it.id}">${escapeHtml(it.lbl)}</button>`
    ).join('');
  }

  document.getElementById('continentFilterRow').addEventListener('click', e => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    currentContFilter = pill.dataset.cont;
    renderContinentFilters();
    renderCountryGrid();
    if (globeCanvas) {
      if (currentContFilter === 'asia') tweenGlobeTo(108, 18, 2.2);
      else if (currentContFilter === 'europe') tweenGlobeTo(14, 50, 2.4);
      else if (currentContFilter === 'americas') tweenGlobeTo(-88, 20, 1.5);
      else if (currentContFilter === 'oceania') tweenGlobeTo(142, -25, 2.1);
      else if (currentContFilter === 'mena_africa') tweenGlobeTo(28, 14, 1.6);
      else if (currentContFilter === 'all') tweenGlobeTo(106, 18, 1.0);
    }
  });

  // Move only rows whose position changed, keeping matching DOM nodes and focus.
  function syncRows(container, rows) {
    let next = container.firstChild;
    for (const row of rows) {
      if (row === next) next = next.nextSibling;
      else container.insertBefore(row, next);
    }
    while (next) {
      const unused = next;
      next = next.nextSibling;
      unused.remove();
    }
  }

  const featuredIds = new Set(FEATURED_COUNTRIES.map(c => c.id));
  const countryCards = new Map();
  document.getElementById('countryGrid').addEventListener('click', e => {
    const btn = e.target.closest('[data-open-cid]');
    if (btn) openCountryModal(btn.dataset.openCid);
  });
  document.getElementById('cModalRegionsWrap').addEventListener('click', e => {
    const btn = e.target.closest('[data-sub-id]');
    if (btn) openSubregionModal(btn.dataset.subId, btn.dataset.subName, btn.dataset.subCustom === '1');
  });

  document.getElementById('countrySearch').addEventListener('input', e => {
    countryQuery = e.target.value.trim();
    renderCountryGrid();
  });

  function renderCountryGrid() {
    const q = norm(countryQuery);
    let list = allCountriesList.filter(c => {
      const st = state.countries[c.id]?.status;
      if (currentContFilter === 'visited' && st !== 'visited') return false;
      if (currentContFilter === 'want' && st !== 'want') return false;
      if (['asia','europe','americas','oceania','mena_africa'].includes(currentContFilter) && c.cont !== currentContFilter) return false;
      if (!q) return true;
      return norm(`${c.name} ${c.en}`).includes(q);
    });

    const priority = {visited: 2, want: 1};
    list.sort((a, b) => {
      const as = priority[state.countries[a.id]?.status] || 0;
      const bs = priority[state.countries[b.id]?.status] || 0;
      if (bs !== as) return bs - as;
      const af = featuredIds.has(a.id) ? 1 : 0, bf = featuredIds.has(b.id) ? 1 : 0;
      if (bf !== af) return bf - af;
      return a.name.localeCompare(b.name, 'vi');
    });

    const shown = list.slice(0, q ? 48 : (currentContFilter === 'all' ? 25 : 48));
    document.getElementById('countryListMeta').textContent = `${list.length}`;
    const grid = document.getElementById('countryGrid');
    if (shown.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">—</div>`;
      return;
    }
    const cards = shown.map(c => {
      const cs = getCountryState(c.id);
      const st = cs.status;
      const regVisited = Object.values(cs.regions).filter(r => r && r.status === 'visited').length;
      const badge = st === 'visited'
        ? `<span class="cc-badge visited">${escapeHtml(t('lblVisited'))}</span>`
        : (st === 'want' ? `<span class="cc-badge want">${escapeHtml(t('lblWant'))}</span>` : '');
      const displayName = state.appLang === 'vi' ? c.name : c.en;
      const subText = regVisited > 0 ? `${regVisited} ${t('regionsDone')}` : (state.appLang === 'vi' ? c.en : c.name);
      const key = [state.appLang, st, regVisited].join(':');
      const old = countryCards.get(c.id);
      if (old?.key === key) return old.card;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `country-card ${st !== 'none' ? st : ''}`;
      card.dataset.openCid = c.id;
      card.innerHTML = `
          <div class="cc-top"><span class="cc-flag">${c.flag}</span>${badge}</div>
          <div class="cc-name">${escapeHtml(displayName)}</div>
          <div class="cc-sub">${escapeHtml(subText)}</div>
      `;
      countryCards.set(c.id, {key, card});
      return card;
    });
    syncRows(grid, cards);
  }

  // ---------------- COUNTRY DRILL-DOWN MODAL ----------------
  function openCountryModal(cid) {
    activeCountryId = cid;
    const meta = getCountryMeta(cid);
    const cs = getCountryState(cid);
    // Auto-select 'visited' on first open of an unmarked country (do not overwrite 'want')
    editingCountryStatus = cs.status === 'none' ? 'visited' : cs.status;

    document.getElementById('cModalFlag').textContent = meta.flag;
    document.getElementById('cModalTitle').textContent = state.appLang === 'vi' ? meta.name : meta.en;
    document.getElementById('cModalEn').textContent = state.appLang === 'vi' ? meta.en : meta.name;

    const visaEl = document.getElementById('cModalVisa');
    visaEl.textContent = getVisaText(meta.visaType);
    visaEl.className = 'visa-pill ' + (meta.visaType === 'free' ? 'free' : (meta.visaType === 'visa' ? 'visa' : ''));

    document.getElementById('cModalNote').value = cs.note || '';
    datePicker('firstVisit', 'cModal', state.visitedDates[cid], () => saveCountry());
    renderReturnVisits();
    updateCountryStatusPickerUI();
    syncCountryDateWrapVisibility();

    const pWrap = document.getElementById('cModalPhraseBtnWrap');
    if (meta.lang && LANG_BY_ID[meta.lang]) {
      pWrap.style.display = 'block';
      document.getElementById('cModalOpenPhrase').textContent = `${t('openPhraseBtn')} (${LANG_BY_ID[meta.lang].flag} ${LANG_BY_ID[meta.lang].name})`;
    } else pWrap.style.display = 'none';

    renderCountryModalRegions();
    document.getElementById('countryModal').classList.add('open');
  }

  function updateCountryStatusPickerUI() {
    document.querySelectorAll('[data-c-status]').forEach(btn => {
      btn.className = 'pick-btn';
      const v = btn.dataset.cStatus;
      if (v === editingCountryStatus) {
        if (v === 'visited') btn.classList.add('active-visited');
        else if (v === 'want') btn.classList.add('active-want');
        else btn.classList.add('active-none');
      }
    });
  }
  document.querySelectorAll('[data-c-status]').forEach(btn => btn.addEventListener('click', () => { editingCountryStatus = btn.dataset.cStatus; updateCountryStatusPickerUI(); syncCountryDateWrapVisibility(); saveCountry(); }));

  document.getElementById('cModalOpenPhrase').addEventListener('click', () => {
    if (!activeCountryId) return;
    const meta = getCountryMeta(activeCountryId);
    const target = meta.lang && LANG_BY_ID[meta.lang] ? meta.lang : 'en';
    closeCountryModal();
    phraseQuery = document.getElementById('phraseSearch').value = '';
    state.activeLang = target;
    currentPhraseCat = 'all';
    saveState();
    renderLangBar(); renderPhraseCats(); renderPhrases();
    switchTab('phrases');
  });

  function renderCountryModalRegions() {
    const meta = getCountryMeta(activeCountryId);
    const cs = getCountryState(activeCountryId);
    const wrap = document.getElementById('cModalRegionsWrap');
    const regVisitedCount = Object.values(cs.regions).filter(r => r && r.status === 'visited').length;
    document.getElementById('cModalSubCount').textContent = `${regVisitedCount} ${t('lblVisited')}`;

    let html = '';
    if (meta.groups && meta.groups.length > 0) {
      meta.groups.forEach(g => {
        const gDone = g.items.filter(it => cs.regions[it.id]?.status === 'visited').length;
        html += `<div class="region-group-title"><span>${escapeHtml(g.title)}</span><span style="font-size:11px; color:var(--text-muted);">${gDone}/${g.items.length}</span></div>`;
        html += `<div class="subregion-grid">${g.items.map(it => renderSubTile(it.id, it.name, it.sub, cs.regions[it.id], false)).join('')}</div>`;
      });
    }
    if (cs.customRegions.length > 0) {
      html += `<div class="region-group-title"><span>+${cs.customRegions.length}</span></div>`;
      html += `<div class="subregion-grid">${cs.customRegions.map(it => renderSubTile(it.id, it.name, '', cs.regions[it.id], true)).join('')}</div>`;
    }
    wrap.innerHTML = html || `<div style="font-size:12.5px; color:var(--text-muted); padding:6px 0;">—</div>`;
  }

  function renderSubTile(id, name, sub, info, isCustom) {
    const st = info?.status || 'none';
    const note = (info?.note || '').trim();
    return `
      <button type="button" class="sub-tile ${st !== 'none' ? st : ''}" data-sub-id="${escapeHtml(id)}" data-sub-name="${escapeHtml(name)}" data-sub-custom="${isCustom ? '1' : '0'}">
        <div class="sub-name">${st === 'visited' ? '✓ ' : (st === 'want' ? '○ ' : '')}${escapeHtml(name)}</div>
        ${note ? `<div class="sub-note">📝 ${escapeHtml(note)}</div>` : (sub ? `<div class="sub-note">${escapeHtml(sub)}</div>` : '')}
      </button>
    `;
  }

  document.getElementById('cCustomRegionAdd').addEventListener('click', () => {
    const inp = document.getElementById('cCustomRegionInput');
    const name = inp.value.trim();
    if (!name || !activeCountryId) return;
    const cs = ensureCountryObj(activeCountryId);
    const id = 'cr_' + Date.now() + '_' + Math.floor(Math.random() * 100);
    cs.customRegions.push({ id, name });
    cs.regions[id] = { status: 'visited', note: '', date:readDate('cModal') };
    editingCountryStatus = 'visited';
    updateCountryStatusPickerUI();
    syncCountryDateWrapVisibility();
    inp.value = '';
    saveCountry();
    renderCountryModalRegions();
  });

  function closeCountryModal() { document.getElementById('countryModal').classList.remove('open'); activeCountryId = null; }
  document.getElementById('cModalClose').addEventListener('click', closeCountryModal);
  document.getElementById('countryModal').addEventListener('click', e => { if (e.target.id === 'countryModal') closeCountryModal(); });
  function saveCountry() {
    if (!activeCountryId) return false;
    const cs = ensureCountryObj(activeCountryId);
    cs.status = editingCountryStatus;
    cs.note = document.getElementById('cModalNote').value.trim();
    if (cs.status === 'visited') state.visitedDates[activeCountryId] = readDate('cModal');
    // A temporary status change must not erase saved returns and memories.
    if (cs.status === 'none' && !cs.note && !cs.returnVisits?.length && !state.stampMemories[activeCountryId]
        && !Object.keys(cs.regions).length && !cs.customRegions.length) {
      delete state.countries[activeCountryId];
      delete state.visitedDates[activeCountryId];
    }
    const saved = saveState();
    resetVisitPlayback();
    renderHeroStatsAndRanks();
    renderCountryGrid();
    return saved;
  }
  document.getElementById('cModalSaveBtn').addEventListener('click', () => {
    if (saveCountry()) showToast(t('savedOk'));
    closeCountryModal();
  });

  // Subregion modal
  function openSubregionModal(regId, name, isCustom) {
    activeSubregion = { countryId: activeCountryId, regId, name, isCustom };
    const meta = getCountryMeta(activeCountryId);
    const info = getCountryState(activeCountryId).regions[regId] || { status: 'none', note: '' };
    editingSrStatus = getCountryState(activeCountryId).regions[regId]?.status || 'visited';
    datePicker('srVisit','srModal',info.date || readDate('cModal'), () => saveSubregion());
    document.getElementById('srModalCountry').textContent = state.appLang === 'vi' ? meta.name : meta.en;
    document.getElementById('srModalTitle').textContent = name;
    document.getElementById('srNoteInput').value = info.note || '';
    document.getElementById('srDeleteBtn').style.display = isCustom ? 'inline-flex' : 'none';
    updateSrPickerUI();
    document.getElementById('subregionModal').classList.add('open');
  }
  function updateSrPickerUI() {
    document.getElementById('srDateWrap').classList.toggle('show', editingSrStatus === 'visited');
    document.querySelectorAll('[data-sr-status]').forEach(btn => {
      btn.className = 'pick-btn';
      const v = btn.dataset.srStatus;
      if (v === editingSrStatus) {
        if (v === 'visited') btn.classList.add('active-visited');
        else if (v === 'want') btn.classList.add('active-want');
        else btn.classList.add('active-none');
      }
    });
  }
  document.querySelectorAll('[data-sr-status]').forEach(btn => btn.addEventListener('click', () => { editingSrStatus = btn.dataset.srStatus; updateSrPickerUI(); saveSubregion(); }));
  function closeSrModal() { document.getElementById('subregionModal').classList.remove('open'); activeSubregion = null; }
  document.getElementById('srModalClose').addEventListener('click', closeSrModal);
  document.getElementById('subregionModal').addEventListener('click', e => { if (e.target.id === 'subregionModal') closeSrModal(); });
  function saveSubregion() {
    if (!activeSubregion) return;
    const { countryId, regId } = activeSubregion;
    const note = document.getElementById('srNoteInput').value.trim();
    const cs = ensureCountryObj(countryId);
    if (editingSrStatus === 'none' && !note) delete cs.regions[regId];
    else {
      const date = editingSrStatus === 'visited' ? readDate('srModal') : '';
      cs.regions[regId] = { status:editingSrStatus, note, date };
      if (editingSrStatus === 'visited') {
        if (!state.visitedDates[countryId] || activeSubregion.linkedDate === state.visitedDates[countryId]) {
          state.visitedDates[countryId] = activeSubregion.linkedDate = date;
          datePicker('firstVisit','cModal',date, () => saveCountry());
        }
        editingCountryStatus = cs.status = 'visited';
        updateCountryStatusPickerUI();
        syncCountryDateWrapVisibility();
      }
    }
    saveState();
    renderCountryModalRegions();
    renderHeroStatsAndRanks();
    resetVisitPlayback();
    renderCountryGrid();
  }
  document.getElementById('srSaveBtn').addEventListener('click', () => {
    saveSubregion();
    closeSrModal();
  });
  document.getElementById('srDeleteBtn').addEventListener('click', () => {
    if (!activeSubregion || !activeSubregion.isCustom) return;
    const { countryId, regId } = activeSubregion;
    const cs = ensureCountryObj(countryId);
    cs.customRegions = cs.customRegions.filter(x => x.id !== regId);
    delete cs.regions[regId];
    saveState(); renderCountryModalRegions(); renderHeroStatsAndRanks(); resetVisitPlayback(); renderCountryGrid(); closeSrModal();
  });

  // Reset modal
  document.getElementById('btnResetMap').addEventListener('click', () => document.getElementById('resetModal').classList.add('open'));
  function closeResetModal() { document.getElementById('resetModal').classList.remove('open'); }
  document.getElementById('resetModalClose').addEventListener('click', closeResetModal);
  document.getElementById('resetCancelBtn').addEventListener('click', closeResetModal);
  document.getElementById('resetModal').addEventListener('click', e => { if (e.target.id === 'resetModal') closeResetModal(); });
  document.getElementById('resetConfirmBtn').addEventListener('click', () => {
    state.countries = {}; state.visitedDates = {}; state.stampMemories = {}; saveState(); resetVisitPlayback(); renderHeroStatsAndRanks(); renderCountryGrid(); closeResetModal();
  });

  // ---------------- STORY 9:16 PNG EXPORT (CLEAN EDITORIAL — NO MARITIME LABELS) ----------------
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function drawCanvasCrest(ctx, cx, cy, rankIdx) {
    const r = 68;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(11, 15, 25, 0.92)'; ctx.fill();
    const g = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    g.addColorStop(0, '#fff0b3'); g.addColorStop(1, '#d4af37');
    ctx.strokeStyle = g; ctx.lineWidth = 4; ctx.stroke();

    ctx.beginPath(); ctx.arc(cx, cy, r - 9, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(243, 217, 139, 0.42)'; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); ctx.stroke();
    ctx.setLineDash([]);

    // Compass star
    ctx.beginPath();
    ctx.moveTo(cx, cy - 36); ctx.lineTo(cx + 8, cy - 8); ctx.lineTo(cx + 36, cy);
    ctx.lineTo(cx + 8, cy + 8); ctx.lineTo(cx, cy + 36); ctx.lineTo(cx - 8, cy + 8);
    ctx.lineTo(cx - 36, cy); ctx.lineTo(cx - 8, cy - 8); ctx.closePath();
    ctx.fillStyle = g; ctx.fill();

    ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#0b0f19'; ctx.fill(); ctx.strokeStyle = '#f3d98b'; ctx.lineWidth = 2; ctx.stroke();

    // Ribbon
    roundRect(ctx, cx - 44, cy + 44, 88, 28, 10);
    ctx.fillStyle = g; ctx.fill();
    ctx.fillStyle = '#0b0f19'; ctx.font = '800 17px -apple-system, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`LVL ${rankIdx + 1}`, cx, cy + 64);
    ctx.restore();
  }

  // Public Story exports must not include a phone number or a contact link
  // even if an old local profile saved it as a display name or footer.
  function storySafeText(value, fallback) {
    const text = String(value || '').trim();
    return !text || /zalo|@|https?:|(?:\+?\d[\s.()-]*){7,}/i.test(text) ? fallback : text;
  }

  function generateStoryPNG() {
    const W = 1080, H = 1920;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0b0f19'); bg.addColorStop(0.5, '#12192b'); bg.addColorStop(1, '#090c14');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W * 0.5, 260, 40, W * 0.5, 260, 620);
    glow.addColorStop(0, 'rgba(212, 175, 55, 0.25)'); glow.addColorStop(1, 'rgba(212, 175, 55, 0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, 940);

    // Double editorial frame
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.5)'; ctx.lineWidth = 3;
    roundRect(ctx, 48, 48, W - 96, H - 96, 42); ctx.stroke();
    ctx.strokeStyle = 'rgba(243, 217, 139, 0.16)'; ctx.lineWidth = 1.5;
    roundRect(ctx, 64, 64, W - 128, H - 128, 32); ctx.stroke();

    const st = computeStats();
    const { current, curIdx } = getRankInfo(st);
    const traveler = storySafeText(state.travelerName, 'Traveler');
    const rankTitle = current.names[state.appLang] || current.names.vi;

    // Crest emblem
    drawCanvasCrest(ctx, W / 2, 175, curIdx);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#d4af37';
    ctx.font = '700 24px -apple-system, sans-serif';
    ctx.fillText('DIGITAL WORLD PASSPORT', W / 2, 295);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 62px Georgia, serif';
    ctx.fillText(traveler, W / 2, 368);

    ctx.fillStyle = '#f3d98b';
    ctx.font = '700 32px -apple-system, sans-serif';
    ctx.fillText(rankTitle, W / 2, 424);

    // Stats strip
    ctx.fillStyle = 'rgba(20, 28, 47, 0.9)';
    roundRect(ctx, 96, 470, W - 192, 165, 28); ctx.fill();
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)'; ctx.lineWidth = 2; ctx.stroke();

    ctx.fillStyle = '#f3d98b';
    ctx.font = '800 66px -apple-system, sans-serif';
    ctx.fillText(`${st.countriesVisited}  ·  ${st.regionsVisited}  ·  ${st.pct}%`, W / 2, 548);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 24px -apple-system, sans-serif';
    ctx.fillText(`${t('statCountriesLbl')}  ·  ${t('statRegionsLbl')}  ·  ${t('statWorldLbl')}`, W / 2, 598);

    // Flat Vector World Map (Natural Earth) on Story PNG — shows ALL continents & visited countries at once!
    // NO Biển Đông / QĐ. Hoàng Sa / QĐ. Trường Sa labels on exported Story PNG.
    const mapX = 82, mapY = 670, mapW = W - 164, mapH = 490;
    ctx.fillStyle = '#0c1425';
    roundRect(ctx, mapX, mapY, mapW, mapH, 28); ctx.fill();
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.42)'; ctx.lineWidth = 2; ctx.stroke();

    if (typeof d3 !== 'undefined' && worldGeoFeatures.length > 0) {
      ctx.save();
      roundRect(ctx, mapX + 4, mapY + 4, mapW - 8, mapH - 8, 24);
      ctx.clip();
      const proj = d3.geoNaturalEarth1().scale(174).translate([mapX + mapW / 2, mapY + mapH / 2 + 12]);
      const pGen = d3.geoPath(proj, ctx);

      ctx.beginPath(); pGen(globeGraticule);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.09)'; ctx.lineWidth = 1; ctx.stroke();

      worldGeoFeatures.filter(f => String(f.id || '').padStart(3, '0') !== '010').forEach(f => {
        const cid = String(f.id || '').padStart(3, '0');
        const cst = getCountryState(cid).status;
        ctx.beginPath(); pGen(f);
        if (cst === 'visited') { ctx.fillStyle = '#d4af37'; ctx.strokeStyle = '#f3d98b'; }
        else if (cst === 'want') { ctx.fillStyle = 'rgba(56, 189, 248, 0.36)'; ctx.strokeStyle = '#38bdf8'; }
        else { ctx.fillStyle = '#1b2742'; ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)'; }
        ctx.lineWidth = 0.9; ctx.fill(); ctx.stroke();
      });

      // Pins for Singapore, Hong Kong, Macau
      PIN_COUNTRIES.forEach(c => {
        const pt = proj(c.pin);
        if (!pt) return;
        const cst = getCountryState(c.id).status;
        ctx.beginPath(); ctx.arc(pt[0], pt[1], 5.5, 0, Math.PI * 2);
        ctx.fillStyle = cst === 'visited' ? '#f3d98b' : (cst === 'want' ? '#38bdf8' : '#64748b');
        ctx.fill();
      });
      ctx.restore();
    }

    // Visited flag chips
    const visitedMeta = Object.keys(state.countries).filter(id => state.countries[id]?.status === 'visited').map(id => getCountryMeta(id));
    ctx.textAlign = 'left';
    ctx.fillStyle = '#d4af37';
    ctx.font = '700 24px -apple-system, sans-serif';
    ctx.fillText(`${t('statCountriesLbl').toUpperCase()} (${visitedMeta.length})`, 96, 1235);

    let cx = 96, cy = 1272, drawn = 0;
    ctx.font = '700 24px -apple-system, sans-serif';
    visitedMeta.slice(0, 18).forEach(m => {
      const lbl = `${m.flag} ${state.appLang === 'vi' ? m.name : m.en}`;
      const tw = ctx.measureText(lbl).width + 36;
      if (cx + tw > W - 96) { cx = 96; cy += 60; }
      if (cy > 1632) return;
      drawn++;
      ctx.fillStyle = 'rgba(212, 175, 55, 0.16)';
      roundRect(ctx, cx, cy, tw, 46, 23); ctx.fill();
      ctx.strokeStyle = 'rgba(243, 217, 139, 0.45)'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#f3d98b';
      ctx.fillText(lbl, cx + 18, cy + 31);
      cx += tw + 12;
    });

    if (visitedMeta.length > drawn) {
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '600 22px -apple-system, sans-serif';
      ctx.fillText(`+${visitedMeta.length - drawn} quốc gia khác`, 96, 1716);
    }

    // Neutral editorial footer (NO personal phone/contact info on exported Story PNG)
    const footerTxt = storySafeText(state.storyFooter, DEFAULT_STORY_FOOTER).toUpperCase();
    ctx.textAlign = 'center';
    ctx.font = '700 24px -apple-system, sans-serif';
    const fw = Math.min(W - 140, Math.max(460, ctx.measureText(footerTxt).width + 88));
    ctx.fillStyle = 'rgba(212, 175, 55, 0.12)';
    roundRect(ctx, W / 2 - fw / 2, 1748, fw, 64, 32); ctx.fill();
    ctx.strokeStyle = 'rgba(243, 217, 139, 0.42)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#f3d98b';
    ctx.fillText(footerTxt, W / 2, 1789);

    const url = canvas.toDataURL('image/png');
    document.getElementById('storyPreviewImg').src = url;
    document.getElementById('storyDownloadLink').href = url;
  }

  function syncStoryPresetActive() {
    const cur = (state.storyFooter || DEFAULT_STORY_FOOTER).trim();
    document.querySelectorAll('#storyFooterPresets .preset-chip').forEach(ch => {
      ch.classList.toggle('active', ch.dataset.preset === cur);
    });
  }
  document.getElementById('btnStoryExport').addEventListener('click', () => {
    document.getElementById('storyNameInput').value = state.travelerName || 'Traveler';
    document.getElementById('storyFooterInput').value = state.storyFooter || DEFAULT_STORY_FOOTER;
    syncStoryPresetActive();
    generateStoryPNG();
    document.getElementById('storyModal').classList.add('open');
  });
  document.getElementById('storyApplyNameBtn').addEventListener('click', () => {
    state.travelerName = document.getElementById('storyNameInput').value.trim() || 'Traveler';
    state.storyFooter = document.getElementById('storyFooterInput').value.trim() || DEFAULT_STORY_FOOTER;
    syncStoryPresetActive();
    if (saveState()) showToast(t('savedOk'));
    generateStoryPNG();
  });
  document.getElementById('storyFooterInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') document.getElementById('storyApplyNameBtn').click();
  });
  document.getElementById('storyFooterPresets').addEventListener('click', e => {
    const ch = e.target.closest('.preset-chip');
    if (!ch) return;
    state.storyFooter = ch.dataset.preset;
    document.getElementById('storyFooterInput').value = state.storyFooter;
    syncStoryPresetActive();
    saveState(); generateStoryPNG();
  });
  document.getElementById('storyNameInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') document.getElementById('storyApplyNameBtn').click();
  });
  function closeStoryModal() { document.getElementById('storyModal').classList.remove('open'); }
  document.getElementById('storyModalClose').addEventListener('click', closeStoryModal);
  document.getElementById('storyCloseBtn').addEventListener('click', closeStoryModal);
  document.getElementById('storyModal').addEventListener('click', e => { if (e.target.id === 'storyModal') closeStoryModal(); });

  // ---------------- TAB 2: PHRASEBOOK (50 LANGUAGES) ----------------
  const languageButtons = new Map();
  function renderVoiceNote() {
    const el = document.getElementById('voiceNote');
    const language = LANG_BY_ID[state.activeLang];
    if (!language) { el.hidden=true; return; }
    const tag = language.speech.split('-')[0].toLowerCase();
    const available = cachedVoices.some(v => v.lang?.toLowerCase().split(/[-_]/)[0] === tag);
    el.hidden = available;
    if (available) return;
    const vi = state.appLang === 'vi';
    el.textContent = !window.speechSynthesis
      ? (vi ? 'Trình duyệt này không hỗ trợ đọc câu. Bạn vẫn có thể dùng “Đưa xem”.' : 'Speech is unavailable in this browser. Use Show instead.')
      : (vi ? `Nếu chưa nghe được, hãy tải gói giọng đọc TTS cho tiếng ${language.name} (${language.speech}) trong cài đặt thiết bị. Bạn vẫn có thể dùng “Đưa xem”.`
            : `If speech is unavailable, install the ${language.speech} voice pack in device settings or use Show.`);
  }
  function renderLangBar() {
    renderVoiceNote();
    const q = norm(langSearchQuery);
    const filtered = LANG_LIST.filter(l => !q || norm(`${l.name} ${l.id} ${l.kw}`).includes(q));
    const bar = document.getElementById('langBar');
    if (!filtered.length) {
      bar.innerHTML = '<span style="font-size:12.5px; color:var(--text-muted); padding:6px;">—</span>';
      return;
    }
    syncRows(bar, filtered.map(l => {
      let button = languageButtons.get(l.id);
      if (!button) {
        button = document.createElement('button');
        button.type = 'button';
        button.className = 'lang-pill';
        button.dataset.lang = l.id;
        button.textContent = `${l.flag} ${l.name} (${l.id})`;
        languageButtons.set(l.id, button);
      }
      button.classList.toggle('active', state.activeLang === l.id);
      return button;
    }));
  }
  document.getElementById('langSearch').addEventListener('input', e => { langSearchQuery = e.target.value.trim(); renderLangBar(); });
  document.getElementById('langBar').addEventListener('click', e => {
    const btn = e.target.closest('.lang-pill');
    if (!btn) return;
    phraseQuery = document.getElementById('phraseSearch').value = '';
    state.activeLang = btn.dataset.lang; currentPhraseCat = 'all'; saveState();
    renderLangBar(); renderPhraseCats(); renderPhrases();
  });

  const phraseCards = new Map();
  const pageSize = 24;
  let phraseLimit = pageSize;
  let phraseFilter = '';
  let activePack = null;
  function currentPhrases() {
    const lang = state.activeLang;
    if (lang !== activePack?.lang) {
      const items = PHRASES.filter(p => p.lang === lang).concat(typeof travelPhrases === 'function' ? travelPhrases(lang) : []);
      activePack = {lang, items, byId: new Map(items.map(p => [p.id, p]))};
      phraseCards.clear();
    }
    return activePack.items;
  }

  function renderPhraseCats() {
    const items = currentPhrases();
    const catKeys = ['all', 'saved', 'greet', 'border', 'food', 'transit', 'hotel', 'shop', 'pay', 'help']
      .filter(key => key === 'all' || key === 'saved' || items.some(p => p.cat === key));
    const saved = new Set(state.savedPhrases);
    const savedInLang = items.filter(p => saved.has(p.id)).length;
    document.getElementById('phraseCatRow').innerHTML = catKeys.map(k => {
      const label = PHRASE_CAT_NAMES[k]?.[state.appLang] || PHRASE_CAT_NAMES[k]?.vi || k;
      return `<button type="button" class="pill ${currentPhraseCat === k ? 'active' : ''}" data-pcat="${k}">${escapeHtml(label)}${k === 'saved' ? ` (${savedInLang})` : ''}</button>`;
    }).join('');
  }
  document.getElementById('phraseCatRow').addEventListener('click', e => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    currentPhraseCat = pill.dataset.pcat;
    renderPhraseCats(); renderPhrases();
  });
  document.getElementById('phraseSearch').addEventListener('input', e => { phraseQuery = e.target.value.trim(); renderPhrases(); });

  let cachedVoices = [];
  function loadVoicesAsync() {
    if (typeof window.speechSynthesis === 'undefined' || !window.speechSynthesis.getVoices) return [];
    const list = window.speechSynthesis.getVoices();
    cachedVoices = list || [];
    renderVoiceNote();
    return cachedVoices;
  }
  if (typeof window.speechSynthesis !== 'undefined') {
    loadVoicesAsync();
    window.speechSynthesis.onvoiceschanged = loadVoicesAsync;
  }

  function speakText(text, langId) {
    const sp = LANG_BY_ID[langId]?.speech || 'en-US';
    const noVoiceMsg = state.appLang === 'vi'
      ? `Thiết bị chưa cài gói giọng (${sp}) — bấm "Đưa xem" hoặc dùng phiên âm nhé`
      : `Voice (${sp}) not installed — use "Show" or phonetic guide`;
    if (typeof window.speechSynthesis === 'undefined') { showToast(noVoiceMsg); return; }
    try {
      window.speechSynthesis.cancel();
      const voices = loadVoicesAsync();
      const target = sp.toLowerCase();
      const prefix = target.slice(0, 2);
      const exact = voices.find(v => (v.lang || '').toLowerCase() === target);
      const match = exact || voices.find(v => (v.lang || '').toLowerCase().startsWith(prefix));
      if (voices.length > 0 && !match) {
        showToast(noVoiceMsg);
        return;
      }
      const u = new SpeechSynthesisUtterance(text.replace(/___/g, ' '));
      u.lang = match ? match.lang : sp;
      u.rate = langId === 'en' ? 0.9 : 0.82;
      if (match) u.voice = match;
      u.onerror = () => showToast(noVoiceMsg);
      window.speechSynthesis.speak(u);
    } catch (e) { showToast(noVoiceMsg); }
  }

  const morePhrases = document.getElementById('morePhrases');
  morePhrases.addEventListener('click', () => {
    phraseLimit += pageSize;
    renderPhrases();
  });
  function renderPhrases() {
    const q = norm(phraseQuery);
    const filter = [state.activeLang, currentPhraseCat, q].join(':');
    if (filter !== phraseFilter) {
      phraseFilter = filter;
      phraseLimit = pageSize;
    }
    const saved = new Set(state.savedPhrases);
    const list = currentPhrases().filter(p => {
      if (currentPhraseCat === 'saved' && !saved.has(p.id)) return false;
      if (!['all','saved'].includes(currentPhraseCat) && p.cat !== currentPhraseCat) return false;
      if (!q) return true;
      if (!p.search) p.search = norm(`${p.vi} ${p.py} ${p.hint} ${p.kw} ${p.native}`);
      return p.search.includes(q);
    });
    const container = document.getElementById('phraseList');
    morePhrases.hidden = list.length <= phraseLimit;
    morePhrases.textContent = (state.appLang === 'vi' ? 'Xem thêm' : 'Show more') + ` · ${Math.min(phraseLimit, list.length)}/${list.length}`;
    if (!list.length) { container.innerHTML = `<div class="empty-state">—</div>`; return; }
    const rows = list.slice(0, phraseLimit).map(p => {
      const catLbl = PHRASE_CAT_NAMES[p.cat]?.[state.appLang] || PHRASE_CAT_NAMES[p.cat]?.vi || p.cat;
      const isSaved = saved.has(p.id);
      const key = [state.appLang, isSaved].join(':');
      const old = phraseCards.get(p.id);
      if (old?.key === key) return old.card;
      const card = document.createElement('article');
      card.className = `phrase-card ${isSaved ? 'saved' : ''}`;
      card.innerHTML = `
          <div class="phrase-top">
            <div><div class="phrase-cat">${escapeHtml(catLbl)}</div><h3 class="phrase-vi">${escapeHtml(p.vi)}</h3></div>
            <button type="button" class="star-btn ${isSaved ? 'active' : ''}" data-star-id="${p.id}">${isSaved ? '★' : '☆'}</button>
          </div>
          <div class="phrase-native" dir="auto">${escapeHtml(p.native)}</div>
          <div class="phrase-pinyin">${escapeHtml(p.py)}</div>
          <div class="phrase-hint">${escapeHtml(p.hint)}</div>
          <div class="phrase-actions">
            <button type="button" class="btn btn-ghost btn-sm" data-speak-id="${p.id}">${escapeHtml(t('btnListen'))}</button>
            <button type="button" class="btn btn-outline-gold btn-sm" data-show-id="${p.id}">${escapeHtml(t('btnShow'))}</button>
          </div>
      `;
      phraseCards.set(p.id,{key,card});
      return card;
    });
    syncRows(container, rows);
  }
  document.getElementById('phraseList').addEventListener('click', e => {
    const btn = e.target.closest('[data-star-id],[data-speak-id],[data-show-id]');
    if (!btn) return;
    const {starId, speakId, showId} = btn.dataset;
    if (starId) {
      const i = state.savedPhrases.indexOf(starId);
      if (i >= 0) state.savedPhrases.splice(i, 1); else state.savedPhrases.push(starId);
      saveState(); renderPhraseCats(); renderPhrases();
      return;
    }
    const p = activePack.byId.get(speakId || showId);
    if (!p) return;
    if (speakId) speakText(p.native, p.lang);
    else {
      currentShowcardPhrase = p;
      document.getElementById('showcardCat').textContent = `${LANG_BY_ID[p.lang]?.flag || ''} ${LANG_BY_ID[p.lang]?.name || ''}`;
      document.getElementById('showcardZh').textContent = p.native;
      document.getElementById('showcardPinyin').textContent = p.py;
      document.getElementById('showcardVi').textContent = p.vi;
      document.getElementById('showcardOverlay').classList.add('open');
      document.querySelector('#showcardOverlay .showcard-body').scrollTop = 0;
    }
  });
  document.getElementById('showcardClose').addEventListener('click', () => { document.getElementById('showcardOverlay').classList.remove('open'); currentShowcardPhrase = null; });
  document.getElementById('showcardSpeak').addEventListener('click', () => { if (currentShowcardPhrase) speakText(currentShowcardPhrase.native, currentShowcardPhrase.lang); });

  // ---------------- TAB 3: PRE-FLIGHT (PER-COUNTRY CHECKLIST) ----------------
  function populateDestSelect() {
    const sel = document.getElementById('selectDestCountry');
    sel.innerHTML = FEATURED_COUNTRIES.map(c => `<option value="${c.id}">${c.flag} ${escapeHtml(state.appLang === 'vi' ? c.name : c.en)}</option>`).join('');
    sel.value = state.trip.destId || '156';
  }

  function getChecklistForCountry(destId) {
    if (!state.checklistsByCountry[destId]) {
      const meta = getCountryMeta(destId);
      const tpl = CHECKLIST_TEMPLATES[meta.chk] || CHECKLIST_TEMPLATES.other;
      const list = [];
      tpl.docs.forEach((txt, i) => list.push({ id: `d_${i}`, g: 'docs', text: txt, done: false, custom: false }));
      tpl.pay.forEach((txt, i) => list.push({ id: `p_${i}`, g: 'pay', text: txt, done: false, custom: false }));
      tpl.bag.forEach((txt, i) => list.push({ id: `b_${i}`, g: 'bag', text: txt, done: false, custom: false }));
      state.checklistsByCountry[destId] = list;
    }
    return state.checklistsByCountry[destId];
  }

  function parseLocalDate(str) {
    if (!str) return null;
    const p = str.split('-').map(Number);
    return (p.length === 3 && !p.some(isNaN)) ? new Date(p[0], p[1] - 1, p[2]) : null;
  }

  function renderTripStatus() {
    document.getElementById('inputDepartDate').value = state.trip.departDate || '';
    document.getElementById('inputPassportExp').value = state.trip.passportExp || '';
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const dep = parseLocalDate(state.trip.departDate);
    const exp = parseLocalDate(state.trip.passportExp);

    const cdCard = document.getElementById('countdownCard');
    const cdVal = document.getElementById('countdownVal');
    const cdSub = document.getElementById('countdownSub');
    if (!dep) { cdCard.className = 'status-card gold'; cdVal.textContent = t('noDate'); cdSub.textContent = ''; }
    else {
      const diff = Math.round((dep - today) / 86400000);
      const meta = getCountryMeta(state.trip.destId);
      const nm = state.appLang === 'vi' ? meta.name : meta.en;
      if (diff > 0) { cdCard.className = 'status-card gold'; cdVal.textContent = `${diff} d`; cdSub.textContent = `${meta.flag} ${nm}`; }
      else if (diff === 0) { cdCard.className = 'status-card ok'; cdVal.textContent = 'Today!'; cdSub.textContent = `${meta.flag} ${nm}`; }
      else { cdCard.className = 'status-card'; cdVal.textContent = `${Math.abs(diff)} d ago`; cdSub.textContent = `${meta.flag} ${nm}`; }
    }

    const ppCard = document.getElementById('passportCard');
    const ppVal = document.getElementById('passportVal');
    const ppSub = document.getElementById('passportSub');
    if (!exp) { ppCard.className = 'status-card'; ppVal.textContent = t('noInput'); ppSub.textContent = ''; }
    else {
      const days = Math.round((exp - (dep || today)) / 86400000);
      const mos = Math.floor(days / 30.4375);
      if (days < 0) { ppCard.className = 'status-card danger'; ppVal.textContent = 'Expired'; ppSub.textContent = `${days} d`; }
      else if (days < 183) { ppCard.className = 'status-card danger'; ppVal.textContent = `~${mos}m`; ppSub.textContent = `${days} d (< 6m)`; }
      else if (days < 244) { ppCard.className = 'status-card warn'; ppVal.textContent = `~${mos}m`; ppSub.textContent = `${days} d (6–8m)`; }
      else { ppCard.className = 'status-card ok'; ppVal.textContent = `~${mos}m`; ppSub.textContent = `${days} d`; }
    }
  }

  document.getElementById('selectDestCountry').addEventListener('change', e => {
    state.trip.destId = e.target.value; saveState(); renderTripStatus(); renderChecklist(); renderRescueCard();
  });
  document.getElementById('inputDepartDate').addEventListener('input', e => { state.trip.departDate = e.target.value; saveState(); renderTripStatus(); });
  document.getElementById('inputPassportExp').addEventListener('input', e => { state.trip.passportExp = e.target.value; saveState(); renderTripStatus(); });

  function renderChecklist() {
    const destId = state.trip.destId || '156';
    const meta = getCountryMeta(destId);
    const list = getChecklistForCountry(destId);
    document.getElementById('checklistHeading').textContent = `${meta.flag} ${state.appLang === 'vi' ? meta.name : meta.en}`;
    updateChecklistProgress(list);
    const groups = [
      { key: 'docs', title: t('groupDocs') },
      { key: 'pay', title: t('groupPay') },
      { key: 'bag', title: t('groupBag') }
    ];
    const container = document.getElementById('checklistContainer');
    container.innerHTML = groups.map((g, gIdx) => {
      const items = list.filter(i => i.g === g.key);
      return `
        <div class="checklist-group">
          <div class="section-head" style="margin:0 0 6px;">
            <h3 class="section-title" style="color:var(--gold-light); font-size:13.5px;">${escapeHtml(g.title)}</h3>
            <span class="section-meta">${items.filter(x => x.done).length}/${items.length}</span>
          </div>
          <div>
            ${items.map(it => `
              <div class="check-row">
                <button type="button" class="check-btn ${it.done ? 'done' : ''}" data-tk="${escapeHtml(it.id)}">${it.done ? '✓' : ''}</button>
                <span class="check-label ${it.done ? 'done' : ''}" data-tk="${escapeHtml(it.id)}">${escapeHtml(it.text)}</span>
                ${it.custom ? `<button type="button" class="del-btn" data-dk="${escapeHtml(it.id)}">×</button>` : ''}
              </div>
            `).join('')}
          </div>
          <div class="add-task-row">
            <input type="text" id="addT-${gIdx}" placeholder="${escapeHtml(t('addTaskPh'))}">
            <button type="button" class="btn btn-outline-gold btn-sm" data-ag="${g.key}" data-ai="${gIdx}">${escapeHtml(t('btnAdd'))}</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function updateChecklistProgress(list) {
    const done = list.filter(i => i.done).length;
    document.getElementById('checkProgressText').textContent = `${done}/${list.length}`;
    document.getElementById('checkProgressFill').style.transform = `scaleX(${list.length ? done/list.length : 0})`;
  }

  document.getElementById('checklistContainer').addEventListener('click', e => {
    const btn = e.target.closest('[data-tk],[data-dk],[data-ag]');
    if (!btn) return;
    const destId = state.trip.destId || '156';
    const list = getChecklistForCountry(destId);
    const {tk,dk,ag,ai} = btn.dataset;
    if (tk) {
      const it = list.find(x => x.id === tk);
      if (!it) return;
      it.done = !it.done;
      saveState();
      const row = btn.closest('.check-row');
      const checkbox = row.querySelector('.check-btn');
      checkbox.classList.toggle('done',it.done);
      checkbox.textContent = it.done ? '✓' : '';
      row.querySelector('.check-label').classList.toggle('done',it.done);
      const group = list.filter(x => x.g === it.g);
      btn.closest('.checklist-group').querySelector('.section-meta').textContent =
        `${group.filter(x=>x.done).length}/${group.length}`;
      updateChecklistProgress(list);
      return;
    }
    if (dk) {
      state.checklistsByCountry[destId] = list.filter(x => x.id !== dk);
    } else {
      const txt = document.getElementById(`addT-${ai}`).value.trim();
      if (!txt) return;
      list.push({ id:'u_'+Date.now(), g:ag, text:txt, done:false, custom:true });
    }
    saveState(); renderChecklist();
  });

  // ---------------- TAB 4: EXPLORE ----------------
  document.getElementById('btnScratchSoon').addEventListener('click', () => showToast(t('tagSoon')));
  document.getElementById('btnCopyZaloMsg').addEventListener('click', () => {
    const text = document.getElementById('sampleZaloMsg').textContent.trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(t('savedOk'))).catch(() => fallbackCopy(text));
    } else fallbackCopy(text);
  });
  function fallbackCopy(text) {
    try {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.focus(); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
      showToast(t('savedOk'));
    } catch (e) {}
  }
