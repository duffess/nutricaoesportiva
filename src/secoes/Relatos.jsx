import { useRef } from 'react';
import { gsap, Draggable, useGSAP, calmo } from '../lib/movimento.js';
import { CONFIG } from '../config.js';
import { Icone } from './Icones.jsx';
import Cabeca from './Cabeca.jsx';

/** Relatos: arraste com o mouse ou o dedo (com inércia), ou use as setas. */
export default function Relatos() {
  const raiz = useRef(null);
  const trilho = useRef(null);
  const arrasto = useRef(null);

  useGSAP(() => {
    const q = gsap.utils.selector(raiz);
    const limites = () => ({ minX: Math.min(0, raiz.current.querySelector('.relatos__janela').clientWidth - trilho.current.scrollWidth), maxX: 0 });
    [arrasto.current] = Draggable.create(trilho.current, {
      type: 'x', bounds: limites(), inertia: !calmo, edgeResistance: 0.85, dragClickables: true, zIndexBoost: false,
      onPress() { this.applyBounds(limites()); },
    });
    const ajusta = () => arrasto.current?.applyBounds(limites());
    window.addEventListener('resize', ajusta);
    if (!calmo) {
      gsap.fromTo(q('.relatos__fundo'), { scale: 1.25, yPercent: -8 }, { scale: 1, yPercent: 8, ease: 'none', scrollTrigger: { trigger: raiz.current, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.from(q('.relato'), { x: 160, autoAlpha: 0, rotate: 2, duration: 1, stagger: 0.09, ease: 'power3.out', scrollTrigger: { trigger: trilho.current, start: 'top 85%', once: true } });
    }
    return () => window.removeEventListener('resize', ajusta);
  }, { scope: raiz });

  const anda = (dir) => {
    const d = arrasto.current;
    if (!d) return;
    const card = trilho.current.querySelector('.relato');
    const passo = card ? card.getBoundingClientRect().width + 16 : 320;
    d.applyBounds({ minX: Math.min(0, raiz.current.querySelector('.relatos__janela').clientWidth - trilho.current.scrollWidth), maxX: 0 });
    const x = gsap.utils.clamp(d.minX, 0, gsap.getProperty(trilho.current, 'x') - dir * passo);
    gsap.to(trilho.current, { x, duration: calmo ? 0 : 0.7, ease: 'power3.out', onUpdate: () => d.update() });
  };

  return (
    <section className="relatos" id="relatos" aria-labelledby="relatos-titulo" ref={raiz}>
      <img className="relatos__fundo" src="img/pista.webp" width="1400" height="935" alt="" loading="lazy" />
      <div className="relatos__in">
        <div className="relatos__cabeca">
          <Cabeca claro raia="6" rotulo="Relatos" id="relatos-titulo" titulo="Quem já passou" destaque="pela consulta." />
          <div className="relatos__nav">
            <button type="button" className="redondo" onClick={() => anda(-1)} aria-label="Relato anterior"><Icone id="seta" style={{ transform: 'rotate(180deg)' }} /></button>
            <button type="button" className="redondo" onClick={() => anda(1)} aria-label="Próximo relato"><Icone id="seta" /></button>
          </div>
        </div>
        <div className="relatos__janela">
          <ul className="relatos__trilho" ref={trilho} aria-label="Relatos de pacientes. Arraste para o lado ou use as setas.">
            {CONFIG.relatos.map((r) => (
              <li className="relato" key={r.nome}>
                <span className="relato__tag">{r.tag}</span>
                <blockquote>“{r.texto}”</blockquote>
                <p className="relato__nome">{r.nome}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="relatos__aviso">Relatos ilustrativos deste modelo: no site publicado entram só relatos reais, com autorização por escrito. Cada corpo responde de um jeito, sem promessa de resultado.</p>
      </div>
    </section>
  );
}
