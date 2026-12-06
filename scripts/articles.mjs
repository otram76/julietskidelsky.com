const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

export const placeholderNotice = 'Placeholder article — sample content for this website preview.';

export function articlePath(article) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) {
    throw new Error('Article slug must be a simple lowercase URL segment.');
  }
  return `/blog/${article.slug}/`;
}

export function newestArticles(articles, limit = articles.length) {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
}

export function renderArticleCards(articles, { limit = 3, headingLevel = 3 } = {}) {
  const level = headingLevel === 2 ? 2 : 3;
  return `<div class="article-grid">${newestArticles(articles, limit).map(article => {
    const href = articlePath(article);
    const placeholder = article.placeholder !== false;
    return `<article class="article-card">
      <a class="article-card-image" href="${href}" tabindex="-1" aria-hidden="true"><img src="${escapeHTML(article.image)}" width="800" height="560" alt="" loading="lazy"></a>
      <div class="article-card-content">
        <p class="article-card-label">${placeholder ? 'Placeholder article' : 'From Juliet'}</p>
        <p class="article-meta"><span>${escapeHTML(article.category)}</span><time datetime="${escapeHTML(article.date)}">${placeholder ? 'Sample · ' : ''}${escapeHTML(article.displayDate)}</time></p>
        <h${level}><a href="${href}">${escapeHTML(article.title)}</a></h${level}>
        <p class="article-card-excerpt">${escapeHTML(article.excerpt)}</p>
        <a class="text-link article-card-link" href="${href}" aria-label="${placeholder ? 'Read sample' : 'Read article'}: ${escapeHTML(article.title)}">${placeholder ? 'Read sample article' : 'Read article'}</a>
      </div>
    </article>`;
  }).join('')}</div>`;
}

function renderReferences(references) {
  if (references == null || (typeof references === 'string' && !references.trim())) return '';
  if (!Array.isArray(references)) throw new Error('Article references must be an array.');
  if (!references.length) return '';
  const links = references.map(reference => {
    if (typeof reference?.title !== 'string' || !reference.title.trim() || typeof reference.url !== 'string') {
      throw new Error('Article references need a title and a public HTTPS URL.');
    }
    const value = reference.url.trim();
    let url;
    try { url = new URL(value); } catch { throw new Error('Article references need an absolute HTTPS URL.'); }
    const host = url.hostname.toLowerCase().replace(/\.$/, '');
    const privateSource = /(?:^|\.)(?:notion\.(?:com|so|site)|notion-static\.com|notionusercontent\.com)$/.test(host)
      || /notion-file-block|prod-files-secure|collection:\/\//i.test(url.href)
      || [...url.searchParams.keys()].some(key => /^(?:X-Amz-(?:Credential|Signature|Security-Token)|X-Goog-(?:Credential|Signature))$/i.test(key));
    const localHost = host === 'localhost' || /\.(?:localhost|local|internal)$/.test(host)
      || /^\[/.test(host) || /^\d+(?:\.\d+){3}$/.test(host);
    if (!/^https:\/\//i.test(value) || /[\u0000-\u0020\u007f]/.test(value) || url.protocol !== 'https:' || url.username || url.password || privateSource || localHost) {
      throw new Error('Article references need a public HTTPS URL without private source credentials.');
    }
    return `<li><a href="${escapeHTML(url.href)}">${escapeHTML(reference.title.trim())}</a></li>`;
  });
  return `\n        <section class="article-references"><h2>Further reading</h2><ul>${links.join('')}</ul></section>`;
}

export function renderArticleBody(article) {
  const placeholder = article.placeholder !== false;
  return `<article class="article-page">
    <header class="page-hero tint article-page-header"><div class="wrap">
      <a class="text-link article-back" href="/blog/">All articles</a>
      <p class="eyebrow">${escapeHTML(article.category)}</p>
      <h1>${escapeHTML(article.title)}</h1>
      <p class="article-page-meta">${!placeholder && article.author ? `By ${escapeHTML(article.author)} · ` : ''}<time datetime="${escapeHTML(article.date)}">${placeholder ? 'Sample · ' : ''}${escapeHTML(article.displayDate)}</time></p>
      ${placeholder ? `<p class="article-placeholder-notice">${placeholderNotice}</p>` : ''}
    </div></header>
    <div class="wrap article-reading-layout">
      <img class="article-page-art" src="${escapeHTML(article.image)}" width="${article.imageWidth || 800}" height="${article.imageHeight || 560}" alt="${escapeHTML(article.imageAlt)}">
      <div class="article-prose">
        <p class="article-lede">${escapeHTML(article.intro)}</p>
        ${article.sections.map(section => `<section><h2>${escapeHTML(section.heading)}</h2>${section.paragraphs.map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join('')}</section>`).join('')}${renderReferences(article.references)}
        ${placeholder ? '<p class="article-end-note">This is illustrative placeholder content for the design preview. It is not a published article by Juliet.</p>' : '<p class="article-end-note"><a href="/contact/">Get in touch with Juliet</a> to ask a question or explore working together.</p>'}
        <a class="text-link" href="/blog/">Back to all articles</a>
      </div>
    </div>
  </article>`;
}
