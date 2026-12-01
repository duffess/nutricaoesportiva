import { useRef, useState, useEffect } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP, calmo } from '../lib/movimento.js';
import { rolaPara } from '../lib/rolagem.js';
import { CONFIG } from '../config.js';
import Cabeca from './Cabeca.jsx';

const BARRAS = [['carbo', 'Carboidrato'], ['prot', 'Proteína'], ['hidra', 'Hidratação'], ['recup', 'Recuperação']];
const N = CONFIG.fases.length;

/**
 * Temporada: a seção fica presa e a rolagem atravessa as 4 fases do ciclo.
 * Atrás do painel, os nomes das fases correm em letras gigantes; cada troca
 * mexe as barras com mola, mostra quanto cada uma subiu ou desceu e reescreve o texto.
 * O cursor também funciona sozinho: arrastar leva a rolagem até a fase escolhida.
 */
export default function Temporada() {
  const raiz = useRef(null);
  const gatilho = useRef(null);
  const [fase, setFase] = useState(0);
  const faseRef = useRef(0);
  const anterior = useRef(0); // fase de antes da troca, para calcular o quanto cada barra mudou
  const f = CONFIG.fases[fase];
  const antes = CONFIG.fases[anterior.current];

  useGSAP(() => {
    if (calmo) return;
    const r = raiz.current;
    const fundo = r.querySelector('[data-fundo]');
    const luz = r.querySelector('[data-cursor-luz]');
    const cria = (alvo, inicio) => ScrollTrigger.create({
      trigger: alvo, start: inicio, end: () => `+=${window.innerHeight * 2.6}`,
      pin: alvo, anticipatePin: 1,
      snap: { snapTo: (v) => Math.round(v * (N - 1)) / (N - 1), duration: { min: 0.2, max: 0.6 }, delay: 0.08, ease: 'power2.inOut' },
      onUpdate: (st) => {
        const i = Math.min(N - 1, Math.round(st.progress * (N - 1)));
        if (i !== faseRef.current) { faseRef.current = i; setFase(i); }
        gsap.set(luz, { scaleX: st.progress });
        // nomes gigantes atravessam a tela junto com a rolagem
        gsap.set(fundo, { x: -st.progress * Math.max(0, fundo.scrollWidth - r.clientWidth * 0.6) });
      },
    });
    const mm = gsap.matchMedia();
    // computador: a seção inteira fica presa; celular: só o painel, que cabe na tela
    mm.add('(min-width: 961px) and (min-height: 640px)', () => { gatilho.current = cria(r, 'top top'); });
    mm.add('(max-width: 960px), (max-height: 639px)', () => { gatilho.current = cria(r.querySelector('.painel'), 'center center'); });

    // entrada: painel sobe girando, barras crescem da esquerda, marcas da régua pulam
    const entra = gsap.timeline({ scrollTrigger: { trigger: r, start: 'top 65%', once: true } });
    entra.from(r.querySelector('.painel'), { y: 90, rotate: 2.5, autoAlpha: 0, duration: 1, ease: 'power3.out' })
      .from(r.querySelectorAll('.barra__trilho i'), { scaleX: 0, transformOrigin: 'left', duration: 0.9, stagger: 0.08, ease: 'power3.out' }, '-=0.55')
      .from(r.querySelectorAll('.painel__marca'), { scale: 0, duration: 0.4, stagger: 0.06, ease: 'back.out(3)' }, '<')
      .from(r.querySelectorAll('.temporada__fundo span'), { yPercent: 60, autoAlpha: 0, duration: 1, stagger: 0.06, ease: 'power3.out' }, 0);
  }, { scope: raiz });

  // Troca de fase
  useEffect(() => {
    const r = raiz.current;
    const de = CONFIG.fases[anterior.current];
    BARRAS.forEach(([k]) => {
      const val = r.querySelector(`[data-val="${k}"]`);
      const barra = r.querySelector(`[data-barra="${k}"]`);
      if (calmo) { val.textContent = f[k]; barra.style.width = `${f[k]}%`; return; }
      // barra anda com mola e o número conta até o valor novo
      gsap.fromTo(barra, { width: `${de[k]}%` }, { width: `${f[k]}%`, duration: 0.9, ease: 'elastic.out(1, 0.65)', overwrite: 'auto' });
      const n = { v: de[k] };
      gsap.to(n, { v: f[k], duration: 0.7, ease: 'power2.out', onUpdate: () => { val.textContent = Math.round(n.v); } });
    });
    anterior.current = fase;
    if (calmo) return;

    gsap.fromTo(r.querySelector('[data-fase-nome]'), { yPercent: 105, rotateX: -60 }, { yPercent: 0, rotateX: 0, duration: 0.55, ease: 'power4.out' });
    gsap.fromTo(r.querySelector('[data-fase-semana]'), { x: 16, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.45, ease: 'power3.out' });
    gsap.fromTo(r.querySelectorAll('.barra__delta'), { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.45, stagger: 0.05, ease: 'back.out(3)', delay: 0.15 });
    // texto reescreve palavra por palavra
    const texto = r.querySelector('[data-fase-texto]');
    const split = SplitText.create(texto, { type: 'words' });
    gsap.from(split.words, { y: 8, autoAlpha: 0, duration: 0.35, stagger: 0.015, ease: 'power2.out', onComplete: () => split.revert() });
    // o painel dá uma piscada da cor da fase e a marca da régua pula
    gsap.fromTo(r.querySelector('.painel'), { boxShadow: '0 0 0 2px rgba(255,81,54,.9), 0 30px 80px -30px rgba(255,81,54,.55)' }, { boxShadow: '0 0 0 0px rgba(255,81,54,0), 0 30px 80px -30px rgba(255,81,54,0)', duration: 0.9, ease: 'power2.out' });
    gsap.fromTo(r.querySelectorAll('.painel__marca')[fase], { scale: 1.9 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
  }, [fase]);

  const escolhe = (i) => {
    setFase(i); faseRef.current = i;
    const st = gatilho.current;
    if (st) rolaPara(st.start + (st.end - st.start) * (i / (N - 1)));
  };

  return (
    <section className="temporada" id="temporada" aria-labelledby="temp-titulo" ref={raiz}>
      <div className="temporada__fundo" aria-hidden="true">
        <div data-fundo>
          {CONFIG.fases.map((x, i) => <span key={x.nome} className={i === fase ? 'ativa' : ''}>{x.nome}</span>)}
        </div>
      </div>
      <div className="temporada__in">
        <Cabeca claro raia="2" rotulo="Periodização" id="temp-titulo" titulo="O prato muda" destaque="com a temporada."
          intro="Role a página ou arraste o cursor pelas fases de um ciclo de treino e veja como o foco da alimentação se desloca. É um exemplo para entender a lógica: o seu plano é calculado na consulta." />
        <div className="painel">
          <div className="painel__topo">
            <p className="painel__fase"><span>Fase {fase + 1}/{N}</span> <strong className="painel__nome"><span data-fase-nome>{f.nome}</span></strong></p>
            <p className="painel__semana" data-fase-semana>{f.semanas}</p>
          </div>
          <div className="painel__regua">
            <span className="painel__luz" aria-hidden="true"><i data-cursor-luz /></span>
            <span className="painel__marcas-pontos" aria-hidden="true">
              {CONFIG.fases.map((x, i) => <i key={x.nome} className={`painel__marca${i <= fase ? ' feita' : ''}`} />)}
            </span>
            <label className="sr" htmlFor="fase">Escolha a fase da temporada</label>
            <input className="painel__cursor" id="fase" type="range" min="0" max={N - 1} step="1" value={fase}
              aria-valuetext={`${f.nome}, ${f.semanas}`} onChange={(e) => escolhe(+e.target.value)} />
          </div>
          <ol className="painel__marcas">
            {CONFIG.fases.map((x, i) => (
              <li key={x.nome}><button type="button" className={i === fase ? 'ativa' : ''} onClick={() => escolhe(i)} aria-pressed={i === fase}>{x.nome}</button></li>
            ))}
          </ol>
          <div className="barras">
            {BARRAS.map(([k, nome]) => {
              const d = f[k] - antes[k];
              return (
                <div className="barra" key={k}>
                  <span className="barra__nome">{nome}</span>
                  <span className="barra__trilho"><i data-barra={k} style={{ width: `${CONFIG.fases[0][k]}%` }} /></span>
                  <span className="barra__val"><b data-val={k}>{CONFIG.fases[0][k]}</b>
                    <small className={`barra__delta${d > 0 ? ' sobe' : d < 0 ? ' desce' : ''}`} aria-hidden="true">{d === 0 ? '' : d > 0 ? `+${d}` : d}</small>
                  </span>
                </div>
              );
            })}
          </div>
          <p className="painel__texto" data-fase-texto aria-live="polite" key={fase}>{f.texto}</p>
          <p className="painel__aviso">Exemplo ilustrativo de ênfase relativa, não é prescrição.</p>
        </div>
      </div>
    </section>
  );
}
