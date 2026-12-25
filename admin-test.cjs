const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const validate = require('./validate.cjs')

async function test() {
  const b = await chromium.launch({ channel: 'chrome' })
  try {
    const p = await b.newPage()
    p.setDefaultTimeout(4000)
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    await p.goto(
      require('node:url').pathToFileURL(__dirname + '/manage.html').href,
    )
    // The browser's native folder chooser needs a person. Keep fixture writes in memory.
    await p.evaluate((data) => {
      window.fixture = {
        ...data,
        products: [],
        testimonials: [],
        storePhotos: [],
      }
      window.showDirectoryPicker = async () => ({
        getDirectoryHandle: async () => ({
          getFileHandle: async () => ({
            createWritable: async () => ({
              write: async () => {},
              close: async () => {},
            }),
          }),
        }),
        getFileHandle: async () => ({
          getFile: async () => ({
            text: async () => JSON.stringify(window.fixture),
          }),
          createWritable: async () => ({
            write: async (s) => {
              window.fixture = JSON.parse(s)
            },
            close: async () => {},
          }),
        }),
      })
    }, require('./showroom.json'))
    await p.click('#start')
    for (const id of ['add', 'addPhoto', 'addQuote']) await p.click('#' + id)
    for (const el of await p.locator('input:not([type])').all())
      if (!(await el.inputValue())) await el.fill('test')
    await p.locator('input[type=checkbox]').first().check()
    for (const el of await p.locator('input[accept*="webp"]').all())
      await el.setInputFiles('public/gul.webp')
    await p.click('#save')
    await p.waitForFunction(() =>
      document.querySelector('output').innerText.includes('Saved locally'),
    )
    const saved = await p.evaluate(() => window.fixture)
    validate(saved)
    assert.deepEqual(saved.products[0].tags, ['season'])
    assert.equal(saved.storePhotos.length, 1)
    assert.equal(saved.testimonials.length, 1)
    assert.throws(() =>
      validate({ ...saved, products: [...saved.products, ...saved.products] }),
    )
    assert.deepEqual(errors, [])
    console.log('Editor fixture passed')
  } finally {
    await b.close()
  }
}
test().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
