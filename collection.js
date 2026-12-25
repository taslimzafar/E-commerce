import data from './showroom.json'
import inspiration from './inspiration.json'
export { data }
export const categories = {
  all: ['All styles', 'सभी शैलियाँ'],
  sarees: ['Banarasi Sarees', 'बनारसी साड़ियाँ'],
  suits: ['Salwar Suits', 'सलवार सूट'],
  fabrics: ['Dress Materials', 'ड्रेस मटीरियल'],
  ready: ['Readymade', 'रेडीमेड'],
  wedding: ['Wedding & Festive', 'शादी और त्योहार'],
  season: data.season,
  new: ['New Arrivals', 'नए आगमन'],
}
export const isDemo = !data.products.length
export const items = isDemo
  ? inspiration.map((p) => ({ ...p, demo: true }))
  : data.products
export const matches = (p, id) =>
  id === 'all' || p.category === id || p.tags.includes(id)
export const filters = Object.keys(categories).filter((id) =>
  items.some((p) => matches(p, id)),
)
export const studio = {
  id: 'nila',
  tags: [],
  category: 'ready',
  demo: true,
  studio: true,
  model: '/nila.glb',
  name: ['Nila · 3D Study', 'नीला · 3D नमूना'],
  fabric: ['Simulated textile', 'डिजिटल कपड़ा'],
  design: ['Gold floral motifs', 'सुनहरे फूलों की बूटियाँ'],
  occasion: ['Festive', 'त्योहार'],
  color: ['Peacock', 'मोरपंखी'],
  images: ['/Peacock0.webp', '/Peacock1.webp', '/Peacock2.webp'],
}
export const all = [...items, studio]
export const mapQuery = encodeURIComponent(data.address[0] + ', India')
export const directions =
  'https://www.google.com/maps/dir/?api=1&destination=' + mapQuery
export function whatsapp(t, p) {
  const message = p
    ? [
        t('Namaste Shahid Collection!', 'नमस्ते शाहिद कलेक्शन!'),
        p.demo
          ? t(
              'Do you have anything similar to this sample?',
              'क्या इस नमूने से मिलता-जुलता डिज़ाइन उपलब्ध है?',
            )
          : t('Is this available in store?', 'क्या यह दुकान पर उपलब्ध है?'),
        t(...p.name) + ' (' + p.id + ')',
        t(...p.color) + ' · ' + t(...p.fabric),
        t(...p.design),
        location.origin + '/#look/' + p.id,
      ].join('\n')
    : t(
        'Namaste Shahid Collection! Could you help me plan a visit?',
        'नमस्ते शाहिद कलेक्शन! मुझे आपकी दुकान पर आने की जानकारी चाहिए।',
      )
  return 'https://wa.me/' + data.phone + '?text=' + encodeURIComponent(message)
}
