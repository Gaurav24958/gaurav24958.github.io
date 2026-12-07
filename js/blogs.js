/**
 * Shared blog catalog rendered on both the India and Ireland Blogs pages.
 * Add new Substack articles to the top of BLOG_POSTS so they appear on both chapters automatically.
 */
const BLOG_POSTS = [
  {
    title: 'GOOGLE . STRIPE . AMAZON',
    subtitle: '44 Days of Interviews, Introspection & Iteration',
    url: 'https://gaurav24.substack.com/p/amazon-sde-internship-masters-ireland',
    image: '/assets/blogs/google-stripe-amazon.jpg',
    imageAlt: '25 Applications, 1 Offer — Sankey funnel diagram from applications to Amazon SDE Intern 2027 offer',
    publication: 'Substack',
    date: 'Dec 7, 2026',
    readingTime: '3 min read',
  },
  {
    title: 'Amazon SDE Internship Interview Experience',
    subtitle: 'From online assessment to an offer the next day',
    url: 'https://gaurav24.substack.com/p/amazon-sde-internship-interview-experience-dublin',
    image: '/assets/blogs/amazon-sde-interview.jpg',
    imageAlt: 'Amazon SDE Internship Interview — Dublin, Summer 2027, Offer received',
    publication: 'Substack',
    date: 'Dec 7, 2026',
    readingTime: '6 min read',
  },
  {
    title: 'Google SRE Internship Interview Experience',
    subtitle: 'Two easy OA questions and two coding rounds on a blank IDE',
    url: 'https://gaurav24.substack.com/p/google-sre-internship-interview-experience-dublin',
    image: '/assets/blogs/google-sre-interview.jpg',
    imageAlt: 'Google SRE Internship Interview — Dublin, My interview experience',
    publication: 'Substack',
    date: 'Dec 7, 2026',
    readingTime: '4 min read',
  },
  {
    title: 'Stripe New Grad Interview Experience',
    subtitle: '15/25 on the OA, then a live round that went wrong',
    url: 'https://gaurav24.substack.com/p/stripe-new-grad-swe-interview-experience',
    image: '/assets/blogs/stripe-new-grad-interview.jpg',
    imageAlt: 'Stripe New Grad Interview — Software Engineer, My interview experience',
    publication: 'Substack',
    date: 'Dec 7, 2026',
    readingTime: '3 min read',
  },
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

/**
 * Initializes mobile horizontal carousel controls, active dot sync,
 * and scroll-driven animation fallback when multiple blogs are present.
 */
function initBlogsCarousel(track) {
  const cards = Array.from(track.querySelectorAll(':scope > .blog-card-link'));
  const controls = document.getElementById('blogs-carousel-controls');
  const dotsNav = document.getElementById('blogs-carousel-dots');
  const statusEl = document.getElementById('blogs-carousel-status');

  if (cards.length <= 1) {
    track.classList.add('blogs-grid--single');
    if (controls) controls.hidden = true;
    return;
  }

  track.classList.remove('blogs-grid--single');
  if (!controls || !dotsNav) return;

  controls.hidden = false;
  const prevBtn = controls.querySelector('[data-direction="previous"]');
  const nextBtn = controls.querySelector('[data-direction="next"]');

  dotsNav.innerHTML = cards
    .map((card, index) => {
      const titleEl = card.querySelector('.blog-card__title');
      const titleText = titleEl ? titleEl.textContent.trim() : `Blog ${index + 1}`;
      return `<button type="button" class="blogs-carousel-dot" data-index="${index}" aria-label="Go to blog ${index + 1}: ${escapeHtml(titleText)}"${index === 0 ? ' aria-current="true"' : ''}></button>`;
    })
    .join('');

  const dotButtons = Array.from(dotsNav.querySelectorAll('.blogs-carousel-dot'));
  let activeIndex = 0;
  let settledIndex = 0;
  let pendingIndex = null;
  let pendingStartScrollLeft = null;
  let rafId = null;
  let scrollEndTimer = null;

  const getNearestIndex = () => {
    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;
    let bestIndex = 0;
    let bestDist = Infinity;

    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.left + rect.width / 2;
      const dist = Math.abs(cardCenter - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIndex = index;
      }
    });

    return bestIndex;
  };

  const syncDots = (index) => {
    if (index === activeIndex && dotButtons[index]?.getAttribute('aria-current') === 'true') {
      return;
    }
    activeIndex = index;
    dotButtons.forEach((dot, i) => {
      if (i === index) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });
  };

  const syncButtons = (index) => {
    if (!prevBtn || !nextBtn) return;
    const prevWasFocused = document.activeElement === prevBtn;
    const nextWasFocused = document.activeElement === nextBtn;

    prevBtn.disabled = index <= 0;
    nextBtn.disabled = index >= cards.length - 1;

    if (prevBtn.disabled && prevWasFocused && !nextBtn.disabled) {
      nextBtn.focus();
    } else if (nextBtn.disabled && nextWasFocused && !prevBtn.disabled) {
      prevBtn.focus();
    }
  };

  const scrollToCard = (targetIndex) => {
    const clamped = Math.max(0, Math.min(cards.length - 1, targetIndex));
    const card = cards[clamped];
    if (!card) return;

    const trackRect = track.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const delta = cardRect.left + cardRect.width / 2 - (trackRect.left + trackRect.width / 2);

    pendingIndex = clamped;
    pendingStartScrollLeft = track.scrollLeft;
    syncDots(clamped);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({
      left: delta,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleSettle = () => {
    if (
      pendingIndex !== null &&
      pendingStartScrollLeft !== null &&
      Math.abs(track.scrollLeft - pendingStartScrollLeft) < 1 &&
      pendingIndex !== getNearestIndex()
    ) {
      return;
    }

    const current = getNearestIndex();
    pendingIndex = null;
    pendingStartScrollLeft = null;
    syncDots(current);
    syncButtons(current);

    if (current !== settledIndex) {
      settledIndex = current;
      if (statusEl) {
        statusEl.textContent = `Blog ${current + 1} of ${cards.length}`;
      }
    }
  };

  // Optional scroll-driven scale/opacity fallback when CSS animation-timeline: view() is unsupported
  const supportsViewTimeline =
    typeof CSS !== 'undefined' &&
    CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  const mobileMq = window.matchMedia('(max-width: 768px)');
  const motionMq = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const fallbackAnimations = new Map();

  const updateFallbackAnimations = () => {
    if (supportsViewTimeline || !mobileMq.matches || !motionMq.matches) {
      fallbackAnimations.forEach((anim) => anim.cancel());
      fallbackAnimations.clear();
      return;
    }

    const trackRect = track.getBoundingClientRect();
    if (!trackRect.width) return;

    cards.forEach((card) => {
      let anim = fallbackAnimations.get(card);
      if (!anim && typeof card.animate === 'function') {
        anim = card.animate(
          [
            { transform: 'scale(0.93)', opacity: 0.68 },
            { transform: 'scale(1)', opacity: 1 },
            { transform: 'scale(0.93)', opacity: 0.68 },
          ],
          { duration: 1, fill: 'both' }
        );
        anim.pause();
        fallbackAnimations.set(card, anim);
      }
      if (!anim) return;

      const rect = card.getBoundingClientRect();
      const rawProgress = (rect.left + rect.width / 2 - trackRect.left) / trackRect.width;
      const clampedProgress = Math.max(0, Math.min(1, rawProgress));
      anim.currentTime = clampedProgress;
    });
  };

  track.addEventListener(
    'scroll',
    () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          if (pendingIndex === null) {
            syncDots(getNearestIndex());
          }
          updateFallbackAnimations();
        });
      }

      if (!('onscrollend' in window)) {
        window.clearTimeout(scrollEndTimer);
        scrollEndTimer = window.setTimeout(handleSettle, 140);
      }
    },
    { passive: true }
  );

  if ('onscrollend' in window) {
    track.addEventListener('scrollend', handleSettle);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const base = pendingIndex !== null ? pendingIndex : getNearestIndex();
      scrollToCard(base - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const base = pendingIndex !== null ? pendingIndex : getNearestIndex();
      scrollToCard(base + 1);
    });
  }

  dotButtons.forEach((dot) => {
    dot.addEventListener('click', () => {
      const index = Number(dot.dataset.index);
      if (!Number.isNaN(index)) {
        scrollToCard(index);
      }
    });
  });

  window.addEventListener('resize', updateFallbackAnimations, { passive: true });
  syncButtons(0);
  updateFallbackAnimations();
}

function initBlogsPage() {
  const grid = document.getElementById('blogs-grid');
  if (!grid) return;

  if (BLOG_POSTS.length === 0) {
    grid.innerHTML = '<p class="blogs-empty">New essays are on the way.</p>';
    return;
  }

  grid.innerHTML = BLOG_POSTS.map((post, index) => createBlogCardMarkup(post, index)).join('');
  initBlogsCarousel(grid);
}

document.addEventListener('DOMContentLoaded', initBlogsPage);
