import { useCallback, useEffect, useRef, useState } from 'react'
import { copy, coverPhotos, overviewThumbs, photos, type Lang } from './content'

const SLIDE_COUNT = 10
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

const LTR_TOKEN =
  /(\d{1,2}(?:–\d{1,2})?\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4}|\d[\d,./+–-]*|[A-Za-z][A-Za-z0-9+./&'’()-]*(?:\s+[A-Za-z0-9+./&'’()-]+)*)/g

function RichText({ text }: { text: string }) {
  const parts = text.split(LTR_TOKEN)
  return (
    <>
      {parts.map((part, i) =>
        /^(?:\d|[A-Za-z])/.test(part) ? (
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

function LogoLockup({
  src,
  alt,
  className = '',
}: {
  src: string
  alt: string
  className?: string
}) {
  return (
    <span className={`logo-lockup ${className}`.trim()}>
      <img src={src} alt={alt} />
    </span>
  )
}

function slideFromHash() {
  const raw = window.location.hash.replace('#', '')
  const value = Number(raw)
  if (Number.isInteger(value) && value >= 1 && value <= SLIDE_COUNT) return value - 1
  return 0
}

export default function App() {
  const scale = useStageScale()
  const [lang, setLang] = useState<Lang>('en')
  const [index, setIndex] = useState(slideFromHash)
  const [direction, setDirection] = useState<'next' | 'prev'>('next')
  const [leaving, setLeaving] = useState<number | null>(null)
  const [overview, setOverview] = useState(false)
  const touchX = useRef<number | null>(null)
  const indexRef = useRef(slideFromHash())
  const t = copy[lang]
  const rtl = lang === 'he'

  const go = useCallback((next: number, dir: 'next' | 'prev') => {
    const normalized = ((next % SLIDE_COUNT) + SLIDE_COUNT) % SLIDE_COUNT
    if (normalized === indexRef.current) return
    setLeaving(indexRef.current)
    setDirection(dir)
    indexRef.current = normalized
    setIndex(normalized)
    window.history.replaceState(null, '', `#${normalized + 1}`)
  }, [])

  const next = useCallback(() => go(indexRef.current + 1, 'next'), [go])
  const prev = useCallback(() => go(indexRef.current - 1, 'prev'), [go])

  useEffect(() => {
    if (leaving == null) return
    const timer = window.setTimeout(() => setLeaving(null), 560)
    return () => window.clearTimeout(timer)
  }, [leaving, index])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = rtl ? 'rtl' : 'ltr'
  }, [lang, rtl])

  useEffect(() => {
    const onHash = () => {
      const target = slideFromHash()
      if (target === indexRef.current) return
      go(target, target > indexRef.current ? 'next' : 'prev')
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [go])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOverview(false)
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
  }, [next, overview, prev])

  const slideClass = (i: number) => {
    if (i === index) return 'slide active'
    if (i === leaving) return direction === 'next' ? 'slide leaving-next' : 'slide leaving-prev'
    return 'slide'
  }

  return (
    <div className="stage-shell">
      <div className="stage-fit" style={{ width: STAGE_W * scale, height: STAGE_H * scale }}>
        <div
          className="stage"
          dir={rtl ? 'rtl' : 'ltr'}
          data-dir={direction}
          data-slide={index + 1}
          style={{ transform: `scale(${scale})` }}
          onClick={(event) => {
            if (overview) return
            const target = event.target as HTMLElement
            if (target.closest('button, a, .topbar, .bottombar, .overview')) return
            next()
          }}
          onTouchStart={(event) => {
            touchX.current = event.changedTouches[0]?.clientX ?? null
          }}
          onTouchEnd={(event) => {
            if (touchX.current == null || overview) return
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
              <img className="logo-float" src={photos.logos.mda} alt="Medical Doctor Academy" />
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

          <button
            type="button"
            className="click-zone prev"
            aria-label={rtl ? 'השקף הקודם' : 'Previous slide'}
            onClick={prev}
          />
          <button
            type="button"
            className="click-zone next"
            aria-label={rtl ? 'השקף הבא' : 'Next slide'}
            onClick={next}
          />

          {!overview ? (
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
            <div className="cover-layout">
              <div className="cover-copy">
                <div className="logo-row">
                  <LogoLockup src={photos.logos.mda} alt="Medical Doctor Academy" />
                  <LogoLockup
                    src={photos.logos.debrecen}
                    alt="University of Debrecen"
                    className="logo-lockup-debrecen"
                  />
                  <LogoLockup
                    src={photos.logos.eilat}
                    alt="Eilat Medical School"
                    className="logo-lockup-eilat"
                  />
                </div>
                <h1>
                  <RichText text={t.cover.brand} />
                </h1>
                <p className="cover-conference">
                  <RichText text={t.cover.conference} />
                </p>
                <p className="cover-welcome">{t.cover.welcome}</p>
              </div>
              <div className={`cover-photos ${coverPhotos.length > 1 ? 'pair' : ''}`}>
                {coverPhotos.map((photo) => (
                  <figure
                    className={`cover-photo ${photo.kind === 'tower' ? 'cover-tower' : 'cover-classroom'}`}
                    key={photo.src}
                  >
                    <img src={photo.src} alt="" />
                  </figure>
                ))}
              </div>
            </div>
          </section>

          <section className={`${slideClass(1)} academy`}>
            <p className="kicker">{t.academy.kicker}</p>
            <h2>{t.academy.title}</h2>
            <p className="founder-line">
              <RichText text={t.academy.founder} />
            </p>
            <div className="academy-layout">
              <div className="figure-stack">
                {t.academy.figures.map((item) => (
                  <div className="figure-card" key={item.label}>
                    <strong className="ltr">{item.value}</strong>
                    <span>
                      <RichText text={item.label} />
                    </span>
                  </div>
                ))}
              </div>
              <div className="academy-photos">
                <figure className="photo-frame academy-lab">
                  <img src={photos.classroom} alt="" />
                </figure>
                <figure className="photo-frame academy-grads">
                  <img src={photos.graduatesCoats} alt="" />
                </figure>
              </div>
            </div>
          </section>

          <section className={slideClass(2)}>
            <p className="kicker">{t.stand.kicker}</p>
            <h2>{t.stand.title}</h2>
            <div className="stand-layout">
              <ol className="point-list">
                {t.stand.points.map((point, i) => (
                  <li key={point}>
                    <span className="point-num ltr">{String(i + 1).padStart(2, '0')}</span>
                    <span>
                      <RichText text={point} />
                    </span>
                  </li>
                ))}
              </ol>
              <div className="stand-photos">
                <figure className="photo-frame photo-people">
                  <img src={photos.stockholm} alt="" />
                </figure>
                <figure className="photo-frame">
                  <img src={photos.manhattan} alt="" />
                </figure>
                <figure className="photo-frame photo-people">
                  <img src={photos.graduatesLab} alt="" />
                </figure>
              </div>
            </div>
          </section>

          <section className={`${slideClass(3)} partners`}>
            <p className="kicker">{t.partners.kicker}</p>
            <h2>{t.partners.title}</h2>
            <div className="partner-grid">
              {t.partners.universities.map((university) => (
                <article className="partner-card" key={university.name}>
                  <figure className="partner-photo">
                    <img src={university.photo} alt="" />
                  </figure>
                  <p className="partner-country-label">{university.country}</p>
                  <h3>
                    <RichText text={university.name} />
                  </h3>
                </article>
              ))}
            </div>
            <p className="photo-credit">{t.partners.credit}</p>
          </section>

          <section className={slideClass(4)}>
            <p className="kicker">{t.vision.kicker}</p>
            <h2>
              <RichText text={t.vision.title} />
            </h2>
            <div className="vision-layout">
              <div className="vision-copy">
                <p className="vision-started">
                  <RichText text={t.vision.started} />
                </p>
                <ol className="point-list vision-points">
                  {t.vision.reasons.map((point, i) => (
                    <li key={point}>
                      <span className="point-num ltr">{String(i + 1).padStart(2, '0')}</span>
                      <span>
                        <RichText text={point} />
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="vision-partners">
                  <span>{t.vision.partnersLabel}</span>
                  <strong>
                    <RichText text={t.vision.partners} />
                  </strong>
                </p>
                <p className="vision-live">
                  <RichText text={t.vision.live} />
                </p>
              </div>
              <figure className="vision-hero">
                <img src={photos.faculty} alt={t.vision.faculty} />
              </figure>
            </div>
          </section>

          <section className={`${slideClass(5)} timeline-slide`}>
            <p className="kicker">
              <RichText text={t.timeline.kicker} />
            </p>
            <h2>
              <RichText text={t.timeline.title} />
            </h2>
            <div className="timeline">
              {t.timeline.items.map((item, i) => (
                <article
                  className={`time-item ${i === t.timeline.items.length - 1 ? 'is-end' : ''}`}
                  key={`${item.date}-${item.label}`}
                >
                  <span className="time-index ltr">{String(i + 1).padStart(2, '0')}</span>
                  <time>
                    <RichText text={item.date} />
                  </time>
                  <p>
                    <RichText text={item.label} />
                  </p>
                </article>
              ))}
            </div>
            <p className="awaiting-banner">
              <RichText text={t.timeline.awaiting} />
            </p>
          </section>

          <section className={slideClass(6)}>
            <p className="kicker">
              <RichText text={t.cornerstone.kicker} />
            </p>
            <h2>{t.cornerstone.title}</h2>
            <div className="photo-lead">
              <figure className="photo-frame photo-hero photo-people">
                <img src={photos.signing} alt="" />
              </figure>
              <div className="photo-side">
                <figure className="photo-frame photo-people">
                  <img src={photos.stageWide} alt="" />
                </figure>
                <figure className="photo-frame photo-people">
                  <img src={photos.signingWide} alt="" />
                </figure>
              </div>
            </div>
            <div className="chip-row">
              {t.cornerstone.points.map((point) => (
                <span className="point-chip" key={point}>
                  <RichText text={point} />
                </span>
              ))}
            </div>
          </section>

          <section className={slideClass(7)}>
            <p className="kicker">{t.why.kicker}</p>
            <h2>{t.why.title}</h2>
            <div className="why-layout">
              <div className="why-photos">
                <figure className="photo-frame why-hero">
                  <img src={photos.marina} alt="" />
                </figure>
              </div>
              <ol className="point-list">
                {t.why.points.map((point, i) => (
                  <li key={point}>
                    <span className="point-num ltr">{String(i + 1).padStart(2, '0')}</span>
                    <span>
                      <RichText text={point} />
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className={slideClass(8)}>
            <p className="kicker">{t.home.kicker}</p>
            <h2>{t.home.title}</h2>
            <div className="home-layout">
              <figure className="photo-frame photo-hero">
                <img src={photos.kiryaEntrance} alt="" />
              </figure>
              <div className="home-side">
                <figure className="photo-frame">
                  <img src={photos.kirya} alt="" />
                </figure>
                <ol className="point-list compact">
                  {t.home.points.map((point, i) => (
                    <li key={point}>
                      <span className="point-num ltr">{String(i + 1).padStart(2, '0')}</span>
                      <span>
                        <RichText text={point} />
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          <section className={`${slideClass(9)} closing`}>
            <div className="closing-layout">
              <div className="closing-copy">
                <div className="logo-row">
                  <LogoLockup src={photos.logos.mda} alt="Medical Doctor Academy" />
                  <LogoLockup
                    src={photos.logos.debrecen}
                    alt="University of Debrecen"
                    className="logo-lockup-debrecen"
                  />
                  <LogoLockup
                    src={photos.logos.eilat}
                    alt="Eilat Medical School"
                    className="logo-lockup-eilat"
                  />
                </div>
                <p className="kicker">{t.closing.kicker}</p>
                <h2>{t.closing.title}</h2>
                <ul className="closing-points">
                  {t.closing.points.map((point) => (
                    <li key={point}>
                      <RichText text={point} />
                    </li>
                  ))}
                </ul>
                <p className="closing-thanks">{t.closing.thanks}</p>
              </div>
              <figure className="closing-photo photo-people">
                <img src={photos.studentsClosing} alt="" />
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
              <div className="nav-actions overview-head">
                <h2>{t.overview}</h2>
                <button type="button" className="chip" onClick={() => setOverview(false)}>
                  {t.close}
                </button>
              </div>
              <div className="overview-grid">
                {t.slides.map((title, i) => (
                  <button
                    type="button"
                    className="overview-card"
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
        </div>
      </div>
    </div>
  )
}
