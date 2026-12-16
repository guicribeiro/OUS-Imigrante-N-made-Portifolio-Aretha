import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const product = 'https://dillysports.vtexassets.com/arquivos/ids/'
const photos = [
  { src: `${product}238888/tenis-ous-imigrante-nomade-essencial-thumb.jpg`, alt: 'Tênis ÖUS Imigrante Nômade Essencial, vista lateral' },
  { src: `${product}238889/tenis-ous-imigrante-nomade-essencial-calcanhar.jpg`, alt: 'Tênis ÖUS Imigrante Nômade Essencial, detalhe do calcanhar' },
  { src: `${product}238890/tenis-ous-imigrante-nomade-essencial-superior.jpg`, alt: 'Tênis ÖUS Imigrante Nômade Essencial, vista superior' },
  { src: `${product}238891/tenis-ous-imigrante-nomade-essencial-solado.jpg`, alt: 'Tênis ÖUS Imigrante Nômade Essencial, detalhe do solado' },
]

function App() {
  const heroShoe = useRef<HTMLImageElement>(null)
  const [selected, setSelected] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-shoe', { y: 110, opacity: 0, rotate: -12, duration: 1.2, ease: 'power3.out', delay: .2 })
      gsap.from('.hero-copy > *', { y: 30, opacity: 0, duration: .8, stagger: .12, ease: 'power2.out', delay: .3 })
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(el, { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } })
      })
      gsap.to('.ticker-track', { xPercent: -25, ease: 'none', scrollTrigger: { trigger: '.ticker', scrub: .6, start: 'top bottom', end: 'bottom top' } })
      gsap.to('.orbit-shoe', { y: -34, rotate: 4, ease: 'none', scrollTrigger: { trigger: '.comfort', scrub: 1, start: 'top bottom', end: 'bottom top' } })
    })
    return () => ctx.revert()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="topbar">
        <a href="#inicio" className="brand" aria-label="ÖUS, início">ÖUS<span>®</span></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Navegação principal">
          <a href="#produto" onClick={closeMenu}>O modelo</a><a href="#construcao" onClick={closeMenu}>Construção</a><a href="#rua" onClick={closeMenu}>Na rua</a>
        </nav>
        <a className="top-cta" href="https://www.ous.com.br/tenis-imigrante-nomade-essencial/p" target="_blank" rel="noreferrer">Ver na ÖUS <ArrowUpRight size={16}/></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-grain" />
          <div className="hero-topline"><span>ÖUS ORIGINALS — 2026</span><span>SKATE / RUA / ESSENCIAL</span></div>
          <div className="hero-title hero-copy"><p className="eyebrow">Um clássico que segue em movimento</p><h1>IMI<span>GRANTE</span></h1></div>
          <div className="hero-image-wrap"><img ref={heroShoe} className="hero-shoe" src={photos[0].src} alt={photos[0].alt} fetchPriority="high"/><span className="hero-stamp">NÔMADE<br/>ESSENCIAL<br/><b>35—46</b></span></div>
          <div className="hero-bottom"><div className="hero-description"><span className="red-dot"/> <p>Feito para a lixa.<br/><strong>Pronto para o resto do dia.</strong></p></div><a className="scroll-link" href="#manifesto">Desce a página <ArrowDown size={15}/></a><span className="hero-index">01 — 14</span></div>
          <div className="hero-side">DESDE CURITIBA, BRASIL · 2008</div>
        </section>

        <div className="ticker" aria-hidden="true"><div className="ticker-track">SKATE SEM CERIMÔNIA <i>✳</i> PARES ÍMPARES <i>✳</i> DA RUA PRA LIXA <i>✳</i> ÖUS ORIGINALS <i>✳</i> SKATE SEM CERIMÔNIA <i>✳</i> PARES ÍMPARES <i>✳</i> DA RUA PRA LIXA <i>✳</i> ÖUS ORIGINALS <i>✳</i></div></div>

        <section className="manifesto section-pad" id="manifesto">
          <div className="section-kicker" data-reveal><span>01 / O ESPÍRITO</span><span>UMA IDEIA EM MOVIMENTO</span></div>
          <div className="manifesto-content"><p className="manifesto-label" data-reveal>Não precisa de convite.<br/>A rua já está aberta.</p><h2 data-reveal>O caminho<br/>é <em>seu.</em></h2><p className="manifesto-copy" data-reveal>Tem dia que começa na pista e termina em qualquer lugar. O Imigrante acompanha o percurso com a mesma naturalidade de quem já conhece o caminho — e ainda escolhe por onde ir.</p></div>
          <div className="manifesto-foot"><span>IMIGRANTE NÔMADE ESSENCIAL</span><ArrowDownRight/></div>
        </section>

        <section className="product-story" id="produto">
          <div className="story-photo"><img src={photos[2].src} alt={photos[2].alt} loading="lazy"/><span className="photo-note">02 — VISTA DE CIMA</span></div>
          <div className="story-copy" data-reveal><span className="section-number">02 / UM CLÁSSICO ÖUS</span><h2>Forma que<br/>fala por si.</h2><p>Silhueta marcante, detalhes pensados para acompanhar o movimento e uma identidade que não precisa levantar a voz. O Imigrante tem história no skate e espaço de sobra no cotidiano.</p><a href="#galeria" className="text-link">Explorar os detalhes <ArrowRight size={16}/></a><span className="scribble">SEM<br/>ATALHO</span></div>
        </section>

        <section className="gallery-section section-pad" id="galeria">
          <div className="section-kicker"><span>03 / DE TODO ÂNGULO</span><span>OLHA DE PERTO</span></div>
          <div className="gallery-heading"><h2>Detalhe por<br/><em>detalhe.</em></h2><p>Quatro perspectivas. A mesma vontade de sair pra rua.</p></div>
          <div className="gallery-stage"><div className="gallery-main"><img key={photos[selected].src} src={photos[selected].src} alt={photos[selected].alt} loading="lazy"/><span className="gallery-count">0{selected + 1} <i>/</i> 04</span></div><div className="gallery-rail" role="tablist" aria-label="Ângulos do tênis">{photos.map((photo, i) => <button key={photo.src} role="tab" aria-selected={selected === i} aria-label={`Ver ângulo ${i + 1}: ${photo.alt}`} onClick={() => setSelected(i)} className={selected === i ? 'thumb active' : 'thumb'}><img src={photo.src} alt="" loading="lazy"/><span>0{i + 1}</span></button>)}</div></div>
        </section>

        <section className="construction" id="construcao"><div className="construction-image"><img src={photos[3].src} alt={photos[3].alt} loading="lazy"/><span className="vertical-label">BORRACHA GRANULAR A+</span></div><div className="construction-copy" data-reveal><span className="section-number">04 / CONTATO COM O CHÃO</span><h2>Do asfalto<br/>pra <em>frente.</em></h2><p>O solado Granular A+ combina borracha natural e sintética para acompanhar o contato constante com a rua e a lixa.</p><div className="spec-line"><b>01</b><span>ADERÊNCIA EM MOVIMENTO</span><ArrowUpRight size={17}/></div><div className="spec-line"><b>02</b><span>PALMILHA RESPONSIVA</span><ArrowUpRight size={17}/></div><div className="spec-line"><b>03</b><span>FORRO ESPORTIVO</span><ArrowUpRight size={17}/></div></div></section>

        <section className="skate-break" id="rua"><div className="skate-grid"><div className="skate-copy" data-reveal><span className="section-number">05 / FEITO PRA LIXA</span><h2>Rua sem<br/><em>roteiro.</em></h2><p>A pista ensina a cair, tentar de novo e encontrar seu próprio jeito. O resto é seguir andando.</p><span className="skate-aside">MOVE DO SEU JEITO — DESDE 2008</span></div><div className="skate-art"><div className="skate-photo"><div className="photo-sky"/><div className="concrete-block block-a"/><div className="concrete-block block-b"/><div className="ground-line"/><div className="skater-shape"><i className="head"/><i className="torso"/><i className="arm arm-a"/><i className="arm arm-b"/><i className="leg leg-a"/><i className="leg leg-b"/><i className="board"/></div><span className="film-label">CURITIBA / 25°25' S</span></div><span className="sticker">RUA<br/>É RUA</span></div></div></section>

        <section className="comfort section-pad"><div className="comfort-top"><span className="section-number">06 / CONFORTO QUE ACOMPANHA</span><span>PALMILHA RESPONSIVA</span></div><div className="comfort-layout"><div className="comfort-copy" data-reveal><h2>O corre<br/>também <em>pede<br/>conforto.</em></h2><p>A palmilha Responsiva foi desenvolvida para dar suporte no uso diário e acompanhar o impacto do movimento. Um cuidado a mais para quando o caminho fica longo.</p><a href="#ficha" className="text-link">Ver ficha do produto <ArrowRight size={16}/></a></div><div className="comfort-visual"><div className="comfort-disc"/><img className="orbit-shoe" src={photos[1].src} alt={photos[1].alt} loading="lazy"/><span className="orbit-caption">RESPONSIVA<br/>ÖUS TECHNOLOGY</span><span className="orbit-cross">✳</span></div></div></section>

        <section className="brand-story"><div className="brand-big">ÖUS</div><div className="brand-bottom"><span>07 / FEITO NO BRASIL, PENSADO NA RUA</span><p>Uma marca brasileira com raízes no skate e a cabeça sempre em movimento. Desde 2008, a ÖUS transforma vivências, arte e cultura de rua em pares ímpares.</p><a href="https://www.ous.com.br/" target="_blank" rel="noreferrer" aria-label="Conheça a ÖUS">CONHEÇA A ÖUS <ArrowUpRight size={16}/></a></div></section>

        <section className="details section-pad" id="ficha"><div className="details-head"><span className="section-number">08 / FICHA DE RUA</span><h2>Sem mistério.<br/><em>Só o essencial.</em></h2></div><div className="details-table"><div><span>MODELO</span><b>Imigrante Nômade Essencial</b></div><div><span>CÓDIGO</span><b>350001_9234</b></div><div><span>SOLADO</span><b>Borracha Granular A+</b></div><div><span>PALMILHA</span><b>Responsiva</b></div><div><span>ESTRUTURA</span><b>Contraforte termoconformado</b></div><div><span>FORRO</span><b>Esportivo</b></div><div><span>NUMERAÇÃO</span><b>Consultar disponibilidade na loja</b></div></div><p className="details-note">As informações e a disponibilidade podem mudar. Consulte a página oficial para os dados atualizados do produto.</p></section>

        <section className="finale"><div className="finale-top"><span>IMIGRANTE NÔMADE ESSENCIAL</span><span>ÖUS — PARES ÍMPARES</span></div><h2>Segue o<br/><em>movimento.</em></h2><img src={photos[0].src} alt="Tênis ÖUS Imigrante Nômade Essencial" loading="lazy"/><a className="final-cta" href="https://www.ous.com.br/tenis-imigrante-nomade-essencial/p" target="_blank" rel="noreferrer">Encontrar na ÖUS <ArrowUpRight/></a><span className="finale-mark">DA RUA<br/>PRA LIXA.</span></section>
      </main>
      <footer className="footer"><a href="#inicio" className="brand">ÖUS<span>®</span></a><span>PROJETO CONCEITUAL INDEPENDENTE · 2026</span><a href="#inicio" className="back-top">VOLTAR AO TOPO ↑</a></footer>
    </>
  )
}

export default App
