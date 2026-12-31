import { useState } from 'react';
import { ArrowUpLeft, Maximize, Minimize } from 'lucide-react';
import { CarouselControls, useCarousel } from './Carousel';

export function useImageStage(count: number, autoplay = false) {
  const carousel = useCarousel(count, autoplay);
  const [fit, setFit] = useState(false);

  function choose(index: number) {
    carousel.pause();
    carousel.select(index);
    setFit(true);
    const stage = carousel.controls.ref.current;
    if (!stage) return;
    stage.focus({ preventScroll: true });
    const far = Math.abs(stage.getBoundingClientRect().top) > window.innerHeight * 2;
    stage.scrollIntoView({ behavior: far ? 'instant' : 'auto' });
  }
  return { carousel, choose, fit, setFit };
}

interface Props {
  stage: ReturnType<typeof useImageStage>;
  source: string;
  caption: string;
  project?: { id: string; headline: [string, string] };
}

export function ImageStage({ stage, project, source, caption }: Props) {
  const { carousel, fit, setFit } = stage;
  const { count, current, controls, surface, playing, select, pause } = carousel;
  const title = project ? project.headline.join(' ') : 'Photography';

  function toggleFit() {
    pause();
    setFit(!fit);
  }

  return (
    <div id={project ? project.id + '-gallery' : 'photo-stage'} className={'image-stage' + (fit ? ' fitted' : '')}
      tabIndex={-1} role="group" aria-label={title} aria-roledescription="Slideshow" {...controls}
      onKeyDown={e => {
        if (e.key === 'Escape') setFit(false);
        controls.onKeyDown(e);
      }}>
      <button type="button" className="stage-image" aria-label={fit ? 'Fill view' : 'Show whole image'}
        onClick={toggleFit} {...surface}>
        <img key={source} src={source} alt={caption} loading="lazy" decoding="async" draggable={false} />
        <span className="stage-size">{fit ? <Minimize size={21} /> : <Maximize size={21} />}</span>
      </button>
      <div className="stage-footer wrap">
        <div className="stage-heading" aria-live={playing ? 'off' : 'polite'}>
          {project ? <>
            <a href={'#' + project.id} className="micro"><ArrowUpLeft size={16} />{title}</a>
            <h3 key={caption}>{caption}<span>.</span></h3>
          </> : <>
            <h2 id="photo-heading">Photography<span>.</span></h2>
            <p key={caption}>{caption}</p>
          </>}
        </div>
        {count > 1 && <CarouselControls carousel={carousel} />}
      </div>
      {project && <div className="stage-steps wrap">
        {Array.from({ length: count }, (_, index) => (
          <button key={index} type="button" aria-label={'Image ' + (index + 1)}
            aria-pressed={current === index} onClick={() => { pause(); select(index); }} />
        ))}
      </div>}
    </div>
  );
}
