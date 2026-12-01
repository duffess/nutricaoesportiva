import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, calmo } from '../lib/movimento.js';
import { CONFIG, linkWa } from '../config.js';
import { Icone } from './Icones.jsx';
import Cabeca from './Cabeca.jsx';

export default function Planos() {
  const raiz = useRef(null);
  const [formato, setFormato] = useState('presencial');
  const opcoes = [['presencial', 'Presencial', 'pin'], ['online', 'Online', 'tela']];

  useGSAP(() => {
    if (calmo) return;
    const q = gsap.utils.selector(raiz);
    ScrollTrigger.batch(q('.plano'), {
      start: 'top 88%', once: true,
      onEnter: (els) => {
        gsap.from(els, { y: 90, rotate: (i) => [-3, 0, 3][i % 3], autoAlpha: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' });
        // a barra de distância de cada plano corre até onde ele vai
        gsap.from(els.map((e) => e.querySelector('.plano__trecho i')), { scaleX: 0, transformOrigin: 'left', duration: 1.2, stagger: 0.15, delay: 0.3, ease: 'power2.inOut' });
      },
    });
  }, { scope: raiz });

  useGSAP(() => {
    if (calmo) return;
    gsap.fromTo(raiz.current.querySelectorAll('.plano__itens li'), { x: -14, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.4, stagger: 0.03, ease: 'power2.out' });
  }, { dependencies: [formato], scope: raiz, revertOnUpdate: false });

  const tecla = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const novo = formato === 'presencial' ? 'online' : 'presencial';
    setFormato(novo);
    e.currentTarget.querySelector(`[data-op="${novo}"]`)?.focus();
  };

  return (
    <section className="secao planos" id="planos" aria-labelledby="planos-titulo" ref={raiz}>
      <Cabeca raia="5" rotulo="Planos" id="planos-titulo" titulo="Escolha a distância" destaque="da sua prova."
        intro="Todos os planos começam com a mesma consulta completa. O que muda é por quanto tempo a gente caminha junto." />
      <div className="formato" role="radiogroup" aria-label="Formato do atendimento" data-ativo={formato} onKeyDown={tecla}>
        {opcoes.map(([id, nome, ic]) => (
          <button key={id} type="button" role="radio" data-op={id} aria-checked={formato === id} tabIndex={formato === id ? 0 : -1} onClick={() => setFormato(id)}>
            <Icone id={ic} />{nome}
          </button>
        ))}
        <i className="formato__marca" aria-hidden="true" />
      </div>
      <div className="grade-planos">
        {CONFIG.planos.map((p) => {
          const msg = `Olá, ${CONFIG.nome}! Tenho interesse no plano ${p.nome} (${p.distancia.toLowerCase()}), atendimento ${formato}. Pode me passar valores e horários?`;
          return (
            <article className={`plano${p.destaque ? ' plano--destaque' : ''}`} key={p.nome}>
              {p.destaque && <span className="plano__selo">Mais escolhido</span>}
              <p className="plano__dist">{p.distancia}, {formato}</p>
              <h3 className="plano__nome">{p.nome}</h3>
              <span className="plano__trecho" aria-hidden="true"><i style={{ width: `${p.trecho * 100}%` }} /></span>
              <p className="plano__resumo">{p.resumo}</p>
              <ul className="plano__itens">
                {p.itens[formato].map((t) => <li key={t}><Icone id="check" /><span>{t}</span></li>)}
              </ul>
              <a className="btn btn--brasa" href={linkWa(msg)} target="_blank" rel="noopener"><Icone id="wa" /><span>Quero o plano {p.nome}</span></a>
            </article>
          );
        })}
      </div>
      <p className="planos__nota">Valores e formas de pagamento são informados pelo WhatsApp. Atendimento particular, com recibo para pedido de reembolso no seu plano de saúde.</p>
    </section>
  );
}
