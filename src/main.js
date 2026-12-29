import './style.css'
import { BOOKS, FAQ_ITEMS, CONTACT_LINKS } from './data/books.js'
import { ICONS } from './components/icons.js'
import { renderChapter } from './components/chapter.js'

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
if (!prefersReducedMotion) {
  document.documentElement.classList.add('js-ready')
}

// ── Inject crisp inline SVG icons into static shell ──
const mountIcon = (id, svg) => {
  const el = document.getElementById(id)
  if (el) el.innerHTML = svg
}
mountIcon('nav-logo', ICONS.portalMark)
mountIcon('footer-logo', ICONS.portalMark)
mountIcon('bag-icon', ICONS.bag)
mountIcon('mobile-menu-icon', ICONS.menu)
mountIcon('close-bag-icon', ICONS.close)
mountIcon('hero-star-1', ICONS.sparkle)
mountIcon('hero-cta-arrow', ICONS.arrowRight)

// ── Render Book Catalogue Grid (filterable: All / Sci-Fi / Adventure) ──
const bookGrid = document.getElementById('book-grid')
function renderBookGrid(filter = 'all') {
  const filtered = filter === 'all' ? BOOKS : BOOKS.filter((b) => b.category === filter)
  bookGrid.innerHTML = filtered
    .map(
      (book) => `
      <li class="book-card">
        <a href="#chapter-${book.id}" class="card-book-stage" aria-label="Scroll to ${book.title} chapter preview">
          <span class="card-book-cover">
            <img
              src="/images/covers/${book.id}.webp"
              srcset="/images/covers/${book.id}-sm.webp 400w, /images/covers/${book.id}.webp 640w"
              sizes="(max-width: 640px) 196px, 210px"
              alt="${book.coverAlt}"
              width="640"
              height="1021"
              loading="lazy"
              decoding="async"
            />
          </span>
        </a>

        <div class="mt-6 flex items-center justify-between gap-2 text-xs uppercase tracking-[0.16em]">
          <span style="color:${book.accent}">${book.categoryLabel}</span>
          <span class="text-[#a5aac0]">Ch. ${book.number}</span>
        </div>

        <h3 class="font-display text-xl sm:text-2xl text-[#f4f1ea] mt-2">${book.title}</h3>
        <p class="text-sm text-[#b4b7c7] mt-1.5">${book.tagline}</p>

        <div class="mt-auto pt-5 flex items-center justify-between border-t border-[#dfc893]/12">
          <span class="font-display text-xl text-[#eee0b8]">${book.price}</span>
          <span class="text-xs uppercase tracking-[0.12em] text-[#a5aac0]">${book.effectLabel}</span>
        </div>

        <div class="mt-4 flex gap-2">
          <a href="#chapter-${book.id}" class="btn-outline flex-1 justify-center !px-3 !text-xs">
            Read Chapter
          </a>
          <button type="button" class="btn-primary !px-4 !text-xs" data-add-cart="${book.id}" aria-label="Add ${book.title} to shopping bag">
            ${ICONS.bag}
            <span>Add</span>
          </button>
        </div>
      </li>`
    )
    .join('')
}
renderBookGrid('all')

// Genre filter tabs
const filterTabs = document.querySelectorAll('[data-filter]')
filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    filterTabs.forEach((t) => {
      t.classList.remove('is-active')
      t.setAttribute('aria-selected', 'false')
    })
    tab.classList.add('is-active')
    tab.setAttribute('aria-selected', 'true')
    renderBookGrid(tab.dataset.filter)
  })
})

// ── Render Chapter Quick Jump Pills ──
document.getElementById('chapter-quick-nav').innerHTML = BOOKS.map(
  (book) => `
    <a href="#chapter-${book.id}" class="chapter-jump-pill">
      <span class="chapter-jump-dot" style="background:${book.accent}" aria-hidden="true"></span>
      <span>${book.number}. ${book.title}</span>
    </a>`
).join('')

// ── Render All 6 Sequential Book Chapters via Reusable Component ──
document.getElementById('chapters-container').innerHTML = BOOKS.map(renderChapter).join('')

