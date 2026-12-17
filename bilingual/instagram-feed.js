(async function () {
  const grid = document.querySelector('.stories-instagram-grid');
  if (!grid) return;

  const savedCards = new Map();
  for (const card of grid.querySelectorAll('a[href]')) {
    const shortcode = new URL(card.href).pathname.match(/\/(?:p|reel|tv)\/([\w-]+)\/?$/)?.[1];
    if (shortcode) savedCards.set(shortcode, card);
  }

  try {
    const response = await fetch('/api/instagram', {signal: AbortSignal.timeout(6500)});
    if (!response.ok) return;
    const {posts} = await response.json();
    if (!posts.length) return;

    const isIndonesian = document.documentElement.lang === 'id';
    const dateFormat = new Intl.DateTimeFormat(isIndonesian ? 'id-ID' : 'en-GB', {
      dateStyle: 'long',
      timeZone: 'Asia/Jakarta',
    });
    const cards = posts.map(post => {
      const savedCard = savedCards.get(post.shortcode);
      if (savedCard) return savedCard;

      const card = document.createElement('a');
      card.href = post.url;
      card.target = '_blank';
      card.rel = 'noopener noreferrer';

      const image = document.createElement('img');
      image.src = post.imageUrl;
      image.alt = '';
      image.loading = 'lazy';
      image.decoding = 'async';

      const title = document.createElement('span');
      const date = dateFormat.format(new Date(post.publishedAt));
      title.textContent = (isIndonesian ? 'Unggahan Instagram pada ' : 'Instagram post from ') + date;
      card.append(image, title);
      return card;
    });
    grid.replaceChildren(...cards);
  } catch {
    // Keep the curated cards when Instagram is unavailable.
  }
})();
