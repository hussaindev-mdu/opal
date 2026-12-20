import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowRight, Award, ChevronDown, Clock, ShieldCheck } from 'lucide-react'
import { site } from '../data/site'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Frame sets live in public/hero/{desktop,mobile}/0001.jpg … 0096.jpg
const FRAME_COUNT = 96
const PRIORITY_FRAMES = 20
const MAX_DPR = 2

type Seq = 'desktop' | 'mobile'

const BASE = import.meta.env.BASE_URL
const framePath = (seq: Seq, i: number) => `${BASE}hero/${seq}/${String(i + 1).padStart(4, '0')}.jpg`
const posterPath = (seq: Seq) => `${BASE}hero/hero-${seq}-poster.jpg`

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])
  return matches
}

/** Slow or data-saver connections get the poster instead of 96 frames. */
function isSlowConnection() {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
  return Boolean(c?.saveData) || c?.effectiveType === '2g' || c?.effectiveType === 'slow-2g'
}

export default function ScrollHero() {
  const isMobile = useMediaQuery('(max-width: 768px)')
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [slow] = useState(isSlowConnection)
  const posterOnly = reduced || slow
  const seq: Seq = isMobile ? 'mobile' : 'desktop'

  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const framesRef = useRef<(HTMLImageElement | undefined)[]>([])
  const seqRef = useRef<Seq>(seq)
  seqRef.current = seq
  const targetRef = useRef(0)
  const [loaded, setLoaded] = useState(0)

  /** Cover-fit draw of the requested frame, falling back to the nearest loaded frame behind it. */
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    let j = index
    while (j >= 0 && !(framesRef.current[j]?.complete && framesRef.current[j]!.naturalWidth)) j--
    if (j < 0) return
    const img = framesRef.current[j]!
    const cw = canvas.width
    const ch = canvas.height
    ctx.clearRect(0, 0, cw, ch)

    if (seqRef.current === 'mobile') {
      // Mobile: fit to width and pin to the top so the whole scale stays above the text block.
      // Any strip left below the frame is filled by stretching its (dark) bottom row; the scrim covers it.
      const scale = cw / img.naturalWidth
      const h = img.naturalHeight * scale
      ctx.drawImage(img, 0, 0, cw, h)
      if (h < ch) ctx.drawImage(img, 0, img.naturalHeight - 2, img.naturalWidth, 2, 0, h - 1, cw, ch - h + 1)
      return
    }

    // Desktop: cover fit, centre-cropped.
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
    const w = img.naturalWidth * scale
    const h = img.naturalHeight * scale
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h)
  }, [])

  const resize = useCallback(() => {
    const canvas = canvasRef.current
    const stage = stageRef.current
    if (!canvas || !stage) return
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
    const w = stage.clientWidth
    const h = stage.clientHeight
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
    drawFrame(targetRef.current)
  }, [drawFrame])

  // Progressive preload: first frames in parallel, the rest in idle time with a small pool.
  useEffect(() => {
    if (posterOnly) return
    let cancelled = false
    const frames: (HTMLImageElement | undefined)[] = new Array(FRAME_COUNT)
    framesRef.current = frames
    setLoaded(0)

    const load = (i: number) =>
      new Promise<void>((resolve) => {
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => {
          if (cancelled) return resolve()
          frames[i] = img
          setLoaded((n) => n + 1)
          if (i === targetRef.current) drawFrame(i)
          resolve()
        }
        img.onerror = () => resolve()
        img.src = framePath(seq, i)
      })

    const queue = Array.from({ length: FRAME_COUNT - PRIORITY_FRAMES }, (_, k) => PRIORITY_FRAMES + k)
    const worker = async () => {
      while (!cancelled && queue.length) await load(queue.shift()!)
    }

    ;(async () => {
      await Promise.all(Array.from({ length: PRIORITY_FRAMES }, (_, i) => load(i)))
      const idle = (cb: () => void) =>
        'requestIdleCallback' in window ? window.requestIdleCallback(cb) : setTimeout(cb, 60)
      idle(() => {
        void Promise.all([worker(), worker(), worker(), worker()])
      })
    })()

    return () => {
      cancelled = true
    }
  }, [seq, posterOnly, drawFrame])

  useEffect(() => {
    if (posterOnly) return
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('orientationchange', resize)
    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('orientationchange', resize)
    }
  }, [posterOnly, seq, resize])

  // Scroll-scrubbed frames (pinned stage) and text choreography.
  useGSAP(
    () => {
      const section = sectionRef.current
      const stage = stageRef.current
      if (posterOnly || !section || !stage) return

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        pin: stage,
        pinSpacing: false,
        onUpdate: (self) => {
          const idx = Math.min(FRAME_COUNT - 1, Math.round(self.progress * (FRAME_COUNT - 1)))
          targetRef.current = idx
          drawFrame(idx)
        },
      })

      // Timeline length is 1 unit = the whole pinned scroll distance.
      // Headline is visible from load (its intro is CSS). Cue fades at the start; chips slide in 70–100%.
      gsap
        .timeline({
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: true },
        })
        .fromTo('[data-hero-cue]', { opacity: 1 }, { opacity: 0, duration: 0.04, ease: 'none' }, 0.01)
        .fromTo('[data-hero-chip]', { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.26, stagger: 0.02 }, 0.7)
    },
    { scope: sectionRef, dependencies: [posterOnly, seq, drawFrame] },
  )

  const progressPct = (loaded / FRAME_COUNT) * 100
  const loading = !posterOnly && loaded < FRAME_COUNT

  return (
    <section
      ref={sectionRef}
      aria-label="OPAL Scales introduction"
      className="on-dark relative bg-royal-900 text-white"
      style={{ height: posterOnly ? 'auto' : '250vh' }}
    >
      <div ref={stageRef} className="relative h-[100svh] min-h-[600px] w-full overflow-hidden">
        {posterOnly ? (
          <img
            src={posterPath(seq)}
            alt="OPAL platform scale with its display lit"
            className="absolute inset-x-0 top-0 h-auto w-full md:inset-0 md:h-full md:object-cover md:object-center"
            fetchPriority="high"
          />
        ) : (
          <canvas ref={canvasRef} role="img" aria-label="OPAL platform scale assembling, display lighting up" className="absolute inset-0 h-full w-full" />
        )}

        {/* Scrims: left-weighted on desktop for the text column, bottom-weighted on mobile. */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-royal-900 via-royal-900/70 to-royal-900/10 md:block" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-royal-900 from-[30%] via-royal-900/75 via-[50%] to-transparent to-[75%] md:hidden" aria-hidden="true" />
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.08]" aria-hidden="true" />

        {loading && (
          <div className="absolute inset-x-0 top-0 z-20 h-[3px] bg-white/10" aria-hidden="true">
            <div className="h-full bg-opal-red transition-[width] duration-300 ease-out" style={{ width: `${progressPct}%` }} />
          </div>
        )}

        <div className="container-x relative z-10 flex h-full flex-col justify-end pb-20 md:justify-center md:pb-0">
          <div className="max-w-xl md:max-w-[44rem]">
            <p
              className="hero-fade mb-6 inline-flex items-center gap-2 rounded-full border border-opal-yellow/40 bg-opal-yellow/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-opal-yellow"
              style={{ animationDelay: '60ms' }}
            >
              31 years in service · Salem
            </p>
            <h1 className="font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl lg:text-[5.25rem]">
              <span className="hero-line"><span style={{ animationDelay: '140ms' }}>Weighing for a</span></span>{' '}
              <span className="hero-line"><span style={{ animationDelay: '260ms' }}>Better Tomorrow</span></span>
            </h1>
            <p className="hero-fade mt-5 text-lg text-white/85 md:text-xl" style={{ animationDelay: '480ms' }}>
              Your Partner in Precision Weighing
            </p>

            <div className="hero-fade mt-7 flex gap-3" style={{ animationDelay: '600ms' }}>
              <Link to="/contact" className="btn-primary flex-1 sm:flex-none">Get a Quote</Link>
              <Link to="/products" className="btn-ghost flex-1 border-white/30 bg-transparent px-3 text-white hover:bg-white/10 sm:flex-none sm:px-5">
                Explore products <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2 md:mt-8 md:gap-2.5" aria-label="Trust markers">
              {[
                { icon: ShieldCheck, label: 'ISO 9001:2015' },
                { icon: Award, label: 'Govt. approved' },
                { icon: Clock, label: '1-year warranty' },
              ].map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  data-hero-chip
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-2.5 py-1.5 text-xs font-medium md:gap-2 md:px-3.5 md:py-2 md:text-sm text-white/90 backdrop-blur-sm"
                >
                  <Icon size={14} className="text-opal-yellow" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
            <span className="sr-only">{site.business}</span>
          </div>
        </div>

        {!posterOnly && (
          <div data-hero-cue className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70" aria-hidden="true">
            Scroll
            <ChevronDown size={18} className="scroll-cue-arrow" />
          </div>
        )}
      </div>
    </section>
  )
}
