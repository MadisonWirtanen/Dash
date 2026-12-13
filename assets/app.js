(() => {
  const config = window.DASH_CONFIG || { links: [] };
  const rawLinks = Array.isArray(config.links) ? config.links : [];

  const AUTO_ACCENTS = [
    '#6157d9', '#d78b66', '#5b9b8e', '#bd7096',
    '#6289bb', '#a27a55', '#4d9eac', '#8270c2',
    '#c27c67', '#668c78', '#8e83bf', '#c39b5e'
  ];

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
    const icon = item.icon || (item.title ? item.title.slice(0, 2).toUpperCase() : '↗');
    const badge = item.badge ? `<span class="badge">${escapeHtml(item.badge)}</span>` : '';
    return `
      <a class="link-card ${variant}" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" style="--accent:${escapeHtml(accent)};--delay:${Math.min(position * 38, 300)}ms">
        <div class="card-top">
          <div class="card-icon">${escapeHtml(icon)}</div>
          <div class="card-meta"><span class="card-number">${String(item._index + 1).padStart(2, '0')}</span><span class="card-arrow" aria-hidden="true">↗</span></div>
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
    if (icon) icon.textContent = dark ? '☼' : '◐';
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
