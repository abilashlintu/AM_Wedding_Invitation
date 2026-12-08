import { type CSSProperties, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, Heart, Instagram, MapPin, Music2, Send, Sparkles, Volume2, VolumeX, X } from 'lucide-react'
import { weddingData } from './data/weddingData'

const reveal = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: .7, ease: 'easeOut' as const } } }

function SectionHeading({ eyebrow, title, light = false }: { eyebrow: string; title: string; light?: boolean }) {
  return <motion.div className={`section-heading ${light ? 'light' : ''}`} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }}>
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2><span className="ornament">✦</span>
  </motion.div>
}

function Hero() {
  return <section className="hero" aria-label="Wedding invitation cover">
    <video className="hero-video" autoPlay muted loop playsInline preload="auto" aria-hidden="true"><source src="/assets/puri_animation.mp4" type="video/mp4" /></video>
    <a className="scroll-cue" href="#invitation"><span>Scroll to explore</span><ArrowDown size={15} /></a>
  </section>
}

function FlowerShower() { const [active, setActive] = useState(false); useEffect(() => { const onScroll = () => setActive(window.scrollY > window.innerHeight * .72); onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll) }, []); return <div className={`flower-shower ${active ? 'is-active' : ''}`} aria-hidden="true">{Array.from({ length: 42 }, (_, index) => <span key={`petal-${index}`} className="falling-flower" style={{ '--flower-x': `${(index * 47) % 103 - 2}%`, '--flower-delay': `${(index % 11) * -1.1}s`, '--flower-duration': `${8 + (index % 5)}s`, '--flower-drift': `${(index % 2 ? 1 : -1) * (18 + (index % 4) * 10)}px` } as CSSProperties} />)}{Array.from({ length: 12 }, (_, index) => <span key={`heart-${index}`} className="falling-heart" style={{ '--heart-x': `${(index * 71) % 100}%`, '--heart-delay': `${(index % 6) * -1.8}s`, '--heart-duration': `${10 + (index % 4)}s`, '--heart-drift': `${(index % 2 ? 1 : -1) * (24 + (index % 3) * 14)}px` } as CSSProperties}>♥</span>)}</div> }

function Invitation({ opened, onOpen }: { opened: boolean; onOpen: () => void }) {

  const openInvitation = () => {
    onOpen()
  }

  return <section className="invitation section" id="invitation"><div className="paper-panel">
    <motion.img className="ganesh" src="/assets/ganesha.svg" alt="Ganesha motif" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} />
    <p className="eyebrow">{weddingData.family}</p><h2>With joy in our hearts</h2><p className="intro">We invite you to share in the beginning of our forever.</p>
    <div className="names"><span>Abilash</span><b>&amp;</b><span>Mayuri</span></div>
    <button className="gold-button" onClick={openInvitation} aria-expanded={opened}>{opened ? 'Our hearts are open' : 'Open this invitation'} <Heart size={15} fill="currentColor" /></button>
    {opened && <motion.p className="opened-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>A thousand little moments led us here. We cannot wait to celebrate with you.</motion.p>}
  </div></section>
}

function DateReveal() {
  const [revealed, setRevealed] = useState(false)
  return <section className="date-reveal section"><SectionHeading eyebrow="Mark the moment" title="A date to remember" />
    <button className={`date-seal ${revealed ? 'is-revealed' : ''}`} onClick={() => setRevealed(true)} aria-label="Reveal the wedding date">
      <span>{revealed ? '29' : '??'}</span><small>{revealed ? 'JANUARY' : 'TAP TO REVEAL'}<br />{revealed ? '2027' : 'OUR DATE'}</small><Sparkles size={17} />
    </button><p className="date-caption">{revealed ? 'The day our forever begins.' : 'There is a little secret waiting inside.'}</p>
  </section>
}

function Functions() {
  return <section className="functions section"><SectionHeading eyebrow="Gather with us" title="The celebrations" light /><div className="event-grid">
    {weddingData.events.map((event, index) => <motion.article className={`event-card event-${index}`} key={event.name} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }}>
      <span className="event-number">0{index + 1}</span><span className="event-icon">{index === 2 ? 'ॐ' : index === 3 ? '✦' : '◌'}</span><h3>{event.name}</h3><p>{event.detail}</p><div className="event-meta"><CalendarDays size={14} /> {event.date}</div><div className="event-meta"><Clock3 size={14} /> {event.time}</div>
    </motion.article>)}
  </div><a className="venue-line" href="https://maps.app.goo.gl/X2tiRQGTMxwLVMgq9" target="_blank" rel="noreferrer"><MapPin size={16} /> Royal Iconic · Odisha</a></section>
}

