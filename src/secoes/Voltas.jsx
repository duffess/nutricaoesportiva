import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, calmo } from '../lib/movimento.js';
import { CONFIG } from '../config.js';
import Cabeca from './Cabeca.jsx';

// Pista oval (viewBox 400x240). Começa no meio da reta de baixo e corre no sentido anti-horário.
const PISTA = 'M200 210 H310 A90 90 0 0 0 310 30 H90 A90 90 0 0 0 90 210 Z';

/**
 * Como funciona: no computador a seção fica presa e um ponto dá a volta na pista;
 * cada quarto de volta acende um passo. No celular, os passos entram um a um.
 */
export default function Voltas() {
  const raiz = useRef(null);
  const [ativa, setAtiva] = useState(0);
  const ativaRef = useRef(0);

  useGSAP(() => {
    if (calmo) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 961px) and (min-height: 640px)', () => {
      const traco = raiz.current.querySelector('[data-traco]');
      const L = traco.getTotalLength();
      gsap.set(traco, { strokeDasharray: L, strokeDashoffset: L });
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: raiz.current, start: 'top top', end: () => `+=${window.innerHeight * 2.2}`, pin: true, scrub: 0.8, anticipatePin: 1,
          onUpdate: (st) => {
            const i = Math.min(3, Math.floor(st.progress * 4));
            if (i !== ativaRef.current) { ativaRef.current = i; setAtiva(i); }
          },
        },
      });
      tl.to('[data-corredor]', { motionPath: { path: traco, align: traco, alignOrigin: [0.5, 0.5] }, duration: 1 }, 0)
        .to(traco, { strokeDashoffset: 0, duration: 1 }, 0);
      return () => setAtiva(0);
    });
    mm.add('(max-width: 960px), (max-height: 639px)', () => {
      gsap.from(raiz.current.querySelector('[data-volta-progresso]'), { scaleX: 0, transformOrigin: 'left', ease: 'none', scrollTrigger: { trigger: raiz.current.querySelector('.voltas__lista'), start: 'top 75%', end: 'bottom 60%', scrub: true } });
      ScrollTrigger.batch(raiz.current.querySelectorAll('.volta'), {
        start: 'top 88%', once: true,
        onEnter: (els) => gsap.from(els, { x: -40, autoAlpha: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' }),
      });
    });
  }, { scope: raiz });

  return (
    <section className="secao voltas" id="como" aria-labelledby="como-titulo" ref={raiz}>
      <div className="voltas__grade">
        <div>
          <Cabeca raia="3" rotulo="Como funciona" id="como-titulo" titulo="Quatro voltas" destaque="na pista." />
          <figure className="voltas__pista" aria-hidden="true">
            <svg viewBox="0 0 400 240">
              <path d={PISTA} className="pista__fundo" />
              <path d="M200 225 H310 A105 105 0 0 0 310 15 H90 A105 105 0 0 0 90 225 Z" className="pista__borda" />
              <path d="M200 195 H310 A75 75 0 0 0 310 45 H90 A75 75 0 0 0 90 195 Z" className="pista__borda" />
              <path d={PISTA} className="pista__traco" data-traco />
              <line x1="200" y1="190" x2="200" y2="230" className="pista__chegada" />
              <circle r="9" className="pista__corredor" data-corredor cx="0" cy="0" transform={calmo ? 'translate(200 210)' : undefined} />
            </svg>
            <figcaption><span>Volta</span> <b data-volta-num>{ativa + 1}</b><span>/4</span></figcaption>
          </figure>
        </div>
        <div>
          <div className="voltas__linha" aria-hidden="true"><i data-volta-progresso /></div>
          <ol className="voltas__lista">
            {CONFIG.voltas.map((v, i) => (
              <li className={`volta${i === ativa ? ' ativa' : ''}${i < ativa ? ' feita' : ''}`} key={v.titulo}>
                <span className="volta__num">Volta {String(i + 1).padStart(2, '0')}</span>
                <h3>{v.titulo}</h3>
                <p>{v.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
