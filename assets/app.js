(() => {
  const config = window.DASH_CONFIG || { links: [] };
  const rawLinks = Array.isArray(config.links) ? config.links : [];

  const AUTO_ACCENTS = [
    '#6157d9', '#d78b66', '#5b9b8e', '#bd7096',
    '#6289bb', '#a27a55', '#4d9eac', '#8270c2',
    '#c27c67', '#668c78', '#8e83bf', '#c39b5e'
  ];

  // Bespoke duotone emblems: sculptural shapes and small highlights,
  // rather than generic outline pictograms.
  const ART = {
    server: `
      <ellipse cx="32" cy="54" rx="19" ry="4" fill="var(--glyph-shadow)"/>
      <path d="M15 15.5 32 8l17 7.5-17 8-17-8Z" fill="var(--glyph-light)"/>
      <path d="m15 15.5 17 8v10l-17-8v-10Z" fill="var(--glyph-main)"/>
      <path d="m32 23.5 17-8v10l-17 8v-10Z" fill="var(--glyph-deep)"/>
      <path d="m15 29 17 8 17-8v10l-17 8-17-8V29Z" fill="var(--glyph-soft)"/>
      <path d="m15 39 17 8 17-8v7.5L32 55l-17-8.5V39Z" fill="var(--glyph-main)"/>
      <path d="m32 47 17-8v7.5L32 55v-8Z" fill="var(--glyph-deep)"/>
      <circle cx="21" cy="20.5" r="1.6" fill="#fff" opacity=".9"/>
      <circle cx="21" cy="34" r="1.6" fill="#fff" opacity=".9"/>
      <path d="m27 21.5 8 3.8" stroke="#fff" stroke-opacity=".65" stroke-width="1.5" stroke-linecap="round"/>
    `,
    download: `
      <ellipse cx="32" cy="54" rx="18" ry="4" fill="var(--glyph-shadow)"/>
      <circle cx="32" cy="28" r="20" fill="var(--glyph-soft)"/>
      <circle cx="32" cy="28" r="15" fill="var(--glyph-light)"/>
      <path d="M32 14v23m-9-9 9 9 9-9" stroke="var(--glyph-main)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M13 43h38l-4 10H17l-4-10Z" fill="var(--glyph-deep)"/>
      <path d="M19 43h26l-2 5H21l-2-5Z" fill="var(--glyph-main)"/>
      <path d="M23 48h18" stroke="#fff" stroke-opacity=".78" stroke-width="2" stroke-linecap="round"/>
      <circle cx="49" cy="15" r="3" fill="var(--glyph-pop)"/>
    `,
    game: `
      <ellipse cx="32" cy="54" rx="19" ry="4" fill="var(--glyph-shadow)"/>
      <path d="M13 17.5a5 5 0 0 1 5-5h28a5 5 0 0 1 5 5v25a5 5 0 0 1-5 5H18a5 5 0 0 1-5-5v-25Z" fill="var(--glyph-deep)"/>
      <path d="M18 17h28a3 3 0 0 1 3 3v20H15V20a3 3 0 0 1 3-3Z" fill="var(--glyph-light)"/>
      <path d="M19 21h26v15H19V21Z" fill="#272641" opacity=".92"/>
      <path d="M25 26h4v4h-4zM31 30h4v4h-4zM37 24h4v4h-4z" fill="var(--glyph-pop)"/>
      <path d="M22 42h20" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-linecap="round"/>
      <path d="M22 51v-4m-2 2h4" stroke="var(--glyph-main)" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="43" cy="50" r="2" fill="var(--glyph-pop)"/>
    `,
    pen: `
      <ellipse cx="31" cy="54" rx="17" ry="3.5" fill="var(--glyph-shadow)"/>
      <path d="M17 11h24l7 7v29a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4V15a4 4 0 0 1 4-4Z" fill="var(--glyph-soft)"/>
      <path d="M41 11v9h7" fill="var(--glyph-light)"/>
      <path d="M21 25h19M21 31h12" stroke="var(--glyph-deep)" stroke-opacity=".42" stroke-width="2" stroke-linecap="round"/>
      <path d="m29 43 3-10 15-15a4 4 0 0 1 6 6L38 39l-9 4Z" fill="var(--glyph-main)"/>
      <path d="m32 33 6 6" stroke="#fff" stroke-opacity=".8" stroke-width="1.8"/>
      <path d="m29 43 5-2-3-3-2 5Z" fill="var(--glyph-deep)"/>
      <circle cx="18" cy="18" r="2" fill="var(--glyph-pop)"/>
    `,
    folder: `
      <ellipse cx="32" cy="54" rx="19" ry="4" fill="var(--glyph-shadow)"/>
      <path d="M12 19a5 5 0 0 1 5-5h11l5 6h14a5 5 0 0 1 5 5v18a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5V19Z" fill="var(--glyph-deep)"/>
      <path d="M16 22h32a3 3 0 0 1 3 3v16a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4V25a3 3 0 0 1 3-3Z" fill="var(--glyph-main)"/>
      <path d="M17 26h30v15H17V26Z" fill="var(--glyph-light)"/>
      <path d="M22 31h15M22 36h20" stroke="var(--glyph-deep)" stroke-opacity=".42" stroke-width="2" stroke-linecap="round"/>
      <path d="M43 10v7m-3.5-3.5h7" stroke="var(--glyph-pop)" stroke-width="2.5" stroke-linecap="round"/>
    `,
    globe: `
      <ellipse cx="32" cy="53" rx="18" ry="4" fill="var(--glyph-shadow)"/>
      <circle cx="31" cy="30" r="20" fill="var(--glyph-soft)"/>
      <circle cx="31" cy="30" r="15.5" fill="var(--glyph-main)"/>
      <path d="M16 29.5c7-5 22-5 30 0M19 38c7-3.5 19-3.5 25 0M20 21c6 4 15 4 22 0" stroke="#fff" stroke-opacity=".74" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M31 14c-7 9-7 23 0 32M31 14c7 9 7 23 0 32" stroke="var(--glyph-deep)" stroke-opacity=".58" stroke-width="2" stroke-linecap="round"/>
      <path d="M45 12c4 2 7 6 8 10" stroke="var(--glyph-pop)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="51" cy="10" r="3" fill="var(--glyph-pop)"/>
    `,
    chip: `
      <ellipse cx="32" cy="54" rx="17" ry="4" fill="var(--glyph-shadow)"/>
      <path d="M22 9h20a5 5 0 0 1 5 5v26a5 5 0 0 1-5 5H22a5 5 0 0 1-5-5V14a5 5 0 0 1 5-5Z" fill="var(--glyph-deep)"/>
      <rect x="21" y="14" width="22" height="25" rx="4" fill="var(--glyph-main)"/>
      <rect x="26" y="19" width="12" height="15" rx="2" fill="var(--glyph-light)"/>
      <path d="M29 22h6v9h-6z" fill="var(--glyph-deep)"/>
      <path d="M12 18h5m-5 9h5m-5 9h5m30-18h5m-5 9h5m-5 9h5M25 4v5m7-5v5m7-5v5M25 44v5m7-5v5m7-5v5" stroke="var(--glyph-pop)" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="32" cy="26.5" r="2" fill="var(--glyph-pop)"/>
    `,
    signature: `
      <path d="M14 17h33a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4V21a4 4 0 0 1 1-4Z" fill="var(--glyph-soft)"/>
      <path d="M19 27h22M19 32h12" stroke="var(--glyph-main)" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>
      <path d="M16 40c5-7 8-8 10-5s3 6 5 5c3-1 6-13 10-13 3 0 1 10 4 11 2 1 4-2 6-4" stroke="var(--glyph-deep)" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M17 44c8 1 15 1 24-2" stroke="var(--glyph-main)" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <path d="m47 10 2.4 5.6L55 18l-5.6 2.4L47 26l-2.4-5.6L39 18l5.6-2.4L47 10Z" fill="var(--glyph-pop)"/>
    `,
    network: `
      <ellipse cx="32" cy="54" rx="18" ry="4" fill="var(--glyph-shadow)"/>
      <path d="M32 18 17 42m15-24 16 24M17 42h31" stroke="var(--glyph-main)" stroke-opacity=".65" stroke-width="3" stroke-linecap="round"/>
      <path d="M32 18c7 7 10 15 0 24" stroke="var(--glyph-pop)" stroke-width="2" stroke-linecap="round" fill="none"/>
      <circle cx="32" cy="16" r="8" fill="var(--glyph-deep)"/>
      <circle cx="16" cy="44" r="8" fill="var(--glyph-main)"/>
      <circle cx="49" cy="44" r="8" fill="var(--glyph-light)"/>
      <circle cx="32" cy="16" r="3" fill="#fff"/>
      <circle cx="16" cy="44" r="3" fill="#fff"/>
      <circle cx="49" cy="44" r="3" fill="var(--glyph-deep)"/>
    `,
    video: `
      <ellipse cx="32" cy="54" rx="19" ry="4" fill="var(--glyph-shadow)"/>
      <rect x="10" y="13" width="44" height="35" rx="8" fill="var(--glyph-deep)"/>
      <rect x="15" y="18" width="34" height="25" rx="4" fill="var(--glyph-light)"/>
      <path d="m28 24 12 6.5L28 37V24Z" fill="var(--glyph-deep)"/>
      <path d="M18 10h28" stroke="var(--glyph-pop)" stroke-width="3" stroke-linecap="round"/>
      <path d="M19 49h26" stroke="var(--glyph-main)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="19" cy="52" r="2" fill="var(--glyph-pop)"/>
      <circle cx="45" cy="52" r="2" fill="var(--glyph-pop)"/>
    `,
    layers: `
      <ellipse cx="32" cy="54" rx="18" ry="4" fill="var(--glyph-shadow)"/>
      <path d="m32 9 20 11-20 11-20-11L32 9Z" fill="var(--glyph-light)"/>
      <path d="m12 20 20 11v10L12 30V20Z" fill="var(--glyph-main)"/>
      <path d="m32 31 20-11v10L32 41V31Z" fill="var(--glyph-deep)"/>
      <path d="m12 36 20 11 20-11" stroke="var(--glyph-pop)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="m16 44 16 9 16-9" stroke="var(--glyph-main)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    `
  };

  const SERVICE_ICON_BY_TITLE = {
    '1panel-local': 'server',
    'qbittorrent': 'download',
    'dosgame': 'game',
    '1panel-colocrossing': 'server',
    'qexo': 'pen',
    'openlist': 'folder',
    'cdndash': 'globe',
    '1panel-oracle': 'server',
    '1panel-oracle-amd': 'chip',
    'workbuddy-sign': 'signature',
    'workbuddy': 'network',
    'biliup': 'video'
  };

  const toCategoryList = value => {
    const values = Array.isArray(value) ? value : [value];
    return [...new Set(values.filter(item => typeof item === 'string').map(item => item.trim()).filter(Boolean))];
  };

  const links = rawLinks.map((item, index) => ({
    ...item,
    _index: index,
    _accent: item.accent || AUTO_ACCENTS[index % AUTO_ACCENTS.length],
    _categories: toCategoryList(item.category)
  }));

  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  const search = $('search-input');
  const categoriesEl = $('category-list');
  const grid = $('card-grid');
  const empty = $('empty-state');
  const sectionTitle = $('section-title');
  const resultCount = $('result-count');
  const collectionLabel = document.querySelector('.section-kicker');

  $('site-title').textContent = config.siteTitle || 'Dash';
  $('site-description').textContent = config.description || '';
  $('footer-text').textContent = config.footer || 'Dash · Personal Navigation';
  document.title = config.siteTitle || 'Dash';

  let active = '全部';
  let keyword = '';
  const categories = ['全部', ...new Set(links.flatMap(item => item._categories))];

  if (collectionLabel) collectionLabel.textContent = `THE COLLECTION / 01—${String(links.length).padStart(2, '0')}`;

  const escapeHtml = (value = '') => String(value)
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#039;');

  function serviceIcon(item) {
    const key = String(item.title || '').trim().toLowerCase();
    if (SERVICE_ICON_BY_TITLE[key]) return SERVICE_ICON_BY_TITLE[key];
    const categories = item._categories || [];
    if (categories.includes('服务器')) return 'server';
    if (categories.includes('下载')) return 'download';
    if (categories.includes('游戏')) return 'game';
    if (categories.includes('博客')) return 'pen';
    if (categories.includes('存储')) return 'folder';
    if (categories.includes('CDN')) return 'globe';
    if (categories.includes('影音')) return 'video';
    if (categories.includes('工具')) return 'layers';
    return 'layers';
  }

  function artSvg(name, className = '') {
    const art = ART[name] || ART.layers;
    return `<svg class="${className}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${art}</svg>`;
  }

  function utilityIcon(name, className = '') {
    const symbols = {
      moon: '<path d="M43 10a23 23 0 1 0 11 42A25 25 0 0 1 43 10Z" fill="currentColor"/><path d="M18 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" fill="#E9A17E"/>',
      sun: '<circle cx="32" cy="32" r="10" fill="currentColor"/><path d="M32 7v7m0 36v7M7 32h7m36 0h7M14.3 14.3l5 5m25.4 25.4 5 5m0-35.4-5 5M19.3 44.7l-5 5" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
      arrow: '<path d="M18 46 46 18M21 18h25v25" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'
    };
    return `<svg class="${className}" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${symbols[name] || symbols.arrow}</svg>`;
  }

  function filteredLinks() {
    const q = keyword.toLowerCase();
    return links.filter(item => {
      const inCategory = active === '全部' || item._categories.includes(active);
      const text = [item.title, item.description, ...item._categories, item.badge].filter(Boolean).join(' ').toLowerCase();
      return inCategory && (!q || text.includes(q));
    });
  }

  function renderCategories() {
    categoriesEl.innerHTML = categories.map(category =>
      `<button class="category-button ${category === active ? 'active' : ''}" type="button" data-category="${escapeHtml(category)}" aria-pressed="${category === active}">${escapeHtml(category)}</button>`
    ).join('');
  }

  function cardMarkup(item, position, variant = '') {
    const accent = item._accent;
    const badge = item.badge ? `<span class="badge">${escapeHtml(item.badge)}</span>` : '';
    const icon = artSvg(serviceIcon(item), 'service-art');
    const arrow = utilityIcon('arrow', 'arrow-art');
    return `
      <a class="link-card ${variant}" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" style="--accent:${escapeHtml(accent)};--delay:${Math.min(position * 38, 300)}ms">
        <div class="card-top">
          <div class="card-icon">${icon}</div>
          <div class="card-meta"><span class="card-number">${String(item._index + 1).padStart(2, '0')}</span><span class="card-arrow">${arrow}</span></div>
        </div>
        <div class="card-copy">
          <div class="card-title-row"><h3 class="card-title">${escapeHtml(item.title || 'Untitled')}</h3>${badge}</div>
          <p class="card-description">${escapeHtml(item.description || '点击打开服务')}</p>
          <div class="card-category">${escapeHtml(item._categories.length ? item._categories.join(' · ') : '未分类')}</div>
        </div>
      </a>`;
  }

  function renderCollections(list) {
    const groups = [
      { key: 'local', title: '本地服务', english: 'LOCAL NETWORK', note: 'ON-PREMISE / PRIVATE', items: list.filter(item => item._categories.includes('本地')) },
      { key: 'cloud', title: '云端服务', english: 'CLOUD SERVICES', note: 'HOSTED / REMOTE', items: list.filter(item => item._categories.includes('云端')) }
    ];
    const assigned = new Set(groups.flatMap(group => group.items));
    const other = list.filter(item => !assigned.has(item));
    if (other.length) groups.push({ key: 'other', title: '其他入口', english: 'MORE LINKS', note: 'MISCELLANEOUS', items: other });

    grid.className = 'collection-view';
    grid.innerHTML = groups.filter(group => group.items.length).map((group, groupIndex) => `
      <section class="collection-block ${group.key}-block" aria-label="${group.title}">
        <div class="collection-heading">
          <div class="collection-heading-main">
            <div class="collection-kicker"><span>${String(groupIndex + 1).padStart(2, '0')}</span> / ${group.english}</div>
            <h3>${group.title}</h3>
          </div>
          <div class="collection-heading-side"><span>${group.note}</span><b>${String(group.items.length).padStart(2, '0')}</b></div>
        </div>
        <div class="collection-cards ${group.key}-cards">
          ${group.items.map((item, index) => cardMarkup(item, index, group.key === 'local' && index === 0 ? 'card-wide' : group.key === 'cloud' && index === 0 ? 'card-feature' : '')).join('')}
        </div>
      </section>
    `).join('');
  }

  function renderFiltered(list) {
    grid.className = 'filtered-view';
    grid.innerHTML = list.map((item, index) => cardMarkup(item, index)).join('');
  }

  function renderCards() {
    const list = filteredLinks();
    sectionTitle.textContent = active === '全部' ? '全部服务' : active;
    resultCount.textContent = `${list.length} 个入口`;
    empty.hidden = list.length !== 0;
    if (active === '全部' && !keyword) renderCollections(list);
    else renderFiltered(list);
  }

  function render() { renderCategories(); renderCards(); }

  categoriesEl.addEventListener('click', e => {
    const button = e.target.closest('[data-category]');
    if (!button) return;
    active = button.dataset.category;
    render();
  });

  search.addEventListener('input', e => {
    keyword = e.target.value.trim();
    renderCards();
  });

  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement !== search) {
      e.preventDefault();
      search.focus();
    } else if (e.key === 'Escape' && document.activeElement === search) {
      search.value = '';
      keyword = '';
      search.blur();
      renderCards();
    }
  });

  function applyTheme(theme) {
    const dark = theme === 'dark';
    if (dark) root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    const toggle = $('theme-toggle');
    const icon = toggle.querySelector('.theme-icon');
    if (icon) icon.innerHTML = utilityIcon(dark ? 'sun' : 'moon', 'theme-art');
    toggle.setAttribute('aria-label', dark ? '切换到浅色主题' : '切换到深色主题');
    toggle.setAttribute('title', dark ? '切换到浅色主题' : '切换到深色主题');
  }

  const saved = localStorage.getItem('dash-theme');
  const preferred = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  applyTheme(saved || preferred);

  $('theme-toggle').addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('dash-theme', next);
  });

  render();
})();
