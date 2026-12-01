import { useRef } from 'react';
import { gsap, SplitText, useGSAP, calmo } from '../lib/movimento.js';
import { CONFIG } from '../config.js';

export default function Rodape() {
  const raiz = useRef(null);
  useGSAP(() => {
    if (calmo) return;
    const marca = raiz.current.querySelector('.rodape__marca');
    const split = SplitText.create(marca, { type: 'chars' });
    gsap.from(split.chars, { yPercent: 100, duration: 0.9, stagger: 0.03, ease: 'power4.out', scrollTrigger: { trigger: raiz.current, start: 'top 90%', once: true } });
    gsap.fromTo(marca, { xPercent: 4 }, { xPercent: -3, ease: 'none', scrollTrigger: { trigger: raiz.current, start: 'top bottom', end: 'bottom bottom', scrub: true } });
    return () => split.revert();
  }, { scope: raiz });
  return (
    <footer className="rodape" ref={raiz}>
      <p className="rodape__marca" aria-hidden="true">{CONFIG.nomeCompleto}</p>
      <div className="rodape__linha">
        <p>{CONFIG.nomeCompleto}, nutricionista · {CONFIG.ficha[0][1].split('·')[1]?.trim()}</p>
        <p>As informações deste site são educativas e não substituem a consulta individual.</p>
        <p>&copy; {new Date().getFullYear()} · <span className="rodape__credito">prévia feita pela piq</span></p>
      </div>
    </footer>
  );
}
