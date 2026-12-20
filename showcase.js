const blockSound = window.blockSound || (() => {})
// Hero demo: the same script as BlockScript text (My VS Code colours) and as exported TurboWarp blocks.
// Each example: exported stack id, name, image size, BlockScript text, and for every text line the
// block rows it becomes in the image [top, bottom, left, right] (null = no block of its own).
const examples = [
  ['098492573f39', 'Walk a square', [666, 842], `on flag {
    go to x: 0 y: 0
    repeat 4 {
        move 50 steps
        turn right 90
        wait 0.3
    }
    say "Back home!" for 2 secs
}`, [[27,156,27,309],[156,254,31,393],[254,348,29,346],[348,444,60,354],[444,542,60,434],[542,638,60,393],[638,700,27,346],[700,798,31,632],null]],
  ['71d93872a6fd', 'Find the mouse', [818, 714], `on flag {
    repeat 10 {
        if touching(mouse) {
            say "Found you!"
        }
        move 5 steps
    }
}`, [[27,156,27,309],[156,252,31,343],[252,350,59,784],[350,444,91,406],[444,510,59,784],[510,606,59,356],[606,670,27,346],null]],
  ['5ae2de12bd34', 'Draw with Pen', [468, 890], `use pen

on flag {
    clear()
    penDown()
    repeat 4 {
        move 60 steps
        turn right 90
    }
    penUp()
}`, [null,null,[27,158,27,309],[158,268,29,292],[268,380,31,307],[380,476,31,343],[476,572,59,354],[572,670,59,434],[670,734,27,346],[734,846,29,269],null]]
]

const keywords = /^(on|repeat|if|use|forever|else)$/
const events = /^(flag|mouse|pen)$/
const escape = s => s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'})[c])

function highlight(line) {
  const indent = line.match(/^ */)[0]
  const body = line.slice(indent.length)
  const dots = indent ? '<span class="ws">' + '·'.repeat(indent.length) + '</span>' : ''
  return dots + body.replace(/"[^"]*"|\d+(?:\.\d+)?|[A-Za-z_]+|[{}()]|[^A-Za-z_\d"{}()]+/g, token => {
    const t = escape(token)
    if (token[0] === '"') return '<span class="s">' + t + '</span>'
    if (/^\d/.test(token)) return '<span class="n">' + t + '</span>'
    if (/^[{}]$/.test(token)) return '<span class="br">' + t + '</span>'
    if (keywords.test(token)) return '<span class="k">' + t + '</span>'
    if (events.test(token)) return '<span class="e">' + t + '</span>'
    if (/^[A-Za-z_]+$/.test(token)) return '<span class="c">' + t + '</span>'
    return t
  })
}

const choices = document.querySelectorAll('[data-example]')
const stack = document.querySelector('#stack')
const source = document.querySelector('#script')

const mark = document.querySelector('#mark')
let current = 0, walkTimer

// Outline the blocks one text line became, as the Text tab does on hover.
function light(lineIndex) {
  const [, , [w, h], , rows] = examples[current]
  const lines = source.querySelectorAll('.line')
  lines.forEach((line, i) => line.classList.toggle('lit', i === lineIndex))
  const row = rows[lineIndex]
  if (!row) { mark.hidden = true; return }
  const pad = 6
  mark.hidden = false
  mark.style.top = (row[0] - pad) / h * 100 + '%'
  mark.style.height = (row[1] - row[0] + pad * 2) / h * 100 + '%'
  mark.style.left = (row[2] - pad) / w * 100 + '%'
  mark.style.width = (row[3] - row[2] + pad * 2) / w * 100 + '%'
}
function clearLight() {
  source.querySelectorAll('.lit').forEach(line => line.classList.remove('lit'))
  mark.hidden = true
}
source.addEventListener('pointerover', event => {
  const line = event.target.closest('.line')
  if (line) { clearTimeout(walkTimer); light([...source.children].indexOf(line)) }
})
source.addEventListener('pointerleave', clearLight)
// The reverse: pointing at a block lights the line that wrote it.
stack.parentNode.addEventListener('pointermove', event => {
  clearTimeout(walkTimer)
  const [, , [, h], , rows] = examples[current]
  const box = stack.getBoundingClientRect()
  const y = (event.clientY - box.top) / box.height * h
  let best = -1
  rows.forEach((row, i) => { if (row && y >= row[0] && y < row[1]) best = i })
  if (best < 0) clearLight(); else light(best)
})
stack.parentNode.addEventListener('pointerleave', clearLight)
// After a switch, step through the script once: each line lights with its block.
function walk() {
  const rows = examples[current][4]
  let i = 0
  clearTimeout(walkTimer)
  const step = () => {
    while (i < rows.length && !rows[i]) i++
    if (i >= rows.length) { walkTimer = setTimeout(clearLight, 500); return }
    light(i++)
    walkTimer = setTimeout(step, 260)
  }
  step()
}

