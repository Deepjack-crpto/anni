import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import confetti from 'canvas-confetti'
import {
  ArrowDown, ArrowLeft, ArrowRight, AudioLines, CalendarDays, Camera, Check, Heart,
  HeartHandshake, Mail, Music2, Pause, Play, X, Volume2, VolumeX,
} from 'lucide-react'
import { personalization } from './config/personalization'

const ease = [0.2, 0.65, 0.2, 1] as const

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: 0.75, delay, ease }}>
    {children}
  </motion.div>
}

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return <div className="section-heading"><p className="eyebrow"><span />{eyebrow}<span /></p><h2>{title}</h2>{note && <p className="section-note">{note}</p>}</div>
}

function FloatingHearts({ className = '' }: { className?: string }) {
  return <div className={`floating-hearts ${className}`} aria-hidden="true">{Array.from({ length: 16 }, (_, index) => <Heart key={index} className="floating-heart" style={{ '--heart-index': index } as CSSProperties} fill="currentColor" />)}</div>
}

function RosePetals() {
  return <div className="petal-field" aria-hidden="true">{Array.from({ length: 19 }, (_, index) => <i key={index} style={{ '--petal-index': index } as CSSProperties} />)}</div>
}

function getCountdown(startValue: string, now: Date) {
  const start = new Date(startValue)
  if (Number.isNaN(start.getTime()) || start <= now) return { arrived: true, parts: [0, 0, 0, 0] }
  const seconds = Math.floor((start.getTime() - now.getTime()) / 1_000)
  return {
    arrived: false,
    parts: [Math.floor(seconds / 86_400), Math.floor((seconds % 86_400) / 3_600), Math.floor((seconds % 3_600) / 60), seconds % 60],
  }
}

function personalize(text: string) {
  return text.replaceAll('{{herName}}', personalization.herName).replaceAll('{{myName}}', personalization.myName)
}

