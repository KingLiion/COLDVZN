import { ArrowDownRight, ArrowUpRight, Box, MapPin, Maximize, Mouse, UserRound } from 'lucide-react';
import { Snowfall } from './Snowfall';
import TurntableModel from './TurntableModel';
import { booth } from '../projects';

interface Props {
  interactive?: boolean;
  onReady: (ready: boolean) => void;
  onOpen: () => void;
}

export function Hero({ interactive, onReady, onOpen }: Props) {
  return (
    <section id="home">
      <div className="hero">
        <a className="wordmark" href="#home" aria-label="COLDVZN – Home">
          <img src="/mark.svg" width="36" height="36" alt="" />COLDVZN
        </a>
        <Snowfall />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <a className="profile-link" href="#about">
              <span className="avatar"><img src="/portfolio/leon.webp" alt="" /></span>
              <span>
                <strong>Leon Kaltenschnee</strong>
                <span className="location"><MapPin size={14} /> Hamburg, DE</span>
              </span>
            </a>
            <h1>3D Artist<br /><span>&amp; Designer.</span></h1>
            <p>3D-Visualisierung, Grafikdesign und Fotografie.</p>
            <div className="hero-links">
              <a href="#projects" className="pill primary">Projekte ansehen <ArrowDownRight size={19} /></a>
              <a href="#about" className="pill"><UserRound size={17} /> Über mich</a>
            </div>
          </div>
          <div className="hero-stage">
            <TurntableModel onReady={onReady} />
          </div>
          <div className="hero-foot">
            <a href="#projects" className="scroll-link micro"><Mouse size={21} strokeWidth={1.5} /> Scrollen</a>
            <div className="model-caption">
              <a href={'#' + booth.id}>
                <Box size={19} strokeWidth={1.6} />{booth.title} <ArrowUpRight size={15} />
              </a>
              {interactive && <button type="button" className="icon-button" aria-label="3D-Modell vergrößern"
                title="3D-Modell vergrößern" onClick={onOpen}><Maximize size={17} /></button>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
