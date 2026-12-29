// Book-specific atmospheric opening & closing weather effects
// Pure CSS transform & opacity only — zero canvas/Three.js, paused off-screen via chapter .is-active

function makeSignalRings() {
  return `
    <div class="fx fx-signal" aria-hidden="true">
      <div class="fx-signal-origin">
        <span class="fx-ring fx-ring-1"></span>
        <span class="fx-ring fx-ring-2"></span>
        <span class="fx-ring fx-ring-3"></span>
        <span class="fx-ring fx-ring-4"></span>
        <span class="fx-core-dot"></span>
      </div>
      <div class="fx-scan-beam"></div>
      <span class="fx-beacon fx-beacon-a"></span>
      <span class="fx-beacon fx-beacon-b"></span>
    </div>`
}

function makeDriftingStars() {
  const stars = [
    [8, 18, 2, 0], [17, 62, 1.5, 0.8], [26, 32, 2.5, 1.4], [34, 78, 1.5, 0.3],
    [45, 22, 2, 2.1], [54, 58, 3, 0.6], [63, 14, 1.5, 1.8], [72, 68, 2, 0.2],
    [81, 36, 2.5, 1.1], [89, 76, 1.5, 2.4], [93, 24, 2, 0.9], [14, 84, 2, 1.6],
    [40, 44, 1.5, 2.6], [68, 42, 2, 1.3], [77, 16, 1.5, 0.5], [22, 10, 2, 2.0],
  ]
  return `
    <div class="fx fx-stars" aria-hidden="true">
      <div class="fx-orbit-arc fx-orbit-arc-1"></div>
      <div class="fx-orbit-arc fx-orbit-arc-2"></div>
      ${stars
        .map(
          ([x, y, s, d], i) =>
            `<span class="fx-star fx-star-${(i % 3) + 1}" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:-${d}s"></span>`
        )
        .join('')}
    </div>`
}

function makeRedDust() {
  const motes = [
    [5, 20, 4, 0, 14], [14, 65, 3, 1.8, 11], [23, 38, 5, 3.1, 16], [33, 74, 3, 0.7, 12],
    [44, 26, 4, 2.4, 15], [52, 54, 2.5, 4.0, 10], [61, 80, 4.5, 1.2, 17], [71, 30, 3, 2.9, 13],
    [82, 60, 5, 0.5, 15], [90, 42, 3.5, 3.6, 12], [28, 14, 3, 1.5, 14], [66, 18, 4, 2.1, 16],
    [10, 48, 2.5, 3.2, 11], [76, 82, 3.5, 1.0, 13],
  ]
  return `
    <div class="fx fx-dust" aria-hidden="true">
      <div class="fx-dust-haze fx-dust-haze-1"></div>
      <div class="fx-dust-haze fx-dust-haze-2"></div>
      ${motes
        .map(
          ([x, y, s, d, dur]) =>
            `<span class="fx-mote" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:-${d}s;animation-duration:${dur}s"></span>`
        )
        .join('')}
    </div>`
}

function makeGoldenPath(position) {
  const isTop = position === 'open'
  return `
    <div class="fx fx-map" aria-hidden="true">
      <div class="fx-map-compass">
        <svg viewBox="0 0 80 80" fill="none" class="w-full h-full">
          <circle cx="40" cy="40" r="34" stroke="currentColor" stroke-width="0.7" stroke-dasharray="3 4" opacity="0.5"/>
          <circle cx="40" cy="40" r="24" stroke="currentColor" stroke-width="0.6" opacity="0.35"/>
          <path d="M40 6l4 28 28 6-28 6-4 28-4-28-28-6 28-6 4-28z" stroke="currentColor" stroke-width="0.9" fill="rgba(226,188,107,0.08)"/>
          <circle cx="40" cy="40" r="3.5" fill="currentColor"/>
        </svg>
      </div>
      <svg class="fx-map-route" viewBox="0 0 1200 120" preserveAspectRatio="none" fill="none">
        <path d="${
          isTop
            ? 'M0 95 C 180 20, 320 110, 500 56 C 680 8, 860 105, 1200 32'
            : 'M0 32 C 260 102, 460 12, 680 68 C 900 114, 1060 28, 1200 84'
        }" stroke="currentColor" stroke-width="2" stroke-dasharray="10 9" stroke-linecap="round" opacity="0.65"/>
        <circle cx="500" cy="56" r="4" fill="currentColor" opacity="0.8"/>
        <circle cx="940" cy="${isTop ? 66 : 62}" r="3.5" fill="currentColor" opacity="0.7"/>
      </svg>
      <div class="fx-map-reveal"></div>
      <span class="fx-map-spark"></span>
    </div>`
}

function makeFloatingLanterns() {
  const lanterns = [
    [7, 0.72, 0.9, 0, 12],
    [16, 0.52, 0.7, 2.2, 15],
    [28, 0.45, 0.62, 4.1, 14],
    [72, 0.58, 0.75, 1.1, 13],
    [84, 0.85, 1.0, 3.3, 11],
    [92, 0.48, 0.68, 5.0, 16],
    [48, 0.36, 0.55, 2.7, 17],
  ]
  return `
    <div class="fx fx-lanterns" aria-hidden="true">
      <div class="fx-mist fx-mist-1"></div>
      ${lanterns
        .map(
          ([x, op, scale, d, dur]) =>
            `<span class="fx-lantern" style="left:${x}%;--l-op:${op};--l-scale:${scale};animation-delay:-${d}s;animation-duration:${dur}s">
              <span class="fx-lantern-body"></span>
              <span class="fx-lantern-glow"></span>
            </span>`
        )
        .join('')}
    </div>`
}

function makePartingClouds() {
  return `
    <div class="fx fx-clouds" aria-hidden="true">
      <div class="fx-cloud fx-cloud-left"></div>
      <div class="fx-cloud fx-cloud-right"></div>
      <div class="fx-cloud fx-cloud-mid"></div>
      <span class="fx-spore fx-spore-1"></span>
      <span class="fx-spore fx-spore-2"></span>
      <span class="fx-spore fx-spore-3"></span>
      <span class="fx-spore fx-spore-4"></span>
      <span class="fx-spore fx-spore-5"></span>
    </div>`
}

export function renderWeather(effect, position = 'open') {
  const wrapperClass = `chapter-weather chapter-weather-${position}`
  let inner = ''
  switch (effect) {
    case 'signal-rings':
      inner = makeSignalRings()
      break
    case 'drifting-stars':
      inner = makeDriftingStars()
      break
    case 'red-dust':
      inner = makeRedDust()
      break
    case 'golden-path':
      inner = makeGoldenPath(position)
      break
    case 'floating-lanterns':
      inner = makeFloatingLanterns()
      break
    case 'parting-clouds':
      inner = makePartingClouds()
      break
    default:
      inner = ''
  }
  return `<div class="${wrapperClass}" aria-hidden="true">${inner}</div>`
}
