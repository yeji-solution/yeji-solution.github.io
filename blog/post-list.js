(() => {
  'use strict';

  const feed = document.querySelector('[data-post-feed]');
  if (!feed) return;
  const isHome = feed.dataset.postFeed === 'home';
  const dataUrl = new URL('posts.json', document.currentScript.src);
  const search = document.getElementById('postSearch');
  const count = document.getElementById('postCount');
  const filters = [...document.querySelectorAll('.blog-filter')];
  let cards = [...feed.querySelectorAll('a[data-category]')];
  let category = 'all';

  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const categoryOf = post => ['coupang', 'ohouse', 'kakao'].includes(post.tag) ? 'commerce' : post.tag;

  function renderCard(post) {
    const card = element('a', isHome ? 'insight-card' : 'post-card');
    card.href = post.url;
    card.dataset.category = categoryOf(post);
    const meta = element('div', isHome ? 'ic-meta' : 'post-meta');
    const homeTag = { naver: 'n', zigzag: 'z' }[post.tag] || 's';
    const label = isHome ? ({ naver: '네이버', zigzag: '지그재그' }[post.tag] || post.label) : post.label;
    meta.append(element('span', isHome ? 'ic-tag ' + homeTag : 'post-tag ' + post.tag, label));
    const date = element('time', isHome ? 'ic-date' : 'post-date', post.publishedAt.replaceAll('-', '.'));
    date.dateTime = post.publishedAt;
    meta.append(date);
    if (!isHome) meta.append(element('span', 'post-read', '읽는 데 ' + post.readMinutes + '분'));
    card.append(meta, element(isHome ? 'div' : 'h2', isHome ? 'ic-title' : '', post.title), element(isHome ? 'div' : 'p', isHome ? 'ic-desc' : '', post.excerpt), element('div', isHome ? 'ic-more' : 'post-more', '자세히 읽기 →'));
    return card;
  }

  function update() {
    const query = (search?.value || '').trim().toLocaleLowerCase('ko-KR');
    let visible = 0;
    cards.forEach(card => {
      card.hidden = !((category === 'all' || card.dataset.category === category) && (!query || card.textContent.toLocaleLowerCase('ko-KR').includes(query)));
      if (!card.hidden) visible++;
    });
    if (count) count.textContent = query || category !== 'all' ? (visible ? visible + '개의 글을 찾았습니다' : '검색 결과가 없습니다') : '전체 ' + cards.length + '개의 글';
  }
  filters.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.category;
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    update();
  }));
  search?.addEventListener('input', update);

  // Both pages read posts.json. Adding a published post there also updates the home top three.
  fetch(dataUrl, { cache: 'no-cache' })
    .then(response => {
      if (!response.ok) throw new Error('Post list unavailable');
      return response.json();
    })
    .then(posts => {
      const urls = new Set();
      if (!Array.isArray(posts) || !posts.length || posts.some(post => {
        const invalid = !/^\/blog\/[a-z0-9-]+\/$/.test(post.url) || urls.has(post.url) || !/^\d{4}-\d{2}-\d{2}$/.test(post.publishedAt) || !Number.isFinite(Date.parse(post.publishedAt)) || !['naver', 'zigzag', 'coupang', 'ohouse', 'kakao', 'strategy'].includes(post.tag) || !post.title || !post.excerpt || !post.label || !Number.isInteger(post.readMinutes);
        urls.add(post.url);
        return invalid;
      })) throw new Error('Invalid post list');
      posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
      cards = (isHome ? posts.slice(0, 3) : posts).map(renderCard);
      feed.replaceChildren(...cards);
      feed.setAttribute('aria-busy', 'false');
      update();
    })
    .catch(() => {
      if (cards.length) {
        feed.setAttribute('aria-busy','false');
        update();
        return;
      }
      feed.replaceChildren(element('p', 'post-feed-message', '글을 불러오지 못했습니다. 새로고침해 주세요.'));
      feed.setAttribute('aria-busy', 'false');
      if (count) count.textContent = '';
    });
})();
