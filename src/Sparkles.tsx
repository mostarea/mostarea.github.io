import { useEffect } from 'react';

const SHAPES = ['♡', '✦', '✧', '❀', '♡'];
const COLORS = ['#d4a5d4', '#a8e4e4', '#8fd9cf', '#f4a9bd', '#b173b6'];

/** Little hearts and stars that pop where you click. Skipped when the visitor prefers reduced motion. */
export default function Sparkles() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onDown = (e: PointerEvent) => {
      for (let i = 0; i < 6; i++) {
        const el = document.createElement('span');
        el.className = 'pop';
        el.textContent = SHAPES[(Math.random() * SHAPES.length) | 0];
        const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.6;
        const dist = 28 + Math.random() * 34;
        el.style.left = `${e.clientX}px`;
        el.style.top = `${e.clientY}px`;
        el.style.color = COLORS[(Math.random() * COLORS.length) | 0];
        el.style.fontSize = `${12 + Math.random() * 10}px`;
        el.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
        el.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
        document.body.appendChild(el);
        el.addEventListener('animationend', () => el.remove());
      }
    };
    window.addEventListener('pointerdown', onDown);
    return () => window.removeEventListener('pointerdown', onDown);
  }, []);
  return null;
}
