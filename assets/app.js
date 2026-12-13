(() => {
  const config = window.DASH_CONFIG || { links: [] };
  const rawLinks = Array.isArray(config.links) ? config.links : [];

  const AUTO_ACCENTS = [
    '#6157d9', '#d78b66', '#5b9b8e', '#bd7096',
    '#6289bb', '#a27a55', '#4d9eac', '#8270c2',
    '#c27c67', '#668c78', '#8e83bf', '#c39b5e'
  ];

  // A single 24px outline icon language: rounded joins, consistent stroke,
  // and no third-party runtime or external icon dependency.
  const ICON_PATHS = {
    server: '<rect x="3" y="3.5" width="18" height="7" rx="2"/><rect x="3" y="13.5" width="18" height="7" rx="2"/><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6"/>',
    download: '<path d="M12 3v11"/><path d="m7.5 10 4.5 4.5 4.5-4.5"/><path d="M4 17.5V20h16v-2.5"/>',
    gamepad: '<path d="M6.2 8.5h11.6a4 4 0 0 1 3.9 4.9l-.8 3.3a3 3 0 0 1-4.8 1.6L12 15.8l-4.1 2.5a3 3 0 0 1-4.8-1.6l-.8-3.3a4 4 0 0 1 3.9-4.9Z"/><path d="M7.5 11.5v4M5.5 13.5h4M16.5 12.5h.01M18.5 14.5h.01"/>',
    pen: '<path d="m14.5 5.5 4 4"/><path d="M4 20l4.5-1 10.8-10.8a2.8 2.8 0 0 0-4-4L4.5 15 4 20Z"/><path d="M13.5 6.5 17.5 10.5"/>',
    folder: '<path d="M3 7.5a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8.8a2.2 2.2 0 0 1-2.2 2.2H5.2A2.2 2.2 0 0 1 3 18.3V7.5Z"/><path d="M3.5 10h17"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3.5 12h17M12 3c2.2 2.4 3.3 5.4 3.3 9S14.2 18.6 12 21c-2.2-2.4-3.3-5.4-3.3-9S9.8 5.4 12 3Z"/>',
    signature: '<path d="M4 16.5c1.5-2 2.8-3 4-3 1.4 0 1.6 3 2.9 3 1 0 1.5-1.2 2.3-3.1l1.5-3.5c.5-1.2 1-1.8 1.7-1.8.9 0 1.1 1.2.9 2.5l-.8 5.4c-.2 1.5.2 2.4 1.1 2.4.8 0 1.6-.7 2.4-1.8"/><path d="M3 21h18"/>',
    network: '<rect x="8" y="3" width="8" height="5" rx="1.5"/><rect x="2.5" y="16" width="7" height="5" rx="1.5"/><rect x="14.5" y="16" width="7" height="5" rx="1.5"/><path d="M12 8v4M6 16v-2h12v2M18 14v2"/>',
    video: '<rect x="3" y="5.5" width="13" height="13" rx="2.2"/><path d="m16 10 5-3v10l-5-3"/><path d="m8 9 4 3-4 3V9Z"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3"/><path d="M10 10h4v4h-4z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.7 8.7 0 1 0 10.7 10.7Z"/>',
    arrow: '<path d="M7 17 17 7M7.5 7H17v9.5"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>'
  };

  const SERVICE_ICON_BY_TITLE = {
    '1panel-local': 'server',
    'qbittorrent': 'download',
    'dosgame': 'gamepad',
    '1panel-colocrossing': 'server',
    'qexo': 'pen',
    'openlist': 'folder',
    'cdndash': 'globe',
    '1panel-oracle': 'server',
    '1panel-oracle-amd': 'cpu',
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

  function iconSvg(name, className = '') {
    const path = ICON_PATHS[name] || ICON_PATHS.layers;
    return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`;
  }

  function serviceIcon(item) {
    const key = String(item.title || '').trim().toLowerCase();
    if (SERVICE_ICON_BY_TITLE[key]) return SERVICE_ICON_BY_TITLE[key];
    const categories = item._categories || [];
    if (categories.includes('服务器')) return 'server';
    if (categories.includes('下载')) return 'download';
    if (categories.includes('游戏')) return 'gamepad';
    if (categories.includes('博客')) return 'pen';
    if (categories.includes('存储')) return 'folder';
    if (categories.includes('CDN')) return 'globe';
    if (categories.includes('影音')) return 'video';
    if (categories.includes('工具')) return 'layers';
    return 'layers';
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
    const icon = iconSvg(serviceIcon(item), 'service-glyph');
    const arrow = iconSvg('arrow', 'arrow-glyph');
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
    if (icon) icon.innerHTML = iconSvg(dark ? 'sun' : 'moon');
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
