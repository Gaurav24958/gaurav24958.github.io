/**
 * Shared blog catalog rendered on both the India and Ireland Blogs pages.
 * Add new Substack articles to the top of BLOG_POSTS so they appear on both chapters automatically.
 */
const BLOG_POSTS = [
  {
    title: 'My First Month in Dublin',
    subtitle:
      "A new city, Master's at Trinity, new beginnings, and a month full of experiences, discoveries, and possibilities.",
    url: 'https://gaurav24.substack.com/p/one-month-in-dublin-things-im-learning?r=rb3fl&utm_campaign=post&utm_medium=web',
    image: '/assets/blogs/my-first-month-in-dublin.jpg',
    imageAlt: 'Trinity College Dublin Campanile — cover image for My First Month in Dublin',
    publication: 'Substack',
    date: 'Oct 22, 2026',
    readingTime: '6 min read',
  },
];

/**
 * Escapes HTML special characters for safe template rendering.
 */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Builds a single common clickable blog card element linking to Substack in a new tab.
 */
function createBlogCardMarkup(post, index) {
  const isFirst = index === 0;
  const loadingAttr = isFirst ? 'eager' : 'lazy';
  const fetchPriorityAttr = isFirst ? ' fetchpriority="high"' : '';
  const metaParts = [post.publication, post.date, post.readingTime].filter(Boolean);

  return `
    <a
      class="blog-card-link"
      href="${escapeHtml(post.url)}"
      target="_blank"
      rel="noopener noreferrer"
    >
      <article class="card blog-card">
        <img
          class="blog-card__image"
          src="${escapeHtml(post.image)}"
          alt="${escapeHtml(post.imageAlt || post.title)}"
          width="1200"
          height="675"
          loading="${loadingAttr}"${fetchPriorityAttr}
        />
        <div class="blog-card__body">
          <header class="blog-card__header">
            <div class="blog-card__meta">
              ${metaParts.map((part) => `<span>${escapeHtml(part)}</span>`).join('<span aria-hidden="true">·</span>')}
            </div>
            <h2 class="blog-card__title">${escapeHtml(post.title)}</h2>
          </header>
          ${post.subtitle ? `<p class="blog-card__excerpt">${escapeHtml(post.subtitle)}</p>` : ''}
          <footer class="blog-card__footer">
            <span class="blog-card__cta">Read on Substack <span class="blog-card__arrow" aria-hidden="true">↗</span></span>
          </footer>
        </div>
      </article>
    </a>
  `;
}

function initBlogsPage() {
  const grid = document.getElementById('blogs-grid');
  if (!grid) return;

  if (BLOG_POSTS.length === 0) {
    grid.innerHTML = '<p class="blogs-empty">New essays are on the way.</p>';
    return;
  }

  grid.innerHTML = BLOG_POSTS.map((post, index) => createBlogCardMarkup(post, index)).join('');
}

document.addEventListener('DOMContentLoaded', initBlogsPage);
