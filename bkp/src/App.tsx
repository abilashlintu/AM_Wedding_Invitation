import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, Heart, Instagram, MapPin, Music2, Play, Send, Sparkles, X } from 'lucide-react'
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
    <motion.div className="hero-copy" initial={{ opacity: 1 }} animate={{ opacity: 1 }}><motion.span className="eyebrow" initial={{ opacity: 0, y: -40, letterSpacing: '.5em' }} animate={{ opacity: 1, y: 0, letterSpacing: '.22em' }} transition={{ delay: .35, duration: .8 }}>You are invited</motion.span><h1><motion.span className="hero-name" initial={{ opacity: 0, y: -120, rotate: -3 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: .55, duration: .9, ease: [0.22, 1, 0.36, 1] }}>Abilash</motion.span><motion.span className="hero-weds" initial={{ opacity: 0, y: -70, scale: .8 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: .78, duration: .75, ease: [0.22, 1, 0.36, 1] }}>weds</motion.span><motion.span className="hero-name" initial={{ opacity: 0, y: -120, rotate: 3 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: .98, duration: .9, ease: [0.22, 1, 0.36, 1] }}>Mayuri</motion.span></h1><motion.p initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: .7 }}>29 January 2027</motion.p></motion.div>
    <a className="scroll-cue" href="#invitation"><span>Scroll to explore</span><ArrowDown size={15} /></a>
  </section>
}

function Invitation() {
  const [opened, setOpened] = useState(false)
  return <section className="invitation section" id="invitation"><div className="paper-panel">
    <motion.img className="ganesh" src="/assets/ganesha.svg" alt="Ganesha motif" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} />
    <p className="eyebrow">{weddingData.family}</p><h2>With joy in our hearts</h2><p className="intro">We invite you to share in the beginning of our forever.</p>
    <div className="names"><span>Abilash</span><b>&amp;</b><span>Mayuri</span></div>
    <button className="gold-button" onClick={() => setOpened(!opened)} aria-expanded={opened}>{opened ? 'Our hearts are open' : 'Open this invitation'} <Heart size={15} fill="currentColor" /></button>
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
  </div><div className="venue-line"><MapPin size={16} /> Royal Iconic · Odisha</div></section>
}

function Couple() {
  const photos = ['/assets/abilash_img_fixed.jpg', '/assets/mayuri_img.jpeg', '/assets/couple-1.svg', '/assets/couple-2.svg'];
  const [active, setActive] = useState(0)
  return <section className="couple section"><SectionHeading eyebrow="Two hearts, one story" title="The bride & groom" /><div className="couple-layout">
    <div className="couple-photo"><img src={photos[active]} alt={active === 0 ? 'Abilash' : active === 1 ? 'Mayuri' : 'Abilash and Mayuri'} loading="lazy" /><button aria-label="Previous photo" onClick={() => setActive((active - 1 + photos.length) % photos.length)}><ChevronLeft size={18} /></button><button aria-label="Next photo" onClick={() => setActive((active + 1) % photos.length)}><ChevronRight size={18} /></button><div className="dots">{photos.map((_, i) => <button key={i} className={i === active ? 'active' : ''} onClick={() => setActive(i)} aria-label={`Photo ${i + 1}`} />)}</div></div>
    <div className="story-copy"><span className="eyebrow">A little bit of magic</span><p>{weddingData.story}</p><div className="story-signature">A <span>&amp;</span> M</div></div>
  </div></section>
}

function InstagramSection() { return <section className="instagram-band"><Instagram size={20} /><p>Share your moments with us</p><strong>{weddingData.hashtag}</strong><a href="https://instagram.com" target="_blank" rel="noreferrer">View on Instagram <ArrowDown size={14} /></a></section> }

function Video() { return <section className="video section"><SectionHeading eyebrow="Before the big day" title="A little pre-wedding story" /><div className="video-frame"><iframe src={weddingData.videoUrl} title="Pre-wedding video" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /><div className="video-fallback"><Play size={18} fill="currentColor" /></div></div></section> }

