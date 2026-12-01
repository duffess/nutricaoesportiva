import Lenis from 'lenis';
import { gsap, ScrollTrigger, calmo } from './movimento.js';

/** Lenis (rolagem suave) sincronizado com o ScrollTrigger. Uma instância só para o site. */
export let lenis = null;

export function ligaRolagem() {
  if (calmo || lenis) return () => {};
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  const tique = (t) => lenis.raf(t * 1000);
  gsap.ticker.add(tique);
  gsap.ticker.lagSmoothing(0);
  if (document.documentElement.classList.contains('abrindo')) lenis.stop();

  // Links internos (#secao) passam pelo Lenis, descontando o topo fixo.
  const clique = (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const alvo = document.querySelector(id);
    if (!alvo) return;
    e.preventDefault();
    lenis.scrollTo(alvo, { offset: id === '#inicio' ? 0 : -84, duration: 1.4 });
    history.replaceState(null, '', id);
  };
  document.addEventListener('click', clique);
  return () => {
    document.removeEventListener('click', clique);
    gsap.ticker.remove(tique);
    lenis.destroy();
    lenis = null;
  };
}

/** Rola até uma posição em px (usado pelo cursor da Temporada). */
export function rolaPara(y) {
  if (lenis) lenis.scrollTo(y, { duration: 0.9 });
  else window.scrollTo({ top: y });
}
