import React, { Suspense, lazy, useEffect, useState, useRef } from 'react'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Maximize2,
  Minimize2,
  MapPin,
  X,
  ZoomIn,
  ZoomOut,
  Box,
} from 'lucide-react'
import { items, whatsapp, categories } from './collection'
const Viewer = lazy(() => import('./viewer'))
export function HeartButton({ p, saved, t, toggle }) {
  const active = saved.includes(p.id)
  return (
    <button
      className="heart"
      aria-label={t('Save', 'सहेजें') + ' ' + t(...p.name)}
      aria-pressed={active}
      onClick={() => toggle(p.id)}
    >
      <Heart fill={active ? 'currentColor' : 'none'} />
    </button>
  )
}
export function Card({ p, ...ctx }) {
  const { t, open } = ctx
  return (
    <article className="card">
      <button className="look" onClick={() => open(p)}>
        <span className="photo">
          <img loading="lazy" src={p.images[0]} alt={t(...p.color)} />
          {p.images[1] && <img loading="lazy" src={p.images[1]} alt="" />}
          {p.studio && <span className="sample">3D</span>}
        </span>
        <span className="cap">
          {t(...p.name)} <ArrowUpRight />
        </span>
        <span className="small">{t(...p.occasion)}</span>
      </button>
      <HeartButton p={p} {...ctx} />
    </article>
  )
}
export function Modal({ close, label, children, type = '' }) {
  const ref = useRef()
  useEffect(() => {
    const d = ref.current
    const top = window.scrollY
    d.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      d.close()
      document.body.style.overflow = ''
      window.scrollTo({ top, behavior: 'instant' })
    }
  }, [])
  return (
    <dialog
      aria-label={type === 'product' ? 'Shahid Collection' : type}
      ref={ref}
      className={type}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="inside">
        <button aria-label={label} className="close" onClick={close}>
          <X />
        </button>
        {children}
      </div>
    </dialog>
  )
}
class ModelGuard extends React.Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? <p>{this.props.message}</p> : this.props.children
  }
}
export function Photos({ imgs, alt, t, large, setLarge }) {
  const [i, set] = useState(0),
    [zoom, Z] = useState(false),
    start = useRef(null),
    swipe = useRef(0),
    pic = useRef()
  function move(n) {
    Z(false)
    set((n + imgs.length) % imgs.length)
  }
  function point(e) {
    const r = pic.current.getBoundingClientRect()
    pic.current.style.setProperty(
      '--point',
      ((e.clientX - r.x) / r.width) * 100 +
        '% ' +
        ((e.clientY - r.y) / r.height) * 100 +
        '%',
    )
  }
  useEffect(() => {
    const handle = (e) => {
      if (e.key === 'ArrowLeft') move(i - 1)
      if (e.key === 'ArrowRight') move(i + 1)
    }
    document.addEventListener('keydown', handle)
    return () => document.removeEventListener('keydown', handle)
  }, [i])
  return (
    <div className={'gallery ' + (large ? 'large' : '')}>
      {imgs.length > 1 && (
        <div className="thumbs">
          {imgs.map((src, n) => (
            <button
              key={src}
              aria-label={t('Image ', 'फ़ोटो ') + (n + 1)}
              aria-pressed={n === i}
              onClick={() => move(n)}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
      <div className="screen">
        <button
          className={'picture ' + (zoom ? 'zoom' : '')}
          ref={pic}
          aria-label={zoom ? t('Zoom out', 'छोटा करें') : t('Zoom in', 'बड़ा करें')}
          onPointerDown={(e) => {
            swipe.current = 0
            start.current = e.clientX
            point(e)
          }}
          onPointerMove={point}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - start.current
            if (!zoom && Math.abs(dx) > 45) {
              swipe.current = performance.now()
              move(i + (dx < 0 ? 1 : -1))
            }
          }}
          onClick={(e) => {
            if (swipe.current && performance.now() - swipe.current < 350) return
            if (e.detail && Math.abs(e.clientX - start.current) > 45) {
              move(i + (e.clientX < start.current ? 1 : -1))
              return
            }
            Z(!zoom)
          }}
        >
          <img key={imgs[i]} src={imgs[i]} alt={alt + ' · ' + (i + 1)} />
        </button>
        {imgs.length > 1 && (
          <>
            <button
              className="prev"
              aria-label={t('Previous image', 'पिछली फ़ोटो')}
              onClick={() => move(i - 1)}
            >
              <ChevronLeft />
            </button>
            <button
              className="next"
              aria-label={t('Next image', 'अगली फ़ोटो')}
              onClick={() => move(i + 1)}
            >
              <ChevronRight />
            </button>
          </>
        )}
        <div className="tools">
          <button
            aria-label={t('Toggle zoom', 'ज़ूम बदलें')}
            onClick={() => {
              pic.current.style.setProperty('--point', 'center')
              Z(!zoom)
            }}
          >
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </button>
          <button
            aria-label={
              large
                ? t('Exit full screen', 'पूरी स्क्रीन से बाहर')
                : t('Full screen', 'पूरी स्क्रीन')
            }
            onClick={() => setLarge(!large)}
          >
            {large ? <Minimize2 /> : <Maximize2 />}
          </button>
        </div>
      </div>
    </div>
  )
}
export default function Preview({ p, close, visit, ...ctx }) {
  const { t } = ctx
  const [model, M] = useState(!!p.studio),
    [form, F] = useState(true),
    [red, R] = useState(false),
    [large, L] = useState(false)
  const variant = red ? 'Garnet' : 'Peacock'
  const item = p.studio
    ? {
        ...p,
        color: red ? ['Garnet', 'अनार लाल'] : p.color,
        images: [0, 1, 2].map((n) => '/' + variant + n + '.webp'),
      }
    : p
  const related = items
    .filter((q) => p.id !== q.id)
    .sort(
      (a, b) =>
        Number(b.category === p.category) - Number(a.category === p.category),
    )
    .slice(0, 3)
  const fallback = t(
    '3D unavailable. Choose Photos.',
    '3D उपलब्ध नहीं है। फ़ोटो चुनें।',
  )
  return (
    <Modal
      type="product"
      label={t('Close', 'बंद करें')}
      close={() => (large ? L(false) : close())}
    >
      <div className="detail">
        {model ? (
          <ModelGuard message={fallback}>
            <Suspense fallback={<p>{t('Loading…', 'लोड हो रहा है…')}</p>}>
              <Viewer
                product={p.studio ? { ...p, color: variant } : p}
                form={form}
                t={t}
              />
            </Suspense>
          </ModelGuard>
        ) : (
          <Photos
            imgs={item.images}
            alt={t(...item.name)}
            t={t}
            large={large}
            setLarge={L}
          />
        )}
        <div className="details">
          <div className="eyebrow">
            {item.demo
              ? t('Illustrative design', 'उदाहरण डिज़ाइन')
              : t(...categories[p.category])}
          </div>
          <h2>{t(...p.name)}</h2>
          {item.demo && (
            <p>
              {t(
                'A study in style. Ask us about similar pieces in store.',
                'यह एक नमूना है। दुकान में मिलते-जुलते कपड़ों के लिए पूछें।',
              )}
            </p>
          )}
          {p.model && (
            <div className="switch">
              <button aria-pressed={model} onClick={() => M(!model)}>
                {model ? (
                  t('Photos', 'फ़ोटो')
                ) : (
                  <>
                    <Box /> 3D
                  </>
                )}
              </button>
              {p.studio && (
                <button onClick={() => R(!red)}>
                  {red ? t('Peacock', 'मोरपंखी') : t('Garnet', 'अनार लाल')}
                </button>
              )}
              {model && (p.studio || p.mannequin) && (
                <button onClick={() => F(!form)}>
                  {form
                    ? t('Garment only', 'सिर्फ़ पोशाक')
                    : t('Mannequin', 'मैनिकिन')}
                </button>
              )}
            </div>
          )}
          <dl>
            {[
              ['fabric', 'Fabric', 'कपड़ा'],
              ['design', 'Detail', 'कारीगरी'],
              ['color', 'Colour', 'रंग'],
              ['occasion', 'Occasion', 'अवसर'],
            ].map(([key, en, hi]) => (
              <div key={key}>
                <dt>{t(en, hi)}</dt>
                <dd>{t(...item[key])}</dd>
              </div>
            ))}
          </dl>
          <div className="actions">
            <a
              className="btn green"
              target="_blank"
              rel="noopener"
              href={whatsapp(t, item)}
            >
              {t('Enquire on WhatsApp', 'WhatsApp पर पूछें')} <ArrowUpRight />
            </a>
            <HeartButton p={p} {...ctx} />
          </div>
          <button className="btn outline" onClick={visit}>
            <MapPin />
            {t('Visit Our Store', 'दुकान पर आएँ')}
          </button>
        </div>
      </div>
      {!!related.length && (
        <div className="related">
          <h3>{t('You may also like', 'आपको ये भी पसंद आएँगे')}</h3>
          <div className="grid">
            {related.map((q) => (
              <Card key={q.id} p={q} {...ctx} />
            ))}
          </div>
        </div>
      )}
    </Modal>
  )
}
