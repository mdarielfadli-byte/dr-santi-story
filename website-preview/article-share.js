(() => {
  const share = document.querySelector('[data-article-share]');
  if (!share) return;

  const page = new URL(window.location.href);
  page.search = '';
  page.hash = '';
  const title = document.querySelector('.article-header h1').textContent.trim();
  const articleUrl = encodeURIComponent(page.href);
  const message = encodeURIComponent(title + '\n' + page.href);
  const links = {
    linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url=' + articleUrl,
    facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + articleUrl,
    whatsapp: 'https://wa.me/?text=' + message,
    email: 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + message
  };

  for (const link of share.querySelectorAll('[data-share-service]')) {
    link.href = links[link.dataset.shareService];
  }
})();
