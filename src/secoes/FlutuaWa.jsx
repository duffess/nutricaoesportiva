import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, calmo } from '../lib/movimento.js';
import { linkWa } from '../config.js';
import { Icone } from './Icones.jsx';

/** Botão fixo de WhatsApp: aparece depois do hero. */
export default function FlutuaWa() {
  const raiz = useRef(null);
  useGSAP(() => {
    if (calmo) return;
    gsap.set(raiz.current, { scale: 0, rotate: -30 });
    ScrollTrigger.create({
      trigger: '#inicio', start: 'bottom 60%',
      onEnter: () => gsap.to(raiz.current, { scale: 1, rotate: 0, duration: 0.6, ease: 'back.out(2)' }),
      onLeaveBack: () => gsap.to(raiz.current, { scale: 0, rotate: -30, duration: 0.3, ease: 'power2.in' }),
    });
  });
  return (
    <a className="flutua-wa" href={linkWa()} target="_blank" rel="noopener" aria-label="Conversar no WhatsApp" ref={raiz}>
      <Icone id="wa" />
    </a>
  );
}
