import { useRef, useState } from 'react';
import { gsap, useGSAP, calmo } from '../lib/movimento.js';
import { CONFIG } from '../config.js';
import { Icone } from './Icones.jsx';
import Cabeca from './Cabeca.jsx';

export default function Bio() {
  const raiz = useRef(null);
  const [parte, setParte] = useState('agua');
  const info = CONFIG.composicao.find((c) => c.id === parte);

  useGSAP(() => {
    if (calmo) return;
    const q = gsap.utils.selector(raiz);
    gsap.fromTo(q('.bio__foto'), { clipPath: 'inset(18% 18% 18% 18% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', ease: 'none', scrollTrigger: { trigger: q('.bio__foto'), start: 'top 90%', end: 'center 55%', scrub: true } });
    gsap.fromTo(q('.bio__foto img'), { yPercent: -10, scale: 1.2 }, { yPercent: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: raiz.current, start: 'top bottom', end: 'bottom top', scrub: true } });
    // as partes da barra crescem da esquerda, uma depois da outra
    gsap.from(q('.comp__parte'), { scaleX: 0, transformOrigin: 'left', duration: 0.8, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: q('.comp'), start: 'top 85%', once: true } });
    gsap.from(q('.bio__prep li'), { x: -30, autoAlpha: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: q('.bio__prep'), start: 'top 90%', once: true } });
  }, { scope: raiz });

  useGSAP(() => {
    if (calmo) return;
    gsap.fromTo(raiz.current.querySelectorAll('.comp__info > *'), { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, stagger: 0.06, ease: 'power2.out' });
  }, { dependencies: [parte], scope: raiz });

  return (
    <section className="secao bio" id="bioimpedancia" aria-labelledby="bio-titulo" ref={raiz}>
      <figure className="bio__foto">
        <img src="img/bioimpedancia.webp" width="1200" height="800" alt="Pessoa descalça sobre uma balança digital branca" loading="lazy" />
        <figcaption>Medida presencial, cerca de 10 minutos</figcaption>
      </figure>
      <div className="bio__texto">
        <Cabeca raia="4" rotulo="Bioimpedância" id="bio-titulo" titulo="O peso conta" destaque="pouco da história." />
        <p>A bioimpedância estima como o seu peso se divide. Toque em cada parte da barra para entender o que ela mostra na prática.</p>
        <div className="comp">
          <div className="comp__barra" role="group" aria-label="Partes da composição corporal">
            {CONFIG.composicao.map((c) => (
              <button key={c.id} type="button" className={`comp__parte comp__parte--${c.id}`} style={{ '--p': c.p }} aria-pressed={parte === c.id} onClick={() => setParte(c.id)}>
                <span>{c.nome}</span>
              </button>
            ))}
          </div>
          <div className="comp__info" aria-live="polite">
            <h3>{info.titulo}</h3>
            <p>{info.texto}</p>
          </div>
          <p className="painel__aviso">Proporções meramente ilustrativas.</p>
        </div>
        <ul className="bio__prep">
          {['Instruções de preparo enviadas no agendamento', 'Mesma condição em todas as medidas, para comparar', 'Incluída nos planos presenciais'].map((t) => (
            <li key={t}><Icone id="check" />{t}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
