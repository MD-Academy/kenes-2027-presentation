import { useCallback, useEffect, useRef, useState } from 'react'
import { campusGallery, copy, coverPhotos, partnerLogos, photos } from './content'

const SLIDE_COUNT = 15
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

function GlobeMark() {
  return (
    <svg className="globe-mark" viewBox="0 0 420 320" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="globe-clip">
          <circle cx="168" cy="178" r="112" />
        </clipPath>
      </defs>
      <circle cx="168" cy="178" r="112" fill="#afddf2" />
      <g clipPath="url(#globe-clip)">
        <path
          fill="#c2913c"
          d="M108 96c16-10 30-6 34 8 2 10-4 18-2 26 8 4 12 14 8 24-10 6-14 16-10 28 6 4 8 14 2 22-12 2-22-8-24-20-2-10 4-16 2-26-10-4-16-14-12-26 2-12 0-24 2-36z"
        />
        <path
          fill="#1d2a5a"
          d="M176 88c18-8 38 0 44 16 4 12-2 22 6 30 12 4 18 16 14 28-8 8-8 18-2 28 8 10 6 24-4 32-14 4-28-4-32-18-2-10 4-16 0-26-12-2-20-12-18-24 2-10 0-20-4-30-4-12 0-26-4-36z"
        />
        <path fill="#c2913c" d="M214 196c14 2 22 12 18 24-8 6-20 4-26-6 0-8 2-14 8-18z" />
        <ellipse cx="168" cy="178" rx="42" ry="112" fill="none" stroke="#1d2a5a" strokeWidth="2.5" opacity="0.32" />
        <ellipse cx="168" cy="178" rx="78" ry="112" fill="none" stroke="#1d2a5a" strokeWidth="2.5" opacity="0.24" />
        <path d="M56 178h224" fill="none" stroke="#1d2a5a" strokeWidth="2.5" opacity="0.32" />
        <path d="M74 132c28 12 64 14 94 2 26-10 54-8 80 6" fill="none" stroke="#1d2a5a" strokeWidth="2.5" opacity="0.24" />
        <path d="M70 224c32-12 68-10 98 2 26 10 54 8 82-6" fill="none" stroke="#1d2a5a" strokeWidth="2.5" opacity="0.24" />
      </g>
      <circle cx="168" cy="178" r="112" fill="none" stroke="#1d2a5a" strokeWidth="7" />
      <path
        d="M86 228c36-78 112-124 196-108"
        fill="none"
        stroke="#c2913c"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <g transform="translate(292 92) rotate(-22)">
        <path
          fill="#1d2a5a"
          d="M4 18c22-3 58-3 86 2 8 1 14 5 14 9s-6 8-14 9c-28 5-64 5-86 2L-8 29c-5-2-5-9 0-11z"
        />
        <path fill="#9b0543" d="M36 18 16-8h14l28 26z" />
        <path fill="#9b0543" d="M36 40 18 66h14l26-26z" />
        <path fill="#c2913c" d="M92 20h18l10 9-10 9H92z" />
        <circle cx="16" cy="29" r="3.5" fill="#afddf2" />
      </g>
    </svg>
  )
}

