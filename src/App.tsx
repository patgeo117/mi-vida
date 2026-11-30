import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, Heart, Music2, Sparkles, X } from 'lucide-react'
import { story } from './data/story'

const fadeUp = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: .8 } } }

function App() {
  const [opened, setOpened] = useState(false)
  const [letterOpen, setLetterOpen] = useState(false)
  const [activeMemory, setActiveMemory] = useState(0)
  const [liked, setLiked] = useState(false)

  const nextMemory = () => setActiveMemory((n) => (n + 1) % story.memories.length)
  const prevMemory = () => setActiveMemory((n) => (n - 1 + story.memories.length) % story.memories.length)

  return (
    <main>
      <div className="grain" aria-hidden="true" />
      <nav className="topbar"><a className="brand" href="#inicio"><Heart size={15} fill="currentColor" /> una historia</a><span>HECHA CON AMOR</span></nav>

      <section className="hero" id="inicio">
        <div className="hero-glow" />
        <motion.div className="hero-content" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: .18 } } }}>
          <motion.p className="eyebrow" variants={fadeUp}>UN REGALO PARA ALGUIEN MUY ESPECIAL</motion.p>
          <motion.div className="hero-heart" variants={fadeUp}><Heart size={25} strokeWidth={1.2} /></motion.div>
          <motion.h1 variants={fadeUp}>Hay cosas que<br /><em>el corazón</em> no olvida.</motion.h1>
          <motion.p className="hero-copy" variants={fadeUp}>{story.openingLine}</motion.p>
          <motion.button className="primary-button" variants={fadeUp} onClick={() => setOpened(true)}>Abrir nuestro recuerdo <ArrowRight size={16} /></motion.button>
          <motion.span className="scroll-hint" variants={fadeUp}>DESLIZA PARA DESCUBRIR <ArrowDown size={13} /></motion.span>
        </motion.div>
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <span className="hero-index">01 — ∞</span>
      </section>

      <AnimatePresence>
        {opened && <motion.div className="welcome-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="welcome-card" initial={{ y: 35, scale: .96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20 }}>
            <button className="close-button" onClick={() => setOpened(false)} aria-label="Cerrar"><X size={18} /></button>
            <span className="tiny-heart"><Heart fill="currentColor" size={22} /></span>
            <p className="eyebrow">ANTES DE CONTINUAR</p>
            <h2>{story.recipient}</h2>
            <p>Preparé este pequeño rincón para guardar un pedacito de nuestra historia. Tómate tu tiempo… cada detalle está aquí por una razón.</p>
            <button className="primary-button" onClick={() => { setOpened(false); document.getElementById('comienzo')?.scrollIntoView({ behavior: 'smooth' }) }}>Quiero verlo <ArrowRight size={16} /></button>
          </motion.div>
        </motion.div>}
      </AnimatePresence>

      <section className="intro section" id="comienzo">
        <motion.div className="section-kicker" initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}><span>01</span><i /></motion.div>
        <motion.div className="intro-grid" initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
          <div><p className="eyebrow">TODO TIENE UN COMIENZO</p><h2>Y el mío favorito<br />fue <em>encontrarte.</em></h2></div>
          <div className="intro-note"><span className="quote-mark">“</span><p>{story.firstMeeting}. A veces la vida nos sorprende de las maneras más bonitas, y uno solo entiende después que estaba viviendo el inicio de algo que valía la pena.</p><span className="signature">— {story.sender}</span></div>
        </motion.div>
        <div className="photo-placeholder"><div className="photo-symbol"><Sparkles size={25} /></div><p>UN LUGAR PARA NUESTRA PRIMERA FOTO</p><span>Reemplaza este espacio con una imagen especial</span></div>
      </section>

      <section className="memories section">
        <div className="section-kicker"><span>02</span><i /></div>
        <div className="section-heading"><p className="eyebrow">PEQUEÑOS INSTANTES, GRANDES RECUERDOS</p><h2>Momentos que<br /><em>se quedan.</em></h2></div>
        <div className="memory-stage">
          <div className="memory-count">0{activeMemory + 1} <span>/ 0{story.memories.length}</span></div>
          <AnimatePresence mode="wait">
            <motion.article className="memory-card" key={activeMemory} initial={{ opacity: 0, x: 35 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -35 }} transition={{ duration: .45 }}>
              <div className="memory-image">{story.memories[activeMemory].image ? <img src={story.memories[activeMemory].image} alt={story.memories[activeMemory].title} /> : <div className="memory-placeholder"><Heart size={30} /><span>AGREGA AQUÍ UNA FOTO</span></div>}</div>
              <div className="memory-copy"><p className="eyebrow">{story.memories[activeMemory].date}</p><h3>{story.memories[activeMemory].title}</h3><p>{story.memories[activeMemory].text}</p></div>
            </motion.article>
          </AnimatePresence>
          <div className="memory-controls"><button onClick={prevMemory} aria-label="Recuerdo anterior"><ArrowLeft size={17} /></button><div className="memory-dots">{story.memories.map((_, i) => <button key={i} className={i === activeMemory ? 'active' : ''} onClick={() => setActiveMemory(i)} aria-label={`Ir al recuerdo ${i + 1}`} />)}</div><button onClick={nextMemory} aria-label="Siguiente recuerdo"><ArrowRight size={17} /></button></div>
        </div>
      </section>

      <section className="reasons section">
        <div className="section-kicker"><span>03</span><i /></div>
        <div className="reasons-layout"><div className="section-heading"><p className="eyebrow">PODRÍA HACER UNA LISTA INFINITA</p><h2>Pero hoy quiero<br /><em>recordarte cinco.</em></h2><p className="reasons-lead">No son todas las razones. Son solo algunas de las muchas cosas que hacen que seas tú.</p></div>
          <div className="reason-list">{story.reasons.map((reason, i) => <motion.div className="reason" key={reason} initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}><span>0{i + 1}</span><p>{reason}</p><Heart size={15} /></motion.div>)}</div>
        </div>
      </section>

      <section className="song section">
        <div className="section-kicker"><span>04</span><i /></div>
        <div className="song-card"><div className="vinyl-wrap"><div className="vinyl"><div className="vinyl-center"><Heart fill="currentColor" size={20} /></div></div><div className="vinyl-spark">✳</div></div><div className="song-info"><p className="eyebrow">SI NUESTRA HISTORIA TUVIERA SONIDO</p><h2>{story.songTitle}</h2><p>{story.songArtist}</p><span className="song-caption"><Music2 size={14} /> Un espacio para esa canción que nos representa</span></div></div>
      </section>

      <section className="final section">
        <div className="final-glow" /><div className="section-kicker"><span>05</span><i /></div>
        <motion.div className="final-content" initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
          <Heart className="final-heart" size={28} strokeWidth={1.1} />
          <p className="eyebrow">Y TODAVÍA QUEDA MUCHO POR ESCRIBIR</p>
          <h2>Lo más bonito<br /><em>está por venir.</em></h2>
          <p className="final-copy">Hay algo que quiero decirte, sin prisa y desde el corazón.</p>
          <button className="primary-button" onClick={() => setLetterOpen(true)}>Leer mi carta <Heart size={15} /></button>
          <button className={`like-button ${liked ? 'liked' : ''}`} onClick={() => setLiked(!liked)}><Heart size={16} fill={liked ? 'currentColor' : 'none'} /> {liked ? 'Este momento queda guardado' : 'Guardar este momento'}</button>
        </motion.div>
        <footer><span>HECHO CON ♥</span><span>{story.sender}</span><span>PARA SIEMPRE, EN ESTE INSTANTE</span></footer>
      </section>

      <AnimatePresence>
        {letterOpen && <motion.div className="letter-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLetterOpen(false)}>
          <motion.article className="letter" initial={{ y: 30, scale: .97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20 }} onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={() => setLetterOpen(false)} aria-label="Cerrar carta"><X size={18} /></button>
            <Heart size={22} fill="currentColor" /><p className="eyebrow">UNA CARTA PARA TI</p><h2>Con todo mi <em>corazón.</em></h2><p className="letter-text">{story.letter}</p><span className="signature">{story.sender} ♥</span>
          </motion.article>
        </motion.div>}
      </AnimatePresence>
    </main>
  )
}

export default App
