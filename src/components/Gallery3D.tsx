import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { featured, media } from '../projects';
import { CarouselControls, useCarousel } from './Carousel';

const posters = featured.map(project => ({
  ...project,
  image: media(project.thumbnail === 'package' ? project.cover : project.thumbnail),
  name: project.headline.join(' '),
}));

export function Gallery3D() {
  const carousel = useCarousel(posters.length);
  const { current, count, select, reduced, playing, running } = carousel;
  const active = posters[current];

  return (
    <section id="projects" className="featured-projects" aria-labelledby="featured-heading">
      <div className="feature-halo" aria-hidden="true">
        <img key={active.id} src={active.image} alt="" loading="lazy" />
      </div>
      <div className="showcase" {...carousel.controls} role="group" aria-roledescription="Karussell">
        <div className="showcase-top">
          <h2 id="featured-heading">Ausgewählte <span>Projekte.</span></h2>
          <CarouselControls carousel={carousel} projects />
        </div>
        <div className="card-stack" {...carousel.surface}>
          {posters.map((project, index) => {
            const offset = (index - current + count) % count;
            const position = offset > count / 2 ? offset - count : offset;
            const distance = Math.abs(position);
            return (
              <motion.button type="button" key={project.id} initial={false}
                aria-label={project.name} tabIndex={-1} aria-hidden={distance !== 1}
                className="stack-card" data-project={project.id} data-position={position}
                onMouseDown={event => event.preventDefault()}
                style={{ zIndex: count - distance, pointerEvents: distance === 1 ? 'auto' : 'none' }}
                onClick={() => select(index)}
                animate={{
                  x: position * 69 + '%', scale: 1 - distance * .18,
                  rotateY: position * -19, rotateZ: position * 3,
                  opacity: distance > 1 ? 0 : 1,
                }}
                transition={{ duration: reduced ? 0 : .72, ease: [.22, .72, .18, 1] }}>
                <img src={project.image} alt="" draggable="false" loading="lazy" />
                <span className="card-shade" />
              </motion.button>
            );
          })}
          <a className="stack-link" href={'#' + active.id} draggable="false"
            aria-label={active.name + ' ansehen'}>
            <div key={active.id} className="stack-title" aria-live={playing ? 'off' : 'polite'}>
              <span className="micro">{active.cardSubtitle}</span>
              <h3>{active.name}</h3>
            </div>
            <span className="stack-open"><ArrowUpRight /></span>
          </a>
        </div>
        <div className="stack-thumbs" role="group" aria-label="Projektvorschau">
          {posters.map((project, index) => (
            <button type="button" key={project.id} aria-label={project.name} aria-pressed={current === index}
              onClick={() => select(index)}>
              <img src={project.image} alt="" loading="lazy" />
              {current === index && running && <span className="slide-progress" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
