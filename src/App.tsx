import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  benefitPhotos,
  campusGallery,
  copy,
  debrecenGallery,
  eventGallery,
  overviewThumbs,
  photos,
  type Lang,
  type Photo,
} from './content'

const SLIDE_COUNT = 11
const STAGE_W = 1920
const STAGE_H = 1080

function useStageScale() {
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const update = () => {
      setScale(Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H))
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return scale
}

function AnimatedNumber({
  value,
  active,
  prefix = '',
  suffix = '',
}: {
  value: number
  active: boolean
  prefix?: string
  suffix?: string
}) {
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (!active) {
      setShown(0)
      return
    }
    const start = performance.now()
    const duration = 900
    let frame = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - t) ** 3
      setShown(value * eased)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, value])

  const formatted =
    value >= 1000
      ? Math.round(shown).toLocaleString('en-US')
      : Number.isInteger(value)
        ? Math.round(shown).toString()
        : shown.toFixed(1)

  return (
    <span className="ltr">
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}

const LTR_TOKEN =
  /(Friday,\s+January\s+\d{1,2},\s+\d{4}|\d{1,2}(?:–\d{1,2})?\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4}|n=\d+|[+~]?€\d[\d,.]*(?:M)?|\d+(?:\.\d+)?\s*(?:m|מ׳)\s*×\s*\d+(?:\.\d+)?\s*(?:m|מ׳)|\d[\d,./]*(?:[–/-]\d[\d,./]*)*%?|[A-Za-z][A-Za-z0-9+./&'’()-]*(?:\s+[A-Za-z0-9+./&'’()-]+)*)/g

function RichText({ text }: { text: string }) {
  const parts = text.split(LTR_TOKEN)
  return (
    <>
      {parts.map((part, i) =>
        /^(?:Friday,|[+~]?€|n=|\d|[A-Za-z])/.test(part) ? (
          <span className="ltr" key={`${part}-${i}`}>
            {part}
          </span>
        ) : (
          <span key={`${part}-${i}`}>{part}</span>
        ),
      )}
    </>
  )
}

function Emphasized({ text, phrase }: { text: string; phrase: string }) {
  const at = text.indexOf(phrase)
  if (at < 0) return <RichText text={text} />
  return (
    <>
      <RichText text={text.slice(0, at)} />
      <strong className="gold academy-name">
        <RichText text={phrase} />
      </strong>
      <RichText text={text.slice(at + phrase.length)} />
    </>
  )
}

function LogoLockup({
  src,
  alt,
  label,
  className = '',
}: {
  src: string
  alt: string
  label?: string
  className?: string
}) {
  return (
    <span className={`logo-lockup ${className}`.trim()}>
      <img src={src} alt={alt} />
      {label ? <span className="logo-label">{label}</span> : null}
    </span>
  )
}

function PhotoButton({
  photo,
  lang,
  className,
  onOpen,
  showCaption = true,
}: {
  photo: Photo
  lang: Lang
  className: string
  onOpen: (photo: Photo) => void
  showCaption?: boolean
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => onOpen(photo)}
      aria-label={photo.caption[lang]}
    >
      <img src={photo.src} alt={photo.caption[lang]} />
      {showCaption ? (
        <span className="caption-bar">
          <RichText text={photo.caption[lang]} />
        </span>
      ) : null}
    </button>
  )
}

