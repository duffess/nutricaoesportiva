import { useRef } from 'react';
import { gsap, useGSAP, calmo } from '../lib/movimento.js';
import { CONFIG } from '../config.js';
import Cabeca from './Cabeca.jsx';

export default function Sobre() {
  const raiz = useRef(null);
  useGSAP(() => {
    if (calmo) return;
    const q = gsap.utils.selector(raiz);
    gsap.fromTo(q('.sobre__foto'), { clipPath: 'inset(0% 0% 100% 0% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: raiz.current, start: 'top 72%', once: true } });
    gsap.fromTo(q('.sobre__foto img'), { scale: 1.35 }, { scale: 1, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: raiz.current, start: 'top 72%', once: true } });
    gsap.from(q('.sobre__lead, .sobre__texto > p:not(.rotulo)'), { y: 26, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: q('.sobre__lead'), start: 'top 88%', once: true } });
    gsap.from(q('.ficha div'), { autoAlpha: 0, y: 14, duration: 0.6, stagger: 0.08, ease: 'power2.out', scrollTrigger: { trigger: q('.ficha'), start: 'top 90%', once: true } });
  }, { scope: raiz });

  const [nome, ...sobrenome] = CONFIG.nomeCompleto.split(' ');
  return (
    <section className="secao sobre" id="sobre" aria-labelledby="sobre-titulo" ref={raiz}>
      <figure className="sobre__foto">
        {/* TROCAR: foto real do Caio (WebP até 250 KB). A pista é provisória. */}
        <img src="img/pista.webp" width="1400" height="935" alt="Pista de atletismo azul com raias numeradas" loading="lazy" />
        <figcaption className="sobre__selo"><b>{CONFIG.ficha[0][1].split('·')[1]?.trim() || 'CRN'}</b><span>Volta Redonda, RJ</span></figcaption>
      </figure>
      <div className="sobre__texto">
        <Cabeca raia="7" rotulo="Quem atende" id="sobre-titulo" titulo={nome} destaque={`${sobrenome.join(' ')}.`} />
        <p className="sobre__lead">Nutricionista esportivo em Volta Redonda, atendendo de forma presencial e online.</p>
        <p>Atendo atletas amadores e quem treina sério sem viver do esporte: gente que acorda cedo para o longão, encaixa a academia no almoço e quer chegar bem na prova do fim do ano. O meu trabalho é traduzir ciência em comida de verdade, do jeito que cabe na sua semana.</p>
        <dl className="ficha">
          {CONFIG.ficha.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
