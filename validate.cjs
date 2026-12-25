const assert = require('node:assert/strict')
module.exports = function validate(data) {
  const pair = (x, name) =>
    assert(
      Array.isArray(x) &&
        x.length === 2 &&
        x.every((v) => typeof v === 'string' && v.trim()),
      'Enter both languages for ' + name,
    )
  const photo = (src) =>
    assert(
      /^\/[\w-]+\.(webp|avif|png|jpe?g)$/i.test(src),
      'Invalid photo ' + src,
    )
  const ids = new Set(['nila'])
  pair(data.season, 'season')
  for (const p of data.products) {
    assert(
      /^[a-z0-9-]+$/.test(p.id) && !ids.has(p.id),
      'Check product ID ' + p.id,
    )
    ids.add(p.id)
    assert(
      ['sarees', 'suits', 'ready', 'fabrics'].includes(p.category),
      'Check category for ' + p.id,
    )
    assert(
      p.tags.every((t) => ['new', 'wedding', 'season'].includes(t)),
      'Unknown tag for ' + p.id,
    )
    for (const field of ['name', 'fabric', 'design', 'color', 'occasion'])
      pair(p[field], p.id + ' ' + field)
    assert(p.images.length, 'Add a photo for ' + p.id)
    p.images.forEach(photo)
    if (p.model)
      assert(
        /^\/[\w-]+\.glb$/i.test(p.model) && p.model !== '/nila.glb',
        'Check GLB for ' + p.id,
      )
  }
  for (const p of data.storePhotos) photo(p.src)
  for (const p of data.testimonials) {
    pair(p.quote, 'review')
    assert(p.name.trim(), 'Enter a credited name')
  }
}
