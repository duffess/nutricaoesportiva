import { useRef, useState, useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, Flip, useGSAP, calmo } from '../lib/movimento.js';
import { CONFIG, linkWa } from '../config.js';
import { Icone } from './Icones.jsx';
import Cabeca from './Cabeca.jsx';

/**
 * Modalidades: no computador a seção fica presa e os cartões correm para o lado com a rolagem.
 * No celular viram uma coluna. O filtro reorganiza com Flip.
 */
export default function Modalidades() {
  const raiz = useRef(null);
  const trilho = useRef(null);
  const estadoFlip = useRef(null);
  const [filtro, setFiltro] = useState('todos');
  const visiveis = CONFIG.modalidades.filter((m) => filtro === 'todos' || m.categoria === filtro);

  const escolhe = (id) => {
    if (id === filtro) return;
    if (!calmo) estadoFlip.current = Flip.getState(trilho.current.querySelectorAll('.mod'));
    setFiltro(id);
  };

  // Depois que o React troca os cartões, anima do estado antigo para o novo.
  useLayoutEffect(() => {
    if (!estadoFlip.current) return;
    Flip.from(estadoFlip.current, {
      targets: trilho.current.querySelectorAll('.mod'),
      duration: 0.6, ease: 'power3.inOut', absolute: true, scale: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'power3.out' }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.85, duration: 0.35 }),
      onComplete: () => ScrollTrigger.refresh(),
    });
    estadoFlip.current = null;
  }, [filtro]);

  useGSAP(() => {
    if (calmo) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const pista = raiz.current.querySelector('.mod-pista');
      const distancia = () => Math.max(0, trilho.current.scrollWidth - pista.clientWidth);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pista, start: 'top 14%', end: () => `+=${distancia() + 200}`,
          pin: raiz.current.querySelector('.mod-palco'), scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
        },
      });
      tl.to(trilho.current, { x: () => -distancia(), ease: 'none' })
        .to(raiz.current.querySelector('[data-mod-progresso]'), { scaleX: 1, ease: 'none' }, 0);
      // cada foto desliza um pouco dentro do cartão enquanto ele passa
      gsap.utils.toArray('.mod__foto img', trilho.current).forEach((img) => {
        gsap.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: img, containerAnimation: tl, start: 'left right', end: 'right left', scrub: true } });
      });
    });
    mm.add('(max-width: 1023px)', () => {
      ScrollTrigger.batch(trilho.current.querySelectorAll('.mod'), {
        start: 'top 90%', once: true,
        onEnter: (els) => gsap.from(els, { y: 60, autoAlpha: 0, rotate: 1.5, duration: 0.8, stagger: 0.08, ease: 'power3.out' }),
      });
    });
    gsap.from(raiz.current.querySelectorAll('.filtro'), { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out', scrollTrigger: { trigger: raiz.current.querySelector('.filtros'), start: 'top 90%', once: true } });
  }, { scope: raiz });

  return (
    <section className="secao modalidades" id="modalidades" aria-labelledby="mod-titulo" ref={raiz}>
      <Cabeca raia="1" rotulo="Modalidades" id="mod-titulo" titulo="Cada esporte" destaque="gasta de um jeito."
        intro="Filtre pelo tipo de treino e veja onde a nutrição costuma fazer diferença na rotina de quem pratica. Cada cartão abre o WhatsApp já com a sua modalidade." />
      <div className="mod-palco">
        <div className="mod-topo">
          <div className="filtros" role="group" aria-label="Filtrar modalidades">
            {CONFIG.categorias.map((c) => {
              const n = c.id === 'todos' ? CONFIG.modalidades.length : CONFIG.modalidades.filter((m) => m.categoria === c.id).length;
              return (
                <button key={c.id} type="button" className="filtro" aria-pressed={filtro === c.id} onClick={() => escolhe(c.id)}>
                  {c.nome} <small>{n}</small>
                </button>
              );
            })}
          </div>
          <span className="mod-progresso" aria-hidden="true"><i data-mod-progresso /></span>
        </div>
        <p className="sr" aria-live="polite">{visiveis.length} modalidades exibidas</p>
        <div className="mod-pista">
          <ul className="grade-mod" ref={trilho}>
            {visiveis.map((m, i) => {
              const cat = CONFIG.categorias.find((c) => c.id === m.categoria);
              const msg = `Olá, ${CONFIG.nome}! Treino ${m.nome.toLowerCase()} e quero um acompanhamento de nutrição esportiva.`;
              return (
                <li className="mod" key={m.nome} data-flip-id={m.nome}>
                  <div className="mod__foto">
                    <img src={m.foto} width="1200" height="800" alt={m.alt} loading="lazy" />
                    <span className="mod__cat">{cat?.nome}</span>
                    <span className="mod__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="mod__corpo">
                    <h3 className="mod__nome">{m.nome}</h3>
                    <p className="mod__foco">{m.foco}</p>
                    <ul className="mod__lista">{m.pontos.map((p) => <li key={p}>{p}</li>)}</ul>
                    <a className="mod__btn" href={linkWa(msg)} target="_blank" rel="noopener"><Icone id="wa" />Falar sobre {m.nome.toLowerCase()}</a>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