function Couple() {
  const photos = ['/assets/BG_1.png', '/assets/BG_2.png'];
  const [active, setActive] = useState(0)
  return <section className="couple section"><SectionHeading eyebrow="Two hearts, one story" title="The bride & groom" /><div className="couple-layout">
    <div className="couple-photo"><img src={photos[active]} alt="Abilash and Mayuri" loading="lazy" /><button aria-label="Previous photo" onClick={() => setActive((active - 1 + photos.length) % photos.length)}><ChevronLeft size={18} /></button><button aria-label="Next photo" onClick={() => setActive((active + 1) % photos.length)}><ChevronRight size={18} /></button><div className="dots">{photos.map((_, i) => <button key={i} className={i === active ? 'active' : ''} onClick={() => setActive(i)} aria-label={`Photo ${i + 1}`} />)}</div></div>
    <div className="story-copy"><span className="eyebrow">A little bit of magic</span><p>{weddingData.story}</p><div className="story-signature">A <span>&amp;</span> M</div></div>
  </div></section>
}

function InstagramSection() { return <section className="instagram-band"><Instagram size={20} /><p>Share your moments with us</p><strong>{weddingData.hashtag}</strong><a href="https://instagram.com" target="_blank" rel="noreferrer">View on Instagram <ArrowDown size={14} /></a></section> }

function Video() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)

  const syncAudioToVideo = () => {
    const video = videoRef.current
    const audio = audioRef.current
    if (!video || !audio) return

    audio.currentTime = video.currentTime
    audio.volume = video.volume
    audio.muted = video.muted
  }

  const startVideoAudio = () => {
    const video = videoRef.current
    const audio = audioRef.current
    if (!video || !audio) return

    syncAudioToVideo()
    if (video.muted) {
      audio.pause()
      return
    }

    void audio.play().catch(() => undefined)
    window.dispatchEvent(new CustomEvent('wedding-video', { detail: 'play' }))
  }

  const stopVideoAudio = () => {
    const audio = audioRef.current
    if (audio) audio.pause()
    window.dispatchEvent(new CustomEvent('wedding-video', { detail: 'pause' }))
  }

  return <section className="video section">
    <SectionHeading eyebrow="Before the big day" title="A little pre-wedding story" />
    <div className="video-frame">
      <video
        ref={videoRef}
        controls
        playsInline
        preload="metadata"
        onLoadedMetadata={syncAudioToVideo}
        onCanPlay={syncAudioToVideo}
        onPlay={startVideoAudio}
        onPause={stopVideoAudio}
        onEnded={stopVideoAudio}
        onSeeked={syncAudioToVideo}
        onWaiting={() => audioRef.current?.pause()}
        onPlaying={startVideoAudio}
        onVolumeChange={(event) => {
          const audio = audioRef.current
          if (!audio) return
          audio.volume = event.currentTarget.volume
          audio.muted = event.currentTarget.muted
          if (!event.currentTarget.paused && !event.currentTarget.muted) void audio.play().catch(() => undefined)
          else audio.pause()
        }}
      >
        <source src="/assets/prewedding.webm" type="video/webm" />
        <source src="/assets/prewedding.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <audio ref={audioRef} src="/assets/prewedding.mp3" preload="metadata" />
    </div>
  </section>
}

function Countdown() {
  const getLeft = () => Math.max(0, new Date(weddingData.weddingDate).getTime() - Date.now())
  const [left, setLeft] = useState(getLeft())
  useEffect(() => { const timer = window.setInterval(() => setLeft(getLeft()), 1000); return () => window.clearInterval(timer) }, [])
  const days = Math.floor(left / 86400000), hours = Math.floor(left / 3600000) % 24, minutes = Math.floor(left / 60000) % 60, seconds = Math.floor(left / 1000) % 60
  return <section className="countdown section"><SectionHeading eyebrow="The countdown" title="Until we say I do" light /><div className="timer">{[['days', days], ['hours', hours], ['minutes', minutes], ['seconds', seconds]].map(([label, value]) => <div key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>)}</div></section>
}