function App() {
  const [entered, setEntered] = useState(false)
  const [heartParticles, setHeartParticles] = useState(false)
  const [envelopeOpened, setEnvelopeOpened] = useState(false)
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null)
  const [visibleReasons, setVisibleReasons] = useState(6)
  const [letterOpened, setLetterOpened] = useState(false)
  const [letterLength, setLetterLength] = useState(0)
  const [questionRevealed, setQuestionRevealed] = useState(false)
  const [secretOpen, setSecretOpen] = useState(false)
  const [celebrating, setCelebrating] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [volume, setVolume] = useState(0.55)
  const [notice, setNotice] = useState('')
  const [now, setNow] = useState(() => new Date())
  const audioRef = useRef<HTMLAudioElement>(null)
  const letter = personalize(personalization.letter)
  const countdown = getCountdown(personalization.anniversaryDate, now)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1_000)
    return () => window.clearInterval(timer)
  }, [])
  useEffect(() => {
    if (!letterOpened || letterLength >= letter.length) return
    const timer = window.setInterval(() => setLetterLength((length) => Math.min(length + 3, letter.length)), 22)
    return () => window.clearInterval(timer)
  }, [letterOpened, letter.length, letterLength])
  useEffect(() => {
    if (!entered || questionRevealed) return
    const timer = window.setTimeout(() => setQuestionRevealed(true), 6_000)
    return () => window.clearTimeout(timer)
  }, [entered, questionRevealed])
  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 3_800)
    return () => window.clearTimeout(timer)
  }, [notice])
  useEffect(() => {
    if (selectedPhoto === null) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPhoto(null)
      if (event.key === 'ArrowRight') setSelectedPhoto((index) => index === null ? null : (index + 1) % personalization.photos.length)
      if (event.key === 'ArrowLeft') setSelectedPhoto((index) => index === null ? null : (index - 1 + personalization.photos.length) % personalization.photos.length)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [selectedPhoto])
  useEffect(() => { if (audioRef.current) audioRef.current.volume = volume }, [volume])

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!personalization.musicSrc || !audio) { setNotice('Add your song in src/config/personalization.ts to hear your soundtrack.'); return }
    try {
      if (audio.paused) { await audio.play(); setMusicPlaying(true) }
      else { audio.pause(); setMusicPlaying(false) }
    } catch { setNotice('Your song could not play. Check the audio file path in the personalization settings.') }
  }
  const openSurprise = () => {
    setEnvelopeOpened(true)
    setHeartParticles(true)
    if (personalization.musicSrc) void toggleMusic()
    window.setTimeout(() => {
      setEntered(true)
      window.setTimeout(() => setHeartParticles(false), 8_000)
    }, 620)
  }
  const celebrate = () => {
    setCelebrating(true)
    const heart = confetti.shapeFromText({ text: '♥', scalar: 2 })
    const end = Date.now() + 2_200
    const colors = ['#ff1744', '#8b0000', '#fff5f5', '#d9b786']
    const burst = () => {
      confetti({ particleCount: 6, angle: 60, spread: 60, origin: { x: 0, y: 0.68 }, colors, shapes: [heart], scalar: 1.4 })
      confetti({ particleCount: 6, angle: 120, spread: 60, origin: { x: 1, y: 0.68 }, colors, shapes: [heart], scalar: 1.4 })
      if (Date.now() < end) window.setTimeout(burst, 240)
    }
    burst()
    const Context = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Context) return
    const context = new Context()
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = 'sine'
    oscillator.frequency.setValueAtTime(660, context.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(990, context.currentTime + 0.35)
    gain.gain.setValueAtTime(0.12, context.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 1.15)
    oscillator.connect(gain); gain.connect(context.destination)
    oscillator.start(); oscillator.stop(context.currentTime + 1.15)
    oscillator.onended = () => void context.close()
  }
  const jumpTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return <>
    <motion.div className="reading-progress" style={{ scaleX: progress }} />
    <audio ref={audioRef} src={personalization.musicSrc || undefined} loop preload="none" onEnded={() => setMusicPlaying(false)} />
    <AnimatePresence>{entered && heartParticles && <motion.div className="heart-transition-layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 1 } }}><FloatingHearts /></motion.div>}</AnimatePresence>
    <AnimatePresence>{!entered && <motion.div className="intro-screen" style={{ backgroundImage: `url(${personalization.heroPhoto})` }} initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.035 }} transition={{ duration: 0.95, ease }}>
      <FloatingHearts /><div className="intro-grain" aria-hidden="true" />
      <motion.div className="intro-content" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}>
        <p className="intro-kicker">A little world, made for two</p><h1>Hey Manimala... <span>♥</span></h1>
        <p className="intro-copy">I have something special for you.</p>
        <motion.div className={`envelope ${envelopeOpened ? 'is-open' : ''}`} animate={{ y: [0, -8, 0], rotate: [0, -1.5, 1.5, 0] }} transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }} aria-hidden="true">
          <div className="envelope-letter"><Heart size={30} fill="currentColor" /></div><div className="envelope-body"><Mail size={50} strokeWidth={1.2} /></div><span className="envelope-seal">♥</span>
        </motion.div>
        <button className="button button-gold intro-button" onClick={openSurprise}>Open Your Surprise <Mail size={17} /></button>
        <p className="intro-footnote">Best opened with a little time and a lot of heart</p>
      </motion.div><span className="intro-index">01 <i /> 01</span>
    </motion.div>}</AnimatePresence>

    <div className={`experience ${entered ? 'is-live' : 'is-locked'}`}>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Deepak and Manimala, home"><span>DEEPAK</span><Heart className="wordmark-heart" size={13} fill="currentColor" /><span>MANIMALA</span></a>
        <nav className="main-nav" aria-label="Main navigation"><a href="#story">Our story</a><a href="#memories">Memories</a><a href="#letter">A letter</a><a href="#forever">Forever</a></nav>
        <div className="music-control"><button className={`music-button ${musicPlaying ? 'is-playing' : ''}`} onClick={() => void toggleMusic()} aria-label={musicPlaying ? 'Pause music' : 'Play music'} title={musicPlaying ? 'Pause music' : 'Play music'}>{musicPlaying ? <Pause size={15} /> : <Play size={15} />}<AudioLines className="music-bars" size={17} /></button>
          <label className="volume-control" aria-label="Music volume">{volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}<input type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Volume" /></label></div>
      </header>

      <main>
        <section id="home" className="hero" style={{ backgroundImage: `url(${personalization.heroPhoto})` }}>
          <div className="hero-shade" /><div className="hero-frame" />
          <div className="hero-content"><motion.p className="hero-eyebrow" initial={{ opacity: 0, y: 12 }} animate={entered ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.25 }}><span /> OUR LOVE, OUR STORY, OUR FOREVER <span /></motion.p>
            <motion.h1 className="couple-title" initial={{ opacity: 0, y: 28 }} animate={entered ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.38, duration: 0.9, ease }}>DEEPAK <Heart className="hero-heart" fill="currentColor" /> MANIMALA</motion.h1>
            <motion.p className="hero-subtitle" initial={{ opacity: 0 }} animate={entered ? { opacity: 1 } : {}} transition={{ delay: 0.78, duration: 0.8 }}>Some people make your life beautiful. You make my entire world beautiful.</motion.p>
            <motion.button className="button button-outline" onClick={() => jumpTo('story')} initial={{ opacity: 0, y: 12 }} animate={entered ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1, duration: 0.7 }}>Enter Our Love Story <ArrowDown size={16} /></motion.button>
          </div>
          <div className="hero-caption"><span>THE TWO OF US</span><span>ALWAYS, IN EVERY FRAME</span></div><div className="hero-date-mark"><Heart size={15} fill="currentColor" /><span>12.12.2026<br />OUR FOREVER</span></div><a href="#story" className="scroll-cue" aria-label="Scroll to our story"><span />SCROLL TO BEGIN</a>
        </section>

        <section id="story" className="story-section section-pad"><div className="story-intro"><Reveal><SectionHeading eyebrow="THE WAY WE BECAME US" title="It started with a hello." note="Some of the best things in life arrive quietly. Then, somehow, they become everything." /></Reveal>
          <Reveal delay={0.12}><div className="story-side-note"><span className="note-line" /><p>Our story, told in<br /><em>little moments.</em></p><span className="note-number">01 / 05</span></div></Reveal></div>
          <div className="timeline"><span className="timeline-spine" aria-hidden="true" />{personalization.timeline.map((item, index) => <motion.article className={`timeline-item ${index % 2 ? 'timeline-right' : 'timeline-left'}`} key={item.title} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.22 }} transition={{ duration: 0.7, delay: index * 0.04, ease }}>
            <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span><i /></div><div className="timeline-card"><figure className="timeline-image"><img src={item.photo} alt={item.imageAlt} loading="lazy" decoding="async" /><figcaption>{item.photoNote}</figcaption></figure><div className="timeline-copy"><p className="timeline-date"><CalendarDays size={13} />{item.date}</p><h3>{item.title}</h3><p>{personalize(item.message)}</p></div></div>
          </motion.article>)}</div><Reveal><p className="story-endnote"><Heart size={15} fill="currentColor" /> And somehow, the best part is still being written.</p></Reveal>
        </section>

        <section id="memories" className="memories-section section-pad"><div className="memories-topline"><span>AN ALBUM OF US</span><span>NO. 001 — {String(personalization.photos.length).padStart(2, '0')}</span></div><Reveal><SectionHeading eyebrow="PRESSED BETWEEN THE PAGES" title="Every Picture Has a Story. Every Story Has You." note="A few favourite frames from a life that keeps getting sweeter." /></Reveal>
          <div className="photo-grid">{personalization.photos.map((photo, index) => <motion.button className={`photo-card photo-card-${index + 1}`} key={`${photo.caption}-${index}`} onClick={() => setSelectedPhoto(index)} initial={{ opacity: 0, y: 22, rotate: index % 2 ? 3 : -3 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.65, delay: (index % 4) * 0.09, ease }} whileHover={{ y: -8, rotate: index % 2 ? 1 : -1, transition: { duration: 0.22 } }} aria-label={`Open photo: ${photo.caption}`}>
            <span className="photo-image-wrap"><img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" /></span><span className="photo-caption"><span>{photo.caption}</span><i>{String(index + 1).padStart(2, '0')}</i></span><span className="photo-date">{photo.date}</span></motion.button>)}</div>
          <p className="gallery-footnote"><Camera size={14} /> <code>LOVE YOU DII EN THANGOO </code>.</p>
        </section>

        <section className="reasons-section section-pad"><div className="reasons-orbit" aria-hidden="true"><span /><span /><span /></div><Reveal><SectionHeading eyebrow="A LIST WITHOUT AN END" title="Manimala, Here Are Some Reasons Why You're Special To Me." note="Six that came to mind first. The rest are just as true." /></Reveal>
          <div className="reason-grid">{personalization.reasons.slice(0, visibleReasons).map((reason, index) => { const Icon = reason.icon; return <motion.article className="reason-item" key={reason.title} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.42, delay: (index % 3) * 0.08 }}><span className="reason-icon"><Icon size={20} strokeWidth={1.45} /></span><h3>{reason.title}</h3><p>{personalize(reason.note)}</p></motion.article> })}</div>
          {visibleReasons < personalization.reasons.length ? <button className="button button-red" onClick={() => setVisibleReasons((count) => Math.min(count + 1, personalization.reasons.length))}>Discover Another Reason <Heart size={16} fill="currentColor" /></button> : <p className="all-reasons"><Heart size={14} fill="currentColor" /> And that's only the beginning.</p>}
        </section>

        <section id="letter" className="letter-section section-pad"><div className="letter-heading"><Reveal><SectionHeading eyebrow="A NOTE, JUST FOR YOU" title="Dear Manimala..." /></Reveal><p className="letter-index">A LETTER<br /><span>FROM DEEPAK</span></p></div><Reveal delay={0.12}><div className={`letter-card ${letterOpened ? 'letter-is-open' : ''}`}>
          <div className="letter-top"><span>A LETTER FROM DEEPAK TO MANIMALA</span><Heart size={17} fill="currentColor" /></div><AnimatePresence mode="wait">{!letterOpened ? <motion.div className="letter-closed" key="closed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -12 }}><div className="letter-stamp"><Heart size={28} fill="currentColor" /></div><p>There's something I've been wanting to tell you...</p><button className="button button-red" onClick={() => setLetterOpened(true)}>Open my letter <Mail size={16} /></button></motion.div> : <motion.div className="letter-opened" key="opened" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}><p className="letter-salutation">My dearest {personalization.herName},</p><p className="typed-letter">{letter.slice(0, letterLength)}{letterLength < letter.length && <span className="typing-cursor">|</span>}</p>{letterLength < letter.length ? <button className="letter-skip" onClick={() => setLetterLength(letter.length)}>Read it all <ArrowRight size={14} /></button> : <p className="letter-signoff">All my love, always,<br /><span>{personalization.myName} <span>♥</span></span></p>}</motion.div>}</AnimatePresence><span className="letter-postmark">WITH LOVE<br />ALWAYS</span>
        </div></Reveal></section>

        <section className="anniversary-section section-pad"><div className="anniversary-wash" /><Reveal><p className="eyebrow anniversary-eyebrow"><span />THE DAY THAT CHANGED EVERYTHING<span /></p><h2>{personalization.anniversaryDateLabel}<br /><em>Our Day. Our Story. Our Forever.</em></h2><p className="anniversary-subtitle">{personalization.anniversaryLabel}</p>
          <motion.div className="anniversary-heart" animate={{ scale: [1, 1.055, 1] }} transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}><Heart size={62} fill="currentColor" strokeWidth={0.8} /><span>US</span></motion.div>
          {countdown.arrived ? <p className="countdown-arrived">Today is our day, Manimala. Our story, our forever. <Heart size={15} fill="currentColor" /></p> : <><p className="duration-label">COUNTING EVERY SECOND UNTIL OUR DAY</p><div className="duration-grid" aria-label="Countdown to our special day">{countdown.parts.map((value, index) => <div className="duration-unit" key={index}><strong>{String(value).padStart(2, '0')}</strong><span>{['DAYS', 'HOURS', 'MINUTES', 'SECONDS'][index]}</span></div>)}</div></>}
          <p className="anniversary-date"><CalendarDays size={14} /> 12.12.2026</p>
        </Reveal></section>

        <section className={`secret-section section-pad ${secretOpen ? 'secret-is-open' : ''}`}>
          <Reveal><p className="eyebrow"><span />A LITTLE SOMETHING, JUST FOR YOU<span /></p><h2>There's one more thing<br /><em>I want you to see...</em></h2>
            <button className="gift-box-button" onClick={() => setSecretOpen((open) => !open)} aria-expanded={secretOpen} aria-label={secretOpen ? 'Close secret love box' : 'Open secret love box'}>
              <span className="gift-glow" /><span className="gift-lid"><i /></span><span className="gift-box"><i /></span><span className="gift-bow">♥</span>
            </button>
            <AnimatePresence>{secretOpen && <motion.div className="secret-message" initial={{ opacity: 0, y: 18, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: .97 }} transition={{ duration: .6 }}><Heart size={26} fill="currentColor" /><p>{personalization.secretMessage}</p></motion.div>}</AnimatePresence>
          </Reveal>
        </section>

        <section id="forever" className="proposal-section section-pad">
          <RosePetals />
          <div className="proposal-sparkle sparkle-one">✦</div><div className="proposal-sparkle sparkle-two">✧</div><div className="proposal-sparkle sparkle-three">✦</div><Reveal>
            <div>
            <p className="eyebrow"><span />THE LAST PAGE (FOR NOW)<span /></p>
            <div className="proposal-after"><div className="proposal-heart"><Heart size={38} fill="currentColor" /></div><p className="proposal-name">Manimala...</p><p className="proposal-opening">You have made my world more beautiful than I ever imagined.</p>
              <AnimatePresence>{questionRevealed && <motion.div className="proposal-question" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}><div className="ring-illustration" aria-hidden="true"><span className="ring-stone" /><span className="ring-band" /></div><h2>{personalization.proposalHeading}</h2><div className="proposal-actions"><button className="button button-red" onClick={celebrate}>YES, ALWAYS! <Heart size={16} fill="currentColor" /></button><button className="button button-outline" onClick={celebrate}>FOREVER WITH YOU! <HeartHandshake size={17} /></button></div></motion.div>}</AnimatePresence>
            </div>
            </div>
          </Reveal>
        </section>
      </main>
      <footer className="site-footer"><span>MADE WITH EVERY BIT OF MY HEART</span><span className="footer-heart">♥</span><span>AND A LITTLE BIT OF MAGIC</span><p>Forever looks beautiful on us, {personalization.herName}.</p><a className="button button-gold" href="/mystery-question.html">Mystery Question <Heart size={15} aria-hidden="true" /></a></footer>
    </div>

    <AnimatePresence>{selectedPhoto !== null && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={(event) => { if (event.target === event.currentTarget) setSelectedPhoto(null) }}>
      <button className="lightbox-close icon-button" onClick={() => setSelectedPhoto(null)} aria-label="Close photo"><X size={21} /></button><button className="lightbox-arrow lightbox-prev icon-button" onClick={() => setSelectedPhoto((selectedPhoto - 1 + personalization.photos.length) % personalization.photos.length)} aria-label="Previous photo"><ArrowLeft size={20} /></button>
      <motion.figure className="lightbox-photo" key={personalization.photos[selectedPhoto].src} initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}><img src={personalization.photos[selectedPhoto].src} alt={personalization.photos[selectedPhoto].alt} /><figcaption>{personalization.photos[selectedPhoto].caption}<span>{personalization.photos[selectedPhoto].date}</span></figcaption></motion.figure>
      <button className="lightbox-arrow lightbox-next icon-button" onClick={() => setSelectedPhoto((selectedPhoto + 1) % personalization.photos.length)} aria-label="Next photo"><ArrowRight size={20} /></button>
    </motion.div>}</AnimatePresence>

    <AnimatePresence>{celebrating && <motion.div className="celebration-screen" role="dialog" aria-modal="true" aria-label="Our forever" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><div className="confetti-field" aria-hidden="true">{Array.from({ length: 72 }, (_, index) => <i key={index} style={{ '--confetti-index': index } as CSSProperties} />)}</div>
      <div className="firework firework-one" aria-hidden="true" /><div className="firework firework-two" aria-hidden="true" /><div className="firework firework-three" aria-hidden="true" /><button className="celebration-close icon-button" onClick={() => setCelebrating(false)} aria-label="Close celebration"><X size={21} /></button>
      <motion.div className="celebration-content" initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.2, duration: 0.8, ease }}><motion.div className="celebration-heart" animate={{ scale: [1, 1.14, 1], rotate: [0, -4, 4, 0] }} transition={{ duration: 2.4, repeat: Infinity }}><Heart size={66} fill="currentColor" /></motion.div><p className="eyebrow"><span />A FOREVER KIND OF YES<span /></p><h2>{personalization.finalMessage}</h2><p className="celebration-signoff">With all my love, {personalization.myName} <span>♥</span></p><p className="celebration-date-message">{personalization.finalDateMessage}</p><button className="button button-red" onClick={() => setCelebrating(false)}>Keep this moment <Check size={16} /></button></motion.div>
    </motion.div>}</AnimatePresence>
    <AnimatePresence>{notice && <motion.div className="notice" role="status" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}><Music2 size={15} />{notice}<button onClick={() => setNotice('')} aria-label="Dismiss message"><X size={14} /></button></motion.div>}</AnimatePresence>
  </>
}

export default App
