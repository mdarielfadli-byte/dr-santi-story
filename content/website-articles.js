const articles = require('../content/linkedin-articles.json');
const siteUrl = 'https://www.drsantistory.com';

const bySlug = new Map(articles.map(article => [article.slug, {
  ...article,
  imageUrl: new URL(article.imageUrl, siteUrl).href
}]));

function findWebsiteArticle(slug) {
  return bySlug.get(slug);
}

function mergeWebsiteArticles(existing = []) {
  const merged = new Map(existing.map(article => [article.slug, article]));
  for (const [slug, {body, ...article}] of bySlug) {
    merged.set(slug, article);
  }
  return Array.from(merged.values()).sort((a, b) =>
    Date.parse(b.publishedAt || b._updatedAt || 0) - Date.parse(a.publishedAt || a._updatedAt || 0)
  );
}

module.exports = {findWebsiteArticle, mergeWebsiteArticles};