function ThingsToKnow() { return <section className="things section"><SectionHeading eyebrow="For our dear guests" title="Things to know" /><div className="things-grid"><article><MapPin /><span>Reception Venue</span><h3><a href="https://maps.app.goo.gl/X2tiRQGTMxwLVMgq9" target="_blank" rel="noreferrer">{weddingData.venue}</a></h3><p className="venue-date">31 January 2027</p><p><a href="https://maps.app.goo.gl/X2tiRQGTMxwLVMgq9" target="_blank" rel="noreferrer">Get Directions</a></p></article><article><Send /><span>Contact</span><h3>Mrs. Nirupama Das</h3><p><a href="tel:+919778628945">9778628945</a></p><h3>Mr. Biswanath Mandal</h3><p><a href="tel:+919861148482">9861148482</a></p></article><article><Music2 /><span>One small reminder</span><h3>Come as you are</h3><p>Bring your dancing shoes, your warmest blessings and your appetite.</p></article></div></section> }

function RSVP() {
  const [choice, setChoice] = useState<'yes' | 'no' | ''>('')
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!choice || !name.trim()) return

    setSubmitting(true)
    setError('')

    const iframeName = 'formsubmit-rsvp'
    let iframe = document.querySelector<HTMLIFrameElement>(`iframe[name="${iframeName}"]`)
    if (!iframe) {
      iframe = document.createElement('iframe')
      iframe.name = iframeName
      iframe.style.display = 'none'
      document.body.appendChild(iframe)
    }

    const form = document.createElement('form')
    form.action = 'https://formsubmit.co/abilash.mandal108@gmail.com'
    form.method = 'POST'
    form.target = iframeName

    const fields: Record<string, string> = {
      name: name.trim(),
      response: choice === 'yes' ? 'Joyfully accept' : 'Regretfully decline',
      _subject: 'Wedding RSVP - Abilash & Mayuri',
      _template: 'table',
      _captcha: 'false',
      _next: window.location.href,
    }

    Object.entries(fields).forEach(([fieldName, value]) => {
      const input = document.createElement('input')
      input.type = 'hidden'
      input.name = fieldName
      input.value = value
      form.appendChild(input)
    })

    document.body.appendChild(form)

    iframe.onload = () => {
      form.remove()
      setSubmitting(false)
      setSent(true)
    }

    form.submit()
  }

  return <section className="rsvp section" id="rsvp">
    <SectionHeading eyebrow="We hope you can join us" title="Will you be there?" />
    {sent ? <motion.div className="success-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Check size={28} /><h3>Thank you, {name}.</h3><p>Your response has been emailed successfully.</p>
    </motion.div> : <form onSubmit={submit}>
      <div className="choice-row">
        <button type="button" className={choice === 'yes' ? 'selected' : ''} onClick={() => setChoice('yes')}><Check /> Joyfully accept</button>
        <button type="button" className={choice === 'no' ? 'selected' : ''} onClick={() => setChoice('no')}><X /> Regretfully decline</button>
      </div>
      <label>Your name<input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" required /></label>
      {error && <p className="rsvp-error" role="alert">{error}</p>}
      <button className="dark-button" type="submit" disabled={submitting}>
        {submitting ? 'Sending...' : 'Send RSVP'} <Send size={15} />
      </button>
    </form>}
  </section>
}

function Wishes() { const [wish, setWish] = useState(''); const [wishes, setWishes] = useState<string[]>(() => JSON.parse(localStorage.getItem('wedding-wishes') || '[]')); const addWish = (e: React.FormEvent) => { e.preventDefault(); if (!wish.trim()) return; const next = [wish.trim(), ...wishes]; setWishes(next); localStorage.setItem('wedding-wishes', JSON.stringify(next)); setWish('') }; return <section className="wishes section"><SectionHeading eyebrow="Leave a little love" title="Wishes for the couple" /><form onSubmit={addWish} className="wish-form"><input value={wish} onChange={e => setWish(e.target.value)} placeholder="Write your wishes..." aria-label="Your wishes" /><button className="gold-button" aria-label="Add your wish"><Send size={16} /></button></form><div className="wish-wall">{wishes.length ? wishes.map((item, i) => <p key={`${item}-${i}`}><Heart size={13} fill="currentColor" />{item}</p>) : <p className="empty-wishes">Be the first to leave a blessing.</p>}</div></section> }

