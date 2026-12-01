import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, calmo } from '../lib/movimento.js';
import { CONFIG } from '../config.js';
import { Icone } from './Icones.jsx';
import Cabeca from './Cabeca.jsx';

function Pergunta({ q, r, id }) {
  const corpo = useRef(null);
  const [aberta, setAberta] = useState(false);
  const alterna = () => {
    const abre = !aberta;
    setAberta(abre);
    if (calmo) return;
    gsap.fromTo(corpo.current, { height: abre ? 0 : corpo.current.offsetHeight }, {
      height: abre ? 'auto' : 0, duration: 0.5, ease: 'power3.inOut', onComplete: () => ScrollTrigger.refresh(),
    });
    if (abre) gsap.fromTo(corpo.current.firstChild, { y: -10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, delay: 0.1 });
  };
  return (
    <div className={`pergunta${aberta ? ' aberta' : ''}`}>
      <h3>
        <button type="button" aria-expanded={aberta} aria-controls={`r-${id}`} onClick={alterna}>
          {q}<Icone id="mais" />
        </button>
      </h3>
      <div className="pergunta__corpo" id={`r-${id}`} ref={corpo} hidden={calmo ? !aberta : undefined} style={calmo ? undefined : { height: 0 }} inert={!aberta}>
        <p>{r}</p>
      </div>
    </div>
  );
}

export default function Duvidas() {
  const raiz = useRef(null);
  useGSAP(() => {
    if (calmo) return;
    gsap.from(raiz.current.querySelectorAll('.pergunta'), { y: 30, autoAlpha: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out', scrollTrigger: { trigger: raiz.current.querySelector('.faq__lista'), start: 'top 85%', once: true } });
  }, { scope: raiz });
  return (
    <section className="secao faq" id="duvidas" aria-labelledby="faq-titulo" ref={raiz}>
      <Cabeca raia="8" rotulo="Dúvidas" id="faq-titulo" titulo="Antes da" destaque="largada." />
      <div className="faq__lista">
        {CONFIG.duvidas.map(([q, r], i) => <Pergunta key={q} q={q} r={r} id={i} />)}
      </div>
    </section>
  );
}
