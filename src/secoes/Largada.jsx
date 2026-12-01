import { useRef } from 'react';
import { gsap, useGSAP, fimLargada } from '../lib/movimento.js';
import { lenis } from '../lib/rolagem.js';

/**
 * Abertura "Às suas marcas, prontos, já!": só na primeira visita da sessão.
 * O <head> põe html.abrindo; sem ela, este componente não aparece.
 */
export default function Largada() {
  const raiz = useRef(null);
  const abrindo = document.documentElement.classList.contains('abrindo');

  useGSAP(() => {
    if (!abrindo) return;
    window.__largadaOk = true;
    const html = document.documentElement;
    const fim = () => {
      html.classList.remove('abrindo');
      try { sessionStorage.setItem('largada', '1'); } catch (e) { /* aba anônima sem storage */ }
      lenis?.start();
      fimLargada();
    };
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, onComplete: fim });
    const palavras = gsap.utils.toArray('[data-voz]', raiz.current);
    // Cada palavra só fica visível enquanto é a vez dela: nada da próxima vaza por baixo.
    gsap.set(palavras, { yPercent: 120, autoAlpha: 0 });
    tl.set(raiz.current, { autoAlpha: 1 });
    palavras.forEach((p, i) => {
      const ultima = i === palavras.length - 1;
      tl.fromTo(p, { yPercent: 120, skewY: 8, autoAlpha: 1 }, { yPercent: 0, skewY: 0, duration: ultima ? 0.34 : 0.4, immediateRender: false }, i === 0 ? 0.1 : '>-0.02');
      tl.to(`[data-luz="${i}"]`, { backgroundColor: ultima ? '#FF5136' : '#F4F5F1', duration: 0.1, ease: 'none' }, '<');
      if (!ultima) tl.to(p, { yPercent: -120, duration: 0.24, ease: 'power3.in' }, '+=0.14').set(p, { autoAlpha: 0 });
    });
    // "Já!": as raias disparam, a cortina sai atrás delas e o hero já começa a entrar
    tl.addLabel('ja', '+=0.05')
      .fromTo('[data-raia]', { scaleX: 0 }, { scaleX: 1, duration: 0.55, stagger: 0.05, ease: 'expo.inOut' }, 'ja')
      .to(palavras[palavras.length - 1], { xPercent: 40, autoAlpha: 0, duration: 0.4, ease: 'power3.in' }, 'ja')
      .to('[data-luzes]', { autoAlpha: 0, duration: 0.2 }, 'ja')
      .to(raiz.current, { clipPath: 'inset(0 0 0 100%)', duration: 0.7, ease: 'expo.inOut' }, 'ja+=0.25')
      .call(() => { lenis?.start(); fimLargada(); }, null, 'ja+=0.3');

    // Clique ou tecla pula a abertura
    const pula = () => tl.progress(1);
    raiz.current.addEventListener('pointerdown', pula);
    window.addEventListener('keydown', pula, { once: true });
    return () => window.removeEventListener('keydown', pula);
  }, { scope: raiz });

  if (!abrindo) return null;
  return (
    <div className="largada" ref={raiz} aria-hidden="true">
      <div className="largada__luzes" data-luzes><i data-luz="0" /><i data-luz="1" /><i data-luz="2" /></div>
      <p className="largada__vozes">
        <span data-voz>Às suas marcas</span>
        <span data-voz>Prontos</span>
        <span data-voz className="largada__ja">Já!</span>
      </p>
      <div className="largada__raias">
        <i data-raia /><i data-raia /><i data-raia /><i data-raia />
      </div>
      <p className="largada__pula">toque para pular</p>
    </div>
  );
}