function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const videoPlayingRef = useRef(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let active = true;
    let wasPlayingBeforeVideo = false;
    const syncState = () => {
      if (!active) return;
      setMuted(audio.muted);
      setPlaying(!audio.paused);
    };

    audio.muted = true;
    const startMuted = async () => {
      try {
        await audio.play();
        syncState();
        return true;
      } catch {
        syncState();
        return false;
      }
    };

    const enableAfterGesture = () => {
      void startMuted().then(started => {
        if (started) removeGestureListeners();
      });
    };

    const removeGestureListeners = () => {
      window.removeEventListener('pointerdown', enableAfterGesture);
      window.removeEventListener('keydown', enableAfterGesture);
      window.removeEventListener('touchstart', enableAfterGesture);
    };

    void startMuted().then(started => {
      if (!started) {
        window.addEventListener('pointerdown', enableAfterGesture, { once: true });
        window.addEventListener('keydown', enableAfterGesture, { once: true });
        window.addEventListener('touchstart', enableAfterGesture, { once: true });
      }
    });

    const handleVideoState = (event: Event) => {
      const customEvent = event as CustomEvent<'play' | 'pause'>;

      if (customEvent.detail === 'play') {
        videoPlayingRef.current = true;
        wasPlayingBeforeVideo = !audio.paused && !audio.muted;
        audio.pause();
        audio.muted = true;
        syncState();
      } else if (customEvent.detail === 'pause') {
        videoPlayingRef.current = false;
        if (!wasPlayingBeforeVideo) return;
        wasPlayingBeforeVideo = false;
        audio.muted = false;
        void audio.play().then(syncState).catch(() => syncState());
      }
    };

    audio.addEventListener('play', syncState);
    audio.addEventListener('pause', syncState);
    audio.addEventListener('volumechange', syncState);
    window.addEventListener('wedding-video', handleVideoState);

    return () => {
      active = false;
      removeGestureListeners();
      audio.removeEventListener('play', syncState);
      audio.removeEventListener('pause', syncState);
      audio.removeEventListener('volumechange', syncState);
      window.removeEventListener('wedding-video', handleVideoState);
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  const toggleMute = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (videoPlayingRef.current) {
      audio.pause();
      audio.muted = true;
      setMuted(true);
      setPlaying(false);
      return;
    }

    try {
      if (audio.paused) await audio.play();
      audio.muted = !audio.muted;
      setMuted(audio.muted);
      setPlaying(!audio.paused);
    } catch {
      setMuted(true);
      audio.muted = true;
      setPlaying(false);
    }
  };

  return <div className="music-player">
    <audio ref={audioRef} src="/assets/mast_magan.mp3" loop preload="auto" />
    <button
      className={playing && !muted ? 'is-playing' : ''}
      onClick={toggleMute}
      aria-label={muted ? 'Unmute wedding music' : 'Mute wedding music'}
      title={muted ? 'Unmute wedding music' : 'Mute wedding music'}
    >
      {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
      <span className="music-ring" />
    </button>
  </div>
}

function Footer() { return <footer><div className="footer-symbol">ॐ</div><p>With love,</p><h2>Abilash <i>&amp;</i> Mayuri</h2><span>29 · 01 · 2027</span><div className="footer-rule" /><small>Made for a lifetime of togetherness</small></footer> }

export default function App() {
  const [opened, setOpened] = useState(false)

  useEffect(() => {
    if (opened) return

    const clampScrollToInvitation = () => {
      const invitation = document.getElementById('invitation')
      if (!invitation) return
      const maximumScroll = Math.max(0, invitation.offsetTop + invitation.offsetHeight - window.innerHeight)
      if (window.scrollY > maximumScroll) {
        window.scrollTo({ top: maximumScroll, behavior: 'auto' })
      }
    }

    clampScrollToInvitation()
    window.addEventListener('scroll', clampScrollToInvitation, { passive: true })
    window.addEventListener('resize', clampScrollToInvitation)

    return () => {
      window.removeEventListener('scroll', clampScrollToInvitation)
      window.removeEventListener('resize', clampScrollToInvitation)
    }
  }, [opened])

  const openInvitation = () => {
    setOpened(true)
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.querySelector('.date-reveal')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    })
  }

  return <main>
    <Hero /><FlowerShower /><Invitation opened={opened} onOpen={openInvitation} />
    {opened && <><DateReveal /><Functions /><Couple /><InstagramSection /><Video /><Countdown /><ThingsToKnow /><RSVP /><Wishes /><Footer /></>}
    <MusicPlayer />
  </main>
}