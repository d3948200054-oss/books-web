// Reusable chapter section component — renders all 6 books sequentially
// Order inside each chapter:
// 1. Opening weather effect
// 2. 3D CSS book whose cover swings open as it enters view (+ dynamic floating sticker)
// 3. Title, tagline, price, story summary, add-to-bag
// 4. All 8 panels from the PDF as real HTML comic panels (scene + dialogue)
// 5. Optional comic spread image (only if public/images/comics/NAME.webp exists)
// 6. The book's collectible sticker + 4-piece collection overview
// 7. Closing weather effect

import { ICONS } from './icons.js'
import { renderWeather } from './weather.js'

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function renderDialogueLine(entry) {
  const isSystem = ['Computer', 'Note', 'Map', 'Text on Page', 'From Inside', 'Unknown Voice', 'Mission Control'].includes(
    entry.speaker
  )
  return `
    <div class="comic-line ${isSystem ? 'comic-line-signal' : 'comic-line-speech'}">
      <span class="comic-speaker">${escapeHtml(entry.speaker)}</span>
      <p class="comic-quote">${escapeHtml(entry.line)}</p>
    </div>`
}

function renderComicPanel(panel, index) {
  const num = String(panel.num).padStart(2, '0')
  return `
    <article class="comic-panel reveal-item" style="--stagger:${index}">
      <div class="comic-panel-top">
        <span class="comic-panel-num">PANEL ${num}</span>
        <span class="comic-panel-dot" aria-hidden="true"></span>
      </div>
      <h4 class="comic-panel-title">${escapeHtml(panel.title)}</h4>
      <p class="comic-scene">${escapeHtml(panel.scene)}</p>
      <div class="comic-dialogues">
        ${panel.dialogue.map(renderDialogueLine).join('')}
      </div>
    </article>`
}

function renderBookStage(book) {
  return `
    <div class="chapter-book-stage">
      <div class="chapter-book-glow" aria-hidden="true"></div>

      <!-- Dynamic floating book sticker peeling in beside the 3D book -->
      <figure class="chapter-dynamic-sticker" aria-hidden="true">
        <img
          src="/images/stickers/sticker-${book.id}.webp"
          alt=""
          width="512"
          height="512"
          loading="lazy"
          decoding="async"
          class="dynamic-sticker-img"
        />
      </figure>

      <div class="book-3d-wrap">
        <div
          class="book-3d"
          data-book-stage="${book.id}"
          role="group"
          aria-label="${escapeHtml(book.title)} interactive 3D cover preview"
        >
          <div class="book-3d-back" aria-hidden="true"></div>
          <div class="book-3d-pages" aria-hidden="true">
            <div class="book-inside-sheet">
              <p class="inside-eyebrow">PORTAL PAGES · ${escapeHtml(book.categoryLabel.toUpperCase())}</p>
              <p class="inside-chapter">${escapeHtml(book.chapterTitle)}</p>
              <div class="inside-rule"></div>
              <p class="inside-opening">
                “${escapeHtml(book.panels[0].dialogue[0].line.replace(/[“”]/g, ''))}”
              </p>
              <p class="inside-meta">8-PANEL OPENING PREVIEW · ${escapeHtml(book.price)}</p>
            </div>
          </div>
          <div class="book-3d-spine" aria-hidden="true">
            <span>${escapeHtml(book.title)}</span>
          </div>
          <div class="book-3d-front">
            <div class="book-3d-cover-outer">
              <img
                src="/images/covers/${book.id}.webp"
                srcset="/images/covers/${book.id}-sm.webp 400w, /images/covers/${book.id}.webp 640w"
                sizes="(max-width: 640px) 162px, 228px"
                alt="${escapeHtml(book.coverAlt)}"
                width="640"
                height="1021"
                loading="lazy"
                decoding="async"
              />
              <div class="book-3d-sheen" aria-hidden="true"></div>
            </div>
            <div class="book-3d-cover-inner" aria-hidden="true">
              <div class="cover-inner-frame">
                <span class="cover-inner-star">✦</span>
                <p class="cover-inner-eyebrow">EX LIBRIS</p>
                <p class="cover-inner-title">${escapeHtml(book.title)}</p>
                <span class="cover-inner-line"></span>
                <p class="cover-inner-num">Chapter ${escapeHtml(book.number)}</p>
                <p class="cover-inner-tag">${escapeHtml(book.subgenre)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        class="btn-cover-toggle"
        data-toggle-cover="${book.id}"
        aria-pressed="true"
        aria-label="Toggle 3D cover for ${escapeHtml(book.title)}"
      >
        <span class="toggle-dot" aria-hidden="true"></span>
        <span data-toggle-label>Close cover</span>
      </button>
    </div>`
}

