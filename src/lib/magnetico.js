import { useEffect } from 'react';
import { gsap } from './movimento.js';

/** Botões "magnéticos": puxam um pouco na direção do mouse. Só com ponteiro fino (mouse). */
export function useMagnetico(ligado) {
  useEffect(() => {
    if (!ligado || !window.matchMedia('(pointer: fine)').matches) return;
    const sai = [];
    const prende = (el) => {
      if (el.__mag) return;
      el.__mag = true;
      const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
      const move = (e) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.25);
        y((e.clientY - r.top - r.height / 2) * 0.35);
      };
      const fora = () => { x(0); y(0); };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', fora);
      sai.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', fora); el.__mag = false; });
    };
    const varre = () => document.querySelectorAll('.btn, .flutua-wa, .redondo').forEach(prende);
    varre();
    const obs = new MutationObserver(varre);
    obs.observe(document.body, { childList: true, subtree: true });
    return () => { obs.disconnect(); sai.forEach((f) => f()); };
  }, [ligado]);
}
