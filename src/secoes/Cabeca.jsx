import { useRef } from 'react';
import { gsap, SplitText, useGSAP, calmo } from '../lib/movimento.js';

/**
 * Cabeçalho de seção: número da raia, título em duas partes e intro.
 * O título entra letra por letra, como placar virando.
 */
export default function Cabeca({ raia, rotulo, id, titulo, destaque, intro, claro, children }) {
  const raiz = useRef(null);
  useGSAP(() => {
    if (calmo) return;
    const h = raiz.current.querySelector('.titulo');
    const split = SplitText.create(h, { type: 'lines,chars', mask: 'lines', linesClass: 'tl' });
    const st = { trigger: raiz.current, start: 'top 82%', once: true };
    gsap.from(split.chars, { yPercent: 110, rotateX: -70, transformOrigin: '50% 100%', duration: 0.9, stagger: 0.018, ease: 'power4.out', scrollTrigger: st });
    gsap.from(raiz.current.querySelectorAll('.rotulo, .secao__intro'), { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: st });
    gsap.from(raiz.current.querySelector('.raia'), { scaleX: 0, transformOrigin: 'left', duration: 0.9, ease: 'expo.out', scrollTrigger: st });
    return () => split.revert();
  }, { scope: raiz });

  return (
    <div className={`secao__cabeca${claro ? ' secao__cabeca--claro' : ''}`} ref={raiz}>
      <p className="rotulo"><span className="raia"><b>{raia}</b></span>{rotulo}</p>
      <h2 id={id} className="titulo">{titulo}{' '}<br /><span>{destaque}</span></h2>
      {intro && <p className="secao__intro">{intro}</p>}
      {children}
    </div>
  );
}
