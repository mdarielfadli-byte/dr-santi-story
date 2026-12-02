(function () {
  const grid = document.querySelector('.article-card-grid, .home-perspective-grid');
  if (!grid) return;
  const isHomeGrid = grid.classList.contains('home-perspective-grid');
  const pageSize = isHomeGrid ? 3 : 6;

  const getLanguage = () => {
    const requested = new URLSearchParams(window.location.search).get('lang');
    if (requested === 'en' || requested === 'id') return requested;
    const saved = localStorage.getItem('dr-santi-language');
    if (saved === 'en' || saved === 'id') return saved;
    return document.documentElement.lang.toLowerCase().startsWith('id') ? 'id' : 'en';
  };
  const getArticleLanguage = article => {
    if (article.language === 'en' || article.language === 'id') return article.language;
    return /^(dari-|kebiasaan-|cara-|meski-|sebelum-|fatherless-)/i.test(article.slug || '') ? 'id' : 'en';
  };
  const dateValue = article => Date.parse(article.publishedAt || '') || 0;
  const formatDate = (value, language) => {
    const date = new Date(value);
    if (!value || Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat(language === 'id' ? 'id-ID' : 'en-GB', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'}).format(date);
  };

  let articles = [];
  let currentPage = Math.max(1, Number(new URLSearchParams(location.search).get('article-page')) || 1);
  let pagination = null;
  if (!isHomeGrid) {
    pagination = document.createElement('nav');
    pagination.className = 'article-pagination';
    pagination.setAttribute('aria-label', 'Article pages');
    grid.after(pagination);
  }

  const changePage = page => {
    currentPage = page;
    const url = new URL(location.href);
    if (page > 1) url.searchParams.set('article-page', String(page));
    else url.searchParams.delete('article-page');
    history.replaceState(null, '', url);
    render();
  };

  const render = () => {
    const language = getLanguage();
    const filtered = articles.filter(article => article.slug && getArticleLanguage(article) === language)
      .sort((a, b) => dateValue(b) - dateValue(a));
    const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
    currentPage = Math.min(currentPage, pages);
    const visible = isHomeGrid ? filtered.slice(0, pageSize) : filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    grid.replaceChildren();

    visible.forEach(article => {
      const image = document.createElement('img');
      image.src = article.imageUrl || '/assets/dr-santi-reading.webp';
      image.alt = normalizePersonName(article.imageAlt || article.title);
      image.loading = 'lazy';

      const card = document.createElement('article');
      card.className = isHomeGrid ? 'home-article-card' : 'article-card';
      card.append(image);

      const details = document.createElement('div');
      const category = document.createElement('p');
      category.className = 'story-type';
      const categoryName = normalizePersonName(article.category);
      category.textContent = (language === 'id' ? toIndonesian.get(categoryName) || categoryName : categoryName) || (language === 'id' ? 'Artikel' : 'Article');

      const title = document.createElement(isHomeGrid ? 'h3' : 'h2');
      title.textContent = normalizePersonName(article.title);
      details.append(category, title);

      if (article.summary) {
        const summary = document.createElement('p');
        summary.className = 'article-card-summary';
        summary.textContent = normalizePersonName(article.summary);
        details.append(summary);
      }
      const date = formatDate(article.publishedAt, language);
      if (date) {
        const published = document.createElement('time');
        published.className = 'article-card-date';
        published.dateTime = new Date(article.publishedAt).toISOString().slice(0, 10);
        published.textContent = date;
        details.append(published);
      }
      const link = document.createElement('a');
      link.href = localizedPath('/articles/' + encodeURIComponent(article.slug), language);
      link.textContent = language === 'id' ? 'Baca Artikel' : 'Read Article';
      details.append(link);
      card.append(details);
      grid.append(card);
    });

    if (pagination) {
      pagination.replaceChildren();
      pagination.hidden = pages <= 1;
      const addButton = (label, page, disabled = false, current = false) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.disabled = disabled;
        if (current) button.setAttribute('aria-current', 'page');
        button.addEventListener('click', () => changePage(page));
        pagination.append(button);
      };
      addButton(language === 'id' ? 'Sebelumnya' : 'Previous', Math.max(1, currentPage - 1), currentPage === 1);
      for (let page = 1; page <= pages; page++) addButton(String(page), page, false, page === currentPage);
      addButton(language === 'id' ? 'Berikutnya' : 'Next', Math.min(pages, currentPage + 1), currentPage === pages);
    }
  };

  window.addEventListener('dr-santi-language-change', () => {
    currentPage = 1;
    const url = new URL(location.href);
    url.searchParams.delete('article-page');
    history.replaceState(null, '', url);
    render();
  });
  fetch('/dr-santi-story/website-preview/data/articles.json')
    .then(response => response.ok ? response.json() : null)
    .then(payload => {
      articles = payload?.articles || [];
      render();
    })
    .catch(() => {});
})();
