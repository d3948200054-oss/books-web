import './style.css'

const books = [
  ['last-signal', 'The Last Signal', '$12.99', [
    'Elena works the night shift at a lonely listening station.',
    'A signal arrives from a ship lost seventeen years ago.',
    'A voice says: "Elena, don’t trust the stars."',
    'The voice sounds exactly like hers.']],
  ['orbit-of-glass', 'Orbit of Glass', '$14.99', [
    'Arin: "They say this city will last forever."',
    'A thin crack splits the dome above him.',
    'The screen reads: solar stability 3%.',
    'Mira: "Stars don’t cast shadows, do they?"']],
  ['mars-library', 'Mars Has a Library', '$11.99', [
    'Noah’s scanner beeps over empty red sand.',
    'He brushes away dust and finds a metal door.',
    'Inside, shelves stretch into the dark.',
    'A blank book writes: "Welcome back, Noah."']],
  ['moving-map', 'The Map That Moved', '$10.99', [
    'Leo opens his missing grandfather’s chest.',
    'A note says: never follow the map after midnight.',
    'At twelve, the rivers and roads begin to move.',
    'The map writes: "One of you has been here."']],
  ['river-lanterns', 'River of Lanterns', '$12.49', [
    'A lantern floats against the river’s current.',
    'Inside is a note: "The town remembers."',
    'Sam and Aria row into the mist.',
    'A stranger on the dock says: "You’re late."']],
  ['lost-kings', 'The Canyon of Lost Kings', '$13.99', [
    'An explorer follows a jungle trail alone.',
    'Behind a waterfall stand forgotten ruins.',
    'Every stone king faces the same sealed door.',
    'From behind it, someone knocks.']],
]

document.querySelector('#book-list').innerHTML = books.map(([file, title, price], i) => `
  <li class="text-center">
    <div class="book mx-auto">
      <img src="/images/covers/${file}.webp" alt="${title} cover" width="400" height="600" loading="lazy">
    </div>
    <h3 class="mt-4 text-xl font-semibold">${title}</h3>
    <p class="text-slate-300">${price}</p>
    <button data-book="${i}" class="mt-2 rounded-full border border-amber-300 px-4 py-2">Read preview<span class="sr-only"> of ${title}</span></button>
  </li>`).join('')

document.querySelector('main').insertAdjacentHTML('beforeend', `
  <section class="mx-auto max-w-5xl px-4 py-16">
    <h2 class="text-3xl font-bold">Stickers</h2>
    <ul class="mt-8 grid grid-cols-2 gap-6 md:grid-cols-3">
      ${books.map(([file, title]) => `<li><img class="mx-auto h-40 w-40 object-contain transition-transform hover:-rotate-6" src="/images/stickers/sticker-${file}.webp" alt="${title} sticker" width="160" height="160" loading="lazy"></li>`).join('')}
    </ul>
  </section>`)

document.body.insertAdjacentHTML('beforeend', `
  <dialog id="preview" aria-labelledby="preview-title" class="m-auto w-[min(92vw,40rem)] rounded-xl bg-slate-900 p-6 text-slate-100 backdrop:bg-black/80">
    <h2 id="preview-title" class="text-2xl font-bold"></h2>
    <ol id="panels" class="mt-4 grid gap-3 sm:grid-cols-2"></ol>
    <form method="dialog"><button class="mt-4 rounded-full bg-amber-300 px-5 py-2 text-slate-950">Close</button></form>
  </dialog>`)

document.querySelector('#book-list').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-book]')
  if (!button) return
  const [, title, , panels] = books[button.dataset.book]
  document.querySelector('#preview-title').textContent = title
  document.querySelector('#panels').innerHTML = panels
    .map((text) => `<li class="border-4 border-black bg-amber-50 p-4 font-semibold text-slate-950">${text}</li>`)
    .join('')
  document.querySelector('#preview').showModal()
})

import { stories } from './stories.js'
books.forEach((book, i) => { book[3] = stories[i] })
