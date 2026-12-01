import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, calmo } from '../lib/movimento.js';

const ESPORTES = ['Corrida de rua', 'Ciclismo', 'Natação', 'Triathlon', 'Musculação', 'Atletismo'];

/** Faixa de modalidades: corre sozinha e acelera, inverte e inclina com a rolagem. */
export default function Faixa() {
  const raiz = useRef(null);
  useGSAP(() => {
    if (calmo) return;
    const trilho = raiz.current.querySelector('[data-faixa]');
    const loop = gsap.to(trilho, { xPercent: -50, duration: 32, ease: 'none', repeat: -1 });
    const inclina = gsap.quickTo(trilho, 'skewX', { duration: 0.45, ease: 'power3.out' });
    let volta;
    ScrollTrigger.create({
      onUpdate: (st) => {
        const v = st.getVelocity();
        inclina(gsap.utils.clamp(-12, 12, -v / 160));
        const dir = v < 0 ? -1 : 1;
        gsap.to(loop, { timeScale: dir * Math.min(6, 1 + Math.abs(v) / 250), duration: 0.2, overwrite: true });
        clearTimeout(volta);
        volta = setTimeout(() => { inclina(0); gsap.to(loop, { timeScale: st.direction < 0 ? -1 : 1, duration: 0.8 }); }, 120);
      },
    });
  }, { scope: raiz });

  const fila = (k) => ESPORTES.flatMap((e) => [<span key={`${k}${e}`}>{e}</span>, <b key={`${k}${e}b`} />]);
  return (
    <div className="faixa-moldura" ref={raiz}>
      <div className="faixa" aria-hidden="true">
        <div className="faixa__trilho" data-faixa>{fila('a')}{fila('b')}</div>
      </div>
    </div>
  );
}
