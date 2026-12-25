const fs = require('node:fs')
const esbuild = require('esbuild')
const data = require('./showroom.json')
require('./validate.cjs')(data)
const dest = 'dist'
const url = 'https://shahidcollection.pages.dev/'
const schema = {
  '@context': 'https://schema.org',
  '@type': 'ClothingStore',
  name: 'Shahid Collection',
  telephone: '+' + data.phone,
  url,
  image: url + 'mark.svg',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Shikarganj, Chakia',
    addressLocality: 'Chandauli',
    addressRegion: 'Uttar Pradesh',
    postalCode: '232103',
    addressCountry: 'IN',
  },
}
const fonts = {
  serif: 'cormorant-garamond-latin-500-normal',
  italic: 'cormorant-garamond-latin-500-italic',
  sans: 'dm-sans-latin-wght-normal',
  hindi: 'noto-sans-devanagari-devanagari-400-normal',
  title: 'noto-serif-devanagari-devanagari-400-normal',
}
fs.mkdirSync(dest, { recursive: true })
for (const file of fs.readdirSync(dest)) {
  if (/^[\w-]+\.(js|glb|webp|jpe?g|png|avif)$/i.test(file))
    fs.unlinkSync(dest + '/' + file)
}
for (const [key, file] of Object.entries(fonts)) {
  const pkg =
    key === 'sans'
      ? '@fontsource-variable/dm-sans'
      : '@fontsource/' + file.split(/-latin-|-devanagari-400/)[0]
  fs.copyFileSync(
    'node_modules/' + pkg + '/files/' + file + '.woff2',
    dest + '/' + key + '.woff2',
  )
  fs.copyFileSync(
    'node_modules/' + pkg + '/LICENSE',
    dest + '/' + key + '-LICENSE.txt',
  )
}
const html = fs
  .readFileSync('public/index.html', 'utf8')
  .replace('SCHEMA', JSON.stringify(schema).replaceAll('<', '\\u003c'))
fs.writeFileSync(dest + '/index.html', html)
fs.writeFileSync(
  dest + '/robots.txt',
  'User-agent: *\nAllow: /\nSitemap: ' + url + 'sitemap.xml\n',
)
fs.writeFileSync(
  dest + '/sitemap.xml',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
    url +
    '</loc></url></urlset>',
)
fs.writeFileSync(
  dest + '/_headers',
  '/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n',
)
const assets = new Set([
  'mark.svg',
  'banaras.webp',
  'hero.webp',
  'kalamuddin.webp',
  'nila.glb',
])
for (const p of [...data.products, ...require('./inspiration.json')]) {
  for (const path of [...p.images, p.model].filter(Boolean))
    assets.add(path.slice(1))
}
for (const photo of data.storePhotos) assets.add(photo.src.slice(1))
for (const variant of ['Garnet', 'Peacock'])
  for (const i of [0, 1, 2]) assets.add(variant + i + '.webp')
for (const file of assets) {
  if (!/^[a-z0-9_-]+\.(webp|avif|png|jpe?g|glb|svg)$/i.test(file))
    throw Error('Check public filename ' + file)
  fs.copyFileSync('public/' + file, dest + '/' + file)
}
esbuild.buildSync({
  entryPoints: ['shop.jsx', 'style.css'],
  outdir: dest,
  format: 'esm',
  splitting: true,
  bundle: true,
  minify: true,
  external: ['/*.woff2'],
  target: 'es2020',
})