// ── Render Sticker Collections Vault ──
document.getElementById('stickers-grid').innerHTML = BOOKS.map(
  (book) => `
    <li class="sticker-vault-card">
      <div class="flex items-center justify-between text-xs uppercase tracking-[0.16em]">
        <span style="color:${book.accent}">${book.categoryLabel}</span>
        <span class="text-[#a5aac0]">Pack ${book.number}</span>
      </div>
      <div class="py-6">
        <img
          src="/images/stickers/sticker-${book.id}.webp"
          alt="${book.stickerAlt}"
          width="512"
          height="512"
          loading="lazy"
          decoding="async"
          class="sticker-vault-img"
        />
      </div>
      <h3 class="font-display text-lg text-[#f4f1ea]">${book.title}</h3>
      <p class="text-xs uppercase tracking-[0.14em] text-[#dfc893] mt-1">${book.stickerName}</p>
      <p class="text-sm text-[#b4b7c7] mt-2">${book.stickerNote}.</p>
      <a href="#chapter-${book.id}" class="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#dfc893] hover:text-[#eee0b8]">
        <span>View in chapter</span>
        ${ICONS.arrowRight}
      </a>
    </li>`
).join('')

// ── Render Why Portal Pages Pillars ──
const PILLARS = [
  {
    icon: ICONS.bookOpen,
    title: 'Original 8-Panel Worlds',
    desc: 'Every title opens with a complete, hand-written Chapter 1 preview featuring scene captions, crisp speech bubbles, and cliffhanger endings.',
  },
  {
    icon: ICONS.sticker,
    title: 'Die-Cut Collectible Art',
    desc: 'Six separate themed sticker packs inspired by antique brass, cosmic telemetry, red Martian stone, and forgotten jungle relics.',
  },
  {
    icon: ICONS.device,
    title: 'Built for Every Screen',
    desc: 'Mobile-first responsive layout, semantic HTML5, GPU-only transform and opacity effects, optimized WebP assets, and full reduced-motion support.',
  },
]
document.getElementById('why-grid').innerHTML = PILLARS.map(
  (p) => `
    <div class="editorial-card p-7">
      <div class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#dfc893]/35 text-[#dfc893]">
        ${p.icon}
      </div>
      <h3 class="font-display text-xl text-[#f4f1ea] mt-5">${p.title}</h3>
      <p class="text-sm leading-relaxed text-[#b4b7c7] mt-2.5">${p.desc}</p>
    </div>`
).join('')

// ── Render Accessible FAQ Accordion ──
const faqList = document.getElementById('faq-list')
faqList.innerHTML = FAQ_ITEMS.map(
  (item, idx) => `
    <div>
      <h3>
        <button
          type="button"
          class="faq-trigger flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-[#f4f1ea] hover:text-[#dfc893] transition-colors cursor-pointer"
          aria-expanded="${idx === 0 ? 'true' : 'false'}"
          aria-controls="faq-panel-${idx}"
          id="faq-btn-${idx}"
        >
          <span>${item.q}</span>
          <span class="faq-chevron text-[#dfc893] shrink-0">${ICONS.chevronDown}</span>
        </button>
      </h3>
      <div
        id="faq-panel-${idx}"
        role="region"
        aria-labelledby="faq-btn-${idx}"
        class="pb-5 text-sm leading-relaxed text-[#b4b7c7]"
        ${idx === 0 ? '' : 'hidden'}
      >
        ${item.a}
      </div>
    </div>`
).join('')

faqList.addEventListener('click', (e) => {
  const trigger = e.target.closest('.faq-trigger')
  if (!trigger) return
  const expanded = trigger.getAttribute('aria-expanded') === 'true'
  const panel = document.getElementById(trigger.getAttribute('aria-controls'))
  trigger.setAttribute('aria-expanded', String(!expanded))
  panel.hidden = expanded
})

// ── Render Contact Links for Om Shankar ──
document.getElementById('contact-links').innerHTML = CONTACT_LINKS.map(
  (link) => `
    <li>
      <a
        href="${link.href}"
        target="_blank"
        rel="noopener noreferrer"
        class="social-pill"
        aria-label="${link.label} — ${link.handle} (opens in new tab)"
      >
        <span class="social-icon-box">${ICONS[link.id]}</span>
        <span class="min-w-0">
          <span class="block text-xs uppercase tracking-[0.16em] text-[#dfc893]">${link.label}</span>
          <span class="block text-sm text-[#f4f1ea] break-words">${link.handle}</span>
        </span>
      </a>
    </li>`
).join('')

