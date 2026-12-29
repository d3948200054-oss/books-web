// Reusable chapter section component:
// 1. Seamless painterly world backdrop (no fake dots, no hard divider lines between books!)
// 2. Book title, tagline, price, and full story summary
// 3. Sticky scroll-driven 3D page-turning graphic novel (cover + 4 double-page comic spreads with REAL images!)
//    Readers can scroll naturally OR click Prev / Next / page dots to flip every leaf.
// 4. Full dynamic asymmetric 8-panel comic book page spread with tilted narration captions,
//    authentic speech balloons with tails, transmission boxes, halftone shading, and comic SFX lettering!
// 5. Collectible die-cut sticker pack for the book.

import { ICONS } from './icons.js'
import { renderBackdrop } from './weather.js'

const SYSTEM_SPEAKERS = new Set([
  'Computer',
  'Note',
  'Map',
  'Text on Page',
  'From Inside',
  'Unknown Voice',
  'Mission Control',
])

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function renderSpeechBubble(entry, compact = false) {
  const isSignal = SYSTEM_SPEAKERS.has(entry.speaker)
  const cls = isSignal ? 'bubble bubble-signal' : 'bubble bubble-speech'
  return `
    <div class="${cls} ${compact ? 'bubble-compact' : ''}">
      <span class="bubble-speaker">${escapeHtml(entry.speaker)}</span>
      <p class="bubble-text">${escapeHtml(entry.line)}</p>
    </div>`
}

function renderMiniComicPanel(panel, compact = true) {
  const num = String(panel.num).padStart(2, '0')
  return `
    <div class="book-mini-panel">
      <div class="book-mini-caption">
        <span class="book-mini-num">${num} · ${escapeHtml(panel.title)}</span>
        <p>${escapeHtml(panel.scene)}</p>
      </div>
      <div class="book-mini-dialogues">
        ${panel.dialogue.map((d) => renderSpeechBubble(d, compact)).join('')}
      </div>
    </div>`
}

