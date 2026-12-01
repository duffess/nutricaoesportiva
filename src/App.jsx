import { useEffect } from 'react';
import { Sprite } from './secoes/Icones.jsx';
import Largada from './secoes/Largada.jsx';
import Topo from './secoes/Topo.jsx';
import Hero from './secoes/Hero.jsx';
import Faixa from './secoes/Faixa.jsx';
import Modalidades from './secoes/Modalidades.jsx';
import Temporada from './secoes/Temporada.jsx';
import Voltas from './secoes/Voltas.jsx';
import Bio from './secoes/Bio.jsx';
import Planos from './secoes/Planos.jsx';
import Relatos from './secoes/Relatos.jsx';
import Sobre from './secoes/Sobre.jsx';
import Duvidas from './secoes/Duvidas.jsx';
import Contato from './secoes/Contato.jsx';
import Rodape from './secoes/Rodape.jsx';
import FlutuaWa from './secoes/FlutuaWa.jsx';
import { ligaRolagem } from './lib/rolagem.js';
import { ScrollTrigger, calmo } from './lib/movimento.js';
import { useMagnetico } from './lib/magnetico.js';

export default function App() {
  useEffect(() => {
    const desliga = ligaRolagem();
    // Fontes e fotos mudam alturas: recalcula os gatilhos quando chegam.
    const refaz = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refaz);
    window.addEventListener('load', refaz);
    return () => { desliga(); window.removeEventListener('load', refaz); };
  }, []);
  useMagnetico(!calmo);

  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Sprite />
      <Largada />
      <Topo />
      <main id="conteudo">
        <Hero />
        <Faixa />
        <Modalidades />
        <Temporada />
        <Voltas />
        <Bio />
        <Planos />
        <Relatos />
        <Sobre />
        <Duvidas />
        <Contato />
      </main>
      <Rodape />
      <FlutuaWa />
    </>
  );
}