function PartnerLogoRow({ className = '' }: { className?: string }) {
  return (
    <div className={`partner-logo-row ${className}`.trim()}>
      {partnerLogos.map((logo) => (
        <span className="partner-logo-cell" key={logo.src}>
          <img src={logo.src} alt={logo.alt} />
        </span>
      ))}
    </div>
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
  const [index, setIndex] = useState(slideFromHash)
  const [direction, setDirection] = useState<'next' | 'prev'>('next')
  const [leaving, setLeaving] = useState<number | null>(null)
  const touchX = useRef<number | null>(null)
  const indexRef = useRef(slideFromHash())
  const t = copy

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
    document.documentElement.lang = 'en'
    document.documentElement.dir = 'ltr'
  }, [])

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
      if (event.key === 'f' || event.key === 'F') {
        if (document.fullscreenElement) void document.exitFullscreen()
        else void document.documentElement.requestFullscreen()
        return
      }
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
  }, [next, prev])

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
          dir="ltr"
          data-dir={direction}
          data-slide={index + 1}
          style={{ transform: `scale(${scale})` }}
          onClick={(event) => {
            const target = event.target as HTMLElement
            if (target.closest('button, a, .topbar, .bottombar')) return
            next()
          }}
          onTouchStart={(event) => {
            touchX.current = event.changedTouches[0]?.clientX ?? null
          }}
          onTouchEnd={(event) => {
            if (touchX.current == null) return
            const dx = (event.changedTouches[0]?.clientX ?? touchX.current) - touchX.current
            if (Math.abs(dx) < 50) return
            if (dx < 0) next()
            else prev()
          }}
        >
          <header className="topbar">
            <div className="brand-lockup">
              <img className="logo-float" src={photos.logos.mda} alt="Medical Doctor Academy" />
            </div>
            <button
              type="button"
              className="fullscreen-toggle"
              aria-label="Fullscreen"
              title="Fullscreen"
              onClick={() => {
                if (document.fullscreenElement) void document.exitFullscreen()
                else void document.documentElement.requestFullscreen()
              }}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M8 4H4v4M16 4h4v4M8 20H4v-4M16 20h4v-4" />
              </svg>
            </button>
          </header>

          <button
            type="button"
            className="click-zone prev"
            aria-label="Previous slide"
            onClick={prev}
          />
          <button
            type="button"
            className="click-zone next"
            aria-label="Next slide"
            onClick={next}
          />

          <button
            type="button"
            className="slide-arrow prev"
            aria-label="Previous slide"
            title="Previous slide"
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
            aria-label="Next slide"
            title="Next slide"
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
                    src={photos.logos.eilatNew}
                    alt="Medical Doctor International Academy Eilat"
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
            <div className="cover-partner-band">
              <PartnerLogoRow />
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
                <figure className="photo-frame academy-students">
                  <img src={photos.studentsSlide2} alt="" />
                </figure>
              </div>
            </div>
          </section>

          <section className={`${slideClass(2)} about`}>
            <p className="kicker">{t.about.kicker}</p>
            <h2>{t.about.title}</h2>
            <ol className="point-list about-points">
              {t.about.points.map((point, i) => (
                <li key={point}>
                  <span className="point-num ltr">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <RichText text={point} />
                  </span>
                </li>
              ))}
            </ol>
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

          <section className={`${slideClass(4)} logo-slide`}>
            <h2>{t.logos.title}</h2>
            <div className="logo-grid">
              {partnerLogos.map((logo) => (
                <figure className="logo-card" key={logo.src}>
                  <img src={logo.src} alt={logo.alt} />
                </figure>
              ))}
            </div>
          </section>

          <section className={`${slideClass(5)} abroad`}>
            <p className="kicker">{t.abroad.kicker}</p>
            <h2>{t.abroad.title}</h2>
            <div className="abroad-layout">
              <div className="abroad-copy">
                <p className="abroad-lead">
                  <RichText text={t.abroad.countriesLead} />
                </p>
                <div className="chip-wrap">
                  {t.abroad.countries.map((country) => (
                    <span className="fact-chip" key={country}>
                      {country}
                    </span>
                  ))}
                  <span className="fact-chip is-more">{t.abroad.more}</span>
                </div>
                <p className="abroad-accepted">
                  <RichText text={t.abroad.accepted} />
                </p>
                <div className="abroad-globe">
                  <GlobeMark />
                </div>
              </div>
              <div className="abroad-photos">
                <figure className="photo-frame abroad-hero">
                  <img src={photos.graduatesCharles} alt="" />
                </figure>
                <figure className="photo-frame">
                  <img src={photos.graduatesKaunas} alt="" />
                </figure>
                <figure className="photo-frame">
                  <img src={photos.graduatesZagreb} alt="" />
                </figure>
              </div>
            </div>
          </section>

          <section className={`${slideClass(6)} doctors`}>
            <p className="kicker">{t.doctors.kicker}</p>
            <h2>{t.doctors.title}</h2>
            <div className="doctors-layout">
              <figure className="doctors-portrait">
                <img src={photos.graduatesLithuania} alt="" />
              </figure>
              <div className="doctors-copy">
                <div className="figure-card doctors-figure">
                  <strong className="ltr">{t.doctors.figure}</strong>
                  <span>
                    <RichText text={t.doctors.figureLabel} />
                  </span>
                </div>
                <p className="doctors-follow">
                  <RichText text={t.doctors.follow} />
                </p>
                <figure className="photo-frame doctors-group">
                  <img src={photos.studentsCertificates} alt="" />
                </figure>
              </div>
            </div>
          </section>

          <section className={`${slideClass(7)} usmle`}>
            <p className="kicker">{t.usmle.kicker}</p>
            <h2>{t.usmle.title}</h2>
            <div className="usmle-layout">
              <ol className="point-list usmle-points">
                {t.usmle.points.map((point, i) => (
                  <li key={point}>
                    <span className="point-num ltr">{String(i + 1).padStart(2, '0')}</span>
                    <span>
                      <RichText text={point} />
                    </span>
                  </li>
                ))}
              </ol>
              <figure className="photo-frame usmle-photo">
                <img src={photos.usmleStudent} alt="" />
              </figure>
            </div>
          </section>

          <section className={`${slideClass(8)} tours`}>
            <p className="kicker">{t.tours.kicker}</p>
            <h2>{t.tours.title}</h2>
            <p className="tours-lead">
              <RichText text={t.tours.lead} />
            </p>
            <p className="tours-destinations">
              <RichText text={t.tours.destinations} />
            </p>
            <div className="chip-wrap tours-points">
              {t.tours.points.map((point) => (
                <span className="fact-chip" key={point}>
                  <RichText text={point} />
                </span>
              ))}
            </div>
            <div className="tours-photos">
              <figure className="photo-frame">
                <img src={photos.tourWalking} alt="" />
              </figure>
              <figure className="photo-frame">
                <img src={photos.tourStreet} alt="" />
              </figure>
            </div>
          </section>

          <section className={`${slideClass(9)} conferences`}>
            <p className="kicker">{t.conferences.kicker}</p>
            <h2>{t.conferences.title}</h2>
            <p className="conferences-lead">
              <RichText text={t.conferences.lead} />
            </p>
            <ol className="year-strip">
              {t.conferences.years.map((year, i) => (
                <li className={i === t.conferences.years.length - 1 ? 'is-end' : ''} key={year}>
                  <span className="ltr">{year}</span>
                </li>
              ))}
            </ol>
            <div className="conference-photos">
              <figure className="photo-frame conference-small">
                <img src={photos.conference2012} alt="" />
              </figure>
              <figure className="photo-frame">
                <img src={photos.conference2020Podium} alt="" />
              </figure>
              <figure className="photo-frame">
                <img src={photos.conference2020Booth} alt="" />
              </figure>
              <figure className="photo-frame">
                <img src={photos.conference2025Podium} alt="" />
              </figure>
            </div>
          </section>

          <section className={`${slideClass(10)} vision`}>
            <p className="kicker">{t.vision.kicker}</p>
            <h2>
              <RichText text={t.vision.title} />
            </h2>
            <div className="vision-layout">
              <div className="vision-copy">
                {t.vision.facts.map((fact) => (
                  <p className="vision-fact" key={fact}>
                    <RichText text={fact} />
                  </p>
                ))}
              </div>
              <figure className="vision-hero">
                <img src={photos.faculty} alt={t.vision.faculty} />
              </figure>
            </div>
          </section>

          <section className={`${slideClass(11)} timeline-slide`}>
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
                  <time className={item.date ? undefined : 'time-open'}>
                    {item.date ? <RichText text={item.date} /> : '2006'}
                  </time>
                  <p>
                    <RichText text={item.label} />
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className={`${slideClass(12)} ceremony`}>
            <p className="kicker">
              <RichText text={t.cornerstone.kicker} />
            </p>
            <h2>{t.cornerstone.title}</h2>
            <figure className="ceremony-hero">
              <img src={photos.tapestry} alt="" />
            </figure>
          </section>

          <section className={`${slideClass(13)} eilat-campus`}>
            <h2>{t.why.title}</h2>
            <div className="eilat-layout">
              <div className="eilat-copy">
                <figure className="photo-frame eilat-marina">
                  <img src={photos.marina} alt="" />
                </figure>
                <ol className="point-list eilat-points">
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
              <div className="eilat-gallery">
                {campusGallery.map((src) => (
                  <figure className="photo-frame" key={src}>
                    <img src={src} alt="" />
                  </figure>
                ))}
              </div>
            </div>
          </section>

          <section className={`${slideClass(14)} closing`}>
            <div className="closing-stage">
              <p className="kicker">{t.closing.kicker}</p>
              <h2>{t.closing.title}</h2>
              <div className="closing-bridge">
                <article className="bridge-side">
                  <h3>{t.closing.israelTitle}</h3>
                  <ul>
                    {t.closing.israelPoints.map((point) => (
                      <li key={point}>
                        <RichText text={point} />
                      </li>
                    ))}
                  </ul>
                </article>
                <div className="bridge-link" aria-hidden="true">
                  <span className="bridge-arrow" />
                  <span className="bridge-bar" />
                  <span className="bridge-arrow is-back" />
                </div>
                <article className="bridge-side is-abroad">
                  <h3>{t.closing.abroadTitle}</h3>
                  <ul>
                    {t.closing.abroadPoints.map((point) => (
                      <li key={point}>
                        <RichText text={point} />
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
              <div className="closing-footer">
                <div className="logo-row">
                  <LogoLockup src={photos.logos.mda} alt="Medical Doctor Academy" />
                  <LogoLockup
                    src={photos.logos.eilatNew}
                    alt="Medical Doctor International Academy Eilat"
                    className="logo-lockup-eilat"
                  />
                </div>
                <p className="closing-thanks">{t.closing.thanks}</p>
              </div>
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
        </div>
      </div>
    </div>
  )
}
