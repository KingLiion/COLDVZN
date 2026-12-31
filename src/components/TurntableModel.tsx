import { useEffect, useRef, useState } from 'react';
import { Box, Minus, MoveHorizontal, Plus, RotateCcw, Waypoints } from 'lucide-react';
import type { createBooth } from './boothScene';

type Props = { expanded?: boolean; onReady?: (ready: boolean) => void };
const initialAngle = 124;

export default function TurntableModel({ expanded = false, onReady }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [zoom, setZoom] = useState(100);
  const maxZoom = expanded ? 150 : 115;
  const changeZoom = (by: number) => setZoom(value => Math.max(90, Math.min(maxZoom, value + by)));
  const controls = useRef({ turn: (_degrees: number) => {}, reset: () => {}, zoom: 1, wire: false });
  const drag = useRef<{ id: number; x: number }>();

  useEffect(() => {
    const element = canvas.current!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const controller = new AbortController();
    let scene: Awaited<ReturnType<typeof createBooth>> | undefined;
    let rotation = 0;
    let magnification = 1;
    let current = 0;
    let frame = 0;

    // Render on input only. No WebGL loop runs while the page is idle.
    function draw() {
      frame = 0;
      const diff = rotation - current;
      if (reduced.matches || Math.abs(diff) < 0.1) current = rotation;
      else {
        current += diff * 0.22;
        invalidate();
      }
      const delta = controls.current.zoom - magnification;
      if (reduced.matches || Math.abs(delta) < .001) magnification = controls.current.zoom;
      else {
        magnification += delta * .2;
        invalidate();
      }
      scene?.draw((current + initialAngle) * Math.PI / 180, controls.current.wire, magnification);
    }
    function invalidate() {
      if (scene && !frame) frame = requestAnimationFrame(draw);
    }
    const observer = new ResizeObserver(() => {
      scene?.resize();
      invalidate();
    });
    function fallback() {
      setReady(false);
      onReady?.(false);
    }

    async function init() {
      try {
        if (!element.getContext('webgl2', { alpha: true, antialias: true })) return fallback();
        const { createBooth } = await import('./boothScene');
        if (controller.signal.aborted) return;
        scene = await createBooth(element, controller.signal);
        if (controller.signal.aborted) return scene.dispose();
        scene.resize();
        controls.current.turn = degrees => { rotation += degrees; invalidate(); };
        controls.current.reset = () => { rotation = 0; invalidate(); };
        observer.observe(element);
        element.addEventListener('webglcontextlost', fallback);
        draw();
        setReady(true);
        onReady?.(true);
      } catch {
        if (!controller.signal.aborted) fallback();
      }
    }
    init();
    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
      observer.disconnect();
      element.removeEventListener('webglcontextlost', fallback);
      scene?.dispose();
    };
  }, [onReady]);

  useEffect(() => {
    controls.current.zoom = zoom / 100;
    controls.current.turn(0);
  }, [zoom]);

  return (
    <div className={`turntable${ready ? ' ready' : ''}`}>
      <div className="orbit" aria-hidden="true">
        <i /><i />
      </div>
      {!ready && <img className="booth-poster" src="/portfolio/poster.webp" alt="Rote Londoner Telefonzelle" />}
      <canvas ref={canvas} role="img" aria-label="Londoner Telefonzelle, drehbares 3D-Modell"
        onPointerDown={e => {
          if (!ready || !e.isPrimary || e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { id: e.pointerId, x: e.clientX };
        }}
        onPointerMove={e => {
          if (drag.current?.id !== e.pointerId) return;
          controls.current.turn((e.clientX - drag.current.x) * 360 / e.currentTarget.clientWidth);
          drag.current.x = e.clientX;
        }}
        onLostPointerCapture={() => { drag.current = undefined; }}
      />
      {ready && (
        <div className="model-tools" onKeyDown={e => {
          if (['+', '=', '-'].includes(e.key) && !e.ctrlKey && !e.metaKey) {
            e.preventDefault();
            changeZoom(e.key === '-' ? -5 : 5);
          }
        }}>
          <button type="button" className="drag-tip" aria-label="Telefonzelle drehen, auch mit den Pfeiltasten"
            onClick={() => controls.current.turn(45)}
            onKeyDown={e => {
              if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                e.preventDefault();
                controls.current.turn(e.key === 'ArrowRight' ? 15 : -15);
              }
            }}>
            <MoveHorizontal size={18} /> <span>Drehen</span>
          </button>
          <div className="zoom-controls" role="group" aria-label="Modellzoom">
            <button type="button" aria-label="Herauszoomen" disabled={zoom === 90} onClick={() => changeZoom(-5)}><Minus size={16} /></button>
            <button type="button" aria-label="Zoom zurücksetzen" title="Zoom zurücksetzen" onClick={() => setZoom(100)}>
              <span aria-live="polite">{zoom}%</span>
            </button>
            <button type="button" aria-label="Heranzoomen" disabled={zoom === maxZoom} onClick={() => changeZoom(5)}><Plus size={16} /></button>
          </div>
          {expanded && <>
            <button type="button" className="icon-button" aria-label="Ansicht zurücksetzen"
              title="Ansicht zurücksetzen" onClick={() => { controls.current.reset(); setZoom(100); }}><RotateCcw size={19} /></button>
            <button type="button" className="icon-button" aria-pressed={wireframe} aria-label="Drahtgitter"
              title="Drahtgitter" onClick={() => {
                controls.current.wire = !wireframe;
                setWireframe(!wireframe);
                controls.current.turn(0);
              }}>{wireframe ? <Box size={19} /> : <Waypoints size={19} />}</button>
          </>}
        </div>
      )}
    </div>
  );
}
