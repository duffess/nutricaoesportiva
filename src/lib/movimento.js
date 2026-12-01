import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, Draggable, InertiaPlugin, MotionPathPlugin, useGSAP);

/** prefers-reduced-motion: o <head> marca html.calmo e nenhuma animação roda. */
export const calmo = typeof document !== 'undefined' && document.documentElement.classList.contains('calmo');

/** Promessa que resolve quando a abertura (largada) termina, ou na hora, se ela não vai tocar. */
let soltaLargada;
export const largadaPronta = new Promise((r) => { soltaLargada = r; });
export const fimLargada = () => soltaLargada();
if (typeof document !== 'undefined' && !document.documentElement.classList.contains('abrindo')) fimLargada();

export { gsap, ScrollTrigger, SplitText, Flip, Draggable, useGSAP };