export default function App() {
  const scale = useStageScale()
  const [lang, setLang] = useState<Lang>('en')
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState<'next' | 'prev'>('next')
  const [leaving, setLeaving] = useState<number | null>(null)
  const [overview, setOverview] = useState(false)
  const [lightbox, setLightbox] = useState<{ items: Photo[]; i: number } | null>(null)
  const touchX = useRef<number | null>(null)
  const indexRef = useRef(0)
  const t = copy[lang]
  const rtl = lang === 'he'

  const go = useCallback((next: number, dir: 'next' | 'prev') => {
    const normalized = ((next % SLIDE_COUNT) + SLIDE_COUNT) % SLIDE_COUNT
    if (normalized === indexRef.current) return
    setLeaving(indexRef.current)
    setDirection(dir)
    indexRef.current = normalized
    setIndex(normalized)
  }, [])

  const next = useCallback(() => go(indexRef.current + 1, 'next'), [go])
  const prev = useCallback(() => go(indexRef.current - 1, 'prev'), [go])

  useEffect(() => {
    if (leaving == null) return
    const timer = window.setTimeout(() => setLeaving(null), 560)
    return () => window.clearTimeout(timer)
  }, [leaving, index])

  const openGallery = (items: Photo[], photo: Photo) => {
    const i = Math.max(
      0,
      items.findIndex((item) => item.src === photo.src),
    )
    setLightbox({ items, i })
  }

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = rtl ? 'rtl' : 'ltr'
  }, [lang, rtl])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOverview(false)
        setLightbox(null)
        return
      }
      if (lightbox) {
        if (event.key === 'ArrowRight' || event.key === ' ') {
          event.preventDefault()
          setLightbox((current) =>
            current
              ? { ...current, i: (current.i + 1) % current.items.length }
              : current,
          )
        }
        if (event.key === 'ArrowLeft') {
          event.preventDefault()
          setLightbox((current) =>
            current
              ? { ...current, i: (current.i - 1 + current.items.length) % current.items.length }
              : current,
          )
        }
        return
      }
      if (event.key === 'g' || event.key === 'G') {
        setOverview((value) => !value)
        return
      }
      if (event.key === 'f' || event.key === 'F') {
        if (document.fullscreenElement) void document.exitFullscreen()
        else void document.documentElement.requestFullscreen()
        return
      }
      if (overview) return
      if (event.key === 'ArrowRight' || event.key === ' ' || event.key === 'PageDown') {
        event.preventDefault()
        next()
      }
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault()
        prev()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox, next, overview, prev])

  const slideClass = (i: number) => {
    if (i === index) return 'slide active'
    if (i === leaving) return direction === 'next' ? 'slide leaving-next' : 'slide leaving-prev'
    return 'slide'
  }

  const eventThumbs = useMemo(() => eventGallery.slice(1, 9), [])
  const declarationPhoto = eventGallery[9]
  const campusTiles = campusGallery.slice(1)

  return (
    <div className="stage-shell">
      <div
        className="stage-fit"
        style={{ width: STAGE_W * scale, height: STAGE_H * scale }}
      >
      <div
        className="stage"
        dir={rtl ? 'rtl' : 'ltr'}
        data-dir={direction}
        style={{ transform: `scale(${scale})` }}
        onClick={(event) => {
          if (lightbox || overview) return
          const target = event.target as HTMLElement
          if (target.closest('button, a, .topbar, .bottombar, .overview, .lightbox')) return
          next()
        }}
        onTouchStart={(event) => {
          touchX.current = event.changedTouches[0]?.clientX ?? null
        }}
        onTouchEnd={(event) => {
          if (touchX.current == null || lightbox || overview) return
          const dx = (event.changedTouches[0]?.clientX ?? touchX.current) - touchX.current
          if (Math.abs(dx) < 50) return
          if (rtl) {
            if (dx > 0) next()
            else prev()
          } else if (dx < 0) next()
          else prev()
        }}
      >
        <header className="topbar">
          <div className="brand-lockup">
            <img className="logo-float logo-float-wide" src={photos.logos.mdaWide} alt="Medical Doctor Academy" />
            <span>{t.brand}</span>
          </div>
          <div className="nav-actions">
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'he' ? 'active' : ''}`}
              onClick={() => setLang('he')}
            >
              עברית
            </button>
            <button type="button" className="chip" onClick={() => setOverview(true)}>
              {t.overview}
            </button>
            <button
              type="button"
              className="chip"
              onClick={() => {
                if (document.fullscreenElement) void document.exitFullscreen()
                else void document.documentElement.requestFullscreen()
              }}
            >
              {t.fullscreen}
            </button>
          </div>
        </header>

        <button type="button" className="click-zone prev" aria-label={rtl ? 'השקף הקודם' : 'Previous slide'} onClick={prev} />
        <button type="button" className="click-zone next" aria-label={rtl ? 'השקף הבא' : 'Next slide'} onClick={next} />

        {!overview && !lightbox ? (
          <>
            <button
              type="button"
              className="slide-arrow prev"
              aria-label={rtl ? 'השקף הקודם' : 'Previous slide'}
              title={rtl ? 'השקף הקודם' : 'Previous slide'}
              disabled={index === 0}
              onClick={(event) => {
                event.stopPropagation()
                prev()
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M15 5 8 12l7 7" />
              </svg>
            </button>
            <button
              type="button"
              className="slide-arrow next"
              aria-label={rtl ? 'השקף הבא' : 'Next slide'}
              title={rtl ? 'השקף הבא' : 'Next slide'}
              disabled={index === SLIDE_COUNT - 1}
              onClick={(event) => {
                event.stopPropagation()
                next()
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="m9 5 7 7-7 7" />
              </svg>
            </button>
          </>
        ) : null}

        <section className={`${slideClass(0)} cover`}>
          <div className="cover-media">
            <img className="kenburns" src={photos.cover} alt="" />
            <div className="cover-shade" />
          </div>
          <div className="cover-content">
            <div className="logo-row">
              <LogoLockup src={photos.logos.mda} alt="Medical Doctor Academy" />
              <LogoLockup
                src={photos.logos.debrecen}
                alt="University of Debrecen"
                label={t.cover.debrecen}
                className="logo-lockup-debrecen"
              />
              <LogoLockup src={photos.logos.eilat} alt="Eilat Medical School" className="logo-lockup-eilat" />
            </div>
            <p className="kicker">
              <RichText text={t.cover.kicker} />
            </p>
            <h1 className="serif">
              <span className="ltr cover-brand">{t.cover.brand}</span>
              <span className="cover-title">
                <RichText text={t.cover.title} />
              </span>
            </h1>
            <p className="lede">
              <RichText text={t.cover.lede} />
            </p>
            <div className="meta-line">
              {t.cover.meta.map((item) => (
                <span key={item}>
                  <RichText text={item} />
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className={slideClass(1)}>
          <p className="kicker">{t.academy.kicker}</p>
          <h2 className="serif">
            <RichText text={t.academy.title} />
          </h2>
          <div className="split" style={{ marginTop: 22, height: 'calc(100% - 92px)' }}>
            <figure className="portrait-card">
              <img src={photos.moshe} alt={t.academy.caption} />
              <figcaption className="portrait-caption glass">
                <RichText text={t.academy.caption} />
              </figcaption>
            </figure>
            <div className="stack academy-stack">
              <div className="bio-card glass">
                <strong className="gold">
                  <RichText text={t.academy.founderTitle} />
                </strong>
                <p>
                  <RichText text={t.academy.lead} />
                </p>
                <p>
                  <Emphasized text={t.academy.narrative} phrase={t.academy.academyName} />
                </p>
              </div>
              <div className="milestone-row">
                {t.academy.milestones.map((item) => (
                  <div className="milestone glass" key={item.year}>
                    <strong>
                      <RichText text={item.year} />
                    </strong>
                    <span>
                      <RichText text={item.text} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={slideClass(2)}>
          <p className="kicker">{t.europe.kicker}</p>
          <h2 className="serif">
            <RichText text={t.europe.title} />
          </h2>
          <p className="europe-lede">
            <RichText text={t.europe.lede} />
          </p>
          <div className="europe-grid">
            {t.europe.items.map((item, i) => (
              <article className="europe-card glass" key={item.title}>
                <div className="europe-num">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="serif">
                  <RichText text={item.title} />
                </h3>
                <p>
                  <RichText text={item.text} />
                </p>
              </article>
            ))}
          </div>
          {t.europe.formats.length ? (
            <div className="europe-formats">
              {t.europe.formats.map((item) => (
                <span className="europe-format glass" key={item}>
                  <RichText text={item} />
                </span>
              ))}
            </div>
          ) : null}
        </section>

        <section className={slideClass(3)}>
          <p className="kicker">{t.partners.kicker}</p>
          <h2 className="serif">
            <RichText text={t.partners.title} />
          </h2>
          <p className="europe-lede">
            <RichText text={t.partners.lede} />
          </p>
          <div className="partner-grid">
            {t.partners.groups.map((group) => (
              <article className="partner-country glass" key={group.country}>
                <h3 className="partner-country-name">{group.country}</h3>
                <ul>
                  {group.universities.map((name) => (
                    <li key={name}>
                      <RichText text={name} />
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="partner-note glass">
            <RichText text={t.partners.note} />
          </p>
        </section>

        <section className={slideClass(4)}>
          <p className="kicker">{t.vision.kicker}</p>
          <h2 className="serif">{t.vision.title}</h2>
          <div className="vision-grid" style={{ marginTop: 18 }}>
            <div className="stack">
              <div className="note-card glass">
                <strong className="gold">{t.vision.third}</strong>
                <p>
                  <RichText text={t.vision.launch} />
                </p>
              </div>
              <div className="third-way">
                {t.vision.steps.map((step, i) => (
                  <div className="way-step glass" key={step}>
                    <div className="way-num">{i + 1}</div>
                    <p className="way-copy">{step}</p>
                  </div>
                ))}
              </div>
              <div className="live-banner glass">
                <strong className="serif live-title">{t.vision.live}</strong>
                <span className="cyan live-sub">{t.vision.liveSub}</span>
              </div>
            </div>
            <div className="photo-trio">
              <div className="wide">
                <img className="photo" src={photos.marina} alt={t.vision.marina} />
                <span className="caption-bar">{t.vision.marina}</span>
              </div>
              <div className="photo-pair">
                <div>
                  <img className="photo" src={photos.dorm} alt={t.vision.dorm} />
                  <span className="caption-bar">{t.vision.dorm}</span>
                </div>
                <div>
                  <img className="photo" src={photos.kirya} alt={t.vision.kirya} />
                  <span className="caption-bar">{t.vision.kirya}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={slideClass(5)}>
          <p className="kicker">{t.timeline.kicker}</p>
          <h2 className="serif">
            <RichText text={t.timeline.title} />
          </h2>
          <div className="timeline" style={{ marginTop: 16 }}>
            {t.timeline.items.map((item) => (
              <article className="time-item glass" key={item.date}>
                <time>
                  <RichText text={item.date} />
                </time>
                <p>
                  <RichText text={item.text} />
                </p>
              </article>
            ))}
            <article className="time-item glass now">
              <time>
                <RichText text={t.timeline.now} />
              </time>
              <p>
                <RichText text={t.timeline.nowText} />
              </p>
            </article>
          </div>
        </section>

        <section className={slideClass(6)}>
          <p className="kicker">
            <RichText text={t.event.kicker} />
          </p>
          <h2 className="serif">{t.event.title}</h2>
          <p className="slide-hint">{t.event.hint}</p>
          <div className="event-layout">
            <div className="event-hero-col">
              <PhotoButton
                photo={eventGallery[0]}
                lang={lang}
                className="hero-photo"
                onOpen={(photo) => openGallery(eventGallery, photo)}
              />
              <div className="event-extra">
                {eventGallery.slice(10).map((photo) => (
                  <PhotoButton
                    key={photo.src}
                    photo={photo}
                    lang={lang}
                    className="thumb"
                    showCaption={false}
                    onOpen={(item) => openGallery(eventGallery, item)}
                  />
                ))}
              </div>
            </div>
            <PhotoButton
              photo={declarationPhoto}
              lang={lang}
              className="declaration-tile"
              showCaption={false}
              onOpen={(item) => openGallery(eventGallery, item)}
            />
            <div className="side-stack">
              <div className="thumb-grid">
                {eventThumbs.map((photo) => (
                  <PhotoButton
                    key={photo.src}
                    photo={photo}
                    lang={lang}
                    className="thumb"
                    showCaption={false}
                    onOpen={(item) => openGallery(eventGallery, item)}
                  />
                ))}
              </div>
              <div>
                <p className="gold strip-label">{t.event.debrecen}</p>
                <div className="debrecen-strip">
                  {debrecenGallery.map((photo) => (
                    <PhotoButton
                      key={photo.src}
                      photo={photo}
                      lang={lang}
                      className="thumb"
                      showCaption={false}
                      onOpen={(item) => openGallery(debrecenGallery, item)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={slideClass(7)}>
          <p className="kicker">{t.benefits.kicker}</p>
          <h2 className="serif">{t.benefits.title}</h2>
          <div className="benefits" style={{ marginTop: 18 }}>
            {t.benefits.items.map((item, i) => (
              <article className="benefit glass" key={item.title}>
                <div className="benefit-copy">
                  <h3 className="serif">{item.title}</h3>
                  <p>
                    <RichText text={item.text} />
                  </p>
                  {i === 0 ? (
                    <p className="gold" style={{ marginTop: 8 }}>
                      <RichText text={t.benefits.survey} />
                    </p>
                  ) : null}
                </div>
                {i === 0 ? (
                  <div className="stat-row">
                    <div className="stat">
                      <strong className="ltr">41.5%</strong>
                      <span>{t.benefits.prefer}</span>
                    </div>
                    <div className="stat">
                      <strong className="ltr">44.6%</strong>
                      <span>{t.benefits.stay}</span>
                    </div>
                  </div>
                ) : null}
                <img className="benefit-photo" src={benefitPhotos[i]} alt="" />
              </article>
            ))}
          </div>
        </section>

        <section className={slideClass(8)}>
          <p className="kicker">{t.campus.kicker}</p>
          <h2 className="serif">{t.campus.title}</h2>
          <p className="slide-hint">{t.campus.hint}</p>
          <div className="campus-layout">
            <PhotoButton
              photo={campusGallery[0]}
              lang={lang}
              className="hero-photo"
              onOpen={(photo) => openGallery(campusGallery, photo)}
            />
            <div className="campus-grid">
              {campusTiles.map((photo) => (
                <PhotoButton
                  key={photo.src}
                  photo={photo}
                  lang={lang}
                  className="gallery-tile"
                  showCaption
                  onOpen={(item) => openGallery(campusGallery, item)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className={slideClass(9)}>
          <p className="kicker">
            <RichText text={t.growth.kicker} />
          </p>
          <h2 className="serif">{t.growth.title}</h2>
          <div className="growth-layout" style={{ marginTop: 16 }}>
            <div className="growth-cards">
              <article className="growth-card glass">
                <div className="label">{t.growth.intake}</div>
                <div className="value serif">
                  <RichText text={t.growth.intakeValue} />
                </div>
                <div className="sub">
                  <RichText text={t.growth.intakeSub} />
                </div>
              </article>
              <article className="growth-card glass">
                <div className="label">
                  <RichText text={t.growth.y1} />
                </div>
                <div className="value serif">
                  <AnimatedNumber value={60} active={index === 9} />
                </div>
                <div className="sub">
                  <RichText text={`${t.growth.y1Students} · ${t.growth.y1Surplus}`} />
                </div>
              </article>
              <article className="growth-card glass">
                <div className="label">
                  <RichText text={t.growth.y2} />
                </div>
                <div className="value serif">
                  <AnimatedNumber value={131} active={index === 9} />
                </div>
                <div className="sub">
                  <RichText text={`${t.growth.y2Students} · ${t.growth.y2Surplus}`} />
                </div>
              </article>
              <article className="growth-card glass">
                <div className="label">
                  <RichText text={t.growth.y15} />
                </div>
                <div className="value serif">
                  <AnimatedNumber value={1626} active={index === 9} />
                </div>
                <div className="sub">
                  <RichText text={`${t.growth.y15Students} · ${t.growth.y15Surplus}`} />
                </div>
              </article>
            </div>
            <div className="chart glass">
              {[
                { label: '2027/28', value: 60, gold: false },
                { label: '2028/29', value: 131, gold: false },
                { label: '2041/42', value: 1626, gold: true },
              ].map((bar) => (
                <div className="bar-col" key={bar.label}>
                  <strong className="ltr">{bar.value.toLocaleString('en-US')}</strong>
                  <div
                    className={`bar ${bar.gold ? 'goldbar' : ''}`}
                    style={{ height: index === 9 ? `${Math.max(12, (bar.value / 1626) * 280)}px` : 8 }}
                  />
                  <span className="muted">
                    {t.growth.chart} · <span className="ltr">{bar.label}</span>
                  </span>
                </div>
              ))}
            </div>
            <div className="invest-row">
              <article className="growth-card glass">
                <div className="label">{t.growth.investment}</div>
                <div className="value serif ltr">
                  <RichText text={t.growth.investmentValue} />
                </div>
              </article>
              <article className="growth-card glass">
                <div className="label">{t.growth.jobs}</div>
                <div className="value serif ltr">{t.growth.jobsValue}</div>
                <div className="sub">{t.growth.jobsSub}</div>
              </article>
            </div>
          </div>
        </section>

        <section className={`${slideClass(10)} closing`}>
          <div className="closing-media">
            <img className="kenburns" src={photos.audience} alt="" />
            <div className="closing-shade" />
          </div>
          <div className="closing-content">
            <div className="logo-row">
              <LogoLockup
                src={photos.logos.debrecen}
                alt="University of Debrecen"
                label={t.closing.debrecen}
                className="logo-lockup-debrecen"
              />
              <LogoLockup src={photos.logos.eilat} alt="Eilat Medical School" className="logo-lockup-eilat" />
              <LogoLockup src={photos.logos.mda} alt="Medical Doctor Academy" />
            </div>
            <p className="kicker">
              <RichText text={t.closing.kicker} />
            </p>
            <h1 className="serif">{t.closing.title}</h1>
            <p className="lede">
              <RichText text={t.closing.lede} />
            </p>
            <div className="meta-line">
              {t.closing.meta.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <figure className="closing-marina">
              <img src={photos.marina} alt={t.vision.marina} />
            </figure>
          </div>
        </section>

        <footer className="bottombar">
          <span className="hint">{t.hint}</span>
          <div className="progress-wrap">
            <div className="progress">
              <span style={{ width: `${((index + 1) / SLIDE_COUNT) * 100}%` }} />
            </div>
          </div>
          <span className="counter">
            {String(index + 1).padStart(2, '0')} / {String(SLIDE_COUNT).padStart(2, '0')}
          </span>
        </footer>

        {overview ? (
          <div className="overview">
            <div className="nav-actions" style={{ marginBottom: 18, justifyContent: 'space-between' }}>
              <h2 className="serif" style={{ margin: 0 }}>
                {t.overview}
              </h2>
              <button type="button" className="chip" onClick={() => setOverview(false)}>
                {t.close}
              </button>
            </div>
            <div className="overview-grid">
              {t.slides.map((title, i) => (
                <button
                  type="button"
                  className="overview-card glass"
                  key={title}
                  onClick={() => {
                    go(i, i >= index ? 'next' : 'prev')
                    setOverview(false)
                  }}
                >
                  <img src={overviewThumbs[i]} alt="" />
                  <strong>
                    <span className="ltr">{String(i + 1).padStart(2, '0')}</span> · {title}
                  </strong>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {lightbox ? (
          <div className="lightbox" onClick={() => setLightbox(null)}>
            <button
              type="button"
              className="icon-btn lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label={t.close}
            >
              ×
            </button>
            <button
              type="button"
              className="icon-btn lightbox-nav prev"
              aria-label="Previous photo"
              onClick={(event) => {
                event.stopPropagation()
                setLightbox((current) =>
                  current
                    ? {
                        ...current,
                        i: (current.i - 1 + current.items.length) % current.items.length,
                      }
                    : current,
                )
              }}
            >
              ‹
            </button>
            <img
              src={lightbox.items[lightbox.i].src}
              alt={lightbox.items[lightbox.i].caption[lang]}
              onClick={(event) => event.stopPropagation()}
            />
            <button
              type="button"
              className="icon-btn lightbox-nav next"
              aria-label="Next photo"
              onClick={(event) => {
                event.stopPropagation()
                setLightbox((current) =>
                  current
                    ? { ...current, i: (current.i + 1) % current.items.length }
                    : current,
                )
              }}
            >
              ›
            </button>
            <div className="lightbox-caption">
              <RichText text={lightbox.items[lightbox.i].caption[lang]} />
            </div>
          </div>
        ) : null}
      </div>
      </div>
    </div>
  )
}