// 4 double-page leaves + cover = 5 flip states (0 = closed cover, 4 = ending spread)
// Leaf i rotates to -180deg when pageStep >= i + 1
function renderFlipBook(book) {
  const [p1, p2, p3, p4, p5, p6, p7, p8] = book.panels

  return `
    <div class="book-scroll-runway" data-runway="${book.id}">
      <div class="book-sticky-frame">
        <div class="book-stage-header">
          <span class="book-stage-hint hidden md:inline">Scroll down or click pages to flip</span>
          <span class="book-stage-hint md:hidden">Tap book or Next / Prev to flip</span>
          <span class="book-page-readout" data-page-readout="${book.id}">Cover · 1 / 5</span>
        </div>

        <div class="flipbook-perspective">
          <div class="flipbook" data-flipbook="${book.id}" data-step="0" role="region" aria-label="${escapeHtml(book.title)} page-turning graphic novel preview">
            <!-- Fixed base back board right page (Spread 4 right: Preview End + Sticker) -->
            <div class="flipbook-base-right">
              <div class="fb-page fb-page-cream fb-end-page">
                <p class="fb-kicker">PREVIEW END</p>
                <p class="fb-end-quote">
                  The opening mystery is only the beginning. The full story continues beyond this preview.
                </p>
                <div class="fb-end-sticker">
                  <img
                    src="/images/stickers/sticker-${book.id}.webp"
                    alt="${escapeHtml(book.stickerAlt)}"
                    width="512"
                    height="512"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <p class="fb-end-title">${escapeHtml(book.title)}</p>
                <p class="fb-end-price">${escapeHtml(book.price)} · Graphic Novel</p>
                <span class="fb-page-num">8</span>
              </div>
            </div>

            <!-- Leaf 4 (Front: Right side of Spread 3 = Scene 2 art | Back: Left side of Spread 4 = Panels 07 & 08) -->
            <div class="flip-leaf leaf-4" data-leaf="4">
              <div class="leaf-face leaf-front fb-page fb-page-art">
                <img
                  src="${book.scenes.s2}"
                  alt="${escapeHtml(book.scenes.s2Alt)}"
                  width="880"
                  height="587"
                  loading="lazy"
                  decoding="async"
                  class="fb-full-art"
                />
                <div class="fb-art-caption">
                  <span>SCENE II</span>
                  <strong>${escapeHtml(p7.title)}</strong>
                </div>
                <span class="fb-page-num fb-page-num-light">6</span>
              </div>
              <div class="leaf-face leaf-back fb-page fb-page-cream">
                <p class="fb-kicker">CLIMAX · CHAPTER ${escapeHtml(book.number)}</p>
                <div class="fb-panel-stack">
                  ${renderMiniComicPanel(p7)}
                  ${renderMiniComicPanel(p8)}
                </div>
                <span class="fb-page-num">7</span>
              </div>
            </div>

            <!-- Leaf 3 (Front: Right side of Spread 2 = Panels 03 & 04 | Back: Left side of Spread 3 = Panels 05 & 06) -->
            <div class="flip-leaf leaf-3" data-leaf="3">
              <div class="leaf-face leaf-front fb-page fb-page-cream">
                <p class="fb-kicker">PANELS 03 – 04</p>
                <div class="fb-panel-stack">
                  ${renderMiniComicPanel(p3)}
                  ${renderMiniComicPanel(p4)}
                </div>
                <span class="fb-page-num">4</span>
              </div>
              <div class="leaf-face leaf-back fb-page fb-page-cream">
                <p class="fb-kicker">PANELS 05 – 06</p>
                <div class="fb-panel-stack">
                  ${renderMiniComicPanel(p5)}
                  ${renderMiniComicPanel(p6)}
                </div>
                <span class="fb-page-num">5</span>
              </div>
            </div>

            <!-- Leaf 2 (Front: Right side of Spread 1 = Panels 01 & 02 | Back: Left side of Spread 2 = Scene 1 comic art plate + summary pullout) -->
            <div class="flip-leaf leaf-2" data-leaf="2">
              <div class="leaf-face leaf-front fb-page fb-page-cream">
                <p class="fb-kicker">${escapeHtml(book.chapterTitle)}</p>
                <div class="fb-panel-stack">
                  ${renderMiniComicPanel(p1)}
                  ${renderMiniComicPanel(p2)}
                </div>
                <span class="fb-page-num">2</span>
              </div>
              <div class="leaf-face leaf-back fb-page fb-page-art">
                <img
                  src="${book.scenes.s1}"
                  alt="${escapeHtml(book.scenes.s1Alt)}"
                  width="880"
                  height="587"
                  loading="lazy"
                  decoding="async"
                  class="fb-full-art"
                />
                <div class="fb-art-caption">
                  <span>SCENE I</span>
                  <strong>${escapeHtml(p1.title)}</strong>
                </div>
                <span class="fb-page-num fb-page-num-light">3</span>
              </div>
            </div>

            <!-- Leaf 1: Hardcover Front (Front: Actual cover art | Back: Full Story Summary + Titleplate) -->
            <div class="flip-leaf leaf-1" data-leaf="1">
              <div class="leaf-face leaf-front fb-cover-outer">
                <img
                  src="/images/covers/${book.id}.webp"
                  srcset="/images/covers/${book.id}-sm.webp 400w, /images/covers/${book.id}.webp 640w"
                  sizes="(max-width: 640px) 168px, 310px"
                  alt="${escapeHtml(book.coverAlt)}"
                  width="640"
                  height="1021"
                  loading="lazy"
                  decoding="async"
                />
                <div class="book-3d-sheen" aria-hidden="true"></div>
              </div>
              <div class="leaf-face leaf-back fb-page fb-page-dark">
                <div class="fb-titleplate">
                  <span class="fb-plate-star" aria-hidden="true">✦</span>
                  <p class="fb-plate-kicker">${escapeHtml(book.categoryLabel)} · ${escapeHtml(book.subgenre)}</p>
                  <h4 class="fb-plate-title">${escapeHtml(book.title)}</h4>
                  <span class="fb-plate-rule"></span>
                  <p class="fb-plate-summary">${escapeHtml(book.summary)}</p>
                  <p class="fb-plate-tagline">“${escapeHtml(book.tagline)}”</p>
                </div>
                <span class="fb-page-num fb-page-num-light">1</span>
              </div>
            </div>

            <!-- Center book spine crease highlight -->
            <div class="flipbook-spine-shadow" aria-hidden="true"></div>
          </div>
        </div>

        <!-- Tactile manual controls for keyboard / click / reduced-motion readers -->
        <div class="flipbook-controls">
          <button type="button" class="flip-btn" data-flip-prev="${book.id}" aria-label="Previous page in ${escapeHtml(book.title)}">
            ← Prev
          </button>
          <div class="flip-dots" role="tablist" aria-label="Pages in ${escapeHtml(book.title)}">
            ${[0, 1, 2, 3, 4]
              .map(
                (i) =>
                  `<button type="button" class="flip-dot ${i === 0 ? 'is-active' : ''}" data-flip-goto="${book.id}:${i}" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}" aria-label="Show spread ${i + 1} of 5"></button>`
              )
              .join('')}
          </div>
          <button type="button" class="flip-btn" data-flip-next="${book.id}" aria-label="Next page in ${escapeHtml(book.title)}">
            Next →
          </button>
        </div>
      </div>
    </div>`
}

function renderDynamicComicPanel(panel, idx, book) {
  const num = String(panel.num).padStart(2, '0')
  const sfx = book.scenes.sfx[idx] || ''
  const layoutClasses = [
    'cp-span-7 cp-splash',    // Panel 1: wide cinematic splash with Scene 1 artwork
    'cp-span-5 cp-tilt-r',    // Panel 2: tall offset dramatic cut with zoomed art crop
    'cp-span-4 cp-tilt-l',    // Panel 3
    'cp-span-4 cp-halftone',  // Panel 4
    'cp-span-4 cp-tilt-r',    // Panel 5
    'cp-span-5 cp-tilt-l',    // Panel 6: tall dramatic cut with zoomed Scene 2 art crop
    'cp-span-7 cp-splash',    // Panel 7: wide climax splash with Scene 2 artwork
    'cp-span-12 cp-finale',   // Panel 8: full-width cliffhanger banner
  ]
  const isSplash = idx === 0 || idx === 6
  const artHtml =
    idx === 0
      ? `<div class="cp-art-wrap">
          <img src="${book.scenes.s1}" alt="${escapeHtml(book.scenes.s1Alt)}" width="880" height="587" loading="lazy" decoding="async" />
          <div class="cp-art-fade" aria-hidden="true"></div>
          ${sfx ? `<span class="cp-sfx cp-sfx-on-art" aria-hidden="true">${escapeHtml(sfx)}</span>` : ''}
        </div>`
      : idx === 1
        ? `<div class="cp-art-wrap cp-art-detail">
            <img src="${book.scenes.s1}" alt="" width="880" height="587" loading="lazy" decoding="async" style="object-position:75% 45%;transform:scale(1.38);" aria-hidden="true" />
            <div class="cp-art-fade" aria-hidden="true"></div>
            ${sfx ? `<span class="cp-sfx cp-sfx-on-art" aria-hidden="true">${escapeHtml(sfx)}</span>` : ''}
          </div>`
        : idx === 5
          ? `<div class="cp-art-wrap cp-art-detail">
              <img src="${book.scenes.s2}" alt="" width="880" height="587" loading="lazy" decoding="async" style="object-position:62% 52%;transform:scale(1.42);" aria-hidden="true" />
              <div class="cp-art-fade" aria-hidden="true"></div>
              ${sfx ? `<span class="cp-sfx cp-sfx-on-art" aria-hidden="true">${escapeHtml(sfx)}</span>` : ''}
            </div>`
          : idx === 6
            ? `<div class="cp-art-wrap">
                <img src="${book.scenes.s2}" alt="${escapeHtml(book.scenes.s2Alt)}" width="880" height="587" loading="lazy" decoding="async" />
                <div class="cp-art-fade" aria-hidden="true"></div>
                ${sfx ? `<span class="cp-sfx cp-sfx-on-art" aria-hidden="true">${escapeHtml(sfx)}</span>` : ''}
              </div>`
            : ''

  const inlineSfx =
    !artHtml && sfx
      ? `<div class="cp-sfx-inline" aria-hidden="true"><span>${escapeHtml(sfx)}</span></div>`
      : ''

  return `
    <article class="cp-card ${layoutClasses[idx] || 'cp-span-4'} ${isSplash ? 'cp-has-splash' : ''} reveal-item" style="--stagger:${idx}">
      ${artHtml}
      <div class="cp-inner">
        <div class="cp-caption-box">
          <div class="cp-meta">
            <span class="cp-num">PANEL ${num}</span>
            <h4 class="cp-title">${escapeHtml(panel.title)}</h4>
          </div>
          <p class="cp-scene">${escapeHtml(panel.scene)}</p>
        </div>
        ${inlineSfx}
        <div class="cp-bubbles">
          ${panel.dialogue.map((d) => renderSpeechBubble(d, false)).join('')}
        </div>
      </div>
    </article>`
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
        <p class="text-sm text-[#c8cad8] mt-2 max-w-xl">
          Includes <strong class="text-[#f4f1ea] font-medium">${escapeHtml(book.stickerName)}</strong> (${escapeHtml(book.stickerNote)}). Companion editions planned for this four-piece pack:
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
  return `
    <section
      id="chapter-${book.id}"
      class="chapter-section chapter-${book.id}"
      style="--ch-accent:${book.accent};--ch-accent-soft:${book.accentSoft};--ch-accent-glow:${book.accentGlow};--ch-bg:${book.bgTint};"
      aria-labelledby="chapter-title-${book.id}"
      data-chapter="${book.id}"
    >
      <!-- Real painterly world backdrop dissolving seamlessly at top & bottom (ZERO lines!) -->
      ${renderBackdrop(book)}

      <div class="chapter-inner">
        <!-- Chapter Header + Full Story Summary -->
        <div class="chapter-lead reveal-item">
          <div class="chapter-lead-badges">
            <span class="chapter-num-badge">CHAPTER ${escapeHtml(book.number)}</span>
            <span class="chapter-genre-pill">${escapeHtml(book.categoryLabel)} · ${escapeHtml(book.subgenre)}</span>
          </div>

          <div class="chapter-lead-grid">
            <div>
              <h3 id="chapter-title-${book.id}" class="chapter-title">
                ${escapeHtml(book.title)}
              </h3>
              <p class="chapter-tagline">${escapeHtml(book.tagline)}</p>
              <div class="chapter-price-row">
                <span class="chapter-price">${escapeHtml(book.price)}</span>
                <span class="chapter-edition-note">Graphic Novel · Readers 16+</span>
              </div>
              <div class="chapter-actions">
                <button type="button" class="btn-primary" data-add-cart="${book.id}">
                  ${ICONS.bag}
                  <span>Add to Bag — ${escapeHtml(book.price)}</span>
                </button>
                <a href="#panels-${book.id}" class="btn-outline">
                  <span>Full Comic Spread</span>
                  ${ICONS.arrowDown}
                </a>
              </div>
            </div>

            <div class="chapter-summary-card">
              <p class="eyebrow">COMPLETE STORY SUMMARY</p>
              <p class="chapter-summary">${escapeHtml(book.summary)}</p>
              <p class="mt-3 text-xs uppercase tracking-[0.16em] text-[#a5aac0]">
                ${escapeHtml(book.chapterTitle)} · 8 Illustrated Comic Panels
              </p>
            </div>
          </div>
        </div>

        <!-- Sticky Scroll-Driven 3D Page-Turning Hardcover Comic Book -->
        ${renderFlipBook(book)}

        <!-- Full Dynamic Asymmetric Graphic-Novel Page Spread (All 8 Panels + Real Artwork!) -->
        <div id="panels-${book.id}" class="chapter-panels-wrap">
          <div class="chapter-panels-head">
            <div>
              <p class="eyebrow">READ THE FULL OPENING</p>
              <h4 class="font-display text-2xl sm:text-3xl text-[#f4f1ea] mt-1">
                ${escapeHtml(book.chapterTitle)}
              </h4>
            </div>
            <img
              src="/images/stickers/sticker-${book.id}.webp"
              alt=""
              width="512"
              height="512"
              loading="lazy"
              decoding="async"
              class="panels-corner-sticker"
              aria-hidden="true"
            />
          </div>

          <div class="comic-page-sheet">
            <div class="cp-grid">
              ${book.panels.map((p, i) => renderDynamicComicPanel(p, i, book)).join('')}
            </div>
          </div>

          <p class="chapter-preview-end">
            Preview End — The opening mystery is only the beginning. The full story continues beyond this preview.
          </p>
        </div>

        <!-- Collectible Sticker Pack -->
        ${renderStickerStrip(book)}
      </div>
    </section>`
}