function showExample(index, animate) {
  current = index
  clearLight()
  const [id, name, , script] = examples[index]
  choices.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)))
  source.innerHTML = script.split('\n')
    .map((line, i) => '<span class="line" style="--i:' + i + '">' + highlight(line) + '</span>').join('')
  source.dataset.raw = script
  stack.src = 'stacks/' + id + '.png'
  stack.alt = 'TurboWarp blocks for ' + name
  if (animate) {
    for (const el of [source, stack]) el.classList.remove('typing', 'dropping')
    void source.offsetWidth
    source.classList.add('typing')
    stack.classList.add('dropping')
    script.split('\n').forEach((_, i) => blockSound('type', i * 0.035))
    blockSound('snap', 0.3)
    if (document.documentElement.classList.contains('motion')) walkTimer = setTimeout(walk, 750)
  }
}
choices.forEach((button, i) => button.onclick = () => showExample(i, true))
showExample(0, false)
// Intro: a cursor types "Script" into the logo block's empty input, then the page comes in.
const root = document.documentElement
function intro(done) {
  const text = document.querySelector('.word-block .typed'), caret = document.querySelector('.word-block .bcaret')
  if (!root.classList.contains('is-intro') || !text || !caret) return done()
  const word = text.textContent
  let finished = false
  // Whatever happens, the block ends up reading the full word and the page is shown.
  const finish = () => {
    if (finished) return
    finished = true
    text.textContent = word
    text.classList.remove('typing')
    root.classList.remove('is-intro')
    done()
  }
  try {
    // Pin the word's left edge where Scratch centred it, so letters grow to the right in place.
    const x0 = text.getStartPositionOfChar(0).x
    text.setAttribute('text-anchor', 'start')
    text.setAttribute('x', x0)
    text.textContent = ''
    text.classList.add('typing')
    const place = () => caret.setAttribute('x', x0 + (text.textContent ? text.getComputedTextLength() : 0) + .4)
    place()
    caret.classList.add('wait')
    let i = 0
    const next = () => {
      if (finished) return
      if (i === word.length) return setTimeout(finish, 380)
      // The page comes in as the first letter is typed, so the rest loads while the word is written.
      if (i === 0) root.classList.remove('is-intro')
      text.textContent = word.slice(0, ++i)
      place()
      setTimeout(next, 75)
    }
    setTimeout(() => { caret.classList.remove('wait'); next() }, 300)
  } catch { finish() }
  // The head script also reveals the page after 4s; make sure the word is whole by then.
  setTimeout(finish, 3900)
}
intro(() => { if (root.classList.contains('motion')) walkTimer = setTimeout(walk, 900) })

async function copyText(button, text, fallbackTarget) {
  const label = button.querySelector('span')
  try {
    await navigator.clipboard.writeText(text)
    label.textContent = 'Copied'
    blockSound('copy')
  } catch {
    window.getSelection().selectAllChildren(fallbackTarget)
    label.textContent = 'Selected'
  }
  clearTimeout(button.reset)
  button.reset = setTimeout(() => label.textContent = 'Copy', 1800)
}
const duplicate = document.querySelector('#duplicate')
duplicate.onclick = () => copyText(duplicate, source.dataset.raw, source)
const copy = document.querySelector('#copy')
const hello = document.querySelector('#hello')
copy.onclick = () => copyText(copy, hello.textContent.replace(/·/g, ' '), hello)

// Mandelbrot: text and blocks views of the same project.
const shot = document.querySelector('#shot'), full = document.querySelector('#full')
const views = document.querySelectorAll('[data-view]')
for (const button of views) button.onclick = () => {
  for (const other of views) other.setAttribute('aria-pressed', String(other === button))
  blockSound('toggle')
  full.href = shot.src = button.dataset.view + '.png?v=7'
  shot.alt = (button.dataset.view === 'editor' ? 'BlockScript code' : 'TurboWarp blocks') + ' drawing the Mandelbrot set with Pen'
}

// Install: One project / Whole app, also reachable as #project and #desktop.
const paths = document.querySelectorAll('[data-path]')
function selectPath(id) {
  for (const option of paths) {
    const active = option.dataset.path === id
    option.setAttribute('aria-pressed', String(active))
    document.getElementById(option.dataset.path).hidden = !active
  }
}
for (const option of paths) option.onclick = () => {
  blockSound('toggle')
  selectPath(option.dataset.path)
  history.replaceState(null, '', '#' + option.dataset.path)
}
function followPath() {
  const id = location.hash.slice(1)
  if (id === 'project' || id === 'desktop') {
    selectPath(id)
    document.querySelector('#install').scrollIntoView()
  }
}
followPath()
window.addEventListener('hashchange', followPath)

// Download links play a short arpeggio; the link still navigates as usual.
document.querySelectorAll('[data-sound=download]').forEach(a => a.addEventListener('click', () => blockSound('download')))

// Sound toggle in the header.
const soundButton = document.querySelector('#sound')
if (window.blockSound) {
  soundButton.setAttribute('aria-pressed', String(!blockSound.muted))
  soundButton.onclick = () => {
    blockSound.setMuted(!blockSound.muted)
    soundButton.setAttribute('aria-pressed', String(!blockSound.muted))
    blockSound('toggle')
  }
} else soundButton.hidden = true

// Scroll entrances: each section plays once when it comes into view.
document.querySelectorAll('.stack-steps li').forEach((li, i, all) => li.style.setProperty('--n', [...li.parentNode.children].indexOf(li)))
document.querySelectorAll('.mock .pin').forEach((pin, i) => pin.style.setProperty('--n', i))
const watched = document.querySelectorAll('.section, .walk, .editor-tour')
if ('IntersectionObserver' in window && document.documentElement.classList.contains('motion')) {
  const seen = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('in')
      seen.unobserve(entry.target)
    }
  }, {rootMargin: '0px 0px -15% 0px'})
  watched.forEach(el => seen.observe(el))
} else watched.forEach(el => el.classList.add('in'))
