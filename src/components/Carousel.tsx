import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent, type TouchEvent, type MouseEvent, type PointerEvent } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';

const numberLabel = (index: number) => String(index).padStart(2, '0');

export function useImageSwipe(change: (direction: number) => void) {
  const start = useRef<{ x: number; y: number }>();
  const swiped = useRef(false);

  return {
    onTouchStart(e: TouchEvent) {
      swiped.current = false;
      start.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : undefined;
    },
    onTouchEnd(e: TouchEvent) {
      if (!start.current) return;
      const dx = e.changedTouches[0].clientX - start.current.x;
      const dy = e.changedTouches[0].clientY - start.current.y;
      start.current = undefined;
      if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.3)) {
        swiped.current = true;
        change(dx < 0 ? 1 : -1);
      }
    },
    onClickCapture(e: MouseEvent) {
      if (swiped.current && e.detail > 0) {
        e.preventDefault();
        e.stopPropagation();
      }
      swiped.current = false;
    },
  };
}

export function useCarousel(count: number, autoplay = true) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: .35 });
  const reduced = useReducedMotion();
  const [current, select] = useState(0);
  const [playing, setPlaying] = useState(autoplay && !reduced);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const step = (direction: number) => select(index => (index + direction + count) % count);
  const swipe = useImageSwipe(step);

  useEffect(() => {
    const update = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  const running = visible && playing && !hovered && !hidden;

  useEffect(() => {
    if (!running) return;
    const timeout = window.setTimeout(() => select((current + 1) % count), 6000);
    return () => window.clearTimeout(timeout);
  }, [current, count, running]);

  return {
    current, select, step, count, reduced, playing, running,
    toggle: () => setPlaying(value => !value), pause: () => setPlaying(false),
    controls: {
      ref,
      onKeyDown(e: KeyboardEvent) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          step(e.key === 'ArrowLeft' ? -1 : 1);
        }
      },
      onFocus(e: FocusEvent) {
        if (e.target.matches(':focus-visible')) setPlaying(false);
      },
    },
    surface: {
      ...swipe,
      onPointerEnter(e: PointerEvent) { if (e.pointerType === 'mouse') setHovered(true); },
      onPointerLeave: () => setHovered(false),
    },
  };
}

type Carousel = ReturnType<typeof useCarousel>;

export function CarouselControls({ carousel, projects = false }: { carousel: Carousel; projects?: boolean }) {
  const { current, count, step, playing, toggle } = carousel;
  return (
    <div className="carousel-controls">
      <span className="slide-number">
        {numberLabel(current + 1)} <span>/</span> <span>{numberLabel(count)}</span>
      </span>
      <button type="button" className="icon-button" onClick={() => step(-1)}
        aria-label={projects ? 'Vorheriges Projekt' : 'Previous image'}><ArrowLeft size={20} /></button>
      <button type="button" className="icon-button" onClick={toggle}
        aria-label={projects ? (playing ? 'Automatik pausieren' : 'Automatik starten') : (playing ? 'Pause slideshow' : 'Play slideshow')}>
        {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
      </button>
      <button type="button" className="icon-button" onClick={() => step(1)}
        aria-label={projects ? 'Nächstes Projekt' : 'Next image'}><ArrowRight size={20} /></button>
    </div>
  );
}