// ── Mobile Hamburger Menu ──
const menuBtn = document.getElementById('mobile-menu-btn')
const mobileMenu = document.getElementById('mobile-menu')
const menuIconWrap = document.getElementById('mobile-menu-icon')

function setMenuOpen(open) {
  mobileMenu.hidden = !open
  menuBtn.setAttribute('aria-expanded', String(open))
  menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu')
  menuIconWrap.innerHTML = open ? ICONS.close : ICONS.menu
}

menuBtn.addEventListener('click', () => setMenuOpen(mobileMenu.hidden))
mobileMenu.addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenuOpen(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !mobileMenu.hidden) {
    setMenuOpen(false)
    menuBtn.focus()
  }
})

// ── Interactive & Scroll-Driven 3D Page-Turning Comic Books ──
const STEP_LABELS = [
  'Cover · 1 / 5',
  'Summary & Ch. 1 · 2 / 5',
  'Scene I & Panels 3–4 · 3 / 5',
  'Panels 5–6 & Scene II · 4 / 5',
  'Climax & Sticker · 5 / 5',
]

function setBookStep(bookId, nextStep) {
  const step = Math.max(0, Math.min(4, nextStep))
  const book = document.querySelector(`[data-flipbook="${bookId}"]`)
  if (!book) return
  book.dataset.step = String(step)
  book.classList.toggle('is-spread-open', step > 0)

  for (let i = 1; i <= 4; i++) {
    const leaf = book.querySelector(`[data-leaf="${i}"]`)
    if (leaf) leaf.classList.toggle('is-flipped', step >= i)
  }

  const readout = document.querySelector(`[data-page-readout="${bookId}"]`)
  if (readout) readout.textContent = STEP_LABELS[step]

  const prevBtn = document.querySelector(`[data-flip-prev="${bookId}"]`)
  const nextBtn = document.querySelector(`[data-flip-next="${bookId}"]`)
  if (prevBtn) prevBtn.disabled = step === 0
  if (nextBtn) nextBtn.disabled = step === 4

  document.querySelectorAll(`[data-flip-goto^="${bookId}:"]`).forEach((dot) => {
    const active = Number(dot.dataset.flipGoto.split(':')[1]) === step
    dot.classList.toggle('is-active', active)
    dot.setAttribute('aria-selected', String(active))
  })
}

// Initialize controls for every book
BOOKS.forEach((b) => setBookStep(b.id, 0))

const manualLock = new Map()
document.addEventListener('click', (e) => {
  const prev = e.target.closest('[data-flip-prev]')
  if (prev) {
    const id = prev.dataset.flipPrev
    const book = document.querySelector(`[data-flipbook="${id}"]`)
    if (book) {
      manualLock.set(id, Date.now() + 2600)
      setBookStep(id, Number(book.dataset.step) - 1)
    }
    return
  }
  const next = e.target.closest('[data-flip-next]')
  if (next) {
    const id = next.dataset.flipNext
    const book = document.querySelector(`[data-flipbook="${id}"]`)
    if (book) {
      manualLock.set(id, Date.now() + 2600)
      setBookStep(id, Number(book.dataset.step) + 1)
    }
    return
  }
  const dot = e.target.closest('[data-flip-goto]')
  if (dot) {
    const [id, stepStr] = dot.dataset.flipGoto.split(':')
    manualLock.set(id, Date.now() + 2600)
    setBookStep(id, Number(stepStr))
  }
})

// Click right/left edge of the book itself to turn a page on tap!
document.addEventListener('click', (e) => {
  const fb = e.target.closest('.flipbook')
  if (!fb) return
  const id = fb.dataset.flipbook
  const rect = fb.getBoundingClientRect()
  const step = Number(fb.dataset.step)
  manualLock.set(id, Date.now() + 2600)
  if (step === 0) {
    setBookStep(id, 1)
  } else if (e.clientX < rect.left + rect.width * 0.25) {
    setBookStep(id, step - 1)
  } else {
    setBookStep(id, step + 1)
  }
})

