import { useRef, useState, useEffect } from 'react';
import { gsap, ScrollTrigger, useGSAP, calmo } from '../lib/movimento.js';
import { CONFIG, linkWa } from '../config.js';
import { Icone } from './Icones.jsx';

const LINKS = [['#modalidades', 'Modalidades'], ['#temporada', 'Temporada'], ['#bioimpedancia', 'Bioimpedância'], ['#planos', 'Planos'], ['#relatos', 'Relatos'], ['#duvidas', 'Dúvidas']];

export function Marca() {
  return (
    <svg className="marca__simbolo" viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="9" fill="#2B45F0" />
      <path d="M7 28c8-1 17-6 26-17M7 33c9-1 19-6 26-14M7 23c7-1 14-5 20-12" stroke="#F4F5F1" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <circle cx="31" cy="12" r="3" fill="#FF5136" />
    </svg>
  );
}

export default function Topo() {
  const raiz = useRef(null);
  const botao = useRef(null);
  const [aberto, setAberto] = useState(false);
  const abertoRef = useRef(false);
  abertoRef.current = aberto;

  useEffect(() => {
    if (!aberto) return;
    raiz.current.querySelector('.nav a')?.focus();
    const esc = (e) => { if (e.key === 'Escape') { setAberto(false); botao.current?.focus(); } };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [aberto]);

  useGSAP(() => {
    // some ao descer, volta ao subir; a barrinha embaixo mostra quanto da página já foi
    ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: (st) => {
        const esconde = st.direction === 1 && st.scroll() > 420 && !abertoRef.current;
        raiz.current.classList.toggle('escondido', esconde);
      },
    });
    if (calmo) return;
    gsap.fromTo('[data-progresso]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  }, { scope: raiz });

  return (
    <header className="topo" ref={raiz}>
      <a className="marca" href="#inicio" aria-label={`${CONFIG.nomeCompleto}, nutricionista, início`}>
        <Marca />
        <span className="marca__nome">{CONFIG.nomeCompleto}<small>Nutrição esportiva</small></span>
      </a>
      <nav className={`nav${aberto ? ' aberto' : ''}`} id="menu" aria-label="Seções">
        {LINKS.map(([h, t]) => <a key={h} href={h} onClick={() => setAberto(false)}>{t}</a>)}
      </nav>
      <a className="btn btn--brasa topo__cta" href={linkWa(`Olá, ${CONFIG.nome}! Vim pelo site e quero marcar uma consulta de nutrição esportiva.`)} target="_blank" rel="noopener">
        <Icone id="wa" /><span>Marcar consulta</span>
      </a>
      <button ref={botao} className="topo__menu" type="button" aria-controls="menu" aria-expanded={aberto} onClick={() => setAberto((a) => !a)}>
        <span className="sr">{aberto ? 'Fechar menu' : 'Abrir menu'}</span><i /><i />
      </button>
      <span className="topo__progresso" aria-hidden="true"><i data-progresso /></span>
    </header>
  );
}
