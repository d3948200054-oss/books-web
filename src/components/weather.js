// Real painterly world backdrop layer (zero AI-looking dots, orbs, or particles)
// Uses each book's text-free high-res atmospheric plate, softly dissolved into #0a0c16
// top & bottom so chapters flow seamlessly into one another with NO dividing lines.

export function renderBackdrop(book) {
  return `
    <div class="chapter-backdrop" aria-hidden="true">
      <div class="chapter-backdrop-media">
        <img
          src="/images/backdrops/${book.id}.webp"
          alt=""
          width="1200"
          height="720"
          loading="lazy"
          decoding="async"
          class="chapter-backdrop-img"
        />
      </div>
      <div class="chapter-backdrop-vignette"></div>
      <div class="chapter-backdrop-grain"></div>
    </div>`
}
