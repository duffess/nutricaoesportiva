import { useRef } from 'react';
import { gsap, useGSAP, calmo, largadaPronta } from '../lib/movimento.js';
import { CONFIG, linkWa } from '../config.js';
import { Icone } from './Icones.jsx';

export default function Hero() {
  const raiz = useRef(null);

  useGSAP(() => {
    if (calmo) return;
    const q = gsap.utils.selector(raiz);
    // Estado inicial já escondido; a entrada toca quando a largada termina.
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } });
    tl.from(q('.hero__titulo .linha > span'), { yPercent: 115, skewY: 7, duration: 0.8, stagger: 0.06 })
      .from(q('.hero .rotulo, .hero__lead, .hero__acoes > *'), { y: 18, autoAlpha: 0, duration: 0.55, stagger: 0.05 }, 0.2)
      .from(q('.hero__quadro'), { clipPath: 'inset(100% 0% 0% 0% round 22px)', duration: 0.9, ease: 'expo.out' }, 0.05)
      .from(q('.hero__quadro img'), { scale: 1.25, duration: 1.2, ease: 'expo.out' }, '<')
      .from(q('.placar'), { yPercent: 50, autoAlpha: 0, duration: 0.6 }, 0.35)
      .from(q('.placar__num'), { textContent: 0, snap: { textContent: 1 }, duration: 0.9, ease: 'power2.out', stagger: 0.08 }, '<')
      .from(q('.hero__etiqueta'), { x: -20, autoAlpha: 0, duration: 0.45 }, 0.45);
    q('.hero__raias path').forEach((p, i) => {
      const L = p.getTotalLength();
      tl.fromTo(p, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' }, i * 0.08);
    });
    largadaPronta.then(() => tl.play());

    // Rolando: as linhas do título correm em sentidos opostos e a foto afunda.
    const rola = { trigger: raiz.current, start: 'top top', end: 'bottom top', scrub: true };
    gsap.to(q('.hero__titulo .linha:nth-child(odd)'), { xPercent: -8, ease: 'none', scrollTrigger: rola });
    gsap.to(q('.hero__titulo .linha:nth-child(even)'), { xPercent: 10, ease: 'none', scrollTrigger: rola });
    gsap.to(q('.hero__quadro img'), { yPercent: 10, scale: 1.08, ease: 'none', scrollTrigger: rola });
    gsap.to(q('.hero__raias'), { yPercent: 18, ease: 'none', scrollTrigger: rola });
  }, { scope: raiz });

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-titulo" ref={raiz}>
      <svg className="hero__raias" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-20 820 C 380 760, 760 620, 1460 180" />
        <path d="M-20 880 C 420 820, 820 680, 1460 260" />
        <path d="M-20 940 C 460 880, 880 740, 1460 340" />
        <path d="M-20 1000 C 500 940, 940 800, 1460 420" />
      </svg>
      <div className="hero__texto">
        <p className="rotulo"><span className="ponto" />Volta Redonda, RJ e online</p>
        <h1 id="hero-titulo" className="hero__titulo">
          <span className="linha"><span>Comida</span></span>
          <span className="linha"><span>com <em>plano</em></span></span>
          <span className="linha"><span>de treino.</span></span>
        </h1>
        <p className="hero__lead">Nutrição para quem corre, pedala, nada ou levanta peso. O cardápio sai da sua planilha de treino, muda junto com a temporada e cabe na sua rotina real.</p>
        <div className="hero__acoes">
          <a className="btn btn--brasa btn--grande" href={linkWa(`Olá, ${CONFIG.nome}! Quero marcar a primeira consulta de nutrição esportiva.`)} target="_blank" rel="noopener">
            <Icone id="wa" /><span>Marcar primeira consulta</span>
          </a>
          <a className="btn btn--linha btn--grande" href="#planos"><span>Ver planos</span><Icone id="seta" /></a>
        </div>
      </div>
      <div className="hero__foto">
        <figure className="hero__quadro">
          <img src="img/hero-atleta.webp" width="1100" height="1650" alt="Atleta de braços cruzados, com roupa de treino, em fundo azul" fetchpriority="high" />
          <p className="hero__etiqueta"><Icone id="tela" />Consulta online para todo o Brasil</p>
        </figure>
        <div className="placar" aria-label="Resumo do atendimento">
          {CONFIG.placar.map((p) => (
            <div className="placar__item" key={p.leg}><span className="placar__num">{p.num}</span><span className="placar__leg">{p.leg}</span></div>
          ))}
        </div>
      </div>
    </section>
  );
}
