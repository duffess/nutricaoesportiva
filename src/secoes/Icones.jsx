/** Sprite de ícones SVG. Use <Icone id="wa" /> em qualquer lugar. */
export function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <symbol id="i-wa" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M4 20l1.3-3.9A8 8 0 1 1 8 18.8L4 20z" /><path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" d="M9.2 9.3c.2 2.6 2.3 4.8 5 5.3l1-1.2-1.8-.9-.8.8c-.9-.4-1.6-1.1-2-2l.8-.8-.8-1.8-1.4.6z" /></symbol>
      <symbol id="i-seta" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" /></symbol>
      <symbol id="i-mais" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M12 5v14M5 12h14" /></symbol>
      <symbol id="i-check" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" d="M5 12.5l4.5 4.5L19 7.5" /></symbol>
      <symbol id="i-tela" viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M8 20h8M12 16.5V20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></symbol>
      <symbol id="i-pin" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" strokeWidth="1.8" d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.8" /></symbol>
    </svg>
  );
}

export function Icone({ id, ...resto }) {
  return <svg aria-hidden="true" {...resto}><use href={`#i-${id}`} /></svg>;
}
