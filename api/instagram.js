function httpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}

module.exports = async (request, response) => {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).end();
  }

  const {INSTAGRAM_USER_ID: userId, INSTAGRAM_ACCESS_TOKEN: token} = process.env;
  if (!/^\d+$/.test(userId || '') || !token) {
    response.setHeader('Cache-Control', 'no-store');
    return response.status(503).json({posts: []});
  }

  const endpoint = new URL('https://graph.instagram.com/v27.0/' + userId + '/media');
  endpoint.searchParams.set('fields', 'media_type,media_url,thumbnail_url,permalink,timestamp');
  endpoint.searchParams.set('limit', '18');

  try {
    const upstream = await fetch(endpoint, {
      headers: {Authorization: 'Bearer ' + token},
      redirect: 'error',
      signal: AbortSignal.timeout(5000),
    });
    if (!upstream.ok) throw new Error('Instagram feed is unavailable');
    const {data} = await upstream.json();
    const posts = [];
    const seen = new Set();
    for (const item of data) {
      const permalink = httpsUrl(item.permalink);
      const imageUrl = httpsUrl(item.media_type === 'VIDEO' ? item.thumbnail_url : item.media_url);
      const shortcode = permalink?.pathname.match(/\/(?:p|reel|tv)\/([\w-]+)\/?$/)?.[1];
      if (!['www.instagram.com', 'instagram.com'].includes(permalink?.hostname) ||
          !shortcode || seen.has(shortcode) || !imageUrl || !Number.isFinite(Date.parse(item.timestamp))) continue;
      seen.add(shortcode);
      posts.push({shortcode, url: permalink.href, imageUrl: imageUrl.href, publishedAt: item.timestamp});
    }
    posts.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
    response.setHeader('Cache-Control', 'public, s-maxage=900, stale-while-revalidate=3600');
    return response.status(200).json({posts: posts.slice(0, 6)});
  } catch {
    response.setHeader('Cache-Control', 'no-store');
    return response.status(502).json({posts: []});
  }
};