function Countdown() {
  const getLeft = () => Math.max(0, new Date(weddingData.weddingDate).getTime() - Date.now())
  const [left, setLeft] = useState(getLeft())
  useEffect(() => { const timer = window.setInterval(() => setLeft(getLeft()), 1000); return () => window.clearInterval(timer) }, [])
  const days = Math.floor(left / 86400000), hours = Math.floor(left / 3600000) % 24, minutes = Math.floor(left / 60000) % 60, seconds = Math.floor(left / 1000) % 60
  return <section className="countdown section"><SectionHeading eyebrow="The countdown" title="Until we say I do" light /><div className="timer">{[['days', days], ['hours', hours], ['minutes', minutes], ['seconds', seconds]].map(([label, value]) => <div key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>)}</div></section>
}

function ThingsToKnow() { return <section className="things section"><SectionHeading eyebrow="For our dear guests" title="Things to know" /><div className="things-grid"><article><MapPin /><span>Venue</span><h3>{weddingData.venue}</h3><p>Full details and directions will be shared with your RSVP confirmation.</p></article><article><Send /><span>Contact</span><h3>Our families</h3><p>For any questions, reach out to the hosts. We are happy to help.</p></article><article><Music2 /><span>One small reminder</span><h3>Come as you are</h3><p>Bring your dancing shoes, your warmest blessings and your appetite.</p></article></div></section> }

function RSVP() {
  const [choice, setChoice] = useState<'yes' | 'no' | ''>(''); const [sent, setSent] = useState(false); const [name, setName] = useState(''); const [guests, setGuests] = useState('1')
  const submit = (event: React.FormEvent) => { event.preventDefault(); if (choice && name.trim()) setSent(true) }
  return <section className="rsvp section" id="rsvp"><SectionHeading eyebrow="We hope you can join us" title="Will you be there?" />{sent ? <motion.div className="success-note" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><Check size={28} /><h3>Thank you, {name}.</h3><p>Your response has been noted with love.</p></motion.div> : <form onSubmit={submit}><div className="choice-row"><button type="button" className={choice === 'yes' ? 'selected' : ''} onClick={() => setChoice('yes')}><Check /> Joyfully accept</button><button type="button" className={choice === 'no' ? 'selected' : ''} onClick={() => setChoice('no')}><X /> Regretfully decline</button></div><label>Your name<input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" required /></label><label>Number attending<select value={guests} onChange={e => setGuests(e.target.value)}>{[1, 2, 3, 4, 5].map(n => <option key={n}>{n}</option>)}</select></label><button className="dark-button" type="submit">Send RSVP <Send size={15} /></button></form>}</section>
}

function Wishes() { const [wish, setWish] = useState(''); const [wishes, setWishes] = useState<string[]>(() => JSON.parse(localStorage.getItem('wedding-wishes') || '[]')); const addWish = (e: React.FormEvent) => { e.preventDefault(); if (!wish.trim()) return; const next = [wish.trim(), ...wishes]; setWishes(next); localStorage.setItem('wedding-wishes', JSON.stringify(next)); setWish('') }; return <section className="wishes section"><SectionHeading eyebrow="Leave a little love" title="Wishes for the couple" /><form onSubmit={addWish} className="wish-form"><input value={wish} onChange={e => setWish(e.target.value)} placeholder="Write your wishes..." aria-label="Your wishes" /><button className="gold-button" aria-label="Add your wish"><Send size={16} /></button></form><div className="wish-wall">{wishes.length ? wishes.map((item, i) => <p key={`${item}-${i}`}><Heart size={13} fill="currentColor" />{item}</p>) : <p className="empty-wishes">Be the first to leave a blessing.</p>}</div></section> }

function Footer() { return <footer><div className="footer-symbol">ॐ</div><p>With love,</p><h2>Abilash <i>&amp;</i> Mayuri</h2><span>29 · 01 · 2027</span><div className="footer-rule" /><small>Made for a lifetime of togetherness</small></footer> }

export default function App() { return <main><Hero /><Invitation /><DateReveal /><Functions /><Couple /><InstagramSection /><Video /><Countdown /><ThingsToKnow /><RSVP /><Wishes /><Footer /></main> }