// ── IntersectionObserver: Chapters (painterly backdrop breathe + soft reveals) ──
const chapters = document.querySelectorAll('.chapter-section')
if ('IntersectionObserver' in window) {
  const chapterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const sec = entry.target
        if (entry.isIntersecting) {
          sec.classList.add('is-active')
          if (!sec.classList.contains('is-revealed')) {
            sec.classList.add('is-revealed')
            sec.querySelectorAll('.reveal-item').forEach((el) => el.classList.add('is-visible'))
          }
        } else {
          sec.classList.remove('is-active')
        }
      })
    },
    { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
  )
  chapters.forEach((ch) => chapterObserver.observe(ch))

  const revealItems = document.querySelectorAll('.reveal-item')
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          obs.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.06, rootMargin: '0px 0px -4% 0px' }
  )
  revealItems.forEach((el) => revealObserver.observe(el))
} else {
  chapters.forEach((ch) => ch.classList.add('is-active', 'is-revealed'))
  document.querySelectorAll('.reveal-item').forEach((el) => el.classList.add('is-visible'))
}

// ── Scroll-Driven Progress Bar & Natural Page-Flip Mapping (zero scroll hijacking!) ──
const progressBar = document.getElementById('scroll-progress')
const runways = document.querySelectorAll('.book-scroll-runway')
let ticking = false

function onScrollUpdate() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  const pct = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
  progressBar.style.transform = `scaleX(${pct})`

  // On desktop/tablet sticky runways, scrolling naturally turns pages 0 -> 4!
  if (!prefersReducedMotion && window.innerWidth >= 768) {
    const now = Date.now()
    runways.forEach((runway) => {
      const id = runway.dataset.runway
      if ((manualLock.get(id) || 0) > now) return
      const rect = runway.getBoundingClientRect()
      const scrollable = rect.height - window.innerHeight * 0.78
      if (scrollable <= 0) return
      const raw = (window.innerHeight * 0.14 - rect.top) / scrollable
      if (raw < -0.15 || raw > 1.25) return
      const clamped = Math.max(0, Math.min(1, raw))
      const step = Math.min(4, Math.floor(clamped * 5))
      const current = Number(document.querySelector(`[data-flipbook="${id}"]`)?.dataset.step || 0)
      if (step !== current) setBookStep(id, step)
    })
  }
  ticking = false
}

window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      ticking = true
      requestAnimationFrame(onScrollUpdate)
    }
  },
  { passive: true }
)

if (prefersReducedMotion) {
  chapters.forEach((ch) => ch.classList.add('is-revealed'))
  BOOKS.forEach((b) => setBookStep(b.id, 1))
}

// ── Newsletter Email Validation ──
const nlForm = document.getElementById('newsletter-form')
const nlEmail = document.getElementById('newsletter-email')
const nlStatus = document.getElementById('newsletter-status')

nlForm.addEventListener('submit', (e) => {
  e.preventDefault()
  const value = nlEmail.value.trim()
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
  if (!valid) {
    nlEmail.setAttribute('aria-invalid', 'true')
    nlStatus.textContent = 'Please enter a valid email address (for example, reader@example.com).'
    nlStatus.className = 'text-sm min-h-[1.25rem] text-[#f2a290]'
    nlEmail.focus()
    return
  }
  nlEmail.removeAttribute('aria-invalid')
  nlStatus.textContent = `You’re on the list! We’ll send release updates to ${value}.`
  nlStatus.className = 'text-sm min-h-[1.25rem] text-[#a7d48c]'
  nlForm.reset()
})

// ── Functional Shopping Bag Drawer (localStorage persisted) ──
const BAG_KEY = 'portal-pages-bag-v1'
let bag = {}
try {
  bag = JSON.parse(localStorage.getItem(BAG_KEY) || '{}')
} catch {
  bag = {}
}

const bagDrawer = document.getElementById('bag-drawer')
const bagItemsEl = document.getElementById('bag-items')
const bagCountEl = document.getElementById('bag-count')
const bagSubtotalEl = document.getElementById('bag-subtotal')
const checkoutStatusEl = document.getElementById('checkout-status')

