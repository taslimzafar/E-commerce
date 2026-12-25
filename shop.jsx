import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  Clock,
  Globe2,
  Heart,
  MapPin,
  Menu,
  Phone,
  Search,
  Box,
} from 'lucide-react'
import Preview, { Card, Modal, Photos } from './Gallery'
import {
  data,
  items,
  studio,
  all,
  isDemo,
  filters,
  categories,
  matches,
  mapQuery,
  whatsapp,
  directions,
} from './collection'

function Lotus() {
  return (
    <svg
      viewBox="0 0 64 55"
      width="50"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      aria-hidden="true"
    >
      <path d="M32 46Q10 29 32 3Q54 29 32 46ZM32 46Q10 42 9 16Q19 18 23 25M32 46Q54 42 55 16Q45 18 41 25M32 46Q13 50 3 29L13 32M32 46Q51 50 61 29L51 32M32 46Q21 32 32 18Q43 32 32 46ZM20 51Q32 44 44 51" />
      <path
        fill="currentColor"
        d="M32 32l2 4-2 4-2-4zM16 13l1-3 2 3-1 2zm32 0-1-3-2 3 1 2z"
      />
    </svg>
  )
}
function Logo({ home }) {
  return (
    <a className="logo" href="#home" onClick={home}>
      <Lotus />
      <span>
        Shahid<small>Collection</small>
      </span>
    </a>
  )
}
function Chat() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M16 2a13.7 13.7 0 1 1-6.6 25.7L2 30l2.1-7.4A13.7 13.7 0 0 1 16 2m0 2.4A11.3 11.3 0 0 0 6.6 22.2l-1.2 4.4 4.5-1.3a11.3 11.3 0 1 0 6.1-20.9"
      />
      <path d="M11.1 9c-.8 0-2.2 1.9-2.2 3.5 0 3.1 4.8 9.7 10.9 10 1.6.1 3.6-1.2 3.6-3.3 0-.5-3.4-2.2-3.9-2.1-.6.1-1.5 1.9-2.1 1.9-.7 0-4.2-2.5-4.7-4.2-.1-.5 1.5-1.6 1.3-2.2L12.6 9z" />
    </svg>
  )
}
function Reveal({ children, cls = '' }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={cls}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: 0.72, ease: [0.23, 0.75, 0.27, 1] }}
    >
      {children}
    </motion.div>
  )
}
function Hero({ t, choose, visit }) {
  const [i, I] = useState(0),
    touch = useRef(),
    hero = useRef()
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: hero,
    offset: ['start start', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const slides = [
    [
      'banaras',
      t('The Heritage Edit', 'विरासत की झलक'),
      t('The Soul of', 'बनारस की'),
      t('Banaras', 'रूह'),
      t(
        'Discover timeless sarees, intricate weaves and festive silhouettes inspired by the heart of Varanasi.',
        'बनारस की गलियों से प्रेरित साड़ियाँ, बारीक बुनाई और त्योहारों के रंग देखिए।',
      ),
      'all',
    ],
    [
      'hero',
      t('The Wedding Edit', 'शादी के रंग'),
      t('Draped in', 'खुशियों का'),
      t('Celebration', 'श्रृंगार'),
      t(
        'From the first mehendi to the wedding evening, explore rich hues and golden details.',
        'मेहंदी से लेकर शादी की शाम तक, गहरे रंग और सुनहरी कारीगरी देखिए।',
      ),
      'wedding',
    ],
    [
      'gul',
      t('The Fabric Edit', 'कपड़ों की झलक'),
      t('Poetry in', 'धागों की'),
      t('Every Fold', 'कविता'),
      t(
        'Look closer at delicate florals, jewel tones and the play of light on a woven border.',
        'फूलों की बूटियाँ, गहरे रंग और बुने हुए किनारे पर रोशनी की चमक को करीब से देखिए।',
      ),
      'fabrics',
    ],
  ]
  const [img, label, a, b, copy, filter] = slides[i]
  function next(n) {
    I((v) => (v + n + slides.length) % slides.length)
  }
  return (
    <section
      id="home"
      className="hero"
      ref={hero}
      aria-label={t('Featured styles', 'खास शैलियाँ')}
      onTouchStart={(e) => (touch.current = e.touches[0])}
      onTouchEnd={(e) => {
        const p = e.changedTouches[0],
          dx = touch.current.clientX - p.clientX
        if (
          Math.abs(dx) > 55 &&
          Math.abs(dx) > Math.abs(touch.current.clientY - p.clientY)
        )
          next(dx > 0 ? 1 : -1)
      }}
    >
      <motion.div className="backdrop" style={{ y: reduced ? 0 : y }}>
        <img
          className={'slide-' + img}
          key={img}
          fetchPriority="high"
          src={'/' + img + '.webp'}
          alt=""
        />
      </motion.div>
      <div className="heroCopy" aria-live="polite">
        <div key={img}>
          <div className="eyebrow line">{label}</div>
          <h1>
            {a}
            <em>{b}</em>
          </h1>
          <p>{copy}</p>
        </div>
        <div className="buttons">
          <button className="btn primary" onClick={() => choose(filter)}>
            {t('Explore Collections', 'संग्रह देखें')} <ArrowRight />
          </button>
          <button className="btn outline" onClick={visit}>
            <MapPin />
            {t('Visit Our Store', 'दुकान पर आएँ')}
          </button>
        </div>
      </div>
      <div className="heroBottom">
        <div className="paging">
          <button
            aria-label={t('Previous slide', 'पिछली स्लाइड')}
            onClick={() => next(-1)}
          >
            <ArrowLeft />
          </button>
          <button
            aria-label={t('Next slide', 'अगली स्लाइड')}
            onClick={() => next(1)}
          >
            <ArrowRight />
          </button>
          <b>0{i + 1}</b>
          <span>
            <i style={{ left: (i * 100) / 3 + '%' }} />
          </span>
          03
        </div>
        <button className="scroll" onClick={() => choose('all')}>
          {t('Scroll to discover', 'नीचे देखें')}
          <ArrowDown />
        </button>
        <span className="notice">
          {t('Illustrative imagery', 'उदाहरण चित्र')}
        </span>
      </div>
    </section>
  )
}
function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem('sc-' + key)) ?? fallback
  } catch {
    return fallback
  }
}
function write(key, v) {
  try {
    localStorage.setItem('sc-' + key, JSON.stringify(v))
  } catch {}
}
function current() {
  return all.find((p) => location.hash === '#look/' + p.id)
}
function App() {
  const [hi, H] = useState(() => read('hi', false)),
    [saved, S] = useState(() => read('saved', [])),
    [panel, P] = useState(''),
    [p, B] = useState(current),
    [filter, F] = useState('all'),
    [query, Q] = useState(''),
    [solid, A] = useState(false),
    [drop, D] = useState(false),
    [active, U] = useState('home')
  const t = (a, b) => (hi ? b : a)
  const reduced = useReducedMotion()
  useEffect(() => {
    document.documentElement.lang = hi ? 'hi' : 'en'
    write('hi', hi)
  }, [hi])
  useEffect(() => {
    function scroll() {
      A(scrollY > 40)
      U(
        ['visit', 'story', 'season', 'collections', 'home'].find(
          (id) =>
            document.getElementById(id)?.getBoundingClientRect().top < 150,
        ) || 'home',
      )
    }
    function change() {
      B(current())
      P('')
      D(false)
    }
    function out(e) {
      if (!e.target.closest('.drop')) D(false)
    }
    function key(e) {
      if (e.key === 'Escape') D(false)
    }
    scroll()
    addEventListener('scroll', scroll)
    addEventListener('hashchange', change)
    addEventListener('click', out)
    addEventListener('keydown', key)
    if (location.hash && !current())
      requestAnimationFrame(() =>
        document
          .getElementById(location.hash.slice(1))
          ?.scrollIntoView({ behavior: 'instant' }),
      )
    return () => {
      removeEventListener('scroll', scroll)
      removeEventListener('hashchange', change)
      removeEventListener('click', out)
      removeEventListener('keydown', key)
    }
  }, [])
  function close() {
    if (p) history.replaceState(null, '', location.pathname + location.search)
    B(null)
    P('')
    D(false)
    Q('')
  }
  function go(id) {
    close()
    history.replaceState(null, '', '#' + id)
    setTimeout(
      () =>
        document
          .getElementById(id)
          ?.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth' }),
      20,
    )
  }
  function choose(id) {
    F(filters.includes(id) ? id : 'all')
    go('collections')
  }
  function visit() {
    go('visit')
  }
  function open(item) {
    P('')
    Q('')
    history[p ? 'replaceState' : 'pushState'](null, '', '#look/' + item.id)
    B(item)
  }
  function toggle(id) {
    let v = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id]
    S(v)
    write('saved', v)
  }
  const ctx = { t, saved, toggle, open }
  const links = [
    ['home', t('Home', 'मुखपृष्ठ')],
    ['collections', t('Collections', 'संग्रह')],
    ...(filters.includes('season')
      ? [['season', t('Seasonal Edit', 'मौसमी चयन')]]
      : []),
    ['story', t('Our Story', 'हमारी कहानी')],
    ['visit', t('Visit Us', 'संपर्क')],
  ]
  const label = t('Close', 'बंद करें')
  const seasonal = items.filter((q) => q.tags.includes('season'))
  const featured = seasonal.at(-1)
  const results = all.filter((q) =>
    panel === 'saved'
      ? saved.includes(q.id)
      : query
          .toLowerCase()
          .trim()
          .split(/\s+/)
          .every((word) =>
            [
              q.id,
              ...q.name,
              ...q.color,
              ...q.design,
              ...q.fabric,
              ...q.occasion,
              ...[q.category, ...q.tags].flatMap((id) => categories[id]),
            ]
              .join(' ')
              .toLowerCase()
              .includes(word),
          ),
  )
  const gallery = (list) => (
    <div className="grid">
      {list.map((q) => (
        <Card key={q.id} p={q} {...ctx} />
      ))}
    </div>
  )
  return (
    <>
      <header className={solid ? 'solid' : ''}>
        <button
          className="menu"
          aria-label={t('Menu', 'मेन्यू')}
          onClick={() => P('menu')}
        >
          <Menu />
        </button>
        <Logo />
        <nav>
          {links.map(([id, name]) =>
            id === 'collections' ? (
              <div
                key={id}
                className="drop"
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) D(false)
                }}
              >
                <button
                  aria-expanded={drop}
                  className={active === id ? 'on' : ''}
                  onClick={() => D(!drop)}
                >
                  {name}
                  <ChevronDown size={14} />
                </button>
                {drop && (
                  <div className="dropdown">
                    {filters.map((k) => (
                      <button key={k} onClick={() => choose(k)}>
                        {t(...categories[k])}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <button
                className={active === id ? 'on' : ''}
                key={id}
                onClick={() => go(id)}
              >
                {name}
              </button>
            ),
          )}
        </nav>
        <div className="utility">
          <button aria-label={t('Search', 'खोजें')} onClick={() => P('search')}>
            <Search />
          </button>
          <button
            className="fav"
            aria-label={t('Saved styles', 'सहेजी गई शैलियाँ')}
            onClick={() => P('saved')}
          >
            <Heart />
            {saved.length > 0 && <i />}
          </button>
          <button className="language" onClick={() => H(!hi)}>
            <Globe2 size={18} />
            {hi ? 'EN' : 'हिंदी'}
          </button>
        </div>
      </header>
      <main>
        <Hero {...{ t, choose, visit }} />
        <section className="section" id="collections">
          <Reveal cls="center">
            <div className="eyebrow motif">{t('The Lookbook', 'लुकबुक')}</div>
            <h2>
              {isDemo
                ? t('Style Inspiration', 'पहनावे की प्रेरणा')
                : t('Our Collections', 'हमारा संग्रह')}
            </h2>
            {isDemo && (
              <p>
                {t(
                  'Illustrative designs only. Please ask us about availability in store.',
                  'ये डिज़ाइन केवल उदाहरण हैं। दुकान में उपलब्धता के लिए हमसे पूछें।',
                )}
              </p>
            )}
          </Reveal>
          <div className="filters">
            {filters.map((id) => (
              <button
                key={id}
                aria-pressed={id === filter}
                onClick={() => F(id)}
              >
                {t(...categories[id])}
              </button>
            ))}
          </div>
          <Reveal key={filter}>
            {gallery(items.filter((q) => matches(q, filter)))}
          </Reveal>
          <button className="under" onClick={() => open(studio)}>
            <Box />
            {t('Explore a sample in 3D', '3D में नमूना देखें')}
            <ArrowUpRight />
          </button>
        </section>
        {featured && (
          <section id="season">
            <Reveal cls="season">
              <button className="feature" onClick={() => open(featured)}>
                <img
                  loading="lazy"
                  src={featured.images[0]}
                  alt={t(...featured.name)}
                />
              </button>
              <div>
                <div className="eyebrow line">{t(...data.season)}</div>
                <h2>{t('The Seasonal Edit', 'मौसम के रंग')}</h2>
                <p>
                  {isDemo
                    ? t(
                        'Marigold for a haldi morning. Deep green for mehendi. Find a colour for each celebration.',
                        'हल्दी की सुबह गेंदे का पीला, मेहंदी की शाम गहरा हरा। हर रस्म का अपना रंग।',
                      )
                    : t(
                        'Discover this season’s selection in store.',
                        'दुकान पर इस मौसम का चयन देखिए।',
                      )}
                </p>
                <button
                  className="btn primary"
                  onClick={() => choose('season')}
                >
                  {t('Explore the edit', 'चयन देखें')}
                  <ArrowRight />
                </button>
                {isDemo && (
                  <small>{t('Illustrative designs', 'उदाहरण डिज़ाइन')}</small>
                )}
              </div>
            </Reveal>
          </section>
        )}
        <section id="story" className="section">
          <Reveal cls="story">
            <div>
              <div className="eyebrow line">
                {t('Our Story', 'हमारी कहानी')}
              </div>
              <h2>
                {t('In the spirit of', 'बनारस के')} <em>{t('Banaras', 'रंग')}</em>
              </h2>
              <p>
                {t(
                  'A sari unfolds slowly. First the colour, then the little butis, and finally the sweep of the border. That quiet pleasure of looking closely is what we love about Banarasi style.',
                  'साड़ी खुलती है तो पहले रंग, फिर छोटी-छोटी बूटियाँ और अंत में चौड़ा किनारा नज़र आता है। हर तह में छिपी यही बारीकी हमें बनारसी अंदाज़ में सबसे प्यारी लगती है।',
                )}
              </p>
              <p>
                {t(
                  'At Shahid Collection in Shikarganj, owner Kalamuddin welcomes you to explore colours and fabrics in person with your family.',
                  'शिकारगंज में शाहिद कलेक्शन के मालिक कलामुद्दीन आपका स्वागत करते हैं। परिवार के साथ आइए और कपड़े व रंग खुद देखिए।',
                )}
              </p>
              <div className="owner">
                <img
                  loading="lazy"
                  src="/kalamuddin.webp"
                  alt={t('Kalamuddin', 'कलामुद्दीन')}
                />
                <span>
                  {t('Kalamuddin', 'कलामुद्दीन')}
                  <small>
                    {t('Owner, Shahid Collection', 'मालिक, शाहिद कलेक्शन')}
                  </small>
                </span>
              </div>
            </div>
            <figure>
              <img
                loading="lazy"
                src="/rooh-detail.webp"
                alt={t('Gold florals on red brocade', 'लाल ब्रोकेड पर सुनहरे फूल')}
              />
              <figcaption>
                {t(
                  'Banarasi motif study · Illustration',
                  'बनारसी बूटी · उदाहरण चित्र',
                )}
              </figcaption>
            </figure>
          </Reveal>
        </section>
        {data.storePhotos.length > 0 && (
          <section className="section center">
            <h2>{t('Inside the store', 'दुकान की झलक')}</h2>
            <button className="btn green" onClick={() => P('photos')}>
              {t('View store gallery', 'दुकान की तस्वीरें देखें')}
            </button>
          </section>
        )}
        {data.testimonials.length > 0 && (
          <section className="section center">
            <h2>{t('Customer stories', 'ग्राहकों की बातें')}</h2>
            {data.testimonials.map((x, i) => (
              <blockquote key={i}>
                “{t(...x.quote)}” — {x.name}
              </blockquote>
            ))}
          </section>
        )}
        <section id="visit">
          <Reveal cls="visit">
            <div>
              <div className="eyebrow line">
                {t('Shikarganj · Uttar Pradesh', 'शिकारगंज · उत्तर प्रदेश')}
              </div>
              <h2>{t('Visit Our Store', 'दुकान पर आएँ')}</h2>
              <address>
                <MapPin />
                {t(...data.address)}
              </address>
              <p>
                <Clock />
                {t(...data.hours)}
              </p>
              <a href={'tel:+' + data.phone}>
                <Phone />
                +91 81150 17959
              </a>
              <div className="buttons">
                <a
                  className="btn primary"
                  href={directions}
                  target="_blank"
                  rel="noopener"
                >
                  {t('Get Directions', 'रास्ता देखें')} <ArrowUpRight />
                </a>
                <a
                  className="btn outline"
                  target="_blank"
                  rel="noopener"
                  href={whatsapp(t)}
                >
                  WhatsApp <Chat />
                </a>
              </div>
            </div>
            <iframe
              title={t('Map of Shikarganj', 'शिकारगंज का नक्शा')}
              loading="lazy"
              src={
                'https://maps.google.com/maps?output=embed&q=' +
                mapQuery +
                '&hl=' +
                (hi ? 'hi' : 'en')
              }
            />
          </Reveal>
        </section>
      </main>
      <footer>
        <Logo />
        <div>
          {links.slice(1).map(([id, name]) => (
            <button key={id} onClick={() => go(id)}>
              {name}
            </button>
          ))}
        </div>
        <button onClick={() => go('home')}>
          {t('Back to top', 'ऊपर जाएँ')}
          <ArrowUp />
        </button>
      </footer>
      <a
        className="wa"
        aria-label="WhatsApp"
        href={whatsapp(t)}
        target="_blank"
        rel="noopener"
      >
        <Chat />
      </a>
      {p && <Preview key={p.id} {...{ p, close, visit, ...ctx }} />}
      {panel && (
        <Modal close={close} label={label} type={panel}>
          {panel === 'menu' ? (
            <div className="mobileNav">
              <Logo home={close} />
              {links.map(([id, name]) => (
                <button key={id} onClick={() => go(id)}>
                  {name}
                  <ArrowUpRight />
                </button>
              ))}
            </div>
          ) : panel === 'photos' ? (
            <Photos
              t={t}
              alt={t('Store', 'दुकान')}
              imgs={data.storePhotos.map((x) => x.src)}
              large={true}
              setLarge={close}
            />
          ) : (
            <div className="section">
              <h2>
                {panel === 'search'
                  ? t('Search styles', 'शैलियाँ खोजें')
                  : t('Saved styles', 'सहेजी गई शैलियाँ')}
              </h2>
              {panel === 'search' && (
                <input
                  aria-label={t('Search styles', 'शैलियाँ खोजें')}
                  autoFocus
                  type="search"
                  placeholder={t(
                    'Try saree, emerald or wedding',
                    'साड़ी, हरा या शादी खोजें',
                  )}
                  value={query}
                  onChange={(e) => Q(e.target.value)}
                />
              )}
              {results.some((q) => q.demo) && (
                <p>
                  {t(
                    'Includes illustrative designs. Check availability with us.',
                    'इसमें उदाहरण शामिल हैं। उपलब्धता के लिए पूछें।',
                  )}
                </p>
              )}
              {results.length ? (
                gallery(results)
              ) : (
                <p>
                  {panel === 'search'
                    ? t(
                        'No matches. Try another colour or style.',
                        'कोई नतीजा नहीं मिला। दूसरा रंग या शैली खोजें।',
                      )
                    : t(
                        'Tap a heart to save a style here.',
                        'पसंदीदा शैलियाँ यहाँ सहेजने के लिए दिल दबाएँ।',
                      )}
                </p>
              )}
            </div>
          )}
        </Modal>
      )}
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