function renderStickerStrip(book) {
  return `
    <div class="chapter-sticker-strip reveal-item">
      <div class="chapter-sticker-visual">
        <img
          src="/images/stickers/sticker-${book.id}.webp"
          alt="${escapeHtml(book.stickerAlt)}"
          width="512"
          height="512"
          loading="lazy"
          decoding="async"
          class="chapter-sticker-img"
        />
      </div>
      <div class="chapter-sticker-copy">
        <p class="eyebrow">COLLECTIBLE STICKER SET · ${escapeHtml(book.number)}</p>
        <h4 class="font-display text-xl sm:text-2xl text-[#f4f1ea] mt-1">${escapeHtml(book.title)} Sticker Pack</h4>
        <p class="text-sm text-[#b4b7c7] mt-2 max-w-xl">
          Includes <strong class="text-[#f4f1ea] font-medium">${escapeHtml(book.stickerName)}</strong> (${escapeHtml(book.stickerNote)}). Planned companion editions in this four-piece collection:
        </p>
        <ul class="sticker-mini-grid">
          ${book.stickerCollection
            .map(
              (item) => `
            <li class="sticker-mini-item ${item.featured ? 'is-live' : ''}">
              <span class="sticker-mini-name">
                ${escapeHtml(item.name)}
                ${item.featured ? '<span class="live-chip">Included</span>' : '<span class="soon-chip">Edition art</span>'}
              </span>
              <span class="sticker-mini-desc">${escapeHtml(item.desc)}</span>
            </li>`
            )
            .join('')}
        </ul>
      </div>
    </div>`
}

export function renderChapter(book) {
  const comicSection = book.hasComicImage
    ? `
      <figure class="chapter-comic-spread reveal-item">
        <img
          src="/images/comics/${book.id}.webp"
          alt="${escapeHtml(book.title)} illustrated comic preview spread"
          width="1200"
          height="675"
          loading="lazy"
          decoding="async"
        />
        <figcaption>Illustrated preview spread — ${escapeHtml(book.title)}</figcaption>
      </figure>`
    : ''

  return `
    <section
      id="chapter-${book.id}"
      class="chapter-section chapter-${book.id}"
      style="--ch-accent:${book.accent};--ch-accent-soft:${book.accentSoft};--ch-accent-glow:${book.accentGlow};--ch-bg:${book.bgTint};"
      aria-labelledby="chapter-title-${book.id}"
      data-chapter="${book.id}"
    >
      <!-- 1. Opening weather effect -->
      ${renderWeather(book.effect, 'open')}

      <div class="chapter-inner">
        <!-- Chapter divider heading bar -->
        <div class="chapter-meta-bar">
          <div class="flex items-center gap-3">
            <span class="chapter-num-badge">CHAPTER ${escapeHtml(book.number)}</span>
            <span class="chapter-genre-pill">${escapeHtml(book.categoryLabel)} · ${escapeHtml(book.subgenre)}</span>
          </div>
          <span class="chapter-effect-tag">
            ${ICONS.sparkle}
            <span>${escapeHtml(book.effectLabel)}</span>
          </span>
        </div>

        <!-- 2 & 3. 3D opening book + Title, tagline, price, summary -->
        <div class="chapter-hero-grid">
          ${renderBookStage(book)}

          <div class="chapter-intro-copy reveal-item">
            <p class="eyebrow">${escapeHtml(book.chapterTitle)}</p>
            <h3 id="chapter-title-${book.id}" class="chapter-title">
              ${escapeHtml(book.title)}
            </h3>
            <p class="chapter-tagline">${escapeHtml(book.tagline)}</p>

            <div class="chapter-price-row">
              <span class="chapter-price">${escapeHtml(book.price)}</span>
              <span class="chapter-edition-note">Graphic Novel · Readers 16+</span>
            </div>

            <p class="chapter-summary">${escapeHtml(book.summary)}</p>

            <div class="chapter-actions">
              <button
                type="button"
                class="btn-primary"
                data-add-cart="${book.id}"
              >
                ${ICONS.bag}
                <span>Add to Bag — ${escapeHtml(book.price)}</span>
              </button>
              <a href="#panels-${book.id}" class="btn-outline">
                <span>Read 8 Panels</span>
                ${ICONS.arrowDown}
              </a>
            </div>
          </div>
        </div>

        <!-- 4. All 8 panels from the PDF as real HTML comic panels -->
        <div id="panels-${book.id}" class="chapter-panels-wrap">
          <div class="chapter-panels-head">
            <p class="eyebrow">OPENING PREVIEW</p>
            <h4 class="font-display text-xl sm:text-2xl text-[#f4f1ea] mt-1">
              ${escapeHtml(book.chapterTitle)}
            </h4>
          </div>
          <div class="comic-grid">
            ${book.panels.map((p, i) => renderComicPanel(p, i)).join('')}
          </div>
          <p class="chapter-preview-end">
            Preview End — The opening mystery is only the beginning. The full story continues beyond this preview.
          </p>
        </div>

        <!-- 5. Optional comic spread image -->
        ${comicSection}

        <!-- 6. Book's collectible sticker showcase -->
        ${renderStickerStrip(book)}
      </div>

      <!-- 7. Closing weather effect -->
      ${renderWeather(book.effect, 'close')}
    </section>`
}