function saveBag() {
  try {
    localStorage.setItem(BAG_KEY, JSON.stringify(bag))
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

function renderBag() {
  const entries = Object.entries(bag).filter(([, qty]) => qty > 0)
  let totalQty = 0
  let totalPrice = 0

  if (entries.length === 0) {
    bagItemsEl.innerHTML = `
      <div class="py-12 text-center">
        <p class="font-display text-lg text-[#f4f1ea]">Your bag is empty</p>
        <p class="text-sm text-[#b4b7c7] mt-2">Explore the six graphic novels and add any title to build your reading list.</p>
      </div>`
  } else {
    bagItemsEl.innerHTML = entries
      .map(([id, qty]) => {
        const book = BOOKS.find((b) => b.id === id)
        if (!book) return ''
        totalQty += qty
        totalPrice += book.priceValue * qty
        return `
          <div class="flex gap-3.5 rounded-xl border border-[#dfc893]/15 bg-[#121629] p-3">
            <img
              src="/images/covers/${book.id}-sm.webp"
              alt="${book.title} cover thumbnail"
              width="60"
              height="96"
              class="w-14 h-auto rounded object-cover shrink-0"
            />
            <div class="flex-1 min-w-0">
              <p class="font-display text-sm text-[#f4f1ea] truncate">${book.title}</p>
              <p class="text-xs text-[#dfc893] mt-0.5">${book.price} · ${book.categoryLabel}</p>
              <div class="mt-3 flex items-center justify-between">
                <div class="inline-flex items-center rounded-full border border-[#dfc893]/25">
                  <button type="button" class="w-8 h-8 text-sm hover:text-[#dfc893] cursor-pointer" data-qty-dec="${book.id}" aria-label="Decrease quantity of ${book.title}">−</button>
                  <span class="px-2 text-xs font-semibold">${qty}</span>
                  <button type="button" class="w-8 h-8 text-sm hover:text-[#dfc893] cursor-pointer" data-qty-inc="${book.id}" aria-label="Increase quantity of ${book.title}">+</button>
                </div>
                <button type="button" class="p-2 text-[#a5aac0] hover:text-[#f2a290] cursor-pointer" data-qty-del="${book.id}" aria-label="Remove ${book.title}">
                  ${ICONS.trash}
                </button>
              </div>
            </div>
          </div>`
      })
      .join('')
  }

  bagCountEl.textContent = String(totalQty)
  bagSubtotalEl.textContent = `$${totalPrice.toFixed(2)}`
}
renderBag()

document.getElementById('open-bag-btn').addEventListener('click', () => {
  checkoutStatusEl.textContent = ''
  bagDrawer.showModal()
})
document.getElementById('close-bag-btn').addEventListener('click', () => bagDrawer.close())
bagDrawer.addEventListener('click', (e) => {
  if (e.target === bagDrawer) bagDrawer.close()
})

document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-add-cart]')
  if (addBtn) {
    const id = addBtn.dataset.addCart
    bag[id] = (bag[id] || 0) + 1
    saveBag()
    renderBag()
    checkoutStatusEl.textContent = ''
    bagDrawer.showModal()
    return
  }
  const incBtn = e.target.closest('[data-qty-inc]')
  if (incBtn) {
    bag[incBtn.dataset.qtyInc] = (bag[incBtn.dataset.qtyInc] || 0) + 1
    saveBag()
    renderBag()
    return
  }
  const decBtn = e.target.closest('[data-qty-dec]')
  if (decBtn) {
    const id = decBtn.dataset.qtyDec
    bag[id] = Math.max(0, (bag[id] || 0) - 1)
    if (bag[id] === 0) delete bag[id]
    saveBag()
    renderBag()
    return
  }
  const delBtn = e.target.closest('[data-qty-del]')
  if (delBtn) {
    delete bag[delBtn.dataset.qtyDel]
    saveBag()
    renderBag()
  }
})

document.getElementById('checkout-btn').addEventListener('click', () => {
  const count = Object.values(bag).reduce((a, b) => a + b, 0)
  if (count === 0) {
    checkoutStatusEl.textContent = 'Add at least one book first to send an inquiry.'
    return
  }
  checkoutStatusEl.textContent = `Inquiry ready for ${count} book(s). Connect with Om Shankar in the footer to complete your order!`
})
