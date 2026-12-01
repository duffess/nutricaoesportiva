import { useRef, useState } from 'react';
import { gsap, useGSAP, calmo } from '../lib/movimento.js';
import { CONFIG, linkWa } from '../config.js';
import { Icone } from './Icones.jsx';

export default function Contato() {
  const raiz = useRef(null);
  const [nome, setNome] = useState('');
  const [mod, setMod] = useState('');
  const hoje = new Date().getDay();

  useGSAP(() => {
    if (calmo) return;
    const q = gsap.utils.selector(raiz);
    // o cartão azul abre até encostar nas bordas enquanto chega
    gsap.fromTo(raiz.current, { clipPath: 'inset(0% 7% 0% 7% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none', scrollTrigger: { trigger: raiz.current, start: 'top bottom', end: 'top 30%', scrub: true } });
    gsap.from(q('.contato__titulo > span'), { yPercent: 100, rotate: (i) => [-6, 4, -3][i], autoAlpha: 0, duration: 1, stagger: 0.12, ease: 'power4.out', scrollTrigger: { trigger: raiz.current, start: 'top 65%', once: true } });
    gsap.from(q('.contato__form > *, .contato__dados > div'), { y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.05, ease: 'power3.out', scrollTrigger: { trigger: q('.contato__form'), start: 'top 90%', once: true } });
  }, { scope: raiz });

  const envia = (e) => {
    e.preventDefault();
    const msg = `Olá, ${CONFIG.nome}! Meu nome é ${nome.trim() || '[nome]'}.${mod ? ` Treino ${mod.toLowerCase()}.` : ''} Quero marcar uma consulta de nutrição esportiva.`;
    window.open(linkWa(msg), '_blank', 'noopener');
  };

  return (
    <section className="contato" id="contato" aria-labelledby="contato-titulo" ref={raiz}>
      <div className="contato__in">
        <h2 id="contato-titulo" className="contato__titulo"><span>Bora</span><span>montar</span><span>o plano?</span></h2>
        <form className="contato__form" onSubmit={envia}>
          <label htmlFor="c-nome">Seu nome</label>
          <input id="c-nome" type="text" autoComplete="given-name" placeholder="Como posso te chamar?" required value={nome} onChange={(e) => setNome(e.target.value)} />
          <label htmlFor="c-mod">Seu esporte</label>
          <select id="c-mod" value={mod} onChange={(e) => setMod(e.target.value)}>
            <option value="">Escolha (opcional)</option>
            {CONFIG.modalidades.map((m) => <option key={m.nome}>{m.nome}</option>)}
            <option>Outro esporte</option>
          </select>
          <button className="btn btn--brasa btn--grande" type="submit"><Icone id="wa" /><span>Chamar no WhatsApp</span></button>
        </form>
        <div className="contato__dados">
          <div>
            <h3>Consultório</h3>
            <p>{CONFIG.endereco[0]}<br />{CONFIG.endereco[1]}</p>
            <a className="link" href={CONFIG.mapa} target="_blank" rel="noopener">Abrir no mapa</a>
          </div>
          <div>
            <h3>Horários</h3>
            <ul className="horarios">
              {CONFIG.horarios.map((h) => <li key={h.rotulo} className={h.dias.includes(hoje) ? 'hoje' : ''}><span>{h.rotulo}</span><span>{h.horas}</span></li>)}
            </ul>
          </div>
          <div>
            <h3>Redes</h3>
            <p><a className="link" href={CONFIG.instagram.url} target="_blank" rel="noopener">{CONFIG.instagram.usuario}</a></p>
            <p>Online para todo o Brasil</p>
          </div>
        </div>
      </div>
    </section>
  );
}
