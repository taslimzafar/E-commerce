const assert = require('node:assert/strict')
const { chromium } = require('playwright')
process.env.PORT = 4196
const app = require('./server.cjs')
const url = 'http://127.0.0.1:4196/'
const errors = []
async function demoBundle() {
  // When the shop has published inventory, test the demo without changing files.
  if (!require('./showroom.json').products.length) return
  const result = await require('esbuild').build({
    entryPoints: ['shop.jsx'],
    bundle: true,
    write: false,
    format: 'esm',
    minify: true,
    plugins: [
      {
        name: 'demo',
        setup(build) {
          build.onLoad({ filter: /showroom\.json$/ }, () => ({
            contents: JSON.stringify({
              ...require('./showroom.json'),
              products: [],
            }),
            loader: 'json',
          }))
        },
      },
    ],
  })
  return result.outputFiles[0].text
}
let demo

async function run(browser, width, height) {
  const mobile = width < 760
  const p = await browser.newPage({
    viewport: { width, height },
    isMobile: mobile,
    hasTouch: mobile,
    reducedMotion: mobile ? 'reduce' : 'no-preference',
  })
  p.setDefaultTimeout(6500)
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('response', (r) => {
    if (r.url().startsWith(url) && r.status() > 399) errors.push(r.url())
  })
  const loc = (s) => p.locator(s),
    click = async (s) => loc(s).first().click(),
    text = (s) => loc(s).innerText()
  const check = async () =>
    assert(
      await p.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth &&
          (!document.querySelector('dialog') ||
            document.querySelector('dialog').scrollWidth <= innerWidth),
      ),
      'overflow at ' + width,
    )
  if (demo)
    await p.route(url + 'shop.js', (route) =>
      route.fulfill({ body: demo, contentType: 'text/javascript' }),
    )
  await p.goto(url, { waitUntil: 'domcontentloaded' })
  await loc('h1').waitFor()
  await p.waitForTimeout(1350)
  await check()
  assert(!/₹|discount|price|cart|checkout/i.test(await text('body')))
  await click('[aria-label="Next slide"]')
  assert.match(await text('h1'), /Celebration/)
  await click('[aria-label="Next slide"]')
  assert.match(await text('h1'), /Every Fold/)
  await click('[aria-label="Previous slide"]')
  await click('[aria-label="Previous slide"]')
  await click('.language')
  await loc('html[lang=hi]').waitFor()
  await check()
  await click('.heroCopy .primary')
  await p.waitForTimeout(850)
  await click('.grid .look')
  assert.match(await text('.details'), /दुकान/)
  await check()
  await click('.close')
  await click('.language')
  if (mobile) {
    await click('header .menu')
    await click('.mobileNav button:nth-of-type(2)')
  } else {
    await click('.drop>button')
    await click('.dropdown button')
  }
  await p.waitForTimeout(700)
  const filters = loc('.filters button')
  for (let i = 0; i < (await filters.count()); i++) {
    await filters.nth(i).click()
    assert(await loc('#collections .card').count())
  }
  await filters.first().click()
  await click('#collections .heart')
  await click('.fav')
  assert.equal(await loc('dialog .card').count(), 1)
  await click('dialog .heart')
  await click('.close')
  await click('[aria-label=Search]')
  await loc('input').fill('emerald')
  assert.equal(await loc('dialog .card').count(), 1)
  await click('dialog .look')
  await check()
  assert.match(await text('.details'), /Meher/)
  await click('.next')
  assert.match(await loc('.picture img').getAttribute('src'), /detail/)
  await click('.prev')
  if (mobile) {
    const client = await p.context().newCDPSession(p)
    for (const [type, x] of [
      ['touchStart', 310],
      ['touchMove', 210],
      ['touchMove', 80],
      ['touchEnd', 0],
    ])
      await client.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: x ? [{ x, y: 180 }] : [],
      })
    await loc('.picture img[src*="detail"]').waitFor()
    await p.waitForTimeout(200)
  }
  await click('.thumbs button:last-child')
  await click('.picture')
  await loc('.picture.zoom').waitFor()
  await click('.tools button')
  await click('.tools button:last-child')
  await loc('.large').waitFor()
  await p.keyboard.press('ArrowLeft')
  await click('.tools button:last-child')
  await click('.actions .heart')
  await click('.related .look')
  await loc('.details').waitFor()
  await click('.details .outline')
  await p.waitForTimeout(850)
  assert.equal(new URL(p.url()).hash, '#visit')
  for (const q of require('./inspiration.json')) {
    await click('#collections .look:has(img[src="/' + q.id + '.webp"])')
    const href = new URL(await loc('dialog .actions a').getAttribute('href'))
    assert.equal(href.pathname, '/918115017959')
    assert(href.searchParams.get('text').includes(q.name[0]))
    await p.keyboard.press('Escape')
  }
  await click('.under')
  await loc('.stage canvas').waitFor({ timeout: 18000 })
  await loc('.stage small').waitFor({ state: 'hidden', timeout: 18000 })
  for (const name of [
    'Rotate',
    'Pause rotation',
    'Zoom in',
    'Zoom out',
    'Reset',
    'Fullscreen',
    'Fullscreen',
  ])
    await click('[aria-label="' + name + '"]')
  await click('.switch button:last-child')
  await click('.switch button:nth-child(2)')
  await click('.switch button')
  assert.match(await loc('.picture img').getAttribute('src'), /Garnet/)
  await click('.close')
  await click('.feature')
  await click('.close')
  await click('.season .primary')
  await p.waitForTimeout(800)
  await click('.heroCopy .outline')
  await p.waitForTimeout(800)
  for (const a of await loc('a:not(.logo)').all()) {
    const href = await a.getAttribute('href')
    assert(
      /^(tel:\+918115017959|https:\/\/wa.me\/918115017959\?|https:\/\/www.google.com\/maps\/dir)/.test(
        href,
      ),
      href,
    )
  }
  assert(
    decodeURIComponent(
      await loc('.visit .primary').getAttribute('href'),
    ).includes('Shikarganj'),
  )
  assert.match(await text('.visit'), /6 AM – 10 PM/)
  await check()
  for (const a of await loc('footer button').all()) {
    await a.click()
    await p.waitForTimeout(750)
  }
  await click(mobile ? '.heroCopy .primary' : '.scroll')
  await p.waitForTimeout(850)
  await p.reload({ waitUntil: 'domcontentloaded' })
  await click('.fav')
  assert.equal(await loc('dialog .card').count(), 1)
  await p.close()
  console.log('Passed', width, height)
}
;(async () => {
  demo = await demoBundle()
  const b = await chromium.launch({
    channel: 'chrome',
    args: ['--enable-unsafe-swiftshader'],
  })
  try {
    await Promise.all([run(b, 1440, 900), run(b, 390, 844)])
    assert.deepEqual(errors, [])
  } finally {
    await b.close()
  }
})()
  .catch((e) => {
    console.error(e, errors)
    process.exitCode = 1
  })
  .finally(() => app.close())
